// Service worker : met en cache UNIQUEMENT la coque statique du site (HTML, CSS, JS, icônes).
// Jamais les notes (Google Sheets) ni l'emploi du temps (ADECal.ics) : ce sont des données personnelles.
const VERSION = 'bio-campus-v23';
const SHELL = [
  './', 'index.html', 'styles.css', 'manifest.webmanifest', 'offline.html', 'icons/favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/app.js', 'js/calendar.js', 'js/charts.js', 'js/coefficients.js', 'js/components.js', 'js/config.js', 'js/dashboard.js', 'js/data.js', 'js/dom.js',
  'js/exports.js', 'js/grades.js', 'js/math.js', 'js/model.js', 'js/search.js', 'js/settings.js', 'js/simulator.js', 'js/state.js', 'js/statistics.js', 'js/util.js', 'js/extras.js', 'js/extras2.js', 'js/revisions.js', 'js/revisions-data.js', 'js/fiches-data.js', 'js/cosmos.js', 'js/extras3.js', 'js/extras4.js', 'js/perso.js', 'js/jar.js', 'js/starjar.js', 'js/reminders.js',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;       // tout le reste (Google, polices) : réseau direct
  if (url.pathname.includes('/karaoke/')) return;                                 // page indépendante : ne pas remplacer index.html en cache
  if (url.pathname.endsWith('.ics')) return;                                       // données personnelles : jamais en cache
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => { const cp = r.clone(); caches.open(VERSION).then((c) => c.put('index.html', cp)); return r; })
      .catch(() => caches.match('index.html').then((r) => r || caches.match('offline.html'))));
    return;
  }
  // Réseau d'abord (toujours la dernière version publiée), copie en cache seulement pour le hors-ligne.
  e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); } return r; })
    .catch(() => caches.match(req)));
});
