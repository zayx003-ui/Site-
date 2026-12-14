// Easter egg du style Cosmos : un bocal rempli d'étoiles qu'on tourne, renverse et secoue.
// Déclenchement : 5 touches rapides sur le logo (ou le nom) BIO CAMPUS, ou la touche « * » au clavier.
import { h, openModal } from './dom.js';
import { state } from './state.js';

const isCosmos = () => state.prefs.look !== 'canette';

export function installJarEgg() {
  let taps = [];
  const hit = () => {
    if (!isCosmos()) return;
    const t = performance.now(); taps = taps.filter((x) => t - x < 1600); taps.push(t);
    if (taps.length >= 5) { taps = []; openJar(); }
  };
  document.querySelectorAll('.brand, .top-id').forEach((el) => el.addEventListener('click', hit));
  addEventListener('keydown', (e) => { if (e.key === '*' && isCosmos() && !/input|textarea|select/i.test(e.target.tagName)) openJar(); });
}

export function openJar() {
  if (document.querySelector('.jar-cv')) return;
  const cv = h('canvas', { class: 'jar-cv', role: 'img', 'aria-label': 'Bocal rempli d’étoiles : fais-le tourner en glissant le doigt, touche deux fois pour le renverser' });
  const hint = h('p', { class: 'jar-hint' }, 'Glisse pour faire tourner · double-tape pour renverser · secoue (ou le bouton) pour tout mélanger');
  const btns = h('div', { class: 'jar-btns' },
    h('button', { type: 'button', class: 'btn', onclick: () => sim.flip() }, '↻ Renverser'),
    h('button', { type: 'button', class: 'btn', onclick: () => sim.shake() }, '✦ Secouer'),
    h('button', { type: 'button', class: 'btn', onclick: () => sim.tiltMode() }, '📱 Inclinaison'));
  const sim = jarSim(cv);
  openModal({ title: 'Le bocal à étoiles ✨', content: h('div', { class: 'jar-wrap' }, cv, hint, btns), onClose: () => sim.stop(), label: 'Bocal à étoiles' });
}

function jarSim(cv) {
  const ctx = cv.getContext('2d');
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Repère du bocal : origine au centre, x vers la droite, y vers le bas. Intérieur : |x| ≤ W/2, |y| ≤ Hh/2.
  const W = 150, Hh = 210, R = 5.2;
  let theta = 0, omega = 0, target = null, run = true, last = performance.now(), tilt = null;
  const N = 110, P = [];
  for (let i = 0; i < N; i++) P.push({ x: (Math.random() - 0.5) * (W - 2 * R), y: Hh / 2 - R - Math.random() * Hh * 0.55, vx: 0, vy: 0, r: R * (0.75 + Math.random() * 0.5), a: Math.random() * 6.28, va: 0, hue: Math.random() < 0.18 ? 'gold' : 'white', tw: Math.random() * 6.28 });
  let scale = 1, dpr = Math.min(devicePixelRatio || 1, 2);
  const resize = () => { const w = cv.clientWidth || 320, hh = cv.clientHeight || 420; cv.width = w * dpr; cv.height = hh * dpr; scale = Math.min(w / (W + 120), hh / (Hh + 120)) * dpr; };
  new ResizeObserver(resize).observe(cv); resize();

  // Glisser pour tourner (vitesse angulaire = vitesse du doigt autour du centre)
  let drag = null, lastTap = 0;
  cv.addEventListener('pointerdown', (e) => {
    cv.setPointerCapture(e.pointerId); target = null;
    const t = performance.now(); if (t - lastTap < 300) { flip(); lastTap = 0; return; } lastTap = t;
    drag = { a: angleOf(e), t };
  });
  cv.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const a = angleOf(e), t = performance.now(); let d = a - drag.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    theta += d; omega = d / Math.max(0.008, (t - drag.t) / 1000); drag = { a, t };
  });
  const up = () => { drag = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  function angleOf(e) { const r = cv.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); }
  function flip() { target = theta + Math.PI; }
  function shake() { P.forEach((p) => { p.vx += (Math.random() - 0.5) * 900; p.vy += (Math.random() - 0.5) * 900; p.va += (Math.random() - 0.5) * 20; }); }
  async function tiltMode() {
    try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) { const r = await DeviceOrientationEvent.requestPermission(); if (r !== 'granted') return; } } catch (e) { return; }
    tilt = 0;
    addEventListener('deviceorientation', (e) => { if (e.gamma != null) tilt = e.gamma * Math.PI / 180; });
    let lastMag = 0;
    addEventListener('devicemotion', (e) => { const a = e.accelerationIncludingGravity; if (!a) return; const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0); if (Math.abs(m - lastMag) > 14) shake(); lastMag = m; });
  }

  function step(dt) {
    if (tilt != null && !drag && target == null) { const prev = theta; theta += (-tilt - theta) * Math.min(1, dt * 6); omega = (theta - prev) / dt; }
    else if (target != null) { const prev = theta; theta += (target - theta) * Math.min(1, dt * 7); omega = (theta - prev) / dt; if (Math.abs(target - theta) < 0.01) { theta = target; target = null; } }
    else if (!drag) omega *= 0.9;
    // gravité exprimée dans le repère du bocal
    const g = 900, gx = g * Math.sin(theta), gy = g * Math.cos(theta);
    const sub = 3, h2 = dt / sub;
    for (let s = 0; s < sub; s++) {
      for (const p of P) {
        p.vx += gx * h2 - omega * omega * 0 + omega * p.y * 2.2 * h2 * 6;
        p.vy += gy * h2 - omega * p.x * 2.2 * h2 * 6;
        p.vx *= 0.995; p.vy *= 0.995;
        p.x += p.vx * h2; p.y += p.vy * h2; p.a += p.va * h2; p.va *= 0.98;
        const mx = W / 2 - p.r, my = Hh / 2 - p.r;
        if (p.x < -mx) { p.x = -mx; p.vx *= -0.35; p.va += p.vy * 0.01; } else if (p.x > mx) { p.x = mx; p.vx *= -0.35; p.va -= p.vy * 0.01; }
        if (p.y < -my) { p.y = -my; p.vy *= -0.35; p.va -= p.vx * 0.01; } else if (p.y > my) { p.y = my; p.vy *= -0.35; p.va += p.vx * 0.01; }
      }
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, rr = a.r + b.r, d2 = dx * dx + dy * dy;
        if (d2 < rr * rr && d2 > 1e-6) {
          const d = Math.sqrt(d2), o = (rr - d) / 2, nx = dx / d, ny = dy / d;
          a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) { const imp = -rv * 0.6; a.vx -= nx * imp; a.vy -= ny * imp; b.vx += nx * imp; b.vy += ny * imp; }
        }
      }
    }
  }

  function star(x, y, r, a) {
    ctx.beginPath();
    for (let k = 0; k < 10; k++) { const rad = k % 2 ? r * 0.45 : r, an = a + k * Math.PI / 5; ctx.lineTo(x + Math.cos(an) * rad, y + Math.sin(an) * rad); }
    ctx.closePath(); ctx.fill();
  }
  function draw(t) {
    const w = cv.width, hh = cv.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, hh);
    ctx.translate(w / 2, hh / 2); ctx.scale(scale, scale); ctx.rotate(theta);
    // lueur des étoiles
    for (const p of P) {
      const tw = 0.75 + 0.25 * Math.sin(t / 600 + p.tw);
      ctx.fillStyle = p.hue === 'gold' ? `rgba(255,226,140,${0.1 * tw})` : `rgba(255,255,255,${0.07 * tw})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.4, 0, 6.29); ctx.fill();
    }
    for (const p of P) {
      ctx.fillStyle = p.hue === 'gold' ? '#FFE28C' : '#fff';
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8;
      star(p.x, p.y, p.r * 1.15, p.a);
    }
    ctx.shadowBlur = 0;
    // verre du bocal
    const x0 = -W / 2 - 6, y0 = -Hh / 2 - 6, ww = W + 12, hh2 = Hh + 12;
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.beginPath(); ctx.roundRect(x0, y0 + 6, ww, hh2 - 6, [10, 10, 34, 34]); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.roundRect(x0 + 12, y0 + 26, 8, hh2 - 70, 4); ctx.fill();
    // goulot et couvercle
    ctx.fillStyle = '#d4d4d8'; ctx.strokeStyle = '#8b8b93'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(x0 + 10, y0 - 18, ww - 20, 22, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 7; k++) ctx.fillRect(x0 + 18 + k * (ww - 36) / 6, y0 - 15, 2, 16);
  }
  function frame(t) {
    if (!run) return;
    const dt = Math.min(0.033, (t - last) / 1000); last = t;
    if (!document.hidden) { step(rm ? dt * 0.6 : dt); draw(t); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { flip, shake, tiltMode, stop: () => { run = false; } };
}
