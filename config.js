// ずれっこ — 接続設定（TURNサーバーを使う場合は iceServers に追加）
window.ZK_CONFIG = {
  peer: {},
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }]
};
