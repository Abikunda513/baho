// Baho service worker: offline support + daily quote-of-the-day notifications.
importScripts("./js/content.js"); // gives quoteForDate() and the content it uses

const CACHE = "baho-v12";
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

// Baho must always open, even on a slow or broken connection.
// Our own files: use the internet if it answers within 3 seconds (so updates arrive),
// otherwise the copy saved on the phone. Other sites (YouTube etc.) go straight to the internet.
const WAIT_MS = 3000;
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !url.hostname.startsWith("fonts.g")) return;
  const isPage = req.mode === "navigate";
  const key = isPage ? "./index.html" : req;

  const network = fetch(req).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(key, copy));
    }
    return res;
  });
  e.waitUntil(network.catch(() => {}));

  e.respondWith((async () => {
    const saved = await caches.match(key, { ignoreSearch: isPage });
    if (!saved) return network.catch(() => caches.match("./index.html")).then((r) => r || Response.error());
    const slow = new Promise((resolve) => setTimeout(() => resolve(saved), WAIT_MS));
    return Promise.race([network.then((r) => (r.ok ? r : saved)).catch(() => saved), slow]);
  })());
});

/* ---------- daily notification ---------- */
// The hourly GitHub job sends an empty-content push at each person's chosen time.
// We work out today's quote here, on the phone, so it always matches the app.
// The word of the day, Bible verse and the rest stay in the app.
async function showWordOfTheDay() {
  const q = quoteForDate(new Date());
  await self.registration.showNotification("Quote of the day", {
    body: `“${q.text}” — ${q.author}`,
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
