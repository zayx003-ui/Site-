// Page Révisions : anciens partiels classés par thème. Pour chaque question : « Je ne comprends pas »
// (explication pas à pas), « Voir la réponse » (réponse attendue + erreur fréquente), et suivi
// « Je sais / À revoir » mémorisé dans ce navigateur uniquement.
import { h, icon, clear } from './dom.js';
import { store } from './util.js';
import { card, pageHead, segmented } from './components.js';
import { REVISION_SUBJECTS } from './revisions-data.js';
import { FICHES } from './fiches-data.js';
import { addXP, xpCard, flashcards, XP_HELP } from './extras4.js';
import { fmtNum, todayKey, dayDiff, fmtDate, cap } from './util.js';

const KEY = 'bc.rev';
const load = () => { const v = store.json(KEY, {}); return v && typeof v === 'object' ? v : {}; };
const save = (v) => store.setJson(KEY, v);
const ui = { subject: null, filter: 'all', theme: 'all', jump: null, mode: {} };
export function openFiche(id, sec) { ui.subject = id; ui.jump = sec || null; ui.mode[id] = 'fiche'; }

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


/* ───────── Fiches de révision ───────── */
const FKEY = 'bc.fiche';
function renderFiche(host, f, rerender) {
  let done = {};
  try { done = store.json(FKEY, {}) || {}; } catch (e) { done = {}; }
  const mine = done[f.id] || {};
  const toggle = (sid) => { const d = (() => { try { return store.json(FKEY, {}) || {}; } catch (e) { return {}; } })(); d[f.id] = d[f.id] || {}; if (d[f.id][sid]) delete d[f.id][sid]; else { d[f.id][sid] = 1; addXP(20, 'parts'); } try { store.setJson(FKEY, d); } catch (e) { /* */ } rerender(); };
  const n = f.sections.filter((x) => mine[x.id]).length;
  const days = f.exam?.date ? dayDiff(todayKey(), f.exam.date) : null;
  host.appendChild(h('section', { class: 'fx-hero' },
    h('div', { class: 'fx-count' }, days == null ? null : [h('b', { class: 'num' }, String(Math.max(0, days))), h('span', null, days === 1 ? 'jour' : days <= 0 ? (days === 0 ? 'c’est aujourd’hui' : 'passé') : 'jours')]),
    h('div', { class: 'fx-hero-main' },
      h('p', { class: 'sticker' }, `${f.code} · fiche de révision`),
      h('h2', null, f.title),
      f.exam ? h('p', { class: 'fx-when' }, f.exam.label) : null,
      h('div', { class: 'rv-progress' }, h('div', { class: 'rv-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(f.sections.length), 'aria-valuenow': String(n), 'aria-label': 'Parties maîtrisées' }, h('span', { style: `width:${Math.round(n / f.sections.length * 100)}%` })), h('p', { class: 'small' }, h('strong', { class: 'num' }, `${n}/${f.sections.length}`), ' parties maîtrisées')))));
  if (f.qcm?.length) {
    const mode = ui.mode[f.id] || 'fiche';
    host.appendChild(h('div', { class: 'fx-mode' }, segmented([{ value: 'fiche', label: '📖 Fiche' }, { value: 'flash', label: '🃏 Flashcards' }, { value: 'qcm', label: '📝 QCM' }], mode, (v) => { ui.mode[f.id] = v; rerender(); }, 'Mode de révision')));
    if (mode === 'flash') { host.appendChild(flashcards(f, rerender)); return; }
    if (mode === 'qcm') { host.appendChild(qcmCard(f, rerender)); return; }
  }
  host.appendChild(card('Ce que le prof demande', h('div', null, rich(f.intro), h('p', { class: 'muted small' }, 'Sources : ' + f.sources)), { icon: 'target' }));
  host.appendChild(h('nav', { class: 'fx-toc', 'aria-label': 'Sommaire de la fiche' }, f.sections.map((x) => h('a', { href: '#fx-' + x.id, class: mine[x.id] ? 'on' : '', onclick: (e) => { e.preventDefault(); document.getElementById('fx-' + x.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, mine[x.id] ? '✓ ' : '', x.title.replace(/^\d+\.\s*/, ''))), f.qcm?.length ? h('a', { href: '#fx-qcm', onclick: (e) => { e.preventDefault(); document.getElementById('fx-qcm')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, '📝 QCM final') : null));
  f.sections.forEach((x) => {
    const body = h('div', { class: 'fx-body' }, rich(x.html),
      h('div', { class: 'fx-done' }, h('button', { type: 'button', class: 'rv-st ok' + (mine[x.id] ? ' on' : ''), 'aria-pressed': String(!!mine[x.id]), onclick: () => toggle(x.id) }, icon('check', 14), mine[x.id] ? 'Maîtrisé' : 'Je maîtrise cette partie')));
    const c = card(x.title, body, { icon: 'book' });
    c.id = 'fx-' + x.id; c.classList.add('fx-card'); if (mine[x.id]) c.classList.add('is-done');
    host.appendChild(c);
  });
  if (f.qcm?.length) host.appendChild(qcmCard(f, rerender));
}

/* ───────── QCM de fin de fiche : on répond, puis on corrige d'un coup ───────── */
const QKEY = 'bc.qcm';
const qState = {};
function qcmCard(f, rerender) {
  const st = (qState[f.id] = qState[f.id] || { picks: {}, checked: false });
  let best = {};
  try { best = store.json(QKEY, {}) || {}; } catch (e) { best = {}; }
  const N = f.qcm.length, score = f.qcm.filter((q, i) => st.picks[i] === q.ok).length;
  const list = h('ol', { class: 'qcm-list' }, f.qcm.map((q, i) => {
    const pick = st.picks[i];
    return h('li', { class: 'qcm-q' + (st.checked ? (pick === q.ok ? ' good' : ' bad') : '') },
      h('p', { class: 'qcm-text' }, q.q),
      h('div', { class: 'qcm-opts', role: 'radiogroup', 'aria-label': 'Question ' + (i + 1) }, q.a.map((a, j) => h('button', {
        type: 'button', role: 'radio', 'aria-checked': String(pick === j), disabled: st.checked ? '' : null,
        class: 'qcm-o' + (pick === j ? ' on' : '') + (st.checked && j === q.ok ? ' right' : '') + (st.checked && pick === j && j !== q.ok ? ' wrong' : ''),
        onclick: () => { st.picks[i] = j; rerender(); },
      }, h('span', { class: 'qcm-k' }, 'ABCDE'[j]), a))),
      st.checked ? h('p', { class: 'qcm-why' }, pick === q.ok ? '✓ ' : '✗ ', q.why) : null);
  }));
  const answered = Object.keys(st.picks).length;
  const foot = st.checked
    ? h('div', { class: 'qcm-foot' }, h('p', { class: 'qcm-score num' }, h('b', null, `${score}/${N}`), ` · ${fmtNum(score / N * 20, 1)}/20`, best[f.id] != null ? h('small', null, ` · meilleur score : ${best[f.id]}/${N}`) : null),
      h('button', { type: 'button', class: 'btn', onclick: () => { qState[f.id] = { picks: {}, checked: false }; rerender(); } }, 'Recommencer'))
    : h('div', { class: 'qcm-foot' }, h('p', { class: 'muted small' }, `${answered}/${N} réponses`),
      h('button', { type: 'button', class: 'btn primary', disabled: answered ? null : '', onclick: () => {
        st.checked = true;
        const sc = f.qcm.filter((q, i) => st.picks[i] === q.ok).length;
        try { const b = store.json(QKEY, {}) || {}; if (!(b[f.id] >= sc)) { b[f.id] = sc; store.setJson(QKEY, b); } } catch (e) { /* */ }
        addXP(3 * sc, 'qcm', { good: sc / N >= 0.75, perfect: sc === N });
        rerender();
      } }, 'Corriger'));
  const c = card(`QCM final · ${N} questions`, h('div', null, h('p', { class: 'muted small' }, 'Réponds à tout, puis corrige : chaque réponse est expliquée.'), list, foot), { icon: 'check' });
  c.id = 'fx-qcm'; c.classList.add('fx-card');
  return c;
}

export function renderRevisions(host) {
  clear(host);
  const rerender = () => { const y = window.scrollY; renderRevisions(host); window.scrollTo(0, y); };
  const items = [...FICHES.map((f) => ({ id: f.id, label: f.code + ' ' + f.title, kind: 'fiche', date: f.exam?.date || '9999' })), ...REVISION_SUBJECTS.map((x) => ({ id: x.id, label: x.code + ' ' + x.title, kind: 'quiz', date: '9998' }))];
  const upcoming = items.filter((i) => i.date >= todayKey()).sort((a, b) => a.date.localeCompare(b.date));
  if (!ui.subject || !items.some((i) => i.id === ui.subject)) ui.subject = (upcoming[0] || items[0]).id;
  host.appendChild(pageHead('Révisions', 'Fiches faites à partir des cours et des anciens partiels'));
  host.appendChild(xpCard());
  host.appendChild(h('p', { class: 'muted small xp-help' }, XP_HELP));
  host.appendChild(h('div', { class: 'fx-pick', role: 'tablist', 'aria-label': 'Choisir la matière' }, items.map((i) => {
    const f = FICHES.find((x) => x.id === i.id);
    const d = f?.exam?.date ? dayDiff(todayKey(), f.exam.date) : null;
    return h('button', { type: 'button', role: 'tab', 'aria-selected': String(i.id === ui.subject), class: 'fx-pick-b' + (i.id === ui.subject ? ' on' : ''), onclick: () => { ui.subject = i.id; rerender(); } },
      h('b', null, i.label), h('small', null, i.kind === 'fiche' ? (d != null && d >= 0 ? `Partiel ${d === 0 ? 'aujourd’hui' : d === 1 ? 'demain' : 'dans ' + d + ' jours'}` : 'Fiche') : 'Anciens partiels · questions'));
  })));
  const fiche = FICHES.find((x) => x.id === ui.subject);
  if (fiche) { renderFiche(host, fiche, rerender); if (ui.jump) { const j = ui.jump; ui.jump = null; setTimeout(() => document.getElementById('fx-' + j)?.scrollIntoView({ block: 'start' }), 80); } return; }
  const subj = REVISION_SUBJECTS.find((s) => s.id === ui.subject) || REVISION_SUBJECTS[0];
  const prog = load();
  const all = subj.themes.flatMap((t) => t.questions);
  const nOk = all.filter((q) => prog[q.id] === 'ok').length, nTodo = all.filter((q) => prog[q.id] === 'todo').length;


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
