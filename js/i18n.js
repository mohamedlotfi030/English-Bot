/* ==========================================================
   English-Bot
   i18n.js
   The interface language: English or Arabic.

   Only the interface is translated. English content stays
   English: the words being learned, their definitions and
   example sentences, the IPA, and the sentences the learner
   types. The brand "Consistency English" and "Powered by A.S.I"
   never change.

   Usage:
     I18N.t("nav.home")            -> "Home" / "الرئيسية"
     I18N.t("quiz.question", {n:2, total:5})
     I18N.set("ar")                -> applies lang + dir to <html>
========================================================== */

"use strict";

const I18N = (() => {

    const STRINGS = {

        en: {

            /* Navigation and page headers */
            "nav.home": "Home",
            "nav.checker": "Grammar",
            "nav.vocabulary": "Vocabulary",
            "nav.dictionary": "Dictionary",
            "nav.books": "Books",
            "nav.favorites": "Favorites",
            "nav.history": "History",
            "nav.quiz": "Quiz",
            "nav.phrases": "My phrases",
            "nav.contact": "Contact",
            "nav.settings": "Settings",

            "page.home.title": "Home",
            "page.home.sub": "Improve your English every day.",
            "page.checker.title": "Grammar",
            "page.checker.sub": "Find the mistake, read the correction, hear it.",
            "page.vocabulary.title": "Vocabulary",
            "page.vocabulary.sub": "Words by CEFR level, A1 to C1.",
            "page.dictionary.title": "Dictionary",
            "page.dictionary.sub": "Meaning, pronunciation and examples.",
            "page.favorites.title": "Favorites",
            "page.favorites.sub": "The words you saved.",
            "page.history.title": "History",
            "page.history.sub": "Sentences you checked.",
            "nav.progress": "Progress",
            "page.progress.title": "Progress",
            "page.progress.sub": "Your streak and what you have done so far.",
            "progress.streak": "Day streak",
            "progress.week": "Last 7 days",
            "progress.week_hint": "{n} of the last 7 days were active.",
            "progress.level": "Your level",
            "progress.level_value": "Level {level} from your last test.",
            "progress.level_none": "No level test yet. The test also unlocks your daily words.",
            "progress.favorites": "Saved words",
            "progress.favorites_value": "{n} words saved.",
            "progress.phrases": "Saved sentences",
            "progress.phrases_value": "{n} sentences saved.",
            "progress.quiz": "Quiz",
            "progress.quiz_value": "Best score: {score} of {total}.",
            "progress.quiz_none": "No quiz played yet.",
            "streak.best": "Best {n}",
            "streak.week": "Last seven days",
            "streak.keep": "Keep your streak: do one thing today (a sentence, a quiz, a word, or a test section).",
            "streak.today_done": "Today counts. Come back tomorrow to keep it going.",
            "streak.how": "A day counts when you check a sentence, answer a quiz, mark a word, or finish a test section.",
            "page.quiz.title": "Quiz",
            "page.quiz.sub": "A quick test from your saved words and your level.",
            "page.phrases.title": "My phrases",
            "page.phrases.sub": "Corrected sentences you kept.",
            "page.contact.title": "Contact us",
            "page.contact.sub": "Found a mistake or something broken? Tell us.",
            "nav.support": "Support",
            "page.support.title": "Support",
            "page.support.sub": "Keep the app free.",
            "support.title": "Support Consistency English",
            "support.lead": "The app is completely free. No ads, no subscription, no account.",
            "support.note": "Any support goes to hosting the site and to building the next part of it.",
            "support.instapay": "InstaPay",
            "support.instapay_hint": "Send any amount from your bank app through InstaPay.",
            "support.instapay_btn": "Open InstaPay",
            "support.copy_label": "InstaPay address",
            "support.copy": "Copy",
            "support.copied": "Address copied.",
            "support.qr_title": "Scan the QR",
            "support.qr_hint": "Scan it with your bank app to open the same InstaPay link.",
            "support.qr_alt": "QR code for the InstaPay link",
            "support.vodafone": "Vodafone Cash",
            "support.vodafone_hint": "Send from Vodafone Cash with the link below.",
            "support.vodafone_btn": "Open Vodafone Cash",
            "support.vodafone_qr_hint": "Or scan this QR with your Vodafone Cash app.",
            "support.vodafone_qr_alt": "QR code for Vodafone Cash",
            "nav.sessions": "Live sessions",
            "nav.suggestions": "Your idea",
            "nav.profile": "My profile",
            "nav.report": "Weekly report",
            "nav.admin": "Admin",

            "page.sessions.title": "Live sessions",
            "page.sessions.sub": "The next sessions, and how to join.",
            "page.suggestions.title": "Your idea, built in",
            "page.suggestions.sub": "Tell us what the app is missing.",
            "page.profile.title": "My profile",
            "page.profile.sub": "Your account, your words, your progress.",
            "page.report.title": "Weekly report",
            "page.report.sub": "What you did this week.",
            "page.admin.title": "Admin",
            "page.admin.sub": "Closed for now.",

            "sessions.title": "Upcoming sessions",
            "sessions.lead": "Live sessions with a teacher. Past sessions drop off the list on their own.",
            "sessions.join": "Join",
            "sessions.refresh": "Refresh",
            "sessions.loading": "Loading the sessions…",
            "sessions.empty": "No session is scheduled right now.",
            "sessions.empty_hint": "A new date shows up here as soon as it is added to the schedule.",
            "sessions.not_configured": "The sessions sheet is not connected yet.",
            "sessions.error": "Could not load the sessions. Check your connection and try again.",
            "sessions.minutes": "min",

            "sessions.email_note": "The session link is sent to your email, so register with a Google account.",
            "sessions.book": "Save my seat",
            "sessions.booked": "You are registered",
            "sessions.cancel": "Cancel my seat",
            "sessions.seats_left": "{count} seats left",
            "sessions.seats_open": "Registration open",
            "sessions.full": "Complete",
            "sessions.booked_ok": "Registered. The confirmation goes to {email}.",
            "sessions.cancel_ok": "Booking cancelled and the seat is back.",
            "sessions.book_failed": "We could not register you. Try again.",
            "sessions.cancel_failed": "We could not cancel that. Try again.",
            "sessions.duplicate": "You are already registered for this session.",
            "sessions.closed": "This session has already started.",

            "banner.session": "{topic} · {day} at {time}",
            "banner.join": "Details",
            "banner.open": "Open",
            "banner.close": "Dismiss",

            "suggest.title": "Your idea, built in",
            "suggest.lead": "Tell us what would make the app better. A missing feature, a word list, a lesson you wish existed.",
            "suggest.name": "Your name (optional)",
            "suggest.name_ph": "Your name",
            "suggest.email": "Your email (optional)",
            "suggest.idea": "Your idea",
            "suggest.idea_ph": "Write it in a couple of lines.",
            "suggest.file_hint": "A picture or a logo will be attachable once the receiving inbox is connected.",
            "suggest.send": "Send the idea",
            "suggest.sending": "Sending…",
            "suggest.ok": "Got it. Thank you.",
            "suggest.fail": "Could not send it. Try again in a moment.",
            "suggest.required": "Write a few more words so the idea is clear.",
            "suggest.not_configured": "The form is built and waiting for the inbox that should receive the ideas.",

            "profile.no_name": "Your name",
            "profile.name": "Name",
            "profile.name_ph": "Your name",
            "profile.photo": "Picture",
            "profile.avatar_hint": "Square picture, kept on this device only.",
            "profile.save": "Save",
            "profile.saved": "Saved.",
            "profile.words": "words",
            "profile.sentences": "sentences",
            "profile.streak": "day streak",
            "profile.quiz_best": "best quiz",
            "profile.google_soon": "Google sign-in comes next, and the profile will follow it.",

            "report.title": "Your week",
            "report.lead": "A short summary you can copy and keep.",
            "report.line_words": "{n} words saved.",
            "report.line_sentences": "{n} sentences corrected.",
            "report.line_days": "{n} active days this week.",
            "report.line_streak": "Current streak: {n} days.",
            "report.copy": "Copy the summary",
            "report.copied": "Copied.",

            "admin.password": "Password",
            "admin.enter": "Enter",
            "admin.wrong_password": "Wrong password.",
            "admin.not_connected": "The admin page needs the Apps Script endpoint first.",
            "admin.announcement": "Announcement",
            "admin.announcement_text": "Announcement text",
            "admin.announcement_ph": "One line that shows above every page.",
            "admin.announcement_on": "Show the announcement",
            "admin.save": "Save",
            "admin.saved": "Saved.",
            "admin.failed": "That did not work. Check the connection and the password.",
            "admin.no_ideas": "No ideas yet.",
            "admin.anonymous": "No name",
            "admin.download": "Download",
            "admin.level": "Level",
            "admin.topic": "Topic",
            "admin.duration": "Minutes",
            "admin.notes": "Notes",
            "suggest.file": "A picture or a document (optional)",
            "suggest.file_hint": "Up to 10 MB — an image, a PDF or a Word file. It is saved with the idea.",
            "suggest.file_off": "Attachments turn on once the receiving side is connected.",
            "suggest.too_big": "That file is too big. The limit is 10 MB, and the file has to be an image, a PDF or a Word document.",
            "admin.title": "Admin",
            "admin.locked": "This page is closed until Google sign-in is connected.",
            "admin.locked_text": "The structure is here so the tools can be filled in later: sessions, ideas, users and reports.",
            "admin.sessions": "Sessions",
            "admin.ideas": "Ideas",
            "admin.users": "Users",
            "admin.reports": "Reports",
            "admin.soon": "Coming soon",

            "page.settings.title": "Settings",
            "page.settings.sub": "Theme, language, voice and saved data.",

            /* Home */
            "home.hero.title": "Welcome to",
            "home.hero.text": "Check your grammar, hear the correction, and learn words level by level.",
            "home.grammar.title": "Grammar Checker",
            "home.grammar.text": "Type a sentence, see the mistake and the corrected sentence, then listen to it.",
            "home.vocab.title": "Vocabulary",
            "home.vocab.text": "{total} words from A1 to C1, with Arabic meaning and pronunciation.",
            "home.open": "Open",
            "home.stat.words": "words in the list",
            "home.stat.saved": "saved words",
            "home.stat.checked": "checked sentences",
            "home.how.title": "How to use",
            "home.how.1.title": "Check a sentence.",
            "home.how.1.text": "Type English in Grammar and press Check grammar. You get the corrected sentence, the reason, and the pronunciation in US and UK English.",
            "home.how.2.title": "Learn words by level.",
            "home.how.2.text": "Vocabulary lists {total} words from A1 (beginner) to C1 (advanced). Tap any word for its Arabic meaning, an explanation, an example and its pronunciation.",
            "home.how.3.title": "Keep what matters.",
            "home.how.3.text": "The heart on any word saves it to Favorites, every sentence you check is kept in History, and a corrected sentence can be saved in My phrases.",
            "home.hint": "No account and no sign-up. Your words and history stay on this device; a sentence you check is sent to the correction service.",
            "home.noscript.title": "The buttons need JavaScript",
            "home.noscript.text": "The grammar checker, the word cards and the pronunciation buttons run inside your browser, so they need JavaScript turned on. Everything you read above works without it.",

            /* 5 words a day */
            "daily.locked.sub": "Five words a day, chosen for your level.",
            "daily.locked.line": "The daily words start after the level test. Take it once, and your five words come from your own level and the level above it.",
            "daily.locked.button": "Take the level test",
            "daily.level_line": "Your words come from {levels}.",
            "p2.result.daily": "Your five daily words come from {levels}.",
            "daily.title": "5 words today",
            "daily.sub": "Five words a day from your level and the one above it.",
            "daily.streak": "day streak",
            "daily.streak_one": "day streak",
            "daily.streak_none": "Start your streak today",
            "daily.streak_keep": "Come back tomorrow to keep it going.",
            "daily.streak_started": "Mark a word to start your streak.",
            "daily.progress": "{done} of {total} marked",
            "daily.mark": "I know it",
            "daily.marked": "Known",
            "daily.done": "All five are marked. Five new words tomorrow.",
            "daily.newday": "New words tomorrow.",
            "daily.tap": "Tap a word to see its meaning.",
            "daily.reset": "Pick again",

            /* Quiz */
            "quiz.title": "Quick quiz",
            "quiz.sub": "Choose the right Arabic meaning for each word.",
            "quiz.start": "Start the quiz",
            "quiz.start_desc": "Four meaning choices for each word, scored as you go.",
            "quiz.question": "Question {n} of {total}",
            "quiz.score": "Score {score}",
            "quiz.choose": "What does this word mean?",
            "quiz.correct": "Correct.",
            "quiz.wrong": "Not quite. The answer is: {answer}",
            "quiz.next": "Next",
            "quiz.finish": "See my score",
            "quiz.result": "You scored {score} out of {total}.",
            "quiz.again": "Play again",
            "quiz.best": "Best score: {score} of {total}",
            "quiz.empty.title": "No words to quiz yet",
            "quiz.empty.text": "Save a few words in Vocabulary with the heart, then come back.",
            "quiz.empty.button": "Open Vocabulary",
            "quiz.need": "Open a saved word once so its Arabic meaning is stored on this device, then the quiz works offline.",
            "quiz.offline": "Works offline",
            "quiz.pool": "{count} saved words ready",
            "quiz.pool_one": "1 saved word ready",
            "quiz.source_saved": "{count} saved words.",
            "quiz.source_mixed": "{saved} saved words and {level} from your {name} level.",
            "quiz.source_level": "{count} words from your {name} level.",
            "quiz.source_no_test": "No level test yet, so these start at A1.",
            "quiz.retry_note": "A word you miss comes back once more before the round ends.",

            /* Phrases */
            "phrases.title": "My phrases",
            "phrases.sub": "Corrected sentences you saved to read again.",
            "phrases.empty.title": "No saved phrases yet",
            "phrases.empty.text": "Check a sentence in Grammar, then press Add to my phrases.",
            "phrases.empty.button": "Open Grammar",
            "phrases.add": "Add to my phrases",
            "phrases.added": "Saved to my phrases",
            "phrases.remove": "Remove",
            "phrases.removed": "Phrase removed.",
            "phrases.original": "Your sentence",
            "phrases.count": "{count} saved",

            /* Dictionary and word card */
            "dict.title": "Dictionary",
            "dict.hint": "Search any English word.",
            "dict.placeholder": "Enter an English word",
            "dict.search": "Search",
            "dict.recent": "Recent:",
            "dict.meaning_ar": "Arabic meaning",
            "dict.explanation": "Explanation in English",
            "dict.example": "Example sentence",
            "dict.save_word": "Save word",
            "dict.us": "American",
            "dict.uk": "British",
            "dict.retry_ar": "Try again",
            "dict.retry_def": "Try again",
            "dict.no_ar": "Translation is not available right now.",
            "dict.no_def": "No definition found for this word.",
            "dict.no_example": "No example sentence available for this word.",
            "dict.unreachable": "The dictionary is unreachable right now.",
            "dict.audio_recorded": "Recorded audio",
            "dict.audio_device": "Device voice",
            "dict.audio_recorded_note": "Pronunciation from recorded clips on Wikimedia Commons.",
            "dict.audio_device_note": "No recording for this accent: your device voice reads the word.",
            "dict.audio_offline_note": "Offline: your device voice reads the word.",
            "dict.audio_failed": "The recording did not play, so your device voice read it instead.",
            "dict.ipa_missing": "No IPA found",
            "dict.source": "Dictionary: {name}",
            "dict.need_word": "Type a word first.",
            "dict.type_word": "Type a word first.",
            "dict.offline_hint": "Offline: you can still hear the word with your device voice.",
            "dict.voice_fallback": "Using your device voice.",

            /* Vocabulary */
            "vocab.hint": "Tap any word to see its Arabic meaning, its pronunciation and an explanation in English.",
            "vocab.search": "Search a word...",
            "vocab.more": "Show more words",
            "vocab.level": "Level",
            "vocab.empty": "No word starts with that.",
            "vocab.words": "words",

            /* Favorites and History */
            "fav.empty.title": "No saved words yet",
            "fav.empty.text": "Open Vocabulary and tap the heart on any word.",
            "fav.empty.button": "Open Vocabulary",
            "fav.quiz": "Quiz these words",
            "hist.empty.title": "No checked sentences yet",
            "hist.empty.button": "Check a sentence",
            "hist.clear": "Clear history",
            "hist.cleared": "History cleared.",

            /* Contact */
            "contact.hint": "Found a mistake or something that does not work? Write it here and it reaches the app owner by email.",
            "contact.label": "What went wrong?",
            "contact.email_label": "Your email, if you want an answer",
            "contact.send": "Send report",
            "contact.note": "Your message goes straight to the owner of this app by email. Nothing else is collected.",


            "nav.placement": "Level test",
            "page.placement.title": "English level test",
            "page.placement.sub": "Four sections: vocabulary, grammar, reading and listening. About 47 minutes.",
            "placement.desc": "74 questions in four sections. At the end you get your CEFR level, a section breakdown and what to work on next.",
            "placement.fact.count": "{n} questions",
            "placement.fact.time": "{n} minutes",
            "placement.fact.offline": "Works offline",
            "placement.fact.levels": "Three parts: grammar, vocabulary, and a reading passage with questions.",
            "placement.start": "Start the test",
            "placement.section.grammar": "Grammar",
            "placement.section.vocabulary": "Vocabulary",
            "placement.section.reading": "Reading",
            "placement.question": "Question {n} of {total}",
            "placement.next": "Next",
            "placement.finish": "See my result",
            "placement.timeup": "Time ran out. This result counts the questions you answered.",
            "placement.score": "{right} of {total} correct ({percent}%)",
            "placement.focus.title": "What to work on next",
            "placement.retake": "Take it again",
            "placement.practise.vocab": "Practise this level's words",
            "placement.practise.below": "Practise the A1 words",
            "placement.practise.grammar": "Practise grammar",
            "placement.level.below": "Below A1",
            "placement.below.line": "This is below A1, so there is no level to claim yet. Start from the beginning: the A1 words and one short sentence a day.",
            "placement.focus.below": "Start from the beginning with the A1 list and 5 words a day.|Learn the verb to be and the present simple first.|Check one very short sentence a day in Grammar.",
            "placement.level.A1": "Beginner",
            "placement.level.A2": "Elementary",
            "placement.level.B1": "Intermediate",
            "placement.level.B2": "Upper intermediate",
            "placement.level.C1": "Advanced",
            "placement.focus.A1": "Start with 5 words a day on the Home page.|Learn the verb to be, the present simple, and a/an/the.|Check one short sentence a day in Grammar.",
            "placement.focus.A2": "Work through the A2 word list, then the past simple and comparatives.|Read short passages and answer one question at a time.|Use Grammar on sentences you write yourself.",
            "placement.focus.B1": "Practise verb patterns: verbs followed by -ing or to + verb.|Read a page a day and summarise it in two sentences.|Save corrected sentences in My phrases and re-read them.",
            "placement.focus.B2": "Work on conditionals, the passive and linking words.|Push into the C1 word list and use each new word in a sentence.|Read longer articles and note the argument, not only the facts.",
            "placement.focus.C1": "Focus on collocation and register: which word goes with which.|Practise inversion and the subjunctive in formal writing.|Read opinion pieces and disagree with them in writing.",
            "placement.focus.C2": "Work on precision: which of two near-synonyms is right here.|Read argumentative prose and summarise the reasoning, not the topic.|Write one paragraph a day and cut a third of it.",

            /* Level test, version 9 (four sections) */
            "p2.mode.legend": "Choose the paper",
            "p2.mode.core": "Same test as employers use",
            "p2.mode.core.sub": "{n} questions · 32 minutes · three sections",
            "p2.mode.core.list": "Vocabulary 30 · Grammar 15 · Reading 10, in the same order and the same formats as the employer assessment.",
            "p2.mode.core.note": "The employer shape, unchanged: three sections, 8 + 8 + 16 minutes, one item per screen.",
            "p2.mode.full": "With listening",
            "p2.mode.full.sub": "{n} questions · 38 minutes · four sections",
            "p2.mode.full.list": "The same three sections, then a short listening section played by this device.",
            "p2.mode.full.note": "Everything in the employer paper, plus 8 listening items and 6 more minutes.",
            "p2.result.paper": "Paper taken",
            "p2.plan.vocabulary": "{n} definitions, six words each · {m} minutes",
            "p2.plan.grammar": "{n} blanks in {p} passages, five choices each · {m} minutes",
            "p2.plan.reading": "{n} questions on {p} passages, four choices each · {m} minutes",
            "p2.plan.listening": "{n} recordings, two plays each · {m} minutes",
            "p2.intro.total": "About {n} minutes in total",
            "p2.listening.plays": "Plays left: {n}",
            "p2.intro.lead": "Four sections in the order a real employer test uses them. Each section has its own clock, which starts when you begin that section and does not stop.",
            "p2.intro.vocab": "{n} definitions, six words each, {m} minutes.",
            "p2.intro.grammar": "Three short passages with five blanks each, {m} minutes.",
            "p2.intro.reading": "Three passages with ten questions, {m} minutes.",
            "p2.intro.listening": "{n} short recordings played by this device, {m} minutes.",
            "p2.intro.count": "{n} questions in total",
            "p2.intro.rules": "One question at a time. You cannot go back and you cannot skip, so answer before you press Continue.",
            "p2.intro.novoice": "This device has no speech voice, so the listening section cannot play its recordings here. It will show the transcript instead.",
            "p2.intro.bank": "The bank holds {v} vocabulary items, {g} grammar blanks, {r} reading questions and {l} listening items, so a retake is a different paper.",
            "p2.section.vocabulary": "Vocabulary",
            "p2.section.grammar": "Grammar",
            "p2.section.reading": "Reading",
            "p2.section.listening": "Listening",
            "p2.section.of": "Section {n} of {total}",
            "p2.section.about.vocabulary": "You will see a definition. Choose the word it describes from six options.",
            "p2.section.about.grammar": "Four passages, five blanks in each. Tap a blank, choose a word, and change it until you submit the passage.",
            "p2.section.about.reading": "Four passages. The passage stays on the screen while you answer its questions.",
            "p2.section.about.listening": "Each question plays a sentence or a short exchange. You can play it twice.",
            "p2.section.items": "{n} questions",
            "p2.section.minutes": "{n} minutes",
            "p2.section.starts": "The clock starts when you press start",
            "p2.section.start": "Start this section",
            "p2.section.finished": "Section finished.",
            "p2.section.answered": "{n} of {total} answered in this section.",
            "p2.section.next": "Next section",
            "p2.auto.next": "The next section starts on its own in {n} seconds. Press the button to start it now.",
            "p2.auto.section": "This section starts on its own in {n} seconds. Press the button to start it now.",
            "p2.auto.result": "Your result opens on its own in {n} seconds. Press the button to see it now.",
            "p2.section.result": "See my result",
            "p2.item.of": "Question {n} of {total}",
            "p2.time.hide": "Hide time",
            "p2.time.show": "Show time",
            "p2.continue": "Continue",
            "p2.vocab.label": "What does this mean?",
            "p2.vocab.choose": "Choose the word",
            "p2.grammar.label": "Choose the word for each blank",
            "p2.grammar.hint": "Tap a blank to open its five choices. A filled blank can be changed until you submit the passage.",
            "p2.grammar.fill": "{n} of {total} blanks filled",
            "p2.grammar.submit": "Submit passage",
            "p2.grammar.blank": "Blank {n}",
            "p2.reading.label": "Question",
            "p2.listening.label": "Listen, then answer",
            "p2.listening.play": "Play the recording",
            "p2.listening.note": "Played by this device's own voice, so it may sound synthetic.",
            "p2.listening.novoice": "No speech voice on this device, so the recording cannot play. The transcript is shown instead.",
            "p2.listening.transcript": "Transcript:",
            "p2.timeup.title": "Time is up for this section.",
            "p2.timeup.body": "Your answers so far still count. Unanswered questions are marked as not answered.",
            "p2.result.title": "Your result",
            "p2.result.bySection": "By section",
            "p2.result.byBand": "By level band",
            "p2.result.floor": "A level is only claimed when the A1 band is passed and every band below the claimed level is passed too. Below that, the result says below A1.",
            "p2.focus.vocabulary": "Vocabulary: work through one level band at a time and use each new word in a sentence of your own.",
            "p2.focus.grammar": "Grammar: practise linking words (while, whereas, nevertheless, therefore) and determiners inside a paragraph, not on their own.",
            "p2.focus.reading": "Reading: after each passage, say the main point in one sentence before you look at the questions.",
            "p2.focus.listening": "Listening: play short recordings twice, once for the general meaning and once for the detail.",
            "p2.focus.band": "Your weakest band is {level}: spend a week there before moving up.",
            "p2.focus.keep": "Keep the same mix: a little vocabulary, one passage and one recording a day.",

            /* Word card: synonyms, opposites, examples, video */
            "dict.related": "Related words",
            "dict.often_with": "Often used with",
            "dict.no_synonym_ar": "لا يوجد مرادف مباشر لهذه الكلمة.",
            "dict.no_antonym_ar": "لا يوجد عكس مباشر لهذه الكلمة.",
            "dict.no_related": "Nothing found here for this word.",
            "dict.role": "Grammatical role",
            "dict.meaning_en": "Definition in English: this word has no single Arabic equivalent.",
            "dict.synonym": "Synonym",
            "dict.antonym": "Opposite",
            "dict.no_synonym": "No synonym found for this word.",
            "dict.no_antonym": "No opposite for this word.",
            "dict.from_dictionary": "From the dictionary, not from the 4,925-word list",
            "dict.from_list": "In the word list",
            "dict.save_this": "Save to Favorites",
            "dict.video.play": "Play",
            "dict.video.pause": "Pause",
            "dict.video.next": "Next example",
            "dict.video.title": "Hear a real person say it",
            "dict.video.note": "Real clips of people saying this word in videos. Loaded from YouGlish; needs a connection.",
            "dict.video.open": "Open this word on YouGlish",
            "dict.video.blocked": "The video player could not load here. Open the word on YouGlish instead.",
            "dict.video.load": "Load the video",
            "dict.example_by": "example from",
            "vocab.dict_hit": "Not in the list. Showing the dictionary entry for \"{word}\".",
            "vocab.dict_open": "Open the full card",
            "vocab.dict_lookup": "Not in the list? Look up \"{word}\" in the dictionary",

            "home.placement.text": "Find your CEFR level with a short timed test, then practise what it points to.",

            "contact.not_connected": "The contact form is not connected yet, so a message cannot be sent from here right now. The owner still has to finish setting it up.",
            "contact.empty": "Write what went wrong first.",
            "contact.short": "Please write a little more, so the problem is clear.",
            "contact.wait": "A message was already sent from this device. Please wait {seconds} seconds.",
            "contact.sent": "Thank you. Your report was sent.",
            "contact.sending": "Sending your report...",
            "contact.sent_read": "Thank you. Your report was sent, and it will be read.",
            "contact.timeout": "The message took too long to send. Check your connection and try again.",
            "contact.err_busy": "The form is busy right now. Please try again later.",
            "contact.err_slow": "A message was already sent from here a moment ago. Please wait a minute.",
            "contact.err_email": "That email address does not look right. Leave it empty if you do not want an answer.",
            "contact.err_empty": "Write what went wrong first.",
            "contact.err_server": "Your report did not reach us. Please try again in a minute.",

            "app.private": "Private mode: favorites and history cannot be saved.",


            /* Settings */
            "settings.theme": "Theme",
            "settings.theme_hint": "Dark or light.",
            "settings.theme_dark": "Switch to dark",
            "settings.theme_light": "Switch to light",
            "settings.lang": "Interface language",
            "settings.lang_hint": "The words you learn stay in English either way.",
            "settings.lang_ar": "العربية",
            "settings.lang_en": "English",
            "settings.accent": "Colour",
            "settings.accent_hint": "The accent colour for buttons and headings. Light or dark stays its own switch.",
            "accent.blue": "Blue",
            "accent.mauve": "Mauve",
            "accent.green": "Green",
            "accent.navy": "Deep blue",
            "accent.maroon": "Maroon",
            "accent.teal": "Turquoise",
            "settings.install": "Install the app",
            "settings.install_hint": "Add Consistency English to your home screen and open it like any other app, even without a connection.",
            "settings.install_btn": "Install",
            "settings.install_ios": "On iPhone or iPad: tap the Share button, then Add to Home Screen.",
            "settings.install_done": "The app is on your home screen now.",
            "settings.install_unavailable": "This browser did not offer the install prompt. Open the browser menu and choose Add to Home screen.",
            "settings.speech": "Speech speed",
            "settings.speech_hint": "How fast the pronunciation buttons speak.",
            "settings.voice": "Voice test",
            "settings.voice_hint": "Hear the same sentence in both accents.",
            "settings.data": "Saved data",
            "settings.data_hint": "History, favorites, phrases, the day streak and cached definitions.",
            "settings.clear": "Clear everything",
            "settings.about": "About",
            "settings.about_text": "Grammar: AI check (Cloudflare Workers AI) with LanguageTool as the fallback. Dictionary and IPA: Open Dictionary API (Wiktionary data). Recorded audio: Wikimedia Commons. Arabic meaning: Google Translate, then MyMemory.",
            "settings.version": "Version {version}",
            "settings.cleared": "All saved data cleared.",

            /* Grammar page */
            "checker.hint": "Type your English sentence, then press Check grammar.",
            "checker.placeholder": "Type an English sentence, for example: he are going to school",
            "checker.check": "Check grammar",
            "checker.clear": "Clear",
            "checker.try": "Try:",
            "checker.result": "Result",
            "checker.your_sentence": "Your sentence",
            "checker.fix": "What to fix",
            "checker.corrected": "Corrected sentence",
            "checker.partly": "Partly corrected sentence",
            "checker.basic": "Corrected by the built-in rules",
            "checker.unchanged": "Your sentence (correct)",
            "checker.unchanged_ai": "Your sentence (not changed)",
            "checker.copy": "Copy",
            "checker.source_ai": "AI check",
            "checker.english_only": "English only",
            "checker.need_text": "Type a sentence first.",
            "checker.too_long": "Please keep it under {n} characters.",
            "checker.ai_resting": "The AI is resting until its daily allowance comes back. The rules are checking your sentence for now, so nothing is blocked.",
            "checker.lt_busy": "LanguageTool is busy right now, basic check used.",
            "checker.lt_down": "The online check did not answer, basic check used.",
            "checker.offline_basic": "No internet connection, basic check used.",
            "checker.copy_failed": "Copy failed.",
            "checker.copied": "Copied.",
            "checker.still": "Still not right",
            "checker.also": "Also fixed by the basic rules",
            "checker.ctrl": "Ctrl + Enter to check",
            "checker.mistakes": "The mistakes",
            "checker.mistake": "The mistake",

            "checker.checking": "Checking your sentence...",
            "checker.could_not": "Could not check",
            "checker.retry": "Try again",
            "checker.source_local": "Rules check (no AI, LanguageTool unavailable)",
            "checker.source_online": "Checked by LanguageTool",
            "checker.status.warn_title": "Not right yet",
            "checker.status.warn_fixed": "{n} problems were fixed, but the sentence above is still not correct.",
            "checker.status.warn_none": "The sentence above is still not correct.",
            "checker.status.warn_read": "Read the note below.",
            "checker.status.ok_title": "No mistakes found.",
            "checker.status.ok_text": "Your sentence looks correct.",
            "checker.status.basic_title": "Basic rules fixed {n} small things.",
            "checker.status.basic_text": "LanguageTool found no grammar mistake. Check the notes below.",
            "checker.status.count": "{n} mistakes found",
            "checker.status.read": "Read the notes below, then use the corrected sentence.",

            "phrases.duplicate": "Already in my phrases",
            "phrases.add_failed": "Could not save the phrase.",

            /* Shared */
            "common.us": "US",
            "common.uk": "UK",
            "common.close": "Close",
            "common.offline": "You are offline: basic checks only.",
            "common.online": "You are back online.",
            "common.page_failed": "That page did not open. The previous screen is still here.",
            "common.lang_failed": "The language could not be changed, so the previous one is still on.",
            "common.no_speech": "This browser cannot read text aloud.",
            "common.no_voice_uk": "No British voice on this device, using the default voice.",
            "common.no_voice_us": "No American voice on this device, using the default voice.",
            "common.fav_added": "\"{word}\" added to favorites.",
            "common.fav_removed": "\"{word}\" removed.",
            "common.open_menu": "Open menu",
            "common.switch_theme": "Switch theme",
            "common.switch_lang": "Switch language",
            "common.lang_button": "ع",
            "common.loading": "Loading...",
            "common.skip": "Skip to content",

            "level.A1": "A1 beginner",
            "level.A2": "A2 elementary",
            "level.B1": "B1 intermediate",
            "level.B2": "B2 upper",
            "level.C1": "C1 advanced",

            "footer.privacy": "Privacy",
            "footer.cookies": "Cookies",

            "profile.tab_overview": "Overview",
            "profile.tab_favorites": "Favourites",
            "profile.tab_history": "History",
            "profile.tab_progress": "Progress",
            "profile.tab_report": "Weekly report",
            "profile.words_seen": "words seen",
            "profile.words_searched": "words searched",
            "profile.words_by_day": "Words by day",
            "profile.day_counts": "{seen} seen · {searched} searched · {wrong} wrong",
            "profile.no_activity": "Nothing recorded yet. Look up a word and it shows up here.",
            "profile.mistakes": "Mistakes to fix",
            "profile.no_mistakes": "No mistakes recorded yet.",
            "profile.today_quiz": "Today's quiz",
            "profile.today_quiz_hint": "A short quiz built from your level. It changes every time.",
            "profile.start_quiz": "Start the quiz",
            "profile.signin_hint": "Sign in with Google and your name, photo and email fill themselves in.",
            "auth.signin_title": "Sign in with Google",
            "auth.signin_lead": "We use your name and email only to know who is downloading the books.",
            "auth.signin_unavailable": "Google sign-in is not available right now.",
            "auth.signed_in_as": "Signed in as {name}",
            "auth.signout": "Sign out",
            "auth.verifying": "Checking your sign-in…",
            "auth.verify_failed": "We could not confirm your sign-in. Try again.",
            "auth.download": "Download the book",
            "auth.download_ready": "Your download is ready.",
            "footer.rights": "© 2026 Consistency English",
            "footer.contact": "Contact us"
        },

        ar: {

            "nav.home": "الرئيسية",
            "nav.checker": "القواعد",
            "nav.vocabulary": "المفردات",
            "nav.dictionary": "القاموس",
            "nav.books": "الملازم",
            "nav.favorites": "المفضلة",
            "nav.history": "السجل",
            "nav.quiz": "اختبار",
            "nav.phrases": "عباراتي",
            "nav.contact": "تواصل معنا",
            "nav.settings": "الإعدادات",

            "page.home.title": "الرئيسية",
            "page.home.sub": "حسّن إنجليزيتك كل يوم.",
            "page.checker.title": "القواعد",
            "page.checker.sub": "اكتشف الخطأ، اقرأ التصحيح، واسمع النطق.",
            "page.vocabulary.title": "المفردات",
            "page.vocabulary.sub": "كلمات مرتّبة حسب مستوى CEFR من A1 إلى C1.",
            "page.dictionary.title": "القاموس",
            "page.dictionary.sub": "المعنى والنطق والأمثلة.",
            "page.favorites.title": "المفضلة",
            "page.favorites.sub": "الكلمات التي حفظتها.",
            "page.history.title": "السجل",
            "page.history.sub": "الجمل التي صحّحتها.",
            "nav.progress": "تقدمي",
            "page.progress.title": "تقدمي",
            "page.progress.sub": "ستريكك وكل اللي عملته لحد دلوقتي.",
            "progress.streak": "ستريك الأيام",
            "progress.week": "آخر ٧ أيام",
            "progress.week_hint": "{n} من آخر ٧ أيام كان فيهم نشاط.",
            "progress.level": "مستواك",
            "progress.level_value": "مستوى {level} من آخر اختبار.",
            "progress.level_none": "لسه ما عملتش اختبار المستوى. الاختبار كمان بيفتح كلماتك اليومية.",
            "progress.favorites": "كلمات محفوظة",
            "progress.favorites_value": "{n} كلمة محفوظة.",
            "progress.phrases": "جمل محفوظة",
            "progress.phrases_value": "{n} جملة محفوظة.",
            "progress.quiz": "الاختبار السريع",
            "progress.quiz_value": "أفضل نتيجة: {score} من {total}.",
            "progress.quiz_none": "لسه ما لعبتش اختبار.",
            "streak.best": "أطول {n}",
            "streak.week": "آخر سبعة أيام",
            "streak.keep": "حافظ على الستريك: اعمل حاجة واحدة النهاردة (جملة، اختبار، كلمة، أو قسم من اختبار المستوى).",
            "streak.today_done": "النهاردة محسوبة. ارجع بكرة عشان تكمّل.",
            "streak.how": "اليوم بيتحسب لما تصحّح جملة، أو تجاوب في الاختبار، أو تعلّم كلمة، أو تخلّص قسم من اختبار المستوى.",
            "page.quiz.title": "اختبار",
            "page.quiz.sub": "اختبار سريع من كلماتك المحفوظة ومن مستواك.",
            "page.phrases.title": "عباراتي",
            "page.phrases.sub": "جمل مصحّحة احتفظت بها.",
            "page.contact.title": "تواصل معنا",
            "page.contact.sub": "وجدت خطأً أو شيئاً لا يعمل؟ أخبرنا.",
            "nav.support": "ادعمنا",
            "page.support.title": "ادعمنا",
            "page.support.sub": "خلّي التطبيق مجاني.",
            "support.title": "ادعم Consistency English",
            "support.lead": "التطبيق مجاني بالكامل. مفيش إعلانات ولا اشتراك ولا تسجيل.",
            "support.note": "أي دعم بيروح لاستضافة الموقع ولبناء الجزء اللي بعده.",
            "support.instapay": "إنستا باي",
            "support.instapay_hint": "ابعت أي مبلغ من تطبيق بنكك عن طريق إنستا باي.",
            "support.instapay_btn": "افتح إنستا باي",
            "support.copy_label": "عنوان إنستا باي",
            "support.copy": "انسخ",
            "support.copied": "العنوان اتنسخ.",
            "support.qr_title": "امسح الـQR",
            "support.qr_hint": "امسحه بتطبيق بنكك وهيفتح نفس لينك إنستا باي.",
            "support.qr_alt": "كود QR للينك إنستا باي",
            "support.vodafone": "فودافون كاش",
            "support.vodafone_hint": "ابعت من فودافون كاش باللينك اللي تحت.",
            "support.vodafone_btn": "افتح فودافون كاش",
            "support.vodafone_qr_hint": "أو امسح الـQR ده بتطبيق فودافون كاش.",
            "support.vodafone_qr_alt": "كود QR لفودافون كاش",
            "nav.sessions": "سيشنات مباشرة",
            "nav.suggestions": "فكرتك",
            "nav.profile": "حسابي",
            "nav.report": "التقرير الأسبوعي",
            "nav.admin": "الإدارة",

            "page.sessions.title": "سيشنات مباشرة",
            "page.sessions.sub": "السيشنات الجاية وإزاي تنضم.",
            "page.suggestions.title": "فكرتك تتحوّل ميزة",
            "page.suggestions.sub": "قولنا التطبيق ناقصه إيه.",
            "page.profile.title": "حسابي",
            "page.profile.sub": "حسابك، كلماتك، وتقدمك.",
            "page.report.title": "التقرير الأسبوعي",
            "page.report.sub": "اللي عملته الأسبوع ده.",
            "page.admin.title": "الإدارة",
            "page.admin.sub": "مقفولة دلوقتي.",

            "sessions.title": "السيشنات الجاية",
            "sessions.lead": "سيشنات مباشرة مع مدرّس. السيشنات اللي فاتت بتتشال لوحدها.",
            "sessions.join": "انضم",
            "sessions.refresh": "تحديث",
            "sessions.loading": "بيحمّل السيشنات…",
            "sessions.empty": "مفيش سيشن متحدد دلوقتي.",
            "sessions.empty_hint": "أول ما يتضاف ميعاد جديد هيظهر هنا.",
            "sessions.not_configured": "شيت السيشنات لسه مش مربوط.",
            "sessions.error": "مش قادر أحمّل السيشنات. اتأكد من النت وجرب تاني.",
            "sessions.minutes": "دقيقة",

            "sessions.email_note": "لينك السيشن هيتبعت على إيميلك، فسجّل بحساب جوجل.",
            "sessions.book": "احجز مكاني",
            "sessions.booked": "انت محجوز في السيشن دي",
            "sessions.cancel": "إلغاء الحجز",
            "sessions.seats_left": "باقي {count} أماكن",
            "sessions.seats_open": "التسجيل مفتوح",
            "sessions.full": "مكتمل",
            "sessions.booked_ok": "تم الحجز. التأكيد بيروح على {email}.",
            "sessions.cancel_ok": "اتلغى الحجز والمكان رجع.",
            "sessions.book_failed": "مش قادرين نحجزلك دلوقتي. جرّب تاني.",
            "sessions.cancel_failed": "مش قادرين نلغي الحجز دلوقتي. جرّب تاني.",
            "sessions.duplicate": "انت محجوز في السيشن دي بالفعل.",
            "sessions.closed": "السيشن دي بدأت خلاص.",

            "banner.session": "{topic} · {day} الساعة {time}",
            "banner.join": "التفاصيل",
            "banner.open": "افتح",
            "banner.close": "إغلاق",

            "suggest.title": "فكرتك تتحوّل ميزة",
            "suggest.lead": "قولنا إيه اللي هيخلي التطبيق أحسن. ميزة ناقصة، قائمة كلمات، درس نفسك فيه.",
            "suggest.name": "اسمك (اختياري)",
            "suggest.name_ph": "اسمك",
            "suggest.email": "إيميلك (اختياري)",
            "suggest.idea": "فكرتك",
            "suggest.idea_ph": "اكتبها في سطرين.",
            "suggest.file_hint": "رفع صورة أو لوجو هيشتغل بعد ما يتوصل الإيميل اللي بيستقبل الاقتراحات.",
            "suggest.send": "ابعت الفكرة",
            "suggest.sending": "بيتبعت…",
            "suggest.ok": "وصلت. شكرًا.",
            "suggest.fail": "مش قادر أبعت. جرب تاني بعد شوية.",
            "suggest.required": "اكتب شوية كلام أكتر عشان الفكرة توضح.",
            "suggest.not_configured": "الفورم جاهز ومستني الإيميل اللي هيستقبل الاقتراحات.",

            "profile.no_name": "اسمك",
            "profile.name": "الاسم",
            "profile.name_ph": "اسمك",
            "profile.photo": "الصورة",
            "profile.avatar_hint": "صورة مربعة، بتتخزن على الجهاز ده بس.",
            "profile.save": "حفظ",
            "profile.saved": "اتحفظ.",
            "profile.words": "كلمة",
            "profile.sentences": "جملة",
            "profile.streak": "يوم متتالي",
            "profile.quiz_best": "أفضل اختبار",
            "profile.google_soon": "تسجيل الدخول بجوجل جاي، والبروفايل هيتبعه.",

            "report.title": "أسبوعك",
            "report.lead": "ملخص قصير تقدر تنسخه وتحتفظ بيه.",
            "report.line_words": "{n} كلمة محفوظة.",
            "report.line_sentences": "{n} جملة اتصححت.",
            "report.line_days": "{n} يوم نشاط الأسبوع ده.",
            "report.line_streak": "الستريك الحالي: {n} يوم.",
            "report.copy": "انسخ الملخص",
            "report.copied": "اتنسخ.",

            "admin.password": "الباسورد",
            "admin.enter": "دخول",
            "admin.wrong_password": "الباسورد غلط.",
            "admin.not_connected": "صفحة الإدارة محتاجة رابط Apps Script الأول.",
            "admin.announcement": "الإعلان",
            "admin.announcement_text": "نص الإعلان",
            "admin.announcement_ph": "سطر واحد يظهر فوق كل الصفحات.",
            "admin.announcement_on": "إظهار الإعلان",
            "admin.save": "حفظ",
            "admin.saved": "اتحفظ.",
            "admin.failed": "مش شغال. اتأكد من الاتصال والباسورد.",
            "admin.no_ideas": "مفيش اقتراحات لسه.",
            "admin.anonymous": "من غير اسم",
            "admin.download": "تنزيل",
            "admin.level": "المستوى",
            "admin.topic": "التوبيك",
            "admin.duration": "دقايق",
            "admin.notes": "ملاحظات",
            "suggest.file": "صورة أو مستند (اختياري)",
            "suggest.file_hint": "لحد ١٠ ميجا — صورة أو PDF أو ملف وورد. بتتحفظ مع الفكرة.",
            "suggest.file_off": "رفع الملفات هيشتغل بعد ما يتوصل الطرف اللي بيستقبل.",
            "suggest.too_big": "الملف كبير أوي. الحد ١٠ ميجا، والمسموح صورة أو PDF أو ملف وورد.",
            "admin.title": "الإدارة",
            "admin.locked": "الصفحة دي مقفولة لحد ما تسجيل الدخول بجوجل يتوصل.",
            "admin.locked_text": "الهيكل موجود عشان الأدوات تتملى بعدين: السيشنات، الاقتراحات، المستخدمين والتقارير.",
            "admin.sessions": "السيشنات",
            "admin.ideas": "الاقتراحات",
            "admin.users": "المستخدمين",
            "admin.reports": "التقارير",
            "admin.soon": "قريبًا",

            "page.settings.title": "الإعدادات",
            "page.settings.sub": "المظهر واللغة والصوت والبيانات المحفوظة.",

            "home.hero.title": "أهلاً بك في",
            "home.hero.text": "صحّح قواعدك، اسمع التصحيح، وتعلّم الكلمات مستوى بمستوى.",
            "home.grammar.title": "تصحيح القواعد",
            "home.grammar.text": "اكتب جملة، شاهد الخطأ والجملة المصحّحة، ثم اسمعها.",
            "home.vocab.title": "المفردات",
            "home.vocab.text": "{total} كلمة من A1 إلى C1 مع المعنى بالعربية والنطق.",
            "home.open": "افتح",
            "home.stat.words": "كلمة في القائمة",
            "home.stat.saved": "كلمة محفوظة",
            "home.stat.checked": "جملة مصحّحة",
            "home.how.title": "كيف تستخدم التطبيق",
            "home.how.1.title": "صحّح جملة.",
            "home.how.1.text": "اكتب بالإنجليزية في صفحة القواعد واضغط «تصحيح القواعد». ستحصل على الجملة المصحّحة، والسبب، والنطق الأمريكي والبريطاني.",
            "home.how.2.title": "تعلّم الكلمات بالمستوى.",
            "home.how.2.text": "قائمة المفردات فيها {total} كلمة من A1 (مبتدئ) إلى C1 (متقدم). اضغط أي كلمة لترى معناها بالعربية، وشرحها، ومثالاً عليها، ونطقها.",
            "home.how.3.title": "احتفظ بما يهمك.",
            "home.how.3.text": "القلب على أي كلمة يحفظها في المفضلة، وكل جملة تصحّحها تُحفظ في السجل، ويمكنك حفظ الجملة المصحّحة في «عباراتي».",
            "home.hint": "بلا حساب وبلا تسجيل. كلماتك وسجلك يبقيان على جهازك، والجملة التي تصحّحها تُرسل إلى خدمة التصحيح.",
            "home.noscript.title": "الأزرار تحتاج إلى JavaScript",
            "home.noscript.text": "تصحيح القواعد وبطاقات الكلمات وأزرار النطق تعمل داخل متصفحك، لذا تحتاج إلى تشغيل JavaScript. كل ما تقرأه بالأعلى يعمل بدونها.",

                        "daily.locked.sub": "خمس كلمات كل يوم، مختارة لمستواك.",
            "daily.locked.line": "الكلمات اليومية تبدأ بعد اختبار تحديد المستوى. أدّه مرة واحدة، وستأتي كلماتك من مستواك والمستوى الأعلى منه.",
            "daily.locked.button": "ابدأ اختبار تحديد المستوى",
            "daily.level_line": "كلماتك من {levels}.",
            "p2.result.daily": "كلماتك الخمس اليومية تأتي من {levels}.",
            "daily.title": "٥ كلمات اليوم",
            "daily.sub": "خمس كلمات يومياً من مستواك والمستوى الأعلى منه.",
            "daily.streak": "يوم متتالي",
            "daily.streak_one": "يوم متتالي",
            "daily.streak_none": "ابدأ سلسلتك اليوم",
            "daily.streak_keep": "ارجع غداً لتكمل السلسلة.",
            "daily.streak_started": "حدّد كلمة تعرفها لتبدأ سلسلتك.",
            "daily.progress": "تم تحديد {done} من {total}",
            "daily.mark": "أعرفها",
            "daily.marked": "محفوظة",
            "daily.done": "أتممت الخمس كلمات. غداً خمس كلمات جديدة.",
            "daily.newday": "كلمات جديدة غداً.",
            "daily.tap": "اضغط أي كلمة لترى معناها.",
            "daily.reset": "اختر غيرها",

            "quiz.title": "اختبار سريع",
            "quiz.sub": "اختر المعنى العربي الصحيح لكل كلمة.",
            "quiz.start": "ابدأ الاختبار",
            "quiz.start_desc": "أربعة اختيارات لكل كلمة، والنتيجة تُحسب أثناء الاختبار.",
            "quiz.question": "سؤال {n} من {total}",
            "quiz.score": "النقاط {score}",
            "quiz.choose": "ما معنى هذه الكلمة؟",
            "quiz.correct": "صحيح.",
            "quiz.wrong": "ليست صحيحة. الإجابة هي: {answer}",
            "quiz.next": "التالي",
            "quiz.finish": "اعرض نتيجتي",
            "quiz.result": "حصلت على {score} من {total}.",
            "quiz.again": "العب مرة أخرى",
            "quiz.best": "أفضل نتيجة: {score} من {total}",
            "quiz.empty.title": "لا توجد كلمات للاختبار بعد",
            "quiz.empty.text": "احفظ بعض الكلمات بالقلب من صفحة المفردات، ثم ارجع.",
            "quiz.empty.button": "افتح المفردات",
            "quiz.need": "افتح الكلمة المحفوظة مرة واحدة ليُحفظ معناها العربي على جهازك، وبعدها يعمل الاختبار بدون إنترنت.",
            "quiz.offline": "يعمل بدون إنترنت",
            "quiz.pool": "{count} كلمة محفوظة جاهزة",
            "quiz.pool_one": "كلمة محفوظة واحدة جاهزة",
            "quiz.source_saved": "{count} كلمة محفوظة.",
            "quiz.source_mixed": "{saved} كلمة محفوظة و{level} من مستوى {name}.",
            "quiz.source_level": "{count} كلمة من مستوى {name}.",
            "quiz.source_no_test": "لسه ما عملتش اختبار المستوى، فالكلمات بتبدأ من A1.",
            "quiz.retry_note": "الكلمة اللي تغلط فيها بترجع تاني مرة واحدة قبل ما الجولة تخلص.",

            "phrases.title": "عباراتي",
            "phrases.sub": "جمل مصحّحة حفظتها لتقرأها مرة أخرى.",
            "phrases.empty.title": "لا توجد عبارات محفوظة بعد",
            "phrases.empty.text": "صحّح جملة في صفحة القواعد، ثم اضغط «أضف إلى عباراتي».",
            "phrases.empty.button": "افتح القواعد",
            "phrases.add": "أضف إلى عباراتي",
            "phrases.added": "تم الحفظ في عباراتي",
            "phrases.remove": "حذف",
            "phrases.removed": "تم حذف العبارة.",
            "phrases.original": "جملتك",
            "phrases.count": "{count} محفوظة",

            "dict.title": "القاموس",
            "dict.hint": "ابحث عن أي كلمة إنجليزية.",
            "dict.placeholder": "اكتب كلمة إنجليزية",
            "dict.search": "بحث",
            "dict.recent": "الأخيرة:",
            "dict.meaning_ar": "المعنى بالعربية",
            "dict.explanation": "الشرح بالإنجليزية",
            "dict.example": "جملة مثال",
            "dict.save_word": "احفظ الكلمة",
            "dict.us": "أمريكي",
            "dict.uk": "بريطاني",
            "dict.retry_ar": "حاول مرة أخرى",
            "dict.retry_def": "حاول مرة أخرى",
            "dict.no_ar": "الترجمة غير متاحة الآن.",
            "dict.no_def": "لا يوجد تعريف لهذه الكلمة.",
            "dict.no_example": "لا توجد جملة مثال لهذه الكلمة.",
            "dict.unreachable": "تعذّر الوصول إلى القاموس الآن.",
            "dict.audio_recorded": "صوت مسجّل",
            "dict.audio_device": "صوت الجهاز",
            "dict.audio_recorded_note": "النطق من تسجيلات صوتية على ويكيميديا كومنز.",
            "dict.audio_device_note": "لا يوجد تسجيل بهذا اللهجة: يقرأها صوت جهازك.",
            "dict.audio_offline_note": "بدون إنترنت: يقرأ الكلمة صوت جهازك.",
            "dict.audio_failed": "لم يعمل التسجيل، فقرأها صوت جهازك بدلاً منه.",
            "dict.ipa_missing": "لا يوجد رمز نطق",
            "dict.source": "القاموس: {name}",
            "dict.need_word": "اكتب كلمة أولاً.",
            "dict.type_word": "اكتب كلمة أولاً.",
            "dict.offline_hint": "بدون إنترنت: ما زال بإمكانك سماع الكلمة بصوت جهازك.",
            "dict.voice_fallback": "يُستخدم صوت جهازك.",

            "vocab.hint": "اضغط على أي كلمة لترى معناها بالعربية، ونطقها، وشرحها بالإنجليزية.",
            "vocab.search": "ابحث عن كلمة...",
            "vocab.more": "اعرض كلمات أكثر",
            "vocab.level": "المستوى",
            "vocab.empty": "لا توجد كلمة تبدأ بهذا.",
            "vocab.words": "كلمة",

            "fav.empty.title": "لا توجد كلمات محفوظة بعد",
            "fav.empty.text": "افتح المفردات واضغط القلب على أي كلمة.",
            "fav.empty.button": "افتح المفردات",
            "fav.quiz": "اختبر هذه الكلمات",
            "hist.empty.title": "لا توجد جمل مصحّحة بعد",
            "hist.empty.button": "صحّح جملة",
            "hist.clear": "امسح السجل",
            "hist.cleared": "تم مسح السجل.",

            "contact.hint": "وجدت خطأً في التصحيح أو شيئاً لا يعمل؟ اكتبه هنا، وسيصل إلى صاحب التطبيق على بريده.",
            "contact.label": "ماذا حدث؟",
            "contact.email_label": "بريدك (اختياري)",
            "contact.send": "أرسل الرسالة",
            "contact.note": "رسالتك تصل مباشرة إلى صاحب التطبيق بالبريد. لا يُجمع أي شيء آخر.",


            "nav.placement": "اختبار المستوى",
            "page.placement.title": "اختبار تحديد المستوى",
            "page.placement.sub": "أربعة أقسام: المفردات، القواعد، القراءة، الاستماع. نحو 47 دقيقة.",
            "placement.desc": "74 سؤالاً في أربعة أقسام. في النهاية تحصل على مستواك حسب CEFR وتفصيل الأقسام وما تعمل عليه بعد ذلك.",
            "placement.fact.count": "{n} سؤالاً",
            "placement.fact.time": "{n} دقيقة",
            "placement.fact.offline": "يعمل بدون إنترنت",
            "placement.fact.levels": "ثلاثة أقسام: القواعد، والمفردات، وقطعة قراءة مع أسئلتها.",
            "placement.start": "ابدأ الاختبار",
            "placement.section.grammar": "القواعد",
            "placement.section.vocabulary": "المفردات",
            "placement.section.reading": "القراءة",
            "placement.question": "سؤال {n} من {total}",
            "placement.next": "التالي",
            "placement.finish": "اعرض نتيجتي",
            "placement.timeup": "انتهى الوقت. هذه النتيجة تحسب الأسئلة التي أجبت عنها.",
            "placement.score": "{right} من {total} صحيحة ({percent}%)",
            "placement.focus.title": "ما تعمل عليه بعد ذلك",
            "placement.retake": "أعد الاختبار",
            "placement.practise.vocab": "تدرّب على كلمات هذا المستوى",
            "placement.practise.below": "تدرّب على كلمات A1",
            "placement.practise.grammar": "تدرّب على القواعد",
            "placement.level.below": "تحت A1",
            "placement.below.line": "هذه النتيجة أقل من A1، فلا يوجد مستوى يمكن نسبته بعد. ابدأ من البداية: كلمات A1 وخمس كلمات يومياً وجملة قصيرة كل يوم.",
            "placement.focus.below": "ابدأ من البداية بقائمة A1 وخمس كلمات يومياً.|تعلّم فعل to be والمضارع البسيط أولاً.|صحّح جملة قصيرة جداً كل يوم في صفحة القواعد.",
            "placement.level.A1": "مبتدئ",
            "placement.level.A2": "ما قبل المتوسط",
            "placement.level.B1": "متوسط",
            "placement.level.B2": "فوق المتوسط",
            "placement.level.C1": "متقدم",
            "placement.focus.A1": "ابدأ بخمس كلمات يومياً من الصفحة الرئيسية.|تعلّم فعل to be والمضارع البسيط و a/an/the.|صحّح جملة قصيرة كل يوم في صفحة القواعد.",
            "placement.focus.A2": "اعمل على قائمة كلمات A2 ثم الماضي البسيط وصيغة المقارنة.|اقرأ قطعاً قصيرة وأجب عن سؤال واحد كل مرة.|استخدم صفحة القواعد في الجمل التي تكتبها بنفسك.",
            "placement.focus.B1": "تدرّب على أنماط الأفعال: أفعال يتبعها -ing وأخرى يتبعها to + فعل.|اقرأ صفحة كل يوم ولخّصها في جملتين.|احفظ الجمل المصحّحة في «عباراتي» وأعد قراءتها.",
            "placement.focus.B2": "اعمل على الجمل الشرطية والمبني للمجهول وأدوات الربط.|انتقل إلى قائمة C1 واستخدم كل كلمة جديدة في جملة.|اقرأ مقالات أطول وسجّل الفكرة لا الحقائق فقط.",
            "placement.focus.C1": "ركّز على المتلازمات اللفظية ومستوى اللغة: أي كلمة تأتي مع أي كلمة.|تدرّب على القلب والتقديم وصيغة الأمر في الكتابة الرسمية.|اقرأ مقالات رأي واكتب رداً مخالفاً لها.",
            "placement.focus.C2": "اعمل على الدقة: أي الكلمتين المتقاربتين هي الصحيحة هنا.|اقرأ نصوصاً حجاجية ولخّص التفكير لا الموضوع.|اكتب فقرة يومياً واحذف ثلثها.",

            /* اختبار المستوى، الإصدار 9 */
                        "p2.mode.legend": "اختر الورقة",
            "p2.mode.core": "نفس اختبار الشركات",
            "p2.mode.core.sub": "{n} سؤالاً · 32 دقيقة · ثلاثة أقسام",
            "p2.mode.core.list": "مفردات 30 · قواعد 15 · قراءة 10، بالترتيب نفسه والصيغ نفسها المستخدمة في اختبار التوظيف.",
            "p2.mode.core.note": "شكل اختبار الشركات دون تغيير: ثلاثة أقسام، 8 + 8 + 16 دقيقة، سؤال واحد في كل شاشة.",
            "p2.mode.full": "مع الاستماع",
            "p2.mode.full.sub": "{n} سؤالاً · 38 دقيقة · أربعة أقسام",
            "p2.mode.full.list": "الأقسام الثلاثة نفسها، ثم قسم استماع قصير بصوت هذا الجهاز.",
            "p2.mode.full.note": "كل ما في ورقة الشركات، مع 8 أسئلة استماع و6 دقائق إضافية.",
            "p2.result.paper": "الورقة التي أدّيتها",
            "p2.plan.vocabulary": "{n} تعريفاً، ست كلمات لكل واحد · {m} دقائق",
            "p2.plan.grammar": "{n} فراغاً في {p} قطع، خمسة خيارات لكل فراغ · {m} دقائق",
            "p2.plan.reading": "{n} سؤالاً على {p} قطع، أربعة خيارات لكل سؤال · {m} دقائق",
            "p2.plan.listening": "{n} تسجيلات، تشغيلان لكل تسجيل · {m} دقائق",
            "p2.intro.total": "نحو {n} دقيقة في المجموع",
            "p2.listening.plays": "مرات التشغيل المتبقية: {n}",
"p2.intro.lead": "أربعة أقسام بالترتيب الذي يستخدمه اختبار التوظيف الحقيقي. لكل قسم مؤقته الخاص، يبدأ عند بدء القسم ولا يتوقف.",
            "p2.intro.vocab": "{n} تعريفاً، لكل واحد ست كلمات، {m} دقائق.",
            "p2.intro.grammar": "ثلاث قطع قصيرة، في كل واحدة خمس فراغات، {m} دقائق.",
            "p2.intro.reading": "ثلاث قطع وعشرة أسئلة، {m} دقائق.",
            "p2.intro.listening": "{n} تسجيلات قصيرة بصوت هذا الجهاز، {m} دقائق.",
            "p2.intro.count": "{n} سؤالاً في المجموع",
            "p2.intro.rules": "سؤال واحد في كل شاشة. لا رجوع ولا تخطٍّ، فأجب قبل أن تضغط «متابعة».",
            "p2.intro.novoice": "لا يوجد صوت نطق على هذا الجهاز، لذلك لن يعمل قسم الاستماع هنا. سيعرض النص المكتوب بدلاً من الصوت.",
            "p2.intro.bank": "بنك الأسئلة يحتوي {v} مفردة و{g} فراغاً نحوياً و{r} سؤال قراءة و{l} سؤال استماع، لذا إعادة الاختبار تعني ورقة مختلفة.",
            "p2.section.vocabulary": "المفردات",
            "p2.section.grammar": "القواعد",
            "p2.section.reading": "القراءة",
            "p2.section.listening": "الاستماع",
            "p2.section.of": "القسم {n} من {total}",
            "p2.section.about.vocabulary": "ستقرأ تعريفاً، وتختار الكلمة التي يصفها من ست كلمات.",
            "p2.section.about.grammar": "أربع قطع، في كل واحدة خمسة فراغات. اضغط الفراغ واختر كلمة، ويمكنك تغييرها حتى تسلّم القطعة.",
            "p2.section.about.reading": "أربع قطع. تبقى القطعة على الشاشة أثناء الإجابة عن أسئلتها.",
            "p2.section.about.listening": "كل سؤال يشغّل جملة أو حواراً قصيراً. يمكنك تشغيله مرتين فقط.",
            "p2.section.items": "{n} سؤالاً",
            "p2.section.minutes": "{n} دقيقة",
            "p2.section.starts": "يبدأ المؤقت عند الضغط على البدء",
            "p2.section.start": "ابدأ هذا القسم",
            "p2.section.finished": "انتهى القسم.",
            "p2.section.answered": "أجبت عن {n} من {total} في هذا القسم.",
            "p2.section.next": "القسم التالي",
            "p2.auto.next": "القسم اللي بعده هيبدأ لوحده بعد {n} ثانية. دوس الزرار لو عايز تبدأه دلوقتي.",
            "p2.auto.section": "القسم ده هيبدأ لوحده بعد {n} ثانية. دوس الزرار لو عايز تبدأه دلوقتي.",
            "p2.auto.result": "النتيجة هتفتح لوحدها بعد {n} ثانية. دوس الزرار لو عايز تشوفها دلوقتي.",
            "p2.section.result": "اعرض نتيجتي",
            "p2.item.of": "السؤال {n} من {total}",
            "p2.time.hide": "إخفاء الوقت",
            "p2.time.show": "إظهار الوقت",
            "p2.continue": "متابعة",
            "p2.vocab.label": "ما معنى هذا؟",
            "p2.vocab.choose": "اختر الكلمة",
            "p2.grammar.label": "اختر كلمة لكل فراغ",
            "p2.grammar.hint": "اضغط أي فراغ لتفتح خياراته الخمسة. يمكنك تغيير الفراغ الممتلئ حتى تسلّم القطعة.",
            "p2.grammar.fill": "امتلأ {n} من {total}",
            "p2.grammar.submit": "سلّم القطعة",
            "p2.grammar.blank": "الفراغ {n}",
            "p2.reading.label": "السؤال",
            "p2.listening.label": "استمع ثم أجب",
            "p2.listening.play": "شغّل التسجيل",
            "p2.listening.note": "يُقرأ بصوت الجهاز، لذا قد يبدو صوتاً صناعياً.",
            "p2.listening.novoice": "لا يوجد صوت نطق على هذا الجهاز، لذا لا يمكن تشغيل التسجيل. يُعرض النص المكتوب بدلاً منه.",
            "p2.listening.transcript": "النص:",
            "p2.timeup.title": "انتهى وقت هذا القسم.",
            "p2.timeup.body": "إجاباتك حتى الآن محسوبة. الأسئلة التي لم تُجب عنها تُسجّل كغير مجابة.",
            "p2.result.title": "نتيجتك",
            "p2.result.bySection": "حسب القسم",
            "p2.result.byBand": "حسب نطاق المستوى",
            "p2.result.floor": "لا يُنسب مستوى إلا بعد تجاوز نطاق A1 وتجاوز كل نطاق أقل من المستوى المذكور. وإلا فالنتيجة تقول: تحت A1.",
            "p2.focus.vocabulary": "المفردات: اعمل على نطاق مستوى واحد في المرة واستخدم كل كلمة جديدة في جملة من عندك.",
            "p2.focus.grammar": "القواعد: تدرّب على أدوات الربط (while, whereas, nevertheless, therefore) وأدوات التعريف داخل فقرة، لا منفردة.",
            "p2.focus.reading": "القراءة: بعد كل قطعة، قل الفكرة الرئيسية في جملة واحدة قبل أن تنظر في الأسئلة.",
            "p2.focus.listening": "الاستماع: شغّل التسجيل مرتين، مرة للمعنى العام ومرة للتفصيل.",
            "p2.focus.band": "أضعف نطاق لديك هو {level}: اقض أسبوعاً فيه قبل أن تنتقل.",
            "p2.focus.keep": "حافظ على الخطة: قليل من المفردات، وقطعة قراءة، وتسجيل واحد كل يوم.",

            /* بطاقة الكلمة */
                        "dict.related": "كلمات قريبة",
            "dict.often_with": "تُستخدم عادة مع",
            "dict.no_synonym_ar": "لا يوجد مرادف مباشر لهذه الكلمة.",
            "dict.no_antonym_ar": "لا يوجد عكس مباشر لهذه الكلمة.",
            "dict.no_related": "لا يوجد شيء مسجّل لهذه الكلمة هنا.",
            "dict.role": "الدور النحوي",
            "dict.meaning_en": "التعريف بالإنجليزية: لا مقابل عربي مفرد لهذه الكلمة.",
"dict.synonym": "مرادف",
            "dict.antonym": "عكس الكلمة",
            "dict.no_synonym": "لا يوجد مرادف معروف لهذه الكلمة.",
            "dict.no_antonym": "لا يوجد عكس لهذه الكلمة.",
            "dict.from_dictionary": "من القاموس، وليست في قائمة 4,925 كلمة",
            "dict.from_list": "ضمن قائمة الكلمات",
            "dict.save_this": "احفظها في المفضلة",
                        "dict.video.play": "شغّل",
            "dict.video.pause": "إيقاف مؤقت",
            "dict.video.next": "مثال آخر",
"dict.video.title": "اسمع شخصاً حقيقياً ينطقها",
            "dict.video.note": "مقاطع حقيقية لأشخاص ينطقون هذه الكلمة. تُحمَّل من YouGlish وتحتاج اتصالاً بالإنترنت.",
            "dict.video.open": "افتح هذه الكلمة على YouGlish",
            "dict.video.blocked": "لم يُحمَّل مشغل الفيديو هنا. افتح الكلمة على YouGlish بدلاً منه.",
            "dict.video.load": "حمّل الفيديو",
            "dict.example_by": "المثال من",
            "vocab.dict_hit": "ليست في القائمة. نعرض مدخل القاموس لكلمة \"{word}\".",
            "vocab.dict_open": "افتح البطاقة الكاملة",
            "vocab.dict_lookup": "ليست في القائمة؟ ابحث عن \"{word}\" في القاموس",

            "home.placement.text": "اعرف مستواك حسب CEFR باختبار قصير محدّد الوقت، ثم تدرّب على ما يشير إليه.",

            "contact.not_connected": "نموذج التواصل غير موصول بعد، لذا لا يمكن إرسال رسالة من هنا الآن. على صاحب التطبيق إكمال إعداده.",
            "contact.empty": "اكتب ما حدث أولاً.",
            "contact.short": "اكتب تفاصيل أكثر قليلاً ليكون المشكلة واضحة.",
            "contact.wait": "أُرسلت رسالة من هذا الجهاز قبل قليل. انتظر {seconds} ثانية.",
            "contact.sent": "شكراً لك. تم إرسال رسالتك.",
            "contact.sending": "جارٍ إرسال رسالتك...",
            "contact.sent_read": "شكراً لك. تم إرسال رسالتك وستُقرأ.",
            "contact.timeout": "استغرق الإرسال وقتاً طويلاً. تحقق من اتصالك وحاول مرة أخرى.",
            "contact.err_busy": "النموذج مشغول الآن. حاول لاحقاً.",
            "contact.err_slow": "أُرسلت رسالة من هنا قبل لحظات. انتظر دقيقة.",
            "contact.err_email": "البريد الإلكتروني لا يبدو صحيحاً. اتركه فارغاً إن لم ترغب في رد.",
            "contact.err_empty": "اكتب ما حدث أولاً.",
            "contact.err_server": "لم تصل رسالتك إلينا. حاول مرة أخرى بعد دقيقة.",

            "app.private": "الوضع الخاص: لا يمكن حفظ المفضلة والسجل.",


            "settings.theme": "المظهر",
            "settings.theme_hint": "فاتح أو داكن.",
            "settings.theme_dark": "التبديل إلى الداكن",
            "settings.theme_light": "التبديل إلى الفاتح",
            "settings.lang": "لغة الواجهة",
            "settings.lang_hint": "الكلمات التي تتعلمها تبقى بالإنجليزية في الحالتين.",
            "settings.lang_ar": "العربية",
            "settings.lang_en": "English",
            "settings.accent": "اللون",
            "settings.accent_hint": "لون الأزرار والعناوين. الفاتح والغامق ليهم زرار لوحده.",
            "accent.blue": "أزرق",
            "accent.mauve": "موفي",
            "accent.green": "أخضر",
            "accent.navy": "أزرق غامق",
            "accent.maroon": "نبيتي",
            "accent.teal": "تركواز",
            "settings.install": "ثبّت التطبيق",
            "settings.install_hint": "ضيف Consistency English على شاشة موبايلك وافتحه زي أي تطبيق تاني، حتى من غير نت.",
            "settings.install_btn": "ثبّت",
            "settings.install_ios": "على الآيفون أو الآيباد: دوس زرار المشاركة، وبعدها «إضافة إلى الشاشة الرئيسية».",
            "settings.install_done": "التطبيق بقى على شاشتك الرئيسية.",
            "settings.install_unavailable": "المتصفح ده ما عرضش زرار التثبيت. افتح قائمة المتصفح واختار «إضافة إلى الشاشة الرئيسية».",
            "settings.speech": "سرعة النطق",
            "settings.speech_hint": "سرعة قراءة أزرار النطق.",
            "settings.voice": "اختبار الصوت",
            "settings.voice_hint": "اسمع الجملة نفسها باللهجتين.",
            "settings.data": "البيانات المحفوظة",
            "settings.data_hint": "السجل والمفضلة وعباراتي وسلسلة الأيام والتعريفات المخزّنة.",
            "settings.clear": "امسح كل شيء",
            "settings.about": "عن التطبيق",
            "settings.about_text": "القواعد: فحص بالذكاء الاصطناعي (Cloudflare Workers AI) مع LanguageTool كبديل. القاموس ورموز النطق: Open Dictionary API (بيانات ويكاموس). الصوت المسجّل: ويكيميديا كومنز. المعنى العربي: Google Translate ثم MyMemory.",
            "settings.version": "الإصدار {version}",
            "settings.cleared": "تم مسح كل البيانات المحفوظة.",

            "checker.hint": "اكتب جملتك الإنجليزية، ثم اضغط «تصحيح القواعد».",
            "checker.placeholder": "اكتب جملة إنجليزية، مثال: he are going to school",
            "checker.check": "تصحيح القواعد",
            "checker.clear": "مسح",
            "checker.try": "جرّب:",
            "checker.result": "النتيجة",
            "checker.your_sentence": "جملتك",
            "checker.fix": "ما يجب تصحيحه",
            "checker.corrected": "الجملة المصحّحة",
            "checker.partly": "جملة مصحّحة جزئياً",
            "checker.basic": "مصحّحة بالقواعد المدمجة",
            "checker.unchanged": "جملتك (صحيحة)",
            "checker.unchanged_ai": "جملتك (بدون تغيير)",
            "checker.copy": "نسخ",
            "checker.source_ai": "فحص بالذكاء الاصطناعي",
            "checker.english_only": "الإنجليزية فقط",
            "checker.need_text": "اكتب جملة أولاً.",
            "checker.too_long": "اكتب أقل من {n} حرف من فضلك.",
            "checker.ai_resting": "الذكاء الاصطناعي متوقف حتى يتجدد رصيده اليومي. القواعد المدمجة تفحص جملتك الآن.",
            "checker.lt_busy": "خدمة LanguageTool مشغولة الآن، تم استخدام الفحص الأساسي.",
            "checker.lt_down": "لم يرد الفحص عبر الإنترنت، تم استخدام الفحص الأساسي.",
            "checker.offline_basic": "لا يوجد اتصال بالإنترنت، تم استخدام الفحص الأساسي.",
            "checker.copy_failed": "تعذّر النسخ.",
            "checker.copied": "تم النسخ.",
            "checker.still": "ما زال بها خطأ",
            "checker.also": "صُحّح أيضاً بالقواعد الأساسية",
            "checker.ctrl": "Ctrl + Enter للتصحيح",
            "checker.mistakes": "الأخطاء",
            "checker.mistake": "الخطأ",

            "checker.checking": "جارٍ فحص جملتك...",
            "checker.could_not": "تعذّر الفحص",
            "checker.retry": "حاول مرة أخرى",
            "checker.source_local": "فحص بالقواعد (بدون ذكاء اصطناعي، LanguageTool غير متاح)",
            "checker.source_online": "تم الفحص بواسطة LanguageTool",
            "checker.status.warn_title": "ما زال بها خطأ",
            "checker.status.warn_fixed": "تم تصحيح {n} مشكلة، لكن الجملة بالأعلى ما زالت غير صحيحة.",
            "checker.status.warn_none": "الجملة بالأعلى ما زالت غير صحيحة.",
            "checker.status.warn_read": "اقرأ الملاحظة بالأسفل.",
            "checker.status.ok_title": "لا توجد أخطاء.",
            "checker.status.ok_text": "جملتك تبدو صحيحة.",
            "checker.status.basic_title": "صحّحت القواعد الأساسية {n} أشياء صغيرة.",
            "checker.status.basic_text": "لم يجد LanguageTool خطأً في القواعد. راجع الملاحظات بالأسفل.",
            "checker.status.count": "تم إيجاد {n} خطأ",
            "checker.status.read": "اقرأ الملاحظات بالأسفل، ثم استخدم الجملة المصحّحة.",

            "phrases.duplicate": "موجودة بالفعل في عباراتي",
            "phrases.add_failed": "تعذّر حفظ العبارة.",

            "common.us": "أمريكي",
            "common.uk": "بريطاني",
            "common.close": "إغلاق",
            "common.offline": "أنت بدون إنترنت: الفحص الأساسي فقط.",
            "common.online": "عاد الاتصال بالإنترنت.",
                        "common.page_failed": "لم تُفتح هذه الصفحة. الشاشة السابقة لا تزال كما هي.",
            "common.lang_failed": "تعذّر تغيير اللغة، فبقيت اللغة السابقة.",
"common.no_speech": "هذا المتصفح لا يستطيع قراءة النص بصوت عالٍ.",
            "common.no_voice_uk": "لا يوجد صوت بريطاني على هذا الجهاز، يُستخدم الصوت الافتراضي.",
            "common.no_voice_us": "لا يوجد صوت أمريكي على هذا الجهاز، يُستخدم الصوت الافتراضي.",
            "common.fav_added": "أُضيفت «{word}» إلى المفضلة.",
            "common.fav_removed": "أُزيلت «{word}».",
            "common.open_menu": "افتح القائمة",
            "common.switch_theme": "غيّر المظهر",
            "common.switch_lang": "غيّر اللغة",
            "common.lang_button": "EN",
            "common.loading": "جارٍ التحميل...",
            "common.skip": "انتقل إلى المحتوى",

            "level.A1": "A1 مبتدئ",
            "level.A2": "A2 ما قبل المتوسط",
            "level.B1": "B1 متوسط",
            "level.B2": "B2 فوق المتوسط",
            "level.C1": "C1 متقدم",

            "footer.privacy": "الخصوصية",
            "footer.cookies": "ملفات الكوكيز",

            "profile.tab_overview": "نظرة عامة",
            "profile.tab_favorites": "المفضلة",
            "profile.tab_history": "السجل",
            "profile.tab_progress": "تقدمي",
            "profile.tab_report": "التقرير الأسبوعي",
            "profile.words_seen": "كلمة شفتها",
            "profile.words_searched": "كلمة بحثت عنها",
            "profile.words_by_day": "كلمات كل يوم",
            "profile.day_counts": "{seen} شفتها · {searched} بحثت عنها · {wrong} غلط",
            "profile.no_activity": "مفيش نشاط متسجل لسه. دوّر على كلمة وهتظهر هنا.",
            "profile.mistakes": "أخطاء محتاجة تظبيط",
            "profile.no_mistakes": "مفيش أخطاء متسجلة لسه.",
            "profile.today_quiz": "اختبار النهارده",
            "profile.today_quiz_hint": "اختبار قصير مبني على مستواك، وبيتغير كل مرة.",
            "profile.start_quiz": "ابدأ الاختبار",
            "profile.signin_hint": "سجّل دخولك بجوجل، والاسم والصورة والإيميل هيتملوا لوحدهم.",
            "auth.signin_title": "سجّل دخولك بجوجل",
            "auth.signin_lead": "بنستخدم اسمك وإيميلك بس عشان نعرف مين بينزّل الملازم.",
            "auth.signin_unavailable": "تسجيل الدخول بجوجل مش متاح دلوقتي.",
            "auth.signed_in_as": "داخل باسم {name}",
            "auth.signout": "خروج",
            "auth.verifying": "بيتأكد من الدخول…",
            "auth.verify_failed": "مش قادرين نتأكد من تسجيل الدخول. جرّب تاني.",
            "auth.download": "نزّل الملزمة",
            "auth.download_ready": "التحميل جاهز.",
            "footer.rights": "© 2026 Consistency English",
            "footer.contact": "تواصل معنا"
        }

    };

    const LANGUAGES = ["en", "ar"];

    let lang = "en";

    function normalise(value) {

        const code = String(value || "").toLowerCase().slice(0, 2);

        return LANGUAGES.indexOf(code) > -1 ? code : "en";
    }

    /**
     * Translate a key. Unknown keys return the English string, then
     * the key itself, so a missing string is visible but harmless.
     */
    function t(key, vars) {

        const table = STRINGS[lang] || STRINGS.en;

        let value = table[key];

        if (value === undefined) value = STRINGS.en[key];

        if (value === undefined) return key;

        if (vars) {

            Object.keys(vars).forEach(name => {

                value = value.split("{" + name + "}").join(String(vars[name]));
            });
        }

        return value;
    }

    function get() {

        return lang;
    }

    function locale() {

        return lang === "ar" ? "ar-EG" : "en-US";
    }

    function isRtl() {

        return lang === "ar";
    }

    /** Apply the language to the document. */
    function apply() {

        const root = document.documentElement;

        root.lang = lang;

        root.dir = isRtl() ? "rtl" : "ltr";

        document.body.classList.toggle("lang-ar", isRtl());

        const button = document.getElementById("langBtn");

        if (button) {

            button.setAttribute("aria-label", t("common.switch_lang"));

            button.title = t("common.switch_lang");

            const label = button.querySelector(".lang-label");

            if (label) label.textContent = t("common.lang_button");
        }

        const skip = document.querySelector(".skip-link");

        if (skip) skip.textContent = t("common.skip");

        const menuBtn = document.getElementById("menuBtn");

        if (menuBtn) menuBtn.setAttribute("aria-label", t("common.open_menu"));

        const themeBtn = document.getElementById("themeBtn");

        if (themeBtn) themeBtn.setAttribute("aria-label", t("common.switch_theme"));

        const loader = document.querySelector("#loader span");

        if (loader) loader.textContent = t("common.loading");
    }

    /** Change the language, remember it and redraw the interface. */
    function set(next, options) {

        const previous = lang;

        lang = normalise(next);

        try {

            apply();

            if (!options || options.redraw !== false) {

                if (typeof UI !== "undefined" && UI.refresh) UI.refresh();
            }

            // A redraw that left the page empty counts as a failure: put
            // the previous language back rather than show a blank screen.
            const content = document.getElementById("content");

            if (content && !content.innerHTML.trim()) throw new Error("empty-page");

            if (typeof saveData === "function") saveData("englishbot_lang", lang);

            return true;

        }

        catch (error) {

            lang = previous;

            try { apply(); } catch (again) { /* keep the page as it is */ }

            try {

                if (typeof UI !== "undefined" && UI.refresh) UI.refresh();

            }

            catch (again) { /* the previous page is already drawn */ }

            if (typeof showToast === "function") {

                showToast(t("common.lang_failed"), "error");
            }

            return false;
        }
    }

    function toggle() {

        return set(lang === "ar" ? "en" : "ar");
    }

    /** Read the remembered language (default English). */
    function load() {

        let saved = null;

        try {

            saved = typeof loadData === "function" ? loadData("englishbot_lang", null) : null;

        }

        catch (error) {

            saved = null;
        }

        lang = normalise(saved || "en");

        return lang;
    }

    return { t, get, set, toggle, load, apply, locale, isRtl, normalise };

})();

/* ==========================================================
   End of i18n.js
========================================================== */
