/* ==========================================================
   Consistency English
   js/vocab-words.js
   The word list for the Words in Pictures page (vocab.html).

   Every entry is one picture plus its two forms:
     w   the English word            p   the plural
     ar  the Arabic meaning          pa  the Arabic plural
     e   the picture, an emoji       svg the picture, a key in js/vocab-art.js
     lv  1 = A1, 2 = A2, 3 = B1
     unc the word has no plural (water, rice, hair)
   A word has an emoji, an SVG, or both: the SVG wins when it is set,
   because it is drawn for the exact meaning the theme needs.

   Adding a theme is one more object in this array; adding a word is
   one more line in a theme's words array.
========================================================== */

"use strict";

window.VOCAB_THEMES = window.VOCAB_THEMES || [];

window.VOCAB_THEMES.push.apply(window.VOCAB_THEMES, [

        {
            id: "animals", icon: "🐾", title: { en: "Animals", ar: "الحيوانات" },
            words: [
                { w: "cat", p: "cats", ar: "قطة", pa: "قطط", e: "🐱", lv: 1 },
                { w: "dog", p: "dogs", ar: "كلب", pa: "كلاب", e: "🐶", lv: 1 },
                { w: "bird", p: "birds", ar: "طائر", pa: "طيور", e: "🐦", lv: 1 },
                { w: "fish", p: "fish", ar: "سمكة", pa: "أسماك", e: "🐟", lv: 1 },
                { w: "horse", p: "horses", ar: "حصان", pa: "خيول", e: "🐴", lv: 2 },
                { w: "cow", p: "cows", ar: "بقرة", pa: "أبقار", e: "🐄", lv: 1 },
                { w: "sheep", p: "sheep", ar: "خروف", pa: "خراف", e: "🐑", lv: 2 },
                { w: "goat", p: "goats", ar: "ماعز", pa: "ماعز", e: "🐐", lv: 2 },
                { w: "rabbit", p: "rabbits", ar: "أرنب", pa: "أرانب", e: "🐰", lv: 1 },
                { w: "lion", p: "lions", ar: "أسد", pa: "أسود", e: "🦁", lv: 1 },
                { w: "elephant", p: "elephants", ar: "فيل", pa: "فيلة", e: "🐘", lv: 1 },
                { w: "monkey", p: "monkeys", ar: "قرد", pa: "قرود", e: "🐒", lv: 2 },
                { w: "mouse", p: "mice", ar: "فأر", pa: "فئران", e: "🐭", lv: 2 },
                { w: "duck", p: "ducks", ar: "بطة", pa: "بط", e: "🦆", lv: 1 },
                { w: "chicken", p: "chickens", ar: "فرخة", pa: "فراخ", e: "🐔", lv: 1 },
                { w: "snake", p: "snakes", ar: "تعبان", pa: "تعابين", e: "🐍", lv: 2 },
                { w: "frog", p: "frogs", ar: "ضفدع", pa: "ضفادع", e: "🐸", lv: 2 },
                { w: "bee", p: "bees", ar: "نحلة", pa: "نحل", e: "🐝", lv: 2 },
                { w: "butterfly", p: "butterflies", ar: "فراشة", pa: "فراشات", e: "🦋", lv: 3 },
                { w: "camel", p: "camels", ar: "جمل", pa: "جمال", e: "🐪", lv: 2 }
            ]
        },

        {
            id: "home", icon: "🏠", title: { en: "Home", ar: "البيت" },
            words: [
                { w: "house", p: "houses", ar: "بيت", pa: "بيوت", e: "🏠", lv: 1 },
                { w: "door", p: "doors", ar: "باب", pa: "أبواب", e: "🚪", lv: 1 },
                { w: "window", p: "windows", ar: "شباك", pa: "شبابيك", e: "🪟", lv: 1 },
                { w: "bed", p: "beds", ar: "سرير", pa: "أسرّة", e: "🛏️", lv: 1 },
                { w: "sofa", p: "sofas", ar: "كنبة", pa: "كنبات", e: "🛋️", lv: 2 },
                { w: "chair", p: "chairs", ar: "كرسي", pa: "كراسي", e: "🪑", lv: 1 },
                { w: "lamp", p: "lamps", ar: "لمبة", pa: "لمبات", e: "💡", lv: 2 },
                { w: "television", p: "televisions", ar: "تليفزيون", pa: "تليفزيونات", e: "📺", lv: 1 },
                { w: "mirror", p: "mirrors", ar: "مراية", pa: "مرايات", e: "🪞", lv: 2 },
                { w: "clock", p: "clocks", ar: "ساعة حيطة", pa: "ساعات", e: "🕐", lv: 1 },
                { w: "key", p: "keys", ar: "مفتاح", pa: "مفاتيح", e: "🔑", lv: 1 },
                { w: "broom", p: "brooms", ar: "مقشة", pa: "مقشات", e: "🧹", lv: 2 },
                { w: "basket", p: "baskets", ar: "سلة", pa: "سلال", e: "🧺", lv: 2 },
                { w: "shower", p: "showers", ar: "دش", pa: "دشات", e: "🚿", lv: 2 },
                { w: "toilet", p: "toilets", ar: "تواليت", pa: "تواليتات", e: "🚽", lv: 2 },
                { w: "ladder", p: "ladders", ar: "سلم", pa: "سلالم", e: "🪜", lv: 3 }
            ]
        },

        {
            id: "food", icon: "🍎", title: { en: "Food and drink", ar: "الأكل والشرب" },
            words: [
                { w: "bread", p: "bread", ar: "عيش", e: "🍞", lv: 1, unc: true },
                { w: "cheese", p: "cheese", ar: "جبنة", e: "🧀", lv: 1, unc: true },
                { w: "egg", p: "eggs", ar: "بيضة", pa: "بيض", e: "🥚", lv: 1 },
                { w: "milk", p: "milk", ar: "لبن", e: "🥛", lv: 1, unc: true },
                { w: "water", p: "water", ar: "مية", e: "💧", lv: 1, unc: true },
                { w: "apple", p: "apples", ar: "تفاحة", pa: "تفاح", e: "🍎", lv: 1 },
                { w: "banana", p: "bananas", ar: "موزة", pa: "موز", e: "🍌", lv: 1 },
                { w: "orange", p: "oranges", ar: "برتقانة", pa: "برتقان", e: "🍊", lv: 1 },
                { w: "grapes", p: "grapes", ar: "عنب", e: "🍇", lv: 1, unc: true },
                { w: "strawberry", p: "strawberries", ar: "فراولة", pa: "فراولة", e: "🍓", lv: 2 },
                { w: "potato", p: "potatoes", ar: "بطاطس", pa: "بطاطس", e: "🥔", lv: 1 },
                { w: "rice", p: "rice", ar: "رز", e: "🍚", lv: 1, unc: true },
                { w: "meat", p: "meat", ar: "لحمة", e: "🥩", lv: 2, unc: true },
                { w: "cake", p: "cakes", ar: "تورتة", pa: "تورتات", e: "🍰", lv: 1 },
                { w: "coffee", p: "coffee", ar: "قهوة", e: "☕", lv: 1, unc: true },
                { w: "tea", p: "tea", ar: "شاي", e: "🍵", lv: 1, unc: true },
                { w: "juice", p: "juices", ar: "عصير", pa: "عصائر", e: "🧃", lv: 1 },
                { w: "salt", p: "salt", ar: "ملح", e: "🧂", lv: 2, unc: true },
                { w: "pizza", p: "pizzas", ar: "بيتزا", pa: "بيتزات", e: "🍕", lv: 1 },
                { w: "sandwich", p: "sandwiches", ar: "ساندويتش", pa: "ساندويتشات", e: "🥪", lv: 2 }
            ]
        },

        {
            id: "body", icon: "🖐️", title: { en: "Body", ar: "الجسم" },
            words: [
                { w: "face", p: "faces", ar: "وش", pa: "وشوش", e: "😊", lv: 1 },
                { w: "eye", p: "eyes", ar: "عين", pa: "عيون", e: "👁️", lv: 1 },
                { w: "ear", p: "ears", ar: "ودن", pa: "ودان", e: "👂", lv: 1 },
                { w: "nose", p: "noses", ar: "مناخير", pa: "مناخير", e: "👃", lv: 1 },
                { w: "mouth", p: "mouths", ar: "بق", pa: "بقوق", e: "👄", lv: 1 },
                { w: "tooth", p: "teeth", ar: "سنة", pa: "سنان", e: "🦷", lv: 2 },
                { w: "tongue", p: "tongues", ar: "لسان", pa: "ألسنة", e: "👅", lv: 3 },
                { w: "hair", p: "hair", ar: "شعر", e: "💇", lv: 1, unc: true },
                { w: "hand", p: "hands", ar: "إيد", pa: "إيدين", e: "🖐️", lv: 1 },
                { w: "finger", p: "fingers", ar: "صباع", pa: "صوابع", e: "☝️", lv: 2 },
                { w: "arm", p: "arms", ar: "دراع", pa: "دراعات", e: "💪", lv: 2 },
                { w: "leg", p: "legs", ar: "رجل", pa: "رجلين", e: "🦵", lv: 1 },
                { w: "foot", p: "feet", ar: "قدم", pa: "أقدام", e: "🦶", lv: 2 },
                { w: "heart", p: "hearts", ar: "قلب", pa: "قلوب", e: "❤️", lv: 1 },
                { w: "brain", p: "brains", ar: "مخ", pa: "أمخاخ", e: "🧠", lv: 3 },
                { w: "blood", p: "blood", ar: "دم", e: "🩸", lv: 3, unc: true },
                { w: "bone", p: "bones", ar: "عظمة", pa: "عضم", e: "🦴", lv: 3 }
            ]
        },

        {
            id: "school", icon: "🏫", title: { en: "School", ar: "المدرسة" },
            words: [
                { w: "school", p: "schools", ar: "مدرسة", pa: "مدارس", e: "🏫", lv: 1 },
                { w: "teacher", p: "teachers", ar: "مدرس", pa: "مدرسين", e: "🧑‍🏫", lv: 1 },
                { w: "student", p: "students", ar: "طالب", pa: "طلاب", e: "🧑‍🎓", lv: 1 },
                { w: "book", p: "books", ar: "كتاب", pa: "كتب", e: "📚", lv: 1 },
                { w: "pen", p: "pens", ar: "قلم", pa: "أقلام", e: "🖊️", lv: 1 },
                { w: "pencil", p: "pencils", ar: "قلم رصاص", pa: "أقلام رصاص", e: "✏️", lv: 1 },
                { w: "notebook", p: "notebooks", ar: "كشكول", pa: "كشاكيل", e: "📓", lv: 2 },
                { w: "bag", p: "bags", ar: "شنطة", pa: "شنط", e: "🎒", lv: 1 },
                { w: "ruler", p: "rulers", ar: "مسطرة", pa: "مساطر", e: "📏", lv: 2 },
                { w: "scissors", p: "scissors", ar: "مقص", e: "✂️", lv: 2, unc: true },
                { w: "eraser", p: "erasers", ar: "أستيكة", pa: "أستيكات", e: "🧽", lv: 2 },
                { w: "map", p: "maps", ar: "خريطة", pa: "خرائط", e: "🗺️", lv: 2 },
                { w: "computer", p: "computers", ar: "كمبيوتر", pa: "كمبيوترات", e: "💻", lv: 2 },
                { w: "paper", p: "papers", ar: "ورقة", pa: "ورق", e: "📄", lv: 1 },
                { w: "exam", p: "exams", ar: "امتحان", pa: "امتحانات", e: "📝", lv: 2 },
                { w: "calculator", p: "calculators", ar: "آلة حاسبة", pa: "آلات حاسبة", e: "🧮", lv: 3 }
            ]
        },

        {
            id: "transport", icon: "🚗", title: { en: "Transport", ar: "المواصلات" },
            words: [
                { w: "car", p: "cars", ar: "عربية", pa: "عربيات", e: "🚗", lv: 1 },
                { w: "bus", p: "buses", ar: "أتوبيس", pa: "أتوبيسات", e: "🚌", lv: 1 },
                { w: "train", p: "trains", ar: "قطر", pa: "قطارات", e: "🚆", lv: 1 },
                { w: "plane", p: "planes", ar: "طيارة", pa: "طيارات", e: "✈️", lv: 1 },
                { w: "bike", p: "bikes", ar: "عجلة", pa: "عجل", e: "🚲", lv: 1 },
                { w: "motorbike", p: "motorbikes", ar: "موتوسيكل", pa: "موتوسيكلات", e: "🏍️", lv: 3 },
                { w: "boat", p: "boats", ar: "مركب", pa: "مراكب", e: "⛵", lv: 2 },
                { w: "ship", p: "ships", ar: "سفينة", pa: "سفن", e: "🚢", lv: 2 },
                { w: "taxi", p: "taxis", ar: "تاكسي", pa: "تاكسيات", e: "🚕", lv: 1 },
                { w: "truck", p: "trucks", ar: "لوري", pa: "لواريات", e: "🚚", lv: 2 },
                { w: "helicopter", p: "helicopters", ar: "هليكوبتر", pa: "هليكوبترات", e: "🚁", lv: 3 },
                { w: "metro", p: "metros", ar: "مترو", pa: "متروهات", e: "🚇", lv: 2 },
                { w: "scooter", p: "scooters", ar: "سكوتر", pa: "سكوترات", e: "🛴", lv: 3 },
                { w: "rocket", p: "rockets", ar: "صاروخ", pa: "صواريخ", e: "🚀", lv: 3 }
            ]
        },

        {
            id: "clothes", icon: "👕", title: { en: "Clothes", ar: "الهدوم" },
            words: [
                { w: "shirt", p: "shirts", ar: "قميص", pa: "قمصان", e: "👕", lv: 1 },
                { w: "trousers", p: "trousers", ar: "بنطلون", pa: "بناطيل", e: "👖", lv: 1 },
                { w: "dress", p: "dresses", ar: "فستان", pa: "فساتين", e: "👗", lv: 1 },
                { w: "shoes", p: "shoes", ar: "جزمة", pa: "جزم", e: "👟", lv: 1 },
                { w: "socks", p: "socks", ar: "شراب", pa: "شرابات", e: "🧦", lv: 1 },
                { w: "hat", p: "hats", ar: "كاب", pa: "كابات", e: "🧢", lv: 1 },
                { w: "jacket", p: "jackets", ar: "جاكيت", pa: "جاكيتات", e: "🧥", lv: 2 },
                { w: "scarf", p: "scarves", ar: "سكارف", pa: "سكارفات", e: "🧣", lv: 2 },
                { w: "gloves", p: "gloves", ar: "جوانتي", pa: "جوانتيات", e: "🧤", lv: 2 },
                { w: "glasses", p: "glasses", ar: "نضارة", e: "👓", lv: 2, unc: true },
                { w: "watch", p: "watches", ar: "ساعة يد", pa: "ساعات", e: "⌚", lv: 1 },
                { w: "ring", p: "rings", ar: "خاتم", pa: "خواتم", e: "💍", lv: 2 },
                { w: "handbag", p: "handbags", ar: "شنطة يد", pa: "شنط", e: "👜", lv: 2 },
                { w: "suit", p: "suits", ar: "بدلة", pa: "بدل", e: "🤵", lv: 3 }
            ]
        },

        {
            id: "nature", icon: "🌿", title: { en: "Nature and weather", ar: "الطبيعة والجو" },
            words: [
                { w: "sun", p: "suns", ar: "شمس", pa: "شموس", e: "☀️", lv: 1 },
                { w: "moon", p: "moons", ar: "قمر", pa: "أقمار", e: "🌙", lv: 1 },
                { w: "star", p: "stars", ar: "نجمة", pa: "نجوم", e: "⭐", lv: 1 },
                { w: "sky", p: "skies", ar: "سما", pa: "سماوات", e: "🌌", lv: 2 },
                { w: "cloud", p: "clouds", ar: "سحابة", pa: "سحاب", e: "☁️", lv: 1 },
                { w: "rain", p: "rain", ar: "مطر", e: "🌧️", lv: 1, unc: true },
                { w: "snow", p: "snow", ar: "تلج", e: "❄️", lv: 2, unc: true },
                { w: "wind", p: "winds", ar: "هوا", pa: "رياح", e: "🌬️", lv: 2 },
                { w: "tree", p: "trees", ar: "شجرة", pa: "شجر", e: "🌳", lv: 1 },
                { w: "flower", p: "flowers", ar: "وردة", pa: "ورد", e: "🌸", lv: 1 },
                { w: "grass", p: "grass", ar: "نجيلة", e: "🌿", lv: 2, unc: true },
                { w: "mountain", p: "mountains", ar: "جبل", pa: "جبال", e: "⛰️", lv: 2 },
                { w: "sea", p: "seas", ar: "بحر", pa: "بحور", e: "🌊", lv: 1 },
                { w: "river", p: "rivers", ar: "نهر", pa: "أنهار", e: "🏞️", lv: 2 },
                { w: "beach", p: "beaches", ar: "شط", pa: "شطوط", e: "🏖️", lv: 2 },
                { w: "fire", p: "fire", ar: "نار", e: "🔥", lv: 1, unc: true },
                { w: "stone", p: "stones", ar: "طوبة", pa: "طوب", e: "🪨", lv: 2 },
                { w: "leaf", p: "leaves", ar: "ورقة شجر", pa: "ورق شجر", e: "🍃", lv: 3 }
            ]
        }

    ]);

/* ==========================================================
   More words for the eight themes above.
   They are added here rather than inside the list so the first
   block stays exactly as it was reviewed.
========================================================== */

(function () {

    var extra = {

        animals: [
            { w: "fox", p: "foxes", ar: "ثعلب", pa: "ثعالب", e: "🦊", lv: 2 },
            { w: "bear", p: "bears", ar: "دب", pa: "دببة", e: "🐻", lv: 1 },
            { w: "turtle", p: "turtles", ar: "سلحفاة", pa: "سلاحف", e: "🐢", lv: 2 },
            { w: "penguin", p: "penguins", ar: "بطريق", pa: "بطاريق", e: "🐧", lv: 2 },
            { w: "spider", p: "spiders", ar: "عنكبوت", pa: "عناكب", e: "🕷️", lv: 2 }
        ],

        home: [
            { w: "shelf", p: "shelves", ar: "رف", pa: "رفوف", svg: "shelf", lv: 2 },
            { w: "tap", p: "taps", ar: "حنفية", pa: "حنفيات", svg: "tap", lv: 2 },
            { w: "drawer", p: "drawers", ar: "درج", pa: "درج", svg: "drawer", lv: 3 },
            { w: "sink", p: "sinks", ar: "حوض", pa: "أحواض", svg: "sink", lv: 2 },
            { w: "bin", p: "bins", ar: "سلة زبالة", pa: "سلال", e: "🗑️", lv: 1 },
            { w: "towel", p: "towels", ar: "فوطة", pa: "فوط", svg: "towel", lv: 2 }
        ],

        food: [
            { w: "butter", p: "butter", ar: "زبدة", e: "🧈", lv: 2, unc: true },
            { w: "lemon", p: "lemons", ar: "ليمونة", pa: "ليمون", e: "🍋", lv: 1 },
            { w: "carrot", p: "carrots", ar: "جزرة", pa: "جزر", e: "🥕", lv: 1 },
            { w: "onion", p: "onions", ar: "بصلة", pa: "بصل", e: "🧅", lv: 1 },
            { w: "watermelon", p: "watermelons", ar: "بطيخة", pa: "بطيخ", e: "🍉", lv: 2 }
        ],

        body: [
            { w: "knee", p: "knees", ar: "ركبة", pa: "ركب", svg: "knee", lv: 2 },
            { w: "shoulder", p: "shoulders", ar: "كتف", pa: "كتاف", svg: "shoulder", lv: 3 },
            { w: "neck", p: "necks", ar: "رقبة", pa: "رقاب", svg: "neck", lv: 2 }
        ],

        school: [
            { w: "desk", p: "desks", ar: "مكتب", pa: "مكاتب", svg: "desk", lv: 1 },
            { w: "blackboard", p: "blackboards", ar: "سبورة", pa: "سبورات", svg: "blackboard", lv: 2 },
            { w: "homework", p: "homework", ar: "واجب", pa: "واجبات", svg: "homework", lv: 1 }
        ],

        transport: [
            { w: "van", p: "vans", ar: "فان", pa: "فانات", e: "🚐", lv: 2 },
            { w: "tram", p: "trams", ar: "ترام", pa: "ترامات", e: "🚊", lv: 2 },
            { w: "ferry", p: "ferries", ar: "معداية", pa: "معاديات", e: "⛴️", lv: 3 },
            { w: "traffic light", p: "traffic lights", ar: "إشارة مرور", pa: "إشارات", e: "🚦", lv: 2 }
        ],

        clothes: [
            { w: "belt", p: "belts", ar: "حزام", pa: "أحزمة", svg: "belt", lv: 2 },
            { w: "boots", p: "boots", ar: "بوت", pa: "بوتات", e: "🥾", lv: 2 },
            { w: "pyjamas", p: "pyjamas", ar: "بيجامة", pa: "بيجامات", svg: "pyjamas", lv: 2 },
            { w: "umbrella", p: "umbrellas", ar: "شمسية", pa: "شماسي", e: "☂️", lv: 1 }
        ],

        nature: [
            { w: "island", p: "islands", ar: "جزيرة", pa: "جزر", e: "🏝️", lv: 2 },
            { w: "desert", p: "deserts", ar: "صحرا", pa: "صحاري", e: "🏜️", lv: 2 },
            { w: "rainbow", p: "rainbows", ar: "قوس قزح", pa: "أقواس قزح", e: "🌈", lv: 2 },
            { w: "storm", p: "storms", ar: "عاصفة", pa: "عواصف", e: "⛈️", lv: 2 }
        ]

    };

    window.VOCAB_THEMES.forEach(function (theme) {

        if (extra[theme.id]) theme.words = theme.words.concat(extra[theme.id]);
    });

})();

/* ==========================================================
   New themes
========================================================== */

window.VOCAB_THEMES.push.apply(window.VOCAB_THEMES, [

    {
        id: "work", icon: "💼", title: { en: "Work", ar: "الشغل" },
        words: [
            { w: "office", p: "offices", ar: "مكتب", pa: "مكاتب", e: "🏢", lv: 1 },
            { w: "job", p: "jobs", ar: "وظيفة", pa: "وظايف", e: "💼", lv: 1 },
            { w: "boss", p: "bosses", ar: "مدير", pa: "مديرين", e: "🧑‍💼", lv: 1 },
            { w: "colleague", p: "colleagues", ar: "زميل", pa: "زمايل", e: "🤝", lv: 2 },
            { w: "team", p: "teams", ar: "فريق", pa: "فرق", e: "👥", lv: 1 },
            { w: "meeting", p: "meetings", ar: "اجتماع", pa: "اجتماعات", svg: "meeting", lv: 1 },
            { w: "email", p: "emails", ar: "إيميل", pa: "إيميلات", e: "📧", lv: 1 },
            { w: "deadline", p: "deadlines", ar: "آخر موعد", pa: "مواعيد", svg: "deadline", lv: 3 },
            { w: "salary", p: "salaries", ar: "مرتب", pa: "مرتبات", svg: "salary", lv: 2 },
            { w: "contract", p: "contracts", ar: "عقد", pa: "عقود", svg: "contract", lv: 3 },
            { w: "report", p: "reports", ar: "تقرير", pa: "تقارير", e: "📊", lv: 2 },
            { w: "printer", p: "printers", ar: "طابعة", pa: "طابعات", e: "🖨️", lv: 2 },
            { w: "badge", p: "badges", ar: "كارت", pa: "كروت", svg: "badge", lv: 3 },
            { w: "calendar", p: "calendars", ar: "كالندر", pa: "كالندرات", e: "📅", lv: 1 },
            { w: "shift", p: "shifts", ar: "وردية", pa: "ورديات", svg: "shift", lv: 3 },
            { w: "interview", p: "interviews", ar: "مقابلة", pa: "مقابلات", svg: "interview", lv: 2 },
            { w: "promotion", p: "promotions", ar: "ترقية", pa: "ترقيات", svg: "promotion", lv: 3 },
            { w: "client", p: "clients", ar: "عميل", pa: "عملاء", svg: "client", lv: 2 },
            { w: "project", p: "projects", ar: "مشروع", pa: "مشاريع", svg: "project", lv: 2 },
            { w: "task", p: "tasks", ar: "مهمة", pa: "مهام", svg: "task", lv: 2 },
            { w: "overtime", p: "overtime", ar: "أوفر تايم", svg: "overtime", lv: 3, unc: true },
            { w: "hire", p: "hires", ar: "تعيين", pa: "تعيينات", svg: "hire", lv: 3 },
            { w: "signature", p: "signatures", ar: "توقيع", pa: "توقيعات", e: "✍️", lv: 3 },
            { w: "lock", p: "locks", ar: "قفل", pa: "أقفال", e: "🔒", lv: 1 },
            { w: "folder", p: "folders", ar: "فولدر", pa: "فولدرات", e: "📁", lv: 2 }
        ]
    },

    {
        id: "travel", icon: "🧳", title: { en: "Travel", ar: "السفر" },
        words: [
            { w: "passport", p: "passports", ar: "باسبور", pa: "باسبورات", e: "🛂", lv: 1 },
            { w: "ticket", p: "tickets", ar: "تذكرة", pa: "تذاكر", e: "🎫", lv: 1 },
            { w: "suitcase", p: "suitcases", ar: "شنطة سفر", pa: "شنط", e: "🧳", lv: 1 },
            { w: "hotel", p: "hotels", ar: "فندق", pa: "فنادق", e: "🏨", lv: 1 },
            { w: "map", p: "maps", ar: "خريطة", pa: "خرايط", e: "🗺️", lv: 1 },
            { w: "airport", p: "airports", ar: "مطار", pa: "مطارات", e: "✈️", lv: 1 },
            { w: "flight", p: "flights", ar: "رحلة طيران", pa: "رحلات", e: "🛫", lv: 1 },
            { w: "gate", p: "gates", ar: "بوابة", pa: "بوابات", e: "🚪", lv: 2 },
            { w: "camera", p: "cameras", ar: "كاميرا", pa: "كاميرات", e: "📷", lv: 1 },
            { w: "currency", p: "currencies", ar: "عملة", pa: "عملات", e: "💱", lv: 3 },
            { w: "customs", p: "customs", ar: "جمارك", e: "🛃", lv: 3, unc: true },
            { w: "arrival", p: "arrivals", ar: "وصول", pa: "وصولات", e: "🛬", lv: 2 },
            { w: "station", p: "stations", ar: "محطة", pa: "محطات", e: "🚉", lv: 1 },
            { w: "tourist", p: "tourists", ar: "سائح", pa: "سياح", e: "🌍", lv: 2 },
            { w: "tour", p: "tours", ar: "رحلة", pa: "رحلات", e: "🧭", lv: 2 },
            { w: "guide", p: "guides", ar: "مرشد", pa: "مرشدين", e: "🧑‍🏫", lv: 2 },
            { w: "souvenir", p: "souvenirs", ar: "تذكار", pa: "تذكارات", e: "🎁", lv: 3 },
            { w: "delay", p: "delays", ar: "تأخير", pa: "تأخيرات", e: "⏱️", lv: 2 },
            { w: "boarding pass", p: "boarding passes", ar: "بطاقة صعود", pa: "بطايق صعود", svg: "boarding", lv: 3 },
            { w: "visa", p: "visas", ar: "تأشيرة", pa: "تأشيرات", svg: "visa", lv: 3 },
            { w: "booking", p: "bookings", ar: "حجز", pa: "حجوزات", svg: "booking", lv: 2 },
            { w: "luggage", p: "luggage", ar: "شنط السفر", svg: "luggage", lv: 2, unc: true },
            { w: "sightseeing", p: "sightseeing", ar: "زيارة معالم", svg: "sightseeing", lv: 3, unc: true },
            { w: "trip", p: "trips", ar: "رحلة", pa: "رحلات", svg: "trip", lv: 1 },
            { w: "check-in", p: "check-ins", ar: "تسجيل وصول", pa: "تسجيلات", svg: "checkin", lv: 2 }
        ]
    }

]);

window.VOCAB_THEMES.push.apply(window.VOCAB_THEMES, [

    {
        id: "tools", icon: "🧰", title: { en: "Tools", ar: "العدد" },
        words: [
            { w: "hammer", p: "hammers", ar: "شاكوش", pa: "شواكيش", e: "🔨", lv: 1 },
            { w: "screwdriver", p: "screwdrivers", ar: "مفك", pa: "مفكات", e: "🪛", lv: 2 },
            { w: "spanner", p: "spanners", ar: "مفتاح إنجليزي", pa: "مفاتيح", e: "🔧", lv: 2 },
            { w: "drill", p: "drills", ar: "شنيور", pa: "شناير", svg: "drill", lv: 2 },
            { w: "saw", p: "saws", ar: "منشار", pa: "مناشر", e: "🪚", lv: 2 },
            { w: "axe", p: "axes", ar: "فأس", pa: "فؤوس", e: "🪓", lv: 3 },
            { w: "pickaxe", p: "pickaxes", ar: "فأس حفر", pa: "فؤوس", e: "⛏️", lv: 3 },
            { w: "screw", p: "screws", ar: "مسمار ملولب", pa: "مسامير", svg: "screw", lv: 2 },
            { w: "nail", p: "nails", ar: "مسمار", pa: "مسامير", svg: "nail", lv: 2 },
            { w: "bolt", p: "bolts", ar: "صامولة", pa: "صواميل", e: "🔩", lv: 3 },
            { w: "wire", p: "wires", ar: "سلك", pa: "أسلاك", svg: "wire", lv: 2 },
            { w: "plug", p: "plugs", ar: "فيشة", pa: "فيش", svg: "plug", lv: 2 },
            { w: "socket", p: "sockets", ar: "بريزة", pa: "بريزات", svg: "socket", lv: 3 },
            { w: "toolbox", p: "toolboxes", ar: "صندوق عدد", pa: "صناديق", e: "🧰", lv: 2 },
            { w: "rope", p: "ropes", ar: "حبل", pa: "حبال", e: "🪢", lv: 1 },
            { w: "brush", p: "brushes", ar: "فرشاة", pa: "فرش", e: "🖌️", lv: 1 },
            { w: "paint", p: "paint", ar: "بوية", e: "🎨", lv: 1, unc: true },
            { w: "magnet", p: "magnets", ar: "مغناطيس", pa: "مغناطيسات", e: "🧲", lv: 3 },
            { w: "clamp", p: "clamps", ar: "كلامب", pa: "كلامبات", e: "🗜️", lv: 3 },
            { w: "tape measure", p: "tape measures", ar: "متر", pa: "مترات", svg: "tape", lv: 2 }
        ]
    },

    {
        id: "verbs", icon: "🏃", title: { en: "Verbs", ar: "الأفعال" },
        words: [
            { w: "run", p: "run", ar: "يجري", e: "🏃", lv: 1, unc: true },
            { w: "walk", p: "walk", ar: "يمشي", e: "🚶", lv: 1, unc: true },
            { w: "jump", p: "jump", ar: "ينط", e: "🤸", lv: 1, unc: true },
            { w: "swim", p: "swim", ar: "يعوم", e: "🏊", lv: 1, unc: true },
            { w: "eat", p: "eat", ar: "ياكل", e: "🍽️", lv: 1, unc: true },
            { w: "drink", p: "drink", ar: "يشرب", e: "🥤", lv: 1, unc: true },
            { w: "sleep", p: "sleep", ar: "ينام", e: "😴", lv: 1, unc: true },
            { w: "read", p: "read", ar: "يقرا", e: "📖", lv: 1, unc: true },
            { w: "write", p: "write", ar: "يكتب", e: "📝", lv: 1, unc: true },
            { w: "listen", p: "listen", ar: "يسمع", e: "👂", lv: 1, unc: true },
            { w: "speak", p: "speak", ar: "يتكلم", e: "🗣️", lv: 1, unc: true },
            { w: "buy", p: "buy", ar: "يشتري", e: "🛒", lv: 1, unc: true },
            { w: "sell", p: "sell", ar: "يبيع", e: "🏷️", lv: 2, unc: true },
            { w: "build", p: "build", ar: "يبني", e: "🏗️", lv: 2, unc: true },
            { w: "break", p: "break", ar: "يكسر", e: "💥", lv: 2, unc: true },
            { w: "open", p: "open", ar: "يفتح", e: "🔓", lv: 1, unc: true },
            { w: "close", p: "close", ar: "يقفل", e: "🔐", lv: 1, unc: true },
            { w: "carry", p: "carry", ar: "يشيل", svg: "carry", lv: 2, unc: true },
            { w: "push", p: "push", ar: "يزق", svg: "push", lv: 2, unc: true },
            { w: "pull", p: "pull", ar: "يشد", svg: "pull", lv: 2, unc: true },
            { w: "throw", p: "throw", ar: "يرمي", svg: "throw", lv: 2, unc: true },
            { w: "catch", p: "catch", ar: "يمسك", svg: "catch", lv: 2, unc: true },
            { w: "climb", p: "climb", ar: "يطلع", svg: "climb", lv: 2, unc: true },
            { w: "give", p: "give", ar: "يدي", svg: "give", lv: 1, unc: true },
            { w: "take", p: "take", ar: "ياخد", svg: "take", lv: 1, unc: true },
            { w: "cook", p: "cook", ar: "يطبخ", e: "🍳", lv: 1, unc: true },
            { w: "clean", p: "clean", ar: "ينضف", e: "🧽", lv: 1, unc: true },
            { w: "drive", p: "drive", ar: "يسوق", e: "🚘", lv: 1, unc: true },
            { w: "fly", p: "fly", ar: "يطير", e: "🛩️", lv: 2, unc: true },
            { w: "laugh", p: "laugh", ar: "يضحك", e: "😂", lv: 1, unc: true },
            { w: "cry", p: "cry", ar: "يعيط", e: "😢", lv: 1, unc: true },
            { w: "think", p: "think", ar: "يفكر", e: "🤔", lv: 1, unc: true },
            { w: "wait", p: "wait", ar: "يستنى", e: "⏳", lv: 1, unc: true },
            { w: "help", p: "help", ar: "يساعد", e: "🆘", lv: 1, unc: true },
            { w: "cut", p: "cut", ar: "يقطع", e: "✂️", lv: 1, unc: true },
            { w: "wash", p: "wash", ar: "يغسل", e: "🧼", lv: 1, unc: true },
            { w: "dance", p: "dance", ar: "يرقص", e: "💃", lv: 1, unc: true },
            { w: "sing", p: "sing", ar: "يغني", e: "🎤", lv: 1, unc: true },
            { w: "draw", p: "draw", ar: "يرسم", e: "🖍️", lv: 1, unc: true },
            { w: "work", p: "work", ar: "يشتغل", e: "🧑‍💻", lv: 1, unc: true }
        ]
    },

    {
        id: "adjectives", icon: "⭐", title: { en: "Adjectives", ar: "الصفات" },
        words: [
            { w: "big", p: "big", ar: "كبير", e: "🐳", lv: 1, unc: true },
            { w: "small", p: "small", ar: "صغير", e: "🐜", lv: 1, unc: true },
            { w: "tall", p: "tall", ar: "طويل", e: "🗼", lv: 1, unc: true },
            { w: "short", p: "short", ar: "قصير", e: "🤏", lv: 1, unc: true },
            { w: "fast", p: "fast", ar: "سريع", e: "🏎️", lv: 1, unc: true },
            { w: "slow", p: "slow", ar: "بطيء", e: "🐌", lv: 1, unc: true },
            { w: "hot", p: "hot", ar: "سخن", e: "🔥", lv: 1, unc: true },
            { w: "cold", p: "cold", ar: "بارد", e: "🧊", lv: 1, unc: true },
            { w: "new", p: "new", ar: "جديد", e: "✨", lv: 1, unc: true },
            { w: "old", p: "old", ar: "قديم", e: "🕰️", lv: 1, unc: true },
            { w: "clean", p: "clean", ar: "نضيف", e: "🫧", lv: 1, unc: true },
            { w: "dirty", p: "dirty", ar: "وسخ", e: "🪣", lv: 1, unc: true },
            { w: "happy", p: "happy", ar: "مبسوط", e: "😀", lv: 1, unc: true },
            { w: "sad", p: "sad", ar: "زعلان", e: "😞", lv: 1, unc: true },
            { w: "easy", p: "easy", ar: "سهل", e: "🎈", lv: 1, unc: true },
            { w: "hard", p: "hard", ar: "صعب", e: "🧱", lv: 1, unc: true },
            { w: "loud", p: "loud", ar: "عالي", e: "🔊", lv: 2, unc: true },
            { w: "quiet", p: "quiet", ar: "هادي", e: "🔇", lv: 2, unc: true },
            { w: "full", p: "full", ar: "مليان", e: "🍶", lv: 2, unc: true },
            { w: "empty", p: "empty", ar: "فاضي", e: "🫙", lv: 2, unc: true },
            { w: "heavy", p: "heavy", ar: "تقيل", e: "🏋️", lv: 2, unc: true },
            { w: "light", p: "light", ar: "خفيف", e: "🪶", lv: 2, unc: true },
            { w: "strong", p: "strong", ar: "قوي", e: "💪", lv: 1, unc: true },
            { w: "weak", p: "weak", ar: "ضعيف", e: "🍂", lv: 2, unc: true },
            { w: "rich", p: "rich", ar: "غني", e: "💰", lv: 2, unc: true },
            { w: "poor", p: "poor", ar: "فقير", e: "🪙", lv: 2, unc: true },
            { w: "wet", p: "wet", ar: "مبلول", e: "💧", lv: 1, unc: true },
            { w: "dry", p: "dry", ar: "ناشف", e: "🌵", lv: 2, unc: true },
            { w: "early", p: "early", ar: "بدري", e: "🌅", lv: 1, unc: true },
            { w: "late", p: "late", ar: "متأخر", e: "🌃", lv: 1, unc: true },
            { w: "near", p: "near", ar: "قريب", e: "📍", lv: 1, unc: true },
            { w: "far", p: "far", ar: "بعيد", e: "🛤️", lv: 2, unc: true },
            { w: "cheap", p: "cheap", ar: "رخيص", e: "🏷️", lv: 2, unc: true },
            { w: "expensive", p: "expensive", ar: "غالي", e: "💎", lv: 2, unc: true },
            { w: "beautiful", p: "beautiful", ar: "جميل", e: "🌺", lv: 1, unc: true },
            { w: "ugly", p: "ugly", ar: "وحش", e: "👹", lv: 2, unc: true },
            { w: "safe", p: "safe", ar: "آمن", e: "🛡️", lv: 2, unc: true },
            { w: "dangerous", p: "dangerous", ar: "خطر", e: "⚠️", lv: 2, unc: true }
        ]
    }

]);
