# Multiplayer infrastructure (development)

This directory-level addition prepares online room transport and WebRTC signaling without changing the existing game file `primeiro`. The existing game remains offline and unchanged. These networking scripts are infrastructure only: they are not yet wired into the game's simulation, menu, player rendering, or input loop.

## Requirements and local start

- Node.js 20 or newer
- npm

```sh
npm install
npm start
```

By default the server binds to `127.0.0.1:8080` for local development. `GET /health` reports server status, `GET /config` returns configured ICE servers, and WebSocket clients connect at `/ws`.

Environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `HOST` | `127.0.0.1` | Bind address; set to `0.0.0.0` only when intentionally exposing the service |
| `PORT` | `8080` | HTTP/WebSocket port |
| `MAX_PLAYERS` | `4` | Room capacity (clamped to 2–8) |
| `ICE_SERVERS_JSON` | `[]` | JSON array of configured WebRTC ICE server objects |

Example `ICE_SERVERS_JSON` shape (placeholders, not credentials or usable provider endpoints):

```json
[{"urls":"stun:YOUR_STUN_HOST:PORT"}]
```

A TURN entry may use `urls`, `username`, and `credential`. Do not commit provider credentials; inject secrets using the eventual hosting provider's secret/environment-variable facility. No external address or credentials have been selected or configured in this repository.

## Browser setup

Load `multiplayer-config.js` and then `multiplayer-client.js` from the web page. Set `serverUrl` to the actual WebSocket endpoint supplied by the deployment, ending in `/ws`. For local testing, use `ws://127.0.0.1:8080/ws`. Use `wss://` when the game page is served over HTTPS; browsers block insecure mixed-content WebSockets. The configuration file intentionally has no online endpoint by default.

`PBNetwork` supports creating/joining rooms, game-data relay through the server, signaling relay, and disconnect events. `PBP2P` uses the room server only for initial WebRTC offer/answer/ICE-candidate signaling; once the data channel connects, payloads are sent peer-to-peer. The signaling service is still required for this implementation unless another out-of-band signaling mechanism is added.

## Connectivity and hosting requirements

- **Offline:** the existing game requires no multiplayer server. External Google Fonts are presentation-only; to make every asset fully offline, bundle those fonts separately.
- **Local:** same-device local multiplayer can be implemented without hosting. Nearby devices on the same LAN can use the development server if firewall and network settings allow it. The game itself still needs integration for a second player.
- **Online server mode:** requires a publicly reachable Node.js host supporting persistent WebSocket connections, HTTPS/WSS, and an externally configured `serverUrl`. This sample server relays messages; it is not authoritative simulation or matchmaking.
- **Online P2P:** requires signaling, WebRTC-compatible browsers, and ICE configuration. STUN helps peers discover public network routes but does not guarantee connectivity. Some NAT/firewall combinations require TURN relay; TURN traffic uses the relay provider's bandwidth and may incur costs. No provider, price, or service is chosen here. Without a configured STUN/TURN service, connections may work on a LAN or favorable networks but are not expected to work reliably across the internet.

Before public deployment, add authentication/rate limiting, origin policy, room expiry, operational monitoring, transport abuse limits, and production secrets management. This initial service is for local development; it should not be exposed publicly as-is.

## Tests

Run `npm test` after `npm install`. Tests exercise local room creation/join, message relay, disconnect notification, and `/health`. They do not prove internet connectivity, browser compatibility, P2P traversal, or integration with the game.
