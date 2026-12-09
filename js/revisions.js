// Page Révisions : anciens partiels classés par thème. Pour chaque question : « Je ne comprends pas »
// (explication pas à pas), « Voir la réponse » (réponse attendue + erreur fréquente), et suivi
// « Je sais / À revoir » mémorisé dans ce navigateur uniquement.
import { h, icon, clear } from './dom.js';
import { store } from './util.js';
import { card, pageHead, segmented } from './components.js';
import { REVISION_SUBJECTS } from './revisions-data.js';

const KEY = 'bc.rev';
const load = () => { const v = store.json(KEY, {}); return v && typeof v === 'object' ? v : {}; };
const save = (v) => store.setJson(KEY, v);
const ui = { subject: REVISION_SUBJECTS[0]?.id, filter: 'all', theme: 'all' };

// Le contenu HTML provient exclusivement de revisions-data.js (texte statique écrit pour le site).
function rich(html) { const d = h('div', { class: 'rv-rich' }); d.innerHTML = html; return d; }

function toggleBlock(label, ic, cls, body) {
  const panel = h('div', { class: 'rv-panel ' + cls, hidden: true }, body);
  const b = h('button', { type: 'button', class: 'btn rv-btn ' + cls, 'aria-expanded': 'false' }, icon(ic, 16), h('span', null, label));
  b.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    b.classList.toggle('on', open);
  });
  return { b, panel };
}

function questionCard(q, idx, prog, rerender) {
  const st = prog[q.id] || '';
  const status = (val) => { const p = load(); if (p[q.id] === val) delete p[q.id]; else p[q.id] = val; save(p); rerender(); };
  const why = toggleBlock('Je ne comprends pas', 'info', 'rv-why', [h('p', { class: 'rv-label' }, 'Explication'), rich(q.expl)]);
  const ansBody = [h('p', { class: 'rv-label' }, 'Réponse attendue'), rich(q.ans)];
  if (q.trap) ansBody.push(h('div', { class: 'rv-trap' }, icon('alert', 16), h('div', null, h('strong', null, 'Erreur vue sur les copies corrigées : '), q.trap)));
  const ans = toggleBlock('Voir la réponse', 'check', 'rv-ans', ansBody);
  return h('article', { class: 'rv-q' + (st ? ' st-' + st : ''), id: 'rv-' + q.id },
    h('header', { class: 'rv-qhead' },
      h('span', { class: 'rv-num num' }, String(idx)),
      h('div', { class: 'rv-qtext' },
        h('p', { class: 'rv-years' }, q.years.map((y) => h('span', { class: 'badge rv-year' }, 'Partiel ' + y)), q.years.length > 1 ? h('span', { class: 'badge rv-hot' }, icon('flag', 12), 'Tombée ' + q.years.length + ' fois') : null),
        h('p', { class: 'rv-enonce' }, q.q))),
    h('div', { class: 'rv-actions' }, why.b, ans.b,
      h('div', { class: 'rv-status', role: 'group', 'aria-label': 'Où j’en suis sur cette question' },
        h('button', { type: 'button', class: 'rv-st ok' + (st === 'ok' ? ' on' : ''), 'aria-pressed': String(st === 'ok'), onclick: () => status('ok') }, icon('check', 14), 'Je sais'),
        h('button', { type: 'button', class: 'rv-st todo' + (st === 'todo' ? ' on' : ''), 'aria-pressed': String(st === 'todo'), onclick: () => status('todo') }, icon('refresh', 14), 'À revoir'))),
    why.panel, ans.panel);
}

export function renderRevisions(host) {
  clear(host);
  const rerender = () => { const y = window.scrollY; renderRevisions(host); window.scrollTo(0, y); };
  const subj = REVISION_SUBJECTS.find((s) => s.id === ui.subject) || REVISION_SUBJECTS[0];
  const prog = load();
  const all = subj.themes.flatMap((t) => t.questions);
  const nOk = all.filter((q) => prog[q.id] === 'ok').length, nTodo = all.filter((q) => prog[q.id] === 'todo').length;

  host.appendChild(pageHead('Révisions', `${subj.code} · ${subj.title} · anciens partiels corrigés`));

  const pct = all.length ? Math.round((nOk / all.length) * 100) : 0;
  host.appendChild(card('Comment réviser avec cette page', h('div', { class: 'rv-intro' },
    h('p', null, 'Lis l’énoncé et réponds dans ta tête ou sur une feuille. Si tu bloques, appuie sur « Je ne comprends pas » : tu auras l’explication pas à pas. Ensuite, « Voir la réponse » te donne ce qu’il fallait écrire au partiel et l’erreur que le correcteur a sanctionnée sur les vraies copies.'),
    h('p', { class: 'muted small' }, subj.exam + '. ' + subj.sourceNote),
    h('ul', { class: 'rv-struct' }, subj.structure.map(([t, d]) => h('li', null, h('strong', null, t), ' : ', d))),
    h('div', { class: 'rv-progress' },
      h('div', { class: 'rv-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(all.length), 'aria-valuenow': String(nOk), 'aria-label': 'Questions maîtrisées' }, h('span', { style: `width:${pct}%` })),
      h('p', { class: 'small' }, h('strong', { class: 'num' }, `${nOk}/${all.length}`), ' questions maîtrisées', nTodo ? ` · ${nTodo} à revoir` : '', ' · enregistré sur cet appareil uniquement'))),
  { icon: 'book' }));

  const sel = h('select', { class: 'input', 'aria-label': 'Thème' }, h('option', { value: 'all' }, 'Tous les thèmes'), subj.themes.map((t) => h('option', { value: t.id }, t.title)));
  sel.value = ui.theme;
  sel.addEventListener('change', () => { ui.theme = sel.value; rerender(); });
  host.appendChild(h('div', { class: 'rv-filters' },
    segmented([{ value: 'all', label: 'Toutes' }, { value: 'todo', label: 'À revoir' }, { value: 'new', label: 'Pas encore faites' }, { value: 'hot', label: 'Tombées 2 fois' }], ui.filter, (v) => { ui.filter = v; rerender(); }, 'Filtrer les questions'),
    h('label', { class: 'rv-theme-sel' }, h('span', { class: 'sr-only' }, 'Thème'), sel),
    nOk || nTodo ? h('button', { type: 'button', class: 'btn ghost small', onclick: () => { const p = load(); all.forEach((q) => delete p[q.id]); save(p); rerender(); } }, icon('trash', 14), 'Remettre à zéro') : null));

  const keep = (q) => ui.filter === 'todo' ? prog[q.id] === 'todo' : ui.filter === 'new' ? !prog[q.id] : ui.filter === 'hot' ? q.years.length > 1 : true;
  let shown = 0, n = 0;
  subj.themes.forEach((t) => {
    const qs = t.questions.map((q) => ({ q, i: ++n })).filter(({ q }) => keep(q));
    if (ui.theme !== 'all' && ui.theme !== t.id) return;
    if (!qs.length) return;
    shown += qs.length;
    const done = t.questions.filter((q) => prog[q.id] === 'ok').length;
    host.appendChild(card(t.title, h('div', { class: 'rv-list' }, qs.map(({ q, i }) => questionCard(q, i, prog, rerender))),
      { icon: 'flask', sub: `${t.intro} · ${done}/${t.questions.length} maîtrisées` }));
  });
  if (!shown) host.appendChild(card(null, h('div', { class: 'empty' }, h('span', { class: 'empty-ic' }, icon('check', 28)), h('h3', null, 'Aucune question ici'), h('p', null, ui.filter === 'todo' ? 'Tu n’as marqué aucune question « À revoir ».' : 'Change de filtre pour voir les autres questions.'))));
}
