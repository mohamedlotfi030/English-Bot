/* ==========================================================================
   Consistency English — English lines for the companion widget
   نفس مفاتيح messages.js بس بالإنجليزي، وترجمة نصوص الواجهة اللي جوه
   companion.js. المفتاح هنا هو النص العربي نفسه، فمفيش قاموس تاني يتزامن.
   القاعدة: سطر قصير، ودي، ومش بيوعد بحاجة مش موجودة.
   ========================================================================== */
window.CE_MESSAGES_EN = {

  'challenge-open': {
    state: 'thinking',
    lines: [
      { lv: 'A2', t: "Today's challenge is one sentence with one mistake. Fix it in a minute." },
      { lv: 'A2', t: "One sentence today. Take it in a minute and go." },
      { lv: 'A2', t: "Where is the mistake in this sentence? Fix it and try." },
      { lv: 'B1', t: "Take the challenge before you close the page. One minute." },
      { lv: 'B1', t: "The challenge is ready. Fix the sentence and see if it holds." },
      { lv: 'B1', t: "One sentence, one mistake. Find it and correct it." },
      { lv: 'B1', t: "The daily challenge is not an exam. It is a short drill." },
      { lv: 'B2', t: "Read the sentence once, then look for the word out of place." },
      { lv: 'B2', t: "The challenge changes daily. Small habits build the rest." },
      { lv: 'C1', t: "One sentence a day beats one long review a month." }
    ]
  },

  'challenge-done': {
    state: 'done',
    lines: [
      { lv: 'A2', t: "Correct. The sentence is clean now." },
      { lv: 'A2', t: "One sentence a day keeps your streak alive." },
      { lv: 'B1', t: "Good. That rule is a little more yours now." },
      { lv: 'B1', t: "Right. That is {n} in a row without a break." },
      { lv: 'B2', t: "The correction was exact. That is how it sticks." },
      { lv: 'B2', t: "Correct. Take tomorrow's one before it slips." },
      { lv: 'C1', t: "Correct. That is the kind of work that adds up." },
      { lv: 'C1', t: "Exact. The rule is under your hand now." }
    ]
  },

  'challenge-oops': {
    state: 'oops',
    lines: [
      { lv: 'A2', t: "Not yet. Check the rule and try again." },
      { lv: 'A2', t: "Close. Look at the word before the last one." },
      { lv: 'B1', t: "The mistake is usually the verb. Check the tense and try." },
      { lv: 'B1', t: "No harm. Try again now; the challenge returns tomorrow." },
      { lv: 'B2', t: "Read the sentence out loud. The mistake shows up faster." },
      { lv: 'B2', t: "Do not guess. Read the rule once, then correct it." },
      { lv: 'C1', t: "The challenge is not timed for speed. Take your time." }
    ]
  },

  'test-start': {
    state: 'welcome',
    lines: [
      { lv: 'A2', t: "Finish the test to the end so your level is real." },
      { lv: 'A2', t: "Let's start. A few questions and we know where you are." },
      { lv: 'B1', t: "The test shows where you sit on the ladder. Let's go." },
      { lv: 'B1', t: "Answer what you know. Nothing here punishes you." },
      { lv: 'B2', t: "This is not an exam. It is a quick measure of where you are." },
      { lv: 'C1', t: "Take it calmly. The result is better when you answer naturally." }
    ]
  },

  'test-progress': {
    state: 'thinking',
    lines: [
      { lv: 'B1', t: "Five questions gone. Keep going and we see where you land." },
      { lv: 'B1', t: "Half done. Finish it so the result is accurate." },
      { lv: 'A2', t: "Good. Keep going, a few questions left." },
      { lv: 'B1', t: "{n} done. Keep the same focus." },
      { lv: 'B2', t: "First half done. Try to hold the same pace." },
      { lv: 'C1', t: "Keep moving. The test measures speed as well." }
    ]
  },

  'test-wrong': {
    state: 'oops',
    lines: [
      { lv: 'A2', t: "One wrong answer changes nothing. Keep going." },
      { lv: 'A2', t: "It is a little hard, but you can do it. Continue." },
      { lv: 'B1', t: "No problem. The test measures you, it does not judge you." },
      { lv: 'B1', t: "That mistake tells us one thing only. Keep going." },
      { lv: 'B1', t: "Answer the next one and come back to the hard part." },
      { lv: 'B2', t: "A wrong answer does not mean a low level. Continue." },
      { lv: 'C1', t: "Do not stop at one question. The rest is what shows." }
    ]
  },

  'test-end': {
    state: 'party',
    lines: [
      { lv: 'A2', t: "You finished the whole test. Look at your result." },
      { lv: 'B1', t: "The result is ready. See your level and start there." },
      { lv: 'B1', t: "That is the test done. Your level is in. Let's build on it." },
      { lv: 'B2', t: "Take the result as it is, then look at your weakest point." },
      { lv: 'B2', t: "The result is a starting point. The plan after it matters." },
      { lv: 'C1', t: "The level is not a verdict. It is a place to start." }
    ]
  },

  'hello': {
    state: 'welcome',
    lines: [
      { lv: 'A2', t: "Hi! I'm your helper here. Tap me for today's challenge." },
      { lv: 'A2', t: "I'm here. Today's challenge is one sentence with one mistake." },
      { lv: 'A2', t: "I stay at the edge. I only speak when I have something useful." },
      { lv: 'B1', t: "My plan with you: one short challenge a day, one sentence you fix." },
      { lv: 'B1', t: "If you don't know where to start, start with today's challenge." },
      { lv: 'B1', t: "I'll stay out of your way and appear when it helps." }
    ]
  },

  'encourage': {
    state: 'welcome',
    lines: [
      { lv: 'A2', t: "Write one sentence in the checker now and read the correction." },
      { lv: 'A2', t: "Open the dictionary and read one word out loud." },
      { lv: 'A2', t: "Take today's challenge before you close the page." },
      { lv: 'B1', t: "Pick one new word today and put it in a sentence." },
      { lv: 'B1', t: "Take the level test once and see where to start." },
      { lv: 'B1', t: "Record your voice on a correction. You hear the mistake faster." },
      { lv: 'B2', t: "Take yesterday's corrected sentence and rewrite it from memory." },
      { lv: 'B2', t: "Read one paragraph at your level and mark every new word." }
    ]
  },

  'after-mistake': {
    state: 'oops',
    lines: [
      { lv: 'A2', t: "Look at the verb. The mistake is usually there." },
      { lv: 'A2', t: "Take the verb out and write it alone. The mistake shows." },
      { lv: 'A2', t: "Compare your sentence with the correction word by word." },
      { lv: 'B1', t: "That mistake is the rule, not the word. Read the rule first." },
      { lv: 'B1', t: "Write the correction by hand once, don't just read it." },
      { lv: 'B1', t: "If you don't see why it is wrong, open the lesson first." },
      { lv: 'B2', t: "Change one word next time and watch the result." },
      { lv: 'B2', t: "Say the correct sentence out loud before you send again." }
    ]
  },

  'after-3': {
    state: 'oops',
    lines: [
      { lv: 'A2', t: "Third time on the same mistake. Write the rule down first." },
      { lv: 'A2', t: "Same mistake again means review the rule, not one more try." },
      { lv: 'B1', t: "Take the same sentence and write it correctly three times." },
      { lv: 'B1', t: "Open the lesson for that rule and read the first example." },
      { lv: 'B1', t: "Explain the rule to yourself. If you can't, review it." },
      { lv: 'B2', t: "Leave that sentence and come back with a clear head." }
    ]
  },

  'idle': {
    state: 'thinking',
    lines: [
      { lv: 'A2', t: "Still there? Today's challenge is one minute." },
      { lv: 'A2', t: "Tap me and take today's challenge before you go." },
      { lv: 'B1', t: "Busy? Leave it. I'll wait until you're back." },
      { lv: 'B1', t: "One minute here beats nothing at all." }
    ]
  },

  'return': {
    state: 'welcome',
    lines: [
      { lv: 'A2', t: "You're back after {n}. Start with today's challenge only." },
      { lv: 'A2', t: "Away for {n}. Take one challenge today, not more." },
      { lv: 'B1', t: "After {n} away, start with one sentence. No big plan." },
      { lv: 'B1', t: "You're back, and that is the point. Today's challenge is enough." }
    ]
  },

  'dictionary': {
    state: 'thinking',
    lines: [
      { lv: 'A2', t: "Tap the speaker and hear the word before you read it." },
      { lv: 'A2', t: "Take that word and write one sentence with it." },
      { lv: 'B1', t: "Read the example under the word. That is what fixes it." },
      { lv: 'B1', t: "Learn the word inside a sentence, not alone." },
      { lv: 'B2', t: "Look at the word one level up and compare the meaning." }
    ]
  },

  'streak-end': {
    state: 'welcome',
    lines: [
      { lv: 'A2', t: "Your streak ({streak}) stopped yesterday. One day restarts it." },
      { lv: 'A2', t: "Take today's challenge and start a new streak at one." },
      { lv: 'B1', t: "The streak stopped, but you don't start from zero. Keep going." },
      { lv: 'B1', t: "One day is all it takes. Today is day one of the new streak." }
    ]
  },

  'end-of-day': {
    state: 'sleep',
    lines: [
      { lv: 'A2', t: "Before bed: one sentence in the checker and done." },
      { lv: 'A2', t: "Two minutes now beats an hour tomorrow." },
      { lv: 'B1', t: "Take today's challenge before you close. No more time today." },
      { lv: 'B1', t: "Review the word you learned today once before sleeping." }
    ]
  },

  'proof-done': {
    state: 'done',
    lines: [
      { lv: 'A2', t: "Did you hear yourself? Say it once more, faster." },
      { lv: 'B1', t: "That recording is close. Try a longer sentence next time." },
      { lv: 'B1', t: "Compare your recording with the original, then fix one word." }
    ]
  },

  'proof-repeat': {
    state: 'oops',
    lines: [
      { lv: 'A2', t: "Hear the original again, then record." },
      { lv: 'A2', t: "The sentence is long. Split it and record each half." },
      { lv: 'B1', t: "Slow down a little and watch the last word." }
    ]
  }

};

/* نصوص الواجهة جوه الويدجت + شرح التحدي، والمفتاح هو النص العربي */
window.CE_EN = {

  /* ---- bubbles ---- */
  'أهلاً! أنا مساعدك في Consistency English': "Hi! I'm your Consistency English helper",
  'تمام كده! إجابة صح ✓': "That's it. Correct ✓",
  'قربت… راجع كلمة واحدة وابعت تاني': "Close. Check one word and send again",
  'ثانية واحدة… بفكر': "One second. Thinking",
  'مبروك! كملت الدرس': "Well done. Lesson finished",
  'عايز تحدي؟ دوس عليّا': "Want a challenge? Tap me",
  '١٠٠ عملة على اختبار المستوى، مبروك.': "100 coins for the level test. Well done.",
  '+١٠٠ عملة': "+100 coins",

  /* ---- card chrome ---- */
  'تحدي اليوم': "Daily challenge",
  'تحدي كمان': "Bonus challenge",
  'تحدي النهاردة تم ✓': "Today's challenge done ✓",
  'اكتب التصحيح في البطاقة وابعت': "Write the correction and send",
  'اكتب الجملة الصح…': "Type the correct sentence…",
  'تصحيح الجملة': "Correct the sentence",
  'صحّح': "Check",
  'هات تحدي تاني': "Another challenge",
  'اسمع': "Listen",
  'إغلاق': "Close",
  'الصوت': "Sound",
  'المساعد — افتح تحدي اليوم': "Helper — open the daily challenge",
  'إيقاف الصوت': "Mute",
  'تشغيل الصوت': "Unmute",
  'عملاتك': "Your coins",
  'عملات: ': "Coins: ",
  'استريك: 0': "Streak: 0",
  'استريك: ٠': "Streak: 0",
  'استريك: ': "Streak: ",
  ' · استريك ': " · streak ",
  ' كمان': " more",
  ' ث': "s",
  ' نقطة · +': " points · +",

  /* ---- round feedback ---- */
  'الوقت خلص. شوف التصحيح وجرب اللي بعده.': "Time is up. See the correction and try the next one.",
  'الوقت خلص — التصحيح:': "Time is up — the correction:",
  'صح ✓ (سبتلك غلطة كتابة صغيرة):': "Correct ✓ (one small typo left):",
  'صح ✓': "Correct ✓",
  'مش دي. بص على زمن الجملة تاني.': "Not that one. Check the sentence tense again.",
  'الترتيب لسه مش مظبوط. شيل كلمة وجرب تاني.': "Not in order yet. Remove a word and try again.",
  'وصّل كل كلمة بمعناها.': "Match each word to its meaning.",
  'مفيش تحديات متاحة دلوقتي.': "No challenges available right now.",
  'اكتب تصحيحك الأول.': "Write your correction first.",
  'دي نفس الجملة اللي فيها الغلطة — فين التصحيح؟': "That is the same sentence with the mistake. Where is the correction?",
  'قربت أوي… راجع حاجة صغيرة كمان.': "Very close. Check one more small thing.",
  'لسه مش هي.': "Not yet.",

  /* ---- challenge explanations (tip) ---- */
  'مع he/she/it بنزوّد s على الفعل في المضارع البسيط.': "Add -s to the verb with he, she or it in the present simple.",
  'النفي مع she بيكون doesn’t مش don’t.': "The negative with she is doesn't, not don't.",
  'العمر بنقوله بـ am/is/are، مش have.': "Age uses am, is or are, never have.",
  'مع yesterday بنستخدم الماضي: go ← went.': "With yesterday use the past: go becomes went.",
  'taller أصلًا comparative، فمش محتاجة more.': "Taller is already comparative, so it takes no more.",
  'people جمع، فبنستخدم are.': "People is plural, so it takes are.",
  'بعد can الفعل بيبقى في المصدر من غير s.': "After can the verb stays in the base form, with no -s.",
  'بعد didn’t الفعل بيرجع للمصدر: see مش saw.': "After didn't the verb returns to the base: see, not saw.",
  'father = he، فالفعل بياخد s.': "Father means he, so the verb takes -s."
};

/* ---- بقية شرح التحدي ---- */
window.CE_EN["we معاها were."] = "We takes were.";
window.CE_EN["agree فعل، مش صفة، فمش بنحط قبلها am."] = "Agree is a verb, not an adjective, so it takes no am before it.";
window.CE_EN["مع since بنستخدم المضارع التام: have lived / have been living."] = "With since use the present perfect: have lived or have been living.";
window.CE_EN["he ← doesn’t."] = "He takes doesn't.";
window.CE_EN["المقارنة بـ than مش that."] = "Comparison uses than, not that.";
window.CE_EN["last night = ماضي، فـ go ← went."] = "Last night is past, so go becomes went.";
window.CE_EN["في الشرط الأول، جملة if بتاخد مضارع بسيط مش will."] = "In the first conditional the if-clause takes the present simple, not will.";
window.CE_EN["بعد used to (بمعنى متعوّد) بنستخدم الفعل + ing."] = "After used to (meaning accustomed) the verb takes -ing.";
window.CE_EN["suggest مش بتاخد مفعول + to، بنقول suggest that + فاعل، أو suggest + ing."] = "Suggest takes no object plus to: say suggest that + subject, or suggest + -ing.";
window.CE_EN["explain + الحاجة + to + الشخص."] = "Explain takes the thing, then to, then the person.";
window.CE_EN["look forward to + ing."] = "Look forward to takes -ing.";
window.CE_EN["التعبير الصح هو fall asleep (fell asleep)، مش feel asleep."] = "The phrase is fall asleep (fell asleep), not feel asleep.";
window.CE_EN["despite من غير of، أو in spite of بالكامل."] = "Despite stands alone, or use in spite of.";
window.CE_EN["since للميعاد المحدد، for للمدة (three years)."] = "Since marks a point in time; for marks a length of time.";
window.CE_EN["married to مش married with."] = "It is married to, not married with.";
window.CE_EN["prefer … to … مش than."] = "Prefer takes to, not than.";
window.CE_EN["everybody مفرد، فالفعل بيبقى is."] = "Everybody is singular, so the verb is is.";
window.CE_EN["deny + ing."] = "Deny takes -ing.";
window.CE_EN["bored = أنا زهقان، boring = الحاجة مملة."] = "Bored describes you; boring describes the thing.";
window.CE_EN["arrive at للمكان المحدد، arrive in للمدينة."] = "Arrive at for a specific place, arrive in for a city.";
window.CE_EN["في الكلام غير المباشر بنشيل do والترتيب بيرجع طبيعي."] = "In reported speech drop do and restore normal word order.";
window.CE_EN["بعد to be بنستخدم التصريف التالت: finished."] = "After to be use the past participle: finished.";
window.CE_EN["would rather + فاعل + ماضي بسيط."] = "Would rather takes a subject and the past simple.";
window.CE_EN["بعد Hardly بنقلب الترتيب: Hardly had he…"] = "After hardly the order inverts: hardly had he…";
window.CE_EN["neither of + جمع، بس الفعل بيبقى مفرد رسميًا."] = "Neither of takes a plural noun but a singular verb in formal use.";
window.CE_EN["provided that زي if، فبتاخد مضارع مش will."] = "Provided that works like if, so it takes the present, not will.";
window.CE_EN["make + مفعول + مصدر من غير to."] = "Make takes an object and the base verb, with no to.";
window.CE_EN["it’s high time + ماضي بسيط."] = "It's high time takes the past simple.";
window.CE_EN["في الجملة الوصفية غير المحددة بنستخدم which مش that."] = "A non-defining relative clause uses which, not that.";
window.CE_EN["capable of + ing."] = "Capable takes of plus -ing.";
window.CE_EN["No sooner + had + فاعل…"] = "No sooner takes had plus the subject.";
window.CE_EN["wish عن الماضي = had + التصريف التالت."] = "Wish about the past takes had plus the past participle.";
window.CE_EN["consist فعل عادي، مفيش is consisted."] = "Consist is a normal verb. There is no is consisted.";
window.CE_EN["الشرط المعكوس: Had I known (مش would have)."] = "Inverted conditional: Had I known, not would have known.";
window.CE_EN["بعد did الفعل بيرجع للمصدر: realise."] = "After did the verb returns to the base: realise.";
window.CE_EN["hesitate to + مصدر."] = "Hesitate takes to plus the base verb.";
window.CE_EN["findings جمع، فالفعل بدون s."] = "Findings is plural, so the verb takes no -s.";
window.CE_EN["بعد الظروف المنفية زي Seldom بنقلب الترتيب."] = "After negative adverbs like seldom the order inverts.";
window.CE_EN["بعد to الفعل في المصدر: finish."] = "After to the verb stays in the base form: finish.";
window.CE_EN["Little did she know — تركيب ثابت."] = "Little did she know is a fixed pattern.";
window.CE_EN["Having + التصريف التالت من غير been."] = "Having takes the past participle, with no been.";
window.CE_EN["Rarely + do + فاعل + مصدر."] = "Rarely takes do, then the subject, then the base verb.";
