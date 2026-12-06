/*
 * Replace values during deployment. Keep serverUrl empty to disable networking
 * until the team has selected and configured a real service.
 * Example server URL formats (not working endpoints): ws://host:port/ws or wss://host/ws
 * ICE server entries must be supplied by the team; no STUN/TURN provider is assumed.
 */
window.PB_MULTIPLAYER_CONFIG = Object.freeze({
  serverUrl: '',
  iceServers: []
});
