# Baho 💛

*Baho* is Kinyarwanda for **"Live!"**

**A daily word of healing — created by Macrine Abikunda.**

Baho is a free, installable web app (PWA) for anyone carrying a heavy heart. Every day it gives one
**word of the day** with its meaning, a reflection, an affirmation, a small step and a private journal prompt. It
also gathers poems, speeches, true stories, quotes, books, YouTube videos, films, podcasts and organisations from many
places, so people can find comfort and help comfort others.

## Who it is for

| Topic | For people who… |
|---|---|
| 🕊️ Abandoned & left behind | were left by parents, partners, friends or society |
| 💗 Afraid to love or be loved | push love away or feel unsafe in closeness |
| 🌱 "I don't deserve love" | feel unworthy, too broken or not enough |
| 🪞 Hating how I look | struggle with how they look or how they were made |
| 🏠 Firstborn pressure | carry their family, fight to impress and still feel like nothing |
| 🌅 Fear of the future | believe they will never make it |
| 🌾 Growing up poor | fear they will die in the struggle they were born into |
| 🗣️ Hurtful words | were told they are useless, stupid or nothing |
| 🔓 Addiction & escape | fight drugs, alcohol, gambling or peer pressure |
| 🤝 Family breakdown | have lost the words to talk with their family |

## Features

- **Today**: a word of the day that changes every day (43 words, including Kinyarwanda words like *Komera* and *Urakundwa*). Each one has a reflection, an affirmation, a small step, a journal prompt, a quote, a poem, a story, a video and a book for the day. You can go back or forward a day, share it or listen to it.
- **Topics**: a page for each struggle, with what it can feel like, a truth to hold, a practice, a Kinyarwanda phrase and related content.
- **Library** (filter by topic and search):
  - 15 poems: original ones plus public-domain classics by Dickinson, Henley, Hughes and Dunbar
  - 11 speeches: 8 original ones, plus Steve Jobs, J.K. Rowling and Admiral McRaven on YouTube
  - 14 stories: 10 real lives, such as Immaculée Ilibagiza, William Kamkwamba, Mandela and Malala, plus 4 original short stories
  - 30 quotes and 30 books
  - 20 YouTube videos: TED talks such as Brené Brown, Johann Hari and Lizzie Velasquez, plus channels such as Therapy in a Nutshell
  - 8 films and 6 podcasts
  - 30 organisations in Rwanda, across Africa and worldwide
- **Calm**: guided breathing, 5-4-3-2-1 grounding, a 15-minute "ride the craving wave" timer and a tool that answers the inner critic with kinder words.
- **Saved**: favourites and journal entries, kept privately on the phone (`localStorage`). Nothing is sent anywhere.
- **Daily notifications** (🔔 button) on iPhone and Android, using the free [ntfy](https://ntfy.sh) app (no account needed). A GitHub Actions job ([`.github/workflows/daily-word.yml`](.github/workflows/daily-word.yml)) runs every hour and sends the word of the day to the topic for that hour, from `baho-word-00` to `baho-word-23` (Kigali time). People choose their time by subscribing to that hour's topic. Android users can also get notifications straight from the installed app.
- **Help now**: Rwandan helplines (112, 114, 116, 3512), organisations in Rwanda, Africa and worldwide (including online support groups for addiction), and how to help a friend.
- Works offline after the first visit, can be installed on a phone's home screen, and supports light and dark mode.

## Run it

It is plain HTML, CSS and JavaScript, with no build step.

```bash
npx http-server -p 5173 .
# then open http://localhost:5173
```

You can also host it for free on **GitHub Pages**: Settings → Pages → Deploy from branch `main`, folder `/ (root)`.

## Add or edit content

Words, poems, speeches, quotes, books and helplines are in [`js/content.js`](js/content.js). Organisations, videos, stories, films and podcasts are in [`js/resources.js`](js/resources.js).
To add content, add a new object to the right list. Each item's `topics` must use the topic ids listed at the top
of that file.

## Important

Baho gives encouragement and self-help ideas. It is **not** a replacement for a doctor, psychologist,
counsellor or emergency service. If you are in danger, call **112** in Rwanda.

Helpline numbers come from public Rwandan sources (RBC, Rwanda National Police, RIB) as of December 2026.
Please check them from time to time.

## Credits

- Original words, poems, speeches, short stories and quotes signed "Baho" were written for this app. Real-life stories are short summaries in our own words.
- The classic poems are in the public domain. Books, videos, films, podcasts and organisations are recommendations only; Baho is not connected to them.
- Made with love for everyone who needs to hear: **Urakundwa — you are loved.**
