// Exports : notes en CSV, rapport imprimable (PDF via l'impression du navigateur).
import { h, download, toast, clear } from './dom.js';
import { state } from './state.js';
import { APP } from './config.js';
import { fmtNum, fmtDate, fmtDateTimeMs, getNow, todayKey } from './util.js';
import { estimateTop } from './extras.js';
import { neededForUE } from './math.js';

const cell = (v) => {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s) && !/^-?\d+([.,]\d+)?$/.test(s)) s = "'" + s; // neutralise l'injection de formules dans un tableur
  return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
const num = (v) => (v == null ? '' : String(v).replace('.', ','));

export function exportGradesCSV() {
  const m = state.grades.model;
  if (!m) { toast('Aucune note à exporter.', 'error'); return; }
  const rows = [['Ressource', 'Évaluation', 'Poids (%)', 'Note /20', 'Meilleure note', 'Pire note', 'Moyenne promo', 'Date']];
  m.resources.forEach((r) => r.evals.forEach((e) => rows.push([`${r.code} ${r.name}`, e.name, num(e.w), num(e.v), num(e.best), num(e.worst), num(e.promo), e.date])));
  const csv = '﻿' + rows.map((r) => r.map(cell).join(';')).join('\r\n') + '\r\n';
  download(`notes-${APP.semester.toLowerCase().replace(/\s/g, '')}-${todayKey()}.csv`, csv, 'text/csv;charset=utf-8');
  toast('Notes exportées au format CSV.', 'ok');
}

export function printReport() {
  const m = state.grades.model;
  if (!m) { toast('Aucune note à imprimer.', 'error'); return; }
  const old = document.getElementById('print-root'); if (old) old.remove();
  const t = (head, rows) => h('table', null, h('thead', null, h('tr', null, head.map((x) => h('th', null, x)))), h('tbody', null, rows.map((r) => h('tr', null, r.map((c) => h('td', null, c))))));
  const root = h('div', { id: 'print-root' },
    h('h1', null, `${APP.brand} – Relevé de notes provisoire`),
    h('p', null, `${APP.formation} · ${APP.parcours} · ${APP.semester} · groupe ${APP.group}`),
    h('p', null, `Édité le ${fmtDateTimeMs(getNow())}. Document indicatif : les moyennes sont provisoires et non officielles.`),
    h('div', { class: 'pr-kpis' },
      h('div', null, h('span', null, 'Moyenne générale provisoire'), h('strong', null, m.general.avg == null ? '–' : fmtNum(m.general.avg) + '/20')),
      h('div', null, h('span', null, 'UE à 10 ou plus'), h('strong', null, `${m.ues.filter((u) => u.avg != null && u.avg >= 10).length}/${m.ues.length}`)),
      h('div', null, h('span', null, 'Évaluations notées'), h('strong', null, `${m.totals.nGraded}/${m.totals.nEval}`))),
    h('h2', null, 'Moyennes par UE (provisoires)'),
    t(['UE', 'Moyenne /20', 'Coefficients notés', 'Objectif', 'À viser sur le reste'], m.ues.map((u) => {
      const goal = state.goals[u.ue] ?? 10;
      const r = neededForUE(m.resources, u.ue, goal, u.expected);
      const need = r.status === 'reached' ? 'assuré' : r.status === 'impossible' ? 'hors d’atteinte' : r.status === 'complete' ? (r.reached ? 'atteint' : 'non atteint') : r.x != null ? fmtNum(r.x) + '/20' : '–';
      return [u.ue, u.avg == null ? '–' : fmtNum(u.avg), `${Math.round(u.coverage * 100)} %`, `${fmtNum(goal, goal % 1 ? 1 : 0)}/20${state.goals[u.ue] == null ? ' (par défaut)' : ''}`, need];
    })),
    h('h2', null, 'Détail des évaluations'),
    t(['Ressource', 'Évaluation', 'Poids', 'Note', 'Meilleure', 'Pire', 'Promo', 'Position estimée', 'Date'],
      m.resources.flatMap((r) => r.evals.map((e) => { const p = estimateTop(e); return [`${r.code} ${r.name}`, e.name, e.w ? fmtNum(e.w, e.w % 1 ? 1 : 0) + ' %' : '–', e.v == null ? '–' : fmtNum(e.v), e.best == null ? '' : fmtNum(e.best), e.worst == null ? '' : fmtNum(e.worst), e.promo == null ? '' : fmtNum(e.promo), p == null ? '' : `≈ top ${p} %`, e.date ? fmtDate(e.date, { day: 'numeric', month: 'short', year: 'numeric' }) : '']; }))),
    h('p', { class: 'pr-foot' }, 'Position estimée : approximation à partir de la meilleure note, de la pire et de la moyenne de la promotion (répartition supposée normale). Moyennes provisoires calculées sur les évaluations déjà notées ; les moyennes officielles sont calculées par l’IUT.'));
  document.body.appendChild(root);
  document.documentElement.classList.add('printing');
  const done = () => { document.documentElement.classList.remove('printing'); root.remove(); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(() => window.print(), 60);
}
