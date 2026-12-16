# English-Bot

An English learning web app that runs straight from GitHub Pages: no build step, no framework, plain HTML, CSS and JavaScript.

Live: https://mohamedlotfi030.github.io/English-Bot/

Arabic upload instructions: [README-AR.md](./README-AR.md)

## What it does

**Grammar tab.** Type an English sentence. The app sends it to LanguageTool (free, no API key), lists every mistake, marks the mistakes inside your sentence, and shows the corrected sentence with buttons that read it aloud in American and British English. A small local rule set fixes the basics (capital letters, punctuation, a/an, is/are, common typos) so the tab still works when LanguageTool is busy or the device is offline.

**Vocabulary tab.** 4,925 words organised by CEFR level: A1 893, A2 787, B1 689, B2 1,291, C1 1,265. Word levels come from the Oxford 3000 / Oxford 5000 lists. Tap a word to see its Arabic meaning, its explanation in English, an example sentence, its IPA and pronunciation buttons for both accents. 177 common words also ship with a written Arabic meaning and example sentence, so they work offline.

**Also included:** Dictionary search, Favorites, History and Settings (theme, speech speed, voice test, clearing saved data).

## Free services used

| Job | Service | Notes |
| --- | --- | --- |
| Grammar | [LanguageTool](https://languagetool.org) public API | about 20 requests per minute for anonymous use |
| Dictionary | [dictionaryapi.dev](https://dictionaryapi.dev) | IPA, audio, definitions |
| Extra examples | [Wiktionary REST API](https://en.wiktionary.org/api/rest_v1/) | used when the dictionary has no example |
| Arabic meaning | Google Translate public endpoint, then [MyMemory](https://mymemory.translated.net) | free, rate limited |

Every request has a timeout, and every screen has a readable fallback, so a slow or blocked service never breaks the page.

## Files

```
index.html
css/style.css, responsive.css, themes.css
assets/ASI-logo.svg
js/app.js, ui.js, checker.js, dictionary.js, vocab.js, vocab-data.js
js/api.js, local-grammar.js, speech.js, storage.js, utils.js
js/engine/...        old rule engine, kept but no longer loaded
```

The old rule engine in `js/engine/` is kept in the repo for reference. Its rules produced incorrect corrections (for example it left `he are going` unchanged and flagged correct sentences), so LanguageTool is now the corrector and `js/local-grammar.js` is the offline fallback. Two syntax bugs inside it were fixed anyway (`tokenizer.js`, `rules/participleRules.js`).

## Running locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```
