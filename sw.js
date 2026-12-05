// Baho service worker: offline support + morning word-of-the-day notifications.
importScripts("./js/content.js"); // gives WORDS and wordForDate()

const CACHE = "baho-v6";
const META = "baho-meta"; // remembers the last day we notified
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/content.js",
  "./js/resources.js",
  "./js/app.js",
  "./icons/icon.svg",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== META).map((k) => caches.delete(k))))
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

/* ---------- morning notification ---------- */
const pad = (n) => String(n).padStart(2, "0");
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

async function showWordOfTheDay({ force = false } = {}) {
  const now = new Date();
  const today = isoDate(now);
  const meta = await caches.open(META);
  const last = await meta.match("last-notified");
  if (!force) {
    if (last && (await last.text()) === today) return; // already shown today
    // Wait until the person's chosen time (default 07:00).
    const saved = await meta.match("notify-time");
    const [h, m] = (saved ? await saved.text() : "07:00").split(":").map(Number);
    if (now.getHours() * 60 + now.getMinutes() < (h || 0) * 60 + (m || 0)) return;
  }
  const w = wordForDate(now);
  await self.registration.showNotification(`Word of the day: ${w.word}`, {
    body: `${w.meaning}\n“${w.affirmation}”`,
    icon: "icons/icon.svg",
    badge: "icons/icon.svg",
    tag: "baho-daily",
    data: { url: "./#/today" }
  });
  await meta.put("last-notified", new Response(today));
}

// Android Chrome (installed app): the browser wakes us about once a day.
self.addEventListener("periodicsync", (e) => {
  if (e.tag === "baho-daily") e.waitUntil(showWordOfTheDay());
});

// The app can ask for a test notification.
self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "baho-test-notification") e.waitUntil(showWordOfTheDay({ force: true }));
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
