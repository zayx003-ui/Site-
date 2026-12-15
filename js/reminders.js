// Rappels sur le téléphone via ntfy, programmés directement depuis le site.
// Les tâches planifiées de GitHub ne se déclenchent pas sur ce dépôt : c'est donc le site, à chaque ouverture,
// qui programme les rappels des 3 prochains jours (ntfy les garde et les délivre à l'heure dite).
// Rien n'est envoyé deux fois depuis le même appareil (mémoire locale des rappels déjà programmés).
import { state } from './state.js';
import { store, addDays, fmtTime, zonedToMs } from './util.js';
import { teamFor } from './config.js';
import { calEvents } from './calendar.js';

export const NTFY_TOPIC = 'biocampus-c2-hpycgdd3fjos';
const KEY = 'bc.rem', AVANCE = 30 * 60e3, HORIZON = 70 * 3600e3, SITE = 'https://zayx003-ui.github.io/Site-/';
let lastRun = 0, running = false;

const isMine = () => !state.key || !String(state.key).includes(':'); // pas pour le site d'un ami (clé « CLÉ:GID »)
const isCourse = (e) => !e.perso && e.type !== 'TT' && e.type !== 'OFF' && !/tiers.?temps/i.test(e.title || '');

export async function scheduleReminders({ force = false } = {}) {
  if (running || state.cal.status !== 'ok' || state.prefs.rappels !== true || !isMine() || !navigator.onLine) return;
  if (navigator.webdriver && !window.__BC_REMINDERS_TEST) return; // jamais pendant les tests automatiques
  const now = Date.now();
  if (!force && now - lastRun < 20 * 60e3) return;
  running = true; lastRun = now;
  let sent = {}; try { sent = store.json(KEY, {}) || {}; } catch (e) { sent = {}; }
  for (const k of Object.keys(sent)) if (sent[k] < now - 4 * 864e5) delete sent[k]; // ménage
  const jobs = [];
  const evs = calEvents().filter((e) => isCourse(e) && e.start - AVANCE > now + 60e3 && e.start - AVANCE < now + HORIZON);
  for (const e of evs) {
    const k = `c|${e.uid || e.id}|${e.start}`;
    if (sent[k]) continue;
    const t = teamFor(e), ex = e.type === 'EX';
    const qui = t ? [t.binome ? `Binôme : ${t.binome}` : '', t.groupe ? `Groupe : toi, ${t.groupe.join(', ')}` : ''].filter(Boolean).join(' · ') : '';
    const msg = `${e.title}\n🕒 ${fmtTime(e.startMin)}${e.room ? ' · 🚪 ' + e.room : ''}${qui ? '\n👥 ' + qui : ''}`;
    jobs.push({ k, at: e.start - AVANCE, title: `${ex ? '📝 Examen' : '📚 Cours'} dans 30 min`, msg, tags: ex ? 'pencil' : 'books', click: SITE + '?v=planning' });
  }
  // Veille de partiel, à 20 h
  calEvents().filter((e) => e.type === 'EX' && !/tiers.?temps/i.test(e.title || '')).forEach((e) => {
    const veille = addDays(e.day, -1), at = zonedToMs(veille, 20 * 60);
    const k = `v|${e.uid || e.id}|${e.start}`;
    if (sent[k] || !(at > now + 60e3 && at < now + HORIZON)) return;
    jobs.push({ k, at, title: 'Partiel demain', msg: `📝 ${e.title} demain à ${fmtTime(e.startMin)}${e.room ? ' · ' + e.room : ''}\nTa fiche et son QCM t’attendent dans Révisions. Bon courage 💪`, tags: 'pencil', click: SITE + '?v=revisions', prio: 'high' });
  });
  for (const j of jobs) {
    const q = new URLSearchParams({ title: j.title, tags: j.tags, at: String(Math.round(j.at / 1000)), click: j.click });
    if (j.prio) q.set('priority', j.prio);
    try {
      const r = await fetch(`https://ntfy.sh/${NTFY_TOPIC}?${q}`, { method: 'POST', body: j.msg });
      if (r.ok) sent[j.k] = now;
    } catch (e) { break; } // hors ligne : on réessaiera à la prochaine ouverture
  }
  try { store.setJson(KEY, sent); } catch (e) { /* */ }
  running = false;
  return jobs.length;
}
export const remindersInfo = () => { let s = {}; try { s = store.json(KEY, {}) || {}; } catch (e) { /* */ } return Object.keys(s).length; };
