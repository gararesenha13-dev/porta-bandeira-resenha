'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const WebSocket = require('ws');
const { createMultiplayerServer, parseIceServers } = require('../multiplayer-server');

function waitFor(socket, type, predicate = () => true) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Timed out waiting for ${type}`)), 2000);
    const onMessage = (raw) => {
      const message = JSON.parse(raw.toString());
      if (message.type !== type || !predicate(message)) return;
      clearTimeout(timeout);
      socket.off('message', onMessage);
      resolve(message);
    };
    socket.on('message', onMessage);
  });
}

async function setup(t) {
  const app = createMultiplayerServer({ port: 0, host: '127.0.0.1', iceServers: [] });
  const address = await app.listen(0, '127.0.0.1');
  const sockets = [];
  t.after(async () => {
    for (const socket of sockets) socket.terminate();
    await app.close();
  });
  const connect = async () => {
    const socket = new WebSocket(`ws://127.0.0.1:${address.port}/ws`);
    sockets.push(socket);
    await new Promise((resolve, reject) => {
      socket.once('open', resolve);
      socket.once('error', reject);
    });
    return socket;
  };
  return { app, address, connect };
}

test('validates external ICE server configuration', () => {
  assert.deepEqual(parseIceServers('[]'), []);
  assert.throws(() => parseIceServers('{'), SyntaxError);
  assert.throws(() => parseIceServers('{}'), /JSON array/);
});

test('creates room, joins peer, relays game data and reports disconnect', async (t) => {
  const { address, connect } = await setup(t);
  const host = await connect();
  const connected = await waitFor(host, 'connected');
  assert.ok(connected.playerId);

  const createdPromise = waitFor(host, 'created');
  host.send(JSON.stringify({ type: 'create' }));
  const created = await createdPromise;

  const guest = await connect();
  const joinedPromise = waitFor(guest, 'joined');
  const peerJoinedPromise = waitFor(host, 'peer-joined');
  guest.send(JSON.stringify({ type: 'join', roomCode: created.roomCode.toLowerCase() }));
  const joined = await joinedPromise;
  assert.equal(joined.roomCode, created.roomCode);
  assert.equal((await peerJoinedPromise).playerId, joined.playerId);

  const dataPromise = waitFor(host, 'data');
  guest.send(JSON.stringify({ type: 'data', payload: { x: 10, y: 20 } }));
  assert.deepEqual((await dataPromise).payload, { x: 10, y: 20 });

  const leftPromise = waitFor(host, 'peer-left');
  guest.close();
  assert.equal((await leftPromise).playerId, joined.playerId);

  const health = await fetch(`http://127.0.0.1:${address.port}/health`).then((response) => response.json());
  assert.equal(health.ok, true);
});

test('relays WebRTC signaling only to a peer in the same room', async (t) => {
  const { connect } = await setup(t);
  const host = await connect();
  await waitFor(host, 'connected');
  const createdPromise = waitFor(host, 'created');
  host.send(JSON.stringify({ type: 'create' }));
  const room = await createdPromise;
  const guest = await connect();
  await waitFor(guest, 'connected');
  const joinedPromise = waitFor(guest, 'joined');
  guest.send(JSON.stringify({ type: 'join', roomCode: room.roomCode }));
  const joined = await joinedPromise;

  const signalPromise = waitFor(guest, 'signal');
  host.send(JSON.stringify({ type: 'signal', to: joined.playerId, payload: { description: { type: 'offer', sdp: 'test' } } }));
  const signal = await signalPromise;
  assert.equal(signal.from, room.playerId);
  assert.equal(signal.payload.description.type, 'offer');
});
