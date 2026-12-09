// DRAGÓN: copiado tal cual de Dragoncito (artifact del usuario). No modificar el dibujo.
// Unidades originales (loseta de 32 px). D.dragon(g,d) lo escala con C.dragon.k y apoya el aro en (d.x,d.y).
// d necesita: x,y,vx,vy,t,face,dirX,dirY,firing.
function drawDragon(ctx, d) {
    const moving = Math.hypot(d.vx, d.vy) > 10;
    const bob = moving ? Math.abs(Math.sin(d.t * 9)) * 2.5 : Math.sin(d.t * 2.5) * 1;
    const breath = Math.sin(d.t * 2.5) * .6;
    const firing = d.firing || d.furia;
    ctx.save();
    ctx.translate(d.x, d.y);
    // glowing ring under your feet
    const ring = .55 + Math.sin(d.t * 4) * .2;
    ctx.fillStyle = 'rgba(90,255,140,.16)'; ctx.strokeStyle = `rgba(110,255,150,${ring})`; ctx.lineWidth = 2;
    if (!d.sinAro) { ctx.beginPath(); ctx.ellipse(0, 13, 18, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); } // sinAro: escenas de historia
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 13, 14, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(d.face, 1);
    ctx.translate(0, -bob);
    const green = '#4fbf5a', dark = '#2f8a3f', belly = '#f5d48a', bellyLine = '#d9ad5a';
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // tail
    const tw = Math.sin(d.t * 5) * 3;
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, 4); ctx.quadraticCurveTo(-18, 6 + tw * .3, -21, 0 + tw);
    ctx.lineTo(-17, 2 + tw * .6); ctx.quadraticCurveTo(-13, 9, -6, 9); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8573c';
    ctx.beginPath(); ctx.moveTo(-21, tw); ctx.lineTo(-26, -3 + tw); ctx.lineTo(-23, 3 + tw); ctx.closePath(); ctx.fill();
    // back wing (flapping)
    const al = d.ale || d.aleT || 0, flap = al > 0 ? Math.sin(al * Math.PI * 4) * 15 : Math.sin(d.t * (moving ? 14 : 4)) * (moving ? 5 : 2), wk = al > 0 ? 1.45 : 1; // aleteo: alas grandes y batida fuerte
    function wing(ox, oy, s, col) {
      ctx.fillStyle = col; ctx.strokeStyle = dark; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox - 6 * s, oy - 9 * s - flap);
      ctx.lineTo(ox - 2 * s, oy - 6 * s - flap * .6);
      ctx.lineTo(ox - 9 * s, oy - 5 * s - flap * .5);
      ctx.lineTo(ox - 3 * s, oy - 2 * s);
      ctx.lineTo(ox - 7 * s, oy + 1 * s - flap * .2);
      ctx.lineTo(ox - 1, oy + 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    wing(-1, -3, 1.1 * wk, '#3ea34c');
    // legs (stubby)
    const step = moving ? Math.sin(d.t * 9) * 2 : 0;
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.ellipse(-5 + step, 11, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5 - step, 11, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(-8 + step, 12, 1.5, 1.5); ctx.fillRect(-5.5 + step, 12.5, 1.5, 1.5);
    ctx.fillRect(2 - step, 12, 1.5, 1.5); ctx.fillRect(4.5 - step, 12.5, 1.5, 1.5);
    // big round body
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, 2, 12 + breath, 11 + breath * .5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // belly
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(3, 4, 8 + breath, 7.5 + breath * .5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = bellyLine; ctx.lineWidth = 1;
    for (let i = -1; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-3, 2 + i * 3); ctx.quadraticCurveTo(3, 3.5 + i * 3, 9, 2 + i * 3); ctx.stroke(); }
    ctx.fillStyle = bellyLine; ctx.beginPath(); ctx.arc(4, 6, .9, 0, Math.PI * 2); ctx.fill();
    if (d.pecho > 0) { // fuego que se acumula en el pecho
      ctx.fillStyle = `rgba(255,140,40,${d.pecho * .55})`; ctx.beginPath(); ctx.ellipse(3, 4, 8 + breath, 7.5 + breath * .5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(255,236,150,${d.pecho})`; ctx.lineWidth = 1;
      for (let i = -1; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-3, 2 + i * 3); ctx.quadraticCurveTo(3, 3.5 + i * 3, 9, 2 + i * 3); ctx.stroke(); }
    }
    // back spikes
    ctx.fillStyle = '#e8573c';
    for (let i = 0; i < 3; i++) {
      const sx = -9 + i * 4, sy = -6 - i * 1.6;
      ctx.beginPath(); ctx.moveTo(sx - 2, sy + 2); ctx.lineTo(sx - 1, sy - 3); ctx.lineTo(sx + 2, sy + 1); ctx.closePath(); ctx.fill();
    }
    // front arm
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.2;
    if (d.pz >= 0) { // zarpazo: levanta la patita y baja con las uñas fuera
      const p = d.pz, u = Math.min(1, p / .35), w = p < .35 ? 0 : Math.min(1, (p - .35) / .25), ax = 8 - 2 * u + 9 * w, ay = 3 - 9 * u + 12 * w, an = -1.2 * u + 2.2 * w;
      ctx.lineWidth = 4.4; ctx.strokeStyle = dark; ctx.beginPath(); ctx.moveTo(5, 1); ctx.lineTo(ax, ay); ctx.stroke(); ctx.lineWidth = 2.8; ctx.strokeStyle = green; ctx.stroke();
      ctx.fillStyle = '#f1e6c8'; ctx.strokeStyle = '#b9a77a'; ctx.lineWidth = .6;
      for (let i = -1; i <= 1; i++) { const b = an + i * .45, cx = ax + Math.cos(b) * 2.6, cy = ay + Math.sin(b) * 2.6, px = Math.cos(b + 1.57) * .9, py = Math.sin(b + 1.57) * .9;
        ctx.beginPath(); ctx.moveTo(cx + px, cy + py); ctx.lineTo(cx + Math.cos(b) * 3.6, cy + Math.sin(b) * 3.6); ctx.lineTo(cx - px, cy - py); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(ax, ay, 3.2, 2.6, an, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else { ctx.beginPath(); ctx.ellipse(8, 3, 3, 2.3, .5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    // head
    const hx = 9, hy = -8;
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(hx, hy, 8.5, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(hx + 7, hy + 2, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(hx + 2, hy + 1, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(hx + 10, hy + 0.5, .9, 0, Math.PI * 2); ctx.fill();
    // mouth
    const sr = d.serio || 0, bo = d.boca || 0;
    if (bo > 0) { // fauces abiertas
      ctx.fillStyle = '#5a1414'; ctx.beginPath(); ctx.ellipse(hx + 9, hy + 4 + bo * 2.5, 5.5, 1.2 + bo * 3.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 3; i++) { const x = hx + 6 + i * 3; ctx.beginPath(); ctx.moveTo(x - 1, hy + 3.4); ctx.lineTo(x, hy + 5.6); ctx.lineTo(x + 1, hy + 3.4); ctx.fill(); }
      ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(hx + 8, hy + 7 + bo * 4.5, 6, 2.4, .1 * bo, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 3; i++) { const x = hx + 5 + i * 3; ctx.beginPath(); ctx.moveTo(x - 1, hy + 5.4 + bo * 4.5); ctx.lineTo(x, hy + 3.2 + bo * 4.5); ctx.lineTo(x + 1, hy + 5.4 + bo * 4.5); ctx.fill(); }
    } else if (sr > .3 && !firing) { // gesto serio: boca cerrada con colmillo
      ctx.strokeStyle = dark; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(hx + 5, hy + 4.4); ctx.lineTo(hx + 12, hy + 3.6); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(hx + 9, hy + 4); ctx.lineTo(hx + 9.8, hy + 6.4); ctx.lineTo(hx + 10.8, hy + 3.9); ctx.fill();
    } else if (firing) {
      ctx.fillStyle = '#7a1d1d';
      ctx.beginPath(); ctx.ellipse(hx + 9, hy + 4.5, 3.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffcf4a';
      ctx.beginPath(); ctx.ellipse(hx + 10, hy + 4.5, 2, 1.4, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = dark; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(hx + 6, hy + 4); ctx.quadraticCurveTo(hx + 9, hy + 5.5, hx + 11.5, hy + 3.5); ctx.stroke();
    }
    // horns
    ctx.fillStyle = '#f1e6c8'; ctx.strokeStyle = '#b9a77a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(hx - 5, hy - 5); ctx.quadraticCurveTo(hx - 9, hy - 10, hx - 8, hy - 13); ctx.quadraticCurveTo(hx - 4, hy - 9, hx - 2, hy - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx, hy - 7); ctx.quadraticCurveTo(hx - 1, hy - 12, hx + 1, hy - 14); ctx.quadraticCurveTo(hx + 3, hy - 10, hx + 3, hy - 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    // eye, blinks
    const blink = (d.t % 4) > 3.85 && !sr;
    if (sr > .3) { // mirada fiera: ojo entornado, iris dorado con pupila de reptil y ceja marcada
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(hx + 2.8, hy - 1.6, 3.4, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffb020'; ctx.beginPath(); ctx.ellipse(hx + 3.4, hy - 1.5, 2, 2.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.ellipse(hx + 3.6, hy - 1.5, .55, 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = green; ctx.beginPath(); ctx.moveTo(hx - 1.5, hy - 5.5); ctx.lineTo(hx + 7, hy - 2.6); ctx.lineTo(hx + 7, hy - 5.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = dark; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(hx - 1.5, hy - 5.2); ctx.lineTo(hx + 6.8, hy - 2.4); ctx.stroke();
    } else if (firing) {
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hx + 1, hy - 3); ctx.lineTo(hx + 4, hy - 1.5); ctx.lineTo(hx + 1, hy); ctx.stroke();
    } else if (blink) {
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(hx, hy - 1.5); ctx.lineTo(hx + 5, hy - 1.5); ctx.stroke();
    } else {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(hx + 2.5, hy - 2, 3.4, 3.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.ellipse(hx + 3.3, hy - 1.6 + d.dirY * .8, 2, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + 2.6, hy - 2.8, .9, 0, Math.PI * 2); ctx.fill();
    }
    // cheek blush
    if (sr < .3) { ctx.fillStyle = 'rgba(255,120,120,.45)'; ctx.beginPath(); ctx.ellipse(hx + 4, hy + 3, 2.2, 1.3, 0, 0, Math.PI * 2); ctx.fill(); }
    // front wing
    wing(-3, -2, 0.85 * wk, '#5fd06a');
    ctx.restore();
}
D.dragon = function (g, d) { // el aro queda en (d.x,d.y)
  const k = C.dragon.k * (d.esc || 1), p = Object.create(d); p.x = 0; p.y = 0;
  g.save(); g.translate(d.x, d.y - 13 * k); g.scale(k, k); drawDragon(g, p); g.restore();
};
