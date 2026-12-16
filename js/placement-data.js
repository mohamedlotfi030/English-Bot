/* ==========================================================
   English-Bot
   placement-data.js
   The item bank for the English level test (version 9).

   Shape of the test:
     1. Vocabulary  30 items  - a definition, then six words
     2. Grammar     15 items  - 3 passages, 5 inline blanks each
     3. Reading     10 items  - 3 passages (3, 3 and 4 questions)
     4. Listening    8 items  - speech first, then a question

   Every item is tagged with a CEFR level, so the result can
   report a level instead of a bare score. The bank holds more
   than one paper's worth of material in every section, and a
   run draws a different mix, so a retake is not the same test.

   House rules for this bank:
     - vocabulary distractors are the same part of speech as
       the answer, and every option is a word a learner at that
       level could meet
     - a definition reads like a dictionary definition, never
       like a riddle
     - grammar blanks are inside connected text and test linking
       words and determiners, not isolated tense drills
     - reading questions ask for inference (main point, cause,
       reaction), never for a word copied out of the passage
     - nothing here is copied from a commercial test; the items
       are original, written in the same style
========================================================== */

"use strict";

window.PLACEMENT_BANK = {

    /* ======================================================
       Section 1: Vocabulary
       def     the definition the learner reads
       options six words, same part of speech
       answer  index of the correct word in options
    ====================================================== */

    vocabulary: [

        /* ---------------- A1 ---------------- */
        { level: "A1", pos: "adj", def: "costing very little money", options: ["cheap", "expensive", "narrow", "heavy", "tidy", "polite"], answer: 0 },
        { level: "A1", pos: "noun", def: "a place where you go to buy things", options: ["shop", "kitchen", "office", "garden", "station", "library"], answer: 0 },
        { level: "A1", pos: "verb", def: "to move through water using your arms and legs", options: ["swim", "climb", "jump", "push", "carry", "ride"], answer: 0 },
        { level: "A1", pos: "noun", def: "the first meal of the day", options: ["breakfast", "dinner", "dessert", "snack", "menu", "recipe"], answer: 0 },
        { level: "A1", pos: "verb", def: "to make a picture with a pen or a pencil", options: ["draw", "count", "build", "wash", "spell", "measure"], answer: 0 },
        { level: "A1", pos: "noun", def: "a person who lives in the house next to yours", options: ["neighbour", "cousin", "customer", "stranger", "driver", "guest"], answer: 0 },
        { level: "A1", pos: "verb", def: "to rest with your eyes closed, usually at night", options: ["sleep", "stand", "listen", "cook", "drive", "smile"], answer: 0 },
        { level: "A1", pos: "noun", def: "the part of the day that comes after the night", options: ["morning", "evening", "afternoon", "midnight", "weekend", "season"], answer: 0 },
        { level: "A1", pos: "adj", def: "covered in mud or dust and needing a wash", options: ["dirty", "clean", "empty", "quiet", "fresh", "soft"], answer: 0 },
        { level: "A1", pos: "verb", def: "to take something for a short time and give it back later", options: ["borrow", "buy", "sell", "throw", "break", "hide"], answer: 0 },

        /* ---------------- A2 ---------------- */
        { level: "A2", pos: "adj", def: "full of people, with no space left to move", options: ["crowded", "silent", "empty", "narrow", "tidy", "cheap"], answer: 0 },
        { level: "A2", pos: "verb", def: "to make something work again after it is broken", options: ["repair", "refuse", "replace", "remove", "repeat", "reduce"], answer: 0 },
        { level: "A2", pos: "noun", def: "the piece of paper a shop gives you after you pay", options: ["receipt", "ticket", "map", "label", "poster", "licence"], answer: 0 },
        { level: "A2", pos: "adj", def: "behaving in a kind way that shows respect for other people", options: ["polite", "honest", "brave", "lazy", "curious", "patient"], answer: 0 },
        { level: "A2", pos: "verb", def: "to say sorry for something you have done", options: ["apologise", "complain", "agree", "refuse", "promise", "argue"], answer: 0 },
        { level: "A2", pos: "noun", def: "the bags and cases you take with you when you travel", options: ["luggage", "furniture", "equipment", "clothing", "rubbish", "stationery"], answer: 0 },
        { level: "A2", pos: "adj", def: "happening quickly and with no warning at all", options: ["sudden", "gradual", "frequent", "gentle", "final", "ordinary"], answer: 0 },
        { level: "A2", pos: "verb", def: "to take something to the place where it is needed", options: ["deliver", "collect", "borrow", "order", "return", "pack"], answer: 0 },
        { level: "A2", pos: "noun", def: "a line of people waiting for their turn", options: ["queue", "crowd", "team", "audience", "staff", "group"], answer: 0 },
        { level: "A2", pos: "adj", def: "able to be trusted to do what they promised", options: ["reliable", "cheerful", "generous", "talented", "famous", "careful"], answer: 0 },
        { level: "A2", pos: "verb", def: "to say what you think someone should do", options: ["suggest", "insist", "deny", "admit", "complain", "announce"], answer: 0 },
        { level: "A2", pos: "noun", def: "words that help someone decide what to do", options: ["advice", "order", "warning", "promise", "excuse", "rumour"], answer: 0 },

        /* ---------------- A1 (second half) ---------------- */
        { level: "A1", pos: "adj", def: "wanting or needing food", options: ["hungry", "thirsty", "sleepy", "angry", "busy", "ready"], answer: 0 },
        { level: "A1", pos: "noun", def: "the room where you cook food", options: ["kitchen", "bedroom", "garden", "garage", "bathroom", "hall"], answer: 0 },
        { level: "A1", pos: "noun", def: "a written message that you send to someone in an envelope", options: ["letter", "photo", "bill", "card", "note", "list"], answer: 0 },
        { level: "A1", pos: "verb", def: "to move forward on your feet", options: ["walk", "sit", "throw", "hold", "fall", "climb"], answer: 0 },
        { level: "A1", pos: "adj", def: "feeling pleased and smiling a lot", options: ["happy", "tired", "afraid", "bored", "quiet", "serious"], answer: 0 },
        { level: "A1", pos: "noun", def: "the clear liquid that falls as rain and that we drink", options: ["water", "bread", "salt", "milk", "juice", "soup"], answer: 0 },
        { level: "A1", pos: "noun", def: "a person whose job is to help students learn", options: ["teacher", "doctor", "farmer", "driver", "singer", "pilot"], answer: 0 },
        { level: "A1", pos: "verb", def: "to get something by paying money for it", options: ["buy", "sell", "lend", "count", "find", "keep"], answer: 0 },
        { level: "A1", pos: "adj", def: "having a low temperature", options: ["cold", "hot", "loud", "bright", "strong", "sweet"], answer: 0 },
        { level: "A1", pos: "verb", def: "to move a door or a window so that people can go through", options: ["open", "close", "lock", "push", "knock", "break"], answer: 0 },

        /* ---------------- A2 (second half) ---------------- */
        { level: "A2", pos: "adj", def: "not interesting at all, so you want it to stop", options: ["boring", "exciting", "funny", "strange", "famous", "noisy"], answer: 0 },
        { level: "A2", pos: "adj", def: "strong and well, not ill", options: ["healthy", "tired", "nervous", "careful", "lucky", "busy"], answer: 0 },
        { level: "A2", pos: "noun", def: "a written request asking someone to come to a party or an event", options: ["invitation", "application", "instruction", "explanation", "introduction", "information"], answer: 0 },
        { level: "A2", pos: "verb", def: "to speak angrily to someone who disagrees with you", options: ["argue", "agree", "whisper", "translate", "describe", "repeat"], answer: 0 },
        { level: "A2", pos: "adj", def: "pleasant to sit in or wear, and not hard or tight", options: ["comfortable", "expensive", "crowded", "dangerous", "difficult", "modern"], answer: 0 },
        { level: "A2", pos: "verb", def: "to stop remembering something", options: ["forget", "remember", "decide", "explain", "notice", "believe"], answer: 0 },
        { level: "A2", pos: "noun", def: "the act of going from one place to another, usually a long way", options: ["journey", "holiday", "address", "traffic", "ticket", "distance"], answer: 0 },
        { level: "A2", pos: "noun", def: "something you do that is wrong and that you are sorry about", options: ["mistake", "decision", "question", "example", "reason", "choice"], answer: 0 },

        /* ---------------- B1 ---------------- */
        { level: "B1", pos: "adj", def: "not willing to do something and slow to agree", options: ["reluctant", "anxious", "grateful", "curious", "ashamed", "jealous"], answer: 0 },
        { level: "B1", pos: "verb", def: "to make someone agree to do something by giving good reasons", options: ["persuade", "remind", "forbid", "allow", "refuse", "warn"], answer: 0 },
        { level: "B1", pos: "noun", def: "the time by which something must be finished", options: ["deadline", "schedule", "contract", "budget", "refund", "venue"], answer: 0 },
        { level: "B1", pos: "adj", def: "not clear or exact, so it is hard to understand", options: ["vague", "brief", "precise", "formal", "urgent", "sincere"], answer: 0 },
        { level: "B1", pos: "verb", def: "to have enough money to pay for something", options: ["afford", "owe", "earn", "lend", "charge", "waste"], answer: 0 },
        { level: "B1", pos: "noun", def: "a result of an action, often a bad one", options: ["consequence", "intention", "purpose", "advantage", "condition", "reason"], answer: 0 },
        { level: "B1", pos: "verb", def: "to say that someone has done something wrong", options: ["accuse", "praise", "defend", "admit", "suspect", "arrest"], answer: 0 },
        { level: "B1", pos: "adj", def: "done carefully, with attention to every detail", options: ["thorough", "hasty", "partial", "obvious", "frequent", "modest"], answer: 0 },
        { level: "B1", pos: "noun", def: "facts that show whether something is true", options: ["evidence", "opinion", "belief", "rumour", "excuse", "theory"], answer: 0 },
        { level: "B1", pos: "verb", def: "to pause before doing something because you are not sure", options: ["hesitate", "insist", "proceed", "refuse", "attempt", "complain"], answer: 0 },
        { level: "B1", pos: "adj", def: "easy to use or reach, and fitting your plans well", options: ["convenient", "necessary", "unusual", "expensive", "crowded", "temporary"], answer: 0 },
        { level: "B1", pos: "noun", def: "money that you spend on something", options: ["expense", "income", "profit", "debt", "savings", "tax"], answer: 0 },
        { level: "B1", pos: "verb", def: "to keep something in good condition over a long time", options: ["maintain", "destroy", "replace", "collect", "examine", "deliver"], answer: 0 },
        { level: "B1", pos: "verb", def: "to succeed in doing something after trying hard", options: ["achieve", "avoid", "pretend", "refuse", "suppose", "imagine"], answer: 0 },
        { level: "B1", pos: "noun", def: "the way a person thinks and feels about something", options: ["attitude", "ability", "memory", "promise", "chance", "habit"], answer: 0 },
        { level: "B1", pos: "noun", def: "a good result that comes from something", options: ["benefit", "damage", "problem", "delay", "cost", "effort"], answer: 0 },
        { level: "B1", pos: "verb", def: "to say that you are not happy about something", options: ["complain", "explain", "apologise", "announce", "admire", "celebrate"], answer: 0 },
        { level: "B1", pos: "adj", def: "sure that you can do something well", options: ["confident", "confused", "careless", "silent", "nervous", "ordinary"], answer: 0 },
        { level: "B1", pos: "noun", def: "a choice that you make after thinking about the possibilities", options: ["decision", "discussion", "argument", "suggestion", "permission", "instruction"], answer: 0 },
        { level: "B1", pos: "verb", def: "to think that something will probably happen", options: ["expect", "accept", "prevent", "refuse", "doubt", "forgive"], answer: 0 },

        /* ---------------- B2 ---------------- */
        { level: "B2", pos: "adj", def: "certain to happen and impossible to avoid", options: ["inevitable", "unlikely", "optional", "gradual", "doubtful", "temporary"], answer: 0 },
        { level: "B2", pos: "verb", def: "to weaken something slowly, often without anyone noticing", options: ["undermine", "strengthen", "support", "reveal", "justify", "postpone"], answer: 0 },
        { level: "B2", pos: "adj", def: "having more than one possible meaning, so it is unclear", options: ["ambiguous", "explicit", "accurate", "consistent", "objective", "literal"], answer: 0 },
        { level: "B2", pos: "noun", def: "a disadvantage that makes something less good", options: ["drawback", "benefit", "feature", "outcome", "motive", "prospect"], answer: 0 },
        { level: "B2", pos: "verb", def: "to obey a rule or do what you are officially asked to do", options: ["comply", "object", "negotiate", "protest", "ignore", "withdraw"], answer: 0 },
        { level: "B2", pos: "adj", def: "seeming reasonable and likely to be true", options: ["plausible", "absurd", "obvious", "proven", "doubtful", "ridiculous"], answer: 0 },
        { level: "B2", pos: "verb", def: "to make something bad less serious or less harmful", options: ["mitigate", "worsen", "ignore", "trigger", "measure", "predict"], answer: 0 },
        { level: "B2", pos: "noun", def: "an opinion that everyone in a group accepts", options: ["consensus", "dispute", "proposal", "objection", "assumption", "tendency"], answer: 0 },
        { level: "B2", pos: "adj", def: "available only in small amounts, so hard to get", options: ["scarce", "abundant", "constant", "obvious", "ordinary", "flexible"], answer: 0 },
        { level: "B2", pos: "verb", def: "to examine something very carefully and in a critical way", options: ["scrutinise", "ignore", "approve", "summarise", "estimate", "repeat"], answer: 0 },
        { level: "B2", pos: "noun", def: "something that encourages you to work harder or act", options: ["incentive", "penalty", "duty", "burden", "excuse", "condition"], answer: 0 },
        { level: "B2", pos: "adj", def: "done on purpose, not by accident", options: ["deliberate", "accidental", "careless", "reluctant", "sudden", "natural"], answer: 0 },
        { level: "B2", pos: "verb", def: "to make a belief or a structure stronger", options: ["reinforce", "weaken", "remove", "question", "avoid", "divide"], answer: 0 },
        { level: "B2", pos: "adj", def: "clear, logical and easy to follow", options: ["coherent", "random", "vague", "broken", "lengthy", "silent"], answer: 0 },
        { level: "B2", pos: "noun", def: "strong public disagreement about something", options: ["controversy", "agreement", "silence", "ceremony", "decision", "tradition"], answer: 0 },
        { level: "B2", pos: "verb", def: "to become worse in quality or condition", options: ["deteriorate", "improve", "recover", "expand", "settle", "remain"], answer: 0 },
        { level: "B2", pos: "verb", def: "to give special importance to something when you speak or write", options: ["emphasise", "ignore", "mention", "repeat", "reduce", "hide"], answer: 0 },
        { level: "B2", pos: "adj", def: "possible to do, and likely to work", options: ["feasible", "impossible", "imaginary", "expensive", "dangerous", "unfair"], answer: 0 },
        { level: "B2", pos: "noun", def: "an idea that is suggested as an explanation and then tested", options: ["hypothesis", "conclusion", "fact", "proof", "example", "summary"], answer: 0 },
        { level: "B2", pos: "noun", def: "an idea or belief that someone has, often a wrong one", options: ["notion", "reality", "detail", "result", "warning", "record"], answer: 0 },

        /* ---------------- C1 ---------------- */
        { level: "C1", pos: "adj", def: "found everywhere, often so common that people stop noticing it", options: ["ubiquitous", "rare", "temporary", "invisible", "optional", "local"], answer: 0 },
        { level: "C1", pos: "verb", def: "to support a statement with extra evidence from another source", options: ["corroborate", "contradict", "assume", "question", "dismiss", "revise"], answer: 0 },
        { level: "C1", pos: "adj", def: "done quickly and without attention to detail", options: ["cursory", "thorough", "careful", "cautious", "deliberate", "detailed"], answer: 0 },
        { level: "C1", pos: "noun", def: "a warning about a limit or a condition attached to a statement", options: ["caveat", "promise", "summary", "benefit", "motive", "penalty"], answer: 0 },
        { level: "C1", pos: "verb", def: "to avoid something on purpose, often for moral reasons", options: ["eschew", "embrace", "endure", "demand", "permit", "repeat"], answer: 0 },
        { level: "C1", pos: "adj", def: "weak and easy to doubt, especially a link or an argument", options: ["tenuous", "solid", "obvious", "urgent", "lasting", "mutual"], answer: 0 },
        { level: "C1", pos: "noun", def: "a clear difference, especially in amount or level", options: ["disparity", "similarity", "balance", "average", "tendency", "shortage"], answer: 0 },
        { level: "C1", pos: "verb", def: "to make pain or a problem less severe", options: ["alleviate", "aggravate", "diagnose", "measure", "cause", "predict"], answer: 0 },
        { level: "C1", pos: "adj", def: "honest and direct, even about difficult things", options: ["candid", "secretive", "polite", "cautious", "formal", "vague"], answer: 0 },
        { level: "C1", pos: "noun", def: "an idea that an argument depends on being true", options: ["premise", "conclusion", "evidence", "example", "outcome", "objection"], answer: 0 },
        { level: "C1", pos: "verb", def: "to reduce or stop something before it is complete", options: ["curtail", "extend", "expand", "permit", "encourage", "resume"], answer: 0 },
        { level: "C1", pos: "adj", def: "more than is needed, and therefore unnecessary", options: ["superfluous", "essential", "scarce", "useful", "minimal", "suitable"], answer: 0 },
        { level: "C1", pos: "adj", def: "showing good judgement about money and risk", options: ["prudent", "reckless", "generous", "anxious", "stubborn", "careless"], answer: 0 },
        { level: "C1", pos: "adj", def: "existing as a natural and permanent part of something", options: ["inherent", "accidental", "external", "temporary", "visible", "optional"], answer: 0 },
        { level: "C1", pos: "adj", def: "dealing with problems in a practical way rather than by theory", options: ["pragmatic", "theoretical", "idealistic", "emotional", "rigid", "academic"], answer: 0 },
        { level: "C1", pos: "adj", def: "able to recover quickly after something difficult happens", options: ["resilient", "fragile", "sensitive", "stubborn", "patient", "cautious"], answer: 0 },
        { level: "C1", pos: "adj", def: "not easily convinced, and doubting what you are told", options: ["sceptical", "credulous", "certain", "enthusiastic", "indifferent", "confident"], answer: 0 },
        { level: "C1", pos: "adj", def: "very strict and difficult to satisfy", options: ["stringent", "relaxed", "flexible", "generous", "ordinary", "gentle"], answer: 0 },
        { level: "C1", pos: "adj", def: "able to work successfully in practice", options: ["viable", "hopeless", "theoretical", "expensive", "doubtful", "unstable"], answer: 0 },
        { level: "C1", pos: "adj", def: "decided by personal choice rather than by a clear rule", options: ["arbitrary", "logical", "equal", "official", "precise", "legal"], answer: 0 },

        /* ---------------- C2 ---------------- */
        { level: "C2", pos: "verb", def: "to make something deliberately unclear so that it is hard to understand", options: ["obfuscate", "clarify", "translate", "summarise", "publish", "simplify"], answer: 0 },
        { level: "C2", pos: "adj", def: "refusing to obey and difficult to control", options: ["recalcitrant", "obedient", "cheerful", "cautious", "forgetful", "agreeable"], answer: 0 },
        { level: "C2", pos: "adj", def: "done as a duty, with no care or interest", options: ["perfunctory", "enthusiastic", "meticulous", "generous", "careful", "sincere"], answer: 0 },
        { level: "C2", pos: "adj", def: "using very few words when speaking", options: ["laconic", "talkative", "eloquent", "hesitant", "charming", "anxious"], answer: 0 },
        { level: "C2", pos: "adj", def: "so mysterious that feelings and intentions cannot be read", options: ["inscrutable", "transparent", "predictable", "friendly", "honest", "expressive"], answer: 0 },
        { level: "C2", pos: "adj", def: "generous and forgiving, especially towards a rival or an enemy", options: ["magnanimous", "spiteful", "envious", "cautious", "stubborn", "indifferent"], answer: 0 },
        { level: "C2", pos: "adj", def: "morally wrong in a way that deserves strong blame", options: ["reprehensible", "admirable", "harmless", "understandable", "forgivable", "ordinary"], answer: 0 },
        { level: "C2", pos: "adj", def: "refusing to change a position, even when it is unreasonable", options: ["intransigent", "flexible", "undecided", "persuasive", "moderate", "reasonable"], answer: 0 },
        { level: "C2", pos: "adj", def: "happening in an aimless way, with no plan or purpose", options: ["desultory", "systematic", "urgent", "determined", "careful", "organised"], answer: 0 },
        { level: "C2", pos: "adj", def: "saying things that are not true, often as a habit", options: ["mendacious", "truthful", "cautious", "reliable", "frank", "accurate"], answer: 0 },
        { level: "C2", pos: "adj", def: "expressing opinions loudly and with force", options: ["vociferous", "silent", "hesitant", "polite", "modest", "indifferent"], answer: 0 },
        { level: "C2", pos: "adj", def: "able to be understood in two ways, so unclear or evasive", options: ["equivocal", "definite", "explicit", "decisive", "honest", "consistent"], answer: 0 },
        { level: "C2", pos: "adj", def: "choosing not to say much in company", options: ["taciturn", "chatty", "friendly", "outgoing", "curious", "witty"], answer: 0 },
        { level: "C2", pos: "adj", def: "too willing to please people in authority", options: ["obsequious", "rebellious", "independent", "critical", "distant", "blunt"], answer: 0 },
        { level: "C2", pos: "adj", def: "causing serious harm over a long period, often unnoticed", options: ["pernicious", "harmless", "beneficial", "temporary", "obvious", "mild"], answer: 0 },
        { level: "C2", pos: "adj", def: "false, although it seems to be real or genuine", options: ["spurious", "authentic", "genuine", "proven", "reliable", "legitimate"], answer: 0 },
        { level: "C2", pos: "adj", def: "quick to understand a situation and use it to your advantage", options: ["astute", "naive", "careless", "slow", "honest", "gentle"], answer: 0 },
        { level: "C2", pos: "adj", def: "clear, logical and very convincing as an argument", options: ["cogent", "confusing", "weak", "lengthy", "emotional", "doubtful"], answer: 0 },
        { level: "C2", pos: "adj", def: "lasting for a very short time and then gone", options: ["ephemeral", "permanent", "historic", "ancient", "lasting", "stable"], answer: 0 },
        { level: "C2", pos: "adj", def: "peculiar to one person or group in a way that stands out", options: ["idiosyncratic", "ordinary", "universal", "standard", "typical", "predictable"], answer: 0 }

    ],

    grammar: [

        /* ---------------- A2 passages ---------------- */
        { level: "A2", title: "My first week",
          text: "My first week at the hotel was hard. I had to learn {{1}} names of all the rooms, and I could not remember {{2}} of them. {{3}} the manager was patient, I still made mistakes. On Friday I forgot {{4}} only key I had, {{5}} the guest had to wait outside.",
          blanks: [
            { options: ["the", "a", "an", "some", "any"], answer: 0 },
            { options: ["any", "some", "many", "few", "none"], answer: 0 },
            { options: ["Although", "Because", "Unless", "Despite", "So"], answer: 0 },
            { options: ["the", "a", "an", "some", "any"], answer: 0 },
            { options: ["so", "because", "unless", "although", "or"], answer: 0 }
          ] },

        { level: "A2", title: "The Saturday market",
          text: "Every Saturday my father goes to the market {{1}} is near the station. He buys {{2}} vegetables and fruit for the week. {{3}} he goes early, he finds the best prices. {{4}} of the sellers know my father by name. My sister never goes with him, {{5}} she says the market is too crowded.",
          blanks: [
            { options: ["which", "who", "whose", "where", "what"], answer: 0 },
            { options: ["some", "any", "much", "a", "an"], answer: 0 },
            { options: ["Because", "Although", "Unless", "Despite", "However"], answer: 0 },
            { options: ["Most", "Much", "Every", "Each", "Any"], answer: 0 },
            { options: ["because", "although", "unless", "despite", "so"], answer: 0 }
          ] },

        { level: "A2", title: "A letter from my aunt",
          text: "My aunt lives in Alexandria. Last month she sent me {{1}} letter about her new job. {{2}} letter she sent was three pages long. She wrote that she works in {{3}} office near the sea, {{4}} she can see the boats from her desk. I have not answered yet, {{5}} I will write this weekend.",
          blanks: [
            { options: ["a", "an", "the", "some", "any"], answer: 0 },
            { options: ["The", "A", "An", "Some", "Any"], answer: 0 },
            { options: ["an", "a", "the", "some", "any"], answer: 0 },
            { options: ["so", "although", "unless", "because", "despite"], answer: 0 },
            { options: ["but", "so", "because", "unless", "or"], answer: 0 }
          ] },

        { level: "A2", title: "The school trip",
          text: "The school trip is next Friday. {{1}} students have paid, but a few have not. {{2}} you want to come, give the money to your teacher. We will leave at seven, {{3}} the bus arrives late. Bring {{4}} sandwich and a bottle of water. {{5}} the weather is bad, the trip will still happen.",
          blanks: [
            { options: ["Most", "Much", "Every", "Each", "Any"], answer: 0 },
            { options: ["If", "Unless", "Although", "Despite", "Because"], answer: 0 },
            { options: ["unless", "if", "because", "so", "and"], answer: 0 },
            { options: ["a", "an", "the", "some", "any"], answer: 0 },
            { options: ["Even if", "Unless", "Because", "So", "Despite"], answer: 0 }
          ] },

        /* ---------------- B1 passages ---------------- */
        { level: "B1", title: "Working from home",
          text: "When I started working from home, I thought I would save time. {{1}} I soon discovered, the opposite was true. Without a journey to work, the day had no shape, {{2}} I worked longer hours than before. {{3}} my previous job, I had a clear end to the day. {{4}} I set an alarm for six o'clock every evening, I still answer messages at midnight. {{5}} habit is one I am trying to break.",
          blanks: [
            { options: ["As", "Like", "Despite", "Unless", "However"], answer: 0 },
            { options: ["so", "but", "unless", "whereas", "despite"], answer: 0 },
            { options: ["In", "On", "At", "By", "Of"], answer: 0 },
            { options: ["Although", "Because", "Unless", "Despite", "Therefore"], answer: 0 },
            { options: ["This", "These", "Those", "They", "Much"], answer: 0 }
          ] },

        { level: "B1", title: "The old library",
          text: "The town library was built in 1902 {{1}} the money of a local businessman. {{2}} it is small, it holds an excellent collection of maps. The building was repaired last year, {{3}} the roof had leaked for decades. {{4}} the repairs, the reading room is now open until nine. Visitors {{5}} are under sixteen must be with an adult.",
          blanks: [
            { options: ["with", "by", "from", "of", "for"], answer: 0 },
            { options: ["Although", "Because", "Unless", "Therefore", "Despite"], answer: 0 },
            { options: ["because", "although", "unless", "so", "whereas"], answer: 0 },
            { options: ["After", "During", "Despite", "Unless", "Before"], answer: 0 },
            { options: ["who", "which", "whose", "whom", "what"], answer: 0 }
          ] },

        { level: "B1", title: "A change of plan",
          text: "We had planned to drive to the coast, {{1}} the car broke down on Friday. {{2}} we could not repair it in time, we took the train instead. The journey was longer, {{3}} it gave us time to read. {{4}} arriving, we found that our hotel was full, {{5}} the manager offered us a room in the building next door.",
          blanks: [
            { options: ["but", "so", "because", "unless", "whereas"], answer: 0 },
            { options: ["Since", "Unless", "Despite", "However", "Therefore"], answer: 0 },
            { options: ["though", "so", "because", "unless", "therefore"], answer: 0 },
            { options: ["On", "In", "At", "By", "For"], answer: 0 },
            { options: ["so", "but", "unless", "although", "because"], answer: 0 }
          ] },

        { level: "B1", title: "The evening class",
          text: "My sister joined an evening class in September. {{1}} she was nervous at first, she now speaks in every lesson. The teacher, {{2}} has taught there for twenty years, gives very little homework. {{3}} the classes are free, many students still leave after a month. My sister says she will continue {{4}} she passes the exam. {{5}} then, she has practised every day.",
          blanks: [
            { options: ["Although", "Because", "Unless", "Therefore", "Despite"], answer: 0 },
            { options: ["who", "which", "whose", "whom", "what"], answer: 0 },
            { options: ["Even though", "Because", "Unless", "So", "Despite"], answer: 0 },
            { options: ["until", "unless", "despite", "because", "so"], answer: 0 },
            { options: ["Since", "From", "For", "After", "By"], answer: 0 }
          ] },

        /* ---------------- B2 passages ---------------- */
        { level: "B2", title: "The four-day week",
          text: "When a small software company in the north of England moved its staff to a four-day week, it expected productivity to fall. {{1}} the first six months, output stayed the same and sick leave dropped by a third. The directors concluded that {{2}} hours had been wasted on meetings that nobody needed. {{3}} the results were encouraging, the company has been careful not to present them as proof: a single firm, {{4}} staff are largely self-selecting, is not a sample. {{5}} further trials are completed, the four-day week remains an experiment rather than a policy.",
          blanks: [
            { options: ["In", "On", "At", "By", "For"], answer: 0 },
            { options: ["fewer", "less", "little", "few", "much"], answer: 0 },
            { options: ["Although", "Because", "Unless", "Therefore", "So"], answer: 0 },
            { options: ["whose", "which", "who", "that", "where"], answer: 0 },
            { options: ["Until", "Since", "Despite", "During", "Unless"], answer: 0 }
          ] },

        { level: "B2", title: "Reading a city",
          text: "Every city teaches its own geography, {{1}} you are willing to walk. A map shows you the streets; it does not show you {{2}} a street feels at eight in the morning. {{3}} of the shortcuts that residents use are on no map at all, and they take them without thinking. {{4}} is why a newcomer who follows the fastest route often arrives tired and none the wiser. {{5}} the walk takes longer, it teaches more.",
          blanks: [
            { options: ["if", "unless", "although", "despite", "so"], answer: 0 },
            { options: ["how", "what", "which", "whose", "why"], answer: 0 },
            { options: ["Many", "Much", "Every", "Each", "A"], answer: 0 },
            { options: ["This", "These", "Those", "They", "Such"], answer: 0 },
            { options: ["Even though", "Because", "Unless", "So", "Therefore"], answer: 0 }
          ] },

        /* ---------------- C1 passages ---------------- */
        { level: "C1", title: "The cost of certainty",
          text: "Organisations tend to reward confidence {{1}} the evidence for a decision is thin. A manager who says \"probably\" is heard as hesitant, {{2}} a manager who says \"certainly\" is heard as competent, even when both are working from the same data. {{3}} this bias is well documented, it survives in hiring and in promotion. The remedy is not to distrust all confidence, {{4}} to ask what would have to be true for the claim to fail. {{5}} teams report fewer surprises.",
          blanks: [
            { options: ["even when", "because", "unless", "despite", "so that"], answer: 0 },
            { options: ["whereas", "therefore", "unless", "so", "despite"], answer: 0 },
            { options: ["Although", "Because", "Unless", "Therefore", "So"], answer: 0 },
            { options: ["but", "so", "because", "unless", "and"], answer: 0 },
            { options: ["Such", "So", "Much", "Very", "Too"], answer: 0 }
          ] },

        { level: "C1", title: "What a language loses",
          text: "Every generation is told that the language is in decline, {{1}} the complaint is at least two centuries old. What changes is not the grammar but the register: words that once belonged to one profession spread into general use, {{2}} others narrow until they mean almost nothing. {{3}} process is neither decay nor progress; it is what a living language does. It is usually when the change is fast enough to notice {{4}} {{5}} single institution has stopped teaching the older form.",
          blanks: [
            { options: ["although", "because", "unless", "so", "despite"], answer: 0 },
            { options: ["while", "so", "because", "unless", "therefore"], answer: 0 },
            { options: ["This", "These", "Those", "They", "Much"], answer: 0 },
            { options: ["that", "which", "what", "whose", "who"], answer: 0 },
            { options: ["one", "a", "an", "the", "some"], answer: 0 }
          ] }

    ],

    reading: [

        { level: "A2", title: "The wrong bus",
          text: "Omar checked the number on the front of the bus, paid, and sat down. He had made the same journey every morning for two years, so he did not look out of the window. When the bus stopped and everyone stood up, he stood up too. The street outside was not his street. He asked the driver, who told him that this bus stopped two streets early because of roadworks. Omar was not angry; he was relieved. He had been worried that he was not paying attention to his own life.",
          questions: [
            { q: "Why did Omar get off in the wrong place?", options: ["The route had been changed because of roadworks.", "He had taken the wrong bus by mistake.", "The driver forgot to stop at his street.", "He was reading and missed his stop."], answer: 0 },
            { q: "Why had he not noticed the change earlier?", options: ["The journey was so familiar that he stopped watching it.", "He did not know the name of his street.", "The windows of the bus were dirty.", "He had never travelled that way before."], answer: 0 },
            { q: "How did Omar feel at the end?", options: ["Glad, because the mistake had shown him something.", "Angry with the driver for not telling him.", "Embarrassed in front of the other passengers.", "Worried that he would be late for work."], answer: 0 },
            { q: "What does the story suggest about his mornings?", options: ["They were so routine that he had stopped noticing them.", "They were always full of surprises.", "They were the happiest part of his day.", "They were shorter than they used to be."], answer: 0 }
          ] },

        { level: "A2", title: "The shop that stayed open",
          text: "When the supermarket opened at the end of our road, most of the small shops closed within a year. The fruit shop did not. Its owner, Mrs Fahmy, began opening at six instead of eight, and she started writing the names of the farmers on the boxes. People came early, not because the fruit was cheaper, but because they wanted to know where it came from. By the winter she had hired her nephew. She says she never worried about the supermarket; she worried about becoming the same as it.",
          questions: [
            { q: "Why did the fruit shop survive?", options: ["It offered something the supermarket did not.", "It sold its fruit more cheaply.", "It moved to a better position.", "It stayed open all night."], answer: 0 },
            { q: "Why did customers start coming early?", options: ["They cared where the food came from.", "The fruit was fresher in the morning.", "The shop was quieter at that time.", "They wanted to avoid Mrs Fahmy's nephew."], answer: 0 },
            { q: "What does Mrs Fahmy mean by her last sentence?", options: ["She did not want to lose what made her shop different.", "She was afraid the supermarket would buy her shop.", "She wanted her nephew to run the business.", "She thought all shops should open early."], answer: 0 },
            { q: "What is the main point of the passage?", options: ["A small shop can survive by being different, not cheaper.", "Supermarkets are always bad for a neighbourhood.", "Family businesses cannot grow without help.", "Fruit is better when it is grown locally."], answer: 0 }
          ] },

        { level: "A2", title: "Learning to swim at forty",
          text: "Hana learned to swim at forty. Her teacher, a patient woman of seventy, refused to let her use a float after the first week. \"You are not afraid of the water,\" she said. \"You are afraid of looking foolish.\" Hana was annoyed, because it was true. For three lessons she swallowed water and coughed in front of children half her age. On the fourth, she swam the length of the pool. She says the lesson was not about swimming.",
          questions: [
            { q: "Why was Hana annoyed with her teacher?", options: ["Because the teacher had described her exactly.", "Because the teacher would not let her use a float.", "Because the teacher was older than she was.", "Because the lessons were too expensive."], answer: 0 },
            { q: "What did the teacher think Hana's real problem was?", options: ["Her worry about how she appeared to other people.", "Her fear of deep water.", "Her lack of strength in her arms.", "Her age compared with the other swimmers."], answer: 0 },
            { q: "What does Hana mean when she says the lesson was not about swimming?", options: ["She learned something beyond the skill itself.", "She never learned to swim properly.", "The teacher talked more than she taught.", "She has forgotten how to swim since."], answer: 0 },
            { q: "What can be inferred about Hana before the lessons?", options: ["She avoided things she might do badly.", "She had never seen a swimming pool.", "She did not like children.", "She had tried many teachers before."], answer: 0 }
          ] },

        { level: "B1", title: "The quiet neighbour",
          text: "Nobody in the building knew much about the man in 4B. He nodded in the lift and never spoke. When the water pipes burst in January, he was the first to knock on doors and the last to leave the basement. Afterwards the neighbours tried to be friendlier, and he accepted their invitations politely, one at a time, and then stopped coming. The woman from 3A said he was rude. Her husband disagreed: a man who helps at three in the morning is not rude, he said, he is simply private. The building has not decided which of them is right.",
          questions: [
            { q: "Why did the neighbours change how they behaved towards him?", options: ["His help made them see him differently.", "They wanted him to repair the pipes.", "They had been told he was famous.", "They felt sorry for him living alone."], answer: 0 },
            { q: "What did the man do after he was invited to the neighbours' homes?", options: ["He came a few times and then withdrew.", "He refused every invitation immediately.", "He invited all of them back at once.", "He moved out of the building."], answer: 0 },
            { q: "What are the woman and her husband really disagreeing about?", options: ["Whether quietness is the same thing as rudeness.", "Whether the pipes should be repaired.", "Whether the man should be invited again.", "Whether neighbours should talk in the lift."], answer: 0 },
            { q: "What is the main point of the passage?", options: ["The same behaviour can be read in opposite ways.", "Neighbours should help each other in an emergency.", "Quiet people are usually kinder than talkative ones.", "Old buildings need constant repair."], answer: 0 }
          ] },

        { level: "B1", title: "The test that measured nothing",
          text: "The school introduced a new test in September. It was quick to mark and easy to compare, and within a term teachers were using it to decide who needed help. By June two things had happened. The students who scored well had learned how to take the test, and the students who scored badly had learned that they were bad at the subject. Neither group had learned much English. The head teacher did not cancel the test; she changed what it was for. It now tells us what to teach next, she said, not who to give up on.",
          questions: [
            { q: "What was the unintended result of the test?", options: ["It changed how the students saw themselves.", "It made the teachers work fewer hours.", "It was impossible to mark quickly.", "It measured English better than expected."], answer: 0 },
            { q: "Why did the head teacher keep the test?", options: ["She changed its purpose instead of removing it.", "She was not allowed to cancel it.", "The parents had paid for it.", "The teachers refused to stop using it."], answer: 0 },
            { q: "What can be inferred about the students who scored well?", options: ["Their improvement was in test technique, not in English.", "They had already spoken English at home.", "They were given extra lessons in June.", "They helped the weaker students."], answer: 0 },
            { q: "What does the phrase \"who to give up on\" suggest?", options: ["That results can be used to stop helping people.", "That some students leave school early.", "That the test was too difficult to pass.", "That teachers dislike marking papers."], answer: 0 }
          ] },

        { level: "B1", title: "Two kinds of silence",
          text: "When Rania moved to Germany, she wrote long letters to her mother every week. After a year the letters became shorter, and after two years they became photographs. Her mother never complained. She said that a daughter who has nothing to say is a daughter who is well. Rania's brother, who had moved to the same city a year earlier, called every Sunday and said almost nothing for twenty minutes. The mother kept both kinds of silence in the same drawer.",
          questions: [
            { q: "Why did Rania's letters become shorter?", options: ["Her new life had stopped feeling unusual to her.", "She had less money for paper and stamps.", "Her mother asked her to write less often.", "She was too busy to write at all."], answer: 0 },
            { q: "What does the mother mean by her remark about a daughter who has nothing to say?", options: ["A quiet letter suggests that life is going well.", "Children should write to their parents more.", "Silence is a sign that something is wrong.", "Letters are less useful than photographs."], answer: 0 },
            { q: "Why does the passage mention the brother's phone calls?", options: ["To show a second way of staying close without news.", "To suggest that he was the favourite child.", "To explain why Rania wrote less often.", "To show that calls are better than letters."], answer: 0 },
            { q: "What does the last sentence suggest about the mother?", options: ["She valued both children's ways of keeping in touch equally.", "She had given up hope of hearing from them.", "She preferred the photographs to the letters.", "She kept everything in case it was needed."], answer: 0 }
          ] },

        { level: "B2", title: "The price of a free sample",
          text: "The company gave its software away to the first thousand users and asked in return only that they report problems. The reports were worth more than a marketing budget: within six months the product had been rebuilt around what those users did rather than what the designers had imagined. When the price was introduced, most of the thousand stayed. The lesson the founders drew was not that free is good, but that attention is valuable only when you ask for something specific in return. Their second product was free to anyone willing to answer ten questions a week.",
          questions: [
            { q: "Why were the users' reports so valuable?", options: ["They showed real behaviour instead of the designers' assumptions.", "They were cheaper than advertising the product.", "They came from a thousand different countries.", "They proved the software had no faults."], answer: 0 },
            { q: "Why did most users stay when the price appeared?", options: ["They had put effort into shaping the product.", "The price was lower than they expected.", "They had signed a long contract at the start.", "They could not find another product."], answer: 0 },
            { q: "What lesson did the founders take from the experiment?", options: ["Free access pays only if you ask for something precise.", "Software should always be free at first.", "Marketing budgets are usually wasted.", "Users never report problems honestly."], answer: 0 },
            { q: "What does the design of their second product suggest?", options: ["They repeated a model that had worked for them.", "They had run out of new ideas.", "They wanted fewer users this time.", "They had learned nothing from the first product."], answer: 0 }
          ] },

        { level: "B2", title: "Nobody's job",
          text: "The report recommended that someone be responsible for the archive. Nobody objected, and nothing happened. A year later the archive had lost two boxes and nobody could say when. The committee met again and recommended, more strongly, that someone be responsible. This time a name was proposed, and the person proposed said it was not in his job description. He was right. The failure was not laziness; it was that the recommendation had described a duty without attaching it to a post, a budget or an hour of anybody's week.",
          questions: [
            { q: "Why did nothing happen after the first recommendation?", options: ["It named a responsibility but gave it to no one.", "The committee did not meet again for a year.", "The archive had already been moved.", "Nobody in the company read the report."], answer: 0 },
            { q: "Why does the author say that the person proposed was right?", options: ["The duty really was outside his role.", "He had already refused a similar request.", "He did not understand what an archive was.", "He was about to leave the company."], answer: 0 },
            { q: "What is the author's explanation of the failure?", options: ["A duty was described without the means to carry it out.", "The staff were lazy and uninterested.", "The archive was too large to manage.", "The committee met too often to act."], answer: 0 },
            { q: "What is the main point of the passage?", options: ["Recommendations fail unless they are tied to real responsibility.", "Archives are usually badly organised.", "Committees should not write reports.", "Job descriptions should be rewritten."], answer: 0 }
          ] },

        { level: "C1", title: "The shape of an argument",
          text: "It is tempting to treat disagreement as a failure of information: if only both sides had the same facts, they would agree. This is sometimes true, often comforting, and it explains why so much argument produces so little. Two people can accept every number in a report and still reach opposite conclusions, because they disagree about which risk is worth taking, which cost is acceptable, and whose convenience matters. Those are not factual questions, and no amount of data settles them. A discussion that begins by assuming they are factual will end in the belief that the other side is dishonest. A discussion that names them can at least end in a decision.",
          questions: [
            { q: "What does the author think is wrong with the \"failure of information\" view?", options: ["It assumes every disagreement is really about facts.", "It ignores the importance of accurate data.", "It is supported by too little evidence.", "It only applies to political arguments."], answer: 0 },
            { q: "Why does so much argument produce so little, according to the passage?", options: ["Because it misidentifies what the two sides disagree about.", "Because people refuse to read reports.", "Because the facts are usually wrong.", "Because arguments are rarely finished."], answer: 0 },
            { q: "What can follow from treating a disagreement about values as a disagreement about facts?", options: ["Each side concludes that the other is lying.", "Both sides look for more statistics.", "The argument becomes shorter.", "The decision is made by an expert."], answer: 0 },
            { q: "What is the author's recommendation?", options: ["Name the underlying judgements instead of hiding them.", "Collect more data before arguing.", "Avoid discussions about risk.", "Let one side decide and move on."], answer: 0 }
          ] }

    ],

    listening: [

        /* ---------------- A2 ---------------- */
        { level: "A2", say: "I usually leave the house at half past seven, but tomorrow I have to be at the clinic by eight, so I'm leaving at seven.",
          q: "Why is the speaker leaving earlier than usual?", options: ["The appointment is earlier than her normal start.", "She is going somewhere different from usual.", "She has to collect something on the way.", "The buses are slower in the morning."], answer: 0 },
        { level: "A2", lines: ["Can you pass me the salt?", "It's next to the bread."],
          q: "What does the second speaker mean?", options: ["The salt is near the bread.", "There is no salt on the table.", "She has already used the salt.", "The bread needs more salt."], answer: 0 },
        { level: "A2", say: "The shop closes at six on weekdays, but on Saturdays it stays open until nine.",
          q: "When can you shop latest?", options: ["On Saturday evening.", "On weekday evenings.", "On Saturday morning.", "Every evening at six."], answer: 0 },
        { level: "A2", lines: ["Are you coming to the match on Friday?", "I'd like to, but I'm working until ten."],
          q: "What will the second speaker do on Friday?", options: ["Work until late.", "Go to the match early.", "Stay at home all day.", "Meet the other speaker at ten."], answer: 0 },
        { level: "A2", say: "I've booked a table for four at seven thirty, but my brother may bring a friend.",
          q: "What might change about the booking?", options: ["The number of people.", "The day of the meal.", "The restaurant.", "The time of the table."], answer: 0 },

        /* ---------------- B1 ---------------- */
        { level: "B1", say: "I would have called you, but my phone died on the train.",
          q: "Why did the speaker not call?", options: ["The phone's battery was empty.", "He had lost the number.", "He was not on the train.", "He forgot to call."], answer: 0 },
        { level: "B1", lines: ["How was the interview?", "They asked me to come back next week, so I suppose that's good."],
          q: "What does the second speaker think about the interview?", options: ["It probably went well.", "It was a waste of time.", "She has not had it yet.", "She does not want the job."], answer: 0 },
        { level: "B1", say: "The meeting has been moved from Tuesday morning to Thursday afternoon, because the room was needed.",
          q: "Why was the meeting moved?", options: ["The room was not free on Tuesday.", "Too few people could come on Tuesday.", "The Thursday meeting was cancelled.", "The speaker was away on Tuesday."], answer: 0 },
        { level: "B1", lines: ["Did you finish the report?", "I did, though I'd check the figures if I were you."],
          q: "What does the second speaker suggest?", options: ["The figures may contain mistakes.", "The report is not finished.", "The figures have already been checked.", "The report should be shorter."], answer: 0 },
        { level: "B1", say: "If I had known the tickets were that expensive, I would have booked earlier.",
          q: "What does the speaker regret?", options: ["Not booking earlier.", "Booking the wrong seats.", "Going to the concert at all.", "Paying for someone else's ticket."], answer: 0 },

        /* ---------------- B2 ---------------- */
        { level: "B2", say: "The council has agreed to widen the road, provided the funding is approved by March.",
          q: "What must happen before the road is widened?", options: ["The funding must be approved.", "The council must vote again.", "The work must start in March.", "Residents must agree to it."], answer: 0 },
        { level: "B2", lines: ["Was the talk useful?", "Useful isn't the word I'd choose. I've heard the same slides three times this year."],
          q: "What does the second speaker mean?", options: ["The talk repeated material she had heard before.", "The talk was too short to be useful.", "The slides were difficult to read.", "She arrived after the talk began."], answer: 0 },
        { level: "B2", say: "Nobody told me the deadline had changed, so I spent two days on a version that wasn't needed.",
          q: "Why was the speaker's work wasted?", options: ["He did not know about the new deadline.", "He sent the work to the wrong person.", "The version was too long.", "The project was cancelled."], answer: 0 },
        { level: "B2", lines: ["Do you think we should hire her?", "Her work is excellent. Whether she'd stay is another question."],
          q: "What reservation does the second speaker have?", options: ["She may not remain in the job.", "Her work is not good enough.", "She asks for too much money.", "She has never worked before."], answer: 0 },
        { level: "B2", say: "The study found that people who walked for twenty minutes remembered more, although the difference was small.",
          q: "What did the study show?", options: ["Walking was linked to slightly better memory.", "Walking for twenty minutes doubles memory.", "Memory does not change with exercise.", "Only long walks improve memory."], answer: 0 },

        /* ---------------- C1 ---------------- */
        { level: "C1", say: "The proposal was rejected not because it was wrong, but because nobody had costed it.",
          q: "Why was the proposal rejected?", options: ["Its cost had never been worked out.", "Its arguments were incorrect.", "It was sent to the wrong office.", "It was too short to judge."], answer: 0 },
        { level: "C1", lines: ["I take it the figures are final?", "They're final in the sense that nobody has looked at them since June."],
          q: "What does the second speaker imply?", options: ["The figures may be out of date.", "The figures were checked in June.", "The figures are completely reliable.", "The figures have just been corrected."], answer: 0 },
        { level: "C1", say: "It is one thing to publish the data and quite another to make it usable.",
          q: "What is the speaker's point?", options: ["Publishing data does not make it easy to use.", "Data should not be published at all.", "Usable data is always published.", "Publishing data is more difficult than using it."], answer: 0 },
        { level: "C1", say: "Had the warning been taken seriously, the damage would have been limited to one building.",
          q: "What does the speaker suggest?", options: ["The warning was ignored, so the damage spread.", "The warning arrived after the damage.", "The damage was limited to one building.", "Nobody warned the building's owners."], answer: 0 },
        { level: "C1", lines: ["So the delay was unavoidable?", "Unavoidable is generous. Nothing was decided until the last week."],
          q: "What does the second speaker suggest about the delay?", options: ["It came from indecision, not from circumstances.", "It was caused by a supplier.", "It could not have been predicted.", "It was shorter than expected."], answer: 0 },

        /* ---------------- C2 ---------------- */
        { level: "C2", say: "The report's conclusions are sound, but its recommendations quietly assume a budget that does not exist.",
          q: "What is the speaker's criticism?", options: ["The recommendations depend on money that is not available.", "The conclusions contradict the evidence.", "The report is too long to be read.", "The budget has been spent on the wrong things."], answer: 0 },
        { level: "C2", say: "What the committee calls a consultation was, in practice, an announcement with a question mark attached.",
          q: "What does the speaker mean?", options: ["The consultation did not really invite people's views.", "The committee asked too many questions.", "The announcement was delayed for months.", "The committee consulted nobody at all."], answer: 0 },
        { level: "C2", lines: ["Would you call the evidence conclusive?", "I'd call it suggestive, and I'd be careful with the word conclusive."],
          q: "What is the second speaker's view of the evidence?", options: ["It hints at a conclusion without proving it.", "It proves the conclusion beyond doubt.", "It is too weak to be interesting.", "It was collected carelessly."], answer: 0 },
        { level: "C2", say: "Far from settling the question, the second study made the first one look naive.",
          q: "What effect did the second study have?", options: ["It made the earlier findings seem oversimplified.", "It confirmed the earlier findings.", "It asked a completely different question.", "It was never published."], answer: 0 },

        /* ---------------- longer pieces: catch a detail ---------------- */
        { level: "B1", lines: ["The library is open until eight on weekdays, but on Friday it closes at five because the staff have a meeting.", "If you need to return books after that, there is a box outside the door."],
          q: "What can you do after five on Friday?", options: ["Leave books in a box outside.", "Use the library until eight.", "Ask the staff for a key.", "Return books on Saturday morning."], answer: 0 },
        { level: "B1", lines: ["I'm ringing about the flat in Green Street.", "It's still available, but the owner wants someone to move in before the first of next month."],
          q: "What does the owner want?", options: ["A tenant who moves in before next month.", "A higher rent than advertised.", "A tenant with no children.", "Someone to repair the flat first."], answer: 0 },
        { level: "B2", lines: ["The course starts on the fourth of October and runs for ten weeks.", "The first two sessions are online, and the rest are in the building on Mill Road.", "You'll need to bring a laptop from week three."],
          q: "What do students need from the third week?", options: ["A laptop.", "A printed timetable.", "A pass for the building.", "A camera for the online sessions."], answer: 0 },
        { level: "B2", lines: ["We booked the hall for six, but the caterers can't arrive before seven.", "So we've moved the speeches to half past seven and dinner to eight."],
          q: "What has changed about the evening?", options: ["The order and timing of the evening.", "The day of the event.", "The number of guests.", "The place where it is held."], answer: 0 },
        { level: "C1", lines: ["The review found that the delays began long before the contract was signed.", "Two of the three suppliers had warned about the timetable in writing, and both warnings were filed without a reply.", "The report recommends that future contracts name a person responsible for the schedule."],
          q: "What does the report say happened to the warnings?", options: ["They were received and never answered.", "They were never sent to the company.", "They arrived after the contract was signed.", "They came from only one supplier."], answer: 0 },
        { level: "C2", lines: ["What looks like a failure of forecasting was, on closer reading, a decision to keep the older equipment running for another year.", "The cost of that decision was spread across three budgets, so no single department ever saw the total.", "By the time anyone added it up, the choice had been presented as unavoidable."],
          q: "What does the speaker suggest about the failure?", options: ["It was a choice later described as inevitable.", "It was caused by poor forecasting alone.", "It was discovered by one department.", "It cost less than expected."], answer: 0 }

    ]

};

/* ==========================================================
   End of placement-data.js
========================================================== */
