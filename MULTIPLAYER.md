# Multiplayer setup and integration status

The existing game is `primeiro`: one HTML document with inline CSS and a JavaScript IIFE. Its simulation state (`G`, player `p`, `update()` and `draw()`) is private to that closure. I have not edited this file, so solo play and all embedded sprites/maps remain untouched. The network layer below is reusable by the current vanilla-browser stack, but the game still needs explicit hooks for real movement, combat and rendering integration; do not describe the project as an integrated co-op game yet.

## Run locally

Requires Node.js 20+ and npm.

```sh
npm install
npm test
npm start
```

The server binds to `127.0.0.1:8080` by default. It exposes `GET /health`, `GET /config`, and WebSocket endpoint `/ws`. `npm test` exercises rooms, relay, signaling, disconnects, and config validation. The game page currently is not served by this server; serve the repository's static files separately (for example `python3 -m http.server 8000`) and open `/primeiro`.

## Configuration

`multiplayer-config.js` is deliberately unset by default. Configure a real local or deployed endpoint; no external host or credentials are provided:

```js
window.PB_MULTIPLAYER_CONFIG = {
  serverUrl: 'ws://127.0.0.1:8080/ws',
  iceServers: []
};
```

Load scripts after this config in a browser page:

```html
<script src="multiplayer-config.js"></script>
<script src="multiplayer-client.js"></script>
```

For HTTPS deployment use `wss://` and serve the page securely. Never put TURN credentials in tracked client files. A production deployment may provide ICE configuration from an authenticated backend; the current `/config` endpoint exposes only what the server operator configured.

## Current API / connecting players

Server relay mode:

```js
const net = await PBNetwork.connect();
net.on('created', ({ roomCode }) => console.log('Share this room code:', roomCode));
net.on('joined', ({ roomCode, playerId, peers }) => console.log('Joined', roomCode, playerId, peers));
net.on('data', ({ from, payload }) => console.log('Peer update', from, payload));
net.on('peer-left', ({ playerId }) => console.log('Peer disconnected', playerId));
net.createRoom(); // host; or net.joinRoom('ABCDE')
net.sendGameData({ kind: 'example', value: 1 });
```

The P2P transport still uses this room server for signaling:

```js
const net = await PBNetwork.connect();
const p2p = new PBP2P(net, { iceServers: window.PB_MULTIPLAYER_CONFIG.iceServers });
net.on('created', () => { /* share room code */ });
net.on('joined', ({ peers }) => p2p.connectToPeers(peers));
net.createRoom(); // or net.joinRoom(code)
p2p.on('peer-connected', ({ playerId }) => console.log('Direct data channel ready', playerId));
p2p.on('data', ({ from, payload }) => console.log('P2P update', from, payload));
p2p.send({ kind: 'example', value: 1 });
```

A minimal snapshot adapter, `PBPlayerSync`, sends `{x,y,hp,facing,animation}` snapshots at 20Hz when given a `getLocalState` function and sends remote snapshots to `onRemotePlayers`. This is a transport adapter only: the current game's private `G.p` is not accessible to it, and remote snapshots are not yet drawn or included in collision/combat simulation. Integration must add small hooks inside the game's existing IIFE, preserving its simulation and asset tables, to provide local state, consume input/remote players, and draw the existing character sprite for peers.

## Hosting and P2P requirements

- **Offline/solo:** does not instantiate the network scripts and remains independent of the multiplayer server. Google Fonts are external presentation assets in the current HTML.
- **Online server relay:** needs a publicly reachable Node.js host with persistent WebSocket support and TLS/WSS. The server relays messages but is not an authoritative game simulation.
- **P2P:** requires signaling (the room server or an alternative), browser WebRTC, and ICE configuration. STUN may improve connectivity but cannot guarantee traversal; symmetric NAT/firewall combinations can require TURN. TURN is a relay and commonly has bandwidth-based cost; no provider or price is assumed. With `iceServers: []`, cross-network P2P is not reliable.
- **Local:** can use local keyboard/device sharing without a server only after the game implements a second local controller. Network play over a LAN can use the local WebSocket server, but that is not same-device split-screen support.

Before exposing the server publicly, add authentication, origin restrictions, rate limits, room expiry, operational monitoring, and abuse controls. Configure `HOST`, `PORT`, `MAX_PLAYERS`, and `ICE_SERVERS_JSON` in the deployment environment. Do not expose the development server directly to the internet as-is.

## What's not complete

- The existing game's start menu has no online flow or room-code UI.
- Neither WebSocket nor WebRTC snapshots are connected to the game simulation/render loop.
- No same-device local co-op controls or separate player object exist in the game.
- No browser-based multiplayer test or real cross-network P2P test has been performed here.
- The latest Claude version is not in this branch; re-review hooks and asset identifiers when it arrives.
