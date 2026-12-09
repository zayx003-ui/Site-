// Style « Cosmos » : accueil immersif façon trou noir (inspiré de doomscalise.com).
// Un trou noir en particules (canvas 2D, aucune librairie), un brin d'ADN qui y tombe quand on défile,
// un bilan qui s'allume mot par mot, un œil qui suit le curseur et un son d'ambiance optionnel.
// Tout s'arrête (image fixe) si l'appareil demande de réduire les animations.
import { h, s as sv } from './dom.js';
import { state } from './state.js';
import { getNow, todayKey, dayDiff, fmtNum, fmtDate, fmtTime, plural, parisParts } from './util.js';
import { upcomingExams, eventsOn, isCourse, nextCourse } from './calendar.js';
import { dangerResource } from './extras2.js';
import { FICHES } from './fiches-data.js';

export const isCosmos = () => state.prefs.look === 'cosmos';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => t * t * (3 - 2 * t);

/* ───────── Données affichées ───────── */
function nextExam() {
  const t = todayKey();
  if (state.cal.status === 'ok') {
    const e = upcomingExams()[0];
    if (e) return { name: e.name.replace(/^(partiel|examen|ds)\s*[:·-]?\s*/i, ''), days: dayDiff(t, e.day), when: `${fmtDate(e.day, { weekday: 'long', day: 'numeric', month: 'long' })} à ${fmtTime(e.startMin)}` };
  }
  const f = FICHES.filter((x) => x.exam && x.exam.date >= t).sort((a, b) => a.exam.date.localeCompare(b.exam.date))[0];
  return f ? { name: f.title, days: dayDiff(t, f.exam.date), when: fmtDate(f.exam.date, { weekday: 'long', day: 'numeric', month: 'long' }) } : null;
}
const inDays = (d) => (d <= 0 ? 'aujourd’hui' : d === 1 ? 'demain' : `dans ${d} jours`);

function todayLine() {
  if (state.cal.status !== 'ok') return 'Notes, planning et révisions du S3, au même endroit.';
  const evs = eventsOn(todayKey()).filter(isCourse), rest = evs.filter((e) => e.end > getNow());
  if (!evs.length) { const n = nextCourse(); return n ? `Pas de cours aujourd’hui. Prochaine séance : ${n.name}, ${dayDiff(todayKey(), n.day) === 1 ? 'demain' : 'le ' + fmtDate(n.day, { weekday: 'long', day: 'numeric' })} à ${fmtTime(n.startMin)}.` : 'Pas de cours aujourd’hui.'; }
  if (!rest.length) return `Journée terminée : ${plural(evs.length, 'séance')} aujourd’hui.`;
  return rest[0].start <= getNow() ? `En cours : ${rest[0].name}. Encore ${plural(rest.length, 'séance')} aujourd’hui.` : `Prochaine séance à ${fmtTime(rest[0].startMin)} : ${rest[0].name}.`;
}

/* ───────── Scène (une seule instance, conservée entre les rendus) ───────── */
let scene = null;

function buildScene(ctx) {
  const cv = h('canvas', { class: 'cx-canvas', 'aria-hidden': 'true' });
  const hud = h('dl', { class: 'cx-hud', 'aria-label': 'Indicateurs' });
  const title = h('h1', { class: 'cx-title' }, h('span', null, 'réviser.'), ' ', h('span', null, 'comprendre.'), ' ', h('span', null, 'valider.'));
  const kicker = h('p', { class: 'cx-kicker' });
  const line = h('p', { class: 'cx-line' });
  const cta = h('div', { class: 'cx-cta' },
    h('button', { type: 'button', class: 'cx-pill', onclick: () => ctx.go('notes') }, 'Mes notes →'),
    h('button', { type: 'button', class: 'cx-pill ghost', onclick: () => ctx.go('revisions') }, 'Réviser'));
  const head = h('div', { class: 'cx-head' }, kicker, title, line, cta);
  const mid = h('p', { class: 'cx-mid', 'aria-hidden': 'true' });
  const hint = h('button', { type: 'button', class: 'cx-skip', onclick: () => document.querySelector('.cx-board')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }) }, 'défile ↓ ou passe au tableau');
  const snd = h('button', { type: 'button', class: 'cx-sound', 'aria-pressed': 'false', onclick: () => toggleSound(snd) },
    h('span', { class: 'cx-bars', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')), h('b', null, 'SON'), h('em', null, 'off'), h('small', null, 'touche pour activer'));
  const stick = h('div', { class: 'cx-stick' }, cv, head, mid, hud, hint, snd);
  const el = h('section', { class: 'cx-intro', 'aria-label': 'Accueil' }, stick);
  scene = { el, cv, hud, kicker, line, mid, head, snd, hint, p: 0, t: 0, parts: null, size: [0, 0], dpr: 1 };
  initLoop();
  return scene;
}

function fillScene(ctx) {
  const m = state.grades.status === 'ok' ? state.grades.model : null, x = nextExam(), nm = state.prefs.name.trim();
  scene.kicker.textContent = [nm || 'BIO CAMPUS', 'BUT Génie bio', 'S3', cap1(fmtDate(todayKey(), { weekday: 'long', day: 'numeric', month: 'long' }))].join(' · ');
  scene.line.textContent = todayLine();
  scene.exam = x;
  scene.mid.textContent = x ? `le partiel de ${x.name.toLowerCase()} t’attire. ${inDays(x.days)}.` : 'aucun partiel à l’horizon.';
  const row = (k, v, cls) => [h('dt', null, k), h('dd', { class: cls || null }, v)];
  scene.hud.replaceChildren(
    ...row('moyenne', m && m.general.avg != null ? fmtNum(m.general.avg) : '–', m && m.general.avg != null ? (m.general.avg >= 10 ? 'ok' : 'warn') : ''),
    ...row('partiel', x ? (x.days <= 0 ? 'J' : 'J-' + x.days) : '–'),
    ...row('temps', h('span', { class: 'cx-dil' }, '1,00×')),
    ...row('zoom', h('span', { class: 'cx-zoom' }, '×1')));
}
const cap1 = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

export function cosmosIntro(ctx) {
  if (!scene) buildScene(ctx);
  fillScene(ctx);
  return scene.el;
}

/* ───────── Bilan qui s'allume mot par mot ───────── */
export function cosmosSay(ctx) {
  const m = state.grades.status === 'ok' ? state.grades.model : null, x = nextExam();
  const parts = [];
  if (m && m.general.avg != null) {
    const ok = m.ues.filter((u) => u.avg != null && u.avg >= 10).length, n = m.ues.filter((u) => u.avg != null).length;
    parts.push(`Moyenne provisoire : ${fmtNum(m.general.avg)} sur 20.`, `${ok} UE sur ${n} passent la barre des 10.`);
    const best = m.resources.filter((r) => r.stats.avg != null).sort((a, b) => b.stats.avg - a.stats.avg)[0];
    if (best) parts.push(`Ton point fort : ${best.name}, ${fmtNum(best.stats.avg)}.`);
    const d = dangerResource(m);
    if (d) parts.push(`À surveiller : ${d.r.name}.`);
  } else parts.push('Tes notes arrivent.');
  if (x) parts.push(`Prochain partiel : ${x.name}, ${inDays(x.days)}.`, FICHES.some((f) => x.name && f.title.toLowerCase() === x.name.toLowerCase()) ? 'La fiche est prête.' : 'Une étape à la fois.');
  const words = parts.join(' ').split(/\s+/);
  const p = h('p', { class: 'cx-say-p' }, words.flatMap((w, i) => [h('span', { class: 'w' }, w), i < words.length - 1 ? ' ' : '']));
  return h('section', { class: 'cx-say', 'aria-label': 'Bilan' }, h('div', { class: 'cx-say-in' }, h('p', { class: 'cx-label' }, 'bilan'), p));
}

/* ───────── L'œil qui suit le curseur ───────── */
let eye = null;
export function cosmosEye() {
  if (eye) return eye.el;
  const rays = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2, r1 = 30 + (i % 3) * 3, r2 = 92 - (i % 5) * 4;
    return sv('line', { x1: (Math.cos(a) * r1).toFixed(1), y1: (Math.sin(a) * r1).toFixed(1), x2: (Math.cos(a) * r2).toFixed(1), y2: (Math.sin(a) * r2).toFixed(1) });
  });
  const pupil = sv('circle', { r: 30, class: 'cx-pupil' });
  const iris = sv('g', { class: 'cx-iris' }, sv('circle', { r: 96, class: 'cx-iris-bg' }), sv('g', { class: 'cx-rays' }, rays), sv('circle', { r: 96, class: 'cx-iris-ring' }), pupil, sv('circle', { cx: 22, cy: -24, r: 9, class: 'cx-glint' }), sv('circle', { cx: 34, cy: -8, r: 3.5, class: 'cx-glint' }));
  const svg = sv('svg', { viewBox: '-400 -170 800 340', class: 'cx-eye-svg', 'aria-hidden': 'true' },
    sv('defs', null, sv('radialGradient', { id: 'cxScl', cx: '50%', cy: '45%', r: '60%' }, sv('stop', { offset: '0', 'stop-color': '#8d8d92' }), sv('stop', { offset: '.7', 'stop-color': '#2a2a2e' }), sv('stop', { offset: '1', 'stop-color': '#050506' })),
      sv('clipPath', { id: 'cxClip' }, sv('path', { d: 'M-380 0 Q0 -330 380 0 Q0 330 -380 0Z' }))),
    sv('path', { d: 'M-380 0 Q0 -330 380 0 Q0 330 -380 0Z', fill: 'url(#cxScl)' }),
    sv('g', { 'clip-path': 'url(#cxClip)' }, iris),
    sv('path', { d: 'M-380 0 Q0 -330 380 0 Q0 330 -380 0Z', class: 'cx-lid' }));
  const el = h('section', { class: 'cx-eye', 'aria-label': 'Observation' },
    h('dl', { class: 'cx-hud left' }, h('dt', null, 'observateur'), h('dd', null, ''), h('dt', null, 'lumière'), h('dd', null, 'suit le curseur'), h('dt', null, 'pupille'), h('dd', null, 'continue')),
    svg, h('p', { class: 'cx-eye-cap' }, 'un œil observe la cellule. puis il la décompose.'));
  eye = { el, iris, pupil, tx: 0, ty: 0, x: 0, y: 0 };
  return el;
}

/* ───────── Boucle d'animation unique ───────── */
let loopOn = false;
function initLoop() {
  if (loopOn) return; loopOn = true;
  const onPtr = (e) => {
    if (!eye || !eye.el.isConnected) return;
    const p = e.touches ? e.touches[0] : e, r = eye.el.getBoundingClientRect();
    const dx = (p.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (p.clientY - (r.top + r.height / 2)) / (r.height / 2);
    eye.tx = Math.max(-1, Math.min(1, dx)) * 150; eye.ty = Math.max(-1, Math.min(1, dy)) * 55;
  };
  addEventListener('pointermove', onPtr, { passive: true });
  addEventListener('touchmove', onPtr, { passive: true });
  let last = performance.now();
  const frame = (now) => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (document.hidden || !isCosmos()) return;
    const rm = reduced();
    if (scene && scene.el.isConnected) {
      const r = scene.el.getBoundingClientRect(), span = r.height - innerHeight;
      scene.p = span > 0 ? clamp01(-r.top / span) : 0;
      if (r.bottom > 0 && r.top < innerHeight && (!rm || !scene.drawn)) { scene.t += dt * (1 + scene.p * 3); draw(scene, rm); scene.drawn = true; }
      overlay(scene);
      updateSound(scene.p, r.bottom > innerHeight * 0.3);
    }
    if (eye && eye.el.isConnected) {
      const k = rm ? 1 : 1 - Math.pow(0.0015, dt);
      eye.x += (eye.tx - eye.x) * k; eye.y += (eye.ty - eye.y) * k;
      const r = eye.el.getBoundingClientRect(), vis = clamp01(1 - Math.abs(r.top + r.height / 2 - innerHeight / 2) / innerHeight);
      eye.iris.setAttribute('transform', `translate(${eye.x.toFixed(1)} ${eye.y.toFixed(1)})`);
      eye.pupil.setAttribute('r', (22 + vis * 20 + (rm ? 0 : Math.sin(now / 900) * 1.5)).toFixed(1));
      eye.el.style.setProperty('--vis', vis.toFixed(3));
    }
    document.querySelectorAll('.cx-say').forEach((sec) => {
      const r = sec.getBoundingClientRect(), span = r.height - innerHeight * 0.6;
      const pr = clamp01((innerHeight * 0.55 - r.top) / span);
      const ws = sec.querySelectorAll('.w'), lit = Math.round(pr * 1.15 * ws.length);
      if (sec._lit !== lit) { sec._lit = lit; ws.forEach((w, i) => w.classList.toggle('on', rm || i < lit)); }
    });
  };
  requestAnimationFrame(frame);
}

function overlay(S) {
  const p = S.p;
  S.head.style.opacity = (1 - clamp01(p / 0.22)).toFixed(3);
  S.head.style.transform = `translateY(${(-p * 120).toFixed(1)}px)`;
  S.head.style.visibility = p > 0.24 ? 'hidden' : '';
  const mv = clamp01((p - 0.28) / 0.18) * (1 - clamp01((p - 0.78) / 0.14));
  S.mid.style.opacity = mv.toFixed(3);
  S.mid.style.filter = `blur(${((1 - clamp01((p - 0.28) / 0.25)) * 14).toFixed(1)}px)`;
  S.hint.style.opacity = (1 - clamp01(p / 0.08)).toFixed(3);
  const dil = S.hud.querySelector('.cx-dil'), zm = S.hud.querySelector('.cx-zoom');
  if (dil) dil.textContent = fmtNum(1 + p * p * 9, 2) + '×';
  if (zm) zm.textContent = '×' + Math.round(1 + ease(p) * 39);
  S.el.style.setProperty('--fade', clamp01((p - 0.84) / 0.16).toFixed(3));
}

/* ───────── Dessin du trou noir ───────── */
function setup(S) {
  const W = S.cv.clientWidth, H = S.cv.clientHeight, mobile = W < 700;
  const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75);
  if (S.size[0] === W && S.size[1] === H && S.parts) return;
  S.size = [W, H]; S.dpr = dpr; S.cv.width = Math.round(W * dpr); S.cv.height = Math.round(H * dpr);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const N = mobile ? 1100 : 2200;
  S.parts = Array.from({ length: N }, () => { const u = rnd(); return { r: 1.55 + Math.pow(u, 1.6) * 2.6, a: rnd() * Math.PI * 2, j: (rnd() - 0.5) * 0.05, s: 0.6 + rnd() * 1.1, b: 0.35 + rnd() * 0.65 }; });
  S.stars = Array.from({ length: mobile ? 70 : 140 }, () => ({ x: rnd(), y: rnd(), b: 0.15 + rnd() * 0.5, s: rnd() < 0.1 ? 1.6 : 1 }));
  S.dna = Array.from({ length: 64 }, (_, i) => i / 63);
}

function draw(S, still) {
  setup(S);
  const c = S.cv.getContext('2d'), d = S.dpr, W = S.cv.width, H = S.cv.height, p = S.p, t = still ? 0 : S.t;
  const mobile = S.size[0] < 700;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, W, H);
  // étoiles
  for (const s of S.stars) { c.globalAlpha = s.b * (1 - p); c.fillStyle = '#fff'; c.fillRect(s.x * W, ((s.y + p * 0.15) % 1) * H, s.s * d, s.s * d); }
  const e = ease(p), zoom = 1 + e * e * 7;
  const cx = (mobile ? 0.5 : 0.64) * W * (1 - e) + 0.5 * W * e, cy = (mobile ? 0.36 : 0.42) * H * (1 - e) + 0.5 * H * e;
  const R = Math.min(W, H) * (mobile ? 0.17 : 0.15) * zoom, tilt = 0.2 + e * 0.12;
  const spin = t * 0.35;
  // halo diffus du disque
  c.globalCompositeOperation = 'lighter';
  c.save(); c.translate(cx, cy); c.scale(1, tilt * 1.6);
  const gl = c.createRadialGradient(0, 0, R * 1.2, 0, 0, R * 4.2);
  gl.addColorStop(0, 'rgba(255,255,255,.22)'); gl.addColorStop(0.35, 'rgba(255,255,255,.08)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = gl; c.beginPath(); c.arc(0, 0, R * 4.2, 0, Math.PI * 2); c.fill(); c.restore();
  const arcG = c.createRadialGradient(cx, cy, R, cx, cy, R * 2.4);
  arcG.addColorStop(0, 'rgba(255,255,255,.16)'); arcG.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = arcG; c.beginPath(); c.ellipse(cx, cy - R * 0.2, R * 2.6, R * 1.9, 0, Math.PI, 0); c.fill();
  // particules dessinées en traînées le long de leur orbite, regroupées par luminosité (rapide)
  const B = 6, back = Array.from({ length: B }, () => []), front = Array.from({ length: B }, () => []);
  const pos = (q, a, r) => { const ca = Math.cos(a), sa = Math.sin(a); if (sa < 0) { const lift = R * 1.16 + (r - 1.55 * R) * 0.3; return [cx + r * ca, cy - Math.abs(sa) * lift + q.j * R, 0]; } return [cx + r * ca, cy + sa * r * tilt + q.j * R, 1]; };
  const trail = 0.05 + 0.1 * (1 + p * 2);
  for (const q of S.parts) {
    const w = 1 / Math.pow(q.r, 1.5), a = q.a + spin * w, r = q.r * R, ca = Math.cos(a);
    const dop = 0.35 + 0.65 * (1 - ca) / 2, al = q.b * dop * (1.35 - (q.r - 1.55) / 2.4);
    const k = Math.max(0, Math.min(B - 1, Math.floor(al * B)));
    const p1 = pos(q, a - trail * (0.6 + w), r), p2 = pos(q, a, r);
    if (p1[2] !== p2[2]) continue;
    (p2[2] ? front : back)[k].push(p1[0], p1[1], p2[0], p2[1]);
    if (!p2[2]) { // reflet secondaire sous l'ombre + arrière plat très discret
      if (q.r < 2) front[Math.max(0, k - 3)].push(cx + R * 1.07 * Math.cos(a - trail), cy + Math.abs(Math.sin(a - trail)) * R * 1.05, cx + R * 1.07 * ca, cy + Math.abs(Math.sin(a)) * R * 1.05);
    }
  }
  const strokeSet = (set) => { for (let k = 0; k < B; k++) { const L = set[k]; if (!L.length) continue; c.globalAlpha = Math.min(1, (k + 1) / B * 1.15); c.beginPath(); for (let i = 0; i < L.length; i += 4) { c.moveTo(L[i], L[i + 1]); c.lineTo(L[i + 2], L[i + 3]); } c.stroke(); } };
  c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineWidth = (1.05 + zoom * 0.1) * d;
  strokeSet(back);
  // ombre du trou + anneau de photons
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fillStyle = '#000'; c.fill();
  c.shadowColor = 'rgba(255,255,255,.9)'; c.shadowBlur = 18 * d;
  c.lineWidth = 1.6 * d; c.strokeStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(cx, cy, R * 1.03, 0, Math.PI * 2); c.stroke();
  c.shadowBlur = 0;
  // brin d'ADN aspiré par le trou noir
  if (p < 0.8) drawDNA(c, S, cx, cy, R, d, t, p, W, H);
  // avant du disque, par-dessus l'ombre
  c.globalCompositeOperation = 'lighter'; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineWidth = (1.05 + zoom * 0.1) * d;
  strokeSet(front);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
}

function drawDNA(c, S, cx, cy, R, d, t, p, W, H) {
  const mobile = S.size[0] < 700;
  const k = ease(clamp01(p / 0.7));
  const sx = (mobile ? 0.28 : 0.3) * W, sy = (mobile ? 0.16 : 0.22) * H;
  const hx = sx + (cx - sx) * k, hy = sy + (cy - sy) * k;
  const dirx = cx - sx, diry = cy - sy, dl = Math.hypot(dirx, diry) || 1, ux = dirx / dl, uy = diry / dl;
  const L = Math.min(W, H) * 0.34 * (1 + k * 1.8) * (1 - k * 0.55), rad = Math.min(W, H) * 0.035 * (1 - k * 0.8);
  const ang = -0.9 + Math.sin(t * 0.3) * 0.08, ax = Math.cos(ang), ay = Math.sin(ang);
  // l'axe du brin s'aligne sur la direction du trou en s'étirant (spaghettification)
  const bx = ax * (1 - k) + ux * k, by = ay * (1 - k) + uy * k, bl = Math.hypot(bx, by) || 1, vx = bx / bl, vy = by / bl, nx = -vy, ny = vx;
  const fade = 1 - clamp01((k - 0.75) / 0.25);
  c.globalCompositeOperation = 'lighter'; c.fillStyle = '#fff';
  for (const s of S.dna) {
    const along = (s - 0.5) * L, ph = s * Math.PI * 7 + t * 1.4;
    for (const off of [0, Math.PI]) {
      const o = Math.cos(ph + off) * rad, z = Math.sin(ph + off);
      const x = hx + vx * along + nx * o, y = hy + vy * along + ny * o;
      const near = Math.hypot(x - cx, y - cy) / R;
      if (near < 1.02) continue;
      c.globalAlpha = (0.35 + 0.65 * (z + 1) / 2) * fade * clamp01(near - 1);
      const sz = (1.4 + (z + 1)) * d;
      c.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    }
    if (Math.round(s * 63) % 3 === 0) {
      const o1 = Math.cos(ph) * rad, o2 = Math.cos(ph + Math.PI) * rad;
      c.globalAlpha = 0.18 * fade;
      for (let u = 0.2; u < 0.85; u += 0.2) { const o = o1 + (o2 - o1) * u; c.fillRect(hx + vx * along + nx * o, hy + vy * along + ny * o, d, d); }
    }
  }
}

/* ───────── Son d'ambiance (WebAudio, aucun fichier) ───────── */
let au = null;
function toggleSound(btn) {
  if (au && au.on) { au.on = false; au.g.gain.setTargetAtTime(0, au.ctx.currentTime, 0.3); setTimeout(() => au && !au.on && au.ctx.suspend(), 900); }
  else {
    if (!au) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = new AC(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = 300; f.connect(g); g.connect(ctx.destination);
      [[55, 'sine', 0.5], [55.6, 'sine', 0.45], [82.4, 'triangle', 0.12], [110.3, 'sine', 0.08]].forEach(([fr, ty, v]) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = ty; o.frequency.value = fr; og.gain.value = v; o.connect(og); og.connect(f); o.start(); });
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), ch = buf.getChannelData(0);
      let b = 0; for (let i = 0; i < ch.length; i++) { b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02; ch[i] = b * 3; }
      const n = ctx.createBufferSource(), ng = ctx.createGain(); n.buffer = buf; n.loop = true; ng.gain.value = 0.35; n.connect(ng); ng.connect(f); n.start();
      au = { ctx, g, f, on: false };
    }
    au.ctx.resume(); au.on = true; au.g.gain.setTargetAtTime(0.09, au.ctx.currentTime, 0.6);
  }
  const on = !!(au && au.on);
  btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('on', on);
  btn.querySelector('em').textContent = on ? 'on' : 'off';
  btn.querySelector('small').textContent = on ? 'touche pour couper' : 'touche pour activer';
}
function updateSound(p, visible) {
  if (!au || !au.on) return;
  au.f.frequency.setTargetAtTime(220 + p * 1400, au.ctx.currentTime, 0.2);
  au.g.gain.setTargetAtTime(visible ? 0.07 + p * 0.06 : 0.025, au.ctx.currentTime, 0.4);
}
export function stopCosmosSound() { if (au && au.on && scene) toggleSound(scene.snd); }
