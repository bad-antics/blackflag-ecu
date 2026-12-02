/* Bunyan ECU — service worker: network-first with offline cache fallback */
const CACHE = 'bunyan-ecu-v2';
const ASSETS = [
  './', './index.html', './css/style.css', './manifest.json', './favicon.png',
  './js/i18n.js', './js/db.js', './js/ui.js', './js/sim.js', './js/app.js',
  './js/pages/dashboard.js', './js/pages/vindecoder.js', './js/pages/scanner.js',
  './js/pages/voltmeter.js', './js/pages/obd06.js', './js/pages/mode09.js',
  './js/pages/unlock.js', './js/pages/cloning.js', './js/pages/tunes.js',
  './js/pages/emissions.js', './js/pages/j2534.js', './js/pages/performance.js',
  './js/pages/diagrams.js', './js/pages/enginecalc.js',
  './js/pages/live.js', './js/pages/freezeframe.js', './js/pages/logger.js',
  './js/pages/services.js', './js/pages/sensors.js', './js/pages/pidmap.js', './js/pages/faults.js',
  './js/pages/service.js', './js/pages/fueltrim.js', './js/pages/tests.js',
  './js/pages/adapt.js', './js/pages/actuators.js', './js/pages/coding.js',
  './js/pages/guided.js', './js/pages/battery.js', './js/pages/trip.js',
  './js/pages/readiness.js', './js/pages/bench.js', './js/pages/can.js',
  './js/pages/ecus.js', './js/pages/dtcs.js', './js/pages/protocols.js',
  './js/pages/history.js', './js/pages/report.js', './js/pages/settings.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network-first: always try fresh content, fall back to cache offline
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
