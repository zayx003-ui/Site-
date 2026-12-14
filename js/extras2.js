// 2e série d'améliorations : courbe de progression, ressource « danger », succès, mascotte,
import { xpStats } from './extras4.js';
import { FICHES } from './fiches-data.js';
// décor de saison, fond animé au choix, carte à partager, mode widget.
import { h, s as sv, icon, toast } from './dom.js';
import { state, setPref } from './state.js';
import { store, fmtNum, todayKey, addDays, fmtDate, getNow, fmtTime, dayDiff, plural, cap } from './util.js';
import { generalStatsAt, ueStats, resourceStats } from './math.js';
import { card, btn } from './components.js';
import { lineChart } from './charts.js';
import { isFresh } from './extras.js';
import { upcomingExams, eventsOn, isCourse, nextCourse } from './calendar.js';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── Courbe de progression (semaine par semaine) ───────── */
export function progressCard(m) {
  const dated = m.graded.map((x) => x.ev.date).filter(Boolean).sort();
  if (dated.length < 2) return null;
  const today = todayKey();
  const pts = [];
  for (let d = addDays(dated[0], (7 - new Date(dated[0] + 'T12:00').getDay()) % 7); ; d = addDays(d, 7)) { // dimanches
    const cut = d > today ? today : d;
    const a = generalStatsAt(m.resources, cut).avg;
    if (a != null) pts.push({ date: cut, y: a, title: 'Moyenne générale', sub: 'au ' + fmtDate(cut, { day: 'numeric', month: 'long' }) });
    if (d >= today) break;
  }
  if (pts.length < 2) return null;
  const last = pts[pts.length - 1].y, prev = pts[Math.max(0, pts.length - 3)].y, diff = last - prev;
  const head = h('p', { class: 'prog-head' }, h('strong', { class: 'num' }, fmtNum(last)), h('span', null, '/20 aujourd’hui'),
    h('span', { class: 'delta ' + (diff >= 0 ? 'ok' : 'warn') }, `${diff >= 0 ? '+' : '−'}${fmtNum(Math.abs(diff))} en 2 semaines`));
  return card('Ma progression', h('div', null, head, lineChart([{ name: 'Moyenne générale', color: 'var(--accent)', points: pts }], { height: 200 })), { icon: 'trend', sub: 'Moyenne générale provisoire, recalculée chaque dimanche avec les notes connues à cette date' });
}

/* ───────── Ressource « danger » : celle qui fait le plus baisser tes UE ───────── */
export function dangerResource(m) {
  let best = null;
  for (const r of m.resources) {
    if (r.stats.avg == null) continue;
    let cost = 0; const per = [];
    for (const ue of Object.keys(r.coef || {})) {
      const withR = ueStats(m.resources, ue).avg;
      const without = ueStats(m.resources.filter((x) => x !== r), ue).avg;
      if (withR == null || without == null) continue;
      const d = without - withR; // > 0 : la ressource fait baisser l'UE
      if (d > 0.005) { cost += d; per.push({ ue, d }); }
    }
    if (cost > 0 && (!best || cost > best.cost)) best = { r, cost, per: per.sort((a, b) => b.d - a.d) };
  }
  return best;
}
export function dangerCard(m, ctx) {
  const d = dangerResource(m);
  if (!d) return null;
  return h('section', { class: 'danger-card', 'aria-label': 'Ressource qui te coûte le plus' },
    h('span', { class: 'danger-ic', 'aria-hidden': 'true' }, '⚠'),
    h('div', { class: 'danger-main' },
      h('p', { class: 'danger-k' }, 'Ressource danger'),
      h('h3', null, `${d.r.code} · ${d.r.name}`),
      h('p', null, `Moyenne ${fmtNum(d.r.stats.avg)}/20. Sans elle, tu gagnerais `, d.per.map((p, i) => [i ? ', ' : '', h('b', null, `+${fmtNum(p.d)}`), ` en ${p.ue}`]), '.'),
      h('div', { class: 'danger-act' }, btn('Voir la ressource', { onClick: () => ctx.goNotes(d.r.code) }), btn('Simuler', { ic: 'target', onClick: () => ctx.goSim ? ctx.goSim(d.r.code) : ctx.go('sim') }))));
}

/* ───────── Succès / badges ───────── */
const ACH_KEY = 'bc.ach';
function fichesDone() { try { const d = store.json('bc.fiche', {}) || {}; return FICHES.some((f) => f.sections.every((s) => d[f.id]?.[s.id])); } catch (e) { return false; } }
// « Remontée » : une UE qu'on a déjà vue sous 10 est maintenant à 10 ou plus (mémorisé sur l'appareil).
function remontee(m) {
  let low = {}; try { low = store.json('bc.uelow', {}) || {}; } catch (e) { low = {}; }
  let won = !!low.__won;
  m.ues.forEach((u) => { if (u.avg == null) return; if (u.avg < 10) low[u.ue] = 1; else if (low[u.ue]) won = true; });
  low.__won = won; try { store.setJson('bc.uelow', low); } catch (e) { /* */ }
  return won;
}
function achievements(m) {
  const g = m.graded, vs = g.map((x) => x.ev.v), xs = xpStats();
  const above = (n) => vs.filter((v) => v >= n).length;
  const ueOk = m.ues.filter((u) => u.avg != null && u.avg >= 10).length;
  const beatPromo = g.filter((x) => x.ev.promo != null && x.ev.v > x.ev.promo).length;
  const fullRes = m.resources.filter((r) => r.stats.nGraded && r.stats.nGraded === r.stats.nTotal).length;
  return [
    ['🥤', 'Première gorgée', 'Avoir une première note', g.length >= 1],
    ['🔟', 'Barre des 10', '5 notes à 10 ou plus', above(10) >= 5],
    ['⭐', 'Quinze !', 'Une note à 15 ou plus', above(15) >= 1],
    ['🌟', 'Triple quinze', '3 notes à 15 ou plus', above(15) >= 3],
    ['💯', 'Presque parfait', 'Une note à 18 ou plus', above(18) >= 1],
    ['📈', 'Devant la promo', 'Battre la moyenne de la promo 3 fois', beatPromo >= 3],
    ['✅', 'Une UE au vert', 'Une UE à 10 ou plus', ueOk >= 1],
    ['🏆', 'Carton plein', 'Les 5 UE à 10 ou plus', ueOk === m.ues.length],
    ['🧪', 'Ressource bouclée', 'Toutes les notes d’une ressource', fullRes >= 1],
    ['📚', 'Vingt notes', '20 évaluations notées', g.length >= 20],
    ['🎯', 'QCM parfait', 'Toutes les bonnes réponses à un QCM de fiche', (xs.perfect || 0) >= 1],
    ['🔥', 'Sept jours de suite', 'Réviser 7 jours d’affilée', xs.streak >= 7 || (xs.bestStreak || 0) >= 7],
    ['🃏', 'Cent cartes', 'Retourner 100 flashcards', (xs.fcTotal || 0) >= 100],
    ['🚀', 'Niveau 5', 'Atteindre le niveau 5', xs.level.n >= 5],
    ['🧠', 'Fiche maîtrisée', 'Toutes les parties d’une fiche cochées', fichesDone()],
    ['📈', 'Remontée', 'Faire repasser une UE au-dessus de 10', remontee(m)],
  ].map(([e, t, d, ok]) => ({ e, t, d, ok }));
}
export function achievementsCard(m) {
  const list = achievements(m), n = list.filter((a) => a.ok).length;
  let seen = [];
  try { seen = store.json(ACH_KEY, null); } catch (e) { seen = null; }
  const now = list.filter((a) => a.ok).map((a) => a.t);
  if (Array.isArray(seen)) { const fresh = now.filter((t) => !seen.includes(t)); if (fresh.length) setTimeout(() => toast(`Succès débloqué : ${fresh.join(', ')} !`, 'ok'), 900); }
  try { store.setJson(ACH_KEY, now); } catch (e) { /* */ }
  return card('Mes succès', h('div', null,
    h('p', { class: 'ach-count' }, h('strong', { class: 'num' }, `${n}/${list.length}`), ' débloqués'),
    h('ul', { class: 'ach-grid' }, list.map((a) => h('li', { class: 'ach' + (a.ok ? ' on' : ''), title: a.d },
      h('span', { class: 'ach-e', 'aria-hidden': 'true' }, a.ok ? a.e : '🔒'), h('b', null, a.t), h('small', null, a.d), h('span', { class: 'sr-only' }, a.ok ? 'débloqué' : 'verrouillé'))))), { icon: 'flag', sub: 'Ils se débloquent tout seuls avec tes notes' });
}

/* ───────── Mascotte canette ───────── */
function mood(m) {
  const day = new Date(getNow()).getDay();
  const fresh = m ? m.graded.filter((x) => isFresh(x.res, x.ev)) : [];
  if (fresh.some((x) => x.ev.v >= 10)) return ['party', 'Nouvelle note ! On fête ça 🎉'];
  if (fresh.length) return ['sad', 'Une note pas ouf… on se relève 💪'];
  const ex = state.cal.status === 'ok' ? upcomingExams(getNow())[0] : null;
  if (ex && ex.start - getNow() < 3 * 864e5) return ['stress', `Partiel ${dayDiff(todayKey(), ex.day) <= 0 ? 'aujourd’hui' : dayDiff(todayKey(), ex.day) === 1 ? 'demain' : 'dans ' + dayDiff(todayKey(), ex.day) + ' jours'} : on révise ?`];
  if (day === 0 || day === 6) return ['sleep', 'Week-end… recharge les batteries 😴'];
  const a = m ? m.general.avg : null;
  if (a == null) return ['ok', 'Salut ! J’attends tes premières notes.'];
  if (a >= 12) return ['happy', `${fmtNum(a)} de moyenne, ça pétille !`];
  if (a >= 10) return ['ok', 'Au-dessus de 10, continue comme ça.'];
  return ['stress', 'Un peu sous 10 : chaque note compte !'];
}
export function mascot(m) {
  const [md, msg] = mood(m);
  const eyes = md === 'sleep' ? [sv('path', { d: 'M27 46 q5 4 10 0', class: 'm-line' }), sv('path', { d: 'M45 46 q5 4 10 0', class: 'm-line' })]
    : md === 'party' || md === 'happy' ? [sv('path', { d: 'M27 48 q5 -6 10 0', class: 'm-line' }), sv('path', { d: 'M45 48 q5 -6 10 0', class: 'm-line' })]
    : [sv('circle', { cx: 32, cy: 46, r: 3.4, class: 'm-eye' }), sv('circle', { cx: 50, cy: 46, r: 3.4, class: 'm-eye' })];
  const mouth = md === 'sad' ? 'M33 62 q8 -7 16 0' : md === 'stress' ? 'M33 60 l4 -3 l4 3 l4 -3 l4 3' : md === 'sleep' ? 'M37 60 h8' : 'M32 57 q9 10 18 0';
  return h('div', { class: `mascot mood-${md}`, role: 'img', 'aria-label': 'Mascotte : ' + msg },
    h('p', { class: 'm-bubble' }, msg),
    sv('svg', { viewBox: '0 0 82 110', class: 'm-svg', 'aria-hidden': 'true' },
      sv('rect', { x: 14, y: 4, width: 54, height: 12, rx: 5, class: 'm-lid' }),
      sv('rect', { x: 8, y: 14, width: 66, height: 90, rx: 16, class: 'm-body' }),
      sv('rect', { x: 8, y: 70, width: 66, height: 34, rx: 0, class: 'm-band' }),
      sv('rect', { x: 8, y: 14, width: 66, height: 90, rx: 16, class: 'm-outline' }),
      eyes, sv('path', { d: mouth, class: 'm-line' }),
      sv('circle', { cx: 24, cy: 56, r: 4, class: 'm-cheek' }), sv('circle', { cx: 58, cy: 56, r: 4, class: 'm-cheek' }),
      md === 'stress' ? sv('path', { d: 'M64 30 q4 6 0 9 q-4 -3 0 -9z', class: 'm-drop' }) : null,
      md === 'party' ? sv('path', { d: 'M30 4 L41 -14 L52 4z', class: 'm-hat' }) : null,
      md === 'sleep' ? sv('text', { x: 66, y: 12, class: 'm-z' }, 'z') : null));
}

/* ───────── Fond animé de l’accueil (style Canette) ───────── */
export function heroFx() {
  let fx = state.prefs.fx || 'auto';
  const s = '';
  if (fx === 'auto' || fx === 'neige') fx = 'bulles';
  if (fx === 'aucun' || reduced()) return { fx, node: null, season: s };
  const n = fx === 'confettis' ? 22 : 16;
  const node = h('div', { class: `fizz fx-${fx}`, 'aria-hidden': 'true' }, Array.from({ length: n }, (_, i) => h('i', { style: { '--x': ((i * 37) % 100) + '%', '--s': (6 + (i * 7) % 16) + 'px', '--t': (6 + (i * 5) % 9) + 's', '--dl': (-(i * 1.3)) + 's', '--r': ((i * 47) % 360) + 'deg', '--c': ['#FF4F9A', '#FFCF3D', '#2BC48A', '#4C86FF', '#9B6BFF', '#fff'][i % 6] } })));
  return { fx, node, season: s };
}
export const SEASON_STICKER = { noel: '🎄 Joyeuses fêtes', partiels: '📚 Période de partiels', vacances: '🏖️ Vacances !', halloween: '🎃 Halloween' };

/* ───────── Carte à partager (image PNG) ───────── */
export async function shareCard(m) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  try { await document.fonts.load('900 80px Rubik'); } catch (e) { /* police de secours */ }
  const F = (w, s) => `${w} ${s}px Rubik, Inter, system-ui, sans-serif`;
  c.fillStyle = '#FF6B2C'; c.fillRect(0, 0, W, H);
  // bulles
  for (let i = 0; i < 26; i++) { c.beginPath(); c.arc((i * 211) % W, (i * 137) % H, 8 + (i * 7) % 28, 0, 7); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(); }
  const ink = '#1B1035';
  c.fillStyle = ink; c.font = F(900, 92); c.fillText('Mon semestre', 70, 160);
  c.font = F(700, 38); c.fillText('BUT Génie Biologique · S3', 72, 220);
  // carte blanche moyenne générale
  const box = (x, y, w, hh, r, fill) => { c.beginPath(); c.roundRect(x + 10, y + 10, w, hh, r); c.fillStyle = ink; c.fill(); c.beginPath(); c.roundRect(x, y, w, hh, r); c.fillStyle = fill; c.fill(); c.lineWidth = 6; c.strokeStyle = ink; c.stroke(); };
  box(70, 280, 940, 250, 40, '#fff');
  const g = m.general.avg;
  const gs = g == null ? '–' : fmtNum(g);
  c.fillStyle = g == null ? ink : g >= 10 ? '#0F7A45' : '#C0262D'; c.font = F(900, 150); c.fillText(gs, 110, 440);
  const gw = c.measureText(gs).width;
  c.fillStyle = ink; c.font = F(800, 56); c.fillText('/20', 110 + gw + 14, 440);
  c.font = F(700, 34); c.fillStyle = '#4A4060'; c.fillText('moyenne générale provisoire', 112, 500);
  // canettes
  const cols = ['#FFCF3D', '#FF4F9A', '#2BC48A', '#4C86FF', '#9B6BFF'];
  const cw = 150, gap = (940 - 5 * cw) / 4, top = 640, bh = 380;
  m.ues.forEach((u, i) => {
    const x = 70 + i * (cw + gap), lvl = u.avg == null ? 0 : Math.max(0, Math.min(1, u.avg / 20));
    c.fillStyle = ink; c.beginPath(); c.roundRect(x + 22, top - 30, cw - 44, 34, 10); c.fill();
    c.save(); c.beginPath(); c.roundRect(x, top, cw, bh, 34); c.fillStyle = '#FFFDF8'; c.fill(); c.clip();
    c.fillStyle = cols[i]; c.fillRect(x, top + bh * (1 - lvl), cw, bh * lvl);
    c.setLineDash([14, 10]); c.lineWidth = 4; c.strokeStyle = ink; c.beginPath(); c.moveTo(x, top + bh / 2); c.lineTo(x + cw, top + bh / 2); c.stroke(); c.setLineDash([]);
    c.restore(); c.lineWidth = 7; c.strokeStyle = ink; c.beginPath(); c.roundRect(x, top, cw, bh, 34); c.stroke();
    c.textAlign = 'center'; c.fillStyle = ink; c.font = F(900, 44); c.fillText(u.avg == null ? '–' : fmtNum(u.avg), x + cw / 2, top + bh + 70);
    c.font = F(800, 32); c.fillText(u.ue, x + cw / 2, top + bh + 115); c.textAlign = 'left';
  });
  c.font = F(700, 28); c.fillStyle = ink; c.fillText(`Au ${fmtDate(todayKey(), { day: 'numeric', month: 'long', year: 'numeric' })} · moyennes provisoires, non officielles`, 70, H - 60);
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
  const file = new File([blob], 'mon-semestre.png', { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Mon semestre' }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = h('a', { href: URL.createObjectURL(blob), download: 'mon-semestre.png' }); document.body.appendChild(a); a.click(); a.remove();
  toast('Image enregistrée : mon-semestre.png', 'ok');
}

/* ───────── Mode widget (vue compacte à épingler) ───────── */
export function renderWidget(host, ctx, canGlyph) {
  const m = state.grades.status === 'ok' ? state.grades.model : null;
  const nx = state.cal.status === 'ok' ? nextCourse() : null;
  const today = state.cal.status === 'ok' ? eventsOn(todayKey()).filter(isCourse).filter((e) => e.end > getNow()) : [];
  const cur = today[0];
  host.appendChild(h('section', { class: 'widget' },
    h('div', { class: 'w-top' },
      h('div', null, h('p', { class: 'w-k' }, 'Moyenne générale'), h('p', { class: 'w-big num' }, m && m.general.avg != null ? fmtNum(m.general.avg) : '–', h('small', null, '/20'))),
      mascot(m)),
    m ? h('div', { class: 'shelf w-shelf' }, m.ues.map((u) => canGlyph(u))) : null,
    h('div', { class: 'w-next' }, h('p', { class: 'w-k' }, cur && cur.start <= getNow() ? 'En cours' : 'Prochain cours'),
      cur ? h('p', { class: 'w-course' }, h('b', null, `${fmtTime(cur.startMin)} · ${cur.name}`), cur.room ? ' · ' + cur.room : '')
        : nx ? h('p', { class: 'w-course' }, h('b', null, nx.name), ` · ${dayDiff(todayKey(), nx.day) === 1 ? 'demain' : fmtDate(nx.day, { weekday: 'long', day: 'numeric' })} à ${fmtTime(nx.startMin)}`) : h('p', null, 'Rien de prévu.')),
    h('a', { class: 'btn w-open', href: './' }, 'Ouvrir le site complet')));
}
