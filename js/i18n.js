/* ==========================================================
   English-Bot
   i18n.js
   The interface language: English or Arabic.

   Only the interface is translated. English content stays
   English: the words being learned, their definitions and
   example sentences, the IPA, and the sentences the learner
   types. The app name "إنجليزي صح" and "Powered by A.S.I"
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
            "page.quiz.title": "Quiz",
            "page.quiz.sub": "A quick test from the words you saved.",
            "page.phrases.title": "My phrases",
            "page.phrases.sub": "Corrected sentences you kept.",
            "page.contact.title": "Contact us",
            "page.contact.sub": "Found a mistake or something broken? Tell us.",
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
            "home.hint": "Everything runs in your browser: no account and no sign-up.",
            "home.noscript.title": "The buttons need JavaScript",
            "home.noscript.text": "The grammar checker, the word cards and the pronunciation buttons run inside your browser, so they need JavaScript turned on. Everything you read above works without it.",

            /* 5 words a day */
            "daily.title": "5 words today",
            "daily.sub": "Five words picked for you from the A1 and A2 list.",
            "daily.streak": "day streak",
            "daily.streak_one": "day streak",
            "daily.streak_none": "Start your streak today",
            "daily.streak_keep": "Come back tomorrow to keep it going.",
            "daily.streak_started": "You started a streak today.",
            "daily.progress": "{done} of {total} marked",
            "daily.mark": "I know it",
            "daily.marked": "Known",
            "daily.done": "All five are marked. Five new words tomorrow.",
            "daily.newday": "New words tomorrow.",
            "daily.tap": "Tap a word to see its meaning.",
            "daily.reset": "Pick again",

            /* Quiz */
            "quiz.title": "Quiz from your favorites",
            "quiz.sub": "Choose the right Arabic meaning for each saved word.",
            "quiz.start": "Start the quiz",
            "quiz.start_desc": "Your saved words, four meaning choices each, scored as you go.",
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
            "page.placement.sub": "Grammar, vocabulary and reading, in about 20 minutes.",
            "placement.desc": "Fifty questions from A1 to C1. At the end you get your CEFR level and what to work on next.",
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

            "footer.rights": "© 2026 Learn English",
            "footer.contact": "Contact us"
        },

        ar: {

            "nav.home": "الرئيسية",
            "nav.checker": "القواعد",
            "nav.vocabulary": "المفردات",
            "nav.dictionary": "القاموس",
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
            "page.quiz.title": "اختبار",
            "page.quiz.sub": "اختبار سريع من الكلمات التي حفظتها.",
            "page.phrases.title": "عباراتي",
            "page.phrases.sub": "جمل مصحّحة احتفظت بها.",
            "page.contact.title": "تواصل معنا",
            "page.contact.sub": "وجدت خطأً أو شيئاً لا يعمل؟ أخبرنا.",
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
            "home.hint": "كل شيء يعمل داخل متصفحك: بلا حساب وبلا تسجيل.",
            "home.noscript.title": "الأزرار تحتاج إلى JavaScript",
            "home.noscript.text": "تصحيح القواعد وبطاقات الكلمات وأزرار النطق تعمل داخل متصفحك، لذا تحتاج إلى تشغيل JavaScript. كل ما تقرأه بالأعلى يعمل بدونها.",

            "daily.title": "٥ كلمات اليوم",
            "daily.sub": "خمس كلمات مختارة لك من قائمتي A1 و A2.",
            "daily.streak": "يوم متتالي",
            "daily.streak_one": "يوم متتالي",
            "daily.streak_none": "ابدأ سلسلتك اليوم",
            "daily.streak_keep": "ارجع غداً لتكمل السلسلة.",
            "daily.streak_started": "بدأت سلسلتك اليوم.",
            "daily.progress": "تم تحديد {done} من {total}",
            "daily.mark": "أعرفها",
            "daily.marked": "محفوظة",
            "daily.done": "أتممت الخمس كلمات. غداً خمس كلمات جديدة.",
            "daily.newday": "كلمات جديدة غداً.",
            "daily.tap": "اضغط أي كلمة لترى معناها.",
            "daily.reset": "اختر غيرها",

            "quiz.title": "اختبار من المفضلة",
            "quiz.sub": "اختر المعنى العربي الصحيح لكل كلمة حفظتها.",
            "quiz.start": "ابدأ الاختبار",
            "quiz.start_desc": "كلماتك المحفوظة، أربعة اختيارات لكل كلمة، والنتيجة تُحسب أثناء الاختبار.",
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
            "page.placement.sub": "قواعد ومفردات وقراءة، في نحو 20 دقيقة.",
            "placement.desc": "خمسون سؤالاً من A1 إلى C1. في النهاية تحصل على مستواك حسب CEFR وما يجب أن تعمل عليه بعد ذلك.",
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

            "footer.rights": "© 2026 تعلّم اللغة الإنجليزية",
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

        lang = normalise(next);

        if (typeof saveData === "function") saveData("englishbot_lang", lang);

        apply();

        if (!options || options.redraw !== false) {

            if (typeof UI !== "undefined" && UI.refresh) UI.refresh();
        }
    }

    function toggle() {

        set(lang === "ar" ? "en" : "ar");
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
