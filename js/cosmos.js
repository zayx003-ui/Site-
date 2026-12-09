// Style « Cosmos » : noir et blanc, fond spatial sur tout le site, et un accueil immersif
// où les canettes des UE flottent en apesanteur devant une planète.
// Canvas 2D uniquement (aucune librairie). Tout devient une image fixe si l'appareil demande
// de réduire les animations.
import { h } from './dom.js';
import { state } from './state.js';
import { getNow, todayKey, dayDiff, fmtNum, fmtDate, fmtTime, plural, parisParts } from './util.js';
import { upcomingExams, eventsOn, isCourse, nextCourse } from './calendar.js';
import { dangerResource } from './extras2.js';
import { canGlyph } from './extras.js';
import { FICHES } from './fiches-data.js';

export const isCosmos = () => state.prefs.look !== 'canette';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => t * t * (3 - 2 * t);
const cap1 = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ───────── Données ───────── */
function nextExam() {
  const t = todayKey();
  if (state.cal.status === 'ok') {
    const e = upcomingExams()[0];
    if (e) return { name: e.name.replace(/^(partiel|examen|ds)\s*[:·-]?\s*/i, ''), days: dayDiff(t, e.day) };
  }
  const f = FICHES.filter((x) => x.exam && x.exam.date >= t).sort((a, b) => a.exam.date.localeCompare(b.exam.date))[0];
  return f ? { name: f.title, days: dayDiff(t, f.exam.date) } : null;
}
const inDays = (d) => (d <= 0 ? 'aujourd’hui' : d === 1 ? 'demain' : `dans ${d} jours`);
function greeting() { const hr = parisParts(getNow()).h; return hr < 5 ? 'Bonne nuit' : hr < 18 ? 'Bonjour' : 'Bonsoir'; }
function todayLine() {
  if (state.cal.status !== 'ok') return 'Notes, planning et révisions du S3, au même endroit.';
  const evs = eventsOn(todayKey()).filter(isCourse), rest = evs.filter((e) => e.end > getNow());
  if (!evs.length) { const n = nextCourse(); return n ? `Pas de cours aujourd’hui. Prochaine séance : ${n.name}, ${dayDiff(todayKey(), n.day) === 1 ? 'demain' : 'le ' + fmtDate(n.day, { weekday: 'long', day: 'numeric' })} à ${fmtTime(n.startMin)}.` : 'Pas de cours aujourd’hui.'; }
  if (!rest.length) return `Journée terminée : ${plural(evs.length, 'séance')} aujourd’hui.`;
  return rest[0].start <= getNow() ? `En cours : ${rest[0].name}. Encore ${plural(rest.length, 'séance')} aujourd’hui.` : `Prochaine séance à ${fmtTime(rest[0].startMin)} : ${rest[0].name}.`;
}

/* ═════════ Fond spatial (tout le site) ═════════ */
let space = null;
export function ensureSpace() {
  const want = isCosmos() && !document.documentElement.classList.contains('is-widget');
  if (!want) { if (space) { space.cv.remove(); space = null; } return; }
  if (space) { if (!space.cv.isConnected) document.body.prepend(space.cv); return; }
  const cv = h('canvas', { class: 'cx-space', 'aria-hidden': 'true' });
  document.body.prepend(cv);
  space = { cv, w: 0, h: 0, d: 1, layers: null, neb: null, lastY: scrollY, vel: 0, shoot: null, nextShoot: performance.now() + 4000 };
  addEventListener('resize', () => { if (space) space.w = 0; }, { passive: true });
  startLoop();
}
function setupSpace(S) {
  const W = innerWidth, H = innerHeight, mobile = W < 700, d = Math.min(devicePixelRatio || 1, 1.5);
  S.w = W; S.h = H; S.d = d; S.cv.width = Math.round(W * d); S.cv.height = Math.round(H * d);
  seed = 11;
  const mk = (n, depth, smin, smax) => Array.from({ length: n }, () => ({ x: rnd(), y: rnd(), s: smin + rnd() * (smax - smin), b: 0.25 + rnd() * 0.75, f: 0.4 + rnd() * 2, ph: rnd() * 6.3, depth }));
  const k = mobile ? 0.5 : 1;
  S.layers = [mk(Math.round(260 * k), 0.015, 0.6, 1.1), mk(Math.round(120 * k), 0.04, 0.9, 1.6), mk(Math.round(36 * k), 0.09, 1.4, 2.3)];
  // nébuleuses et voie lactée en niveaux de gris, dessinées une seule fois
  const nb = document.createElement('canvas'), NW = Math.round(W * d * 0.5), NH = Math.round(H * d * 0.5 * 1.6);
  nb.width = NW; nb.height = NH; const c = nb.getContext('2d');
  for (let i = 0; i < 7; i++) {
    const x = (0.15 + rnd() * 0.85) * NW, y = (i / 7 + rnd() * 0.12) * NH, r = (0.18 + rnd() * 0.3) * Math.max(NW, NH * 0.6);
    const g = c.createRadialGradient(x, y, 0, x, y, r); const a = 0.035 + rnd() * 0.05;
    g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.5, `rgba(200,200,210,${a * 0.4})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, NW, NH);
  }
  for (let i = 0; i < (mobile ? 700 : 1600); i++) { // poussière d'étoiles le long d'une bande diagonale
    const u = rnd(), off = (rnd() + rnd() + rnd() - 1.5) * 0.16;
    c.fillStyle = `rgba(255,255,255,${0.05 + rnd() * 0.25})`; c.fillRect(u * NW, (0.15 + u * 0.55 + off) * NH, 1, 1);
  }
  S.neb = nb;
}
function drawSpace(S, now, rm) {
  if (!S.w || S.w !== innerWidth || Math.abs(S.h - innerHeight) > 120) setupSpace(S);
  const c = S.cv.getContext('2d'), d = S.d, W = S.cv.width, H = S.cv.height, y = scrollY;
  const dy = y - S.lastY; S.lastY = y; S.vel = S.vel * 0.85 + dy * 0.15;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const NH = S.neb.height * 2, ny = -((y * 0.03 * d) % Math.max(1, NH - H));
  c.globalAlpha = 1; c.drawImage(S.neb, 0, ny, W, NH);
  c.fillStyle = '#fff';
  const t = now / 1000, streak = rm ? 0 : Math.max(-60, Math.min(60, S.vel)) * d;
  for (const L of S.layers) for (const s of L) {
    const sy = ((s.y * H - y * s.depth * d * 10) % H + H) % H, sx = s.x * W;
    const tw = rm ? 1 : 0.65 + 0.35 * Math.sin(t * s.f + s.ph);
    c.globalAlpha = s.b * tw; const z = s.s * d;
    const len = Math.abs(streak) * s.depth * 6;
    if (len > 1.5) c.fillRect(sx, streak > 0 ? sy : sy - len, z * 0.8, len + z); else c.fillRect(sx, sy, z, z);
  }
  if (!rm) { // étoile filante de temps en temps
    if (!S.shoot && now > S.nextShoot) S.shoot = { x: (0.2 + Math.random() * 0.7) * W, y: Math.random() * H * 0.4, vx: -(0.6 + Math.random() * 0.5) * W, vy: (0.25 + Math.random() * 0.2) * H, t0: now, dur: 900 };
    if (S.shoot) {
      const q = S.shoot, k = (now - q.t0) / q.dur;
      if (k >= 1) { S.shoot = null; S.nextShoot = now + 6000 + Math.random() * 9000; }
      else {
        const x = q.x + q.vx * k, yy = q.y + q.vy * k, g = c.createLinearGradient(x, yy, x - q.vx * 0.12, yy - q.vy * 0.12);
        g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.globalAlpha = Math.sin(k * Math.PI); c.strokeStyle = g; c.lineWidth = 1.4 * d; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - q.vx * 0.12, yy - q.vy * 0.12); c.stroke();
      }
    }
  }
  c.globalAlpha = 1;
}

/* ═════════ Accueil : canettes en apesanteur ═════════ */
let scene = null;
function buildScene(ctx) {
  const cv = h('canvas', { class: 'cx-canvas', 'aria-hidden': 'true' });
  const hud = h('dl', { class: 'cx-hud', 'aria-label': 'Indicateurs' });
  const kicker = h('p', { class: 'cx-kicker' }), title = h('h1', { class: 'cx-title' }), line = h('p', { class: 'cx-line' });
  const score = h('div', { class: 'cx-score' });
  const cta = h('div', { class: 'cx-cta' },
    h('button', { type: 'button', class: 'cx-pill', onclick: () => ctx.go('notes') }, 'Mes notes →'),
    h('button', { type: 'button', class: 'cx-pill ghost', onclick: () => ctx.go('revisions') }, 'Réviser'));
  const head = h('div', { class: 'cx-head' }, kicker, title, line, score, cta);
  const orbit = h('div', { class: 'cx-orbit', role: 'group', 'aria-label': 'Moyennes provisoires des UE' });
  const note = h('p', { class: 'cx-orbit-note' }, 'Une canette par UE, remplie selon ta moyenne · le pointillé, c’est 10.');
  const snd = h('button', { type: 'button', class: 'cx-sound', 'aria-pressed': 'false', onclick: () => toggleSound(snd) },
    h('span', { class: 'cx-bars', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')), h('b', null, 'SON'), h('em', null, 'off'), h('small', null, 'touche pour activer'));
  const skip = h('button', { type: 'button', class: 'cx-skip', onclick: () => document.querySelector('.cx-board')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }) }, 'défile ↓');
  const stick = h('div', { class: 'cx-stick' }, cv, head, h('div', { class: 'cx-orbit-wrap' }, orbit, note), hud, skip, snd);
  scene = { el: h('section', { class: 'cx-intro', 'aria-label': 'Accueil' }, stick), cv, hud, kicker, title, line, score, head, orbit, note, snd, skip, p: 0, sig: '', planet: null, size: [0, 0] };
  startLoop();
}
function fillScene(ctx) {
  const g = state.grades, m = g.status === 'ok' ? g.model : null, x = nextExam(), nm = state.prefs.name.trim();
  scene.kicker.textContent = ['BIO CAMPUS', 'BUT Génie bio · S3', cap1(fmtDate(todayKey(), { weekday: 'long', day: 'numeric', month: 'long' }))].join(' · ');
  scene.title.textContent = `${greeting()}${nm ? ' ' + nm : ''}.`;
  scene.line.textContent = todayLine();
  const gen = m ? m.general.avg : null;
  const nOk = m ? m.ues.filter((u) => u.avg != null && u.avg >= 10).length : 0, nGr = m ? m.ues.filter((u) => u.avg != null).length : 0;
  scene.score.replaceChildren(
    h('span', { class: 'cx-score-v num' + (gen == null ? '' : gen >= 10 ? ' ok' : ' warn') }, gen == null ? (g.status === 'error' ? '–' : '…') : fmtNum(gen)),
    h('span', { class: 'cx-score-l' }, h('b', null, '/20'), 'moyenne générale provisoire'),
    m ? h('button', { type: 'button', class: 'cx-chip', onclick: () => ctx.go('notes') }, `${nOk}/${nGr || m.ues.length} UE à 10 ou plus`) : null);
  const sig = m ? m.ues.map((u) => u.ue + ':' + u.avg + ':' + (state.goals[u.ue] ?? '')).join('|') : g.status;
  if (sig !== scene.sig) {
    scene.sig = sig;
    scene.orbit.replaceChildren(...(m ? m.ues.map((u, i) => h('div', { class: 'cx-can', style: { '--i': i } }, h('div', { class: 'cx-float' }, canGlyph(u, { onClick: () => ctx.go('notes') })))) : [h('div', { class: 'skel tall' })]));
  }
  const row = (k, v, cls) => [h('dt', null, k), h('dd', { class: cls || null }, v)];
  scene.hud.replaceChildren(
    ...row('moyenne', gen != null ? fmtNum(gen) : '–', gen != null ? (gen >= 10 ? 'ok' : 'warn') : ''),
    ...row('partiel', x ? (x.days <= 0 ? 'J' : 'J-' + x.days) : '–'),
    ...row('altitude', h('span', { class: 'cx-alt' }, '0 km')),
    ...row('gravité', h('span', { class: 'cx-g' }, '0,98 g')));
}
export function cosmosIntro(ctx) { if (!scene) buildScene(ctx); fillScene(ctx); return scene.el; }

/* ───────── Planète à anneaux en noir et blanc (dessinée une fois) ───────── */
function planetSprite(R, d) {
  const pad = R * 0.95, S = Math.ceil((R + pad) * 2 * d), cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  const c = cv.getContext('2d'), o = S / 2, r = R * d; seed = 5;
  const ring = (front) => {
    c.save(); c.translate(o, o); c.rotate(-0.32); c.scale(1, 0.24);
    for (let k = 0; k < 5; k++) {
      c.lineWidth = r * (0.05 + (k % 2) * 0.04); c.strokeStyle = `rgba(255,255,255,${[0.5, 0.25, 0.42, 0.18, 0.3][k]})`;
      c.beginPath(); c.arc(0, 0, r * (1.35 + k * 0.13), front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2); c.stroke();
    }
    c.restore();
  };
  ring(false);
  c.save(); c.beginPath(); c.arc(o, o, r, 0, Math.PI * 2); c.clip();
  const g = c.createRadialGradient(o - r * 0.45, o - r * 0.5, r * 0.1, o, o, r * 1.1);
  g.addColorStop(0, '#f2f2f2'); g.addColorStop(0.45, '#9a9a9f'); g.addColorStop(1, '#1c1c1f');
  c.fillStyle = g; c.fillRect(o - r, o - r, 2 * r, 2 * r);
  for (let i = 0; i < 9; i++) { const by = o - r + (i / 9) * 2 * r + rnd() * r * 0.1, bh = r * (0.08 + rnd() * 0.14), bg = c.createLinearGradient(0, by, 0, by + bh), col = i % 2 ? '255,255,255' : '0,0,0', al = 0.03 + rnd() * 0.05; bg.addColorStop(0, `rgba(${col},0)`); bg.addColorStop(0.5, `rgba(${col},${al})`); bg.addColorStop(1, `rgba(${col},0)`); c.fillStyle = bg; c.fillRect(o - r, by, 2 * r, bh); }
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.28, dd = Math.sqrt(rnd()) * r * 0.9, x = o + Math.cos(a) * dd, y = o + Math.sin(a) * dd, cr = r * (0.03 + rnd() * 0.09);
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.arc(x, y, cr, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = cr * 0.25; c.beginPath(); c.arc(x - cr * 0.15, y - cr * 0.15, cr, 3.3, 5.6); c.stroke();
  }
  const sh = c.createLinearGradient(o - r * 0.2, o - r * 0.4, o + r, o + r * 0.6);
  sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(0.55, 'rgba(0,0,0,.55)'); sh.addColorStop(1, 'rgba(0,0,0,.95)');
  c.fillStyle = sh; c.fillRect(o - r, o - r, 2 * r, 2 * r);
  c.restore();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.2 * d; c.beginPath(); c.arc(o, o, r + 0.5 * d, 3.5, 5.4); c.stroke();
  ring(true);
  return cv;
}
function drawIntro(S, now, rm) {
  const W = S.cv.clientWidth, H = S.cv.clientHeight, d = Math.min(devicePixelRatio || 1, 1.5), mobile = W < 700;
  if (S.size[0] !== W || S.size[1] !== H) {
    S.size = [W, H]; S.cv.width = Math.round(W * d); S.cv.height = Math.round(H * d);
    S.planet = planetSprite(mobile ? W * 0.2 : Math.min(W * 0.17, H * 0.3), d);
    seed = 3; S.warp = Array.from({ length: mobile ? 90 : 180 }, () => ({ x: rnd() * 2 - 1, y: rnd() * 2 - 1, z: rnd() }));
  }
  const c = S.cv.getContext('2d'), e = ease(S.p), t = now / 1000, CW = S.cv.width, CH = S.cv.height;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, CW, CH);
  // traînées d'étoiles : on « avance » quand on défile
  const speed = rm ? 0 : 0.0012 + Math.min(0.05, Math.abs(space ? space.vel : 0) * 0.0008) + Math.sin(S.p * Math.PI) * 0.008;
  const cx = CW / 2, cy = CH * 0.45, f = CW * 0.25;
  c.strokeStyle = '#fff'; c.lineCap = 'round';
  for (const s of S.warp) {
    const z0 = s.z; s.z -= speed; if (s.z <= 0.02) { s.z = 1; s.x = rnd() * 2 - 1; s.y = rnd() * 2 - 1; continue; }
    c.globalAlpha = Math.min(1, (1 - s.z) * 1.2) * 0.7; c.lineWidth = (1 - s.z) * 2 * d;
    c.beginPath(); c.moveTo(cx + (s.x / z0) * f, cy + (s.y / z0) * f); c.lineTo(cx + (s.x / s.z) * f + 0.1, cy + (s.y / s.z) * f + 0.1); c.stroke();
  }
  // planète : se lève et grossit quand on descend
  const P = S.planet, pw = P.width * (1 + e * 0.6);
  const px = (mobile ? 0.74 : 0.76) * CW - pw / 2 + (rm ? 0 : Math.sin(t * 0.15) * 6 * d);
  const py = (mobile ? 0.56 : 0.42) * CH - pw / 2 - e * CH * 0.3;
  c.globalAlpha = 1; c.drawImage(P, px, py, pw, pw);
}
function overlay(S) {
  const p = S.p;
  S.head.style.opacity = (1 - clamp01(p / 0.35)).toFixed(3);
  S.head.style.transform = `translateY(${(-p * 140).toFixed(1)}px)`;
  S.head.style.visibility = p > 0.37 ? 'hidden' : '';
  S.note.style.opacity = (1 - clamp01(p / 0.15)).toFixed(3);
  const cans = S.orbit.querySelectorAll('.cx-can'), n = cans.length, e = ease(clamp01(p / 0.85));
  cans.forEach((el, i) => {
    const side = (i - (n - 1) / 2) / Math.max(1, (n - 1) / 2);
    el.style.transform = `translate(${(side * e * 22).toFixed(2)}vw, ${(-e * (30 + Math.abs(side) * 12 + (i % 2) * 10)).toFixed(2)}vh) rotate(${(e * side * 40 + e * (i % 2 ? 18 : -18)).toFixed(1)}deg) scale(${(1 + e * 0.3).toFixed(3)})`;
    el.style.opacity = (1 - clamp01((p - 0.78) / 0.2)).toFixed(3);
  });
  S.skip.style.opacity = (1 - clamp01(p / 0.08)).toFixed(3);
  const alt = S.hud.querySelector('.cx-alt'), g = S.hud.querySelector('.cx-g');
  if (alt) alt.textContent = fmtNum(Math.round(ease(p) * 400), 0) + ' km';
  if (g) g.textContent = fmtNum(Math.max(0, 0.98 * (1 - p * 1.15)), 2) + ' g';
}

/* ───────── Bilan qui s'allume mot par mot ───────── */
export function cosmosSay() {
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
  if (x) parts.push(`Prochain partiel : ${x.name}, ${inDays(x.days)}.`, FICHES.some((f) => f.title.toLowerCase() === x.name.toLowerCase()) ? 'La fiche est prête.' : 'Une étape à la fois.');
  const words = parts.join(' ').split(/\s+/);
  const p = h('p', { class: 'cx-say-p' }, words.flatMap((w, i) => [h('span', { class: 'w' }, w), i < words.length - 1 ? ' ' : '']));
  return h('section', { class: 'cx-say', 'aria-label': 'Bilan' }, h('div', { class: 'cx-say-in' }, h('p', { class: 'cx-label' }, 'bilan de mission'), p));
}

/* ───────── Boucle unique ───────── */
let loopOn = false;
function startLoop() {
  if (loopOn) return; loopOn = true;
  let odd = false;
  const frame = (now) => {
    requestAnimationFrame(frame);
    if (document.hidden || !isCosmos()) return;
    const rm = reduced();
    odd = !odd;
    if (space && space.cv.isConnected) {
      const moving = Math.abs(scrollY - space.lastY) > 0.5 || Math.abs(space.vel) > 0.3;
      // 30 images/s au repos (économie de batterie), 60 quand on défile ; image fixe si animations réduites
      if (rm ? (moving || !space.drawn) : (moving || odd)) { drawSpace(space, now, rm); space.drawn = true; }
    }
    if (scene && scene.el.isConnected) {
      const r = scene.el.getBoundingClientRect(), span = r.height - innerHeight;
      scene.p = span > 0 ? clamp01(-r.top / span) : 0;
      if (r.bottom > 0 && r.top < innerHeight && (!rm || !scene.drawn || scene.size[0] !== scene.cv.clientWidth)) { drawIntro(scene, now, rm); scene.drawn = true; }
      overlay(scene);
      updateSound(scene.p, r.bottom > innerHeight * 0.3);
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
