// Baho daily notifications — run every hour by .github/workflows/daily-push.yml.
//
// 1. Reads new sign-ups. Phones send them, encrypted, to a free relay (ntfy.sh), because Baho has no server.
//    Only this job can read them (RELAY_PRIVATE_KEY).
// 2. Keeps the list of subscribers, encrypted (STORE_KEY), in the file subscribers.enc on the "subscribers" branch.
// 3. Sends a push (Web Push, VAPID_PRIVATE_KEY) to everyone whose chosen hour has arrived. The phone then shows
//    the word of the day itself.
//
// Flags: --test     send to every subscriber right now (does not change their daily schedule)
//        --dry-run  read and decrypt everything, but send nothing and save nothing

import crypto from "node:crypto";
import webpush from "web-push";

const VAPID_PUBLIC_KEY = "BNVEkub8jZE93g_oREGOIwBbEoiHg_TwbqQV5hYv55G9qRai44WewZm4CgvCFGvAgkArpK53bucmanWnBtWksGw";
const RELAY_URL = "https://ntfy.sh/baho-signup-rgqsdvjows9i";
const APP_URL = "https://abikunda513.github.io/baho/";
const STORE_BRANCH = "subscribers";
const STORE_PATH = "subscribers.enc";
// Push services used by real browsers (Chrome/Android, Safari/iPhone, Firefox, Edge). Anything else is ignored.
const PUSH_HOSTS = ["fcm.googleapis.com", "android.googleapis.com", "web.push.apple.com", "push.services.mozilla.com", "notify.windows.com"];

const { VAPID_PRIVATE_KEY, RELAY_PRIVATE_KEY, STORE_KEY, GITHUB_TOKEN, GITHUB_REPOSITORY } = process.env;
const TEST = process.argv.includes("--test");
const DRY = process.argv.includes("--dry-run");

if (!VAPID_PRIVATE_KEY || !RELAY_PRIVATE_KEY || !STORE_KEY) {
  console.log("Notification keys are not set up yet (repository secrets). Nothing to do.");
  process.exit(0);
}

/* ---------- encrypted subscriber list in the repo ---------- */
const storeKey = Buffer.from(STORE_KEY, "base64");

function encryptStore(obj) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", storeKey, iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
}
function decryptStore(b64) {
  const buf = Buffer.from(b64, "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", storeKey, buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString("utf8"));
}

async function gh(path, opts = {}) {
  return fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}${path}`, {
    ...opts,
    headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(opts.headers || {}) }
  });
}

async function loadStore() {
  if (!GITHUB_TOKEN) return { subs: {}, sha: null, branch: false };
  const r = await gh(`/contents/${STORE_PATH}?ref=${STORE_BRANCH}`);
  if (r.status === 404) return { subs: {}, sha: null, branch: (await gh(`/branches/${STORE_BRANCH}`)).ok };
  if (!r.ok) throw new Error(`Could not read subscribers: ${r.status}`);
  const j = await r.json();
  return { subs: decryptStore(Buffer.from(j.content, "base64").toString("utf8").trim()), sha: j.sha, branch: true };
}

async function saveStore(subs, sha, branch) {
  if (!branch) {
    const main = await (await gh("/git/ref/heads/main")).json();
    const r = await gh("/git/refs", { method: "POST", body: JSON.stringify({ ref: `refs/heads/${STORE_BRANCH}`, sha: main.object.sha }) });
    if (!r.ok) throw new Error(`Could not create ${STORE_BRANCH} branch: ${r.status}`);
  }
  const body = { message: "Update notification subscribers", branch: STORE_BRANCH, content: Buffer.from(encryptStore(subs)).toString("base64") };
  if (sha) body.sha = sha;
  const r = await gh(`/contents/${STORE_PATH}`, { method: "PUT", body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`Could not save subscribers: ${r.status} ${await r.text()}`);
}

/* ---------- sign-ups from the relay ---------- */
function decryptSignup(text) {
  const m = JSON.parse(text);
  if (m.v !== 1) throw new Error("version");
  const aesKey = crypto.privateDecrypt(
    { key: RELAY_PRIVATE_KEY, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" },
    Buffer.from(m.k, "base64")
  );
  const c = Buffer.from(m.c, "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", aesKey, Buffer.from(m.iv, "base64"));
  d.setAuthTag(c.subarray(c.length - 16));
  return JSON.parse(Buffer.concat([d.update(c.subarray(0, c.length - 16)), d.final()]).toString("utf8"));
}

const validEndpoint = (e) => {
  try {
    const u = new URL(e);
    return u.protocol === "https:" && PUSH_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith("." + h));
  } catch { return false; }
};

async function readSignups() {
  const r = await fetch(`${RELAY_URL}/json?poll=1&since=12h`);
  if (!r.ok) throw new Error(`Relay error: ${r.status}`);
  const out = [];
  for (const line of (await r.text()).split("\n")) {
    if (!line.trim()) continue;
    let msg;
    try { msg = JSON.parse(line); } catch { continue; }
    if (msg.event !== "message" || !msg.message) continue;
    try {
      const p = decryptSignup(msg.message);
      if (p.action === "subscribe" && p.sub && validEndpoint(p.sub.endpoint) && p.sub.keys && p.sub.keys.p256dh && p.sub.keys.auth &&
          Number.isInteger(p.hour) && p.hour >= 0 && p.hour <= 23) {
        out.push({ time: msg.time, action: "subscribe", endpoint: p.sub.endpoint, sub: { endpoint: p.sub.endpoint, keys: { p256dh: p.sub.keys.p256dh, auth: p.sub.keys.auth } }, hour: p.hour });
      } else if (p.action === "unsubscribe" && validEndpoint(p.endpoint)) {
        out.push({ time: msg.time, action: "unsubscribe", endpoint: p.endpoint });
      }
    } catch { /* not ours, or damaged — ignore */ }
  }
  return out.sort((a, b) => a.time - b.time);
}

/* ---------- main ---------- */
const { subs, sha, branch } = await loadStore();
let changed = false;
const key = (endpoint) => crypto.createHash("sha256").update(endpoint).digest("base64url");

// Apply sign-ups in time order. Old messages are seen again on later runs; "updated" makes that harmless.
for (const s of await readSignups()) {
  const k = key(s.endpoint);
  const cur = subs[k];
  if (cur && cur.updated >= s.time) continue;
  if (s.action === "subscribe") subs[k] = { sub: s.sub, hour: s.hour, updated: s.time, last: cur && !cur.removed ? cur.last || 0 : 0 };
  else subs[k] = { removed: true, updated: s.time };
  changed = true;
}

// Send to everyone whose chosen hour (UTC) has arrived today and who hasn't had today's word yet.
// Catches up if GitHub runs the job late, but never sends anything more than 6 hours old.
webpush.setVapidDetails(APP_URL, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
const now = Date.now();
let sent = 0, gone = 0, failed = 0;
for (const [k, s] of Object.entries(subs)) {
  if (s.removed) continue;
  const today = new Date(now);
  let due = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), s.hour);
  if (due > now) due -= 864e5;
  const isDue = TEST || ((s.last || 0) < due && now - due < 6 * 3600e3);
  if (!isDue || DRY) continue;
  try {
    await webpush.sendNotification(s.sub, JSON.stringify({ type: "daily" }), { TTL: 6 * 3600, urgency: "normal" });
    sent++;
    if (!TEST) { s.last = now; changed = true; }
  } catch (err) {
    if (err.statusCode === 404 || err.statusCode === 410) { subs[k] = { removed: true, updated: Math.floor(now / 1000) }; gone++; changed = true; }
    else { failed++; console.log(`Push failed: ${err.statusCode || err.message}`); }
  }
}

// Forget removed entries after 2 days (the relay keeps messages for 12 hours).
for (const [k, s] of Object.entries(subs)) {
  if (s.removed && now / 1000 - s.updated > 2 * 86400) { delete subs[k]; changed = true; }
}

const active = Object.values(subs).filter((s) => !s.removed).length;
console.log(`Subscribers: ${active} · sent: ${sent} · expired: ${gone} · failed: ${failed}${TEST ? " (test)" : ""}${DRY ? " (dry run)" : ""}`);
if (changed && !DRY) await saveStore(subs, sha, branch);
