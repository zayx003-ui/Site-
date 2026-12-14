// Événements perso (handball, stage) ajoutés au planning, page Stage, outils de calcul de labo, fait bio du jour.
import { h, icon, clear } from './dom.js';
import { store, zonedToMs, addDays, dayDiff, todayKey, fmtDate, fmtNum, cap } from './util.js';
import { parseNum } from './math.js';
import { card, pageHead } from './components.js';

/* ───────── Événements perso ───────── */
export const STAGE = { start: '2027-01-18', end: '2027-03-12', lab: 'TAGC – Inserm U1090', place: 'Campus de Luminy, 163 av. de Luminy, Marseille 9e', tutor: 'Magali T.' };
const HAND = { from: '2026-09-01', to: '2027-06-29', startMin: 17 * 60 + 45, dur: 90, off: [['2026-12-19', '2027-01-03'], [STAGE.start, STAGE.end]] };
let memo = null;
const mk = (day, startMin, endMin, o) => {
  const s = zonedToMs(day, startMin), e = zonedToMs(day, endMin);
  return { id: `${o.uid}-${day}`, uid: o.uid, start: s, end: e, allDay: false, day, endDay: day, startMin, endMin, title: o.name, name: o.name, type: o.type, code: '', room: o.room || '', teachers: [], groups: [], notes: o.notes || [], desc: '', online: false, sem: null, perso: true };
};
export function personalEvents() {
  if (memo) return memo;
  const out = [];
  for (let d = HAND.from; d <= HAND.to; d = addDays(d, 1)) {
    const dow = new Date(d + 'T12:00:00Z').getUTCDay();
    if (dow === 2 && !HAND.off.some(([a, b]) => d >= a && d <= b)) out.push(mk(d, HAND.startMin, HAND.startMin + HAND.dur, { uid: 'perso-hand', name: 'Handball', type: 'PERSO', notes: ['Entraînement du mardi (durée estimée à 1 h 30).'] }));
  }
  for (let d = STAGE.start; d <= STAGE.end; d = addDays(d, 1)) {
    const dow = new Date(d + 'T12:00:00Z').getUTCDay();
    if (dow >= 1 && dow <= 5) out.push(mk(d, 9 * 60, 17 * 60, { uid: 'perso-stage', name: 'Stage au TAGC', type: 'STAGE', room: 'Luminy, Marseille', notes: ['Horaires indicatifs : à ajuster avec ton encadrante.'] }));
  }
  memo = out;
  return out;
}

/* ───────── Page Stage ───────── */
const CHECK = [
  ['conv', 'Convention de stage signée par tout le monde'],
  ['train', 'Billet de train Laval → Marseille (avec ta réduction jeune)'],
  ['logement', 'Logement à Marseille pour les 8 semaines'],
  ['trajet', 'Trajet jusqu’à Luminy (bus depuis le centre-ville)'],
  ['rc', 'Attestation de responsabilité civile'],
  ['vaccins', 'Vaccins à jour (hépatite B souvent demandée en labo)'],
  ['blouse', 'Blouse, lunettes de protection, chaussures fermées'],
  ['carnet', 'Carnet de labo et stylos'],
  ['pc', 'Ordinateur et chargeur (pour le rapport)'],
  ['id', 'Carte d’identité, carte Vitale, carte étudiante'],
  ['contact', 'Message à ton encadrante pour l’heure et le lieu du premier jour'],
  ['rapport', 'Consignes du rapport de stage et de la soutenance récupérées à l’IUT'],
];
export function renderStage(host) {
  clear(host);
  const rerender = () => { const y = scrollY; renderStage(host); scrollTo(0, y); };
  let done = {}; try { done = store.json('bc.stage', {}) || {}; } catch (e) { done = {}; }
  const t = todayKey(), before = dayDiff(t, STAGE.start), total = dayDiff(STAGE.start, STAGE.end) + 1, inside = t >= STAGE.start && t <= STAGE.end, gone = dayDiff(STAGE.start, t) + 1;
  host.appendChild(pageHead('Stage', `${STAGE.lab} · du ${fmtDate(STAGE.start, { day: 'numeric', month: 'long' })} au ${fmtDate(STAGE.end, { day: 'numeric', month: 'long', year: 'numeric' })}`));
  const big = before > 0 ? [String(before), 'avant le départ'] : inside ? [`J${gone}`, `sur ${total} jours de stage`] : ['✓', 'stage terminé'];
  host.appendChild(h('section', { class: 'fx-hero st-hero' },
    h('div', { class: 'fx-count' }, h('b', { class: 'num' }, big[0]), h('span', null, before > 0 ? 'jours' : '')),
    h('div', { class: 'fx-hero-main' }, h('p', { class: 'sticker' }, 'Stage BUT 2 · 8 semaines'), h('h2', null, 'Laboratoire TAGC, Marseille'), h('p', { class: 'fx-when' }, big[1]),
      inside ? h('div', { class: 'rv-progress' }, h('div', { class: 'rv-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(gone), 'aria-label': 'Avancement du stage' }, h('span', { style: `width:${Math.round(gone / total * 100)}%` }))) : null)));
  const info = h('dl', { class: 'evd-list' },
    [['flask', 'Laboratoire', `${STAGE.lab} (Theories and Approaches of Genomic Complexity), génomique et bio-informatique`], ['pin', 'Lieu', STAGE.place], ['user', 'Encadrante', STAGE.tutor], ['calendar', 'Dates', `Du lundi ${fmtDate(STAGE.start, { day: 'numeric', month: 'long' })} au vendredi ${fmtDate(STAGE.end, { day: 'numeric', month: 'long' })}`]]
      .map(([ic, k, v]) => h('div', null, h('dt', null, icon(ic, 16), k), h('dd', null, v))));
  host.appendChild(card('Infos', h('div', null, info, h('p', { class: 'small' }, h('a', { href: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('TAGC Inserm U1090 Luminy Marseille'), target: '_blank', rel: 'noopener' }, 'Ouvrir dans Maps ↗'))), { icon: 'info' }));
  const n = CHECK.filter(([k]) => done[k]).length;
  host.appendChild(card(`Checklist de départ · ${n}/${CHECK.length}`, h('ul', { class: 'st-check' }, CHECK.map(([k, label]) => h('li', null, h('label', null,
    h('input', { type: 'checkbox', checked: done[k] ? '' : null, onchange: (e) => { const d = (() => { try { return store.json('bc.stage', {}) || {}; } catch (x) { return {}; } })(); if (e.target.checked) d[k] = 1; else delete d[k]; try { store.setJson('bc.stage', d); } catch (x) { /* */ } rerender(); } }),
    h('span', null, label))))), { icon: 'check', sub: 'Coche au fur et à mesure (enregistré sur cet appareil).' }));
}

/* ───────── Outils de calcul de labo ───────── */
const num = (inp) => parseNum(inp.value);
function tool(title, sub, fields, compute) {
  const inputs = fields.map(([k, label, ph]) => [k, h('input', { class: 'input', inputmode: 'decimal', placeholder: ph || '', 'aria-label': label })]);
  const out = h('p', { class: 'tl-out', 'aria-live': 'polite' }, '—');
  const run = () => { const v = Object.fromEntries(inputs.map(([k, i]) => [k, num(i)])); try { out.replaceChildren(...[].concat(compute(v) || '—')); } catch (e) { out.textContent = '—'; } };
  inputs.forEach(([, i]) => i.addEventListener('input', run));
  return card(title, h('div', { class: 'tl' }, h('div', { class: 'tl-grid' }, fields.map(([k, label], j) => h('label', { class: 'tl-f' }, h('span', null, label), inputs[j][1]))), out), { icon: 'calc', sub });
}
const f = (x, d = 4) => (Number.isFinite(x) ? Number(x.toPrecision(d)).toLocaleString('fr-FR', { maximumFractionDigits: 8 }) : '—');
export function renderTools(host) {
  clear(host);
  host.appendChild(pageHead('Outils labo', 'Les calculs de TP, vérifiés en direct. Virgule ou point, comme tu veux.'));
  host.appendChild(h('div', { class: 'grid-2' },
    tool('Dilution (C₁V₁ = C₂V₂)', 'Laisse vide la case à trouver.', [['c1', 'C₁ (solution mère)'], ['v1', 'V₁ à prélever'], ['c2', 'C₂ (voulue)'], ['v2', 'V₂ final']], (v) => {
      const k = ['c1', 'v1', 'c2', 'v2'].filter((x) => v[x] == null);
      if (k.length !== 1) return 'Remplis exactement 3 cases sur 4.';
      const [m] = k;
      const r = m === 'c1' ? v.c2 * v.v2 / v.v1 : m === 'v1' ? v.c2 * v.v2 / v.c1 : m === 'c2' ? v.c1 * v.v1 / v.v2 : v.c1 * v.v1 / v.c2;
      const lab = { c1: 'C₁', v1: 'V₁', c2: 'C₂', v2: 'V₂' }[m];
      return [h('b', null, `${lab} = ${f(r)}`), m === 'v1' && v.v2 != null ? ` · solvant à ajouter : ${f(v.v2 - r)}` : '', ' (mêmes unités que tes données)'];
    }),
    tool('Facteur de dilution', 'Ex. 10 µL d’échantillon + 30 µL de tampon.', [['e', 'Volume d’échantillon'], ['d', 'Volume de diluant ajouté']], (v) => {
      if (v.e == null || v.d == null || !(v.e > 0)) return '—';
      const fd = (v.e + v.d) / v.e; return [h('b', null, `Facteur = ${f(fd)}`), ` · dilution au 1/${f(fd)} · volume total ${f(v.e + v.d)}`];
    }),
    tool('Beer-Lambert (A = ε ℓ C)', 'ε en L.mol⁻¹.cm⁻¹, ℓ en cm.', [['a', 'Absorbance A'], ['eps', 'ε'], ['l', 'ℓ (cm)', '1']], (v) => {
      const l = v.l ?? 1; if (v.a == null || !(v.eps > 0)) return '—';
      const c = v.a / (v.eps * l); return [h('b', null, `C = ${f(c)} mol/L`), ` = ${f(c * 1e3)} mmol/L = ${f(c * 1e6)} µmol/L`];
    }),
    tool('Activité enzymatique (U/L)', 'Activité = ΔA/min ÷ (ε ℓ) × 10⁶ × Vt/Ve × Fd', [['da', 'ΔA/min'], ['eps', 'ε (L.mol⁻¹.cm⁻¹)'], ['l', 'ℓ (cm)', '1'], ['vt', 'Vt (volume total)'], ['ve', 'Ve (échantillon)'], ['fd', 'Facteur de dilution', '1']], (v) => {
      const l = v.l ?? 1, fd = v.fd ?? 1; if (v.da == null || !(v.eps > 0) || !(v.vt > 0) || !(v.ve > 0)) return '—';
      const u = v.da / (v.eps * l) * 1e6 * (v.vt / v.ve) * fd; return [h('b', null, `${f(u)} U/L`), ` · Vt/Ve = ${f(v.vt / v.ve)} · ${f(u * 16.67)} nkat/L`];
    }),
    tool('Masse à peser', 'm = C × V × M', [['c', 'Concentration (mol/L)'], ['v', 'Volume (mL)'], ['m', 'Masse molaire (g/mol)']], (v) => {
      if (v.c == null || v.v == null || v.m == null) return '—';
      const g = v.c * v.v / 1000 * v.m; return [h('b', null, `${f(g)} g`), ` = ${f(g * 1000)} mg`];
    }),
    statTool()));
}
function statTool() {
  const ta = h('textarea', { class: 'input', rows: '3', placeholder: 'Ex. 0,141 0,100 0,086', 'aria-label': 'Valeurs' });
  const out = h('p', { class: 'tl-out', 'aria-live': 'polite' }, '—');
  ta.addEventListener('input', () => {
    const xs = ta.value.split(/[\s;]+/).map(parseNum).filter((x) => x != null);
    if (xs.length < 2) { out.textContent = 'Au moins 2 valeurs.'; return; }
    const n = xs.length, m = xs.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)), cv = sd / Math.abs(m) * 100;
    out.replaceChildren(h('b', null, `Moyenne ${f(m)}`), ` · écart-type ${f(sd, 3)} (n − 1) · `, h('b', { class: cv <= 5 ? 'ok' : 'warn' }, `CV ${fmtNum(cv, 1)} %`), cv <= 5 ? ' · bonne répétabilité' : ' · répétabilité à améliorer');
  });
  return card('Moyenne, écart-type, CV', h('div', { class: 'tl' }, h('label', { class: 'tl-f' }, h('span', null, 'Valeurs (séparées par des espaces)'), ta), out), { icon: 'calc', sub: 'Pour tes triplicats.' });
}

/* ───────── Fait bio du jour ───────── */
const FACTS = [
  'Ton corps fabrique environ 2 millions de globules rouges par seconde.',
  'Un globule rouge vit à peu près 120 jours avant d’être recyclé par la rate et le foie.',
  'L’ADN d’une seule de tes cellules mesure environ 2 mètres une fois déroulé.',
  'Une enzyme comme la catalase peut traiter des millions de molécules d’eau oxygénée par seconde.',
  'Le foie peut se régénérer : on peut en retirer plus de la moitié, il repousse.',
  'Les reins filtrent environ 180 litres de plasma par jour, mais tu n’urines qu’environ 1,5 litre.',
  'Il y a à peu près autant de bactéries dans ton corps que de cellules humaines.',
  'La phosphatase alcaline augmente chez les ados en croissance : leurs os fabriquent beaucoup.',
  'L’insuline a été isolée en 1921 par Banting et Best, à Toronto.',
  'La PCR a été inventée en 1983 par Kary Mullis, prix Nobel 10 ans plus tard.',
  'La Taq polymérase vient d’une bactérie des sources chaudes de Yellowstone.',
  'Ton génome contient environ 20 000 gènes codant des protéines, à peine plus qu’un ver.',
  'Les mitochondries ont leur propre ADN, transmis par la mère.',
  'Un lymphocyte T reconnaît un antigène grâce à un récepteur unique, tiré au sort lors de sa formation.',
  'La pénicilline a été découverte par hasard par Alexander Fleming en 1928.',
  'Le microscope de Leeuwenhoek grossissait jusqu’à environ 270 fois, au XVIIe siècle.',
  'La glycémie normale à jeun tient dans moins d’une cuillère à café de sucre pour tout ton sang.',
  'La thyroïde est le seul organe qui stocke une hormone hors des cellules, dans la colloïde.',
  'Les LDL ne sont pas « du mauvais cholestérol » : c’est le camion, pas la cargaison.',
  'Un neurone peut transmettre un signal à plus de 100 m/s.',
  'Les plaquettes n’ont pas de noyau : ce sont des morceaux de mégacaryocytes.',
  'Le code génétique est presque le même chez toutes les espèces, de la bactérie à l’humain.',
  'Un anticorps a la forme d’un Y et peut fixer deux antigènes à la fois.',
  'La vitesse d’une enzyme double à peu près tous les 10 °C… jusqu’à ce qu’elle se dénature.',
  'Rosalind Franklin a obtenu la photo 51 qui a permis de comprendre la double hélice.',
  'Ton cœur bat environ 100 000 fois par jour.',
  'L’hémoglobine transporte 4 molécules d’O₂ grâce à ses 4 atomes de fer.',
  'Les bactéries peuvent se diviser toutes les 20 minutes dans de bonnes conditions.',
  'Les cellules de ton intestin sont remplacées en quelques jours.',
  'Un bon pipetage, c’est déjà la moitié d’un bon CV. 😉',
];
export function factCard() {
  const t = todayKey(), i = [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % FACTS.length;
  return h('section', { class: 'fact-card', 'aria-label': 'Fait bio du jour' }, h('span', { class: 'fact-k' }, '🧬 Le fait bio du jour'), h('p', null, FACTS[i]));
}

/* ───────── Aperçu du S4 (d'après l'emploi du temps ADE) ───────── */
export function s4Card(events) {
  const ev = events.filter((e) => e.sem === 4 && e.code);
  if (!ev.length) return null;
  const by = new Map();
  ev.forEach((e) => { const k = e.code; if (!by.has(k)) by.set(k, { code: k, name: '', n: 0, exam: null, first: e.day }); const r = by.get(k); r.n++; if (!r.name && e.name && !/tiers/i.test(e.name)) r.name = e.name.replace(/^(CM|TD|TP\d*|Ecrit|Examen de)\s*/i, ''); if (e.type === 'EX' && (!r.exam || e.day < r.exam)) r.exam = e.day; if (e.day < r.first) r.first = e.day; });
  const rows = [...by.values()].sort((a, b) => a.code.localeCompare(b.code, 'fr', { numeric: true }));
  return card('Le S4 arrive', h('div', null,
    h('ul', { class: 's4-list' }, rows.map((r) => h('li', null, h('b', null, r.code), h('span', null, cap(r.name || '')), h('small', { class: 'muted' }, r.exam ? `écrit le ${fmtDate(r.exam, { day: 'numeric', month: 'short' })}` : `dès le ${fmtDate(r.first, { day: 'numeric', month: 'short' })}`)))),
    h('p', { class: 'muted small' }, 'Ressources du S4 déjà présentes dans ton emploi du temps. Les coefficients arriveront avec le document des modalités de contrôle (MCC) du S4.')),
  { icon: 'layers', sub: 'Après ton stage, à partir de mars' });
}
