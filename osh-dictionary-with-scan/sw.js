// غيّر رقم النسخة عند أي تحديث للمحتوى ليُحدَّث التطبيق عند المستخدمين
var VERSION = "osh-dict-v77-compliance";
var ASSETS = [
  "yaqoub.jpg",
  "nav.js",
  "about.html",
  "./",
  "index.html",
  "compliance.html",
  "fonts.css",
  "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2",
  "fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2",
  "fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2",
  "fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2",
  "fonts/ibm-plex-sans-arabic-latin-400-normal.woff2",
  "fonts/ibm-plex-sans-arabic-latin-500-normal.woff2",
  "fonts/ibm-plex-sans-arabic-latin-600-normal.woff2",
  "fonts/ibm-plex-sans-arabic-latin-700-normal.woff2",
  "register.html",
  "institution.html",
  "privacy.html",
  "terms.html",
  "security.html",
  "manifest.json",
  "scan-ui.js",
  "feature-pack.js",
  "vitality.js",
  "vitality.css",
  "report.js",
  "report.css",
  "mobile-fix.css",
  "hub.js",
  "cert.js",
  "director-signature.png",
  "mobile-fix.js",
  "vendor/qrcode.js",
  "supabase-config.js",
  "supabase-cloud.js",
  "supabase-data.js",
  "supabase-account.js",
  "materials.js",
  "materials/preview.pdf",
  "vendor/supabase-js-2.119.0.umd.js",
  "logo.webp",
  "shield.webp",
  "zarqaa-logo.webp",
  
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* الشبكة أولًا ثم الذاكرة: يحصل الجوال على آخر نسخة فور توفر الاتصال، ويعمل دون إنترنت من الذاكرة */
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || (req.mode === "navigate" ? caches.match("index.html") : undefined);
      });
    })
  );
});
