/* Service worker: cache the app shell so PM Toolbox works offline.
   Bump CACHE when files change so clients pick up the new version. */
const CACHE = "pm-toolbox-v149";
const FILES = [
  "./", "./index.html", "./css/styles.css", "./manifest.webmanifest", "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "./js/version.js", "./js/data/topics.js", "./js/data/glossary.js", "./js/data/glossary-examples.js",
  "./js/data/glossary-concepts.js", "./js/data/compare.js", "./js/data/practices.js", "./js/data/logos.js", "./js/data/raci-rapid.js", "./js/data/waterfall.js", "./js/data/raid-log.js", "./js/data/power-interest.js", "./js/data/salience.js", "./js/data/pm-tools-3.js", "./js/data/stakeholder-labs.js", "./js/data/guide.js", "./js/ui-extras.js", "./js/diagram.js", "./js/labs.js", "./js/orgchart.js", "./js/labs-stakeholder.js", "./js/labs-philosophy.js", "./js/xref.js", "./js/terms.js", "./js/data/tools-lab.js",
  "./js/i18n.js", "./js/data/glossary-extra.js", "./js/data/philosophy.js", "./js/data/vmodel.js", "./js/data/stagegate.js", "./js/data/ainative.js", "./js/data/devops.js", "./js/data/llmops.js", "./js/data/prince2.js", "./js/labs-prince2.js", "./js/data/timeline.js", "./js/timeline.js", "./js/labs-scrum.js", "./js/labs-vmodel.js", "./js/labs-kanban.js", "./js/glossary-init.js", "./js/i18n-apply.js", "./js/i18n/zh-ui.js", "./js/i18n/zh-topics.js", "./js/i18n/zh-glossary.js", "./js/i18n/zh-glossary-extra.js", "./js/i18n/zh-compare.js",
  "./js/core.js", "./js/glossary.js", "./js/views.js", "./js/landing.js", "./js/mindmap.js", "./js/router.js"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* Same-origin: network first so updates arrive, cache as fallback offline.
   Cross-origin (Google Fonts): cache first, filled on first use. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const sameOrigin = new URL(req.url).origin === location.origin;
  if (sameOrigin) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("./index.html"))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(new URL(req.url).hostname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    })));
  }
});
