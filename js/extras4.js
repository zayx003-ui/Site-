// Niveaux / XP / défi de la semaine, flashcards, constellation des UE, saut en hyperespace.
import { h, s as sv, icon, toast } from './dom.js';
import { state } from './state.js';
import { store, todayKey, addDays, fmtNum } from './util.js';
import { card } from './components.js';

/* ═════════ XP et niveaux ═════════ */
const XKEY = 'bc.xp';
const LEVELS = ['Recrue', 'Cadet de l’espace', 'Pilote', 'Navigatrice·eur', 'Commandant', 'Astronaute', 'Explorateur', 'Capitaine de station', 'Légende cosmique'];
const load = () => { try { return { xp: 0, days: {}, wk: null, perfect: 0, fcTotal: 0, done: {}, ...(store.json(XKEY, {}) || {}) }; } catch (e) { return { xp: 0, days: {}, wk: null, perfect: 0, fcTotal: 0, done: {} }; } };
const save = (x) => { try { store.setJson(XKEY, x); } catch (e) { /* */ } };
export const xpFor = (n) => 50 * n * (n - 1); // XP total pour atteindre le niveau n
export function levelOf(xp) { let n = 1; while (xp >= xpFor(n + 1)) n++; return { n, name: LEVELS[Math.min(n - 1, LEVELS.length - 1)], from: xpFor(n), to: xpFor(n + 1) }; }
function weekKey(d = todayKey()) { const t = new Date(d + 'T12:00:00Z'), day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day + 3); const y = t.getUTCFullYear(), w1 = new Date(Date.UTC(y, 0, 4)); return `${y}-W${String(1 + Math.round(((t - w1) / 864e5 - 3 + ((w1.getUTCDay() + 6) % 7)) / 7)).padStart(2, '0')}`; }
const CHALLENGES = [
  { t: 'Corriger 2 QCM de fin de fiche', k: 'qcm', n: 2 },
  { t: 'Retourner 40 flashcards', k: 'fc', n: 40 },
  { t: 'Maîtriser 3 parties de fiche', k: 'parts', n: 3 },
  { t: 'Réviser 4 jours différents', k: 'days', n: 4 },
  { t: 'Gagner 150 XP', k: 'xp', n: 150 },
  { t: 'Faire un QCM avec au moins 75 % de bonnes réponses', k: 'good', n: 1 },
];
export function challenge(x = load()) {
  const key = weekKey(), num = +key.slice(-2), c = CHALLENGES[num % CHALLENGES.length];
  const wk = x.wk && x.wk.key === key ? x.wk : { key, qcm: 0, fc: 0, parts: 0, days: [], xp: 0, good: 0, won: false };
  const v = c.k === 'days' ? wk.days.length : wk[c.k] || 0;
  return { ...c, v: Math.min(v, c.n), ok: v >= c.n, wk };
}
export function addXP(n, kind, extra = {}) {
  const x = load(), before = levelOf(x.xp).n, t = todayKey();
  const ch = challenge(x), wk = ch.wk;
  x.xp += n; x.days[t] = (x.days[t] || 0) + n;
  wk.xp += n; if (!wk.days.includes(t)) wk.days.push(t);
  if (kind) wk[kind] = (wk[kind] || 0) + (extra.count ?? 1);
  if (extra.good) wk.good = (wk.good || 0) + 1;
  if (extra.perfect) x.perfect = (x.perfect || 0) + 1;
  if (kind === 'fc') x.fcTotal = (x.fcTotal || 0) + (extra.count ?? 1);
  x.wk = wk;
  const after = challenge(x);
  if (after.ok && !wk.won) { wk.won = true; x.xp += 50; setTimeout(() => toast('Défi de la semaine réussi : +50 XP 🚀', 'ok'), 400); }
  save(x);
  const lv = levelOf(x.xp);
  if (lv.n > before) setTimeout(() => toast(`Niveau ${lv.n} : ${lv.name} ! 🌌`, 'ok'), 700);
  return x;
}
export function streak(x = load()) { let n = 0, d = todayKey(); if (!x.days[d]) d = addDays(d, -1); while (x.days[d]) { n++; d = addDays(d, -1); } return n; }
export const xpStats = () => { const x = load(); return { ...x, level: levelOf(x.xp), streak: streak(x) }; };

export function xpCard() {
  const x = load(), lv = levelOf(x.xp), ch = challenge(x), st = streak(x);
  const pct = Math.round((x.xp - lv.from) / (lv.to - lv.from) * 100);
  return h('section', { class: 'xp-card', 'aria-label': 'Niveau et défi de la semaine' },
    h('div', { class: 'xp-lv' }, h('span', { class: 'xp-n num' }, String(lv.n)), h('span', { class: 'xp-k' }, 'niveau')),
    h('div', { class: 'xp-main' },
      h('p', { class: 'xp-name' }, lv.name, st ? h('span', { class: 'xp-streak' }, `🔥 ${st} jour${st > 1 ? 's' : ''}`) : null),
      h('div', { class: 'xp-bar', role: 'progressbar', 'aria-valuemin': String(lv.from), 'aria-valuemax': String(lv.to), 'aria-valuenow': String(x.xp), 'aria-label': 'XP' }, h('i', { style: { width: pct + '%' } })),
      h('p', { class: 'xp-sub muted small' }, `${x.xp} XP · encore ${lv.to - x.xp} pour le niveau ${lv.n + 1}`),
      h('p', { class: 'xp-ch' + (ch.ok ? ' ok' : '') }, h('b', null, ch.ok ? '✓ Défi réussi : ' : '🎯 Défi de la semaine : '), ch.t, h('span', { class: 'num' }, ` ${ch.v}/${ch.n}`))));
}
export const XP_HELP = 'XP : partie de fiche maîtrisée +20 · bonne réponse au QCM +3 · flashcard sue +2 · défi de la semaine +50.';

/* ═════════ Flashcards (boîtes de Leitner, d'après le QCM de la fiche) ═════════ */
const FKEY = 'bc.fc';
const fcLoad = () => { try { return store.json(FKEY, {}) || {}; } catch (e) { return {}; } };
const fcState = {};
export function flashcards(f, rerender) {
  const all = fcLoad(), boxes = all[f.id] || {};
  const st = (fcState[f.id] = fcState[f.id] || { i: null, flip: false, seen: 0 });
  const N = f.qcm.length;
  const box = (i) => boxes[i] || 1;
  if (st.i == null) st.i = pick(N, box, -1);
  const q = f.qcm[st.i];
  const counts = [1, 2, 3, 4, 5].map((b) => f.qcm.filter((_, i) => box(i) === b).length);
  const answer = (knew) => {
    const a = fcLoad(); a[f.id] = a[f.id] || {}; a[f.id][st.i] = knew ? Math.min(5, box(st.i) + 1) : 1;
    try { store.setJson(FKEY, a); } catch (e) { /* */ }
    addXP(knew ? 2 : 0, 'fc');
    st.seen++; st.flip = false; st.i = pick(N, (i) => (a[f.id][i] || 1), st.i);
    rerender();
  };
  const flip = () => { st.flip = !st.flip; rerender(); };
  const cardEl = h('button', { type: 'button', class: 'fc' + (st.flip ? ' flip' : ''), 'aria-label': st.flip ? 'Réponse (toucher pour revoir la question)' : 'Question (toucher pour voir la réponse)', onclick: flip },
    h('span', { class: 'fc-in' },
      h('span', { class: 'fc-face fc-front' }, h('small', null, `Boîte ${box(st.i)} · touche pour retourner`), h('b', null, q.q)),
      h('span', { class: 'fc-face fc-back' }, h('small', null, 'Réponse'), h('b', null, q.a[q.ok]), h('span', null, q.why))));
  return card(`Flashcards · ${N} cartes`, h('div', { class: 'fc-wrap' },
    h('p', { class: 'muted small' }, 'Les cartes que tu sais montent de boîte et reviennent moins souvent ; celles que tu rates retournent en boîte 1.'),
    h('div', { class: 'fc-boxes', 'aria-label': 'Répartition des cartes' }, counts.map((c, b) => h('span', { class: 'fc-b b' + (b + 1) }, h('b', { class: 'num' }, String(c)), `boîte ${b + 1}`))),
    cardEl,
    h('div', { class: 'fc-act' },
      h('button', { type: 'button', class: 'btn', onclick: () => answer(false) }, '↺ À revoir'),
      h('button', { type: 'button', class: 'btn primary', onclick: () => answer(true) }, '✓ Je savais')),
    st.seen ? h('p', { class: 'muted small' }, `${st.seen} carte${st.seen > 1 ? 's' : ''} cette session`) : null), { icon: 'layers' });
}
function pick(N, box, not) {
  const idx = [...Array(N).keys()].filter((i) => i !== not || N === 1);
  const minB = Math.min(...idx.map(box));
  const pool = idx.filter((i) => box(i) <= minB + (Math.random() < 0.25 ? 1 : 0));
  return pool[Math.floor(Math.random() * pool.length)];
}

/* ═════════ Constellation des UE ═════════ */
export function constellationCard(m, ctx) {
  const W = 640, H = 340, cxs = [[110, 110], [320, 80], [530, 115], [210, 255], [440, 260]];
  let seed = 9; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const groups = m.ues.map((u, k) => {
    const res = m.resources.filter((r) => (r.coef?.[u.ue] || 0) > 0).sort((a, b) => (b.coef[u.ue] - a.coef[u.ue]));
    const [cx, cy] = cxs[k % cxs.length];
    const pts = res.map((r, i) => { const a = (i / Math.max(1, res.length)) * Math.PI * 2 + rnd() * 0.7 + k, rad = 44 + rnd() * 36; return { r, x: cx + Math.cos(a) * rad * 1.25, y: cy + Math.sin(a) * rad * 0.8, avg: r.stats.avg }; });
    return { u, cx, cy, pts };
  });
  const star = (p) => {
    const v = p.avg, r = v == null ? 1.6 : 2 + (v / 20) * 5, op = v == null ? 0.35 : 0.45 + (v / 20) * 0.55;
    return sv('g', { class: 'cs-star' + (v == null ? ' off' : v >= 10 ? ' ok' : ' warn'), style: `--tw:${(2 + rnd() * 3).toFixed(1)}s;--dl:${(rnd() * 3).toFixed(1)}s`, tabindex: '0', role: 'img', 'aria-label': `${p.r.code} ${p.r.name} : ${v == null ? 'pas de note' : fmtNum(v) + ' sur 20'}` },
      sv('title', null, `${p.r.code} · ${p.r.name} — ${v == null ? 'pas encore de note' : fmtNum(v) + '/20'}`),
      sv('circle', { cx: p.x, cy: p.y, r: r.toFixed(1), class: 'cs-core', opacity: op.toFixed(2) }));
  };
  const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cs-svg', role: 'group', 'aria-label': 'Constellation : une étoile par ressource, plus grosse et plus brillante quand la moyenne est haute' },
    groups.map((g) => sv('g', { class: 'cs-ue' },
      sv('polyline', { points: [...g.pts, g.pts[0]].filter(Boolean).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '), class: 'cs-line' }),
      g.pts.map(star),
      sv('text', { x: g.cx, y: g.cy + 4, class: 'cs-lab', 'text-anchor': 'middle' }, g.u.ue.replace('UE ', '')),
      sv('text', { x: g.cx, y: g.cy + 20, class: 'cs-avg', 'text-anchor': 'middle' }, g.u.avg == null ? '–' : fmtNum(g.u.avg)))));
  return card('Ta constellation', h('div', null, h('div', { class: 'cs-wrap' }, svg),
    h('p', { class: 'muted small' }, 'Une étoile par ressource : plus elle est grosse et brillante, plus ta moyenne est haute. Les traits relient les ressources d’une même UE ; au centre, le numéro de l’UE et sa moyenne. Survole ou touche une étoile pour voir la ressource.')),
  { icon: 'sparkle', sub: 'Tes UE vues comme des constellations' });
}

/* ═════════ Saut en hyperespace entre les pages ═════════ */
let jumping = 0;
export function warpJump() {
  if (state.prefs.look === 'canette' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const now = performance.now();
  if (now - jumping < 400) return;
  jumping = now;
  document.documentElement.classList.remove('cx-jump'); void document.documentElement.offsetWidth;
  document.documentElement.classList.add('cx-jump');
  window.__cxJump = now;
  setTimeout(() => document.documentElement.classList.remove('cx-jump'), 700);
}
