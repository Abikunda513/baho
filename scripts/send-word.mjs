// Sends today's word of the day to the free ntfy app (https://ntfy.sh).
// Run every hour by .github/workflows/daily-word.yml.
//
// Each hour of the day (Kigali time) has its own topic: baho-word-00 … baho-word-23.
// People subscribe in the ntfy app to the topic for the hour they want, so everyone chooses their own time.
//
// Usage: node scripts/send-word.mjs            → sends to the topic for the current Kigali hour
//        node scripts/send-word.mjs --test     → sends to baho-word-test instead

import { readFileSync } from "node:fs";
import vm from "node:vm";

const APP_URL = "https://abikunda513.github.io/baho/";
const KIGALI_OFFSET_HOURS = 2; // Rwanda is UTC+2 all year (no daylight saving)

// Load WORDS and wordForDate() from the app's own content file, so the app and notifications always match.
const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../js/content.js", import.meta.url), "utf8") + "\nthis.wordForDate = wordForDate;", ctx);

const kigaliNow = new Date(Date.now() + KIGALI_OFFSET_HOURS * 3600 * 1000);
const y = kigaliNow.getUTCFullYear(), m = kigaliNow.getUTCMonth(), d = kigaliNow.getUTCDate();
const hour = kigaliNow.getUTCHours();
const word = ctx.wordForDate(new Date(y, m, d)); // wordForDate only uses the calendar date
const iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const test = process.argv.includes("--test");
const topic = test ? "baho-word-test" : `baho-word-${String(hour).padStart(2, "0")}`;

const body = {
  topic,
  title: `Word of the day: ${word.word}`,
  message: `${word.meaning}\n\n“${word.affirmation}”`,
  tags: ["sunrise"],
  click: `${APP_URL}#/today?d=${iso}`,
  icon: `${APP_URL}icons/icon.svg`
};

const res = await fetch("https://ntfy.sh/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body)
});
console.log(`${res.status} → ${topic}: ${word.word} (${iso}, ${hour}:00 Kigali)`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
