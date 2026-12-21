# Consistency English — تعلّم اللغة الإنجليزية

An English learning web app that runs straight from GitHub Pages: no build step, no framework, plain HTML, CSS and JavaScript. The brand is «Consistency English», with «تعلّم اللغة الإنجليزية» as the Arabic tagline under it; the name is not translated.

Live: https://mohamedlotfi030.github.io/English-Bot/

Arabic upload instructions: [README-AR.md](./README-AR.md)

## What it does

**Grammar tab.** Type an English sentence. The app sends it to LanguageTool (free, no API key), lists every mistake, marks the mistakes inside your sentence, and shows the corrected sentence with buttons that read it aloud in American and British English. A local rule set fixes the basics (capital letters, punctuation, a/an, is/are, contractions typed without an apostrophe, a greeting followed by "I" and a name, common typos) so the tab still works when LanguageTool is busy or the device is offline.

It does not call a sentence correct when its own rules can still see something wrong: a sentence with no verb is shown as "Partly corrected" with a "Still not right" note.

**Vocabulary tab.** 4,925 words organised by CEFR level: A1 893, A2 787, B1 689, B2 1,291, C1 1,265. Word levels come from the Oxford 3000 / Oxford 5000 lists. Tap a word to see its Arabic meaning, an English synonym, an English opposite, its explanation in English, a full example sentence, its IPA and pronunciation buttons for both accents. 177 common words also ship with a written Arabic meaning and example sentence, so they work offline.

Search covers any English word, not only the 4,925 in the list. A word that is not in the list is looked up and its card is shown in place of the empty state, marked "From the dictionary, not from the 4,925-word list", with the heart to save it to Favorites.

Synonyms and opposites come from Datamuse, ranked by frequency and filtered to the word's part of speech; when Datamuse has nothing, the dictionary entry's own relations are used. Single letters and function words (a, the, of, is, and) are their own class: the thesaurus is never called for them, because it returns unit symbols for the letter A and articles for "a". They show their grammatical role and its Arabic name instead (a: indefinite article, أداة تنكير), and the synonym/opposite section is hidden. Every thesaurus result is filtered to a real English word of the same part of speech, never a function word, never the headword itself, and never a single letter or symbol. An Arabic translation that comes back as one letter is discarded and replaced by the word's grammatical role or, failing that, by its English definition.

Where a word genuinely has no synonym or no antonym in English (breakfast, chair), the box is not left empty: it shows related words from Datamuse's co-occurrence data, or the phrases the word actually appears in, mined from real Tatoeba sentences, with one line in Arabic saying there is no direct synonym or opposite. Nothing is invented. Example sentences come from the dictionary's own example, then the Tatoeba corpus, then Wiktionary. Nothing is ever written for the learner: if no source has an example, the card says there is none.

The word card also carries a video block: a real person saying the word, through the YouGlish player, loaded only when the learner asks for it. The sentence being spoken is shown as a caption above the player, playback stops when that sentence ends, the video surface itself takes no taps (so there is no scrubber to drag by accident), and a Next example button moves to the next clip. A link opens the word's YouGlish page in a new tab as the fallback.

**5 words today and a day streak.** The daily five come from your own level and the level above it, taken from the saved level test result: three from your level, two from the one above. Until the test has been taken the card shows no words at all, only a prompt to take the test, because A1 words are not useful to someone who may already be B2. A retake changes the level for the next day's five; the words already marked today stay marked. The streak counts the days on which words were marked, so it does not start or break on the days before the test.

**Quiz from Favorites.** A saved word, four Arabic meanings, scored as you go. It reads only what is on the device, so it works offline.

**My phrases.** Any corrected sentence can be saved with Add to my phrases and read again later, with US and UK pronunciation.

**English level test.** Four timed sections in the order a real employer assessment uses, 74 questions in about 47 minutes:

1. Vocabulary, 30 items, 8 minutes. A definition in large text, then six word options with no letters. Distractors are the same part of speech as the answer.
2. Grammar, 20 blanks across 4 cloze passages, 11 minutes. Five choices per blank; a filled blank can be changed until the passage is submitted. Linking words and determiners inside connected text, not isolated tense drills.
3. Reading, 12 questions across 4 passages, 19 minutes. Four full width options, the passage stays on screen, and the questions ask for inference rather than word matching.
4. Listening, 12 items, 9 minutes, spoken by the device voice: single sentences, short two-speaker exchanges and longer pieces where one detail has to be caught. Two plays per item, with the plays left on screen. If the device has no speech voice the section says so and shows the transcript.

One item per screen, no back navigation, no skip, a per-section countdown that starts when the section starts, and a visible time that can be hidden. When a section runs out the paper says that the answers so far still count.

The result gives the overall percentage, a CEFR level from A1 to C2, a per-section breakdown, a per-band breakdown and what to work on next. No level is claimed until A1 is passed and every band below the claimed level is passed too; otherwise the screen says Below A1. The level is saved on the device and drives the daily words.

The bank holds 120 vocabulary items (20 at each level), 60 grammar blanks across 12 passages, 36 reading questions across 9 passages and 30 listening items, so a retake is a different paper. Each attempt draws a fixed mix per level, prefers items this device has not seen, and only reuses the least recently seen items when a pool is exhausted. Everything ships with the app, so the test works offline.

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
| Synonyms and opposites | [Datamuse](https://www.datamuse.com/api/) | rel_syn / rel_ant, keyless, CORS-open |
| Example sentences | [Tatoeba](https://tatoeba.org) API v1 | CC BY 2.0 FR, credited on the card |
| Video pronunciation | [YouGlish](https://youglish.com) widget | keyless; free for non-commercial education use; YouGlish and Forvo block being framed, so the widget script is used instead |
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

## What changed in 9.1 (22 Dec 2026)

- Offline grammar rules: fixed a crash that left the page on "Checking..." (for example "My brother and I are students."), and removed rules that broke correct sentences ("Does she like tea?", "I need more water.", "Hello, I want...").
- Grammar tab: a sentence opened from History is the one shown in the box, Clear really clears, extra-word mistakes are listed, and the marks stay in place when the text has line breaks.
- Dictionary: a slow answer for the previous word can no longer overwrite the new one. Vocabulary search looks a word up once typing pauses.
- Level test: seen reading passages are remembered, a recording stops with its question, the result survives a language switch, and the instructions match the paper. A C2 result now gets daily words.
- Speech: a stopped clip no longer talks over the next one.
- Phones: compact header and footer. Messages in the Grammar tab follow the interface language.

## What changed in 9.0 (16 Dec 2026)

- The level test is rebuilt in four sections with a much larger bank, unseen-first retakes, CEFR up to C2 and a per-section breakdown.
- Vocabulary search falls back to the dictionary for words outside the list.
- The word card gained a synonym, an opposite, a sourced example sentence and the video pronunciation block.
- The daily five words now wait for the level test and come from the learner's own level and the one above it. The streak counts days words were marked.
- The palette is Glacier (blue with mint) in `css/themes.css`, and the `theme-color` meta matches it so the browser bar follows the theme.
- Fixed: switching the interface to Arabic no longer paints a blank page. Two elements were parked at `left:-9999px` (the skip link and the contact form honeypot); in RTL that offset is measured from the right edge and widened the document by ten thousand pixels. Both are now clipped in place instead of moved off-screen.
- The language switch keeps an open word card open, keeps a level test in progress running, and falls back to the previous language with a visible message if a redraw ever fails.
- A word card opens just below the sticky header and is capped to the screen with its own scroll, so no edge of it can be cut off on a phone.
- The pronunciation video mounts by asking the YouGlish widget to scan the page for its anchor, sizes its box to the player's real height, and shows the plain link plus a note if no player appears within six seconds or the script is blocked.

## Running locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```
