/**
 * Motor Canvas 2D das ilhas
 * Cada ilha tem identidade visual e comportamento próprio
 */

const Engine = {
  canvas: null,
  ctx: null,
  island: null,
  player: {
    x: 80, y: 420,
    w: 26, h: 38,
    speed: 3.8,
    vx: 0, vy: 0
  },
  keys: {},
  msg: '',
  msgTimer: 0,
  animId: null,
  time: 0,

  init(id) {
    this.canvas = document.getElementById(id);
    if (!this.canvas) return false;
    this.ctx = this.canvas.getContext('2d');
    this._bind();
    return true;
  },

  _bind() {
    window.addEventListener('keydown', e => {
      this.keys[e.key.toLowerCase()] = true;
      if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    });
    window.addEventListener('keyup', e => {
      this.keys[e.key.toLowerCase()] = false;
    });
  },

  load(island) {
    this.island = island;
    this.player.x = island.playerStart.x;
    this.player.y = island.playerStart.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.msg = '';
    this.msgTimer = 0;
    this.stop();
    this.start();
  },

  start() {
    const loop = (t) => {
      this.time = t;
      this.update();
      this.draw();
      this.animId = requestAnimationFrame(loop);
    };
    this.animId = requestAnimationFrame(loop);
  },

  stop() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  },

  update() {
    if (!this.island) return;
    const p = this.player;
    let speed = p.speed;

    if (this.island.special === 'slippery') {
      speed *= 0.7;
      if (this.keys['arrowleft'] || this.keys['a']) p.vx -= 0.35;
      if (this.keys['arrowright'] || this.keys['d']) p.vx += 0.35;
      if (this.keys['arrowup'] || this.keys['w']) p.vy -= 0.35;
      if (this.keys['arrowdown'] || this.keys['s']) p.vy += 0.35;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.x += p.vx;
      p.y += p.vy;
    } else {
      p.vx = 0; p.vy = 0;
      if (this.keys['arrowleft'] || this.keys['a']) p.x -= speed;
      if (this.keys['arrowright'] || this.keys['d']) p.x += speed;
      if (this.keys['arrowup'] || this.keys['w']) p.y -= speed;
      if (this.keys['arrowdown'] || this.keys['s']) p.y += speed;
    }

    p.x = Math.max(8, Math.min(this.canvas.width - p.w - 8, p.x));
    p.y = Math.max(8, Math.min(this.canvas.height - p.h - 8, p.y));

    this._checkHazards();

    if (this.keys[' ']) {
      this._interact();
      this.keys[' '] = false;
    }

    if (this.msgTimer > 0) {
      this.msgTimer--;
      if (this.msgTimer <= 0) this.msg = '';
    }
  },

  _checkHazards() {
    const p = this.player;
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;

    for (const h of this.island.hazards) {
      if (cx > h.x && cx < h.x + h.w && cy > h.y && cy < h.y + h.h) {
        if (h.type === 'lava') {
          p.x += (cx < h.x + h.w / 2) ? -6 : 6;
          this.msg = 'Lava quente! Afaste-se!';
          this.msgTimer = 45;
        }
      }
    }
  },

  _interact() {
    const p = this.player;
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;

    for (const obj of this.island.interactables) {
      const dx = cx - obj.x;
      const dy = cy - obj.y;
      if (Math.sqrt(dx * dx + dy * dy) < obj.r + 18) {
        this.msg = `Interagiu: ${obj.label}`;
        this.msgTimer = 90;
        return;
      }
    }
    this.msg = 'Nada por perto.';
    this.msgTimer = 50;
  },

  draw() {
    if (!this.ctx || !this.island) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const isl = this.island;

    ctx.fillStyle = isl.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = isl.ground;
    ctx.fillRect(0, h - 110, w, 110);

    this._drawDecor(isl, w, h);

    isl.hazards.forEach(hz => {
      if (hz.type === 'lava') {
        ctx.fillStyle = '#e64a19';
        ctx.fillRect(hz.x, hz.y, hz.w, hz.h);
        ctx.fillStyle = '#ff9800';
        ctx.fillRect(hz.x + 4, hz.y + 4, hz.w - 8, 8);
      } else if (hz.type === 'ice') {
        ctx.fillStyle = 'rgba(179, 229, 252, 0.45)';
        ctx.fillRect(hz.x, hz.y, hz.w, hz.h);
      }
    });

    isl.interactables.forEach(obj => {
      ctx.beginPath();
      ctx.arc(obj.x, obj.y, obj.r, 0, Math.PI * 2);
      ctx.fillStyle = isl.accent + '66';
      ctx.fill();
      ctx.strokeStyle = isl.accent;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(obj.label, obj.x, obj.y - obj.r - 8);
    });

    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(this.player.x, this.player.y, this.player.w, this.player.h);
    ctx.fillStyle = '#ffcc80';
    ctx.fillRect(this.player.x + 3, this.player.y - 11, 20, 13);

    if (this.msg) {
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillRect(w / 2 - 170, 16, 340, 34);
      ctx.fillStyle = '#fff';
      ctx.font = '15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.msg, w / 2, 38);
    }

    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(8, h - 30, 200, 22);
    ctx.fillStyle = isl.accent;
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(isl.name, 16, h - 14);
  },

  _drawDecor(isl, w, h) {
    const ctx = this.ctx;
    const t = this.time;

    if (isl.id === 'original') {
      for (let i = 0; i < isl.trees; i++) {
        const tx = 70 + i * 130;
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(tx, h - 175, 14, 65);
        ctx.fillStyle = '#388e3c';
        ctx.beginPath();
        ctx.arc(tx + 7, h - 185, 30, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (isl.id === 'sakura') {
      for (let i = 0; i < isl.trees; i++) {
        const tx = 90 + i * 140;
        ctx.fillStyle = '#6d4c41';
        ctx.fillRect(tx, h - 190, 12, 80);
        ctx.fillStyle = '#f48fb1';
        ctx.beginPath();
        ctx.arc(tx + 6, h - 200, 36, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(244,143,177,0.65)';
      for (let i = 0; i < 22; i++) {
        const px = (t / 25 + i * 47) % w;
        const py = 60 + (i * 31 + t / 40) % 220;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (isl.id === 'ice') {
      ctx.fillStyle = '#b3e5fc';
      for (let i = 0; i < 7; i++) {
        const cx = 50 + i * 130;
        ctx.beginPath();
        ctx.moveTo(cx, h - 150);
        ctx.lineTo(cx - 16, h - 95);
        ctx.lineTo(cx + 16, h - 95);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = 0; i < 30; i++) {
        const fx = (t / 35 + i * 37) % w;
        const fy = (t / 18 + i * 53) % (h - 120);
        ctx.fillRect(fx, fy, 2.5, 2.5);
      }
    }

    if (isl.id === 'fire') {
      ctx.fillStyle = '#4e342e';
      ctx.beginPath();
      ctx.moveTo(w / 2 - 110, h - 110);
      ctx.lineTo(w / 2, h - 270);
      ctx.lineTo(w / 2 + 110, h - 110);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ff5722';
      ctx.beginPath();
      ctx.arc(w / 2, h - 260, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,152,0,0.7)';
      for (let i = 0; i < 12; i++) {
        const px = w / 2 + Math.sin(t / 200 + i) * 40;
        const py = h - 280 - (t / 10 + i * 20) % 80;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (isl.id === 'mysterious') {
      ctx.strokeStyle = '#b39ddb';
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const ax = 160 + i * 190;
        const ay = 140 + Math.sin(t / 450 + i) * 35;
        ctx.beginPath();
        ctx.arc(ax, ay, 35 + i * 7, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(179,157,219,0.5)';
      for (let i = 0; i < 18; i++) {
        const px = (t / 22 + i * 53) % w;
        const py = 90 + Math.sin(t / 280 + i) * 70;
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
};
