// Baho service worker: offline support + morning word-of-the-day notifications.
importScripts("./js/content.js"); // gives WORDS and wordForDate()

const CACHE = "baho-v9";
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/content.js",
  "./js/resources.js",
  "./js/app.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first for our own files (so updates arrive), cache as fallback offline.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && (new URL(req.url).origin === location.origin || req.url.includes("fonts.g"))) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});

/* ---------- daily notification ---------- */
// The hourly GitHub job sends an empty-content push at each person's chosen time.
// We work out today's word here, on the phone, so it always matches the app.
async function showWordOfTheDay() {
  const now = new Date();
  const w = wordForDate(now);
  const m = morningForDate(now); // a Bible verse one day, a quote the next
  await self.registration.showNotification(`Word of the day: ${w.word}`, {
    body: `“${m.text}” — ${m.by}\n${w.meaning}`,
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: "baho-daily",
    data: { url: "./#/today" }
  });
}

self.addEventListener("push", (e) => {
  e.waitUntil(showWordOfTheDay());
});

// The app can ask for a test notification.
self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "baho-test-notification") e.waitUntil(showWordOfTheDay());
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./#/today", self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.startsWith(self.registration.scope) && "focus" in c) {
          return c.focus().then((fc) => (fc && fc.navigate ? fc.navigate(url).catch(() => fc) : fc));
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
