/* Consistency English · B2 interactive edition — all unit content. */
const BOOK = {
 "meta": {
  "brand": "Consistency English",
  "level": "B2",
  "site": "mohamedlotfi030.github.io/English-Bot"
 },
 "parts": [
  {
   "num": 1,
   "en": "Tenses: the Present",
   "ar": "الأزمنة: الحاضر"
  },
  {
   "num": 2,
   "en": "Past and Future",
   "ar": "الماضي والمستقبل"
  },
  {
   "num": 3,
   "en": "Modal Verbs",
   "ar": "الأفعال الناقصة"
  },
  {
   "num": 4,
   "en": "Conditionals and Unreal Situations",
   "ar": "الشرط والافتراض"
  },
  {
   "num": 5,
   "en": "The Passive",
   "ar": "المبني للمجهول"
  },
  {
   "num": 6,
   "en": "Reported Speech",
   "ar": "الكلام المنقول"
  },
  {
   "num": 7,
   "en": "Relative Clauses and Verb Patterns",
   "ar": "الجمل الوصفية وأنماط الأفعال"
  },
  {
   "num": 8,
   "en": "Linking, Emphasis and Articles",
   "ar": "الربط والتوكيد والأدوات"
  }
 ],
 "units": [
  {
   "title": {
    "en": "Present Simple and Present Continuous",
    "ar": "المضارع البسيط والمستمر: أفعال الحالة"
   },
   "rule": {
    "en": "The present simple states facts, habits and timetables: [[The shop opens at nine]]. The present continuous shows something in progress, temporary or changing: [[Prices are going up]]. Some verbs are never used in the continuous because they describe a state, not an action: know, believe, want, need, like, own, seem, understand. Say [[I know the answer]], never I am knowing.",
    "ar": "المضارع البسيط للحقائق والعادات والمواعيد الثابتة: {{The shop opens at nine}}. والمضارع المستمر لحاجة شغالة دلوقتي أو مؤقتة أو بتتغير: {{Prices are going up}}. وفيه أفعال ما بتستعملش في المستمر خالص لأنها بتوصف حالة مش حركة، زي {{know}} و {{believe}} و {{want}} و {{need}} و {{like}} و {{own}} و {{seem}}. بنقول {{I know the answer}} ومش بنقول {{I am knowing}}."
   },
   "why": "أفعال زي {{know}} و {{want}} مش فيها حركة تشوفها بعينك، فمفيش «حاجة شغالة» تتوصف بالمستمر. العربي كمان بيقول «أنا عارف» مش «أنا بعرف دلوقتي».",
   "whyEn": "Verbs of thinking, feeling and owning describe a state, not an action in progress, so English keeps them in the simple form. I know is a fact about you, not something you are doing this minute.",
   "mistake": {
    "bad": "I am knowing the answer.",
    "good": "I know the answer.",
    "ar": "{{know}} فعل حالة، فما بيتحطش في المستمر. {{I am knowing}} غلط في الإنجليزي زي ما «أنا عارف دلوقتي» غريبة في العربي.",
    "en": "Know is a state verb. It never takes -ing, so the simple form is the only correct one."
   },
   "table": {
    "title": "Which form",
    "titleAr": "أنهي صورة",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "fact or habit",
      "present simple",
      "The shop opens at nine."
     ],
     [
      "in progress now",
      "present continuous",
      "She is working now."
     ],
     [
      "temporary period",
      "present continuous",
      "I am staying with my uncle this month."
     ],
     [
      "state verb",
      "present simple",
      "He wants a new phone."
     ]
    ]
   },
   "examples": [
    {
     "en": "The shop opens at nine.",
     "ar": "المحل بيفتح الساعة تسعة.",
     "target": "opens"
    },
    {
     "en": "I know what you mean.",
     "ar": "أنا فاهم قصدك.",
     "target": "know"
    },
    {
     "en": "Prices are going up this year.",
     "ar": "الأسعار بتزيد السنة دي.",
     "target": "are going up"
    },
    {
     "en": "She is working from home this week.",
     "ar": "هي بتشتغل من البيت الأسبوع ده.",
     "target": "is working"
    },
    {
     "en": "He wants a new phone.",
     "ar": "هو عايز موبايل جديد.",
     "target": "wants"
    },
    {
     "en": "The children are playing in the garden.",
     "ar": "الأطفال بيلعبوا في الجنينة.",
     "target": "are playing"
    }
   ],
   "choose": [
    {
     "q": "She ___ the answer, so don't explain it again.",
     "opts": [
      "knows",
      "is knowing",
      "know"
     ],
     "a": "knows",
     "why": {
      "is knowing": "{{know}} فعل حالة مش حركة، فما بيتحطش في المستمر.",
      "know": "مع {{she}} الفعل بياخد {{-s}}."
     },
     "whyEn": {
      "is knowing": "Know is a state verb, so it never takes the continuous.",
      "know": "With she the verb takes -s."
     }
    },
    {
     "q": "Prices ___ up all year.",
     "opts": [
      "go",
      "are going",
      "goes"
     ],
     "a": "are going",
     "why": {
      "go": "{{all year}} تغيّر مستمر، فالمستمر أنسب.",
      "goes": "مع {{Prices}} الجمع مفيش {{-s}}."
     },
     "whyEn": {
      "go": "All year describes a change in progress, so the continuous fits.",
      "goes": "Prices is plural, so no -s."
     }
    },
    {
     "q": "He ___ to buy a new car this year.",
     "opts": [
      "wants",
      "is wanting",
      "want"
     ],
     "a": "wants",
     "why": {
      "is wanting": "{{want}} فعل حالة، فالبسيط هو الصح.",
      "want": "مع {{he}} الفعل بياخد {{-s}}."
     },
     "whyEn": {
      "is wanting": "Want is a state verb, so the simple form.",
      "want": "With he the verb takes -s."
     }
    },
    {
     "q": "My brother ___ with us this month while his flat is repaired.",
     "opts": [
      "stays",
      "is staying",
      "stay"
     ],
     "a": "is staying",
     "why": {
      "stays": "{{this month}} فترة مؤقتة، فالمستمر أنسب.",
      "stay": "مع {{my brother}} (= {{he}}) لازم {{is}} + {{-ing}}."
     },
     "whyEn": {
      "stays": "This month is a temporary period, so the continuous is better.",
      "stay": "My brother means he, so the verb needs is + -ing."
     }
    }
   ],
   "complete": [
    {
     "q": "She ___ three languages. (speak)",
     "accept": [
      "speaks"
     ],
     "hint": "حقيقة ثابتة",
     "hintEn": "a fact",
     "why": "حقيقة ثابتة → المضارع البسيط، ومع {{she}} بنزيد {{-s}}.",
     "whyEn": "A fact takes the simple present, and she adds -s."
    },
    {
     "q": "I ___ to the gym every morning. (go)",
     "accept": [
      "go"
     ],
     "hint": "عادة",
     "hintEn": "a habit",
     "why": "{{every morning}} عادة، فالبسيط.",
     "whyEn": "Every morning is a habit, so the simple present."
    },
    {
     "q": "Be quiet, the baby ___. (sleep)",
     "accept": [
      "is sleeping"
     ],
     "hint": "دلوقتي",
     "hintEn": "right now",
     "why": "دلوقتي → المستمر {{is sleeping}}.",
     "whyEn": "Right now takes the continuous: is sleeping."
    },
    {
     "q": "They ___ this week because the office is closed. (work from home)",
     "accept": [
      "are working from home",
      "are working"
     ],
     "hint": "فترة مؤقتة",
     "hintEn": "a temporary period",
     "why": "{{this week}} فترة مؤقتة، فالمستمر {{are working}}.",
     "whyEn": "This week is temporary, so the continuous."
    }
   ],
   "produce": [
    {
     "prompt": "Write one fact about your job and one temporary situation this week.",
     "ar": "اكتب حقيقة عن شغلك وحاجة مؤقتة الأسبوع ده.",
     "model": "I work in marketing. This week I am covering for a colleague."
    },
    {
     "prompt": "Write a sentence with a state verb: know, want or need.",
     "ar": "اكتب جملة فيها فعل حالة: {{know}} أو {{want}} أو {{need}}.",
     "model": "I need a new laptop for work."
    },
    {
     "prompt": "Write what is happening around you right now.",
     "ar": "اكتب إيه اللي بيحصل حواليك دلوقتي.",
     "model": "The phone is ringing and my colleague is talking loudly."
    }
   ],
   "id": "b2-01",
   "num": 1,
   "part": {
    "num": 1,
    "en": "Tenses: the Present",
    "ar": "الأزمنة: الحاضر"
   },
   "titleArHtml": "المضارع البسيط والمستمر: أفعال الحالة",
   "slug": "u01.html"
  },
  {
   "title": {
    "en": "Present Perfect Simple",
    "ar": "المضارع التام البسيط"
   },
   "rule": {
    "en": "The present perfect is [[have]] or [[has]] + the past participle: I have finished, she has gone. It ties a past action to now. Use it for a result you can see now (I have lost my keys, so I cannot get in), for experience with no date (She has visited Turkey), and for something that started before and is still true (I have lived here since 2019). A finished past time never takes it.",
    "ar": "الـ{{present perfect}} هو {{have}} أو {{has}} + التصريف التالت: {{I have finished}}، {{she has gone}}. بيربط حاجة حصلت في الماضي بأثرها دلوقتي. بنستعمله لنتيجة شايفها دلوقتي ({{I have lost my keys}} يعني مش قادر أدخل)، ولخبرة من غير تاريخ ({{She has visited Turkey}})، ولحاجة بدأت قبل ولسه مستمرة ({{I have lived here since 2019}}). وأي زمن ماضي منتهي ما بياخدهوش."
   },
   "why": "المهم عندك النتيجة دلوقتي مش وقت الحدث. عشان كده {{I have lost my keys}} معناها إن المفاتيح لسه ضايعة، و {{I lost my keys}} بتحكي عن حدث امبارح وخلاص.",
   "whyEn": "The point is the result now, not when it happened. I have lost means the keys are still missing; I lost only reports an event and says nothing about now.",
   "mistake": {
    "bad": "I have finished the report yesterday.",
    "good": "I finished the report yesterday.",
    "ar": "{{yesterday}} زمن ماضي منتهي، فبياخد الماضي البسيط {{finished}}. الـ{{present perfect}} ما بيقبلش زمن منتهي جواه.",
    "en": "Yesterday closes the time, so the past simple is the only choice. The present perfect cannot sit with a finished time."
   },
   "table": {
    "title": "Three jobs",
    "titleAr": "تلات استخدامات",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "result you see now",
      "have / has + V3",
      "I have lost my keys."
     ],
     [
      "experience, no date",
      "have / has + V3",
      "She has visited Turkey."
     ],
     [
      "started before, still true",
      "have / has + V3",
      "I have lived here since 2019."
     ],
     [
      "finished time",
      "past simple",
      "I finished it yesterday."
     ]
    ]
   },
   "examples": [
    {
     "en": "I have lost my keys.",
     "ar": "أنا ضيّعت مفاتيحي.",
     "target": "have lost"
    },
    {
     "en": "She has visited Turkey twice.",
     "ar": "هي زارت تركيا مرتين.",
     "target": "has visited"
    },
    {
     "en": "I have lived here since 2019.",
     "ar": "أنا ساكن هنا من ٢٠١٩.",
     "target": "have lived"
    },
    {
     "en": "We have just finished the meeting.",
     "ar": "إحنا لسه مخلصين الاجتماع.",
     "target": "have just finished"
    },
    {
     "en": "He has never eaten sushi.",
     "ar": "هو عمره ما أكل سوشي.",
     "target": "has never eaten"
    },
    {
     "en": "Have you seen my phone?",
     "ar": "شوفت موبايلي؟",
     "target": "Have you seen"
    }
   ],
   "choose": [
    {
     "q": "I ___ my keys, so I can't open the door.",
     "opts": [
      "have lost",
      "lost",
      "am losing"
     ],
     "a": "have lost",
     "why": {
      "lost": "{{lost}} بتحكي عن حدث ماضي وخلاص، والنتيجة دلوقتي محتاجة {{have lost}}.",
      "am losing": "{{am losing}} معناها «بضيّع دلوقتي»، والمعنى هنا إنها ضاعت خلاص."
     },
     "whyEn": {
      "lost": "Lost only reports the event; the door is locked now, so you need the present perfect.",
      "am losing": "Am losing means it is happening this second, which is not the meaning here."
     }
    },
    {
     "q": "She ___ to Turkey in 2019.",
     "opts": [
      "has gone",
      "went",
      "has been"
     ],
     "a": "went",
     "why": {
      "has gone": "{{in 2019}} زمن منتهي، فالماضي البسيط.",
      "has been": "نفس السبب: {{in 2019}} بيقفل الزمن، فما بيقبلش {{present perfect}}."
     },
     "whyEn": {
      "has gone": "In 2019 is a finished time, so the past simple.",
      "has been": "In 2019 closes the time, so the present perfect cannot be used."
     }
    },
    {
     "q": "We ___ here since 2019.",
     "opts": [
      "live",
      "have lived",
      "lived"
     ],
     "a": "have lived",
     "why": {
      "live": "{{since 2019}} محتاجة {{present perfect}}، لأن السكن لسه مستمر.",
      "lived": "{{lived}} بتقفل الماضي، وإحنا لسه ساكنين."
     },
     "whyEn": {
      "live": "Since 2019 needs the present perfect because you still live there.",
      "lived": "Lived closes the period, but you still live there."
     }
    },
    {
     "q": "___ you ever ___ sushi?",
     "opts": [
      "Have / eaten",
      "Did / ate",
      "Did / eat"
     ],
     "a": "Have / eaten",
     "why": {
      "Did / ate": "{{ever}} خبرة من غير تاريخ، و {{did}} بياخد المصدر مش {{ate}}.",
      "Did / eat": "{{ever}} خبرة، والـ{{present perfect}} هو الأنسب: {{Have you ever eaten}}."
     },
     "whyEn": {
      "Did / ate": "Ever asks about experience, and did takes the base form, not ate.",
      "Did / eat": "Ever asks about experience, so the present perfect fits best."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (finish) the report, so we can send it now.",
     "accept": [
      "have finished",
      "'ve finished"
     ],
     "hint": "النتيجة دلوقتي",
     "hintEn": "the result is now",
     "why": "النتيجة موجودة دلوقتي → {{have finished}}.",
     "whyEn": "The result is here now, so have finished."
    },
    {
     "q": "She ___ (be) to London three times.",
     "accept": [
      "has been"
     ],
     "hint": "خبرة من غير تاريخ",
     "hintEn": "experience, no date",
     "why": "خبرة من غير تاريخ → {{has been}}.",
     "whyEn": "Experience with no date takes has been."
    },
    {
     "q": "They ___ (live) in Cairo since 2015.",
     "accept": [
      "have lived",
      "'ve lived"
     ],
     "hint": "since",
     "hintEn": "since",
     "why": "{{since}} مع {{present perfect}}: {{have lived}}.",
     "whyEn": "Since goes with the present perfect."
    },
    {
     "q": "He ___ (not / call) me yet.",
     "accept": [
      "has not called",
      "hasn't called"
     ],
     "hint": "yet",
     "hintEn": "yet",
     "why": "{{yet}} في النفي مع {{present perfect}}: {{hasn't called}}.",
     "whyEn": "Yet in a negative sentence takes the present perfect."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences: one result you can see now, one experience.",
     "ar": "اكتب جملتين: واحدة نتيجة شايفها دلوقتي وواحدة خبرة.",
     "model": "I have broken my glasses, so I cannot read. I have visited Alexandria many times."
    },
    {
     "prompt": "Write how long you have done your job.",
     "ar": "اكتب بقالك قد إيه في شغلك.",
     "model": "I have worked at a marketing agency since last year."
    },
    {
     "prompt": "Write a question with ever.",
     "ar": "اكتب سؤال فيه {{ever}}.",
     "model": "Have you ever worked with a printing press?"
    }
   ],
   "id": "b2-02",
   "num": 2,
   "part": {
    "num": 1,
    "en": "Tenses: the Present",
    "ar": "الأزمنة: الحاضر"
   },
   "titleArHtml": "المضارع التام البسيط",
   "slug": "u02.html"
  },
  {
   "title": {
    "en": "Present Perfect or Past Simple",
    "ar": "المضارع التام ولا الماضي البسيط"
   },
   "rule": {
    "en": "The time word decides. A finished time takes the past simple: yesterday, last week, in 2019, two hours ago, when I was young. Open time, or no time at all, takes the present perfect: today, this week, ever, never, just, already, yet, since, for. Ask one question: does the sentence name a time that is over? If yes, past simple.",
    "ar": "كلمة الزمن هي اللي بتحكم. الزمن المنتهي بياخد الماضي البسيط: {{yesterday}} و {{last week}} و {{in 2019}} و {{two hours ago}}. والزمن المفتوح أو من غير زمن بياخد الـ{{present perfect}}: {{today}} و {{this week}} و {{ever}} و {{never}} و {{just}} و {{already}} و {{yet}} و {{since}} و {{for}}. اسأل نفسك سؤال واحد: الجملة فيها زمن خلص؟ لو آه، يبقى ماضي بسيط."
   },
   "why": "الاتنين بيتكلموا عن الماضي، فالفرق مش في الحدث لكن في الزمن اللي بتتكلم عنه: {{yesterday}} انتهى، فالماضي البسيط. {{today}} لسه شغال، فـ{{present perfect}}.",
   "whyEn": "Both report a past event. The difference is the time frame: a closed time stays in the past, and an open time reaches into now.",
   "mistake": {
    "bad": "I have seen him yesterday.",
    "good": "I saw him yesterday.",
    "ar": "{{yesterday}} زمن مقفول، فما بيجيش مع {{have seen}}. لو شلت {{yesterday}} تصح الجملة: {{I have seen him}}.",
    "en": "Yesterday is a closed time. Drop it and the present perfect works again: I have seen him."
   },
   "table": {
    "title": "The time word decides",
    "titleAr": "كلمة الزمن بتحكم",
    "head": {
     "a": "Time word",
     "aAr": "كلمة الزمن",
     "b": "Tense",
     "bAr": "الزمن",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "yesterday, last week, in 2019, ago",
      "past simple",
      "I saw him yesterday."
     ],
     [
      "today, this week, so far",
      "present perfect",
      "I have seen him today."
     ],
     [
      "ever, never, just, already, yet",
      "present perfect",
      "She has just left."
     ],
     [
      "since, for",
      "present perfect",
      "I have known her for years."
     ]
    ]
   },
   "examples": [
    {
     "en": "I saw him yesterday.",
     "ar": "شوفته امبارح.",
     "target": "saw"
    },
    {
     "en": "I have seen him today.",
     "ar": "شوفته النهاردة.",
     "target": "have seen"
    },
    {
     "en": "She has just left the office.",
     "ar": "هي لسه خارجة من المكتب.",
     "target": "has just left"
    },
    {
     "en": "They moved to Dubai in 2021.",
     "ar": "هم انتقلوا دبي في ٢٠٢١.",
     "target": "moved"
    },
    {
     "en": "We have known each other for ten years.",
     "ar": "إحنا نعرف بعض من عشر سنين.",
     "target": "have known"
    },
    {
     "en": "Did you finish the report last night?",
     "ar": "خلصت التقرير امبارح بالليل؟",
     "target": "Did"
    }
   ],
   "choose": [
    {
     "q": "I ___ this film last week.",
     "opts": [
      "have seen",
      "saw",
      "have been seeing"
     ],
     "a": "saw",
     "why": {
      "have seen": "{{last week}} زمن منتهي، فالماضي البسيط {{saw}}.",
      "have been seeing": "{{have been seeing}} معناها إنك بتشوفه بشكل متكرر، والمعنى هنا مشاهدة واحدة."
     },
     "whyEn": {
      "have seen": "Last week is finished, so the past simple.",
      "have been seeing": "That would mean you keep watching it, not that you watched it once."
     }
    },
    {
     "q": "She ___ three emails so far this morning.",
     "opts": [
      "wrote",
      "has written",
      "writes"
     ],
     "a": "has written",
     "why": {
      "wrote": "{{so far}} معناها إن الصبح لسه مكمل، فـ{{present perfect}}.",
      "writes": "{{writes}} مضارع بسيط، والمعنى هنا عدد اتعمل في فترة لسه شغالة."
     },
     "whyEn": {
      "wrote": "So far means the morning is still running, so the present perfect.",
      "writes": "Writes is a habit, but here you are counting what is done so far."
     }
    },
    {
     "q": "We ___ to Rome in 2018.",
     "opts": [
      "have gone",
      "went",
      "have been"
     ],
     "a": "went",
     "why": {
      "have gone": "{{in 2018}} زمن مقفول، فالماضي البسيط.",
      "have been": "نفس السبب، {{in 2018}} بيقفل الزمن."
     },
     "whyEn": {
      "have gone": "In 2018 is closed, so the past simple.",
      "have been": "In 2018 closes the time, so no present perfect."
     }
    },
    {
     "q": "He ___ his phone. He can't find it anywhere.",
     "opts": [
      "lost",
      "has lost",
      "loses"
     ],
     "a": "has lost",
     "why": {
      "lost": "{{lost}} تحكي عن حدث وخلاص، لكن الموبايل لسه ضايع دلوقتي.",
      "loses": "{{loses}} عادة، والمعنى هنا إنه ضيّعه حالًا."
     },
     "whyEn": {
      "lost": "Lost reports the event; the phone is still missing, so the present perfect.",
      "loses": "Loses is a habit, but this is a single event with a result now."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (not / see) that film yet.",
     "accept": [
      "have not seen",
      "haven't seen"
     ],
     "hint": "yet",
     "hintEn": "yet",
     "why": "{{yet}} مع النفي في {{present perfect}}.",
     "whyEn": "Yet in a negative sentence takes the present perfect."
    },
    {
     "q": "She ___ (start) her job two years ago.",
     "accept": [
      "started"
     ],
     "hint": "ago",
     "hintEn": "ago",
     "why": "{{ago}} زمن منتهي، فالماضي البسيط {{started}}.",
     "whyEn": "Ago marks a finished time, so the past simple."
    },
    {
     "q": "They ___ (be) married since 2015.",
     "accept": [
      "have been"
     ],
     "hint": "since",
     "hintEn": "since",
     "why": "{{since}} مع {{present perfect}}: {{have been}}.",
     "whyEn": "Since takes the present perfect."
    },
    {
     "q": "I ___ (watch) the match last night.",
     "accept": [
      "watched"
     ],
     "hint": "last night",
     "hintEn": "last night",
     "why": "{{last night}} زمن مقفول، فـ{{watched}}.",
     "whyEn": "Last night is a closed time, so the past simple."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences about your week: one with a finished time, one with today.",
     "ar": "اكتب جملتين عن أسبوعك: واحدة بزمن منتهي وواحدة بـ{{today}}.",
     "model": "I finished a big order on Monday. I have sent three quotations today."
    },
    {
     "prompt": "Write a question about experience with ever.",
     "ar": "اكتب سؤال عن خبرة فيه {{ever}}.",
     "model": "Have you ever worked with a printing machine?"
    },
    {
     "prompt": "Write one sentence with for and one with since.",
     "ar": "اكتب جملة بـ{{for}} وجملة بـ{{since}}.",
     "model": "I have worked here for two years. I have known my manager since 2021."
    }
   ],
   "id": "b2-03",
   "num": 3,
   "part": {
    "num": 1,
    "en": "Tenses: the Present",
    "ar": "الأزمنة: الحاضر"
   },
   "titleArHtml": "المضارع التام ولا الماضي البسيط",
   "slug": "u03.html"
  },
  {
   "title": {
    "en": "Present Perfect Continuous",
    "ar": "المضارع التام المستمر"
   },
   "rule": {
    "en": "The present perfect continuous is [[have been]] + -ing: I have been working. Use it for how long something has been going on up to now, and for a result you can see now: She is tired because she has been running. Use the present perfect simple for a number or a finished result: I have written three emails.",
    "ar": "الـ{{present perfect continuous}} هو {{have been}} + {{-ing}}: {{I have been working}}. بنستعمله للمدة اللي حاجة شغالة فيها لحد دلوقتي، ولنتيجة ظاهرة دلوقتي: {{She is tired because she has been running}}. ولو عايز تقول عدد أو نتيجة مكتملة، استعمل {{present perfect simple}}: {{I have written three emails}}."
   },
   "why": "لو السؤال «بقالك قد إيه؟» أو «إيه اللي مخلّيك بالشكل ده؟» يبقى {{have been}} + {{-ing}}. ولو السؤال «عملت كام؟» يبقى {{have}} + التصريف التالت.",
   "whyEn": "Ask what question the sentence answers. How long, or why do you look like that, takes have been + -ing. How many takes have + the past participle.",
   "mistake": {
    "bad": "I am waiting here since morning.",
    "good": "I have been waiting here since morning.",
    "ar": "{{since morning}} بتبدأ من الماضي وتوصل لدلوقتي، فالمضارع المستمر لوحده ما بيعبّرش عن المدة. لازم {{have been waiting}}.",
    "en": "Since morning starts in the past and reaches now, so the plain continuous cannot carry the duration. You need have been waiting."
   },
   "table": {
    "title": "Simple or continuous",
    "titleAr": "بسيط ولا مستمر",
    "head": {
     "a": "Question it answers",
     "aAr": "بيجاوب على إيه",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "how long up to now",
      "have been + -ing",
      "I have been waiting for an hour."
     ],
     [
      "result visible now",
      "have been + -ing",
      "The road is wet. It has been raining."
     ],
     [
      "how many, finished",
      "have / has + V3",
      "I have written three emails."
     ]
    ]
   },
   "examples": [
    {
     "en": "I have been waiting for an hour.",
     "ar": "أنا مستني من ساعة.",
     "target": "have been waiting"
    },
    {
     "en": "She has been studying all morning.",
     "ar": "هي بتدرس الصبح كله.",
     "target": "has been studying"
    },
    {
     "en": "It has been raining, so the road is wet.",
     "ar": "الدنيا بتمطر، عشان كده الطريق مبلول.",
     "target": "has been raining"
    },
    {
     "en": "How long have you been working here?",
     "ar": "بقالك قد إيه بتشتغل هنا؟",
     "target": "have you been working"
    },
    {
     "en": "I have written three emails.",
     "ar": "أنا كتبت تلات إيميلات.",
     "target": "have written"
    },
    {
     "en": "He has been learning English for two years.",
     "ar": "هو بيتعلم إنجليزي من سنتين.",
     "target": "has been learning"
    }
   ],
   "choose": [
    {
     "q": "I ___ for the bus for twenty minutes.",
     "opts": [
      "am waiting",
      "have been waiting",
      "wait"
     ],
     "a": "have been waiting",
     "why": {
      "am waiting": "{{for twenty minutes}} مدة وصلت لحد دلوقتي، فالمضارع المستمر ما بيكفّيش.",
      "wait": "{{wait}} مضارع بسيط، ومش بيوصف مدة مستمرة."
     },
     "whyEn": {
      "am waiting": "For twenty minutes is a duration up to now, which the plain continuous cannot express.",
      "wait": "The simple present describes a habit, not a wait in progress."
     }
    },
    {
     "q": "She ___ four reports today.",
     "opts": [
      "has been writing",
      "has written",
      "writes"
     ],
     "a": "has written",
     "why": {
      "has been writing": "السؤال هنا «كام؟» فمحتاج {{has written}} مش المستمر.",
      "writes": "{{writes}} عادة، وإحنا بنعدّ اللي خلص النهاردة."
     },
     "whyEn": {
      "has been writing": "The question is how many, so the simple perfect is right.",
      "writes": "Writes is a habit; here you are counting today's finished work."
     }
    },
    {
     "q": "Your eyes are red. ___?",
     "opts": [
      "Have you been crying",
      "Did you cry",
      "Are you crying"
     ],
     "a": "Have you been crying",
     "why": {
      "Did you cry": "{{Did you cry}} بيسأل عن حدث ماضي، وإحنا شايفين النتيجة دلوقتي.",
      "Are you crying": "{{Are you crying}} معناها دلوقتي بالظبط، والنتيجة باينة من شوية."
     },
     "whyEn": {
      "Did you cry": "That asks about a past event, but the red eyes are the result you can see now.",
      "Are you crying": "That means right this second, while the result has been building for a while."
     }
    },
    {
     "q": "We ___ in this flat since 2019.",
     "opts": [
      "have been living",
      "are living",
      "live"
     ],
     "a": "have been living",
     "why": {
      "are living": "{{since 2019}} محتاجة صيغة بتوصل للماضي، والمضارع المستمر ما بيعملهاش.",
      "live": "{{live}} حقيقة عامة، لكن {{since}} بتحتاج {{have been living}}."
     },
     "whyEn": {
      "are living": "Since 2019 needs a form that starts in the past.",
      "live": "Live is a general fact; since needs have been living."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (wait) since nine o'clock.",
     "accept": [
      "have been waiting",
      "'ve been waiting"
     ],
     "hint": "since",
     "hintEn": "since",
     "why": "{{since}} مع مدة مستمرة → {{have been waiting}}.",
     "whyEn": "Since with a duration takes have been waiting."
    },
    {
     "q": "He ___ (work) here for five years.",
     "accept": [
      "has been working"
     ],
     "hint": "for five years",
     "hintEn": "for five years",
     "why": "{{for five years}} مدة مستمرة → {{has been working}}.",
     "whyEn": "For five years is a duration, so has been working."
    },
    {
     "q": "She ___ (send) six quotations today.",
     "accept": [
      "has sent"
     ],
     "hint": "عدد",
     "hintEn": "a number",
     "why": "عدد خلص → {{has sent}} مش المستمر.",
     "whyEn": "A finished number takes has sent, not the continuous."
    },
    {
     "q": "It ___ (rain) all night, so the streets are full of water.",
     "accept": [
      "has been raining"
     ],
     "hint": "نتيجة ظاهرة",
     "hintEn": "a visible result",
     "why": "النتيجة ظاهرة دلوقتي → {{has been raining}}.",
     "whyEn": "The result is visible now, so has been raining."
    }
   ],
   "produce": [
    {
     "prompt": "Write how long you have been doing something.",
     "ar": "اكتب بقالك قد إيه بتعمل حاجة.",
     "model": "I have been working at a marketing agency for eight months."
    },
    {
     "prompt": "Write a sentence with a result you can see now.",
     "ar": "اكتب جملة فيها نتيجة ظاهرة دلوقتي.",
     "model": "My hands are dirty because I have been fixing the printer."
    },
    {
     "prompt": "Write one sentence with a number, using the present perfect simple.",
     "ar": "اكتب جملة فيها عدد بـ{{present perfect simple}}.",
     "model": "I have answered twenty emails today."
    }
   ],
   "id": "b2-04",
   "num": 4,
   "part": {
    "num": 1,
    "en": "Tenses: the Present",
    "ar": "الأزمنة: الحاضر"
   },
   "titleArHtml": "المضارع التام المستمر",
   "slug": "u04.html"
  },
  {
   "summary": [
    {
     "en": "The present simple holds facts, habits and timetables; the continuous holds actions in progress and temporary periods.",
     "ar": "المضارع البسيط للحقائق والعادات والمواعيد، والمستمر للحاجة الشغالة والفترات المؤقتة."
    },
    {
     "en": "State verbs such as know, want and need never take -ing.",
     "ar": "أفعال الحالة زي {{know}} و {{want}} و {{need}} ما بتاخدش {{-ing}} أبدًا."
    },
    {
     "en": "The present perfect is have or has + V3, and it links a past action to a result now.",
     "ar": "الـ{{present perfect}} هو {{have}} أو {{has}} + التصريف التالت، وبيربط الماضي بنتيجة دلوقتي."
    },
    {
     "en": "A finished time takes the past simple; an open time or no time takes the present perfect.",
     "ar": "الزمن المنتهي بياخد الماضي البسيط، والزمن المفتوح أو من غير زمن بياخد {{present perfect}}."
    },
    {
     "en": "How long takes have been + -ing; how many takes have + V3.",
     "ar": "سؤال «بقالك قد إيه» بياخد {{have been}} + {{-ing}}، وسؤال «كام» بياخد {{have}} + التصريف التالت."
    }
   ],
   "mistake": {
    "bad": "I am knowing the answer and I have seen him yesterday.",
    "good": "I know the answer and I saw him yesterday.",
    "ar": "الغلطتين من نفس النوع: {{know}} فعل حالة فما بياخدش {{-ing}}، و {{yesterday}} زمن مقفول فما بياخدش {{present perfect}}.",
    "en": "Both errors come from form: a state verb cannot take -ing, and a closed time cannot take the present perfect."
   },
   "examples": [
    {
     "en": "I usually finish work at six.",
     "ar": "أنا عادةً بخلص شغل الساعة ستة.",
     "target": "finish"
    },
    {
     "en": "This week I am working on a new campaign.",
     "ar": "الأسبوع ده بشتغل على حملة جديدة.",
     "target": "am working"
    },
    {
     "en": "I have just sent the quotation.",
     "ar": "أنا لسه باعت عرض السعر.",
     "target": "have just sent"
    },
    {
     "en": "We met the client in 2021.",
     "ar": "قابلنا العميل في ٢٠٢١.",
     "target": "met"
    },
    {
     "en": "She has been calling all morning.",
     "ar": "هي بتتصل الصبح كله.",
     "target": "has been calling"
    },
    {
     "en": "I have known him for six years.",
     "ar": "أنا أعرفه من ست سنين.",
     "target": "have known"
    }
   ],
   "choose": [
    {
     "q": "He ___ the report, so we can send it now.",
     "opts": [
      "has finished",
      "finished",
      "finishes"
     ],
     "a": "has finished",
     "why": {
      "finished": "{{finished}} بتحكي عن الماضي، والنتيجة محتاجة {{has finished}}.",
      "finishes": "{{finishes}} عادة، والمعنى هنا إنه خلص فعلًا."
     },
     "whyEn": {
      "finished": "That reports a past event; the report is ready now, so the present perfect.",
      "finishes": "That is a habit, but he has already done it."
     }
    },
    {
     "q": "We ___ that company in 2020.",
     "opts": [
      "have met",
      "met",
      "have been meeting"
     ],
     "a": "met",
     "why": {
      "have met": "{{in 2020}} زمن مقفول، فالماضي البسيط.",
      "have been meeting": "{{have been meeting}} معناها اجتماعات متكررة، والجملة بتتكلم عن مرة واحدة."
     },
     "whyEn": {
      "have met": "In 2020 is closed, so the past simple.",
      "have been meeting": "That means repeated meetings, but this was one meeting."
     }
    },
    {
     "q": "I ___ this book these days.",
     "opts": [
      "read",
      "am reading",
      "have read"
     ],
     "a": "am reading",
     "why": {
      "read": "{{these days}} فترة مؤقتة، فالمستمر أنسب.",
      "have read": "{{have read}} معناها خلصته، و {{these days}} معناها لسه بقرأه."
     },
     "whyEn": {
      "read": "These days marks a temporary period, so the continuous fits.",
      "have read": "That means you finished it, but these days means it is in progress."
     }
    },
    {
     "q": "She ___ her keys, so she is waiting outside.",
     "opts": [
      "has lost",
      "lost",
      "is losing"
     ],
     "a": "has lost",
     "why": {
      "lost": "النتيجة لسه موجودة، فمحتاجة {{has lost}}.",
      "is losing": "{{is losing}} معناها بتضيّع دلوقتي، والمعنى إنها ضاعت."
     },
     "whyEn": {
      "lost": "The result is still true, so the present perfect.",
      "is losing": "That means it is happening now, but the keys are already gone."
     }
    },
    {
     "q": "How long ___ you been working there?",
     "opts": [
      "have",
      "did",
      "are"
     ],
     "a": "have",
     "why": {
      "did": "{{How long}} مع مدة مستمرة بتحتاج {{have been working}}.",
      "are": "{{are}} ما بيعبّرش عن مدة وصلت من الماضي لدلوقتي."
     },
     "whyEn": {
      "did": "How long with a duration needs have been working.",
      "are": "That cannot carry a duration from the past to now."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (not / see) her since Monday.",
     "accept": [
      "have not seen",
      "haven't seen"
     ],
     "hint": "since",
     "hintEn": "since",
     "why": "{{since Monday}} مع {{present perfect}} في النفي.",
     "whyEn": "Since Monday with a negative takes the present perfect."
    },
    {
     "q": "They ___ (arrive) two hours ago.",
     "accept": [
      "arrived"
     ],
     "hint": "ago",
     "hintEn": "ago",
     "why": "{{ago}} زمن منتهي → {{arrived}}.",
     "whyEn": "Ago marks a finished time, so the past simple."
    },
    {
     "q": "The kids ___ (play) outside since lunch.",
     "accept": [
      "have been playing",
      "'ve been playing"
     ],
     "hint": "since lunch",
     "hintEn": "since lunch",
     "why": "مدة مستمرة من {{since lunch}} → {{have been playing}}.",
     "whyEn": "A duration from since lunch takes have been playing."
    },
    {
     "q": "I ___ (already / send) the file.",
     "accept": [
      "have already sent",
      "'ve already sent"
     ],
     "hint": "already",
     "hintEn": "already",
     "why": "{{already}} مع {{present perfect}}: {{have already sent}}.",
     "whyEn": "Already takes the present perfect."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences about your work this week: a habit, something in progress, and something just finished.",
     "ar": "اكتب تلات جمل عن شغلك الأسبوع ده: عادة، وحاجة شغالة، وحاجة لسه مخلصها.",
     "model": "I usually start at nine. This week I am training a new colleague. I have just sent two quotations."
    },
    {
     "prompt": "Write how long you have been learning English and what you have finished so far.",
     "ar": "اكتب بقالك قد إيه بتتعلم إنجليزي وإيه اللي خلصته لحد دلوقتي.",
     "model": "I have been learning English for two years, and I have finished three levels."
    }
   ],
   "id": "b2-r1",
   "kind": "revision",
   "part_num": 1,
   "title": {
    "en": "Revision — Part 1",
    "ar": "مراجعة الباب الأول"
   },
   "part": {
    "num": 1,
    "en": "Tenses: the Present",
    "ar": "الأزمنة: الحاضر"
   },
   "titleArHtml": "مراجعة الباب الأول",
   "slug": "r1.html"
  },
  {
   "title": {
    "en": "Past Simple and Past Continuous",
    "ar": "الماضي البسيط والماضي المستمر"
   },
   "rule": {
    "en": "The past simple reports a finished action: [[I called him at nine]]. The past continuous shows an action in progress at a past moment, or sets the scene: [[I was cooking when he called]]. Use [[when]] for the short action that interrupts and [[while]] for the longer one already running.",
    "ar": "الماضي البسيط بيحكي عن حدث خلص: {{I called him at nine}}. والماضي المستمر بيوضح حاجة كانت شغالة في لحظة معينة في الماضي، أو بيرسم الخلفية: {{I was cooking when he called}}. استعمل {{when}} للحدث القصير اللي قطع، و {{while}} للحاجة الطويلة اللي كانت ماشية."
   },
   "why": "المشهد زي مشهد في فيلم: الخلفية اللي كانت ماشية بتاخد الماضي المستمر، والحدث اللي قطعها بياخد الماضي البسيط.",
   "whyEn": "Picture a film shot: the background action runs in the past continuous, and the single event that cuts into it takes the past simple.",
   "mistake": {
    "bad": "I was call you yesterday.",
    "good": "I called you yesterday.",
    "ar": "حدث واحد خلص في الماضي بياخد الماضي البسيط {{called}}. المستمر بيبقى لحاجة كانت شغالة فترة، مش لمكالمة واحدة.",
    "en": "One finished event takes the past simple. The continuous is for something that was running over a period."
   },
   "table": {
    "title": "Which past",
    "titleAr": "أنهي ماضي",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "one finished action",
      "past simple",
      "I called him at nine."
     ],
     [
      "action in progress",
      "past continuous",
      "I was cooking at nine."
     ],
     [
      "short action cuts in",
      "past simple after when",
      "I was cooking when he called."
     ],
     [
      "background",
      "past continuous after while",
      "While I was waiting, it started to rain."
     ]
    ]
   },
   "examples": [
    {
     "en": "I was cooking when he called.",
     "ar": "كنت بطبيخ لما اتصل.",
     "target": "was cooking"
    },
    {
     "en": "While I was waiting, it started to rain.",
     "ar": "وأنا مستني، الدنيا بدأت تمطر.",
     "target": "was waiting"
    },
    {
     "en": "She called me at nine last night.",
     "ar": "هي اتصلت بيّا الساعة تسعة امبارح بالليل.",
     "target": "called"
    },
    {
     "en": "They were playing football at five.",
     "ar": "هم كانوا بيلعبوا كورة الساعة خمسة.",
     "target": "were playing"
    },
    {
     "en": "We were driving home when the car stopped.",
     "ar": "كنا سايقين نروح، والعربية وقفت.",
     "target": "were driving"
    },
    {
     "en": "I didn't see him yesterday.",
     "ar": "أنا مشوفتوش امبارح.",
     "target": "didn't see"
    }
   ],
   "choose": [
    {
     "q": "I ___ dinner when the phone rang.",
     "opts": [
      "cooked",
      "was cooking",
      "am cooking"
     ],
     "a": "was cooking",
     "why": {
      "cooked": "الأكل كان شغال قبل الرنة، فالمستمر هو اللي يوصف الخلفية.",
      "am cooking": "{{am cooking}} مضارع، والجملة كلها في الماضي."
     },
     "whyEn": {
      "cooked": "The cooking was already running when the phone rang, so the continuous.",
      "am cooking": "That is present; the whole sentence is in the past."
     }
    },
    {
     "q": "While she ___ , the lights went out.",
     "opts": [
      "studied",
      "was studying",
      "studies"
     ],
     "a": "was studying",
     "why": {
      "studied": "{{while}} بتوصف حاجة شغالة، فالمستمر.",
      "studies": "{{studies}} مضارع، والحدث اللي بعدها ماضي."
     },
     "whyEn": {
      "studied": "While introduces the action in progress, so the continuous.",
      "studies": "That is present, but the lights went out in the past."
     }
    },
    {
     "q": "He ___ me twice yesterday.",
     "opts": [
      "was calling",
      "called",
      "calls"
     ],
     "a": "called",
     "why": {
      "was calling": "{{twice}} عدد مرات خلص، فالماضي البسيط.",
      "calls": "{{calls}} مضارع، و {{yesterday}} ماضي."
     },
     "whyEn": {
      "was calling": "Twice counts finished events, so the past simple.",
      "calls": "That is present, but yesterday is past."
     }
    },
    {
     "q": "They ___ football when it started to rain.",
     "opts": [
      "played",
      "were playing",
      "play"
     ],
     "a": "were playing",
     "why": {
      "played": "اللعب كان مستمر لما المطر بدأ، فالمستمر.",
      "play": "{{play}} مضارع، والجملة في الماضي."
     },
     "whyEn": {
      "played": "The game was already running when the rain started, so the continuous.",
      "play": "That is present; the sentence is past."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (walk) home when I saw him.",
     "accept": [
      "was walking"
     ],
     "hint": "كنت في وسط الحاجة",
     "hintEn": "I was in the middle of it",
     "why": "المشي كان شغال والحدث قطع → {{was walking}}.",
     "whyEn": "The walk was in progress, so was walking."
    },
    {
     "q": "She ___ (send) the file at nine.",
     "accept": [
      "sent"
     ],
     "hint": "حدث واحد خلص",
     "hintEn": "one finished action",
     "why": "حدث واحد في وقت محدد → {{sent}}.",
     "whyEn": "One finished action at a time takes the past simple."
    },
    {
     "q": "While we ___ (wait), the bus arrived.",
     "accept": [
      "were waiting"
     ],
     "hint": "while",
     "hintEn": "while",
     "why": "{{while}} مع حاجة شغالة → {{were waiting}}.",
     "whyEn": "While takes the action in progress."
    },
    {
     "q": "He ___ (not / answer) the phone yesterday.",
     "accept": [
      "did not answer",
      "didn't answer"
     ],
     "hint": "نفي في الماضي",
     "hintEn": "a past negative",
     "why": "النفي في الماضي بـ{{did not}} + المصدر: {{didn't answer}}.",
     "whyEn": "A past negative is did not plus the base verb."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with when: one action interrupting another.",
     "ar": "اكتب جملة بـ{{when}}: حدث بيقطع حدث.",
     "model": "I was checking the printer when the power went out."
    },
    {
     "prompt": "Write a sentence with while.",
     "ar": "اكتب جملة بـ{{while}}.",
     "model": "While I was talking to the client, my manager called."
    },
    {
     "prompt": "Write two sentences about yesterday: one finished action, one in progress.",
     "ar": "اكتب جملتين عن امبارح: واحدة حدث خلص وواحدة كان شغال.",
     "model": "I finished the design at two. At four I was printing the posters."
    }
   ],
   "id": "b2-05",
   "num": 5,
   "part": {
    "num": 2,
    "en": "Past and Future",
    "ar": "الماضي والمستقبل"
   },
   "titleArHtml": "الماضي البسيط والماضي المستمر",
   "slug": "u05.html"
  },
  {
   "title": {
    "en": "Past Perfect",
    "ar": "الماضي التام"
   },
   "rule": {
    "en": "The past perfect is [[had]] + the past participle. When two actions happened in the past, it marks the one that happened first: [[When I arrived, the meeting had started]]. Use it with before, after, already, never and by the time.",
    "ar": "الماضي التام هو {{had}} + التصريف التالت. لما يكون عندك حدثين في الماضي، هو بيحدد اللي حصل الأول: {{When I arrived, the meeting had started}}. بنستعمله مع {{before}} و {{after}} و {{already}} و {{never}} و {{by the time}}."
   },
   "why": "الإنجليزي محتاج يعرف ترتيب الحدثين، والماضي البسيط لوحده بيسيب الترتيب غامض. {{had}} + التصريف التالت بيقول للسامع: ده حصل قبل التاني.",
   "whyEn": "English needs the order of two past events to be clear. The past simple leaves it open, so had + V3 marks the one that came first.",
   "mistake": {
    "bad": "When I arrived, the meeting started already.",
    "good": "When I arrived, the meeting had already started.",
    "ar": "{{already}} معناها إن الاجتماع بدأ قبل وصولك، فلازم {{had started}}. لو قلت {{started}} يبقى الاجتماع بدأ في نفس لحظة وصولك.",
    "en": "Already means the meeting started before you got there, so it needs had started. With started it sounds like both happened together."
   },
   "table": {
    "title": "Two past events",
    "titleAr": "حدثين في الماضي",
    "head": {
     "a": "Order",
     "aAr": "الترتيب",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "the earlier action",
      "had + V3",
      "The train had left before I arrived."
     ],
     [
      "the later action",
      "past simple",
      "I arrived at nine."
     ],
     [
      "by the time",
      "had + V3",
      "By the time we finished, it had stopped raining."
     ]
    ]
   },
   "examples": [
    {
     "en": "When I arrived, the meeting had started.",
     "ar": "لما وصلت، الاجتماع كان بدأ.",
     "target": "had started"
    },
    {
     "en": "She had finished before I called.",
     "ar": "هي كانت خلصت قبل ما أتصل.",
     "target": "had finished"
    },
    {
     "en": "By the time we got there, the shop had closed.",
     "ar": "لما وصلنا هناك، المحل كان قفل.",
     "target": "had closed"
    },
    {
     "en": "I had never seen the sea before that trip.",
     "ar": "عمري ما شوفت البحر قبل الرحلة دي.",
     "target": "had never seen"
    },
    {
     "en": "He had already left when I phoned.",
     "ar": "هو كان مشي خلاص لما اتصلت.",
     "target": "had already left"
    },
    {
     "en": "After I had sent the email, I remembered the attachment.",
     "ar": "بعد ما بعت الإيميل، افتكرت المرفق.",
     "target": "had sent"
    }
   ],
   "choose": [
    {
     "q": "When I arrived, the film ___.",
     "opts": [
      "started",
      "had started",
      "has started"
     ],
     "a": "had started",
     "why": {
      "started": "الفيلم بدأ قبل وصولك، فلازم {{had started}} يوضح الترتيب.",
      "has started": "{{has started}} بيربط بالمضارع، وإحنا بنحكي عن ماضٍ ماضٍ."
     },
     "whyEn": {
      "started": "The film started before you arrived, so the past perfect shows the order.",
      "has started": "That links to now, but the story is in the past."
     }
    },
    {
     "q": "She ___ the report before the meeting began.",
     "opts": [
      "had finished",
      "finished",
      "has finished"
     ],
     "a": "had finished",
     "why": {
      "finished": "{{before}} بتوضح إن الخلاص قبل الاجتماع، و {{had finished}} بتأكد الترتيب.",
      "has finished": "{{has finished}} بتوصل للمضارع، والاجتماع ماضي."
     },
     "whyEn": {
      "finished": "Before already shows the order, but the past perfect states it clearly.",
      "has finished": "That reaches to now, but the meeting is past."
     }
    },
    {
     "q": "By the time we got there, the shop ___.",
     "opts": [
      "closed",
      "had closed",
      "has closed"
     ],
     "a": "had closed",
     "why": {
      "closed": "{{by the time}} معناها إن القفل حصل قبل وصولكم.",
      "has closed": "{{has closed}} بتوصل لدلوقتي، والكلام عن الماضي."
     },
     "whyEn": {
      "closed": "By the time means the closing happened first, so the past perfect.",
      "has closed": "That reaches now, but this is a past story."
     }
    },
    {
     "q": "I ___ him before that day.",
     "opts": [
      "never met",
      "had never met",
      "have never met"
     ],
     "a": "had never met",
     "why": {
      "never met": "{{before that day}} نقطة في الماضي، فاللي قبلها محتاج {{had never met}}.",
      "have never met": "{{have never met}} بتوصل لحد دلوقتي، والجملة محدودة بـ{{before that day}}."
     },
     "whyEn": {
      "never met": "Before that day is a point in the past, so the earlier experience needs had never met.",
      "have never met": "That reaches now, but the sentence stops at that day."
     }
    }
   ],
   "complete": [
    {
     "q": "The train ___ (leave) before we arrived.",
     "accept": [
      "had left"
     ],
     "hint": "قبل وصولكم",
     "hintEn": "before you arrived",
     "why": "القطر مشي قبل الوصول → {{had left}}.",
     "whyEn": "The train left first, so had left."
    },
    {
     "q": "After I ___ (send) the email, I remembered the attachment.",
     "accept": [
      "had sent"
     ],
     "hint": "بعد ما",
     "hintEn": "after",
     "why": "{{after}} مع الحدث الأول → {{had sent}}.",
     "whyEn": "After with the earlier action takes had sent."
    },
    {
     "q": "By the time she called, I ___ (finish) the work.",
     "accept": [
      "had finished"
     ],
     "hint": "by the time",
     "hintEn": "by the time",
     "why": "{{by the time}} → {{had finished}}.",
     "whyEn": "By the time takes the past perfect."
    },
    {
     "q": "He ___ (not / see) the message before he left.",
     "accept": [
      "had not seen",
      "hadn't seen"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "النفي في الماضي التام: {{hadn't seen}}.",
     "whyEn": "The past perfect negative is hadn't seen."
    }
   ],
   "produce": [
    {
     "prompt": "Write about a time you arrived late and what had already happened.",
     "ar": "اكتب عن مرة وصلت متأخر وإيه اللي كان حصل قبلها.",
     "model": "I arrived at the office at ten, but the client had already left."
    },
    {
     "prompt": "Write a sentence with by the time.",
     "ar": "اكتب جملة بـ{{by the time}}.",
     "model": "By the time I found the file, the meeting had ended."
    },
    {
     "prompt": "Write two sentences, one with before and one with after.",
     "ar": "اكتب جملتين، واحدة بـ{{before}} وواحدة بـ{{after}}.",
     "model": "I had checked the design before I sent it. After I had printed it, I noticed a mistake."
    }
   ],
   "id": "b2-06",
   "num": 6,
   "part": {
    "num": 2,
    "en": "Past and Future",
    "ar": "الماضي والمستقبل"
   },
   "titleArHtml": "الماضي التام",
   "slug": "u06.html"
  },
  {
   "title": {
    "en": "Future Forms",
    "ar": "صيغ المستقبل"
   },
   "rule": {
    "en": "English has four common futures. [[will]] for a decision made now, a promise or a prediction: I'll call you. [[going to]] for a plan already made, or a prediction with evidence in front of you: We are going to move office. The [[present continuous]] for a fixed arrangement with another person: I am meeting the client at ten. The [[present simple]] for timetables: The train leaves at seven.",
    "ar": "في الإنجليزي أربع صيغ للمستقبل. {{will}} لقرار بتاخده دلوقتي، أو وعد، أو توقع: {{I'll call you}}. و {{going to}} لخطة متقررة من قبل، أو توقع فيه دليل قدامك: {{We are going to move office}}. والمضارع المستمر لموعد متفق عليه مع حد تاني: {{I am meeting the client at ten}}. والمضارع البسيط للجداول الثابتة: {{The train leaves at seven}}."
   },
   "why": "كله مستقبل، فالفرق مش في الزمن لكن في نوع النية: قرار لحظي، ولا خطة، ولا موعد متفق عليه، ولا جدول ثابت.",
   "whyEn": "All four are future. What changes is the speaker's intention: a decision made now, a plan, a fixed arrangement, or a timetable that does not depend on anyone.",
   "mistake": {
    "bad": "The train will leave at seven every morning.",
    "good": "The train leaves at seven every morning.",
    "ar": "الجدول الثابت بياخد المضارع البسيط {{leaves}} حتى لو الكلام عن المستقبل. {{will}} بتدخل لما يكون قرار أو وعد.",
    "en": "A timetable takes the present simple, even about tomorrow. Will is for decisions and promises, not for a printed schedule."
   },
   "table": {
    "title": "Four futures",
    "titleAr": "أربع صيغ",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "decision now, promise",
      "will + verb",
      "I'll call you tonight."
     ],
     [
      "plan or evidence",
      "going to + verb",
      "We are going to move office."
     ],
     [
      "fixed arrangement",
      "present continuous",
      "I am meeting the client at ten."
     ],
     [
      "timetable",
      "present simple",
      "The train leaves at seven."
     ]
    ]
   },
   "examples": [
    {
     "en": "I'll call you tonight.",
     "ar": "هكلمك الليلة.",
     "target": "will"
    },
    {
     "en": "We are going to move to a bigger office.",
     "ar": "إحنا هننتقل لمكتب أكبر.",
     "target": "are going to move"
    },
    {
     "en": "I am meeting the client at ten tomorrow.",
     "ar": "أنا مقابل العميل الساعة عشرة بكرة.",
     "target": "am meeting"
    },
    {
     "en": "The train leaves at seven.",
     "ar": "القطر بيقوم الساعة سبعة.",
     "target": "leaves"
    },
    {
     "en": "Look at those clouds. It is going to rain.",
     "ar": "بص على السحاب ده. الدنيا هتمطر.",
     "target": "is going to rain"
    },
    {
     "en": "I'll help you with the bags.",
     "ar": "هساعدك في الشنط.",
     "target": "will"
    }
   ],
   "choose": [
    {
     "q": "The phone is ringing. I ___ it.",
     "opts": [
      "am going to answer",
      "will answer",
      "answer"
     ],
     "a": "will answer",
     "why": {
      "am going to answer": "{{going to}} لخطة متقررة، وإنت قررت في اللحظة دي.",
      "answer": "{{answer}} مضارع بسيط، والقرار لحظي فمحتاج {{will}}."
     },
     "whyEn": {
      "am going to answer": "Going to is for a plan made earlier; you are deciding this second.",
      "answer": "The simple present is for timetables, not a decision made now."
     }
    },
    {
     "q": "We ___ a new printer next month. We ordered it yesterday.",
     "opts": [
      "will buy",
      "are going to buy",
      "buy"
     ],
     "a": "are going to buy",
     "why": {
      "will buy": "{{will}} لقرار لحظي، والطلب اتعمل امبارح فده خطة.",
      "buy": "{{buy}} مضارع بسيط، والجملة عن خطة مش جدول."
     },
     "whyEn": {
      "will buy": "Will is a decision made now; the order was placed yesterday, so it is a plan.",
      "buy": "The simple present is for schedules, not plans."
     }
    },
    {
     "q": "I ___ the client at ten tomorrow. It's in my calendar.",
     "opts": [
      "will meet",
      "am meeting",
      "meet"
     ],
     "a": "am meeting",
     "why": {
      "will meet": "{{will meet}} بتوحي إنك لسه هتقرر، والموعد متفق عليه خلاص.",
      "meet": "{{meet}} جدول ثابت، والموعد شخصي متفق عليه."
     },
     "whyEn": {
      "will meet": "Will suggests it is not settled, but the arrangement is fixed.",
      "meet": "The simple present is for timetables, not a personal appointment."
     }
    },
    {
     "q": "The shop ___ at nine every morning.",
     "opts": [
      "will open",
      "opens",
      "is opening"
     ],
     "a": "opens",
     "why": {
      "will open": "{{every morning}} جدول ثابت، فالمضارع البسيط.",
      "is opening": "{{is opening}} لموعد متفق عليه مرة واحدة، مش لكل يوم."
     },
     "whyEn": {
      "will open": "Every morning is a timetable, so the present simple.",
      "is opening": "That is a one-off arrangement, not a daily schedule."
     }
    }
   ],
   "complete": [
    {
     "q": "Look at the sky. It ___ (rain).",
     "accept": [
      "is going to rain"
     ],
     "hint": "دليل قدامك",
     "hintEn": "evidence in front of you",
     "why": "دليل ظاهر → {{is going to rain}}.",
     "whyEn": "Visible evidence takes going to."
    },
    {
     "q": "I ___ (help) you with that box.",
     "accept": [
      "will help",
      "'ll help"
     ],
     "hint": "قرار دلوقتي",
     "hintEn": "a decision now",
     "why": "قرار في اللحظة → {{will help}}.",
     "whyEn": "A decision made now takes will."
    },
    {
     "q": "We ___ (meet) the supplier on Thursday at eleven. Everything is arranged.",
     "accept": [
      "are meeting"
     ],
     "hint": "موعد متفق عليه",
     "hintEn": "a fixed arrangement",
     "why": "موعد متفق عليه → المضارع المستمر {{are meeting}}.",
     "whyEn": "A fixed arrangement takes the present continuous."
    },
    {
     "q": "The last train ___ (leave) at midnight.",
     "accept": [
      "leaves"
     ],
     "hint": "جدول ثابت",
     "hintEn": "a timetable",
     "why": "جدول ثابت → {{leaves}}.",
     "whyEn": "A timetable takes the present simple."
    }
   ],
   "produce": [
    {
     "prompt": "Write a promise and a plan.",
     "ar": "اكتب وعد وخطة.",
     "model": "I'll send it tonight. I'm going to redesign the catalogue next month."
    },
    {
     "prompt": "Write about a fixed arrangement this week.",
     "ar": "اكتب عن موعد متفق عليه الأسبوع ده.",
     "model": "I am meeting a new client on Wednesday at nine."
    },
    {
     "prompt": "Write a prediction with evidence.",
     "ar": "اكتب توقع فيه دليل قدامك.",
     "model": "The printer is making a strange noise. It is going to break down."
    }
   ],
   "id": "b2-07",
   "num": 7,
   "part": {
    "num": 2,
    "en": "Past and Future",
    "ar": "الماضي والمستقبل"
   },
   "titleArHtml": "صيغ المستقبل",
   "slug": "u07.html"
  },
  {
   "title": {
    "en": "Future Continuous and Future Perfect",
    "ar": "المستقبل المستمر والمستقبل التام"
   },
   "rule": {
    "en": "The future continuous is [[will be]] + -ing: at a future moment something will be in progress (At nine I will be driving to Cairo). The future perfect is [[will have]] + V3: something will be finished before a future point (By Friday I will have sent all the quotations).",
    "ar": "المستقبل المستمر هو {{will be}} + {{-ing}}: في لحظة في المستقبل حاجة هتكون شغالة ({{At nine I will be driving to Cairo}}). والمستقبل التام هو {{will have}} + التصريف التالت: حاجة هتكون خلصت قبل ميعاد في المستقبل ({{By Friday I will have sent all the quotations}})."
   },
   "why": "الاتنين عن المستقبل، لكن واحد بيصوّر لحظة وحاجة شغالة فيها، والتاني بيصوّر ميعاد وحاجة خلصت قبله. {{by}} هي علامة التام، و {{at}} علامة المستمر.",
   "whyEn": "Both look forward, but one photographs a moment with an action running through it, and the other sets a deadline that the action beats. By marks the perfect, at marks the continuous.",
   "mistake": {
    "bad": "By Friday I will send all the quotations.",
    "good": "By Friday I will have sent all the quotations.",
    "ar": "{{by Friday}} ميعاد نهائي، فلازم {{will have sent}} يوضح إن الشغل هيخلص قبل الميعاد. {{will send}} معناها إنك هتبعتهم في الجمعة نفسها.",
    "en": "By Friday is a deadline, so the future perfect shows the work lands before it. Will send suggests you send them on Friday itself."
   },
   "table": {
    "title": "Moment or deadline",
    "titleAr": "لحظة ولا ميعاد",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "in progress at a future moment",
      "will be + -ing",
      "At nine I will be driving."
     ],
     [
      "finished before a future point",
      "will have + V3",
      "By Friday I will have sent them."
     ]
    ]
   },
   "examples": [
    {
     "en": "At nine tomorrow I will be driving to Cairo.",
     "ar": "الساعة تسعة بكرة هكون سايق للقاهرة.",
     "target": "will be driving"
    },
    {
     "en": "By Friday I will have sent all the quotations.",
     "ar": "قبل الجمعة هكون بعت كل عروض السعر.",
     "target": "will have sent"
    },
    {
     "en": "Don't call at eight. We will be having dinner.",
     "ar": "ماتتصلش الساعة تمانية. هنكون بنتعشى.",
     "target": "will be having"
    },
    {
     "en": "By the end of the month she will have finished the course.",
     "ar": "آخر الشهر هتكون خلصت الكورس.",
     "target": "will have finished"
    },
    {
     "en": "This time next week I will be sitting on a beach.",
     "ar": "الوقت ده الأسبوع الجاي هكون قاعد على الشط.",
     "target": "will be sitting"
    },
    {
     "en": "He will have left by the time you arrive.",
     "ar": "هيكون مشي قبل ما توصل.",
     "target": "will have left"
    }
   ],
   "choose": [
    {
     "q": "Don't call me at eight. I ___ dinner.",
     "opts": [
      "will have",
      "will be having",
      "have"
     ],
     "a": "will be having",
     "why": {
      "will have": "{{will have}} + اسم معناها ملكية، و {{will have had}} هي اللي تكون تامة.",
      "have": "{{have}} مضارع، وإحنا بنتكلم عن لحظة في المستقبل."
     },
     "whyEn": {
      "will have": "Will have plus a noun means possession; the perfect needs will have had.",
      "have": "That is present, but the sentence is about eight tonight."
     }
    },
    {
     "q": "By the end of the week I ___ the design.",
     "opts": [
      "will finish",
      "will have finished",
      "finish"
     ],
     "a": "will have finished",
     "why": {
      "will finish": "{{by the end of the week}} ميعاد نهائي، فالمستقبل التام.",
      "finish": "{{finish}} مضارع، والجملة عن ميعاد في المستقبل."
     },
     "whyEn": {
      "will finish": "By the end of the week is a deadline, so the future perfect.",
      "finish": "That is present, but the sentence sets a future deadline."
     }
    },
    {
     "q": "This time tomorrow we ___ to Alexandria.",
     "opts": [
      "will drive",
      "will be driving",
      "drive"
     ],
     "a": "will be driving",
     "why": {
      "will drive": "{{this time tomorrow}} بتصوّر لحظة وحاجة شغالة فيها، فالمستمر.",
      "drive": "{{drive}} مضارع بسيط، ومش بيوصف حاجة شغالة في لحظة."
     },
     "whyEn": {
      "will drive": "This time tomorrow photographs a moment, so the continuous fits.",
      "drive": "The simple present cannot show an action in progress at a moment."
     }
    },
    {
     "q": "She ___ the report by the time you come back.",
     "opts": [
      "will have written",
      "will be writing",
      "writes"
     ],
     "a": "will have written",
     "why": {
      "will be writing": "{{by the time}} ميعاد نهائي، فالتام مش المستمر.",
      "writes": "{{writes}} عادة، والجملة بتتكلم عن حاجة هتخلص قبل ميعاد."
     },
     "whyEn": {
      "will be writing": "By the time is a deadline, so the perfect, not the continuous.",
      "writes": "That is a habit, but this is a deadline in the future."
     }
    }
   ],
   "complete": [
    {
     "q": "At ten tomorrow I ___ (work) on the campaign.",
     "accept": [
      "will be working"
     ],
     "hint": "لحظة في المستقبل",
     "hintEn": "a future moment",
     "why": "لحظة وحاجة شغالة → {{will be working}}.",
     "whyEn": "A moment with an action running takes will be working."
    },
    {
     "q": "By next Monday we ___ (send) all the samples.",
     "accept": [
      "will have sent"
     ],
     "hint": "قبل ميعاد",
     "hintEn": "before a deadline",
     "why": "{{by next Monday}} ميعاد → {{will have sent}}.",
     "whyEn": "By next Monday is a deadline, so will have sent."
    },
    {
     "q": "Don't visit at two. The team ___ (have) lunch.",
     "accept": [
      "will be having"
     ],
     "hint": "لحظة في المستقبل",
     "hintEn": "a future moment",
     "why": "الغدا شغال في اللحظة دي → {{will be having}}.",
     "whyEn": "Lunch is in progress at that moment, so will be having."
    },
    {
     "q": "By 2030 the company ___ (open) ten branches.",
     "accept": [
      "will have opened"
     ],
     "hint": "قبل ٢٠٣٠",
     "hintEn": "before 2030",
     "why": "{{by 2030}} ميعاد نهائي → {{will have opened}}.",
     "whyEn": "By 2030 is a deadline, so will have opened."
    }
   ],
   "produce": [
    {
     "prompt": "Write what you will be doing at nine tomorrow.",
     "ar": "اكتب هتكون بتعمل إيه الساعة تسعة بكرة.",
     "model": "At nine tomorrow I will be answering emails at my desk."
    },
    {
     "prompt": "Write what you will have finished by Friday.",
     "ar": "اكتب إيه اللي هتكون خلصته قبل الجمعة.",
     "model": "By Friday I will have finished the new catalogue."
    },
    {
     "prompt": "Write two sentences about next year: one in progress, one completed.",
     "ar": "اكتب جملتين عن السنة الجاية: واحدة شغالة وواحدة خلصت.",
     "model": "Next year I will be studying for the C1 exam. By December I will have taken it."
    }
   ],
   "id": "b2-08",
   "num": 8,
   "part": {
    "num": 2,
    "en": "Past and Future",
    "ar": "الماضي والمستقبل"
   },
   "titleArHtml": "المستقبل المستمر والمستقبل التام",
   "slug": "u08.html"
  },
  {
   "summary": [
    {
     "en": "The past simple reports a finished action; the past continuous sets the background or an action in progress.",
     "ar": "الماضي البسيط للحدث اللي خلص، والماضي المستمر للخلفية أو للحاجة اللي كانت شغالة."
    },
    {
     "en": "when introduces the short action that interrupts; while introduces the longer one already running.",
     "ar": "{{when}} بتيجي مع الحدث القصير اللي قطع، و {{while}} مع الحاجة الطويلة اللي كانت ماشية."
    },
    {
     "en": "The past perfect is had + V3 and marks the earlier of two past events.",
     "ar": "الماضي التام هو {{had}} + التصريف التالت، وبيحدد الحدث الأسبق من اتنين في الماضي."
    },
    {
     "en": "will is a decision or promise, going to is a plan or evidence, the present continuous is a fixed arrangement, the present simple is a timetable.",
     "ar": "{{will}} لقرار أو وعد، و {{going to}} لخطة أو دليل، والمضارع المستمر لموعد متفق عليه، والمضارع البسيط لجدول ثابت."
    },
    {
     "en": "will be + -ing puts an action in progress at a future moment; will have + V3 finishes it before a future deadline.",
     "ar": "{{will be}} + {{-ing}} لحاجة شغالة في لحظة مستقبلية، و {{will have}} + التصريف التالت لحاجة خلصت قبل ميعاد."
    }
   ],
   "mistake": {
    "bad": "When I arrived, the meeting started already, and by Friday I will send everything.",
    "good": "When I arrived, the meeting had already started, and by Friday I will have sent everything.",
    "ar": "الترتيب في الماضي محتاج {{had started}}، والميعاد في المستقبل محتاج {{will have sent}}.",
    "en": "The past order needs had started, and the future deadline needs will have sent."
   },
   "examples": [
    {
     "en": "I was printing the posters when the power went out.",
     "ar": "كنت بطبع البوسترات لما الكهربا قطعت.",
     "target": "was printing"
    },
    {
     "en": "She called me twice yesterday.",
     "ar": "هي اتصلت بيّا مرتين امبارح.",
     "target": "called"
    },
    {
     "en": "The client had already signed when I arrived.",
     "ar": "العميل كان مضّى خلاص لما وصلت.",
     "target": "had already signed"
    },
    {
     "en": "We are meeting the supplier on Thursday.",
     "ar": "إحنا مقابلين المورد الخميس.",
     "target": "are meeting"
    },
    {
     "en": "At nine I will be driving to Cairo.",
     "ar": "الساعة تسعة هكون سايق للقاهرة.",
     "target": "will be driving"
    },
    {
     "en": "By Sunday I will have finished the catalogue.",
     "ar": "قبل الحد هكون خلصت الكتالوج.",
     "target": "will have finished"
    }
   ],
   "choose": [
    {
     "q": "I ___ the file when the computer crashed.",
     "opts": [
      "saved",
      "was saving",
      "save"
     ],
     "a": "was saving",
     "why": {
      "saved": "الحفظ كان شغال والكمبيوتر وقع، فالمستمر.",
      "save": "{{save}} مضارع، والجملة في الماضي."
     },
     "whyEn": {
      "saved": "The saving was in progress when it crashed, so the continuous.",
      "save": "That is present; the sentence is past."
     }
    },
    {
     "q": "By the time we arrived, the client ___.",
     "opts": [
      "left",
      "had left",
      "has left"
     ],
     "a": "had left",
     "why": {
      "left": "{{by the time}} معناها إنه مشي قبل وصولكم.",
      "has left": "{{has left}} بتوصل لدلوقتي، والكلام عن ماضٍ."
     },
     "whyEn": {
      "left": "By the time means he left first, so the past perfect.",
      "has left": "That reaches now, but the story is past."
     }
    },
    {
     "q": "Look at the queue. We ___ late.",
     "opts": [
      "will be",
      "are going to be",
      "are"
     ],
     "a": "are going to be",
     "why": {
      "will be": "{{will be}} توقع من غير دليل، والطابور دليل قدامك.",
      "are": "{{are}} مضارع، والكلام عن اللي جاي."
     },
     "whyEn": {
      "will be": "That is a bare prediction; the queue is evidence you can see.",
      "are": "That is present, but the sentence looks forward."
     }
    },
    {
     "q": "The meeting ___ at nine according to the agenda.",
     "opts": [
      "will start",
      "starts",
      "is starting"
     ],
     "a": "starts",
     "why": {
      "will start": "الجدول المكتوب بياخد المضارع البسيط.",
      "is starting": "{{is starting}} لموعد متفق عليه بين ناس، مش لجدول."
     },
     "whyEn": {
      "will start": "A written agenda takes the present simple.",
      "is starting": "That is a personal arrangement, not a published schedule."
     }
    },
    {
     "q": "By next month I ___ the course.",
     "opts": [
      "will finish",
      "will have finished",
      "finish"
     ],
     "a": "will have finished",
     "why": {
      "will finish": "{{by next month}} ميعاد نهائي، فالمستقبل التام.",
      "finish": "{{finish}} مضارع، والجملة عن ميعاد جاي."
     },
     "whyEn": {
      "will finish": "By next month is a deadline, so the future perfect.",
      "finish": "That is present, but this is a future deadline."
     }
    }
   ],
   "complete": [
    {
     "q": "While I ___ (prepare) the invoice, the client called.",
     "accept": [
      "was preparing"
     ],
     "hint": "while",
     "hintEn": "while",
     "why": "{{while}} مع حاجة شغالة → {{was preparing}}.",
     "whyEn": "While takes the action in progress."
    },
    {
     "q": "The train ___ (leave) before we reached the station.",
     "accept": [
      "had left"
     ],
     "hint": "قبل وصولكم",
     "hintEn": "before you arrived",
     "why": "الحدث الأسبق → {{had left}}.",
     "whyEn": "The earlier event takes had left."
    },
    {
     "q": "I ___ (send) the file tomorrow morning. I promise.",
     "accept": [
      "will send",
      "'ll send"
     ],
     "hint": "وعد",
     "hintEn": "a promise",
     "why": "وعد → {{will send}}.",
     "whyEn": "A promise takes will."
    },
    {
     "q": "By the end of the day we ___ (answer) every message.",
     "accept": [
      "will have answered"
     ],
     "hint": "قبل آخر اليوم",
     "hintEn": "before the end of the day",
     "why": "ميعاد نهائي → {{will have answered}}.",
     "whyEn": "A deadline takes the future perfect."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences about last week: a finished action, something in progress, and something that had happened before.",
     "ar": "اكتب تلات جمل عن الأسبوع اللي فات: حدث خلص، وحاجة كانت شغالة، وحاجة حصلت قبلها.",
     "model": "I sent the invoice on Monday. I was preparing the catalogue on Tuesday. The client had already paid when I called."
    },
    {
     "prompt": "Write your plans for next week using going to, the present continuous and will.",
     "ar": "اكتب خططك للأسبوع الجاي بـ{{going to}} والمضارع المستمر و {{will}}.",
     "model": "I am going to redesign the price list. I am meeting a client on Tuesday. I will call you when it is ready."
    }
   ],
   "id": "b2-r2",
   "kind": "revision",
   "part_num": 2,
   "title": {
    "en": "Revision — Part 2",
    "ar": "مراجعة الباب الثاني"
   },
   "part": {
    "num": 2,
    "en": "Past and Future",
    "ar": "الماضي والمستقبل"
   },
   "titleArHtml": "مراجعة الباب الثاني",
   "slug": "r2.html"
  },
  {
   "title": {
    "en": "Ability and Possibility",
    "ar": "القدرة والإمكانية"
   },
   "rule": {
    "en": "[[can]] is the present: I can drive. [[could]] is a past ability, and also a polite or uncertain possibility: I could swim at five. For every other tense use [[be able to]]: I will be able to come, I have been able to work. [[managed to]] means something was difficult but you did it: I managed to finish before six.",
    "ar": "{{can}} للحاضر: {{I can drive}}. و {{could}} لقدرة في الماضي، وكمان لاحتمال مهذّب أو غير مؤكد: {{I could swim at five}}. وفي أي زمن تاني استعمل {{be able to}}: {{I will be able to come}} و {{I have been able to work}}. و {{managed to}} معناها حاجة كانت صعبة وعملتها فعلًا: {{I managed to finish before six}}."
   },
   "why": "{{can}} ما بتتصرفش خالص: مفيش {{will can}} ولا {{have can}}. عشان كده لما الجملة تحتاج زمن تاني، الإنجليزي بيبدّلها بـ{{be able to}}.",
   "whyEn": "Can has no future, perfect or infinitive form. When the sentence needs one, English replaces it with be able to.",
   "mistake": {
    "bad": "I will can help you tomorrow.",
    "good": "I will be able to help you tomorrow.",
    "ar": "مفيش {{will can}}. مع {{will}} بنقول {{will be able to}}. ونفس الحكاية مع {{have}} و {{might}}: {{might be able to}}.",
    "en": "There is no will can. With will you say will be able to, and the same with have and might."
   },
   "table": {
    "title": "Which ability",
    "titleAr": "أنهي صيغة للقدرة",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present ability",
      "can",
      "I can drive."
     ],
     [
      "past ability",
      "could",
      "I could swim at five."
     ],
     [
      "other tenses",
      "be able to",
      "I will be able to come."
     ],
     [
      "difficult but done",
      "managed to",
      "I managed to finish before six."
     ]
    ]
   },
   "examples": [
    {
     "en": "I can speak three languages.",
     "ar": "أنا بعرف أتكلم تلات لغات.",
     "target": "can speak"
    },
    {
     "en": "She could read at four.",
     "ar": "هي كانت بتقرأ في سن أربعة.",
     "target": "could read"
    },
    {
     "en": "I will be able to help you tomorrow.",
     "ar": "هقدر أساعدك بكرة.",
     "target": "will be able to"
    },
    {
     "en": "We have been able to work from home.",
     "ar": "إحنا قدرنا نشتغل من البيت.",
     "target": "have been able to"
    },
    {
     "en": "He managed to finish the design before six.",
     "ar": "هو قدر يخلص التصميم قبل ستة.",
     "target": "managed to finish"
    },
    {
     "en": "Could you send me the file?",
     "ar": "ممكن تبعتلي الملف؟",
     "target": "Could"
    }
   ],
   "choose": [
    {
     "q": "I ___ swim when I was five.",
     "opts": [
      "can",
      "could",
      "am able to"
     ],
     "a": "could",
     "why": {
      "can": "{{can}} للحاضر، و {{when I was five}} ماضي.",
      "am able to": "{{am able to}} مضارع، والجملة عن طفولتك."
     },
     "whyEn": {
      "can": "Can is present, but when I was five is past.",
      "am able to": "That is present, but the sentence is about your childhood."
     }
    },
    {
     "q": "Next year I ___ work from home.",
     "opts": [
      "will can",
      "will be able to",
      "can"
     ],
     "a": "will be able to",
     "why": {
      "will can": "مفيش {{will can}} في الإنجليزي.",
      "can": "{{can}} ما بيعبّرش عن المستقبل لوحده."
     },
     "whyEn": {
      "will can": "That form does not exist in English.",
      "can": "Can alone cannot carry a future meaning here."
     }
    },
    {
     "q": "It was difficult, but she ___ finish the report on time.",
     "opts": [
      "managed to",
      "could",
      "can"
     ],
     "a": "managed to",
     "why": {
      "could": "{{could}} بتوصف قدرة عامة، وإحنا بنحكي عن حاجة صعبة نجحت فيها فعلًا.",
      "can": "{{can}} للحاضر، والجملة في الماضي."
     },
     "whyEn": {
      "could": "Could describes general ability, not one difficult success.",
      "can": "That is present, but the sentence is past."
     }
    },
    {
     "q": "___ you open the window, please?",
     "opts": [
      "Can",
      "Are you able",
      "Do you can"
     ],
     "a": "Can",
     "why": {
      "Are you able": "{{Are you able}} محتاجة {{to}} بعدها: {{Are you able to open}}.",
      "Do you can": "مفيش {{do}} مع {{can}}."
     },
     "whyEn": {
      "Are you able": "That needs to: are you able to open.",
      "Do you can": "Can never takes do."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (not / can) come yesterday.",
     "accept": [
      "could not come",
      "couldn't come"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "الماضي من {{can}} هو {{could}}: {{couldn't come}}.",
     "whyEn": "The past of can is could."
    },
    {
     "q": "She ___ (be able to) join the meeting tomorrow.",
     "accept": [
      "will be able to join",
      "will be able to"
     ],
     "hint": "مستقبل",
     "hintEn": "future",
     "why": "مستقبل → {{will be able to join}}.",
     "whyEn": "The future of can is will be able to."
    },
    {
     "q": "He ___ (manage to) finish before the deadline.",
     "accept": [
      "managed to"
     ],
     "hint": "نجح بصعوبة",
     "hintEn": "succeeded with difficulty",
     "why": "نجاح في حاجة صعبة → {{managed to}}.",
     "whyEn": "A difficult success takes managed to."
    },
    {
     "q": "I ___ (can) drive, but I don't have a car.",
     "accept": [
      "can"
     ],
     "hint": "حاضر",
     "hintEn": "present",
     "why": "قدرة دلوقتي → {{can}}.",
     "whyEn": "Present ability takes can."
    }
   ],
   "produce": [
    {
     "prompt": "Write two abilities: one now, one when you were a child.",
     "ar": "اكتب قدرتين: واحدة دلوقتي وواحدة وإنت صغير.",
     "model": "I can use Photoshop well. I could draw when I was a child."
    },
    {
     "prompt": "Write about something difficult you managed to finish.",
     "ar": "اكتب عن حاجة صعبة قدرت تخلصها.",
     "model": "The order was late, but I managed to deliver it on time."
    },
    {
     "prompt": "Write a polite request with could.",
     "ar": "اكتب طلب مهذّب بـ{{could}}.",
     "model": "Could you check the design before I send it?"
    }
   ],
   "id": "b2-09",
   "num": 9,
   "part": {
    "num": 3,
    "en": "Modal Verbs",
    "ar": "الأفعال الناقصة"
   },
   "titleArHtml": "القدرة والإمكانية",
   "slug": "u09.html"
  },
  {
   "title": {
    "en": "Obligation and Advice",
    "ar": "الإلزام والنصيحة"
   },
   "rule": {
    "en": "[[must]] and [[have to]] both express obligation. Must is the speaker's own strong feeling of duty: You must see a doctor. Have to is an outside rule or arrangement: I have to wear a uniform at work. [[should]] and [[ought to]] give advice, not orders: You should check the address. In the past, obligation is [[had to]], because must has no past form.",
    "ar": "{{must}} و {{have to}} الاتنين بيعبّروا عن إلزام. {{must}} جاي من جواك إنت: {{You must see a doctor}}. و {{have to}} جاي من نظام أو حد بره: {{I have to wear a uniform at work}}. و {{should}} و {{ought to}} بيدّوا نصيحة مش أمر: {{You should check the address}}. وفي الماضي الإلزام بيبقى {{had to}}، لأن {{must}} ما ليهاش ماضي."
   },
   "why": "الفرق مش في قوة الكلام لكن في مصدره: {{must}} إحساسك إنت بالواجب، و {{have to}} قاعدة أو ترتيب بره إيدك. و {{should}} نصيحة تسيب لصاحبها حرية.",
   "whyEn": "The difference is where the duty comes from: must is your own sense of what is right, have to is a rule or arrangement outside you, and should only advises.",
   "mistake": {
    "bad": "I musted work late yesterday.",
    "good": "I had to work late yesterday.",
    "ar": "{{must}} ما بتاخدش {{-ed}} ولا ماضي. لو الكلام عن امبارح، استعمل {{had to}}.",
    "en": "Must has no past form and never takes -ed. For yesterday the past of obligation is had to."
   },
   "table": {
    "title": "Where the duty comes from",
    "titleAr": "الإلزام جاي منين",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "strong personal duty",
      "must",
      "You must see a doctor."
     ],
     [
      "outside rule",
      "have to",
      "I have to wear a uniform."
     ],
     [
      "advice",
      "should / ought to",
      "You should check the address."
     ],
     [
      "past obligation",
      "had to",
      "I had to work late."
     ]
    ]
   },
   "examples": [
    {
     "en": "You must see a doctor.",
     "ar": "لازم تشوف دكتور.",
     "target": "must"
    },
    {
     "en": "I have to wear a uniform at work.",
     "ar": "أنا لازم ألبس يونيفورم في الشغل.",
     "target": "have to"
    },
    {
     "en": "You should check the address before you send it.",
     "ar": "الأحسن تتأكد من العنوان قبل ما تبعته.",
     "target": "should"
    },
    {
     "en": "You ought to save a copy of the invoice.",
     "ar": "الأفضل تحفظ نسخة من الفاتورة.",
     "target": "ought to"
    },
    {
     "en": "I had to work late yesterday.",
     "ar": "اضطريت أشتغل لوقت متأخر امبارح.",
     "target": "had to"
    },
    {
     "en": "We must finish this before Friday.",
     "ar": "لازم نخلص ده قبل الجمعة.",
     "target": "must"
    }
   ],
   "choose": [
    {
     "q": "I ___ work late yesterday because the order was late.",
     "opts": [
      "must",
      "had to",
      "should"
     ],
     "a": "had to",
     "why": {
      "must": "{{must}} ما ليهاش صيغة ماضي.",
      "should": "{{should}} نصيحة، والجملة بتحكي عن إلزام حصل."
     },
     "whyEn": {
      "must": "Must has no past form.",
      "should": "Should gives advice, but this was an obligation that happened."
     }
    },
    {
     "q": "You look tired. You ___ take a break.",
     "opts": [
      "must",
      "should",
      "have to"
     ],
     "a": "should",
     "why": {
      "must": "{{must}} أمر قوي، وإحنا بننصح بلطف.",
      "have to": "{{have to}} لقاعدة بره، والنصيحة مش قاعدة."
     },
     "whyEn": {
      "must": "Must is a strong order; this is gentle advice.",
      "have to": "That is an outside rule, but this is only a suggestion."
     }
    },
    {
     "q": "I ___ finish this today. I promised the client.",
     "opts": [
      "have to",
      "should",
      "ought to"
     ],
     "a": "have to",
     "why": {
      "should": "{{should}} نصيحة، والوعد للعميل إلزام.",
      "ought to": "{{ought to}} كمان نصيحة، ومش وعد ملزم."
     },
     "whyEn": {
      "should": "Should is advice; a promise to a client is an obligation.",
      "ought to": "That is also advice, not a promise."
     }
    },
    {
     "q": "You ___ to check the figures twice.",
     "opts": [
      "should",
      "must",
      "ought"
     ],
     "a": "ought",
     "why": {
      "should": "{{should}} ما بتاخدش {{to}} بعدها.",
      "must": "{{must}} كمان ما بتاخدش {{to}}."
     },
     "whyEn": {
      "should": "Should takes no to.",
      "must": "Must takes no to either."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (have to) work last Saturday.",
     "accept": [
      "had to"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "الماضي من {{have to}} هو {{had to}}.",
     "whyEn": "The past of have to is had to."
    },
    {
     "q": "You ___ (should) back up the files every week.",
     "accept": [
      "should"
     ],
     "hint": "نصيحة",
     "hintEn": "advice",
     "why": "نصيحة → {{should}} + المصدر.",
     "whyEn": "Advice takes should plus the base verb."
    },
    {
     "q": "She ___ (have to) finish the report today; it is company policy.",
     "accept": [
      "has to"
     ],
     "hint": "سياسة الشركة",
     "hintEn": "company policy",
     "why": "قاعدة بره + فاعل مفرد → {{has to}}.",
     "whyEn": "An outside rule with a singular subject takes has to."
    },
    {
     "q": "You ___ (ought to) tell the client about the delay.",
     "accept": [
      "ought to"
     ],
     "hint": "ought",
     "hintEn": "ought",
     "why": "{{ought to}} + المصدر: {{ought to tell}}.",
     "whyEn": "Ought always keeps its to."
    }
   ],
   "produce": [
    {
     "prompt": "Write one thing you must do this week and one thing you have to do for work.",
     "ar": "اكتب حاجة لازم تعملها الأسبوع ده وحاجة لازم تعملها في الشغل.",
     "model": "I must call the bank. I have to finish the price list by Thursday."
    },
    {
     "prompt": "Write advice for a new colleague.",
     "ar": "اكتب نصيحة لزميل جديد.",
     "model": "You should save every invoice in the shared folder."
    },
    {
     "prompt": "Write a past obligation.",
     "ar": "اكتب إلزام حصل في الماضي.",
     "model": "I had to reprint the posters because the colours were wrong."
    }
   ],
   "id": "b2-10",
   "num": 10,
   "part": {
    "num": 3,
    "en": "Modal Verbs",
    "ar": "الأفعال الناقصة"
   },
   "titleArHtml": "الإلزام والنصيحة",
   "slug": "u10.html"
  },
  {
   "title": {
    "en": "Prohibition and No Obligation",
    "ar": "المنع وعدم اللزوم"
   },
   "rule": {
    "en": "[[mustn't]] is a prohibition: it is forbidden. [[don't have to]] and [[needn't]] mean it is not necessary: you may do it, but nobody requires it. The difference changes the meaning completely. You mustn't send it means do not send it. You don't have to send it means sending is optional. [[be allowed to]] reports permission from someone else.",
    "ar": "{{mustn't}} معناها ممنوع. و {{don't have to}} و {{needn't}} معناهم مش لازم: تقدر تعملها، بس مفيش حد بيطلبها. والفرق ده بيغير المعنى خالص: {{You mustn't send it}} يعني ممنوع تبعته. {{You don't have to send it}} يعني إرساله اختياري. و {{be allowed to}} معناها مسموح من حد تاني."
   },
   "why": "{{mustn't}} بتقفل الباب، و {{don't have to}} بتسيبه مفتوح ومش إجباري. الغلط بينهم ممكن يخلي حد يفهم إن حاجة ممنوعة وهي مجرد اختيارية.",
   "whyEn": "Mustn't closes the door. Don't have to leaves it open and optional. Mixing them up can tell someone a thing is forbidden when it is only unnecessary.",
   "mistake": {
    "bad": "You don't have to smoke here.",
    "good": "You mustn't smoke here.",
    "ar": "{{don't have to}} معناها «مش لازم»، فالجملة الغلط بتقول إن التدخين اختياري. المنع محتاج {{mustn't}}.",
    "en": "Don't have to means it is optional, so the wrong sentence quietly allows smoking. A prohibition needs mustn't."
   },
   "table": {
    "title": "Forbidden or optional",
    "titleAr": "ممنوع ولا اختياري",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "forbidden",
      "mustn't",
      "You mustn't smoke here."
     ],
     [
      "not necessary",
      "don't have to",
      "You don't have to come early."
     ],
     [
      "not necessary",
      "needn't",
      "You needn't pay now."
     ],
     [
      "permission",
      "be allowed to",
      "We are allowed to work from home."
     ]
    ]
   },
   "examples": [
    {
     "en": "You mustn't smoke in the office.",
     "ar": "ممنوع التدخين في المكتب.",
     "target": "mustn't"
    },
    {
     "en": "You don't have to come early.",
     "ar": "مش لازم تيجي بدري.",
     "target": "don't have to"
    },
    {
     "en": "You needn't pay now.",
     "ar": "مش محتاج تدفع دلوقتي.",
     "target": "needn't"
    },
    {
     "en": "We are allowed to work from home on Fridays.",
     "ar": "مسموح لنا نشتغل من البيت أيام الجمعة.",
     "target": "are allowed to"
    },
    {
     "en": "Passengers mustn't use their phones during take-off.",
     "ar": "ممنوع على المسافرين يستعملوا الموبايل وقت الإقلاع.",
     "target": "mustn't"
    },
    {
     "en": "He doesn't have to wear a suit on Fridays.",
     "ar": "مش لازم يلبس بدلة أيام الجمعة.",
     "target": "doesn't have to"
    }
   ],
   "choose": [
    {
     "q": "You ___ park here. It's a fire exit.",
     "opts": [
      "don't have to",
      "mustn't",
      "needn't"
     ],
     "a": "mustn't",
     "why": {
      "don't have to": "{{don't have to}} معناها اختياري، والوقوف هنا ممنوع.",
      "needn't": "{{needn't}} معناها مش لازم، والجملة منع."
     },
     "whyEn": {
      "don't have to": "That would make parking optional, but it is forbidden.",
      "needn't": "That means unnecessary, but this is a ban."
     }
    },
    {
     "q": "It's a holiday, so we ___ get up early.",
     "opts": [
      "mustn't",
      "don't have to",
      "shouldn't"
     ],
     "a": "don't have to",
     "why": {
      "mustn't": "{{mustn't}} معناها ممنوع، والقيام بدري مش ممنوع.",
      "shouldn't": "{{shouldn't}} نصيحة بعدم العمل، وإحنا بنقول إنه مش مطلوب."
     },
     "whyEn": {
      "mustn't": "That would forbid getting up early, which is not the meaning.",
      "shouldn't": "That advises against it; here it is simply not required."
     }
    },
    {
     "q": "You ___ bring your own laptop; we have computers here.",
     "opts": [
      "mustn't",
      "needn't",
      "aren't allowed to"
     ],
     "a": "needn't",
     "why": {
      "mustn't": "{{mustn't}} منع، واللابتوب مسموح بس مش مطلوب.",
      "aren't allowed to": "{{aren't allowed to}} منع كمان، والمعنى هنا إنه مش لازم."
     },
     "whyEn": {
      "mustn't": "That forbids it, but bringing your own is allowed.",
      "aren't allowed to": "That is a ban too, while the meaning is not necessary."
     }
    },
    {
     "q": "Visitors ___ enter the workshop without a badge.",
     "opts": [
      "don't have to",
      "aren't allowed to",
      "needn't"
     ],
     "a": "aren't allowed to",
     "why": {
      "don't have to": "{{don't have to}} اختياري، والجملة منع واضح.",
      "needn't": "{{needn't}} مش لازم، والدخول من غير بادج ممنوع."
     },
     "whyEn": {
      "don't have to": "That would make it optional, but it is forbidden.",
      "needn't": "That means unnecessary, but the rule is a ban."
     }
    }
   ],
   "complete": [
    {
     "q": "You ___ (must not) touch the machine while it is running.",
     "accept": [
      "must not",
      "mustn't"
     ],
     "hint": "ممنوع",
     "hintEn": "forbidden",
     "why": "منع → {{mustn't}}.",
     "whyEn": "A ban takes mustn't."
    },
    {
     "q": "You ___ (not / have to) book a table; there is always space.",
     "accept": [
      "don't have to",
      "do not have to"
     ],
     "hint": "مش لازم",
     "hintEn": "not necessary",
     "why": "مش لازم → {{don't have to}}.",
     "whyEn": "Not necessary takes don't have to."
    },
    {
     "q": "We ___ (be allowed to) use the car park.",
     "accept": [
      "are allowed to"
     ],
     "hint": "مسموح",
     "hintEn": "permitted",
     "why": "مسموح → {{are allowed to}} + المصدر.",
     "whyEn": "Permission takes are allowed to plus the verb."
    },
    {
     "q": "She ___ (need not) send the file again.",
     "accept": [
      "needn't",
      "need not"
     ],
     "hint": "مش محتاج",
     "hintEn": "not necessary",
     "why": "مش محتاج → {{needn't}} + المصدر.",
     "whyEn": "Needn't plus the base verb means it is not necessary."
    }
   ],
   "produce": [
    {
     "prompt": "Write two rules for your workplace: one prohibition, one thing that is optional.",
     "ar": "اكتب قاعدتين لشغلك: واحدة منع وواحدة اختيارية.",
     "model": "You mustn't use the printer for personal pages. You don't have to wear a tie."
    },
    {
     "prompt": "Write what you are allowed to do at work.",
     "ar": "اكتب إيه المسموح ليك في الشغل.",
     "model": "We are allowed to work from home twice a week."
    },
    {
     "prompt": "Write a sentence with needn't.",
     "ar": "اكتب جملة بـ{{needn't}}.",
     "model": "You needn't call me tonight; a message is enough."
    }
   ],
   "id": "b2-11",
   "num": 11,
   "part": {
    "num": 3,
    "en": "Modal Verbs",
    "ar": "الأفعال الناقصة"
   },
   "titleArHtml": "المنع وعدم اللزوم",
   "slug": "u11.html"
  },
  {
   "title": {
    "en": "Deduction and Speculation",
    "ar": "الاستنتاج والتخمين"
   },
   "rule": {
    "en": "For deductions, [[must]] means you are almost sure: The lights are off, so she must be out. [[might]] or [[may]] means it is possible: She might be in a meeting. [[can't]] means it is impossible: He can't be at home, I just saw him. For the past, add [[have]] + V3: she must have left, he might have forgotten, they can't have seen it.",
    "ar": "في الاستنتاج، {{must}} معناها إنك شبه متأكد: {{The lights are off, so she must be out}}. و {{might}} أو {{may}} معناها ممكن: {{She might be in a meeting}}. و {{can't}} معناها مستحيل: {{He can't be at home, I just saw him}}. وللماضي بنضيف {{have}} + التصريف التالت: {{she must have left}} و {{he might have forgotten}} و {{they can't have seen it}}."
   },
   "why": "{{must}} في الدرس ده مش إلزام، ده استنتاج قوي من دليل. والنفي بتاعه مش {{mustn't}}، لأن {{mustn't}} معناها ممنوع، لكن {{can't}} هي اللي معناها «مستحيل يكون».",
   "whyEn": "Here must is not obligation, it is a strong conclusion from evidence. Its negative is not mustn't, which forbids, but can't, which means impossible.",
   "mistake": {
    "bad": "He mustn't be at home, I just saw him.",
    "good": "He can't be at home, I just saw him.",
    "ar": "{{mustn't}} معناها ممنوع، مش «مستحيل». الاستنتاج المستحيل بياخد {{can't}}.",
    "en": "Mustn't forbids something. An impossible conclusion takes can't."
   },
   "table": {
    "title": "How sure you are",
    "titleAr": "إنت متأكد قد إيه",
    "head": {
     "a": "Certainty",
     "aAr": "درجة التأكد",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "almost sure",
      "must",
      "She must be out."
     ],
     [
      "possible",
      "might / may",
      "She might be late."
     ],
     [
      "impossible",
      "can't",
      "He can't be at home."
     ],
     [
      "past deduction",
      "must / might / can't + have + V3",
      "She must have left."
     ]
    ]
   },
   "examples": [
    {
     "en": "The lights are off, so she must be out.",
     "ar": "النور مقطوع، يبقى هي أكيد بره.",
     "target": "must be"
    },
    {
     "en": "She might be in a meeting.",
     "ar": "يمكن تكون في اجتماع.",
     "target": "might be"
    },
    {
     "en": "He can't be at home, I just saw him.",
     "ar": "مستحيل يكون في البيت، أنا لسه شايفه.",
     "target": "can't be"
    },
    {
     "en": "She must have left already.",
     "ar": "أكيد هي مشيت خلاص.",
     "target": "must have left"
    },
    {
     "en": "They might have forgotten the meeting.",
     "ar": "يمكن يكونوا نسوا الاجتماع.",
     "target": "might have forgotten"
    },
    {
     "en": "He can't have seen the message yet.",
     "ar": "مستحيل يكون شاف الرسالة لسه.",
     "target": "can't have seen"
    }
   ],
   "choose": [
    {
     "q": "The office is dark. Everyone ___ gone home.",
     "opts": [
      "must have",
      "might have",
      "can't have"
     ],
     "a": "must have",
     "why": {
      "might have": "الظلام دليل قوي، فـ{{must have}} أنسب من الاحتمال.",
      "can't have": "{{can't have}} معناها مستحيل، والظلام بيأكد إنهم مشيوا."
     },
     "whyEn": {
      "might have": "The dark office is strong evidence, so must have fits better than a possibility.",
      "can't have": "That means impossible, but the evidence points the other way."
     }
    },
    {
     "q": "He ___ be at home; I just saw him in the street.",
     "opts": [
      "mustn't",
      "can't",
      "might not"
     ],
     "a": "can't",
     "why": {
      "mustn't": "{{mustn't}} معناها ممنوع، مش مستحيل.",
      "might not": "{{might not}} احتمال ضعيف، وإنت شايفه بعينك في الشارع."
     },
     "whyEn": {
      "mustn't": "That forbids, it does not mean impossible.",
      "might not": "That is only a weak possibility, but you saw him yourself."
     }
    },
    {
     "q": "She isn't answering. She ___ be in a meeting.",
     "opts": [
      "must",
      "might",
      "can't"
     ],
     "a": "might",
     "why": {
      "must": "{{must}} تأكيد قوي، ومفيش دليل كافي.",
      "can't": "{{can't}} مستحيل، وده احتمال معقول جدًا."
     },
     "whyEn": {
      "must": "That claims near certainty without evidence.",
      "can't": "That says impossible, but a meeting is very likely."
     }
    },
    {
     "q": "You ___ have seen him; he left an hour ago.",
     "opts": [
      "must",
      "can't",
      "might"
     ],
     "a": "can't",
     "why": {
      "must": "{{must have seen}} معناها إنك شوفته أكيد، والجملة بتقول العكس.",
      "might": "{{might have seen}} احتمال، والجملة بتنفي المشاهدة."
     },
     "whyEn": {
      "must": "That would mean you certainly saw him, which contradicts the sentence.",
      "might": "That allows it, but the sentence denies it."
     }
    }
   ],
   "complete": [
    {
     "q": "The car is not here. He ___ (must / leave) already.",
     "accept": [
      "must have left"
     ],
     "hint": "استنتاج قوي في الماضي",
     "hintEn": "a strong past deduction",
     "why": "دليل + ماضي → {{must have left}}.",
     "whyEn": "Evidence about the past takes must have left."
    },
    {
     "q": "She ___ (might / forget) the appointment.",
     "accept": [
      "might have forgotten"
     ],
     "hint": "احتمال في الماضي",
     "hintEn": "a past possibility",
     "why": "احتمال في الماضي → {{might have forgotten}}.",
     "whyEn": "A past possibility takes might have forgotten."
    },
    {
     "q": "They ___ (can't / finish) the work so fast.",
     "accept": [
      "can't have finished",
      "cannot have finished"
     ],
     "hint": "مستحيل",
     "hintEn": "impossible",
     "why": "مستحيل في الماضي → {{can't have finished}}.",
     "whyEn": "An impossible past action takes can't have finished."
    },
    {
     "q": "The lights are on. Someone ___ (must / be) at home.",
     "accept": [
      "must be"
     ],
     "hint": "استنتاج قوي",
     "hintEn": "a strong deduction",
     "why": "دليل حاضر → {{must be}}.",
     "whyEn": "Present evidence takes must be."
    }
   ],
   "produce": [
    {
     "prompt": "Write a deduction about someone who is not answering the phone.",
     "ar": "اكتب استنتاج عن حد مش بيرد على التليفون.",
     "model": "He must be driving; he never answers in the car."
    },
    {
     "prompt": "Write a past deduction with must have.",
     "ar": "اكتب استنتاج في الماضي بـ{{must have}}.",
     "model": "The file is missing, so someone must have deleted it."
    },
    {
     "prompt": "Write a sentence with can't be.",
     "ar": "اكتب جملة بـ{{can't be}}.",
     "model": "She can't be at the office; it is closed today."
    }
   ],
   "id": "b2-12",
   "num": 12,
   "part": {
    "num": 3,
    "en": "Modal Verbs",
    "ar": "الأفعال الناقصة"
   },
   "titleArHtml": "الاستنتاج والتخمين",
   "slug": "u12.html"
  },
  {
   "summary": [
    {
     "en": "can is present ability, could is past ability, be able to covers the other tenses, and managed to reports a difficult success.",
     "ar": "{{can}} للقدرة في الحاضر، و {{could}} للماضي، و {{be able to}} لباقي الأزمنة، و {{managed to}} لنجاح صعب."
    },
    {
     "en": "must is your own sense of duty and have to is an outside rule; the past of both is had to.",
     "ar": "{{must}} إحساسك إنت بالواجب، و {{have to}} قاعدة بره، وماضي الاتنين {{had to}}."
    },
    {
     "en": "should and ought to give advice, and ought always keeps its to.",
     "ar": "{{should}} و {{ought to}} نصيحة، و {{ought}} ما بتسيبهاش {{to}}."
    },
    {
     "en": "mustn't forbids; don't have to and needn't say it is not necessary.",
     "ar": "{{mustn't}} منع، و {{don't have to}} و {{needn't}} معناهم مش لازم."
    },
    {
     "en": "For deduction: must is almost sure, might is possible, can't is impossible, and the past adds have + V3.",
     "ar": "في الاستنتاج: {{must}} شبه متأكد، و {{might}} ممكن، و {{can't}} مستحيل، والماضي بيضيف {{have}} + التصريف التالت."
    }
   ],
   "mistake": {
    "bad": "You don't have to smoke here, and he mustn't be at home because I just saw him.",
    "good": "You mustn't smoke here, and he can't be at home because I just saw him.",
    "ar": "المنع محتاج {{mustn't}}، والاستنتاج المستحيل محتاج {{can't}}. الاتنين بيقعوا في نفس الغلطة: استعمال {{don't have to}} و {{mustn't}} في غير مكانهم.",
    "en": "A ban needs mustn't and an impossible conclusion needs can't. Both errors come from using the wrong negative."
   },
   "examples": [
    {
     "en": "She could read before she started school.",
     "ar": "هي كانت بتقرأ قبل ما تدخل المدرسة.",
     "target": "could read"
    },
    {
     "en": "I will be able to join the call at four.",
     "ar": "هقدر أشارك في المكالمة الساعة أربعة.",
     "target": "will be able to"
    },
    {
     "en": "We have to send the samples today.",
     "ar": "لازم نبعت العينات النهاردة.",
     "target": "have to"
    },
    {
     "en": "You mustn't leave the machine running.",
     "ar": "ممنوع تسيب الماكينة شغالة.",
     "target": "mustn't"
    },
    {
     "en": "They might have changed the address.",
     "ar": "يمكن يكونوا غيروا العنوان.",
     "target": "might have changed"
    },
    {
     "en": "You should ask before you print two hundred copies.",
     "ar": "الأحسن تسأل قبل ما تطبع ميتين نسخة.",
     "target": "should"
    }
   ],
   "choose": [
    {
     "q": "I ___ use the design software, but I am still learning.",
     "opts": [
      "can",
      "could",
      "must"
     ],
     "a": "can",
     "why": {
      "could": "{{could}} قدرة في الماضي، وإنت بتتكلم عن حالك دلوقتي.",
      "must": "{{must}} إلزام، مش قدرة."
     },
     "whyEn": {
      "could": "That is past ability, but you mean now.",
      "must": "That is obligation, not ability."
     }
    },
    {
     "q": "You ___ touch the wet ink; it will smear.",
     "opts": [
      "don't have to",
      "mustn't",
      "needn't"
     ],
     "a": "mustn't",
     "why": {
      "don't have to": "{{don't have to}} اختياري، واللمس بيبوّظ الشغل فمنع.",
      "needn't": "{{needn't}} مش لازم، والجملة بتمنع."
     },
     "whyEn": {
      "don't have to": "That makes it optional, but touching ruins the print.",
      "needn't": "That means unnecessary, but this is a ban."
     }
    },
    {
     "q": "The invoice is not in the folder. Someone ___ moved it.",
     "opts": [
      "must have",
      "can't have",
      "should have"
     ],
     "a": "must have",
     "why": {
      "can't have": "{{can't have}} مستحيل، والاختفاء بيأكد إن حد نقلها.",
      "should have": "{{should have}} لوم على حاجة ما حصلتش، والمعنى هنا استنتاج."
     },
     "whyEn": {
      "can't have": "That means impossible, but the evidence says it happened.",
      "should have": "That criticises a past action, not a deduction."
     }
    },
    {
     "q": "You ___ to tell the manager before you change the price.",
     "opts": [
      "ought",
      "should",
      "must"
     ],
     "a": "ought",
     "why": {
      "should": "{{should}} ما بتاخدش {{to}}.",
      "must": "{{must}} كمان ما بتاخدش {{to}}."
     },
     "whyEn": {
      "should": "Should takes no to.",
      "must": "Must takes no to either."
     }
    },
    {
     "q": "We ___ work on Saturday; the office is closed.",
     "opts": [
      "mustn't",
      "don't have to",
      "can't"
     ],
     "a": "don't have to",
     "why": {
      "mustn't": "{{mustn't}} منع من حد، وهنا السبب إن المكان مقفول فمفيش شغل.",
      "can't": "{{can't}} معناها مش قادر، والمعنى هنا مش مطلوب."
     },
     "whyEn": {
      "mustn't": "That would forbid it by rule, but the office is simply closed.",
      "can't": "That means unable; here it is simply not required."
     }
    }
   ],
   "complete": [
    {
     "q": "She ___ (be able to) drive since 2020.",
     "accept": [
      "has been able to"
     ],
     "hint": "since",
     "hintEn": "since",
     "why": "{{since}} مع {{be able to}} → {{has been able to}}.",
     "whyEn": "Since with ability takes has been able to."
    },
    {
     "q": "You ___ (not / have to) print it; a PDF is enough.",
     "accept": [
      "don't have to",
      "do not have to"
     ],
     "hint": "مش لازم",
     "hintEn": "not necessary",
     "why": "مش لازم → {{don't have to}}.",
     "whyEn": "Not necessary takes don't have to."
    },
    {
     "q": "The lights are off, so they ___ (must / leave).",
     "accept": [
      "must have left"
     ],
     "hint": "استنتاج في الماضي",
     "hintEn": "a past deduction",
     "why": "دليل + ماضي → {{must have left}}.",
     "whyEn": "Evidence about the past takes must have left."
    },
    {
     "q": "I ___ (have to) reprint the posters because the colour was wrong.",
     "accept": [
      "had to"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "إلزام في الماضي → {{had to}}.",
     "whyEn": "Past obligation takes had to."
    }
   ],
   "produce": [
    {
     "prompt": "Write two workplace rules: one prohibition, one thing that is not necessary.",
     "ar": "اكتب قاعدتين في الشغل: واحدة منع وواحدة مش لازم.",
     "model": "You mustn't use the cutter without gloves. You don't have to print the invoice; a PDF is fine."
    },
    {
     "prompt": "Write what you can do now, what you could do as a child, and something you managed to finish.",
     "ar": "اكتب إيه اللي تقدر تعمله دلوقتي، وإيه اللي كنت بتعمله وإنت صغير، وحاجة صعبة خلصتها.",
     "model": "I can run a print job alone. I could draw when I was a child. I managed to fix the printer without help."
    }
   ],
   "id": "b2-r3",
   "kind": "revision",
   "part_num": 3,
   "title": {
    "en": "Revision — Part 3",
    "ar": "مراجعة الباب الثالث"
   },
   "part": {
    "num": 3,
    "en": "Modal Verbs",
    "ar": "الأفعال الناقصة"
   },
   "titleArHtml": "مراجعة الباب الثالث",
   "slug": "r3.html"
  },
  {
   "title": {
    "en": "Zero and First Conditional",
    "ar": "الشرط الصفري والأول"
   },
   "rule": {
    "en": "The zero conditional states what always happens: [[If you press this button, the machine stops]]. Both halves take the present simple. The first conditional states a real possibility in the future: [[If we finish early, we will deliver today]]. The if-clause takes the present simple, never will, and the other half takes will.",
    "ar": "الشرط الصفري بيقول اللي بيحصل دايمًا: {{If you press this button, the machine stops}}. الجزءين بياخدوا المضارع البسيط. والشرط الأول بيقول احتمال حقيقي في المستقبل: {{If we finish early, we will deliver today}}. جزء {{if}} بياخد المضارع البسيط ومش بياخد {{will}} أبدًا، والجزء التاني بياخد {{will}}."
   },
   "why": "القاعدة الذهبية: {{if}} + مضارع، والنتيجة {{will}} لو الكلام عن المستقبل. {{will}} بعد {{if}} غلط دايمًا في الحالة دي.",
   "whyEn": "The rule is simple: if takes the present, and the result takes will when the sentence looks forward. Will after if is wrong here.",
   "mistake": {
    "bad": "If it will rain, we will stay at home.",
    "good": "If it rains, we will stay at home.",
    "ar": "بعد {{if}} بنشيل {{will}} ونسيب المضارع البسيط {{rains}}. {{will}} بتيجي في الجزء التاني بس.",
    "en": "Drop will after if and keep the present simple. Will belongs in the other half."
   },
   "table": {
    "title": "Which conditional",
    "titleAr": "أنهي شرط",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "always true",
      "if + present, present",
      "If you press this, it stops."
     ],
     [
      "real future possibility",
      "if + present, will + verb",
      "If we finish early, we will deliver today."
     ],
     [
      "instruction",
      "if + present, imperative",
      "If you need help, call me."
     ]
    ]
   },
   "examples": [
    {
     "en": "If you press this button, the machine stops.",
     "ar": "لو دوست على الزرار ده، الماكينة تقف.",
     "target": "stops"
    },
    {
     "en": "If we finish early, we will deliver today.",
     "ar": "لو خلصنا بدري، هنسلّم النهاردة.",
     "target": "will deliver"
    },
    {
     "en": "If it rains, we will work inside.",
     "ar": "لو الدنيا مطرت، هنشتغل جوه.",
     "target": "rains"
    },
    {
     "en": "If you need help, call me.",
     "ar": "لو محتاج مساعدة، كلمني.",
     "target": "call"
    },
    {
     "en": "Water boils if you heat it to 100 degrees.",
     "ar": "المية بتغلي لو سخّنتها لمية درجة.",
     "target": "boils"
    },
    {
     "en": "I will send the file if I get the data.",
     "ar": "هبعت الملف لو جبت البيانات.",
     "target": "will send"
    }
   ],
   "choose": [
    {
     "q": "If it ___ tomorrow, we will cancel the installation.",
     "opts": [
      "will rain",
      "rains",
      "rained"
     ],
     "a": "rains",
     "why": {
      "will rain": "مفيش {{will}} بعد {{if}} في الشرط الأول.",
      "rained": "{{rained}} ماضي، والكلام عن بكرة."
     },
     "whyEn": {
      "will rain": "Will cannot follow if in the first conditional.",
      "rained": "That is past, but the sentence is about tomorrow."
     }
    },
    {
     "q": "If you heat ice, it ___.",
     "opts": [
      "will melt",
      "melts",
      "melted"
     ],
     "a": "melts",
     "why": {
      "will melt": "حقيقة علمية دايمة، فالشرط الصفري بياخد المضارع في الجزءين.",
      "melted": "{{melted}} ماضي، والحقيقة دايمة."
     },
     "whyEn": {
      "will melt": "A permanent truth takes the present in both halves.",
      "melted": "That is past, but the fact is always true."
     }
    },
    {
     "q": "If I ___ the file, I will send it tonight.",
     "opts": [
      "will receive",
      "receive",
      "received"
     ],
     "a": "receive",
     "why": {
      "will receive": "بعد {{if}} مضارع بسيط، مش {{will}}.",
      "received": "{{received}} ماضي، والوعد عن الليلة."
     },
     "whyEn": {
      "will receive": "If takes the present simple here.",
      "received": "That is past, but the promise is about tonight."
     }
    },
    {
     "q": "If the client calls, ___ him I will ring back.",
     "opts": [
      "tell",
      "you will tell",
      "telling"
     ],
     "a": "tell",
     "why": {
      "you will tell": "الجزء التاني هنا أمر، فبياخد المصدر من غير فاعل.",
      "telling": "{{telling}} مش فعل أمر."
     },
     "whyEn": {
      "you will tell": "The second half is an instruction, so it takes the base verb.",
      "telling": "That is not an imperative form."
     }
    }
   ],
   "complete": [
    {
     "q": "If you ___ (mix) blue and yellow, you get green.",
     "accept": [
      "mix"
     ],
     "hint": "حقيقة عامة",
     "hintEn": "a general truth",
     "why": "حقيقة دايمة → مضارع في الجزءين: {{mix}}.",
     "whyEn": "A permanent truth takes the present in both halves."
    },
    {
     "q": "If we ___ (not / hurry), we will miss the deadline.",
     "accept": [
      "don't hurry",
      "do not hurry"
     ],
     "hint": "احتمال حقيقي",
     "hintEn": "a real possibility",
     "why": "النفي بعد {{if}} بـ{{don't}} + المصدر.",
     "whyEn": "The negative after if is don't plus the base verb."
    },
    {
     "q": "I ___ (call) you if I need help.",
     "accept": [
      "will call",
      "'ll call"
     ],
     "hint": "الجزء التاني",
     "hintEn": "the result half",
     "why": "النتيجة المستقبلية → {{will call}}.",
     "whyEn": "The future result takes will call."
    },
    {
     "q": "If the printer ___ (break) again, we will buy a new one.",
     "accept": [
      "breaks"
     ],
     "hint": "if + مضارع",
     "hintEn": "if + present",
     "why": "{{if}} + مضارع، والفاعل مفرد → {{breaks}}.",
     "whyEn": "If plus the present, and the subject is singular, so breaks."
    }
   ],
   "produce": [
    {
     "prompt": "Write a general truth with if.",
     "ar": "اكتب حقيقة عامة بـ{{if}}.",
     "model": "If you print on glossy paper, the ink takes longer to dry."
    },
    {
     "prompt": "Write a real plan with if.",
     "ar": "اكتب خطة حقيقية بـ{{if}}.",
     "model": "If the client approves the design, we will print on Thursday."
    },
    {
     "prompt": "Write an instruction with if.",
     "ar": "اكتب تعليمة بـ{{if}}.",
     "model": "If the machine stops, press the green button."
    }
   ],
   "id": "b2-13",
   "num": 13,
   "part": {
    "num": 4,
    "en": "Conditionals and Unreal Situations",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "الشرط الصفري والأول",
   "slug": "u13.html"
  },
  {
   "title": {
    "en": "Second Conditional",
    "ar": "الشرط الثاني"
   },
   "rule": {
    "en": "The second conditional describes an unreal or unlikely present or future: [[If I had more time, I would learn Photoshop properly]]. The if-clause takes the past simple and the result takes [[would]] + verb. Careful English uses [[were]] for every subject: If I were you, I would ask.",
    "ar": "الشرط الثاني بيوصف حاجة غير حقيقية أو بعيدة الاحتمال في الحاضر أو المستقبل: {{If I had more time, I would learn Photoshop properly}}. جزء {{if}} بياخد الماضي البسيط، والنتيجة بتاخد {{would}} + المصدر. وفي الإنجليزي المضبوط بنستخدم {{were}} مع كل الضمائر: {{If I were you, I would ask}}."
   },
   "why": "الماضي هنا مش ماضي حقيقي، ده مسافة بينك وبين الواقع. إنت بتقول حاجة مش موجودة دلوقتي وبتتخيل نتيجتها، عشان كده بنبعد الفعل خطوة للماضي.",
   "whyEn": "The past form here is not about time, it is distance from reality. You describe something that is not true now and imagine its result, so the verb steps back one tense.",
   "mistake": {
    "bad": "If I would have time, I would help you.",
    "good": "If I had time, I would help you.",
    "ar": "{{would}} بتدخل في النتيجة بس، مش في جزء {{if}}. جزء {{if}} بياخد الماضي البسيط {{had}}.",
    "en": "Would belongs in the result only. The if-clause takes the past simple, had."
   },
   "table": {
    "title": "Unreal present",
    "titleAr": "حاضر غير حقيقي",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "unreal present",
      "if + past simple, would + verb",
      "If I had time, I would help."
     ],
     [
      "advice",
      "If I were you, I would...",
      "If I were you, I would ask."
     ],
     [
      "unlikely future",
      "if + past simple, would + verb",
      "If I won the prize, I would travel."
     ]
    ]
   },
   "examples": [
    {
     "en": "If I had more time, I would learn Photoshop properly.",
     "ar": "لو كان عندي وقت أكتر، كنت اتعلمت فوتوشوب كويس.",
     "target": "had"
    },
    {
     "en": "If I were you, I would ask for a higher price.",
     "ar": "لو كنت مكانك، كنت طلبت سعر أعلى.",
     "target": "were"
    },
    {
     "en": "If we had a bigger machine, we could take this order.",
     "ar": "لو كان عندنا ماكينة أكبر، كنا قدرنا ناخد الطلب ده.",
     "target": "had"
    },
    {
     "en": "What would you do if you lost your job?",
     "ar": "كنت هتعمل إيه لو خسرت شغلك؟",
     "target": "would you do"
    },
    {
     "en": "She would travel more if she had the money.",
     "ar": "هي كانت هتسافر أكتر لو كان معاها فلوس.",
     "target": "would travel"
    },
    {
     "en": "If I knew his number, I would call him.",
     "ar": "لو كنت أعرف رقمه، كنت كلمته.",
     "target": "knew"
    }
   ],
   "choose": [
    {
     "q": "If I ___ more time, I would take the course.",
     "opts": [
      "have",
      "had",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "{{have}} حاضر حقيقي، والنتيجة {{would}} بتطلب ماضي في جزء {{if}}.",
      "will have": "مفيش {{will}} في جزء {{if}}."
     },
     "whyEn": {
      "have": "That is a real present, but would in the result needs the past in the if-clause.",
      "will have": "Will cannot sit in the if-clause."
     }
    },
    {
     "q": "If I ___ you, I would check the price again.",
     "opts": [
      "am",
      "was",
      "were"
     ],
     "a": "were",
     "why": {
      "am": "{{am}} حاضر، والجملة افتراضية.",
      "was": "{{was}} مقبولة في الكلام العادي، لكن {{were}} هي الصيغة المضبوطة مع {{I}}."
     },
     "whyEn": {
      "am": "That is real present, but the sentence is imaginary.",
      "was": "That is heard in speech, but were is the careful form with I."
     }
    },
    {
     "q": "What ___ if you had a free month?",
     "opts": [
      "will you do",
      "would you do",
      "do you do"
     ],
     "a": "would you do",
     "why": {
      "will you do": "{{will}} لاحتمال حقيقي، والجملة افتراضية.",
      "do you do": "{{do you do}} حاضر عادي، والجملة عن حاجة متخيلة."
     },
     "whyEn": {
      "will you do": "That is a real future, but this is imaginary.",
      "do you do": "That is plain present, but the situation is unreal."
     }
    },
    {
     "q": "We could deliver faster if we ___ a second van.",
     "opts": [
      "have",
      "had",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "{{could}} هنا افتراضية، فمحتاجة ماضي في جزء {{if}}.",
      "will have": "مفيش {{will}} بعد {{if}}."
     },
     "whyEn": {
      "have": "Could here is imaginary, so the if-clause needs the past.",
      "will have": "Will cannot follow if."
     }
    }
   ],
   "complete": [
    {
     "q": "If I ___ (know) the answer, I would tell you.",
     "accept": [
      "knew"
     ],
     "hint": "افتراض",
     "hintEn": "an unreal situation",
     "why": "افتراض في الحاضر → ماضي بسيط {{knew}}.",
     "whyEn": "An unreal present takes the past simple."
    },
    {
     "q": "She would accept the offer if they ___ (pay) more.",
     "accept": [
      "paid"
     ],
     "hint": "if + ماضي",
     "hintEn": "if + past",
     "why": "{{if}} + ماضي → {{paid}}.",
     "whyEn": "The if-clause takes the past simple."
    },
    {
     "q": "If I were you, I ___ (not / sign) that contract.",
     "accept": [
      "would not sign",
      "wouldn't sign"
     ],
     "hint": "نصيحة",
     "hintEn": "advice",
     "why": "النتيجة في النصيحة → {{wouldn't sign}}.",
     "whyEn": "The result takes would not sign."
    },
    {
     "q": "What ___ you ___ (do) if you won the prize?",
     "accept": [
      "would do"
     ],
     "hint": "سؤال افتراضي",
     "hintEn": "an unreal question",
     "why": "السؤال الافتراضي → {{would}} + المصدر.",
     "whyEn": "An unreal question takes would plus the base verb."
    }
   ],
   "produce": [
    {
     "prompt": "Write what you would do with more free time.",
     "ar": "اكتب هتعمل إيه لو كان عندك وقت فاضي أكتر.",
     "model": "If I had more free time, I would practise English every day."
    },
    {
     "prompt": "Write advice with if I were you.",
     "ar": "اكتب نصيحة بـ{{if I were you}}.",
     "model": "If I were you, I would ask for a deposit before printing."
    },
    {
     "prompt": "Write a question with what would you do if.",
     "ar": "اكتب سؤال بـ{{what would you do if}}.",
     "model": "What would you do if a client refused to pay?"
    }
   ],
   "id": "b2-14",
   "num": 14,
   "part": {
    "num": 4,
    "en": "Conditionals and Unreal Situations",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "الشرط الثاني",
   "slug": "u14.html"
  },
  {
   "title": {
    "en": "Third Conditional",
    "ar": "الشرط الثالث"
   },
   "rule": {
    "en": "The third conditional talks about a past that cannot change: [[If I had checked the file, I would have seen the mistake]]. The if-clause takes [[had]] + V3 and the result takes [[would have]] + V3. It explains why something went wrong, and it carries regret.",
    "ar": "الشرط الثالث بيتكلم عن ماضي مش ممكن يتغير: {{If I had checked the file, I would have seen the mistake}}. جزء {{if}} بياخد {{had}} + التصريف التالت، والنتيجة بتاخد {{would have}} + التصريف التالت. وبنستعمله نشرح إيه اللي حصل غلط، وفيه ندم."
   },
   "why": "كله في الماضي، ومفيش حاجة فيه بتتغير دلوقتي. الفايدة إنك تشرح السبب أو تقول «لو كان حصل كذا، كان النتيجة كانت كذا».",
   "whyEn": "Everything is in the past and nothing can change now. The sentence explains a cause, or imagines how a past result would have been different.",
   "mistake": {
    "bad": "If I would have checked the file, I would have seen the mistake.",
    "good": "If I had checked the file, I would have seen the mistake.",
    "ar": "جزء {{if}} بياخد {{had}} + التصريف التالت، مش {{would have}}. {{would have}} مكانها النتيجة بس.",
    "en": "The if-clause takes had + V3, not would have. Would have belongs to the result only."
   },
   "table": {
    "title": "The past that cannot change",
    "titleAr": "ماضي مش بيتغير",
    "head": {
     "a": "Part",
     "aAr": "الجزء",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "the condition",
      "if + had + V3",
      "If I had checked the file"
     ],
     [
      "the result",
      "would have + V3",
      "I would have seen the mistake."
     ],
     [
      "both together",
      "if + had + V3, would have + V3",
      "If I had checked, I would have seen it."
     ]
    ]
   },
   "examples": [
    {
     "en": "If I had checked the file, I would have seen the mistake.",
     "ar": "لو كنت راجعت الملف، كنت شوفت الغلطة.",
     "target": "had checked"
    },
    {
     "en": "If she had called, I would have waited.",
     "ar": "لو كانت اتصلت، كنت استنيت.",
     "target": "would have waited"
    },
    {
     "en": "We would have finished earlier if the printer had worked.",
     "ar": "كنا خلصنا بدري لو الماكينة كانت شغالة.",
     "target": "had worked"
    },
    {
     "en": "If you had told me, I would have helped.",
     "ar": "لو كنت قلتلي، كنت ساعدتك.",
     "target": "had told"
    },
    {
     "en": "He wouldn't have missed the flight if he had left earlier.",
     "ar": "مكانش فاته الطيارة لو كان مشي بدري.",
     "target": "had left"
    },
    {
     "en": "Would you have bought it if the price had been lower?",
     "ar": "كنت اشتريته لو السعر كان أقل؟",
     "target": "had been"
    }
   ],
   "choose": [
    {
     "q": "If I ___ the address, I would have sent it to the right place.",
     "opts": [
      "checked",
      "had checked",
      "would have checked"
     ],
     "a": "had checked",
     "why": {
      "checked": "{{checked}} ماضي بسيط، والنتيجة {{would have}} محتاجة {{had checked}}.",
      "would have checked": "مفيش {{would have}} في جزء {{if}}."
     },
     "whyEn": {
      "checked": "The past simple does not pair with would have in the result.",
      "would have checked": "Would have cannot sit in the if-clause."
     }
    },
    {
     "q": "She would have passed if she ___ more.",
     "opts": [
      "studied",
      "had studied",
      "would study"
     ],
     "a": "had studied",
     "why": {
      "studied": "النتيجة {{would have passed}} بتطلب {{had studied}}.",
      "would study": "{{would study}} مش بتدخل جزء {{if}}."
     },
     "whyEn": {
      "studied": "The result is would have passed, so the if-clause needs had studied.",
      "would study": "Would cannot sit in the if-clause."
     }
    },
    {
     "q": "If we had booked earlier, we ___ more.",
     "opts": [
      "would pay",
      "would have paid",
      "had paid"
     ],
     "a": "would have paid",
     "why": {
      "would pay": "{{would pay}} للشرط التاني، والجملة عن ماضي فات.",
      "had paid": "{{had paid}} جزء شرط، والجزء ده نتيجة."
     },
     "whyEn": {
      "would pay": "That belongs to the second conditional; this is a finished past.",
      "had paid": "That is a condition form, but this half is the result."
     }
    },
    {
     "q": "I ___ you if you had asked.",
     "opts": [
      "would have helped",
      "would help",
      "had helped"
     ],
     "a": "would have helped",
     "why": {
      "would help": "{{would help}} للشرط التاني، وجزء {{if}} هنا {{had asked}}.",
      "had helped": "{{had helped}} صيغة شرط، ومكانها مش هنا."
     },
     "whyEn": {
      "would help": "That pairs with the second conditional, but the if-clause is had asked.",
      "had helped": "That is a condition form, not a result."
     }
    }
   ],
   "complete": [
    {
     "q": "If I ___ (know) the price, I would have told you.",
     "accept": [
      "had known"
     ],
     "hint": "شرط في الماضي",
     "hintEn": "a past condition",
     "why": "{{if}} + {{had known}} مع نتيجة {{would have}}.",
     "whyEn": "The if-clause takes had known."
    },
    {
     "q": "We ___ (not / lose) the order if we had answered faster.",
     "accept": [
      "would not have lost",
      "wouldn't have lost"
     ],
     "hint": "نتيجة في الماضي",
     "hintEn": "a past result",
     "why": "النتيجة → {{wouldn't have lost}}.",
     "whyEn": "The result takes would not have lost."
    },
    {
     "q": "If the power ___ (not / go) out, we would have finished.",
     "accept": [
      "had not gone",
      "hadn't gone"
     ],
     "hint": "نفي في الشرط",
     "hintEn": "a negative condition",
     "why": "نفي في جزء {{if}} → {{hadn't gone}}.",
     "whyEn": "The negative if-clause takes hadn't gone."
    },
    {
     "q": "He would have come if you ___ (invite) him.",
     "accept": [
      "had invited"
     ],
     "hint": "if + had",
     "hintEn": "if + had",
     "why": "{{if}} + {{had invited}}.",
     "whyEn": "The if-clause takes had invited."
    }
   ],
   "produce": [
    {
     "prompt": "Write about a mistake you would have avoided.",
     "ar": "اكتب عن غلطة كنت تجنبتها.",
     "model": "If I had checked the colours, I would not have reprinted the posters."
    },
    {
     "prompt": "Write a past regret with if.",
     "ar": "اكتب ندم على الماضي بـ{{if}}.",
     "model": "If I had started earlier, I would have finished the course last year."
    },
    {
     "prompt": "Write a question with would you have.",
     "ar": "اكتب سؤال بـ{{would you have}}.",
     "model": "Would you have taken the order at that price?"
    }
   ],
   "id": "b2-15",
   "num": 15,
   "part": {
    "num": 4,
    "en": "Conditionals and Unreal Situations",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "الشرط الثالث",
   "slug": "u15.html"
  },
  {
   "title": {
    "en": "wish, if only and would rather",
    "ar": "التمني والتفضيل"
   },
   "rule": {
    "en": "[[wish]] + past simple regrets a present situation: I wish I had more time. [[wish]] + had + V3 regrets the past: I wish I had checked it. [[wish]] + would complains about something you want changed: I wish the printer would stop jamming. [[if only]] works the same way and is stronger. [[would rather]] + base verb states a preference: I would rather send it tomorrow.",
    "ar": "{{wish}} + ماضي بسيط للندم على حاجة في الحاضر: {{I wish I had more time}}. و {{wish}} + {{had}} + التصريف التالت للندم على الماضي: {{I wish I had checked it}}. و {{wish}} + {{would}} للشكوى من حاجة عايز تتغير: {{I wish the printer would stop jamming}}. و {{if only}} نفس المعنى بس أقوى. و {{would rather}} + المصدر للتفضيل: {{I would rather send it tomorrow}}."
   },
   "why": "{{wish}} مش دعاء، ده ندم أو رغبة في تغيير حاجة. والزمن اللي بعدها بيقول إنت بتندم على إيه: حاضر، ولا ماضي، ولا تصرف من حد تاني.",
   "whyEn": "Wish here is regret, not a wish granted. The form after it says what you are regretting: a present situation, a past action, or someone's behaviour.",
   "mistake": {
    "bad": "I wish I have more time.",
    "good": "I wish I had more time.",
    "ar": "بعد {{wish}} بنبعد الفعل خطوة للماضي، لأن الحقيقة عكس اللي إنت عايزه. {{I wish I had}} معناها إن الوقت مش موجود فعلًا.",
    "en": "After wish the verb steps back a tense, because the real situation is the opposite of what you want."
   },
   "table": {
    "title": "What you regret",
    "titleAr": "إنت بتندم على إيه",
    "head": {
     "a": "Regret",
     "aAr": "نوع الندم",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "a present situation",
      "wish + past simple",
      "I wish I had more time."
     ],
     [
      "the past",
      "wish + had + V3",
      "I wish I had checked it."
     ],
     [
      "someone's behaviour",
      "wish + would",
      "I wish he would answer."
     ],
     [
      "preference",
      "would rather + verb",
      "I would rather wait."
     ]
    ]
   },
   "examples": [
    {
     "en": "I wish I had more time.",
     "ar": "يا ريت كان عندي وقت أكتر.",
     "target": "had"
    },
    {
     "en": "I wish I had checked the file.",
     "ar": "يا ريت كنت راجعت الملف.",
     "target": "had checked"
    },
    {
     "en": "I wish the printer would stop jamming.",
     "ar": "يا ريت الماكينة تبطل تشلّ.",
     "target": "would stop"
    },
    {
     "en": "If only I had known.",
     "ar": "يا ريتني كنت عارف.",
     "target": "had known"
    },
    {
     "en": "I would rather send it tomorrow.",
     "ar": "أفضل أبعتة بكرة.",
     "target": "would rather send"
    },
    {
     "en": "She wishes she could speak English fluently.",
     "ar": "هي نفسها تتكلم إنجليزي بطلاقة.",
     "target": "could speak"
    }
   ],
   "choose": [
    {
     "q": "I wish I ___ more time to practise.",
     "opts": [
      "have",
      "had",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "{{have}} حاضر، وبعد {{wish}} بنبعد خطوة للماضي.",
      "will have": "مفيش {{will}} بعد {{wish}} في الندم على الحاضر."
     },
     "whyEn": {
      "have": "That is the real present, but wish needs the past form.",
      "will have": "Will does not follow wish here."
     }
    },
    {
     "q": "I wish I ___ the email before I sent it.",
     "opts": [
      "checked",
      "had checked",
      "check"
     ],
     "a": "had checked",
     "why": {
      "checked": "الندم على ماضي محتاج {{had checked}}، مش ماضي بسيط.",
      "check": "{{check}} مصدر، ومكانه مش هنا."
     },
     "whyEn": {
      "checked": "A past regret needs had + V3.",
      "check": "That is the base form, which cannot show a past regret."
     }
    },
    {
     "q": "If only I ___ about the meeting earlier.",
     "opts": [
      "knew",
      "had known",
      "know"
     ],
     "a": "had known",
     "why": {
      "knew": "{{knew}} ندم على حاضر، و {{earlier}} بتقول إن المعرفة جات متأخر.",
      "know": "{{know}} حاضر، والجملة عن ماضي فات."
     },
     "whyEn": {
      "knew": "That regrets the present, but earlier points at a past missed chance.",
      "know": "That is present, but the sentence is about the past."
     }
    },
    {
     "q": "I ___ rather stay at home tonight.",
     "opts": [
      "would",
      "will",
      "had"
     ],
     "a": "would",
     "why": {
      "will": "{{will rather}} مش موجودة في الإنجليزي.",
      "had": "{{had rather}} صيغة قديمة، والمستخدم {{would rather}}."
     },
     "whyEn": {
      "will": "Will rather does not exist.",
      "had": "That is archaic; the standard form is would rather."
     }
    }
   ],
   "complete": [
    {
     "q": "I wish I ___ (speak) better English.",
     "accept": [
      "spoke"
     ],
     "hint": "ندم على حاضر",
     "hintEn": "a present regret",
     "why": "ندم على حاضر → ماضي بسيط {{spoke}}.",
     "whyEn": "A present regret takes the past simple."
    },
    {
     "q": "I wish I ___ (not / send) that message last night.",
     "accept": [
      "had not sent",
      "hadn't sent"
     ],
     "hint": "ندم على ماضي",
     "hintEn": "a past regret",
     "why": "ندم على ماضي → {{hadn't sent}}.",
     "whyEn": "A past regret takes had not sent."
    },
    {
     "q": "If only we ___ (start) earlier.",
     "accept": [
      "had started"
     ],
     "hint": "if only",
     "hintEn": "if only",
     "why": "{{if only}} + {{had started}} للندم على الماضي.",
     "whyEn": "If only takes had started for a past regret."
    },
    {
     "q": "I would rather ___ (wait) for the right price.",
     "accept": [
      "wait"
     ],
     "hint": "would rather + مصدر",
     "hintEn": "would rather + base verb",
     "why": "{{would rather}} + المصدر من غير {{to}}: {{wait}}.",
     "whyEn": "Would rather takes the base verb without to."
    }
   ],
   "produce": [
    {
     "prompt": "Write two wishes: one about now, one about the past.",
     "ar": "اكتب أمنيتين: واحدة عن الحاضر وواحدة عن الماضي.",
     "model": "I wish I had a bigger desk. I wish I had started learning English earlier."
    },
    {
     "prompt": "Write a complaint with wish + would.",
     "ar": "اكتب شكوى بـ{{wish}} + {{would}}.",
     "model": "I wish the client would answer my emails."
    },
    {
     "prompt": "Write a preference with would rather.",
     "ar": "اكتب تفضيل بـ{{would rather}}.",
     "model": "I would rather finish the design tonight than rush it tomorrow."
    }
   ],
   "id": "b2-16",
   "num": 16,
   "part": {
    "num": 4,
    "en": "Conditionals and Unreal Situations",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "التمني والتفضيل",
   "slug": "u16.html"
  },
  {
   "summary": [
    {
     "en": "The zero conditional is always true: if + present, present.",
     "ar": "الشرط الصفري حقيقة دايمة: {{if}} + مضارع، ومضارع."
    },
    {
     "en": "The first conditional is a real future possibility: if + present, will + verb.",
     "ar": "الشرط الأول احتمال حقيقي في المستقبل: {{if}} + مضارع، و {{will}} + مصدر."
    },
    {
     "en": "The second conditional is unreal or unlikely now: if + past simple, would + verb.",
     "ar": "الشرط الثاني غير حقيقي في الحاضر: {{if}} + ماضي بسيط، و {{would}} + مصدر."
    },
    {
     "en": "The third conditional is a past that cannot change: if + had + V3, would have + V3.",
     "ar": "الشرط الثالث ماضي مش بيتغير: {{if}} + {{had}} + التصريف التالت، و {{would have}} + التصريف التالت."
    },
    {
     "en": "wish and if only take the past for a present regret and had + V3 for a past one; would rather takes the base verb.",
     "ar": "{{wish}} و {{if only}} بياخدوا الماضي للندم على الحاضر و {{had}} + التصريف التالت للندم على الماضي، و {{would rather}} بياخد المصدر."
    }
   ],
   "mistake": {
    "bad": "If it will rain we will stay at home, and if I would have checked I would have seen it.",
    "good": "If it rains we will stay at home, and if I had checked I would have seen it.",
    "ar": "مفيش {{will}} ولا {{would have}} في جزء {{if}}. الأول بياخد المضارع، والتالت بياخد {{had}} + التصريف التالت.",
    "en": "Neither will nor would have belongs in the if-clause. The first conditional takes the present, the third takes had + V3."
   },
   "examples": [
    {
     "en": "If you mix blue and yellow, you get green.",
     "ar": "لو خلطت أزرق وأصفر، تطلع أخضر.",
     "target": "get"
    },
    {
     "en": "If the client approves it, we will print tomorrow.",
     "ar": "لو العميل وافق، هنطبع بكرة.",
     "target": "will print"
    },
    {
     "en": "If I had a bigger machine, I could take this order.",
     "ar": "لو كان عندي ماكينة أكبر، كنت قدرت آخد الطلب ده.",
     "target": "had"
    },
    {
     "en": "If we had checked the file, we would not have reprinted it.",
     "ar": "لو كنا راجعنا الملف، مكانش أعدنا طبعه.",
     "target": "had checked"
    },
    {
     "en": "I wish I had started earlier.",
     "ar": "يا ريتني كنت بدأت بدري.",
     "target": "had started"
    },
    {
     "en": "I would rather call him than send an email.",
     "ar": "أفضل أكلمه بدل ما أبعت إيميل.",
     "target": "would rather call"
    }
   ],
   "choose": [
    {
     "q": "If the design ___ ready, we will start printing tonight.",
     "opts": [
      "will be",
      "is",
      "would be"
     ],
     "a": "is",
     "why": {
      "will be": "مفيش {{will}} بعد {{if}} في الشرط الأول.",
      "would be": "{{would}} للشرط التاني، والجملة احتمال حقيقي."
     },
     "whyEn": {
      "will be": "Will cannot follow if in the first conditional.",
      "would be": "Would belongs to the second conditional."
     }
    },
    {
     "q": "If I ___ more money, I would buy a better printer.",
     "opts": [
      "have",
      "had",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "النتيجة {{would buy}} بتطلب ماضي في جزء {{if}}.",
      "will have": "مفيش {{will}} بعد {{if}}."
     },
     "whyEn": {
      "have": "Would buy needs a past form in the if-clause.",
      "will have": "Will cannot follow if."
     }
    },
    {
     "q": "If she ___ the message, she would have answered.",
     "opts": [
      "saw",
      "had seen",
      "would see"
     ],
     "a": "had seen",
     "why": {
      "saw": "النتيجة {{would have answered}} بتطلب {{had seen}}.",
      "would see": "{{would see}} مش بتدخل جزء {{if}}."
     },
     "whyEn": {
      "saw": "Would have answered needs had seen in the if-clause.",
      "would see": "Would cannot sit in the if-clause."
     }
    },
    {
     "q": "I wish I ___ so tired today.",
     "opts": [
      "am not",
      "was not",
      "will not be"
     ],
     "a": "was not",
     "why": {
      "am not": "بعد {{wish}} بنبعد الفعل للماضي.",
      "will not be": "مفيش {{will}} بعد {{wish}} في الندم على الحاضر."
     },
     "whyEn": {
      "am not": "Wish needs the past form here.",
      "will not be": "Will does not follow wish in a present regret."
     }
    },
    {
     "q": "I would rather ___ the client first.",
     "opts": [
      "to call",
      "call",
      "calling"
     ],
     "a": "call",
     "why": {
      "to call": "{{would rather}} ما بتاخدش {{to}}.",
      "calling": "{{would rather}} ما بتاخدش {{-ing}}."
     },
     "whyEn": {
      "to call": "Would rather takes no to.",
      "calling": "Would rather takes no -ing form."
     }
    }
   ],
   "complete": [
    {
     "q": "If you ___ (not / water) the plant, it dies.",
     "accept": [
      "don't water",
      "do not water"
     ],
     "hint": "حقيقة عامة",
     "hintEn": "a general truth",
     "why": "شرط صفري → مضارع في الجزءين: {{don't water}}.",
     "whyEn": "The zero conditional takes the present in both halves."
    },
    {
     "q": "We ___ (deliver) on Monday if the payment arrives.",
     "accept": [
      "will deliver",
      "'ll deliver"
     ],
     "hint": "نتيجة مستقبلية",
     "hintEn": "a future result",
     "why": "النتيجة → {{will deliver}}.",
     "whyEn": "The result takes will deliver."
    },
    {
     "q": "If I ___ (be) you, I would ask for a deposit.",
     "accept": [
      "were"
     ],
     "hint": "نصيحة",
     "hintEn": "advice",
     "why": "النصيحة → {{If I were you}}.",
     "whyEn": "Advice takes if I were you."
    },
    {
     "q": "I wish I ___ (not / say) that in the meeting.",
     "accept": [
      "had not said",
      "hadn't said"
     ],
     "hint": "ندم على ماضي",
     "hintEn": "a past regret",
     "why": "ندم على ماضي → {{hadn't said}}.",
     "whyEn": "A past regret takes had not said."
    }
   ],
   "produce": [
    {
     "prompt": "Write one real plan and one unreal situation with if.",
     "ar": "اكتب خطة حقيقية وحالة غير حقيقية بـ{{if}}.",
     "model": "If the client pays today, we will print tomorrow. If I had a bigger machine, I would take larger orders."
    },
    {
     "prompt": "Write a past regret with the third conditional.",
     "ar": "اكتب ندم على الماضي بالشرط الثالث.",
     "model": "If I had asked for a deposit, I would not have lost the money."
    }
   ],
   "id": "b2-r4",
   "kind": "revision",
   "part_num": 4,
   "title": {
    "en": "Revision — Part 4",
    "ar": "مراجعة الباب الرابع"
   },
   "part": {
    "num": 4,
    "en": "Conditionals and Unreal Situations",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "مراجعة الباب الرابع",
   "slug": "r4.html"
  },
  {
   "title": {
    "en": "Passive: Present and Past",
    "ar": "المبني للمجهول: الحاضر والماضي"
   },
   "rule": {
    "en": "The passive is [[be]] + past participle. Use it when the action matters more than the doer, or when the doer is unknown: [[The invoice is sent every Monday]]. [[The posters were printed yesterday]]. To name the doer, add [[by]]: The design was made by our team.",
    "ar": "المبني للمجهول هو {{be}} + التصريف التالت. بنستعمله لما الحدث يبقى أهم من اللي عمله، أو لما اللي عمله مش معروف: {{The invoice is sent every Monday}}. {{The posters were printed yesterday}}. ولو عايز تقول مين عملها، تضيف {{by}}: {{The design was made by our team}}."
   },
   "why": "المبني للمجهول بيقدّم اللي حصل على اللي عمل. في الشغل ده طبيعي جدًا، لأن العميل عايز يعرف إن الشغل اتعمل، مش مين مسك الماكينة.",
   "whyEn": "The passive puts the action first and the doer second or nowhere. At work that is natural, because the client cares that the job was done, not who held the machine.",
   "mistake": {
    "bad": "The invoice sent yesterday.",
    "good": "The invoice was sent yesterday.",
    "ar": "المبني للمجهول محتاج {{be}} قبل التصريف التالت. من غيره الجملة ناقصة فعل.",
    "en": "The passive needs be before the past participle. Without it the sentence has no real verb."
   },
   "table": {
    "title": "Active to passive",
    "titleAr": "من المعلوم للمجهول",
    "head": {
     "a": "Tense",
     "aAr": "الزمن",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present",
      "am / is / are + V3",
      "The invoice is sent every Monday."
     ],
     [
      "past",
      "was / were + V3",
      "The posters were printed yesterday."
     ],
     [
      "with the doer",
      "by + person",
      "The design was made by our team."
     ]
    ]
   },
   "examples": [
    {
     "en": "The invoice is sent every Monday.",
     "ar": "الفاتورة بتتبعت كل يوم اثنين.",
     "target": "is sent"
    },
    {
     "en": "The posters were printed yesterday.",
     "ar": "البوسترات اتطبعوا امبارح.",
     "target": "were printed"
    },
    {
     "en": "This machine is checked every morning.",
     "ar": "الماكينة دي بتتراجع كل صباح.",
     "target": "is checked"
    },
    {
     "en": "The design was made by our team.",
     "ar": "التصميم اتعمل من فريقنا.",
     "target": "was made"
    },
    {
     "en": "Arabic is spoken in Egypt.",
     "ar": "العربي بيتكلم في مصر.",
     "target": "is spoken"
    },
    {
     "en": "The order was delivered on time.",
     "ar": "الطلب اتسلّم في الميعاد.",
     "target": "was delivered"
    }
   ],
   "choose": [
    {
     "q": "The report ___ every Friday.",
     "opts": [
      "sends",
      "is sent",
      "is sending"
     ],
     "a": "is sent",
     "why": {
      "sends": "{{sends}} مبني للمعلوم، والتقرير مش بيبعت نفسه.",
      "is sending": "{{is sending}} معناها بيبعت دلوقتي، والجملة عن روتين."
     },
     "whyEn": {
      "sends": "That is active, but the report does not send itself.",
      "is sending": "That means in progress now, but this is a routine."
     }
    },
    {
     "q": "The posters ___ yesterday.",
     "opts": [
      "printed",
      "were printed",
      "are printed"
     ],
     "a": "were printed",
     "why": {
      "printed": "ناقص {{be}}، والجملة محتاجة {{were printed}}.",
      "are printed": "{{are printed}} حاضر، و {{yesterday}} ماضي."
     },
     "whyEn": {
      "printed": "The passive needs be, so were printed.",
      "are printed": "That is present, but yesterday is past."
     }
    },
    {
     "q": "This paper ___ for high-quality prints.",
     "opts": [
      "uses",
      "is used",
      "is using"
     ],
     "a": "is used",
     "why": {
      "uses": "{{uses}} مبني للمعلوم، والورق مش بيستخدم نفسه.",
      "is using": "{{is using}} معناها بيستخدم دلوقتي، والجملة حقيقة عامة."
     },
     "whyEn": {
      "uses": "That is active, but the paper does not use itself.",
      "is using": "That means in progress now, but this is a general fact."
     }
    },
    {
     "q": "The design ___ by our team.",
     "opts": [
      "made",
      "was made",
      "was making"
     ],
     "a": "was made",
     "why": {
      "made": "ناقص {{be}}، فالصح {{was made}}.",
      "was making": "{{was making}} معناها كان بيعمل، والتصميم اتعمل فعلًا."
     },
     "whyEn": {
      "made": "The passive needs be, so was made.",
      "was making": "That means it was in progress, but the design is finished."
     }
    }
   ],
   "complete": [
    {
     "q": "The machine ___ (check) every morning.",
     "accept": [
      "is checked"
     ],
     "hint": "حاضر مجهول",
     "hintEn": "a present passive",
     "why": "روتين في الحاضر → {{is checked}}.",
     "whyEn": "A present routine takes is checked."
    },
    {
     "q": "The samples ___ (send) last week.",
     "accept": [
      "were sent"
     ],
     "hint": "ماضي مجهول",
     "hintEn": "a past passive",
     "why": "ماضي + جمع → {{were sent}}.",
     "whyEn": "Past with a plural subject takes were sent."
    },
    {
     "q": "English ___ (speak) in many countries.",
     "accept": [
      "is spoken"
     ],
     "hint": "حقيقة",
     "hintEn": "a fact",
     "why": "حقيقة عامة → {{is spoken}}.",
     "whyEn": "A general fact takes is spoken."
    },
    {
     "q": "The invoice ___ (not / pay) yet.",
     "accept": [
      "was not paid",
      "wasn't paid"
     ],
     "hint": "لسه ما اتدفعش",
     "hintEn": "not paid yet",
     "why": "نفي في الماضي المجهول → {{wasn't paid}}.",
     "whyEn": "The past passive negative is wasn't paid."
    }
   ],
   "produce": [
    {
     "prompt": "Write two passive sentences about your workplace: one present, one past.",
     "ar": "اكتب جملتين مجهول عن شغلك: واحدة حاضر وواحدة ماضي.",
     "model": "The posters are checked before printing. The order was delivered on Thursday."
    },
    {
     "prompt": "Write a passive sentence with by.",
     "ar": "اكتب جملة مجهول فيها {{by}}.",
     "model": "The catalogue was designed by our marketing team."
    },
    {
     "prompt": "Write three passive steps of a process.",
     "ar": "اكتب تلات خطوات مجهولة لعملية.",
     "model": "The file is checked, the colours are corrected, and the pages are printed."
    }
   ],
   "id": "b2-17",
   "num": 17,
   "part": {
    "num": 5,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "المبني للمجهول: الحاضر والماضي",
   "slug": "u17.html"
  },
  {
   "title": {
    "en": "Passive: Perfect, Continuous and Modals",
    "ar": "المبني للمجهول: التام والمستمر والناقص"
   },
   "rule": {
    "en": "The passive keeps the same tense logic; only the form of [[be]] changes. Present perfect: [[The order has been sent]]. Past perfect: [[The file had been checked]]. Future: [[It will be delivered tomorrow]]. Modal: [[It must be signed today]]. Continuous: [[The office is being cleaned]].",
    "ar": "المبني للمجهول بيمشي بنفس منطق الأزمنة، اللي بيتغير بس هو صورة {{be}}. الحاضر التام: {{The order has been sent}}. الماضي التام: {{The file had been checked}}. المستقبل: {{It will be delivered tomorrow}}. مع الأفعال الناقصة: {{It must be signed today}}. المستمر: {{The office is being cleaned}}."
   },
   "why": "القاعدة واحدة في كل الأزمنة: غيّر صورة {{be}} بس، وسيب التصريف التالت زي ما هو. اللي بيتحرك هو {{be}}، والتصريف التالت ثابت.",
   "whyEn": "One rule covers every tense: change the form of be and keep the past participle fixed. Be carries the tense; the participle never moves.",
   "mistake": {
    "bad": "The order has sent.",
    "good": "The order has been sent.",
    "ar": "في الحاضر التام المجهول لازم {{has been}} + التصريف التالت. من غير {{been}} الجملة بتبقى معلوم وناقصة.",
    "en": "The present perfect passive needs has been plus the participle. Without been the sentence is active and incomplete."
   },
   "table": {
    "title": "be carries the tense",
    "titleAr": "be هي اللي بتشيل الزمن",
    "head": {
     "a": "Tense",
     "aAr": "الزمن",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present perfect",
      "has / have been + V3",
      "The order has been sent."
     ],
     [
      "past perfect",
      "had been + V3",
      "The file had been checked."
     ],
     [
      "future",
      "will be + V3",
      "It will be delivered tomorrow."
     ],
     [
      "modal",
      "modal + be + V3",
      "It must be signed today."
     ],
     [
      "continuous",
      "is being + V3",
      "The office is being cleaned."
     ]
    ]
   },
   "examples": [
    {
     "en": "The order has been sent.",
     "ar": "الطلب اتبعت.",
     "target": "has been sent"
    },
    {
     "en": "The file had been checked before printing.",
     "ar": "الملف كان اتراجع قبل الطباعة.",
     "target": "had been checked"
    },
    {
     "en": "It will be delivered tomorrow.",
     "ar": "هيتسلّم بكرة.",
     "target": "will be delivered"
    },
    {
     "en": "The contract must be signed today.",
     "ar": "العقد لازم يتوقّع النهاردة.",
     "target": "must be signed"
    },
    {
     "en": "The office is being cleaned.",
     "ar": "المكتب بيتنضف دلوقتي.",
     "target": "is being cleaned"
    },
    {
     "en": "The payment can be made by card.",
     "ar": "الدفع ممكن يتم بالكارت.",
     "target": "can be made"
    }
   ],
   "choose": [
    {
     "q": "The order ___ already.",
     "opts": [
      "has sent",
      "has been sent",
      "is sent"
     ],
     "a": "has been sent",
     "why": {
      "has sent": "{{has sent}} معلوم، والطلب مش بيبعت نفسه.",
      "is sent": "{{is sent}} حاضر بسيط، و {{already}} بتطلب التام."
     },
     "whyEn": {
      "has sent": "That is active, but the order does not send itself.",
      "is sent": "That is simple present, but already needs the perfect."
     }
    },
    {
     "q": "The contract must ___ today.",
     "opts": [
      "sign",
      "be signed",
      "be signing"
     ],
     "a": "be signed",
     "why": {
      "sign": "{{must sign}} معلوم، والعقد هو اللي بيتوقّع.",
      "be signing": "{{be signing}} مستمر، والمعنى هنا إنه يتوقّع."
     },
     "whyEn": {
      "sign": "That is active, but the contract receives the signature.",
      "be signing": "That is continuous, but the meaning is a completed signature."
     }
    },
    {
     "q": "The file ___ before we printed it.",
     "opts": [
      "had checked",
      "had been checked",
      "was checking"
     ],
     "a": "had been checked",
     "why": {
      "had checked": "{{had checked}} معلوم، والملف مش بيراجع نفسه.",
      "was checking": "{{was checking}} معناها كان بيراجع، والملف اتراجع فعلًا."
     },
     "whyEn": {
      "had checked": "That is active, but the file does not check itself.",
      "was checking": "That means it was checking, but the file was checked."
     }
    },
    {
     "q": "Your order ___ tomorrow morning.",
     "opts": [
      "will deliver",
      "will be delivered",
      "is delivering"
     ],
     "a": "will be delivered",
     "why": {
      "will deliver": "{{will deliver}} معلوم، والطلب مش بيسلّم نفسه.",
      "is delivering": "{{is delivering}} مستمر في الحاضر، والجملة عن بكرة."
     },
     "whyEn": {
      "will deliver": "That is active, but the order is delivered by someone.",
      "is delivering": "That is present continuous, but the sentence is about tomorrow."
     }
    }
   ],
   "complete": [
    {
     "q": "The report ___ (already / check) by the manager.",
     "accept": [
      "has already been checked"
     ],
     "hint": "حاضر تام مجهول",
     "hintEn": "a present perfect passive",
     "why": "{{already}} + حاضر تام مجهول → {{has already been checked}}.",
     "whyEn": "Already with a present perfect passive is has already been checked."
    },
    {
     "q": "The room ___ (clean) when we arrived.",
     "accept": [
      "was being cleaned"
     ],
     "hint": "كان بينضف",
     "hintEn": "it was in the middle of being cleaned",
     "why": "مستمر في الماضي مجهول → {{was being cleaned}}.",
     "whyEn": "A past continuous passive is was being cleaned."
    },
    {
     "q": "The samples ___ (must / send) today.",
     "accept": [
      "must be sent"
     ],
     "hint": "modal + be",
     "hintEn": "modal + be",
     "why": "{{must}} + {{be}} + التصريف التالت → {{must be sent}}.",
     "whyEn": "Must plus be plus the participle gives must be sent."
    },
    {
     "q": "The invoice ___ (will / pay) next week.",
     "accept": [
      "will be paid"
     ],
     "hint": "مستقبل مجهول",
     "hintEn": "a future passive",
     "why": "مستقبل مجهول → {{will be paid}}.",
     "whyEn": "The future passive is will be paid."
    }
   ],
   "produce": [
    {
     "prompt": "Write a passive sentence with has been.",
     "ar": "اكتب جملة مجهول فيها {{has been}}.",
     "model": "The new price list has been approved."
    },
    {
     "prompt": "Write a rule using must be.",
     "ar": "اكتب قاعدة فيها {{must be}}.",
     "model": "Every poster must be checked before it goes to print."
    },
    {
     "prompt": "Write about a process that is being done now.",
     "ar": "اكتب عن عملية بتتعمل دلوقتي.",
     "model": "The workshop is being painted this week."
    }
   ],
   "id": "b2-18",
   "num": 18,
   "part": {
    "num": 5,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "المبني للمجهول: التام والمستمر والناقص",
   "slug": "u18.html"
  },
  {
   "title": {
    "en": "have something done",
    "ar": "خلي حد يعملها لك"
   },
   "rule": {
    "en": "[[have something done]] means you arrange for someone else to do it: [[I had the posters printed]] means I asked a printer, not that I printed them. [[get something done]] is the same and more informal: I got my car fixed. The order is have + object + past participle.",
    "ar": "{{have something done}} معناها إنك رتّبت حد تاني يعملها: {{I had the posters printed}} يعني إنك طلبت من مطبعة، مش إنك طبعتهم بنفسك. و {{get something done}} نفس المعنى بس أقل رسمية: {{I got my car fixed}}. والترتيب: {{have}} + المفعول + التصريف التالت."
   },
   "why": "لو إنت اللي عملت الحاجة، بتقول {{I printed the posters}}. لو حد تاني عملها لك، بتقول {{I had the posters printed}}. الفرق في مين نفّذ، مش في مين طلب.",
   "whyEn": "If you did the work, you say I printed the posters. If someone did it for you, you say I had the posters printed. The difference is who carried it out.",
   "mistake": {
    "bad": "I had printed the posters by the print shop.",
    "good": "I had the posters printed at the print shop.",
    "ar": "الترتيب {{have}} + المفعول + التصريف التالت: {{had the posters printed}}. من غير المفعول في مكانه، الجملة تبقى زمن تام معلوم.",
    "en": "The pattern is have plus the object plus the participle. Without the object in its place the sentence turns into an active perfect."
   },
   "table": {
    "title": "Who did the work",
    "titleAr": "مين نفّذ الشغل",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "someone else does it for you",
      "have + object + V3",
      "I had the posters printed."
     ],
     [
      "same, informal",
      "get + object + V3",
      "I got my car fixed."
     ],
     [
      "you did it yourself",
      "active verb",
      "I printed the posters."
     ]
    ]
   },
   "examples": [
    {
     "en": "I had the posters printed at the shop.",
     "ar": "خليت المطبعة تطبع البوسترات.",
     "target": "had the posters printed"
    },
    {
     "en": "She got her laptop repaired.",
     "ar": "هي صلّحت اللابتوب عند حد.",
     "target": "got her laptop repaired"
    },
    {
     "en": "We are having the office painted.",
     "ar": "إحنا بنخلي حد يدهن المكتب.",
     "target": "are having the office painted"
    },
    {
     "en": "He had his car washed.",
     "ar": "هو غسّل عربيته عند حد.",
     "target": "had his car washed"
    },
    {
     "en": "I need to get my eyes tested.",
     "ar": "محتاج أكشف على عيني.",
     "target": "get my eyes tested"
    },
    {
     "en": "They had the invoice translated.",
     "ar": "هم خلّوا حد يترجم الفاتورة.",
     "target": "had the invoice translated"
    }
   ],
   "choose": [
    {
     "q": "I ___ at the shop near the office.",
     "opts": [
      "printed the posters",
      "had the posters printed",
      "had printed the posters"
     ],
     "a": "had the posters printed",
     "why": {
      "printed the posters": "{{printed the posters}} معناها إنك طبعتهم بنفسك.",
      "had printed the posters": "{{had printed}} زمن تام معلوم، مش ترتيب مع حد."
     },
     "whyEn": {
      "printed the posters": "That says you printed them yourself.",
      "had printed the posters": "That is an active perfect, not an arrangement."
     }
    },
    {
     "q": "She ___ yesterday.",
     "opts": [
      "repaired her phone",
      "got her phone repaired",
      "got repaired her phone"
     ],
     "a": "got her phone repaired",
     "why": {
      "repaired her phone": "{{repaired her phone}} معناها إنها صلّحته بنفسها.",
      "got repaired her phone": "الترتيب غلط: {{got}} + المفعول + التصريف التالت."
     },
     "whyEn": {
      "repaired her phone": "That says she repaired it herself.",
      "got repaired her phone": "The order is wrong: get, then the object, then the participle."
     }
    },
    {
     "q": "We ___ next week.",
     "opts": [
      "are painting the office",
      "are having the office painted",
      "have painted the office"
     ],
     "a": "are having the office painted",
     "why": {
      "are painting the office": "{{are painting}} معناها إنكم بتدهنوا بنفسكم.",
      "have painted the office": "{{have painted}} معناها إنكم خلصتوا الدهان بنفسكم."
     },
     "whyEn": {
      "are painting the office": "That says you are painting it yourselves.",
      "have painted the office": "That says you finished painting it yourselves."
     }
    },
    {
     "q": "Where do you ___?",
     "opts": [
      "cut your hair",
      "get your hair cut",
      "get cut your hair"
     ],
     "a": "get your hair cut",
     "why": {
      "cut your hair": "{{cut your hair}} معناها إنك بتقص شعرك بنفسك.",
      "get cut your hair": "الترتيب غلط، المفعول بييجي قبل التصريف التالت."
     },
     "whyEn": {
      "cut your hair": "That says you cut it yourself.",
      "get cut your hair": "Wrong order: the object comes before the participle."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ (have / the design / check) before printing.",
     "accept": [
      "had the design checked"
     ],
     "hint": "حد تاني راجع",
     "hintEn": "someone else checked it",
     "why": "{{have}} + المفعول + التصريف التالت → {{had the design checked}}.",
     "whyEn": "The pattern is have, object, participle."
    },
    {
     "q": "She ___ (get / her car / fix) last week.",
     "accept": [
      "got her car fixed"
     ],
     "hint": "get",
     "hintEn": "get",
     "why": "{{got}} + {{her car}} + {{fixed}}.",
     "whyEn": "Got plus the object plus the participle."
    },
    {
     "q": "We ___ (are having / the workshop / clean) today.",
     "accept": [
      "are having the workshop cleaned"
     ],
     "hint": "حاضر مستمر",
     "hintEn": "present continuous",
     "why": "{{are having}} + المفعول + {{cleaned}}.",
     "whyEn": "Are having plus the object plus the participle."
    },
    {
     "q": "He ___ (must / have / his eyes / test).",
     "accept": [
      "must have his eyes tested"
     ],
     "hint": "modal",
     "hintEn": "modal",
     "why": "{{must have}} + المفعول + التصريف التالت.",
     "whyEn": "Must have plus the object plus the participle."
    }
   ],
   "produce": [
    {
     "prompt": "Write about something you had done for you.",
     "ar": "اكتب حاجة خليت حد يعملها لك.",
     "model": "I had my business cards printed last month."
    },
    {
     "prompt": "Write a sentence with get something done.",
     "ar": "اكتب جملة بـ{{get something done}}.",
     "model": "I got my laptop repaired before the presentation."
    },
    {
     "prompt": "Write what you are having done this week.",
     "ar": "اكتب إيه اللي بتخلي حد يعمله لك الأسبوع ده.",
     "model": "We are having the shop sign repainted."
    }
   ],
   "id": "b2-19",
   "num": 19,
   "part": {
    "num": 5,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "خلي حد يعملها لك",
   "slug": "u19.html"
  },
  {
   "title": {
    "en": "Reporting Passive",
    "ar": "المجهول في نقل الكلام"
   },
   "rule": {
    "en": "To report what people say without naming them, English has two patterns: [[It is said that the shop is closing]] and [[The shop is said to be closing]]. The same works with believed, reported, thought, known and expected. For the past, use the perfect infinitive: [[He is said to have left]].",
    "ar": "لما تنقل كلام الناس من غير ما تسمّيهم، الإنجليزي فيه صيغتين: {{It is said that the shop is closing}} و {{The shop is said to be closing}}. ونفس الحكاية مع {{believed}} و {{reported}} و {{thought}} و {{known}} و {{expected}}. ولو الكلام عن الماضي، بنستعمل المصدر التام: {{He is said to have left}}."
   },
   "why": "لما المصدر مش معروف أو مش مهم، الجملة بتقدّم الخبر وبتأجّل اللي قاله. ده بيخلي الكلام محايد، ومش بيحمّلك مسؤولية إنك إنت اللي بتقوله.",
   "whyEn": "When the source is unknown or irrelevant, the sentence puts the news first and the speaker nowhere. That keeps the report neutral.",
   "mistake": {
    "bad": "He is said that he left the company.",
    "good": "He is said to have left the company.",
    "ar": "لما الشخص يبقى فاعل الجملة، بنقول {{is said to}} + المصدر، وللماضي {{is said to have}} + التصريف التالت. {{that}} بتيجي مع {{It is said that}} بس.",
    "en": "When the person is the subject, use is said to plus the verb, and to have plus V3 for the past. That belongs only with it is said."
   },
   "table": {
    "title": "Two patterns",
    "titleAr": "صيغتين",
    "head": {
     "a": "Pattern",
     "aAr": "الصيغة",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "impersonal",
      "It is said that + clause",
      "It is said that the shop is closing."
     ],
     [
      "person or thing as subject",
      "subject + is said + to + verb",
      "The shop is said to be closing."
     ],
     [
      "about the past",
      "is said + to have + V3",
      "He is said to have left."
     ]
    ]
   },
   "examples": [
    {
     "en": "It is said that the shop is closing.",
     "ar": "بيقال إن المحل بيقفل.",
     "target": "is said"
    },
    {
     "en": "The shop is said to be closing.",
     "ar": "المحل بيقال إنه بيقفل.",
     "target": "is said to be"
    },
    {
     "en": "He is said to have left the company.",
     "ar": "بيقال إنه ساب الشركة.",
     "target": "is said to have left"
    },
    {
     "en": "The order is expected to arrive on Monday.",
     "ar": "متوقع إن الطلب يوصل الاثنين.",
     "target": "is expected to arrive"
    },
    {
     "en": "It is believed that the price will rise.",
     "ar": "معتقد إن السعر هيزيد.",
     "target": "is believed"
    },
    {
     "en": "She is known to work very fast.",
     "ar": "معروف عنها إنها بتشتغل بسرعة.",
     "target": "is known to work"
    }
   ],
   "choose": [
    {
     "q": "It ___ that the factory will close.",
     "opts": [
      "says",
      "is said",
      "is saying"
     ],
     "a": "is said",
     "why": {
      "says": "{{It says}} معناها إن حاجة مكتوبة بتقول، و {{It is said}} هي نقل الكلام.",
      "is saying": "{{is saying}} معناها دلوقتي بالظبط، والصيغة الثابتة {{is said}}."
     },
     "whyEn": {
      "says": "That means a text or sign says it; the reporting pattern is is said.",
      "is saying": "That means right now, but the fixed pattern is is said."
     }
    },
    {
     "q": "He is said ___ the contract last week.",
     "opts": [
      "to sign",
      "to have signed",
      "signed"
     ],
     "a": "to have signed",
     "why": {
      "to sign": "{{last week}} ماضي، فلازم {{to have signed}}.",
      "signed": "بعد {{is said}} بنحتاج {{to}} + المصدر."
     },
     "whyEn": {
      "to sign": "Last week is past, so the perfect infinitive is needed.",
      "signed": "After is said you need to plus the verb."
     }
    },
    {
     "q": "The delivery is expected ___ tomorrow.",
     "opts": [
      "to arrive",
      "arrive",
      "arriving"
     ],
     "a": "to arrive",
     "why": {
      "arrive": "{{expected}} بتحتاج {{to}} + المصدر.",
      "arriving": "{{-ing}} مش بييجي بعد {{is expected}}."
     },
     "whyEn": {
      "arrive": "Expected needs to plus the base verb.",
      "arriving": "The -ing form does not follow is expected."
     }
    },
    {
     "q": "It ___ that prices will go up.",
     "opts": [
      "believes",
      "is believed",
      "is believing"
     ],
     "a": "is believed",
     "why": {
      "believes": "{{believes}} محتاجة فاعل عاقل يقول هو بيؤمن، والصيغة هنا {{It is believed}}.",
      "is believing": "{{is believing}} مش بتستعمل في الصيغة دي."
     },
     "whyEn": {
      "believes": "That needs a person as subject; the impersonal pattern is it is believed.",
      "is believing": "That is not used in this pattern."
     }
    }
   ],
   "complete": [
    {
     "q": "It ___ (say) that he is leaving.",
     "accept": [
      "is said"
     ],
     "hint": "It is said that",
     "hintEn": "it is said that",
     "why": "الصيغة غير الشخصية → {{It is said}}.",
     "whyEn": "The impersonal pattern is it is said."
    },
    {
     "q": "She is known ___ (work) very fast.",
     "accept": [
      "to work"
     ],
     "hint": "is known to",
     "hintEn": "is known to",
     "why": "{{is known to}} + المصدر.",
     "whyEn": "Known takes to plus the base verb."
    },
    {
     "q": "The payment is believed ___ (already / arrive).",
     "accept": [
      "to have already arrived"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "الماضي في الصيغة دي → {{to have already arrived}}.",
     "whyEn": "The past in this pattern takes to have plus the participle."
    },
    {
     "q": "It ___ (report) that the order was cancelled.",
     "accept": [
      "is reported"
     ],
     "hint": "is reported",
     "hintEn": "is reported",
     "why": "{{It is reported that}} + جملة.",
     "whyEn": "The pattern is it is reported that plus a clause."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with it is said that.",
     "ar": "اكتب جملة بـ{{it is said that}}.",
     "model": "It is said that the company is opening a new branch."
    },
    {
     "prompt": "Write a sentence with is expected to.",
     "ar": "اكتب جملة بـ{{is expected to}}.",
     "model": "The new machine is expected to arrive next week."
    },
    {
     "prompt": "Write about a past rumour with is said to have.",
     "ar": "اكتب عن كلام قديم بـ{{is said to have}}.",
     "model": "He is said to have refused the offer."
    }
   ],
   "id": "b2-20",
   "num": 20,
   "part": {
    "num": 5,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "المجهول في نقل الكلام",
   "slug": "u20.html"
  },
  {
   "summary": [
    {
     "en": "The passive is be + V3, and be carries the tense: is sent, was sent, has been sent, will be sent, must be sent.",
     "ar": "المجهول هو {{be}} + التصريف التالت، و {{be}} هي اللي بتشيل الزمن: {{is sent}} و {{was sent}} و {{has been sent}} و {{will be sent}} و {{must be sent}}."
    },
    {
     "en": "Use the passive when the action matters more than the doer, or the doer is unknown.",
     "ar": "استعمل المجهول لما الحدث يبقى أهم من الفاعل، أو الفاعل مش معروف."
    },
    {
     "en": "have or get something done means someone else does the work for you.",
     "ar": "{{have something done}} أو {{get something done}} معناهم إن حد تاني عملها لك."
    },
    {
     "en": "For unnamed sources: it is said that, or the subject plus is said to, with to have + V3 for the past.",
     "ar": "للمصدر غير المعروف: {{it is said that}} أو الفاعل + {{is said to}}، ومع الماضي {{to have}} + التصريف التالت."
    }
   ],
   "mistake": {
    "bad": "The order has sent, and I had printed the posters by the shop.",
    "good": "The order has been sent, and I had the posters printed at the shop.",
    "ar": "المجهول محتاج {{been}}، و {{have something done}} محتاج المفعول في مكانه قبل التصريف التالت.",
    "en": "The passive needs been, and have something done needs the object before the participle."
   },
   "examples": [
    {
     "en": "The price list is updated every month.",
     "ar": "قايمة الأسعار بتتحدث كل شهر.",
     "target": "is updated"
    },
    {
     "en": "The samples were delivered on Tuesday.",
     "ar": "العينات اتسلّمت الثلاثاء.",
     "target": "were delivered"
    },
    {
     "en": "The invoice has been approved.",
     "ar": "الفاتورة اتوافقت عليها.",
     "target": "has been approved"
    },
    {
     "en": "Every file must be saved twice.",
     "ar": "كل ملف لازم يتحفظ مرتين.",
     "target": "must be saved"
    },
    {
     "en": "I had my cards printed last week.",
     "ar": "خليت حد يطبع كروتي الأسبوع اللي فات.",
     "target": "had my cards printed"
    },
    {
     "en": "The supplier is said to be raising prices.",
     "ar": "بيقال إن المورد بيرفع الأسعار.",
     "target": "is said to be"
    }
   ],
   "choose": [
    {
     "q": "The new design ___ by the client.",
     "opts": [
      "approved",
      "was approved",
      "was approving"
     ],
     "a": "was approved",
     "why": {
      "approved": "ناقص {{be}}، فالصح {{was approved}}.",
      "was approving": "{{was approving}} معناها كان بيوافق، والتصميم هو اللي اتوافق عليه."
     },
     "whyEn": {
      "approved": "The passive needs be, so was approved.",
      "was approving": "That means the client was approving, but the design received the approval."
     }
    },
    {
     "q": "All machines ___ before use.",
     "opts": [
      "must check",
      "must be checked",
      "must checking"
     ],
     "a": "must be checked",
     "why": {
      "must check": "{{must check}} معلوم، والماكينات هي اللي بتتراجع.",
      "must checking": "بعد {{must}} بييجي المصدر، ومع المجهول {{be}} + التصريف التالت."
     },
     "whyEn": {
      "must check": "That is active, but the machines are checked by people.",
      "must checking": "Must takes the base form, and the passive needs be plus the participle."
     }
    },
    {
     "q": "We ___ the shop sign last week.",
     "opts": [
      "repainted",
      "had repainted",
      "had the shop sign repainted"
     ],
     "a": "had the shop sign repainted",
     "why": {
      "repainted": "{{repainted}} معناها إنكم دهنتوا بنفسكم.",
      "had repainted": "{{had repainted}} زمن تام معلوم، مش ترتيب مع حد."
     },
     "whyEn": {
      "repainted": "That says you painted it yourselves.",
      "had repainted": "That is an active perfect, not an arrangement."
     }
    },
    {
     "q": "It ___ that the office will move in June.",
     "opts": [
      "says",
      "is said",
      "is saying"
     ],
     "a": "is said",
     "why": {
      "says": "{{It says}} عن حاجة مكتوبة، والصيغة هنا نقل كلام.",
      "is saying": "{{is saying}} معناها دلوقتي بالظبط."
     },
     "whyEn": {
      "says": "That refers to a text or sign, not to what people say.",
      "is saying": "That means right now, not a general report."
     }
    },
    {
     "q": "The manager is said ___ the offer yesterday.",
     "opts": [
      "to refuse",
      "to have refused",
      "refused"
     ],
     "a": "to have refused",
     "why": {
      "to refuse": "{{yesterday}} ماضي، فلازم المصدر التام.",
      "refused": "بعد {{is said}} بنحتاج {{to}} + المصدر."
     },
     "whyEn": {
      "to refuse": "Yesterday is past, so the perfect infinitive is needed.",
      "refused": "After is said you need to plus the verb."
     }
    }
   ],
   "complete": [
    {
     "q": "The posters ___ (print) yesterday morning.",
     "accept": [
      "were printed"
     ],
     "hint": "ماضي مجهول",
     "hintEn": "a past passive",
     "why": "ماضي + جمع → {{were printed}}.",
     "whyEn": "Past with a plural subject takes were printed."
    },
    {
     "q": "The report ___ (already / send) to the client.",
     "accept": [
      "has already been sent"
     ],
     "hint": "حاضر تام مجهول",
     "hintEn": "a present perfect passive",
     "why": "{{already}} + حاضر تام مجهول → {{has already been sent}}.",
     "whyEn": "Already with a present perfect passive is has already been sent."
    },
    {
     "q": "I ___ (have / my laptop / fix) last month.",
     "accept": [
      "had my laptop fixed"
     ],
     "hint": "حد تاني صلّحه",
     "hintEn": "someone else repaired it",
     "why": "{{had}} + المفعول + التصريف التالت.",
     "whyEn": "Have plus the object plus the participle."
    },
    {
     "q": "The price is expected ___ (rise) next year.",
     "accept": [
      "to rise"
     ],
     "hint": "is expected to",
     "hintEn": "is expected to",
     "why": "{{is expected to}} + المصدر.",
     "whyEn": "Expected takes to plus the base verb."
    }
   ],
   "produce": [
    {
     "prompt": "Describe your printing process in three passive sentences.",
     "ar": "اوصف عملية الطباعة عندك في تلات جمل مجهولة.",
     "model": "The file is checked first. The colours are corrected. The pages are printed and cut."
    },
    {
     "prompt": "Write two sentences with have something done.",
     "ar": "اكتب جملتين بـ{{have something done}}.",
     "model": "I had my business cards printed. We are having the sign repainted."
    }
   ],
   "id": "b2-r5",
   "kind": "revision",
   "part_num": 5,
   "title": {
    "en": "Revision — Part 5",
    "ar": "مراجعة الباب الخامس"
   },
   "part": {
    "num": 5,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "مراجعة الباب الخامس",
   "slug": "r5.html"
  },
  {
   "title": {
    "en": "Reported Statements",
    "ar": "نقل الجمل الخبرية"
   },
   "rule": {
    "en": "When you report what someone said, the verb usually steps one tense back: [[I am busy]] becomes [[She said she was busy]]. Will becomes would, can becomes could, and the present perfect becomes the past perfect. Time and place words move too: today becomes that day, tomorrow becomes the next day. If the situation is still true, you can keep the tense: He said he is busy.",
    "ar": "لما تنقل كلام حد، الفعل عادةً بيرجع خطوة للماضي: {{I am busy}} بتبقى {{She said she was busy}}. و {{will}} بتبقى {{would}}، و {{can}} بتبقى {{could}}، والحاضر التام بيبقى ماضي تام. وكلمات الزمن والمكان بتتغير كمان: {{today}} بتبقى {{that day}} و {{tomorrow}} بتبقى {{the next day}}. ولو الحاجة لسه صح، تقدر تسيب الزمن زي ما هو: {{He said he is busy}}."
   },
   "why": "اللي قال الكلام قاله في وقت غير دلوقتي، فالكلام بيرجع خطوة للماضي مع المتكلم. ولو الحقيقة لسه قايمة، مفيش داعي ترجّعها.",
   "whyEn": "The words were spoken at another time, so the verb steps back to keep the timeline honest. When the fact still holds, the tense can stay.",
   "mistake": {
    "bad": "He said me he was busy.",
    "good": "He said he was busy.",
    "ar": "{{said}} ما بتاخدش مفعول شخص مباشر. لو عايز تذكر اللي كلمته، استعمل {{told}} + الشخص: {{He told me he was busy}}.",
    "en": "Said never takes a person as its object. To name the listener, use told plus the person."
   },
   "table": {
    "title": "One step back",
    "titleAr": "خطوة للماضي",
    "head": {
     "a": "Direct",
     "aAr": "الكلام الأصلي",
     "b": "Reported",
     "bAr": "المنقول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present simple",
      "past simple",
      "I work → he said he worked"
     ],
     [
      "will",
      "would",
      "I will call → he said he would call"
     ],
     [
      "present perfect",
      "past perfect",
      "I have sent → he said he had sent"
     ],
     [
      "can",
      "could",
      "I can help → he said he could help"
     ]
    ]
   },
   "examples": [
    {
     "en": "She said she was busy.",
     "ar": "هي قالت إنها مشغولة.",
     "target": "was"
    },
    {
     "en": "He said he would call me.",
     "ar": "هو قال إنه هيكلمني.",
     "target": "would call"
    },
    {
     "en": "They said they had finished.",
     "ar": "هم قالوا إنهم خلصوا.",
     "target": "had finished"
    },
    {
     "en": "She told me she could help.",
     "ar": "هي قالتلي إنها تقدر تساعد.",
     "target": "could help"
    },
    {
     "en": "He said he was working late.",
     "ar": "هو قال إنه بيشتغل لوقت متأخر.",
     "target": "was working"
    },
    {
     "en": "She said she had seen the file.",
     "ar": "هي قالت إنها شافت الملف.",
     "target": "had seen"
    }
   ],
   "choose": [
    {
     "q": "She said she ___ busy that day.",
     "opts": [
      "is",
      "was",
      "will be"
     ],
     "a": "was",
     "why": {
      "is": "{{is}} حاضر، والكلام اتنقل فبيرجع خطوة للماضي.",
      "will be": "{{will be}} مستقبل، والكلام عن يوم فات."
     },
     "whyEn": {
      "is": "That is present, but reported speech steps back.",
      "will be": "That is future, but the day has passed."
     }
    },
    {
     "q": "He said he ___ me later.",
     "opts": [
      "will call",
      "would call",
      "calls"
     ],
     "a": "would call",
     "why": {
      "will call": "{{will}} بتبقى {{would}} في الكلام المنقول.",
      "calls": "{{calls}} حاضر بسيط، والوعد في المستقبل من وقت الكلام."
     },
     "whyEn": {
      "will call": "Will becomes would in reported speech.",
      "calls": "That is present simple, but the promise was about the future."
     }
    },
    {
     "q": "They said they ___ the order already.",
     "opts": [
      "have sent",
      "had sent",
      "send"
     ],
     "a": "had sent",
     "why": {
      "have sent": "الحاضر التام بيبقى ماضي تام في النقل.",
      "send": "{{send}} مصدر، ومكانه مش هنا."
     },
     "whyEn": {
      "have sent": "The present perfect becomes the past perfect.",
      "send": "That is the base form, which cannot carry the tense."
     }
    },
    {
     "q": "He ___ me he was late.",
     "opts": [
      "said",
      "told",
      "said to"
     ],
     "a": "told",
     "why": {
      "said": "{{said}} ما بتاخدش مفعول شخص بعدها.",
      "said to": "{{said to me}} صح في الإنجليزية البريطانية، لكن مع {{me}} بعدها في الجملة دي الترتيب مش مظبوط."
     },
     "whyEn": {
      "said": "Said cannot take a person as its object.",
      "said to": "Said to me is possible on its own, but with this word order told is the correct choice."
     }
    }
   ],
   "complete": [
    {
     "q": "She said she ___ (be) at the office.",
     "accept": [
      "was"
     ],
     "hint": "خطوة للماضي",
     "hintEn": "one step back",
     "why": "{{be}} في الحاضر → {{was}}.",
     "whyEn": "The present of be becomes was."
    },
    {
     "q": "He told me he ___ (can) help.",
     "accept": [
      "could"
     ],
     "hint": "can → could",
     "hintEn": "can to could",
     "why": "{{can}} بتبقى {{could}}.",
     "whyEn": "Can becomes could."
    },
    {
     "q": "They said they ___ (finish) the work.",
     "accept": [
      "had finished"
     ],
     "hint": "present perfect → past perfect",
     "hintEn": "present perfect to past perfect",
     "why": "الحاضر التام → {{had finished}}.",
     "whyEn": "The present perfect becomes had finished."
    },
    {
     "q": "She said she ___ (will) send the file.",
     "accept": [
      "would"
     ],
     "hint": "will → would",
     "hintEn": "will to would",
     "why": "{{will}} بتبقى {{would}}.",
     "whyEn": "Will becomes would."
    }
   ],
   "produce": [
    {
     "prompt": "Report what a client said about a deadline.",
     "ar": "انقل كلام عميل عن ميعاد التسليم.",
     "model": "The client said he needed the posters by Friday."
    },
    {
     "prompt": "Report a promise.",
     "ar": "انقل وعد.",
     "model": "She told me she would send the payment on Monday."
    },
    {
     "prompt": "Report something that is still true, keeping the present tense.",
     "ar": "انقل حاجة لسه صح وسيب الزمن حاضر.",
     "model": "He said he works at a printing company."
    }
   ],
   "id": "b2-21",
   "num": 21,
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "نقل الجمل الخبرية",
   "slug": "u21.html"
  },
  {
   "title": {
    "en": "Reported Questions",
    "ar": "نقل الأسئلة"
   },
   "rule": {
    "en": "A reported question keeps the question word but loses the question order: [[Where do you work?]] becomes [[She asked where I worked]]. Use [[if]] or [[whether]] when there is no question word: [[He asked if I was ready]]. There is no do or did, and no question mark.",
    "ar": "السؤال المنقول بيسيب أداة الاستفهام وبيغيّر ترتيب السؤال: {{Where do you work?}} بتبقى {{She asked where I worked}}. ولو مفيش أداة استفهام، بنستخدم {{if}} أو {{whether}}: {{He asked if I was ready}}. و {{do}} و {{did}} بيختفوا، وعلامة الاستفهام كمان."
   },
   "why": "السؤال المنقول مش سؤال، ده خبر عن سؤال. عشان كده ترتيب الفاعل والفعل بيرجع طبيعي، والفعل المساعد المؤقت {{do}} بيختفي.",
   "whyEn": "A reported question is not a question any more, it reports one. So the subject comes before the verb and the temporary do disappears.",
   "mistake": {
    "bad": "She asked me where did I work.",
    "good": "She asked me where I worked.",
    "ar": "بعد {{asked}} بنرجع ترتيب الجملة الخبرية، و {{did}} بتختفي والزمن بيرجع خطوة: {{where I worked}}.",
    "en": "After asked the word order becomes a statement, did disappears, and the verb steps back."
   },
   "table": {
    "title": "Statement order",
    "titleAr": "ترتيب الجملة الخبرية",
    "head": {
     "a": "Question type",
     "aAr": "نوع السؤال",
     "b": "Reported form",
     "bAr": "الصيغة المنقولة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "with a question word",
      "ask + word + subject + verb",
      "She asked where I worked."
     ],
     [
      "yes or no question",
      "ask if / whether",
      "He asked if I was ready."
     ],
     [
      "no do or did",
      "verb steps back",
      "She asked what I wanted."
     ]
    ]
   },
   "examples": [
    {
     "en": "She asked where I worked.",
     "ar": "هي سألتني بشتغل فين.",
     "target": "where I worked"
    },
    {
     "en": "He asked if I was ready.",
     "ar": "هو سألني إذا كنت جاهز.",
     "target": "if I was ready"
    },
    {
     "en": "They asked when the order would arrive.",
     "ar": "هم سألوا الطلب هيوصل إمتى.",
     "target": "would arrive"
    },
    {
     "en": "She asked whether I had sent the file.",
     "ar": "هي سألت إذا كنت بعت الملف.",
     "target": "whether I had sent"
    },
    {
     "en": "He asked what the price was.",
     "ar": "هو سأل السعر كام.",
     "target": "what the price was"
    },
    {
     "en": "I asked him how long it would take.",
     "ar": "أنا سألته هياخد وقت قد إيه.",
     "target": "how long it would take"
    }
   ],
   "choose": [
    {
     "q": "She asked me where I ___.",
     "opts": [
      "work",
      "worked",
      "did work"
     ],
     "a": "worked",
     "why": {
      "work": "{{work}} حاضر، والسؤال المنقول بيرجع خطوة للماضي.",
      "did work": "{{did}} بتختفي في السؤال المنقول."
     },
     "whyEn": {
      "work": "That is present, but reported speech steps back.",
      "did work": "Did disappears in a reported question."
     }
    },
    {
     "q": "He asked ___ I had sent the invoice.",
     "opts": [
      "if",
      "that",
      "do"
     ],
     "a": "if",
     "why": {
      "that": "{{that}} بتدخل في نقل الجمل الخبرية، والسؤال بلا أداة بياخد {{if}}.",
      "do": "{{do}} مش بتدخل بعد {{asked}}."
     },
     "whyEn": {
      "that": "That reports a statement, not a yes or no question.",
      "do": "Do does not follow asked."
     }
    },
    {
     "q": "They asked when the delivery ___ arrive.",
     "opts": [
      "would",
      "will",
      "are"
     ],
     "a": "would",
     "why": {
      "will": "{{will}} بتبقى {{would}} في النقل.",
      "did": "{{did}} مش بتدخل مع {{when}} في السؤال المنقول."
     },
     "whyEn": {
      "will": "Will becomes would.",
      "did": "Did does not belong after when in a reported question."
     }
    },
    {
     "q": "She asked what time ___.",
     "opts": [
      "was the meeting",
      "the meeting was",
      "did the meeting"
     ],
     "a": "the meeting was",
     "why": {
      "was the meeting": "ده ترتيب سؤال، والسؤال المنقول بياخد ترتيب خبر.",
      "did the meeting": "{{did}} بتختفي في النقل."
     },
     "whyEn": {
      "was the meeting": "That is question order; reported questions use statement order.",
      "did the meeting": "Did disappears in reported speech."
     }
    }
   ],
   "complete": [
    {
     "q": "She asked me where I ___ (live).",
     "accept": [
      "lived"
     ],
     "hint": "خطوة للماضي",
     "hintEn": "one step back",
     "why": "{{live}} بتبقى {{lived}}.",
     "whyEn": "Live becomes lived."
    },
    {
     "q": "He asked ___ (if) I could help.",
     "accept": [
      "if"
     ],
     "hint": "سؤال بلا أداة",
     "hintEn": "a yes or no question",
     "why": "سؤال بلا أداة استفهام → {{if}}.",
     "whyEn": "A yes or no question takes if."
    },
    {
     "q": "They asked how much it ___ (cost).",
     "accept": [
      "cost"
     ],
     "hint": "cost زي ما هي",
     "hintEn": "cost stays the same",
     "why": "{{cost}} ماضيها زي حاضرها → {{cost}}.",
     "whyEn": "The past of cost is cost."
    },
    {
     "q": "She asked whether I ___ (see) the message.",
     "accept": [
      "had seen"
     ],
     "hint": "present perfect → past perfect",
     "hintEn": "present perfect to past perfect",
     "why": "الحاضر التام → {{had seen}}.",
     "whyEn": "The present perfect becomes had seen."
    }
   ],
   "produce": [
    {
     "prompt": "Report a question a client asked about the price.",
     "ar": "انقل سؤال عميل عن السعر.",
     "model": "The client asked how much the posters would cost."
    },
    {
     "prompt": "Report a yes or no question with if.",
     "ar": "انقل سؤال بلا أداة بـ{{if}}.",
     "model": "He asked if we could deliver on Thursday."
    },
    {
     "prompt": "Report a question about the past.",
     "ar": "انقل سؤال عن الماضي.",
     "model": "She asked whether I had sent the invoice."
    }
   ],
   "id": "b2-22",
   "num": 22,
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "نقل الأسئلة",
   "slug": "u22.html"
  },
  {
   "title": {
    "en": "Reported Commands and Requests",
    "ar": "نقل الأوامر والطلبات"
   },
   "rule": {
    "en": "Commands and requests become [[tell]] or [[ask]] + person + to + verb: [[Close the door]] becomes [[She told me to close the door]]. Negatives use [[not to]]: He told me not to wait. Requests are softer with [[ask]]: She asked me to send the file. Advice uses [[advise]]: He advised me to check the price.",
    "ar": "الأوامر والطلبات بتبقى {{tell}} أو {{ask}} + الشخص + {{to}} + الفعل: {{Close the door}} بتبقى {{She told me to close the door}}. والنفي بيبقى {{not to}}: {{He told me not to wait}}. والطلب ألطف بـ{{ask}}: {{She asked me to send the file}}. والنصيحة بـ{{advise}}: {{He advised me to check the price}}."
   },
   "why": "الأمر مش جملة بننقلها زي ما هي، ده فعل بنطلبه من شخص. عشان كده بيتحول لـ{{tell}} أو {{ask}} + الشخص + {{to}} + الفعل.",
   "whyEn": "A command is not a sentence to copy, it is an action aimed at a person. So it becomes tell or ask plus the person plus to plus the verb.",
   "mistake": {
    "bad": "She told me close the door.",
    "good": "She told me to close the door.",
    "ar": "بعد {{told me}} لازم {{to}} قبل الفعل. من غيرها الجملة ناقصة.",
    "en": "After told me you need to before the verb. Without it the sentence is incomplete."
   },
   "table": {
    "title": "Four patterns",
    "titleAr": "أربع صيغ",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "command",
      "tell + person + to + verb",
      "She told me to close the door."
     ],
     [
      "negative command",
      "tell + person + not to + verb",
      "He told me not to wait."
     ],
     [
      "request",
      "ask + person + to + verb",
      "She asked me to send the file."
     ],
     [
      "advice",
      "advise + person + to + verb",
      "He advised me to check the price."
     ]
    ]
   },
   "examples": [
    {
     "en": "She told me to close the door.",
     "ar": "هي قالتلي أقفل الباب.",
     "target": "to close"
    },
    {
     "en": "He told me not to wait.",
     "ar": "هو قالي ما أستناش.",
     "target": "not to wait"
    },
    {
     "en": "She asked me to send the file.",
     "ar": "هي طلبت مني أبعت الملف.",
     "target": "asked me to send"
    },
    {
     "en": "He advised me to check the price.",
     "ar": "هو نصحني أراجع السعر.",
     "target": "advised me to check"
    },
    {
     "en": "They asked us to wait outside.",
     "ar": "هم طلبوا مننا نستنى بره.",
     "target": "asked us to wait"
    },
    {
     "en": "The manager told the team to start early.",
     "ar": "المدير قال للفريق يبدأوا بدري.",
     "target": "told the team to start"
    }
   ],
   "choose": [
    {
     "q": "She told me ___ the invoice.",
     "opts": [
      "send",
      "to send",
      "sending"
     ],
     "a": "to send",
     "why": {
      "send": "بعد {{told me}} لازم {{to}}.",
      "sending": "{{-ing}} مش بييجي بعد {{told me}}."
     },
     "whyEn": {
      "send": "Told me needs to before the verb.",
      "sending": "The -ing form does not follow told me."
     }
    },
    {
     "q": "He told me ___ for him.",
     "opts": [
      "don't wait",
      "not to wait",
      "not wait"
     ],
     "a": "not to wait",
     "why": {
      "don't wait": "{{don't}} بتاعة الكلام المباشر، وفي النقل بتبقى {{not to}}.",
      "not wait": "لازم {{to}} بعد {{not}} في النقل."
     },
     "whyEn": {
      "don't wait": "That is direct speech; reported it becomes not to.",
      "not wait": "The pattern is not to plus the verb."
     }
    },
    {
     "q": "The client ___ us to call back.",
     "opts": [
      "said",
      "asked",
      "told to"
     ],
     "a": "asked",
     "why": {
      "said": "{{said}} ما بتاخدش مفعول شخص بعدها.",
      "told to": "{{told}} بتاخد الشخص من غير {{to}} بعده مباشرة."
     },
     "whyEn": {
      "said": "Said cannot take a person as its object.",
      "told to": "Told takes the person directly, without to."
     }
    },
    {
     "q": "She ___ me to check the figures.",
     "opts": [
      "advised",
      "said",
      "told that"
     ],
     "a": "advised",
     "why": {
      "said": "{{said}} ما بتاخدش {{me to}}.",
      "told that": "{{told that}} بتبقى جملة كاملة بعدها، مش {{to}}."
     },
     "whyEn": {
      "said": "Said cannot take me to.",
      "told that": "Told that introduces a clause, not a to-infinitive."
     }
    }
   ],
   "complete": [
    {
     "q": "She told me ___ (close) the door.",
     "accept": [
      "to close"
     ],
     "hint": "to + فعل",
     "hintEn": "to plus the verb",
     "why": "{{told me}} + {{to close}}.",
     "whyEn": "Told me takes to plus the verb."
    },
    {
     "q": "He asked me ___ (not / wait) for him.",
     "accept": [
      "not to wait"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "النفي في النقل → {{not to wait}}.",
     "whyEn": "The reported negative is not to wait."
    },
    {
     "q": "They advised us ___ (book) early.",
     "accept": [
      "to book"
     ],
     "hint": "نصيحة",
     "hintEn": "advice",
     "why": "{{advised us}} + {{to book}}.",
     "whyEn": "Advised us takes to plus the verb."
    },
    {
     "q": "The manager told the team ___ (start) at eight.",
     "accept": [
      "to start"
     ],
     "hint": "أمر",
     "hintEn": "a command",
     "why": "{{told the team}} + {{to start}}.",
     "whyEn": "Told the team takes to plus the verb."
    }
   ],
   "produce": [
    {
     "prompt": "Report a command from your manager.",
     "ar": "انقل أمر من مديرك.",
     "model": "The manager told us to finish the order before six."
    },
    {
     "prompt": "Report a request.",
     "ar": "انقل طلب.",
     "model": "The client asked me to send the design again."
    },
    {
     "prompt": "Report a piece of advice with not to.",
     "ar": "انقل نصيحة بـ{{not to}}.",
     "model": "He advised me not to print before the approval."
    }
   ],
   "id": "b2-23",
   "num": 23,
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "نقل الأوامر والطلبات",
   "slug": "u23.html"
  },
  {
   "title": {
    "en": "Reporting Verbs",
    "ar": "أفعال النقل"
   },
   "rule": {
    "en": "Each reporting verb has its own pattern. [[offer]], [[promise]] and [[refuse]] take to + verb: He offered to help. [[suggest]] and [[recommend]] take -ing: She suggested checking the price. [[warn]] and [[remind]] take person + to + verb: They warned us to check the address. [[admit]] and [[deny]] take -ing or that.",
    "ar": "كل فعل نقل ليه صيغته. {{offer}} و {{promise}} و {{refuse}} بياخدوا {{to}} + الفعل: {{He offered to help}}. و {{suggest}} و {{recommend}} بياخدوا {{-ing}}: {{She suggested checking the price}}. و {{warn}} و {{remind}} بياخدوا الشخص + {{to}} + الفعل: {{They warned us to check the address}}. و {{admit}} و {{deny}} بياخدوا {{-ing}} أو {{that}}."
   },
   "why": "الفعل اللي بتنقل بيه هو اللي بيحدد الصيغة اللي بعده. عشان كده لازم تتعلم كل فعل مع صيغته، مش الصيغة لوحدها.",
   "whyEn": "The reporting verb decides the pattern that follows. That is why each verb has to be learned with its own form, not as a general rule.",
   "mistake": {
    "bad": "He suggested me to check the price.",
    "good": "He suggested checking the price.",
    "ar": "{{suggest}} ما بتاخدش مفعول شخص + {{to}}. الصيغة الصح {{suggest}} + {{-ing}}، أو {{suggest that}} + جملة.",
    "en": "Suggest never takes a person plus to. The patterns are suggest + -ing or suggest that plus a clause."
   },
   "table": {
    "title": "Which pattern",
    "titleAr": "أنهي صيغة",
    "head": {
     "a": "Verb",
     "aAr": "الفعل",
     "b": "Pattern",
     "bAr": "الصيغة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "offer, promise, refuse",
      "to + verb",
      "He offered to help."
     ],
     [
      "suggest, recommend",
      "-ing",
      "She suggested checking the price."
     ],
     [
      "warn, remind",
      "person + to + verb",
      "They warned us to check the address."
     ],
     [
      "admit, deny",
      "-ing or that",
      "He admitted making a mistake."
     ]
    ]
   },
   "examples": [
    {
     "en": "He offered to help.",
     "ar": "هو عرض يساعد.",
     "target": "offered to help"
    },
    {
     "en": "She promised to send it today.",
     "ar": "هي وعدت تبعتة النهاردة.",
     "target": "promised to send"
    },
    {
     "en": "She suggested checking the price.",
     "ar": "هي اقترحت نراجع السعر.",
     "target": "suggested checking"
    },
    {
     "en": "They warned us to check the address.",
     "ar": "هم حذّرونا نراجع العنوان.",
     "target": "warned us to check"
    },
    {
     "en": "He admitted making a mistake.",
     "ar": "هو اعترف إنه عمل غلطة.",
     "target": "admitted making"
    },
    {
     "en": "They refused to accept the order.",
     "ar": "هم رفضوا ياخدوا الطلب.",
     "target": "refused to accept"
    }
   ],
   "choose": [
    {
     "q": "He ___ to help with the printing.",
     "opts": [
      "offered",
      "suggested",
      "advised"
     ],
     "a": "offered",
     "why": {
      "suggested": "{{suggested}} ما بتاخدش {{to}} + الفعل.",
      "advised": "{{advised}} محتاجة مفعول شخص بعدها."
     },
     "whyEn": {
      "suggested": "Suggest does not take to plus a verb.",
      "advised": "Advised needs a person as its object."
     }
    },
    {
     "q": "She ___ checking the price first.",
     "opts": [
      "suggested",
      "promised",
      "warned"
     ],
     "a": "suggested",
     "why": {
      "promised": "{{promised}} بتاخد {{to}} + الفعل، مش {{-ing}}.",
      "warned": "{{warned}} بتاخد مفعول شخص + {{to}}."
     },
     "whyEn": {
      "promised": "Promise takes to plus a verb, not -ing.",
      "warned": "Warn takes a person plus to."
     }
    },
    {
     "q": "They warned us ___ the address.",
     "opts": [
      "check",
      "to check",
      "checking"
     ],
     "a": "to check",
     "why": {
      "check": "{{warned us}} بتحتاج {{to}} قبل الفعل.",
      "checking": "{{-ing}} مش بييجي بعد {{warned us}}."
     },
     "whyEn": {
      "check": "Warned us needs to before the verb.",
      "checking": "The -ing form does not follow warned us."
     }
    },
    {
     "q": "He ___ making a mistake.",
     "opts": [
      "admitted",
      "offered",
      "refused"
     ],
     "a": "admitted",
     "why": {
      "offered": "{{offered}} بتاخد {{to}} + الفعل.",
      "refused": "{{refused}} بتاخد {{to}} + الفعل."
     },
     "whyEn": {
      "offered": "Offer takes to plus a verb.",
      "refused": "Refuse takes to plus a verb."
     }
    }
   ],
   "complete": [
    {
     "q": "She ___ (suggest) waiting for the approval.",
     "accept": [
      "suggested"
     ],
     "hint": "suggest + -ing",
     "hintEn": "suggest + -ing",
     "why": "{{suggest}} + {{-ing}} → {{suggested waiting}}.",
     "whyEn": "Suggest takes the -ing form."
    },
    {
     "q": "They ___ (refuse) to accept the late order.",
     "accept": [
      "refused"
     ],
     "hint": "to + فعل",
     "hintEn": "to plus the verb",
     "why": "{{refuse}} + {{to}} → {{refused to accept}}.",
     "whyEn": "Refuse takes to plus the verb."
    },
    {
     "q": "He ___ (promise) to call the client.",
     "accept": [
      "promised"
     ],
     "hint": "وعد",
     "hintEn": "a promise",
     "why": "{{promise}} + {{to}} → {{promised to call}}.",
     "whyEn": "Promise takes to plus the verb."
    },
    {
     "q": "The manager ___ (remind) us to save the file.",
     "accept": [
      "reminded"
     ],
     "hint": "شخص + to",
     "hintEn": "person + to",
     "why": "{{remind}} + الشخص + {{to}} → {{reminded us to save}}.",
     "whyEn": "Remind takes a person plus to."
    }
   ],
   "produce": [
    {
     "prompt": "Report an offer and a refusal.",
     "ar": "انقل عرض ورفض.",
     "model": "He offered to reprint the posters. They refused to pay for the second print."
    },
    {
     "prompt": "Report a suggestion with -ing.",
     "ar": "انقل اقتراح بصيغة {{-ing}}.",
     "model": "She suggested calling the supplier before Friday."
    },
    {
     "prompt": "Report a warning.",
     "ar": "انقل تحذير.",
     "model": "The technician warned us not to open the machine."
    }
   ],
   "id": "b2-24",
   "num": 24,
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "أفعال النقل",
   "slug": "u24.html"
  },
  {
   "summary": [
    {
     "en": "Reported statements step one tense back, and time words move with them.",
     "ar": "الجمل الخبرية المنقولة بترجع خطوة للماضي، وكلمات الزمن بتتحرك معاها."
    },
    {
     "en": "Reported questions take statement order, drop do and did, and use if or whether for yes or no questions.",
     "ar": "الأسئلة المنقولة بتاخد ترتيب الجملة الخبرية، وبتشيل {{do}} و {{did}}، وبتستخدم {{if}} أو {{whether}} في أسئلة نعم ولا."
    },
    {
     "en": "Commands and requests become tell or ask plus the person plus to plus the verb, and not to for negatives.",
     "ar": "الأوامر والطلبات بتبقى {{tell}} أو {{ask}} + الشخص + {{to}} + الفعل، و {{not to}} في النفي."
    },
    {
     "en": "Reporting verbs carry their own patterns: offer to, suggest -ing, warn someone to, admit -ing.",
     "ar": "كل فعل نقل ليه صيغته: {{offer to}} و {{suggest -ing}} و {{warn someone to}} و {{admit -ing}}."
    }
   ],
   "mistake": {
    "bad": "She asked me where did I work, and he suggested me to check the price.",
    "good": "She asked me where I worked, and he suggested checking the price.",
    "ar": "السؤال المنقول بيشيل {{did}} ويرجع ترتيب الخبر، و {{suggest}} بياخد {{-ing}} مش مفعول شخص + {{to}}.",
    "en": "A reported question drops did and uses statement order, and suggest takes the -ing form, not a person plus to."
   },
   "examples": [
    {
     "en": "The client said he would send the deposit.",
     "ar": "العميل قال إنه هيبعت العربون.",
     "target": "would send"
    },
    {
     "en": "She told me she had finished the design.",
     "ar": "هي قالتلي إنها خلصت التصميم.",
     "target": "had finished"
    },
    {
     "en": "He asked if the samples had arrived.",
     "ar": "هو سأل إذا كانت العينات وصلت.",
     "target": "if the samples had arrived"
    },
    {
     "en": "She asked where I bought the paper.",
     "ar": "هي سألتني جبت الورق منين.",
     "target": "where I bought"
    },
    {
     "en": "The manager told us to start at eight.",
     "ar": "المدير قالنا نبدأ الساعة تمانية.",
     "target": "told us to start"
    },
    {
     "en": "He offered to call the supplier.",
     "ar": "هو عرض يتصل بالمورد.",
     "target": "offered to call"
    }
   ],
   "choose": [
    {
     "q": "She said she ___ the file that morning.",
     "opts": [
      "sends",
      "had sent",
      "will send"
     ],
     "a": "had sent",
     "why": {
      "sends": "{{sends}} حاضر، والكلام عن صباح فات.",
      "will send": "{{will send}} مستقبل، والكلام منقول عن الماضي."
     },
     "whyEn": {
      "sends": "That is present, but the morning has passed.",
      "will send": "That is future, but this reports a past morning."
     }
    },
    {
     "q": "He asked me ___ I had checked the figures.",
     "opts": [
      "if",
      "that",
      "what"
     ],
     "a": "if",
     "why": {
      "that": "{{that}} للجمل الخبرية، والسؤال بلا أداة بياخد {{if}}.",
      "what": "{{what}} بتحتاج معنى مفقود، والجملة كاملة."
     },
     "whyEn": {
      "that": "That reports a statement, not a yes or no question.",
      "what": "What would need a missing piece, but the clause is complete."
     }
    },
    {
     "q": "They told us ___ the machine after six.",
     "opts": [
      "not use",
      "not to use",
      "don't use"
     ],
     "a": "not to use",
     "why": {
      "not use": "لازم {{to}} بعد {{not}}.",
      "don't use": "{{don't}} بتاعة الكلام المباشر."
     },
     "whyEn": {
      "not use": "The pattern needs to after not.",
      "don't use": "That is direct speech, not reported."
     }
    },
    {
     "q": "She suggested ___ the supplier first.",
     "opts": [
      "to call",
      "calling",
      "us to call"
     ],
     "a": "calling",
     "why": {
      "to call": "{{suggest}} ما بتاخدش {{to}} + الفعل.",
      "us to call": "{{suggest}} ما بتاخدش مفعول شخص + {{to}}."
     },
     "whyEn": {
      "to call": "Suggest does not take to plus a verb.",
      "us to call": "Suggest does not take a person plus to."
     }
    },
    {
     "q": "He ___ to send the design again.",
     "opts": [
      "offered",
      "suggested",
      "admitted"
     ],
     "a": "offered",
     "why": {
      "suggested": "{{suggested}} بتاخد {{-ing}}.",
      "admitted": "{{admitted}} بتاخد {{-ing}} أو {{that}}."
     },
     "whyEn": {
      "suggested": "Suggest takes the -ing form.",
      "admitted": "Admit takes -ing or that."
     }
    }
   ],
   "complete": [
    {
     "q": "She told me she ___ (be) at the workshop.",
     "accept": [
      "was"
     ],
     "hint": "خطوة للماضي",
     "hintEn": "one step back",
     "why": "{{be}} → {{was}}.",
     "whyEn": "The present of be becomes was."
    },
    {
     "q": "He asked where I ___ (buy) the paper.",
     "accept": [
      "bought"
     ],
     "hint": "سؤال منقول",
     "hintEn": "a reported question",
     "why": "{{buy}} → {{bought}}، وترتيب الخبر.",
     "whyEn": "Buy becomes bought in statement order."
    },
    {
     "q": "The client asked us ___ (send) the invoice today.",
     "accept": [
      "to send"
     ],
     "hint": "طلب",
     "hintEn": "a request",
     "why": "{{asked us}} + {{to send}}.",
     "whyEn": "Asked us takes to plus the verb."
    },
    {
     "q": "She ___ (promise) to check the colours.",
     "accept": [
      "promised"
     ],
     "hint": "وعد",
     "hintEn": "a promise",
     "why": "{{promise}} + {{to}} → {{promised to check}}.",
     "whyEn": "Promise takes to plus the verb."
    }
   ],
   "produce": [
    {
     "prompt": "Report a short conversation with a client: one statement, one question, one request.",
     "ar": "انقل محادثة قصيرة مع عميل: جملة خبرية وسؤال وطلب.",
     "model": "The client said he liked the design. He asked if we could deliver on Monday. He asked us to send the invoice by email."
    },
    {
     "prompt": "Report three things your manager told you, using different reporting verbs.",
     "ar": "انقل تلات حاجات قالها لك مديرك بأفعال نقل مختلفة.",
     "model": "He reminded me to back up the files, he suggested checking the colours twice, and he offered to call the supplier."
    }
   ],
   "id": "b2-r6",
   "kind": "revision",
   "part_num": 6,
   "title": {
    "en": "Revision — Part 6",
    "ar": "مراجعة الباب السادس"
   },
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "مراجعة الباب السادس",
   "slug": "r6.html"
  },
  {
   "title": {
    "en": "Defining Relative Clauses",
    "ar": "الجمل الوصفية المحددة"
   },
   "rule": {
    "en": "A defining relative clause says which person or thing you mean: [[The man who called is our printer]]. Use [[who]] for people, [[which]] for things, [[that]] for both, [[where]] for places and [[whose]] for possession. When the pronoun is the object of the clause, it can be left out: The file I sent yesterday arrived.",
    "ar": "الجملة الوصفية المحددة بتقول مين أو إيه بالظبط اللي تقصده: {{The man who called is our printer}}. استعمل {{who}} للأشخاص، و {{which}} للأشياء، و {{that}} للاتنين، و {{where}} للأماكن، و {{whose}} للملكية. ولما الضمير يبقى مفعول في الجملة الوصفية، ممكن تشيله: {{The file I sent yesterday arrived}}."
   },
   "why": "من غير الجملة الوصفية الكلام يبقى عام ومش واضح مين المقصود. والضمير بيختفي لو هو مفعول، لأن الترتيب لوحده بيوضح المعنى.",
   "whyEn": "Without the clause the sentence is vague about who or what you mean. The pronoun can disappear when it is the object, because the word order already shows the job it does.",
   "mistake": {
    "bad": "The man which called is our printer.",
    "good": "The man who called is our printer.",
    "ar": "{{which}} للأشياء، و {{who}} للأشخاص. و {{that}} تنفع للاتنين في الجمل المحددة.",
    "en": "Which is for things and who is for people. That works for both in defining clauses."
   },
   "table": {
    "title": "Which pronoun",
    "titleAr": "أنهي ضمير",
    "head": {
     "a": "Refers to",
     "aAr": "بيرجع لـ",
     "b": "Pronoun",
     "bAr": "الضمير",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "a person",
      "who / that",
      "The man who called is our printer."
     ],
     [
      "a thing",
      "which / that",
      "The file which I sent arrived."
     ],
     [
      "a place",
      "where",
      "The shop where we print is closed."
     ],
     [
      "possession",
      "whose",
      "The client whose order was late called."
     ]
    ]
   },
   "examples": [
    {
     "en": "The man who called is our printer.",
     "ar": "الراجل اللي اتصل هو المطبعة بتاعتنا.",
     "target": "who"
    },
    {
     "en": "The file which I sent arrived.",
     "ar": "الملف اللي بعتّه وصل.",
     "target": "which"
    },
    {
     "en": "The shop where we print is closed.",
     "ar": "المحل اللي بنطبع فيه مقفول.",
     "target": "where"
    },
    {
     "en": "The client whose order was late called.",
     "ar": "العميل اللي طلبه اتأخر اتصل.",
     "target": "whose"
    },
    {
     "en": "The posters that we printed yesterday are ready.",
     "ar": "البوسترات اللي طبعناها امبارح جاهزة.",
     "target": "that"
    },
    {
     "en": "The machine that broke down is being repaired.",
     "ar": "الماكينة اللي باظت بتتصلح.",
     "target": "that"
    }
   ],
   "choose": [
    {
     "q": "The man ___ called is our printer.",
     "opts": [
      "which",
      "who",
      "whose"
     ],
     "a": "who",
     "why": {
      "which": "{{which}} للأشياء، والكلام عن شخص.",
      "whose": "{{whose}} للملكية، ومحتاجة اسم بعدها."
     },
     "whyEn": {
      "which": "Which is for things, but this is a person.",
      "whose": "Whose shows possession and needs a noun after it."
     }
    },
    {
     "q": "The file ___ I sent yesterday arrived.",
     "opts": [
      "who",
      "which",
      "whose"
     ],
     "a": "which",
     "why": {
      "who": "{{who}} للأشخاص، والملف شيء.",
      "whose": "{{whose}} ملكية، والجملة مش عن ملكية."
     },
     "whyEn": {
      "who": "Who is for people, but the file is a thing.",
      "whose": "Whose shows possession, which is not the meaning here."
     }
    },
    {
     "q": "The shop ___ we print is closed today.",
     "opts": [
      "which",
      "where",
      "who"
     ],
     "a": "where",
     "why": {
      "which": "{{which}} بتحتاج فاعل أو مفعول بعدها، والمكان محتاج {{where}}.",
      "who": "{{who}} للأشخاص، والمحل مكان."
     },
     "whyEn": {
      "which": "Which would need a subject or object, but the clause is about a place.",
      "who": "Who is for people, but the shop is a place."
     }
    },
    {
     "q": "The client ___ order was late called.",
     "opts": [
      "who",
      "which",
      "whose"
     ],
     "a": "whose",
     "why": {
      "who": "{{who}} ما بتملكش الاسم اللي بعدها.",
      "which": "{{which}} للأشياء، والعميل شخص."
     },
     "whyEn": {
      "who": "Who cannot attach to a noun like that.",
      "which": "Which is for things, but the client is a person."
     }
    }
   ],
   "complete": [
    {
     "q": "The woman ___ (who) answered the phone was helpful.",
     "accept": [
      "who",
      "that"
     ],
     "hint": "شخص",
     "hintEn": "a person",
     "why": "شخص → {{who}} أو {{that}}.",
     "whyEn": "A person takes who or that."
    },
    {
     "q": "This is the machine ___ (that) prints the posters.",
     "accept": [
      "that",
      "which"
     ],
     "hint": "شيء",
     "hintEn": "a thing",
     "why": "شيء → {{that}} أو {{which}}.",
     "whyEn": "A thing takes that or which."
    },
    {
     "q": "The office ___ (where) we work is small.",
     "accept": [
      "where"
     ],
     "hint": "مكان",
     "hintEn": "a place",
     "why": "مكان → {{where}}.",
     "whyEn": "A place takes where."
    },
    {
     "q": "The designer ___ (whose) work I like is Egyptian.",
     "accept": [
      "whose"
     ],
     "hint": "ملكية",
     "hintEn": "possession",
     "why": "ملكية → {{whose}} + الاسم.",
     "whyEn": "Possession takes whose plus the noun."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a person with who.",
     "ar": "اوصف شخص بـ{{who}}.",
     "model": "The designer who made our logo is a friend of mine."
    },
    {
     "prompt": "Describe a place with where.",
     "ar": "اوصف مكان بـ{{where}}.",
     "model": "The shop where we buy paper is near the station."
    },
    {
     "prompt": "Describe a thing with that, then say it again without the pronoun.",
     "ar": "اوصف شيء بـ{{that}}، وبعدين قولها تاني من غير الضمير.",
     "model": "The file that I sent yesterday was the final one. The file I sent yesterday was the final one."
    }
   ],
   "id": "b2-25",
   "num": 25,
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "الجمل الوصفية المحددة",
   "slug": "u25.html"
  },
  {
   "title": {
    "en": "Non-defining Relative Clauses",
    "ar": "الجمل الوصفية غير المحددة"
   },
   "rule": {
    "en": "A non-defining clause adds extra information you could remove: [[My manager, who started last year, is leaving]]. It sits between commas, takes [[who]] or [[which]] but never [[that]], and the pronoun can never be left out. It can also comment on the whole sentence: He arrived late, which annoyed the client.",
    "ar": "الجملة الوصفية غير المحددة بتضيف معلومة زيادة تقدر تشيلها: {{My manager, who started last year, is leaving}}. بتتحط بين فاصلتين، وبتاخد {{who}} أو {{which}} ومش {{that}} أبدًا، والضمير ما بيتشالش. وممكن كمان تعلّق على الجملة كلها: {{He arrived late, which annoyed the client}}."
   },
   "why": "الفاصلة هي اللي بتفرّق. بين الفاصلتين معلومة زيادة مش بتحدد مين بالظبط، عشان كده {{that}} ما تنفعش والضمير ما بيتشالش.",
   "whyEn": "The commas do the work. What sits between them is extra detail that does not identify anybody, so that is impossible and the pronoun must stay.",
   "mistake": {
    "bad": "My manager, that started last year, is leaving.",
    "good": "My manager, who started last year, is leaving.",
    "ar": "{{that}} ما بتدخلش جملة بين فاصلتين. استعمل {{who}} للأشخاص و {{which}} للأشياء.",
    "en": "That never sits in a clause between commas. Use who for people and which for things."
   },
   "table": {
    "title": "Extra information",
    "titleAr": "معلومة زيادة",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "extra detail about a person",
      "comma + who + comma",
      "My manager, who started last year, is leaving."
     ],
     [
      "extra detail about a thing",
      "comma + which + comma",
      "The catalogue, which I sent, is new."
     ],
     [
      "comment on the whole clause",
      "comma + which",
      "He arrived late, which annoyed the client."
     ]
    ]
   },
   "examples": [
    {
     "en": "My manager, who started last year, is leaving.",
     "ar": "مديري، اللي بدأ السنة اللي فاتت، ماشي.",
     "target": "who"
    },
    {
     "en": "The catalogue, which I sent yesterday, is new.",
     "ar": "الكتالوج، اللي بعتّه امبارح، جديد.",
     "target": "which"
    },
    {
     "en": "Our printer, which is ten years old, still works.",
     "ar": "الماكينة بتاعتنا، اللي عندها عشر سنين، لسه شغالة.",
     "target": "which"
    },
    {
     "en": "He arrived late, which annoyed the client.",
     "ar": "هو وصل متأخر، وده ضايق العميل.",
     "target": "which"
    },
    {
     "en": "Cairo, where we print most orders, is busy.",
     "ar": "القاهرة، اللي بنطبع فيها معظم الطلبات، مزدحمة.",
     "target": "where"
    },
    {
     "en": "My colleague, whose design won, is happy.",
     "ar": "زميلي، اللي تصميمه كسب، مبسوط.",
     "target": "whose"
    }
   ],
   "choose": [
    {
     "q": "My manager, ___ started last year, is leaving.",
     "opts": [
      "that",
      "who",
      "which"
     ],
     "a": "who",
     "why": {
      "that": "{{that}} ما بتدخلش بين فاصلتين.",
      "which": "{{which}} للأشياء، والمدير شخص."
     },
     "whyEn": {
      "that": "That never sits between commas.",
      "which": "Which is for things, but the manager is a person."
     }
    },
    {
     "q": "The catalogue, ___ I sent yesterday, is new.",
     "opts": [
      "that",
      "which",
      "who"
     ],
     "a": "which",
     "why": {
      "that": "{{that}} ممنوعة في الجملة غير المحددة.",
      "who": "{{who}} للأشخاص، والكتالوج شيء."
     },
     "whyEn": {
      "that": "That is impossible in a non-defining clause.",
      "who": "Who is for people, but the catalogue is a thing."
     }
    },
    {
     "q": "He arrived late, ___ annoyed the client.",
     "opts": [
      "that",
      "which",
      "what"
     ],
     "a": "which",
     "why": {
      "that": "{{that}} ما بتعلّقش على جملة كاملة.",
      "what": "{{what}} ما بتدخلش في الصيغة دي."
     },
     "whyEn": {
      "that": "That cannot comment on a whole clause.",
      "what": "What does not fit this pattern."
     }
    },
    {
     "q": "Our office, ___ is in Helwan, is small.",
     "opts": [
      "that",
      "which",
      "where"
     ],
     "a": "which",
     "why": {
      "that": "{{that}} ممنوعة بين فاصلتين.",
      "where": "{{where}} بتاخد جملة كاملة بعدها من غير فعل {{be}}، وهنا محتاجين {{which is}}."
     },
     "whyEn": {
      "that": "That is impossible between commas.",
      "where": "Where would replace the whole place phrase, but here we need which is."
     }
    }
   ],
   "complete": [
    {
     "q": "My colleague, ___ (who) speaks English well, is leaving.",
     "accept": [
      "who"
     ],
     "hint": "شخص",
     "hintEn": "a person",
     "why": "شخص بين فاصلتين → {{who}}.",
     "whyEn": "A person between commas takes who."
    },
    {
     "q": "The machine, ___ (which) cost a lot, broke down.",
     "accept": [
      "which"
     ],
     "hint": "شيء",
     "hintEn": "a thing",
     "why": "شيء بين فاصلتين → {{which}}.",
     "whyEn": "A thing between commas takes which."
    },
    {
     "q": "We met in Cairo, ___ (where) the office is.",
     "accept": [
      "where"
     ],
     "hint": "مكان",
     "hintEn": "a place",
     "why": "مكان → {{where}}.",
     "whyEn": "A place takes where."
    },
    {
     "q": "She sent the file late, ___ (which) was a problem.",
     "accept": [
      "which"
     ],
     "hint": "تعليق على الجملة",
     "hintEn": "a comment on the clause",
     "why": "تعليق على الجملة كلها → {{which}}.",
     "whyEn": "A comment on the whole clause takes which."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with a non-defining clause about a person.",
     "ar": "اكتب جملة وصفية غير محددة عن شخص.",
     "model": "My manager, who has worked here for ten years, knows every client."
    },
    {
     "prompt": "Write a sentence with a non-defining clause about a thing.",
     "ar": "اكتب جملة وصفية غير محددة عن شيء.",
     "model": "The new printer, which cost a fortune, prints much faster."
    },
    {
     "prompt": "Write a comment clause with which.",
     "ar": "اكتب تعليق على جملة بـ{{which}}.",
     "model": "The client paid late, which delayed the whole order."
    }
   ],
   "id": "b2-26",
   "num": 26,
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "الجمل الوصفية غير المحددة",
   "slug": "u26.html"
  },
  {
   "title": {
    "en": "Reduced Relative Clauses",
    "ar": "الجمل الوصفية المختصرة"
   },
   "rule": {
    "en": "A relative clause can lose its pronoun and its form of be when it is passive or continuous: [[the file that was sent yesterday]] becomes [[the file sent yesterday]], and [[the man who is standing there]] becomes [[the man standing there]]. The -ing form is active; the past participle is passive.",
    "ar": "الجملة الوصفية ممكن تفقد الضمير وصورة {{be}} لما تكون مجهولة أو مستمرة: {{the file that was sent yesterday}} بتبقى {{the file sent yesterday}}، و {{the man who is standing there}} بتبقى {{the man standing there}}. صيغة {{-ing}} للفاعل، والتصريف التالت للمجهول."
   },
   "why": "الجملة الوصفية الطويلة بتتقصر من غير ما المعنى يتغير، وده بيخلي الكلام أسرع وأخف. {{-ing}} معناها إن الاسم هو اللي بيعمل، والتصريف التالت معناه إن الاسم هو اللي بيتعمله.",
   "whyEn": "The long clause shortens without changing the meaning, which keeps the sentence light. The -ing form says the noun acts, and the participle says the noun receives the action.",
   "mistake": {
    "bad": "The file sending yesterday arrived.",
    "good": "The file sent yesterday arrived.",
    "ar": "الملف مش هو اللي بعت، هو اللي اتبعت. عشان كده التصريف التالت {{sent}}، مش {{sending}}.",
    "en": "The file does not send, it is sent. That is why the participle is used, not the -ing form."
   },
   "table": {
    "title": "Two reductions",
    "titleAr": "اختصارين",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "passive",
      "noun + V3",
      "the file sent yesterday"
     ],
     [
      "active",
      "noun + -ing",
      "the man standing there"
     ],
     [
      "full clause",
      "who / which + verb",
      "the file that was sent yesterday"
     ]
    ]
   },
   "examples": [
    {
     "en": "The file sent yesterday arrived.",
     "ar": "الملف اللي اتبعت امبارح وصل.",
     "target": "sent"
    },
    {
     "en": "The man standing there is our printer.",
     "ar": "الراجل الواقف هناك هو المطبعة بتاعتنا.",
     "target": "standing"
    },
    {
     "en": "The posters printed last week are ready.",
     "ar": "البوسترات اللي اتطبعت الأسبوع اللي فات جاهزة.",
     "target": "printed"
    },
    {
     "en": "The client waiting outside wants a quote.",
     "ar": "العميل اللي مستني بره عايز عرض سعر.",
     "target": "waiting"
    },
    {
     "en": "The machine repaired yesterday works well.",
     "ar": "الماكينة اللي اتصلحت امبارح شغالة كويس.",
     "target": "repaired"
    },
    {
     "en": "Anyone needing a copy can ask.",
     "ar": "أي حد محتاج نسخة ممكن يطلب.",
     "target": "needing"
    }
   ],
   "choose": [
    {
     "q": "The file ___ yesterday arrived.",
     "opts": [
      "sending",
      "sent",
      "that sent"
     ],
     "a": "sent",
     "why": {
      "sending": "{{sending}} معناها الملف بيبعت، والمعنى إنه اتبعت.",
      "that sent": "{{that sent}} معناها إنه بعت حاجة، والملف مش بيبعت."
     },
     "whyEn": {
      "sending": "That would mean the file sends something.",
      "that sent": "That says the file sent something, which is wrong."
     }
    },
    {
     "q": "The man ___ there is our printer.",
     "opts": [
      "stood",
      "standing",
      "who standing"
     ],
     "a": "standing",
     "why": {
      "stood": "{{stood}} معناها إنه كان واقف وخلص، والجملة وصف مستمر.",
      "who standing": "{{who}} بتحتاج فعل كامل: {{who is standing}}."
     },
     "whyEn": {
      "stood": "That reports a finished action, but this describes him now.",
      "who standing": "Who needs a full verb, as in who is standing."
     }
    },
    {
     "q": "The posters ___ last week are ready.",
     "opts": [
      "printing",
      "printed",
      "which printed"
     ],
     "a": "printed",
     "why": {
      "printing": "{{printing}} معناها إن البوسترات بتطبع، والمعنى إنها اتطبعت.",
      "which printed": "{{which printed}} معناها إن البوسترات طبعت حاجة."
     },
     "whyEn": {
      "printing": "That would mean the posters are printing something.",
      "which printed": "That says the posters printed something."
     }
    },
    {
     "q": "The client ___ outside wants a quote.",
     "opts": [
      "waited",
      "waiting",
      "who wait"
     ],
     "a": "waiting",
     "why": {
      "waited": "{{waited}} ماضي خلص، والجملة وصف لحاله دلوقتي.",
      "who wait": "{{who}} بتحتاج {{is}} قبل {{waiting}}."
     },
     "whyEn": {
      "waited": "That is a finished action, but this describes the client now.",
      "who wait": "Who needs is before the -ing form."
     }
    }
   ],
   "complete": [
    {
     "q": "The machine ___ (repair) yesterday works well.",
     "accept": [
      "repaired"
     ],
     "hint": "مجهول",
     "hintEn": "passive",
     "why": "الماكينة اتصلحت → {{repaired}}.",
     "whyEn": "The machine was repaired, so the participle."
    },
    {
     "q": "The girl ___ (wait) outside is a client.",
     "accept": [
      "waiting"
     ],
     "hint": "فاعل",
     "hintEn": "active",
     "why": "هي اللي بتستنى → {{waiting}}.",
     "whyEn": "She is the one waiting, so the -ing form."
    },
    {
     "q": "The files ___ (send) last week are lost.",
     "accept": [
      "sent"
     ],
     "hint": "مجهول",
     "hintEn": "passive",
     "why": "الملفات اتبعتت → {{sent}}.",
     "whyEn": "The files were sent, so the participle."
    },
    {
     "q": "Anyone ___ (need) help can call me.",
     "accept": [
      "needing"
     ],
     "hint": "فاعل",
     "hintEn": "active",
     "why": "هو اللي محتاج → {{needing}}.",
     "whyEn": "The person needs, so the -ing form."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with a reduced passive clause.",
     "ar": "اكتب جملة فيها اختصار مجهول.",
     "model": "The catalogue printed last month is already out of date."
    },
    {
     "prompt": "Write a sentence with a reduced active clause.",
     "ar": "اكتب جملة فيها اختصار لفاعل.",
     "model": "The client waiting in the office is from a new company."
    },
    {
     "prompt": "Write one full relative clause and its reduced form.",
     "ar": "اكتب جملة وصفية كاملة وبعدها صورتـها المختصرة.",
     "model": "The posters that were printed yesterday are ready. The posters printed yesterday are ready."
    }
   ],
   "id": "b2-27",
   "num": 27,
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "الجمل الوصفية المختصرة",
   "slug": "u27.html"
  },
  {
   "title": {
    "en": "Gerund and Infinitive",
    "ar": "المصدر و {{-ing}}"
   },
   "rule": {
    "en": "Some verbs take -ing: enjoy, avoid, finish, suggest, mind, keep. Some take to + verb: want, decide, hope, plan, agree, promise. After any preposition, always -ing: interested in learning, good at designing. A few verbs change meaning: [[stop smoking]] means quit, [[stop to smoke]] means pause in order to smoke.",
    "ar": "فيه أفعال بتاخد {{-ing}}: {{enjoy}} و {{avoid}} و {{finish}} و {{suggest}} و {{mind}} و {{keep}}. وأفعال بتاخد {{to}} + الفعل: {{want}} و {{decide}} و {{hope}} و {{plan}} و {{agree}} و {{promise}}. وبعد أي حرف جر، الصيغة {{-ing}} دايمًا: {{interested in learning}} و {{good at designing}}. وشوية أفعال معناها بيتغير: {{stop smoking}} معناها تبطل، و {{stop to smoke}} معناها تقف عشان تدخّن."
   },
   "why": "مفيش قاعدة معنى واحدة تحكم، كل فعل ليه عادته. الحاجة الثابتة الوحيدة إن حرف الجر بعده {{-ing}} على طول.",
   "whyEn": "There is no single meaning rule; each verb has its habit. The one fixed point is that a preposition is always followed by the -ing form.",
   "mistake": {
    "bad": "I enjoy to work with clients.",
    "good": "I enjoy working with clients.",
    "ar": "{{enjoy}} من الأفعال اللي بتاخد {{-ing}} بس. لو نسيت، افتكر إن {{enjoy}} بيمتد مع الفعل اللي بعده، فبياخده بصيغة {{-ing}}.",
    "en": "Enjoy takes the -ing form only. It is one of the verbs that carries on into the next action, which is exactly what the -ing form shows."
   },
   "table": {
    "title": "Which form after which verb",
    "titleAr": "أنهي صيغة بعد أنهي فعل",
    "head": {
     "a": "Group",
     "aAr": "المجموعة",
     "b": "Form",
     "bAr": "الصيغة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "enjoy, avoid, finish, suggest",
      "-ing",
      "I enjoy working with clients."
     ],
     [
      "want, decide, hope, plan",
      "to + verb",
      "I decided to change the design."
     ],
     [
      "after a preposition",
      "preposition + -ing",
      "I am good at designing."
     ],
     [
      "stop",
      "stop -ing = quit",
      "I stopped smoking."
     ]
    ]
   },
   "examples": [
    {
     "en": "I enjoy working with clients.",
     "ar": "أنا بحب الشغل مع العملاء.",
     "target": "working"
    },
    {
     "en": "I decided to change the design.",
     "ar": "قررت أغيّر التصميم.",
     "target": "to change"
    },
    {
     "en": "She is good at designing logos.",
     "ar": "هي شاطرة في تصميم اللوجوهات.",
     "target": "designing"
    },
    {
     "en": "We finished printing at nine.",
     "ar": "خلصنا الطباعة الساعة تسعة.",
     "target": "printing"
    },
    {
     "en": "They avoided answering the question.",
     "ar": "هم تجنبوا يجاوبوا على السؤال.",
     "target": "answering"
    },
    {
     "en": "I stopped to check the machine.",
     "ar": "وقفت عشان أراجع الماكينة.",
     "target": "to check"
    }
   ],
   "choose": [
    {
     "q": "I enjoy ___ with new clients.",
     "opts": [
      "to work",
      "working",
      "work"
     ],
     "a": "working",
     "why": {
      "to work": "{{enjoy}} بتاخد {{-ing}} مش {{to}}.",
      "work": "{{work}} مصدر من غير {{to}}، ومكانه مش هنا."
     },
     "whyEn": {
      "to work": "Enjoy takes the -ing form, not to.",
      "work": "The bare verb does not follow enjoy."
     }
    },
    {
     "q": "She decided ___ the price.",
     "opts": [
      "changing",
      "to change",
      "change"
     ],
     "a": "to change",
     "why": {
      "changing": "{{decide}} بتاخد {{to}} + الفعل.",
      "change": "{{change}} مصدر من غير {{to}}، و {{decide}} محتاجة {{to}}."
     },
     "whyEn": {
      "changing": "Decide takes to plus the verb.",
      "change": "Decide needs to before the verb."
     }
    },
    {
     "q": "He is good at ___ problems.",
     "opts": [
      "to solve",
      "solving",
      "solve"
     ],
     "a": "solving",
     "why": {
      "to solve": "بعد حرف الجر {{at}} بنستخدم {{-ing}}.",
      "solve": "{{solve}} مصدر، وحرف الجر بيطلب {{-ing}}."
     },
     "whyEn": {
      "to solve": "After the preposition at, the -ing form is required.",
      "solve": "The bare verb cannot follow a preposition."
     }
    },
    {
     "q": "We finished ___ the posters at nine.",
     "opts": [
      "to print",
      "printing",
      "print"
     ],
     "a": "printing",
     "why": {
      "to print": "{{finish}} بتاخد {{-ing}}.",
      "print": "{{print}} مصدر من غير {{to}}، و {{finish}} مش بياخده."
     },
     "whyEn": {
      "to print": "Finish takes the -ing form.",
      "print": "Finish does not take the bare verb."
     }
    }
   ],
   "complete": [
    {
     "q": "They avoided ___ (mention) the delay.",
     "accept": [
      "mentioning"
     ],
     "hint": "avoid + -ing",
     "hintEn": "avoid + -ing",
     "why": "{{avoid}} + {{-ing}} → {{mentioning}}.",
     "whyEn": "Avoid takes the -ing form."
    },
    {
     "q": "I hope ___ (finish) early today.",
     "accept": [
      "to finish"
     ],
     "hint": "hope + to",
     "hintEn": "hope + to",
     "why": "{{hope}} + {{to}} → {{to finish}}.",
     "whyEn": "Hope takes to plus the verb."
    },
    {
     "q": "She is interested in ___ (learn) design.",
     "accept": [
      "learning"
     ],
     "hint": "بعد حرف الجر",
     "hintEn": "after a preposition",
     "why": "بعد {{in}} بنستخدم {{-ing}} → {{learning}}.",
     "whyEn": "After in we use the -ing form."
    },
    {
     "q": "We plan ___ (move) to a bigger office.",
     "accept": [
      "to move"
     ],
     "hint": "plan + to",
     "hintEn": "plan + to",
     "why": "{{plan}} + {{to}} → {{to move}}.",
     "whyEn": "Plan takes to plus the verb."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences: one with enjoy + -ing and one with decide + to.",
     "ar": "اكتب جملتين: واحدة بـ{{enjoy}} + {{-ing}} وواحدة بـ{{decide}} + {{to}}.",
     "model": "I enjoy designing catalogues. I decided to raise the price this year."
    },
    {
     "prompt": "Write about something you are good at.",
     "ar": "اكتب حاجة إنت شاطر فيها.",
     "model": "I am good at solving printing problems quickly."
    },
    {
     "prompt": "Write one sentence with stop + -ing and one with stop + to.",
     "ar": "اكتب جملة بـ{{stop}} + {{-ing}} وجملة بـ{{stop}} + {{to}}.",
     "model": "I stopped using cheap paper. I stopped to check the ink level."
    }
   ],
   "id": "b2-28",
   "num": 28,
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "المصدر و {{-ing}}",
   "slug": "u28.html"
  },
  {
   "title": {
    "en": "Verb + Object + Infinitive",
    "ar": "فعل + مفعول + مصدر"
   },
   "rule": {
    "en": "Some verbs take an object and then to + verb: [[I asked him to wait]], [[She told me to call]]. [[make]] and [[let]] drop the to: [[The delay made us work late]], [[Let me check the file]]. [[allow]] keeps it: [[They allowed us to leave early]]. In the passive, make takes the to back: We were made to wait.",
    "ar": "فيه أفعال بتاخد مفعول وبعده {{to}} + الفعل: {{I asked him to wait}} و {{She told me to call}}. و {{make}} و {{let}} بيشيلوا {{to}}: {{The delay made us work late}} و {{Let me check the file}}. و {{allow}} بتحتفظ بيها: {{They allowed us to leave early}}. ولو حوّلت {{make}} للمجهول، {{to}} بترجع: {{We were made to wait}}."
   },
   "why": "{{make}} و {{let}} هما اللي بيفقدوا {{to}}، وده أكتر مكان بيغلط فيه الناس. و {{allow}} عكسهم، بتحتفظ بيها، والمجهول من {{make}} بيرجّعها.",
   "whyEn": "Make and let are the two that drop to, which is where most mistakes happen. Allow keeps it, and the passive of make brings it back.",
   "mistake": {
    "bad": "The delay made us to work late.",
    "good": "The delay made us work late.",
    "ar": "{{make}} + مفعول + مصدر من غير {{to}}. لو حصلت في المجهول بس، {{to}} بترجع: {{We were made to work late}}.",
    "en": "Make plus object plus the bare verb. Only in the passive does the to come back."
   },
   "table": {
    "title": "With or without to",
    "titleAr": "بـ{{to}} ولا من غيرها",
    "head": {
     "a": "Verb",
     "aAr": "الفعل",
     "b": "Pattern",
     "bAr": "الصيغة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "ask, tell, want, allow",
      "verb + object + to + verb",
      "I asked him to wait."
     ],
     [
      "make, let",
      "verb + object + verb",
      "The delay made us work late."
     ],
     [
      "passive of make",
      "be made to + verb",
      "We were made to wait."
     ]
    ]
   },
   "examples": [
    {
     "en": "I asked him to wait.",
     "ar": "طلبت منه يستنى.",
     "target": "to wait"
    },
    {
     "en": "The delay made us work late.",
     "ar": "التأخير خلانا نشتغل لوقت متأخر.",
     "target": "made us work"
    },
    {
     "en": "Let me check the file.",
     "ar": "خليني أراجع الملف.",
     "target": "Let me check"
    },
    {
     "en": "They allowed us to leave early.",
     "ar": "هم سمحوا لنا نمشي بدري.",
     "target": "allowed us to leave"
    },
    {
     "en": "She wants me to send the design.",
     "ar": "هي عايزة أبعت التصميم.",
     "target": "to send"
    },
    {
     "en": "We were made to wait two hours.",
     "ar": "اتخلّينا نستنى ساعتين.",
     "target": "were made to wait"
    }
   ],
   "choose": [
    {
     "q": "The delay made us ___ late.",
     "opts": [
      "to work",
      "work",
      "working"
     ],
     "a": "work",
     "why": {
      "to work": "{{make}} بتشيل {{to}}.",
      "working": "{{-ing}} مش بييجي بعد {{made us}}."
     },
     "whyEn": {
      "to work": "Make drops the to.",
      "working": "The -ing form does not follow made us."
     }
    },
    {
     "q": "They allowed us ___ early.",
     "opts": [
      "leave",
      "to leave",
      "leaving"
     ],
     "a": "to leave",
     "why": {
      "leave": "{{allow}} بتحتفظ بـ{{to}}.",
      "leaving": "{{-ing}} مش بييجي بعد {{allowed us}}."
     },
     "whyEn": {
      "leave": "Allow keeps the to.",
      "leaving": "The -ing form does not follow allowed us."
     }
    },
    {
     "q": "Let me ___ the figures again.",
     "opts": [
      "to check",
      "check",
      "checking"
     ],
     "a": "check",
     "why": {
      "to check": "{{let}} بتشيل {{to}}.",
      "checking": "{{-ing}} مش بييجي بعد {{let me}}."
     },
     "whyEn": {
      "to check": "Let drops the to.",
      "checking": "The -ing form does not follow let me."
     }
    },
    {
     "q": "She wants me ___ the design today.",
     "opts": [
      "send",
      "to send",
      "sending"
     ],
     "a": "to send",
     "why": {
      "send": "{{want}} بتاخد {{to}} + الفعل.",
      "sending": "{{-ing}} مش بييجي بعد {{wants me}}."
     },
     "whyEn": {
      "send": "Want takes to plus the verb.",
      "sending": "The -ing form does not follow wants me."
     }
    }
   ],
   "complete": [
    {
     "q": "My manager asked me ___ (call) the client.",
     "accept": [
      "to call"
     ],
     "hint": "ask + to",
     "hintEn": "ask + to",
     "why": "{{asked me}} + {{to call}}.",
     "whyEn": "Asked me takes to plus the verb."
    },
    {
     "q": "The rain made us ___ (stop) the printing.",
     "accept": [
      "stop"
     ],
     "hint": "من غير to",
     "hintEn": "no to",
     "why": "{{made us}} + {{stop}} من غير {{to}}.",
     "whyEn": "Made us takes the bare verb."
    },
    {
     "q": "They let us ___ (use) the big machine.",
     "accept": [
      "use"
     ],
     "hint": "من غير to",
     "hintEn": "no to",
     "why": "{{let us}} + {{use}} من غير {{to}}.",
     "whyEn": "Let us takes the bare verb."
    },
    {
     "q": "We were made ___ (wait) outside.",
     "accept": [
      "to wait"
     ],
     "hint": "مجهول",
     "hintEn": "passive",
     "why": "مجهول {{make}} بيرجّع {{to}}: {{were made to wait}}.",
     "whyEn": "The passive of make brings the to back."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with make + object + verb.",
     "ar": "اكتب جملة بـ{{make}} + مفعول + فعل.",
     "model": "The late payment made us delay the print."
    },
    {
     "prompt": "Write a sentence with let.",
     "ar": "اكتب جملة بـ{{let}}.",
     "model": "My manager let me leave early on Thursday."
    },
    {
     "prompt": "Write a request with ask + object + to.",
     "ar": "اكتب طلب بـ{{ask}} + مفعول + {{to}}.",
     "model": "I asked the supplier to send the paper by Monday."
    }
   ],
   "id": "b2-29",
   "num": 29,
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "فعل + مفعول + مصدر",
   "slug": "u29.html"
  },
  {
   "title": {
    "en": "Phrasal Verbs",
    "ar": "الأفعال المركبة"
   },
   "rule": {
    "en": "A phrasal verb is a verb plus a particle, and the particle changes the meaning: [[look after]] is not [[look]]. Some are separable: [[turn off the machine]] or [[turn the machine off]], but a pronoun must sit in the middle: turn it off. Some are inseparable: [[look after the client]], never look the client after. Three-part verbs always stay together: put up with, look forward to.",
    "ar": "الفعل المركب هو فعل + كلمة صغيرة بتغيّر معناه: {{look after}} مش {{look}}. فيه أفعال قابلة للفصل: {{turn off the machine}} أو {{turn the machine off}}، لكن الضمير لازم يقع في النص: {{turn it off}}. وفيه أفعال ما بتتفصلش: {{look after the client}}، ومش {{look the client after}}. والأفعال التلاتية بتفضل مع بعض دايمًا: {{put up with}} و {{look forward to}}."
   },
   "why": "المعنى مش مجموع من الكلمتين، فالفعل بيتعلم كوحدة واحدة. والضمير في الأفعال القابلة للفصل لازم يقع بين الفعل والكلمة الصغيرة، لأنه خفيف وما بيستحملش الوقوف في الآخر.",
   "whyEn": "The meaning is not the sum of the two words, so the verb is learned as one unit. In separable verbs a pronoun must sit between the verb and the particle, because it cannot stand at the end.",
   "mistake": {
    "bad": "Please turn off it.",
    "good": "Please turn it off.",
    "ar": "الضمير في الأفعال القابلة للفصل بيقع في النص: {{turn it off}}. الاسم الطويل ينفع في المكانين، لكن الضمير لأ.",
    "en": "In separable verbs the pronoun goes in the middle. A full noun can sit on either side, but a pronoun cannot."
   },
   "table": {
    "title": "Three shapes",
    "titleAr": "تلات أشكال",
    "head": {
     "a": "Type",
     "aAr": "النوع",
     "b": "Order",
     "bAr": "الترتيب",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "separable",
      "verb + object + particle",
      "turn the machine off / turn it off"
     ],
     [
      "inseparable",
      "verb + particle + object",
      "look after the client"
     ],
     [
      "three-part",
      "always together",
      "put up with the delay"
     ]
    ]
   },
   "examples": [
    {
     "en": "Please turn it off.",
     "ar": "من فضلك اقفله.",
     "target": "turn it off"
    },
    {
     "en": "She looks after the new clients.",
     "ar": "هي بتتابع العملاء الجدد.",
     "target": "looks after"
    },
    {
     "en": "We have to put up with the delay.",
     "ar": "لازم نتحمل التأخير.",
     "target": "put up with"
    },
    {
     "en": "I am looking forward to the meeting.",
     "ar": "أنا متشوق للاجتماع.",
     "target": "looking forward to"
    },
    {
     "en": "He turned down the offer.",
     "ar": "هو رفض العرض.",
     "target": "turned down"
    },
    {
     "en": "Can you fill in this form?",
     "ar": "ممكن تملأ الفورم ده؟",
     "target": "fill in"
    }
   ],
   "choose": [
    {
     "q": "Please turn ___.",
     "opts": [
      "off it",
      "it off",
      "it"
     ],
     "a": "it off",
     "why": {
      "off it": "الضمير بيقع في النص، فالصح {{turn it off}}.",
      "it": "من غير {{off}} المعنى ناقص، والفعل المركب محتاج جزئه التاني."
     },
     "whyEn": {
      "off it": "The pronoun goes in the middle: turn it off.",
      "it": "Without off the phrasal verb loses its meaning."
     }
    },
    {
     "q": "She ___ the new clients.",
     "opts": [
      "looks after",
      "looks the clients after",
      "after looks"
     ],
     "a": "looks after",
     "why": {
      "looks the clients after": "{{look after}} ما بتتفصلش، فالمفعول بييجي بعدها.",
      "after looks": "ترتيب غلط، الفعل الأول."
     },
     "whyEn": {
      "looks the clients after": "Look after is inseparable, so the object follows it.",
      "after looks": "Wrong order: the verb comes first."
     }
    },
    {
     "q": "We have to ___ the delay.",
     "opts": [
      "put up",
      "put up with",
      "put with up"
     ],
     "a": "put up with",
     "why": {
      "put up": "{{put up}} لوحدها معناها يبني أو يستضيف، والمعنى هنا يتحمل.",
      "put with up": "ترتيب غلط، الفعل التلاتي ما بيتفصلش."
     },
     "whyEn": {
      "put up": "That means to build or host; here the meaning is tolerate.",
      "put with up": "Wrong order: a three-part verb never splits."
     }
    },
    {
     "q": "He ___ the offer.",
     "opts": [
      "turned down",
      "turned it down",
      "down turned"
     ],
     "a": "turned down",
     "why": {
      "turned it down": "{{it}} بترجع للعرض، والجملة فيها {{the offer}} فعلشان كده مش محتاجة ضمير.",
      "down turned": "ترتيب غلط، الفعل الأول."
     },
     "whyEn": {
      "turned it down": "That would repeat the object, since the offer is already there.",
      "down turned": "Wrong order: the verb comes first."
     }
    }
   ],
   "complete": [
    {
     "q": "Please ___ (turn / it / off) before you leave.",
     "accept": [
      "turn it off"
     ],
     "hint": "ضمير في النص",
     "hintEn": "the pronoun in the middle",
     "why": "الضمير في النص → {{turn it off}}.",
     "whyEn": "The pronoun goes in the middle."
    },
    {
     "q": "She ___ (look after) the accounts.",
     "accept": [
      "looks after"
     ],
     "hint": "inseparable",
     "hintEn": "inseparable",
     "why": "{{look after}} ما بتتفصلش، ومع {{she}} بنزيد {{-s}} → {{looks after}}.",
     "whyEn": "Look after is inseparable, and she adds -s."
    },
    {
     "q": "I am ___ (look forward to) the meeting.",
     "accept": [
      "looking forward to"
     ],
     "hint": "three-part",
     "hintEn": "a three-part verb",
     "why": "{{look forward to}} بتفضل مع بعض → {{looking forward to}}.",
     "whyEn": "Look forward to stays together."
    },
    {
     "q": "We had to ___ (put up with) the noise.",
     "accept": [
      "put up with"
     ],
     "hint": "three-part",
     "hintEn": "a three-part verb",
     "why": "{{put up with}} بتفضل مع بعض.",
     "whyEn": "Put up with stays together."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with a separable phrasal verb and a pronoun.",
     "ar": "اكتب جملة بفعل مركب قابل للفصل وفيه ضمير.",
     "model": "The printer is noisy, so I turned it off."
    },
    {
     "prompt": "Write a sentence with an inseparable phrasal verb.",
     "ar": "اكتب جملة بفعل مركب ما بيتفصلش.",
     "model": "She looks after our biggest clients."
    },
    {
     "prompt": "Write a sentence with a three-part phrasal verb.",
     "ar": "اكتب جملة بفعل مركب تلاتي.",
     "model": "We had to put up with the delay for two days."
    }
   ],
   "id": "b2-30",
   "num": 30,
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "الأفعال المركبة",
   "slug": "u30.html"
  },
  {
   "summary": [
    {
     "en": "Defining relative clauses identify who or what; the object pronoun can be left out.",
     "ar": "الجمل الوصفية المحددة بتحدد مين أو إيه، والضمير المفعول ممكن يتشال."
    },
    {
     "en": "Non-defining clauses sit between commas, never take that, and keep their pronoun.",
     "ar": "الجمل غير المحددة بتقع بين فاصلتين، وما بتاخدش {{that}}، وضميرها بيفضل."
    },
    {
     "en": "A reduced clause uses -ing for the doer and V3 for the receiver.",
     "ar": "الجملة المختصرة بتاخد {{-ing}} للفاعل والتصريف التالت للمفعول."
    },
    {
     "en": "Enjoy and finish take -ing, want and decide take to, and any preposition takes -ing.",
     "ar": "{{enjoy}} و {{finish}} بياخدوا {{-ing}}، و {{want}} و {{decide}} بياخدوا {{to}}، وأي حرف جر بياخد {{-ing}}."
    },
    {
     "en": "make and let drop the to, allow keeps it, and the passive of make brings it back.",
     "ar": "{{make}} و {{let}} بيشيلوا {{to}}، و {{allow}} بتحتفظ بيها، والمجهول من {{make}} بيرجّعها."
    },
    {
     "en": "In separable phrasal verbs the pronoun goes in the middle, and three-part verbs never split.",
     "ar": "في الأفعال المركبة القابلة للفصل الضمير بيقع في النص، والأفعال التلاتية ما بتتفصلش."
    }
   ],
   "mistake": {
    "bad": "The man which called made us to wait, and I enjoy to work with him.",
    "good": "The man who called made us wait, and I enjoy working with him.",
    "ar": "{{who}} للأشخاص، و {{make}} بتشيل {{to}}، و {{enjoy}} بتاخد {{-ing}}. تلات غلطات من نفس العيلة: صيغة الفعل اللي بعده.",
    "en": "Who is for people, make drops the to, and enjoy takes -ing. All three are about the form the next verb takes."
   },
   "examples": [
    {
     "en": "The client who ordered the posters called.",
     "ar": "العميل اللي طلب البوسترات اتصل.",
     "target": "who"
    },
    {
     "en": "Our designer, who is from Cairo, sent the file.",
     "ar": "المصمم بتاعنا، اللي من القاهرة، بعت الملف.",
     "target": "who is from Cairo"
    },
    {
     "en": "The file sent yesterday has a mistake.",
     "ar": "الملف اللي اتبعت امبارح فيه غلطة.",
     "target": "sent"
    },
    {
     "en": "I enjoy meeting new clients.",
     "ar": "أنا بحب أقابل عملاء جدد.",
     "target": "meeting"
    },
    {
     "en": "They made us reprint the whole order.",
     "ar": "هم خلونا نعيد طبع الطلب كله.",
     "target": "made us reprint"
    },
    {
     "en": "Please turn it off before you go.",
     "ar": "من فضلك اقفله قبل ما تمشي.",
     "target": "turn it off"
    }
   ],
   "choose": [
    {
     "q": "The printer ___ we bought last year is fast.",
     "opts": [
      "who",
      "which",
      "whose"
     ],
     "a": "which",
     "why": {
      "who": "{{who}} للأشخاص، والماكينة شيء.",
      "whose": "{{whose}} للملكية، ومحتاجة اسم بعدها."
     },
     "whyEn": {
      "who": "Who is for people, but the printer is a thing.",
      "whose": "Whose needs a noun after it to show possession."
     }
    },
    {
     "q": "My colleague, ___ designs the catalogues, is on holiday.",
     "opts": [
      "that",
      "who",
      "which"
     ],
     "a": "who",
     "why": {
      "that": "{{that}} ما بتدخلش بين فاصلتين.",
      "which": "{{which}} للأشياء، والزميل شخص."
     },
     "whyEn": {
      "that": "That never sits between commas.",
      "which": "Which is for things, but the colleague is a person."
     }
    },
    {
     "q": "The posters ___ last week are already sold.",
     "opts": [
      "printing",
      "printed",
      "which printed"
     ],
     "a": "printed",
     "why": {
      "printing": "{{printing}} معناها البوسترات بتطبع، والمعنى إنها اتطبعت.",
      "which printed": "{{which printed}} معناها إنها طبعت حاجة."
     },
     "whyEn": {
      "printing": "That means they are printing something.",
      "which printed": "That says they printed something."
     }
    },
    {
     "q": "They let us ___ the workshop early.",
     "opts": [
      "to leave",
      "leave",
      "leaving"
     ],
     "a": "leave",
     "why": {
      "to leave": "{{let}} بتشيل {{to}}.",
      "leaving": "{{-ing}} مش بييجي بعد {{let us}}."
     },
     "whyEn": {
      "to leave": "Let drops the to.",
      "leaving": "The -ing form does not follow let us."
     }
    },
    {
     "q": "She is very good at ___ with difficult clients.",
     "opts": [
      "deal",
      "dealing",
      "to deal"
     ],
     "a": "dealing",
     "why": {
      "deal": "بعد {{at}} بنستخدم {{-ing}}.",
      "to deal": "حرف الجر ما بياخدش {{to}} + الفعل."
     },
     "whyEn": {
      "deal": "After at the -ing form is required.",
      "to deal": "A preposition does not take to plus the verb."
     }
    }
   ],
   "complete": [
    {
     "q": "This is the shop ___ (where) we buy paper.",
     "accept": [
      "where"
     ],
     "hint": "مكان",
     "hintEn": "a place",
     "why": "مكان → {{where}}.",
     "whyEn": "A place takes where."
    },
    {
     "q": "The designer ___ (whose) logo won is Egyptian.",
     "accept": [
      "whose"
     ],
     "hint": "ملكية",
     "hintEn": "possession",
     "why": "ملكية → {{whose}}.",
     "whyEn": "Possession takes whose."
    },
    {
     "q": "We finished ___ (check) the files at midnight.",
     "accept": [
      "checking"
     ],
     "hint": "finish + -ing",
     "hintEn": "finish + -ing",
     "why": "{{finish}} + {{-ing}} → {{checking}}.",
     "whyEn": "Finish takes the -ing form."
    },
    {
     "q": "The manager made us ___ (stay) after work.",
     "accept": [
      "stay"
     ],
     "hint": "من غير to",
     "hintEn": "no to",
     "why": "{{made us}} + المصدر من غير {{to}}.",
     "whyEn": "Made us takes the bare verb."
    }
   ],
   "produce": [
    {
     "prompt": "Describe your job in three sentences, using a relative clause, a gerund and a phrasal verb.",
     "ar": "اوصف شغلك في تلات جمل، واستعمل جملة وصفية و {{-ing}} وفعل مركب.",
     "model": "I work in a company that prints for hotels. I enjoy meeting clients face to face. Every morning I turn on the machines and check the ink."
    },
    {
     "prompt": "Write two sentences about a colleague: one with who, one with make or let.",
     "ar": "اكتب جملتين عن زميل: واحدة بـ{{who}} وواحدة بـ{{make}} أو {{let}}.",
     "model": "The colleague who handles design is on holiday. My manager let me take his work for two days."
    }
   ],
   "id": "b2-r7",
   "kind": "revision",
   "part_num": 7,
   "title": {
    "en": "Revision — Part 7",
    "ar": "مراجعة الباب السابع"
   },
   "part": {
    "num": 7,
    "en": "Relative Clauses and Verb Patterns",
    "ar": "الجمل الوصفية وأنماط الأفعال"
   },
   "titleArHtml": "مراجعة الباب السابع",
   "slug": "r7.html"
  },
  {
   "title": {
    "en": "Contrast: although, despite, however",
    "ar": "الربط بالتناقض"
   },
   "rule": {
    "en": "[[although]] and [[even though]] take a full clause: [[Although it rained, we printed on time]]. [[despite]] and [[in spite of]] take a noun or -ing: [[Despite the rain, we printed on time]]. [[however]] starts a new sentence and takes a comma: We were late. However, the client accepted. [[whereas]] contrasts two facts inside one sentence.",
    "ar": "{{although}} و {{even though}} بعدهم جملة كاملة: {{Although it rained, we printed on time}}. و {{despite}} و {{in spite of}} بعدهم اسم أو {{-ing}}: {{Despite the rain, we printed on time}}. و {{however}} بتبدأ جملة جديدة وبعدها فاصلة: {{We were late. However, the client accepted}}. و {{whereas}} بتقارن حقيقتين في جملة واحدة."
   },
   "why": "الفرق كله في اللي بعد الأداة: {{although}} بعدها جملة بفاعل وفعل، و {{despite}} بعدها اسم أو {{-ing}} من غير فاعل.",
   "whyEn": "The whole difference is what follows: although needs a clause with its own subject and verb, while despite needs only a noun or an -ing form.",
   "mistake": {
    "bad": "Although the rain, we printed on time.",
    "good": "Despite the rain, we printed on time.",
    "ar": "{{the rain}} اسم من غير فعل، فمش بينفع بعد {{although}}. استعمل {{despite}}، أو كمّل الجملة: {{Although it rained}}.",
    "en": "The rain is a noun with no verb, so although cannot take it. Use despite, or complete the clause: although it rained."
   },
   "table": {
    "title": "What follows",
    "titleAr": "بعدها إيه",
    "head": {
     "a": "Form",
     "aAr": "الصيغة",
     "b": "Word",
     "bAr": "الأداة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "full clause",
      "although / even though",
      "Although it rained, we printed on time."
     ],
     [
      "noun or -ing",
      "despite / in spite of",
      "Despite the rain, we printed on time."
     ],
     [
      "new sentence",
      "however + comma",
      "We were late. However, the client accepted."
     ],
     [
      "contrast in one sentence",
      "whereas",
      "I design the posters, whereas he prints them."
     ]
    ]
   },
   "examples": [
    {
     "en": "Although it rained, we printed on time.",
     "ar": "مع إن الدنيا مطرت، طبعنا في الميعاد.",
     "target": "Although"
    },
    {
     "en": "Despite the rain, we printed on time.",
     "ar": "رغم المطر، طبعنا في الميعاد.",
     "target": "Despite"
    },
    {
     "en": "We were late. However, the client accepted.",
     "ar": "إحنا اتأخرنا. بس العميل قبل.",
     "target": "However"
    },
    {
     "en": "I design the posters, whereas he prints them.",
     "ar": "أنا بصمم البوسترات، وهو بيطبعها.",
     "target": "whereas"
    },
    {
     "en": "Even though the price was high, they ordered.",
     "ar": "مع إن السعر كان عالي، هم طلبوا.",
     "target": "Even though"
    },
    {
     "en": "In spite of the delay, we delivered on Friday.",
     "ar": "رغم التأخير، سلّمنا يوم الجمعة.",
     "target": "In spite of"
    }
   ],
   "choose": [
    {
     "q": "___ it rained, we finished on time.",
     "opts": [
      "Despite",
      "Although",
      "However"
     ],
     "a": "Although",
     "why": {
      "Despite": "{{Despite}} بتحتاج اسم أو {{-ing}}، وبعدها هنا جملة كاملة.",
      "However": "{{However}} بتبدأ جملة جديدة، ومكانها مش هنا."
     },
     "whyEn": {
      "Despite": "Despite needs a noun or -ing, but here comes a full clause.",
      "However": "However starts a new sentence, not a clause like this."
     }
    },
    {
     "q": "___ the rain, we finished on time.",
     "opts": [
      "Although",
      "Despite",
      "Whereas"
     ],
     "a": "Despite",
     "why": {
      "Although": "{{Although}} بتحتاج فعل بعدها.",
      "Whereas": "{{Whereas}} بتحتاج جملتين كاملتين للمقارنة."
     },
     "whyEn": {
      "Although": "Although needs a verb after it.",
      "Whereas": "Whereas needs two full clauses to compare."
     }
    },
    {
     "q": "The order was late. ___, the client accepted it.",
     "opts": [
      "Although",
      "However",
      "Despite"
     ],
     "a": "However",
     "why": {
      "Although": "{{Although}} بتربط جملتين في جملة واحدة.",
      "Despite": "{{Despite}} بتحتاج اسم بعدها، ومش بتبدأ جملة."
     },
     "whyEn": {
      "Although": "Although joins two clauses inside one sentence.",
      "Despite": "Despite needs a noun and does not open a sentence."
     }
    },
    {
     "q": "I write the text, ___ she designs the pages.",
     "opts": [
      "although",
      "whereas",
      "despite"
     ],
     "a": "whereas",
     "why": {
      "although": "{{although}} بتناقض، و {{whereas}} بتقارن وظيفتين مختلفتين.",
      "despite": "{{despite}} بتحتاج اسم أو {{-ing}}."
     },
     "whyEn": {
      "although": "Although marks a surprise; whereas compares two different roles.",
      "despite": "Despite needs a noun or -ing."
     }
    }
   ],
   "complete": [
    {
     "q": "___ (Although) the price was high, they ordered.",
     "accept": [
      "although",
      "even though"
     ],
     "hint": "جملة كاملة",
     "hintEn": "a full clause",
     "why": "جملة كاملة بعد الأداة → {{although}}.",
     "whyEn": "A full clause takes although."
    },
    {
     "q": "___ (Despite) the delay, we delivered on Friday.",
     "accept": [
      "despite",
      "in spite of"
     ],
     "hint": "اسم",
     "hintEn": "a noun",
     "why": "اسم بعد الأداة → {{despite}}.",
     "whyEn": "A noun takes despite."
    },
    {
     "q": "The order was cancelled. ___ (However), we kept the deposit.",
     "accept": [
      "however"
     ],
     "hint": "جملة جديدة",
     "hintEn": "a new sentence",
     "why": "جملة جديدة بفاصلة → {{However}}.",
     "whyEn": "A new sentence with a comma takes however."
    },
    {
     "q": "He works fast, ___ (whereas) she checks everything twice.",
     "accept": [
      "whereas"
     ],
     "hint": "مقارنة",
     "hintEn": "a comparison",
     "why": "مقارنة بين حقيقتين → {{whereas}}.",
     "whyEn": "A comparison of two facts takes whereas."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with although.",
     "ar": "اكتب جملة بـ{{although}}.",
     "model": "Although the machine is old, it prints very well."
    },
    {
     "prompt": "Write the same idea with despite.",
     "ar": "اكتب نفس المعنى بـ{{despite}}.",
     "model": "Despite the old machine, we print very well."
    },
    {
     "prompt": "Write a contrast with whereas.",
     "ar": "اكتب مقارنة بـ{{whereas}}.",
     "model": "I handle the clients, whereas my colleague handles the printing."
    }
   ],
   "id": "b2-31",
   "num": 31,
   "part": {
    "num": 8,
    "en": "Linking, Emphasis and Articles",
    "ar": "الربط والتوكيد والأدوات"
   },
   "titleArHtml": "الربط بالتناقض",
   "slug": "u31.html"
  },
  {
   "title": {
    "en": "Purpose and Result",
    "ar": "الغرض والنتيجة"
   },
   "rule": {
    "en": "[[to]] + verb states a purpose: I called to confirm the order. [[so that]] + subject + verb states a purpose when the subjects differ: I sent it early so that they could check it. [[so ... that]] and [[such ... that]] state a result: The order was so big that we worked all night. It was such a big order that we worked all night.",
    "ar": "{{to}} + الفعل للغرض: {{I called to confirm the order}}. و {{so that}} + فاعل + فعل للغرض لما الفاعل يختلف: {{I sent it early so that they could check it}}. و {{so ... that}} و {{such ... that}} للنتيجة: {{The order was so big that we worked all night}}. {{It was such a big order that we worked all night}}."
   },
   "why": "{{to}} بتشتغل لما الفاعل واحد، و {{so that}} لما الفاعل يختلف. و {{so}} بتيجي قبل الصفة، و {{such}} قبل الاسم.",
   "whyEn": "To works when one person does both actions, and so that works when the second action belongs to someone else. So goes before an adjective, such before a noun.",
   "mistake": {
    "bad": "I sent it early for they could check it.",
    "good": "I sent it early so that they could check it.",
    "ar": "{{for}} ما بتقدمش غرض بجملة كاملة. استعمل {{so that}} + فاعل + فعل.",
    "en": "For cannot introduce a purpose clause. Use so that plus a subject and a verb."
   },
   "table": {
    "title": "Purpose or result",
    "titleAr": "غرض ولا نتيجة",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "same subject",
      "to + verb",
      "I called to confirm the order."
     ],
     [
      "different subject",
      "so that + clause",
      "I sent it early so that they could check."
     ],
     [
      "adjective",
      "so + adjective + that",
      "It was so big that we worked all night."
     ],
     [
      "noun",
      "such + noun + that",
      "It was such a big order that we worked all night."
     ]
    ]
   },
   "examples": [
    {
     "en": "I called to confirm the order.",
     "ar": "اتصلت عشان أأكد الطلب.",
     "target": "to confirm"
    },
    {
     "en": "I sent it early so that they could check it.",
     "ar": "بعتّه بدري عشان يقدروا يراجعوه.",
     "target": "so that"
    },
    {
     "en": "The order was so big that we worked all night.",
     "ar": "الطلب كان كبير لدرجة إننا اشتغلنا الليل كله.",
     "target": "so big that"
    },
    {
     "en": "It was such a big order that we worked all night.",
     "ar": "كان طلب كبير لدرجة إننا اشتغلنا الليل كله.",
     "target": "such a big order that"
    },
    {
     "en": "She spoke slowly so that everyone could follow.",
     "ar": "هي اتكلمت ببطء عشان الكل يقدر يتابع.",
     "target": "so that"
    },
    {
     "en": "We left early to avoid the traffic.",
     "ar": "مشينا بدري عشان نتجنب الزحمة.",
     "target": "to avoid"
    }
   ],
   "choose": [
    {
     "q": "I called ___ the delivery time.",
     "opts": [
      "for confirm",
      "to confirm",
      "for confirming"
     ],
     "a": "to confirm",
     "why": {
      "for confirm": "{{for}} ما بيجيش قبل الفعل مباشرة في الغرض.",
      "for confirming": "{{for}} + {{-ing}} بتستخدم للوظيفة مش للغرض، وهنا الغرض واضح."
     },
     "whyEn": {
      "for confirm": "For does not sit directly before the verb here.",
      "for confirming": "For plus -ing describes a function, not this purpose."
     }
    },
    {
     "q": "I sent the file early ___ they could check it.",
     "opts": [
      "so that",
      "for",
      "to"
     ],
     "a": "so that",
     "why": {
      "for": "{{for}} ما بتقدمش جملة غرض كاملة.",
      "to": "{{to}} بتحتاج نفس الفاعل، وهنا الفاعل مختلف."
     },
     "whyEn": {
      "for": "For cannot introduce a full purpose clause.",
      "to": "To needs the same subject, but here it changes."
     }
    },
    {
     "q": "The order was ___ big that we worked all night.",
     "opts": [
      "such",
      "so",
      "too"
     ],
     "a": "so",
     "why": {
      "such": "{{such}} بتيجي قبل الاسم مش قبل الصفة.",
      "too": "{{too}} معناها أكتر من اللازم، والجملة عن نتيجة."
     },
     "whyEn": {
      "such": "Such goes before a noun, not an adjective.",
      "too": "Too means more than necessary; this sentence states a result."
     }
    },
    {
     "q": "It was ___ big order that we worked all night.",
     "opts": [
      "so",
      "such a",
      "such"
     ],
     "a": "such a",
     "why": {
      "so": "{{so}} بتيجي قبل الصفة من غير اسم.",
      "such": "{{such}} بتحتاج أداة قبل الاسم المفرد: {{such a}}."
     },
     "whyEn": {
      "so": "So goes before an adjective with no noun.",
      "such": "Such needs an article before a singular noun."
     }
    }
   ],
   "complete": [
    {
     "q": "We left early ___ (to / avoid) the traffic.",
     "accept": [
      "to avoid"
     ],
     "hint": "نفس الفاعل",
     "hintEn": "the same subject",
     "why": "فاعل واحد → {{to avoid}}.",
     "whyEn": "One subject takes to plus the verb."
    },
    {
     "q": "I wrote it down ___ (so that) I would not forget.",
     "accept": [
      "so that"
     ],
     "hint": "جملة كاملة",
     "hintEn": "a full clause",
     "why": "غرض بجملة كاملة → {{so that}}.",
     "whyEn": "A purpose clause takes so that."
    },
    {
     "q": "The price was ___ (so / high) that nobody bought it.",
     "accept": [
      "so high"
     ],
     "hint": "صفة",
     "hintEn": "an adjective",
     "why": "صفة → {{so high that}}.",
     "whyEn": "An adjective takes so high that."
    },
    {
     "q": "It was ___ (such / a good offer) that we accepted immediately.",
     "accept": [
      "such a good offer"
     ],
     "hint": "اسم",
     "hintEn": "a noun",
     "why": "اسم مفرد → {{such a good offer that}}.",
     "whyEn": "A singular noun takes such a good offer that."
    }
   ],
   "produce": [
    {
     "prompt": "Write a purpose with to.",
     "ar": "اكتب غرض بـ{{to}}.",
     "model": "I went to the workshop to check the paper stock."
    },
    {
     "prompt": "Write a purpose with so that.",
     "ar": "اكتب غرض بـ{{so that}}.",
     "model": "I sent the design early so that the client could approve it before Friday."
    },
    {
     "prompt": "Write a result with so ... that.",
     "ar": "اكتب نتيجة بـ{{so ... that}}.",
     "model": "The poster was so large that we had to use the big machine."
    }
   ],
   "id": "b2-32",
   "num": 32,
   "part": {
    "num": 8,
    "en": "Linking, Emphasis and Articles",
    "ar": "الربط والتوكيد والأدوات"
   },
   "titleArHtml": "الغرض والنتيجة",
   "slug": "u32.html"
  },
  {
   "title": {
    "en": "Articles: a, the and no article",
    "ar": "الأدوات: {{a}} و {{the}} ومن غير أداة"
   },
   "rule": {
    "en": "[[a]] introduces one of many, and only singular countable nouns take it. [[the]] points at something already known or unique: the machine we bought, the sun. Plural and uncountable nouns used in general take no article: I like coffee, Machines need power. Most names of people, cities and countries take no article: Cairo, Egypt.",
    "ar": "{{a}} بتقدّم واحد من كتير، وبتيجي مع الاسم المفرد المعدود بس. و {{the}} بتشير لحاجة معروفة أو وحيدة: {{the machine we bought}} و {{the sun}}. والجمع وغير المعدود لما يكون الكلام عام، ما بياخدوش أداة: {{I like coffee}} و {{Machines need power}}. ومعظم أسماء الناس والمدن والبلاد من غير أداة: {{Cairo}} و {{Egypt}}."
   },
   "why": "الفرق بين {{a}} و {{the}} سؤال واحد: السامع عارف أنهي واحد؟ لو لأ، {{a}}. لو آه أو فيه واحد بس، {{the}}.",
   "whyEn": "One question separates a from the: does the listener know which one? If not, use a. If yes, or there is only one, use the.",
   "mistake": {
    "bad": "I bought new printer yesterday.",
    "good": "I bought a new printer yesterday.",
    "ar": "الاسم المفرد المعدود ما بيقفش لوحده من غير أداة. أول مرة تذكره بتاخد {{a}}، وبعد كده {{the}}.",
    "en": "A singular countable noun cannot stand alone. The first mention takes a, and later mentions take the."
   },
   "table": {
    "title": "Which article",
    "titleAr": "أنهي أداة",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Article",
     "bAr": "الأداة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "one of many",
      "a / an",
      "I bought a printer."
     ],
     [
      "already known or unique",
      "the",
      "The printer is broken."
     ],
     [
      "general plural or uncountable",
      "no article",
      "Machines need power."
     ],
     [
      "names of cities and countries",
      "no article",
      "Cairo, Egypt"
     ]
    ]
   },
   "examples": [
    {
     "en": "I bought a new printer.",
     "ar": "اشتريت ماكينة جديدة.",
     "target": "a"
    },
    {
     "en": "The printer is broken again.",
     "ar": "الماكينة باظت تاني.",
     "target": "The"
    },
    {
     "en": "Machines need regular service.",
     "ar": "الماكينات محتاجة صيانة دورية.",
     "target": "Machines"
    },
    {
     "en": "Coffee helps me work in the morning.",
     "ar": "القهوة بتساعدني أشتغل الصبح.",
     "target": "Coffee"
    },
    {
     "en": "The sun rises early in summer.",
     "ar": "الشمس بتطلع بدري في الصيف.",
     "target": "The"
    },
    {
     "en": "She works in Cairo.",
     "ar": "هي بتشتغل في القاهرة.",
     "target": "Cairo"
    }
   ],
   "choose": [
    {
     "q": "I bought ___ new printer yesterday.",
     "opts": [
      "a",
      "the",
      "—"
     ],
     "a": "a",
     "why": {
      "the": "{{the}} للسامع اللي عارف أنهي ماكينة، ودي أول مرة تذكرها.",
      "—": "الاسم المفرد المعدود محتاج أداة."
     },
     "whyEn": {
      "the": "The assumes the listener knows which one, but this is the first mention.",
      "—": "A singular countable noun needs an article."
     }
    },
    {
     "q": "___ printer we bought last year is broken.",
     "opts": [
      "A",
      "The",
      "—"
     ],
     "a": "The",
     "why": {
      "A": "{{A}} لواحد مش محدد، وهنا في وصف بيحدد أنهي ماكينة.",
      "—": "الاسم المفرد المعدود محتاج أداة."
     },
     "whyEn": {
      "A": "A would mean any printer, but the clause identifies this one.",
      "—": "A singular countable noun needs an article."
     }
    },
    {
     "q": "___ machines need regular service.",
     "opts": [
      "A",
      "The",
      "—"
     ],
     "a": "—",
     "why": {
      "A": "{{A}} للمفرد، و {{machines}} جمع.",
      "The": "{{The}} بتحدد ماكينات معروفة، والجملة حقيقة عامة."
     },
     "whyEn": {
      "A": "A is singular, but machines is plural.",
      "The": "The would point at specific machines, but this is a general fact."
     }
    },
    {
     "q": "He lives in ___ Cairo.",
     "opts": [
      "a",
      "the",
      "—"
     ],
     "a": "—",
     "why": {
      "a": "أسماء المدن من غير أداة.",
      "the": "{{the}} ما بتجيش مع أسماء المدن في الاستخدام العادي."
     },
     "whyEn": {
      "a": "City names take no article.",
      "the": "The is not used with city names in ordinary use."
     }
    }
   ],
   "complete": [
    {
     "q": "I need ___ (a) new laptop.",
     "accept": [
      "a"
     ],
     "hint": "واحد من كتير",
     "hintEn": "one of many",
     "why": "أول ذكر لمفرد معدود → {{a}}.",
     "whyEn": "A first mention of a singular countable noun takes a."
    },
    {
     "q": "___ (The) file you sent is empty.",
     "accept": [
      "the"
     ],
     "hint": "معروف",
     "hintEn": "known",
     "why": "في وصف بيحدد الملف → {{The}}.",
     "whyEn": "The clause identifies the file, so the."
    },
    {
     "q": "He is ___ (an) engineer.",
     "accept": [
      "an"
     ],
     "hint": "قبل حرف متحرك",
     "hintEn": "before a vowel sound",
     "why": "قبل صوت متحرك → {{an}}.",
     "whyEn": "Before a vowel sound the form is an."
    },
    {
     "q": "___ (The) clients are waiting outside.",
     "accept": [
      "the"
     ],
     "hint": "معروفين",
     "hintEn": "known clients",
     "why": "عملاء معروفين للسامع → {{The}}.",
     "whyEn": "Clients known to the listener take the."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences: one with a, one with the, one with no article.",
     "ar": "اكتب تلات جمل: واحدة بـ{{a}} وواحدة بـ{{the}} وواحدة من غير أداة.",
     "model": "I bought a new machine. The machine is fast. Machines need service."
    },
    {
     "prompt": "Write about your city and your country with no article.",
     "ar": "اكتب عن مدينتك وبلدك من غير أداة.",
     "model": "I live in Cairo and I work in Helwan, south of Egypt."
    },
    {
     "prompt": "Write about a thing you own, first with a and then with the.",
     "ar": "اكتب عن حاجة بتملكها، الأول بـ{{a}} وبعدين بـ{{the}}.",
     "model": "I have a laptop. The laptop is five years old."
    }
   ],
   "id": "b2-33",
   "num": 33,
   "part": {
    "num": 8,
    "en": "Linking, Emphasis and Articles",
    "ar": "الربط والتوكيد والأدوات"
   },
   "titleArHtml": "الأدوات: {{a}} و {{the}} ومن غير أداة",
   "slug": "u33.html"
  },
  {
   "title": {
    "en": "Inversion and Emphasis",
    "ar": "القلب والتوكيد"
   },
   "rule": {
    "en": "[[Never]], [[rarely]], [[hardly]] and [[not only]] at the start of a sentence pull the auxiliary in front of the subject: [[Never have I seen such a delay]], [[Not only did they pay late, but they also asked for a discount]]. Cleft sentences move the important part forward: [[It was the price that worried us]], [[What we need is a bigger machine]].",
    "ar": "{{Never}} و {{rarely}} و {{hardly}} و {{not only}} في أول الجملة بيسحبوا الفعل المساعد قبل الفاعل: {{Never have I seen such a delay}} و {{Not only did they pay late, but they also asked for a discount}}. والجملة المشقوقة بتقدّم الجزء المهم للأول: {{It was the price that worried us}} و {{What we need is a bigger machine}}."
   },
   "why": "لما تبدأ بأداة نفي أو تقليل، الترتيب العادي ما بيمشيش، فالفعل المساعد بياخد مكانه قبل الفاعل. والجملة المشقوقة بتقدّم المهم عشان توكّده.",
   "whyEn": "Starting with a negative or limiting word forces the auxiliary in front of the subject. A cleft sentence simply moves the important part to the front so it lands harder.",
   "mistake": {
    "bad": "Never I have seen such a delay.",
    "good": "Never have I seen such a delay.",
    "ar": "بعد {{Never}} في الأول لازم الفعل المساعد ييجي قبل الفاعل: {{have I seen}}، ومش {{I have seen}}.",
    "en": "After never at the front, the auxiliary comes before the subject: have I seen, not I have seen."
   },
   "table": {
    "title": "Two ways to emphasise",
    "titleAr": "طريقتين للتوكيد",
    "head": {
     "a": "Pattern",
     "aAr": "الصيغة",
     "b": "Form",
     "bAr": "الصورة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "negative word first",
      "auxiliary + subject",
      "Never have I seen such a delay."
     ],
     [
      "not only",
      "auxiliary + subject",
      "Not only did they pay late, but they also complained."
     ],
     [
      "cleft with it",
      "It was ... that",
      "It was the price that worried us."
     ],
     [
      "cleft with what",
      "What ... is",
      "What we need is a bigger machine."
     ]
    ]
   },
   "examples": [
    {
     "en": "Never have I seen such a delay.",
     "ar": "عمري ما شوفت تأخير كده.",
     "target": "Never have I seen"
    },
    {
     "en": "Rarely do we get orders this big.",
     "ar": "نادرًا ما بيجيلنا طلبات بالحجم ده.",
     "target": "Rarely do we"
    },
    {
     "en": "Not only did they pay late, but they also asked for a discount.",
     "ar": "مش بس دفعوا متأخر، كمان طلبوا خصم.",
     "target": "Not only did they pay"
    },
    {
     "en": "It was the price that worried us.",
     "ar": "السعر هو اللي كان مقلقنا.",
     "target": "It was the price that"
    },
    {
     "en": "What we need is a bigger machine.",
     "ar": "اللي محتاجينه ماكينة أكبر.",
     "target": "What we need is"
    },
    {
     "en": "Hardly had we started when the power went out.",
     "ar": "لسه كنا بدأنا والكهربا قطعت.",
     "target": "Hardly had we started"
    }
   ],
   "choose": [
    {
     "q": "Never ___ such a delay.",
     "opts": [
      "I have seen",
      "have I seen",
      "I saw"
     ],
     "a": "have I seen",
     "why": {
      "I have seen": "بعد {{Never}} في الأول لازم القلب: {{have I seen}}.",
      "I saw": "{{I saw}} ترتيب عادي، والقلب مطلوب بعد {{Never}}."
     },
     "whyEn": {
      "I have seen": "Never at the front forces the auxiliary before the subject.",
      "I saw": "That is normal order, but inversion is required here."
     }
    },
    {
     "q": "Not only ___ late, but they also asked for a discount.",
     "opts": [
      "they paid",
      "did they pay",
      "they did pay"
     ],
     "a": "did they pay",
     "why": {
      "they paid": "بعد {{Not only}} بنقلب: {{did they pay}}.",
      "they did pay": "{{did}} لازم تيجي قبل الفاعل، مش بعده."
     },
     "whyEn": {
      "they paid": "Not only needs inversion: did they pay.",
      "they did pay": "The auxiliary must come before the subject."
     }
    },
    {
     "q": "It was the price ___ worried us.",
     "opts": [
      "what",
      "that",
      "which it"
     ],
     "a": "that",
     "why": {
      "what": "{{what}} بتبدأ الجملة المشقوقة التانية، ومش بتيجي بعد {{It was}}.",
      "which it": "{{which it}} بتكرر الفاعل."
     },
     "whyEn": {
      "what": "What opens the other cleft pattern, not this one.",
      "which it": "That repeats the subject."
     }
    },
    {
     "q": "What we need ___ a bigger machine.",
     "opts": [
      "is",
      "it is",
      "that is"
     ],
     "a": "is",
     "why": {
      "it is": "{{it}} زيادة، والفعل كفاية.",
      "that is": "{{that}} مش محتاجة هنا."
     },
     "whyEn": {
      "it is": "The extra it is unnecessary.",
      "that is": "That is not needed in this pattern."
     }
    }
   ],
   "complete": [
    {
     "q": "Never ___ (I / see) such a mess.",
     "accept": [
      "have I seen"
     ],
     "hint": "قلب",
     "hintEn": "inversion",
     "why": "{{Never}} + {{have}} + الفاعل → {{have I seen}}.",
     "whyEn": "Never takes the auxiliary before the subject."
    },
    {
     "q": "Rarely ___ (we / get) orders this big.",
     "accept": [
      "do we get"
     ],
     "hint": "قلب",
     "hintEn": "inversion",
     "why": "{{Rarely}} + {{do}} + الفاعل → {{do we get}}.",
     "whyEn": "Rarely takes do before the subject."
    },
    {
     "q": "It was the delivery date ___ (that) caused the problem.",
     "accept": [
      "that"
     ],
     "hint": "cleft",
     "hintEn": "a cleft sentence",
     "why": "{{It was ... that}} → {{that}}.",
     "whyEn": "The cleft pattern is it was plus that."
    },
    {
     "q": "What I need ___ (be) more time.",
     "accept": [
      "is"
     ],
     "hint": "what ... is",
     "hintEn": "what ... is",
     "why": "{{What I need is}} + الاسم.",
     "whyEn": "The pattern is what I need is plus the noun."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence starting with never.",
     "ar": "اكتب جملة تبدأ بـ{{Never}}.",
     "model": "Never have I seen a client change the design so many times."
    },
    {
     "prompt": "Write a cleft sentence with it was.",
     "ar": "اكتب جملة مشقوقة بـ{{It was}}.",
     "model": "It was the late payment that stopped the print."
    },
    {
     "prompt": "Write a cleft sentence with what.",
     "ar": "اكتب جملة مشقوقة بـ{{What}}.",
     "model": "What we need is a faster printer."
    }
   ],
   "id": "b2-34",
   "num": 34,
   "part": {
    "num": 8,
    "en": "Linking, Emphasis and Articles",
    "ar": "الربط والتوكيد والأدوات"
   },
   "titleArHtml": "القلب والتوكيد",
   "slug": "u34.html"
  },
  {
   "summary": [
    {
     "en": "although takes a clause, despite takes a noun or -ing, however starts a new sentence, whereas compares inside one sentence.",
     "ar": "{{although}} بعدها جملة، و {{despite}} بعدها اسم أو {{-ing}}، و {{however}} بتبدأ جملة جديدة، و {{whereas}} بتقارن في جملة واحدة."
    },
    {
     "en": "to states a purpose with the same subject, so that when the subject changes, and so or such introduce a result.",
     "ar": "{{to}} للغرض لما الفاعل واحد، و {{so that}} لما الفاعل يتغير، و {{so}} و {{such}} للنتيجة."
    },
    {
     "en": "a is one of many, the is already known or unique, and general plurals and uncountables take no article.",
     "ar": "{{a}} واحد من كتير، و {{the}} معروف أو وحيد، والجمع العام وغير المعدود من غير أداة."
    },
    {
     "en": "A negative word at the front pulls the auxiliary before the subject, and cleft sentences move the important part forward.",
     "ar": "أداة النفي في الأول بتسحب الفعل المساعد قبل الفاعل، والجملة المشقوقة بتقدّم المهم للأول."
    }
   ],
   "mistake": {
    "bad": "Although the rain we were late. Never I have seen such a delay. I bought new printer.",
    "good": "Despite the rain we were late. Never have I seen such a delay. I bought a new printer.",
    "ar": "{{although}} محتاجة جملة كاملة، و {{Never}} في الأول بتحتاج قلب، والاسم المفرد المعدود محتاج أداة.",
    "en": "Although needs a full clause, never at the front needs inversion, and a singular countable noun needs an article."
   },
   "examples": [
    {
     "en": "Although the order was small, we gave it priority.",
     "ar": "مع إن الطلب كان صغير، اديناله أولوية.",
     "target": "Although"
    },
    {
     "en": "Despite the small order, we gave it priority.",
     "ar": "رغم إن الطلب صغير، اديناله أولوية.",
     "target": "Despite"
    },
    {
     "en": "We sent it early so that the client could approve it.",
     "ar": "بعتناها بدري عشان العميل يقدر يوافق.",
     "target": "so that"
    },
    {
     "en": "It was such a big order that we worked all night.",
     "ar": "كان طلب كبير لدرجة إننا اشتغلنا الليل كله.",
     "target": "such a big order that"
    },
    {
     "en": "The machine you bought is faster than ours.",
     "ar": "الماكينة اللي اشتريتها أسرع من بتاعتنا.",
     "target": "The machine"
    },
    {
     "en": "What we need is a second designer.",
     "ar": "اللي محتاجينه مصمم تاني.",
     "target": "What we need is"
    }
   ],
   "choose": [
    {
     "q": "___ the machine is old, it still prints well.",
     "opts": [
      "Despite",
      "Although",
      "However"
     ],
     "a": "Although",
     "why": {
      "Despite": "{{Despite}} بتحتاج اسم أو {{-ing}}، وبعدها جملة كاملة.",
      "However": "{{However}} بتبدأ جملة جديدة."
     },
     "whyEn": {
      "Despite": "Despite needs a noun or -ing, but a full clause follows.",
      "However": "However starts a new sentence."
     }
    },
    {
     "q": "We worked all night ___ the order could be ready.",
     "opts": [
      "so that",
      "to",
      "for"
     ],
     "a": "so that",
     "why": {
      "to": "{{to}} بتحتاج نفس الفاعل، وهنا الفاعل مختلف.",
      "for": "{{for}} ما بتقدمش جملة غرض."
     },
     "whyEn": {
      "to": "To needs the same subject, but the subject changes here.",
      "for": "For cannot introduce a purpose clause."
     }
    },
    {
     "q": "The price was ___ high that nobody bought it.",
     "opts": [
      "such",
      "so",
      "too"
     ],
     "a": "so",
     "why": {
      "such": "{{such}} بتيجي قبل الاسم.",
      "too": "{{too}} معناها أكتر من اللازم، والجملة عن نتيجة."
     },
     "whyEn": {
      "such": "Such goes before a noun.",
      "too": "Too means more than necessary; this sentence gives a result."
     }
    },
    {
     "q": "I need ___ envelope for the invoice.",
     "opts": [
      "a",
      "the",
      "—"
     ],
     "a": "a",
     "why": {
      "the": "{{the}} لو السامع عارف أنهي ظرف.",
      "—": "الاسم المفرد المعدود محتاج أداة."
     },
     "whyEn": {
      "the": "The would mean a specific envelope the listener knows.",
      "—": "A singular countable noun needs an article."
     }
    },
    {
     "q": "Rarely ___ such a fast delivery.",
     "opts": [
      "we see",
      "do we see",
      "we do see"
     ],
     "a": "do we see",
     "why": {
      "we see": "بعد {{Rarely}} في الأول لازم القلب.",
      "we do see": "{{do}} لازم تيجي قبل الفاعل."
     },
     "whyEn": {
      "we see": "Rarely at the front forces inversion.",
      "we do see": "The auxiliary must come before the subject."
     }
    }
   ],
   "complete": [
    {
     "q": "___ (Despite) the high price, they ordered two hundred copies.",
     "accept": [
      "despite",
      "in spite of"
     ],
     "hint": "اسم",
     "hintEn": "a noun",
     "why": "اسم بعد الأداة → {{Despite}}.",
     "whyEn": "A noun takes despite."
    },
    {
     "q": "I wrote it down ___ (so that) I would not forget.",
     "accept": [
      "so that"
     ],
     "hint": "جملة غرض",
     "hintEn": "a purpose clause",
     "why": "غرض بجملة كاملة → {{so that}}.",
     "whyEn": "A purpose clause takes so that."
    },
    {
     "q": "She is ___ (an) designer.",
     "accept": [
      "an"
     ],
     "hint": "قبل صوت متحرك",
     "hintEn": "before a vowel sound",
     "why": "قبل صوت متحرك → {{an}}.",
     "whyEn": "Before a vowel sound the form is an."
    },
    {
     "q": "Never ___ (I / see) a client so happy.",
     "accept": [
      "have I seen"
     ],
     "hint": "قلب",
     "hintEn": "inversion",
     "why": "{{Never}} + {{have}} + الفاعل.",
     "whyEn": "Never takes the auxiliary before the subject."
    }
   ],
   "produce": [
    {
     "prompt": "Write about a difficult order using although and despite.",
     "ar": "اكتب عن طلب صعب بـ{{although}} و {{despite}}.",
     "model": "Although the deadline was tight, we delivered on time. Despite the small team, we finished two hundred posters."
    },
    {
     "prompt": "Emphasise one thing with a cleft sentence.",
     "ar": "وكّد حاجة بجملة مشقوقة.",
     "model": "It was the missing logo that delayed the whole order."
    }
   ],
   "id": "b2-r8",
   "kind": "revision",
   "part_num": 8,
   "title": {
    "en": "Revision — Part 8",
    "ar": "مراجعة الباب الثامن"
   },
   "part": {
    "num": 8,
    "en": "Linking, Emphasis and Articles",
    "ar": "الربط والتوكيد والأدوات"
   },
   "titleArHtml": "مراجعة الباب الثامن",
   "slug": "r8.html"
  }
 ]
};
