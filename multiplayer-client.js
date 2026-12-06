'use strict';

class PBNetwork {
  constructor(socket) {
    this.socket = socket;
    this.listeners = new Map();
    socket.addEventListener('message', (event) => {
      let message;
      try { message = JSON.parse(event.data); }
      catch { return this.emit('error', { message: 'Invalid server response.' }); }
      this.emit(message.type, message);
    });
    socket.addEventListener('close', (event) => this.emit('disconnected', { code: event.code, reason: event.reason }));
    socket.addEventListener('error', () => this.emit('error', { message: 'Network connection failed.' }));
  }

  static connect(url = window.PB_MULTIPLAYER_CONFIG?.serverUrl) {
    if (!url) return Promise.reject(new Error('Set PB_MULTIPLAYER_CONFIG.serverUrl first.'));
    return new Promise((resolve, reject) => {
      const socket = new WebSocket(url);
      socket.addEventListener('open', () => resolve(new PBNetwork(socket)), { once: true });
      socket.addEventListener('error', () => reject(new Error('Could not connect to multiplayer server.')), { once: true });
    });
  }

  on(name, callback) {
    if (!this.listeners.has(name)) this.listeners.set(name, new Set());
    this.listeners.get(name).add(callback);
    return () => this.listeners.get(name)?.delete(callback);
  }

  emit(name, value) {
    for (const callback of this.listeners.get(name) || []) callback(value);
  }

  send(message) {
    if (this.socket.readyState !== WebSocket.OPEN) throw new Error('Socket is not connected.');
    this.socket.send(JSON.stringify(message));
  }

  createRoom() { this.send({ type: 'create' }); }
  joinRoom(roomCode) { this.send({ type: 'join', roomCode }); }
  sendGameData(payload) { this.send({ type: 'data', payload }); }
  sendSignal(to, payload) { this.send({ type: 'signal', to, payload }); }
  close() { this.socket.close(); }
}

class PBP2P {
  constructor(network, options = {}) {
    if (!window.RTCPeerConnection) throw new Error('WebRTC is not supported in this browser.');
    this.network = network;
    this.iceServers = options.iceServers ?? window.PB_MULTIPLAYER_CONFIG?.iceServers ?? [];
    this.connections = new Map();
    this.listeners = new Map();
    this.unsubscribers = [
      network.on('peer-joined', ({ playerId }) => this.makeOffer(playerId)),
      network.on('signal', (message) => this.handleSignal(message)),
      network.on('peer-left', ({ playerId }) => this.dropPeer(playerId))
    ];
  }

  on(name, callback) {
    if (!this.listeners.has(name)) this.listeners.set(name, new Set());
    this.listeners.get(name).add(callback);
    return () => this.listeners.get(name)?.delete(callback);
  }

  emit(name, value) {
    for (const callback of this.listeners.get(name) || []) callback(value);
  }

  getPeer(id) {
    if (!this.connections.has(id)) {
      const pc = new RTCPeerConnection({ iceServers: this.iceServers });
      const entry = { pc, channel: null };
      this.connections.set(id, entry);
      pc.onicecandidate = ({ candidate }) => {
        if (candidate) this.network.sendSignal(id, { candidate });
      };
      pc.onconnectionstatechange = () => this.emit('peer-state', { playerId: id, state: pc.connectionState });
      pc.ondatachannel = ({ channel }) => this.attachChannel(id, entry, channel);
    }
    return this.connections.get(id);
  }

  attachChannel(id, entry, channel) {
    entry.channel = channel;
    channel.onopen = () => this.emit('peer-connected', { playerId: id });
    channel.onclose = () => this.emit('peer-disconnected', { playerId: id });
    channel.onmessage = ({ data }) => {
      try { this.emit('data', { from: id, payload: JSON.parse(data) }); }
      catch { this.emit('error', new Error('Invalid P2P data message.')); }
    };
  }

  async makeOffer(id) {
    const entry = this.getPeer(id);
    this.attachChannel(id, entry, entry.pc.createDataChannel('porta-bandeira', { ordered: true }));
    const offer = await entry.pc.createOffer();
    await entry.pc.setLocalDescription(offer);
    this.network.sendSignal(id, { description: entry.pc.localDescription });
  }

  async handleSignal({ from, payload }) {
    try {
      const entry = this.getPeer(from);
      if (payload.description) {
        await entry.pc.setRemoteDescription(payload.description);
        if (payload.description.type === 'offer') {
          const answer = await entry.pc.createAnswer();
          await entry.pc.setLocalDescription(answer);
          this.network.sendSignal(from, { description: entry.pc.localDescription });
        }
      } else if (payload.candidate) {
        await entry.pc.addIceCandidate(payload.candidate);
      }
    } catch (error) {
      this.emit('error', error);
    }
  }

  send(payload) {
    const data = JSON.stringify(payload);
    for (const [playerId, entry] of this.connections) {
      if (entry.channel?.readyState === 'open') entry.channel.send(data);
      else this.emit('peer-state', { playerId, state: 'connecting' });
    }
  }

  dropPeer(id) {
    const entry = this.connections.get(id);
    if (entry) entry.pc.close();
    this.connections.delete(id);
    this.emit('peer-disconnected', { playerId: id });
  }

  close() {
    for (const id of this.connections.keys()) this.dropPeer(id);
    for (const unsubscribe of this.unsubscribers) unsubscribe();
  }
}

window.PBNetwork = PBNetwork;
window.PBP2P = PBP2P;
