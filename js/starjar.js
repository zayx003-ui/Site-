// Style Cosmos : chaque UE est un bocal rempli d'étoiles (à la place des canettes).
// La hauteur du tas d'étoiles = la moyenne de l'UE (trait pointillé = 10). On peut faire pencher
// le bocal en le faisant glisser, le renverser d'un double appui ; il se redresse tout seul ensuite.
import { h } from './dom.js';
import { state } from './state.js';
import { fmtNum } from './util.js';

// Intérieur du bocal (unités internes), rayon des étoiles, densité de remplissage mesurée.
export const JW = 56, JH = 92, SR = 3.1;
// Hauteur du tas (fraction du bocal) mesurée par simulation pour N étoiles ; 20/20 remplit 78 % du bocal.
const CAL = [[0, 0], [10, 0.131], [35, 0.257], [60, 0.366], [85, 0.462], [110, 0.527], [135, 0.576], [160, 0.625], [185, 0.676], [210, 0.716], [235, 0.757], [260, 0.792]];
export const FULL = 0.78;
export const starsFor = (lvl) => {
  const want = Math.max(0, Math.min(1, lvl)) * FULL;
  for (let i = 1; i < CAL.length; i++) if (CAL[i][1] >= want) { const [n0, h0] = CAL[i - 1], [n1, h1] = CAL[i]; return Math.round(n0 + (n1 - n0) * (want - h0) / (h1 - h0)); }
  return 260;
};

export function makeJar(n, seed = 1) {
  let s = seed * 9301 + 49297; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const P = [];
  for (let i = 0; i < n; i++) P.push({ x: (rnd() - 0.5) * (JW - 2 * SR), y: JH / 2 - SR - rnd() * JH * 0.9, vx: 0, vy: 0, r: SR * (0.85 + rnd() * 0.3), a: rnd() * 6.28, va: 0, gold: rnd() < 0.16, tw: rnd() * 6.28 });
  return { P, theta: 0, omega: 0, target: null, back: 0, calm: 0 };
}
// Un pas de physique (gravité tournée dans le repère du bocal, murs, contacts entre étoiles).
export function stepJar(j, dt) {
  const P = j.P, N = P.length, g = 700, gx = g * Math.sin(j.theta), gy = g * Math.cos(j.theta);
  const sub = 2, h2 = dt / sub, cs = SR * 2.4, gw = Math.ceil(JW / cs) + 1, gh = Math.ceil(JH / cs) + 1;
  for (let s = 0; s < sub; s++) {
    for (const p of P) {
      p.vx += (gx + j.omega * p.y * 9) * h2; p.vy += (gy - j.omega * p.x * 9) * h2;
      p.vx *= 0.992; p.vy *= 0.992;
      p.x += p.vx * h2; p.y += p.vy * h2; p.a += p.va * h2; p.va *= 0.97;
    }
    for (let it = 0; it < 3; it++) {
      // grille spatiale : on ne compare que les étoiles voisines
      const grid = new Map();
      for (let i = 0; i < N; i++) { const p = P[i], k = (Math.floor((p.x + JW / 2) / cs)) + gw * Math.floor((p.y + JH / 2) / cs); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
      for (let i = 0; i < N; i++) {
        const a = P[i], cx = Math.floor((a.x + JW / 2) / cs), cy = Math.floor((a.y + JH / 2) / cs);
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
          const cell = grid.get(cx + ox + gw * (cy + oy)); if (!cell) continue;
          for (const k of cell) {
            if (k <= i) continue;
            const b = P[k], dx = b.x - a.x, dy = b.y - a.y, rr = a.r + b.r, d2 = dx * dx + dy * dy;
            if (d2 < rr * rr && d2 > 1e-6) {
              const d = Math.sqrt(d2), o = (rr - d) / 2, nx = dx / d, ny = dy / d;
              a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
              if (it === 0) { const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const im = -rv * 0.55; a.vx -= nx * im; a.vy -= ny * im; b.vx += nx * im; b.vy += ny * im; } }
            }
          }
        }
      }
      for (const p of P) {
        const mx = JW / 2 - p.r, my = JH / 2 - p.r;
        if (p.x < -mx) { p.x = -mx; if (p.vx < 0) p.vx *= -0.3; p.va += p.vy * 0.02; } else if (p.x > mx) { p.x = mx; if (p.vx > 0) p.vx *= -0.3; p.va -= p.vy * 0.02; }
        if (p.y < -my) { p.y = -my; if (p.vy < 0) p.vy *= -0.3; } else if (p.y > my) { p.y = my; if (p.vy > 0) p.vy *= -0.3; p.va += p.vx * 0.02; }
      }
    }
  }
  let e = 0; for (const p of P) e += p.vx * p.vx + p.vy * p.vy;
  return N ? e / N : 0;
}

/* ───────── Sprites d'étoile (dessinés une fois) ───────── */
const sprites = {};
function sprite(gold, px) {
  const k = (gold ? 'g' : 'w') + px;
  if (sprites[k]) return sprites[k];
  const c = document.createElement('canvas'), S = Math.ceil(px * 4); c.width = c.height = S;
  const x = c.getContext('2d'), o = S / 2, col = gold ? '255,226,140' : '255,255,255';
  const g = x.createRadialGradient(o, o, 0, o, o, o); g.addColorStop(0, `rgba(${col},.55)`); g.addColorStop(0.35, `rgba(${col},.12)`); g.addColorStop(1, `rgba(${col},0)`);
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  x.fillStyle = `rgb(${col})`; x.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? px * 0.45 : px, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(o + Math.cos(a) * r, o + Math.sin(a) * r); }
  x.closePath(); x.fill();
  return (sprites[k] = c);
}

/* ───────── Élément « bocal d'UE » ───────── */
const jars = new Set();
let loop = false, tiltRad = null;
export function starJar(u, { onClick, size = '' } = {}) {
  const v = u.avg, lvl = v == null ? 0 : Math.max(0, Math.min(1, v / 20));
  const tone = v == null ? 'none' : v >= 10 ? 'ok' : 'warn';
  const cv = h('canvas', { class: 'sj-cv', 'aria-hidden': 'true' });
  const j = makeJar(starsFor(lvl), (u.idx || 1) * 7 + Math.round((v || 0) * 10));
  // tas déjà formé à l'arrivée : on fait tomber les étoiles « hors écran »
  for (let i = 0; i < 160; i++) stepJar(j, 1 / 60);
  const goal = state.goals[u.ue];
  const el = h(onClick ? 'button' : 'span', { type: onClick ? 'button' : null, class: `can sj can-${u.idx} tone-${tone} ${size}`, style: { '--d': (((u.idx || 1) - 1) * 0.12) + 's' },
    'aria-label': `${u.ue} : ${v == null ? 'pas encore de note' : fmtNum(v) + ' sur 20'}${goal != null ? ', objectif ' + fmtNum(goal, goal % 1 ? 1 : 0) : ''}. Fais glisser pour pencher le bocal, double appui pour le renverser.` },
    cv, h('span', { class: 'can-v num' }, v == null ? '–' : fmtNum(v)), h('span', { class: 'can-n' }, u.ue));
  const J = { el, cv, j, lvl, goal, vis: true, drag: null, lastTap: 0, moved: false, idle: 0 };
  // glisser = pencher ; double appui = renverser ; simple appui sans glisser = action (aller aux notes)
  cv.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); cv.setPointerCapture(e.pointerId);
    J.drag = { x: e.clientX, t: performance.now(), x0: e.clientX, y0: e.clientY }; J.moved = false; J.j.target = null;
  });
  cv.addEventListener('pointermove', (e) => {
    if (!J.drag) return;
    const dx = e.clientX - J.drag.x, t = performance.now();
    if (Math.abs(e.clientX - J.drag.x0) + Math.abs(e.clientY - J.drag.y0) > 6) J.moved = true;
    const d = dx / 40; J.j.theta += d; J.j.omega = d / Math.max(0.008, (t - J.drag.t) / 1000); J.drag.x = e.clientX; J.drag.t = t; J.j.back = 1.2;
  });
  const up = (e) => {
    if (!J.drag) return;
    J.drag = null;
    if (!J.moved) {
      const t = performance.now();
      if (t - J.lastTap < 320) { J.j.target = J.j.theta + Math.PI; J.j.back = 2.6; J.lastTap = 0; clearTimeout(J.tapT); }
      else { J.lastTap = t; if (onClick) J.tapT = setTimeout(() => onClick(e), 330); }
    }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { J.drag = null; });
  if (onClick) el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } });
  el.addEventListener('click', (e) => { if (e.target === cv) e.preventDefault(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(([x]) => { J.vis = x.isIntersecting; }).observe(el);
  jars.add(J);
  startLoop();
  return el;
}
export function shakeAllJars() { jars.forEach((J) => J.j.P.forEach((p) => { p.vx += (Math.random() - 0.5) * 600; p.vy -= Math.random() * 500; })); }
export function setJarTilt(rad) { tiltRad = rad; }

function startLoop() {
  if (loop) return; loop = true;
  let last = performance.now();
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame = (t) => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.033, (t - last) / 1000); last = t;
    if (document.hidden) return;
    for (const J of jars) {
      if (!J.el.isConnected) { if (!J.el.__seen) { J.el.__seen = t; } else if (t - J.el.__seen > 5000) jars.delete(J); continue; }
      J.el.__seen = 0;
      if (!J.vis) continue;
      const j = J.j;
      if (j.target != null) { const p = j.theta; j.theta += (j.target - j.theta) * Math.min(1, dt * 7); j.omega = (j.theta - p) / dt; if (Math.abs(j.target - j.theta) < 0.01) { j.theta = j.target; j.target = null; } }
      else if (!J.drag) {
        const want = tiltRad != null ? -tiltRad * 0.8 : 0;
        if (j.back > 0) j.back -= dt;
        else { const p = j.theta, home = want + Math.round((j.theta - want) / (2 * Math.PI)) * 2 * Math.PI; j.theta += (home - j.theta) * Math.min(1, dt * 3); j.omega = (j.theta - p) / dt; }
        if (Math.abs(j.omega) < 0.01) j.omega = 0;
      }
      const moving = J.drag || j.target != null || Math.abs(j.omega) > 0.02 || j.calm < 40;
      if (moving && !rm) { const e = stepJar(j, dt); j.calm = e < 30 && Math.abs(j.omega) < 0.02 ? j.calm + 1 : 0; }
      else if (rm && j.calm < 40) { stepJar(j, 1 / 60); j.calm++; }
      draw(J, t);
    }
  };
  requestAnimationFrame(frame);
}

function draw(J, t) {
  const cv = J.cv, w = cv.clientWidth, hh = cv.clientHeight;
  if (!w || !hh) return;
  const d = Math.min(devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(hh * d)) { cv.width = Math.round(w * d); cv.height = Math.round(hh * d); }
  const c = cv.getContext('2d'), j = J.j, cs = Math.abs(Math.cos(j.theta)), sn = Math.abs(Math.sin(j.theta)), bw = JW + 14, bh = JH + 30;
  // le bocal rétrécit un peu quand il penche, pour toujours tenir dans son cadre
  const sc = Math.min(cv.width / (cs * bw + sn * bh + 4), cv.height / (sn * bw + cs * bh + 4));
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
  c.translate(cv.width / 2, cv.height / 2 + 6 * sc * Math.cos(j.theta)); c.scale(sc, sc); c.rotate(j.theta);
  const x0 = -JW / 2 - 3, y0 = -JH / 2 - 3, ww = JW + 6, hg = JH + 6;
  // verre
  c.fillStyle = 'rgba(255,255,255,.05)'; c.beginPath(); c.roundRect(x0, y0, ww, hg, [6, 6, 16, 16]); c.fill();
  // repère 10 et objectif (hauteur du tas pour 10/20)
  const yLvl = (g) => JH / 2 - (g / 20) * FULL * JH;
  c.setLineDash([3, 3]); c.lineWidth = 0.8; c.strokeStyle = 'rgba(255,255,255,.35)';
  c.beginPath(); c.moveTo(-JW / 2, yLvl(10)); c.lineTo(JW / 2, yLvl(10)); c.stroke();
  if (J.goal != null) { c.strokeStyle = 'rgba(255,226,140,.75)'; c.setLineDash([1.5, 2.5]); c.beginPath(); c.moveTo(-JW / 2, yLvl(J.goal)); c.lineTo(JW / 2, yLvl(J.goal)); c.stroke(); }
  c.setLineDash([]);
  // étoiles
  for (const p of j.P) {
    const spr = sprite(p.gold, 16), s = p.r * 2.5 * (0.9 + 0.1 * Math.sin(t / 700 + p.tw));
    c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.drawImage(spr, -s, -s, s * 2, s * 2); c.restore();
  }
  // contour + reflet + couvercle
  c.lineWidth = 1.6; c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.roundRect(x0, y0, ww, hg, [6, 6, 16, 16]); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.roundRect(x0 + 5, y0 + 10, 3.5, hg - 30, 2); c.fill();
  const lg = c.createLinearGradient(x0, 0, x0 + ww, 0); lg.addColorStop(0, '#77777e'); lg.addColorStop(0.3, '#f2f2f4'); lg.addColorStop(0.6, '#a9a9b0'); lg.addColorStop(1, '#6a6a71');
  c.fillStyle = lg; c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 0.6;
  c.beginPath(); c.roundRect(x0 + 4, y0 - 11, ww - 8, 12, 3); c.fill(); c.stroke();
  c.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 6; k++) c.fillRect(x0 + 9 + k * (ww - 18) / 5, y0 - 9, 1.2, 8);
}
