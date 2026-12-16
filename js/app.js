/* Baho — app logic (no frameworks, works offline) */
(function () {
  "use strict";

  const $main = document.getElementById("main");
  const $toast = document.getElementById("toast");

  /* ---------- helpers ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const topicById = (id) => TOPICS.find((t) => t.id === id);
  const topicLabel = (id) => (topicById(id) ? topicById(id).title : "Everyday healing");
  const hasTopic = (item, id) => (item.topics ? item.topics.includes(id) : item.topic === id);

  function toast(msg) {
    $toast.textContent = msg;
    $toast.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => $toast.classList.remove("show"), 2200);
  }

  // Storage is a convenience only; the app works without it.
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
    }
  };

  /* ---------- dates ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseIso = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  const dayNumber = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const prettyDate = (d) => d.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const mod = (n, m) => ((n % m) + m) % m;

  function dailyPicks(d) {
    const n = dayNumber(d);
    const word = wordForDate(d);
    const quote = quoteForDate(d);
    const poemPool = POEMS.filter((p) => p.topics.includes(word.topic));
    const poem = (poemPool.length ? poemPool : POEMS)[mod(n, (poemPool.length || POEMS.length))];
    const bookPool = BOOKS.filter((b) => b.topics.includes(word.topic));
    const book = bookPool.length ? bookPool[mod(n, bookPool.length)] : BOOKS[mod(n, BOOKS.length)];
    const storyPool = STORIES.filter((s) => s.topics.includes(word.topic));
    const story = (storyPool.length ? storyPool : STORIES)[mod(n, storyPool.length || STORIES.length)];
    const vidPool = VIDEOS.filter((v) => v.kind !== "channel" && v.topics.includes(word.topic));
    const video = (vidPool.length ? vidPool : VIDEOS)[mod(n, vidPool.length || VIDEOS.length)];
    return { word, quote, poem, book, story, video };
  }

  /* ---------- favourites ---------- */
  const favKey = (type, id) => `${type}::${id}`;
  const getFavs = () => store.get("ah_favs", []);
  const isFav = (type, id) => getFavs().includes(favKey(type, id));
  function toggleFav(type, id) {
    const favs = getFavs();
    const k = favKey(type, id);
    const i = favs.indexOf(k);
    if (i >= 0) favs.splice(i, 1); else favs.unshift(k);
    const ok = store.set("ah_favs", favs);
    toast(!ok ? "Could not save on this device" : i >= 0 ? "Removed from Saved" : "Saved 💛");
    return i < 0;
  }
  const favBtn = (type, id, label = "Save") =>
    `<button class="btn" data-fav="${esc(type)}" data-id="${esc(id)}" aria-pressed="${isFav(type, id)}">💛 <span>${isFav(type, id) ? "Saved" : esc(label)}</span></button>`;

  async function share(text) {
    const url = location.href.split("#")[0];
    try {
      if (navigator.share) { await navigator.share({ title: "Baho", text, url }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(`${text}\n\n— Baho ${url}`); toast("Copied — paste it anywhere to share"); }
    catch (e) { toast("Sharing is not available here"); }
  }

  /* ---------- small renderers ---------- */
  const quoteCard = (q) => `
    <div class="card item">
      <p class="quote">“${esc(q.text)}”</p>
      <div class="row spread">
        <span class="quote-by">— ${esc(q.author)}</span>
        <span class="row">
          ${favBtn("quote", q.text)}
          <button class="btn icon" data-share="${esc(`“${q.text}” — ${q.author}`)}" aria-label="Share quote">↗</button>
        </span>
      </div>
    </div>`;

  const verseCard = (v) => `
    <div class="card item">
      <p class="quote">“${esc(v.text)}”</p>
      <div class="row spread">
        <span class="quote-by">— ${esc(v.ref)} (KJV)</span>
        <span class="row">
          ${favBtn("verse", v.ref)}
          <button class="btn icon" data-share="${esc(`“${v.text}” — ${v.ref}`)}" aria-label="Share verse">↗</button>
        </span>
      </div>
    </div>`;

  const poemCard = (p, open = false) => `
    <article class="card item">
      <h3>${esc(p.title)}</h3>
      <div class="by">by ${esc(p.author)} ${p.pd ? '<span class="badge sun">Classic · public domain</span>' : ""}</div>
      <details ${open ? "open" : ""}><summary>Read poem</summary><p class="poem" style="margin-top:10px">${esc(p.text)}</p></details>
      <div class="row" style="margin-top:12px">${favBtn("poem", p.title)}
        <button class="btn icon" data-share="${esc(`${p.title} — ${p.author}\n\n${p.text}`)}" aria-label="Share poem">↗</button></div>
    </article>`;

  const speechCard = (s) => `
    <article class="card item">
      <h3>${esc(s.title)}</h3>
      <div class="by">A short speech by ${esc(s.author)} · ${s.topics.map((t) => `<span class="badge">${esc(topicLabel(t))}</span>`).join("")}</div>
      <details><summary>Read speech</summary><p class="speech" style="margin-top:10px">${esc(s.text)}</p></details>
      <div class="row" style="margin-top:12px">${favBtn("speech", s.title)}
        <button class="btn" data-speak="${esc(s.title)}">🔊 Listen</button></div>
    </article>`;

  const bookCard = (b) => `
    <div class="card item">
      <h3>📖 ${esc(b.title)}</h3>
      <div class="by">${esc(b.author)}</div>
      <p class="small" style="margin:0 0 10px">${esc(b.why)}</p>
      ${favBtn("book", b.title)}
    </div>`;

  const VIDEO_KIND = { talk: ["🎤", "Talk"], speech: ["🎓", "Famous speech"], channel: ["📺", "YouTube channel"] };
  const videoCard = (v) => `
    <div class="card item">
      <h3>${VIDEO_KIND[v.kind][0]} ${esc(v.title)}</h3>
      <div class="by">${esc(v.speaker)} · <span class="badge sun">${VIDEO_KIND[v.kind][1]}</span></div>
      ${v.why ? `<p class="small" style="margin:0 0 10px">${esc(v.why)}</p>` : ""}
      <a class="btn primary" href="${esc(v.url)}" target="_blank" rel="noopener">${v.kind === "channel" ? "Open channel" : "Watch on YouTube"} ↗</a>
    </div>`;

  const storyCard = (s) => `
    <article class="card item">
      <h3>${s.real ? "🌍" : "✍️"} ${esc(s.title)}</h3>
      <div class="by">${s.real ? `The real story of ${esc(s.person)}` : "A short story (fiction)"}</div>
      <details><summary>Read story</summary><p class="speech" style="margin-top:10px">${esc(s.text)}</p></details>
      <p class="affirm" style="margin-top:12px; font-size:1.05rem">${esc(s.lesson)}</p>
      ${s.more ? `<p class="small muted" style="margin:8px 0 0">${esc(s.more)}</p>` : ""}
      <div class="row" style="margin-top:12px">${favBtn("story", s.title)}
        <button class="btn" data-speak-story="${esc(s.title)}">🔊 Listen</button></div>
    </article>`;

  const filmCard = (f) => `
    <div class="card item">
      <h3>🎬 ${esc(f.title)} <span class="muted small">(${f.year})</span></h3>
      <p class="small" style="margin:0">${esc(f.why)}</p>
    </div>`;

  const podcastCard = (p) => `
    <div class="card item">
      <h3>🎧 ${esc(p.title)}</h3>
      <div class="by">${esc(p.host)} · free on most podcast apps</div>
      <p class="small" style="margin:0">${esc(p.why)}</p>
    </div>`;

  const orgCard = (o) => `
    <div class="card item">
      <h3>${esc(o.name)}</h3>
      <div class="by">${o.where === "Rwanda" ? "📍" : o.where === "Africa" ? "🌍" : "🌐"} ${esc(o.place || o.where)}</div>
      <p class="small" style="margin:0 0 10px">${esc(o.what)}</p>
      <div class="row">
        ${o.phone ? `<a class="btn primary" href="tel:${esc(o.phone)}">Call ${esc(o.phone)}</a>` : ""}
        ${o.url ? `<a class="btn" href="${esc(o.url)}" target="_blank" rel="noopener">Website ↗</a>` : ""}
      </div>
    </div>`;

  const wordCard = (w) => `
    <div class="card item">
      <div class="eyebrow">${esc(topicLabel(w.topic))}</div>
      <h3 style="font-size:1.4rem">${esc(w.word)}</h3>
      <p class="muted small">${esc(w.meaning)}</p>
      <p style="margin-bottom:10px">“${esc(w.affirmation)}”</p>
      ${favBtn("word", w.word)}
    </div>`;

  /* ---------- views ---------- */
  function viewToday(params) {
    const today = new Date();
    const d = parseIso(params.get("d")) || today;
    const isToday = isoDate(d) === isoDate(today);
    const { word: w, quote, poem, book, story, video } = dailyPicks(d);
    const verse = verseForDate(d);
    const topic = topicById(w.topic);
    const journal = store.get("ah_journal", {});
    const entry = journal[isoDate(d)] || "";

    return `
      <div class="daynav">
        <a class="btn icon" href="#/today?d=${isoDate(addDays(d, -1))}" aria-label="Previous day">‹</a>
        <div class="date">${isToday ? "Today · " : ""}${esc(prettyDate(d))}</div>
        <a class="btn icon" href="#/today?d=${isoDate(addDays(d, 1))}" aria-label="Next day">›</a>
      </div>

      <section class="card hero" aria-labelledby="wotd">
        <div class="eyebrow">Word of the day</div>
        <h1 id="wotd">${esc(w.word)}</h1>
        <p class="meaning">${esc(w.meaning)}</p>
        ${topic ? `<a class="tag" href="#/topic/${topic.id}">${topic.icon} ${esc(topic.title)}</a>` : `<span class="tag">🌿 Everyday healing</span>`}
      </section>

      <div class="eyebrow" style="margin-top:22px">💬 Quote of the day</div>
      ${quoteCard(quote)}

      <div class="eyebrow" style="margin-top:22px">📖 Bible verse of the day</div>
      ${verseCard(verse)}

      <section class="card">
        <div class="eyebrow">Reflection</div>
        <p>${esc(w.reflection)}</p>
        <p class="affirm">${esc(w.affirmation)}</p>
        <div class="row" style="margin-top:16px">
          ${favBtn("word", w.word)}
          <button class="btn" data-share="${esc(`Word of the day: ${w.word}\n${w.meaning}\n\n“${w.affirmation}”`)}">↗ Share</button>
          <button class="btn" data-speak-word="${esc(w.word)}">🔊 Listen</button>
          <a class="btn" href="#/remind">🔔 Get daily notifications</a>
          ${!isToday ? `<a class="btn" href="#/today">Back to today</a>` : ""}
        </div>
      </section>

      <section class="card soft">
        <div class="eyebrow">Today's small step</div>
        <p style="margin:0">${esc(w.practice)}</p>
      </section>

      <section class="card">
        <div class="eyebrow">Journal</div>
        <label for="journal"><strong>${esc(w.prompt)}</strong></label>
        <p class="muted small" style="margin:4px 0 8px">Private — saved only on this device.</p>
        <textarea id="journal" data-date="${isoDate(d)}" placeholder="Write freely. No one else will see this.">${esc(entry)}</textarea>
      </section>

      <div class="eyebrow" style="margin-top:22px">Poem for today</div>
      ${poemCard(poem)}

      <div class="eyebrow" style="margin-top:22px">Story for today</div>
      ${storyCard(story)}

      <div class="eyebrow" style="margin-top:22px">Watch today</div>
      ${videoCard(video)}

      <div class="eyebrow" style="margin-top:22px">Book to explore</div>
      ${bookCard(book)}

      <section class="card danger-card">
        <h3>Feeling overwhelmed right now?</h3>
        <p class="small">You do not have to go through this alone. In Rwanda you can call <strong>114</strong> (RBC, toll-free) or <strong>112</strong> in an emergency.</p>
        <div class="row"><a class="btn primary" href="#/help">See all help</a><a class="btn" href="#/calm">Breathe with me</a></div>
      </section>
      ${credit()}`;
  }

  function viewTopics() {
    return `
      <h1>What are you carrying?</h1>
      <p class="muted">Pick what feels closest to your heart. Each topic has words of truth, a practice, poems, speeches, quotes and books.</p>
      <div class="grid">
        ${TOPICS.map((t) => `
          <a class="topic-card" href="#/topic/${t.id}">
            <div class="ic" aria-hidden="true">${t.icon}</div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.short)}</p>
          </a>`).join("")}
      </div>
      <div class="card soft" style="margin-top:18px">
        <div class="eyebrow">Kinyarwanda words of comfort</div>
        ${KINYA_PHRASES.map((k) => `<div class="kinya" style="margin-bottom:6px"><b>${esc(k.rw)}</b><span class="muted">${esc(k.en)}</span></div>`).join("")}
      </div>
      ${credit()}`;
  }

  function viewTopic(id) {
    const t = topicById(id);
    if (!t) return notFound();
    const words = WORDS.filter((w) => w.topic === id);
    const poems = POEMS.filter((p) => hasTopic(p, id));
    const speeches = SPEECHES.filter((s) => hasTopic(s, id));
    const quotes = QUOTES.filter((q) => hasTopic(q, id));
    const books = BOOKS.filter((b) => hasTopic(b, id));
    const videos = VIDEOS.filter((x) => hasTopic(x, id));
    const stories = STORIES.filter((x) => hasTopic(x, id));
    const films = FILMS.filter((x) => hasTopic(x, id));
    const podcasts = PODCASTS.filter((x) => hasTopic(x, id));
    const orgs = ORGS.filter((x) => hasTopic(x, id));

    return `
      <a href="#/topics" class="btn" style="margin-bottom:14px">‹ All topics</a>
      <section class="card hero">
        <div class="eyebrow">${t.icon} Topic</div>
        <h1 style="font-size:clamp(1.8rem,7vw,2.5rem)">${esc(t.title)}</h1>
        <p class="meaning">${esc(t.short)}</p>
      </section>

      <section class="card">
        <h2>You might feel…</h2>
        <ul class="feels">${t.feels.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <p class="muted small" style="margin:10px 0 0">If you see yourself here, you are not alone — many people feel this way.</p>
      </section>

      <section class="card">
        <h2>A truth to hold</h2>
        <p style="margin:0">${esc(t.truth)}</p>
      </section>

      <section class="card soft">
        <h2>Try this: ${esc(t.practice.title)}</h2>
        <ol class="steps">${t.practice.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      </section>

      <section class="card">
        <div class="kinya"><b>${esc(t.kinya.phrase)}</b><span class="muted">${esc(t.kinya.meaning)}</span></div>
      </section>

      ${section("Words for this journey", words.map(wordCard))}
      ${section("Stories of people who made it through", stories.map(storyCard))}
      ${section("Speeches", speeches.map(speechCard))}
      ${section("Videos to watch", videos.map(videoCard))}
      ${section("Poems", poems.map((p) => poemCard(p)))}
      ${section("Quotes", quotes.map(quoteCard))}
      ${section("Books", books.map(bookCard))}
      ${section("Films", films.map(filmCard))}
      ${section("Podcasts", podcasts.map(podcastCard))}
      ${section("Organisations that can help", orgs.map(orgCard))}
      <p class="small muted" style="margin-top:10px"><a href="#/help">See every helpline and organisation →</a></p>
      ${credit()}`;
  }

  const section = (title, cards) =>
    cards.length ? `<h2 style="margin-top:26px">${esc(title)}</h2>${cards.join("")}` : "";

  const LIB_TYPES = [
    ["poems", "Poems"], ["speeches", "Speeches"], ["stories", "Stories"], ["quotes", "Quotes"], ["verses", "Bible verses"],
    ["books", "Books"], ["videos", "YouTube"], ["films", "Films"], ["podcasts", "Podcasts"],
    ["orgs", "Organisations"], ["words", "All words"]
  ];

  function viewLibrary(params) {
    const type = LIB_TYPES.some(([k]) => k === params.get("type")) ? params.get("type") : "poems";
    const topic = params.get("topic") || "";
    const q = (params.get("q") || "").toLowerCase();

    const src = {
      poems: POEMS, speeches: [...SPEECHES, ...VIDEOS.filter((v) => v.kind === "speech")], stories: STORIES,
      quotes: QUOTES, verses: VERSES, books: BOOKS, videos: VIDEOS, films: FILMS, podcasts: PODCASTS, orgs: ORGS, words: WORDS
    }[type];
    const render = {
      poems: (p) => poemCard(p), speeches: (s) => (s.kind ? videoCard(s) : speechCard(s)), stories: storyCard,
      quotes: quoteCard, verses: verseCard, books: bookCard, videos: videoCard, films: filmCard, podcasts: podcastCard, orgs: orgCard, words: wordCard
    }[type];
    const items = src.filter((it) => {
      if (topic && !hasTopic(it, topic)) return false;
      if (q && !JSON.stringify(it).toLowerCase().includes(q)) return false;
      return true;
    });

    const link = (o) => {
      const p = new URLSearchParams({ type, topic, q: params.get("q") || "" });
      Object.entries(o).forEach(([k, v]) => p.set(k, v));
      [...p.keys()].forEach((k) => { if (!p.get(k)) p.delete(k); });
      return `#/library?${p}`;
    };

    return `
      <h1>Library</h1>
      <p class="muted">Poems, speeches, true stories, quotes, books, YouTube videos, films, podcasts and organisations, gathered from many places to help you heal and to help you comfort others.</p>
      <div class="chips" role="group" aria-label="Type">
        ${LIB_TYPES.map(([k, l]) => `<a class="chip" href="${link({ type: k })}" aria-pressed="${k === type}">${l}</a>`).join("")}
      </div>
      <div class="chips" role="group" aria-label="Topic">
        <a class="chip" href="${link({ topic: "" })}" aria-pressed="${!topic}">All topics</a>
        ${TOPICS.map((t) => `<a class="chip" href="${link({ topic: t.id })}" aria-pressed="${t.id === topic}">${t.icon} ${esc(t.title)}</a>`).join("")}
      </div>
      <form id="libsearch" role="search" style="margin-bottom:14px">
        <input type="search" name="q" value="${esc(params.get("q") || "")}" placeholder="Search ${esc(type)}…" aria-label="Search">
      </form>
      ${items.length ? items.map(render).join("") : `<div class="empty">Nothing here yet for this filter. Try another topic.</div>`}
      ${credit()}`;
  }

  function viewCalm() {
    return `
      <h1>Calm corner</h1>
      <p class="muted">When your mind is racing, start with your body. These tools take two minutes.</p>

      <section class="card">
        <h2>Breathe with me</h2>
        <p class="small muted">Breathe in for 4 · hold for 4 · breathe out for 6. Slow exhales tell your body it is safe.</p>
        <div class="breathe-wrap"><div class="breathe-circle" id="circle" aria-live="polite">Ready?</div></div>
        <div class="row" style="justify-content:center"><button class="btn primary" id="breatheBtn">Start</button></div>
      </section>

      <section class="card">
        <h2>5-4-3-2-1 grounding</h2>
        <p class="small muted">For panic or overwhelming feelings. Name, slowly:</p>
        <ul class="ground">
          <li><b>5</b> things you can <b>see</b></li>
          <li><b>4</b> things you can <b>touch</b></li>
          <li><b>3</b> things you can <b>hear</b></li>
          <li><b>2</b> things you can <b>smell</b></li>
          <li><b>1</b> thing you can <b>taste</b></li>
        </ul>
        <p class="small" style="margin:0">You are here. You are now. This moment is survivable.</p>
      </section>

      <section class="card">
        <h2>Ride the craving wave</h2>
        <p class="small">For urges to drink, use, gamble or self-harm: wait 15 minutes before you act. Most urges peak and fade.</p>
        <div class="row"><button class="btn primary" id="urgeBtn">Start 15-minute timer</button><span id="urgeTime" class="muted" aria-live="polite"></span></div>
      </section>

      <section class="card">
        <h2>Talk back to the inner critic</h2>
        <label for="critic" class="small">What is the harsh voice saying?</label>
        <input id="critic" type="search" placeholder="e.g. I will never make it" style="margin:6px 0 10px">
        <button class="btn" id="criticBtn">Give me a kinder answer</button>
        <p id="kinder" class="affirm" style="margin-top:14px; display:none"></p>
      </section>
      ${credit()}`;
  }

  function viewSaved() {
    const favs = getFavs();
    const journal = store.get("ah_journal", {});
    const entries = Object.entries(journal).filter(([, v]) => v && v.trim()).sort((a, b) => (a[0] < b[0] ? 1 : -1));

    const resolve = (k) => {
      const [type, id] = k.split("::");
      if (type === "word") { const w = WORDS.find((x) => x.word === id); return w && wordCard(w); }
      if (type === "poem") { const p = POEMS.find((x) => x.title === id); return p && poemCard(p); }
      if (type === "speech") { const s = SPEECHES.find((x) => x.title === id); return s && speechCard(s); }
      if (type === "quote") { const q = QUOTES.find((x) => x.text === id); return q && quoteCard(q); }
      if (type === "verse") { const v = VERSES.find((x) => x.ref === id); return v && verseCard(v); }
      if (type === "book") { const b = BOOKS.find((x) => x.title === id); return b && bookCard(b); }
      if (type === "story") { const s = STORIES.find((x) => x.title === id); return s && storyCard(s); }
      return "";
    };
    const cards = favs.map(resolve).filter(Boolean);

    return `
      <h1>Saved</h1>
      <p class="muted">Your favourite words and your journal. Stored privately on this device only.</p>
      <h2 style="margin-top:20px">Favourites</h2>
      ${cards.length ? cards.join("") : `<div class="card empty">Tap 💛 on any word, poem, quote, verse, speech or book to keep it here.</div>`}
      <h2 style="margin-top:26px">Journal</h2>
      ${entries.length ? entries.map(([date, text]) => {
        const d = parseIso(date);
        const w = d ? dailyPicks(d).word : null;
        return `<div class="card"><div class="eyebrow">${esc(d ? prettyDate(d) : date)}${w ? ` · ${esc(w.word)}` : ""}</div>
          <p class="speech" style="margin:0 0 10px">${esc(text)}</p><a class="btn" href="#/today?d=${esc(date)}">Open day</a></div>`;
      }).join("") : `<div class="card empty">Your journal entries from the Today page will appear here.</div>`}
      ${credit()}`;
  }

  /* ---------- daily notifications (Web Push) ---------- */
  // Public keys only. The matching private keys are GitHub Actions secrets used by
  // .github/workflows/daily-push.yml, which sends the notifications every hour.
  const PUSH = {
    vapidPublicKey: "BNVEkub8jZE93g_oREGOIwBbEoiHg_TwbqQV5hYv55G9qRai44WewZm4CgvCFGvAgkArpK53bucmanWnBtWksGw",
    // Sign-ups are encrypted with this key, so only the Baho job can read them.
    relayPublicKey: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAxP8FxVWb6vU10T5HNi01La6InBnZ4bIxcx9P8r8LZtKCylnNR+lW2zLNkhXc+fd6VzxduEytIh34Zckgy0cvPEzoPAzBxepMhFMCgJ1g+nd0bviw7k9HP8vFc1s6gSaAkncTdRt0zI9nb5nt52ZetFkwlrb4TsDOVgqvKMI1bpEkBKlM+2vHgZ5bYLLmNzVDuS3iwvFvIZpG8P4ZOsYyZWn/+XtvuRMkSMTVpijing3/ZKgtUH5uD3Ihy8aCWujGPfNb/nxyVCyc+g9DCgxxbkg/1qB+TZ6xSHkUjA1ZwIkkgJ9zum1nKJAuL9PcjXzq1daV8mApv2ibeWaAOtj4UQIDAQAB",
    // A free relay that carries the encrypted sign-ups to the job (Baho has no server of its own).
    relayUrl: "https://ntfy.sh/baho-signup-rgqsdvjows9i"
  };
  const hourLabel = (h) => new Date(2000, 0, 1, h, 0).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const isIOS = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const pushSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  // The job works in UTC; convert the person's local hour.
  const utcHour = (localHour) => mod(Math.round(localHour + new Date().getTimezoneOffset() / 60), 24);
  const b64ToBytes = (s) => {
    const b = s.replace(/-/g, "+").replace(/_/g, "/");
    return Uint8Array.from(atob(b + "===".slice((b.length + 3) % 4)), (c) => c.charCodeAt(0));
  };
  const bytesToB64 = (buf) => { let s = ""; new Uint8Array(buf).forEach((x) => { s += String.fromCharCode(x); }); return btoa(s); };

  async function swReg() {
    if (!("serviceWorker" in navigator)) return null;
    try { return await navigator.serviceWorker.ready; } catch (e) { return null; }
  }
  async function currentSub() {
    const reg = await swReg();
    return reg && reg.pushManager ? reg.pushManager.getSubscription() : null;
  }

  // Encrypt (AES-GCM, key wrapped with RSA-OAEP) and post a sign-up message to the relay.
  async function sendSignup(payload) {
    const rsa = await crypto.subtle.importKey("spki", b64ToBytes(PUSH.relayPublicKey), { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
    const aes = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, new TextEncoder().encode(JSON.stringify(payload)));
    const k = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, rsa, await crypto.subtle.exportKey("raw", aes));
    const res = await fetch(PUSH.relayUrl, { method: "POST", body: JSON.stringify({ v: 1, k: bytesToB64(k), iv: bytesToB64(iv), c: bytesToB64(c) }) });
    if (!res.ok) throw new Error(`relay ${res.status}`);
    store.set("ah_push_sent", Date.now());
  }

  async function turnOnPush(hour) {
    if ((await Notification.requestPermission()) !== "granted") throw new Error("denied");
    const reg = await swReg();
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(PUSH.vapidPublicKey) });
    await sendSignup({ action: "subscribe", sub: sub.toJSON(), hour: utcHour(hour) });
    store.set("ah_push_on", true);
    store.set("ah_push_hour", hour);
  }

  async function turnOffPush() {
    const sub = await currentSub();
    if (sub) {
      await sendSignup({ action: "unsubscribe", endpoint: sub.endpoint }).catch(() => {});
      await sub.unsubscribe().catch(() => {});
    }
    store.set("ah_push_on", false);
  }

  // Each day the app is opened, confirm the sign-up with the daily job, so nobody is lost.
  // If the phone dropped the subscription, make a new one (this may need a tap on some phones).
  async function refreshPushSignup() {
    try {
      if (!store.get("ah_push_on", false) || !pushSupported() || Notification.permission !== "granted") return;
      const reg = await swReg();
      if (!reg || !reg.pushManager) return;
      let sub = await reg.pushManager.getSubscription();
      const isNew = !sub;
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(PUSH.vapidPublicKey) });
      if (!isNew && Date.now() - store.get("ah_push_sent", 0) < 864e5) return;
      await sendSignup({ action: "subscribe", sub: sub.toJSON(), hour: utcHour(store.get("ah_push_hour", 7)) });
    } catch (e) { /* try again next time */ }
  }

  function viewRemind() {
    const hour = Number(store.get("ah_push_hour", 7));
    const needsHomeScreen = isIOS() && !isStandalone();
    return `
      <h1>🔔 Daily notifications</h1>
      <p class="muted">Get the quote of the day as a notification from Baho, every day at the time you choose. The word of the day, Bible verse and more are waiting in the app.</p>
      ${needsHomeScreen ? `
      <section class="card soft">
        <h2>iPhone: first add Baho to your Home Screen</h2>
        <ol class="steps">
          <li>In Safari, tap the <strong>Share</strong> button (the square with an arrow ⬆︎).</li>
          <li>Tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li>
          <li>Open <strong>Baho</strong> from your Home Screen and tap 🔔 again.</li>
        </ol>
        <p class="small muted" style="margin:8px 0 0">Apple only allows notifications for apps on the Home Screen (iOS 16.4 or newer).</p>
      </section>` : ""}
      <section class="card">
        <h2>Your daily notification</h2>
        <div class="row">
          <label for="pushHour"><strong>Notify me at</strong></label>
          <select id="pushHour" style="font:inherit;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)">
            ${Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === hour ? "selected" : ""}>${esc(hourLabel(h))}</option>`).join("")}
          </select>
        </div>
        <div class="row" style="margin-top:12px">
          <button class="btn primary" id="pushBtn">Turn on notifications</button>
          <button class="btn" id="pushTest">Send a test</button>
        </div>
        <p id="pushStatus" class="small" style="margin:10px 0 0" aria-live="polite"></p>
        <p class="small muted" style="margin:10px 0 0">When your phone asks, tap <em>Allow</em>. The quote arrives every day around your chosen time (it can be a few minutes late), and the first one can take up to an hour to be set up.</p>
        <p class="small" id="pushOffWrap" style="margin:14px 0 0" hidden>
          <button class="btn" id="pushOff" style="font-size:.85rem;padding:6px 12px">Stop daily notifications</button>
        </p>
      </section>
      ${credit()}`;
  }

  async function updatePushStatus() {
    const el = document.getElementById("pushStatus");
    const btn = document.getElementById("pushBtn");
    if (!el) return;
    if (!pushSupported()) {
      btn.disabled = true;
      el.textContent = isIOS()
        ? "Add Baho to your Home Screen first (see above), then open it from there."
        : "This browser can't receive notifications. Please use Chrome, Edge, Firefox or Safari.";
      return;
    }
    if (Notification.permission === "denied") {
      el.textContent = isIOS()
        ? "Notifications are blocked. Open iPhone Settings → Notifications → Baho → turn on Allow Notifications."
        : "Notifications are blocked for Baho. Allow them in your browser's site settings, then try again.";
      return;
    }
    const wanted = store.get("ah_push_on", false);
    const on = wanted && !!(await currentSub());
    // When on, there is no big "off" button to tap by mistake — only the small "Stop" button below.
    btn.style.display = on ? "none" : "";
    btn.textContent = "Turn on notifications";
    const offWrap = document.getElementById("pushOffWrap");
    if (offWrap) offWrap.hidden = !on;
    el.textContent = on
      ? `✅ Notifications are on — every day at ${hourLabel(store.get("ah_push_hour", 7))}.`
      : wanted ? "Notifications stopped on this phone. Tap Turn on notifications to start them again." : "";
  }

  function wireRemind() {
    const hourEl = document.getElementById("pushHour");
    const btn = document.getElementById("pushBtn");
    const status = document.getElementById("pushStatus");

    hourEl.addEventListener("change", async () => {
      const h = Number(hourEl.value);
      store.set("ah_push_hour", h);
      if (store.get("ah_push_on", false) && (await currentSub())) {
        try { await turnOnPush(h); toast(`Time changed to ${hourLabel(h)}`); }
        catch (e) { toast("Could not change the time — check your internet"); }
      }
      updatePushStatus();
    });

    btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        status.textContent = "Setting up…";
        await turnOnPush(Number(hourEl.value));
        toast("Notifications are on 🔔");
      } catch (e) {
        if (e && e.message === "denied") { btn.disabled = false; updatePushStatus(); return; }
        status.textContent = "Something went wrong. Check your internet connection and try again.";
        btn.disabled = false;
        return;
      }
      btn.disabled = false;
      updatePushStatus();
    });

    document.getElementById("pushOff").addEventListener("click", async () => {
      if (!confirm("Stop the daily notifications from Baho? You can turn them on again any time.")) return;
      await turnOffPush();
      toast("Notifications are off");
      updatePushStatus();
    });

    document.getElementById("pushTest").addEventListener("click", async () => {
      if (!("Notification" in window)) { updatePushStatus(); return; }
      if ((await Notification.requestPermission()) !== "granted") { updatePushStatus(); return; }
      const reg = await swReg();
      if (reg && reg.active) { reg.active.postMessage({ type: "baho-test-notification" }); toast("Test sent"); }
      else {
        const q = quoteForDate(new Date());
        new Notification("Quote of the day", { body: `“${q.text}” — ${q.author}`, icon: "icons/icon-192.png" });
      }
    });

    updatePushStatus();
  }

  function viewHelp() {
    const region = (r) => ORGS.filter((o) => o.where === r).map(orgCard).join("");
    return `
      <h1>Get help now</h1>
      <section class="card danger-card">
        <h2>If you are in danger or thinking of ending your life</h2>
        <p>Please reach out right now. Call <strong>112</strong>, go to the nearest hospital or health centre, or tell someone near you. You matter, and this moment can pass.</p>
        ${HELP.emergency.map((h) => `
          <div class="helpline">
            <div><strong>${esc(h.name)}</strong><div class="small muted">${esc(h.note)}</div></div>
            <a class="num" href="tel:${esc(h.number)}">${esc(h.number)}</a>
          </div>`).join("")}
        <p class="small muted" style="margin:10px 0 0">Numbers from public Rwandan government sources. Services can change. If a number does not work, call 112.</p>
      </section>

      <section class="card soft">
        <h2>Your nearest health centre</h2>
        <p class="small" style="margin:0">Most health centres and district hospitals in Rwanda have trained mental-health staff and can refer you. Ask for mental-health services (<em>ubuzima bwo mu mutwe</em>).</p>
      </section>

      <h2 style="margin-top:26px">📍 Organisations in Rwanda</h2>
      ${region("Rwanda")}
      <h2 style="margin-top:26px">🌍 Across Africa</h2>
      ${region("Africa")}
      <h2 style="margin-top:26px">🌐 Worldwide & online</h2>
      ${region("Worldwide")}
      <p class="small muted">Links checked in December 2026. Baho is not connected to these organisations.</p>

      <section class="card soft">
        <h2>How to help a friend</h2>
        <ol class="steps">
          <li><strong>Ask directly:</strong> “Are you okay? I've noticed you seem down.”</li>
          <li><strong>Listen</strong> without judging, fixing or lecturing.</li>
          <li><strong>Take it seriously</strong> if they talk about dying or hurting themselves.</li>
          <li><strong>Connect them</strong> to help: a health centre, 114, a mentor, a trusted adult.</li>
          <li><strong>Follow up</strong> the next day. Small check-ins save lives.</li>
        </ol>
      </section>

      <section class="card">
        <h2>About this app</h2>
        <p class="small">Baho offers encouragement and self-help ideas. It is <strong>not</strong> a replacement for a doctor, psychologist, counsellor or emergency service.</p>
      </section>
      ${credit()}`;
  }

  function notFound() {
    return `<div class="empty"><h1>Page not found</h1><a class="btn primary" href="#/today">Go to today</a></div>`;
  }

  const credit = () => `
    <footer class="credit">
      <p>💛 <strong>Baho</strong> — created by Macrine Abikunda.<br>
      Words, stories and support gathered from many voices. <a href="#/help">Find help</a></p>
    </footer>`;

  /* ---------- router ---------- */
  function route() {
    const hash = location.hash || "#/today";
    const [path, qs] = hash.slice(1).split("?");
    const params = new URLSearchParams(qs || "");
    const parts = path.split("/").filter(Boolean);
    const name = parts[0] || "today";
    stopBreathing();
    stopSpeaking();

    let html;
    switch (name) {
      case "today": html = viewToday(params); break;
      case "topics": html = viewTopics(); break;
      case "topic": html = viewTopic(parts[1]); break;
      case "library": html = viewLibrary(params); break;
      case "calm": html = viewCalm(); break;
      case "saved": html = viewSaved(); break;
      case "help": html = viewHelp(); break;
      case "remind": html = viewRemind(); break;
      default: html = notFound();
    }
    $main.innerHTML = html;

    const tab = name === "topic" ? "topics" : name;
    document.querySelectorAll(".tabbar a").forEach((a) => {
      const on = a.dataset.tab === tab;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    if (name === "calm") wireCalm();
    if (name === "remind") wireRemind();
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      const on = toggleFav(fav.dataset.fav, fav.dataset.id);
      document.querySelectorAll(`[data-fav="${CSS.escape(fav.dataset.fav)}"][data-id="${CSS.escape(fav.dataset.id)}"]`).forEach((b) => {
        b.setAttribute("aria-pressed", on);
        b.querySelector("span").textContent = on ? "Saved" : "Save";
      });
      return;
    }
    const sh = e.target.closest("[data-share]");
    if (sh) { share(sh.dataset.share); return; }
    const sp = e.target.closest("[data-speak]");
    if (sp) { const s = SPEECHES.find((x) => x.title === sp.dataset.speak); if (s) speak(`${s.title}. ${s.text}`, sp); return; }
    const sw = e.target.closest("[data-speak-word]");
    if (sw) {
      const w = WORDS.find((x) => x.word === sw.dataset.speakWord);
      if (w) speak(`Word of the day: ${w.word}. ${w.meaning} ${w.reflection} Say it with me: ${w.affirmation}`, sw);
      return;
    }
    const st = e.target.closest("[data-speak-story]");
    if (st) {
      const s = STORIES.find((x) => x.title === st.dataset.speakStory);
      if (s) speak(`${s.title}. ${s.text} ${s.lesson}`, st);
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "libsearch") {
      e.preventDefault();
      const [path, qs] = location.hash.slice(1).split("?");
      const p = new URLSearchParams(qs || "");
      const q = new FormData(e.target).get("q").trim();
      if (q) p.set("q", q); else p.delete("q");
      location.hash = `${path}?${p}`;
    }
  });

  let saveTimer;
  document.addEventListener("input", (e) => {
    if (e.target.id !== "journal") return;
    clearTimeout(saveTimer);
    const date = e.target.dataset.date;
    const val = e.target.value;
    saveTimer = setTimeout(() => {
      const j = store.get("ah_journal", {});
      if (val.trim()) j[date] = val; else delete j[date];
      if (!store.set("ah_journal", j)) toast("Could not save on this device");
    }, 500);
  });

  /* ---------- text to speech ---------- */
  let speakingBtn = null;
  function speak(text, btn) {
    if (!("speechSynthesis" in window)) { toast("Listening is not supported on this device"); return; }
    if (speakingBtn === btn) { stopSpeaking(); return; }
    stopSpeaking();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.92;
    u.onend = stopSpeaking;
    speakingBtn = btn;
    btn.dataset.label = btn.innerHTML;
    btn.innerHTML = "⏹ Stop";
    speechSynthesis.speak(u);
  }
  function stopSpeaking() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (speakingBtn && speakingBtn.dataset.label) speakingBtn.innerHTML = speakingBtn.dataset.label;
    speakingBtn = null;
  }

  /* ---------- calm tools ---------- */
  let breathTimer = null, urgeTimer = null;
  function stopBreathing() { clearTimeout(breathTimer); breathTimer = null; clearInterval(urgeTimer); urgeTimer = null; }

  const KINDER = [
    "That thought is fear talking, not fact. I am doing the best I can with what I have.",
    "I am still learning, and learning takes time.",
    "Someone who loves me would never say that to me. I choose to speak to myself with the same love.",
    "I have survived 100% of my hardest days so far.",
    "My worth is not decided by this moment.",
    "I am not behind. I am on my own path.",
    "I can take one small step today. That is enough."
  ];

  function wireCalm() {
    const circle = document.getElementById("circle");
    const btn = document.getElementById("breatheBtn");
    let rounds = 0;
    const phase = (cls, label, ms, next) => {
      circle.className = "breathe-circle " + cls;
      circle.textContent = label;
      breathTimer = setTimeout(next, ms);
    };
    const cycle = () => {
      if (rounds >= 5) { circle.className = "breathe-circle"; circle.textContent = "Well done 💛"; btn.textContent = "Again"; breathTimer = null; return; }
      rounds++;
      phase("in", "Breathe in", 4000, () => phase("hold", "Hold", 4000, () => phase("out", "Breathe out", 6000, cycle)));
    };
    btn.addEventListener("click", () => {
      if (breathTimer) { clearTimeout(breathTimer); breathTimer = null; circle.className = "breathe-circle"; circle.textContent = "Paused"; btn.textContent = "Start"; return; }
      rounds = 0; btn.textContent = "Stop"; cycle();
    });

    const urgeBtn = document.getElementById("urgeBtn");
    const urgeTime = document.getElementById("urgeTime");
    urgeBtn.addEventListener("click", () => {
      if (urgeTimer) { clearInterval(urgeTimer); urgeTimer = null; urgeBtn.textContent = "Start 15-minute timer"; urgeTime.textContent = ""; return; }
      const end = Date.now() + 15 * 60 * 1000;
      urgeBtn.textContent = "Stop";
      const tick = () => {
        const left = Math.max(0, end - Date.now());
        const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
        urgeTime.textContent = left ? `${m}:${pad(s)} — breathe, walk, drink water, call someone.` : "You rode the wave. Be proud of yourself 💛";
        if (!left) { clearInterval(urgeTimer); urgeTimer = null; urgeBtn.textContent = "Start again"; }
      };
      tick();
      urgeTimer = setInterval(tick, 1000);
    });

    document.getElementById("criticBtn").addEventListener("click", () => {
      const out = document.getElementById("kinder");
      const said = document.getElementById("critic").value.trim();
      out.style.display = "block";
      out.textContent = KINDER[Math.floor(Math.random() * KINDER.length)];
      if (said) out.textContent = `Instead of “${said}”, try: ${out.textContent}`;
    });
  }

  window.addEventListener("hashchange", route);
  route();
  refreshPushSignup();
  // Phones often resume Baho instead of reopening it, so check again when it comes back.
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refreshPushSignup(); });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
