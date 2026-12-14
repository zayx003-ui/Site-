// Informations affichées dans l'en-tête. À modifier ici si le semestre ou le groupe change.
export const APP = {
  brand: 'BIO CAMPUS',
  formation: 'BUT Génie Biologique',
  year: '2ᵉ année',
  parcours: 'Biologie médicale et biotechnologique',
  semester: 'Semestre 3',
  semesterNo: 3,
  group: 'C2',
};
export const TYPE_META = {
  CM: { label: 'CM', long: 'Cours magistral', icon: 'book', cls: 'cm' },
  TD: { label: 'TD', long: 'Travaux dirigés', icon: 'users', cls: 'td' },
  TP: { label: 'TP', long: 'Travaux pratiques', icon: 'flask', cls: 'tp' },
  EX: { label: 'Examen', long: 'Examen', icon: 'flag', cls: 'ex' },
  AUTO: { label: 'Autonomie', long: 'Séance en autonomie', icon: 'user', cls: 'auto' },
  OTHER: { label: 'Autre', long: 'Autre événement', icon: 'info', cls: 'other' },
  OFF: { label: 'Congé', long: 'Congé', icon: 'sun', cls: 'off' },
  TT: { label: 'Tiers temps', long: 'Tiers temps', icon: 'clock', cls: 'other' },
  PERSO: { label: 'Perso', long: 'Activité perso', icon: 'star', cls: 'perso' },
  STAGE: { label: 'Stage', long: 'Stage en laboratoire', icon: 'flask', cls: 'stage' },
};
export const VIEW_META = {
  dashboard: { label: 'Tableau de bord', short: 'Accueil', icon: 'home' },
  planning: { label: 'Emploi du temps', short: 'Planning', icon: 'calendar' },
  notes: { label: 'Notes', short: 'Notes', icon: 'award' },
  stats: { label: 'Statistiques', short: 'Stats', icon: 'chart' },
  sim: { label: 'Simulateur', short: 'Simulateur', icon: 'calc' },
  revisions: { label: 'Révisions', short: 'Révisions', icon: 'book' },
  stage: { label: 'Stage', short: 'Stage', icon: 'flask' },
  outils: { label: 'Outils labo', short: 'Outils', icon: 'calc' },
  widget: { label: 'Widget', short: 'Widget', icon: 'grid', hidden: true },
  settings: { label: 'Paramètres', short: 'Réglages', icon: 'sliders' },
};

/* ───────── Binômes de TP et groupes de SAE (groupe C2, S3) ─────────
   D'après la feuille « Binômes Travaux pratiques – BUT 2 – Semestre 3 ».
   Prénom + initiale du nom seulement, le site étant public. */
const B = { hayden: 'Hayden S.-V.', evan: 'Evan D.-L.', elise: 'Élise Q.', loane: 'Loane S.', faustine: 'Faustine L.', tessie: 'Tessie B.', leane: 'Léane C.', thierry: 'Thierry P.', shiro: 'Shiro K.-G.', maelle: 'Maëlle F.' };
export const TEAM_TP = {
  'R3.01': B.hayden, 'R3.09': B.hayden, 'R3.11': B.hayden, 'R3.12': B.hayden,
  'R3.02': B.evan, 'R3.16': B.evan,
  'R3.03': B.elise, 'R3.17': B.elise,
  'R3.08': B.loane, 'R3.10': B.loane, 'R3.14': B.loane,
  'R3.15': B.faustine, 'R3.18': B.faustine,
};
export const TEAM_SAE = {
  'SAE 3.1': { binome: B.tessie, groupe: [B.tessie, B.leane, B.faustine] },
  'SAE 3.2': { binome: B.thierry, groupe: [B.thierry, B.loane] },
  'SAE 3.3': { binome: B.shiro, groupe: [B.shiro, B.maelle] },
};
/** Avec qui je suis pour cette séance : { binome, groupe } ou null. */
let teamOn = true;
/** Binômes affichés seulement pour la feuille d'Indgel (pas pour un ami qui utilise un autre onglet). */
export const setTeamEnabled = (v) => { teamOn = !!v; };
export function teamFor(ev) {
  if (!teamOn || !ev || !ev.code) return null;
  const sae = TEAM_SAE[ev.code];
  if (sae) {
    // TP, autonomies, séances de SAE et oraux ; pas les CM/TD en classe entière ni les écrits.
    if (ev.type === 'CM' || ev.type === 'TD' || (ev.type === 'EX' && !/oral/i.test(ev.title || ''))) return null;
    return { binome: ev.type === 'TP' ? sae.binome : null, groupe: sae.groupe };
  }
  if (ev.type === 'TP' && TEAM_TP[ev.code]) return { binome: TEAM_TP[ev.code], groupe: null };
  return null;
}
export function teamLabel(t) {
  if (!t) return '';
  if (t.groupe) return 'Groupe : toi, ' + t.groupe.join(', ');
  return 'Binôme : ' + t.binome;
}
export const teamShort = (t) => (!t ? '' : t.groupe ? 'avec ' + t.groupe.map((n) => n.split(' ')[0]).join(', ') : 'avec ' + t.binome);
