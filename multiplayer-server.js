'use strict';

const http = require('node:http');
const crypto = require('node:crypto');
const { WebSocketServer, WebSocket } = require('ws');

const MAX_MESSAGE_BYTES = 16 * 1024;
const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function parseIceServers(raw = process.env.ICE_SERVERS_JSON || '[]') {
  const value = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!Array.isArray(value)) throw new TypeError('ICE_SERVERS_JSON must be a JSON array');
  for (const server of value) {
    if (!server || !(typeof server.urls === 'string' || Array.isArray(server.urls))) {
      throw new TypeError('Each ICE server must have a urls string or array');
    }
  }
  return value;
}

function makeRoomCode(rooms) {
  let code;
  do {
    code = Array.from({ length: 5 }, () => ROOM_CODE_CHARS[crypto.randomInt(ROOM_CODE_CHARS.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function createMultiplayerServer(options = {}) {
  const rooms = new Map();
  const maxPlayers = Math.max(2, Math.min(8, Number(options.maxPlayers || process.env.MAX_PLAYERS || 4)));
  const iceServers = parseIceServers(options.iceServers ?? process.env.ICE_SERVERS_JSON ?? '[]');

  const httpServer = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, rooms: rooms.size }));
      return;
    }
    if (req.method === 'GET' && req.url === '/config') {
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'access-control-allow-origin': '*'
      });
      res.end(JSON.stringify({ iceServers }));
      return;
    }
    res.writeHead(404);
    res.end('Not found');
  });

  const wss = new WebSocketServer({ noServer: true, maxPayload: MAX_MESSAGE_BYTES });
  httpServer.on('upgrade', (req, socket, head) => {
    if (req.url !== '/ws') {
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
  });

  function send(ws, message) {
    if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message));
  }

  function removePlayer(ws) {
    const code = ws.roomCode;
    if (!code) return;
    const room = rooms.get(code);
    ws.roomCode = null;
    if (!room) return;
    room.players.delete(ws);
    for (const peer of room.players) send(peer, { type: 'peer-left', playerId: ws.playerId });
    if (room.players.size === 0) rooms.delete(code);
    else if (room.host === ws) room.host = room.players.values().next().value;
  }

  wss.on('connection', (ws) => {
    ws.playerId = crypto.randomUUID();
    send(ws, { type: 'connected', playerId: ws.playerId });

    ws.on('message', (raw) => {
      let message;
      try {
        message = JSON.parse(raw.toString());
      } catch {
        send(ws, { type: 'error', message: 'Invalid JSON.' });
        return;
      }
      if (!message || typeof message.type !== 'string') {
        send(ws, { type: 'error', message: 'Invalid message format.' });
        return;
      }

      if (message.type === 'create') {
        removePlayer(ws);
        const roomCode = makeRoomCode(rooms);
        const room = { host: ws, players: new Set([ws]) };
        rooms.set(roomCode, room);
        ws.roomCode = roomCode;
        send(ws, { type: 'created', roomCode, playerId: ws.playerId, role: 'host' });
        return;
      }

      if (message.type === 'join') {
        const roomCode = String(message.roomCode || '').trim().toUpperCase();
        const room = rooms.get(roomCode);
        if (!room) return send(ws, { type: 'error', message: 'Room not found.' });
        if (room.players.size >= maxPlayers) return send(ws, { type: 'error', message: 'Room is full.' });
        removePlayer(ws);
        room.players.add(ws);
        ws.roomCode = roomCode;
        send(ws, {
          type: 'joined', roomCode, playerId: ws.playerId, role: 'guest',
          peers: [...room.players].filter((peer) => peer !== ws).map((peer) => peer.playerId)
        });
        for (const peer of room.players) {
          if (peer !== ws) send(peer, { type: 'peer-joined', playerId: ws.playerId });
        }
        return;
      }

      const room = rooms.get(ws.roomCode);
      if (!room || !room.players.has(ws)) return send(ws, { type: 'error', message: 'Join a room first.' });

      if (message.type === 'data') {
        for (const peer of room.players) {
          if (peer !== ws) send(peer, { type: 'data', from: ws.playerId, payload: message.payload });
        }
        return;
      }

      if (message.type === 'signal') {
        const target = [...room.players].find((peer) => peer.playerId === message.to);
        if (!target || target === ws) return send(ws, { type: 'error', message: 'Signal target is not in this room.' });
        send(target, { type: 'signal', from: ws.playerId, payload: message.payload });
        return;
      }

      send(ws, { type: 'error', message: 'Unknown message type.' });
    });

    ws.on('close', () => removePlayer(ws));
    ws.on('error', () => removePlayer(ws));
  });

  return {
    httpServer,
    wss,
    rooms,
    listen(port = Number(options.port ?? process.env.PORT ?? 8080), host = options.host ?? process.env.HOST ?? '127.0.0.1') {
      return new Promise((resolve, reject) => {
        httpServer.once('error', reject);
        httpServer.listen(port, host, () => {
          httpServer.off('error', reject);
          resolve(httpServer.address());
        });
      });
    },
    close() {
      for (const client of wss.clients) client.close(1001, 'Server shutting down');
      return new Promise((resolve, reject) => {
        wss.close((wsError) => {
          httpServer.close((httpError) => {
            const error = wsError || httpError;
            if (error) reject(error);
            else resolve();
          });
        });
      });
    }
  };
}

if (require.main === module) {
  const app = createMultiplayerServer();
  app.listen().then(({ address, port }) => {
    console.log(`Porta-Bandeira multiplayer listening at http://${address}:${port}`);
  }).catch((error) => {
    console.error('Unable to start multiplayer server:', error);
    process.exitCode = 1;
  });
}

module.exports = { createMultiplayerServer, parseIceServers };
