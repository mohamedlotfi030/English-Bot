# إنجليزي صح — تعلّم اللغة الإنجليزية

An English learning web app that runs straight from GitHub Pages: no build step, no framework, plain HTML, CSS and JavaScript. The app name is «إنجليزي صح», with «تعلّم اللغة الإنجليزية» as the descriptive line under it.

Live: https://mohamedlotfi030.github.io/English-Bot/

Arabic upload instructions: [README-AR.md](./README-AR.md)

## What it does

**Grammar tab.** Type an English sentence. The app sends it to LanguageTool (free, no API key), lists every mistake, marks the mistakes inside your sentence, and shows the corrected sentence with buttons that read it aloud in American and British English. A local rule set fixes the basics (capital letters, punctuation, a/an, is/are, contractions typed without an apostrophe, a greeting followed by "I" and a name, common typos) so the tab still works when LanguageTool is busy or the device is offline.

It does not call a sentence correct when its own rules can still see something wrong: a sentence with no verb is shown as "Partly corrected" with a "Still not right" note.

**Vocabulary tab.** 4,925 words organised by CEFR level: A1 893, A2 787, B1 689, B2 1,291, C1 1,265. Word levels come from the Oxford 3000 / Oxford 5000 lists. Tap a word to see its Arabic meaning, its explanation in English, an example sentence, its IPA and pronunciation buttons for both accents. 177 common words also ship with a written Arabic meaning and example sentence, so they work offline.

**5 words today and a day streak.** The Home page picks five words from the A1 and A2 lists for the day, keeps them across a reload, and counts the days you come back.

**Quiz from Favorites.** A saved word, four Arabic meanings, scored as you go. It reads only what is on the device, so it works offline.

**My phrases.** Any corrected sentence can be saved with Add to my phrases and read again later, with US and UK pronunciation.

**English level test.** Fifty questions across grammar, vocabulary and reading, timed at 20 minutes, scored to a CEFR level from A1 to C1 with what to work on next. The bank ships with the app, so it works offline.

**Arabic / English interface.** The whole interface switches language from the header or Settings, including a right-to-left layout. The words being learned stay English.

**Also included:** Dictionary search, Favorites, History, Contact (تواصل معنا) and Settings (theme, language, speech speed, voice test, clearing saved data).

## The contact form

`js/contact.js` posts the visitor's report to a Google Apps Script web app that appends it to a Google Sheet and emails it to the app owner. The script is in `contact-apps-script/Code.gs`; the five one-time setup steps are in [README-AR.md](./README-AR.md). Until `CONTACT_ENDPOINT` in `js/contact.js` holds the deployment URL, the form says it is not connected and cannot send.

No secret is stored in the front end: the page only knows the public web-app URL, and the recipient, the limits and the Sheet live in the script.

## Free services used

| Job | Service | Notes |
| --- | --- | --- |
| Grammar (main) | Cloudflare Workers AI, behind `worker/` | no API key, 10,000 free neurons a day |
| Grammar (fallback) | [LanguageTool](https://languagetool.org) public API | about 20 requests per minute for anonymous use |
| Dictionary | [Open Dictionary API](https://opendictionary.dev) | IPA by accent, recorded audio from Wikimedia Commons, definitions; keyless and CORS-open (dictionaryapi.dev now blocks browsers) |
| Extra examples | [Wiktionary REST API](https://en.wiktionary.org/api/rest_v1/) | used when the dictionary has no example |
| Arabic meaning | Google Translate public endpoint, then [MyMemory](https://mymemory.translated.net) | free, rate limited |
| Contact form | Google Apps Script + Sheets + Mail | one deployment of `contact-apps-script/Code.gs` |

Every request has a timeout, and every screen has a readable fallback, so a slow or blocked service never breaks the page.

## Files

```
index.html
css/style.css, responsive.css, themes.css, rtl.css
assets/ASI-logo.svg, favicon-32.png, favicon-192.png, apple-touch-icon.png, og-cover.png
js/app.js, ui.js, i18n.js, checker.js, dictionary.js, vocab.js, vocab-data.js
js/daily.js, quiz.js, placement.js, placement-data.js
js/api.js, ai-grammar.js, local-grammar.js, speech.js, storage.js, utils.js, contact.js
js/engine/...            old rule engine, kept but no longer loaded
contact-apps-script/Code.gs   one-time backend for the contact form
worker/                     the AI proxy (Cloudflare Worker, already deployed)
sitemap.xml, robots.txt
README-AR.md
```

`index.html` carries the Google Search Console verification tag in its `<head>`, the canonical URL, the Open Graph and Twitter card tags, and the WebApplication / Organization JSON-LD block. The home page is also written as plain HTML inside `<main id="content">` so a crawler, or a browser with JavaScript off, sees the real content; `js/ui.js` redraws the same markup when the app starts. `robots.txt` points to `sitemap.xml`.

The old rule engine in `js/engine/` is kept in the repo for reference. Its rules produced incorrect corrections (for example it left `he are going` unchanged and flagged correct sentences), so LanguageTool is now the corrector and `js/local-grammar.js` is the offline fallback.

## Running locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```
