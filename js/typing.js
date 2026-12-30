/* ==========================================================
   Consistency English
   js/typing.js
   The writing practice page (typing.html).

   The exercise is a sentence written as blanks: every letter has
   its own slot, the learner types it letter by letter, and a wrong
   letter shows in red instead of moving the line forward. Each
   round is a group of sentences; the bar on top shows how far the
   learner is, the flame counts the sentences written without a
   single mistake, and after each sentence one word from it is
   underlined and the learner picks its Arabic meaning.

   The page is its own document (like phonetics.html), so it reads
   the theme, the accent and the language straight from the settings
   the app saved, and never depends on js/ui.js.
========================================================== */

"use strict";

(function () {

    /* ======================================================
       Interface text
    ====================================================== */

    var TEXT = {

        en: {

            title: "Writing practice",
            brandTag: "Writing",
            lead: "Type the sentence you see, letter by letter. Every word starts as a blank, and a red letter means the keyboard slipped, not you.",
            hint: "B2 and C1 sentences, taken from work, everyday life and study. Your accuracy, speed and streak stay in this browser.",
            levelAll: "All levels",
            topicAll: "Everything",
            topicWork: "Work",
            topicDaily: "Everyday",
            topicStudy: "Study",
            instruction: "Write the whole sentence. Play it first if you like, or tap any blank to hear just that word.",
            instructionAr: "اكتب الجملة كاملة. دوس على أي فراغ تسمع الكلمة.",
            focusHint: "Tap the sentence to open the keyboard",
            acc: "Accuracy",
            speed: "Speed (wpm)",
            time: "Time",
            wpm: "wpm",
            streak: "Streak",
            skip: "Skip",
            hintAr: "Meaning",
            playSentence: "Play the sentence",
            replay: "Repeat",
            hintLetter: "Hint",
            hintRestart: "Start over",
            doneTitle: "Sentence complete",
            question: "What does “{w}” mean in this sentence?",
            next: "Next sentence",
            last: "Finish the round",
            right: "Exactly right.",
            wrong: "Not this time. The right meaning is “{a}”.",
            skipNote: "Skipped. It will come back in another round.",
            roundDone: "Round finished",
            sumLine: "You typed {n} sentences: {ok} of them without a single mistake. Accuracy {acc}, speed {wpm} words a minute.",
            again: "New round",
            back: "Back to the app",
            howTitle: "How it works",
            how1: "Read the sentence, then type it. Spaces and punctuation are placed for you, so all you write is the words.",
            how2: "The bar on top follows your place in the round, and the flame counts the sentences you finished without a mistake.",
            how3: "After every sentence one word from it is underlined and you pick its meaning. That is the part that stays.",
            bestTitle: "Your best so far",
            bestDone: "Sentences",
            noSpeech: "This browser cannot play sounds. You can still type and read everything.",
            arFlash: "Switch the keyboard to English.",
            themeLight: "Switch to the light theme",
            themeDark: "Switch to the dark theme",
            langBtn: "ع",
            footer: "© 2026 Consistency English",
            empty: "There are no sentences for this choice yet. Pick another level or topic."

        },

        ar: {

            title: "تمرين الكتابة",
            brandTag: "الكتابة",
            lead: "اكتب الجملة اللي قدامك حرف حرف. كل كلمة بتبدأ فراغات، والحرف الأحمر معناه إن إيدك زلّت، مش إنك مش عارف.",
            hint: "جمل بمستوى B2 و C1 من الشغل والحياة اليومية والدراسة. الدقة والسرعة والسلسلة بيتحفظوا في المتصفح ده بس.",
            levelAll: "كل المستويات",
            topicAll: "الكل",
            topicWork: "شغل",
            topicDaily: "يومي",
            topicStudy: "دراسة",
            instruction: "اكتب الجملة كاملة. اسمعها الأول لو حبيت، أو دوس على أي كلمة تسمعها لوحدها.",
            instructionAr: "",
            focusHint: "دوس على الجملة عشان الكيبورد يفتح",
            acc: "الدقة",
            speed: "السرعة (كلمة/دقيقة)",
            time: "الوقت",
            wpm: "كلمة/دقيقة",
            streak: "السلسلة",
            skip: "تخطي",
            hintAr: "بالعربي",
            playSentence: "اسمع الجملة",
            replay: "إعادة",
            hintLetter: "تلميح",
            hintRestart: "من الأول",
            doneTitle: "الجملة اكتملت",
            question: "إيه معنى «{w}» في الجملة دي؟",
            next: "الجملة اللي بعدها",
            last: "خلّص الجولة",
            right: "صح تمامًا.",
            wrong: "مش المرة دي. المعنى الصح «{a}».",
            skipNote: "اتخطّت. هتيجي تاني في جولة تانية.",
            roundDone: "الجولة خلصت",
            sumLine: "كتبت {n} جملة، منهم {ok} من غير ولا غلطة. الدقة {acc}، والسرعة {wpm} كلمة في الدقيقة.",
            again: "جولة جديدة",
            back: "رجوع للتطبيق",
            howTitle: "الصفحة بتشتغل إزاي",
            how1: "اقرا الجملة واكتبها. المسافات والترقيم بيتحطوا لوحدهم، فانت بتكتب الكلمات بس.",
            how2: "الشريط اللي فوق بيتابع مكانك في الجولة، والشعلة بتعد الجمل اللي خلصتها من غير ولا غلطة.",
            how3: "بعد كل جملة كلمة منها بتتسطّر وانت بتختار معناها. ده الجزء اللي بيثبت في دماغك.",
            bestTitle: "أحسن نتيجة ليك",
            bestDone: "جمل",
            noSpeech: "المتصفح ده مش بيشغّل الأصوات. تقدر تكتب وتقرا عادي.",
            arFlash: "حوّل الكيبورد للإنجليزي.",
            themeLight: "غيّر للثيم الفاتح",
            themeDark: "غيّر للثيم الغامق",
            langBtn: "EN",
            footer: "© 2026 Consistency English",
            empty: "مفيش جمل للاختيار ده لسه. اختار مستوى أو نوع تاني."

        }

    };

    /* ======================================================
       The sentences
       lvl   B2 or C1
       topic work | daily | study
       en    the sentence the learner writes (straight quotes only,
             no apostrophes, so a phone keyboard never has to change
             layer for it)
       ar    the whole sentence in Arabic, shown by the "Meaning" chip
       key   the word the question is about
       keyAr the right meaning, also one of the three options
       opts  three Arabic meanings, one of them keyAr
    ====================================================== */

    var SENTENCES = [

        /* ---------- B2 · work ---------- */

        { lvl: "B2", topic: "work", en: "I apply for my dream job in January.", ar: "أنا بقدّم على وظيفة أحلامي في يناير.",
          key: "apply", keyAr: "أقدّم على", opts: ["أقدّم على", "أوظّف حد", "أستقيل من"] },

        { lvl: "B2", topic: "work", en: "Please send me the quote before the end of the day.", ar: "ابعتلي عرض السعر قبل آخر اليوم.",
          key: "quote", keyAr: "عرض سعر", opts: ["عرض سعر", "فاتورة ضريبية", "عقد عمل"] },

        { lvl: "B2", topic: "work", en: "The client asked for a discount on the total price.", ar: "العميل طلب خصم على السعر الإجمالي.",
          key: "discount", keyAr: "خصم", opts: ["خصم", "عمولة", "ضريبة"] },

        { lvl: "B2", topic: "work", en: "We need to confirm the delivery date with the supplier.", ar: "لازم نأكّد تاريخ التسليم مع المورّد.",
          key: "supplier", keyAr: "المورّد", opts: ["المورّد", "العميل", "المدير"] },

        { lvl: "B2", topic: "work", en: "Our team will follow up with you next week.", ar: "فريقنا هيتواصل معاك الأسبوع الجاي.",
          key: "follow up", keyAr: "يتابع ويتواصل", opts: ["يتابع ويتواصل", "يلغي", "يؤجّل"] },

        { lvl: "B2", topic: "work", en: "The meeting has been moved to Thursday morning.", ar: "الاجتماع اتنقل لصبح الخميس.",
          key: "moved", keyAr: "اتنقل", opts: ["اتنقل", "اتلغى", "اتأكد"] },

        { lvl: "B2", topic: "work", en: "I attached the invoice to my last email.", ar: "أنا أرفقت الفاتورة في آخر إيميل.",
          key: "attached", keyAr: "أرفقت", opts: ["أرفقت", "حذفت", "طبعت"] },

        { lvl: "B2", topic: "work", en: "She is responsible for the new marketing campaign.", ar: "هي مسؤولة عن حملة التسويق الجديدة.",
          key: "responsible", keyAr: "مسؤولة", opts: ["مسؤولة", "معترضة", "متأخرة"] },

        { lvl: "B2", topic: "work", en: "Could you confirm the order by Thursday, please?", ar: "تقدر تأكّد الطلب يوم الخميس؟",
          key: "confirm", keyAr: "تأكّد", opts: ["تأكّد", "تلغي", "تنسى"] },

        { lvl: "B2", topic: "work", en: "The price includes delivery but not installation.", ar: "السعر بيشمل التوصيل بس مش التركيب.",
          key: "includes", keyAr: "بيشمل", opts: ["بيشمل", "بيستثني", "بيضاعف"] },

        /* ---------- B2 · everyday ---------- */

        { lvl: "B2", topic: "daily", en: "I usually take the metro to work in the morning.", ar: "عادةً بركب المترو للشغل الصبح.",
          key: "usually", keyAr: "عادةً", opts: ["عادةً", "أبدًا", "نادرًا"] },

        { lvl: "B2", topic: "daily", en: "Could you recommend a good restaurant near the office?", ar: "تقدر ترشّح مطعم كويس قريب من المكتب؟",
          key: "recommend", keyAr: "ترشّح", opts: ["ترشّح", "تحجز", "تلغي"] },

        { lvl: "B2", topic: "daily", en: "I have been learning English for two years.", ar: "بقالي سنتين بتعلم إنجليزي.",
          key: "learning", keyAr: "بتعلم", opts: ["بتعلم", "بعلّم", "بنسى"] },

        { lvl: "B2", topic: "daily", en: "The weather was so bad that we stayed at home.", ar: "الجو كان وحش لدرجة إننا قعدنا في البيت.",
          key: "stayed", keyAr: "قعدنا", opts: ["قعدنا", "سافرنا", "خرجنا"] },

        { lvl: "B2", topic: "daily", en: "I need to renew my passport before the summer.", ar: "محتاج أجدّد جواز السفر قبل الصيف.",
          key: "renew", keyAr: "أجدّد", opts: ["أجدّد", "ألغي", "أضيّع"] },

        { lvl: "B2", topic: "daily", en: "He apologised for being late to the interview.", ar: "اعتذر إنه اتأخر على المقابلة.",
          key: "apologised", keyAr: "اعتذر", opts: ["اعتذر", "افتخر", "وافق"] },

        /* ---------- B2 · study ---------- */

        { lvl: "B2", topic: "study", en: "The report shows a clear increase in sales this year.", ar: "التقرير بيوضّح زيادة واضحة في المبيعات السنة دي.",
          key: "increase", keyAr: "زيادة", opts: ["زيادة", "نقص", "ثبات"] },

        { lvl: "B2", topic: "study", en: "Please summarise the main points in one paragraph.", ar: "لخّص النقاط الأساسية في فقرة واحدة.",
          key: "summarise", keyAr: "لخّص", opts: ["لخّص", "ترجم", "اطبع"] },

        { lvl: "B2", topic: "study", en: "The course covers both grammar and speaking skills.", ar: "الكورس بيغطي القواعد ومهارات الكلام.",
          key: "covers", keyAr: "بيغطي", opts: ["بيغطي", "بيلغي", "بيصعّب"] },

        { lvl: "B2", topic: "study", en: "You should revise your notes before the exam.", ar: "لازم تراجع ملاحظاتك قبل الامتحان.",
          key: "revise", keyAr: "تراجع", opts: ["تراجع", "تنسى", "ترمي"] },

        /* ---------- C1 · work ---------- */

        { lvl: "C1", topic: "work", en: "We have to negotiate the terms before we sign the contract.", ar: "لازم نتفاوض على الشروط قبل ما نوقّع العقد.",
          key: "negotiate", keyAr: "نتفاوض", opts: ["نتفاوض", "نلغي", "نترجم"] },

        { lvl: "C1", topic: "work", en: "The proposal was rejected because the budget was unrealistic.", ar: "العرض اترفض لأن الميزانية كانت غير واقعية.",
          key: "rejected", keyAr: "اترفض", opts: ["اترفض", "اتقبل", "اتأجل"] },

        { lvl: "C1", topic: "work", en: "Their feedback was constructive, so we revised the design.", ar: "ملاحظاتهم كانت بنّاءة، فعدّلنا التصميم.",
          key: "constructive", keyAr: "بنّاءة ومفيدة", opts: ["بنّاءة ومفيدة", "جافة", "غامضة"] },

        { lvl: "C1", topic: "work", en: "I would rather postpone the launch than ship a broken product.", ar: "أفضّل تأجيل الإطلاق على إننا ننزّل منتج فيه عيوب.",
          key: "postpone", keyAr: "أأجّل", opts: ["أأجّل", "أسرّع", "ألغي"] },

        { lvl: "C1", topic: "work", en: "The supplier failed to meet the deadline twice this quarter.", ar: "المورّد مقدرش يلتزم بالمهلة مرتين الترم ده.",
          key: "deadline", keyAr: "المهلة النهائية", opts: ["المهلة النهائية", "الفاتورة", "الخصم"] },

        { lvl: "C1", topic: "work", en: "She managed to close the deal despite the tight budget.", ar: "قدرت تقفل الاتفاق رغم الميزانية الضيقة.",
          key: "despite", keyAr: "رغم", opts: ["رغم", "بسبب", "قبل"] },

        { lvl: "C1", topic: "work", en: "We are looking for someone who can work under pressure.", ar: "بندوّر على حد يقدر يشتغل تحت ضغط.",
          key: "pressure", keyAr: "ضغط", opts: ["ضغط", "راحة", "إشراف"] },

        { lvl: "C1", topic: "work", en: "The team agreed to take on the extra workload for one month.", ar: "الفريق وافق ياخد الشغل الزيادة لمدة شهر.",
          key: "workload", keyAr: "حجم الشغل", opts: ["حجم الشغل", "الراتب", "الإجازة"] },

        { lvl: "C1", topic: "work", en: "Our priority is to keep the client informed at every stage.", ar: "أولويتنا إننا نخلي العميل على علم في كل مرحلة.",
          key: "informed", keyAr: "على علم", opts: ["على علم", "مشغول", "متأخر"] },

        { lvl: "C1", topic: "work", en: "The launch was delayed due to a technical issue.", ar: "الإطلاق اتأخر بسبب مشكلة فنية.",
          key: "due to", keyAr: "بسبب", opts: ["بسبب", "رغم", "بدل"] },

        /* ---------- C1 · everyday ---------- */

        { lvl: "C1", topic: "daily", en: "I have been meaning to call you, but work has been hectic.", ar: "كنت ناوي أكلمك، بس الشغل كان مزدحم جدًا.",
          key: "hectic", keyAr: "مزدحم جدًا", opts: ["مزدحم جدًا", "هادي", "ممل"] },

        { lvl: "C1", topic: "daily", en: "It turned out that the tickets were much cheaper online.", ar: "طلع إن التذاكر كانت أرخص بكتير أونلاين.",
          key: "turned out", keyAr: "طلع في الآخر", opts: ["طلع في الآخر", "اتلغى", "اتأكد"] },

        { lvl: "C1", topic: "daily", en: "We ended up staying one more night because of the storm.", ar: "في الآخر قعدنا ليلة زيادة بسبب العاصفة.",
          key: "ended up", keyAr: "انتهى بنا الأمر", opts: ["انتهى بنا الأمر", "رفضنا", "نسينا"] },

        { lvl: "C1", topic: "daily", en: "You had better book the table in advance; it gets crowded.", ar: "الأفضل تحجز الترابيزة قبلها بوقت؛ المكان بيزحم.",
          key: "in advance", keyAr: "قبلها بوقت", opts: ["قبلها بوقت", "في آخر لحظة", "بالصدفة"] },

        { lvl: "C1", topic: "daily", en: "I am not used to getting up so early.", ar: "مش متعوّد أصحى بدري كده.",
          key: "used to", keyAr: "متعوّد على", opts: ["متعوّد على", "محتاج", "رافض"] },

        { lvl: "C1", topic: "daily", en: "By the time we arrived, the film had already started.", ar: "لما وصلنا، الفيلم كان بدأ خلاص.",
          key: "already", keyAr: "خلاص وبالفعل", opts: ["خلاص وبالفعل", "لسه", "أبدًا"] },

        /* ---------- C1 · study ---------- */

        { lvl: "C1", topic: "study", en: "The findings suggest that sleep has a direct effect on memory.", ar: "النتائج بتشير إن النوم ليه تأثير مباشر على الذاكرة.",
          key: "findings", keyAr: "النتائج", opts: ["النتائج", "الأسئلة", "التكاليف"] },

        { lvl: "C1", topic: "study", en: "Although the evidence is limited, the conclusion seems reasonable.", ar: "رغم إن الأدلة محدودة، النتيجة تبدو معقولة.",
          key: "evidence", keyAr: "الأدلة", opts: ["الأدلة", "الآراء", "الخطة"] },

        { lvl: "C1", topic: "study", en: "This paper argues that technology has changed how we read.", ar: "البحث ده بيدافع إن التكنولوجيا غيّرت طريقة قراءتنا.",
          key: "argues", keyAr: "بيقول ويدافع", opts: ["بيقول ويدافع", "بينفي", "بيسأل"] },

        { lvl: "C1", topic: "study", en: "The data was collected over a period of six months.", ar: "البيانات اتجمعت على مدى ست شهور.",
          key: "collected", keyAr: "اتجمعت", opts: ["اتجمعت", "اتحرقت", "اتنسخت"] }

    ];

    /* ======================================================
       Saved settings, language, and the little helpers
    ====================================================== */

    function readSettings() {

        try { return JSON.parse(localStorage.getItem("englishbot_settings") || "{}") || {}; }

        catch (error) { return {}; }
    }

    function writeSetting(key, value) {

        var settings = readSettings();

        settings[key] = value;

        try { localStorage.setItem("englishbot_settings", JSON.stringify(settings)); }

        catch (error) { /* private mode: the page still works for this visit */ }
    }

    function readLang() {

        try { return JSON.parse(localStorage.getItem("englishbot_lang") || '"en"') === "ar" ? "ar" : "en"; }

        catch (error) { return "en"; }
    }

    function writeLang(lang) {

        try { localStorage.setItem("englishbot_lang", JSON.stringify(lang)); }

        catch (error) { /* private mode */ }
    }

    var STORE_KEY = "eb.typing.v1";

    function readStore() {

        try {

            var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};

            return {
                bestAcc: Number(saved.bestAcc) || 0,
                bestWpm: Number(saved.bestWpm) || 0,
                bestStreak: Number(saved.bestStreak) || 0,
                done: Number(saved.done) || 0
            };
        }

        catch (error) { return { bestAcc: 0, bestWpm: 0, bestStreak: 0, done: 0 }; }
    }

    function writeStore(store) {

        try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }

        catch (error) { /* private mode */ }
    }

    var state = {

        lang: readLang(),
        level: "B2",
        topic: "all",
        round: [],
        prevIds: [],
        idx: 0,
        pos: 0,
        ok: 0,
        bad: 0,
        roundOk: 0,
        roundBad: 0,
        wrongChar: "",
        wrongAt: -1,
        streak: 0,
        roundStreak: 0,
        startedAt: 0,
        elapsed: 0,
        timer: 0,
        skipped: {},
        errors: {},
        done: false,
        answered: false,
        sound: true,
        interacted: false
    };

    function t(key, vars) {

        var value = TEXT[state.lang][key];

        if (value === undefined) value = TEXT.en[key] || key;

        if (vars) {

            Object.keys(vars).forEach(function (name) {

                value = value.split("{" + name + "}").join(String(vars[name]));
            });
        }

        return value;
    }

    function el(id) { return document.getElementById(id); }

    function esc(text) {

        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function shuffle(list) {

        var copy = list.slice();

        for (var i = copy.length - 1; i > 0; i--) {

            var j = Math.floor(Math.random() * (i + 1));

            var swap = copy[i];

            copy[i] = copy[j];

            copy[j] = swap;
        }

        return copy;
    }

    function formatTime(ms) {

        var total = Math.max(0, Math.floor(ms / 1000));

        var minutes = Math.floor(total / 60);

        var seconds = total % 60;

        return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
    }

    /* A letter or a digit is typed; a space or a mark is placed for the
       learner, so a phone never has to open the punctuation layer. */
    function isTypable(ch) { return /[A-Za-z0-9'’-]/.test(ch); }

    /* ======================================================
       The voice: the one the browser already has
    ====================================================== */

    var Voice = (function () {

        var supported = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);

        var voices = [];

        function refresh() {

            if (!supported) return;

            voices = window.speechSynthesis.getVoices() || [];
        }

        if (supported) {

            refresh();

            window.speechSynthesis.onvoiceschanged = refresh;
        }

        function pick() {

            var i;

            for (i = 0; i < voices.length; i++) {

                if (/en[-_]GB/i.test(voices[i].lang)) return voices[i];
            }

            for (i = 0; i < voices.length; i++) {

                if (/en[-_]US/i.test(voices[i].lang)) return voices[i];
            }

            for (i = 0; i < voices.length; i++) {

                if (/^en/i.test(voices[i].lang)) return voices[i];
            }

            return null;
        }

        function speak(text, rate, done) {

            if (!supported || !state.sound) return false;

            var value = String(text || "").trim();

            if (!value) return false;

            refresh();

            window.speechSynthesis.cancel();

            var utterance = new window.SpeechSynthesisUtterance(value);

            var voice = pick();

            utterance.lang = (voice && voice.lang) || "en-US";

            if (voice) utterance.voice = voice;

            utterance.rate = rate || 0.92;

            utterance.pitch = 1;

            if (typeof done === "function") {

                utterance.onend = done;

                utterance.onerror = done;
            }

            window.speechSynthesis.speak(utterance);

            return true;
        }

        function stop() {

            if (supported) window.speechSynthesis.cancel();
        }

        return { supported: supported, speak: speak, stop: stop };

    })();

    /* ======================================================
       Building a round
    ====================================================== */

    function pool() {

        return SENTENCES.filter(function (item) {

            if (state.level !== "all" && item.lvl !== state.level) return false;

            if (state.topic !== "all" && item.topic !== state.topic) return false;

            return true;
        });
    }

    function buildRound() {

        var available = pool();

        if (!available.length) return [];

        var fresh = available.filter(function (item) { return state.prevIds.indexOf(item.en) === -1; });

        var used = available.filter(function (item) { return state.prevIds.indexOf(item.en) > -1; });

        var ordered = shuffle(fresh).concat(shuffle(used));

        return ordered.slice(0, Math.min(8, ordered.length));
    }

    function current() { return state.round[state.idx] || null; }

    function startRound() {

        stopTimer();

        state.round = buildRound();

        state.prevIds = state.round.map(function (item) { return item.en; });

        state.idx = 0;
        state.roundOk = 0;
        state.roundBad = 0;
        state.roundStreak = 0;
        state.skipped = {};
        state.errors = {};
        state.elapsed = 0;
        state.startedAt = Date.now();
        state.done = false;

        el("summary").hidden = true;
        el("doneCard").hidden = true;

        if (!state.round.length) {

            el("sentence").innerHTML = '<span class="tp-l">' + esc(t("empty")) + "</span>";

            return;
        }

        startTimer();

        loadSentence();
    }

    function startTimer() {

        stopTimer();

        state.timer = window.setInterval(function () {

            state.elapsed = Date.now() - state.startedAt;

            el("timeVal").textContent = formatTime(state.elapsed);

            paintSpeed();

        }, 500);
    }

    function stopTimer() {

        if (state.timer) window.clearInterval(state.timer);

        state.timer = 0;
    }

    /* ======================================================
       Drawing the sentence
    ====================================================== */

    var slots = [];
    var wordNodes = [];

    function loadSentence() {

        var item = current();

        state.pos = 0;
        state.ok = 0;
        state.bad = 0;
        state.wrongChar = "";
        state.wrongAt = -1;
        state.done = false;
        state.answered = false;

        el("doneCard").hidden = true;
        el("arLine").hidden = true;
        el("arLine").textContent = "";
        el("doneFeedback").hidden = true;

        paintSentence(item);
        paintSegments();
        paintStats();
        paintTags();

        el("countNow").textContent = String(state.idx + 1);
        el("countAll").textContent = String(state.round.length);

        el("nextBtn").textContent = state.idx === state.round.length - 1 ? t("last") : t("next");

        el("skipBtn").textContent = t("skip");

        if (state.interacted) speakSentence();
    }

    function paintSentence(item) {

        var host = el("sentence");

        host.innerHTML = "";

        slots = [];
        wordNodes = [];

        if (!item) return;

        var target = item.en;

        var words = target.split(" ");

        var p = 0;

        words.forEach(function (word, index) {

            var wordNode = document.createElement("span");

            wordNode.className = "tp-word";

            wordNode.setAttribute("data-i", String(index));

            wordNode.setAttribute("role", "button");

            wordNode.setAttribute("tabindex", "-1");

            wordNode.setAttribute("aria-label", word.replace(/[^A-Za-z'’-]/g, ""));

            for (var i = 0; i < word.length; i++) {

                var ch = word.charAt(i);

                var slot = document.createElement("span");

                if (isTypable(ch)) {

                    slot.className = "tp-l tp-blank";

                    slots[p] = slot;
                }

                else {

                    slot.className = "tp-l tp-punct";

                    slot.textContent = ch;
                }

                wordNode.appendChild(slot);

                p++;
            }

            host.appendChild(wordNode);

            wordNodes.push(wordNode);

            p++; /* the space between words */
        });

        render();
    }

    function render() {

        var target = current() ? current().en : "";

        for (var p = 0; p < target.length; p++) {

            var slot = slots[p];

            if (!slot) continue;

            if (p < state.pos) {

                slot.className = "tp-l tp-ok";

                slot.textContent = target.charAt(p);
            }

            else if (p === state.pos) {

                slot.className = "tp-l tp-cur" + (state.wrongAt === p ? " tp-bad" : "");

                slot.textContent = state.wrongAt === p ? state.wrongChar : "";
            }

            else {

                slot.className = "tp-l tp-blank";

                slot.textContent = "";
            }
        }
    }

    function paintSegments() {

        var host = el("segs");

        host.innerHTML = "";

        state.round.forEach(function (item, index) {

            var seg = document.createElement("span");

            seg.className = "tp-seg";

            if (state.skipped[index]) seg.className += " is-skip";

            else if (index < state.idx || (index === state.idx && state.done)) seg.className += " is-done";

            else if (index === state.idx) seg.className += " is-cur";

            host.appendChild(seg);
        });
    }

    function paintStats() {

        var good = state.roundOk + state.ok;

        var total = good + state.roundBad + state.bad;

        var acc = total ? Math.round((good / total) * 100) : 100;

        el("accVal").textContent = acc + "%";

        paintSpeed();
    }

    function paintSpeed() {

        var minutes = state.elapsed / 60000;

        var good = state.roundOk + state.ok;

        var wpm = minutes > 0.01 ? Math.round((good / 5) / minutes) : 0;

        el("wpmVal").textContent = String(wpm);
    }

    var FLAME = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.4 3.1-1.4 4.5-2.7 5.8C7.9 9.2 6.5 10.7 6.5 13a5.5 5.5 0 0 0 11 0c0-1.6-.6-3-1.5-4.2-.4 1-1 1.7-1.7 2.1.2-2.4-.7-4.7-2.3-6.3A9 9 0 0 0 12 2z"></path></svg>';

    function paintTags() {

        var item = current();

        var tag = el("levelTag");

        tag.textContent = item ? item.lvl : "—";

        tag.setAttribute("data-level", item ? item.lvl : "");

        var streakTag = el("streakTag");

        streakTag.innerHTML = FLAME + "<b>" + state.streak + "</b>";

        streakTag.classList.toggle("is-hot", state.streak > 0);

        paintSoundButton();
    }

    /* ======================================================
       Typing
    ====================================================== */

    function advanceOverPlaced() {

        var target = current().en;

        while (state.pos < target.length && !isTypable(target.charAt(state.pos))) state.pos++;
    }

    function handleChar(ch) {

        var item = current();

        if (!item || state.done) return;

        if (!isTypable(ch)) return;

        if (!state.interacted) {

            state.interacted = true;

            el("focusHint").hidden = true;
        }

        var target = item.en;

        var expected = target.charAt(state.pos);

        if (!expected) return;

        if (ch.toLowerCase() === expected.toLowerCase()) {

            state.ok++;

            state.pos++;

            advanceOverPlaced();

            state.wrongAt = -1;

            state.wrongChar = "";

            render();

            paintStats();

            if (state.pos >= target.length) completeSentence();

            return;
        }

        state.bad++;

        state.errors[state.idx] = (state.errors[state.idx] || 0) + 1;

        state.streak = 0;

        state.wrongChar = ch;

        state.wrongAt = state.pos;

        render();

        paintStats();
        paintTags();

        window.setTimeout(function () {

            if (state.wrongAt !== -1) {

                state.wrongAt = -1;

                state.wrongChar = "";

                render();
            }

        }, 620);
    }

    function backspace() {

        if (state.wrongAt !== -1) {

            state.wrongAt = -1;

            state.wrongChar = "";

            render();
        }
    }

    function completeSentence() {

        var item = current();

        state.done = true;

        var clean = !state.errors[state.idx];

        if (clean) {

            state.streak++;

            state.roundStreak++;
        }

        state.roundOk += state.ok;

        state.roundBad += state.bad;

        paintSegments();
        paintTags();

        showDone(item);
    }

    function speakSentence(rate, done) {

        var item = current();

        if (!item) return false;

        return Voice.speak(item.en, rate || 0.92, done);
    }

    /* The two buttons under the sentence: hear the whole sentence once, and
       say it again. Both cancel whatever was playing, so a second press is
       always the start of the sentence, never the middle of the last one. */
    function bindAudioButtons() {

        var play = el("playBtn");

        var replay = el("replayBtn");

        function run(button, rate) {

            if (!Voice.supported) {

                flash(t("noSpeech"));

                return;
            }

            /* Asking to hear the sentence with the sound switched off means
               the learner wants the sound on: turn it on rather than stay
               silent and look broken. */
            if (!state.sound) {

                state.sound = true;

                paintSoundButton();
            }

            play.classList.remove("is-playing");
            replay.classList.remove("is-playing");
            button.classList.add("is-playing");

            var ok = speakSentence(rate, function () {

                play.classList.remove("is-playing");
                replay.classList.remove("is-playing");
            });

            if (!ok) button.classList.remove("is-playing");
        }

        play.addEventListener("click", function () { run(play, 0.92); });

        /* The repeat is a touch slower, which is what a learner needs to
           follow the words the second time. */
        replay.addEventListener("click", function () { run(replay, 0.75); });

        document.addEventListener("visibilitychange", function () {

            if (document.hidden) {

                play.classList.remove("is-playing");
                replay.classList.remove("is-playing");
            }
        });
    }

    function speakWord(index) {

        var item = current();

        if (!item) return;

        var word = item.en.split(" ")[index] || "";

        Voice.speak(word.replace(/[^A-Za-z'’-]/g, ""), 0.85);
    }

    /* ======================================================
       After a sentence: the meaning question
    ====================================================== */

    function highlightKey(sentence, key) {

        var at = sentence.toLowerCase().indexOf(key.toLowerCase());

        if (at < 0) return esc(sentence);

        return esc(sentence.slice(0, at)) +
            '<span class="tp-key">' + esc(sentence.slice(at, at + key.length)) + "</span>" +
            esc(sentence.slice(at + key.length));
    }

    function showDone(item) {

        var card = el("doneCard");

        el("doneTitle").textContent = t("doneTitle");

        el("doneSentence").innerHTML = highlightKey(item.en, item.key);

        el("doneQuestion").textContent = t("question", { w: item.key });

        el("doneFeedback").hidden = true;

        el("nextBtn").disabled = true;

        el("nextBtn").textContent = state.idx === state.round.length - 1 ? t("last") : t("next");

        var options = shuffle(item.opts);

        var host = el("doneOptions");

        host.innerHTML = "";

        options.forEach(function (option) {

            var button = document.createElement("button");

            button.type = "button";

            button.className = "tp-opt";

            button.textContent = option;

            button.addEventListener("click", function () { answer(option, item, button); });

            host.appendChild(button);
        });

        card.hidden = false;

        el("tpInput").blur();

        card.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function answer(option, item, button) {

        if (state.answered) return;

        state.answered = true;

        var right = option === item.keyAr;

        var buttons = el("doneOptions").querySelectorAll(".tp-opt");

        Array.prototype.forEach.call(buttons, function (node) {

            if (node.textContent === item.keyAr) node.classList.add("is-right");

            node.disabled = true;
        });

        if (!right) {

            button.classList.remove("is-right");

            button.classList.add("is-wrong");

            state.streak = 0;

            paintTags();
        }

        var feedback = el("doneFeedback");

        feedback.hidden = false;

        feedback.textContent = right ? t("right") : t("wrong", { a: item.keyAr });

        el("nextBtn").disabled = false;

        el("nextBtn").focus({ preventScroll: true });
    }

    function nextSentence() {

        if (state.idx >= state.round.length - 1) {

            finishRound();

            return;
        }

        state.idx++;

        loadSentence();

        focusInput();
    }

    function finishRound() {

        stopTimer();

        var total = state.roundOk + state.roundBad;

        var acc = total ? Math.round((state.roundOk / total) * 100) : 100;

        var minutes = Math.max(state.elapsed, 1000) / 60000;

        var wpm = Math.round((state.roundOk / 5) / minutes);

        var done = state.round.length - Object.keys(state.skipped).length;

        el("doneCard").hidden = true;

        el("card").hidden = true;

        el("summary").hidden = false;

        el("summaryTitle").textContent = t("roundDone");

        el("sumAcc").textContent = acc + "%";

        el("sumWpm").textContent = String(wpm);

        el("sumTime").textContent = formatTime(state.elapsed);

        el("sumLine").textContent = t("sumLine", {
            n: state.round.length,
            ok: state.roundStreak,
            acc: acc + "%",
            wpm: wpm
        });

        var store = readStore();

        store.done += done;

        store.bestAcc = Math.max(store.bestAcc, acc);

        store.bestWpm = Math.max(store.bestWpm, wpm);

        store.bestStreak = Math.max(store.bestStreak, state.roundStreak);

        writeStore(store);

        paintBest();

        el("summary").scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function skipSentence() {

        var item = current();

        if (!item || state.done) return;

        state.skipped[state.idx] = true;

        state.streak = 0;

        var live = el("live");

        live.textContent = t("skipNote");

        if (state.idx >= state.round.length - 1) {

            finishRound();

            return;
        }

        state.idx++;

        loadSentence();

        focusInput();
    }

    /* ======================================================
       Focus and the phone keyboard
    ====================================================== */

    function focusInput() {

        var input = el("tpInput");

        try {

            input.focus({ preventScroll: true });

        }

        catch (error) { input.focus(); }

        el("focusHint").hidden = true;
    }

    function bindTyping() {

        var input = el("tpInput");

        /* Desktop and Android hardware keyboards: one key, one letter. */
        document.addEventListener("keydown", function (event) {

            if (event.metaKey || event.ctrlKey || event.altKey) return;

            var doneOpen = !el("doneCard").hidden;

            if (event.key === "Enter") {

                /* The Next button takes the focus after an answer, so Enter
                   already opens the next sentence; only step in when it is
                   somewhere else. */
                if (doneOpen && !el("nextBtn").disabled && document.activeElement !== el("nextBtn")) {

                    event.preventDefault();

                    nextSentence();
                }

                return;
            }

            if (event.key === "Backspace") {

                if (doneOpen) return;

                event.preventDefault();

                backspace();

                return;
            }

            if (event.key && event.key.length === 1) {

                if (doneOpen) return;

                /* Space, a comma, a full stop: the sentence places those
                   itself, so the key keeps its normal job on the page. */
                if (!/[A-Za-z0-9'’-]/.test(event.key)) return;

                event.preventDefault();

                handleChar(event.key);

                return;
            }

            /* Anything else (Unidentified from a phone keyboard, arrows,
               function keys) falls through to the input event below. */
        });

        /* The phone keyboard, and any keyboard whose key names are not
           usable: the character arrives in the field, we take it, and
           empty the field again straight away. */
        input.addEventListener("input", function () {

            var value = input.value || "";

            input.value = "";

            if (!value) return;

            if (!el("doneCard").hidden) return;

            for (var i = 0; i < value.length; i++) {

                var ch = value.charAt(i);

                if (ch.charCodeAt(0) > 126) {

                    flash(t("arFlash"));

                    continue;
                }

                handleChar(ch);
            }
        });

        el("stage").addEventListener("pointerdown", function (event) {

            if (!el("doneCard").hidden) return;

            event.preventDefault();

            var word = event.target.closest ? event.target.closest(".tp-word") : null;

            if (word && Voice.supported && state.sound) {

                speakWord(Number(word.getAttribute("data-i")));
            }

            focusInput();
        });

        el("skipBtn").addEventListener("click", skipSentence);

        el("nextBtn").addEventListener("click", nextSentence);

        el("againBtn").addEventListener("click", function () {

            el("card").hidden = false;

            startRound();

            focusInput();
        });

        el("soundBtn").addEventListener("click", function () {

            state.sound = !state.sound;

            if (!state.sound) Voice.stop();

            paintSoundButton();
        });

        el("hintAr").addEventListener("click", function () {

            var item = current();

            if (!item) return;

            var line = el("arLine");

            if (!line.hidden) {

                line.hidden = true;

                return;
            }

            line.textContent = item.ar;

            line.hidden = false;
        });

        el("hintLetter").addEventListener("click", function () {

            var item = current();

            if (!item || state.done) return;

            var target = item.en;

            if (state.pos >= target.length) return;

            state.pos++;

            advanceOverPlaced();

            state.wrongAt = -1;

            state.streak = 0;

            render();
            paintStats();
            paintTags();

            if (state.pos >= target.length) completeSentence();
        });

        el("hintRestart").addEventListener("click", function () {

            loadSentence();

            focusInput();
        });

        document.addEventListener("visibilitychange", function () {

            if (document.hidden) Voice.stop();
        });
    }

    var flashTimer = 0;

    function flash(message) {

        var line = el("instruction");

        line.textContent = message;

        line.style.color = "var(--warning)";

        window.clearTimeout(flashTimer);

        flashTimer = window.setTimeout(function () {

            line.style.color = "";

            line.textContent = t("instruction");
        }, 2200);
    }

    function paintSoundButton() {

        var button = el("soundBtn");

        button.setAttribute("aria-pressed", state.sound ? "true" : "false");

        button.innerHTML = state.sound
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"></path><path d="M17 8.5a4.5 4.5 0 0 1 0 7"></path><path d="M19.5 6a8 8 0 0 1 0 12"></path></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"></path><path d="M17 9l4 6"></path><path d="M21 9l-4 6"></path></svg>';
    }

    /* ======================================================
       The page around the exercise
    ====================================================== */

    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>';

    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z"></path></svg>';

    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="M12 19l-7-7 7-7"></path></svg>';

    function paintThemeButton() {

        var button = el("themeBtn");

        var light = document.body.classList.contains("light");

        button.innerHTML = light ? MOON : SUN;

        button.setAttribute("aria-label", light ? t("themeDark") : t("themeLight"));

        button.setAttribute("title", light ? t("themeDark") : t("themeLight"));
    }

    function paintFilters() {

        var host = el("filters");

        if (!host) return;

        host.innerHTML = "";

        var levels = [
            { id: "B2", label: "B2" },
            { id: "C1", label: "C1" },
            { id: "all", label: t("levelAll") }
        ];

        levels.forEach(function (item) {

            var button = document.createElement("button");

            button.type = "button";

            button.className = "tp-filter";

            button.textContent = item.label;

            button.setAttribute("aria-pressed", state.level === item.id ? "true" : "false");

            button.addEventListener("click", function () {

                state.level = item.id;

                paintFilters();

                restartQuietly();
            });

            host.appendChild(button);
        });

        var topics = [
            { id: "all", label: t("topicAll") },
            { id: "work", label: t("topicWork") },
            { id: "daily", label: t("topicDaily") },
            { id: "study", label: t("topicStudy") }
        ];

        topics.forEach(function (item) {

            var button = document.createElement("button");

            button.type = "button";

            button.className = "tp-filter";

            button.textContent = item.label;

            button.setAttribute("aria-pressed", state.topic === item.id ? "true" : "false");

            button.addEventListener("click", function () {

                state.topic = item.id;

                paintFilters();

                restartQuietly();
            });

            host.appendChild(button);
        });
    }

    function restartQuietly() {

        el("card").hidden = false;

        startRound();
    }

    function paintBest() {

        var store = readStore();

        var box = el("bestBox");

        if (!store.done && !store.bestAcc) {

            box.hidden = true;

            return;
        }

        box.hidden = false;

        el("bestAcc").textContent = store.bestAcc ? store.bestAcc + "%" : "—";

        el("bestWpm").textContent = store.bestWpm ? String(store.bestWpm) : "—";

        el("bestStreak").textContent = store.bestStreak ? String(store.bestStreak) : "—";

        el("bestDone").textContent = store.done ? String(store.done) : "—";
    }

    function paintText() {

        var html = document.documentElement;

        html.lang = state.lang;

        html.dir = state.lang === "ar" ? "rtl" : "ltr";

        document.title = t("title") + " — Consistency English";

        el("pageTitle").textContent = t("title");

        el("brandTag").textContent = t("brandTag");

        el("pageLead").textContent = t("lead");

        el("pageHint").textContent = t("hint");

        el("instruction").textContent = t("instruction");

        el("focusHint").textContent = t("focusHint");

        el("accLabel").textContent = t("acc");

        el("wpmLabel").textContent = t("speed");

        el("timeLabel").textContent = t("time");

        el("playLabel").textContent = t("playSentence");

        el("replayLabel").textContent = t("replay");

        el("playBtn").setAttribute("aria-label", t("playSentence"));

        el("replayBtn").setAttribute("aria-label", t("replay"));

        el("hintAr").textContent = t("hintAr");

        el("hintLetter").textContent = t("hintLetter");

        el("hintRestart").textContent = t("hintRestart");

        el("skipBtn").textContent = t("skip");

        el("nextBtn").textContent = state.idx === state.round.length - 1 && state.round.length ? t("last") : t("next");

        el("howTitle").textContent = t("howTitle");

        el("howList").innerHTML = [t("how1"), t("how2"), t("how3")].map(function (line, index) {

            return "<li><b>" + (index + 1) + "</b><span>" + esc(line) + "</span></li>";
        }).join("");

        el("bestTitle").textContent = t("bestTitle");

        el("bestAccLabel").textContent = t("acc");

        el("bestWpmLabel").textContent = t("speed");

        el("bestStreakLabel").textContent = t("streak");

        el("bestDoneLabel").textContent = t("bestDone");

        el("sumAccLabel").textContent = t("acc");

        el("sumWpmLabel").textContent = t("speed");

        el("sumTimeLabel").textContent = t("time");

        el("againBtn").textContent = t("again");

        el("homeBtn").textContent = t("back");

        el("footerText").textContent = t("footer");

        el("footerBack").textContent = t("back");

        el("langBtn").textContent = t("langBtn");

        el("langBtn").setAttribute("aria-label", state.lang === "ar" ? "Switch to English" : "التبديل للعربية");

        el("backLink").innerHTML = ARROW;

        el("backLink").setAttribute("aria-label", t("back"));

        el("backLink").setAttribute("title", t("back"));

        paintThemeButton();

        paintFilters();

        paintBest();

        paintTags();
    }

    /* ======================================================
       Start
    ====================================================== */

    function bindChrome() {

        el("langBtn").addEventListener("click", function () {

            state.lang = state.lang === "ar" ? "en" : "ar";

            writeLang(state.lang);

            paintText();

            if (current()) {

                paintSentence(current());

                paintSegments();
            }
        });

        el("themeBtn").addEventListener("click", function () {

            var light = !document.body.classList.contains("light");

            document.body.classList.toggle("light", light);

            writeSetting("theme", light ? "light" : "dark");

            paintThemeButton();
        });
    }

    if (readSettings().theme !== "dark") document.body.classList.add("light");

    bindChrome();
    bindAudioButtons();
    bindTyping();
    paintText();
    startRound();

    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {

        el("focusHint").hidden = false;
    }

})();
