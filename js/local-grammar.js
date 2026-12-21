/* ==========================================================
   English-Bot
   local-grammar.js
   Offline fallback checker.

   LanguageTool is the main corrector. This file only runs when
   that service is unreachable, rate limited or the device is
   offline, so the Grammar tab can still fix the mistakes a small
   rule set can fix with confidence (capital letters, punctuation,
   spacing, a/an, is/are, double comparatives, common typos).

   Output matches the LanguageTool shape the UI already reads:
   { offset, length, message, replacements:[{value}], rule:{...} }
========================================================== */

"use strict";

const LocalGrammar = (() => {

    /* ======================================================
       Data
    ====================================================== */

    const MISSPELLINGS = {

        "teh": "the",
        "hte": "the",
        "adn": "and",
        "nad": "and",
        "recieve": "receive",
        "recieved": "received",
        "seperate": "separate",
        "definately": "definitely",
        "definetly": "definitely",
        "alot": "a lot",
        "becuase": "because",
        "becouse": "because",
        "becasue": "because",
        "beacouse": "because",
        "yesteday": "yesterday",
        "yesterdy": "yesterday",
        "allways": "always",
        "allredy": "already",
        "betwen": "between",
        "befor": "before",
        "diffrent": "different",
        "diferent": "different",
        "finaly": "finally",
        "realy": "really",
        "usualy": "usually",
        "carefuly": "carefully",
        "truely": "truly",
        "arguement": "argument",
        "comittee": "committee",
        "existance": "existence",
        "independant": "independent",
        "maintainance": "maintenance",
        "priviledge": "privilege",
        "questionaire": "questionnaire",
        "rythm": "rhythm",
        "suprise": "surprise",
        "tommorrow": "tomorrow",
        "untill": "until",
        "wether": "whether",
        "wich": "which",
        "writting": "writing",
        "accomodation": "accommodation",
        "acheive": "achieve",
        "agressive": "aggressive",
        "apparant": "apparent",
        "basicly": "basically",
        "begginer": "beginner",
        "beleif": "belief",
        "buisness": "business",
        "collegue": "colleague",
        "comming": "coming",
        "concious": "conscious",
        "curiousity": "curiosity",
        "dissapoint": "disappoint",
        "embarass": "embarrass",
        "familar": "familiar",
        "foriegn": "foreign",
        "freindly": "friendly",
        "garantee": "guarantee",
        "happend": "happened",
        "humourous": "humorous",
        "knowledgable": "knowledgeable",
        "langauge": "language",
        "libary": "library",
        "necesary": "necessary",
        "occassion": "occasion",
        "persue": "pursue",
        "prefered": "preferred",
        "refered": "referred",
        "relevent": "relevant",
        "remeber": "remember",
        "responsability": "responsibility",
        "similiar": "similar",
        "speach": "speech",
        "strenght": "strength",
        "succesfully": "successfully",
        "thourough": "thorough",
        "tommorow": "tomorrow",
        "transfered": "transferred",
        "usefull": "useful",
        "usualy": "usually",
        "wheather": "weather",
        "writen": "written",
        "beacuse": "because",
        "wich": "which",
        "wierd": "weird",
        "occured": "occurred",
        "occuring": "occurring",
        "untill": "until",
        "tommorow": "tomorrow",
        "tomorow": "tomorrow",
        "thier": "their",
        "enviroment": "environment",
        "goverment": "government",
        "begining": "beginning",
        "beleive": "believe",
        "calender": "calendar",
        "freind": "friend",
        "grammer": "grammar",
        "immediatly": "immediately",
        "knowlege": "knowledge",
        "neccessary": "necessary",
        "noticable": "noticeable",
        "posession": "possession",
        "publically": "publicly",
        "reccomend": "recommend",
        "succesful": "successful",
        "sucessful": "successful",
        "writting": "writing",
        "dont": "don't",
        "doesnt": "doesn't",
        "didnt": "didn't",
        "cant": "can't",
        "couldnt": "couldn't",
        "shouldnt": "shouldn't",
        "wouldnt": "wouldn't",
        "isnt": "isn't",
        "arent": "aren't",
        "wasnt": "wasn't",
        "werent": "weren't",
        "havent": "haven't",
        "hasnt": "hasn't",
        "wont": "won't",
        "mustnt": "mustn't",
        "neednt": "needn't",
        "youre": "you're",
        "theyre": "they're",
        "hes": "he's",
        "shes": "she's",
        "whos": "who's",
        "youve": "you've",
        "weve": "we've",
        "theyve": "they've",
        "couldve": "could've",
        "shouldve": "should've",
        "wouldve": "would've",
        "iam": "I'm",
        "im": "I'm",
        "ive": "I've",
        "thats": "that's",
        "whats": "what's"

    };

    const COMPARATIVES = [

        "better", "worse", "easier", "harder", "faster", "slower",

        "bigger", "smaller", "older", "younger", "longer", "shorter",

        "higher", "lower", "cheaper", "richer", "happier", "nicer",

        "safer", "stronger", "greater", "cleaner", "warmer", "colder",

        "taller", "hotter", "smarter", "earlier", "prettier", "funnier",

        "heavier", "busier", "closer", "deeper", "wider", "thinner", "newer"

    ];



    /* Words that really do appear twice in a row in correct English:
       "he had had enough", "I know that that is true", "knock knock". */

    const REPEAT_ALLOWED = [

        "had", "that", "do", "very", "no", "so", "bye", "knock", "tut", "fifty"

    ];

    /* A full stop after one of these does not start a new sentence,
       so the next word is not required to have a capital letter. */

    const ABBREVIATIONS = [

        "mr", "mrs", "ms", "dr", "prof", "st", "jr", "sr", "vs", "etc",

        "eg", "ie", "approx", "fig", "no", "inc", "ltd", "co", "dept",

        "est", "al", "cf", "vol", "ed", "jan", "feb", "mar", "apr",

        "jun", "jul", "aug", "sep", "sept", "oct", "nov", "dec",

        "mon", "tue", "tues", "wed", "thu", "thur", "thurs", "fri",

        "sat", "sun", "am", "pm", "ad", "bc", "usa", "uk", "us"

    ];

    /* An auxiliary or "to" before the verb means the base form is right:
       "Did he have time?" is correct, "he have" on its own is not. */

    const AUX_BEFORE = /\b(do|does|did|to|will|would|can|could|shall|should|may|might|must|let)\s+$/i;

    /* "If I were you" is correct English, not an agreement mistake. */

    const SUBJUNCTIVE_BEFORE = /\b(if|wish|as\s+if|as\s+though|suppose|supposing|unless|what\s+if)\s+$/i;

    /* Common English verbs. Two jobs: knowing which verbs a sentence
       already has (so a good sentence is never called incomplete), and
       knowing which word after "I" cannot be a name ("I guess" is not
       "I'm guess"). */

    const COMMON_VERBS = (

        "accept add admire agree allow answer appear apply argue arrive ask avoid " +

        "bake be beat become begin believe belong borrow break bring build buy " +

        "call can care carry catch change check choose clean climb close come " +

        "compare complain complete consider continue cook copy cost count cover " +
        "depend discuss explain marry listen arrive agree prepare prefer remember understand " +

        "create cross cry cut dance decide deliver describe design die discover " +

        "discuss do draw dream drink drive drop eat enjoy enter expect explain " +

        "fail fall feel fight fill find finish fit fix fly follow forget forgive " +

        "get give go grow guess happen hate have hear help hide hit hold hope " +

        "hurt improve include increase invite join jump keep kick kill know laugh " +

        "lead learn leave lend let lie like listen live look lose love make manage " +

        "marry mean meet move need notice offer open order own pass pay perform " +

        "pick place plan play prefer prepare present press produce promise protect " +

        "prove provide pull push put rain reach read realize receive recognize " +

        "reduce refuse relax remain remember remind rent repair repeat replace " +

        "reply report rest return ride ring rise run save say see seem sell send " +

        "serve set shake share shine shoot show shut sing sit sleep smile smoke " +

        "solve speak spend stand start stay steal stop study succeed suggest " +

        "supply suppose swim take talk taste teach tell thank think throw touch " +

        "travel try turn understand use visit wait wake walk want wash watch wear " +

        "win wish wonder work worry write"

    ).split(/\s+/);

    const IRREGULAR_FORMS = (

        "am is are was were been being have has had did done does " +

        "went gone came come saw seen took taken gave given made said got gotten " +

        "found thought knew known told became become left felt kept held wrote " +

        "written stood heard meant met ran paid sat spoke spoken led read grew " +

        "grown lost fell fallen sent built understood drew drawn broke broken " +

        "spent cut rose risen drove driven bought wore worn chose chosen ate eaten " +

        "flew flown sold sang sung swam swum threw thrown caught taught fought " +

        "sought brought slept woke woken wore won begun drank drunk rode ridden " +

        "fled forgot forgotten hung hid hidden lay lain lit shook shaken shot shut " +

        "spread stole stolen stuck struck swept swung tore torn woke wove"

    ).split(/\s+/);

    const VERB_FORMS = (() => {

        const set = new Set();

        COMMON_VERBS.forEach(base => {

            set.add(base);

            set.add(base + "s");

            set.add(base + "es");

            set.add(base + "ed");

            set.add(base + "ing");

            if (/e$/.test(base)) {

                set.add(base + "d");

                set.add(base.slice(0, -1) + "ing");

            }

            if (/y$/.test(base)) {

                set.add(base.slice(0, -1) + "ies");

                set.add(base.slice(0, -1) + "ied");

            }

        });

        IRREGULAR_FORMS.forEach(form => set.add(form));

        return set;

    })();

    const BE_AND_AUX = new Set((

        "am is are was were be been being have has had do does did will would " +

        "shall should can could may might must ought"

    ).split(/\s+/));

    /* Words that cannot be the name in "Hello, I ___". */

    const NOT_A_NAME = (() => {

        const set = new Set();

        [

            "i me my mine myself you your yours yourself yourselves he him his " +

            "himself she her hers herself it its itself we us our ours ourselves " +

            "they them their theirs themselves this that these those who whom " +

            "whose which what where when why how a an the some any no every each " +

            "all both few many much more most other another such",

            "and or but nor so yet for because although though while if unless " +

            "until since as than whether",

            "in on at by with about against between into through during before " +

            "after above below to from up down out off over under",

            "not only own same too very just still never always ever also really " +

            "quite rather already almost even again further then once here there " +

            "probably actually finally honestly seriously definitely certainly " +

            "absolutely normally generally especially simply truly lately maybe " +

            "perhaps however therefore anyway together enough",

            "sorry fine good ok okay sure glad happy sad tired hungry thirsty busy " +

            "late ready done home back well better best bad worse wrong right"

        ].forEach(group => group.split(/\s+/).forEach(word => set.add(word)));

        VERB_FORMS.forEach(form => set.add(form));

        return set;

    })();

    const BARE_GREETING = /^(hello|hi|hey|hiya|howdy|greetings|good\s+(morning|afternoon|evening))\b[,\s]*[A-Za-z][A-Za-z'-]*\s*[.!?]?$/i;

    const ACKNOWLEDGMENT = /^(thanks|thank\s+you|thank|sorry|please|yes|no|ok|okay|sure|welcome|congrats|congratulations|bye|goodbye|cheers)\b/i;

    function afterAux(text, index) {

        return AUX_BEFORE.test(text.slice(0, index));

    }

    /* "Does she like", "What is it like", "make it work": something in
       front of the subject already decides the verb form. */
    const VERB_DECIDED_BEFORE = /\b(do|does|did|don't|doesn't|didn't|to|will|would|can|could|shall|should|may|might|must|won't|wouldn't|can't|couldn't|shouldn't|is|are|was|were|am|let|lets|make|makes|made|making|help|helps|helped|see|saw|hear|heard|watch|watched|have|has|had|suggest|suggested|recommend|recommended|insist|insisted|demand|demanded)\s+(that\s+)?$/i;

    function verbDecided(text, subjectIndex) {

        return VERB_DECIDED_BEFORE.test(text.slice(0, subjectIndex));

    }

    /* "My brother and I are", "you and he are": a joined subject is plural. */
    function afterAnd(text, index) {

        return /\band\s+$/i.test(text.slice(0, index));

    }

    /* "you", "it", "this" and "that" can also be objects ("what I told you
       is true", "the books that are here"), so they only count as a subject
       where a clause starts. */
    const CLAUSE_START = /(^|[.!?,;:"(\u201C]\s*|\b(and|but|or|so|because|if|when|while|although|though|think|thinks|know|knows|say|says|said|hope|believe|sure|where|why|how|whether|until|yesterday|today|now|then|maybe|hello|hi|hey)\s+)$/i;

    function isSubject(text, index, word) {

        if (!/^(you|it|this|that|these|those)$/i.test(word)) return true;

        return CLAUSE_START.test(text.slice(0, index));

    }

    /* What may follow a noun or pronoun that ends its phrase. Keeps the
       rules away from "apple juice" and "I know he is". */
    const PHRASE_END = "(?=\\s*(?:[.,!?;:]|$)|\\s+(?:in|on|at|to|from|with|for|of|by|about|near|every|yesterday|today|tomorrow|now|here|there|very|because|but|ago|last|next|and|or|so|when|who|that|is|are|was|were)\\b)";

    const OBJECT_END = "(?=\\s*(?:[.,!?;:]|$)|\\s+(?:in|on|at|to|from|with|for|about|every|yesterday|today|tomorrow|now|here|there|very|because|but|last|so|when)\\b)";

    /** The he/she/it form of a base verb. */
    function thirdForm(verb) {

        if (verb === "have") return "has";

        if (/(s|sh|ch|x|o)$/.test(verb)) return verb + "es";

        if (/[^aeiou]y$/.test(verb)) return verb.slice(0, -1) + "ies";

        return verb + "s";

    }

    function afterSubjunctive(text, index) {

        return SUBJUNCTIVE_BEFORE.test(text.slice(0, index));

    }

    /* ======================================================
       Helpers
    ====================================================== */

    function escapeRegex(value) {

        return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    }

    function atSentenceStart(text, index) {

        return index === 0 || /[.!?]\s+$/.test(text.slice(0, index));

    }

    function matchCase(source, replacement) {

        if (!source) return replacement;

        if (source === source.toUpperCase() && source.length > 1) {

            return replacement.toUpperCase();

        }

        if (source[0] === source[0].toUpperCase()) {

            return replacement.charAt(0).toUpperCase() + replacement.slice(1);

        }

        return replacement;

    }

    function pushEdit(edits, start, end, replacement, message, category, ruleId) {

        if (end < start) return;

        edits.push({

            start,

            end,

            replacement,

            message,

            category: category || "Grammar",

            ruleId: ruleId || "LOCAL_RULE"

        });

    }

    function needsAn(word) {

        const raw = String(word || "");

        const lower = raw.toLowerCase();

        if (!lower) return false;

        // a hyphenated word takes the article of its first part:
        // "a one-time fee", "a user-friendly app", "an x-ray"
        if (lower.indexOf("-") > 0) return needsAn(raw.split("-")[0]);

        // one letter is read by its name: "a U.S. citizen", "an M"
        if (lower.length === 1) return /^[aefhilmnorsx]$/.test(lower);

        // acronyms are read letter by letter: "an MBA", "an ATM", "a UFO",
        // except the ones that are read as a word: "a NASA engineer"
        if (/^[A-Z]{2,}$/.test(raw)) {

            if (/^(NASA|NATO|SIM|RAM|ROM|FIFA|LAN|SARS|SWAT|HIV)$/.test(raw)) return raw === "HIV";

            return /^[AEFHILMNORSX]/.test(raw);

        }

        if (/^(hour|honest|honou?r|heir)/.test(lower)) return true;

        // "you" and "w" sounds: a university, a European, a one-off
        if (/^(uni(?!n|m|den)|us[eu]|eu|ur[aio]|ut[eio]|ukulele|one$|once$)/.test(lower)) return false;

        return /^[aeiou]/.test(lower);

    }

    /* ======================================================
       Rules
    ====================================================== */

    /* "Hello i sam" -> "Hello, I'm Sam."  A greeting, then "I" and a name,
       is missing both its comma and the verb "am". */

    function ruleGreetingVocative(text, edits) {

        const regex = /(^|[.!?]\s+)(hello|hi|hey|hiya|howdy|greetings)\b([,\s]*)(i)\b(\s+)([A-Za-z][A-Za-z'-]*)(?=\s*(?:[.!?,;:]|$))/gi;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const greeting = match[2];

            const gap = match[3];

            const pronoun = match[4];

            const name = match[6];

            if (NOT_A_NAME.has(name.toLowerCase())) continue;

            const greetingEnd = match.index + match[1].length + greeting.length;

            const pronounStart = greetingEnd + gap.length;

            const nameStart = pronounStart + pronoun.length + match[5].length;

            if (gap.indexOf(",") === -1) {

                pushEdit(

                    edits,

                    greetingEnd,

                    greetingEnd,

                    ",",

                    "Put a comma after \"" + greeting + "\".",

                    "Punctuation",

                    "LOCAL_GREETING_COMMA"

                );

            }

            pushEdit(

                edits,

                pronounStart,

                pronounStart + pronoun.length,

                "I'm",

                "\"" + greeting + " " + pronoun + " " + name + "\" has no verb. Say \"" + greeting + ", I'm " + name + "\".",

                "Grammar",

                "LOCAL_GREETING_VERB"

            );

            if (name.charAt(0) === name.charAt(0).toLowerCase()) {

                pushEdit(

                    edits,

                    nameStart,

                    nameStart + 1,

                    name.charAt(0).toUpperCase(),

                    "A name starts with a capital letter.",

                    "Capitalization",

                    "LOCAL_NAME_CAPITAL"

                );

            }

        }

    }

    /* "I m", "I ll", "I ve": a contraction typed as two words. */

    function ruleSplitContraction(text, edits) {

        const regex = /\bi\s+(m|ll|ve|d)\b/gi;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const fixed = "I'" + match[1].toLowerCase();

            pushEdit(

                edits,

                match.index,

                match.index + match[0].length,

                fixed,

                "Write \"" + fixed + "\" as one word.",

                "Punctuation",

                "LOCAL_CONTRACTION"

            );

        }

    }

    function ruleRepeatedWords(text, edits) {

        const regex = /\b([A-Za-z']{2,})(\s+)\1\b/gi;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const first = match[1];

            const second = match[1];

            // "he had had enough" and "that that" are correct English
            if (REPEAT_ALLOWED.indexOf(first.toLowerCase()) > -1) continue;

            // "the the cat" -> keep the first word, drop " the"
            pushEdit(

                edits,

                match.index + first.length,

                match.index + match[0].length,

                "",

                "The word \"" + second + "\" is repeated.",

                "Duplication",

                "LOCAL_REPEATED_WORD"

            );

        }

    }

    function ruleMisspellings(text, edits) {

        Object.keys(MISSPELLINGS).forEach(bad => {

            const regex = new RegExp("\\b" + escapeRegex(bad) + "\\b", "gi");

            let match;

            while ((match = regex.exec(text)) !== null) {

                let fixed = matchCase(match[0], MISSPELLINGS[bad]);

                if (atSentenceStart(text, match.index)) {

                    fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);

                }

                pushEdit(

                    edits,

                    match.index,

                    match.index + match[0].length,

                    fixed,

                    "\"" + match[0] + "\" looks like a typo. Did you mean \"" + fixed + "\"?",

                    "Spelling",

                    "LOCAL_MISSPELLING"

                );

            }

        });

    }

    function ruleArticles(text, edits) {

        const regex = /\b(a|an)\s+([A-Za-z][A-Za-z'-]*)/gi;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const article = match[1];

            const word = match[2];

            const shouldBeAn = needsAn(word);

            const isAn = article.toLowerCase() === "an";

            if (shouldBeAn === isAn) continue;

            // "Vitamin A is", "grade A in": the letter, not the article
            if (article === "A" && !atSentenceStart(text, match.index)) continue;

            const fixed = matchCase(article, shouldBeAn ? "an" : "a");

            pushEdit(

                edits,

                match.index,

                match.index + article.length,

                fixed,

                "Use \"" + fixed + "\" before \"" + word + "\".",

                "Articles",

                "LOCAL_ARTICLE"

            );

        }

    }

    function ruleToBe(text, edits) {

        const rules = [

            { regex: /\b(he|she|it|this|that)\s+(are|am)\b/gi, fix: "is", single: true,
              message: "Use \"is\" with he, she, it, this or that." },

            { regex: /\b(he|she|it|this|that)\s+(were)\b/gi, fix: "was", single: true, guard: afterSubjunctive,
              message: "Use \"was\" with he, she, it, this or that." },

            { regex: /\b(i)\s+(is|are)\b/gi, fix: "am", single: true,
              message: "Use \"am\" with \"I\"." },

            { regex: /\b(we|you|they|these|those)\s+(is|am)\b/gi, fix: "are",
              message: "Use \"are\" with we, you, they, these or those." },

            { regex: /\b(we|you|they|these|those)\s+(was)\b/gi, fix: "were",
              message: "Use \"were\" with we, you, they, these or those." },

            { regex: /\b(he|she|it)\s+(don't)\b/gi, fix: "doesn't", single: true,
              message: "Use \"doesn't\" with he, she or it." },

            { regex: /\b(i|we|you|they)\s+(doesn't)\b/gi, fix: "don't",
              message: "Use \"don't\" with I, we, you or they." },

            { regex: /\b(he|she|it)\s+(have)\b/gi, fix: "has", single: true, guard: verbDecided,
              message: "Use \"has\" with he, she or it." },

            { regex: /\b(i|we|you|they)\s+(has)\b/gi, fix: "have",
              message: "Use \"have\" with I, we, you or they." }

        ];

        rules.forEach(rule => {

            let match;

            while ((match = rule.regex.exec(text)) !== null) {

                if (rule.guard && rule.guard(text, match.index)) continue;

                if (rule.single && afterAnd(text, match.index)) continue;

                if (!isSubject(text, match.index, match[1])) continue;

                const target = match[2];

                const start = match.index + match[0].length - target.length;

                pushEdit(edits, start, start + target.length, matchCase(target, rule.fix),
                    rule.message, "Agreement", "LOCAL_TO_BE");

            }

        });

    }

    function ruleComparatives(text, edits) {

        const moreRegex = new RegExp("\\bmore\\s+(" + COMPARATIVES.join("|") + ")\\b", "gi");

        let match;

        while ((match = moreRegex.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + 5,

                "",

                "\"" + match[1] + "\" is already comparative, so \"more\" is not needed.",

                "Adjectives",

                "LOCAL_DOUBLE_COMPARATIVE"

            );

        }

        const mostRegex = /\bmost\s+(best|worst)\b/gi;

        while ((match = mostRegex.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + 5,

                "",

                "\"" + match[1] + "\" is already superlative, so \"most\" is not needed.",

                "Adjectives",

                "LOCAL_DOUBLE_SUPERLATIVE"

            );

        }

    }

    function endsWithAbbreviation(text) {

        const found = /([A-Za-z][A-Za-z.]*)\.\s+$/.exec(text);

        if (!found) return false;

        const token = found[1];

        // "U.S.", "e.g.", "a.m." : the token itself holds a full stop
        if (token.indexOf(".") > -1) return true;

        // an initial: "J. K. Rowling"
        if (token.length === 1) return true;

        return ABBREVIATIONS.indexOf(token.toLowerCase()) > -1;

    }

    function ruleCapitalization(text, edits) {

        const regex = /(^|[.!?]\s+)([a-z])/g;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const position = match.index + match[1].length;

            // "the U.S. and Canada", "Mr. smith": the full stop is part of
            // an abbreviation, so this is not the start of a sentence
            if (endsWithAbbreviation(text.slice(0, position))) continue;

            pushEdit(

                edits,

                position,

                position + 1,

                match[2].toUpperCase(),

                "This sentence should start with a capital letter.",

                "Capitalization",

                "LOCAL_UPPERCASE_START"

            );

        }

        const iRegex = /(^|[\s(])i(?=[\s,.!?;:'"]|$)/g;

        while ((match = iRegex.exec(text)) !== null) {

            const position = match.index + match[1].length;

            // another rule already rewrote this "i" (for example "I'm")
            if (edits.some(edit => edit.start <= position && position < edit.end)) continue;

            pushEdit(

                edits,

                position,

                position + 1,

                "I",

                "The pronoun \"I\" is always written with a capital letter.",

                "Capitalization",

                "LOCAL_UPPERCASE_I"

            );

        }

    }

    const PROPER_NOUNS = ["cairo", "egypt", "alexandria", "giza", "london", "paris", "new york", "dubai", "riyadh", "jeddah", "istanbul", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "january", "february", "april", "june", "july", "august", "september", "october", "november", "december", "english", "arabic", "ramadan", "nile"];

    function ruleProperNouns(text, edits) {

        PROPER_NOUNS.forEach(name => {

            const re = new RegExp("\\b" + name + "\\b", "gi");

            let m;

            while ((m = re.exec(text)) !== null) {

                const right = name.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

                if (m[0] === right) continue;

                pushEdit(edits, m.index, m.index + m[0].length, right,

                    "Names of places, days and languages take a capital letter: " + right + ".",

                    "Capitalization", "proper-noun");

            }

        });

    }

    function ruleSpacing(text, edits) {

        const doubleSpace = /[ \t]{2,}/g;

        let match;

        while ((match = doubleSpace.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + match[0].length,

                " ",

                "Extra space found.",

                "Formatting",

                "LOCAL_SPACING"

            );

        }

        const beforePunctuation = /\s+([,.!?;:])/g;

        while ((match = beforePunctuation.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + match[0].length,

                match[1],

                "Do not put a space before \"" + match[1] + "\".",

                "Formatting",

                "LOCAL_SPACING"

            );

        }

    }

    const QUESTION_START = /^(what|where|when|who|whom|whose|why|how|which)\s+(is|are|was|were|am|do|does|did|can|could|will|would|shall|should|may|might|have|has|had)\b/i;

    function ruleFinalPunctuation(text, edits) {

        const trimmed = text.trimEnd();

        if (!trimmed) return;

        if (/[.!?]$/.test(trimmed)) return;

        const isQuestion = QUESTION_START.test(trimmed) ||

            /^(does|did|can|could|will|would|are|is|am|was|were|has|should|shall)(n't)?\s+(i|you|he|she|it|we|they|this|that|there|the|my|your|his|her)\b/i.test(trimmed) ||

            /^(do|don't|have|may)\s+(i|you|we|they)\b/i.test(trimmed) ||

            /^(how|what)\s+(old|much|many|long|far|often|big|tall|late|early)\s+(are|is|was|were|do|does|did|can|could|will|would)\b/i.test(trimmed);

        // a sentence that stops after a comma or a dash is left alone:
        // adding a full stop there would read worse, not better
        if (!/[A-Za-z0-9"'\u201D\u2019)\]]$/.test(trimmed)) return;

        pushEdit(

            edits,

            trimmed.length,

            trimmed.length,

            isQuestion ? "?" : ".",

            isQuestion

                ? "A question ends with a question mark."

                : "A sentence usually ends with a full stop.",

            "Punctuation",

            "LOCAL_END_PUNCTUATION"

        );

    }

    /* ======================================================
       Apply edits without overlaps
    ====================================================== */

    /* ======================================================
       Agreement, collocations and the errors Arabic speakers
       actually make. Every rule here is deterministic and quiet
       when it is not sure: a correct sentence must never move.
    ====================================================== */

    const BE_FOR = {

        i: "am", he: "is", she: "is", it: "is",

        you: "are", we: "are", they: "are"

    };

    const THIRD_PERSON_VERBS = new Set((

        "go come eat see like want need know think work play live study watch read write " +

        "make take give get have do say tell speak talk help look feel try start finish " +

        "open close buy sell drink sleep run walk sit stand love hate teach learn mean seem belong"

    ).split(/\s+/));

    function ruleAgreement(text, edits) {

        let m;

        // he do not, she dont. The other he/she/it + be/have/don't
        // mistakes are handled in ruleToBe.
        const dontWrong = /\b(he|she|it)\s+(do not|dont|doesnt)\b/gi;

        while ((m = dontWrong.exec(text)) !== null) {

            if (afterAnd(text, m.index) || !isSubject(text, m.index, m[1])) continue;

            const right = /not/i.test(m[2]) ? "does not" : "doesn't";

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, start + m[2].length, matchCase(m[2], right),
                "With he, she and it we use does, not do.",
                "agreement", "agreement-do");

        }

        // he go, she like, it work (third person -s)
        const third = /\b(he|she|it)\s+([a-z]+)\b/gi;

        while ((m = third.exec(text)) !== null) {

            const verb = m[2].toLowerCase();

            if (verb === "have" || !THIRD_PERSON_VERBS.has(verb)) continue;

            if (/\bdo\s+not\b/i.test(text.slice(m.index, m.index + m[0].length + 4))) continue;

            if (/\b(yesterday|last\s+(night|week|month|year)|ago)\b/i.test(text)) continue;

            if (verbDecided(text, m.index) || afterAnd(text, m.index)) continue;

            if (afterSubjunctive(text, m.index) && /\bwish\s+$/i.test(text.slice(0, m.index))) continue;

            if (!isSubject(text, m.index, m[1])) continue;

            const right = thirdForm(verb);

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, start + verb.length, matchCase(m[2], right),
                "With he, she and it the verb takes -s: " + right + ".",
                "agreement", "agreement-third");

        }

        // there is many people / there was many cars
        const thereIs = /\bthere\s+(is|was)\s+(many|several|two|three|four|five)\b/gi;

        while ((m = thereIs.exec(text)) !== null) {

            const right = m[1].toLowerCase() === "is" ? "are" : "were";

            pushEdit(edits, m.index + 6, m.index + 6 + m[1].length,
                matchCase(m[1], right),
                "A plural subject after there takes " + right + ".",
                "agreement", "agreement-there");

        }

    }

    function ruleAuxAgree(text, edits) {

        const wrong = /\b(i\s+am|i'm)\s+(agree|disagree)\b/gi;

        let m;

        while ((m = wrong.exec(text)) !== null) {

            pushEdit(edits, m.index, m.index + m[0].length, "I " + m[2].toLowerCase(),
                "Agree is a verb, so it does not take am: I agree.",
                "verb-form", "aux-agree");

        }

    }

    function ruleCollocations(text, edits) {

        const pairs = [

            [/\b(discuss|discussed|discusses|discussing)\s+about\b/gi, m => m.replace(/\s+about$/i, ""), "Discuss does not take about: discuss the problem.", "preposition", "colloc-discuss"],



            [/\b(depends?|depended|depending)\s+of\b/gi, m => m.replace(/\s+of$/i, " on"), "Depend takes on, not of.", "preposition", "colloc-depend"],

            [/\bmarried\s+with\b(?!\s+(children|kids|no|a|one|two|three|four|\d))/gi, m => "married to", "Married takes to, not with.", "preposition", "colloc-married"],

            [/\blisten\s+(music|the music)\b/gi, m => "listen to " + m.split(/\s+/).slice(1).join(" "), "Listen takes to: listen to music.", "preposition", "colloc-listen"],

            [/\bin\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, m => "on " + m.split(/\s+/)[1].charAt(0).toUpperCase() + m.split(/\s+/)[1].slice(1), "Days take on, not in.", "preposition", "colloc-days"]

        ];

        pairs.forEach(([re, fix, message, category, id]) => {

            let m;

            const rx = new RegExp(re.source, re.flags);

            while ((m = rx.exec(text)) !== null) {

                const replacement = fix(m[0]);

                pushEdit(edits, m.index, m.index + m[0].length, replacement, message, category, id);

            }

        });

    }

    function ruleExplainOrder(text, edits) {

        const re = /\bexplain\s+(me|us|him|her|them)\s+([^,.!?]+?)\s*([.!?]?)$/i;

        const m = re.exec(text);

        if (!m) return;

        pushEdit(edits, m.index, m.index + m[0].length,

            "explain " + m[2] + " to " + m[1] + m[3],

            "Explain takes the thing first and the person after to: explain the lesson to me.",

            "word-order", "explain-order");

    }

    function ruleAge(text, edits) {

        const wrong = /\b(i|he|she|we|they|you)\s+have\s+(\d{1,2})\s+years(\s+old\b|(?=\s*(?:[.,!?;]|$)))/gi;

        let m;

        while ((m = wrong.exec(text)) !== null) {

            const subject = m[1];

            const be = BE_FOR[subject.toLowerCase()] || "am";

            pushEdit(edits, m.index, m.index + m[0].length,

                subject + " " + be + " " + m[2] + " years old",

                "Age uses be, not have: I am 20 years old.",

                "verb-form", "age-have");

        }

    }

    function ruleSinceTense(text, edits) {

        // I am living here since 2019 -> I have been living here since 2019
        const progressive = /\b(i|we|they|he|she|you)\s+(am|is|are)\s+([a-z]+ing)\b([^.!?]*?\bsince\b)/gi;

        let m;

        while ((m = progressive.exec(text)) !== null) {

            const subject = m[1];

            const have = /^(i|we|they|you)$/i.test(subject) ? "have" : "has";

            pushEdit(edits, m.index, m.index + m[0].length,

                subject + " " + have + " been " + m[3] + m[4],

                "With since we use the present perfect continuous: have been living.",

                "tense", "since-progressive");

        }

        // I live here since 2019 -> I have lived here since 2019
        const simple = /\b(i|we|they|he|she|you)\s+([a-z]+)\b([^.!?]*?\bsince\s+\d{4})/gi;

        while ((m = simple.exec(text)) !== null) {

            const verb = m[2].toLowerCase();

            if (/^(am|is|are|was|were|have|has|had|do|does|did|will|would|can|could|should|been|being)$/.test(verb)) continue;

            if (/ing$/.test(verb)) continue;

            const have = /^(i|we|they|you)$/i.test(m[1]) ? "have" : "has";

            // back to the base form first: "he lives" -> live
            const plain = [verb, verb.replace(/s$/, ""), verb.replace(/es$/, ""), verb.replace(/ies$/, "y")]
                .find(form => COMMON_VERBS.indexOf(form) > -1);

            const known = { live: "lived", work: "worked", study: "studied", know: "known", be: "been",
                own: "owned", play: "played", love: "loved", like: "liked", want: "wanted", need: "needed",
                use: "used", stay: "stayed", teach: "taught", learn: "learned", wait: "waited",
                have: "had", drive: "driven", speak: "spoken", belong: "belonged", serve: "served" };

            // not sure of the participle: say nothing rather than "goed"
            const participle = plain && known[plain];

            if (!participle) continue;

            pushEdit(edits, m.index, m.index + m[0].length,

                m[1] + " " + have + " " + participle + m[3],

                "With since we use the present perfect: have lived.",

                "tense", "since-simple");

        }

    }

    function ruleBeSinceDuration(text, edits) {

        const re = /\b(i|we|they|you|he|she)\s+(am|is|are)\s+(here|there|in\s+[a-z]+|at\s+[a-z]+|a\s+[a-z]+)\s+since\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|a\s+few)\s+(years?|months?|weeks?|days?|hours?|minutes?)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const have = /^(i|we|they|you)$/i.test(m[1]) ? "have" : "has";

            pushEdit(edits, m.index, m.index + m[0].length,

                m[1] + " " + have + " been " + m[3] + " for " + m[4] + " " + m[5],

                "With since and a length of time we use the present perfect: have been.",

                "tense", "be-since-duration");

        }

    }

    function ruleCountability(text, edits) {

        const plurals = {

            informations: "information", advices: "advice", equipments: "equipment",

            furnitures: "furniture", homeworks: "homework", softwares: "software",

            datas: "data", luggages: "luggage", moneys: "money", knowledges: "knowledge",

            feedbacks: "feedback", newses: "news"

        };

        Object.keys(plurals).forEach(bad => {

            const re = new RegExp("\\b" + bad + "\\b", "gi");

            let m;

            while ((m = re.exec(text)) !== null) {

                pushEdit(edits, m.index, m.index + m[0].length, matchCase(m[0], plurals[bad]),

                    "This word is uncountable, so it has no plural: " + plurals[bad] + ".",

                    "countability", "countable-" + bad);

            }

        });

        // many information -> much information, much people -> many people
        const manyPluralUncountable = /\bmany\s+(informations|advices|equipments|furnitures|homeworks|moneys|knowledges|researches|feedbacks)\b/gi;

        let mp;

        while ((mp = manyPluralUncountable.exec(text)) !== null) {

            pushEdit(edits, mp.index, mp.index + mp[0].length,

                "much " + plurals[mp[1].toLowerCase()],

                "This noun is uncountable: say much " + plurals[mp[1].toLowerCase()] + ".",

                "countability", "countable-many-plural");

        }

        const manyUncountable = /\bmany\s+(information|advice|money|water|food|homework|furniture|equipment|news|traffic)(?=\s*(?:[.,!?;]|$)|\s+(?:in|on|at|to|from|for|about|and|here|today)\b)/gi;

        let m;

        while ((m = manyUncountable.exec(text)) !== null) {

            pushEdit(edits, m.index, m.index + 4, matchCase(m[0], "much"),

                "Uncountable nouns take much, not many.",

                "countability", "countable-many");

        }

        const muchPlural = /\bmuch\s+(people|books|cars|friends|things|words|students|questions)\b/gi;

        while ((m = muchPlural.exec(text)) !== null) {

            pushEdit(edits, m.index, m.index + 4, matchCase(m[0], "many"),

                "Countable plural nouns take many, not much.",

                "countability", "countable-much");

        }

    }

    function ruleUncountableBe(text, edits) {

        const re = /\b(the|this|that|my|his|her)\s+(informations|information|advices|advice|moneys|money|furnitures|furniture|equipments|equipment|homeworks|homework|news|traffic|researches|research|knowledges|knowledge)\s+(are|were)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const right = m[3].toLowerCase() === "are" ? "is" : "was";

            const start = m.index + m[0].length - m[3].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[3], right),

                "This noun is uncountable and singular, so it takes " + right + ".",

                "countability", "uncountable-be");

        }

    }

    function ruleDoubleNegative(text, edits) {

        const re = /\b(don'?t|doesn'?t|didn'?t|can'?t|couldn'?t|won'?t|wouldn'?t|isn'?t|aren'?t|wasn'?t|weren'?t|haven'?t|hasn'?t|hadn'?t|never)\s+([a-z']+)\s+(no|nothing|nobody|nowhere|none)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            // "never say no", "can't take no for an answer" are correct
            if (m[3].toLowerCase() === "no" &&
                (/^(say|says|said|saying|mean|take)$/i.test(m[2]) || !/^\s+[a-z]/i.test(text.slice(re.lastIndex)))) continue;

            const map = { no: "any", nothing: "anything", nobody: "anybody", nowhere: "anywhere", none: "any" };

            const right = map[m[3].toLowerCase()];

            pushEdit(edits, m.index + m[1].length + 1 + m[2].length + 1,

                m.index + m[1].length + 1 + m[2].length + 1 + m[3].length,

                matchCase(m[3], right),

                "One negative is enough: say " + right + ", not " + m[3] + ".",

                "negative", "double-negative");

        }

    }

    function rulePronounCase(text, edits) {

        // Me and my brother go -> My brother and I go
        const meFirst = /^(\s*)me\s+and\s+((?:my|his|her|our|the|their)\s+[a-z]+|[a-z]+)(\s+[a-z]+)/i;

        const m = meFirst.exec(text);

        if (m) {

            const other = m[2];

            const capitalised = other.charAt(0).toUpperCase() + other.slice(1);

            pushEdit(edits, m[1].length, m[1].length + m[0].length - m[3].length,

                capitalised + " and I",

                "Put the other person first and use I as the subject: my brother and I.",

                "pronoun", "pronoun-me-first");

        }

        // between you and I -> between you and me
        const betweenI = /\bbetween\s+you\s+and\s+I\b/gi;

        let b;

        while ((b = betweenI.exec(text)) !== null) {

            pushEdit(edits, b.index + b[0].length - 1, b.index + b[0].length, "me",

                "After between we use me, not I.",

                "pronoun", "pronoun-between");

        }

    }

    function ruleRelativeVerb(text, edits) {

        const re = /\b(what|who|that|which)\s+(she|he|it|everyone|everybody|nobody|someone|somebody)\s+([a-z]+)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const verb = m[3].toLowerCase();

            if (!THIRD_PERSON_VERBS.has(verb)) continue;

            if (/\b(yesterday|last\s+(night|week|month|year)|ago)\b/i.test(text)) continue;

            if (/\b(suggest|recommend|insist|demand|ask)(ed|s)?\s+$/i.test(text.slice(0, m.index))) continue;

            const right = thirdForm(verb);

            const start = m.index + m[0].length - m[3].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[3], right),

                "The subject is he, she or it, so the verb takes -s: " + right + ".",

                "agreement", "relative-verb");

        }

    }

    function ruleQuestionOrder(text, edits) {

        // He asked me where was I going -> ... where I was going
        const reported = /\b(asked|wondered|wanted to know)\b[^.!?]*?\b(where|what|when|why|how|who)\s+(was|were|is|are|can|could|will|would)\s+(i|he|she|they|we|you)\b/gi;

        let m;

        while ((m = reported.exec(text)) !== null) {

            const start = m.index + m[0].length - (m[3].length + 1 + m[4].length);

            pushEdit(edits, start, m.index + m[0].length,

                m[4] + " " + m[3],

                "In a reported question the subject comes before the verb: where I was going.",

                "word-order", "reported-question");

        }

        // How you are? -> How are you?
        const direct = /^(how|what|where|when|why|who)\s+(you|he|she|they|we)\s+(are|is|was|were|do|does|did|can|will|would)\b/i;

        const d = direct.exec(text);

        // "When you are ready, call me." and "What you do is important." are
        // correct: only a real question is reordered.
        const rest = d ? text.slice(d[0].length).trim() : "";

        const isRealQuestion = d && d[1].toLowerCase() !== "when" && text.indexOf(",") === -1 &&
            (/^[.!?]?$/.test(rest) ? !/^(do|does|did|can|will|would)$/i.test(d[3]) : /\?$/.test(rest));

        if (isRealQuestion) {

            pushEdit(edits, d[1].length + 1, d[0].length, d[3] + " " + d[2],

                "In a question the verb comes before the subject: " + d[3] + " " + d[2] + ".",

                "word-order", "direct-question");

        }

    }

    function ruleIrregularPlural(text, edits) {

        const pairs = {

            childs: "children", persons: "people", mouses: "mice", feets: "feet",

            tooths: "teeth", mans: "men", womans: "women", sheeps: "sheep",

            deers: "deer", oxes: "oxen"

        };

        Object.keys(pairs).forEach(bad => {

            const re = new RegExp("\\b" + bad + "\\b", "gi");

            let m;

            while ((m = re.exec(text)) !== null) {

                const after = new RegExp("\\b" + bad + "\\s+(is|was|has|does)\\b", "i").exec(text);

                const fixVerb = after ? { is: "are", was: "were", has: "have", does: "do" }[after[1].toLowerCase()] : "";

                pushEdit(edits, m.index, m.index + m[0].length, matchCase(m[0], pairs[bad]),

                    "The plural of " + bad.slice(0, -1) + " is " + pairs[bad] + ".",

                    "plural", "plural-" + bad);

                if (after) {

                    const vStart = m.index + m[0].length + 1;

                    pushEdit(edits, vStart, vStart + after[1].length, matchCase(after[1], fixVerb),

                        "The plural subject takes " + fixVerb + ", not " + after[1] + ".",

                        "agreement", "plural-verb");

                }

            }

        });

    }

    function ruleConfusables(text, edits) {

        const pairs = [

            [/\btheir\s+(going|trying)(?=\s+to\b)/gi, m => matchCase(m, "they're") + " " + m.split(/\s+/)[1], "Their means belonging; they're means they are.", "confusable", "conf-their"],

            [/\byour\s+(going|trying)(?=\s+to\b)/gi, m => matchCase(m, "you're") + " " + m.split(/\s+/)[1], "Your means belonging; you're means you are.", "confusable", "conf-your"],

            [/\bits\s+(?:(?:a|an|the|very|not|raining|snowing|my|your)\b|(?:hot|cold|late|early|good|bad)(?=\s*(?:[.,!?;]|$)|\s+(?:today|now|here|for|to|outside|in)\b))/gi, m => matchCase(m, "it's") + " " + m.split(/\s+/).slice(1).join(" "), "Its means belonging; it's means it is.", "confusable", "conf-its"],

            [/\bthe\s+(man|woman|person|people|boy|girl|teacher|student)\s+which\b/gi, m => m.replace(/which$/i, "who"), "Use who for people, not which.", "relative", "rel-which"],

            [/\b(the|a|an)\s+([a-z]+)\s+what\b/gi, m => m, "", "noop", "noop"]

        ];

        pairs.forEach(([re, fix, message, category, id]) => {

            if (id === "noop") return;

            let m;

            const rx = new RegExp(re.source, re.flags);

            while ((m = rx.exec(text)) !== null) {

                pushEdit(edits, m.index, m.index + m[0].length, fix(m[0]), message, category, id);

            }

        });

    }

    function ruleConditionalWill(text, edits) {

        const re = /\bif\s+(i|we|you|he|she|they|it)\s+will\s+(see|go|come|do|be|have|get|make|take|give|tell|visit|finish|study|pass|arrive|leave|win|try|find|buy|meet)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            // "I don't know if he will come" is correct: this "if" means whether
            if (/\b(know|knows|knew|wonder|wonders|wondering|sure|ask|asks|asked|see|tell me|say|certain|doubt)\s+$/i.test(text.slice(0, m.index))) continue;

            const start = m.index + 3 + m[1].length + 1;

            const verb = m[2].toLowerCase();

            const third = /^(he|she|it)$/i.test(m[1]);

            const right = third ? thirdForm(verb) : verb;

            pushEdit(edits, start, start + 5 + verb.length, third ? matchCase(verb, right) : verb,

                "After if we use the present simple, not will" + (third ? ", and the verb takes -s: " + right : "") + ".",

                "tense", "cond-will");

        }

    }

    function ruleReportedWill(text, edits) {

        const re = /\b(told|said)\b([^.!?,;:"\u201C\u201D]*?)\b(will|won't)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const right = m[3].toLowerCase() === "won't" ? "wouldn't" : "would";

            pushEdit(edits, m.index + m[0].length - m[3].length, m.index + m[0].length,

                matchCase(m[3], right),

                "After a past reporting verb we use would, not will.",

                "tense", "reported-will");

        }

    }

    function rulePastTense(text, edits) {

        if (!/\b(yesterday|last\s+(night|week|month|year)|ago)\b/i.test(text)) return;

        // "since last week" takes the present perfect, not the past simple
        if (/\bsince\b/i.test(text)) return;

        const irregular = {

            go: "went", come: "came", eat: "ate", see: "saw", buy: "bought", take: "took",

            make: "made", get: "got", have: "had", do: "did", say: "said", tell: "told",

            give: "gave", meet: "met", find: "found", think: "thought",

            write: "wrote", run: "ran", drink: "drank", sleep: "slept", leave: "left",

            win: "won", lose: "lost", pay: "paid", send: "sent", speak: "spoke",

            sit: "sat", stand: "stood", fall: "fell", feel: "felt", bring: "brought",

            teach: "taught", catch: "caught", build: "built", begin: "began", drive: "drove"

        };

        const bases = Object.keys(irregular).join("|");

        let m;

        // I am go, I'm go -> I went
        const beGo = new RegExp("\\b(i|he|she|we|they|you)(\\s+am|\\s+is|\\s+are|'m|'re|'s)\\s+(" + bases + ")\\b", "gi");

        while ((m = beGo.exec(text)) !== null) {

            const right = irregular[m[3].toLowerCase()];

            const start = m.index + m[1].length;

            pushEdit(edits, start, m.index + m[0].length, " " + right,
                "With a finished past time we use the past simple: " + right + ".",
                "tense", "past-be");

        }

        const pasts = Object.keys(irregular).map(base => irregular[base]).filter(form => form !== "had").join("|");

        const havePast = new RegExp("\\b(have|has)\\s+(" + pasts + "|come|run)\\b", "gi");

        while ((m = havePast.exec(text)) !== null) {

            // "should have told me yesterday" is correct
            if (/\b(would|could|should|might|must|may|will|can't|couldn't|shouldn't|wouldn't|not|to)\s+$/i.test(text.slice(0, m.index))) continue;

            const past = { come: "came", run: "ran" }[m[2].toLowerCase()] || m[2];

            pushEdit(edits, m.index, m.index + m[0].length, matchCase(m[1], past),
                "With a finished past time we use the past simple, not have + past: " + past + ".",
                "tense", "have-past");

        }

        // I go, my father buy ... and the second verb in "I go and buy"
        const base = new RegExp("\\b(" + bases + ")\\b", "gi");

        let changed = false;

        while ((m = base.exec(text)) !== null) {

            const before = text.slice(0, m.index);

            const subject = /\b(i|you|he|she|it|we|they|(?:my|his|her|our|their|the)\s+(?:father|mother|sister|brother|friend|friends|teacher|son|daughter|wife|husband|boss|man|woman|boy|girl|children|parents))\s+$/i.exec(before);

            const joined = changed && /\b(and|then)\s+$/i.test(before) && !/\b(will|would|can|could|should|to\s+(?!the\b|my\b|a\b|an\b|his\b|her\b|our\b|their\b|school\b|work\b|bed\b|[A-Z])[a-z]+)\b/.test(before);

            if (!subject && !joined) continue;

            if (subject) {

                // "Did you see him yesterday?", "They made it go"
                if (verbDecided(text, subject.index) || afterSubjunctive(text, subject.index)) continue;

                if (!isSubject(text, subject.index, subject[1])) continue;

            }

            const right = irregular[m[1].toLowerCase()];

            changed = true;

            pushEdit(edits, m.index, m.index + m[0].length, matchCase(m[0], right),
                "With yesterday or last week we use the past simple: " + right + ".",
                "tense", "past-base");

        }

    }

    /* ======================================================
       Round two: gerunds, plurals after numbers, object
       pronouns, modal perfects, since/for, inversion.
    ====================================================== */

    const PREPS_BEFORE_GERUND = /\b(without|before|after|for)\s+([a-z]+)\b/gi;

    /* Verbs that are not also nouns: "without help" and "before work" are
       correct, "without go" is not. */
    const GERUND_VERBS = new Set(("go come eat see know think read write make take give get have do tell " +
        "speak sit teach learn meet bring send pay ask sell leave").split(" "));

    const BASE_VERBS = new Set((

        "go come eat see like want need know think work play live study watch read write " +

        "make take give get have do say tell speak talk help look feel try start finish " +

        "open close buy sell drink sleep run walk sit stand love hate teach learn meet " +

        "find think buy bring send pay wait ask answer"

    ).split(/\s+/));

    function gerund(word) {

        if (/e$/.test(word) && !/ee$/.test(word)) return word.slice(0, -1) + "ing";

        if (!/^(open|answer|listen|visit|offer|remember)$/.test(word) && /[^aeiou][aeiou][bdgklmnprt]$/.test(word)) return word + word.slice(-1) + "ing";

        return word + "ing";

    }

    function ruleMissingArticle(text, edits) {

        const nouns = "apple|elephant|engineer|umbrella|egg|hour|idea|answer|example|university|car|book|dog|cat|friend|teacher|student|doctor|house|table|chair|phone|computer|problem|question|job|city|country|man|woman|boy|girl|pencil|bottle|window|door|garden|hotel|museum|hospital|market|bank|shop";

        const re = new RegExp("\\b(have|has|had|saw|see|sees|want|wants|need|needs|buy|bought|eat|ate|is|was|am|became|found)\\s+(" + nouns + ")\\b" + PHRASE_END, "gi");

        let m;

        while ((m = re.exec(text)) !== null) {

            const noun = m[2].toLowerCase();

            const article = needsAn(noun) ? "an" : "a";

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, start, article + " ",
                "A singular countable noun needs a or an: " + article + " " + noun + ".",
                "article", "article-missing");

        }

    }


    function ruleGerund(text, edits) {

        // look forward to meet -> look forward to meeting
        const forward = /\b(look|looks|looking|looked)\s+forward\s+to\s+([a-z]+)\b/gi;

        let m;

        while ((m = forward.exec(text)) !== null) {

            const verb = m[2].toLowerCase();

            if (!BASE_VERBS.has(verb)) continue;

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[2], gerund(verb)),

                "After to in look forward to we use the -ing form: " + gerund(verb) + ".",

                "gerund", "gerund-forward");

        }

        // after/of/without/about + base verb -> -ing
        const prep = new RegExp(PREPS_BEFORE_GERUND.source, "gi");

        while ((m = prep.exec(text)) !== null) {

            const verb = m[2].toLowerCase();

            if (!GERUND_VERBS.has(verb)) continue;

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[2], gerund(verb)),

                "After " + m[1] + " we use the -ing form: " + gerund(verb) + ".",

                "gerund", "gerund-prep");

        }

    }

    function ruleNumberPlural(text, edits) {

        const irregular = { child: "children", person: "people", man: "men", woman: "women", foot: "feet", tooth: "teeth", mouse: "mice" };

        const re = new RegExp("\\b(two|three|four|five|six|seven|eight|nine|ten|many|several|few)\\s+(child|person|man|woman|foot|tooth|mouse|cat|dog|book|car|friend|apple|table|chair|house|city|country|year|day|week|month|hour|minute|word|question|student|teacher|brother|sister|son|daughter|thing|place|idea)\\b" + PHRASE_END, "gi");

        let m;

        while ((m = re.exec(text)) !== null) {

            const noun = m[2].toLowerCase();

            const right = irregular[noun] || (/[^aeiou]y$/.test(noun) ? noun.slice(0, -1) + "ies" : noun + "s");

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[2], right),

                "After " + m[1] + " the noun is plural: " + right + ".",

                "plural", "number-plural");

        }

    }

    function ruleSingularSubjectVerb(text, edits) {

        const nouns = "father|mother|sister|brother|friend|teacher|student|son|daughter|wife|husband|boss|manager|car|dog|cat|book|child|baby|man|woman|boy|girl|city|country|name";

        const re = new RegExp("\\b(my|his|her|the|this|that|a|an)\\s+(" + nouns + ")\\s+([a-z]+)\\b", "gi");

        let m;

        while ((m = re.exec(text)) !== null) {

            const verb = m[3].toLowerCase();

            if (!THIRD_PERSON_VERBS.has(verb)) continue;

            if (/\band\s+$/i.test(text.slice(Math.max(0, m.index - 6), m.index))) continue;

            // "Does my brother like", "Let the boy go"
            if (verbDecided(text, m.index)) continue;

            // "the parents of the boy want": the subject is further back
            if (/\b(of|in|at|on|from|with|near|to|by|for|about)\s+$/i.test(text.slice(0, m.index))) continue;

            if (/\b(yesterday|last\s+(night|week|month|year)|ago)\b/i.test(text)) continue;

            const right = thirdForm(verb);

            const start = m.index + m[0].length - m[3].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[3], right),

                "A singular subject takes a verb with -s: " + right + ".",

                "agreement", "agreement-noun-verb");

        }

    }

    function ruleAfterDo(text, edits) {

        const re = /\b(do|does|did|don't|doesn't|didn't|dont|doesnt|didnt)\s+([a-z]+)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const verb = m[2].toLowerCase();

            const negative = /n'?t$/i.test(m[1]);

            // "What he does is good", "Do plays end late?" are correct
            if (!negative && (verb === "is" || verb === "was" || !/^does$/i.test(m[1]))) continue;

            if (verb === "has") {

                const start2 = m.index + m[0].length - m[2].length;

                pushEdit(edits, start2, m.index + m[0].length, matchCase(m[2], "have"),

                    "After does or did we use have, not has.",

                    "agreement", "after-do-have");

                continue;

            }

            if (verb === "is" || verb === "was") {

                const start2 = m.index + m[0].length - verb.length;

                pushEdit(edits, start2, m.index + m[0].length, matchCase(m[2], "be"),

                    "After do we use the base form be.",

                    "agreement", "after-do-be");

                continue;

            }

            if (verb.length < 3) continue;

            let base = "";

            if (/ies$/.test(verb)) base = verb.slice(0, -3) + "y";

            else if (/es$/.test(verb) && /(s|sh|ch|x|o)es$/.test(verb)) base = verb.slice(0, -2);

            else if (/s$/.test(verb) && !/ss$/.test(verb)) base = verb.slice(0, -1);

            if (!base) continue;

            if (!THIRD_PERSON_VERBS.has(base) && COMMON_VERBS.indexOf(base) === -1) continue;

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[2], base),

                "After do, does or did the verb has no -s: " + base + ".",

                "agreement", "after-do");

        }

    }

    function ruleMissingDo(text, edits) {

        const re = /\b(i|you|we|they|he|she|it)\s+not\s+([a-z]+)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const verb = m[2].toLowerCase();

            if (!THIRD_PERSON_VERBS.has(verb)) continue;

            if (afterSubjunctive(text, m.index)) continue;

            const aux = /^(he|she|it)$/i.test(m[1]) ? "does not" : "do not";

            pushEdit(edits, m.index + m[1].length + 1, m.index + m[1].length + 1 + 3, aux,

                "A negative sentence needs do or does: " + m[1] + " " + aux + " " + verb + ".",

                "auxiliary", "missing-do");

        }

    }

    function ruleObjectPronoun(text, edits) {

        const map = { i: "me", he: "him", she: "her", they: "them", we: "us", you: "you" };

        const re = new RegExp("\\b(like|likes|liked|love|loves|help|helps|helped|tell|tells|told|ask|asks|asked|call|calls|called|see|sees|saw|know|knows|knew|meet|meets|met|with|for|to|from|about|of|at)\\s+(they|he|she|we|i)\\b" + OBJECT_END, "gi");

        let m;

        while ((m = re.exec(text)) !== null) {

            const pronoun = m[2].toLowerCase();

            if (pronoun === "you") continue;

            const start = m.index + m[0].length - m[2].length;

            pushEdit(edits, start, m.index + m[0].length, matchCase(m[2], map[pronoun]),

                "After a verb or preposition we use the object form: " + map[pronoun] + ".",

                "pronoun", "object-pronoun");

        }

    }

    function ruleModalPerfect(text, edits) {

        const participles = "passed|went|came|ate|saw|bought|took|made|got|had|did|said|told|gave|met|found|thought|knew|wrote|ran|drank|slept|left|won|lost|paid|sent|spoke|sat|stood|fell|felt|brought|taught|caught|built|began|driven";

        const re = new RegExp("\\b(would|could|should|might|must)\\s+(" + participles + ")\\b", "gi");

        let m;

        while ((m = re.exec(text)) !== null) {

            const start = m.index + m[1].length + 1;

            const participle = { went: "gone", came: "come", ate: "eaten", saw: "seen", took: "taken",
                did: "done", gave: "given", knew: "known", wrote: "written", ran: "run", drank: "drunk",
                spoke: "spoken", fell: "fallen", began: "begun" }[m[2].toLowerCase()] || m[2];

            pushEdit(edits, start, m.index + m[0].length, "have " + participle,
                "After " + m[1] + " we use have + past participle: " + m[1] + " have " + participle + ".",

                "tense", "modal-perfect");

        }

    }


    function ruleSinceFor(text, edits) {

        const re = /\bsince\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|a few)\s+(years?|months?|weeks?|days?|hours?|minutes?)\b(?!\s+ago)/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            pushEdit(edits, m.index, m.index + 5, matchCase("since", "for"),

                "A length of time takes for: for three years.",

                "preposition", "since-for");

        }

    }

    function ruleConditionalPerfect(text, edits) {

        const re = /\bif\s+(i|he|she|they|we|you|it)\s+would\s+have\s+([a-z]+)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const start = m.index + 3 + m[1].length + 1;

            pushEdit(edits, start, m.index + m[0].length, "had " + m[2],

                "In the third conditional we use if + had + past participle, not would have.",

                "tense", "cond-perfect");

        }

    }

    function ruleInversion(text, edits) {

        const re = /\bnot only\s+(i|he|she|they|we|you)\s+(was|were|is|are|did|do|does|can|could|will|would|had|have|has)\b/gi;

        let m;

        while ((m = re.exec(text)) !== null) {

            const start = m.index + 9;

            pushEdit(edits, start, m.index + m[0].length, m[2] + " " + m[1],

                "After not only the verb comes before the subject: not only was he late.",

                "word-order", "inversion-not-only");

        }

    }

    function ruleContractions(text, edits) {

        const map = {

            dont: "don't", cant: "can't", wont: "won't", isnt: "isn't", arent: "aren't",

            wasnt: "wasn't", werent: "weren't", didnt: "didn't", doesnt: "doesn't",

            havent: "haven't", hasnt: "hasn't", hadnt: "hadn't", couldnt: "couldn't",

            wouldnt: "wouldn't", shouldnt: "shouldn't", im: "I'm", ive: "I've",

            youre: "you're", theyre: "they're", hes: "he's", shes: "she's",

            whos: "who's", weve: "we've", theyve: "they've", thats: "that's", whats: "what's"

        };

        Object.keys(map).forEach(bad => {

            const re = new RegExp("\\b" + bad + "\\b", "gi");

            let m;

            while ((m = re.exec(text)) !== null) {

                pushEdit(edits, m.index, m.index + m[0].length, matchCase(m[0], map[bad]),

                    "This contraction needs an apostrophe: " + map[bad] + ".",

                    "contraction", "contraction-" + bad);

            }

        });

    }

    /* ======================================================
       The same explanation in simple Egyptian Arabic, so the
       rules mode teaches exactly like the AI mode does.
    ====================================================== */

    const ARABIC_BY_CATEGORY = {

        greeting: "لما تحيّي حد وتعرّف نفسك، قول التحية وبعدها فاصلة وبعدها I'm واسمك.",

        Punctuation: "الجملة لازم تقف في الآخر بعلامة: نقطة أو علامة استفهام أو تعجب.",

        Capitalization: "أول حرف في الجملة كبير، وضمير I دايمًا كبير.",

        agreement: "الفعل لازم يطابق الفاعل: he goes، they go، I am، they are.",

        Agreement: "الفعل لازم يطابق الفاعل: he goes، they go، I am، they are.",

        Articles: "الاسم المفرد المعدود لازم قبله a أو an، و an قبل الحروف المتحركة.",

        article: "الاسم المفرد المعدود لازم قبله a أو an، و an قبل الحروف المتحركة.",

        plural: "في الجمع الشكل بيتغيّر: child بتصير children، person بتصير people، وبعد الرقم الاسم بيبقى جمع.",

        tense: "الزمن لازم يبان في الفعل: مع yesterday و last week بنستخدم الماضي، ومع since بنستخدم المضارع التام.",

        gerund: "بعد حرف الجر أو بعد to في look forward to بنستخدم الفعل + ing.",

        Spelling: "الكلمة مكتوبة غلط، والتصحيح فوق هو الكتابة الصح.",

        pronoun: "ضمير الفاعل غير ضمير المفعول: I تصير me، he تصير him، they تصير them.",

        negative: "نفي واحد يكفي في الجملة الإنجليزية.",

        preposition: "كل فعل أو صفة ليها حرف الجر الخاص بيها: depend on، married to، discuss (بدون about).",

        relative: "للأشخاص بنستخدم who، وللأشياء which.",

        "word-order": "ترتيب الكلمات مهم: في السؤال الفعل بييجي قبل الفاعل، وفي الكلام غير المباشر الفاعل بييجي قبل الفعل.",

        countability: "بعض الأسماء غير معدودة، فمالهاش جمع وبتاخد much مش many.",

        Adjectives: "الصفة ليها شكل واحد للمقارنة: taller، مش more taller.",

        confusable: "في كلمات بتتشابه في النطق وبتختلف في المعنى: their / they're، its / it's.",

        "verb-form": "شكل الفعل مش مظبوط في الجملة دي.",

        auxiliary: "الجملة المنفية محتاجة do أو does قبل الفعل.",

        grammar: "القاعدة هنا إن الجملة تتكتب بالشكل الصحيح اللي فوق."

    };

    function arabicFor(category, ruleId) {

        return ARABIC_BY_CATEGORY[category] || ARABIC_BY_CATEGORY[String(ruleId || "").split("-")[0]] ||

            "التصحيح اللي فوق هو الشكل الصح للجملة.";

    }

    function resolveEdits(text, edits) {

        const sorted = edits.slice().sort((a, b) => a.start - b.start || b.end - a.end);

        const kept = [];

        let lastEnd = -1;

        sorted.forEach(edit => {

            if (edit.start < lastEnd) return;

            kept.push(edit);

            lastEnd = edit.end;

        });

        let output = "";

        let cursor = 0;

        kept.forEach(edit => {

            output += text.slice(cursor, edit.start) + edit.replacement;

            cursor = edit.end;

        });

        output += text.slice(cursor);

        return { text: output, kept };

    }

    /* ======================================================
       Is the sentence still not a sentence?
    ====================================================== */

    function hasFiniteVerb(text) {

        const words = String(text || "")

            .replace(/[\u2018\u2019]/g, "'")

            .toLowerCase()

            .match(/[a-z][a-z']*/g) || [];

        for (const word of words) {

            if (word.indexOf("'") > -1) {

                // I'm, he's, they're, we've, I'd, I'll, don't, can't, won't
                if (/'(m|re|s|ve|d|ll)$/.test(word)) return true;

                if (/n't$/.test(word)) return true;

            }

            if (BE_AND_AUX.has(word)) return true;

            if (VERB_FORMS.has(word)) return true;

            if (word.length > 3 && /ed$/.test(word)) return true;

            // works, depends, watches: a third person -s form of a known verb
            if (/s$/.test(word) && word.length > 2 && COMMON_VERBS.indexOf(word.replace(/es$/, "").replace(/s$/, "")) > -1) return true;

        }

        return false;

    }

    /**
     * What is still wrong with a sentence after the rules have run.
     * Used by the Grammar tab so it never calls a broken sentence fixed.
     * @param {string} text
     * @returns {string[]}
     */

    function warnings(text) {

        const list = [];

        const value = String(text || "").trim();

        if (!value) return list;

        if (!/[A-Za-z]/.test(value)) return list;

        // a sentence with accents is not English: leave it to the caller
        if (/[\u00C0-\u024F]/.test(value)) return list;

        const words = value.split(/\s+/).filter(Boolean);

        // "Thanks", "Hello Sam", "Good morning everyone" are fine as they are
        if (words.length < 3) return list;

        if (BARE_GREETING.test(value)) return list;

        if (ACKNOWLEDGMENT.test(value) && words.length <= 5) return list;

        // "What a day!" has no verb and is still good English
        if (/^(what|how)\s+(a|an)\b/i.test(value)) return list;

        if (!hasFiniteVerb(value)) {

            list.push("There is no verb here, so this is not a complete sentence yet.");

        }

        return list;

    }

    /* ======================================================
       Public API
    ====================================================== */

    /**
     * Check text with the local rules.
     * @param {string} text
     * @returns {{text:string, matches:Array}}
     */

    function check(text) {

        const input = String(text || "");

        const edits = [];

        ruleAgreement(input, edits);

        ruleGreetingVocative(input, edits);

        ruleRepeatedWords(input, edits);

        ruleSplitContraction(input, edits);

        ruleMisspellings(input, edits);

        ruleArticles(input, edits);

        ruleToBe(input, edits);

        ruleComparatives(input, edits);

        ruleAuxAgree(input, edits);

        ruleCollocations(input, edits);

        ruleExplainOrder(input, edits);

        ruleAge(input, edits);

        ruleSinceTense(input, edits);

        ruleCountability(input, edits);

        ruleDoubleNegative(input, edits);

        ruleUncountableBe(input, edits);

        rulePronounCase(input, edits);

        ruleQuestionOrder(input, edits);

        ruleRelativeVerb(input, edits);

        ruleIrregularPlural(input, edits);

        ruleConfusables(input, edits);

        ruleConditionalWill(input, edits);

        rulePastTense(input, edits);

        ruleGerund(input, edits);

        ruleMissingArticle(input, edits);

        ruleNumberPlural(input, edits);

        ruleSingularSubjectVerb(input, edits);

        ruleObjectPronoun(input, edits);

        ruleMissingDo(input, edits);

        ruleAfterDo(input, edits);

        ruleModalPerfect(input, edits);

        ruleSinceFor(input, edits);

        ruleBeSinceDuration(input, edits);

        ruleInversion(input, edits);

        ruleConditionalPerfect(input, edits);

        ruleContractions(input, edits);

        ruleProperNouns(input, edits);

        ruleSpacing(input, edits);

        ruleCapitalization(input, edits);

        const resolved = resolveEdits(input, edits);

        // The other rules may rewrite the first word, so the capital letter is
        // fixed on the final text, not on the input.
        let finalText = resolved.text;

        const firstLetter = /^([\s"'([{]*)([a-z])/.exec(finalText);

        if (firstLetter) {

            const at = firstLetter[1].length;

            finalText = finalText.slice(0, at) + firstLetter[2].toUpperCase() + finalText.slice(at + 1);

        }

        // final punctuation runs on the finished text, so a sentence whose
        // word order was just fixed still ends with the right mark
        const tailEdits = [];

        ruleFinalPunctuation(finalText, tailEdits);

        if (tailEdits.length) {

            const tailResolved = resolveEdits(finalText, tailEdits);

            finalText = tailResolved.text;

            // the mark belongs at the end of what was typed, not at a
            // position counted on the corrected text
            const end = input.trimEnd().length;

            resolved.kept = resolved.kept.concat(

                tailResolved.kept.map(edit => ({ ...edit, start: end, end }))

            );

        }

        const matches = resolved.kept.map(edit => ({

            offset: edit.start,

            length: edit.end - edit.start,

            message: edit.message,

            arabic: arabicFor(edit.category, edit.ruleId),

            shortMessage: edit.category,

            replacements: edit.replacement === ""

                ? []

                : [{ value: edit.replacement }],

            rule: {

                id: edit.ruleId,

                issueType: "grammar",

                category: { id: edit.category, name: edit.category }

            }

        }));

        return { text: finalText, matches };

    }

    return { check, warnings, hasFiniteVerb };

})();

/* ==========================================================
   End of local-grammar.js
========================================================== */
