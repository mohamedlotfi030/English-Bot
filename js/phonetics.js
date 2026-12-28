/* ==========================================================
   Consistency English
   js/phonetics.js
   The Phonics page: every English letter combination as a card
   with the Arabic sound, the mouth steps, three example words
   and a play button that uses the browser's own voice.

   No audio files: the sound comes from window.speechSynthesis,
   with en-GB preferred and en-US as the fallback, the same
   accents the Grammar and Vocabulary tabs use.

   The page is its own document (like books.html), so it reads
   the theme, the accent and the language straight from the
   settings the app saved, and never depends on js/ui.js.
========================================================== */

"use strict";

(function () {

    /* ======================================================
       Interface text
    ====================================================== */

    var TEXT = {

        en: {

            title: "English phonics: letter combinations",
            seoTitle: "English phonics: letter combinations with Arabic pronunciation",
            brandTag: "Phonics",
            lead: "Every letter combination, the sound it makes, how to say it, and three words to practise it.",
            hint: "The play buttons use the voice built into your browser, so the accent can differ a little from phone to phone.",
            count: "{n} sounds",
            countOne: "1 sound",
            search: "Search a sound or a word",
            all: "All",
            soundLabel: "The sound",
            howLabel: "How to say it",
            wordsLabel: "Easy examples",
            rememberLabel: "Remember",
            hear: "Hear the sound",
            hearWord: "Hear the word",
            noSpeech: "This browser cannot play sounds. You can still read the pronunciation and the steps.",
            empty: "Nothing matches that search. Try a letter like sh, or a word like ship.",
            footer: "© 2026 Consistency English",
            back: "Back to the app",
            langBtn: "ع",
            themeLight: "Switch to the light theme",
            themeDark: "Switch to the dark theme",
            groups: {
                beginnings: { title: "Word beginnings", lead: "Two letters that make one sound at the start of a word." },
                middle: { title: "Middle and end", lead: "Combinations that usually close a word." },
                vowels: { title: "Vowel teams", lead: "Two vowels that work together as one sound." },
                rcontrolled: { title: "Vowels with r", lead: "The letter r changes the vowel in front of it." },
                endings: { title: "Common endings", lead: "Endings you meet in hundreds of words." }
            }

        },

        ar: {

            title: "نطق الحروف الإنجليزية المركبة",
            seoTitle: "نطق الحروف الإنجليزية المركبة بالعربي",
            brandTag: "الصوتيات",
            lead: "كل تركيبة حروف بنطقها، وإزاي تطلع من بقك، وثلاث كلمات تتمرن عليها.",
            hint: "أزرار السماع بتستخدم الصوت الموجود في متصفحك، فالنطق ممكن يختلف شوية من موبايل لموبايل.",
            count: "{n} صوت",
            countOne: "صوت واحد",
            search: "دوّر على صوت أو كلمة",
            all: "الكل",
            soundLabel: "الصوت",
            howLabel: "إزاي تنطقه",
            wordsLabel: "أمثلة سهلة",
            rememberLabel: "تذكّر",
            hear: "اسمع الصوت",
            hearWord: "اسمع الكلمة",
            noSpeech: "المتصفح ده مش بيشغّل الأصوات. تقدر تقرا النطق والخطوات عادي.",
            empty: "مفيش نتيجة للبحث ده. جرّب حروف زي sh، أو كلمة زي ship.",
            footer: "© 2026 Consistency English",
            back: "رجوع للتطبيق",
            langBtn: "EN",
            themeLight: "غيّر للثيم الفاتح",
            themeDark: "غيّر للثيم الغامق",
            groups: {
                beginnings: { title: "بدايات الكلمة", lead: "حرفين بيعملوا صوت واحد في أول الكلمة." },
                middle: { title: "وسط وآخر الكلمة", lead: "تركيبات بتقفل الكلمة غالبًا." },
                vowels: { title: "حروف العلة المزدوجة", lead: "حرفين علة بيتعاونوا على صوت واحد." },
                rcontrolled: { title: "حروف العلة مع r", lead: "الـ r بتغيّر صوت حرف العلة اللي قبلها." },
                endings: { title: "نهايات شائعة", lead: "نهايات هتلاقيها في مئات الكلمات." }
            }

        }

    };

    var GROUP_ORDER = ["beginnings", "middle", "vowels", "rcontrolled", "endings"];

    /* ======================================================
       The sounds
       letters: the two or three letters the card shows
       say:     what the play button sends to the voice
       sound:   the Arabic approximation the learner reads
       ipa:     the English symbol, kept Latin in both languages
       words:   [word, Arabic spelling, meaning, emoji]
    ====================================================== */

    var SOUNDS = [

        { w: "sh", letters: ["s", "h"], group: "beginnings", say: "shuh", sound: "«ش»", ipa: "/ʃ/",
          what: { ar: "الـ sh صوت واحد بس: شين. مش «س» وبعدها «ه».",
                  en: "sh is one sound, /ʃ/, not an s followed by an h." },
          steps: { ar: ["قرّب لسانك من سقف حلقك من غير ما يلمسه.", "ضمّ شفتيك لقدّام شوية.", "اخرج الهوا في صوت «ششش» طويل وناعم."],
                   en: ["Bring your tongue near the roof of your mouth without touching it.", "Push your lips slightly forward.", "Let the air out in a long, soft sh."] },
          remember: { ar: "sh = «ش» واحدة، في أول الكلمة وآخرها.",
                      en: "sh says /ʃ/ wherever it comes: ship, fish." },
          words: [ ["ship", "شيب", "سفينة", "🚢"], ["shoe", "شو", "جزمة", "👟"], ["fish", "فيش", "سمكة", "🐟"] ] },

        { w: "ch", letters: ["c", "h"], group: "beginnings", say: "chuh", sound: "«تش»", ipa: "/tʃ/",
          what: { ar: "الـ ch صوت مركّب: «ت» سريعة وراها «ش». وبعض الكلمات بتنطقها «ك» (school) أو «ش» (chef).",
                  en: "ch is /tʃ/, a quick t plus sh. A few words say /k/ (school) or /ʃ/ (chef)." },
          steps: { ar: ["حطّ طرف لسانك خلف أسنانك العلوية.", "ابدأ بـ«ت» وكمّل فورًا بـ«ش» من غير فاصل.", "اطلق الهوا بقوة خفيفة: «تش»."],
                   en: ["Put the tip of your tongue behind your top teeth.", "Start with t and slide straight into sh.", "Release the air with a light push: /tʃ/."] },
          remember: { ar: "ch ليها أكتر من نطق، فاسمع الكلمة قبل ما تحكم: «تش» / «ك» / «ش».",
                      en: "ch is usually /tʃ/, but check the word: school, chef." },
          words: [ ["chair", "تشير", "كرسي", "🪑"], ["church", "تشيرتش", "كنيسة", "⛪"], ["check", "تشيك", "يتأكد / شيك", "✅"] ] },

        { w: "th", letters: ["t", "h"], group: "beginnings", say: "thuh", sound: "«ث / ذ»", ipa: "/θ/ · /ð/",
          what: { ar: "الـ th ليها صوتين: «ث» من غير اهتزاز (think)، و«ذ» مع اهتزاز (this).",
                  en: "th has two sounds: /θ/ with no vibration (think) and /ð/ with vibration (this)." },
          steps: { ar: ["حطّ طرف لسانك بين أسنانك، خليه باين شوية.", "اخرج الهوا من غير اهتزاز = «ث».", "اخرج الهوا مع اهتزاز في الحلق = «ذ»."],
                   en: ["Rest the tip of your tongue between your teeth.", "Blow air with no vibration: /θ/.", "Blow air with your voice on: /ð/."] },
          remember: { ar: "th = لسانك بين سنانك، والاهتزاز هو اللي يفرّق بين «ث» و«ذ».",
                      en: "th lives between the teeth; the vibration separates /θ/ from /ð/." },
          words: [ ["think", "ثينك", "يفكر", "🤔"], ["this", "ذِس", "ده / هذا", "👉"], ["mouth", "ماوث", "فم", "👄"] ] },

        { w: "wh", letters: ["w", "h"], group: "beginnings", say: "wuh", sound: "«و»", ipa: "/w/",
          what: { ar: "الـ wh بتنطق «و»، والـ h ساكتة في أغلب الكلمات.",
                  en: "wh says /w/. The h is silent in most words." },
          steps: { ar: ["ضمّ شفتيك زي ما هتقول «و».", "اخرج الهوا بصوت «و» منخفض.", "متلفظش الـ h خالص."],
                   en: ["Round your lips as if you were going to say w.", "Let the air out in a low w sound.", "Do not say the h at all."] },
          remember: { ar: "wh = «و» بس، والـ h مش مسموعة.",
                      en: "wh is just /w/; the h is not heard." },
          words: [ ["what", "وات", "إيه", "❓"], ["whale", "ويل", "حوت", "🐋"], ["why", "واي", "ليه", "🤔"] ] },

        { w: "ph", letters: ["p", "h"], group: "beginnings", say: "fuh", sound: "«ف»", ipa: "/f/",
          what: { ar: "الـ ph بتنطق «ف». الـ p بتسيب مكانها للـ h.",
                  en: "ph says /f/: the p steps aside for the h." },
          steps: { ar: ["حطّ أسنانك العلوية على شفتك السفلية.", "اخرج الهوا بينهم من غير صوت.", "ضيف صوت «ف» قصير."],
                   en: ["Put your top teeth on your bottom lip.", "Push air through with no voice.", "Add a short f."] },
          remember: { ar: "ph = «ف»، وغالبًا بتيجي في كلمات من أصل يوناني زي phone.",
                      en: "ph is /f/, mostly in words that came from Greek, like phone." },
          words: [ ["phone", "فون", "تليفون", "📱"], ["photo", "فوتو", "صورة", "📷"], ["graph", "جراف", "رسم بياني", "📈"] ] },

        { w: "kn", letters: ["k", "n"], group: "beginnings", say: "nuh", sound: "«ن»", ipa: "/n/",
          what: { ar: "الـ kn في أول الكلمة بتنطق «ن» بس، والـ k ساكتة.",
                  en: "kn at the start of a word says /n/. The k is silent." },
          steps: { ar: ["ابدأ بصوت «ن» من طرف لسانك خلف الأسنان.", "متلفظش الـ k.", "كمّل الكلمة: knee = ني، know = نو."],
                   en: ["Start with n, tongue tip behind the top teeth.", "Do not say the k.", "Finish the word: knee, know."] },
          remember: { ar: "k قبل n في أول الكلمة ساكتة دايمًا.",
                      en: "k before n at the start is always silent." },
          words: [ ["knee", "ني", "ركبة", "🦵"], ["knife", "نايف", "سكينة", "🔪"], ["know", "نو", "يعرف", "🧠"] ] },

        { w: "wr", letters: ["w", "r"], group: "beginnings", say: "ruh", sound: "«ر»", ipa: "/r/",
          what: { ar: "الـ wr بتنطق «ر»، والـ w ساكتة.",
                  en: "wr says /r/. The w is silent." },
          steps: { ar: ["قرّب طرف لسانك من سقف حلقك من غير لمس.", "لُف اللسان شوية لورا.", "انطق «ر» من غير w."],
                   en: ["Bring your tongue tip close to the roof of your mouth.", "Curl it back a little.", "Say r without any w."] },
          remember: { ar: "w قبل r في أول الكلمة مش بتتنطق: write = رايت.",
                      en: "w before r at the start is silent: write." },
          words: [ ["write", "رايت", "يكتب", "✍️"], ["wrist", "ريست", "معصم", "⌚"], ["wrong", "رونج", "غلط", "❌"] ] },

        { w: "qu", letters: ["q", "u"], group: "beginnings", say: "kwuh", sound: "«كو»", ipa: "/kw/",
          what: { ar: "الـ qu غالبًا «كو»: صوت k وراه w في نَفَس واحد.",
                  en: "qu is usually /kw/: k and w in one breath." },
          steps: { ar: ["ابدأ بـ«ك» من آخر الحلق.", "ضمّ شفتيك فورًا لـ«و».", "وصّلهم في نَفَس واحد: «كو»."],
                   en: ["Start with k from the back of the mouth.", "Round your lips straight into w.", "Keep them in one breath: /kw/."] },
          remember: { ar: "qu = k + w، من غير فاصل بينهم.",
                      en: "qu is k + w with no gap." },
          words: [ ["queen", "كوين", "ملكة", "👑"], ["question", "كويستشن", "سؤال", "❓"], ["quick", "كويك", "سريع", "⚡"] ] },

        { w: "gh", letters: ["g", "h"], group: "beginnings", say: "fuh", sound: "«ف» أو ساكتة", ipa: "/f/ · silent",
          what: { ar: "الـ gh متغيّرة: ساكتة في night، و«ف» في laugh، و«ج» في ghost.",
                  en: "gh changes: silent in night, /f/ in laugh, /g/ in ghost." },
          steps: { ar: ["شوف مكانها في الكلمة الأول.", "لو في الآخر بعد حرف علة، غالبًا ساكتة (night, light).", "في كلمات قليلة تنطق «ف» (laugh, enough)."],
                   en: ["Look at where it sits in the word.", "At the end after a vowel it is usually silent: night, light.", "In a few words it is /f/: laugh, enough."] },
          remember: { ar: "gh غالبًا مش بتتنطق، ولو نطقتها بتكون «ف».",
                      en: "gh is mostly silent; when it speaks, it says /f/." },
          words: [ ["night", "نايت", "ليل", "🌙"], ["laugh", "لاف", "يضحك", "😄"], ["ghost", "جوست", "شبح", "👻"] ] }
,

        { w: "ck", letters: ["c", "k"], group: "middle", say: "uk", sound: "«ك»", ipa: "/k/",
          what: { ar: "الـ ck بتنطق «ك» في آخر الكلمة، وبتيجي بعد حرف علة قصير.",
                  en: "ck says /k/ at the end of a word, after a short vowel." },
          steps: { ar: ["ارفع آخر لسانك لسقف حلقك.", "اطلق صوت «ك» قصير وحاد.", "اقفل الكلمة بيه: back, duck."],
                   en: ["Raise the back of your tongue to the soft palate.", "Release a short, crisp k.", "Close the word with it: back, duck."] },
          remember: { ar: "ck في الآخر = «ك» سريعة، وبتخلّي حرف العلة قصير.",
                      en: "ck closes the word with a short k and keeps the vowel short." },
          words: [ ["duck", "داك", "بطة", "🦆"], ["clock", "كلوك", "ساعة", "⏰"], ["back", "باك", "ضهر / ورا", "🔙"] ] },

        { w: "ng", letters: ["n", "g"], group: "middle", say: "ung", sound: "«نج» غُنّة", ipa: "/ŋ/",
          what: { ar: "الـ ng صوت واحد بيخرج من الأنف، ومفيش g منفصلة بعده.",
                  en: "ng is one sound made through the nose; there is no separate g." },
          steps: { ar: ["ارفع مؤخرة لسانك لسقف حلقك.", "خلّي الهوا يخرج من أنفك.", "اعمل غُنّة: sing = سينج."],
                   en: ["Raise the back of your tongue to the soft palate.", "Let the air come out through your nose.", "Hum it: sing."] },
          remember: { ar: "ng = غُنّة من الأنف، والـ g مش بتنطق لوحدها.",
                      en: "ng hums through the nose; the g is not a separate sound." },
          words: [ ["sing", "سينج", "يغني", "🎤"], ["long", "لونج", "طويل", "📏"], ["ring", "رينج", "خاتم", "💍"] ] },

        { w: "nk", letters: ["n", "k"], group: "middle", say: "unk", sound: "«نك»", ipa: "/ŋk/",
          what: { ar: "الـ nk = غُنّة «ن» وراها «ك» واضحة.",
                  en: "nk is the humming n followed by a clear k." },
          steps: { ar: ["ابدأ بالغُنّة زي ng.", "اقفلها بـ«ك» من آخر الحلق.", "متنساش الـ k: bank مش ban."],
                   en: ["Start with the humming n of ng.", "Close it with k from the back.", "Keep the k: bank, not ban."] },
          remember: { ar: "nk = غُنّة + «ك» واضحة.",
                      en: "nk is a hum plus a clear k." },
          words: [ ["bank", "بانك", "بنك", "🏦"], ["pink", "بينك", "وردي", "🩷"], ["drink", "درينك", "يشرب", "🥤"] ] },

        { w: "tch", letters: ["t", "c", "h"], group: "middle", say: "utch", sound: "«تش»", ipa: "/tʃ/",
          what: { ar: "الـ tch بتنطق «تش» في آخر الكلمة بعد حرف علة قصير، وزي صوت ch بالظبط.",
                  en: "tch says /tʃ/ at the end of a word after a short vowel; it is the same sound as ch." },
          steps: { ar: ["حطّ لسانك خلف أسنانك العلوية.", "انطق «ت» ثم «ش» بسرعة.", "متزوّدش صوت زيادة في الآخر."],
                   en: ["Put your tongue behind your top teeth.", "Say t and then sh, quickly.", "Do not add an extra vowel at the end."] },
          remember: { ar: "tch = «تش» في الآخر، وبيحفظ حرف العلة قصير: watch, catch.",
                      en: "tch ends a word with /tʃ/ and keeps the vowel short: watch, catch." },
          words: [ ["watch", "واتش", "ساعة / يتفرج", "⌚"], ["kitchen", "كيتشن", "مطبخ", "🍳"], ["catch", "كاتش", "يلحق / يمسك", "🧤"] ] },

        { w: "dge", letters: ["d", "g", "e"], group: "middle", say: "uj", sound: "«ج»", ipa: "/dʒ/",
          what: { ar: "الـ dge في آخر الكلمة بتنطق «ج».",
                  en: "dge at the end of a word says /dʒ/." },
          steps: { ar: ["حطّ لسانك خلف أسنانك العلوية.", "انطق «د» ثم «ج» بسرعة.", "الـ d مش بتنطق لوحدها."],
                   en: ["Put your tongue behind your top teeth.", "Say d and then j, quickly.", "The d is not a sound of its own."] },
          remember: { ar: "dge = «ج» في الآخر، زي bridge و judge.",
                      en: "dge closes a word with /dʒ/: bridge, judge." },
          words: [ ["bridge", "بريدج", "كوبري", "🌉"], ["judge", "جادج", "قاضي", "⚖️"], ["fridge", "فريدج", "تلاجة", "🧊"] ] },

        { w: "mb", letters: ["m", "b"], group: "middle", say: "um", sound: "«م»", ipa: "/m/",
          what: { ar: "الـ mb في آخر الكلمة بتنطق «م» بس، والـ b ساكتة.",
                  en: "mb at the end says /m/. The b is silent." },
          steps: { ar: ["ضمّ شفتيك على بعض.", "اخرج صوت «م» من الأنف.", "متلفظش الـ b: comb = كوم."],
                   en: ["Press your lips together.", "Send the m through your nose.", "Do not say the b: comb."] },
          remember: { ar: "b بعد m في آخر الكلمة ساكتة: lamb, climb.",
                      en: "b after m at the end is silent: lamb, climb." },
          words: [ ["lamb", "لام", "خروف", "🐑"], ["comb", "كوم", "مشط", "🪮"], ["climb", "كلايم", "يتسلق", "🧗"] ] }
,

        { w: "ea", letters: ["e", "a"], group: "vowels", say: "ee", sound: "«إي» / «إيه»", ipa: "/iː/ · /e/",
          what: { ar: "الـ ea غالبًا «إي» طويلة (tea)، وأحيانًا «إيه» قصيرة (bread).",
                  en: "ea is usually a long /iː/ (tea), sometimes a short /e/ (bread)." },
          steps: { ar: ["مدّ صوت «إي» لثانية (tea).", "في كلمات قليلة اقصرها لـ«إيه» (bread).", "اسمع الكلمة، لأن مفيش قاعدة ثابتة."],
                   en: ["Hold a long /iː/: tea.", "In a few words shorten it to /e/: bread.", "Listen to the word; there is no fixed rule."] },
          remember: { ar: "ea = «إي» غالبًا، و«إيه» في كلمات قليلة.",
                      en: "ea is mostly /iː/, and /e/ in a few words." },
          words: [ ["eat", "إيت", "ياكل", "🍽️"], ["tea", "تي", "شاي", "🍵"], ["bread", "بريد", "عيش", "🍞"] ] },

        { w: "ee", letters: ["e", "e"], group: "vowels", say: "ee", sound: "«إي» طويلة", ipa: "/iː/",
          what: { ar: "الـ ee دايمًا «إي» طويلة وواضحة.",
                  en: "ee is always a long, clean /iː/." },
          steps: { ar: ["ابتسم شوية وافتح فمك قليلًا.", "مدّ صوت «إي» لثانية.", "ثبّت الصوت من غير ما تقطعه."],
                   en: ["Smile a little and open your mouth slightly.", "Hold /iː/ for a beat.", "Keep it steady, without breaking."] },
          remember: { ar: "ee = «إي» طويلة، وأسهل تركيبة في النطق.",
                      en: "ee is the easiest one: always a long /iː/." },
          words: [ ["tree", "تري", "شجرة", "🌳"], ["green", "جرين", "أخضر", "🟩"], ["sleep", "سليب", "ينام", "😴"] ] },

        { w: "oo", letters: ["o", "o"], group: "vowels", say: "oo", sound: "«أو» طويلة / قصيرة", ipa: "/uː/ · /ʊ/",
          what: { ar: "الـ oo غالبًا «أو» طويلة (food)، وأحيانًا قصيرة (book).",
                  en: "oo is usually a long /uː/ (food), sometimes short (book)." },
          steps: { ar: ["ضمّ شفتيك لقدّام بشكل دائري.", "مدّ «أو» في food و moon.", "قصّرها في book و look."],
                   en: ["Round your lips forward.", "Hold a long /uː/ in food and moon.", "Shorten it in book and look."] },
          remember: { ar: "oo = «أو»، طويلة في الأكل والقمر، قصيرة في الكتاب.",
                      en: "oo is long in food and moon, short in book and look." },
          words: [ ["food", "فوود", "أكل", "🍲"], ["moon", "مون", "قمر", "🌕"], ["book", "بوك", "كتاب", "📖"] ] },

        { w: "ai", letters: ["a", "i"], group: "vowels", say: "ay", sound: "«إيه»", ipa: "/eɪ/",
          what: { ar: "الـ ai بتنطق «إيه»، وبتيجي في وسط الكلمة.",
                  en: "ai says /eɪ/ and sits inside a word." },
          steps: { ar: ["ابدأ بصوت «إيه» قصيرة.", "ارفع نبرتك شوية في آخرها.", "وصّل الصوتين من غير فاصل: رين."],
                   en: ["Start with a short /e/.", "Glide up to /ɪ/ at the end.", "Keep them together: rain."] },
          remember: { ar: "ai في النص، وay في الآخر، ونفس الصوت «إيه».",
                      en: "ai sits inside a word, ay ends it; both say /eɪ/." },
          words: [ ["rain", "رين", "مطر", "🌧️"], ["train", "ترين", "قطر", "🚆"], ["wait", "ويت", "ينتظر", "⏳"] ] },

        { w: "ay", letters: ["a", "y"], group: "vowels", say: "ay", sound: "«إيه»", ipa: "/eɪ/",
          what: { ar: "الـ ay بتنطق «إيه» في آخر الكلمة.",
                  en: "ay says /eɪ/ at the end of a word." },
          steps: { ar: ["انطق «إيه» مع رفع بسيط في الآخر.", "خليها في نهاية الكلمة.", "متضيفش «ي» زيادة: play مش بلايه."],
                   en: ["Say /eɪ/ with a small rise at the end.", "Keep it at the end of the word.", "Do not add an extra y: play, not play-uh."] },
          remember: { ar: "ay في آخر الكلمة = «إيه».",
                      en: "ay at the end says /eɪ/." },
          words: [ ["day", "ديه", "يوم", "📅"], ["play", "بليه", "يلعب", "🎮"], ["say", "سيه", "يقول", "💬"] ] },

        { w: "oa", letters: ["o", "a"], group: "vowels", say: "oh", sound: "«أو»", ipa: "/əʊ/",
          what: { ar: "الـ oa بتنطق «أو» زي حرف o في go.",
                  en: "oa says /əʊ/, the o of go." },
          steps: { ar: ["ضمّ شفتيك بشكل دائري.", "ابدأ بصوت «أو» قصير.", "حرّك الصوت لـ«و» خفيفة في الآخر."],
                   en: ["Round your lips.", "Start with a relaxed /ə/.", "Slide into a light w at the end."] },
          remember: { ar: "oa = «أو» زي boat و coat.",
                      en: "oa is the /əʊ/ of boat and coat." },
          words: [ ["boat", "بوت", "مركب", "⛵"], ["road", "رود", "طريق", "🛣️"], ["coat", "كوت", "جاكت", "🧥"] ] },

        { w: "ow", letters: ["o", "w"], group: "vowels", say: "ow", sound: "«آو» / «أو»", ipa: "/aʊ/ · /əʊ/",
          what: { ar: "الـ ow صوتين: «آو» في cow، و«أو» في snow.",
                  en: "ow has two sounds: /aʊ/ in cow and /əʊ/ in snow." },
          steps: { ar: ["في cow افتح فمك على «آ» وكمّل «و».", "في snow ابدأ بـ«أو» ومدّها.", "لو مش متأكد، اسمع الكلمة الأول."],
                   en: ["In cow, open wide on /a/ and finish with w.", "In snow, start at /ə/ and hold it.", "When in doubt, listen to the word first."] },
          remember: { ar: "ow = «آو» (cow) أو «أو» (snow).",
                      en: "ow is /aʊ/ in cow and /əʊ/ in snow." },
          words: [ ["cow", "كاو", "بقرة", "🐄"], ["now", "ناو", "دلوقتي", "⏰"], ["snow", "سنو", "تلج", "❄️"] ] },

        { w: "ou", letters: ["o", "u"], group: "vowels", say: "ow", sound: "«آو»", ipa: "/aʊ/",
          what: { ar: "الـ ou غالبًا «آو» (house)، وأحيانًا «أو» (you) أو «آ» قصيرة (country).",
                  en: "ou is usually /aʊ/ (house), sometimes /uː/ (you) or /ʌ/ (country)." },
          steps: { ar: ["افتح فمك على «آ».", "كمّل بـ«و» قصيرة.", "اخرجهم في نَفَس واحد: هاوس."],
                   en: ["Open your mouth wide on /a/.", "Finish with a short w.", "Keep them in one breath: house."] },
          remember: { ar: "ou = «آو» في أغلب الكلمات.",
                      en: "ou is /aʊ/ in most words." },
          words: [ ["house", "هاوس", "بيت", "🏠"], ["mouse", "ماوس", "فأر", "🐭"], ["out", "آوت", "برّه", "🚪"] ] }
,

        { w: "oi", letters: ["o", "i"], group: "vowels", say: "oy", sound: "«أوي»", ipa: "/ɔɪ/",
          what: { ar: "الـ oi بتنطق «أوي»، وبتيجي في وسط الكلمة.",
                  en: "oi says /ɔɪ/ and sits inside a word." },
          steps: { ar: ["ابدأ بـ«أو» زي في more.", "حرّك لسانك لـ«ي» فورًا.", "اخرجهم مع بعض: كوين."],
                   en: ["Start with the /ɔː/ of more.", "Slide straight to /ɪ/.", "Keep them together: coin."] },
          remember: { ar: "oi في النص، وoy في الآخر، ونفس الصوت.",
                      en: "oi sits inside a word, oy ends it; same sound." },
          words: [ ["coin", "كوين", "عملة", "🪙"], ["oil", "أويل", "زيت", "🛢️"], ["point", "بوينت", "نقطة", "📍"] ] },

        { w: "oy", letters: ["o", "y"], group: "vowels", say: "oy", sound: "«أوي»", ipa: "/ɔɪ/",
          what: { ar: "الـ oy بتنطق «أوي» في آخر الكلمة.",
                  en: "oy says /ɔɪ/ at the end of a word." },
          steps: { ar: ["ابدأ بـ«أو» قصيرة.", "كمّل بـ«ي» في الآخر.", "ثبّت الصوت في نهاية الكلمة: بوي."],
                   en: ["Start with a short /ɔː/.", "Finish on /ɪ/.", "Hold it at the end: boy."] },
          remember: { ar: "oy في آخر الكلمة = «أوي».",
                      en: "oy at the end says /ɔɪ/." },
          words: [ ["boy", "بوي", "ولد", "👦"], ["toy", "توي", "لعبة", "🧸"], ["enjoy", "إنجوي", "يستمتع", "😊"] ] },

        { w: "au", letters: ["a", "u"], group: "vowels", say: "aw", sound: "«أو» طويلة", ipa: "/ɔː/",
          what: { ar: "الـ au بتنطق «أو» طويلة، زي aw.",
                  en: "au says a long /ɔː/, the same as aw." },
          steps: { ar: ["ضمّ شفتيك بشكل دائري.", "مدّ «أو» لثانية.", "متضيفش صوت «و» زيادة في الآخر."],
                   en: ["Round your lips.", "Hold the /ɔː/ for a beat.", "Do not add an extra w at the end."] },
          remember: { ar: "au = «أو» طويلة، زي autumn.",
                      en: "au is the long /ɔː/ of autumn." },
          words: [ ["autumn", "أوتِم", "خريف", "🍂"], ["sauce", "سوس", "صوص", "🥫"], ["because", "بيكوز", "لأن", "➡️"] ] },

        { w: "aw", letters: ["a", "w"], group: "vowels", say: "aw", sound: "«أو» طويلة", ipa: "/ɔː/",
          what: { ar: "الـ aw بتنطق «أو» طويلة في آخر الكلمة أو قبل حرف ساكن.",
                  en: "aw says a long /ɔː/ at the end of a word or before a consonant." },
          steps: { ar: ["افتح فمك وضمّ شفتيك.", "مدّ «أو» بشكل واضح.", "اقفل الكلمة: سو، درو."],
                   en: ["Open your mouth and round your lips.", "Hold the /ɔː/ clearly.", "Close the word: saw, draw."] },
          remember: { ar: "aw = «أو» طويلة، زي saw و draw.",
                      en: "aw is the long /ɔː/ of saw and draw." },
          words: [ ["saw", "سو", "شاف / منشار", "🪚"], ["draw", "درو", "يرسم", "✏️"], ["straw", "سترو", "شفاطة", "🥤"] ] },

        { w: "ew", letters: ["e", "w"], group: "vowels", say: "yoo", sound: "«يو» / «وو»", ipa: "/juː/ · /uː/",
          what: { ar: "الـ ew غالبًا «يو» (new)، وبعد حروف زي r تنطق «و» (grew).",
                  en: "ew is usually /juː/ (new); after r or l it becomes /uː/ (grew)." },
          steps: { ar: ["ابدأ بصوت «ي» سريع.", "كمّل بـ«و» طويلة.", "بعد r أو l اقصرها لـ«و»: grew, flew."],
                   en: ["Start with a quick y.", "Finish with a long u.", "After r or l, drop the y: grew, flew."] },
          remember: { ar: "ew = «يو» في الأول، و«و» بعد r.",
                      en: "ew keeps its y except after r and l." },
          words: [ ["new", "نيو", "جديد", "✨"], ["few", "فيو", "قليل", "🔢"], ["grew", "جرو", "كبر", "🌱"] ] },

        { w: "ie", letters: ["i", "e"], group: "vowels", say: "eye", sound: "«آي» / «إي»", ipa: "/aɪ/ · /iː/",
          what: { ar: "الـ ie صوتين: «آي» في pie و tie، و«إي» في field.",
                  en: "ie has two sounds: /aɪ/ in pie and tie, /iː/ in field." },
          steps: { ar: ["في pie ابدأ بـ«آ» وكمّل «ي».", "في field مدّ «إي» طويلة.", "اسمع الكلمة قبل ما تنطق."],
                   en: ["In pie, start at /a/ and glide to /ɪ/.", "In field, hold a long /iː/.", "Listen to the word before you say it."] },
          remember: { ar: "ie = «آي» في كلمات قصيرة، و«إي» في كلمات تانية.",
                      en: "ie is /aɪ/ in short words and /iː/ in others." },
          words: [ ["pie", "باي", "فطيرة", "🥧"], ["tie", "تاي", "كرافة / يربط", "👔"], ["field", "فيلد", "حقل", "🌾"] ] },

        { w: "igh", letters: ["i", "g", "h"], group: "vowels", say: "eye", sound: "«آي»", ipa: "/aɪ/",
          what: { ar: "الـ igh بتنطق «آي»، والـ gh ساكتة.",
                  en: "igh says /aɪ/. The gh is silent." },
          steps: { ar: ["ابدأ بـ«آ» مفتوحة.", "كمّل بـ«ي» سريعة.", "متلفظش gh خالص: نايت مش ناي-جت."],
                   en: ["Start with an open /a/.", "Glide quickly to /ɪ/.", "Never say gh: night, not nigh-t."] },
          remember: { ar: "igh = «آي»، والـ gh ساكتة دايمًا.",
                      en: "igh is /aɪ/; the gh never speaks." },
          words: [ ["light", "لايت", "نور", "💡"], ["high", "هاي", "عالي", "⬆️"], ["right", "رايت", "صح / يمين", "✅"] ] }
,

        { w: "ar", letters: ["a", "r"], group: "rcontrolled", say: "ar", sound: "«آر»", ipa: "/ɑː/",
          what: { ar: "الـ ar بتنطق «آ» طويلة، والـ r بتيجي خفيفة في الآخر.",
                  en: "ar is a long /ɑː/, with a soft r after it." },
          steps: { ar: ["افتح فمك على «آ».", "مدّ الصوت شوية.", "لُف لسانك لـr في الآخر: كار."],
                   en: ["Open your mouth on /ɑː/.", "Hold it a moment.", "Curl into a soft r: car."] },
          remember: { ar: "ar = «آر» مفتوحة، زي car.",
                      en: "ar is the open /ɑː/ of car." },
          words: [ ["car", "كار", "عربية", "🚗"], ["star", "ستار", "نجمة", "⭐"], ["park", "بارك", "حديقة / يركن", "🅿️"] ] },

        { w: "er", letters: ["e", "r"], group: "rcontrolled", say: "er", sound: "«ـر» خفيفة", ipa: "/ə/ · /ɜː/",
          what: { ar: "الـ er في الكلمات المشدّدة «إير» (her, term)، وفي آخر الكلمة من غير شد بتخف لصوت «ـر» (water, teacher).",
                  en: "er is /ɜː/ when the syllable is stressed (her, term), and a light /ə/ at the end of an unstressed syllable (water, teacher)." },
          steps: { ar: ["في الكلمة المشدّدة: إير (her).", "في آخر كلمة غير مشدّدة: «ـر» خفيفة (ووتر).", "ارتخي في الصوت، متشدّش."],
                   en: ["Stressed: a full /ɜː/, as in her.", "Unstressed at the end: a light /ə/, as in water.", "Keep it relaxed, never forced."] },
          remember: { ar: "er = «إير» لو المقطع مشدّد، و«ـر» خفيفة لو مش مشدّد.",
                      en: "er is /ɜː/ when stressed and a light /ə/ when it is not." },
          words: [ ["water", "ووتر", "مية", "💧"], ["teacher", "تيتشر", "مدرس", "🧑‍🏫"], ["her", "هير", "هي / ليها", "👩"] ] },

        { w: "ir", letters: ["i", "r"], group: "rcontrolled", say: "er", sound: "«إير»", ipa: "/ɜː/",
          what: { ar: "الـ ir بتنطق «إير»، زي er في her.",
                  en: "ir says /ɜː/, the same vowel as er in her." },
          steps: { ar: ["ابدأ بـ«إي» قصيرة.", "لُف لسانك لـr.", "ثبّت الصوت: بيرد."],
                   en: ["Start with a short /ɪ/ colour.", "Curl into r.", "Hold it steady: bird."] },
          remember: { ar: "ir = «إير»، زي bird و girl.",
                      en: "ir is the /ɜː/ of bird and girl." },
          words: [ ["bird", "بيرد", "طير", "🐦"], ["girl", "جيرل", "بنت", "👧"], ["shirt", "شيرت", "قميص", "👕"] ] },

        { w: "or", letters: ["o", "r"], group: "rcontrolled", say: "or", sound: "«أور»", ipa: "/ɔː/",
          what: { ar: "الـ or بتنطق «أور»، زي more.",
                  en: "or says /ɔː/, the vowel of more." },
          steps: { ar: ["ضمّ شفتيك دائري على «أو».", "كمّل بـr خفيفة.", "مدّ الصوت: هورس."],
                   en: ["Round your lips on /ɔː/.", "Add a soft r.", "Hold it: horse."] },
          remember: { ar: "or = «أور»، زي horse و short.",
                      en: "or is the /ɔː/ of horse and short." },
          words: [ ["horse", "هورس", "حصان", "🐴"], ["fork", "فورك", "شوكة", "🍴"], ["short", "شورت", "قصير", "📏"] ] },

        { w: "ur", letters: ["u", "r"], group: "rcontrolled", say: "er", sound: "«إير»", ipa: "/ɜː/",
          what: { ar: "الـ ur بتنطق «إير»، نفس صوت ir و er في her.",
                  en: "ur says /ɜː/, the same as ir and er in her." },
          steps: { ar: ["ابدأ بـ«إي» قصيرة.", "كمّل بـr من غير ما تشد.", "ثبّت الصوت: تيرن."],
                   en: ["Start with a short /ɪ/ colour.", "Add r without pushing.", "Hold it: turn."] },
          remember: { ar: "ur = «إير»، زي turn و nurse.",
                      en: "ur is the /ɜː/ of turn and nurse." },
          words: [ ["turn", "تيرن", "يلف", "🔄"], ["nurse", "نيرس", "ممرضة", "👩‍⚕️"], ["purple", "بيربل", "بنفسجي", "🟣"] ] }
,

        { w: "st", letters: ["s", "t"], group: "endings", say: "ust", sound: "«ست»", ipa: "/st/",
          what: { ar: "الـ st في آخر الكلمة = «س» وراها «ت» سريعة، من غير حرف علة بينهم.",
                  en: "st at the end is s followed by a quick t, with no vowel in between." },
          steps: { ar: ["انطق «س» من بين أسنانك.", "اقفلها بـ«ت» فورًا.", "متضيفش «إ» بينهم: بيست مش بيستِه."],
                   en: ["Say s through your teeth.", "Close with t straight away.", "No vowel between them: best."] },
          remember: { ar: "st في الآخر = «ست» من غير فاصل.",
                      en: "st closes a word in one breath." },
          words: [ ["best", "بيست", "أفضل", "🥇"], ["fast", "فاست", "سريع", "🏃"], ["list", "ليست", "قائمة", "📋"] ] },

        { w: "nd", letters: ["n", "d"], group: "endings", say: "und", sound: "«ند»", ipa: "/nd/",
          what: { ar: "الـ nd في آخر الكلمة = «ن» وراها «د» سريعة.",
                  en: "nd at the end is n followed by a quick d." },
          steps: { ar: ["انطق «ن» من طرف لسانك.", "ضيف «د» فورًا وراها.", "اقفل الكلمة: هاند."],
                   en: ["Say n with your tongue tip.", "Add d straight after.", "Close the word: hand."] },
          remember: { ar: "nd في الآخر = «ند» في نَفَس واحد.",
                      en: "nd finishes the word in one breath." },
          words: [ ["hand", "هاند", "إيد", "✋"], ["sand", "ساند", "رمل", "🏖️"], ["band", "باند", "فرقة موسيقية", "🎸"] ] },

        { w: "nt", letters: ["n", "t"], group: "endings", say: "unt", sound: "«نت»", ipa: "/nt/",
          what: { ar: "الـ nt = «ن» وراها «ت» واضحة.",
                  en: "nt is n followed by a clear t." },
          steps: { ar: ["ابدأ بـ«ن».", "اقفل بـ«ت» سريعة.", "متنساش الـ t: أنت مش أن."],
                   en: ["Start with n.", "Close with a quick t.", "Keep the t: ant, not an."] },
          remember: { ar: "nt في الآخر = «نت» واضحة.",
                      en: "nt ends with a clear t." },
          words: [ ["ant", "أنت", "نملة", "🐜"], ["tent", "تنت", "خيمة", "⛺"], ["plant", "بلانت", "نبات", "🪴"] ] },

        { w: "mp", letters: ["m", "p"], group: "endings", say: "ump", sound: "«مب»", ipa: "/mp/",
          what: { ar: "الـ mp = «م» وراها «ب».",
                  en: "mp is m followed by p." },
          steps: { ar: ["ضمّ شفتيك على «م».", "افتحهم على «ب» فورًا.", "اقفل الكلمة: جامب."],
                   en: ["Close your lips on m.", "Open them into p at once.", "Close the word: jump."] },
          remember: { ar: "mp = «مب» على بعض.",
                      en: "mp keeps the m and the p together." },
          words: [ ["jump", "جامب", "ينط", "🤸"], ["lamp", "لامب", "لمبة", "💡"], ["camp", "كامب", "مخيم", "🏕️"] ] },

        { w: "sk", letters: ["s", "k"], group: "endings", say: "usk", sound: "«سك»", ipa: "/sk/",
          what: { ar: "الـ sk = «س» وراها «ك».",
                  en: "sk is s followed by k." },
          steps: { ar: ["انطق «س» من بين أسنانك.", "ارفع مؤخرة لسانك لـ«ك».", "اقفل الكلمة: ديسك."],
                   en: ["Say s through your teeth.", "Raise the back of your tongue for k.", "Close the word: desk."] },
          remember: { ar: "sk = «سك» من غير حرف علة بينهم.",
                      en: "sk runs together with no vowel." },
          words: [ ["desk", "ديسك", "مكتب", "🖥️"], ["mask", "ماسك", "كمامة / قناع", "🎭"], ["ask", "أسك", "يسأل", "🙋"] ] },

        { w: "ld", letters: ["l", "d"], group: "endings", say: "uld", sound: "«لد»", ipa: "/ld/",
          what: { ar: "الـ ld = «ل» وراها «د».",
                  en: "ld is l followed by d." },
          steps: { ar: ["ارفع طرف لسانك لسقف فمك لـ«ل».", "كمّل بـ«د» فورًا.", "ثبّت الصوت: كولد."],
                   en: ["Put your tongue tip on the ridge for l.", "Slide straight into d.", "Hold it: cold."] },
          remember: { ar: "ld = «لد» في آخر الكلمة.",
                      en: "ld closes the word cleanly." },
          words: [ ["cold", "كولد", "برد", "🥶"], ["gold", "جولد", "دهب", "🥇"], ["child", "تشايلد", "طفل", "🧒"] ] },

        { w: "lf", letters: ["l", "f"], group: "endings", say: "ulf", sound: "«لف»", ipa: "/lf/",
          what: { ar: "الـ lf = «ل» وراها «ف».",
                  en: "lf is l followed by f." },
          steps: { ar: ["انطق «ل» ولسانك في سقف فمك.", "حطّ أسنانك على شفتك لـ«ف».", "اقفل الكلمة: هاف."],
                   en: ["Say l with your tongue up.", "Put your teeth on your lip for f.", "Close the word: half."] },
          remember: { ar: "lf = «لف»، زي half و shelf.",
                      en: "lf is the /lf/ of half and shelf." },
          words: [ ["half", "هاف", "نص", "½"], ["self", "سيلف", "نفس / ذات", "🪞"], ["shelf", "شيلف", "رف", "🗄️"] ] },

        { w: "lk", letters: ["l", "k"], group: "endings", say: "ulk", sound: "«لك»", ipa: "/lk/",
          what: { ar: "الـ lk = «ل» وراها «ك» (milk). لكن في talk و walk الـ l ساكتة.",
                  en: "lk is l followed by k (milk), but in talk and walk the l is silent." },
          steps: { ar: ["ابدأ بـ«ل» واضحة.", "اقفلها بـ«ك» من آخر الحلق.", "خد بالك: talk و walk الـ l فيهم ساكتة."],
                   en: ["Start with a clear l.", "Close with k from the back.", "Watch out: talk and walk drop the l."] },
          remember: { ar: "lk = «لك»، إلا في talk و walk الـ l ساكتة.",
                      en: "lk keeps the l, except in talk and walk." },
          words: [ ["milk", "ميلك", "لبن", "🥛"], ["silk", "سيلك", "حرير", "🧵"], ["talk", "توك", "يتكلم", "🗣️"] ] },

        { w: "ft", letters: ["f", "t"], group: "endings", say: "uft", sound: "«فت»", ipa: "/ft/",
          what: { ar: "الـ ft = «ف» وراها «ت».",
                  en: "ft is f followed by t." },
          steps: { ar: ["حطّ أسنانك على شفتك لـ«ف».", "اقفل بـ«ت» فورًا.", "ثبّت: ليفت."],
                   en: ["Put your teeth on your lip for f.", "Close with t at once.", "Hold it: left."] },
          remember: { ar: "ft = «فت» في الآخر.",
                      en: "ft closes the word." },
          words: [ ["left", "ليفت", "شمال", "⬅️"], ["gift", "جيفت", "هدية", "🎁"], ["soft", "سوفت", "ناعم", "🧸"] ] }
,

        { w: "ct", letters: ["c", "t"], group: "endings", say: "uct", sound: "«كت»", ipa: "/kt/",
          what: { ar: "الـ ct = «ك» وراها «ت»، من غير «إ» بينهم.",
                  en: "ct is k followed by t, with no vowel in between." },
          steps: { ar: ["ارفع مؤخرة لسانك لـ«ك».", "اقفل بـ«ت» سريعة.", "متضيفش «إ»: أكت مش أكِت."],
                   en: ["Raise the back of your tongue for k.", "Close with a quick t.", "No extra vowel: act."] },
          remember: { ar: "ct = «كت» من غير فاصل.",
                      en: "ct runs together." },
          words: [ ["act", "أكت", "يتصرف / يمثل", "🎭"], ["fact", "فاكت", "حقيقة", "📌"], ["doctor", "دكتور", "طبيب", "🩺"] ] },

        { w: "pt", letters: ["p", "t"], group: "endings", say: "upt", sound: "«بت»", ipa: "/pt/",
          what: { ar: "الـ pt = «ب» وراها «ت».",
                  en: "pt is p followed by t." },
          steps: { ar: ["ضمّ شفتيك على «ب».", "افتحهم على «ت».", "ثبّت: كيبت."],
                   en: ["Close your lips on p.", "Open into t.", "Hold it: kept."] },
          remember: { ar: "pt = «بت» في الآخر.",
                      en: "pt closes the word." },
          words: [ ["kept", "كيبت", "حافظ على", "🗝️"], ["slept", "سليبت", "نام", "😴"], ["script", "سكريبت", "نص / سكربت", "📜"] ] },

        { w: "rd", letters: ["r", "d"], group: "endings", say: "ard", sound: "«رد»", ipa: "/rd/",
          what: { ar: "الـ rd = «ر» وراها «د».",
                  en: "rd is r followed by d." },
          steps: { ar: ["لُف لسانك لـ«ر».", "كمّل بـ«د» فورًا.", "ثبّت: كارد."],
                   en: ["Curl your tongue for r.", "Slide into d.", "Hold it: card."] },
          remember: { ar: "rd = «رد» في آخر الكلمة.",
                      en: "rd closes the word." },
          words: [ ["card", "كارد", "كارت", "🎴"], ["hard", "هارد", "صعب / صلب", "🧱"], ["word", "وورد", "كلمة", "🔤"] ] },

        { w: "rk", letters: ["r", "k"], group: "endings", say: "ark", sound: "«رك»", ipa: "/rk/",
          what: { ar: "الـ rk = «ر» وراها «ك».",
                  en: "rk is r followed by k." },
          steps: { ar: ["ابدأ بـ«ر» من غير ما تشد.", "اقفل بـ«ك» من آخر الحلق.", "ثبّت: وورك."],
                   en: ["Start with a relaxed r.", "Close with k from the back.", "Hold it: work."] },
          remember: { ar: "rk = «رك»، زي work و dark.",
                      en: "rk is the /rk/ of work and dark." },
          words: [ ["work", "وورك", "شغل", "💼"], ["dark", "دارك", "ضلمة", "🌑"], ["mark", "مارك", "علامة", "✅"] ] },

        { w: "rm", letters: ["r", "m"], group: "endings", say: "arm", sound: "«رم»", ipa: "/rm/",
          what: { ar: "الـ rm = «ر» وراها «م».",
                  en: "rm is r followed by m." },
          steps: { ar: ["ابدأ بـ«ر».", "ضمّ شفتيك على «م».", "ثبّت: آرم."],
                   en: ["Start with r.", "Close your lips on m.", "Hold it: arm."] },
          remember: { ar: "rm = «رم» على بعض.",
                      en: "rm keeps both sounds." },
          words: [ ["arm", "آرم", "دراع", "💪"], ["farm", "فارم", "مزرعة", "🚜"], ["warm", "وورم", "دافي", "🌡️"] ] },

        { w: "rn", letters: ["r", "n"], group: "endings", say: "urn", sound: "«رن»", ipa: "/rn/",
          what: { ar: "الـ rn = «ر» وراها «ن».",
                  en: "rn is r followed by n." },
          steps: { ar: ["ابدأ بـ«ر».", "كمّل بـ«ن» من طرف لسانك.", "ثبّت: بورن."],
                   en: ["Start with r.", "Finish with n at the tongue tip.", "Hold it: born."] },
          remember: { ar: "rn = «رن» في الآخر.",
                      en: "rn closes the word." },
          words: [ ["born", "بورن", "مولود", "👶"], ["corn", "كورن", "ذرة", "🌽"], ["learn", "ليرن", "يتعلم", "📚"] ] },

        { w: "rt", letters: ["r", "t"], group: "endings", say: "art", sound: "«رت»", ipa: "/rt/",
          what: { ar: "الـ rt = «ر» وراها «ت».",
                  en: "rt is r followed by t." },
          steps: { ar: ["ابدأ بـ«ر».", "اقفل بـ«ت» سريعة.", "ثبّت: آرت."],
                   en: ["Start with r.", "Close with a quick t.", "Hold it: art."] },
          remember: { ar: "rt = «رت»، زي art و heart.",
                      en: "rt is the /rt/ of art and heart." },
          words: [ ["art", "آرت", "فن", "🎨"], ["heart", "هارت", "قلب", "❤️"], ["start", "ستارت", "يبدأ", "🏁"] ] },

        { w: "sp", letters: ["s", "p"], group: "endings", say: "usp", sound: "«سب»", ipa: "/sp/",
          what: { ar: "الـ sp = «س» وراها «ب».",
                  en: "sp is s followed by p." },
          steps: { ar: ["انطق «س» من بين أسنانك.", "ضمّ شفتيك على «ب» فورًا.", "ثبّت: سبيل."],
                   en: ["Say s through your teeth.", "Close your lips on p at once.", "Hold it: spell."] },
          remember: { ar: "sp = «سب» من غير فاصل.",
                      en: "sp runs together." },
          words: [ ["spell", "سبيل", "يتهجى", "🔤"], ["spoon", "سبون", "معلقة", "🥄"], ["sport", "سبورت", "رياضة", "⚽"] ] },

        { w: "lt", letters: ["l", "t"], group: "endings", say: "ult", sound: "«لت»", ipa: "/lt/",
          what: { ar: "الـ lt = «ل» وراها «ت».",
                  en: "lt is l followed by t." },
          steps: { ar: ["ارفع طرف لسانك لسقف فمك لـ«ل».", "اقفل بـ«ت» فورًا.", "ثبّت: بيلت."],
                   en: ["Put your tongue tip up for l.", "Close with t at once.", "Hold it: belt."] },
          remember: { ar: "lt = «لت» في آخر الكلمة.",
                      en: "lt closes the word." },
          words: [ ["belt", "بيلت", "حزام", "🥋"], ["salt", "سولت", "ملح", "🧂"], ["melt", "ميلت", "يدوب", "🫠"] ] }

    ];

    /* ======================================================
       Speech: the browser's own voice, no audio files
    ====================================================== */

    var Voice = (function () {

        var supported = ("speechSynthesis" in window) && (typeof window.SpeechSynthesisUtterance === "function");

        var voices = [];

        var chosen = null;

        var active = null;

        function refresh() {

            if (!supported) return;

            voices = window.speechSynthesis.getVoices() || [];

            chosen = pick();
        }

        /* en-GB first, then en-US, then any English voice. */
        function pick() {

            var order = ["en-gb", "en-us"];

            for (var i = 0; i < order.length; i += 1) {

                for (var j = 0; j < voices.length; j += 1) {

                    var lang = String(voices[j].lang || "").replace("_", "-").toLowerCase();

                    if (lang === order[i]) return voices[j];
                }
            }

            for (var k = 0; k < voices.length; k += 1) {

                if (/^en/i.test(String(voices[k].lang || ""))) return voices[k];
            }

            return null;
        }

        if (supported) {

            refresh();

            window.speechSynthesis.onvoiceschanged = refresh;
        }

        function mark(button, on) {

            if (active && active !== button) active.classList.remove("is-speaking");

            active = on ? button : (active === button ? null : active);

            if (button) button.classList.toggle("is-speaking", !!on);
        }

        function stop() {

            if (!supported) return;

            try { window.speechSynthesis.cancel(); } catch (error) { /* nothing to stop */ }

            mark(active, false);
        }

        function speak(text, rate, button) {

            if (!supported || !text) return false;

            stop();

            var utterance = new SpeechSynthesisUtterance(text);

            utterance.lang = chosen ? chosen.lang : "en-GB";

            utterance.rate = rate || 1;

            utterance.pitch = 1;

            utterance.volume = 1;

            if (chosen) {

                try { utterance.voice = chosen; } catch (error) { /* the lang still picks a voice */ }
            }

            utterance.onend = function () { mark(button, false); };

            utterance.onerror = function () { mark(button, false); };

            mark(button, true);

            window.speechSynthesis.speak(utterance);

            return true;
        }

        return { supported: supported, speak: speak, stop: stop };

    })();

    /* ======================================================
       Settings the app already saved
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

    var state = { lang: readLang(), group: "all", query: "" };

    function t(key) {

        return TEXT[state.lang][key];
    }

    /* ======================================================
       Small helpers
    ====================================================== */

    var SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"></path><path d="M17 8.5a4.5 4.5 0 0 1 0 7"></path><path d="M19.5 6a8 8 0 0 1 0 12"></path></svg>';

    var SMALL_SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"></path><path d="M17 8.5a4.5 4.5 0 0 1 0 7"></path></svg>';

    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>';

    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z"></path></svg>';

    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="M12 19l-7-7 7-7"></path></svg>';

    function el(id) { return document.getElementById(id); }

    function matches(item, query) {

        if (!query) return true;

        var hay = [item.w, item.letters.join(""), item.sound, item.ipa, item.remember.ar, item.remember.en];

        item.words.forEach(function (word) { hay = hay.concat(word.slice(0, 3)); });

        return hay.join(" ").toLowerCase().indexOf(query) > -1;
    }

    /* ======================================================
       Drawing the page
    ====================================================== */

    function cardHtml(item) {

        var words = item.words.map(function (word) {

            var icon = Voice.supported
                ? '<span class="ph-say" aria-hidden="true">' + SMALL_SPEAKER + "</span>"
                : "";

            var body = icon +
                '<span class="ph-emoji" aria-hidden="true">' + word[3] + "</span>" +
                '<span class="ph-w" dir="ltr">' + word[0] + "</span>" +
                '<span class="ph-m">' + word[1] + " · " + word[2] + "</span>";

            // The whole tile is the button: on a phone the thumb lands on the
            // word, not on a 24px circle. The small speaker stays as the sign
            // that the tile speaks.
            if (!Voice.supported) return '<div class="ph-word">' + body + "</div>";

            return '<button class="ph-word" type="button" data-word="' + word[0] + '"' +
                ' aria-label="' + t("hearWord") + " " + word[0] + '">' + body + "</button>";
        }).join("");

        var hear = Voice.supported
            ? '<button class="ph-hear" type="button" data-speak="' + item.say + '"' +
              ' aria-label="' + t("hear") + " " + item.w + '">' + SPEAKER +
              "<span>" + t("hear") + "</span></button>"
            : "";

        var steps = item.steps[state.lang].map(function (step, index) {

            return '<li><span class="ph-n">' + (index + 1) + "</span><span>" + step + "</span></li>";

        }).join("");

        return '<article class="ph-card" id="sound-' + item.w + '">' +
            '<div class="ph-combo" lang="en" dir="ltr">' + item.w + "</div>" +
            '<div class="ph-letters">' + item.letters.map(function (letter) {
                return '<span class="ph-letter">' + letter + "</span>";
            }).join("") + "</div>" +
            '<p class="ph-sound"><b>' + item.sound + "</b>" +
            '<span class="ph-ipa" dir="ltr">' + item.ipa + "</span></p>" +
            hear +
            '<div class="ph-block"><h3>' + t("soundLabel") + "</h3><p>" + item.what[state.lang] + "</p></div>" +
            '<div class="ph-block"><h3>' + t("howLabel") + '</h3><ol class="ph-steps">' + steps + "</ol></div>" +
            '<div class="ph-block"><h3>' + t("wordsLabel") + '</h3><div class="ph-words">' + words + "</div></div>" +
            '<p class="ph-remember"><strong>★ ' + t("rememberLabel") + ":</strong> <span>" +
            item.remember[state.lang] + "</span></p>" +
            "</article>";
    }

    function visibleItems() {

        var query = state.query.trim().toLowerCase();

        return SOUNDS.filter(function (item) {

            if (state.group !== "all" && item.group !== state.group) return false;

            return matches(item, query);
        });
    }

    function paint() {

        var root = document.documentElement;

        root.lang = state.lang;

        root.dir = state.lang === "ar" ? "rtl" : "ltr";

        document.body.classList.toggle("lang-ar", state.lang === "ar");

        document.title = t("seoTitle") + " — Consistency English";

        el("brandTag").textContent = t("brandTag");

        el("pageTitle").textContent = t("title");

        el("pageLead").textContent = t("lead");

        el("pageHint").textContent = t("hint");

        var search = el("search");

        search.placeholder = t("search");

        search.setAttribute("aria-label", t("search"));

        var back = el("backLink");

        back.innerHTML = ARROW;

        back.setAttribute("aria-label", t("back"));

        back.title = t("back");

        el("footerBack").textContent = t("back");

        el("footerText").textContent = t("footer");

        el("langBtn").textContent = t("langBtn");

        el("langBtn").setAttribute("aria-label", state.lang === "ar" ? "Switch to English" : "التبديل للعربية");

        var noSpeech = el("noSpeech");

        noSpeech.textContent = t("noSpeech");

        noSpeech.hidden = Voice.supported;

        el("empty").textContent = t("empty");

        paintThemeButton();

        paintFilters();

        paintGroups();
    }

    function paintThemeButton() {

        var button = el("themeBtn");

        var light = document.body.classList.contains("light");

        button.innerHTML = light ? MOON : SUN;

        button.title = light ? t("themeDark") : t("themeLight");

        button.setAttribute("aria-label", button.title);
    }

    function paintFilters() {

        var box = el("filters");

        var chips = ['<button class="ph-filter' + (state.group === "all" ? " active" : "") +
            '" type="button" data-group="all">' + t("all") + " (" + SOUNDS.length + ")</button>"];

        GROUP_ORDER.forEach(function (group) {

            var total = SOUNDS.filter(function (item) { return item.group === group; }).length;

            chips.push('<button class="ph-filter' + (state.group === group ? " active" : "") +
                '" type="button" data-group="' + group + '">' +
                TEXT[state.lang].groups[group].title + " (" + total + ")</button>");
        });

        box.innerHTML = chips.join("");
    }

    function paintGroups() {

        var items = visibleItems();

        el("pageCount").textContent = items.length === 1
            ? t("countOne")
            : t("count").replace("{n}", items.length);

        el("empty").hidden = items.length > 0;

        el("groups").innerHTML = GROUP_ORDER.map(function (group) {

            var inGroup = items.filter(function (item) { return item.group === group; });

            if (!inGroup.length) return "";

            return '<section class="ph-group">' +
                "<h2>" + TEXT[state.lang].groups[group].title +
                ' <span class="ph-group-count">' + inGroup.length + "</span></h2>" +
                '<p class="ph-group-lead">' + TEXT[state.lang].groups[group].lead + "</p>" +
                '<div class="ph-grid">' + inGroup.map(cardHtml).join("") + "</div>" +
                "</section>";
        }).join("");
    }

    /* ======================================================
       Events
    ====================================================== */

    function bind() {

        el("search").addEventListener("input", function (event) {

            state.query = event.target.value || "";

            paintGroups();
        });

        el("filters").addEventListener("click", function (event) {

            var chip = event.target.closest(".ph-filter");

            if (!chip) return;

            state.group = chip.getAttribute("data-group");

            paintFilters();

            paintGroups();
        });

        el("groups").addEventListener("click", function (event) {

            var sayWord = event.target.closest(".ph-word");

            if (sayWord && sayWord.getAttribute("data-word")) {

                Voice.speak(sayWord.getAttribute("data-word"), 0.95, sayWord);

                return;
            }

            var hear = event.target.closest(".ph-hear");

            if (hear) {

                Voice.speak(hear.getAttribute("data-speak"), 0.85, hear);
            }
        });

        el("langBtn").addEventListener("click", function () {

            state.lang = state.lang === "ar" ? "en" : "ar";

            writeLang(state.lang);

            paint();
        });

        /* The new theme is revealed inside a circle that grows from the
           toggle button until it covers the screen (View Transitions). */
        function wipeTheme(origin, apply) {

            var reduce = false;

            try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

            if (reduce || typeof document.startViewTransition !== "function") return false;

            if (!origin || typeof origin.getBoundingClientRect !== "function") return false;

            var rect = origin.getBoundingClientRect();

            if (!rect.width && !rect.height) return false;

            var cx = rect.left + rect.width / 2;

            var cy = rect.top + rect.height / 2;

            var w = window.innerWidth;

            var h = window.innerHeight;

            var radius = Math.ceil(Math.sqrt(Math.pow(Math.max(cx, w - cx), 2) + Math.pow(Math.max(cy, h - cy), 2)));

            var transition;

            try { transition = document.startViewTransition(apply); } catch (e) { return false; }

            transition.ready.then(function () {

                document.documentElement.animate(

                    { clipPath: ["circle(0px at " + cx + "px " + cy + "px)", "circle(" + radius + "px at " + cx + "px " + cy + "px)"] },

                    { duration: 850, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }

                );

            }).catch(function () {});

            return true;
        }

        el("themeBtn").addEventListener("click", function (event) {

            var light = !document.body.classList.contains("light");

            var apply = function () {

                document.body.classList.toggle("light", light);

                writeSetting("theme", light ? "light" : "dark");

                paintThemeButton();
            };

            if (!wipeTheme(event.currentTarget || el("themeBtn"), apply)) apply();
        });

        document.addEventListener("visibilitychange", function () {

            if (document.hidden) Voice.stop();
        });
    }

    /* ======================================================
       Start
    ====================================================== */

    if (readSettings().theme === "light") document.body.classList.add("light");

    bind();

    paint();

})();
