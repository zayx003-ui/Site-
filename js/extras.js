// Petits plus du look « canette » : nouvelles notes, confettis, sons, classement estimé, canettes,
// mode Partiels, objectifs par UE, pauses entre les cours.
import { h, s as sv, icon } from './dom.js';
import { state, setGoal, setPref } from './state.js';
import { store, fmtNum, getNow, todayKey, dayDiff, fmtDate, fmtDur, cap, plural, fmtTime } from './util.js';
import { neededForUE } from './math.js';
import { card, btn, emptyState } from './components.js';
import { upcomingExams, eventsOn } from './calendar.js';
import { minForExam, minList } from './extras3.js';
import { starJar } from './starjar.js';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── Nouvelles notes depuis la dernière visite ───────── */
const SEEN = 'bc.seen';
let fresh = null; // Set des clés « nouvelles » pour cette visite
export const gradeKey = (res, ev) => `${res.code}|${ev.name}|${ev.v}`;
export function computeFresh(model) {
  if (fresh) return fresh;
  const keys = model.graded.map((x) => gradeKey(x.res, x.ev));
  let prev = null;
  try { prev = store.json(SEEN, null); } catch (e) { prev = null; }
  fresh = new Set(Array.isArray(prev) ? keys.filter((k) => !prev.includes(k)) : []); // 1re visite : rien n'est « nouveau »
  try { store.setJson(SEEN, keys); } catch (e) { /* stockage indisponible */ }
  return fresh;
}
export const isFresh = (res, ev) => !!fresh && fresh.has(gradeKey(res, ev));
export const newBadge = () => h('span', { class: 'new-badge' }, 'NEW');

/* ───────── Confettis (une fois par visite, si une nouvelle note ≥ 10) ───────── */
let confettiDone = false;
export function celebrate(model) {
  if (confettiDone || reduced()) return;
  const good = model.graded.filter((x) => isFresh(x.res, x.ev) && x.ev.v >= 10);
  if (!good.length) return;
  confettiDone = true;
  const cv = h('canvas', { class: 'confetti', 'aria-hidden': 'true' });
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = (cv.width = innerWidth * dpr), H = (cv.height = innerHeight * dpr);
  const cols = ['#FF6B2C', '#FF4F9A', '#FFCF3D', '#2BC48A', '#4C86FF', '#9B6BFF'];
  const ps = Array.from({ length: 160 }, (_, i) => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35, vx: (Math.random() - 0.5) * 22 * dpr, vy: (-Math.random() * 18 - 8) * dpr, r: (4 + Math.random() * 6) * dpr, c: cols[i % cols.length], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 }));
  const t0 = performance.now();
  const step = (t) => {
    ctx.clearRect(0, 0, W, H);
    ps.forEach((p) => { p.vy += 0.6 * dpr; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
    if (t - t0 < 3200) requestAnimationFrame(step); else cv.remove();
  };
  requestAnimationFrame(step);
  sfx('pop');
}

/* ───────── Sons discrets (désactivés par défaut) ───────── */
let ac = null;
export function sfx(kind = 'psst') {
  if (!state.prefs.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t = ac.currentTime, dur = kind === 'pop' ? 0.12 : 0.28;
    if (kind === 'pop') {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(980, t + dur);
      g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur);
      return;
    }
    // « pschitt » : bruit blanc filtré, très court
    const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'highpass'; f.frequency.value = 2600; g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.buffer = buf; src.connect(f).connect(g).connect(ac.destination); src.start(t);
  } catch (e) { /* audio indisponible */ }
}
export function installSfx() {
  document.addEventListener('click', (e) => {
    if (!state.prefs.sound) return;
    if (e.target.closest('.can,.nav-item,.tab,.sticker-btn,.shortcut,.btn.primary,.mq-item')) sfx('psst');
  }, true);
}

/* ───────── Classement estimé (à partir de meilleure / pire / moyenne) ───────── */
// Approximation : répartition supposée normale ; l'écart-type est estimé à partir de l'écart
// meilleure note – moyenne (≈ 2,2 écarts-types pour une promo d'une soixantaine d'étudiants).
function phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
export function estimateTop(ev) {
  if (ev.v == null || !ev.hasPromo || ev.best == null || ev.promo == null) return null;
  const sd = Math.max(0.8, (ev.best - ev.promo) / 2.2, (ev.promo - (ev.worst ?? ev.promo)) / 3);
  const above = 1 - phi((ev.v - ev.promo) / sd); // part de la promo au-dessus de moi
  return Math.max(1, Math.min(99, Math.round(above * 100)));
}
export function rankBadge(ev) {
  const p = estimateTop(ev);
  if (p == null) return null;
  const tone = p <= 33 ? 'ok' : p <= 66 ? 'mid' : 'warn';
  return h('span', { class: 'rank-badge ' + tone, title: 'Estimation à partir de la meilleure note, de la pire et de la moyenne de la promo' }, p <= 50 ? `≈ top ${p} %` : `≈ ${100 - p} % sous moi`);
}

/* ───────── Canette (moyenne d'UE) ───────── */
let canSeq = 0;
export function canGlyph(u, { onClick, size = '' } = {}) {
  if (state.prefs.look !== 'canette') return starJar(u, { onClick, size }); // style Cosmos : bocal d'étoiles
  const v = u.avg, lvl = v == null ? 0 : Math.max(0, Math.min(1, v / 20));
  // Canette réaliste vue de face : couvercle et fond en aluminium, corps transparent qui laisse voir
  // le liquide (sa hauteur = la moyenne de l'UE), ombrage cylindrique et reflets.
  const H = 160, yTop = 30, yBot = 146, liquidY = yTop + (yBot - yTop) * (1 - lvl), yAt = (g) => yTop + (yBot - yTop) * (1 - g / 20);
  const id = 'cl' + (++canSeq);
  const tone = v == null ? 'none' : v >= 10 ? 'ok' : 'warn';
  const goal = state.goals[u.ue];
  const m = state.grades.status === 'ok' ? state.grades.model : null;
  const fizz = !!(m && fresh && m.graded.some((x) => (x.res.coef?.[u.ue] || 0) > 0 && fresh.has(gradeKey(x.res, x.ev))));
  const body = 'M14 15 C9 18 6 23 6 31 L6 137 C6 145 9 149 15 151.5 L65 151.5 C71 149 74 145 74 137 L74 31 C74 23 71 18 66 15 Z';
  const stops = (arr) => arr.map(([o, c, a]) => sv('stop', { offset: o, 'stop-color': c, 'stop-opacity': a ?? 1 }));
  return h(onClick ? 'button' : 'span', { type: onClick ? 'button' : null, class: `can can-${u.idx} tone-${tone} ${size}${fizz ? ' fizz' : ''}`, style: { '--d': ((u.idx - 1) * 0.12) + 's' }, onclick: onClick || null,
    'aria-label': `${u.ue} : ${v == null ? 'pas encore de note' : fmtNum(v) + ' sur 20'}${goal != null ? ', objectif ' + fmtNum(goal, goal % 1 ? 1 : 0) : ''}` },
    sv('svg', { viewBox: `0 0 80 ${H}`, class: 'can-svg can-real', 'aria-hidden': 'true' },
      sv('defs', null,
        sv('clipPath', { id }, sv('path', { d: body })),
        sv('linearGradient', { id: id + 'm', x1: '0', x2: '1', y1: '0', y2: '0' }, stops([[0, '#6d6d73'], [0.18, '#d9d9de'], [0.32, '#f7f7f9'], [0.5, '#a9a9b0'], [0.72, '#e8e8ec'], [0.9, '#8d8d94'], [1, '#5f5f66']])),
        sv('linearGradient', { id: id + 'c', x1: '0', x2: '1', y1: '0', y2: '0' }, stops([[0, '#000', 0.55], [0.12, '#000', 0.18], [0.3, '#fff', 0.1], [0.55, '#000', 0], [0.85, '#000', 0.25], [1, '#000', 0.6]])),
        sv('linearGradient', { id: id + 's', x1: '0', x2: '0', y1: '0', y2: '1' }, stops([[0, '#fff', 0], [0.12, '#fff', 0.75], [0.8, '#fff', 0.45], [1, '#fff', 0]]))),
      // corps « verre »
      sv('path', { d: body, class: 'can-body' }),
      sv('g', { 'clip-path': `url(#${id})` },
        sv('rect', { x: 0, y: liquidY, width: 80, height: H, class: 'can-liquid' }),
        lvl > 0 ? sv('ellipse', { cx: 40, cy: liquidY, rx: 36, ry: 3.2, class: 'can-surface' }) : null,
        [0, 1, 2, 3, 4, 5].map((b) => sv('circle', { cx: 16 + b * 10 + (b % 2) * 3, cy: yBot - 6 - (b % 3) * 5, r: 0.9 + (b % 3) * 0.6, class: 'can-bubble', style: `--b:${b}` })),
        sv('line', { x1: 6, x2: 74, y1: yAt(10), y2: yAt(10), class: 'can-ten' }),
        goal != null ? sv('line', { x1: 6, x2: 74, y1: yAt(goal), y2: yAt(goal), class: 'can-goal' }) : null,
        sv('rect', { x: 0, y: 0, width: 80, height: H, fill: `url(#${id}c)` }),
        sv('rect', { x: 14, y: 34, width: 5, height: 104, rx: 2.5, fill: `url(#${id}s)`, class: 'can-spec' }),
        sv('rect', { x: 62, y: 40, width: 1.8, height: 90, rx: 0.9, fill: `url(#${id}s)`, opacity: 0.45 })),
      // graduation « 10 » sur le côté
      sv('g', { class: 'can-scale' }, sv('line', { x1: 74, x2: 78, y1: yAt(10), y2: yAt(10) }), sv('text', { x: 79, y: yAt(10) - 2.5, 'text-anchor': 'end' }, '10')),
      // fond en aluminium
      sv('path', { d: 'M8 141 C9 147 12 150 15 151.5 L65 151.5 C68 150 71 147 72 141 Z', fill: `url(#${id}m)`, class: 'can-metal' }),
      sv('ellipse', { cx: 40, cy: 151.5, rx: 25, ry: 3.2, fill: `url(#${id}m)`, class: 'can-metal' }),
      // épaule + couvercle en aluminium
      sv('path', { d: 'M14 15 C9 18 6 23 6 31 L74 31 C74 23 71 18 66 15 Z', fill: `url(#${id}m)`, class: 'can-metal' }),
      sv('ellipse', { cx: 40, cy: 15, rx: 26, ry: 5.2, fill: `url(#${id}m)`, class: 'can-metal can-lid' }),
      sv('ellipse', { cx: 40, cy: 15.4, rx: 21.5, ry: 3.8, class: 'can-lid-in' }),
      sv('g', { class: 'can-pull' },
        sv('rect', { x: 32, y: 11.6, width: 17, height: 6.4, rx: 3.2, fill: `url(#${id}m)` }),
        sv('ellipse', { cx: 44.5, cy: 14.8, rx: 2.6, ry: 1.5, class: 'can-hole' }),
        sv('circle', { cx: 36.5, cy: 14.8, r: 1.2, class: 'can-rivet' })),
      sv('path', { d: body, class: 'can-outline' })),
    fizz ? h('span', { class: 'can-fizz', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i'), h('i')) : null,
    h('span', { class: 'can-v num' }, v == null ? '–' : fmtNum(v)),
    h('span', { class: 'can-n' }, u.ue));
}

/* ───────── Mode Partiels : prochain examen + note à viser ───────── */
export function examCard(ctx) {
  if (state.cal.status !== 'ok') return null;
  const ex = upcomingExams(getNow())[0];
  if (!ex) return null;
  const m = state.grades.status === 'ok' ? state.grades.model : null;
  const res = m && ex.code ? m.byCode.get(ex.code) : null;
  const ms = ex.start - getNow(), days = Math.floor(ms / 864e5), hours = Math.floor((ms % 864e5) / 36e5);
  const ues = res ? Object.keys(res.coef || {}) : [];
  const needRows = m ? ues.map((ue) => {
    const u = m.ues.find((x) => x.ue === ue); const target = state.goals[ue] ?? 10;
    const r = neededForUE(m.resources, ue, target, u.expected);
    const txt = r.status === 'reached' ? 'déjà assuré' : r.status === 'impossible' ? 'hors d’atteinte' : r.x != null ? `${fmtNum(r.x)}/20` : '–';
    return h('li', null, h('b', null, ue), h('span', null, `pour ${fmtNum(target, target % 1 ? 1 : 0)} : `), h('strong', { class: 'num ' + (r.status === 'hard' || r.status === 'impossible' ? 'warn' : 'ok') }, txt));
  }) : [];
  return h('section', { class: 'exam-card', 'aria-label': 'Prochain partiel' },
    h('div', { class: 'exam-count' }, h('span', { class: 'exam-big num' }, days > 0 ? String(days) : String(Math.max(0, hours))), h('span', { class: 'exam-unit' }, days > 0 ? (days > 1 ? 'jours' : 'jour') : (hours > 1 ? 'heures' : 'heure'))),
    h('div', { class: 'exam-main' },
      h('p', { class: 'sticker exam-tag' }, 'Mode partiels'),
      h('h2', null, ex.name),
      h('p', { class: 'exam-when' }, `${cap(fmtDate(ex.day, { weekday: 'long', day: 'numeric', month: 'long' }))} · ${fmtTime(ex.startMin)}${ex.room ? ' · ' + ex.room : ''}`),
      ((mins) => mins && mins.length ? h('div', { class: 'exam-need' }, h('p', null, 'Note minimale à ce partiel (avec tes notes actuelles) :'), minList(mins)) : null)(m && ex.code ? minForExam(m, ex.code) : null),
      needRows.length ? h('div', { class: 'exam-need' }, h('p', null, 'Note moyenne à viser sur tout ce qui reste de l’UE :'), h('ul', null, needRows)) : null,
      h('div', { class: 'exam-act' }, btn('Simuler', { ic: 'target', onClick: () => (res && ctx.goSim ? ctx.goSim(res.code) : ctx.go('sim')) }), btn('Tous les examens', { onClick: () => ctx.go('planning') }))));
}

/* ───────── Objectifs par UE ───────── */
const GOALS = [10, 11, 12, 13, 14, 15, 16];
export function goalsUECard(ctx) {
  const g = state.grades;
  if (g.status !== 'ok') return null;
  const m = g.model;
  const rows = m.ues.map((u) => {
    const goal = state.goals[u.ue];
    const r = goal != null ? neededForUE(m.resources, u.ue, goal, u.expected) : null;
    const gap = goal != null && u.avg != null ? u.avg - goal : null;
    const sel = h('select', { class: 'input goal-sel', 'aria-label': `Objectif pour ${u.ue}`, onchange: (e) => { const v = e.target.value; setGoal(u.ue, v === '' ? null : Number(v)); ctx.rerender(); } },
      h('option', { value: '' }, 'Aucun'), GOALS.map((x) => h('option', { value: String(x), selected: goal === x ? '' : null }, `${x}/20`)));
    const txt = r == null ? 'Choisis un objectif' : r.status === 'reached' ? 'Objectif assuré' : r.status === 'impossible' ? 'Objectif hors d’atteinte' : r.status === 'complete' ? (r.reached ? 'Atteint' : 'Non atteint') : r.x != null ? `Il faut ${fmtNum(r.x)}/20 sur le reste` : '–';
    return h('li', { class: 'goal-row' },
      h('span', { class: 'goal-ue' }, u.ue),
      h('span', { class: 'goal-avg num' }, u.avg == null ? '–' : fmtNum(u.avg)),
      sel,
      h('span', { class: 'goal-gap num ' + (gap == null ? '' : gap >= 0 ? 'ok' : 'warn') }, gap == null ? '' : (gap >= 0 ? '+' : '−') + fmtNum(Math.abs(gap))),
      h('span', { class: 'goal-txt' }, txt));
  });
  return card('Mes objectifs par UE', h('div', null, h('ul', { class: 'goals-ue' }, rows), h('p', { class: 'muted small' }, 'Enregistrés sur cet appareil. L’objectif apparaît aussi en trait rose sur les canettes.')), { icon: 'target', sub: 'Écart avec ta moyenne actuelle et note à viser sur ce qui reste' });
}

/* ───────── Pauses entre deux cours ───────── */
export function gapBetween(a, b) {
  const gap = b.startMin - a.endMin;
  return gap >= 15 ? gap : 0;
}
export const gapPill = (min) => h('div', { class: 'gap-pill', role: 'note' }, icon('clock', 14), `${min >= 60 ? 'Pause de ' + fmtDur(min) : min + ' min de pause'}`);
