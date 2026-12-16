/* ==========================================================
   English-Bot
   placement-data.js
   The question bank for the English placement test.

   Everything here is written from the app's own material:
     - the grammar items follow the same areas as the app's rule
       set (articles, agreement, tense, prepositions, modals,
       gerunds and infinitives, comparatives, conditionals,
       reported speech, word order)
     - the vocabulary items use words that are in the app's CEFR
       list, at the level the list gives them, and ask for an
       English synonym or meaning, never an Arabic one
     - the reading passages are written at A2, B1 and B2

   Levels are marked per item, so the test can report a CEFR level
   instead of a bare score. A run draws a fixed number of items per
   level and shuffles them, so two runs are not the same paper.
========================================================== */

"use strict";

window.PLACEMENT_BANK = {

    grammar: [

        /* ---------------- A1 ---------------- */
        { level: "A1", topic: "verb be", q: "She ___ a teacher.", options: ["is", "are", "am", "be"], answer: 0 },
        { level: "A1", topic: "have got", q: "I ___ two brothers.", options: ["have", "has", "having", "am have"], answer: 0 },
        { level: "A1", topic: "questions", q: "___ you like coffee?", options: ["Do", "Does", "Are", "Is"], answer: 0 },
        { level: "A1", topic: "there is", q: "There ___ a book on the table.", options: ["is", "are", "be", "have"], answer: 0 },
        { level: "A1", topic: "present simple", q: "He ___ to school every day.", options: ["goes", "go", "going", "gone"], answer: 0 },
        { level: "A1", topic: "articles", q: "This is ___ apple.", options: ["an", "a", "the", "some"], answer: 0 },
        { level: "A1", topic: "verb be", q: "They ___ from Egypt.", options: ["are", "is", "am", "be"], answer: 0 },
        { level: "A1", topic: "plurals", q: "There are three ___ in the garden.", options: ["children", "childs", "childes", "child"], answer: 0 },

        /* ---------------- A2 ---------------- */
        { level: "A2", topic: "past simple", q: "Yesterday I ___ to the market.", options: ["went", "go", "gone", "goes"], answer: 0 },
        { level: "A2", topic: "comparatives", q: "She is ___ than her brother.", options: ["taller", "tall", "tallest", "more tall"], answer: 0 },
        { level: "A2", topic: "present perfect", q: "I have lived here ___ 2019.", options: ["since", "for", "from", "at"], answer: 0 },
        { level: "A2", topic: "quantifiers", q: "There isn't ___ milk in the fridge.", options: ["any", "some", "many", "a few"], answer: 0 },
        { level: "A2", topic: "past continuous", q: "We ___ TV when the phone rang.", options: ["were watching", "watch", "are watching", "watched"], answer: 0 },
        { level: "A2", topic: "question tags", q: "He doesn't like coffee, ___?", options: ["does he", "doesn't he", "is he", "isn't it"], answer: 0 },
        { level: "A2", topic: "first conditional", q: "If it rains, I ___ at home.", options: ["will stay", "stay", "would stay", "stayed"], answer: 0 },
        { level: "A2", topic: "prepositions", q: "The meeting is ___ Monday morning.", options: ["on", "in", "at", "to"], answer: 0 },

        /* ---------------- B1 ---------------- */
        { level: "B1", topic: "gerund after preposition", q: "I'm looking forward to ___ you.", options: ["seeing", "see", "seen", "saw"], answer: 0 },
        { level: "B1", topic: "past perfect", q: "By the time we arrived, the film ___.", options: ["had started", "started", "has started", "starts"], answer: 0 },
        { level: "B1", topic: "verb patterns", q: "He suggested ___ a taxi.", options: ["taking", "to take", "take", "took"], answer: 0 },
        { level: "B1", topic: "passive", q: "The book ___ by millions of people.", options: ["was read", "read", "reads", "is reading"], answer: 0 },
        { level: "B1", topic: "relative clauses", q: "She is the woman ___ car was stolen.", options: ["whose", "who", "which", "whom"], answer: 0 },
        { level: "B1", topic: "wish", q: "I wish I ___ more free time.", options: ["had", "have", "will have", "am having"], answer: 0 },
        { level: "B1", topic: "modals", q: "You ___ smoke here; it is forbidden.", options: ["mustn't", "don't have to", "needn't", "couldn't"], answer: 0 },
        { level: "B1", topic: "used to", q: "He is used to ___ up early.", options: ["getting", "get", "got", "gets"], answer: 0 },

        /* ---------------- B2 ---------------- */
        { level: "B2", topic: "third conditional", q: "Had I known, I ___ differently.", options: ["would have acted", "would act", "will act", "had acted"], answer: 0 },
        { level: "B2", topic: "passive with modal", q: "The report ___ by Friday.", options: ["must be finished", "must finish", "must finishing", "must to finish"], answer: 0 },
        { level: "B2", topic: "verb patterns", q: "She denied ___ the money.", options: ["taking", "to take", "take", "took"], answer: 0 },
        { level: "B2", topic: "it's time", q: "It's high time we ___.", options: ["left", "leave", "will leave", "have left"], answer: 0 },
        { level: "B2", topic: "linkers", q: "___ the bad weather, we went out.", options: ["Despite", "Although", "However", "Because"], answer: 0 },
        { level: "B2", topic: "inversion", q: "No sooner ___ than it started to rain.", options: ["had we arrived", "we had arrived", "did we arrive", "we arrived"], answer: 0 },
        { level: "B2", topic: "passive gerund", q: "He is not used to ___ criticised.", options: ["being", "be", "been", "be being"], answer: 0 },
        { level: "B2", topic: "double comparative", q: "The more you practise, ___ you become.", options: ["the better", "better", "the best", "more better"], answer: 0 },

        /* ---------------- C1 ---------------- */
        { level: "C1", topic: "inverted conditional", q: "Were it not for her help, I ___ succeeded.", options: ["wouldn't have", "won't have", "hadn't", "didn't"], answer: 0 },
        { level: "C1", topic: "inversion with negative adverb", q: "Little ___ that he was being watched.", options: ["did he know", "he knew", "he did know", "he knows"], answer: 0 },
        { level: "C1", topic: "dependent preposition", q: "She is credited ___ the discovery.", options: ["with", "for", "to", "of"], answer: 0 },
        { level: "C1", topic: "fixed expression", q: "The proposal is ___ to approval by the board.", options: ["subject", "liable", "prone", "open"], answer: 0 },
        { level: "C1", topic: "inversion", q: "Scarcely ___ the door when the phone rang.", options: ["had I closed", "I had closed", "did I close", "I closed"], answer: 0 },
        { level: "C1", topic: "subjunctive", q: "It is imperative that he ___ present at the hearing.", options: ["be", "is", "was", "will be"], answer: 0 },
        { level: "C1", topic: "dependent preposition", q: "They attributed the delay ___ technical problems.", options: ["to", "for", "with", "of"], answer: 0 },
        { level: "C1", topic: "dependent preposition", q: "He is regarded ___ the finest player of his generation.", options: ["as", "like", "for", "to"], answer: 0 }

    ],

    vocabulary: [

        /* ---------------- A1 ---------------- */
        { level: "A1", word: "happy", q: "Which word means the same as \"happy\"?", options: ["glad", "angry", "tired", "hungry"], answer: 0 },
        { level: "A1", word: "big", q: "Which word means the same as \"big\"?", options: ["large", "small", "short", "thin"], answer: 0 },
        { level: "A1", word: "begin", q: "Which word means the same as \"begin\"?", options: ["start", "stop", "finish", "wait"], answer: 0 },
        { level: "A1", word: "close", q: "Which word means the opposite of \"close\"?", options: ["open", "shut", "lock", "enter"], answer: 0 },
        { level: "A1", word: "fast", q: "Which word means the same as \"fast\"?", options: ["quick", "slow", "late", "long"], answer: 0 },
        { level: "A1", word: "sad", q: "Which word means the same as \"sad\"?", options: ["unhappy", "excited", "polite", "busy"], answer: 0 },
        { level: "A1", word: "buy", q: "Which word means the opposite of \"buy\"?", options: ["sell", "pay", "keep", "spend"], answer: 0 },
        { level: "A1", word: "small", q: "Which word means the same as \"small\"?", options: ["little", "wide", "heavy", "deep"], answer: 0 },

        /* ---------------- A2 ---------------- */
        { level: "A2", word: "difficult", q: "Which word means the same as \"difficult\"?", options: ["hard", "easy", "cheap", "quiet"], answer: 0 },
        { level: "A2", word: "rich", q: "Which word means the same as \"rich\"?", options: ["wealthy", "poor", "famous", "kind"], answer: 0 },
        { level: "A2", word: "clever", q: "Which word means the same as \"clever\"?", options: ["smart", "lazy", "brave", "calm"], answer: 0 },
        { level: "A2", word: "afraid", q: "Which word means the same as \"afraid\"?", options: ["scared", "proud", "glad", "sure"], answer: 0 },
        { level: "A2", word: "reply", q: "Which word means the same as \"reply\"?", options: ["answer", "ask", "repeat", "refuse"], answer: 0 },
        { level: "A2", word: "choose", q: "Which word means the same as \"choose\"?", options: ["pick", "change", "check", "count"], answer: 0 },
        { level: "A2", word: "huge", q: "Which word means the same as \"huge\"?", options: ["very big", "very small", "very old", "very new"], answer: 0 },
        { level: "A2", word: "borrow", q: "What does \"borrow\" mean?", options: ["take something and give it back later", "give something and never get it back", "buy something for a friend", "lose something"], answer: 0 },

        /* ---------------- B1 ---------------- */
        { level: "B1", word: "achieve", q: "Which word means the same as \"achieve\"?", options: ["succeed in doing", "fail to do", "refuse to do", "forget to do"], answer: 0 },
        { level: "B1", word: "avoid", q: "What does \"avoid\" mean?", options: ["stay away from something", "look forward to something", "take part in something", "give up something"], answer: 0 },
        { level: "B1", word: "improve", q: "Which word means the same as \"improve\"?", options: ["make better", "make worse", "make bigger", "make slower"], answer: 0 },
        { level: "B1", word: "refuse", q: "What does \"refuse\" mean?", options: ["say you will not do something", "say you will do something", "ask someone to wait", "agree to help"], answer: 0 },
        { level: "B1", word: "suggest", q: "Which word means the same as \"suggest\"?", options: ["put forward an idea", "ask a question", "give an order", "tell a story"], answer: 0 },
        { level: "B1", word: "ordinary", q: "Which word means the same as \"ordinary\"?", options: ["normal", "strange", "expensive", "ancient"], answer: 0 },
        { level: "B1", word: "reliable", q: "What does \"reliable\" describe?", options: ["someone you can trust", "someone who is often late", "something that is very cheap", "something that is easy to break"], answer: 0 },
        { level: "B1", word: "increase", q: "Which word means the opposite of \"increase\"?", options: ["reduce", "grow", "expand", "raise"], answer: 0 },

        /* ---------------- B2 ---------------- */
        { level: "B2", word: "accurate", q: "Which word means the same as \"accurate\"?", options: ["correct in every detail", "roughly true", "completely false", "easy to read"], answer: 0 },
        { level: "B2", word: "essential", q: "Which word means the same as \"essential\"?", options: ["absolutely necessary", "quite useful", "slightly unusual", "fairly cheap"], answer: 0 },
        { level: "B2", word: "reluctant", q: "What does \"reluctant\" mean?", options: ["unwilling to do something", "eager to do something", "unable to do something", "asked to do something"], answer: 0 },
        { level: "B2", word: "brief", q: "Which word means the same as \"brief\"?", options: ["short", "long", "boring", "polite"], answer: 0 },
        { level: "B2", word: "obvious", q: "Which word means the same as \"obvious\"?", options: ["easy to see or notice", "hard to believe", "likely to happen", "impossible to prove"], answer: 0 },
        { level: "B2", word: "persuade", q: "Which word means the same as \"persuade\"?", options: ["convince", "prevent", "pretend", "promise"], answer: 0 },
        { level: "B2", word: "generous", q: "What does \"generous\" describe?", options: ["someone who gives freely", "someone who saves money", "someone who complains a lot", "someone who works late"], answer: 0 },
        { level: "B2", word: "complicated", q: "Which word means the same as \"complicated\"?", options: ["not simple", "not important", "not finished", "not real"], answer: 0 },

        /* ---------------- C1 ---------------- */
        { level: "C1", word: "ambiguous", q: "What does \"ambiguous\" mean?", options: ["having more than one possible meaning", "having a single clear meaning", "having no meaning at all", "having a hidden message"], answer: 0 },
        { level: "C1", word: "tedious", q: "Which word means the same as \"tedious\"?", options: ["boring and long", "short and clear", "hard and painful", "rare and valuable"], answer: 0 },
        { level: "C1", word: "plausible", q: "Which word means the same as \"plausible\"?", options: ["believable", "impossible", "certain", "obvious"], answer: 0 },
        { level: "C1", word: "meticulous", q: "What does \"meticulous\" describe?", options: ["someone who is very careful about detail", "someone who works very fast", "someone who avoids decisions", "someone who forgets things"], answer: 0 },
        { level: "C1", word: "resilient", q: "What does \"resilient\" describe?", options: ["able to recover quickly from difficulty", "unwilling to change plans", "easy to damage", "slow to understand"], answer: 0 },
        { level: "C1", word: "obsolete", q: "Which word means the same as \"obsolete\"?", options: ["no longer used", "newly invented", "widely admired", "poorly built"], answer: 0 },
        { level: "C1", word: "candid", q: "Which word means the same as \"candid\"?", options: ["honest and direct", "careful and polite", "quiet and shy", "clever and funny"], answer: 0 },
        { level: "C1", word: "lucrative", q: "What does \"lucrative\" mean?", options: ["producing a lot of money", "costing a lot of money", "lasting a long time", "needing a lot of work"], answer: 0 }

    ],

    reading: [

        {
            id: "r-a2",
            level: "A2",
            title: "A new job",
            text: "Sara works in a small shop in Cairo. She starts at nine in the morning and finishes at five. Last month the shop was very busy, so her manager asked her to stay one hour later every day. Sara was tired, but she said yes. On Friday the manager gave her a small extra payment and said, \"Thank you, you helped us a lot.\" Sara was happy. She used the money to buy a new book for her English class.",

            questions: [
                { q: "Where does Sara work?", options: ["In a small shop in Cairo", "In a school", "In a big office", "In a hospital"], answer: 0 },
                { q: "What time does Sara finish work?", options: ["At five", "At nine", "At six", "At four"], answer: 0 },
                { q: "Why did the manager ask her to stay later?", options: ["Because the shop was very busy", "Because she was late", "Because she wanted more money", "Because it was a holiday"], answer: 0 },
                { q: "How did Sara feel when she was asked to stay later?", options: ["Tired, but she agreed", "Angry, and she refused", "Excited, and she smiled", "Bored, and she left"], answer: 0 },
                { q: "What did she do with the money?", options: ["She bought a book", "She bought a dress", "She gave it to a friend", "She saved all of it"], answer: 0 }
            ]
        },

        {
            id: "r-b1",
            level: "B1",
            title: "Why we forget what we read",
            text: "Reading on a screen feels easier than reading on paper, but it is not always better. Researchers asked two groups of students to read the same article. One group read it on a laptop and the other on paper. A week later, the paper group remembered more of the details. The researchers believe that when we read on a screen we often scroll quickly and skip small words. On paper, our eyes move more slowly, so the brain has more time to build connections. The screen itself is not the problem. The problem is the way we behave when we read on it. If you slow down, take short notes and stop scrolling for a moment, a screen can work just as well.",

            questions: [
                { q: "What did the researchers compare?", options: ["Reading on a laptop and on paper", "Reading in two different languages", "Two different articles", "Reading in the morning and at night"], answer: 0 },
                { q: "What happened a week later?", options: ["The paper group remembered more details", "The laptop group remembered more details", "Both groups remembered the same", "Both groups forgot everything"], answer: 0 },
                { q: "What do the researchers think is the problem?", options: ["The way we behave when reading on a screen", "The screens themselves", "The difficulty of the article", "The age of the students"], answer: 0 },
                { q: "According to the text, what happens on paper?", options: ["Our eyes move more slowly", "We read much faster", "We skip more words", "We forget the details"], answer: 0 },
                { q: "What advice does the text give?", options: ["Slow down and take short notes", "Never read on a screen", "Read everything twice", "Only read short articles"], answer: 0 }
            ]
        },

        {
            id: "r-b2",
            level: "B2",
            title: "The cost of a free lunch",
            text: "When a company offers its service for nothing, the customer is usually not the buyer. The buyer is the advertiser, and the product is attention. This is not new, but the scale is. A single person may give away several hours a day to applications that measure, predict and sell their interests. Defenders of the model argue that it is a fair exchange: people receive a useful service and pay with something they did not value much anyway. Critics reply that this argument only works if the exchange is understood, and that very few users read the terms that describe it. The disagreement is therefore less about money than about consent. A market can only be called free when both sides know what is being traded.",

            questions: [
                { q: "In the model described, who pays?", options: ["The advertiser", "The user", "The government", "Nobody"], answer: 0 },
                { q: "What is being sold?", options: ["Attention", "Software", "Advertising space on billboards", "Personal computers"], answer: 0 },
                { q: "What do defenders of the model claim?", options: ["That the exchange is fair", "That users pay too much", "That the model is new", "That attention cannot be measured"], answer: 0 },
                { q: "What do critics say about the defenders' argument?", options: ["It only works if users understand the exchange", "It ignores the cost of advertising", "It is supported by the terms", "It applies only to large companies"], answer: 0 },
                { q: "What is the disagreement really about, according to the text?", options: ["Consent", "Money", "Technology", "Advertising prices"], answer: 0 }
            ]
        }

    ]

};

/* ==========================================================
   End of placement-data.js
========================================================== */
