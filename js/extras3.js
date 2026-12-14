// Note minimale à un partiel et classement estimé dans la promo.
import { h } from './dom.js';
import { state } from './state.js';
import { fmtNum } from './util.js';
import { resourceStats, ueStats } from './math.js';
import { card, emptyState } from './components.js';

export const PROMO_SIZE = 65; // 5 groupes de TP (A2 à E2), d'après la feuille SAE 3.01 du 14/12/2026
const EXAM_RE = /(ecrit|écrit|examen|final|épreuve|epreuve|théorique|theorique|partiel)/i;

/* ───────── Note minimale à CE partiel ─────────
   On cherche la note x du partiel qui amène l'UE à l'objectif (10 par défaut),
   en ne comptant que les notes déjà connues + ce partiel. La moyenne d'UE est linéaire en x. */
export function minForExam(m, code) {
  const r = m && code ? m.byCode.get(code) : null;
  if (!r) return null;
  const ev = r.evals.find((e) => e.v == null && EXAM_RE.test(e.name));
  if (!ev) return null;
  const ueAt = (ue, x) => {
    const evals = r.evals.map((e) => (e === ev ? { ...e, v: x } : e));
    const rr = { ...r, stats: resourceStats(evals) };
    return ueStats(m.resources.map((q) => (q === r ? rr : q)), ue).avg;
  };
  return Object.keys(r.coef || {}).filter((ue) => r.coef[ue] > 0).map((ue) => {
    const target = state.goals[ue] ?? 10;
    const a0 = ueAt(ue, 0), a20 = ueAt(ue, 20);
    if (a0 == null || a20 == null || Math.abs(a20 - a0) < 1e-9) return { ue, target, status: 'na' };
    const x = 20 * (target - a0) / (a20 - a0);
    return { ue, target, x, status: x <= 0 ? 'safe' : x > 20 ? 'impossible' : x > 14 ? 'hard' : 'ok' };
  });
}
export function minText(r) {
  if (r.status === 'safe') return 'assuré même avec 0';
  if (r.status === 'impossible') return 'pas atteignable avec ce seul partiel';
  if (r.status === 'na') return '–';
  return `au moins ${fmtNum(Math.ceil(r.x * 4) / 4)}/20`;
}
export function minList(rows) {
  if (!rows || !rows.length) return null;
  return h('ul', { class: 'min-list' }, rows.map((r) => h('li', null,
    h('b', null, r.ue), h('span', null, ` pour ${fmtNum(r.target, r.target % 1 ? 1 : 0)} : `),
    h('strong', { class: 'num ' + (r.status === 'hard' || r.status === 'impossible' ? 'warn' : 'ok') }, minText(r)))));
}

/* ───────── Classement estimé ───────── */
function phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
function zOf(ev) {
  if (ev.v == null || !ev.hasPromo || ev.best == null || ev.promo == null) return null;
  const sd = Math.max(0.8, (ev.best - ev.promo) / 2.2, (ev.promo - (ev.worst ?? ev.promo)) / 3);
  return (ev.v - ev.promo) / sd;
}
// Moyenne de z pondérée, ramenée à l'échelle d'une moyenne (les notes d'un même étudiant sont corrélées, ρ ≈ 0,45).
function combine(items) {
  const W = items.reduce((a, x) => a + x.w, 0);
  if (!(W > 0)) return null;
  const mz = items.reduce((a, x) => a + x.z * x.w, 0) / W;
  const keff = W * W / items.reduce((a, x) => a + x.w * x.w, 0), rho = 0.45;
  return mz / Math.sqrt(rho + (1 - rho) / keff);
}
const place = (z) => 1 + Math.round((PROMO_SIZE - 1) * (1 - phi(z)));
const range = (z) => [place(z + 0.35), place(z - 0.35)];

export function rankModel(m) {
  const res = m.resources.map((r) => {
    const items = r.evals.map((e) => ({ z: zOf(e), w: e.w > 0 ? e.w : 1 })).filter((x) => x.z != null);
    const z = items.length ? combine(items) : null;
    return { r, z, n: items.length };
  }).filter((x) => x.z != null);
  const ues = m.ues.map((u) => {
    const items = res.filter((x) => (x.r.coef?.[u.ue] || 0) > 0).map((x) => ({ z: x.z, w: x.r.coef[u.ue] }));
    return { ue: u.ue, z: items.length ? combine(items) : null, n: items.length };
  });
  const all = combine(res.map((x) => ({ z: x.z, w: Object.values(x.r.coef || {}).reduce((a, b) => a + b, 0) || 1 })));
  return { res, ues, all };
}

export function rankCard(m, ctx) {
  const k = rankModel(m);
  if (!k.res.length) return card('Classement estimé', emptyState({ ic: 'users', title: 'Pas encore assez de données', text: 'Il faut des notes avec la meilleure, la pire et la moyenne de la promo.' }), { ic: 'users' });
  const bar = (z) => { const p = place(z), pct = (PROMO_SIZE - p) / (PROMO_SIZE - 1) * 100; const tone = p <= PROMO_SIZE / 3 ? 'ok' : p <= 2 * PROMO_SIZE / 3 ? 'mid' : 'warn'; return h('span', { class: 'rk-bar ' + tone, 'aria-hidden': 'true' }, h('i', { style: { width: pct.toFixed(0) + '%' } })); };
  const row = (label, sub, z, n, onClick) => { const [a, b] = range(z); return h(onClick ? 'button' : 'div', { class: 'rk-row' + (onClick ? ' is-link' : ''), type: onClick ? 'button' : null, onclick: onClick || null },
    h('span', { class: 'rk-l' }, h('b', null, label), sub ? h('small', null, sub) : null),
    bar(z),
    h('span', { class: 'rk-p num' }, h('b', null, `≈ ${place(z)}e`), h('small', null, `${a}e – ${b}e · ${n} note${n > 1 ? 's' : ''}`))); };
  const head = k.all != null ? h('div', { class: 'rk-all' }, h('span', { class: 'rk-big num' }, `≈ ${place(k.all)}e`), h('span', null, h('b', null, `sur ${PROMO_SIZE}`), `entre ${range(k.all)[0]}e et ${range(k.all)[1]}e, toutes notes confondues`)) : null;
  return card('Classement estimé', h('div', null, head,
    h('h3', { class: 'rk-h' }, 'Par UE'),
    h('div', { class: 'rk-list' }, k.ues.filter((u) => u.z != null).map((u) => row(u.ue, null, u.z, u.n))),
    h('h3', { class: 'rk-h' }, 'Par ressource'),
    h('div', { class: 'rk-list' }, k.res.sort((a, b) => b.z - a.z).map((x) => row(x.r.code, x.r.name, x.z, x.n, ctx ? () => ctx.go('notes') : null))),
    h('p', { class: 'muted small' }, `Estimation, pas un classement officiel : pour chaque note on regarde ton écart à la moyenne de la promo (avec la meilleure et la pire note pour juger de la dispersion), puis on combine selon les poids et les coefficients. Promo de ${PROMO_SIZE} étudiants.`)),
  { ic: 'users', sub: 'D’après les notes où l’on connaît la meilleure, la pire et la moyenne de la promo.' });
}
