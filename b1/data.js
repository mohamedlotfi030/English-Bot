/* Consistency English · B1 interactive edition — all unit content. */
const BOOK = {
 "meta": {
  "brand": "Consistency English",
  "level": "B1",
  "site": "mohamedlotfi030.github.io/English-Bot"
 },
 "parts": [
  {
   "num": 1,
   "en": "Perfect Tenses",
   "ar": "الأزمنة التامة"
  },
  {
   "num": 2,
   "en": "The Advanced Future",
   "ar": "المستقبل المتقدم"
  },
  {
   "num": 3,
   "en": "The Passive",
   "ar": "المبني للمجهول"
  },
  {
   "num": 4,
   "en": "Conditionals and Hypotheticals",
   "ar": "الشرط والافتراض"
  },
  {
   "num": 5,
   "en": "Advanced Modals",
   "ar": "الأفعال الناقصة المتقدمة"
  },
  {
   "num": 6,
   "en": "Reported Speech",
   "ar": "الكلام المنقول"
  },
  {
   "num": 7,
   "en": "Relative Clauses and Linking",
   "ar": "الجمل الوصلية والروابط"
  },
  {
   "num": 8,
   "en": "Nouns and Verbs",
   "ar": "الأسماء والأفعال"
  }
 ],
 "units": [
  {
   "id": "b1-01",
   "num": 1,
   "title": {
    "en": "Present Perfect Continuous",
    "ar": "المضارع التام المستمر"
   },
   "rule": {
    "en": "Use [[have been]] or [[has been]] + verb-ing for an action that started in the past and is still going on, or has just stopped and still shows: I have been working here for two years, she is tired because she has been running.",
    "ar": "بنستخدم {{have been}} أو {{has been}} + الفعل + {{ing}} لحاجة بدأت في الماضي ولسه مستمرة، أو خلصت حالًا وأثرها لسه باين: I have been working here for two years."
   },
   "why": "الفرق عن المضارع التام البسيط إننا بنركّز على المدة والنشاط نفسه، مش على النتيجة.",
   "whyEn": "Unlike the present perfect simple, this form focuses on the activity and its length, not on the result.",
   "mistake": {
    "bad": "I have been work here for two years.",
    "good": "I have been working here for two years.",
    "ar": "بعد {{have been}} الفعل بياخد {{-ing}}.",
    "en": "After have been the verb takes -ing."
   },
   "table": {
    "title": "Form",
    "titleAr": "التكوين",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "I / you / we / they",
      "have been + ing",
      "I have been waiting."
     ],
     [
      "he / she / it",
      "has been + ing",
      "She has been working."
     ],
     [
      "negative",
      "haven't / hasn't been + ing",
      "It hasn't been raining."
     ]
    ]
   },
   "examples": [
    {
     "en": "I have been working here for two years.",
     "ar": "بشتغل هنا من سنتين.",
     "target": "have been working"
    },
    {
     "en": "She is tired because she has been running.",
     "ar": "هي تعبانة عشان كانت بتجري.",
     "target": "has been running"
    },
    {
     "en": "It has been raining all morning.",
     "ar": "الدنيا بتشتي طول الصبح.",
     "target": "has been raining"
    },
    {
     "en": "They have been waiting since six.",
     "ar": "هم مستنيين من الساعة ستة.",
     "target": "have been waiting"
    },
    {
     "en": "How long have you been studying English?",
     "ar": "بتدرس إنجليزي من قد إيه؟",
     "target": "have you been studying"
    },
    {
     "en": "He hasn't been sleeping well.",
     "ar": "هو مش بينام كويس.",
     "target": "hasn't been sleeping"
    }
   ],
   "choose": [
    {
     "q": "I ___ here for two years.",
     "opts": [
      "have been working",
      "have worked",
      "am working"
     ],
     "a": "have been working",
     "why": {
      "have worked": "المدة لسه مستمرة، والمضارع التام المستمر أدق هنا.",
      "am working": "{{am working}} للحاضر بس."
     },
     "whyEn": {
      "have worked": "The period is still going on, so the continuous is the natural choice.",
      "am working": "That is only the present."
     }
    },
    {
     "q": "She is tired because she ___ .",
     "opts": [
      "has been running",
      "has run",
      "runs"
     ],
     "a": "has been running",
     "why": {
      "has run": "الأثر لسه باين، فالمستمر أدق.",
      "runs": "{{runs}} عادة."
     },
     "whyEn": {
      "has run": "The effect is still visible, so the continuous fits.",
      "runs": "That is a habit."
     }
    },
    {
     "q": "It ___ all morning.",
     "opts": [
      "has been raining",
      "has rained",
      "rains"
     ],
     "a": "has been raining",
     "why": {
      "has rained": "المدة مستمرة، فالمستمر أدق.",
      "rains": "{{rains}} عادة."
     },
     "whyEn": {
      "has rained": "The period continues, so the continuous fits.",
      "rains": "That is a habit."
     }
    },
    {
     "q": "How long ___ English?",
     "opts": [
      "have you been studying",
      "do you study",
      "are you studying"
     ],
     "a": "have you been studying",
     "why": {
      "do you study": "{{How long}} بتيجي مع المضارع التام المستمر.",
      "are you studying": "{{are you studying}} للحاضر بس."
     },
     "whyEn": {
      "do you study": "How long goes with the present perfect continuous.",
      "are you studying": "That is only the present."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ been working here for two years.",
     "accept": [
      "have"
     ],
     "hint": "I",
     "hintEn": "I",
     "why": "{{I}} + {{have been}}.",
     "whyEn": "I plus have been."
    },
    {
     "q": "She ___ been running.",
     "accept": [
      "has"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "{{she}} + {{has been}}.",
     "whyEn": "She plus has been."
    },
    {
     "q": "It has been ___ all morning.",
     "accept": [
      "raining"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{rain}} + {{ing}}.",
     "whyEn": "Rain plus -ing."
    },
    {
     "q": "They have been ___ since six.",
     "accept": [
      "waiting"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{wait}} + {{ing}}.",
     "whyEn": "Wait plus -ing."
    }
   ],
   "produce": [
    {
     "prompt": "Say how long you have been learning English.",
     "ar": "قول بتتعلم إنجليزي من قد إيه.",
     "model": "I have been learning English for three years."
    },
    {
     "prompt": "Explain why someone looks tired, using has been.",
     "ar": "اشرح ليه حد شكله تعبان بـhas been.",
     "model": "He looks tired because he has been working all day."
    },
    {
     "prompt": "Write a question with How long have you been ...?",
     "ar": "اكتب سؤال بـHow long have you been.",
     "model": "How long have you been living in Cairo?"
    }
   ],
   "part": {
    "num": 1,
    "en": "Perfect Tenses",
    "ar": "الأزمنة التامة"
   },
   "titleArHtml": "المضارع التام المستمر",
   "slug": "u01.html"
  },
  {
   "id": "b1-02",
   "num": 2,
   "title": {
    "en": "Present Perfect Simple vs Continuous",
    "ar": "التام البسيط مقابل المستمر"
   },
   "rule": {
    "en": "The simple form counts results: I have painted the room. The continuous form shows the activity and its length: I have been painting the room. Use the simple with how much and how many, and the continuous with how long.",
    "ar": "البسيط بيعد النتيجة: I have painted the room. والمستمر بيوضح النشاط ومدته: I have been painting the room. وبنستخدم البسيط مع {{how much}} و{{how many}}، والمستمر مع {{how long}}."
   },
   "why": "لو السؤال عن كمية أو عدد، البسيط. ولو السؤال عن مدة، المستمر.",
   "whyEn": "Ask how much or how many and the simple fits; ask how long and the continuous fits.",
   "mistake": {
    "bad": "I have been painting three walls.",
    "good": "I have painted three walls.",
    "ar": "مع العدد بنستخدم المضارع التام البسيط.",
    "en": "With a number of completed things, use the present perfect simple."
   },
   "table": {
    "title": "Which one",
    "titleAr": "أنهي واحد",
    "head": {
     "a": "Focus",
     "aAr": "التركيز",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "result, number",
      "simple",
      "I have painted three walls."
     ],
     [
      "activity, length",
      "continuous",
      "I have been painting all day."
     ],
     [
      "how long",
      "continuous",
      "How long have you been reading?"
     ]
    ]
   },
   "examples": [
    {
     "en": "I have painted the room.",
     "ar": "أنا دهنت الأوضة.",
     "target": "have painted"
    },
    {
     "en": "I have been painting the room.",
     "ar": "أنا كنت بدهن الأوضة.",
     "target": "have been painting"
    },
    {
     "en": "She has written three emails.",
     "ar": "هي كتبت تلات إيميلات.",
     "target": "has written"
    },
    {
     "en": "She has been writing emails all morning.",
     "ar": "هي بتكتب إيميلات طول الصبح.",
     "target": "has been writing"
    },
    {
     "en": "How long have you been waiting?",
     "ar": "مستني من قد إيه؟",
     "target": "have you been waiting"
    },
    {
     "en": "How many pages have you read?",
     "ar": "قريت كام صفحة؟",
     "target": "have you read"
    }
   ],
   "choose": [
    {
     "q": "I ___ three walls.",
     "opts": [
      "have painted",
      "have been painting",
      "am painting"
     ],
     "a": "have painted",
     "why": {
      "have been painting": "مع العدد بنستخدم البسيط.",
      "am painting": "{{am painting}} للحاضر."
     },
     "whyEn": {
      "have been painting": "With a number we use the simple.",
      "am painting": "That is the present."
     }
    },
    {
     "q": "I ___ all day, that's why I'm tired.",
     "opts": [
      "have been painting",
      "have painted",
      "paint"
     ],
     "a": "have been painting",
     "why": {
      "have painted": "التركيز على النشاط ومدته، فالمستمر.",
      "paint": "{{paint}} مضارع بسيط."
     },
     "whyEn": {
      "have painted": "The focus is the activity and its length.",
      "paint": "That is the simple present."
     }
    },
    {
     "q": "How long ___ waiting?",
     "opts": [
      "have you been",
      "have you",
      "are you"
     ],
     "a": "have you been",
     "why": {
      "have you": "{{How long}} محتاجة {{been}}.",
      "are you": "{{are you waiting}} للحاضر بس."
     },
     "whyEn": {
      "have you": "How long needs been here.",
      "are you": "That is only the present."
     }
    },
    {
     "q": "How many pages ___ ?",
     "opts": [
      "have you read",
      "have you been reading",
      "do you read"
     ],
     "a": "have you read",
     "why": {
      "have you been reading": "{{how many}} مع البسيط.",
      "do you read": "{{do you read}} عادة."
     },
     "whyEn": {
      "have you been reading": "How many goes with the simple.",
      "do you read": "That is a habit."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ painted three walls.",
     "accept": [
      "have"
     ],
     "hint": "بسيط",
     "hintEn": "simple",
     "why": "{{have painted}} للنتيجة.",
     "whyEn": "Have painted shows the result."
    },
    {
     "q": "I have ___ painting all day.",
     "accept": [
      "been"
     ],
     "hint": "been",
     "hintEn": "been",
     "why": "{{have been painting}}.",
     "whyEn": "Have been painting."
    },
    {
     "q": "How long have you been ___ ?",
     "accept": [
      "waiting"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{waiting}}.",
     "whyEn": "Waiting."
    },
    {
     "q": "How many pages have you ___ ?",
     "accept": [
      "read"
     ],
     "hint": "التصريف التالت",
     "hintEn": "past participle",
     "why": "{{read}} التصريف التالت.",
     "whyEn": "Read is the third form."
    }
   ],
   "produce": [
    {
     "prompt": "Write one sentence with the simple form and one with the continuous.",
     "ar": "اكتب جملة بالبسيط وجملة بالمستمر.",
     "model": "I have written two reports. I have been writing since nine."
    },
    {
     "prompt": "Ask two questions, one with how long and one with how many.",
     "ar": "اسأل سؤالين، واحد بـhow long وواحد بـhow many.",
     "model": "How long have you been studying? How many lessons have you finished?"
    }
   ],
   "part": {
    "num": 1,
    "en": "Perfect Tenses",
    "ar": "الأزمنة التامة"
   },
   "titleArHtml": "التام البسيط مقابل المستمر",
   "slug": "u02.html"
  },
  {
   "id": "b1-03",
   "num": 3,
   "title": {
    "en": "Past Perfect Simple",
    "ar": "الماضي التام"
   },
   "rule": {
    "en": "Use [[had]] + the past participle for the earlier of two past actions: When I arrived, the film had started. The past perfect is the action that happened first.",
    "ar": "بنستخدم {{had}} + التصريف التالت للأحداث اللي حصلت قبل حاجة تانية في الماضي: When I arrived, the film had started."
   },
   "why": "لو فيه حدثين في الماضي، اللي حصل الأول بياخد {{had}} + التصريف التالت، والتاني ماضي بسيط.",
   "whyEn": "With two past events, the one that happened first takes had plus the past participle; the later one stays in the past simple.",
   "mistake": {
    "bad": "When I arrived, the film already started.",
    "good": "When I arrived, the film had already started.",
    "ar": "الحدث الأسبق بياخد {{had}} + التصريف التالت.",
    "en": "The earlier event takes had plus the past participle."
   },
   "table": {
    "title": "Two events",
    "titleAr": "حدثين",
    "head": {
     "a": "Order",
     "aAr": "الترتيب",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "first event",
      "had + V3",
      "The film had started."
     ],
     [
      "second event",
      "past simple",
      "I arrived."
     ],
     [
      "negative",
      "hadn't + V3",
      "She hadn't seen it."
     ]
    ]
   },
   "examples": [
    {
     "en": "When I arrived, the film had started.",
     "ar": "لما وصلت، الفيلم كان بدأ.",
     "target": "had started"
    },
    {
     "en": "She had finished before he called.",
     "ar": "هي كانت خلصت قبل ما هو يكلم.",
     "target": "had finished"
    },
    {
     "en": "They had left when we got there.",
     "ar": "هم كانوا مشيوا لما وصلنا.",
     "target": "had left"
    },
    {
     "en": "I hadn't seen him before that day.",
     "ar": "ما كنتش شفته قبل اليوم ده.",
     "target": "hadn't seen"
    },
    {
     "en": "He had never flown before.",
     "ar": "هو ما كانش طار قبل كده.",
     "target": "had never flown"
    },
    {
     "en": "After she had eaten, she went out.",
     "ar": "بعد ما أكلت، خرجت.",
     "target": "had eaten"
    }
   ],
   "choose": [
    {
     "q": "When I arrived, the film ___ .",
     "opts": [
      "had started",
      "started",
      "has started"
     ],
     "a": "had started",
     "why": {
      "started": "الفيلم بدأ قبل وصولي، فالماضي التام.",
      "has started": "{{has started}} بيربط بالحاضر."
     },
     "whyEn": {
      "started": "The film started before I arrived, so the past perfect.",
      "has started": "That links to the present."
     }
    },
    {
     "q": "She ___ before he called.",
     "opts": [
      "had finished",
      "finished",
      "has finished"
     ],
     "a": "had finished",
     "why": {
      "finished": "الخلاص حصل الأول، فالماضي التام.",
      "has finished": "{{has finished}} بيربط بالحاضر."
     },
     "whyEn": {
      "finished": "The finishing came first, so the past perfect.",
      "has finished": "That links to the present."
     }
    },
    {
     "q": "I ___ him before that day.",
     "opts": [
      "hadn't seen",
      "didn't see",
      "haven't seen"
     ],
     "a": "hadn't seen",
     "why": {
      "didn't see": "الحدث الأسبق بياخد {{hadn't}}.",
      "haven't seen": "{{haven't}} بيربط بالحاضر."
     },
     "whyEn": {
      "didn't see": "The earlier event takes hadn't.",
      "haven't seen": "That links to the present."
     }
    },
    {
     "q": "After she ___ , she went out.",
     "opts": [
      "had eaten",
      "ate",
      "has eaten"
     ],
     "a": "had eaten",
     "why": {
      "ate": "بعد {{after}} الحدث الأسبق بياخد {{had}}.",
      "has eaten": "{{has}} بيربط بالحاضر."
     },
     "whyEn": {
      "ate": "After the earlier event, use had.",
      "has eaten": "That links to the present."
     }
    }
   ],
   "complete": [
    {
     "q": "When I arrived, the film ___ started.",
     "accept": [
      "had"
     ],
     "hint": "أسبق",
     "hintEn": "earlier",
     "why": "{{had started}}.",
     "whyEn": "Had started."
    },
    {
     "q": "She had ___ before he called.",
     "accept": [
      "finished"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{finish}} → {{finished}}.",
     "whyEn": "Finish becomes finished."
    },
    {
     "q": "They ___ left when we got there.",
     "accept": [
      "had"
     ],
     "hint": "أسبق",
     "hintEn": "earlier",
     "why": "{{had left}}.",
     "whyEn": "Had left."
    },
    {
     "q": "He had never ___ before.",
     "accept": [
      "flown"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{fly}} → {{flown}}.",
     "whyEn": "Fly becomes flown."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences about what had happened before you arrived somewhere.",
     "ar": "اكتب جملتين عن اللي كان حصل قبل ما توصل.",
     "model": "When I got to the office, the meeting had finished. Everyone had already left."
    },
    {
     "prompt": "Write a sentence with hadn't before.",
     "ar": "اكتب جملة فيها hadn't قبل.",
     "model": "I hadn't eaten anything before the lesson."
    },
    {
     "prompt": "Write a sentence with After ... had ...",
     "ar": "اكتب جملة فيها After ... had.",
     "model": "After we had finished dinner, we watched a film."
    }
   ],
   "part": {
    "num": 1,
    "en": "Perfect Tenses",
    "ar": "الأزمنة التامة"
   },
   "titleArHtml": "الماضي التام",
   "slug": "u03.html"
  },
  {
   "id": "b1-04",
   "num": 4,
   "title": {
    "en": "Past Perfect Continuous",
    "ar": "الماضي التام المستمر"
   },
   "rule": {
    "en": "Use [[had been]] + verb-ing for an activity that had been going on for some time before another past moment: She had been waiting for an hour when the bus came.",
    "ar": "بنستخدم {{had been}} + الفعل + {{ing}} لنشاط كان مستمر لفترة قبل لحظة في الماضي: She had been waiting for an hour when the bus came."
   },
   "why": "زي الماضي التام، لكن بيركّز على مدة النشاط اللي سبق الحدث التاني.",
   "whyEn": "Like the past perfect, but it stresses how long the earlier activity had been going on.",
   "mistake": {
    "bad": "She had been wait for an hour.",
    "good": "She had been waiting for an hour.",
    "ar": "بعد {{had been}} الفعل بياخد {{-ing}}.",
    "en": "After had been the verb takes -ing."
   },
   "table": {
    "title": "Form",
    "titleAr": "التكوين",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "all subjects",
      "had been + ing",
      "They had been driving."
     ],
     [
      "negative",
      "hadn't been + ing",
      "He hadn't been sleeping."
     ],
     [
      "question",
      "Had you been + ing?",
      "Had you been waiting long?"
     ]
    ]
   },
   "examples": [
    {
     "en": "She had been waiting for an hour when the bus came.",
     "ar": "كانت مستنية ساعة لما الأتوبيس جه.",
     "target": "had been waiting"
    },
    {
     "en": "They had been driving all night.",
     "ar": "كانوا سايقين طول الليل.",
     "target": "had been driving"
    },
    {
     "en": "He hadn't been sleeping well.",
     "ar": "هو ما كانش بينام كويس.",
     "target": "hadn't been sleeping"
    },
    {
     "en": "I had been working there for a year before I left.",
     "ar": "كنت بشتغل هناك سنة قبل ما أمشي.",
     "target": "had been working"
    },
    {
     "en": "Had you been waiting long?",
     "ar": "كنت مستني كتير؟",
     "target": "Had you been waiting"
    },
    {
     "en": "The ground was wet because it had been raining.",
     "ar": "الأرض كانت مبلولة عشان كانت بتشتي.",
     "target": "had been raining"
    }
   ],
   "choose": [
    {
     "q": "She ___ for an hour when the bus came.",
     "opts": [
      "had been waiting",
      "had waited",
      "was waiting"
     ],
     "a": "had been waiting",
     "why": {
      "had waited": "المدة والاستمرار واضحين، فالمستمر أدق.",
      "was waiting": "{{was waiting}} مش بيوضح إنها سبقت."
     },
     "whyEn": {
      "had waited": "The length is the point, so the continuous fits.",
      "was waiting": "That does not show it came first."
     }
    },
    {
     "q": "The ground was wet because it ___ .",
     "opts": [
      "had been raining",
      "had rained",
      "was raining"
     ],
     "a": "had been raining",
     "why": {
      "had rained": "الاستمرار هو المقصود.",
      "was raining": "{{was raining}} مش بيوضح الترتيب."
     },
     "whyEn": {
      "had rained": "The continuing activity is the point.",
      "was raining": "That does not show the order."
     }
    },
    {
     "q": "I ___ there for a year before I left.",
     "opts": [
      "had been working",
      "had worked",
      "worked"
     ],
     "a": "had been working",
     "why": {
      "had worked": "المدة الطويلة بتاخد المستمر.",
      "worked": "{{worked}} ماضي بسيط."
     },
     "whyEn": {
      "had worked": "A long period takes the continuous.",
      "worked": "That is the past simple."
     }
    },
    {
     "q": "___ you been waiting long?",
     "opts": [
      "Had",
      "Have",
      "Did"
     ],
     "a": "Had",
     "why": {
      "Have": "{{Have}} بيربط بالحاضر.",
      "Did": "{{Did been}} غلط."
     },
     "whyEn": {
      "Have": "Have links to the present.",
      "Did": "Did been is not correct."
     }
    }
   ],
   "complete": [
    {
     "q": "She ___ been waiting for an hour.",
     "accept": [
      "had"
     ],
     "hint": "had",
     "hintEn": "had",
     "why": "{{had been waiting}}.",
     "whyEn": "Had been waiting."
    },
    {
     "q": "They had been ___ all night.",
     "accept": [
      "driving"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{drive}} → {{driving}}.",
     "whyEn": "Drive becomes driving."
    },
    {
     "q": "The ground was wet because it had been ___ .",
     "accept": [
      "raining"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{raining}}.",
     "whyEn": "Raining."
    },
    {
     "q": "He hadn't ___ sleeping well.",
     "accept": [
      "been"
     ],
     "hint": "been",
     "hintEn": "been",
     "why": "{{hadn't been sleeping}}.",
     "whyEn": "Hadn't been sleeping."
    }
   ],
   "produce": [
    {
     "prompt": "Explain a past situation with had been and a reason.",
     "ar": "اشرح موقف في الماضي بـhad been وسبب.",
     "model": "The street was full of water because it had been raining all night."
    },
    {
     "prompt": "Say how long you had been doing something before a past event.",
     "ar": "قول كنت بتعمل حاجة من قد إيه قبل حدث في الماضي.",
     "model": "I had been studying for two hours when the power went off."
    }
   ],
   "part": {
    "num": 1,
    "en": "Perfect Tenses",
    "ar": "الأزمنة التامة"
   },
   "titleArHtml": "الماضي التام المستمر",
   "slug": "u04.html"
  },
  {
   "id": "b1-05",
   "num": 5,
   "title": {
    "en": "Narrative Tenses",
    "ar": "أزمنة الحكي"
   },
   "rule": {
    "en": "In a story, the past simple carries the main events, the past continuous sets the scene, and the past perfect shows what had already happened: I was walking home when I saw a car that had stopped in the middle of the road.",
    "ar": "في الحكي، الماضي البسيط بيحمل الأحداث الأساسية، والماضي المستمر بيرسم الخلفية، والماضي التام بيوضح اللي كان حصل قبلها: I was walking home when I saw a car that had stopped."
   },
   "why": "المستمر خلفية، والبسيط حدث، والتام حاجة أقدم من الحدث. الترتيب بيدي القصة معناها.",
   "whyEn": "The continuous is the background, the simple is the event, and the perfect is what came before it.",
   "mistake": {
    "bad": "I walked home when I was seeing a car that stopped.",
    "good": "I was walking home when I saw a car that had stopped.",
    "ar": "الخلفية مستمر، والحدث بسيط، والأقدم تام.",
    "en": "Background is continuous, the event is simple, and the earlier action is perfect."
   },
   "table": {
    "title": "Three jobs",
    "titleAr": "تلات وظايف",
    "head": {
     "a": "Job",
     "aAr": "الوظيفة",
     "b": "Tense",
     "bAr": "الزمن",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "background",
      "past continuous",
      "I was walking home."
     ],
     [
      "main event",
      "past simple",
      "I saw a car."
     ],
     [
      "earlier",
      "past perfect",
      "It had stopped."
     ]
    ]
   },
   "examples": [
    {
     "en": "I was walking home when I saw a car.",
     "ar": "كنت ماشي البيت لما شفت عربية.",
     "target": "was walking"
    },
    {
     "en": "The car had stopped in the middle of the road.",
     "ar": "العربية كانت وقفت في نص الطريق.",
     "target": "had stopped"
    },
    {
     "en": "While we were eating, the phone rang.",
     "ar": "إحنا كنا بناكل والتليفون رن.",
     "target": "were eating"
    },
    {
     "en": "She had never seen the sea before that day.",
     "ar": "ما كانتش شافت البحر قبل اليوم ده.",
     "target": "had never seen"
    },
    {
     "en": "It was raining when we left the house.",
     "ar": "كانت بتشتي لما خرجنا من البيت.",
     "target": "was raining"
    },
    {
     "en": "He opened the door and went in.",
     "ar": "هو فتح الباب ودخل.",
     "target": "opened"
    }
   ],
   "choose": [
    {
     "q": "I ___ home when I saw a car.",
     "opts": [
      "was walking",
      "walked",
      "had walked"
     ],
     "a": "was walking",
     "why": {
      "walked": "ده خلفية، فالمستمر.",
      "had walked": "{{had walked}} أقدم من الحدث، ومش ده المقصود."
     },
     "whyEn": {
      "walked": "This is background, so the continuous.",
      "had walked": "That would be earlier than the event."
     }
    },
    {
     "q": "The car ___ in the middle of the road before I saw it.",
     "opts": [
      "had stopped",
      "stopped",
      "was stopping"
     ],
     "a": "had stopped",
     "why": {
      "stopped": "الوقوف حصل قبل ما أشوفها، فالتام.",
      "was stopping": "{{was stopping}} مش بيوضح الأسبقية."
     },
     "whyEn": {
      "stopped": "The stopping came first, so the perfect.",
      "was stopping": "That does not show it came first."
     }
    },
    {
     "q": "While we ___ , the phone rang.",
     "opts": [
      "were eating",
      "ate",
      "had eaten"
     ],
     "a": "were eating",
     "why": {
      "ate": "{{while}} + خلفية مستمرة.",
      "had eaten": "{{had eaten}} أقدم من الرنة."
     },
     "whyEn": {
      "ate": "While sets a continuous background.",
      "had eaten": "That would be earlier than the ring."
     }
    },
    {
     "q": "She had never ___ the sea before that day.",
     "opts": [
      "seen",
      "saw",
      "see"
     ],
     "a": "seen",
     "why": {
      "saw": "بعد {{had}} التصريف التالت.",
      "see": "{{see}} تصريف أول."
     },
     "whyEn": {
      "saw": "After had, the third form.",
      "see": "See is the base form."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ walking home when I saw a car.",
     "accept": [
      "was"
     ],
     "hint": "خلفية",
     "hintEn": "background",
     "why": "{{was walking}} خلفية.",
     "whyEn": "Was walking is the background."
    },
    {
     "q": "The car had ___ in the road.",
     "accept": [
      "stopped"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{had stopped}}.",
     "whyEn": "Had stopped."
    },
    {
     "q": "While we were ___ , the phone rang.",
     "accept": [
      "eating"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{were eating}}.",
     "whyEn": "Were eating."
    },
    {
     "q": "He opened the door and ___ in.",
     "accept": [
      "went"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{go}} → {{went}}.",
     "whyEn": "Go becomes went."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences that tell a short story using the three narrative tenses.",
     "ar": "اكتب تلات جمل تحكي قصة قصيرة بالأزمنة التلاتة.",
     "model": "I was waiting at the station. The train had left early, so I called my brother and he came to get me."
    },
    {
     "prompt": "Describe a scene with while and the past continuous.",
     "ar": "اوصف مشهد بـwhile والماضي المستمر.",
     "model": "While they were playing football, it started to rain."
    }
   ],
   "part": {
    "num": 1,
    "en": "Perfect Tenses",
    "ar": "الأزمنة التامة"
   },
   "titleArHtml": "أزمنة الحكي",
   "slug": "u05.html"
  },
  {
   "id": "b1-r1",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 1",
    "ar": "مراجعة الباب الأول"
   },
   "summary": [
    {
     "en": "have/has been + ing for an activity that started in the past and continues.",
     "ar": "have/has been + ing لنشاط بدأ في الماضي ولسه مستمر."
    },
    {
     "en": "the simple counts results and numbers, the continuous shows length.",
     "ar": "البسيط بيعد النتائج والأعداد، والمستمر بيوضح المدة."
    },
    {
     "en": "had + V3 for the earlier of two past events.",
     "ar": "had + التصريف التالت للأسبق من حدثين في الماضي."
    },
    {
     "en": "had been + ing for an activity going on before a past moment.",
     "ar": "had been + ing لنشاط مستمر قبل لحظة في الماضي."
    },
    {
     "en": "in a story: continuous for background, simple for events, perfect for what came before.",
     "ar": "في الحكي: المستمر للخلفية، والبسيط للأحداث، والتام للأقدم."
    }
   ],
   "mistake": {
    "bad": "I have been work here since two years and when I arrived the film already started.",
    "good": "I have been working here for two years and when I arrived the film had already started.",
    "ar": "بعد {{have been}} بنستخدم {{-ing}}، والمدة بـ{{for}}، والحدث الأسبق بـ{{had}}.",
    "en": "After have been use -ing, a length takes for, and the earlier event takes had."
   },
   "examples": [
    {
     "en": "I have been working here for two years.",
     "ar": "بشتغل هنا من سنتين.",
     "target": "have been working"
    },
    {
     "en": "I have painted three walls.",
     "ar": "دهنت تلات حيطان.",
     "target": "have painted"
    },
    {
     "en": "When I arrived, the film had started.",
     "ar": "لما وصلت الفيلم كان بدأ.",
     "target": "had started"
    },
    {
     "en": "She had been waiting for an hour.",
     "ar": "كانت مستنية ساعة.",
     "target": "had been waiting"
    },
    {
     "en": "It was raining when we left.",
     "ar": "كانت بتشتي لما خرجنا.",
     "target": "was raining"
    },
    {
     "en": "How long have you been studying?",
     "ar": "بتدرس من قد إيه؟",
     "target": "have you been studying"
    }
   ],
   "choose": [
    {
     "q": "I ___ here for two years.",
     "opts": [
      "have been working",
      "have worked",
      "work"
     ],
     "a": "have been working",
     "why": {
      "have worked": "المدة مستمرة.",
      "work": "{{work}} مضارع بسيط."
     },
     "whyEn": {
      "have worked": "The period continues.",
      "work": "That is the simple present."
     }
    },
    {
     "q": "How many pages ___ ?",
     "opts": [
      "have you read",
      "have you been reading",
      "do you read"
     ],
     "a": "have you read",
     "why": {
      "have you been reading": "{{how many}} مع البسيط.",
      "do you read": "{{do}} عادة."
     },
     "whyEn": {
      "have you been reading": "How many takes the simple.",
      "do you read": "That is a habit."
     }
    },
    {
     "q": "When I arrived, the film ___ .",
     "opts": [
      "had started",
      "started",
      "has started"
     ],
     "a": "had started",
     "why": {
      "started": "الفيلم بدأ الأول.",
      "has started": "{{has}} للجاضر."
     },
     "whyEn": {
      "started": "It started first.",
      "has started": "That links to the present."
     }
    },
    {
     "q": "The ground was wet because it ___ .",
     "opts": [
      "had been raining",
      "rained",
      "rains"
     ],
     "a": "had been raining",
     "why": {
      "rained": "الاستمرار مقصود.",
      "rains": "{{rains}} عادة."
     },
     "whyEn": {
      "rained": "The continuing is the point.",
      "rains": "That is a habit."
     }
    },
    {
     "q": "While we ___ , the phone rang.",
     "opts": [
      "were eating",
      "ate",
      "had eaten"
     ],
     "a": "were eating",
     "why": {
      "ate": "{{while}} + مستمر.",
      "had eaten": "أقدم من الرنة."
     },
     "whyEn": {
      "ate": "While takes the continuous.",
      "had eaten": "That is earlier."
     }
    }
   ],
   "complete": [
    {
     "q": "I have ___ working here for two years.",
     "accept": [
      "been"
     ],
     "hint": "been",
     "hintEn": "been",
     "why": "{{have been working}}.",
     "whyEn": "Have been working."
    },
    {
     "q": "When I arrived, the film ___ started.",
     "accept": [
      "had"
     ],
     "hint": "أسبق",
     "hintEn": "earlier",
     "why": "{{had started}}.",
     "whyEn": "Had started."
    },
    {
     "q": "She had been ___ for an hour.",
     "accept": [
      "waiting"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{waiting}}.",
     "whyEn": "Waiting."
    },
    {
     "q": "He opened the door and ___ in.",
     "accept": [
      "went"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{went}}.",
     "whyEn": "Went."
    }
   ],
   "produce": [
    {
     "prompt": "Tell a five-line story about a day that went wrong, using all four past and perfect forms.",
     "ar": "احكي قصة خمس سطور عن يوم اتعكّر، مستخدمًا الأزمنة الأربعة.",
     "model": "I had been planning the trip for weeks. On Friday I was waiting at the station when I realised I had left my bag at home. I had to go back. By the time I returned, the train had gone."
    }
   ],
   "part": {
    "num": 1,
    "en": "Perfect Tenses",
    "ar": "الأزمنة التامة"
   },
   "titleArHtml": "مراجعة الباب الأول",
   "slug": "r1.html"
  },
  {
   "id": "b1-06",
   "num": 6,
   "title": {
    "en": "Future Continuous",
    "ar": "المستقبل المستمر"
   },
   "rule": {
    "en": "Use [[will be]] + verb-ing for an action that will be in progress at a point in the future: At eight tonight I will be driving to Alexandria.",
    "ar": "بنستخدم {{will be}} + الفعل + {{ing}} لحاجة هتكون شغالة في لحظة معينة في المستقبل: At eight tonight I will be driving to Alexandria."
   },
   "why": "مش وعد ولا خطة، ده وصف للحظة مستقبلية وإحنا في نص الحاجة.",
   "whyEn": "It is not a promise or a plan; it describes a moment in the future with the action already in progress.",
   "mistake": {
    "bad": "At eight I will driving.",
    "good": "At eight I will be driving.",
    "ar": "{{will be}} + {{ing}}، والـ{{be}} ما بتتشالش.",
    "en": "The form is will be plus -ing; be is never dropped."
   },
   "table": {
    "title": "Form",
    "titleAr": "التكوين",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "all subjects",
      "will be + ing",
      "I will be working."
     ],
     [
      "negative",
      "won't be + ing",
      "She won't be coming."
     ],
     [
      "question",
      "Will you be + ing?",
      "Will you be using the car?"
     ]
    ]
   },
   "examples": [
    {
     "en": "At eight tonight I will be driving to Alexandria.",
     "ar": "الساعة تمانية بالليل هكون سايق إسكندرية.",
     "target": "will be driving"
    },
    {
     "en": "This time tomorrow we will be flying.",
     "ar": "نفس الوقت بكرة هنكون طايرين.",
     "target": "will be flying"
    },
    {
     "en": "She won't be coming to the meeting.",
     "ar": "هي مش هتكون جاية الاجتماع.",
     "target": "won't be coming"
    },
    {
     "en": "Will you be using the car tonight?",
     "ar": "هتستخدم العربية الليلة؟",
     "target": "Will you be using"
    },
    {
     "en": "Don't call at nine, I will be teaching.",
     "ar": "ما تكلمش الساعة تسعة، هكون بدرّس.",
     "target": "will be teaching"
    },
    {
     "en": "They will be waiting for us at the airport.",
     "ar": "هيكونوا مستنييننا في المطار.",
     "target": "will be waiting"
    }
   ],
   "choose": [
    {
     "q": "At eight tonight I ___ to Alexandria.",
     "opts": [
      "will be driving",
      "will drive",
      "am driving"
     ],
     "a": "will be driving",
     "why": {
      "will drive": "الحاجة هتكون شغالة في اللحظة دي، فالمستمر.",
      "am driving": "{{am driving}} خطة، مش وصف للحظة."
     },
     "whyEn": {
      "will drive": "The action is in progress at that moment, so the continuous.",
      "am driving": "That is a plan, not a description of a moment."
     }
    },
    {
     "q": "This time tomorrow we ___ .",
     "opts": [
      "will be flying",
      "will fly",
      "are flying"
     ],
     "a": "will be flying",
     "why": {
      "will fly": "في نص الرحلة في اللحظة دي.",
      "are flying": "{{are flying}} ترتيب ثابت."
     },
     "whyEn": {
      "will fly": "We will be in the middle of the flight.",
      "are flying": "That is a fixed arrangement."
     }
    },
    {
     "q": "She ___ coming to the meeting.",
     "opts": [
      "won't be",
      "won't",
      "isn't"
     ],
     "a": "won't be",
     "why": {
      "won't": "{{won't coming}} ناقصة.",
      "isn't": "{{isn't coming}} ترتيب حالي."
     },
     "whyEn": {
      "won't": "Won't coming is incomplete.",
      "isn't": "That is a present arrangement."
     }
    },
    {
     "q": "___ you be using the car tonight?",
     "opts": [
      "Will",
      "Do",
      "Are"
     ],
     "a": "Will",
     "why": {
      "Do": "السؤال بـ{{Will}} + {{be}}.",
      "Are": "{{Are you be}} غلط."
     },
     "whyEn": {
      "Do": "The question starts with Will.",
      "Are": "Are you be is not correct."
     }
    }
   ],
   "complete": [
    {
     "q": "At eight I will ___ driving.",
     "accept": [
      "be"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{will be driving}}.",
     "whyEn": "Will be driving."
    },
    {
     "q": "This time tomorrow we will be ___ .",
     "accept": [
      "flying"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{flying}}.",
     "whyEn": "Flying."
    },
    {
     "q": "She ___ be coming to the meeting.",
     "accept": [
      "won't",
      "will not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "{{won't be coming}}.",
     "whyEn": "Won't be coming."
    },
    {
     "q": "They will be ___ for us.",
     "accept": [
      "waiting"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{waiting}}.",
     "whyEn": "Waiting."
    }
   ],
   "produce": [
    {
     "prompt": "Say what you will be doing at eight tonight.",
     "ar": "قول هتعمل إيه الساعة تمانية بالليل.",
     "model": "At eight tonight I will be having dinner with my family."
    },
    {
     "prompt": "Ask a polite question with Will you be ...ing?",
     "ar": "اسأل سؤال مهذب بـWill you be.",
     "model": "Will you be using the computer this afternoon?"
    }
   ],
   "part": {
    "num": 2,
    "en": "The Advanced Future",
    "ar": "المستقبل المتقدم"
   },
   "titleArHtml": "المستقبل المستمر",
   "slug": "u06.html"
  },
  {
   "id": "b1-07",
   "num": 7,
   "title": {
    "en": "Future Perfect",
    "ar": "المستقبل التام"
   },
   "rule": {
    "en": "Use [[will have]] + the past participle for something that will be finished before a time in the future: By ten o'clock I will have finished the report. The marker is usually [[by]].",
    "ar": "بنستخدم {{will have}} + التصريف التالت لحاجة هتكون خلصت قبل وقت في المستقبل: By ten o'clock I will have finished the report. والعلامة غالبًا {{by}}."
   },
   "why": "{{by}} + وقت معناها قبل الوقت ده. لو قلت {{at ten}} يبقى الكلام مختلف.",
   "whyEn": "By plus a time means before that time; the action is complete by then.",
   "mistake": {
    "bad": "By ten I will finish the report.",
    "good": "By ten I will have finished the report.",
    "ar": "{{by}} + وقت بتاخد {{will have}} + التصريف التالت.",
    "en": "By plus a time takes will have plus the past participle."
   },
   "table": {
    "title": "Form",
    "titleAr": "التكوين",
    "head": {
     "a": "Form",
     "aAr": "الشكل",
     "b": "Use",
     "bAr": "الاستخدام",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "will have + V3",
      "finished before a time",
      "I will have finished by ten."
     ],
     [
      "won't have + V3",
      "not finished",
      "We won't have arrived by six."
     ],
     [
      "by / before",
      "the marker",
      "by Friday"
     ]
    ]
   },
   "examples": [
    {
     "en": "By ten I will have finished the report.",
     "ar": "الساعة عشرة هكون خلصت التقرير.",
     "target": "will have finished"
    },
    {
     "en": "She will have left by the time we arrive.",
     "ar": "هتكون مشيت وقت ما نوصل.",
     "target": "will have left"
    },
    {
     "en": "We won't have arrived by six.",
     "ar": "مش هنكون وصلنا الساعة ستة.",
     "target": "won't have arrived"
    },
    {
     "en": "Will you have finished by Friday?",
     "ar": "هتكون خلصت الجمعة؟",
     "target": "Will you have finished"
    },
    {
     "en": "They will have built the house by next year.",
     "ar": "هيكونوا بنوا البيت السنة الجاية.",
     "target": "will have built"
    },
    {
     "en": "I will have read the book by Sunday.",
     "ar": "هكون قريت الكتاب الأحد.",
     "target": "will have read"
    }
   ],
   "choose": [
    {
     "q": "By ten I ___ the report.",
     "opts": [
      "will have finished",
      "will finish",
      "have finished"
     ],
     "a": "will have finished",
     "why": {
      "will finish": "{{by}} معناها قبل الوقت، فالمستقبل التام.",
      "have finished": "{{have finished}} للحاضر."
     },
     "whyEn": {
      "will finish": "By means before that time, so the future perfect.",
      "have finished": "That is the present."
     }
    },
    {
     "q": "She will have ___ by the time we arrive.",
     "opts": [
      "left",
      "leave",
      "leaving"
     ],
     "a": "left",
     "why": {
      "leave": "بعد {{will have}} التصريف التالت.",
      "leaving": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "leave": "After will have, the third form.",
      "leaving": "The -ing form does not fit here."
     }
    },
    {
     "q": "We ___ have arrived by six.",
     "opts": [
      "won't",
      "don't",
      "aren't"
     ],
     "a": "won't",
     "why": {
      "don't": "{{don't have arrived}} غلط.",
      "aren't": "{{aren't have}} غلط."
     },
     "whyEn": {
      "don't": "Don't have arrived is not correct.",
      "aren't": "Aren't have is not correct."
     }
    },
    {
     "q": "They will have ___ the house by next year.",
     "opts": [
      "built",
      "build",
      "building"
     ],
     "a": "built",
     "why": {
      "build": "التصريف التالت {{built}}.",
      "building": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "build": "The third form is built.",
      "building": "The -ing form does not fit."
     }
    }
   ],
   "complete": [
    {
     "q": "By ten I will ___ finished the report.",
     "accept": [
      "have"
     ],
     "hint": "have",
     "hintEn": "have",
     "why": "{{will have finished}}.",
     "whyEn": "Will have finished."
    },
    {
     "q": "She will have ___ by the time we arrive.",
     "accept": [
      "left"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{leave}} → {{left}}.",
     "whyEn": "Leave becomes left."
    },
    {
     "q": "We won't have ___ by six.",
     "accept": [
      "arrived"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{arrived}}.",
     "whyEn": "Arrived."
    },
    {
     "q": "___ you have finished by Friday?",
     "accept": [
      "will"
     ],
     "hint": "سؤال",
     "hintEn": "question",
     "why": "{{Will you have finished}}.",
     "whyEn": "Will you have finished."
    }
   ],
   "produce": [
    {
     "prompt": "Say what you will have done by the end of this week.",
     "ar": "قول هتكون عملت إيه آخر الأسبوع.",
     "model": "By Friday I will have finished the B1 book."
    },
    {
     "prompt": "Write a negative sentence with won't have.",
     "ar": "اكتب جملة نفي فيها won't have.",
     "model": "We won't have saved enough money by June."
    }
   ],
   "part": {
    "num": 2,
    "en": "The Advanced Future",
    "ar": "المستقبل المتقدم"
   },
   "titleArHtml": "المستقبل التام",
   "slug": "u07.html"
  },
  {
   "id": "b1-08",
   "num": 8,
   "title": {
    "en": "Future in the Past",
    "ar": "المستقبل في الماضي"
   },
   "rule": {
    "en": "When you talk about the future from a point in the past, use [[was going to]] or [[would]]: I was going to call you, but I lost my phone. We knew he would arrive late.",
    "ar": "لما بتتكلم عن المستقبل من نقطة في الماضي، بنستخدم {{was going to}} أو {{would}}: I was going to call you, but I lost my phone."
   },
   "why": "{{was going to}} خطة كانت في النية وممكن ما تمتش. و{{would}} توقع أو وعد من منظور الماضي.",
   "whyEn": "Was going to is a plan made back then that may not have happened; would is a prediction or promise seen from the past.",
   "mistake": {
    "bad": "I was going to call you, but I lose my phone.",
    "good": "I was going to call you, but I lost my phone.",
    "ar": "الحدث التاني في الماضي كمان، فبياخد ماضي بسيط.",
    "en": "The second event is also in the past, so it takes the past simple."
   },
   "table": {
    "title": "Two forms",
    "titleAr": "شكلين",
    "head": {
     "a": "Form",
     "aAr": "الشكل",
     "b": "Meaning",
     "bAr": "المعنى",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "was/were going to",
      "a plan that may not happen",
      "I was going to call."
     ],
     [
      "would",
      "a prediction from the past",
      "He said he would come."
     ],
     [
      "both",
      "future seen from the past",
      "We knew it would rain."
     ]
    ]
   },
   "examples": [
    {
     "en": "I was going to call you, but I lost my phone.",
     "ar": "كنت ناوي أكلمك، بس ضيّعت تليفوني.",
     "target": "was going to call"
    },
    {
     "en": "We knew he would arrive late.",
     "ar": "كنا عارفين إنه هيوصل متأخر.",
     "target": "would arrive"
    },
    {
     "en": "She was going to study medicine.",
     "ar": "كانت ناوية تدرس طب.",
     "target": "was going to study"
    },
    {
     "en": "They said they would help us.",
     "ar": "قالوا إنهم هيساعدونا.",
     "target": "would help"
    },
    {
     "en": "I thought it would rain.",
     "ar": "افتكرت إنها هتمطر.",
     "target": "would rain"
    },
    {
     "en": "He was going to buy a car, but he changed his mind.",
     "ar": "كان ناوي يشتري عربية، بس غيّر رأيه.",
     "target": "was going to buy"
    }
   ],
   "choose": [
    {
     "q": "I ___ call you, but I lost my phone.",
     "opts": [
      "was going to",
      "am going to",
      "will"
     ],
     "a": "was going to",
     "why": {
      "am going to": "النية كانت في الماضي.",
      "will": "{{will}} مش من منظور الماضي."
     },
     "whyEn": {
      "am going to": "The intention was in the past.",
      "will": "That is not seen from the past."
     }
    },
    {
     "q": "We knew he ___ arrive late.",
     "opts": [
      "would",
      "will",
      "is going to"
     ],
     "a": "would",
     "why": {
      "will": "من منظور الماضي بنستخدم {{would}}.",
      "is going to": "{{is going to}} للحاضر."
     },
     "whyEn": {
      "will": "From a past viewpoint we use would.",
      "is going to": "That is present."
     }
    },
    {
     "q": "They said they ___ help us.",
     "opts": [
      "would",
      "will",
      "are"
     ],
     "a": "would",
     "why": {
      "will": "{{said}} ماضي، فـ{{would}}.",
      "are": "{{are help}} غلط."
     },
     "whyEn": {
      "will": "Said is past, so would.",
      "are": "Are help is not correct."
     }
    },
    {
     "q": "He was going to buy a car, but he ___ his mind.",
     "opts": [
      "changed",
      "changes",
      "had changed"
     ],
     "a": "changed",
     "why": {
      "changes": "الجملة كلها في الماضي.",
      "had changed": "{{had changed}} أقدم من الخطة."
     },
     "whyEn": {
      "changes": "The whole sentence is past.",
      "had changed": "That would be earlier than the plan."
     }
    }
   ],
   "complete": [
    {
     "q": "I was ___ to call you.",
     "accept": [
      "going"
     ],
     "hint": "going",
     "hintEn": "going",
     "why": "{{was going to}}.",
     "whyEn": "Was going to."
    },
    {
     "q": "We knew he ___ arrive late.",
     "accept": [
      "would"
     ],
     "hint": "would",
     "hintEn": "would",
     "why": "{{would arrive}}.",
     "whyEn": "Would arrive."
    },
    {
     "q": "They said they would ___ us.",
     "accept": [
      "help"
     ],
     "hint": "فعل أصلي",
     "hintEn": "plain verb",
     "why": "بعد {{would}} فعل أصلي.",
     "whyEn": "After would, the plain verb."
    },
    {
     "q": "He was going to buy a car, but he ___ his mind.",
     "accept": [
      "changed"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{changed}}.",
     "whyEn": "Changed."
    }
   ],
   "produce": [
    {
     "prompt": "Write about a plan you were going to do but didn't.",
     "ar": "اكتب عن خطة كنت ناوي تعملها وما عملتهاش.",
     "model": "I was going to travel last summer, but I had to work."
    },
    {
     "prompt": "Report a past prediction with would.",
     "ar": "اذكر توقع من الماضي بـwould.",
     "model": "We thought the match would be easy, but it wasn't."
    }
   ],
   "part": {
    "num": 2,
    "en": "The Advanced Future",
    "ar": "المستقبل المتقدم"
   },
   "titleArHtml": "المستقبل في الماضي",
   "slug": "u08.html"
  },
  {
   "id": "b1-r2",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 2",
    "ar": "مراجعة الباب الثاني"
   },
   "summary": [
    {
     "en": "will be + ing describes an action in progress at a future moment.",
     "ar": "will be + ing بتوصف حاجة هتكون شغالة في لحظة مستقبلية."
    },
    {
     "en": "will have + V3 means finished before a future time, usually with by.",
     "ar": "will have + التصريف التالت معناها خلصت قبل وقت في المستقبل، وغالبًا مع by."
    },
    {
     "en": "was going to and would look at the future from the past.",
     "ar": "was going to و would بيتكلموا عن المستقبل من الماضي."
    }
   ],
   "mistake": {
    "bad": "At eight I will driving and by ten I will finish.",
    "good": "At eight I will be driving and by ten I will have finished.",
    "ar": "{{will be}} + {{ing}} للحظة المستمرة، و{{will have}} + التصريف التالت للي هيخلص.",
    "en": "Will be plus -ing for the moment in progress, will have plus V3 for what is finished by then."
   },
   "examples": [
    {
     "en": "At eight I will be driving.",
     "ar": "الساعة تمانية هكون سايق.",
     "target": "will be driving"
    },
    {
     "en": "By ten I will have finished.",
     "ar": "الساعة عشرة هكون خلصت.",
     "target": "will have finished"
    },
    {
     "en": "She won't be coming.",
     "ar": "هي مش هتكون جاية.",
     "target": "won't be coming"
    },
    {
     "en": "Will you have finished by Friday?",
     "ar": "هتكون خلصت الجمعة؟",
     "target": "Will you have finished"
    },
    {
     "en": "I was going to call you.",
     "ar": "كنت ناوي أكلمك.",
     "target": "was going to"
    },
    {
     "en": "We knew he would arrive late.",
     "ar": "كنا عارفين إنه هيوصل متأخر.",
     "target": "would arrive"
    }
   ],
   "choose": [
    {
     "q": "At eight tonight I ___ .",
     "opts": [
      "will be driving",
      "will drive",
      "drive"
     ],
     "a": "will be driving",
     "why": {
      "will drive": "اللحظة دي في نص الحاجة.",
      "drive": "{{drive}} مضارع."
     },
     "whyEn": {
      "will drive": "The action is in progress.",
      "drive": "That is the present."
     }
    },
    {
     "q": "By ten I ___ the report.",
     "opts": [
      "will have finished",
      "will finish",
      "finish"
     ],
     "a": "will have finished",
     "why": {
      "will finish": "{{by}} معناها قبل الوقت.",
      "finish": "{{finish}} مضارع."
     },
     "whyEn": {
      "will finish": "By means before that time.",
      "finish": "That is the present."
     }
    },
    {
     "q": "We knew he ___ arrive late.",
     "opts": [
      "would",
      "will",
      "is"
     ],
     "a": "would",
     "why": {
      "will": "من منظور الماضي {{would}}.",
      "is": "{{is arrive}} غلط."
     },
     "whyEn": {
      "will": "From the past, would.",
      "is": "Is arrive is wrong."
     }
    },
    {
     "q": "She will have ___ by then.",
     "opts": [
      "left",
      "leave",
      "leaving"
     ],
     "a": "left",
     "why": {
      "leave": "التصريف التالت.",
      "leaving": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "leave": "The third form.",
      "leaving": "The -ing form does not fit."
     }
    }
   ],
   "complete": [
    {
     "q": "At eight I will ___ driving.",
     "accept": [
      "be"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{will be driving}}.",
     "whyEn": "Will be driving."
    },
    {
     "q": "By ten I will have ___ .",
     "accept": [
      "finished"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{finished}}.",
     "whyEn": "Finished."
    },
    {
     "q": "I was ___ to call you.",
     "accept": [
      "going"
     ],
     "hint": "going",
     "hintEn": "going",
     "why": "{{was going to}}.",
     "whyEn": "Was going to."
    },
    {
     "q": "We knew he ___ arrive late.",
     "accept": [
      "would"
     ],
     "hint": "would",
     "hintEn": "would",
     "why": "{{would}}.",
     "whyEn": "Would."
    }
   ],
   "produce": [
    {
     "prompt": "Plan a future week: three things you will be doing and two you will have done by Sunday.",
     "ar": "خطط أسبوع جاي: تلات حاجات هتكون بتعملها واتنين هتكون خلصتهم الأحد.",
     "model": "On Tuesday I will be travelling to Alexandria. On Thursday I will be meeting a client. By Sunday I will have sent all the invoices and I will have finished the design."
    }
   ],
   "part": {
    "num": 2,
    "en": "The Advanced Future",
    "ar": "المستقبل المتقدم"
   },
   "titleArHtml": "مراجعة الباب الثاني",
   "slug": "r2.html"
  },
  {
   "id": "b1-09",
   "num": 9,
   "title": {
    "en": "Passive: Present and Past Simple",
    "ar": "المبني للمجهول: المضارع والماضي"
   },
   "rule": {
    "en": "The passive is [[be]] + the past participle. We use it when the action matters more than the doer, or the doer is unknown: The office is cleaned every day, the letter was sent yesterday. Add [[by]] only when the doer matters.",
    "ar": "المبني للمجهول {{be}} + التصريف التالت. بنستخدمه لما الفعل أهم من الفاعل أو الفاعل مش معروف: The office is cleaned every day, the letter was sent yesterday. وبنضيف {{by}} بس لما الفاعل مهم."
   },
   "why": "المفعول بيتحول لفاعل الجملة، والفعل الأصلي بياخد {{be}} + التصريف التالت.",
   "whyEn": "The object moves to the front, and the verb becomes be plus the past participle.",
   "mistake": {
    "bad": "The letter was send yesterday.",
    "good": "The letter was sent yesterday.",
    "ar": "بعد {{was}} التصريف التالت {{sent}} مش {{send}}.",
    "en": "After was we need the third form sent, not send."
   },
   "table": {
    "title": "Active to passive",
    "titleAr": "من المعلوم للمجهول",
    "head": {
     "a": "Tense",
     "aAr": "الزمن",
     "b": "Passive",
     "bAr": "المجهول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present simple",
      "am/is/are + V3",
      "The office is cleaned daily."
     ],
     [
      "past simple",
      "was/were + V3",
      "The letter was sent."
     ],
     [
      "with the doer",
      "by + doer",
      "It was written by Ali."
     ]
    ]
   },
   "examples": [
    {
     "en": "The office is cleaned every day.",
     "ar": "المكتب بيتنضف كل يوم.",
     "target": "is cleaned"
    },
    {
     "en": "The letter was sent yesterday.",
     "ar": "الجواب اتبعت امبارح.",
     "target": "was sent"
    },
    {
     "en": "These cars are made in Egypt.",
     "ar": "العربيات دي بتتصنع في مصر.",
     "target": "are made"
    },
    {
     "en": "The windows were broken last night.",
     "ar": "الشبابيك اتكسرت امبارح بالليل.",
     "target": "were broken"
    },
    {
     "en": "The book was written by Naguib Mahfouz.",
     "ar": "الكتاب اتكتب بواسطة نجيب محفوظ.",
     "target": "was written by"
    },
    {
     "en": "English is spoken here.",
     "ar": "الإنجليزي بيتكلم هنا.",
     "target": "is spoken"
    }
   ],
   "choose": [
    {
     "q": "The letter ___ yesterday.",
     "opts": [
      "was sent",
      "was send",
      "sent"
     ],
     "a": "was sent",
     "why": {
      "was send": "بعد {{was}} التصريف التالت.",
      "sent": "{{sent}} لوحدها ماضي معلوم."
     },
     "whyEn": {
      "was send": "After was, the third form.",
      "sent": "That is the active past."
     }
    },
    {
     "q": "The office ___ every day.",
     "opts": [
      "is cleaned",
      "cleans",
      "is cleaning"
     ],
     "a": "is cleaned",
     "why": {
      "cleans": "{{cleans}} معلوم، والمكتب بيتنضف.",
      "is cleaning": "{{is cleaning}} معناها بيتنضف دلوقتي."
     },
     "whyEn": {
      "cleans": "That is active; the office is cleaned.",
      "is cleaning": "That means it is being cleaned now."
     }
    },
    {
     "q": "These cars ___ in Egypt.",
     "opts": [
      "are made",
      "make",
      "are making"
     ],
     "a": "are made",
     "why": {
      "make": "{{make}} معلوم.",
      "are making": "{{are making}} معناها بيصنعوا دلوقتي."
     },
     "whyEn": {
      "make": "That is active.",
      "are making": "That means they are making them now."
     }
    },
    {
     "q": "The book was written ___ Naguib Mahfouz.",
     "opts": [
      "by",
      "from",
      "with"
     ],
     "a": "by",
     "why": {
      "from": "الفاعل بييجي بعد {{by}}.",
      "with": "{{with}} للأداة."
     },
     "whyEn": {
      "from": "The doer follows by.",
      "with": "With is for a tool."
     }
    }
   ],
   "complete": [
    {
     "q": "The letter ___ sent yesterday.",
     "accept": [
      "was"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{was sent}}.",
     "whyEn": "Was sent."
    },
    {
     "q": "The office is ___ every day.",
     "accept": [
      "cleaned"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{cleaned}}.",
     "whyEn": "Cleaned."
    },
    {
     "q": "These cars are ___ in Egypt.",
     "accept": [
      "made"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{make}} → {{made}}.",
     "whyEn": "Make becomes made."
    },
    {
     "q": "The book was written ___ Naguib Mahfouz.",
     "accept": [
      "by"
     ],
     "hint": "الفاعل",
     "hintEn": "the doer",
     "why": "الفاعل بعد {{by}}.",
     "whyEn": "The doer follows by."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a process at work in the passive.",
     "ar": "اوصف عملية في شغلك بالمبني للمجهول.",
     "model": "The designs are checked by the manager, then the files are sent to the printer."
    },
    {
     "prompt": "Say where something was made.",
     "ar": "قول حاجة اتصنعت فين.",
     "model": "My phone was made in China."
    },
    {
     "prompt": "Rewrite in the passive: Someone stole my bike.",
     "ar": "حوّل للمجهول: Someone stole my bike.",
     "model": "My bike was stolen."
    }
   ],
   "part": {
    "num": 3,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "المبني للمجهول: المضارع والماضي",
   "slug": "u09.html"
  },
  {
   "id": "b1-10",
   "num": 10,
   "title": {
    "en": "Passive: Perfect, Continuous, Future",
    "ar": "المجهول: التام والمستمر والمستقبل"
   },
   "rule": {
    "en": "Keep the tense inside [[be]]: has been cleaned, is being cleaned, will be cleaned. The past participle never changes.",
    "ar": "الزمن بيتحط في {{be}}: has been cleaned, is being cleaned, will be cleaned. والتصريف التالت ثابت."
   },
   "why": "{{be}} هي اللي بتتشكل مع الزمن، والتصريف التالت بيفضل زي ما هو.",
   "whyEn": "Be carries the tense; the past participle stays the same.",
   "mistake": {
    "bad": "The room is being clean and it has been cleaneded.",
    "good": "The room is being cleaned and it has been cleaned.",
    "ar": "بعد {{being}} و{{been}} بنستخدم التصريف التالت مرة واحدة.",
    "en": "After being and been use the past participle once."
   },
   "table": {
    "title": "Tense in be",
    "titleAr": "الزمن في be",
    "head": {
     "a": "Tense",
     "aAr": "الزمن",
     "b": "Passive",
     "bAr": "المجهول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present perfect",
      "has been + V3",
      "It has been cleaned."
     ],
     [
      "present continuous",
      "is being + V3",
      "It is being cleaned."
     ],
     [
      "future",
      "will be + V3",
      "It will be cleaned."
     ]
    ]
   },
   "examples": [
    {
     "en": "The room has been cleaned.",
     "ar": "الأوضة اتنضفت.",
     "target": "has been cleaned"
    },
    {
     "en": "The room is being cleaned now.",
     "ar": "الأوضة بتتنضف دلوقتي.",
     "target": "is being cleaned"
    },
    {
     "en": "The room will be cleaned tomorrow.",
     "ar": "الأوضة هتتنضف بكرة.",
     "target": "will be cleaned"
    },
    {
     "en": "The road was being repaired last week.",
     "ar": "الطريق كان بيتصلح الأسبوع اللي فات.",
     "target": "was being repaired"
    },
    {
     "en": "The results have been published.",
     "ar": "النتايج اتنشرت.",
     "target": "have been published"
    },
    {
     "en": "New offices will be built next year.",
     "ar": "مكاتب جديدة هتتبني السنة الجاية.",
     "target": "will be built"
    }
   ],
   "choose": [
    {
     "q": "The room ___ cleaned.",
     "opts": [
      "has been",
      "has being",
      "is been"
     ],
     "a": "has been",
     "why": {
      "has being": "{{has being}} مش موجودة.",
      "is been": "{{is been}} غلط."
     },
     "whyEn": {
      "has being": "Has being does not exist.",
      "is been": "Is been is not correct."
     }
    },
    {
     "q": "The room is ___ cleaned now.",
     "opts": [
      "being",
      "been",
      "be"
     ],
     "a": "being",
     "why": {
      "been": "{{is been}} غلط.",
      "be": "{{is be cleaned}} غلط."
     },
     "whyEn": {
      "been": "Is been is not correct.",
      "be": "Is be cleaned is not correct."
     }
    },
    {
     "q": "The room ___ be cleaned tomorrow.",
     "opts": [
      "will",
      "is",
      "has"
     ],
     "a": "will",
     "why": {
      "is": "{{is be cleaned}} غلط.",
      "has": "{{has be cleaned}} غلط."
     },
     "whyEn": {
      "is": "Is be cleaned is not correct.",
      "has": "Has be cleaned is not correct."
     }
    },
    {
     "q": "The results have been ___ .",
     "opts": [
      "published",
      "publish",
      "publishing"
     ],
     "a": "published",
     "why": {
      "publish": "التصريف التالت {{published}}.",
      "publishing": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "publish": "The third form is published.",
      "publishing": "The -ing form does not fit."
     }
    }
   ],
   "complete": [
    {
     "q": "The room has ___ cleaned.",
     "accept": [
      "been"
     ],
     "hint": "been",
     "hintEn": "been",
     "why": "{{has been cleaned}}.",
     "whyEn": "Has been cleaned."
    },
    {
     "q": "The room is ___ cleaned now.",
     "accept": [
      "being"
     ],
     "hint": "being",
     "hintEn": "being",
     "why": "{{is being cleaned}}.",
     "whyEn": "Is being cleaned."
    },
    {
     "q": "The room will ___ cleaned tomorrow.",
     "accept": [
      "be"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{will be cleaned}}.",
     "whyEn": "Will be cleaned."
    },
    {
     "q": "New offices will be ___ next year.",
     "accept": [
      "built"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{build}} → {{built}}.",
     "whyEn": "Build becomes built."
    }
   ],
   "produce": [
    {
     "prompt": "Say what has been done in your office or home this week.",
     "ar": "قول إيه اللي اتعمل في شغلك أو بيتك الأسبوع ده.",
     "model": "Two new windows have been installed and the garden has been cleaned."
    },
    {
     "prompt": "Say what is being done right now somewhere near you.",
     "ar": "قول إيه اللي بيتعمل دلوقتي قريب منك.",
     "model": "The street outside is being repaired this week."
    }
   ],
   "part": {
    "num": 3,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "المجهول: التام والمستمر والمستقبل",
   "slug": "u10.html"
  },
  {
   "id": "b1-11",
   "num": 11,
   "title": {
    "en": "Passive with Modals and Two Objects",
    "ar": "المجهول مع الأفعال الناقصة والمفعولين"
   },
   "rule": {
    "en": "After a modal the passive is [[modal + be]] + V3: The form must be signed. With two objects, either one can become the subject: They gave him a prize → He was given a prize, or A prize was given to him.",
    "ar": "بعد الفعل الناقص المجهول بيبقى {{ناقص + be}} + التصريف التالت: The form must be signed. ولو فيه مفعولين، أي واحد فيهم يبقى فاعل: He was given a prize."
   },
   "why": "الفعل الناقص ما بيتغيرش، و{{be}} هي اللي بتفضل ثابتة، والتصريف التالت بيحمل المعنى.",
   "whyEn": "The modal stays as it is, be stays plain, and the past participle carries the meaning.",
   "mistake": {
    "bad": "The form must signed and he was gave a prize.",
    "good": "The form must be signed and he was given a prize.",
    "ar": "بعد الناقص لازم {{be}}، والمجهول بياخد التصريف التالت {{given}}.",
    "en": "A modal needs be, and the passive takes the third form given."
   },
   "table": {
    "title": "Modal passive",
    "titleAr": "مجهول مع ناقص",
    "head": {
     "a": "Form",
     "aAr": "الشكل",
     "b": "Use",
     "bAr": "الاستخدام",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "modal + be + V3",
      "rules and obligation",
      "It must be signed."
     ],
     [
      "two objects",
      "either subject",
      "He was given a prize."
     ],
     [
      "with to",
      "the second object",
      "A prize was given to him."
     ]
    ]
   },
   "examples": [
    {
     "en": "The form must be signed.",
     "ar": "الفورم لازم يتوقع.",
     "target": "must be signed"
    },
    {
     "en": "The work can be finished today.",
     "ar": "الشغل ينفع يخلص النهاردة.",
     "target": "can be finished"
    },
    {
     "en": "He was given a prize.",
     "ar": "هو اداوله جايزة.",
     "target": "was given"
    },
    {
     "en": "A prize was given to him.",
     "ar": "جايزة اتناولت له.",
     "target": "was given to him"
    },
    {
     "en": "The documents should be sent by email.",
     "ar": "المستندات المفروض تتبعت بالإيميل.",
     "target": "should be sent"
    },
    {
     "en": "We were shown the new office.",
     "ar": "ورونا المكتب الجديد.",
     "target": "were shown"
    }
   ],
   "choose": [
    {
     "q": "The form must ___ signed.",
     "opts": [
      "be",
      "been",
      "being"
     ],
     "a": "be",
     "why": {
      "been": "بعد الناقص {{be}} مش {{been}}.",
      "being": "{{being}} مش هنا."
     },
     "whyEn": {
      "been": "After a modal we need be, not been.",
      "being": "Being does not fit here."
     }
    },
    {
     "q": "He was ___ a prize.",
     "opts": [
      "given",
      "gave",
      "give"
     ],
     "a": "given",
     "why": {
      "gave": "المجهول بياخد التصريف التالت.",
      "give": "{{give}} تصريف أول."
     },
     "whyEn": {
      "gave": "The passive takes the third form.",
      "give": "Give is the base form."
     }
    },
    {
     "q": "The documents should ___ sent by email.",
     "opts": [
      "be",
      "been",
      "is"
     ],
     "a": "be",
     "why": {
      "been": "{{should been}} غلط.",
      "is": "{{should is}} غلط."
     },
     "whyEn": {
      "been": "Should been is not correct.",
      "is": "Should is is not correct."
     }
    },
    {
     "q": "We ___ shown the new office.",
     "opts": [
      "were",
      "was",
      "are"
     ],
     "a": "were",
     "why": {
      "was": "{{we}} جمع فبتاخد {{were}}.",
      "are": "الجملة في الماضي."
     },
     "whyEn": {
      "was": "We is plural, so were.",
      "are": "The sentence is past."
     }
    }
   ],
   "complete": [
    {
     "q": "The form must ___ signed.",
     "accept": [
      "be"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{must be signed}}.",
     "whyEn": "Must be signed."
    },
    {
     "q": "He was ___ a prize.",
     "accept": [
      "given"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{give}} → {{given}}.",
     "whyEn": "Give becomes given."
    },
    {
     "q": "The work can be ___ today.",
     "accept": [
      "finished"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{finished}}.",
     "whyEn": "Finished."
    },
    {
     "q": "We were ___ the new office.",
     "accept": [
      "shown"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{show}} → {{shown}}.",
     "whyEn": "Show becomes shown."
    }
   ],
   "produce": [
    {
     "prompt": "Write three rules for a workplace in the passive with modals.",
     "ar": "اكتب تلات قواعد شغل بالمجهول مع الناقص.",
     "model": "Visitors must be signed in at reception. Phones should be switched off in meetings. Reports can be sent by email."
    },
    {
     "prompt": "Rewrite in the passive: They offered me the job.",
     "ar": "حوّل للمجهول: They offered me the job.",
     "model": "I was offered the job."
    }
   ],
   "part": {
    "num": 3,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "المجهول مع الأفعال الناقصة والمفعولين",
   "slug": "u11.html"
  },
  {
   "id": "b1-12",
   "num": 12,
   "title": {
    "en": "have / get something done",
    "ar": "have / get something done"
   },
   "rule": {
    "en": "Use [[have something done]] when someone else does the job for you: I had my car repaired, she is having her hair cut. [[Get]] works the same way and is more informal.",
    "ar": "بنستخدم {{have something done}} لما حد تاني يعمل الشغل بدالك: I had my car repaired, she is having her hair cut. و{{get}} نفس المعنى لكن أقل رسمية."
   },
   "why": "الترتيب: {{have}} + المفعول + التصريف التالت. اللي بيتغير هو {{have}}، والتصريف التالت بيفضل.",
   "whyEn": "The pattern is have plus the object plus the past participle; have carries the tense and the participle stays fixed.",
   "mistake": {
    "bad": "I repaired my car by the mechanic.",
    "good": "I had my car repaired.",
    "ar": "لو حد تاني عمل الشغل، بنقول {{had my car repaired}}.",
    "en": "When someone else does the work, use had my car repaired."
   },
   "table": {
    "title": "Pattern",
    "titleAr": "الترتيب",
    "head": {
     "a": "Form",
     "aAr": "الشكل",
     "b": "Meaning",
     "bAr": "المعنى",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "have + object + V3",
      "someone does it for you",
      "I had my car repaired."
     ],
     [
      "get + object + V3",
      "same, informal",
      "I got my hair cut."
     ],
     [
      "tense on have",
      "changes with time",
      "She is having her flat painted."
     ]
    ]
   },
   "examples": [
    {
     "en": "I had my car repaired.",
     "ar": "صلّحت عربيتي عند حد.",
     "target": "had my car repaired"
    },
    {
     "en": "She is having her hair cut.",
     "ar": "هي بتقص شعرها.",
     "target": "is having her hair cut"
    },
    {
     "en": "We got the house painted last month.",
     "ar": "دهنا البيت الشهر اللي فات (عند حد).",
     "target": "got the house painted"
    },
    {
     "en": "He has had his laptop fixed.",
     "ar": "هو صلّح اللابتوب بتاعه.",
     "target": "has had his laptop fixed"
    },
    {
     "en": "I need to have my eyes tested.",
     "ar": "محتاج أكشف على عيني.",
     "target": "have my eyes tested"
    },
    {
     "en": "They are getting a new kitchen installed.",
     "ar": "هم بيركّبوا مطبخ جديد.",
     "target": "getting a new kitchen installed"
    }
   ],
   "choose": [
    {
     "q": "I ___ my car repaired.",
     "opts": [
      "had",
      "have repaired",
      "repaired"
     ],
     "a": "had",
     "why": {
      "have repaired": "الترتيب {{had my car repaired}}.",
      "repaired": "{{repaired}} لوحدها معناها أنا اللي صلحت."
     },
     "whyEn": {
      "have repaired": "The pattern is had my car repaired.",
      "repaired": "That means I repaired it myself."
     }
    },
    {
     "q": "She is having her hair ___ .",
     "opts": [
      "cut",
      "cutting",
      "to cut"
     ],
     "a": "cut",
     "why": {
      "cutting": "التصريف التالت بعد المفعول.",
      "to cut": "{{to}} مش في الترتيب ده."
     },
     "whyEn": {
      "cutting": "The past participle follows the object.",
      "to cut": "To does not fit this pattern."
     }
    },
    {
     "q": "We ___ the house painted last month.",
     "opts": [
      "got",
      "get",
      "have"
     ],
     "a": "got",
     "why": {
      "get": "الجملة في الماضي.",
      "have": "{{have}} للحاضر."
     },
     "whyEn": {
      "get": "The sentence is past.",
      "have": "That is present."
     }
    },
    {
     "q": "I need to have my eyes ___ .",
     "opts": [
      "tested",
      "test",
      "testing"
     ],
     "a": "tested",
     "why": {
      "test": "التصريف التالت {{tested}}.",
      "testing": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "test": "The third form is tested.",
      "testing": "The -ing form does not fit."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ my car repaired.",
     "accept": [
      "had",
      "got"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{had my car repaired}}.",
     "whyEn": "Had my car repaired."
    },
    {
     "q": "She is having her hair ___ .",
     "accept": [
      "cut"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{cut}}.",
     "whyEn": "Cut."
    },
    {
     "q": "We got the house ___ last month.",
     "accept": [
      "painted"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{painted}}.",
     "whyEn": "Painted."
    },
    {
     "q": "He has ___ his laptop fixed.",
     "accept": [
      "had"
     ],
     "hint": "had",
     "hintEn": "had",
     "why": "{{has had}}.",
     "whyEn": "Has had."
    }
   ],
   "produce": [
    {
     "prompt": "Say three things you have had done for you.",
     "ar": "قول تلات حاجات عملتها عند حد.",
     "model": "I have had my car serviced, my flat painted and my teeth checked."
    },
    {
     "prompt": "Write a sentence with need to have ... done.",
     "ar": "اكتب جملة فيها need to have ... done.",
     "model": "I need to have my passport renewed before the trip."
    }
   ],
   "part": {
    "num": 3,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "<bdi class=\"tok\">have / get something done</bdi>",
   "slug": "u12.html"
  },
  {
   "id": "b1-r3",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 3",
    "ar": "مراجعة الباب الثالث"
   },
   "summary": [
    {
     "en": "passive = be + past participle, with by only when the doer matters.",
     "ar": "المجهول = be + التصريف التالت، و by بس لما الفاعل مهم."
    },
    {
     "en": "the tense lives in be: has been, is being, will be.",
     "ar": "الزمن في be: has been, is being, will be."
    },
    {
     "en": "after a modal the passive is modal + be + V3.",
     "ar": "بعد الناقص المجهول: ناقص + be + التصريف التالت."
    },
    {
     "en": "have or get something done means someone else does the job.",
     "ar": "have أو get something done معناها حد تاني عمل الشغل."
    }
   ],
   "mistake": {
    "bad": "The letter was send and the form must signed.",
    "good": "The letter was sent and the form must be signed.",
    "ar": "المجهول بياخد التصريف التالت، وبعد الناقص لازم {{be}}.",
    "en": "The passive takes the past participle, and a modal needs be."
   },
   "examples": [
    {
     "en": "The letter was sent yesterday.",
     "ar": "الجواب اتبعت امبارح.",
     "target": "was sent"
    },
    {
     "en": "The room has been cleaned.",
     "ar": "الأوضة اتنضفت.",
     "target": "has been cleaned"
    },
    {
     "en": "The form must be signed.",
     "ar": "الفورم لازم يتوقع.",
     "target": "must be signed"
    },
    {
     "en": "I had my car repaired.",
     "ar": "صلّحت عربيتي عند حد.",
     "target": "had my car repaired"
    },
    {
     "en": "English is spoken here.",
     "ar": "الإنجليزي بيتكلم هنا.",
     "target": "is spoken"
    },
    {
     "en": "He was given a prize.",
     "ar": "هو اداوله جايزة.",
     "target": "was given"
    }
   ],
   "choose": [
    {
     "q": "The letter ___ yesterday.",
     "opts": [
      "was sent",
      "was send",
      "sent"
     ],
     "a": "was sent",
     "why": {
      "was send": "التصريف التالت.",
      "sent": "{{sent}} معلوم."
     },
     "whyEn": {
      "was send": "The third form.",
      "sent": "That is active."
     }
    },
    {
     "q": "The room is ___ cleaned now.",
     "opts": [
      "being",
      "been",
      "be"
     ],
     "a": "being",
     "why": {
      "been": "{{is been}} غلط.",
      "be": "{{is be}} غلط."
     },
     "whyEn": {
      "been": "Is been is wrong.",
      "be": "Is be is wrong."
     }
    },
    {
     "q": "The form must ___ signed.",
     "opts": [
      "be",
      "been",
      "being"
     ],
     "a": "be",
     "why": {
      "been": "بعد الناقص {{be}}.",
      "being": "{{being}} مش هنا."
     },
     "whyEn": {
      "been": "A modal takes be.",
      "being": "Being does not fit."
     }
    },
    {
     "q": "I ___ my car repaired.",
     "opts": [
      "had",
      "repaired",
      "have repaired"
     ],
     "a": "had",
     "why": {
      "repaired": "{{repaired}} معناها أنا صلحت.",
      "have repaired": "الترتيب {{had my car repaired}}."
     },
     "whyEn": {
      "repaired": "That means I did it myself.",
      "have repaired": "The pattern is had my car repaired."
     }
    }
   ],
   "complete": [
    {
     "q": "The letter ___ sent yesterday.",
     "accept": [
      "was"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{was sent}}.",
     "whyEn": "Was sent."
    },
    {
     "q": "The room has ___ cleaned.",
     "accept": [
      "been"
     ],
     "hint": "been",
     "hintEn": "been",
     "why": "{{has been cleaned}}.",
     "whyEn": "Has been cleaned."
    },
    {
     "q": "The form must ___ signed.",
     "accept": [
      "be"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{must be signed}}.",
     "whyEn": "Must be signed."
    },
    {
     "q": "She is having her hair ___ .",
     "accept": [
      "cut"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{cut}}.",
     "whyEn": "Cut."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a job you had done at home, and a rule that must be followed at work.",
     "ar": "اوصف شغل عملته عند حد في البيت، وقاعدة لازم تتنفذ في الشغل.",
     "model": "Last month I had my kitchen painted. At work, all invoices must be approved by the manager."
    }
   ],
   "part": {
    "num": 3,
    "en": "The Passive",
    "ar": "المبني للمجهول"
   },
   "titleArHtml": "مراجعة الباب الثالث",
   "slug": "r3.html"
  },
  {
   "id": "b1-13",
   "num": 13,
   "title": {
    "en": "Zero and First Conditional",
    "ar": "الشرط الصفري والأول"
   },
   "rule": {
    "en": "Zero conditional: [[if]] + present simple, present simple, for facts: If you heat water, it boils. First conditional: [[if]] + present simple, will + verb, for a real future possibility: If it rains, we will stay at home.",
    "ar": "الشرط الصفري: {{if}} + مضارع بسيط، مضارع بسيط، للحقائق: If you heat water, it boils. والشرط الأول: {{if}} + مضارع بسيط، {{will}} + فعل، لاحتمال حقيقي في المستقبل: If it rains, we will stay at home."
   },
   "why": "{{if}} ما بتاخدش {{will}} في جزء الشرط، لا في الصفري ولا في الأول.",
   "whyEn": "The if clause never takes will, in either conditional.",
   "mistake": {
    "bad": "If it will rain, we will stay.",
    "good": "If it rains, we will stay.",
    "ar": "جزء {{if}} مضارع بسيط، و{{will}} في الجزء التاني بس.",
    "en": "The if clause is present simple; will goes only in the other part."
   },
   "table": {
    "title": "Two conditionals",
    "titleAr": "شرطين",
    "head": {
     "a": "Type",
     "aAr": "النوع",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "zero",
      "present + present",
      "If you heat water, it boils."
     ],
     [
      "first",
      "present + will",
      "If it rains, we will stay."
     ],
     [
      "if clause",
      "never will",
      "if it rains"
     ]
    ]
   },
   "examples": [
    {
     "en": "If you heat water, it boils.",
     "ar": "لو سخّنت الميه، بتغلي.",
     "target": "boils"
    },
    {
     "en": "If it rains, we will stay at home.",
     "ar": "لو مطرت، هنقعد في البيت.",
     "target": "will stay"
    },
    {
     "en": "If I finish early, I will call you.",
     "ar": "لو خلصت بدري، هكلمك.",
     "target": "finish"
    },
    {
     "en": "Plants die if they get no water.",
     "ar": "النباتات بتموت لو ما جاهاش ميه.",
     "target": "die"
    },
    {
     "en": "If you don't study, you won't pass.",
     "ar": "لو ما ذاكرتش، مش هتنجح.",
     "target": "don't study"
    },
    {
     "en": "Will you come if I invite you?",
     "ar": "هتيجي لو عزمتك؟",
     "target": "invite"
    }
   ],
   "choose": [
    {
     "q": "If it ___ , we will stay at home.",
     "opts": [
      "rains",
      "will rain",
      "rained"
     ],
     "a": "rains",
     "why": {
      "will rain": "جزء {{if}} من غير {{will}}.",
      "rained": "{{rained}} شرط تاني."
     },
     "whyEn": {
      "will rain": "No will in the if clause.",
      "rained": "That is the second conditional."
     }
    },
    {
     "q": "If you heat water, it ___ .",
     "opts": [
      "boils",
      "will boil",
      "boiled"
     ],
     "a": "boils",
     "why": {
      "will boil": "الحقيقة بتاخد مضارع بسيط في الجزئين.",
      "boiled": "{{boiled}} ماضي."
     },
     "whyEn": {
      "will boil": "A general fact takes the present in both parts.",
      "boiled": "That is past."
     }
    },
    {
     "q": "If I finish early, I ___ you.",
     "opts": [
      "will call",
      "call",
      "called"
     ],
     "a": "will call",
     "why": {
      "call": "الجزء التاني بياخد {{will}}.",
      "called": "{{called}} ماضي."
     },
     "whyEn": {
      "call": "The main clause takes will.",
      "called": "That is past."
     }
    },
    {
     "q": "If you don't study, you ___ pass.",
     "opts": [
      "won't",
      "aren't",
      "wasn't"
     ],
     "a": "won't",
     "why": {
      "don't": "{{don't pass}} مش مستقبل.",
      "aren't": "{{aren't pass}} غلط."
     },
     "whyEn": {
      "don't": "That is not the future.",
      "aren't": "Aren't pass is not correct."
     }
    }
   ],
   "complete": [
    {
     "q": "If it ___ , we will stay at home.",
     "accept": [
      "rains"
     ],
     "hint": "بعد if",
     "hintEn": "after if",
     "why": "{{if}} + مضارع بسيط.",
     "whyEn": "If plus the present simple."
    },
    {
     "q": "If you heat water, it ___ .",
     "accept": [
      "boils"
     ],
     "hint": "حقيقة",
     "hintEn": "a fact",
     "why": "الحقيقة بمضارع بسيط.",
     "whyEn": "A fact takes the present simple."
    },
    {
     "q": "If I finish early, I ___ call you.",
     "accept": [
      "will"
     ],
     "hint": "مستقبل",
     "hintEn": "future",
     "why": "{{will}} في الجزء التاني.",
     "whyEn": "Will in the main clause."
    },
    {
     "q": "Plants ___ if they get no water.",
     "accept": [
      "die"
     ],
     "hint": "حقيقة",
     "hintEn": "a fact",
     "why": "{{die}} مضارع بسيط.",
     "whyEn": "Die is the present simple."
    }
   ],
   "produce": [
    {
     "prompt": "Write a zero conditional about a fact you know.",
     "ar": "اكتب شرط صفري عن حقيقة تعرفها.",
     "model": "If you don't sleep enough, you feel tired."
    },
    {
     "prompt": "Write a first conditional about next weekend.",
     "ar": "اكتب شرط أول عن الويك إند الجاي.",
     "model": "If the weather is good, we will go to the beach."
    },
    {
     "prompt": "Write a first conditional with won't.",
     "ar": "اكتب شرط أول فيه won't.",
     "model": "If I don't finish today, I won't go out tonight."
    }
   ],
   "part": {
    "num": 4,
    "en": "Conditionals and Hypotheticals",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "الشرط الصفري والأول",
   "slug": "u13.html"
  },
  {
   "id": "b1-14",
   "num": 14,
   "title": {
    "en": "Second Conditional",
    "ar": "الشرط الثاني"
   },
   "rule": {
    "en": "Second conditional: [[if]] + past simple, [[would]] + verb, for an unreal or unlikely present or future: If I had more time, I would learn Italian. With be, use [[were]] for all subjects: If I were you.",
    "ar": "الشرط الثاني: {{if}} + ماضي بسيط، {{would}} + فعل، لحاجة غير حقيقية أو بعيدة الاحتمال في الحاضر أو المستقبل: If I had more time, I would learn Italian. ومع {{be}} بنستخدم {{were}} لكل الفاعلين: If I were you."
   },
   "why": "الماضي هنا مش معناه إن الحاجة حصلت، ده مجرد أسلوب للتخيل. والنتيجة بـ{{would}}.",
   "whyEn": "The past tense here does not mean it happened; it signals imagination. The result takes would.",
   "mistake": {
    "bad": "If I would have time, I will learn Italian.",
    "good": "If I had time, I would learn Italian.",
    "ar": "جزء {{if}} ماضي بسيط، والنتيجة {{would}}.",
    "en": "The if clause is past simple and the result takes would."
   },
   "table": {
    "title": "Shape",
    "titleAr": "الشكل",
    "head": {
     "a": "Part",
     "aAr": "الجزء",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "if clause",
      "past simple",
      "If I had time..."
     ],
     [
      "result",
      "would + verb",
      "...I would travel."
     ],
     [
      "be",
      "were",
      "If I were you..."
     ]
    ]
   },
   "examples": [
    {
     "en": "If I had more time, I would learn Italian.",
     "ar": "لو كان عندي وقت أكتر، كنت هتعلم إيطالي.",
     "target": "had"
    },
    {
     "en": "If I were you, I would take the job.",
     "ar": "لو كنت مكانك، كنت هاخد الشغل.",
     "target": "were"
    },
    {
     "en": "She would travel more if she had money.",
     "ar": "كانت هتسافر أكتر لو كان عندها فلوس.",
     "target": "would travel"
    },
    {
     "en": "If we lived nearer, we would visit more often.",
     "ar": "لو كنا ساكنين أقرب، كنا زرنا أكتر.",
     "target": "lived"
    },
    {
     "en": "What would you do if you won the lottery?",
     "ar": "كنت هتعمل إيه لو كسبت اللوتري؟",
     "target": "won"
    },
    {
     "en": "I wouldn't say that if I were you.",
     "ar": "ما كنتش هقول كده لو كنت مكانك.",
     "target": "wouldn't say"
    }
   ],
   "choose": [
    {
     "q": "If I ___ more time, I would learn Italian.",
     "opts": [
      "had",
      "have",
      "would have"
     ],
     "a": "had",
     "why": {
      "have": "الشرط التاني بياخد ماضي بسيط.",
      "would have": "{{would}} مش في جزء {{if}}."
     },
     "whyEn": {
      "have": "The second conditional takes the past simple.",
      "would have": "Would does not go in the if clause."
     }
    },
    {
     "q": "If I ___ you, I would take the job.",
     "opts": [
      "were",
      "was",
      "am"
     ],
     "a": "were",
     "why": {
      "was": "في الشرط التاني {{were}} لكل الفاعلين.",
      "am": "{{am}} للحاضر الحقيقي."
     },
     "whyEn": {
      "was": "In the second conditional were is used for all subjects.",
      "am": "That is the real present."
     }
    },
    {
     "q": "What ___ you do if you won the lottery?",
     "opts": [
      "would",
      "are",
      "did"
     ],
     "a": "would",
     "why": {
      "will": "{{won}} ماضي تخيلي، فالنتيجة {{would}}.",
      "do": "{{do you do}} مش تخيلي."
     },
     "whyEn": {
      "will": "Won is imaginary past, so the result takes would.",
      "do": "That is not hypothetical."
     }
    },
    {
     "q": "If we lived nearer, we ___ more often.",
     "opts": [
      "would visit",
      "will visit",
      "visit"
     ],
     "a": "would visit",
     "why": {
      "will visit": "النتيجة في الشرط التاني {{would}}.",
      "visit": "{{visit}} مضارع."
     },
     "whyEn": {
      "will visit": "The result takes would.",
      "visit": "That is the present."
     }
    }
   ],
   "complete": [
    {
     "q": "If I ___ more time, I would learn Italian.",
     "accept": [
      "had"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{if}} + ماضي بسيط.",
     "whyEn": "If plus the past simple."
    },
    {
     "q": "If I ___ you, I would take the job.",
     "accept": [
      "were"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{If I were you}}.",
     "whyEn": "If I were you."
    },
    {
     "q": "She would travel more if she ___ money.",
     "accept": [
      "had"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{had}}.",
     "whyEn": "Had."
    },
    {
     "q": "What would you do if you ___ the lottery?",
     "accept": [
      "won"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{won}}.",
     "whyEn": "Won."
    }
   ],
   "produce": [
    {
     "prompt": "Write a second conditional about a dream you have.",
     "ar": "اكتب شرط تاني عن حلم عندك.",
     "model": "If I had a bigger flat, I would have a small studio."
    },
    {
     "prompt": "Give advice with If I were you, I would ...",
     "ar": "انصح بـIf I were you, I would.",
     "model": "If I were you, I would talk to him today."
    },
    {
     "prompt": "Write a question with What would you do if ...?",
     "ar": "اكتب سؤال بـWhat would you do if.",
     "model": "What would you do if you lost your phone?"
    }
   ],
   "part": {
    "num": 4,
    "en": "Conditionals and Hypotheticals",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "الشرط الثاني",
   "slug": "u14.html"
  },
  {
   "id": "b1-15",
   "num": 15,
   "title": {
    "en": "Third Conditional",
    "ar": "الشرط الثالث"
   },
   "rule": {
    "en": "Third conditional: [[if]] + had + past participle, [[would have]] + past participle, for an unreal past: If I had studied, I would have passed. The result can also be wouldn't have or could have.",
    "ar": "الشرط الثالث: {{if}} + {{had}} + التصريف التالت، {{would have}} + التصريف التالت، لحاجة كانت ممكن تحصل في الماضي وما حصلتش: If I had studied, I would have passed."
   },
   "why": "الشرط الثالث بيتكلم عن ماضٍ انتهى وما بيتغيرش، فبنستخدم {{had}} في الشرط و{{would have}} في النتيجة.",
   "whyEn": "The third conditional looks at a finished past that cannot change, so had goes in the if clause and would have in the result.",
   "mistake": {
    "bad": "If I would have studied, I would passed.",
    "good": "If I had studied, I would have passed.",
    "ar": "الشرط {{had}} + التصريف التالت، والنتيجة {{would have}} + التصريف التالت.",
    "en": "The if clause takes had plus V3, and the result takes would have plus V3."
   },
   "table": {
    "title": "Shape",
    "titleAr": "الشكل",
    "head": {
     "a": "Part",
     "aAr": "الجزء",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "if clause",
      "had + V3",
      "If I had studied..."
     ],
     [
      "result",
      "would have + V3",
      "...I would have passed."
     ],
     [
      "negative result",
      "wouldn't have + V3",
      "I wouldn't have failed."
     ]
    ]
   },
   "examples": [
    {
     "en": "If I had studied, I would have passed.",
     "ar": "لو كنت ذاكرت، كنت نجحت.",
     "target": "had studied"
    },
    {
     "en": "She would have come if you had called.",
     "ar": "كانت جت لو كنت كلمتها.",
     "target": "would have come"
    },
    {
     "en": "If we had left earlier, we wouldn't have missed the train.",
     "ar": "لو كنا مشينا بدري، ما كناش فوتنا القطر.",
     "target": "had left"
    },
    {
     "en": "He would have helped if he had known.",
     "ar": "كان ساعد لو كان عرف.",
     "target": "would have helped"
    },
    {
     "en": "If it hadn't rained, we could have walked.",
     "ar": "لو ما كانتش مطرت، كنا قدرنا نمشي.",
     "target": "hadn't rained"
    },
    {
     "en": "I wouldn't have said that.",
     "ar": "ما كنتش هقول كده.",
     "target": "wouldn't have said"
    }
   ],
   "choose": [
    {
     "q": "If I ___ studied, I would have passed.",
     "opts": [
      "had",
      "have",
      "would have"
     ],
     "a": "had",
     "why": {
      "have": "الشرط الثالث بياخد {{had}}.",
      "would have": "{{would have}} مش في جزء {{if}}."
     },
     "whyEn": {
      "have": "The third conditional takes had.",
      "would have": "Would have does not go in the if clause."
     }
    },
    {
     "q": "She ___ come if you had called.",
     "opts": [
      "would have",
      "would",
      "will"
     ],
     "a": "would have",
     "why": {
      "would": "{{would come}} ناقصة للشرط الثالث.",
      "will": "{{will}} مش في الماضي التخيلي."
     },
     "whyEn": {
      "would": "Would come is incomplete here.",
      "will": "Will does not fit an unreal past."
     }
    },
    {
     "q": "If we had left earlier, we ___ missed the train.",
     "opts": [
      "wouldn't have",
      "didn't",
      "won't"
     ],
     "a": "wouldn't have",
     "why": {
      "didn't": "النتيجة التخيلية {{wouldn't have}}.",
      "won't": "{{won't}} للمستقبل الحقيقي."
     },
     "whyEn": {
      "didn't": "The imaginary result takes wouldn't have.",
      "won't": "That is the real future."
     }
    },
    {
     "q": "He would have helped if he ___ known.",
     "opts": [
      "had",
      "has",
      "would"
     ],
     "a": "had",
     "why": {
      "has": "الشرط الثالث {{had}}.",
      "would": "{{would known}} غلط."
     },
     "whyEn": {
      "has": "The third conditional takes had.",
      "would": "Would known is not correct."
     }
    }
   ],
   "complete": [
    {
     "q": "If I ___ studied, I would have passed.",
     "accept": [
      "had"
     ],
     "hint": "had",
     "hintEn": "had",
     "why": "{{had studied}}.",
     "whyEn": "Had studied."
    },
    {
     "q": "She would have ___ if you had called.",
     "accept": [
      "come"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{would have come}}.",
     "whyEn": "Would have come."
    },
    {
     "q": "We wouldn't have ___ the train.",
     "accept": [
      "missed"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{missed}}.",
     "whyEn": "Missed."
    },
    {
     "q": "If it hadn't rained, we could have ___ .",
     "accept": [
      "walked"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{walked}}.",
     "whyEn": "Walked."
    }
   ],
   "produce": [
    {
     "prompt": "Write about a decision you regret with the third conditional.",
     "ar": "اكتب عن قرار ندمت عليه بالشرط الثالث.",
     "model": "If I had saved more money, I would have bought the car."
    },
    {
     "prompt": "Write a sentence with wouldn't have.",
     "ar": "اكتب جملة فيها wouldn't have.",
     "model": "If you had told me, I wouldn't have booked the wrong date."
    }
   ],
   "part": {
    "num": 4,
    "en": "Conditionals and Hypotheticals",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "الشرط الثالث",
   "slug": "u15.html"
  },
  {
   "id": "b1-16",
   "num": 16,
   "title": {
    "en": "wish and if only",
    "ar": "wish و if only"
   },
   "rule": {
    "en": "[[Wish]] + past simple regrets the present: I wish I had more time. [[Wish]] + had + V3 regrets the past: I wish I had studied. [[If only]] is stronger and follows the same pattern.",
    "ar": "{{wish}} + ماضي بسيط للندم على الحاضر: I wish I had more time. و{{wish}} + {{had}} + التصريف التالت للندم على الماضي: I wish I had studied. و{{if only}} أقوى وبنفس الشكل."
   },
   "why": "زمن الفعل بعد {{wish}} بيرجع خطوة للوراء: حاضر → ماضي، وماضي → {{had}} + التصريف التالت.",
   "whyEn": "The tense after wish steps back: present becomes past, and past becomes had plus the participle.",
   "mistake": {
    "bad": "I wish I have more time and I wish I studied yesterday.",
    "good": "I wish I had more time and I wish I had studied yesterday.",
    "ar": "بعد {{wish}} بنرجع زمن خطوة: {{had}} للحاضر، و{{had studied}} للماضي.",
    "en": "After wish the tense steps back: had for the present, had studied for the past."
   },
   "table": {
    "title": "Two regrets",
    "titleAr": "ندمين",
    "head": {
     "a": "Regret",
     "aAr": "الندم",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "the present",
      "wish + past simple",
      "I wish I had time."
     ],
     [
      "the past",
      "wish + had + V3",
      "I wish I had studied."
     ],
     [
      "stronger",
      "if only",
      "If only I had studied."
     ]
    ]
   },
   "examples": [
    {
     "en": "I wish I had more time.",
     "ar": "يا ريت كان عندي وقت أكتر.",
     "target": "wish I had"
    },
    {
     "en": "I wish I had studied harder.",
     "ar": "يا ريت كنت ذاكرت أكتر.",
     "target": "had studied"
    },
    {
     "en": "If only I had listened to you.",
     "ar": "يا ريتني كنت سمعت كلامك.",
     "target": "If only"
    },
    {
     "en": "She wishes she could speak French.",
     "ar": "هي نفسها تعرف تتكلم فرنساوي.",
     "target": "wishes she could"
    },
    {
     "en": "I wish it weren't so hot.",
     "ar": "يا ريت الجو ما كانش حر كده.",
     "target": "weren't"
    },
    {
     "en": "We wish we had booked earlier.",
     "ar": "يا ريت كنا حجزنا بدري.",
     "target": "had booked"
    }
   ],
   "choose": [
    {
     "q": "I wish I ___ more time.",
     "opts": [
      "had",
      "have",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "بعد {{wish}} بنرجع خطوة للماضي.",
      "will have": "{{will}} مش بعد {{wish}}."
     },
     "whyEn": {
      "have": "After wish the tense steps back.",
      "will have": "Will does not follow wish."
     }
    },
    {
     "q": "I wish I ___ harder.",
     "opts": [
      "had studied",
      "studied",
      "study"
     ],
     "a": "had studied",
     "why": {
      "studied": "الندم على الماضي بياخد {{had}} + التصريف التالت.",
      "study": "{{study}} مضارع."
     },
     "whyEn": {
      "studied": "Regretting the past takes had plus V3.",
      "study": "That is the present."
     }
    },
    {
     "q": "___ only I had listened to you.",
     "opts": [
      "If",
      "Wish",
      "As"
     ],
     "a": "If",
     "why": {
      "Wish": "{{Wish only}} مش موجودة.",
      "As": "{{As only}} غلط."
     },
     "whyEn": {
      "Wish": "Wish only does not exist.",
      "As": "As only is not correct."
     }
    },
    {
     "q": "I wish it ___ so hot.",
     "opts": [
      "weren't",
      "isn't",
      "won't be"
     ],
     "a": "weren't",
     "why": {
      "isn't": "بعد {{wish}} ماضي.",
      "won't be": "{{won't}} مش بعد {{wish}}."
     },
     "whyEn": {
      "isn't": "After wish we use the past.",
      "won't be": "Will does not follow wish."
     }
    }
   ],
   "complete": [
    {
     "q": "I wish I ___ more time.",
     "accept": [
      "had"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{wish I had}}.",
     "whyEn": "Wish I had."
    },
    {
     "q": "I wish I had ___ harder.",
     "accept": [
      "studied"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{had studied}}.",
     "whyEn": "Had studied."
    },
    {
     "q": "___ only I had listened.",
     "accept": [
      "if"
     ],
     "hint": "if only",
     "hintEn": "if only",
     "why": "{{If only}}.",
     "whyEn": "If only."
    },
    {
     "q": "She wishes she ___ speak French.",
     "accept": [
      "could"
     ],
     "hint": "قدرة",
     "hintEn": "ability",
     "why": "{{wishes she could}}.",
     "whyEn": "Wishes she could."
    }
   ],
   "produce": [
    {
     "prompt": "Write two regrets, one about the present and one about the past.",
     "ar": "اكتب ندمين، واحد عن الحاضر وواحد عن الماضي.",
     "model": "I wish I lived nearer the sea. I wish I had started English earlier."
    },
    {
     "prompt": "Write a sentence with If only.",
     "ar": "اكتب جملة فيها If only.",
     "model": "If only I had more free time."
    }
   ],
   "part": {
    "num": 4,
    "en": "Conditionals and Hypotheticals",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "<bdi class=\"tok\">wish</bdi> و <bdi class=\"tok\">if only</bdi>",
   "slug": "u16.html"
  },
  {
   "id": "b1-r4",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 4",
    "ar": "مراجعة الباب الرابع"
   },
   "summary": [
    {
     "en": "zero and first conditionals: present in the if clause, will only in the result.",
     "ar": "الشرط الصفري والأول: مضارع في جزء if، و will في النتيجة بس."
    },
    {
     "en": "second conditional: past simple + would, for unreal present or future.",
     "ar": "الشرط الثاني: ماضي بسيط + would، لحاضر أو مستقبل غير حقيقي."
    },
    {
     "en": "third conditional: had + V3 + would have + V3, for an unreal past.",
     "ar": "الشرط الثالث: had + التصريف التالت + would have + التصريف التالت، لماضٍ غير حقيقي."
    },
    {
     "en": "wish and if only step the tense back one step.",
     "ar": "wish و if only بيرجعوا الزمن خطوة للوراء."
    }
   ],
   "mistake": {
    "bad": "If I will have time I will come, and I wish I have studied.",
    "good": "If I have time I will come, and I wish I had studied.",
    "ar": "جزء {{if}} من غير {{will}}، وبعد {{wish}} الزمن بيرجع خطوة.",
    "en": "No will in the if clause, and after wish the tense steps back."
   },
   "examples": [
    {
     "en": "If it rains, we will stay.",
     "ar": "لو مطرت هنقعد.",
     "target": "rains"
    },
    {
     "en": "If I had time, I would learn Italian.",
     "ar": "لو كان عندي وقت كنت هتعلم إيطالي.",
     "target": "had"
    },
    {
     "en": "If I had studied, I would have passed.",
     "ar": "لو كنت ذاكرت كنت نجحت.",
     "target": "had studied"
    },
    {
     "en": "I wish I had more time.",
     "ar": "يا ريت كان عندي وقت أكتر.",
     "target": "wish I had"
    },
    {
     "en": "If I were you, I would take it.",
     "ar": "لو كنت مكانك كنت هاخده.",
     "target": "were"
    },
    {
     "en": "If you heat water, it boils.",
     "ar": "لو سخّنت الميه بتغلي.",
     "target": "boils"
    }
   ],
   "choose": [
    {
     "q": "If it ___ , we will stay.",
     "opts": [
      "rains",
      "will rain",
      "rained"
     ],
     "a": "rains",
     "why": {
      "will rain": "مفيش {{will}} بعد {{if}}.",
      "rained": "شرط تاني."
     },
     "whyEn": {
      "will rain": "No will after if.",
      "rained": "That is the second conditional."
     }
    },
    {
     "q": "If I ___ time, I would learn Italian.",
     "opts": [
      "had",
      "have",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "شرط تاني = ماضي.",
      "will have": "{{will}} ممنوع."
     },
     "whyEn": {
      "have": "The second conditional takes the past.",
      "will have": "Will is not used."
     }
    },
    {
     "q": "If I had studied, I ___ passed.",
     "opts": [
      "would have",
      "would",
      "will have"
     ],
     "a": "would have",
     "why": {
      "would": "{{would passed}} غلط.",
      "will have": "{{will have}} مش تخيلي ماضي."
     },
     "whyEn": {
      "would": "Would passed is wrong.",
      "will have": "That is not the unreal past."
     }
    },
    {
     "q": "I wish I ___ more time.",
     "opts": [
      "had",
      "have",
      "will have"
     ],
     "a": "had",
     "why": {
      "have": "بعد {{wish}} ماضي.",
      "will have": "{{will}} مش بعد {{wish}}."
     },
     "whyEn": {
      "have": "After wish, the past.",
      "will have": "Will does not follow wish."
     }
    }
   ],
   "complete": [
    {
     "q": "If it ___ , we will stay.",
     "accept": [
      "rains"
     ],
     "hint": "بعد if",
     "hintEn": "after if",
     "why": "{{rains}}.",
     "whyEn": "Rains."
    },
    {
     "q": "If I ___ you, I would take it.",
     "accept": [
      "were"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{If I were you}}.",
     "whyEn": "If I were you."
    },
    {
     "q": "If I had studied, I would ___ passed.",
     "accept": [
      "have"
     ],
     "hint": "have",
     "hintEn": "have",
     "why": "{{would have passed}}.",
     "whyEn": "Would have passed."
    },
    {
     "q": "I wish I had ___ harder.",
     "accept": [
      "studied"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{studied}}.",
     "whyEn": "Studied."
    }
   ],
   "produce": [
    {
     "prompt": "Write four sentences: one for each conditional type and one with wish.",
     "ar": "اكتب أربع جمل: واحدة لكل نوع شرط وواحدة بـwish.",
     "model": "If you press this button, the machine stops. If I finish early, I will call you. If I had a car, I would drive to work. If I had known, I would have told you. I wish I had more time."
    }
   ],
   "part": {
    "num": 4,
    "en": "Conditionals and Hypotheticals",
    "ar": "الشرط والافتراض"
   },
   "titleArHtml": "مراجعة الباب الرابع",
   "slug": "r4.html"
  },
  {
   "id": "b1-17",
   "num": 17,
   "title": {
    "en": "Modals of Deduction",
    "ar": "أفعال الاستنتاج"
   },
   "rule": {
    "en": "Use [[must]] when you are sure something is true: He must be tired. Use [[might]] or [[could]] when it is possible: She might be at work. Use [[can't]] when you are sure it is not true: That can't be true.",
    "ar": "{{must}} لما تكون متأكد: He must be tired. و{{might}} أو {{could}} لما يكون ممكن: She might be at work. و{{can't}} لما تكون متأكد إنه مش صح: That can't be true."
   },
   "why": "{{must}} هنا مش إلزام، دي ثقة في الاستنتاج. والنفي المؤكد {{can't}} مش {{mustn't}}.",
   "whyEn": "Here must is not obligation, it is confident deduction. The confident negative is can't, not mustn't.",
   "mistake": {
    "bad": "He mustn't be tired, he slept all day.",
    "good": "He can't be tired, he slept all day.",
    "ar": "{{mustn't}} معناها ممنوع، والنفي المؤكد {{can't}}.",
    "en": "Mustn't means forbidden; the confident negative is can't."
   },
   "table": {
    "title": "How sure",
    "titleAr": "قد إيه متأكد",
    "head": {
     "a": "Word",
     "aAr": "الكلمة",
     "b": "Certainty",
     "bAr": "درجة التأكد",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "must",
      "sure it is true",
      "He must be tired."
     ],
     [
      "might / could",
      "possible",
      "She might be out."
     ],
     [
      "can't",
      "sure it is not true",
      "It can't be true."
     ]
    ]
   },
   "examples": [
    {
     "en": "He must be tired, he worked all day.",
     "ar": "أكيد هو تعبان، اشتغل طول اليوم.",
     "target": "must be"
    },
    {
     "en": "She might be at work now.",
     "ar": "ممكن تكون في الشغل دلوقتي.",
     "target": "might be"
    },
    {
     "en": "That can't be true.",
     "ar": "ده مستحيل يكون صح.",
     "target": "can't be"
    },
    {
     "en": "They must be at the airport by now.",
     "ar": "أكيد هما في المطار دلوقتي.",
     "target": "must be"
    },
    {
     "en": "He could be the new manager.",
     "ar": "ممكن يكون المدير الجديد.",
     "target": "could be"
    },
    {
     "en": "You must be joking.",
     "ar": "أكيد بتهزر.",
     "target": "must be joking"
    }
   ],
   "choose": [
    {
     "q": "He worked all day. He ___ be tired.",
     "opts": [
      "must",
      "can't",
      "mustn't"
     ],
     "a": "must",
     "why": {
      "can't": "{{can't}} معناها متأكد إنه مش صح.",
      "mustn't": "{{mustn't}} معناها ممنوع."
     },
     "whyEn": {
      "can't": "Can't means sure it is false.",
      "mustn't": "Mustn't means forbidden."
     }
    },
    {
     "q": "He slept all day. He ___ be tired.",
     "opts": [
      "can't",
      "must",
      "should"
     ],
     "a": "can't",
     "why": {
      "must": "{{must}} معناها متأكد إنه صح.",
      "should": "{{should}} نصيحة."
     },
     "whyEn": {
      "must": "Must means sure it is true.",
      "should": "Should is advice."
     }
    },
    {
     "q": "She isn't answering. She ___ be out.",
     "opts": [
      "might",
      "mustn't",
      "can't"
     ],
     "a": "might",
     "why": {
      "mustn't": "{{mustn't}} ممنوع.",
      "can't": "{{can't}} متأكد إنه مش صح."
     },
     "whyEn": {
      "mustn't": "Mustn't is prohibition.",
      "can't": "Can't is confident denial."
     }
    },
    {
     "q": "That ___ be true. I don't believe it.",
     "opts": [
      "can't",
      "must",
      "might"
     ],
     "a": "can't",
     "why": {
      "must": "{{must}} تأكيد إنه صح.",
      "might": "{{might}} احتمال."
     },
     "whyEn": {
      "must": "Must affirms it is true.",
      "might": "That is only a possibility."
     }
    }
   ],
   "complete": [
    {
     "q": "He worked all day. He ___ be tired.",
     "accept": [
      "must"
     ],
     "hint": "تأكيد",
     "hintEn": "certain",
     "why": "{{must be}} استنتاج واثق.",
     "whyEn": "Must be is a confident deduction."
    },
    {
     "q": "That ___ be true.",
     "accept": [
      "can't",
      "cannot"
     ],
     "hint": "نفي واثق",
     "hintEn": "confident negative",
     "why": "{{can't be}}.",
     "whyEn": "Can't be."
    },
    {
     "q": "She ___ be at work.",
     "accept": [
      "might",
      "could",
      "may"
     ],
     "hint": "احتمال",
     "hintEn": "possible",
     "why": "{{might be}}.",
     "whyEn": "Might be."
    },
    {
     "q": "You must be ___ .",
     "accept": [
      "joking"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{must be joking}}.",
     "whyEn": "Must be joking."
    }
   ],
   "produce": [
    {
     "prompt": "Make a deduction about someone who looks happy today.",
     "ar": "استنتج حاجة عن حد شكله مبسوط النهاردة.",
     "model": "He must have good news."
    },
    {
     "prompt": "Say that something is impossible, with can't.",
     "ar": "قول إن حاجة مستحيلة بـcan't.",
     "model": "That can't be the right address."
    },
    {
     "prompt": "Say that something is possible, with might.",
     "ar": "قول إن حاجة ممكنة بـmight.",
     "model": "She might be waiting outside."
    }
   ],
   "part": {
    "num": 5,
    "en": "Advanced Modals",
    "ar": "الأفعال الناقصة المتقدمة"
   },
   "titleArHtml": "أفعال الاستنتاج",
   "slug": "u17.html"
  },
  {
   "id": "b1-18",
   "num": 18,
   "title": {
    "en": "Modal Perfects",
    "ar": "الناقص + have + التصريف الثالث"
   },
   "rule": {
    "en": "[[Must have]] + V3 means you are sure about the past: He must have forgotten. [[Might have]] and [[could have]] mean it was possible. [[Can't have]] means impossible. [[Should have]] means it was a good idea but did not happen.",
    "ar": "{{must have}} + التصريف التالت معناها متأكد من الماضي: He must have forgotten. و{{might have}} و{{could have}} معناها كان ممكن. و{{can't have}} معناها مستحيل. و{{should have}} معناها كانت فكرة كويسة وما حصلتش."
   },
   "why": "كل الناقصات دي بتحكي عن الماضي، فبعدها {{have}} + التصريف التالت دايمًا.",
   "whyEn": "These all look back at the past, so have plus the past participle always follows.",
   "mistake": {
    "bad": "He must forgot and you should came.",
    "good": "He must have forgotten and you should have come.",
    "ar": "بعد الناقص {{have}} + التصريف التالت.",
    "en": "After the modal, have plus the past participle."
   },
   "table": {
    "title": "Meaning",
    "titleAr": "المعنى",
    "head": {
     "a": "Form",
     "aAr": "الشكل",
     "b": "Meaning",
     "bAr": "المعنى",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "must have + V3",
      "sure about the past",
      "He must have left."
     ],
     [
      "might / could have + V3",
      "possible",
      "She might have seen it."
     ],
     [
      "can't have + V3",
      "impossible",
      "He can't have known."
     ],
     [
      "should have + V3",
      "regret, advice",
      "You should have called."
     ]
    ]
   },
   "examples": [
    {
     "en": "He must have forgotten the meeting.",
     "ar": "أكيد نسي الاجتماع.",
     "target": "must have forgotten"
    },
    {
     "en": "She might have seen the message.",
     "ar": "ممكن تكون شافت الرسالة.",
     "target": "might have seen"
    },
    {
     "en": "He can't have known about it.",
     "ar": "مستحيل يكون عرف.",
     "target": "can't have known"
    },
    {
     "en": "You should have called me.",
     "ar": "كان المفروض تكلمني.",
     "target": "should have called"
    },
    {
     "en": "They could have won the match.",
     "ar": "كانوا قدروا يكسبوا الماتش.",
     "target": "could have won"
    },
    {
     "en": "I shouldn't have said that.",
     "ar": "ما كانش المفروض أقول كده.",
     "target": "shouldn't have said"
    }
   ],
   "choose": [
    {
     "q": "He isn't here. He ___ forgotten.",
     "opts": [
      "must have",
      "must",
      "should"
     ],
     "a": "must have",
     "why": {
      "must": "{{must forgotten}} ناقصة {{have}}.",
      "should": "{{should forgotten}} ناقصة {{have}}."
     },
     "whyEn": {
      "must": "Must forgotten is missing have.",
      "should": "Should forgotten is missing have."
     }
    },
    {
     "q": "You ___ called me. I was worried.",
     "opts": [
      "should have",
      "should",
      "must have"
     ],
     "a": "should have",
     "why": {
      "should": "{{should called}} غلط.",
      "must have": "{{must have}} معناها متأكد، والنصيحة {{should have}}."
     },
     "whyEn": {
      "should": "Should called is not correct.",
      "must have": "That means certain; advice is should have."
     }
    },
    {
     "q": "He ___ known. Nobody told him.",
     "opts": [
      "can't have",
      "must have",
      "should have"
     ],
     "a": "can't have",
     "why": {
      "must have": "{{must have}} متأكد إنه عرف.",
      "should have": "{{should have}} نصيحة."
     },
     "whyEn": {
      "must have": "That says he certainly knew.",
      "should have": "That is advice."
     }
    },
    {
     "q": "They ___ won, but they missed the penalty.",
     "opts": [
      "could have",
      "must have",
      "can't have"
     ],
     "a": "could have",
     "why": {
      "must have": "{{must have}} متأكد إنهم كسبوا.",
      "can't have": "{{can't have}} مستحيل."
     },
     "whyEn": {
      "must have": "That says they certainly won.",
      "can't have": "That says it was impossible."
     }
    }
   ],
   "complete": [
    {
     "q": "He must ___ forgotten.",
     "accept": [
      "have"
     ],
     "hint": "have",
     "hintEn": "have",
     "why": "{{must have forgotten}}.",
     "whyEn": "Must have forgotten."
    },
    {
     "q": "You should have ___ me.",
     "accept": [
      "called"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{should have called}}.",
     "whyEn": "Should have called."
    },
    {
     "q": "He can't have ___ about it.",
     "accept": [
      "known"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{can't have known}}.",
     "whyEn": "Can't have known."
    },
    {
     "q": "They could have ___ .",
     "accept": [
      "won"
     ],
     "hint": "V3",
     "hintEn": "V3",
     "why": "{{could have won}}.",
     "whyEn": "Could have won."
    }
   ],
   "produce": [
    {
     "prompt": "Guess what happened: use must have.",
     "ar": "خمّن إيه اللي حصل بـmust have.",
     "model": "The lights are off, so they must have gone out."
    },
    {
     "prompt": "Say what someone should have done.",
     "ar": "قول كان المفروض حد يعمل إيه.",
     "model": "You should have told me about the meeting."
    },
    {
     "prompt": "Say that something was impossible, with can't have.",
     "ar": "قول إن حاجة كانت مستحيلة بـcan't have.",
     "model": "She can't have finished already."
    }
   ],
   "part": {
    "num": 5,
    "en": "Advanced Modals",
    "ar": "الأفعال الناقصة المتقدمة"
   },
   "titleArHtml": "الناقص + <bdi class=\"tok\">have</bdi> + التصريف الثالث",
   "slug": "u18.html"
  },
  {
   "id": "b1-19",
   "num": 19,
   "title": {
    "en": "be able to, manage to, could",
    "ar": "be able to و manage to و could"
   },
   "rule": {
    "en": "Use [[be able to]] when you need an ordinary verb form for ability, such as after will or in the perfect: I will be able to help. Use [[manage to]] for something difficult that succeeded: We managed to finish on time.",
    "ar": "{{be able to}} لما تحتاج شكل فعل عادي للقدرة، زي بعد {{will}} أو في التام: I will be able to help. و{{manage to}} لحاجة صعبة نجحت: We managed to finish on time."
   },
   "why": "{{can}} ملهاش مستقبل ولا تام، فبناخد {{be able to}} بدالها. و{{manage to}} بتحمل معنى التغلّب على صعوبة.",
   "whyEn": "Can has no future or perfect form, so be able to fills those gaps, and manage to adds the idea of overcoming difficulty.",
   "mistake": {
    "bad": "I will can help you and we managed finishing.",
    "good": "I will be able to help you and we managed to finish.",
    "ar": "بعد {{will}} بنقول {{be able to}}، وبعد {{manage}} بنقول {{to}} + فعل.",
    "en": "After will we use be able to, and manage takes to plus the verb."
   },
   "table": {
    "title": "Which form",
    "titleAr": "أنهي شكل",
    "head": {
     "a": "Need",
     "aAr": "الاحتياج",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "future ability",
      "will be able to",
      "I will be able to come."
     ],
     [
      "perfect ability",
      "have been able to",
      "She has been able to work."
     ],
     [
      "difficult success",
      "manage to",
      "We managed to finish."
     ]
    ]
   },
   "examples": [
    {
     "en": "I will be able to help you tomorrow.",
     "ar": "هقدر أساعدك بكرة.",
     "target": "will be able to"
    },
    {
     "en": "She has been able to work from home.",
     "ar": "هي قدرت تشتغل من البيت.",
     "target": "has been able to"
    },
    {
     "en": "We managed to finish on time.",
     "ar": "قدرنا نخلص في الوقت.",
     "target": "managed to finish"
    },
    {
     "en": "I couldn't swim when I was five.",
     "ar": "ما كنتش أعرف أعوم وعندي خمس سنين.",
     "target": "couldn't swim"
    },
    {
     "en": "Will you be able to come?",
     "ar": "هتقدر تيجي؟",
     "target": "be able to come"
    },
    {
     "en": "He managed to catch the last train.",
     "ar": "قدر يلحق آخر قطر.",
     "target": "managed to catch"
    }
   ],
   "choose": [
    {
     "q": "I ___ help you tomorrow.",
     "opts": [
      "will be able to",
      "will can",
      "can will"
     ],
     "a": "will be able to",
     "why": {
      "will can": "{{will can}} ممنوعة.",
      "can will": "{{can will}} غلط."
     },
     "whyEn": {
      "will can": "Will can is not possible.",
      "can will": "Can will is not correct."
     }
    },
    {
     "q": "We ___ finish on time.",
     "opts": [
      "managed to",
      "managed",
      "managed finishing"
     ],
     "a": "managed to",
     "why": {
      "managed": "{{managed}} محتاجة {{to}}.",
      "managed finishing": "بعد {{manage}} بنقول {{to}}."
     },
     "whyEn": {
      "managed": "Managed needs to.",
      "managed finishing": "Manage takes to."
     }
    },
    {
     "q": "She ___ able to work from home.",
     "opts": [
      "has been",
      "has",
      "is been"
     ],
     "a": "has been",
     "why": {
      "has": "{{has able}} غلط.",
      "is been": "{{is been}} غلط."
     },
     "whyEn": {
      "has": "Has able is wrong.",
      "is been": "Is been is not correct."
     }
    },
    {
     "q": "He managed ___ the last train.",
     "opts": [
      "to catch",
      "catching",
      "catch"
     ],
     "a": "to catch",
     "why": {
      "catching": "{{manage}} + {{to}}.",
      "catch": "{{manage}} محتاجة {{to}}."
     },
     "whyEn": {
      "catching": "Manage takes to.",
      "catch": "Manage needs to."
     }
    }
   ],
   "complete": [
    {
     "q": "I will ___ able to help you.",
     "accept": [
      "be"
     ],
     "hint": "be",
     "hintEn": "be",
     "why": "{{will be able to}}.",
     "whyEn": "Will be able to."
    },
    {
     "q": "We managed ___ finish on time.",
     "accept": [
      "to"
     ],
     "hint": "to",
     "hintEn": "to",
     "why": "{{managed to finish}}.",
     "whyEn": "Managed to finish."
    },
    {
     "q": "She has ___ able to work from home.",
     "accept": [
      "been"
     ],
     "hint": "been",
     "hintEn": "been",
     "why": "{{has been able to}}.",
     "whyEn": "Has been able to."
    },
    {
     "q": "He managed to ___ the last train.",
     "accept": [
      "catch"
     ],
     "hint": "فعل أصلي",
     "hintEn": "plain verb",
     "why": "{{to catch}}.",
     "whyEn": "To catch."
    }
   ],
   "produce": [
    {
     "prompt": "Say what you will be able to do next year.",
     "ar": "قول هتقدر تعمل إيه السنة الجاية.",
     "model": "Next year I will be able to drive."
    },
    {
     "prompt": "Describe something difficult you managed to do.",
     "ar": "اوصف حاجة صعبة قدرت تعملها.",
     "model": "I managed to finish the project two days early."
    }
   ],
   "part": {
    "num": 5,
    "en": "Advanced Modals",
    "ar": "الأفعال الناقصة المتقدمة"
   },
   "titleArHtml": "<bdi class=\"tok\">be able to</bdi> و <bdi class=\"tok\">manage to</bdi> و <bdi class=\"tok\">could</bdi>",
   "slug": "u19.html"
  },
  {
   "id": "b1-20",
   "num": 20,
   "title": {
    "en": "would rather, had better, would prefer",
    "ar": "would rather و had better و would prefer"
   },
   "rule": {
    "en": "[[Would rather]] + plain verb gives a preference: I would rather stay. [[Had better]] + plain verb gives strong advice with a warning: You had better leave now. [[Would prefer]] takes [[to]]: I would prefer to stay.",
    "ar": "{{would rather}} + فعل أصلي للتفضيل: I would rather stay. و{{had better}} + فعل أصلي نصيحة قوية بتحذير: You had better leave now. و{{would prefer}} بتاخد {{to}}: I would prefer to stay."
   },
   "why": "{{had better}} مش ماضي، دي نصيحة ملحّة. و{{would rather}} و{{had better}} من غير {{to}}.",
   "whyEn": "Had better is not past; it is urgent advice. Would rather and had better take no to.",
   "mistake": {
    "bad": "I would rather to stay and you had better to leave.",
    "good": "I would rather stay and you had better leave.",
    "ar": "{{would rather}} و{{had better}} من غير {{to}}.",
    "en": "Would rather and had better take no to."
   },
   "table": {
    "title": "Three forms",
    "titleAr": "تلات أشكال",
    "head": {
     "a": "Form",
     "aAr": "الشكل",
     "b": "Use",
     "bAr": "الاستخدام",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "would rather + verb",
      "preference",
      "I would rather stay."
     ],
     [
      "had better + verb",
      "strong advice",
      "You had better go."
     ],
     [
      "would prefer + to",
      "preference",
      "I would prefer to stay."
     ]
    ]
   },
   "examples": [
    {
     "en": "I would rather stay at home tonight.",
     "ar": "أفضل أقعد في البيت الليلة.",
     "target": "would rather stay"
    },
    {
     "en": "You had better leave now, the road is closed.",
     "ar": "الأحسن تمشي دلوقتي، الطريق مقفول.",
     "target": "had better leave"
    },
    {
     "en": "She would rather not talk about it.",
     "ar": "هي تفضل ما تتكلمش عنه.",
     "target": "would rather not"
    },
    {
     "en": "We had better book early.",
     "ar": "الأحسن نحجز بدري.",
     "target": "had better book"
    },
    {
     "en": "I would prefer to take the train.",
     "ar": "أفضل آخد القطر.",
     "target": "would prefer to take"
    },
    {
     "en": "Would you rather walk or take a taxi?",
     "ar": "تفضل تمشي ولا تاخد تاكسي؟",
     "target": "Would you rather"
    }
   ],
   "choose": [
    {
     "q": "I ___ stay at home tonight.",
     "opts": [
      "would rather",
      "would rather to",
      "had better to"
     ],
     "a": "would rather",
     "why": {
      "would rather to": "{{would rather}} من غير {{to}}.",
      "had better to": "{{had better}} من غير {{to}}."
     },
     "whyEn": {
      "would rather to": "Would rather takes no to.",
      "had better to": "Had better takes no to."
     }
    },
    {
     "q": "You ___ leave now. The road is closed.",
     "opts": [
      "had better",
      "had better to",
      "would prefer"
     ],
     "a": "had better",
     "why": {
      "had better to": "{{had better}} من غير {{to}}.",
      "would prefer": "{{would prefer}} محتاجة {{to}}."
     },
     "whyEn": {
      "had better to": "Had better takes no to.",
      "would prefer": "Would prefer needs to."
     }
    },
    {
     "q": "I would prefer ___ the train.",
     "opts": [
      "to take",
      "take",
      "taking"
     ],
     "a": "to take",
     "why": {
      "take": "{{would prefer}} + {{to}}.",
      "taking": "{{would prefer}} + {{to}}."
     },
     "whyEn": {
      "take": "Would prefer takes to.",
      "taking": "Would prefer takes to."
     }
    },
    {
     "q": "___ you rather walk or take a taxi?",
     "opts": [
      "Would",
      "Do",
      "Had"
     ],
     "a": "Would",
     "why": {
      "Do": "{{Do you rather}} مش الشكل.",
      "Had": "{{Had you rather}} قديمة ونادرة."
     },
     "whyEn": {
      "Do": "Do you rather is not the form.",
      "Had": "Had you rather is archaic."
     }
    }
   ],
   "complete": [
    {
     "q": "I would ___ stay at home.",
     "accept": [
      "rather"
     ],
     "hint": "rather",
     "hintEn": "rather",
     "why": "{{would rather stay}}.",
     "whyEn": "Would rather stay."
    },
    {
     "q": "You had ___ leave now.",
     "accept": [
      "better"
     ],
     "hint": "better",
     "hintEn": "better",
     "why": "{{had better leave}}.",
     "whyEn": "Had better leave."
    },
    {
     "q": "I would prefer ___ take the train.",
     "accept": [
      "to"
     ],
     "hint": "to",
     "hintEn": "to",
     "why": "{{would prefer to}}.",
     "whyEn": "Would prefer to."
    },
    {
     "q": "She would rather ___ talk about it.",
     "accept": [
      "not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "{{would rather not}}.",
     "whyEn": "Would rather not."
    }
   ],
   "produce": [
    {
     "prompt": "Say what you would rather do this evening.",
     "ar": "قول تفضل تعمل إيه الليلة.",
     "model": "I would rather stay in and watch a film."
    },
    {
     "prompt": "Give someone strong advice with had better.",
     "ar": "انصح حد بـhad better.",
     "model": "You had better take an umbrella; it is going to rain."
    }
   ],
   "part": {
    "num": 5,
    "en": "Advanced Modals",
    "ar": "الأفعال الناقصة المتقدمة"
   },
   "titleArHtml": "<bdi class=\"tok\">would rather</bdi> و <bdi class=\"tok\">had better</bdi> و <bdi class=\"tok\">would prefer</bdi>",
   "slug": "u20.html"
  },
  {
   "id": "b1-r5",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 5",
    "ar": "مراجعة الباب الخامس"
   },
   "summary": [
    {
     "en": "must for a confident deduction, might or could for a possibility, can't for a confident denial.",
     "ar": "must للاستنتاج الواثق، might أو could للاحتمال، can't للنفي الواثق."
    },
    {
     "en": "modal + have + V3 looks back at the past: must have, might have, should have.",
     "ar": "ناقص + have + التصريف التالت للماضي: must have, might have, should have."
    },
    {
     "en": "be able to covers the forms can has no place for, and manage to adds difficulty.",
     "ar": "be able to بتغطي الأزمنة اللي can ما تنفعش فيها، و manage to بتحمل معنى الصعوبة."
    },
    {
     "en": "would rather and had better take the plain verb; would prefer takes to.",
     "ar": "would rather و had better بياخدوا فعل أصلي، و would prefer بتاخد to."
    }
   ],
   "mistake": {
    "bad": "He must forgot and I would rather to stay.",
    "good": "He must have forgotten and I would rather stay.",
    "ar": "{{must have}} + التصريف التالت، و{{would rather}} من غير {{to}}.",
    "en": "Must have plus the participle, and would rather takes no to."
   },
   "examples": [
    {
     "en": "He must be tired.",
     "ar": "أكيد هو تعبان.",
     "target": "must be"
    },
    {
     "en": "He must have forgotten.",
     "ar": "أكيد نسي.",
     "target": "must have forgotten"
    },
    {
     "en": "You should have called.",
     "ar": "كان المفروض تكلمني.",
     "target": "should have called"
    },
    {
     "en": "I will be able to help.",
     "ar": "هقدر أساعد.",
     "target": "will be able to"
    },
    {
     "en": "I would rather stay.",
     "ar": "أفضل أقعد.",
     "target": "would rather"
    },
    {
     "en": "You had better go.",
     "ar": "الأحسن تمشي.",
     "target": "had better"
    }
   ],
   "choose": [
    {
     "q": "He worked all day. He ___ be tired.",
     "opts": [
      "must",
      "can't",
      "mustn't"
     ],
     "a": "must",
     "why": {
      "can't": "نفي واثق.",
      "mustn't": "ممنوع."
     },
     "whyEn": {
      "can't": "That is a confident denial.",
      "mustn't": "That is prohibition."
     }
    },
    {
     "q": "You ___ called me.",
     "opts": [
      "should have",
      "should",
      "must"
     ],
     "a": "should have",
     "why": {
      "should": "{{should called}} غلط.",
      "must": "{{must called}} غلط."
     },
     "whyEn": {
      "should": "Should called is wrong.",
      "must": "Must called is wrong."
     }
    },
    {
     "q": "I ___ help you tomorrow.",
     "opts": [
      "will be able to",
      "will can",
      "can will"
     ],
     "a": "will be able to",
     "why": {
      "will can": "{{will can}} ممنوعة.",
      "can will": "غلط."
     },
     "whyEn": {
      "will can": "Will can is impossible.",
      "can will": "Not correct."
     }
    },
    {
     "q": "I would rather ___ at home.",
     "opts": [
      "stay",
      "to stay",
      "staying"
     ],
     "a": "stay",
     "why": {
      "to stay": "من غير {{to}}.",
      "staying": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "to stay": "No to.",
      "staying": "The -ing form does not fit."
     }
    }
   ],
   "complete": [
    {
     "q": "He must ___ forgotten.",
     "accept": [
      "have"
     ],
     "hint": "have",
     "hintEn": "have",
     "why": "{{must have}}.",
     "whyEn": "Must have."
    },
    {
     "q": "That ___ be true.",
     "accept": [
      "can't",
      "cannot"
     ],
     "hint": "نفي واثق",
     "hintEn": "confident negative",
     "why": "{{can't be}}.",
     "whyEn": "Can't be."
    },
    {
     "q": "I would ___ stay at home.",
     "accept": [
      "rather"
     ],
     "hint": "rather",
     "hintEn": "rather",
     "why": "{{would rather}}.",
     "whyEn": "Would rather."
    },
    {
     "q": "We managed ___ finish on time.",
     "accept": [
      "to"
     ],
     "hint": "to",
     "hintEn": "to",
     "why": "{{managed to}}.",
     "whyEn": "Managed to."
    }
   ],
   "produce": [
    {
     "prompt": "Explain a past situation you are sure about with must have, and give advice with should have.",
     "ar": "اشرح موقف ماضي متأكد منه بـmust have، وانصح بـshould have.",
     "model": "The office is dark, so everyone must have gone home. They should have told me."
    }
   ],
   "part": {
    "num": 5,
    "en": "Advanced Modals",
    "ar": "الأفعال الناقصة المتقدمة"
   },
   "titleArHtml": "مراجعة الباب الخامس",
   "slug": "r5.html"
  },
  {
   "id": "b1-21",
   "num": 21,
   "title": {
    "en": "Reported Statements",
    "ar": "الكلام المنقول: الجمل الخبرية"
   },
   "rule": {
    "en": "When the reporting verb is past, the tense moves back one step: present becomes past, past becomes past perfect, will becomes would. Pronouns and time words change too: today becomes that day, tomorrow becomes the next day.",
    "ar": "لما فعل القول في الماضي، الزمن بيرجع خطوة: المضارع يبقى ماضي، والماضي يبقى ماضي تام، و{{will}} تبقى {{would}}. والضمائر وكلمات الوقت بتتغير كمان: {{today}} تبقى {{that day}}."
   },
   "why": "التراجع خطوة بيعكس إن الكلام اتقال قبل كده. وكلمات الوقت بتتحول معاه.",
   "whyEn": "The step back shows the words were spoken earlier, and the time words move with the tense.",
   "mistake": {
    "bad": "He said he will come tomorrow.",
    "good": "He said he would come the next day.",
    "ar": "{{said}} ماضي، فـ{{will}} تبقى {{would}}، و{{tomorrow}} تبقى {{the next day}}.",
    "en": "Said is past, so will becomes would and tomorrow becomes the next day."
   },
   "table": {
    "title": "Step back",
    "titleAr": "التراجع خطوة",
    "head": {
     "a": "Direct",
     "aAr": "مباشر",
     "b": "Reported",
     "bAr": "منقول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "present",
      "past",
      "am → was"
     ],
     [
      "past",
      "past perfect",
      "went → had gone"
     ],
     [
      "will",
      "would",
      "will come → would come"
     ]
    ]
   },
   "examples": [
    {
     "en": "\"I am tired,\" she said. → She said she was tired.",
     "ar": "قالت إنها تعبانة.",
     "target": "was"
    },
    {
     "en": "\"I will come,\" he said. → He said he would come.",
     "ar": "قال إنه هيجي.",
     "target": "would come"
    },
    {
     "en": "\"I went home,\" she said. → She said she had gone home.",
     "ar": "قالت إنها راحت البيت.",
     "target": "had gone"
    },
    {
     "en": "\"We are working,\" they said. → They said they were working.",
     "ar": "قالوا إنهم بيشتغلوا.",
     "target": "were working"
    },
    {
     "en": "\"I can swim,\" he said. → He said he could swim.",
     "ar": "قال إنه يعرف يعوم.",
     "target": "could swim"
    },
    {
     "en": "\"I'll call you tomorrow,\" she said. → She said she would call me the next day.",
     "ar": "قالت إنها هتكلمني تاني يوم.",
     "target": "would call"
    }
   ],
   "choose": [
    {
     "q": "He said he ___ come.",
     "opts": [
      "would",
      "will",
      "is"
     ],
     "a": "would",
     "why": {
      "will": "{{said}} ماضي، فـ{{will}} تبقى {{would}}.",
      "is": "{{is come}} غلط."
     },
     "whyEn": {
      "will": "Said is past, so will becomes would.",
      "is": "Is come is not correct."
     }
    },
    {
     "q": "She said she ___ tired.",
     "opts": [
      "was",
      "is",
      "will be"
     ],
     "a": "was",
     "why": {
      "is": "المضارع بيرجع ماضي.",
      "will be": "{{will}} تبقى {{would}}."
     },
     "whyEn": {
      "is": "The present steps back to the past.",
      "will be": "Will becomes would."
     }
    },
    {
     "q": "They said they ___ working.",
     "opts": [
      "were",
      "are",
      "will be"
     ],
     "a": "were",
     "why": {
      "are": "المضارع المستمر بيرجع ماضي مستمر.",
      "will be": "{{will}} تبقى {{would}}."
     },
     "whyEn": {
      "are": "The present continuous steps back.",
      "will be": "Will becomes would."
     }
    },
    {
     "q": "She said she ___ gone home.",
     "opts": [
      "had",
      "has",
      "was"
     ],
     "a": "had",
     "why": {
      "has": "الماضي بيرجع ماضي تام.",
      "was": "{{was gone}} مش الشكل."
     },
     "whyEn": {
      "has": "The past steps back to the past perfect.",
      "was": "Was gone is not the form."
     }
    }
   ],
   "complete": [
    {
     "q": "He said he ___ come. (will → ?)",
     "accept": [
      "would"
     ],
     "hint": "will →",
     "hintEn": "will becomes",
     "why": "{{will}} → {{would}}.",
     "whyEn": "Will becomes would."
    },
    {
     "q": "She said she ___ tired. (am → ?)",
     "accept": [
      "was"
     ],
     "hint": "am →",
     "hintEn": "am becomes",
     "why": "{{am}} → {{was}}.",
     "whyEn": "Am becomes was."
    },
    {
     "q": "She said she had ___ home. (went → ?)",
     "accept": [
      "gone"
     ],
     "hint": "went →",
     "hintEn": "went becomes",
     "why": "{{went}} → {{had gone}}.",
     "whyEn": "Went becomes had gone."
    },
    {
     "q": "He said he ___ swim. (can → ?)",
     "accept": [
      "could"
     ],
     "hint": "can →",
     "hintEn": "can becomes",
     "why": "{{can}} → {{could}}.",
     "whyEn": "Can becomes could."
    }
   ],
   "produce": [
    {
     "prompt": "Report something a friend told you this week.",
     "ar": "انقل حاجة صاحبك قالهالك الأسبوع ده.",
     "model": "My friend said he had bought a new car."
    },
    {
     "prompt": "Report a promise someone made.",
     "ar": "انقل وعد حد واعده.",
     "model": "She said she would help me on Friday."
    }
   ],
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "الكلام المنقول: الجمل الخبرية",
   "slug": "u21.html"
  },
  {
   "id": "b1-22",
   "num": 22,
   "title": {
    "en": "Reported Questions",
    "ar": "الكلام المنقول: الأسئلة"
   },
   "rule": {
    "en": "A reported question keeps the question word but loses the auxiliary order: \"Where do you live?\" → He asked me where I lived. Yes/no questions take [[if]] or [[whether]]: She asked if I was ready.",
    "ar": "السؤال المنقول بيحتفظ بأداة الاستفهام لكن بيرجع ترتيب الجملة العادي: \"Where do you live?\" → He asked me where I lived. والأسئلة اللي جوابها نعم أو لا بتاخد {{if}} أو {{whether}}."
   },
   "why": "في السؤال المنقول مفيش {{do}} ولا علامة استفهام، والترتيب بيبقى زي الجملة العادية.",
   "whyEn": "A reported question has no do and no question mark, and the word order is a statement's.",
   "mistake": {
    "bad": "He asked me where did I live?",
    "good": "He asked me where I lived.",
    "ar": "في المنقول بنشيل {{did}} ونرجّع الترتيب العادي، ومن غير علامة استفهام.",
    "en": "In reported speech we drop did, use statement order, and add no question mark."
   },
   "table": {
    "title": "Two shapes",
    "titleAr": "شكلين",
    "head": {
     "a": "Question",
     "aAr": "السؤال",
     "b": "Reported",
     "bAr": "المنقول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "with a question word",
      "asked + word + subject + verb",
      "He asked where I lived."
     ],
     [
      "yes / no",
      "asked if / whether",
      "She asked if I was ready."
     ],
     [
      "no do",
      "drop the auxiliary",
      "where I lived"
     ]
    ]
   },
   "examples": [
    {
     "en": "\"Where do you live?\" → He asked me where I lived.",
     "ar": "سألني ساكن فين.",
     "target": "where I lived"
    },
    {
     "en": "\"Are you ready?\" → She asked if I was ready.",
     "ar": "سألتني إذا كنت جاهز.",
     "target": "if I was ready"
    },
    {
     "en": "\"What time does it start?\" → He asked what time it started.",
     "ar": "سأل الساعة كام تبدأ.",
     "target": "what time it started"
    },
    {
     "en": "\"Have you seen him?\" → She asked whether I had seen him.",
     "ar": "سألت إذا كنت شفته.",
     "target": "whether I had seen him"
    },
    {
     "en": "\"Why are you late?\" → He asked why I was late.",
     "ar": "سأل ليه متأخر.",
     "target": "why I was late"
    },
    {
     "en": "\"Can you help?\" → She asked if I could help.",
     "ar": "سألت إذا كنت أقدر أساعد.",
     "target": "if I could help"
    }
   ],
   "choose": [
    {
     "q": "He asked me where I ___ .",
     "opts": [
      "lived",
      "did live",
      "live"
     ],
     "a": "lived",
     "why": {
      "did live": "بنشيل {{did}} في المنقول.",
      "live": "الزمن بيرجع خطوة."
     },
     "whyEn": {
      "did live": "We drop did in reported speech.",
      "live": "The tense steps back."
     }
    },
    {
     "q": "She asked ___ I was ready.",
     "opts": [
      "if",
      "that",
      "what"
     ],
     "a": "if",
     "why": {
      "that": "{{that}} للجمل الخبرية.",
      "what": "{{what}} لأداة استفهام."
     },
     "whyEn": {
      "that": "That is for statements.",
      "what": "That is a question word."
     }
    },
    {
     "q": "He asked what time it ___ .",
     "opts": [
      "started",
      "starts",
      "did start"
     ],
     "a": "started",
     "why": {
      "starts": "الزمن بيرجع خطوة.",
      "did start": "مفيش {{did}} في المنقول."
     },
     "whyEn": {
      "starts": "The tense steps back.",
      "did start": "No did in reported speech."
     }
    },
    {
     "q": "She asked ___ I had seen him.",
     "opts": [
      "whether",
      "that",
      "when"
     ],
     "a": "whether",
     "why": {
      "that": "{{that}} للخبر.",
      "when": "{{when}} مش مناسبة للسؤال ده."
     },
     "whyEn": {
      "that": "That reports a statement.",
      "when": "When does not fit this question."
     }
    }
   ],
   "complete": [
    {
     "q": "He asked me where I ___ . (live)",
     "accept": [
      "lived"
     ],
     "hint": "خطوة لورا",
     "hintEn": "step back",
     "why": "{{live}} → {{lived}}.",
     "whyEn": "Live becomes lived."
    },
    {
     "q": "She asked ___ I was ready.",
     "accept": [
      "if",
      "whether"
     ],
     "hint": "إذا",
     "hintEn": "if",
     "why": "{{if}} أو {{whether}}.",
     "whyEn": "If or whether."
    },
    {
     "q": "He asked what time it ___ . (start)",
     "accept": [
      "started"
     ],
     "hint": "خطوة لورا",
     "hintEn": "step back",
     "why": "{{started}}.",
     "whyEn": "Started."
    },
    {
     "q": "She asked if I ___ help. (can)",
     "accept": [
      "could"
     ],
     "hint": "can →",
     "hintEn": "can becomes",
     "why": "{{can}} → {{could}}.",
     "whyEn": "Can becomes could."
    }
   ],
   "produce": [
    {
     "prompt": "Report a question someone asked you today.",
     "ar": "انقل سؤال حد سألهولك النهاردة.",
     "model": "My manager asked me where I had put the report."
    },
    {
     "prompt": "Report a yes/no question with if.",
     "ar": "انقل سؤال نعم/لا بـif.",
     "model": "She asked if I wanted to join the meeting."
    }
   ],
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "الكلام المنقول: الأسئلة",
   "slug": "u22.html"
  },
  {
   "id": "b1-23",
   "num": 23,
   "title": {
    "en": "Reported Requests and Commands",
    "ar": "الكلام المنقول: الطلبات والأوامر"
   },
   "rule": {
    "en": "Report a request or command with [[told]] or [[asked]] + object + [[to]] + verb: \"Close the door\" → She told me to close the door. For a negative, use [[not to]]: He told me not to wait.",
    "ar": "الطلب أو الأمر المنقول بـ{{told}} أو {{asked}} + المفعول + {{to}} + فعل: \"Close the door\" → She told me to close the door. والنفي بـ{{not to}}."
   },
   "why": "{{told}} للأمر، و{{asked}} للطلب المهذب. والاتنين بياخدوا {{to}} + فعل.",
   "whyEn": "Told reports an order and asked reports a polite request; both take to plus the verb.",
   "mistake": {
    "bad": "She told me close the door and he told me don't wait.",
    "good": "She told me to close the door and he told me not to wait.",
    "ar": "بعد {{told}} بنقول {{to}} + فعل، والنفي {{not to}}.",
    "en": "After told use to plus the verb, and the negative is not to."
   },
   "table": {
    "title": "Report it",
    "titleAr": "انقله",
    "head": {
     "a": "Direct",
     "aAr": "مباشر",
     "b": "Reported",
     "bAr": "منقول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "command",
      "told + object + to",
      "She told me to go."
     ],
     [
      "request",
      "asked + object + to",
      "He asked me to help."
     ],
     [
      "negative",
      "told + object + not to",
      "She told me not to wait."
     ]
    ]
   },
   "examples": [
    {
     "en": "\"Close the door.\" → She told me to close the door.",
     "ar": "قالتلي اقفل الباب.",
     "target": "told me to close"
    },
    {
     "en": "\"Please help me.\" → He asked me to help him.",
     "ar": "طلب مني أساعده.",
     "target": "asked me to help"
    },
    {
     "en": "\"Don't wait.\" → He told me not to wait.",
     "ar": "قاللي ما تستناش.",
     "target": "not to wait"
    },
    {
     "en": "\"Could you send it?\" → She asked me to send it.",
     "ar": "طلبت مني أبعته.",
     "target": "asked me to send"
    },
    {
     "en": "\"Don't be late.\" → The teacher told us not to be late.",
     "ar": "المدرس قالنا ما نتأخرش.",
     "target": "not to be"
    },
    {
     "en": "\"Please sit down.\" → He asked us to sit down.",
     "ar": "طلب منا نقعد.",
     "target": "asked us to sit"
    }
   ],
   "choose": [
    {
     "q": "She told me ___ the door.",
     "opts": [
      "to close",
      "close",
      "closing"
     ],
     "a": "to close",
     "why": {
      "close": "بعد {{told}} بنقول {{to}}.",
      "closing": "{{-ing}} مش هنا."
     },
     "whyEn": {
      "close": "Told takes to.",
      "closing": "The -ing form does not fit."
     }
    },
    {
     "q": "He told me ___ wait.",
     "opts": [
      "not to",
      "to not",
      "don't"
     ],
     "a": "not to",
     "why": {
      "to not": "الشكل المعتاد {{not to}}.",
      "don't": "{{don't}} مش بعد {{told}}."
     },
     "whyEn": {
      "to not": "The usual form is not to.",
      "don't": "Don't does not follow told."
     }
    },
    {
     "q": "She ___ me to send it.",
     "opts": [
      "asked",
      "said",
      "told to"
     ],
     "a": "asked",
     "why": {
      "said": "{{said me}} غلط.",
      "told to": "{{told to me}} مش هنا."
     },
     "whyEn": {
      "said": "Said me is not correct.",
      "told to": "Told to me does not fit here."
     }
    },
    {
     "q": "The teacher told us ___ be late.",
     "opts": [
      "not to",
      "to not",
      "don't"
     ],
     "a": "not to",
     "why": {
      "to not": "الشكل المعتاد {{not to}}.",
      "don't": "{{don't}} مش بعد {{told}}."
     },
     "whyEn": {
      "to not": "The usual form is not to.",
      "don't": "Don't does not follow told."
     }
    }
   ],
   "complete": [
    {
     "q": "She told me ___ close the door.",
     "accept": [
      "to"
     ],
     "hint": "to",
     "hintEn": "to",
     "why": "{{told me to close}}.",
     "whyEn": "Told me to close."
    },
    {
     "q": "He told me ___ to wait.",
     "accept": [
      "not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "{{not to wait}}.",
     "whyEn": "Not to wait."
    },
    {
     "q": "She asked me to ___ it.",
     "accept": [
      "send"
     ],
     "hint": "فعل أصلي",
     "hintEn": "plain verb",
     "why": "{{asked me to send}}.",
     "whyEn": "Asked me to send."
    },
    {
     "q": "He asked us to ___ down.",
     "accept": [
      "sit"
     ],
     "hint": "فعل أصلي",
     "hintEn": "plain verb",
     "why": "{{to sit}}.",
     "whyEn": "To sit."
    }
   ],
   "produce": [
    {
     "prompt": "Report two instructions someone gave you at work.",
     "ar": "انقل تعليمتين حد قالهملك في الشغل.",
     "model": "My manager told me to send the file today and asked me not to call clients after six."
    },
    {
     "prompt": "Report a polite request with asked.",
     "ar": "انقل طلب مهذب بـasked.",
     "model": "She asked me to open the window."
    }
   ],
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "الكلام المنقول: الطلبات والأوامر",
   "slug": "u23.html"
  },
  {
   "id": "b1-r6",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 6",
    "ar": "مراجعة الباب السادس"
   },
   "summary": [
    {
     "en": "after a past reporting verb the tense steps back and time words change.",
     "ar": "بعد فعل قول في الماضي الزمن بيرجع خطوة وكلمات الوقت بتتغير."
    },
    {
     "en": "reported questions keep the question word, drop do, and use statement order with no question mark.",
     "ar": "السؤال المنقول بيحتفظ بأداة الاستفهام، وبيشيل do، وبياخد ترتيب الجملة العادية من غير علامة استفهام."
    },
    {
     "en": "yes/no questions take if or whether.",
     "ar": "أسئلة نعم/لا بتاخد if أو whether."
    },
    {
     "en": "requests and commands take told or asked + object + to, and not to for the negative.",
     "ar": "الطلبات والأوامر بـ told أو asked + مفعول + to، والنفي not to."
    }
   ],
   "mistake": {
    "bad": "He said he will come and asked me where did I live.",
    "good": "He said he would come and asked me where I lived.",
    "ar": "{{will}} تبقى {{would}}، وفي السؤال المنقول بنشيل {{did}}.",
    "en": "Will becomes would, and reported questions drop did."
   },
   "examples": [
    {
     "en": "He said he would come.",
     "ar": "قال إنه هيجي.",
     "target": "would come"
    },
    {
     "en": "She said she was tired.",
     "ar": "قالت إنها تعبانة.",
     "target": "was"
    },
    {
     "en": "He asked me where I lived.",
     "ar": "سألني ساكن فين.",
     "target": "where I lived"
    },
    {
     "en": "She asked if I was ready.",
     "ar": "سألتني إذا كنت جاهز.",
     "target": "if I was ready"
    },
    {
     "en": "She told me to close the door.",
     "ar": "قالتلي اقفل الباب.",
     "target": "told me to close"
    },
    {
     "en": "He told me not to wait.",
     "ar": "قاللي ما تستناش.",
     "target": "not to wait"
    }
   ],
   "choose": [
    {
     "q": "He said he ___ come.",
     "opts": [
      "would",
      "will",
      "is"
     ],
     "a": "would",
     "why": {
      "will": "خطوة لورا.",
      "is": "{{is come}} غلط."
     },
     "whyEn": {
      "will": "Step back.",
      "is": "Is come is wrong."
     }
    },
    {
     "q": "He asked me where I ___ .",
     "opts": [
      "lived",
      "did live",
      "live"
     ],
     "a": "lived",
     "why": {
      "did live": "بنشيل {{did}}.",
      "live": "خطوة لورا."
     },
     "whyEn": {
      "did live": "We drop did.",
      "live": "Step back."
     }
    },
    {
     "q": "She asked ___ I was ready.",
     "opts": [
      "if",
      "that",
      "what"
     ],
     "a": "if",
     "why": {
      "that": "{{that}} للخبر.",
      "what": "أداة استفهام."
     },
     "whyEn": {
      "that": "That is for statements.",
      "what": "That is a question word."
     }
    },
    {
     "q": "He told me ___ wait.",
     "opts": [
      "not to",
      "to not",
      "don't"
     ],
     "a": "not to",
     "why": {
      "to not": "الشكل المعتاد {{not to}}.",
      "don't": "{{don't}} مش بعد {{told}}."
     },
     "whyEn": {
      "to not": "The usual form is not to.",
      "don't": "Don't does not follow told."
     }
    }
   ],
   "complete": [
    {
     "q": "He said he ___ come. (will → ?)",
     "accept": [
      "would"
     ],
     "hint": "will →",
     "hintEn": "will becomes",
     "why": "{{would}}.",
     "whyEn": "Would."
    },
    {
     "q": "He asked me where I ___ . (live)",
     "accept": [
      "lived"
     ],
     "hint": "خطوة لورا",
     "hintEn": "step back",
     "why": "{{lived}}.",
     "whyEn": "Lived."
    },
    {
     "q": "She told me ___ close the door.",
     "accept": [
      "to"
     ],
     "hint": "to",
     "hintEn": "to",
     "why": "{{to close}}.",
     "whyEn": "To close."
    },
    {
     "q": "He told me ___ to wait.",
     "accept": [
      "not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "{{not to wait}}.",
     "whyEn": "Not to wait."
    }
   ],
   "produce": [
    {
     "prompt": "Report a short conversation: one statement, one question and one instruction.",
     "ar": "انقل محادثة قصيرة: خبر وسؤال وتعليمة.",
     "model": "She said she was busy. She asked if I could wait. Then she told me to come back at six."
    }
   ],
   "part": {
    "num": 6,
    "en": "Reported Speech",
    "ar": "الكلام المنقول"
   },
   "titleArHtml": "مراجعة الباب السادس",
   "slug": "r6.html"
  },
  {
   "id": "b1-24",
   "num": 24,
   "title": {
    "en": "Defining Relative Clauses",
    "ar": "الجمل الوصلية المحددة"
   },
   "rule": {
    "en": "A defining relative clause tells you which person or thing: the man [[who]] called, the book [[which]] I read, the people [[that]] came. The pronoun can be left out when it is the object: the book I read.",
    "ar": "الجملة الوصلية المحددة بتحدد أي شخص أو حاجة: the man {{who}} called, the book {{which}} I read. والضمير بيتشال لو هو المفعول: the book I read."
   },
   "why": "{{who}} للناس، و{{which}} للأشياء، و{{that}} للاتنين. والضمير اللي مكانه مفعول ممكن يتشال.",
   "whyEn": "Who is for people, which for things, that for both, and an object pronoun can be dropped.",
   "mistake": {
    "bad": "The man which called me was my boss.",
    "good": "The man who called me was my boss.",
    "ar": "للناس بنقول {{who}} مش {{which}}.",
    "en": "For people we use who, not which."
   },
   "table": {
    "title": "Which pronoun",
    "titleAr": "أنهي ضمير",
    "head": {
     "a": "Refers to",
     "aAr": "بيرجع على",
     "b": "Pronoun",
     "bAr": "الضمير",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "a person",
      "who / that",
      "the man who called"
     ],
     [
      "a thing",
      "which / that",
      "the book which I read"
     ],
     [
      "object",
      "can be dropped",
      "the book I read"
     ]
    ]
   },
   "examples": [
    {
     "en": "The man who called me was my boss.",
     "ar": "الراجل اللي كلمني كان مديري.",
     "target": "who called"
    },
    {
     "en": "The book which I read was excellent.",
     "ar": "الكتاب اللي قريته كان ممتاز.",
     "target": "which I read"
    },
    {
     "en": "The people that came were very kind.",
     "ar": "الناس اللي جم كانوا لطفاء جدًا.",
     "target": "that came"
    },
    {
     "en": "This is the phone I bought.",
     "ar": "ده التليفون اللي اشتريته.",
     "target": "I bought"
    },
    {
     "en": "The woman who works here is my sister.",
     "ar": "الست اللي بتشتغل هنا أختي.",
     "target": "who works"
    },
    {
     "en": "The film that we watched was long.",
     "ar": "الفيلم اللي اتفرجنا عليه كان طويل.",
     "target": "that we watched"
    }
   ],
   "choose": [
    {
     "q": "The man ___ called me was my boss.",
     "opts": [
      "who",
      "which",
      "whose"
     ],
     "a": "who",
     "why": {
      "which": "{{which}} للأشياء.",
      "whose": "{{whose}} للملكية."
     },
     "whyEn": {
      "which": "Which is for things.",
      "whose": "Whose shows possession."
     }
    },
    {
     "q": "The book ___ I read was excellent.",
     "opts": [
      "which",
      "who",
      "where"
     ],
     "a": "which",
     "why": {
      "who": "{{who}} للناس.",
      "where": "{{where}} للمكان."
     },
     "whyEn": {
      "who": "Who is for people.",
      "where": "Where is for places."
     }
    },
    {
     "q": "This is the phone ___ I bought.",
     "opts": [
      "-",
      "who",
      "whose"
     ],
     "a": "-",
     "why": {
      "who": "{{who}} للناس.",
      "whose": "{{whose}} للملكية."
     },
     "whyEn": {
      "who": "Who is for people.",
      "whose": "Whose shows possession."
     }
    },
    {
     "q": "The woman ___ works here is my sister.",
     "opts": [
      "who",
      "which",
      "where"
     ],
     "a": "who",
     "why": {
      "which": "{{which}} للأشياء.",
      "where": "{{where}} للمكان."
     },
     "whyEn": {
      "which": "Which is for things.",
      "where": "Where is for places."
     }
    }
   ],
   "complete": [
    {
     "q": "The man ___ called me was my boss.",
     "accept": [
      "who",
      "that"
     ],
     "hint": "للناس",
     "hintEn": "people",
     "why": "{{who}} للناس.",
     "whyEn": "Who is for people."
    },
    {
     "q": "The book ___ I read was excellent.",
     "accept": [
      "which",
      "that"
     ],
     "hint": "للأشياء",
     "hintEn": "things",
     "why": "{{which}} للأشياء.",
     "whyEn": "Which is for things."
    },
    {
     "q": "This is the phone ___ I bought.",
     "accept": [
      "that",
      "which"
     ],
     "hint": "أو من غير ضمير",
     "hintEn": "or leave it out",
     "why": "{{that}} أو {{which}} أو من غير ضمير.",
     "whyEn": "That, which, or nothing."
    },
    {
     "q": "The woman ___ works here is my sister.",
     "accept": [
      "who",
      "that"
     ],
     "hint": "للناس",
     "hintEn": "people",
     "why": "{{who}}.",
     "whyEn": "Who."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a person with a defining relative clause.",
     "ar": "اوصف شخص بجملة وصلية محددة.",
     "model": "The teacher who taught me English was very patient."
    },
    {
     "prompt": "Describe a thing you own with which or with no pronoun.",
     "ar": "اوصف حاجة عندك بـwhich أو من غير ضمير.",
     "model": "The laptop I use every day is five years old."
    }
   ],
   "part": {
    "num": 7,
    "en": "Relative Clauses and Linking",
    "ar": "الجمل الوصلية والروابط"
   },
   "titleArHtml": "الجمل الوصلية المحددة",
   "slug": "u24.html"
  },
  {
   "id": "b1-25",
   "num": 25,
   "title": {
    "en": "Non-defining Relative Clauses",
    "ar": "الجمل الوصلية غير المحددة"
   },
   "rule": {
    "en": "A non-defining clause adds extra information and goes between commas: My brother, who lives in Cairo, is a doctor. Use [[who]] or [[which]], never [[that]], and never drop the pronoun.",
    "ar": "الجملة غير المحددة بتضيف معلومة زيادة وبتتحط بين فاصلتين: My brother, who lives in Cairo, is a doctor. وبنستخدم {{who}} أو {{which}}، وممنوع {{that}}، وممنوع نشيل الضمير."
   },
   "why": "المعلومة الزيادة ممكن تتشال من غير ما الجملة تفقد معناها الأساسي، عشان كده بين فاصلتين.",
   "whyEn": "The extra information can be removed without losing the main meaning, so it sits between commas.",
   "mistake": {
    "bad": "My brother, that lives in Cairo, is a doctor.",
    "good": "My brother, who lives in Cairo, is a doctor.",
    "ar": "في غير المحددة بنستخدم {{who}} أو {{which}}، وممنوع {{that}}.",
    "en": "Non-defining clauses take who or which, never that."
   },
   "table": {
    "title": "Two kinds",
    "titleAr": "نوعين",
    "head": {
     "a": "Kind",
     "aAr": "النوع",
     "b": "Punctuation",
     "bAr": "الترقيم",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "defining",
      "no commas",
      "The man who called is my boss."
     ],
     [
      "non-defining",
      "commas",
      "My boss, who called, is kind."
     ],
     [
      "that",
      "defining only",
      "not in non-defining"
     ]
    ]
   },
   "examples": [
    {
     "en": "My brother, who lives in Cairo, is a doctor.",
     "ar": "أخويا، اللي ساكن في القاهرة، دكتور.",
     "target": "who lives"
    },
    {
     "en": "Cairo, which is the capital, is very busy.",
     "ar": "القاهرة، اللي هي العاصمة، مزدحمة جدًا.",
     "target": "which is"
    },
    {
     "en": "The Nile, which runs through Egypt, is long.",
     "ar": "النيل، اللي بيعدي في مصر، طويل.",
     "target": "which runs"
    },
    {
     "en": "Mr Ali, who teaches here, is retiring.",
     "ar": "أستاذ علي، اللي بيدرّس هنا، هيتقاعد.",
     "target": "who teaches"
    },
    {
     "en": "My car, which I bought last year, is red.",
     "ar": "عربيتي، اللي اشتريتها السنة اللي فاتت، حمرا.",
     "target": "which I bought"
    },
    {
     "en": "This book, which I read twice, is my favourite.",
     "ar": "الكتاب ده، اللي قريته مرتين، المفضل عندي.",
     "target": "which I read"
    }
   ],
   "choose": [
    {
     "q": "My brother, ___ lives in Cairo, is a doctor.",
     "opts": [
      "who",
      "that",
      "which"
     ],
     "a": "who",
     "why": {
      "that": "{{that}} ممنوعة في غير المحددة.",
      "which": "{{which}} للأشياء."
     },
     "whyEn": {
      "that": "That is not used in non-defining clauses.",
      "which": "Which is for things."
     }
    },
    {
     "q": "Cairo, ___ is the capital, is very busy.",
     "opts": [
      "which",
      "who",
      "that"
     ],
     "a": "which",
     "why": {
      "who": "{{who}} للناس.",
      "that": "{{that}} ممنوعة هنا."
     },
     "whyEn": {
      "who": "Who is for people.",
      "that": "That is not used here."
     }
    },
    {
     "q": "My car, ___ I bought last year, is red.",
     "opts": [
      "which",
      "-",
      "whose"
     ],
     "a": "which",
     "why": {
      "-": "الضمير ما بيتشالش في غير المحددة.",
      "whose": "{{whose}} للملكية."
     },
     "whyEn": {
      "-": "The pronoun cannot be dropped here.",
      "whose": "Whose shows possession."
     }
    },
    {
     "q": "Mr Ali, ___ teaches here, is retiring.",
     "opts": [
      "who",
      "which",
      "that"
     ],
     "a": "who",
     "why": {
      "which": "{{which}} للأشياء.",
      "that": "{{that}} ممنوعة هنا."
     },
     "whyEn": {
      "which": "Which is for things.",
      "that": "That is not used here."
     }
    }
   ],
   "complete": [
    {
     "q": "My brother, ___ lives in Cairo, is a doctor.",
     "accept": [
      "who"
     ],
     "hint": "للناس",
     "hintEn": "people",
     "why": "{{who}} بين فاصلتين.",
     "whyEn": "Who between commas."
    },
    {
     "q": "Cairo, ___ is the capital, is busy.",
     "accept": [
      "which"
     ],
     "hint": "للأشياء",
     "hintEn": "things",
     "why": "{{which}}.",
     "whyEn": "Which."
    },
    {
     "q": "The Nile, which ___ through Egypt, is long.",
     "accept": [
      "runs",
      "flows"
     ],
     "hint": "فعل",
     "hintEn": "verb",
     "why": "{{runs}}.",
     "whyEn": "Runs."
    },
    {
     "q": "My car, which I ___ last year, is red.",
     "accept": [
      "bought"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{bought}}.",
     "whyEn": "Bought."
    }
   ],
   "produce": [
    {
     "prompt": "Add extra information about a place with a non-defining clause.",
     "ar": "ضيف معلومة زيادة عن مكان بجملة غير محددة.",
     "model": "Alexandria, which is on the sea, is my favourite city."
    },
    {
     "prompt": "Write a sentence about a person with a non-defining who clause.",
     "ar": "اكتب جملة عن شخص بجملة who غير محددة.",
     "model": "My teacher, who is from England, speaks very clearly."
    }
   ],
   "part": {
    "num": 7,
    "en": "Relative Clauses and Linking",
    "ar": "الجمل الوصلية والروابط"
   },
   "titleArHtml": "الجمل الوصلية غير المحددة",
   "slug": "u25.html"
  },
  {
   "id": "b1-26",
   "num": 26,
   "title": {
    "en": "Relative Clauses with where, when, whose",
    "ar": "الجمل الوصلية بـ where / when / whose"
   },
   "rule": {
    "en": "Use [[where]] for a place, [[when]] for a time, and [[whose]] for possession: the office where I work, the day when we met, the man whose car was stolen.",
    "ar": "{{where}} للمكان، و{{when}} للوقت، و{{whose}} للملكية: the office where I work, the day when we met, the man whose car was stolen."
   },
   "why": "{{where}} بتحل محل {{in which}}، و{{when}} بتحل محل {{on which}}، و{{whose}} معناها اللي بتاعه.",
   "whyEn": "Where replaces in which, when replaces on which, and whose means of whom.",
   "mistake": {
    "bad": "The office which I work is small and the man who his car was stolen.",
    "good": "The office where I work is small and the man whose car was stolen.",
    "ar": "للمكان {{where}}، وللملكية {{whose}} من غير {{his}}.",
    "en": "Places take where, and possession takes whose without his."
   },
   "table": {
    "title": "Three relatives",
    "titleAr": "تلات ضمائر",
    "head": {
     "a": "Word",
     "aAr": "الكلمة",
     "b": "For",
     "bAr": "لـ",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "where",
      "a place",
      "the office where I work"
     ],
     [
      "when",
      "a time",
      "the day when we met"
     ],
     [
      "whose",
      "possession",
      "the man whose car was stolen"
     ]
    ]
   },
   "examples": [
    {
     "en": "The office where I work is small.",
     "ar": "المكتب اللي بشتغل فيه صغير.",
     "target": "where I work"
    },
    {
     "en": "The day when we met was rainy.",
     "ar": "اليوم اللي اتقابلنا فيه كان مطير.",
     "target": "when we met"
    },
    {
     "en": "The man whose car was stolen called the police.",
     "ar": "الراجل اللي عربيته اتسرقت كلم البوليس.",
     "target": "whose car"
    },
    {
     "en": "This is the café where we had lunch.",
     "ar": "ده الكافيه اللي اتغدينا فيه.",
     "target": "where we had lunch"
    },
    {
     "en": "I remember the year when he moved here.",
     "ar": "فاكر السنة اللي انتقل فيها هنا.",
     "target": "when he moved"
    },
    {
     "en": "The student whose work won is here.",
     "ar": "الطالب اللي شغله كسب موجود.",
     "target": "whose work"
    }
   ],
   "choose": [
    {
     "q": "The office ___ I work is small.",
     "opts": [
      "where",
      "which",
      "when"
     ],
     "a": "where",
     "why": {
      "which": "{{which}} محتاجة {{in}}: {{in which}}.",
      "when": "{{when}} للوقت."
     },
     "whyEn": {
      "which": "Which would need in before it.",
      "when": "When is for time."
     }
    },
    {
     "q": "The day ___ we met was rainy.",
     "opts": [
      "when",
      "where",
      "whose"
     ],
     "a": "when",
     "why": {
      "where": "{{where}} للمكان.",
      "whose": "{{whose}} للملكية."
     },
     "whyEn": {
      "where": "Where is for places.",
      "whose": "Whose is for possession."
     }
    },
    {
     "q": "The man ___ car was stolen called the police.",
     "opts": [
      "whose",
      "who",
      "which"
     ],
     "a": "whose",
     "why": {
      "who": "{{who his car}} غلط.",
      "which": "{{which}} للأشياء."
     },
     "whyEn": {
      "who": "Who his car is not correct.",
      "which": "Which is for things."
     }
    },
    {
     "q": "This is the café ___ we had lunch.",
     "opts": [
      "where",
      "when",
      "which"
     ],
     "a": "where",
     "why": {
      "when": "{{when}} للوقت.",
      "which": "{{which}} محتاجة {{in}}."
     },
     "whyEn": {
      "when": "When is for time.",
      "which": "Which would need in."
     }
    }
   ],
   "complete": [
    {
     "q": "The office ___ I work is small.",
     "accept": [
      "where"
     ],
     "hint": "مكان",
     "hintEn": "place",
     "why": "{{where}} للمكان.",
     "whyEn": "Where for a place."
    },
    {
     "q": "The day ___ we met was rainy.",
     "accept": [
      "when"
     ],
     "hint": "وقت",
     "hintEn": "time",
     "why": "{{when}} للوقت.",
     "whyEn": "When for a time."
    },
    {
     "q": "The man ___ car was stolen called the police.",
     "accept": [
      "whose"
     ],
     "hint": "ملكية",
     "hintEn": "possession",
     "why": "{{whose}} للملكية.",
     "whyEn": "Whose for possession."
    },
    {
     "q": "I remember the year ___ he moved here.",
     "accept": [
      "when"
     ],
     "hint": "وقت",
     "hintEn": "time",
     "why": "{{when}}.",
     "whyEn": "When."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a place with where and a person with whose.",
     "ar": "اوصف مكان بـwhere وشخص بـwhose.",
     "model": "The shop where I buy bread is near my house, and the baker whose son works there is a friend of my father."
    }
   ],
   "part": {
    "num": 7,
    "en": "Relative Clauses and Linking",
    "ar": "الجمل الوصلية والروابط"
   },
   "titleArHtml": "الجمل الوصلية بـ <bdi class=\"tok\">where / when / whose</bdi>",
   "slug": "u26.html"
  },
  {
   "id": "b1-27",
   "num": 27,
   "title": {
    "en": "Purpose, Reason, Result",
    "ar": "الغرض والسبب والنتيجة"
   },
   "rule": {
    "en": "Use [[to]] + verb or [[so that]] for purpose: I left early to catch the train. Use [[because]] or [[because of]] for a reason: I stayed because of the rain. Use [[so]] or [[such ... that]] for a result: It was so hot that we stayed inside.",
    "ar": "{{to}} + فعل أو {{so that}} للغرض: I left early to catch the train. و{{because}} أو {{because of}} للسبب: I stayed because of the rain. و{{so}} أو {{such ... that}} للنتيجة: It was so hot that we stayed inside."
   },
   "why": "{{because}} بعدها جملة، و{{because of}} بعدها اسم. و{{so}} + صفة، و{{such}} + اسم.",
   "whyEn": "Because takes a clause, because of takes a noun, so takes an adjective, and such takes a noun phrase.",
   "mistake": {
    "bad": "I stayed because of it rained and it was so hot weather.",
    "good": "I stayed because it rained and it was such hot weather.",
    "ar": "بعد {{because of}} اسم، وقبل الاسم بنقول {{such}} مش {{so}}.",
    "en": "Because of takes a noun, and before a noun phrase we use such, not so."
   },
   "table": {
    "title": "Three jobs",
    "titleAr": "تلات وظايف",
    "head": {
     "a": "Meaning",
     "aAr": "المعنى",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "purpose",
      "to / so that",
      "I left early to catch it."
     ],
     [
      "reason",
      "because / because of",
      "because of the rain"
     ],
     [
      "result",
      "so / such that",
      "so hot that we stayed in"
     ]
    ]
   },
   "examples": [
    {
     "en": "I left early to catch the train.",
     "ar": "مشيت بدري عشان ألحق القطر.",
     "target": "to catch"
    },
    {
     "en": "I stayed at home because of the rain.",
     "ar": "قعدت في البيت بسبب المطر.",
     "target": "because of"
    },
    {
     "en": "It was so hot that we stayed inside.",
     "ar": "كان حر لدرجة إننا قعدنا جوه.",
     "target": "so hot that"
    },
    {
     "en": "She spoke slowly so that everyone could understand.",
     "ar": "اتكلمت ببطء عشان الكل يفهم.",
     "target": "so that"
    },
    {
     "en": "It was such a good film that I watched it twice.",
     "ar": "كان فيلم حلو لدرجة إني شفته مرتين.",
     "target": "such a good film"
    },
    {
     "en": "He was late because the traffic was terrible.",
     "ar": "اتأخر عشان المرور كان صعب.",
     "target": "because"
    }
   ],
   "choose": [
    {
     "q": "I stayed at home ___ the rain.",
     "opts": [
      "because of",
      "because",
      "so"
     ],
     "a": "because of",
     "why": {
      "because": "{{because}} بعدها جملة كاملة.",
      "so": "{{so}} للنتيجة."
     },
     "whyEn": {
      "because": "Because needs a full clause.",
      "so": "So marks a result."
     }
    },
    {
     "q": "It was ___ hot that we stayed inside.",
     "opts": [
      "so",
      "such",
      "too"
     ],
     "a": "so",
     "why": {
      "such": "{{such}} + اسم.",
      "too": "{{too}} معناها أكتر من اللازم."
     },
     "whyEn": {
      "such": "Such goes before a noun phrase.",
      "too": "Too means more than necessary."
     }
    },
    {
     "q": "It was ___ a good film that I watched it twice.",
     "opts": [
      "such",
      "so",
      "enough"
     ],
     "a": "such",
     "why": {
      "so": "{{so}} + صفة من غير اسم.",
      "enough": "{{enough}} بعد الصفة."
     },
     "whyEn": {
      "so": "So takes an adjective alone.",
      "enough": "Enough comes after the adjective."
     }
    },
    {
     "q": "I left early ___ catch the train.",
     "opts": [
      "to",
      "for",
      "so"
     ],
     "a": "to",
     "why": {
      "for": "{{for}} + {{ing}} أو اسم.",
      "so": "{{so}} محتاجة {{that}}."
     },
     "whyEn": {
      "for": "For takes a noun or -ing.",
      "so": "So needs that."
     }
    }
   ],
   "complete": [
    {
     "q": "I stayed at home ___ of the rain.",
     "accept": [
      "because"
     ],
     "hint": "بسبب",
     "hintEn": "because",
     "why": "{{because of}} + اسم.",
     "whyEn": "Because of plus a noun."
    },
    {
     "q": "It was ___ hot that we stayed inside.",
     "accept": [
      "so"
     ],
     "hint": "قبل صفة",
     "hintEn": "before an adjective",
     "why": "{{so}} + صفة.",
     "whyEn": "So plus an adjective."
    },
    {
     "q": "It was ___ a good film that I watched it twice.",
     "accept": [
      "such"
     ],
     "hint": "قبل اسم",
     "hintEn": "before a noun",
     "why": "{{such}} + اسم.",
     "whyEn": "Such plus a noun."
    },
    {
     "q": "I left early ___ catch the train.",
     "accept": [
      "to"
     ],
     "hint": "غرض",
     "hintEn": "purpose",
     "why": "{{to}} + فعل للغرض.",
     "whyEn": "To plus a verb for purpose."
    }
   ],
   "produce": [
    {
     "prompt": "Give a purpose and a reason for something you did today.",
     "ar": "اذكر غرض وسبب لحاجة عملتها النهاردة.",
     "model": "I left work early to meet a client because the meeting had been moved."
    },
    {
     "prompt": "Write a result sentence with so ... that.",
     "ar": "اكتب نتيجة بـso ... that.",
     "model": "The lesson was so interesting that nobody looked at the time."
    }
   ],
   "part": {
    "num": 7,
    "en": "Relative Clauses and Linking",
    "ar": "الجمل الوصلية والروابط"
   },
   "titleArHtml": "الغرض والسبب والنتيجة",
   "slug": "u27.html"
  },
  {
   "id": "b1-28",
   "num": 28,
   "title": {
    "en": "Contrast and Concession",
    "ar": "التضاد والاستدراك"
   },
   "rule": {
    "en": "Use [[although]] or [[even though]] + clause, [[despite]] or [[in spite of]] + noun or -ing, and [[however]] to start a new sentence: Although it rained, we went out. Despite the rain, we went out. It rained. However, we went out.",
    "ar": "{{although}} أو {{even though}} + جملة، و{{despite}} أو {{in spite of}} + اسم أو {{ing}}، و{{however}} بتبدأ جملة جديدة: Although it rained, we went out. Despite the rain, we went out."
   },
   "why": "{{although}} بعدها فاعل وفعل، و{{despite}} بعدها اسم. و{{however}} بتيجي في أول جملة جديدة وبعدها فاصلة.",
   "whyEn": "Although takes a subject and verb; despite takes a noun. However starts a new sentence and takes a comma.",
   "mistake": {
    "bad": "Although the rain, we went out and Despite it rained, we went out.",
    "good": "Despite the rain, we went out and Although it rained, we went out.",
    "ar": "{{despite}} + اسم، و{{although}} + جملة كاملة.",
    "en": "Despite takes a noun and although takes a full clause."
   },
   "table": {
    "title": "Which form",
    "titleAr": "أنهي شكل",
    "head": {
     "a": "Word",
     "aAr": "الكلمة",
     "b": "Followed by",
     "bAr": "بعدها",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "although / even though",
      "a clause",
      "Although it rained, we went out."
     ],
     [
      "despite / in spite of",
      "a noun or -ing",
      "Despite the rain, we went out."
     ],
     [
      "however",
      "a new sentence",
      "It rained. However, we went out."
     ]
    ]
   },
   "examples": [
    {
     "en": "Although it rained, we went out.",
     "ar": "رغم إنها مطرت، خرجنا.",
     "target": "Although"
    },
    {
     "en": "Despite the rain, we went out.",
     "ar": "رغم المطر، خرجنا.",
     "target": "Despite"
    },
    {
     "en": "Even though he was tired, he finished the work.",
     "ar": "رغم إنه كان تعبان، خلص الشغل.",
     "target": "Even though"
    },
    {
     "en": "In spite of the traffic, we arrived on time.",
     "ar": "رغم الزحمة، وصلنا في الوقت.",
     "target": "In spite of"
    },
    {
     "en": "It was expensive. However, we bought it.",
     "ar": "كان غالي. لكن اشتريناه.",
     "target": "However"
    },
    {
     "en": "Despite working all day, she cooked dinner.",
     "ar": "رغم إنها اشتغلت طول اليوم، طبخت.",
     "target": "Despite working"
    }
   ],
   "choose": [
    {
     "q": "___ it rained, we went out.",
     "opts": [
      "Although",
      "Despite",
      "However"
     ],
     "a": "Although",
     "why": {
      "Despite": "{{despite}} بعدها اسم.",
      "However": "{{however}} بتبدأ جملة جديدة."
     },
     "whyEn": {
      "Despite": "Despite takes a noun.",
      "However": "However starts a new sentence."
     }
    },
    {
     "q": "___ the rain, we went out.",
     "opts": [
      "Despite",
      "Although",
      "Even though"
     ],
     "a": "Despite",
     "why": {
      "Although": "{{although}} بعدها جملة.",
      "Even though": "{{even though}} بعدها جملة."
     },
     "whyEn": {
      "Although": "Although takes a clause.",
      "Even though": "Even though takes a clause."
     }
    },
    {
     "q": "In spite of ___ , we arrived on time.",
     "opts": [
      "the traffic",
      "it was traffic",
      "there was traffic"
     ],
     "a": "the traffic",
     "why": {
      "it was traffic": "{{in spite of}} بعدها اسم.",
      "there was traffic": "{{in spite of}} بعدها اسم مش جملة."
     },
     "whyEn": {
      "it was traffic": "In spite of takes a noun.",
      "there was traffic": "In spite of takes a noun, not a clause."
     }
    },
    {
     "q": "It was expensive. ___ , we bought it.",
     "opts": [
      "However",
      "Although",
      "Despite"
     ],
     "a": "However",
     "why": {
      "Although": "{{although}} بتربط جملتين في جملة واحدة.",
      "Despite": "{{despite}} بعدها اسم."
     },
     "whyEn": {
      "Although": "Although joins clauses inside one sentence.",
      "Despite": "Despite takes a noun."
     }
    }
   ],
   "complete": [
    {
     "q": "___ it rained, we went out.",
     "accept": [
      "although",
      "though"
     ],
     "hint": "جملة",
     "hintEn": "a clause",
     "why": "{{although}} + جملة.",
     "whyEn": "Although plus a clause."
    },
    {
     "q": "___ the rain, we went out.",
     "accept": [
      "despite"
     ],
     "hint": "اسم",
     "hintEn": "a noun",
     "why": "{{despite}} + اسم.",
     "whyEn": "Despite plus a noun."
    },
    {
     "q": "In spite ___ the traffic, we arrived on time.",
     "accept": [
      "of"
     ],
     "hint": "of",
     "hintEn": "of",
     "why": "{{in spite of}}.",
     "whyEn": "In spite of."
    },
    {
     "q": "Despite ___ all day, she cooked dinner.",
     "accept": [
      "working"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{despite}} + {{ing}}.",
     "whyEn": "Despite plus -ing."
    }
   ],
   "produce": [
    {
     "prompt": "Write a contrast sentence with although and one with despite.",
     "ar": "اكتب جملة تضاد بـalthough وجملة بـdespite.",
     "model": "Although the shop was closed, we waited outside. Despite the heat, we walked to the office."
    },
    {
     "prompt": "Write two sentences using however.",
     "ar": "اكتب جملتين بـhowever.",
     "model": "The plan looked simple. However, it took three weeks."
    }
   ],
   "part": {
    "num": 7,
    "en": "Relative Clauses and Linking",
    "ar": "الجمل الوصلية والروابط"
   },
   "titleArHtml": "التضاد والاستدراك",
   "slug": "u28.html"
  },
  {
   "id": "b1-r7",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 7",
    "ar": "مراجعة الباب السابع"
   },
   "summary": [
    {
     "en": "defining clauses take who, which or that, and an object pronoun can be dropped.",
     "ar": "الجمل المحددة بتاخد who أو which أو that، والضمير المفعول ممكن يتشال."
    },
    {
     "en": "non-defining clauses sit between commas, take no that, and keep the pronoun.",
     "ar": "الجمل غير المحددة بين فاصلتين، ومن غير that، والضمير بيفضل."
    },
    {
     "en": "where for places, when for times, whose for possession.",
     "ar": "where للمكان، when للوقت، whose للملكية."
    },
    {
     "en": "to and so that for purpose, because and because of for reason, so and such that for result.",
     "ar": "to و so that للغرض، because و because of للسبب، so و such that للنتيجة."
    },
    {
     "en": "although takes a clause, despite takes a noun, however starts a new sentence.",
     "ar": "although بعدها جملة، despite بعدها اسم، however بتبدأ جملة جديدة."
    }
   ],
   "mistake": {
    "bad": "My brother, that lives in Cairo, is a doctor, and although the rain we went out.",
    "good": "My brother, who lives in Cairo, is a doctor, and despite the rain we went out.",
    "ar": "غير المحددة من غير {{that}}، و{{despite}} بعدها اسم.",
    "en": "Non-defining clauses take no that, and despite takes a noun."
   },
   "examples": [
    {
     "en": "The man who called me was my boss.",
     "ar": "الراجل اللي كلمني كان مديري.",
     "target": "who called"
    },
    {
     "en": "My brother, who lives in Cairo, is a doctor.",
     "ar": "أخويا اللي ساكن في القاهرة دكتور.",
     "target": "who lives"
    },
    {
     "en": "The office where I work is small.",
     "ar": "المكتب اللي بشتغل فيه صغير.",
     "target": "where I work"
    },
    {
     "en": "I left early to catch the train.",
     "ar": "مشيت بدري عشان ألحق القطر.",
     "target": "to catch"
    },
    {
     "en": "Despite the rain, we went out.",
     "ar": "رغم المطر خرجنا.",
     "target": "Despite"
    },
    {
     "en": "Although it rained, we went out.",
     "ar": "رغم إنها مطرت خرجنا.",
     "target": "Although"
    }
   ],
   "choose": [
    {
     "q": "The man ___ called me was my boss.",
     "opts": [
      "who",
      "which",
      "whose"
     ],
     "a": "who",
     "why": {
      "which": "للأشياء.",
      "whose": "للملكية."
     },
     "whyEn": {
      "which": "For things.",
      "whose": "For possession."
     }
    },
    {
     "q": "My brother, ___ lives in Cairo, is a doctor.",
     "opts": [
      "who",
      "that",
      "which"
     ],
     "a": "who",
     "why": {
      "that": "ممنوعة في غير المحددة.",
      "which": "للأشياء."
     },
     "whyEn": {
      "that": "Not used in non-defining clauses.",
      "which": "For things."
     }
    },
    {
     "q": "The office ___ I work is small.",
     "opts": [
      "where",
      "which",
      "when"
     ],
     "a": "where",
     "why": {
      "which": "محتاجة {{in}}.",
      "when": "للوقت."
     },
     "whyEn": {
      "which": "It would need in.",
      "when": "For time."
     }
    },
    {
     "q": "___ the rain, we went out.",
     "opts": [
      "Despite",
      "Although",
      "However"
     ],
     "a": "Despite",
     "why": {
      "Although": "بعدها جملة.",
      "However": "بتبدأ جملة جديدة."
     },
     "whyEn": {
      "Although": "It takes a clause.",
      "However": "It starts a new sentence."
     }
    }
   ],
   "complete": [
    {
     "q": "The man ___ called me was my boss.",
     "accept": [
      "who",
      "that"
     ],
     "hint": "للناس",
     "hintEn": "people",
     "why": "{{who}}.",
     "whyEn": "Who."
    },
    {
     "q": "The day ___ we met was rainy.",
     "accept": [
      "when"
     ],
     "hint": "وقت",
     "hintEn": "time",
     "why": "{{when}}.",
     "whyEn": "When."
    },
    {
     "q": "I left early ___ catch the train.",
     "accept": [
      "to"
     ],
     "hint": "غرض",
     "hintEn": "purpose",
     "why": "{{to}}.",
     "whyEn": "To."
    },
    {
     "q": "___ the rain, we went out.",
     "accept": [
      "despite"
     ],
     "hint": "اسم",
     "hintEn": "a noun",
     "why": "{{despite}}.",
     "whyEn": "Despite."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a person, a place and an event with three different relative clauses.",
     "ar": "اوصف شخص ومكان وحدث بتلات جمل وصلية مختلفة.",
     "model": "The friend who helped me is a designer. The office where we met is in Zamalek. The day when we started was in March."
    }
   ],
   "part": {
    "num": 7,
    "en": "Relative Clauses and Linking",
    "ar": "الجمل الوصلية والروابط"
   },
   "titleArHtml": "مراجعة الباب السابع",
   "slug": "r7.html"
  },
  {
   "id": "b1-29",
   "num": 29,
   "title": {
    "en": "Gerund vs Infinitive",
    "ar": "المصدر المؤول مقابل الاسم الفعلي"
   },
   "rule": {
    "en": "Some verbs take [[-ing]]: enjoy, avoid, suggest, mind, look forward to. Some take [[to]]: decide, promise, refuse, manage. A few change meaning: stop smoking is not stop to smoke.",
    "ar": "فيه أفعال بتاخد {{-ing}}: enjoy, avoid, suggest, mind. وأفعال بتاخد {{to}}: decide, promise, refuse, manage. وفيه أفعال معناها بيتغير: {{stop smoking}} مش {{stop to smoke}}."
   },
   "why": "{{stop doing}} معناها بطّل، و{{stop to do}} معناها وقف عشان يعمل حاجة. الفرق في المعنى مش في الشكل بس.",
   "whyEn": "Stop doing means give it up; stop to do means pause in order to do something.",
   "mistake": {
    "bad": "I suggest to go and I look forward to see you.",
    "good": "I suggest going and I look forward to seeing you.",
    "ar": "{{suggest}} بتاخد {{-ing}}، و{{look forward to}} بعدها {{-ing}}.",
    "en": "Suggest takes -ing, and look forward to is followed by -ing."
   },
   "table": {
    "title": "Which pattern",
    "titleAr": "أنهي شكل",
    "head": {
     "a": "Verb",
     "aAr": "الفعل",
     "b": "Pattern",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "enjoy, avoid, suggest, mind",
      "-ing",
      "I enjoy cooking."
     ],
     [
      "decide, promise, refuse, manage",
      "to + verb",
      "I decided to go."
     ],
     [
      "stop, remember, forget",
      "meaning changes",
      "stop smoking / stop to smoke"
     ]
    ]
   },
   "examples": [
    {
     "en": "I enjoy cooking at home.",
     "ar": "بستمتع بالطبخ في البيت.",
     "target": "enjoy cooking"
    },
    {
     "en": "She decided to change her job.",
     "ar": "قررت تغيّر شغلها.",
     "target": "decided to change"
    },
    {
     "en": "I suggest taking the early train.",
     "ar": "أقترح ناخد القطر البدري.",
     "target": "suggest taking"
    },
    {
     "en": "He promised to call me.",
     "ar": "وعدني إنه هيكلمني.",
     "target": "promised to call"
    },
    {
     "en": "I look forward to seeing you.",
     "ar": "متشوق أشوفك.",
     "target": "to seeing"
    },
    {
     "en": "He stopped smoking last year.",
     "ar": "بطّل سجاير السنة اللي فاتت.",
     "target": "stopped smoking"
    }
   ],
   "choose": [
    {
     "q": "I suggest ___ the early train.",
     "opts": [
      "taking",
      "to take",
      "take"
     ],
     "a": "taking",
     "why": {
      "to take": "{{suggest}} بتاخد {{-ing}}.",
      "take": "{{suggest}} محتاجة {{-ing}}."
     },
     "whyEn": {
      "to take": "Suggest takes -ing.",
      "take": "Suggest needs -ing."
     }
    },
    {
     "q": "She decided ___ her job.",
     "opts": [
      "to change",
      "changing",
      "change"
     ],
     "a": "to change",
     "why": {
      "changing": "{{decide}} بتاخد {{to}}.",
      "change": "{{decide}} محتاجة {{to}}."
     },
     "whyEn": {
      "changing": "Decide takes to.",
      "change": "Decide needs to."
     }
    },
    {
     "q": "I look forward to ___ you.",
     "opts": [
      "seeing",
      "see",
      "saw"
     ],
     "a": "seeing",
     "why": {
      "see": "بعد {{to}} هنا بنقول {{-ing}}.",
      "saw": "{{saw}} ماضي."
     },
     "whyEn": {
      "see": "After this to we use -ing.",
      "saw": "That is past."
     }
    },
    {
     "q": "He stopped ___ last year.",
     "opts": [
      "smoking",
      "to smoke",
      "smoke"
     ],
     "a": "smoking",
     "why": {
      "to smoke": "{{stop to smoke}} معناها وقف عشان يدخن.",
      "smoke": "{{stop}} محتاجة {{-ing}} هنا."
     },
     "whyEn": {
      "to smoke": "Stop to smoke means he paused to smoke.",
      "smoke": "Stop needs -ing here."
     }
    }
   ],
   "complete": [
    {
     "q": "I enjoy ___ .",
     "accept": [
      "cooking"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{enjoy}} + {{-ing}}.",
     "whyEn": "Enjoy plus -ing."
    },
    {
     "q": "She decided ___ change her job.",
     "accept": [
      "to"
     ],
     "hint": "to",
     "hintEn": "to",
     "why": "{{decided to}}.",
     "whyEn": "Decided to."
    },
    {
     "q": "I look forward to ___ you.",
     "accept": [
      "seeing"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{to seeing}}.",
     "whyEn": "To seeing."
    },
    {
     "q": "He stopped ___ last year.",
     "accept": [
      "smoking"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{stopped smoking}}.",
     "whyEn": "Stopped smoking."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences with verbs that take -ing.",
     "ar": "اكتب تلات جمل بأفعال بتاخد -ing.",
     "model": "I enjoy reading. I avoid driving at night. I don't mind waiting."
    },
    {
     "prompt": "Write two sentences with verbs that take to.",
     "ar": "اكتب جملتين بأفعال بتاخد to.",
     "model": "I promised to help him. She refused to answer."
    }
   ],
   "part": {
    "num": 8,
    "en": "Nouns and Verbs",
    "ar": "الأسماء والأفعال"
   },
   "titleArHtml": "المصدر المؤول مقابل الاسم الفعلي",
   "slug": "u29.html"
  },
  {
   "id": "b1-30",
   "num": 30,
   "title": {
    "en": "Articles: Advanced",
    "ar": "أدوات التعريف: المستوى المتقدم"
   },
   "rule": {
    "en": "Use [[the]] when both speaker and listener know which one: the door, the report you sent. No article for general plurals and uncountables: books are useful, water is life. Use [[a]] for one of many and for jobs: she is a doctor.",
    "ar": "{{the}} لما الطرفين عارفين أي واحد بالظبط: the door. ومن غير أداة للجمع العام وغير المعدود: books are useful. و{{a}} لواحد من كتير وللمهن: she is a doctor."
   },
   "why": "لو الكلام عام مش محدد، مفيش أداة. ولو محدد ومعروف، {{the}}.",
   "whyEn": "General statements take no article; a specific, known thing takes the.",
   "mistake": {
    "bad": "The books are useful and she is doctor.",
    "good": "Books are useful and she is a doctor.",
    "ar": "الجمع العام من غير {{the}}، والمهنة بتاخد {{a}}.",
    "en": "General plurals take no the, and jobs take a."
   },
   "table": {
    "title": "When to use which",
    "titleAr": "إمتى تستخدم أنهي",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Article",
     "bAr": "الأداة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "known, specific",
      "the",
      "the report you sent"
     ],
     [
      "general plural or uncountable",
      "no article",
      "books are useful"
     ],
     [
      "one of many, jobs",
      "a / an",
      "she is a doctor"
     ]
    ]
   },
   "examples": [
    {
     "en": "The report you sent was clear.",
     "ar": "التقرير اللي بعتّه كان واضح.",
     "target": "The report"
    },
    {
     "en": "Books are useful for learning.",
     "ar": "الكتب مفيدة للتعلم.",
     "target": "Books"
    },
    {
     "en": "She is a doctor.",
     "ar": "هي دكتورة.",
     "target": "a doctor"
    },
    {
     "en": "The sun rises in the east.",
     "ar": "الشمس بتطلع من الشرق.",
     "target": "The sun"
    },
    {
     "en": "Water is life.",
     "ar": "الميه هي الحياة.",
     "target": "Water"
    },
    {
     "en": "I need a pen, any pen.",
     "ar": "محتاج قلم، أي قلم.",
     "target": "a pen"
    }
   ],
   "choose": [
    {
     "q": "___ report you sent was clear.",
     "opts": [
      "The",
      "A",
      "-"
     ],
     "a": "The",
     "why": {
      "A": "{{a}} لواحد من كتير مش معروف.",
      "-": "التقرير محدد ومعروف."
     },
     "whyEn": {
      "A": "A is for one of many, not a known one.",
      "-": "The report is specific and known."
     }
    },
    {
     "q": "___ are useful for learning.",
     "opts": [
      "-",
      "The",
      "A"
     ],
     "a": "-",
     "why": {
      "The": "{{the books}} بتتكلم عن كتب معينة.",
      "A": "{{a books}} غلط مع الجمع."
     },
     "whyEn": {
      "The": "The books would mean specific books.",
      "A": "A books is not correct with a plural."
     }
    },
    {
     "q": "She is ___ doctor.",
     "opts": [
      "a",
      "the",
      "-"
     ],
     "a": "a",
     "why": {
      "the": "{{the doctor}} محددة.",
      "-": "المهن بتاخد {{a}}."
     },
     "whyEn": {
      "the": "The doctor would be a specific one.",
      "-": "Jobs take a."
     }
    },
    {
     "q": "___ sun rises in the east.",
     "opts": [
      "The",
      "A",
      "-"
     ],
     "a": "The",
     "why": {
      "A": "{{a sun}} غلط.",
      "-": "{{Sun}} لوحدها مش صح هنا."
     },
     "whyEn": {
      "A": "A sun is not used.",
      "-": "Sun alone is not correct here."
     }
    }
   ],
   "complete": [
    {
     "q": "___ report you sent was clear.",
     "accept": [
      "the"
     ],
     "hint": "معروف",
     "hintEn": "known",
     "why": "{{the}} للتقرير المعروف.",
     "whyEn": "The for the known report."
    },
    {
     "q": "She is ___ doctor.",
     "accept": [
      "a"
     ],
     "hint": "مهنة",
     "hintEn": "a job",
     "why": "المهن بتاخد {{a}}.",
     "whyEn": "Jobs take a."
    },
    {
     "q": "___ sun rises in the east.",
     "accept": [
      "the"
     ],
     "hint": "وحيد",
     "hintEn": "unique",
     "why": "{{the sun}} وحيدة.",
     "whyEn": "The sun is unique."
    },
    {
     "q": "___ is life.",
     "accept": [
      "water"
     ],
     "hint": "عام",
     "hintEn": "general",
     "why": "{{water}} عامة من غير أداة.",
     "whyEn": "Water is general, with no article."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences with the and two with no article.",
     "ar": "اكتب جملتين بـthe وجملتين من غير أداة.",
     "model": "The lesson today was short. The teacher was clear. Books help you learn. Water is important."
    }
   ],
   "part": {
    "num": 8,
    "en": "Nouns and Verbs",
    "ar": "الأسماء والأفعال"
   },
   "titleArHtml": "أدوات التعريف: المستوى المتقدم",
   "slug": "u30.html"
  },
  {
   "id": "b1-31",
   "num": 31,
   "title": {
    "en": "Compound Nouns and Noun Phrases",
    "ar": "الأسماء المركبة والعبارات الاسمية"
   },
   "rule": {
    "en": "A compound noun joins two words into one idea: a bank account, a phone number, a swimming pool. The first word describes the second, and the plural goes on the second word: two bank accounts.",
    "ar": "الاسم المركب بيجمع كلمتين في فكرة واحدة: a bank account, a phone number. والكلمة الأولى بتوصف التانية، والجمع على الكلمة التانية: two bank accounts."
   },
   "why": "الجمع بيتحط على الكلمة الأخيرة، والكلمة الأولى بتفضل مفردة.",
   "whyEn": "The plural goes on the last word, and the first word stays singular.",
   "mistake": {
    "bad": "two banks accounts and a swimming pools",
    "good": "two bank accounts and a swimming pool",
    "ar": "الكلمة الأولى بتفضل مفردة والجمع على الأخيرة.",
    "en": "The first word stays singular and the plural goes on the last word."
   },
   "table": {
    "title": "How they are built",
    "titleAr": "بتتبني إزاي",
    "head": {
     "a": "Pattern",
     "aAr": "الشكل",
     "b": "Plural",
     "bAr": "الجمع",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "noun + noun",
      "plural on the second",
      "bank accounts"
     ],
     [
      "-ing + noun",
      "describing the use",
      "swimming pool"
     ],
     [
      "noun + noun",
      "one idea",
      "phone number"
     ]
    ]
   },
   "examples": [
    {
     "en": "I opened a bank account.",
     "ar": "فتحت حساب بنك.",
     "target": "bank account"
    },
    {
     "en": "Can I have your phone number?",
     "ar": "ممكن رقم تليفونك؟",
     "target": "phone number"
    },
    {
     "en": "The swimming pool is closed.",
     "ar": "حمام السباحة مقفول.",
     "target": "swimming pool"
    },
    {
     "en": "We need two bank accounts.",
     "ar": "محتاجين حسابين بنك.",
     "target": "bank accounts"
    },
    {
     "en": "This is my email address.",
     "ar": "ده عنوان إيميلي.",
     "target": "email address"
    },
    {
     "en": "The bus stop is near here.",
     "ar": "موقف الأتوبيس قريب من هنا.",
     "target": "bus stop"
    }
   ],
   "choose": [
    {
     "q": "We need two ___ .",
     "opts": [
      "bank accounts",
      "banks accounts",
      "bank account"
     ],
     "a": "bank accounts",
     "why": {
      "banks accounts": "الكلمة الأولى بتفضل مفردة.",
      "bank account": "{{two}} محتاجة جمع."
     },
     "whyEn": {
      "banks accounts": "The first word stays singular.",
      "bank account": "Two needs a plural."
     }
    },
    {
     "q": "The ___ is closed today.",
     "opts": [
      "swimming pool",
      "swim pool",
      "swimming pools"
     ],
     "a": "swimming pool",
     "why": {
      "swim pool": "الشكل المعتاد {{swimming pool}}.",
      "swimming pools": "{{the}} + مفرد هنا."
     },
     "whyEn": {
      "swim pool": "The usual form is swimming pool.",
      "swimming pools": "The subject here is singular."
     }
    },
    {
     "q": "Can I have your ___ ?",
     "opts": [
      "phone number",
      "phone numbers",
      "number phone"
     ],
     "a": "phone number",
     "why": {
      "phone numbers": "المطلوب رقم واحد.",
      "number phone": "الترتيب غلط."
     },
     "whyEn": {
      "phone numbers": "You want one number.",
      "number phone": "The order is wrong."
     }
    },
    {
     "q": "This is my ___ .",
     "opts": [
      "email address",
      "address email",
      "emails address"
     ],
     "a": "email address",
     "why": {
      "address email": "الترتيب غلط.",
      "emails address": "الكلمة الأولى مفردة."
     },
     "whyEn": {
      "address email": "The order is wrong.",
      "emails address": "The first word stays singular."
     }
    }
   ],
   "complete": [
    {
     "q": "We need two bank ___ .",
     "accept": [
      "accounts"
     ],
     "hint": "جمع",
     "hintEn": "plural",
     "why": "الجمع على الكلمة التانية.",
     "whyEn": "The plural goes on the second word."
    },
    {
     "q": "The ___ pool is closed.",
     "accept": [
      "swimming"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{swimming pool}}.",
     "whyEn": "Swimming pool."
    },
    {
     "q": "Can I have your phone ___ ?",
     "accept": [
      "number"
     ],
     "hint": "number",
     "hintEn": "number",
     "why": "{{phone number}}.",
     "whyEn": "Phone number."
    },
    {
     "q": "The ___ stop is near here.",
     "accept": [
      "bus"
     ],
     "hint": "bus",
     "hintEn": "bus",
     "why": "{{bus stop}}.",
     "whyEn": "Bus stop."
    }
   ],
   "produce": [
    {
     "prompt": "Name four compound nouns you use every week.",
     "ar": "اذكر أربع أسماء مركبة بتستخدمها كل أسبوع.",
     "model": "phone number, bank account, bus stop, email address"
    },
    {
     "prompt": "Write a sentence with a compound noun in the plural.",
     "ar": "اكتب جملة فيها اسم مركب في الجمع.",
     "model": "There are three bus stops on this street."
    }
   ],
   "part": {
    "num": 8,
    "en": "Nouns and Verbs",
    "ar": "الأسماء والأفعال"
   },
   "titleArHtml": "الأسماء المركبة والعبارات الاسمية",
   "slug": "u31.html"
  },
  {
   "id": "b1-32",
   "num": 32,
   "title": {
    "en": "Phrasal Verbs: Transitive and Inseparable",
    "ar": "الأفعال المركبة: المتعدي وغير القابل للفصل"
   },
   "rule": {
    "en": "Some phrasal verbs cannot be separated: look after the baby, not look the baby after. Others must keep their object after the particle when the object is long: run into an old friend.",
    "ar": "فيه أفعال مركبة ما بتتقسمش: {{look after the baby}}. وفيه أفعال لازم المفعول ييجي بعد الحرف: {{run into an old friend}}."
   },
   "why": "الفعل المركب المتعدي غير القابل للفصل بيفضل كتلة واحدة، والمفعول بييجي بعده.",
   "whyEn": "An inseparable phrasal verb stays as one block, and the object follows it.",
   "mistake": {
    "bad": "She looks the baby after.",
    "good": "She looks after the baby.",
    "ar": "{{look after}} ما بتتقسمش.",
    "en": "Look after cannot be separated."
   },
   "table": {
    "title": "Inseparable ones",
    "titleAr": "أفعال غير قابلة للفصل",
    "head": {
     "a": "Phrasal verb",
     "aAr": "الفعل المركب",
     "b": "Meaning",
     "bAr": "المعنى",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "look after",
      "take care of",
      "She looks after the baby."
     ],
     [
      "run into",
      "meet by chance",
      "I ran into an old friend."
     ],
     [
      "get on with",
      "have a good relationship",
      "I get on with my boss."
     ]
    ]
   },
   "examples": [
    {
     "en": "She looks after the baby.",
     "ar": "هي بتراعي البيبي.",
     "target": "looks after"
    },
    {
     "en": "I ran into an old friend yesterday.",
     "ar": "قابلت صاحب قديم بالصدفة امبارح.",
     "target": "ran into"
    },
    {
     "en": "I get on well with my boss.",
     "ar": "علاقتي بمديري كويسة.",
     "target": "get on with"
    },
    {
     "en": "We are looking forward to the holiday.",
     "ar": "إحنا متشوقين للأجازة.",
     "target": "looking forward to"
    },
    {
     "en": "He takes after his father.",
     "ar": "هو بيشبه أبوه.",
     "target": "takes after"
    },
    {
     "en": "Don't give up on your plan.",
     "ar": "ما تستسلمش لخطتك.",
     "target": "give up on"
    }
   ],
   "choose": [
    {
     "q": "She looks ___ the baby.",
     "opts": [
      "after",
      "the baby after",
      "after the baby up"
     ],
     "a": "after",
     "why": {
      "the baby after": "{{look after}} ما بتتقسمش.",
      "after the baby up": "زيادة كلمة مش موجودة."
     },
     "whyEn": {
      "the baby after": "Look after cannot be separated.",
      "after the baby up": "That adds a word that is not there."
     }
    },
    {
     "q": "I ran ___ an old friend.",
     "opts": [
      "into",
      "after",
      "up"
     ],
     "a": "into",
     "why": {
      "after": "{{run after}} معناها يجري ورا.",
      "up": "{{run up}} معناها يرفع."
     },
     "whyEn": {
      "after": "Run after means to chase.",
      "up": "Run up means to raise."
     }
    },
    {
     "q": "I get on well ___ my boss.",
     "opts": [
      "with",
      "to",
      "for"
     ],
     "a": "with",
     "why": {
      "to": "{{get on to}} معناها حاجة تانية.",
      "for": "{{get on for}} مش الشكل."
     },
     "whyEn": {
      "to": "Get on to means something else.",
      "for": "Get on for is not the form."
     }
    },
    {
     "q": "He takes ___ his father.",
     "opts": [
      "after",
      "into",
      "off"
     ],
     "a": "after",
     "why": {
      "into": "{{take into}} معناها ياخد جوه.",
      "off": "{{take off}} معناها يقلع."
     },
     "whyEn": {
      "into": "Take into means to bring inside.",
      "off": "Take off means to remove."
     }
    }
   ],
   "complete": [
    {
     "q": "She looks ___ the baby.",
     "accept": [
      "after"
     ],
     "hint": "after",
     "hintEn": "after",
     "why": "{{look after}}.",
     "whyEn": "Look after."
    },
    {
     "q": "I ran ___ an old friend.",
     "accept": [
      "into"
     ],
     "hint": "into",
     "hintEn": "into",
     "why": "{{run into}}.",
     "whyEn": "Run into."
    },
    {
     "q": "I get on well ___ my boss.",
     "accept": [
      "with"
     ],
     "hint": "with",
     "hintEn": "with",
     "why": "{{get on with}}.",
     "whyEn": "Get on with."
    },
    {
     "q": "He takes ___ his father.",
     "accept": [
      "after"
     ],
     "hint": "after",
     "hintEn": "after",
     "why": "{{take after}}.",
     "whyEn": "Take after."
    }
   ],
   "produce": [
    {
     "prompt": "Describe a person you get on with and why.",
     "ar": "اوصف شخص علاقتك بيه كويسة وليه.",
     "model": "I get on well with my colleague because he is calm and organised."
    },
    {
     "prompt": "Write about someone you ran into recently.",
     "ar": "اكتب عن حد قابلته بالصدفة قريب.",
     "model": "I ran into an old school friend at the airport last week."
    }
   ],
   "part": {
    "num": 8,
    "en": "Nouns and Verbs",
    "ar": "الأسماء والأفعال"
   },
   "titleArHtml": "الأفعال المركبة: المتعدي وغير القابل للفصل",
   "slug": "u32.html"
  },
  {
   "id": "b1-r8",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 8",
    "ar": "مراجعة الباب الثامن"
   },
   "summary": [
    {
     "en": "some verbs take -ing, some take to, and a few change meaning.",
     "ar": "فيه أفعال بتاخد -ing، وأفعال بتاخد to، وشوية معناها بيتغير."
    },
    {
     "en": "the for known things, a for one of many and jobs, no article for general plurals.",
     "ar": "the للمعروف، a لواحد من كتير وللمهن، ومن غير أداة للجمع العام."
    },
    {
     "en": "in compound nouns the plural goes on the last word.",
     "ar": "في الأسماء المركبة الجمع على الكلمة الأخيرة."
    },
    {
     "en": "inseparable phrasal verbs keep the object after the particle.",
     "ar": "الأفعال المركبة غير القابلة للفصل مفعولها بييجي بعد الحرف."
    }
   ],
   "mistake": {
    "bad": "I suggest to go, she is doctor and she looks the baby after.",
    "good": "I suggest going, she is a doctor and she looks after the baby.",
    "ar": "{{suggest}} + {{-ing}}، والمهنة بـ{{a}}، و{{look after}} ما بتتقسمش.",
    "en": "Suggest takes -ing, jobs take a, and look after cannot be separated."
   },
   "examples": [
    {
     "en": "I suggest taking the early train.",
     "ar": "أقترح ناخد القطر البدري.",
     "target": "suggest taking"
    },
    {
     "en": "She decided to change her job.",
     "ar": "قررت تغيّر شغلها.",
     "target": "decided to"
    },
    {
     "en": "She is a doctor.",
     "ar": "هي دكتورة.",
     "target": "a doctor"
    },
    {
     "en": "Books are useful.",
     "ar": "الكتب مفيدة.",
     "target": "Books"
    },
    {
     "en": "We need two bank accounts.",
     "ar": "محتاجين حسابين بنك.",
     "target": "bank accounts"
    },
    {
     "en": "She looks after the baby.",
     "ar": "هي بتراعي البيبي.",
     "target": "looks after"
    }
   ],
   "choose": [
    {
     "q": "I suggest ___ the early train.",
     "opts": [
      "taking",
      "to take",
      "take"
     ],
     "a": "taking",
     "why": {
      "to take": "{{suggest}} + {{-ing}}.",
      "take": "{{suggest}} + {{-ing}}."
     },
     "whyEn": {
      "to take": "Suggest takes -ing.",
      "take": "Suggest takes -ing."
     }
    },
    {
     "q": "She is ___ doctor.",
     "opts": [
      "a",
      "the",
      "-"
     ],
     "a": "a",
     "why": {
      "the": "محددة.",
      "-": "المهن بتاخد {{a}}."
     },
     "whyEn": {
      "the": "That would be specific.",
      "-": "Jobs take a."
     }
    },
    {
     "q": "We need two ___ .",
     "opts": [
      "bank accounts",
      "banks accounts",
      "bank account"
     ],
     "a": "bank accounts",
     "why": {
      "banks accounts": "الأولى مفردة.",
      "bank account": "{{two}} + جمع."
     },
     "whyEn": {
      "banks accounts": "The first stays singular.",
      "bank account": "Two needs a plural."
     }
    },
    {
     "q": "She looks ___ the baby.",
     "opts": [
      "after",
      "the baby after",
      "up"
     ],
     "a": "after",
     "why": {
      "the baby after": "ما بتتقسمش.",
      "up": "{{look up}} معناها يدور في قاموس."
     },
     "whyEn": {
      "the baby after": "It cannot be separated.",
      "up": "Look up means to search."
     }
    }
   ],
   "complete": [
    {
     "q": "I suggest ___ the early train.",
     "accept": [
      "taking"
     ],
     "hint": "ing",
     "hintEn": "-ing",
     "why": "{{suggest taking}}.",
     "whyEn": "Suggest taking."
    },
    {
     "q": "She is ___ doctor.",
     "accept": [
      "a"
     ],
     "hint": "مهنة",
     "hintEn": "a job",
     "why": "{{a doctor}}.",
     "whyEn": "A doctor."
    },
    {
     "q": "She looks ___ the baby.",
     "accept": [
      "after"
     ],
     "hint": "after",
     "hintEn": "after",
     "why": "{{look after}}.",
     "whyEn": "Look after."
    },
    {
     "q": "We need two bank ___ .",
     "accept": [
      "accounts"
     ],
     "hint": "جمع",
     "hintEn": "plural",
     "why": "{{accounts}}.",
     "whyEn": "Accounts."
    }
   ],
   "produce": [
    {
     "prompt": "Write a short paragraph about your week using one -ing verb, one to verb, one compound noun and one phrasal verb.",
     "ar": "اكتب فقرة قصيرة عن أسبوعك فيها فعل بـ-ing وفعل بـto واسم مركب وفعل مركب.",
     "model": "I enjoy working from home. I decided to start earlier each day. I checked my email address and looked after my brother's shop on Friday."
    }
   ],
   "part": {
    "num": 8,
    "en": "Nouns and Verbs",
    "ar": "الأسماء والأفعال"
   },
   "titleArHtml": "مراجعة الباب الثامن",
   "slug": "r8.html"
  }
 ]
};
