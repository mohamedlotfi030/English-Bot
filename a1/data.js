/* Consistency English · A1 interactive edition — all unit content. */
const BOOK = {
 "meta": {
  "brand": "Consistency English",
  "level": "A1",
  "site": "mohamedlotfi030.github.io/English-Bot"
 },
 "parts": [
  {
   "num": 1,
   "en": "Sentence Basics and Pronouns",
   "ar": "أساسيات الجملة والضمائر"
  },
  {
   "num": 2,
   "en": "Nouns and Articles",
   "ar": "الأسماء والأدوات"
  },
  {
   "num": 3,
   "en": "Possession and Existence",
   "ar": "الملكية والوجود"
  },
  {
   "num": 4,
   "en": "The Present",
   "ar": "الزمن الحاضر"
  },
  {
   "num": 5,
   "en": "Imperatives and the Past",
   "ar": "الأمر والزمن الماضي"
  },
  {
   "num": 6,
   "en": "Modals and the Future",
   "ar": "الأفعال الناقصة والمستقبل"
  },
  {
   "num": 7,
   "en": "Prepositions, Adjectives, Adverbs",
   "ar": "حروف الجر والصفات والظروف"
  },
  {
   "num": 8,
   "en": "Questions, Linking and Time",
   "ar": "السؤال والربط والزمن"
  }
 ],
 "units": [
  {
   "id": "a1-01",
   "num": 1,
   "title": {
    "en": "The Sentence",
    "ar": "الجملة: الفاعل والفعل والمفعول"
   },
   "rule": {
    "en": "Every English sentence needs a subject and a verb, and the subject comes first: [[I]] [[work]]. After the verb you can add an object or a place: I read [[books]]. The order never changes: subject, verb, rest.",
    "ar": "كل جملة إنجليزية لازم يكون فيها فاعل وفعل، والفاعل بييجي الأول: {{I}} {{work}}. وبعد الفعل ممكن تحط مفعول أو مكان: I read {{books}}. الترتيب ما بيتغيرش: فاعل، وبعده فعل، وبعده باقي الجملة."
   },
   "why": "العربي بيقبل جملة من غير فاعل ظاهر زي «بيشتغل في القاهرة»، والإنجليزي لأ. لازم الفاعل يبان: {{He works in Cairo}}. من غيره الجملة ناقصة.",
   "whyEn": "Arabic can drop the subject because the verb carries the person. English cannot: the subject has to be there, even when everybody knows who it is.",
   "mistake": {
    "bad": "Works in Cairo.",
    "good": "He works in Cairo.",
    "ar": "الإنجليزي ما بيعرفش جملة من غير فاعل. لو الفاعل واضح من الكلام اللي قبله، برضه لازم تحطه: {{He}} أو {{She}} أو {{It}}.",
    "en": "English cannot drop the subject. Even when the person is obvious, say he, she or it."
   },
   "table": {
    "title": "Who does what",
    "titleAr": "مين بيعمل إيه؟",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Verb",
     "bAr": "الفعل",
     "c": "Rest",
     "cAr": "باقي الجملة"
    },
    "rows": [
     [
      "I",
      "work",
      "in a bank."
     ],
     [
      "She",
      "drinks",
      "coffee every morning."
     ],
     [
      "They",
      "bought",
      "a new car."
     ]
    ]
   },
   "examples": [
    {
     "en": "I work in a bank.",
     "ar": "أنا بشتغل في بنك.",
     "target": "work"
    },
    {
     "en": "She drinks coffee every morning.",
     "ar": "هي بتشرب قهوة كل صباح.",
     "target": "drinks"
    },
    {
     "en": "They bought a new car.",
     "ar": "هم اشتروا عربية جديدة.",
     "target": "bought"
    },
    {
     "en": "We live in Cairo.",
     "ar": "إحنا ساكنين في القاهرة.",
     "target": "live"
    },
    {
     "en": "He plays football on Friday.",
     "ar": "هو بيلعب كورة يوم الجمعة.",
     "target": "plays"
    },
    {
     "en": "My sister studies medicine.",
     "ar": "أختي بتدرس طب.",
     "target": "studies"
    }
   ],
   "choose": [
    {
     "q": "___ works in a hospital.",
     "opts": [
      "He",
      "Him",
      "Works"
     ],
     "a": "He",
     "why": {
      "Him": "{{Him}} ضمير مفعول، ما ينفعش يبقى فاعل في أول الجملة. الفاعل {{He}}.",
      "Works": "{{Works}} فعل، والفراغ اللي قبل الفعل محتاج فاعل."
     },
     "whyEn": {
      "Him": "Him is an object pronoun; it cannot be the subject. Use He.",
      "Works": "Works is the verb. The gap before it needs a subject."
     }
    },
    {
     "q": "My brother ___ in Cairo.",
     "opts": [
      "lives",
      "live",
      "living"
     ],
     "a": "lives",
     "why": {
      "live": "{{my brother}} = {{he}}، والفعل مع {{he}} بياخد {{s}}: {{lives}}.",
      "living": "{{living}} شكل الـ-ing، وده ما ينفعش فعل أساسي لوحده هنا."
     },
     "whyEn": {
      "live": "My brother is he, and he takes -s on the verb: lives.",
      "living": "The -ing form cannot be the main verb on its own here."
     }
    },
    {
     "q": "We ___ coffee every morning.",
     "opts": [
      "drink",
      "drinks",
      "drinking"
     ],
     "a": "drink",
     "why": {
      "drinks": "{{drinks}} بتيجي مع {{he}} أو {{she}}، لكن {{we}} بتاخد الفعل من غير {{s}}.",
      "drinking": "{{drinking}} محتاجة {{are}} قبلها، ومفيش {{are}} في الجملة."
     },
     "whyEn": {
      "drinks": "drinks is for he or she. We takes the verb with no -s.",
      "drinking": "drinking needs are before it, and there is no are here."
     }
    },
    {
     "q": "She bought ___.",
     "opts": [
      "a new car",
      "new car a",
      "car a new"
     ],
     "a": "a new car",
     "why": {
      "new car a": "الترتيب في الإنجليزي: أداة، وبعدها صفة، وبعدها الاسم: {{a new car}}.",
      "car a new": "الأداة {{a}} بتيجي قبل الصفة والاسم، مش في الآخر."
     },
     "whyEn": {
      "new car a": "English order is article, then adjective, then noun: a new car.",
      "car a new": "The article a comes before the adjective and the noun, not after them."
     }
    }
   ],
   "complete": [
    {
     "q": "My father ___ in a hospital.",
     "accept": [
      "works"
     ],
     "hint": "الفاعل he",
     "hintEn": "the subject is he",
     "why": "{{my father}} = {{he}}، فالفعل بياخد {{s}}.",
     "whyEn": "My father is he, so the verb takes -s."
    },
    {
     "q": "They ___ football every Friday.",
     "accept": [
      "play"
     ],
     "hint": "الفاعل they",
     "hintEn": "the subject is they",
     "why": "مع {{they}} الفعل بييجي من غير {{s}}.",
     "whyEn": "With they the verb has no -s."
    },
    {
     "q": "We ___ in Cairo.",
     "accept": [
      "live"
     ],
     "hint": "الفاعل we",
     "hintEn": "the subject is we",
     "why": "مع {{we}} الفعل من غير {{s}}.",
     "whyEn": "With we the verb has no -s."
    },
    {
     "q": "She ___ English every day.",
     "accept": [
      "studies",
      "learns"
     ],
     "hint": "الفاعل she",
     "hintEn": "the subject is she",
     "why": "مع {{she}} الفعل بياخد {{s}}، و{{study}} بتبقى {{studies}}.",
     "whyEn": "With she the verb takes -s, and study becomes studies."
    }
   ],
   "produce": [
    {
     "prompt": "Write one sentence about your work or your study.",
     "ar": "اكتب جملة واحدة عن شغلك أو دراستك، فاعل وبعده فعل.",
     "model": "I study engineering in Cairo."
    },
    {
     "prompt": "Write one sentence about someone in your family.",
     "ar": "اكتب جملة عن حد في عيلتك، وخلي الفاعل ظاهر.",
     "model": "My brother works in a bank."
    },
    {
     "prompt": "Write one sentence with a place at the end.",
     "ar": "اكتب جملة تنتهي بمكان.",
     "model": "We meet at the club every Friday."
    }
   ],
   "part": {
    "num": 1,
    "en": "Sentence Basics and Pronouns",
    "ar": "أساسيات الجملة والضمائر"
   },
   "titleArHtml": "الجملة: الفاعل والفعل والمفعول",
   "slug": "u01.html"
  },
  {
   "id": "a1-02",
   "num": 2,
   "title": {
    "en": "Subject and Object Pronouns",
    "ar": "ضمائر الفاعل والمفعول"
   },
   "rule": {
    "en": "Subject pronouns go before the verb: [[I]], [[you]], [[he]], [[she]], [[it]], [[we]], [[they]]. Object pronouns go after a verb or a preposition: [[me]], [[you]], [[him]], [[her]], [[it]], [[us]], [[them]].",
    "ar": "ضمائر الفاعل بتيجي قبل الفعل: {{I}} {{you}} {{he}} {{she}} {{it}} {{we}} {{they}}. وضمائر المفعول بتيجي بعد الفعل أو بعد حرف الجر: {{me}} {{you}} {{him}} {{her}} {{it}} {{us}} {{them}}."
   },
   "why": "العربي بيستخدم «هو» في الحالتين، والإنجليزي بيفرّق بينهم: {{He}} loves {{her}}، ومينفعش {{Him}} loves {{she}}.",
   "whyEn": "Arabic uses one word for both jobs. English keeps two sets, so the pronoun changes when it moves after the verb.",
   "mistake": {
    "bad": "Me and my friend went to the cinema.",
    "good": "My friend and I went to the cinema.",
    "ar": "لما الضمير يبقى فاعل استخدم {{I}} مش {{me}}، والأدب إنك تحط نفسك في الآخر.",
    "en": "As a subject use I, not me, and put yourself last."
   },
   "table": {
    "title": "Subject or object",
    "titleAr": "فاعل ولا مفعول؟",
    "head": {
     "a": "Subject",
     "aAr": "فاعل",
     "b": "Object",
     "bAr": "مفعول",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "I",
      "me",
      "She called me."
     ],
     [
      "he",
      "him",
      "I saw him."
     ],
     [
      "they",
      "them",
      "We met them."
     ]
    ]
   },
   "examples": [
    {
     "en": "She called me yesterday.",
     "ar": "هي كلمتني امبارح.",
     "target": "me"
    },
    {
     "en": "I saw him at the station.",
     "ar": "شوفته في المحطة.",
     "target": "him"
    },
    {
     "en": "We met them in Cairo.",
     "ar": "قابلناهم في القاهرة.",
     "target": "them"
    },
    {
     "en": "He works with us.",
     "ar": "هو بيشتغل معانا.",
     "target": "us"
    },
    {
     "en": "They invited her to the party.",
     "ar": "هم عزمونها على الحفلة.",
     "target": "her"
    },
    {
     "en": "This gift is for you.",
     "ar": "الهدية دي ليك.",
     "target": "you"
    }
   ],
   "choose": [
    {
     "q": "___ called me yesterday.",
     "opts": [
      "She",
      "Her",
      "Hers"
     ],
     "a": "She",
     "why": {
      "Her": "{{Her}} ضمير مفعول. قبل الفعل لازم ضمير فاعل: {{She}}.",
      "Hers": "{{Hers}} معناها «بتاعها»، ودي ملكية مش فاعل."
     },
     "whyEn": {
      "Her": "Her is an object pronoun. Before the verb you need the subject form: She.",
      "Hers": "Hers shows possession, not the person doing the action."
     }
    },
    {
     "q": "I saw ___ at the station.",
     "opts": [
      "he",
      "him",
      "his"
     ],
     "a": "him",
     "why": {
      "he": "بعد الفعل {{saw}} بنستخدم ضمير مفعول: {{him}} مش {{he}}.",
      "his": "{{his}} معناها «بتاعه»، والجملة محتاجة مفعول مش ملكية."
     },
     "whyEn": {
      "he": "After the verb saw you need the object form: him.",
      "his": "His shows possession; the sentence needs an object."
     }
    },
    {
     "q": "This gift is for ___.",
     "opts": [
      "I",
      "me",
      "my"
     ],
     "a": "me",
     "why": {
      "I": "بعد حرف الجر {{for}} بنستخدم ضمير مفعول: {{me}}.",
      "my": "{{my}} بتيجي قبل اسم: {{my book}}، مش لوحدها بعد حرف جر."
     },
     "whyEn": {
      "I": "After the preposition for you need the object form: me.",
      "my": "My goes before a noun (my book), not alone after a preposition."
     }
    },
    {
     "q": "___ and I are friends.",
     "opts": [
      "He",
      "Him",
      "His"
     ],
     "a": "He",
     "why": {
      "Him": "الضمير هنا فاعل للفعل {{are}}، فلازم {{He}} مش {{Him}}.",
      "His": "{{His}} ملكية، والجملة محتاجة فاعل."
     },
     "whyEn": {
      "Him": "The pronoun is the subject of are, so it must be He.",
      "His": "His is possessive; this sentence needs a subject."
     }
    }
   ],
   "complete": [
    {
     "q": "She called ___ yesterday.",
     "accept": [
      "me"
     ],
     "hint": "بعد الفعل",
     "hintEn": "after the verb",
     "why": "بعد الفعل بنستخدم ضمير مفعول: {{me}}.",
     "whyEn": "After a verb we use the object form: me."
    },
    {
     "q": "I saw ___ at the station.",
     "accept": [
      "him"
     ],
     "hint": "الفاعل he",
     "hintEn": "the subject is he",
     "why": "{{he}} في حالة المفعول بتبقى {{him}}.",
     "whyEn": "He becomes him as an object."
    },
    {
     "q": "We met ___ in Cairo.",
     "accept": [
      "them"
     ],
     "hint": "الفاعل they",
     "hintEn": "the subject is they",
     "why": "{{they}} في حالة المفعول بتبقى {{them}}.",
     "whyEn": "They becomes them as an object."
    },
    {
     "q": "They invited ___ to the party.",
     "accept": [
      "her"
     ],
     "hint": "الفاعل she",
     "hintEn": "the subject is she",
     "why": "{{she}} في حالة المفعول بتبقى {{her}}.",
     "whyEn": "She becomes her as an object."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with him.",
     "ar": "اكتب جملة فيها him بعد الفعل.",
     "model": "I met him at the club."
    },
    {
     "prompt": "Write a sentence with them.",
     "ar": "اكتب جملة فيها them.",
     "model": "We visited them last week."
    },
    {
     "prompt": "Write a sentence that starts with She and uses me.",
     "ar": "ابدأ بـ She وحط me في الجملة.",
     "model": "She told me the news."
    }
   ],
   "part": {
    "num": 1,
    "en": "Sentence Basics and Pronouns",
    "ar": "أساسيات الجملة والضمائر"
   },
   "titleArHtml": "ضمائر الفاعل والمفعول",
   "slug": "u02.html"
  },
  {
   "id": "a1-03",
   "num": 3,
   "title": {
    "en": "The Verb \"to be\"",
    "ar": "فعل الكينونة"
   },
   "rule": {
    "en": "The verb be has three forms in the present: [[am]] with I, [[is]] with he, she, it, and [[are]] with we, you, they.",
    "ar": "لفعل {{be}} ثلاث صور في المضارع: {{am}} مع {{I}}، و{{is}} مع {{he, she, it}}، و{{are}} مع {{we, you, they}}."
   },
   "why": "العربي يقول «أنا طالب» من غير فعل، لكن الإنجليزي محتاج {{be}} يربط الاسم بالصفة أو المكان، فمن غيره الجملة تبقى ناقصة.",
   "whyEn": "Arabic says \"I am a student\" with no verb at all. English needs be to join the person to the description or the place; without it the sentence is incomplete.",
   "mistake": {
    "bad": "I am have 25 years.",
    "good": "I am 25 years old.",
    "ar": "العمر بيقول {{am}} + الرقم على طول، من غير {{have}}. ولو قلت {{have}} يبقى المعنى إنك «تملك» ٢٥ سنة.",
    "en": "For age you say am + the number: I am 25 years old. Add have and the sentence means you own the 25 years."
   },
   "table": {
    "title": "Who takes what",
    "titleAr": "مين ياخد إيه؟",
    "head": {
     "a": "Subject",
     "aAr": "ضمير الفاعل",
     "b": "be",
     "bAr": "الفعل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "I",
      "am",
      "I am from Cairo."
     ],
     [
      "He / She / It",
      "is",
      "She is a doctor."
     ],
     [
      "We / You / They",
      "are",
      "They are students."
     ]
    ]
   },
   "examples": [
    {
     "en": "I am a student.",
     "ar": "أنا طالب.",
     "target": "am"
    },
    {
     "en": "She is my sister.",
     "ar": "هي أختي.",
     "target": "is"
    },
    {
     "en": "They are in Cairo.",
     "ar": "هم في القاهرة.",
     "target": "are"
    },
    {
     "en": "We are ready.",
     "ar": "نحن مستعدون.",
     "target": "are"
    },
    {
     "en": "It is very hot today.",
     "ar": "الجو حار جدًا النهاردة.",
     "target": "is"
    },
    {
     "en": "You are a good teacher.",
     "ar": "أنت مدرس جيد.",
     "target": "are"
    }
   ],
   "choose": [
    {
     "q": "My father ___ a doctor.",
     "opts": [
      "am",
      "is",
      "are"
     ],
     "a": "is",
     "why": {
      "am": "{{am}} بتيجي مع {{I}} بس، و{{my father}} مفرد غايب فبياخد {{is}}.",
      "are": "{{are}} بتيجي مع الجمع و{{you}}، و{{my father}} مفرد غايب فبياخد {{is}}."
     },
     "whyEn": {
      "am": "am only goes with I. My father is one other person (he), so it takes is.",
      "are": "are goes with you, we and they. My father is one other person (he), so it takes is."
     }
    },
    {
     "q": "Sara and I ___ students.",
     "opts": [
      "am",
      "is",
      "are"
     ],
     "a": "are",
     "why": {
      "am": "لو كانت {{I}} لوحدها كانت {{am}}، لكن {{Sara and I}} = {{we}} فبتاخد {{are}}.",
      "is": "{{Sara and I}} اتنين، يعني {{we}}، و{{we}} بتاخد {{are}} مش {{is}}."
     },
     "whyEn": {
      "am": "am would be right for I alone, but Sara and I means we, and we takes are.",
      "is": "Sara and I is two people, which means we, and we takes are, not is."
     }
    },
    {
     "q": "The book ___ new.",
     "opts": [
      "am",
      "is",
      "are"
     ],
     "a": "is",
     "why": {
      "am": "{{am}} مع {{I}} بس، و{{the book}} شيء مفرد فبياخد {{is}}.",
      "are": "{{the book}} مفرد مش جمع، فبياخد {{is}}."
     },
     "whyEn": {
      "am": "am only goes with I. The book is a single thing, so it takes is.",
      "are": "The book is one thing, not a plural, so it takes is."
     }
    },
    {
     "q": "Ali and Omar ___ here.",
     "opts": [
      "am",
      "is",
      "are"
     ],
     "a": "are",
     "why": {
      "am": "{{am}} مع {{I}} بس، و{{Ali and Omar}} = {{they}} فبتاخد {{are}}.",
      "is": "{{Ali and Omar}} اتنين = {{they}}، و{{they}} بتاخد {{are}}."
     },
     "whyEn": {
      "am": "am only goes with I. Ali and Omar is two people, so it takes are.",
      "is": "Ali and Omar is two people, which means they, and they takes are."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ from Egypt.",
     "accept": [
      "am",
      "'m",
      "i am"
     ],
     "hint": "الفاعل I",
     "hintEn": "the subject is I",
     "why": "مع {{I}} بنستخدم {{am}}.",
     "whyEn": "With I we use am."
    },
    {
     "q": "You ___ my friend.",
     "accept": [
      "are",
      "'re",
      "you are"
     ],
     "hint": "الفاعل you",
     "hintEn": "the subject is you",
     "why": "مع {{you}} بنستخدم {{are}}.",
     "whyEn": "With you we use are."
    },
    {
     "q": "It ___ cold today.",
     "accept": [
      "is",
      "'s",
      "it is"
     ],
     "hint": "الفاعل it",
     "hintEn": "the subject is it",
     "why": "مع {{it}} بنستخدم {{is}}.",
     "whyEn": "With it we use is."
    },
    {
     "q": "My parents ___ at home.",
     "accept": [
      "are"
     ],
     "hint": "الجمع",
     "hintEn": "the subject is plural",
     "why": "{{my parents}} جمع = {{they}}، فبتاخد {{are}}.",
     "whyEn": "My parents is plural, the same as they, so it takes are."
    }
   ],
   "produce": [
    {
     "prompt": "Write one sentence about yourself. Start with I am...",
     "ar": "اكتب جملة عن نفسك تبدأ بـ I am.",
     "model": "I am a student from Cairo."
    },
    {
     "prompt": "Write one sentence about a friend. Start with He is or She is...",
     "ar": "اكتب جملة عن صاحبك تبدأ بـ He is أو She is.",
     "model": "She is my best friend."
    },
    {
     "prompt": "Write one sentence about two people. Start with They are...",
     "ar": "اكتب جملة عن شخصين تبدأ بـ They are.",
     "model": "They are my brothers."
    }
   ],
   "part": {
    "num": 1,
    "en": "Sentence Basics and Pronouns",
    "ar": "أساسيات الجملة والضمائر"
   },
   "titleArHtml": "فعل الكينونة",
   "slug": "u03.html"
  },
  {
   "id": "a1-04",
   "num": 4,
   "title": {
    "en": "The Verb be: Negative and Questions",
    "ar": "فعل be: النفي والسؤال"
   },
   "rule": {
    "en": "For the negative, put [[not]] after am, is or are: I am not late, she is not here. For a question, put am, is or are before the subject: [[Are]] you ready? [[Is]] she a doctor?",
    "ar": "في النفي بنحط {{not}} بعد am/is/are: I am not late. وفي السؤال بنقدّم am/is/are قبل الفاعل: {{Are}} you ready?"
   },
   "why": "الإنجليزي ما بينفيش الفعل بكلمة واحدة زي «مش»، وبيعمل السؤال بقلب الترتيب: {{be}} الأول وبعده الفاعل.",
   "whyEn": "English cannot negate with one word the way Arabic does. It adds not, and it flips the order to ask.",
   "mistake": {
    "bad": "He not a doctor.",
    "good": "He is not a doctor.",
    "ar": "ما ينفعش {{not}} تيجي لوحدها من غير فعل. لازم {{is}} الأول وبعدها {{not}}.",
    "en": "not cannot stand alone. The verb be has to come first, then not."
   },
   "table": {
    "title": "Positive and negative",
    "titleAr": "مثبت ونفي",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Positive",
     "bAr": "مثبت",
     "c": "Negative",
     "cAr": "نفي"
    },
    "rows": [
     [
      "I",
      "I am ready.",
      "I am not ready."
     ],
     [
      "she",
      "She is here.",
      "She is not here."
     ],
     [
      "they",
      "They are ready.",
      "They are not ready."
     ]
    ]
   },
   "examples": [
    {
     "en": "I am not late.",
     "ar": "أنا مش متأخر.",
     "target": "not"
    },
    {
     "en": "She is not here today.",
     "ar": "هي مش هنا النهاردة.",
     "target": "not"
    },
    {
     "en": "They are not ready.",
     "ar": "هم مش مستعدين.",
     "target": "not"
    },
    {
     "en": "Are you ready?",
     "ar": "انت مستعد؟",
     "target": "Are"
    },
    {
     "en": "Is she a doctor?",
     "ar": "هي دكتورة؟",
     "target": "Is"
    },
    {
     "en": "Are they at home?",
     "ar": "هم في البيت؟",
     "target": "Are"
    }
   ],
   "choose": [
    {
     "q": "He ___ a doctor.",
     "opts": [
      "not",
      "is not",
      "not is"
     ],
     "a": "is not",
     "why": {
      "not": "{{not}} لوحدها ما تنفعش، لازم الفعل {{is}} قبلها.",
      "not is": "الترتيب الصح: {{is}} وبعدها {{not}}، مش العكس."
     },
     "whyEn": {
      "not": "not cannot stand alone; the verb is has to come first.",
      "not is": "The order is is then not, never the other way round."
     }
    },
    {
     "q": "___ you ready?",
     "opts": [
      "Are",
      "Do",
      "Is"
     ],
     "a": "Are",
     "why": {
      "Do": "مع {{be}} ما بنستخدمش {{do}} في السؤال: {{Are}} you ready?",
      "Is": "{{Is}} مع {{he}} أو {{she}}، لكن {{you}} بتاخد {{Are}}."
     },
     "whyEn": {
      "Do": "With be we do not use do in questions: Are you ready?",
      "Is": "Is goes with he or she. You takes Are."
     }
    },
    {
     "q": "They ___ at home.",
     "opts": [
      "are not",
      "not are",
      "no are"
     ],
     "a": "are not",
     "why": {
      "not are": "الترتيب الصح {{are}} وبعدها {{not}}.",
      "no are": "النفي مع {{be}} بيبقى {{not}} مش {{no}}."
     },
     "whyEn": {
      "not are": "The order is are then not.",
      "no are": "With be the negative word is not, not no."
     }
    },
    {
     "q": "___ she your sister?",
     "opts": [
      "Is",
      "Are",
      "Does"
     ],
     "a": "Is",
     "why": {
      "Are": "{{she}} مفرد، فبتاخد {{Is}} مش {{Are}}.",
      "Does": "مع {{be}} السؤال بتبدأ بالفعل {{Is}}، مش بـ{{Does}}."
     },
     "whyEn": {
      "Are": "She is singular, so it takes Is, not Are.",
      "Does": "With be the question starts with Is, not Does."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ late.",
     "accept": [
      "am not",
      "'m not"
     ],
     "hint": "النفي مع I",
     "hintEn": "negative with I",
     "why": "النفي مع {{I}} بيبقى {{am not}}.",
     "whyEn": "The negative with I is am not."
    },
    {
     "q": "___ he a teacher?",
     "accept": [
      "is"
     ],
     "hint": "سؤال",
     "hintEn": "a question",
     "why": "السؤال يبدأ بـ{{is}} مع {{he}}.",
     "whyEn": "A question about he starts with is."
    },
    {
     "q": "They ___ ready.",
     "accept": [
      "are not",
      "aren't"
     ],
     "hint": "النفي مع they",
     "hintEn": "negative with they",
     "why": "النفي مع {{they}} بيبقى {{are not}}.",
     "whyEn": "The negative with they is are not."
    },
    {
     "q": "___ you from Egypt?",
     "accept": [
      "are"
     ],
     "hint": "سؤال",
     "hintEn": "a question",
     "why": "السؤال مع {{you}} يبدأ بـ{{Are}}.",
     "whyEn": "A question with you starts with Are."
    }
   ],
   "produce": [
    {
     "prompt": "Write a question with Are.",
     "ar": "اكتب سؤال يبدأ بـ Are.",
     "model": "Are you a student?"
    },
    {
     "prompt": "Write a negative sentence with is not.",
     "ar": "اكتب جملة نفي فيها is not.",
     "model": "My brother is not at home."
    },
    {
     "prompt": "Write a question with Is.",
     "ar": "اكتب سؤال يبدأ بـ Is.",
     "model": "Is she your teacher?"
    }
   ],
   "part": {
    "num": 1,
    "en": "Sentence Basics and Pronouns",
    "ar": "أساسيات الجملة والضمائر"
   },
   "titleArHtml": "فعل <bdi class=\"tok\">be:</bdi> النفي والسؤال",
   "slug": "u04.html"
  },
  {
   "id": "a1-r1",
   "kind": "revision",
   "part_num": 1,
   "title": {
    "en": "Revision — Part 1",
    "ar": "مراجعة الباب الأول"
   },
   "summary": [
    {
     "en": "A sentence needs a subject, then a verb, then the rest.",
     "ar": "الجملة محتاجة فاعل، وبعده فعل، وبعده باقي الجملة."
    },
    {
     "en": "Subject pronouns go before the verb; object pronouns go after it.",
     "ar": "ضمائر الفاعل قبل الفعل، وضمائر المفعول بعده."
    },
    {
     "en": "be is am with I, is with he, she, it, and are with we, you, they.",
     "ar": "be بتبقى am مع I، و is مع he, she, it، و are مع we, you, they."
    },
    {
     "en": "not goes after be, and be goes before the subject in a question.",
     "ar": "not بعد be، و be قبل الفاعل في السؤال."
    }
   ],
   "mistake": {
    "bad": "Me and my friend is happy.",
    "good": "My friend and I are happy.",
    "ar": "الفاعل {{My friend and I}} = {{we}}، فبياخد {{are}}، والضمير بيبقى {{I}} مش {{me}}.",
    "en": "My friend and I means we, so it takes are, and the pronoun is I, not me."
   },
   "examples": [
    {
     "en": "My sister works in a hospital.",
     "ar": "أختي بتشتغل في مستشفى.",
     "target": "works"
    },
    {
     "en": "He called me last night.",
     "ar": "هو كلمني آخر الليل.",
     "target": "me"
    },
    {
     "en": "They are not at home.",
     "ar": "هم مش في البيت.",
     "target": "are"
    },
    {
     "en": "Are you ready?",
     "ar": "انت مستعد؟",
     "target": "Are"
    },
    {
     "en": "I am a student.",
     "ar": "أنا طالب.",
     "target": "am"
    },
    {
     "en": "We live in Cairo.",
     "ar": "إحنا ساكنين في القاهرة.",
     "target": "live"
    }
   ],
   "choose": [
    {
     "q": "___ is my teacher.",
     "opts": [
      "She",
      "Her",
      "Hers"
     ],
     "a": "She",
     "why": {
      "Her": "{{Her}} مفعول، ومكان الفاعل محتاج {{She}}.",
      "Hers": "{{Hers}} ملكية، والجملة محتاجة فاعل."
     },
     "whyEn": {
      "Her": "Her is an object form; the subject position needs She.",
      "Hers": "Hers is possessive; this needs a subject."
     }
    },
    {
     "q": "We ___ in Cairo.",
     "opts": [
      "live",
      "lives",
      "living"
     ],
     "a": "live",
     "why": {
      "lives": "{{lives}} مع {{he}} أو {{she}}، لكن {{we}} من غير {{s}}.",
      "living": "{{living}} محتاجة {{are}} قبلها."
     },
     "whyEn": {
      "lives": "lives is for he or she. We takes the plain verb.",
      "living": "living needs are before it."
     }
    },
    {
     "q": "She ___ here today.",
     "opts": [
      "is not",
      "not is",
      "no is"
     ],
     "a": "is not",
     "why": {
      "not is": "الترتيب {{is}} وبعدها {{not}}.",
      "no is": "النفي مع {{be}} بـ{{not}} مش {{no}}."
     },
     "whyEn": {
      "not is": "The order is is then not.",
      "no is": "The negative of be uses not, not no."
     }
    },
    {
     "q": "I saw ___ at the club.",
     "opts": [
      "he",
      "him",
      "his"
     ],
     "a": "him",
     "why": {
      "he": "بعد الفعل محتاج مفعول: {{him}}.",
      "his": "{{his}} ملكية مش مفعول."
     },
     "whyEn": {
      "he": "After a verb you need the object form: him.",
      "his": "His is possessive, not an object."
     }
    },
    {
     "q": "___ they ready?",
     "opts": [
      "Are",
      "Is",
      "Do"
     ],
     "a": "Are",
     "why": {
      "Is": "{{they}} جمع فبتاخد {{Are}}.",
      "Do": "مع {{be}} السؤال بـ{{Are}} مش {{Do}}."
     },
     "whyEn": {
      "Is": "They is plural, so it takes Are.",
      "Do": "With be the question uses Are, not Do."
     }
    }
   ],
   "complete": [
    {
     "q": "My father ___ in a bank.",
     "accept": [
      "works"
     ],
     "hint": "الفاعل he",
     "hintEn": "the subject is he",
     "why": "{{my father}} = {{he}}، فالفعل بياخد {{s}}.",
     "whyEn": "My father is he, so the verb takes -s."
    },
    {
     "q": "They ___ my friends.",
     "accept": [
      "are"
     ],
     "hint": "الجمع",
     "hintEn": "plural",
     "why": "{{they}} بتاخد {{are}}.",
     "whyEn": "They takes are."
    },
    {
     "q": "___ she a doctor?",
     "accept": [
      "is"
     ],
     "hint": "سؤال",
     "hintEn": "a question",
     "why": "السؤال مع {{she}} يبدأ بـ{{Is}}.",
     "whyEn": "A question about she starts with Is."
    },
    {
     "q": "He called ___ yesterday.",
     "accept": [
      "me"
     ],
     "hint": "بعد الفعل",
     "hintEn": "after the verb",
     "why": "بعد الفعل بنستخدم {{me}}.",
     "whyEn": "After the verb we use me."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences about your family: one positive with be, one negative.",
     "ar": "اكتب جملتين عن عيلتك: واحدة مثبتة بـbe وواحدة منفية.",
     "model": "My brother is a doctor. He is not at home today."
    },
    {
     "prompt": "Write a question with Are and a short answer.",
     "ar": "اكتب سؤال بـAre وجواب قصير.",
     "model": "Are you from Cairo? Yes, I am."
    }
   ],
   "part": {
    "num": 1,
    "en": "Sentence Basics and Pronouns",
    "ar": "أساسيات الجملة والضمائر"
   },
   "titleArHtml": "مراجعة الباب الأول",
   "slug": "r1.html"
  },
  {
   "id": "a1-05",
   "num": 5,
   "title": {
    "en": "A and An",
    "ar": "أداتا النكرة a / an"
   },
   "rule": {
    "en": "Use [[a]] before a singular noun that starts with a consonant sound: a book, a car, a teacher. Use [[an]] before a singular noun that starts with a vowel sound: an apple, an hour, an engineer.",
    "ar": "بنستخدم {{a}} قبل الاسم المفرد اللي بيبدأ بصوت ساكن: a book, a car. وبنستخدم {{an}} قبل الاسم المفرد اللي بيبدأ بصوت متحرك: an apple, an hour."
   },
   "why": "العربي ما عندوش أداة نكرة، بيقول «كتاب» وخلاص. الإنجليزي لازم يحدد: {{a book}} لو واحد مش معروف، ولو معروف بنقول {{the book}}.",
   "whyEn": "Arabic has no word for a or an; the noun stands alone. English marks it: a or an for one unknown thing, the when the listener knows which one.",
   "mistake": {
    "bad": "I am engineer.",
    "good": "I am an engineer.",
    "ar": "الاسم المفرد المعدود ما بيقفش لوحده من غير أداة. {{engineer}} بتبدأ بصوت متحرك فبتاخد {{an}}.",
    "en": "A singular countable noun cannot stand alone. Engineer starts with a vowel sound, so it takes an."
   },
   "table": {
    "title": "a or an",
    "titleAr": "a ولا an؟",
    "head": {
     "a": "Starts with",
     "aAr": "بيبدأ بـ",
     "b": "Article",
     "bAr": "الأداة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "a consonant sound",
      "a",
      "a book, a car"
     ],
     [
      "a vowel sound",
      "an",
      "an apple, an egg"
     ],
     [
      "a silent h",
      "an",
      "an hour, an honest man"
     ]
    ]
   },
   "examples": [
    {
     "en": "I have a car.",
     "ar": "عندي عربية.",
     "target": "a"
    },
    {
     "en": "She is an engineer.",
     "ar": "هي مهندسة.",
     "target": "an"
    },
    {
     "en": "He waited for an hour.",
     "ar": "استنى ساعة.",
     "target": "an"
    },
    {
     "en": "This is a good book.",
     "ar": "ده كتاب كويس.",
     "target": "a"
    },
    {
     "en": "I ate an apple.",
     "ar": "أكلت تفاحة.",
     "target": "an"
    },
    {
     "en": "We need a new table.",
     "ar": "محتاجين ترابيزة جديدة.",
     "target": "a"
    }
   ],
   "choose": [
    {
     "q": "She is ___ teacher.",
     "opts": [
      "a",
      "an",
      "the"
     ],
     "a": "a",
     "why": {
      "an": "{{teacher}} بتبدأ بصوت ساكن /t/، فبتاخد {{a}} مش {{an}}.",
      "the": "{{the}} للشيء المعروف، وهنا بنتكلم عن مهنة بشكل عام."
     },
     "whyEn": {
      "an": "Teacher starts with the consonant sound /t/, so it takes a, not an.",
      "the": "The is for a thing we already know. Here we mean any teacher."
     }
    },
    {
     "q": "I ate ___ apple.",
     "opts": [
      "a",
      "an",
      "some"
     ],
     "a": "an",
     "why": {
      "a": "{{apple}} بتبدأ بصوت متحرك /æ/، فبتاخد {{an}}.",
      "some": "{{some}} للجمع وغير المعدود، لكن {{apple}} مفرد معدود."
     },
     "whyEn": {
      "a": "Apple starts with a vowel sound, so it takes an.",
      "some": "Some is for plurals and uncountable nouns. Apple is one countable thing."
     }
    },
    {
     "q": "He waited for ___ hour.",
     "opts": [
      "a",
      "an",
      "the"
     ],
     "a": "an",
     "why": {
      "a": "{{hour}} الحرف الأول ساكن في الكتابة بس، والنطق بيبدأ بصوت متحرك، فبتاخد {{an}}.",
      "the": "{{the}} هنا مش محتاجة، لأنها ساعة واحدة مش معروفة."
     },
     "whyEn": {
      "a": "Hour starts with a vowel sound even though it is written with h, so it takes an.",
      "the": "We are not pointing at a known hour, so the does not fit."
     }
    },
    {
     "q": "I need ___ umbrella.",
     "opts": [
      "a",
      "an",
      "the"
     ],
     "a": "an",
     "why": {
      "a": "{{umbrella}} بتبدأ بصوت متحرك، فبتاخد {{an}}.",
      "the": "بنقول {{an umbrella}} لأننا بنتكلم عن شمسية مش معروفة."
     },
     "whyEn": {
      "a": "Umbrella starts with a vowel sound, so it takes an.",
      "the": "We mean any umbrella, so it is an umbrella, not the umbrella."
     }
    }
   ],
   "complete": [
    {
     "q": "She is ___ doctor.",
     "accept": [
      "a"
     ],
     "hint": "صوت ساكن",
     "hintEn": "consonant sound",
     "why": "{{doctor}} بتبدأ بصوت ساكن، فبتاخد {{a}}.",
     "whyEn": "Doctor starts with a consonant sound, so it takes a."
    },
    {
     "q": "I want ___ egg.",
     "accept": [
      "an"
     ],
     "hint": "صوت متحرك",
     "hintEn": "vowel sound",
     "why": "{{egg}} بتبدأ بصوت متحرك، فبتاخد {{an}}.",
     "whyEn": "Egg starts with a vowel sound, so it takes an."
    },
    {
     "q": "He is ___ honest man.",
     "accept": [
      "an"
     ],
     "hint": "h مش منطوقة",
     "hintEn": "the h is silent",
     "why": "{{honest}} الـ{{h}} فيها مش منطوقة، فالصوت بيبدأ متحرك وبياخد {{an}}.",
     "whyEn": "The h in honest is silent, so it starts with a vowel sound and takes an."
    },
    {
     "q": "This is ___ old car.",
     "accept": [
      "an"
     ],
     "hint": "الصفة قبل الاسم",
     "hintEn": "look at the adjective",
     "why": "الأداة بتتبع الصوت اللي بعدها، و{{old}} بتبدأ بصوت متحرك، فبتاخد {{an}}.",
     "whyEn": "The article follows the next sound. Old starts with a vowel sound, so it takes an."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with a and a job.",
     "ar": "اكتب جملة فيها a ومهنة.",
     "model": "My father is a teacher."
    },
    {
     "prompt": "Write a sentence with an and a food word.",
     "ar": "اكتب جملة فيها an وأكلة.",
     "model": "I eat an apple every morning."
    },
    {
     "prompt": "Write a sentence with an and a word beginning with a silent h.",
     "ar": "اكتب جملة فيها an وكلمة بتبدأ بـh مش منطوقة.",
     "model": "We waited for an hour."
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "أداتا النكرة <bdi class=\"tok\">a / an</bdi>",
   "slug": "u05.html"
  },
  {
   "id": "a1-06",
   "num": 6,
   "title": {
    "en": "The Definite Article the",
    "ar": "أداة التعريف the"
   },
   "rule": {
    "en": "Use [[the]] when the listener knows exactly which one you mean: the book on the table, the man in the photo. Use no article for general plurals and general ideas: books are expensive, life is short.",
    "ar": "بنستخدم {{the}} لما المستمع عارف بالظبط تقصد إيه: the book on the table. وبنحذف الأداة خالص مع الجمع العام والأفكار العامة: books are expensive."
   },
   "why": "{{the}} زي «ال» في العربي، لكن الإنجليزي بيحذفها مع الكلام العام. لو قلت {{The books are expensive}} بيبقى كلامك عن كتب معينة، مش عن الكتب عمومًا.",
   "whyEn": "The works like the Arabic definite article, but English drops it when you speak in general. The books are expensive points at specific books, not books in general.",
   "mistake": {
    "bad": "The life is short.",
    "good": "Life is short.",
    "ar": "الأفكار العامة زي {{life}} و{{water}} ما بتاخدش {{the}}، إلا لو بتتكلم عن حاجة معينة.",
    "en": "General ideas such as life and water take no article unless you mean one specific thing."
   },
   "table": {
    "title": "the or no article",
    "titleAr": "the ولا من غير أداة؟",
    "head": {
     "a": "Use",
     "aAr": "استخدم",
     "b": "When",
     "bAr": "امتى",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "the",
      "the listener knows which one",
      "the car outside"
     ],
     [
      "no article",
      "general plural",
      "cars are expensive."
     ],
     [
      "no article",
      "general idea",
      "life is short."
     ]
    ]
   },
   "examples": [
    {
     "en": "The book on the table is mine.",
     "ar": "الكتاب اللي على الترابيزة بتاعي.",
     "target": "The"
    },
    {
     "en": "Close the door, please.",
     "ar": "اقفل الباب لو سمحت.",
     "target": "the"
    },
    {
     "en": "Books are expensive in Egypt.",
     "ar": "الكتب غالية في مصر.",
     "target": "Books"
    },
    {
     "en": "Life is short.",
     "ar": "الحياة قصيرة.",
     "target": "Life"
    },
    {
     "en": "The man in the photo is my uncle.",
     "ar": "الراجل اللي في الصورة عمي.",
     "target": "The"
    },
    {
     "en": "I like music.",
     "ar": "أنا بحب المزيكا.",
     "target": "music"
    }
   ],
   "choose": [
    {
     "q": "___ car outside is mine.",
     "opts": [
      "The",
      "A",
      "—"
     ],
     "a": "The",
     "why": {
      "A": "{{A}} معناها عربية مش معروفة، لكن {{outside}} بتحددها، فبتاخد {{The}}.",
      "—": "لما نحدد العربية، لازم {{The}}."
     },
     "whyEn": {
      "A": "A would mean any car, but outside tells us which one, so it takes The.",
      "—": "Once we point at a specific car, we need The."
     }
    },
    {
     "q": "___ are expensive.",
     "opts": [
      "The books",
      "Books",
      "A books"
     ],
     "a": "Books",
     "why": {
      "The books": "{{The books}} معناها كتب معينة، والجملة هنا بتتكلم عن الكتب عمومًا.",
      "A books": "{{a}} للمفرد بس، ما تيجيش مع الجمع."
     },
     "whyEn": {
      "The books": "That points at specific books; this sentence is about books in general.",
      "A books": "a is for singular nouns only, never with a plural."
     }
    },
    {
     "q": "I like ___.",
     "opts": [
      "the music",
      "music",
      "a music"
     ],
     "a": "music",
     "why": {
      "the music": "{{the music}} بتحدد مزيكا معينة، لكن هنا الكلام عام.",
      "a music": "{{music}} غير معدودة، فما بتاخدش {{a}}."
     },
     "whyEn": {
      "the music": "The music points at one specific music; here we mean music in general.",
      "a music": "Music is uncountable, so it never takes a."
     }
    },
    {
     "q": "Please close ___.",
     "opts": [
      "the door",
      "a door",
      "door"
     ],
     "a": "the door",
     "why": {
      "a door": "{{a door}} أي باب، لكن المقصود الباب اللي جنبه، فهو معروف.",
      "door": "الاسم المفرد المعدود لازم ياخد أداة: {{the door}}."
     },
     "whyEn": {
      "a door": "A door means any door; here we both know which door.",
      "door": "A singular countable noun needs an article: the door."
     }
    }
   ],
   "complete": [
    {
     "q": "___ sun is very hot today.",
     "accept": [
      "the"
     ],
     "hint": "شيء واحد معروف",
     "hintEn": "one known thing",
     "why": "{{the sun}} لأنها واحدة ومعروفة للكل.",
     "whyEn": "There is only one sun and we both know it, so the."
    },
    {
     "q": "I love ___ football.",
     "accept": [
      "-",
      "no article",
      "football"
     ],
     "hint": "كلام عام",
     "hintEn": "general",
     "why": "الكلام عام عن الرياضة، فمن غير أداة.",
     "whyEn": "We are talking about the sport in general, so no article."
    },
    {
     "q": "___ man in the photo is my father.",
     "accept": [
      "the"
     ],
     "hint": "محدد",
     "hintEn": "specific",
     "why": "{{in the photo}} بتحدد الراجل، فبنستخدم {{the}}.",
     "whyEn": "In the photo tells us which man, so the."
    },
    {
     "q": "___ water is good for you.",
     "accept": [
      "-",
      "no article",
      "water"
     ],
     "hint": "كلام عام",
     "hintEn": "general",
     "why": "{{water}} غير معدودة والكلام عام، فمن غير أداة.",
     "whyEn": "Water is uncountable and the sentence is general, so no article."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with the about something in your room.",
     "ar": "اكتب جملة فيها the عن حاجة في أوضتك.",
     "model": "The window in my room is open."
    },
    {
     "prompt": "Write a general sentence with no article.",
     "ar": "اكتب جملة عامة من غير أداة.",
     "model": "Books are expensive in Egypt."
    },
    {
     "prompt": "Write a sentence with the and a place.",
     "ar": "اكتب جملة فيها the ومكان.",
     "model": "The shop near my house is closed."
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "أداة التعريف <bdi class=\"tok\">the</bdi>",
   "slug": "u06.html"
  },
  {
   "id": "a1-07",
   "num": 7,
   "title": {
    "en": "Singular and Plural Nouns",
    "ar": "المفرد والجمع"
   },
   "rule": {
    "en": "Most nouns take [[-s]] in the plural: book, books. Nouns ending in -s, -sh, -ch, -x take [[-es]]: bus, buses. A consonant + y becomes [[-ies]]: city, cities. Some plurals are irregular: man, men; child, children; foot, feet.",
    "ar": "أغلب الأسماء بتاخد {{-s}} في الجمع: book, books. والأسماء اللي بتخلص بـ-s, -sh, -ch, -x بتاخد {{-es}}: bus, buses. ولو سبق الـy حرف ساكن بتتحول لـ{{-ies}}: city, cities. وفيه جمع شاذ: man, men."
   },
   "why": "الإنجليزي بيعلم الجمع على الاسم نفسه، مش على الفعل زي العربي. لو نسيت الـ{{-s}} المستمع مش هيعرف واحد ولا كتير.",
   "whyEn": "English marks the plural on the noun, and the verb has to agree with it. Miss the -s and the listener cannot tell one from many.",
   "mistake": {
    "bad": "I have two brother.",
    "good": "I have two brothers.",
    "ar": "مع الأرقام أكبر من واحد الاسم لازم يبقى جمع: {{two brothers}}.",
    "en": "After a number above one the noun must be plural: two brothers."
   },
   "table": {
    "title": "Plural endings",
    "titleAr": "نهايات الجمع",
    "head": {
     "a": "Ending",
     "aAr": "النهاية",
     "b": "Rule",
     "bAr": "القاعدة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "-s",
      "most nouns",
      "book → books"
     ],
     [
      "-es",
      "after s, sh, ch, x",
      "bus → buses"
     ],
     [
      "-ies",
      "consonant + y",
      "city → cities"
     ]
    ]
   },
   "examples": [
    {
     "en": "I have two brothers.",
     "ar": "عندي أخين.",
     "target": "brothers"
    },
    {
     "en": "There are three buses.",
     "ar": "فيه تلات أتوبيسات.",
     "target": "buses"
    },
    {
     "en": "Cairo and Giza are big cities.",
     "ar": "القاهرة والجيزة مدن كبيرة.",
     "target": "cities"
    },
    {
     "en": "The children are playing.",
     "ar": "الأطفال بيلعبوا.",
     "target": "children"
    },
    {
     "en": "My feet hurt.",
     "ar": "رجليا بتوجعني.",
     "target": "feet"
    },
    {
     "en": "She bought two watches.",
     "ar": "هي اشترت ساعتين.",
     "target": "watches"
    }
   ],
   "choose": [
    {
     "q": "I have two ___.",
     "opts": [
      "brother",
      "brothers",
      "brotheries"
     ],
     "a": "brothers",
     "why": {
      "brother": "بعد {{two}} الاسم لازم جمع: {{brothers}}.",
      "brotheries": "{{brother}} ما بتاخدش {{-ies}}، دي للكلمات اللي بتخلص بـy."
     },
     "whyEn": {
      "brother": "After two the noun must be plural: brothers.",
      "brotheries": "-ies is for words ending in consonant + y, not for brother."
     }
    },
    {
     "q": "There are three ___.",
     "opts": [
      "bus",
      "buses",
      "busies"
     ],
     "a": "buses",
     "why": {
      "bus": "{{three}} محتاجة جمع: {{buses}}.",
      "busies": "{{bus}} بتاخد {{-es}} مش {{-ies}}، لأنها مش منتهية بـy."
     },
     "whyEn": {
      "bus": "Three needs a plural: buses.",
      "busies": "Bus takes -es, not -ies; it does not end in y."
     }
    },
    {
     "q": "They live in two different ___.",
     "opts": [
      "citys",
      "cities",
      "city"
     ],
     "a": "cities",
     "why": {
      "citys": "{{city}} بتنتهي بحرف ساكن + y، فبتتحول لـ{{cities}}.",
      "city": "{{two}} محتاجة جمع: {{cities}}."
     },
     "whyEn": {
      "citys": "City ends in consonant + y, so it becomes cities.",
      "city": "Two needs a plural: cities."
     }
    },
    {
     "q": "The ___ are in the garden.",
     "opts": [
      "childs",
      "children",
      "child"
     ],
     "a": "children",
     "why": {
      "childs": "{{child}} جمعها شاذ: {{children}}، مش {{childs}}.",
      "child": "{{The}} مع الفعل {{are}} بيحتاجوا جمع: {{children}}."
     },
     "whyEn": {
      "childs": "Child has an irregular plural: children.",
      "child": "With are we need the plural: children."
     }
    }
   ],
   "complete": [
    {
     "q": "I have three ___. (book)",
     "accept": [
      "books"
     ],
     "hint": "جمع عادي",
     "hintEn": "regular plural",
     "why": "{{book}} بتاخد {{-s}}: {{books}}.",
     "whyEn": "Book takes -s: books."
    },
    {
     "q": "There are two ___. (box)",
     "accept": [
      "boxes"
     ],
     "hint": "بعد x",
     "hintEn": "ends in x",
     "why": "{{box}} بتخلص بـx فبتاخد {{-es}}.",
     "whyEn": "Box ends in x, so it takes -es."
    },
    {
     "q": "We visited three ___. (country)",
     "accept": [
      "countries"
     ],
     "hint": "ساكن + y",
     "hintEn": "consonant + y",
     "why": "{{country}} ساكن + y، فبتتحول لـ{{countries}}.",
     "whyEn": "Country ends in consonant + y, so it becomes countries."
    },
    {
     "q": "My two ___ are teachers. (sister)",
     "accept": [
      "sisters"
     ],
     "hint": "جمع",
     "hintEn": "plural",
     "why": "{{two}} + اسم = جمع: {{sisters}}.",
     "whyEn": "Two plus a noun means a plural: sisters."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with two plural nouns.",
     "ar": "اكتب جملة فيها اسمين جمع.",
     "model": "Two buses stop near my house every morning."
    },
    {
     "prompt": "Write a sentence with an irregular plural.",
     "ar": "اكتب جملة فيها جمع شاذ.",
     "model": "The children are at school."
    },
    {
     "prompt": "Write a sentence with a plural ending in -ies.",
     "ar": "اكتب جملة فيها جمع بينتهي بـ-ies.",
     "model": "Egypt has many big cities."
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "المفرد والجمع",
   "slug": "u07.html"
  },
  {
   "id": "a1-08",
   "num": 8,
   "title": {
    "en": "This, That, These, Those",
    "ar": "أسماء الإشارة"
   },
   "rule": {
    "en": "[[This]] and [[these]] are for things near you: this book, these books. [[That]] and [[those]] are for things further away: that car, those cars. Use this and that with singular nouns, these and those with plurals.",
    "ar": "{{This}} و{{these}} للحاجات القريبة: this book, these books. و{{That}} و{{those}} للحاجات البعيدة: that car, those cars. {{this}} و{{that}} مع المفرد، و{{these}} و{{those}} مع الجمع."
   },
   "why": "العربي بيقول «ده» و«دول» وخلاص، والإنجليزي بيفرّق كمان بين القريب والبعيد في نفس الكلمة.",
   "whyEn": "Arabic marks one and many, but English marks both distance and number in the same word, so you pick the word for near or far.",
   "mistake": {
    "bad": "These book is mine.",
    "good": "This book is mine.",
    "ar": "{{these}} للجمع بس. مع الاسم المفرد بنستخدم {{this}}.",
    "en": "These is only for plurals. With one thing use this."
   },
   "table": {
    "title": "Near or far",
    "titleAr": "قريب ولا بعيد",
    "head": {
     "a": "Distance",
     "aAr": "المسافة",
     "b": "One",
     "bAr": "مفرد",
     "c": "Many",
     "cAr": "جمع"
    },
    "rows": [
     [
      "near",
      "this",
      "these"
     ],
     [
      "far",
      "that",
      "those"
     ],
     [
      "example",
      "this pen",
      "those cars"
     ]
    ]
   },
   "examples": [
    {
     "en": "This book is mine.",
     "ar": "الكتاب ده بتاعي.",
     "target": "This"
    },
    {
     "en": "These books are new.",
     "ar": "الكتب دي جديدة.",
     "target": "These"
    },
    {
     "en": "That car is very old.",
     "ar": "العربية دي (بعيد) قديمة جدًا.",
     "target": "That"
    },
    {
     "en": "Those houses are big.",
     "ar": "البيوت دي (بعيد) كبيرة.",
     "target": "Those"
    },
    {
     "en": "Is this your bag?",
     "ar": "دي شنطتك؟",
     "target": "this"
    },
    {
     "en": "I like those shoes.",
     "ar": "عاجبني الجزمة دي (بعيد).",
     "target": "those"
    }
   ],
   "choose": [
    {
     "q": "___ book is mine.",
     "opts": [
      "This",
      "These",
      "Those"
     ],
     "a": "This",
     "why": {
      "These": "{{book}} مفرد، و{{These}} للجمع.",
      "Those": "{{Those}} للجمع البعيد، والاسم هنا مفرد."
     },
     "whyEn": {
      "These": "Book is singular; these is plural.",
      "Those": "Those is plural and far; the noun here is singular."
     }
    },
    {
     "q": "___ books are new.",
     "opts": [
      "This",
      "These",
      "That"
     ],
     "a": "These",
     "why": {
      "This": "{{books}} جمع، فمحتاجة {{These}} مش {{This}}.",
      "That": "{{That}} للمفرد، والاسم هنا جمع."
     },
     "whyEn": {
      "This": "Books is plural, so it needs These, not This.",
      "That": "That is singular, and the noun here is plural."
     }
    },
    {
     "q": "Look at ___ birds over there.",
     "opts": [
      "this",
      "these",
      "those"
     ],
     "a": "those",
     "why": {
      "these": "{{over there}} بعيد، فبنستخدم {{those}} مش {{these}}.",
      "this": "{{this}} للمفرد القريب، والاسم هنا جمع بعيد."
     },
     "whyEn": {
      "these": "Over there means far, so it is those, not these.",
      "this": "This is one near thing; here we have far plural birds."
     }
    },
    {
     "q": "___ is my sister here.",
     "opts": [
      "This",
      "These",
      "Those"
     ],
     "a": "This",
     "why": {
      "These": "{{is}} مع المفرد، و{{These}} جمع.",
      "Those": "{{here}} قريب، فبنستخدم {{This}}."
     },
     "whyEn": {
      "These": "Is goes with one thing, and these is plural.",
      "Those": "Here means near, so we use This."
     }
    }
   ],
   "complete": [
    {
     "q": "___ pen is red. (قريب)",
     "accept": [
      "this"
     ],
     "hint": "قريب ومفرد",
     "hintEn": "near, singular",
     "why": "قريب ومفرد = {{this}}.",
     "whyEn": "Near and singular is this."
    },
    {
     "q": "___ cars are fast. (بعيد)",
     "accept": [
      "those"
     ],
     "hint": "بعيد وجمع",
     "hintEn": "far, plural",
     "why": "بعيد وجمع = {{those}}.",
     "whyEn": "Far and plural is those."
    },
    {
     "q": "___ shoes are mine. (قريب)",
     "accept": [
      "these"
     ],
     "hint": "قريب وجمع",
     "hintEn": "near, plural",
     "why": "قريب وجمع = {{these}}.",
     "whyEn": "Near and plural is these."
    },
    {
     "q": "___ house is big. (بعيد)",
     "accept": [
      "that"
     ],
     "hint": "بعيد ومفرد",
     "hintEn": "far, singular",
     "why": "بعيد ومفرد = {{that}}.",
     "whyEn": "Far and singular is that."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with this and a thing near you.",
     "ar": "اكتب جملة فيها this وحاجة قريبة منك.",
     "model": "This phone is new."
    },
    {
     "prompt": "Write a sentence with those and a plural noun.",
     "ar": "اكتب جملة فيها those واسم جمع.",
     "model": "Those buildings are very old."
    },
    {
     "prompt": "Write a question with these.",
     "ar": "اكتب سؤال فيه these.",
     "model": "Are these your keys?"
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "أسماء الإشارة",
   "slug": "u08.html"
  },
  {
   "id": "a1-09",
   "num": 9,
   "title": {
    "en": "Countable and Uncountable Nouns",
    "ar": "المعدود وغير المعدود"
   },
   "rule": {
    "en": "Countable nouns can be counted and take a or a plural: a chair, two chairs. Uncountable nouns cannot be counted and take no a or plural: water, bread, money, information, advice. Use [[some of]] with uncountables to talk about a part: some water.",
    "ar": "المعدود بيتعد ويتاخد {{a}} أو جمع: a chair, two chairs. وغير المعدود ما بيتعدش وما بياخدش {{a}} ولا جمع: water, bread, money, information, advice. وبنقول {{some water}} لو عايزين جزء منه."
   },
   "why": "العربي بيقول «معلومة» و«معلومات» عادي، لكن الإنجليزي بيعتبر {{information}} كتلة واحدة ما بتجمعش، وده اللي بيوقع المتعلم في {{informations}}.",
   "whyEn": "Some nouns are treated as one mass in English, so they take no a and no plural. Information, advice and furniture never take an s.",
   "mistake": {
    "bad": "She gave me a good advice.",
    "good": "She gave me good advice.",
    "ar": "{{advice}} غير معدودة، فما بتاخدش {{a}}. لو عايز تعدها قول {{a piece of advice}}.",
    "en": "Advice is uncountable, so it takes no a. To count it, say a piece of advice."
   },
   "table": {
    "title": "Countable or not",
    "titleAr": "معدود ولا لأ",
    "head": {
     "a": "Type",
     "aAr": "النوع",
     "b": "Takes",
     "bAr": "بياخد",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "countable",
      "a / plural",
      "a chair, two chairs"
     ],
     [
      "uncountable",
      "no a, no plural",
      "water, money"
     ],
     [
      "uncountable + part",
      "some / a piece of",
      "some water, a piece of advice"
     ]
    ]
   },
   "examples": [
    {
     "en": "I need some water.",
     "ar": "محتاج شوية مياه.",
     "target": "water"
    },
    {
     "en": "There are two chairs in the room.",
     "ar": "فيه كرسيين في الأوضة.",
     "target": "chairs"
    },
    {
     "en": "She gave me good advice.",
     "ar": "هي نصحني نصيحة كويسة.",
     "target": "advice"
    },
    {
     "en": "We bought a lot of furniture.",
     "ar": "اشترينا أثاث كتير.",
     "target": "furniture"
    },
    {
     "en": "I have three bags.",
     "ar": "عندي تلات شنط.",
     "target": "bags"
    },
    {
     "en": "Can I have some bread?",
     "ar": "ممكن شوية عيش؟",
     "target": "bread"
    }
   ],
   "choose": [
    {
     "q": "I need some ___.",
     "opts": [
      "waters",
      "water",
      "a water"
     ],
     "a": "water",
     "why": {
      "waters": "{{water}} غير معدودة، فما بتاخدش جمع.",
      "a water": "{{a}} للمعدود بس، و{{water}} غير معدودة."
     },
     "whyEn": {
      "waters": "Water is uncountable, so it has no plural.",
      "a water": "A is for countable nouns; water is uncountable."
     }
    },
    {
     "q": "She gave me a piece of ___.",
     "opts": [
      "advices",
      "advice",
      "an advice"
     ],
     "a": "advice",
     "why": {
      "advices": "{{advice}} ما بتجمعش. بنقول {{a piece of advice}}.",
      "an advice": "{{advice}} ما بتاخدش أداة، بنعدها بـ{{a piece of}}."
     },
     "whyEn": {
      "advices": "Advice has no plural. Say a piece of advice.",
      "an advice": "Advice takes no article; count it with a piece of."
     }
    },
    {
     "q": "There are two ___ in the room.",
     "opts": [
      "chairs",
      "chair",
      "furnitures"
     ],
     "a": "chairs",
     "why": {
      "chair": "{{two}} محتاجة جمع: {{chairs}}.",
      "furnitures": "{{furniture}} غير معدودة، ولو عايز تعدها قول {{two pieces of furniture}}."
     },
     "whyEn": {
      "chair": "Two needs a plural: chairs.",
      "furnitures": "Furniture is uncountable; say two pieces of furniture."
     }
    },
    {
     "q": "I have a lot of ___.",
     "opts": [
      "homeworks",
      "homework",
      "a homework"
     ],
     "a": "homework",
     "why": {
      "homeworks": "{{homework}} غير معدودة، فما بتجمعش.",
      "a homework": "بنقول {{some homework}} أو {{a piece of homework}}."
     },
     "whyEn": {
      "homeworks": "Homework is uncountable and has no plural.",
      "a homework": "Say some homework or a piece of homework."
     }
    }
   ],
   "complete": [
    {
     "q": "Can I have some ___? (water)",
     "accept": [
      "water"
     ],
     "hint": "غير معدود",
     "hintEn": "uncountable",
     "why": "{{water}} غير معدودة، فبتفضل زي ما هي.",
     "whyEn": "Water is uncountable, so it stays as it is."
    },
    {
     "q": "There are three ___ here. (chair)",
     "accept": [
      "chairs"
     ],
     "hint": "معدود",
     "hintEn": "countable",
     "why": "{{chair}} معدود، فبياخد جمع: {{chairs}}.",
     "whyEn": "Chair is countable, so it takes a plural: chairs."
    },
    {
     "q": "She gave me a piece of ___. (advice)",
     "accept": [
      "advice"
     ],
     "hint": "بعد piece of",
     "hintEn": "after piece of",
     "why": "بعد {{a piece of}} الاسم يبقى مفرد غير معدود: {{advice}}.",
     "whyEn": "After a piece of the noun stays singular: advice."
    },
    {
     "q": "We need some ___. (information)",
     "accept": [
      "information"
     ],
     "hint": "غير معدود",
     "hintEn": "uncountable",
     "why": "{{information}} غير معدودة وما بتجمعش.",
     "whyEn": "Information is uncountable and never takes a plural."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with an uncountable noun and some.",
     "ar": "اكتب جملة فيها اسم غير معدود و some.",
     "model": "I need some water."
    },
    {
     "prompt": "Write a sentence with a piece of and an uncountable noun.",
     "ar": "اكتب جملة فيها a piece of واسم غير معدود.",
     "model": "She gave me a piece of advice."
    },
    {
     "prompt": "Write a sentence with a countable noun in the plural.",
     "ar": "اكتب جملة فيها اسم معدود في الجمع.",
     "model": "There are four chairs in the kitchen."
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "المعدود وغير المعدود",
   "slug": "u09.html"
  },
  {
   "id": "a1-10",
   "num": 10,
   "title": {
    "en": "Some and Any",
    "ar": "some و any"
   },
   "rule": {
    "en": "Use [[some]] in positive sentences: I have some money. Use [[any]] in negatives and questions: I don't have any money. Do you have any money? Use some in questions when you offer or ask for something: Would you like some tea?",
    "ar": "بنستخدم {{some}} في المثبت: I have some money. و{{any}} في النفي والسؤال: I don't have any money. Do you have any money? و{{some}} بتيجي في السؤال لو بتعرض حاجة أو بتطلبها: Would you like some tea?"
   },
   "why": "العربي بيقول «عندي فلوس» من غير كلمة زيادة، فالمتعلم بينسى {{some}} في المثبت و{{any}} في النفي.",
   "whyEn": "Arabic needs no extra word here, so English adds one: some in the positive, any in the negative and the question.",
   "mistake": {
    "bad": "I don't have some money.",
    "good": "I don't have any money.",
    "ar": "في النفي بنستخدم {{any}} مش {{some}}، إلا لو النفي جزئي زي {{some of them are not ready}}.",
    "en": "In a negative sentence use any, not some, unless you are only negating a part of something."
   },
   "table": {
    "title": "some or any",
    "titleAr": "some ولا any",
    "head": {
     "a": "Sentence",
     "aAr": "نوع الجملة",
     "b": "Word",
     "bAr": "الكلمة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "positive",
      "some",
      "I have some money."
     ],
     [
      "negative",
      "any",
      "I don't have any money."
     ],
     [
      "question",
      "any",
      "Do you have any money?"
     ]
    ]
   },
   "examples": [
    {
     "en": "I have some money.",
     "ar": "عندي شوية فلوس.",
     "target": "some"
    },
    {
     "en": "I don't have any money.",
     "ar": "معنديش فلوس.",
     "target": "any"
    },
    {
     "en": "Do you have any questions?",
     "ar": "عندك أي أسئلة؟",
     "target": "any"
    },
    {
     "en": "Would you like some tea?",
     "ar": "تحب شاي؟",
     "target": "some"
    },
    {
     "en": "There aren't any chairs here.",
     "ar": "مفيش كراسي هنا.",
     "target": "any"
    },
    {
     "en": "She bought some fruit.",
     "ar": "هي اشترت شوية فاكهة.",
     "target": "some"
    }
   ],
   "choose": [
    {
     "q": "I have ___ money.",
     "opts": [
      "some",
      "any",
      "a"
     ],
     "a": "some",
     "why": {
      "any": "{{any}} في النفي والسؤال، والجملة دي مثبتة.",
      "a": "{{money}} غير معدودة، فما بتاخدش {{a}}."
     },
     "whyEn": {
      "any": "Any belongs in negatives and questions; this sentence is positive.",
      "a": "Money is uncountable, so it never takes a."
     }
    },
    {
     "q": "I don't have ___ money.",
     "opts": [
      "some",
      "any",
      "no"
     ],
     "a": "any",
     "why": {
      "some": "في النفي بنستخدم {{any}} مش {{some}}.",
      "no": "لو قلت {{no}} هتبقى نفيين مع بعض: don't + no."
     },
     "whyEn": {
      "some": "In a negative sentence we use any, not some.",
      "no": "That would be two negatives together: don't plus no."
     }
    },
    {
     "q": "Do you have ___ questions?",
     "opts": [
      "some",
      "any",
      "much"
     ],
     "a": "any",
     "why": {
      "some": "في السؤال العادي بنستخدم {{any}}، و{{some}} لما بنعرض حاجة.",
      "much": "{{much}} مع غير المعدود، و{{questions}} جمع معدود."
     },
     "whyEn": {
      "some": "Ordinary questions take any; some is for offers.",
      "much": "Much goes with uncountable nouns, and questions is countable."
     }
    },
    {
     "q": "Would you like ___ tea?",
     "opts": [
      "some",
      "any",
      "many"
     ],
     "a": "some",
     "why": {
      "any": "ده عرض، وفي العرض بنستخدم {{some}}.",
      "many": "{{tea}} غير معدودة، فما بتاخدش {{many}}."
     },
     "whyEn": {
      "any": "This is an offer, and offers take some.",
      "many": "Tea is uncountable, so it cannot take many."
     }
    }
   ],
   "complete": [
    {
     "q": "I have ___ bread. (مثبت)",
     "accept": [
      "some"
     ],
     "hint": "جملة مثبتة",
     "hintEn": "positive sentence",
     "why": "المثبت بياخد {{some}}.",
     "whyEn": "A positive sentence takes some."
    },
    {
     "q": "We don't have ___ milk. (نفي)",
     "accept": [
      "any"
     ],
     "hint": "جملة منفية",
     "hintEn": "negative sentence",
     "why": "النفي بياخد {{any}}.",
     "whyEn": "A negative sentence takes any."
    },
    {
     "q": "Do you have ___ brothers? (سؤال)",
     "accept": [
      "any"
     ],
     "hint": "سؤال عادي",
     "hintEn": "ordinary question",
     "why": "السؤال العادي بياخد {{any}}.",
     "whyEn": "An ordinary question takes any."
    },
    {
     "q": "Would you like ___ water? (عرض)",
     "accept": [
      "some"
     ],
     "hint": "عرض",
     "hintEn": "an offer",
     "why": "العرض بياخد {{some}}.",
     "whyEn": "An offer takes some."
    }
   ],
   "produce": [
    {
     "prompt": "Write a positive sentence with some.",
     "ar": "اكتب جملة مثبتة فيها some.",
     "model": "I bought some fruit this morning."
    },
    {
     "prompt": "Write a negative sentence with any.",
     "ar": "اكتب جملة منفية فيها any.",
     "model": "There aren't any chairs in the room."
    },
    {
     "prompt": "Write an offer with some.",
     "ar": "اكتب عرض فيه some.",
     "model": "Would you like some coffee?"
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "<bdi class=\"tok\">some</bdi> و <bdi class=\"tok\">any</bdi>",
   "slug": "u10.html"
  },
  {
   "id": "a1-11",
   "num": 11,
   "title": {
    "en": "Much, Many, A lot of",
    "ar": "much / many / a lot of"
   },
   "rule": {
    "en": "Use [[many]] with countable plurals: many books. Use [[much]] with uncountables, mostly in negatives and questions: I don't have much time. Use [[a lot of]] with both, in positive sentences: a lot of books, a lot of time.",
    "ar": "{{many}} مع الجمع المعدود: many books. و{{much}} مع غير المعدود، وأغلبها في النفي والسؤال: I don't have much time. و{{a lot of}} مع الاتنين في المثبت: a lot of books, a lot of time."
   },
   "why": "العربي بيقول «كتير» في كل الحالات، والإنجليزي بيغيّر الكلمة حسب الاسم معدود ولا لأ.",
   "whyEn": "Arabic has one word for a large amount; English picks the word that matches a countable or an uncountable noun.",
   "mistake": {
    "bad": "I have many money.",
    "good": "I have a lot of money.",
    "ar": "{{money}} غير معدودة، فما تاخدش {{many}}. قول {{much money}} في النفي أو {{a lot of money}} في المثبت.",
    "en": "Money is uncountable, so it cannot take many. Use much in negatives or a lot of in positives."
   },
   "table": {
    "title": "Which word",
    "titleAr": "أنهي كلمة",
    "head": {
     "a": "Noun",
     "aAr": "الاسم",
     "b": "Word",
     "bAr": "الكلمة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "countable plural",
      "many",
      "many books"
     ],
     [
      "uncountable",
      "much",
      "much time"
     ],
     [
      "both",
      "a lot of",
      "a lot of books / time"
     ]
    ]
   },
   "examples": [
    {
     "en": "I have a lot of work today.",
     "ar": "عندي شغل كتير النهاردة.",
     "target": "a lot of"
    },
    {
     "en": "She has many friends.",
     "ar": "عندها أصحاب كتير.",
     "target": "many"
    },
    {
     "en": "I don't have much time.",
     "ar": "معنديش وقت كتير.",
     "target": "much"
    },
    {
     "en": "We bought a lot of books.",
     "ar": "اشترينا كتب كتير.",
     "target": "a lot of"
    },
    {
     "en": "How much water do you need?",
     "ar": "محتاج مياه قد إيه؟",
     "target": "much"
    },
    {
     "en": "How many brothers do you have?",
     "ar": "عندك كام أخ؟",
     "target": "many"
    }
   ],
   "choose": [
    {
     "q": "I have ___ money.",
     "opts": [
      "many",
      "much",
      "a lot of"
     ],
     "a": "a lot of",
     "why": {
      "many": "{{money}} غير معدودة، فما تاخدش {{many}}.",
      "much": "{{much}} في النفي والسؤال، والجملة دي مثبتة."
     },
     "whyEn": {
      "many": "Money is uncountable, so many does not fit.",
      "much": "Much belongs in negatives and questions; this is positive."
     }
    },
    {
     "q": "She has ___ friends.",
     "opts": [
      "much",
      "many",
      "a lot"
     ],
     "a": "many",
     "why": {
      "much": "{{friends}} جمع معدود، فبياخد {{many}} مش {{much}}.",
      "a lot": "{{a lot}} لوحدها ناقصة، لازم {{a lot of}} وبعدها اسم."
     },
     "whyEn": {
      "much": "Friends is a countable plural, so it takes many.",
      "a lot": "A lot needs of and a noun after it: a lot of friends."
     }
    },
    {
     "q": "I don't have ___ time.",
     "opts": [
      "many",
      "much",
      "a lot of"
     ],
     "a": "much",
     "why": {
      "many": "{{time}} غير معدودة، فما تاخدش {{many}}.",
      "a lot of": "في النفي بنقول {{much}}، و{{a lot of}} أقرب للمثبت."
     },
     "whyEn": {
      "many": "Time is uncountable, so many does not fit.",
      "a lot of": "In negatives we normally use much; a lot of belongs to positives."
     }
    },
    {
     "q": "How ___ water do you need?",
     "opts": [
      "many",
      "much",
      "a lot"
     ],
     "a": "much",
     "why": {
      "many": "{{water}} غير معدودة، فالسؤال بـ{{how much}}.",
      "a lot": "بعد {{how}} بنستخدم {{much}} أو {{many}}، مش {{a lot}}."
     },
     "whyEn": {
      "many": "Water is uncountable, so the question is how much.",
      "a lot": "After how we use much or many, never a lot."
     }
    }
   ],
   "complete": [
    {
     "q": "I have ___ books. (كتير)",
     "accept": [
      "many",
      "a lot of"
     ],
     "hint": "جمع معدود",
     "hintEn": "countable plural",
     "why": "{{books}} جمع معدود، فبياخد {{many}} أو {{a lot of}}.",
     "whyEn": "Books is a countable plural, so many or a lot of."
    },
    {
     "q": "I don't have ___ time. (نفي)",
     "accept": [
      "much"
     ],
     "hint": "غير معدود في النفي",
     "hintEn": "uncountable, negative",
     "why": "{{time}} غير معدودة وفي النفي، فبنستخدم {{much}}.",
     "whyEn": "Time is uncountable and the sentence is negative, so much."
    },
    {
     "q": "How ___ brothers do you have?",
     "accept": [
      "many"
     ],
     "hint": "جمع معدود",
     "hintEn": "countable plural",
     "why": "{{brothers}} جمع معدود، فالسؤال بـ{{how many}}.",
     "whyEn": "Brothers is a countable plural, so how many."
    },
    {
     "q": "She has ___ work today. (كتير)",
     "accept": [
      "a lot of",
      "much"
     ],
     "hint": "غير معدود",
     "hintEn": "uncountable",
     "why": "{{work}} غير معدودة، فبنقول {{a lot of work}}.",
     "whyEn": "Work is uncountable, so a lot of work."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with a lot of and an uncountable noun.",
     "ar": "اكتب جملة فيها a lot of واسم غير معدود.",
     "model": "I have a lot of work this week."
    },
    {
     "prompt": "Write a question with how many.",
     "ar": "اكتب سؤال فيه how many.",
     "model": "How many sisters do you have?"
    },
    {
     "prompt": "Write a negative sentence with much.",
     "ar": "اكتب جملة منفية فيها much.",
     "model": "We don't have much time today."
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "<bdi class=\"tok\">much / many / a lot of</bdi>",
   "slug": "u11.html"
  },
  {
   "id": "a1-r2",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 2",
    "ar": "مراجعة الباب الثاني"
   },
   "summary": [
    {
     "en": "a before a consonant sound, an before a vowel sound.",
     "ar": "a قبل الصوت الساكن، و an قبل الصوت المتحرك."
    },
    {
     "en": "the when the listener knows which one; no article for general plurals and ideas.",
     "ar": "the لما المستمع عارف، ومن غير أداة في الكلام العام."
    },
    {
     "en": "Plurals take -s, -es or -ies, and some are irregular.",
     "ar": "الجمع بياخد -s أو -es أو -ies، وفيه جمع شاذ."
    },
    {
     "en": "this and these are near, that and those are far.",
     "ar": "this و these قريب، و that و those بعيد."
    },
    {
     "en": "some in positives, any in negatives and questions, much with uncountables, many with plurals.",
     "ar": "some في المثبت، و any في النفي والسؤال، و much مع غير المعدود، و many مع الجمع."
    }
   ],
   "mistake": {
    "bad": "I have many informations and a good advices.",
    "good": "I have a lot of information and good advice.",
    "ar": "{{information}} و{{advice}} غير معدودة، فما بتجمعش وما بتاخدش {{many}} ولا {{a}}.",
    "en": "Information and advice are uncountable: no plural, no many, no a."
   },
   "examples": [
    {
     "en": "She is an engineer.",
     "ar": "هي مهندسة.",
     "target": "an"
    },
    {
     "en": "The man in the photo is my uncle.",
     "ar": "الراجل اللي في الصورة عمي.",
     "target": "The"
    },
    {
     "en": "There are two buses outside.",
     "ar": "فيه أتوبيسين برة.",
     "target": "buses"
    },
    {
     "en": "These books are mine.",
     "ar": "الكتب دي بتاعي.",
     "target": "These"
    },
    {
     "en": "I don't have any money.",
     "ar": "معنديش فلوس.",
     "target": "any"
    },
    {
     "en": "I have a lot of homework.",
     "ar": "عندي واجب كتير.",
     "target": "a lot of"
    }
   ],
   "choose": [
    {
     "q": "He is ___ honest man.",
     "opts": [
      "a",
      "an",
      "the"
     ],
     "a": "an",
     "why": {
      "a": "{{honest}} الـ{{h}} فيها مش منطوقة، فالصوت متحرك وبياخد {{an}}.",
      "the": "بنقدم راجل مش معروف، فمش {{the}}."
     },
     "whyEn": {
      "a": "The h in honest is silent, so it starts with a vowel sound: an.",
      "the": "We are not pointing at a known man."
     }
    },
    {
     "q": "I like ___.",
     "opts": [
      "the music",
      "music",
      "a music"
     ],
     "a": "music",
     "why": {
      "the music": "الكلام عام عن المزيكا، فمن غير {{the}}.",
      "a music": "{{music}} غير معدودة، فما تاخدش {{a}}."
     },
     "whyEn": {
      "the music": "This is music in general, so no the.",
      "a music": "Music is uncountable and takes no a."
     }
    },
    {
     "q": "There are three ___ here.",
     "opts": [
      "bus",
      "buses",
      "busies"
     ],
     "a": "buses",
     "why": {
      "bus": "{{three}} محتاجة جمع.",
      "busies": "{{bus}} بتاخد {{-es}}."
     },
     "whyEn": {
      "bus": "Three needs a plural.",
      "busies": "Bus takes -es."
     }
    },
    {
     "q": "___ cars over there are new.",
     "opts": [
      "This",
      "These",
      "Those"
     ],
     "a": "Those",
     "why": {
      "These": "{{over there}} بعيد، فبنستخدم {{Those}}.",
      "This": "{{This}} مفرد قريب."
     },
     "whyEn": {
      "These": "Over there is far, so those.",
      "This": "This is near and singular."
     }
    },
    {
     "q": "Would you like ___ water?",
     "opts": [
      "any",
      "some",
      "many"
     ],
     "a": "some",
     "why": {
      "any": "ده عرض، والعرض بياخد {{some}}.",
      "many": "{{water}} غير معدودة."
     },
     "whyEn": {
      "any": "This is an offer, and offers take some.",
      "many": "Water is uncountable."
     }
    }
   ],
   "complete": [
    {
     "q": "I need ___ umbrella. (صوت متحرك)",
     "accept": [
      "an"
     ],
     "hint": "صوت متحرك",
     "hintEn": "vowel sound",
     "why": "{{umbrella}} بتبدأ بصوت متحرك.",
     "whyEn": "Umbrella starts with a vowel sound."
    },
    {
     "q": "___ sun is hot today.",
     "accept": [
      "the"
     ],
     "hint": "شيء واحد معروف",
     "hintEn": "one known thing",
     "why": "{{the sun}} واحدة ومعروفة.",
     "whyEn": "There is one sun and we both know it."
    },
    {
     "q": "I have two ___. (sister)",
     "accept": [
      "sisters"
     ],
     "hint": "جمع",
     "hintEn": "plural",
     "why": "{{two}} + اسم جمع.",
     "whyEn": "Two takes a plural noun."
    },
    {
     "q": "We don't have ___ bread.",
     "accept": [
      "any"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "النفي بياخد {{any}}.",
     "whyEn": "Negatives take any."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences about your room: one with a, one with an and one with the.",
     "ar": "اكتب تلات جمل عن أوضتك: واحدة بـa وواحدة بـan وواحدة بـthe.",
     "model": "There is a bed in my room. There is an old mirror too. The window is always open."
    },
    {
     "prompt": "Write two sentences about food: one countable, one uncountable.",
     "ar": "اكتب جملتين عن الأكل: واحدة معدود وواحدة غير معدود.",
     "model": "I eat two apples every day. I don't drink much water in winter."
    }
   ],
   "part": {
    "num": 2,
    "en": "Nouns and Articles",
    "ar": "الأسماء والأدوات"
   },
   "titleArHtml": "مراجعة الباب الثاني",
   "slug": "r2.html"
  },
  {
   "id": "a1-12",
   "num": 12,
   "title": {
    "en": "Possessive Adjectives",
    "ar": "صفات الملكية my / your / his…"
   },
   "rule": {
    "en": "Possessive adjectives go before a noun: [[my]], [[your]], [[his]], [[her]], [[its]], [[our]], [[their]]. They never change with the noun: my book, my books.",
    "ar": "صفات الملكية بتيجي قبل الاسم: {{my}} {{your}} {{his}} {{her}} {{its}} {{our}} {{their}}. وما بتتغيرش مع الجمع: my book, my books."
   },
   "why": "العربي بيحط الضمير لوحده أو بيوصله بالاسم، والإنجليزي لازم يحط الصفة قبل الاسم على طول، وما بيقولش {{the my book}}.",
   "whyEn": "English puts the possessive word directly before the noun and never adds the as well. The my book is wrong.",
   "mistake": {
    "bad": "This is the my book.",
    "good": "This is my book.",
    "ar": "ما بنجمعش {{the}} مع {{my}}. الاتنين بيعرّفوا الاسم، فبنختار واحد بس.",
    "en": "Do not use the and my together. Both point at the noun, so pick one."
   },
   "table": {
    "title": "Whose",
    "titleAr": "بتاع مين",
    "head": {
     "a": "Person",
     "aAr": "الشخص",
     "b": "Word",
     "bAr": "الكلمة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "I",
      "my",
      "my car"
     ],
     [
      "he / she",
      "his / her",
      "his car, her car"
     ],
     [
      "we / they",
      "our / their",
      "our car, their car"
     ]
    ]
   },
   "examples": [
    {
     "en": "This is my book.",
     "ar": "ده كتابي.",
     "target": "my"
    },
    {
     "en": "Her name is Sara.",
     "ar": "اسمها سارة.",
     "target": "Her"
    },
    {
     "en": "Their house is near the school.",
     "ar": "بيتهم جنب المدرسة.",
     "target": "Their"
    },
    {
     "en": "Our teacher is Egyptian.",
     "ar": "مدرّسنا مصري.",
     "target": "Our"
    },
    {
     "en": "He loves his job.",
     "ar": "هو بيحب شغله.",
     "target": "his"
    },
    {
     "en": "The cat eats its food quickly.",
     "ar": "القطة بتاكل أكلها بسرعة.",
     "target": "its"
    }
   ],
   "choose": [
    {
     "q": "This is ___ book.",
     "opts": [
      "my",
      "me",
      "mine book"
     ],
     "a": "my",
     "why": {
      "me": "{{me}} ضمير مفعول، وما بيجيش قبل الاسم.",
      "mine book": "{{mine}} بتقف لوحدها من غير اسم: {{This book is mine}}."
     },
     "whyEn": {
      "me": "Me is an object pronoun and cannot sit before a noun.",
      "mine book": "Mine stands alone: this book is mine."
     }
    },
    {
     "q": "Sara loves ___ job.",
     "opts": [
      "his",
      "her",
      "she"
     ],
     "a": "her",
     "why": {
      "his": "{{Sara}} بنت، فبنستخدم {{her}} مش {{his}}.",
      "she": "{{she}} ضمير فاعل، وما بيجيش قبل اسم."
     },
     "whyEn": {
      "his": "Sara is a woman, so we use her, not his.",
      "she": "She is a subject pronoun and cannot come before a noun."
     }
    },
    {
     "q": "The children do ___ homework at home.",
     "opts": [
      "his",
      "their",
      "them"
     ],
     "a": "their",
     "why": {
      "his": "{{children}} جمع، فبنستخدم {{their}}.",
      "them": "{{them}} ضمير مفعول، وما بيجيش قبل الاسم."
     },
     "whyEn": {
      "his": "Children is plural, so we use their.",
      "them": "Them is an object pronoun; it cannot go before a noun."
     }
    },
    {
     "q": "We clean ___ house every Friday.",
     "opts": [
      "our",
      "us",
      "ours house"
     ],
     "a": "our",
     "why": {
      "us": "{{us}} ضمير مفعول، وما بيجيش قبل الاسم.",
      "ours house": "{{ours}} بتقف لوحدها: {{The house is ours}}."
     },
     "whyEn": {
      "us": "Us is an object pronoun and cannot sit before a noun.",
      "ours house": "Ours stands alone: the house is ours."
     }
    }
   ],
   "complete": [
    {
     "q": "This is ___ car. (أنا)",
     "accept": [
      "my"
     ],
     "hint": "بتاعي",
     "hintEn": "mine",
     "why": "مع {{I}} بنستخدم {{my}}.",
     "whyEn": "With I we use my."
    },
    {
     "q": "He loves ___ family. (هو)",
     "accept": [
      "his"
     ],
     "hint": "بتاعه",
     "hintEn": "his",
     "why": "مع {{he}} بنستخدم {{his}}.",
     "whyEn": "With he we use his."
    },
    {
     "q": "They visit ___ grandmother every week. (هم)",
     "accept": [
      "their"
     ],
     "hint": "بتاعهم",
     "hintEn": "theirs",
     "why": "مع {{they}} بنستخدم {{their}}.",
     "whyEn": "With they we use their."
    },
    {
     "q": "We love ___ school. (إحنا)",
     "accept": [
      "our"
     ],
     "hint": "بتاعنا",
     "hintEn": "ours",
     "why": "مع {{we}} بنستخدم {{our}}.",
     "whyEn": "With we we use our."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence about your family with my.",
     "ar": "اكتب جملة عن عيلتك فيها my.",
     "model": "My brother works in a bank."
    },
    {
     "prompt": "Write a sentence about a friend with his or her.",
     "ar": "اكتب جملة عن صاحبك فيها his أو her.",
     "model": "Her father is a doctor."
    },
    {
     "prompt": "Write a sentence about your class with our.",
     "ar": "اكتب جملة عن فصلكم فيها our.",
     "model": "Our teacher gives us homework every day."
    }
   ],
   "part": {
    "num": 3,
    "en": "Possession and Existence",
    "ar": "الملكية والوجود"
   },
   "titleArHtml": "صفات الملكية <bdi class=\"tok\">my / your / his…</bdi>",
   "slug": "u12.html"
  },
  {
   "id": "a1-13",
   "num": 13,
   "title": {
    "en": "The Possessive 's",
    "ar": "ملكية 's"
   },
   "rule": {
    "en": "Add [['s]] to a person to show that something belongs to them: Ali's car, my mother's phone. For plural nouns ending in -s, add only the apostrophe: my parents' house.",
    "ar": "بنحط {{'s}} على اسم الشخص عشان نوضح إن الحاجة بتاعته: Ali's car, my mother's phone. ولو الاسم جمع منتهي بـ-s بنحط الفاصلة بس: my parents' house."
   },
   "why": "العربي بيضيف «بتاع» أو بيلزق الضمير، والإنجليزي بيحط {{'s}} على صاحب الحاجة نفسه، ولازم تفرّق بينها وبين الجمع العادي.",
   "whyEn": "English marks the owner with 's on the owner, not with a separate word, and that is different from a plural -s.",
   "mistake": {
    "bad": "This is the car of Ali.",
    "good": "This is Ali's car.",
    "ar": "{{of}} صح في حالات قليلة، لكن في الكلام اليومي بنقول {{Ali's car}}.",
    "en": "Of is possible but heavy. Everyday English puts 's on the owner: Ali's car."
   },
   "table": {
    "title": "Whose it is",
    "titleAr": "بتاعة مين",
    "head": {
     "a": "Owner",
     "aAr": "المالك",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "one person",
      "'s",
      "Sara's bag"
     ],
     [
      "plural in -s",
      "s'",
      "the students' books"
     ],
     [
      "irregular plural",
      "'s",
      "the children's room"
     ]
    ]
   },
   "examples": [
    {
     "en": "This is Ali's car.",
     "ar": "دي عربية علي.",
     "target": "Ali's"
    },
    {
     "en": "Sara's bag is on the table.",
     "ar": "شنطة سارة على الترابيزة.",
     "target": "Sara's"
    },
    {
     "en": "My mother's phone is new.",
     "ar": "تليفون مامتي جديد.",
     "target": "mother's"
    },
    {
     "en": "The students' books are here.",
     "ar": "كتب الطلبة هنا.",
     "target": "students'"
    },
    {
     "en": "The children's room is upstairs.",
     "ar": "أوضة الأطفال فوق.",
     "target": "children's"
    },
    {
     "en": "I met my father's friend.",
     "ar": "قابلت صاحب والدي.",
     "target": "father's"
    }
   ],
   "choose": [
    {
     "q": "This is ___ car.",
     "opts": [
      "Ali's",
      "Ali",
      "Alis"
     ],
     "a": "Ali's",
     "why": {
      "Ali": "من غير {{'s}} مفيش ملكية، والجملة هتبقى ناقصة.",
      "Alis": "الجمع مش بيعمل ملكية. لازم {{'s}}."
     },
     "whyEn": {
      "Ali": "Without 's there is no possessive and the sentence is incomplete.",
      "Alis": "A plural does not show possession; you need 's."
     }
    },
    {
     "q": "The ___ books are here.",
     "opts": [
      "students'",
      "students's",
      "student's"
     ],
     "a": "students'",
     "why": {
      "students's": "{{students}} بتنتهي بـs، فبنحط الفاصلة بس: {{students'}}.",
      "student's": "{{student's}} لطالب واحد، لكن {{The}} و{{books}} بيدلوا على جمع."
     },
     "whyEn": {
      "students's": "Students already ends in s, so add only the apostrophe.",
      "student's": "That is one student, but the sentence is about many students."
     }
    },
    {
     "q": "This is my ___ phone.",
     "opts": [
      "mother's",
      "mother",
      "mothers"
     ],
     "a": "mother's",
     "why": {
      "mother": "من غير {{'s}} مفيش ملكية.",
      "mothers": "{{mothers}} جمع، والجملة عن مامتك هي."
     },
     "whyEn": {
      "mother": "Without 's there is no possessive.",
      "mothers": "That is plural, and the sentence is about one mother."
     }
    },
    {
     "q": "The ___ room is upstairs.",
     "opts": [
      "children's",
      "childrens'",
      "children"
     ],
     "a": "children's",
     "why": {
      "childrens'": "{{children}} جمع شاذ مش منتهي بـs، فبياخد {{'s}}.",
      "children": "من غير {{'s}} مفيش ملكية."
     },
     "whyEn": {
      "childrens'": "Children is an irregular plural, so it takes 's.",
      "children": "Without 's there is no possessive."
     }
    }
   ],
   "complete": [
    {
     "q": "This is ___ bag. (Sara)",
     "accept": [
      "sara's",
      "saras"
     ],
     "hint": "شخص واحد",
     "hintEn": "one person",
     "why": "اسم شخص واحد بياخد {{'s}}: {{Sara's}}.",
     "whyEn": "One person's name takes 's: Sara's."
    },
    {
     "q": "The ___ books are new. (students)",
     "accept": [
      "students'",
      "students"
     ],
     "hint": "جمع منتهي بـs",
     "hintEn": "plural ending in s",
     "why": "{{students}} جمع منتهي بـs، فبياخد الفاصلة بس: {{students'}}.",
     "whyEn": "Students ends in s, so it takes the apostrophe only."
    },
    {
     "q": "I met my ___ friend. (father)",
     "accept": [
      "father's"
     ],
     "hint": "شخص واحد",
     "hintEn": "one person",
     "why": "{{father}} شخص واحد، فبياخد {{'s}}.",
     "whyEn": "Father is one person, so it takes 's."
    },
    {
     "q": "The ___ room is upstairs. (children)",
     "accept": [
      "children's"
     ],
     "hint": "جمع شاذ",
     "hintEn": "irregular plural",
     "why": "{{children}} جمع شاذ، فبياخد {{'s}}.",
     "whyEn": "Children is irregular, so it takes 's."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with a person's name and 's.",
     "ar": "اكتب جملة فيها اسم شخص و 's.",
     "model": "Omar's phone is on the table."
    },
    {
     "prompt": "Write a sentence with a plural owner ending in s'.",
     "ar": "اكتب جملة فيها مالك جمع بينتهي بـs'.",
     "model": "The teachers' room is next to the office."
    },
    {
     "prompt": "Write a sentence with my mother's or my father's.",
     "ar": "اكتب جملة فيها my mother's أو my father's.",
     "model": "My father's car is very old."
    }
   ],
   "part": {
    "num": 3,
    "en": "Possession and Existence",
    "ar": "الملكية والوجود"
   },
   "titleArHtml": "ملكية '<bdi class=\"tok\">s</bdi>",
   "slug": "u13.html"
  },
  {
   "id": "a1-14",
   "num": 14,
   "title": {
    "en": "There is / There are",
    "ar": "يوجد / توجد"
   },
   "rule": {
    "en": "Use [[There is]] with one thing: There is a book on the table. Use [[There are]] with many things: There are two books on the table. For the negative, add not: There isn't a lift. For a question, put is or are first: Is there a bank near here?",
    "ar": "{{There is}} مع المفرد: There is a book on the table. و{{There are}} مع الجمع: There are two books. والنفي بزيادة {{not}}: There isn't a lift. والسؤال بتقديم {{is}} أو {{are}}: Is there a bank near here?"
   },
   "why": "العربي بيقول «فيه» وخلاص، والإنجليزي بيفرّق بين المفرد والجمع في نفس التعبير، وبيحط {{there}} في أول الجملة.",
   "whyEn": "Arabic uses one word for there is and there are. English changes the verb with the noun that follows.",
   "mistake": {
    "bad": "There is two books on the table.",
    "good": "There are two books on the table.",
    "ar": "الفعل بيتبع الاسم اللي بعده. {{two books}} جمع، فبنقول {{There are}}.",
    "en": "The verb follows the noun after it. Two books is plural, so there are."
   },
   "table": {
    "title": "is or are",
    "titleAr": "is ولا are",
    "head": {
     "a": "Noun",
     "aAr": "الاسم",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "one thing",
      "there is",
      "There is a bank."
     ],
     [
      "many things",
      "there are",
      "There are two banks."
     ],
     [
      "negative",
      "there isn't / aren't",
      "There isn't a lift."
     ]
    ]
   },
   "examples": [
    {
     "en": "There is a book on the table.",
     "ar": "فيه كتاب على الترابيزة.",
     "target": "There is"
    },
    {
     "en": "There are two banks in my street.",
     "ar": "فيه بنكين في شارعي.",
     "target": "There are"
    },
    {
     "en": "There isn't a lift in the building.",
     "ar": "مفيش أسانسير في العمارة.",
     "target": "isn't"
    },
    {
     "en": "Are there any chairs in the room?",
     "ar": "فيه كراسي في الأوضة؟",
     "target": "Are there"
    },
    {
     "en": "There is a good restaurant near here.",
     "ar": "فيه مطعم كويس قريب من هنا.",
     "target": "There is"
    },
    {
     "en": "There aren't any students today.",
     "ar": "مفيش طلبة النهاردة.",
     "target": "aren't"
    }
   ],
   "choose": [
    {
     "q": "___ two books on the table.",
     "opts": [
      "There is",
      "There are",
      "It is"
     ],
     "a": "There are",
     "why": {
      "There is": "{{two books}} جمع، فبنستخدم {{There are}}.",
      "It is": "{{It is}} للشيء المعروف، وهنا بنقول إن فيه حاجة موجودة."
     },
     "whyEn": {
      "There is": "Two books is plural, so it takes There are.",
      "It is": "It is points at a known thing; here we are saying something exists."
     }
    },
    {
     "q": "___ a bank near here?",
     "opts": [
      "Is there",
      "Are there",
      "There is"
     ],
     "a": "Is there",
     "why": {
      "Are there": "{{a bank}} مفرد، فالسؤال بـ{{Is there}}.",
      "There is": "في السؤال لازم نقدّم {{Is}} قبل {{there}}."
     },
     "whyEn": {
      "Are there": "A bank is singular, so the question is Is there.",
      "There is": "In a question is comes before there."
     }
    },
    {
     "q": "___ a lift in this building.",
     "opts": [
      "There isn't",
      "There aren't",
      "There not is"
     ],
     "a": "There isn't",
     "why": {
      "There aren't": "{{a lift}} مفرد، فبنستخدم {{isn't}}.",
      "There not is": "الترتيب: {{there}} وبعدها {{is}} وبعدها {{not}}."
     },
     "whyEn": {
      "There aren't": "A lift is singular, so it takes isn't.",
      "There not is": "The order is there, then is, then not."
     }
    },
    {
     "q": "___ any students in the class?",
     "opts": [
      "Is there",
      "Are there",
      "There are"
     ],
     "a": "Are there",
     "why": {
      "Is there": "{{students}} جمع، فالسؤال بـ{{Are there}}.",
      "There are": "في السؤال لازم نقدّم {{Are}}."
     },
     "whyEn": {
      "Is there": "Students is plural, so the question is Are there.",
      "There are": "In a question are comes before there."
     }
    }
   ],
   "complete": [
    {
     "q": "___ a book on the desk.",
     "accept": [
      "there is"
     ],
     "hint": "مفرد",
     "hintEn": "singular",
     "why": "{{a book}} مفرد، فبنقول {{There is}}.",
     "whyEn": "A book is singular, so there is."
    },
    {
     "q": "___ three chairs in the room.",
     "accept": [
      "there are"
     ],
     "hint": "جمع",
     "hintEn": "plural",
     "why": "{{three chairs}} جمع، فبنقول {{There are}}.",
     "whyEn": "Three chairs is plural, so there are."
    },
    {
     "q": "___ a lift in the building. (نفي)",
     "accept": [
      "there isn't",
      "there is not"
     ],
     "hint": "نفي مفرد",
     "hintEn": "negative, singular",
     "why": "نفي المفرد: {{There isn't}}.",
     "whyEn": "The negative for one thing is There isn't."
    },
    {
     "q": "___ any milk in the fridge?",
     "accept": [
      "is there"
     ],
     "hint": "سؤال",
     "hintEn": "a question",
     "why": "{{milk}} غير معدودة وبتاخد مفرد، فالسؤال {{Is there}}.",
     "whyEn": "Milk is uncountable and takes a singular verb, so Is there."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with there is about your street.",
     "ar": "اكتب جملة فيها there is عن شارعك.",
     "model": "There is a small shop near my house."
    },
    {
     "prompt": "Write a sentence with there are about your classroom.",
     "ar": "اكتب جملة فيها there are عن فصلك.",
     "model": "There are twenty students in my class."
    },
    {
     "prompt": "Write a question with is there.",
     "ar": "اكتب سؤال يبدأ بـ Is there.",
     "model": "Is there a bank near here?"
    }
   ],
   "part": {
    "num": 3,
    "en": "Possession and Existence",
    "ar": "الملكية والوجود"
   },
   "titleArHtml": "يوجد / توجد",
   "slug": "u14.html"
  },
  {
   "id": "a1-r3",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 3",
    "ar": "مراجعة الباب الثالث"
   },
   "summary": [
    {
     "en": "my, your, his, her, its, our, their go before the noun and never change.",
     "ar": "صفات الملكية بتيجي قبل الاسم وما بتتغيرش."
    },
    {
     "en": "'s goes on the owner: Ali's car, my parents' house.",
     "ar": "'s بتتحط على المالك: Ali's car، و my parents' house."
    },
    {
     "en": "there is with one thing, there are with many.",
     "ar": "there is مع المفرد، و there are مع الجمع."
    },
    {
     "en": "The negative is there isn't / aren't, and questions start with Is there / Are there.",
     "ar": "النفي there isn't / aren't، والسؤال يبدأ بـ Is there / Are there."
    }
   ],
   "mistake": {
    "bad": "There is three rooms and the my sister's bed in it.",
    "good": "There are three rooms and my sister's bed in it.",
    "ar": "{{three rooms}} جمع فبتاخد {{are}}، و{{the}} ما بتجيش مع {{my}}.",
    "en": "Three rooms is plural so it takes are, and the never goes with my."
   },
   "examples": [
    {
     "en": "Her brother is a doctor.",
     "ar": "أخوها دكتور.",
     "target": "Her"
    },
    {
     "en": "This is Omar's car.",
     "ar": "دي عربية عمر.",
     "target": "Omar's"
    },
    {
     "en": "There are two schools in my street.",
     "ar": "فيه مدرستين في شارعي.",
     "target": "There are"
    },
    {
     "en": "Is there a hospital near here?",
     "ar": "فيه مستشفى قريب من هنا؟",
     "target": "Is there"
    },
    {
     "en": "Our house is very old.",
     "ar": "بيتنا قديم جدًا.",
     "target": "Our"
    },
    {
     "en": "The students' books are on the desk.",
     "ar": "كتب الطلبة على المكتب.",
     "target": "students'"
    }
   ],
   "choose": [
    {
     "q": "This is ___ phone.",
     "opts": [
      "my",
      "me",
      "the my"
     ],
     "a": "my",
     "why": {
      "me": "{{me}} ضمير مفعول.",
      "the my": "{{the}} و{{my}} ما بيجمعوش."
     },
     "whyEn": {
      "me": "Me is an object pronoun.",
      "the my": "The and my never go together."
     }
    },
    {
     "q": "___ two banks in my street.",
     "opts": [
      "There is",
      "There are",
      "It is"
     ],
     "a": "There are",
     "why": {
      "There is": "{{two banks}} جمع.",
      "It is": "{{It is}} للشيء المعروف."
     },
     "whyEn": {
      "There is": "Two banks is plural.",
      "It is": "It is points at a known thing."
     }
    },
    {
     "q": "The ___ room is upstairs.",
     "opts": [
      "children's",
      "childrens'",
      "children"
     ],
     "a": "children's",
     "why": {
      "childrens'": "{{children}} جمع شاذ بياخد {{'s}}.",
      "children": "من غير {{'s}} مفيش ملكية."
     },
     "whyEn": {
      "childrens'": "Children takes 's.",
      "children": "No 's means no possessive."
     }
    },
    {
     "q": "She loves ___ job.",
     "opts": [
      "his",
      "her",
      "she"
     ],
     "a": "her",
     "why": {
      "his": "{{She}} مؤنث، فبتاخد {{her}}.",
      "she": "{{she}} ضمير فاعل."
     },
     "whyEn": {
      "his": "She is feminine, so her.",
      "she": "She is a subject pronoun."
     }
    },
    {
     "q": "___ any milk in the fridge?",
     "opts": [
      "Is there",
      "Are there",
      "There is"
     ],
     "a": "Is there",
     "why": {
      "Are there": "{{milk}} غير معدودة وبتاخد مفرد.",
      "There is": "في السؤال بنقدّم {{Is}}."
     },
     "whyEn": {
      "Are there": "Milk is uncountable and takes a singular verb.",
      "There is": "Questions start with Is."
     }
    }
   ],
   "complete": [
    {
     "q": "This is ___ bag. (Sara)",
     "accept": [
      "sara's"
     ],
     "hint": "ملكية",
     "hintEn": "possessive",
     "why": "اسم شخص بياخد {{'s}}.",
     "whyEn": "A person's name takes 's."
    },
    {
     "q": "___ a bank near here.",
     "accept": [
      "there is"
     ],
     "hint": "مفرد",
     "hintEn": "singular",
     "why": "{{a bank}} مفرد.",
     "whyEn": "A bank is singular."
    },
    {
     "q": "They visit ___ parents every week.",
     "accept": [
      "their"
     ],
     "hint": "بتاعهم",
     "hintEn": "theirs",
     "why": "مع {{they}} بنستخدم {{their}}.",
     "whyEn": "With they we use their."
    },
    {
     "q": "___ four students in the room.",
     "accept": [
      "there are"
     ],
     "hint": "جمع",
     "hintEn": "plural",
     "why": "{{four students}} جمع.",
     "whyEn": "Four students is plural."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences about your home: one with there is and one with there are.",
     "ar": "اكتب جملتين عن بيتك: واحدة بـthere is وواحدة بـthere are.",
     "model": "There is a big kitchen in my flat. There are three bedrooms upstairs."
    },
    {
     "prompt": "Write a sentence about a friend's things with 's.",
     "ar": "اكتب جملة عن حاجات صاحبك بـ's.",
     "model": "My friend's car is parked outside."
    }
   ],
   "part": {
    "num": 3,
    "en": "Possession and Existence",
    "ar": "الملكية والوجود"
   },
   "titleArHtml": "مراجعة الباب الثالث",
   "slug": "r3.html"
  },
  {
   "id": "a1-15",
   "num": 15,
   "title": {
    "en": "Present Simple: Affirmative",
    "ar": "المضارع البسيط: المثبت"
   },
   "rule": {
    "en": "Use the present simple for habits and facts. With I, you, we and they the verb has no ending: I work. With he, she and it the verb takes [[-s]]: she works, he goes, it rains.",
    "ar": "بنستخدم المضارع البسيط للعادات والحقائق. مع {{I}} {{you}} {{we}} {{they}} الفعل من غير زيادة: I work. ومع {{he}} {{she}} {{it}} الفعل بياخد {{-s}}: she works."
   },
   "why": "العربي ما بيغيرش الفعل مع الفاعل، والإنجليزي بيحط {{-s}} لما الفاعل مفرد غايب. دي أشهر غلطة عند المتعلم.",
   "whyEn": "Arabic keeps the verb the same for every subject. English adds -s when the subject is he, she or it, and forgetting it is the most common beginner error.",
   "mistake": {
    "bad": "My brother work in a bank.",
    "good": "My brother works in a bank.",
    "ar": "{{my brother}} = {{he}}، فالفعل لازم ياخد {{-s}}: {{works}}.",
    "en": "My brother is he, so the verb takes -s: works."
   },
   "table": {
    "title": "Who takes -s",
    "titleAr": "مين ياخد -s",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Verb",
     "bAr": "الفعل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "I / you / we / they",
      "no -s",
      "They work here."
     ],
     [
      "he / she / it",
      "-s",
      "She works here."
     ],
     [
      "verbs in -o, -sh, -ch",
      "-es",
      "He goes, she watches."
     ]
    ]
   },
   "examples": [
    {
     "en": "I work in a bank.",
     "ar": "أنا بشتغل في بنك.",
     "target": "work"
    },
    {
     "en": "She works in a hospital.",
     "ar": "هي بتشتغل في مستشفى.",
     "target": "works"
    },
    {
     "en": "He goes to school by bus.",
     "ar": "هو بيروح المدرسة بالأتوبيس.",
     "target": "goes"
    },
    {
     "en": "My mother watches TV at night.",
     "ar": "مامتي بتتفرج على التليفزيون بالليل.",
     "target": "watches"
    },
    {
     "en": "They live in Giza.",
     "ar": "هم ساكنين في الجيزة.",
     "target": "live"
    },
    {
     "en": "The shop opens at nine.",
     "ar": "المحل بيفتح الساعة تسعة.",
     "target": "opens"
    }
   ],
   "choose": [
    {
     "q": "My brother ___ in a bank.",
     "opts": [
      "work",
      "works",
      "working"
     ],
     "a": "works",
     "why": {
      "work": "{{my brother}} = {{he}}، فالفعل بياخد {{-s}}.",
      "working": "{{working}} محتاجة {{is}} قبلها."
     },
     "whyEn": {
      "work": "My brother is he, so the verb takes -s.",
      "working": "Working needs is before it."
     }
    },
    {
     "q": "They ___ football every Friday.",
     "opts": [
      "plays",
      "play",
      "playing"
     ],
     "a": "play",
     "why": {
      "plays": "{{they}} ما بتاخدش {{-s}} على الفعل.",
      "playing": "{{playing}} محتاجة {{are}} قبلها."
     },
     "whyEn": {
      "plays": "They does not take -s on the verb.",
      "playing": "Playing needs are before it."
     }
    },
    {
     "q": "She ___ to work by car.",
     "opts": [
      "go",
      "goes",
      "gos"
     ],
     "a": "goes",
     "why": {
      "go": "مع {{she}} الفعل بياخد {{-es}}: {{goes}}.",
      "gos": "الأفعال اللي بتخلص بـo بتاخد {{-es}} مش {{-s}}."
     },
     "whyEn": {
      "go": "With she the verb takes -es: goes.",
      "gos": "Verbs ending in o take -es, not -s."
     }
    },
    {
     "q": "My father ___ TV in the evening.",
     "opts": [
      "watch",
      "watches",
      "watchs"
     ],
     "a": "watches",
     "why": {
      "watch": "{{my father}} = {{he}}، فالفعل بياخد {{-es}}.",
      "watchs": "{{watch}} بتخلص بـch فبتاخد {{-es}}."
     },
     "whyEn": {
      "watch": "My father is he, so the verb takes -es.",
      "watchs": "Watch ends in ch, so it takes -es."
     }
    }
   ],
   "complete": [
    {
     "q": "He ___ in Cairo. (live)",
     "accept": [
      "lives"
     ],
     "hint": "he",
     "hintEn": "he",
     "why": "مع {{he}} الفعل بياخد {{-s}}: {{lives}}.",
     "whyEn": "With he the verb takes -s: lives."
    },
    {
     "q": "They ___ English every day. (study)",
     "accept": [
      "study"
     ],
     "hint": "they",
     "hintEn": "they",
     "why": "مع {{they}} الفعل من غير {{-s}}.",
     "whyEn": "With they the verb has no -s."
    },
    {
     "q": "My sister ___ to school by bus. (go)",
     "accept": [
      "goes"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "{{go}} مع {{she}} بتبقى {{goes}}.",
     "whyEn": "Go with she becomes goes."
    },
    {
     "q": "The film ___ at eight. (start)",
     "accept": [
      "starts"
     ],
     "hint": "it",
     "hintEn": "it",
     "why": "{{the film}} = {{it}}، فالفعل بياخد {{-s}}.",
     "whyEn": "The film is it, so the verb takes -s."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence about your daily habit with I.",
     "ar": "اكتب جملة عن عادة يومية بـI.",
     "model": "I drink coffee every morning."
    },
    {
     "prompt": "Write a sentence about someone else with he or she.",
     "ar": "اكتب جملة عن حد تاني بـhe أو she.",
     "model": "My brother works in a bank."
    },
    {
     "prompt": "Write a fact about your city.",
     "ar": "اكتب حقيقة عن مدينتك.",
     "model": "Cairo gets very hot in summer."
    }
   ],
   "part": {
    "num": 4,
    "en": "The Present",
    "ar": "الزمن الحاضر"
   },
   "titleArHtml": "المضارع البسيط: المثبت",
   "slug": "u15.html"
  },
  {
   "id": "a1-16",
   "num": 16,
   "title": {
    "en": "Present Simple: Negative and Questions",
    "ar": "المضارع البسيط: النفي والسؤال"
   },
   "rule": {
    "en": "For the negative use [[don't]] or [[doesn't]] + the plain verb: I don't work, she doesn't work. For a question use [[Do]] or [[Does]] + subject + the plain verb: Do you work? Does she work?",
    "ar": "النفي بـ{{don't}} أو {{doesn't}} + الفعل من غير {{-s}}: I don't work, she doesn't work. والسؤال بـ{{Do}} أو {{Does}} + الفاعل + الفعل: Do you work? Does she work?"
   },
   "why": "لما {{does}} تيجي، هي اللي بتشيل الـ{{-s}}، فالفعل بيرجع أصلي: {{She doesn't works}} غلط، الصح {{She doesn't work}}.",
   "whyEn": "Does carries the -s, so the verb goes back to its plain form. She doesn't works is wrong; she doesn't work is right.",
   "mistake": {
    "bad": "She doesn't works here.",
    "good": "She doesn't work here.",
    "ar": "{{doesn't}} فيها الـ{{-s}} خلاص، فالفعل بعدها بيبقى من غير {{-s}}.",
    "en": "Doesn't already carries the -s, so the verb after it stays plain."
   },
   "table": {
    "title": "do or does",
    "titleAr": "do ولا does",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Negative",
     "bAr": "النفي",
     "c": "Question",
     "cAr": "السؤال"
    },
    "rows": [
     [
      "I / you / we / they",
      "don't + verb",
      "Do you work?"
     ],
     [
      "he / she / it",
      "doesn't + verb",
      "Does she work?"
     ],
     [
      "short answer",
      "Yes, I do / No, she doesn't",
      "—"
     ]
    ]
   },
   "examples": [
    {
     "en": "I don't work on Friday.",
     "ar": "أنا ما بشتغلش يوم الجمعة.",
     "target": "don't"
    },
    {
     "en": "She doesn't live here.",
     "ar": "هي ما بتسكنش هنا.",
     "target": "doesn't"
    },
    {
     "en": "Do you speak English?",
     "ar": "بتتكلم إنجليزي؟",
     "target": "Do"
    },
    {
     "en": "Does he play football?",
     "ar": "هو بيلعب كورة؟",
     "target": "Does"
    },
    {
     "en": "They don't eat meat.",
     "ar": "هم ما بياكلوش لحمة.",
     "target": "don't"
    },
    {
     "en": "Does she like coffee?",
     "ar": "هي بتحب القهوة؟",
     "target": "Does"
    }
   ],
   "choose": [
    {
     "q": "She ___ live here.",
     "opts": [
      "don't",
      "doesn't",
      "isn't"
     ],
     "a": "doesn't",
     "why": {
      "don't": "مع {{she}} بنستخدم {{doesn't}}.",
      "isn't": "{{isn't}} مع {{be}}، وهنا الفعل {{live}} مش {{be}}."
     },
     "whyEn": {
      "don't": "With she we use doesn't.",
      "isn't": "Isn't belongs to be; here the verb is live."
     }
    },
    {
     "q": "___ you speak English?",
     "opts": [
      "Do",
      "Does",
      "Are"
     ],
     "a": "Do",
     "why": {
      "Does": "{{Does}} مع {{he}} أو {{she}}، لكن {{you}} بتاخد {{Do}}.",
      "Are": "{{Are}} مع {{be}}، وهنا الفعل {{speak}}."
     },
     "whyEn": {
      "Does": "Does goes with he or she. You takes Do.",
      "Are": "Are belongs to be; the verb here is speak."
     }
    },
    {
     "q": "He ___ play tennis.",
     "opts": [
      "don't",
      "doesn't",
      "not"
     ],
     "a": "doesn't",
     "why": {
      "don't": "مع {{he}} بنستخدم {{doesn't}}.",
      "not": "{{not}} لوحدها ما بتنفيش فعل عادي، محتاجة {{doesn't}}."
     },
     "whyEn": {
      "don't": "With he we use doesn't.",
      "not": "Not alone cannot negate a normal verb; it needs doesn't."
     }
    },
    {
     "q": "___ she like coffee?",
     "opts": [
      "Do",
      "Does",
      "Is"
     ],
     "a": "Does",
     "why": {
      "Do": "مع {{she}} بنستخدم {{Does}}.",
      "Is": "{{Is}} مع {{be}}، والفعل هنا {{like}}."
     },
     "whyEn": {
      "Do": "With she we use Does.",
      "Is": "Is belongs to be; the verb here is like."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ like tea. (نفي)",
     "accept": [
      "don't",
      "do not"
     ],
     "hint": "I",
     "hintEn": "I",
     "why": "مع {{I}} النفي {{don't}}.",
     "whyEn": "With I the negative is don't."
    },
    {
     "q": "___ he work here?",
     "accept": [
      "does"
     ],
     "hint": "he",
     "hintEn": "he",
     "why": "مع {{he}} السؤال بـ{{Does}}.",
     "whyEn": "With he the question starts with Does."
    },
    {
     "q": "She ___ eat meat. (نفي)",
     "accept": [
      "doesn't",
      "does not"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "مع {{she}} النفي {{doesn't}}.",
     "whyEn": "With she the negative is doesn't."
    },
    {
     "q": "___ they live in Cairo?",
     "accept": [
      "do"
     ],
     "hint": "they",
     "hintEn": "they",
     "why": "مع {{they}} السؤال بـ{{Do}}.",
     "whyEn": "With they the question starts with Do."
    }
   ],
   "produce": [
    {
     "prompt": "Write a negative sentence with don't.",
     "ar": "اكتب جملة نفي فيها don't.",
     "model": "I don't work on Friday."
    },
    {
     "prompt": "Write a question with Does.",
     "ar": "اكتب سؤال يبدأ بـDoes.",
     "model": "Does your brother live in Cairo?"
    },
    {
     "prompt": "Write a question with Do and a short answer.",
     "ar": "اكتب سؤال بـDo وجواب قصير.",
     "model": "Do you speak English? Yes, I do."
    }
   ],
   "part": {
    "num": 4,
    "en": "The Present",
    "ar": "الزمن الحاضر"
   },
   "titleArHtml": "المضارع البسيط: النفي والسؤال",
   "slug": "u16.html"
  },
  {
   "id": "a1-17",
   "num": 17,
   "title": {
    "en": "Adverbs of Frequency",
    "ar": "ظروف التكرار"
   },
   "rule": {
    "en": "Frequency adverbs go before the main verb: I [[always]] drink tea. They go after the verb be: She [[is always]] late. The order from most to least is: always, usually, often, sometimes, rarely, never.",
    "ar": "ظروف التكرار بتيجي قبل الفعل الأساسي: I {{always}} drink tea. وبعد فعل {{be}}: She {{is always}} late. والترتيب من الأكثر للأقل: always, usually, often, sometimes, rarely, never."
   },
   "why": "العربي بيقول «دايمًا» في آخر الجملة أو في أولها، والإنجليزي بيلزقها في مكان محدد قبل الفعل، وده اللي بيلخبط.",
   "whyEn": "English fixes the position: before the main verb, but after be. Put it anywhere else and the sentence sounds wrong.",
   "mistake": {
    "bad": "I drink always coffee.",
    "good": "I always drink coffee.",
    "ar": "الظرف بييجي قبل الفعل {{drink}} مش بعده.",
    "en": "The adverb goes before the verb drink, not after it."
   },
   "table": {
    "title": "Where it goes",
    "titleAr": "مكانها فين",
    "head": {
     "a": "Sentence",
     "aAr": "الجملة",
     "b": "Position",
     "bAr": "المكان",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "with a main verb",
      "before the verb",
      "I always drink tea."
     ],
     [
      "with be",
      "after be",
      "She is always late."
     ],
     [
      "negative",
      "after don't",
      "I don't usually work late."
     ]
    ]
   },
   "examples": [
    {
     "en": "I always drink tea in the morning.",
     "ar": "أنا دايمًا بشرب شاي الصبح.",
     "target": "always"
    },
    {
     "en": "She usually goes to work by bus.",
     "ar": "هي عادةً بتروح الشغل بالأتوبيس.",
     "target": "usually"
    },
    {
     "en": "They sometimes eat out.",
     "ar": "هم ساعات بياكلوا برة.",
     "target": "sometimes"
    },
    {
     "en": "He is never late.",
     "ar": "هو عمره ما بيتأخر.",
     "target": "never"
    },
    {
     "en": "We often visit our grandmother.",
     "ar": "إحنا كتير بنزور تيتا.",
     "target": "often"
    },
    {
     "en": "I don't usually watch TV.",
     "ar": "أنا عادةً ما بتفرجش على التليفزيون.",
     "target": "usually"
    }
   ],
   "choose": [
    {
     "q": "I ___ drink coffee.",
     "opts": [
      "always",
      "drink always",
      "always drink it"
     ],
     "a": "always",
     "why": {
      "drink always": "الظرف بييجي قبل الفعل: {{I always drink}}.",
      "always drink it": "الجملة فيها مفعول خلاص، والزيادة بتخليها مكررة."
     },
     "whyEn": {
      "drink always": "The adverb goes before the verb: I always drink.",
      "always drink it": "The sentence already has its object; adding it doubles it."
     }
    },
    {
     "q": "She ___ late.",
     "opts": [
      "always is",
      "is always",
      "always"
     ],
     "a": "is always",
     "why": {
      "always is": "مع {{be}} الظرف بييجي بعده: {{is always}}.",
      "always": "الجملة محتاجة فعل {{is}}."
     },
     "whyEn": {
      "always is": "With be the adverb comes after it: is always.",
      "always": "The sentence still needs the verb is."
     }
    },
    {
     "q": "He ___ eats meat.",
     "opts": [
      "never",
      "not never",
      "doesn't never"
     ],
     "a": "never",
     "why": {
      "not never": "{{never}} نافية لوحدها، فما بنضيفش {{not}}.",
      "doesn't never": "{{doesn't}} و{{never}} نفيين مع بعض، وده غلط."
     },
     "whyEn": {
      "not never": "Never is already negative; do not add not.",
      "doesn't never": "That is two negatives in one sentence."
     }
    },
    {
     "q": "They ___ go to the club.",
     "opts": [
      "often",
      "go often",
      "often go there"
     ],
     "a": "often",
     "why": {
      "go often": "الظرف قبل الفعل: {{often go}}.",
      "often go there": "الجملة ليها مكان خلاص، و{{there}} زيادة ملهاش لازمة."
     },
     "whyEn": {
      "go often": "The adverb goes before the verb: often go.",
      "often go there": "The sentence already says where; there is redundant."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ drink tea. (دايمًا)",
     "accept": [
      "always"
     ],
     "hint": "دايمًا",
     "hintEn": "always",
     "why": "{{always}} قبل الفعل الأساسي.",
     "whyEn": "Always goes before the main verb."
    },
    {
     "q": "She is ___ late. (عمرها ما)",
     "accept": [
      "never"
     ],
     "hint": "never",
     "hintEn": "never",
     "why": "{{never}} بعد {{be}}.",
     "whyEn": "Never goes after be."
    },
    {
     "q": "We ___ visit them. (كتير)",
     "accept": [
      "often",
      "usually"
     ],
     "hint": "كتير",
     "hintEn": "often",
     "why": "{{often}} قبل الفعل.",
     "whyEn": "Often goes before the verb."
    },
    {
     "q": "He ___ eats fish. (أبدًا)",
     "accept": [
      "never"
     ],
     "hint": "never",
     "hintEn": "never",
     "why": "{{never}} قبل الفعل الأساسي.",
     "whyEn": "Never goes before the main verb."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with always about your morning.",
     "ar": "اكتب جملة فيها always عن صباحك.",
     "model": "I always drink tea in the morning."
    },
    {
     "prompt": "Write a sentence with never and be.",
     "ar": "اكتب جملة فيها never مع be.",
     "model": "My brother is never late for school."
    },
    {
     "prompt": "Write a sentence with sometimes.",
     "ar": "اكتب جملة فيها sometimes.",
     "model": "We sometimes eat out on Friday."
    }
   ],
   "part": {
    "num": 4,
    "en": "The Present",
    "ar": "الزمن الحاضر"
   },
   "titleArHtml": "ظروف التكرار",
   "slug": "u17.html"
  },
  {
   "id": "a1-18",
   "num": 18,
   "title": {
    "en": "Present Continuous",
    "ar": "المضارع المستمر"
   },
   "rule": {
    "en": "Use am, is or are + verb-[[ing]] for something happening now: I am working, she is reading, they are playing. For the negative put not after be: He is not working. For a question put be first: Are you listening?",
    "ar": "بنستخدم am/is/are + الفعل بـ{{ing}} لحاجة بتحصل دلوقتي: I am working, she is reading. والنفي {{not}} بعد {{be}}: He is not working. والسؤال بتقديم {{be}}: Are you listening?"
   },
   "why": "العربي بيقول «بيشتغل» أو «عمّال يشتغل»، والإنجليزي محتاج حاجتين مع بعض: فعل {{be}} + الفعل بـ{{ing}}، ولو واحد ناقص الجملة تبقى غلط.",
   "whyEn": "English needs both parts: be plus the -ing form. Missing either one breaks the sentence.",
   "mistake": {
    "bad": "She working now.",
    "good": "She is working now.",
    "ar": "الفعل بـ{{ing}} لوحده ما بيكملش جملة، لازم {{is}} قبله.",
    "en": "An -ing verb cannot stand alone; it needs is before it."
   },
   "table": {
    "title": "be + -ing",
    "titleAr": "be مع -ing",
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
      "I",
      "am + -ing",
      "I am reading."
     ],
     [
      "he / she / it",
      "is + -ing",
      "She is reading."
     ],
     [
      "we / you / they",
      "are + -ing",
      "They are reading."
     ]
    ]
   },
   "examples": [
    {
     "en": "I am reading a book now.",
     "ar": "أنا بقرأ كتاب دلوقتي.",
     "target": "am reading"
    },
    {
     "en": "She is cooking dinner.",
     "ar": "هي بتطبخ العشا.",
     "target": "is cooking"
    },
    {
     "en": "They are playing football.",
     "ar": "هم بيلعبوا كورة.",
     "target": "are playing"
    },
    {
     "en": "He is not working today.",
     "ar": "هو مش بيشتغل النهاردة.",
     "target": "is not working"
    },
    {
     "en": "Are you listening to me?",
     "ar": "انت بتسمعني؟",
     "target": "Are you listening"
    },
    {
     "en": "The children are sleeping.",
     "ar": "الأطفال نايمين.",
     "target": "are sleeping"
    }
   ],
   "choose": [
    {
     "q": "She ___ dinner now.",
     "opts": [
      "cooks",
      "is cooking",
      "cooking"
     ],
     "a": "is cooking",
     "why": {
      "cooks": "{{now}} بتدل على حاجة بتحصل دلوقتي، فبنستخدم المضارع المستمر.",
      "cooking": "{{cooking}} لوحدها من غير {{is}} ما تصلحش."
     },
     "whyEn": {
      "cooks": "Now points at something happening at this moment, so use the continuous.",
      "cooking": "The -ing form needs is before it."
     }
    },
    {
     "q": "They ___ football right now.",
     "opts": [
      "play",
      "are playing",
      "is playing"
     ],
     "a": "are playing",
     "why": {
      "play": "{{right now}} بتدل على المستمر.",
      "is playing": "{{they}} جمع فبتاخد {{are}}."
     },
     "whyEn": {
      "play": "Right now points at the continuous.",
      "is playing": "They is plural, so it takes are."
     }
    },
    {
     "q": "He ___ today.",
     "opts": [
      "isn't working",
      "doesn't working",
      "not working"
     ],
     "a": "isn't working",
     "why": {
      "doesn't working": "{{doesn't}} بتيجي مع الفعل الأساسي مش مع {{-ing}}.",
      "not working": "محتاجة {{is}} قبل {{not}}."
     },
     "whyEn": {
      "doesn't working": "Doesn't goes with the plain verb, not with -ing.",
      "not working": "It needs is before not."
     }
    },
    {
     "q": "___ you listening?",
     "opts": [
      "Are",
      "Do",
      "Is"
     ],
     "a": "Are",
     "why": {
      "Do": "مع المستمر السؤال بـ{{be}} مش {{do}}.",
      "Is": "{{you}} بتاخد {{Are}}."
     },
     "whyEn": {
      "Do": "The continuous question uses be, not do.",
      "Is": "You takes Are."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ reading a book. (دلوقتي)",
     "accept": [
      "am"
     ],
     "hint": "I",
     "hintEn": "I",
     "why": "مع {{I}} بنستخدم {{am}} + {{-ing}}.",
     "whyEn": "With I we use am + -ing."
    },
    {
     "q": "She ___ cooking dinner. (دلوقتي)",
     "accept": [
      "is"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "مع {{she}} بنستخدم {{is}} + {{-ing}}.",
     "whyEn": "With she we use is + -ing."
    },
    {
     "q": "They ___ playing outside. (دلوقتي)",
     "accept": [
      "are"
     ],
     "hint": "they",
     "hintEn": "they",
     "why": "مع {{they}} بنستخدم {{are}} + {{-ing}}.",
     "whyEn": "With they we use are + -ing."
    },
    {
     "q": "He is ___ TV now. (watch)",
     "accept": [
      "watching"
     ],
     "hint": "الفعل بـ-ing",
     "hintEn": "the -ing form",
     "why": "بعد {{is}} الفعل بيبقى {{watching}}.",
     "whyEn": "After is the verb takes -ing: watching."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence about what you are doing now.",
     "ar": "اكتب جملة عن اللي بتعمله دلوقتي.",
     "model": "I am studying English now."
    },
    {
     "prompt": "Write a sentence about someone in your family right now.",
     "ar": "اكتب جملة عن حد في عيلتك دلوقتي.",
     "model": "My mother is cooking dinner."
    },
    {
     "prompt": "Write a question with Are you ...?",
     "ar": "اكتب سؤال يبدأ بـ Are you.",
     "model": "Are you listening to me?"
    }
   ],
   "part": {
    "num": 4,
    "en": "The Present",
    "ar": "الزمن الحاضر"
   },
   "titleArHtml": "المضارع المستمر",
   "slug": "u18.html"
  },
  {
   "id": "a1-19",
   "num": 19,
   "title": {
    "en": "Present Simple or Present Continuous",
    "ar": "الفرق بين المضارعين"
   },
   "rule": {
    "en": "Use the present simple for habits and things that are always true: I work every day. Use the present continuous for something happening now or around now: I am working late this week. Time words help: every day, usually → simple; now, at the moment → continuous.",
    "ar": "المضارع البسيط للعادات والحقائق: I work every day. والمضارع المستمر لحاجة بتحصل دلوقتي أو حوالين دلوقتي: I am working late this week. وكلمات الزمن بتفرّق: every day → بسيط، و now → مستمر."
   },
   "why": "الاتنين بيتكلموا عن الحاضر، فالفرق مش في الزمن لكن في نوع الحاجة: عادة متكررة ولا حاجة شغالة دلوقتي.",
   "whyEn": "Both talk about now. The difference is habit versus action in progress, and the time words tell you which one to use.",
   "mistake": {
    "bad": "I am work every day.",
    "good": "I work every day.",
    "ar": "{{every day}} عادة، فبنستخدم البسيط {{work}} مش المستمر.",
    "en": "Every day is a habit, so use the simple form work, not the continuous."
   },
   "table": {
    "title": "Which one",
    "titleAr": "أنهي مضارع",
    "head": {
     "a": "Use",
     "aAr": "الاستخدام",
     "b": "Form",
     "bAr": "الشكل",
     "c": "Signal",
     "cAr": "الكلمة الدالة"
    },
    "rows": [
     [
      "habit / fact",
      "present simple",
      "every day, usually"
     ],
     [
      "happening now",
      "present continuous",
      "now, at the moment"
     ],
     [
      "temporary",
      "present continuous",
      "this week, these days"
     ]
    ]
   },
   "examples": [
    {
     "en": "I work every day.",
     "ar": "أنا بشتغل كل يوم.",
     "target": "work"
    },
    {
     "en": "I am working late this week.",
     "ar": "أنا بشتغل لوقت متأخر الأسبوع ده.",
     "target": "am working"
    },
    {
     "en": "She usually drinks tea.",
     "ar": "هي عادةً بتشرب شاي.",
     "target": "drinks"
    },
    {
     "en": "She is drinking coffee now.",
     "ar": "هي بتشرب قهوة دلوقتي.",
     "target": "is drinking"
    },
    {
     "en": "We go to the club on Fridays.",
     "ar": "إحنا بنروح النادي يوم الجمعة.",
     "target": "go"
    },
    {
     "en": "We are going to the club now.",
     "ar": "إحنا رايحين النادي دلوقتي.",
     "target": "are going"
    }
   ],
   "choose": [
    {
     "q": "I ___ to work every day.",
     "opts": [
      "go",
      "am going",
      "going"
     ],
     "a": "go",
     "why": {
      "am going": "{{every day}} عادة، فالمضارع البسيط هو الصح.",
      "going": "{{going}} لوحدها ما تصلحش فعل أساسي."
     },
     "whyEn": {
      "am going": "Every day is a habit, so the simple present is right.",
      "going": "Going alone cannot be the main verb."
     }
    },
    {
     "q": "Look! It ___ outside.",
     "opts": [
      "rains",
      "is raining",
      "rain"
     ],
     "a": "is raining",
     "why": {
      "rains": "{{Look!}} بتدل على حاجة بتحصل دلوقتي، فالمستمر.",
      "rain": "{{It}} مفرد غايب، والفعل لازم يتصرّف."
     },
     "whyEn": {
      "rains": "Look! points at something happening now, so the continuous.",
      "rain": "It is third person singular, so the verb needs a form."
     }
    },
    {
     "q": "She usually ___ tea in the morning.",
     "opts": [
      "drinks",
      "is drinking",
      "drink"
     ],
     "a": "drinks",
     "why": {
      "is drinking": "{{usually}} عادة، فالبسيط هو الصح.",
      "drink": "مع {{she}} الفعل بياخد {{-s}}."
     },
     "whyEn": {
      "is drinking": "Usually marks a habit, so the simple present.",
      "drink": "With she the verb takes -s."
     }
    },
    {
     "q": "I ___ this book these days.",
     "opts": [
      "read",
      "am reading",
      "reads"
     ],
     "a": "am reading",
     "why": {
      "read": "{{these days}} فترة مؤقتة، فالمستمر أنسب.",
      "reads": "مع {{I}} الفعل من غير {{-s}}."
     },
     "whyEn": {
      "read": "These days marks a temporary period, so the continuous fits better.",
      "reads": "With I the verb has no -s."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ tea every morning. (drink)",
     "accept": [
      "drink"
     ],
     "hint": "عادة",
     "hintEn": "habit",
     "why": "{{every morning}} عادة، فالمضارع البسيط.",
     "whyEn": "Every morning is a habit, so the simple present."
    },
    {
     "q": "She ___ now. (sleep)",
     "accept": [
      "is sleeping"
     ],
     "hint": "دلوقتي",
     "hintEn": "now",
     "why": "{{now}} بتدل على المستمر: {{is sleeping}}.",
     "whyEn": "Now points at the continuous: is sleeping."
    },
    {
     "q": "They usually ___ at home. (eat)",
     "accept": [
      "eat"
     ],
     "hint": "عادة",
     "hintEn": "habit",
     "why": "{{usually}} عادة، فالبسيط.",
     "whyEn": "Usually marks a habit, so the simple present."
    },
    {
     "q": "Look, the bus ___! (come)",
     "accept": [
      "is coming"
     ],
     "hint": "دلوقتي",
     "hintEn": "now",
     "why": "{{Look}} بتدل على حاجة بتحصل دلوقتي: {{is coming}}.",
     "whyEn": "Look points at now: is coming."
    }
   ],
   "produce": [
    {
     "prompt": "Write two sentences: one habit and one happening now.",
     "ar": "اكتب جملتين: واحدة عادة وواحدة بتحصل دلوقتي.",
     "model": "I usually walk to work. Today I am taking the bus."
    },
    {
     "prompt": "Write a sentence with this week and the continuous.",
     "ar": "اكتب جملة فيها this week والمستمر.",
     "model": "I am working late this week."
    },
    {
     "prompt": "Write a sentence about a friend's habit.",
     "ar": "اكتب جملة عن عادة صاحبك.",
     "model": "My friend plays football every Friday."
    }
   ],
   "part": {
    "num": 4,
    "en": "The Present",
    "ar": "الزمن الحاضر"
   },
   "titleArHtml": "الفرق بين المضارعين",
   "slug": "u19.html"
  },
  {
   "id": "a1-r4",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 4",
    "ar": "مراجعة الباب الرابع"
   },
   "summary": [
    {
     "en": "Present simple for habits; he, she and it take -s.",
     "ar": "المضارع البسيط للعادات، و he/she/it بياخدوا -s."
    },
    {
     "en": "don't and doesn't + plain verb for negatives; Do and Does for questions.",
     "ar": "النفي بـ don't و doesn't + الفعل، والسؤال بـ Do و Does."
    },
    {
     "en": "Frequency adverbs go before the main verb and after be.",
     "ar": "ظروف التكرار قبل الفعل الأساسي وبعد be."
    },
    {
     "en": "Present continuous is be + -ing for what is happening now.",
     "ar": "المضارع المستمر be + -ing للحاجة اللي بتحصل دلوقتي."
    }
   ],
   "mistake": {
    "bad": "He don't works and he is work now.",
    "good": "He doesn't work, and he is working now.",
    "ar": "{{he}} بتاخد {{doesn't}} + الفعل من غير {{-s}}، والمستمر محتاج {{is}} + {{-ing}}.",
    "en": "He takes doesn't plus the plain verb, and the continuous needs is plus -ing."
   },
   "examples": [
    {
     "en": "My sister works in a hospital.",
     "ar": "أختي بتشتغل في مستشفى.",
     "target": "works"
    },
    {
     "en": "He doesn't eat meat.",
     "ar": "هو ما بياكلش لحمة.",
     "target": "doesn't"
    },
    {
     "en": "Do you live near here?",
     "ar": "بتسكن قريب من هنا؟",
     "target": "Do"
    },
    {
     "en": "I always drink coffee in the morning.",
     "ar": "أنا دايمًا بشرب قهوة الصبح.",
     "target": "always"
    },
    {
     "en": "They are watching TV now.",
     "ar": "هم بيتفرجوا على التليفزيون دلوقتي.",
     "target": "are watching"
    },
    {
     "en": "She is not working today.",
     "ar": "هي مش بتشتغل النهاردة.",
     "target": "is not working"
    }
   ],
   "choose": [
    {
     "q": "She ___ in a school.",
     "opts": [
      "work",
      "works",
      "working"
     ],
     "a": "works",
     "why": {
      "work": "{{she}} بتاخد {{-s}}.",
      "working": "محتاجة {{is}} قبلها."
     },
     "whyEn": {
      "work": "She takes -s.",
      "working": "It needs is before it."
     }
    },
    {
     "q": "He ___ like fish.",
     "opts": [
      "don't",
      "doesn't",
      "not"
     ],
     "a": "doesn't",
     "why": {
      "don't": "مع {{he}} بنستخدم {{doesn't}}.",
      "not": "{{not}} لوحدها ما بتنفيش فعل."
     },
     "whyEn": {
      "don't": "With he we use doesn't.",
      "not": "Not alone cannot negate a verb."
     }
    },
    {
     "q": "I ___ TV now.",
     "opts": [
      "watch",
      "am watching",
      "watches"
     ],
     "a": "am watching",
     "why": {
      "watch": "{{now}} بتدل على المستمر.",
      "watches": "مع {{I}} الفعل من غير {{-s}}."
     },
     "whyEn": {
      "watch": "Now points at the continuous.",
      "watches": "With I the verb has no -s."
     }
    },
    {
     "q": "She is ___ late.",
     "opts": [
      "always",
      "always is",
      "late always"
     ],
     "a": "always",
     "why": {
      "always is": "مع {{be}} الظرف بعده.",
      "late always": "الظرف بعد {{be}} وقبل الصفة."
     },
     "whyEn": {
      "always is": "With be the adverb comes after it.",
      "late always": "The adverb goes after be, before the adjective."
     }
    },
    {
     "q": "___ they play tennis?",
     "opts": [
      "Do",
      "Does",
      "Are"
     ],
     "a": "Do",
     "why": {
      "Does": "{{they}} بتاخد {{Do}}.",
      "Are": "{{Are}} مع {{be}}."
     },
     "whyEn": {
      "Does": "They takes Do.",
      "Are": "Are belongs to be."
     }
    }
   ],
   "complete": [
    {
     "q": "My father ___ in a bank. (work)",
     "accept": [
      "works"
     ],
     "hint": "he",
     "hintEn": "he",
     "why": "{{my father}} = {{he}}، فبياخد {{-s}}.",
     "whyEn": "My father is he, so the verb takes -s."
    },
    {
     "q": "They ___ football now. (play)",
     "accept": [
      "are playing"
     ],
     "hint": "دلوقتي",
     "hintEn": "now",
     "why": "{{now}} بتدل على المستمر.",
     "whyEn": "Now points at the continuous."
    },
    {
     "q": "She ___ coffee. (نفي)",
     "accept": [
      "doesn't drink",
      "does not drink"
     ],
     "hint": "she + نفي",
     "hintEn": "she, negative",
     "why": "مع {{she}} النفي {{doesn't}} + الفعل.",
     "whyEn": "With she the negative is doesn't plus the plain verb."
    },
    {
     "q": "___ you work here?",
     "accept": [
      "do"
     ],
     "hint": "you",
     "hintEn": "you",
     "why": "مع {{you}} السؤال بـ{{Do}}.",
     "whyEn": "With you the question starts with Do."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences about your week: a habit, a negative and something happening now.",
     "ar": "اكتب تلات جمل عن أسبوعك: عادة، ونفي، وحاجة بتحصل دلوقتي.",
     "model": "I usually start work at nine. I don't work on Friday. This week I am working late."
    },
    {
     "prompt": "Write a question with Do and one with Are.",
     "ar": "اكتب سؤال بـDo وسؤال بـAre.",
     "model": "Do you play football? Are you working now?"
    }
   ],
   "part": {
    "num": 4,
    "en": "The Present",
    "ar": "الزمن الحاضر"
   },
   "titleArHtml": "مراجعة الباب الرابع",
   "slug": "r4.html"
  },
  {
   "id": "a1-20",
   "num": 20,
   "title": {
    "en": "Imperatives",
    "ar": "الأمر والنهي"
   },
   "rule": {
    "en": "For an order or an instruction, use the verb alone with no subject: [[Open]] the door. For the negative, put [[Don't]] first: Don't open the window. Add please to be polite: Please sit down.",
    "ar": "للأمر أو التعليمة بنستخدم الفعل لوحده من غير فاعل: {{Open}} the door. وللنهي بنبدأ بـ{{Don't}}: Don't open the window. و{{please}} بتخلي الكلام أذوق."
   },
   "why": "العربي بيقول «افتح» و«ما تفتحش»، والإنجليزي بيشيل الفاعل خالص وبيبدأ بالفعل، وده اللي بيلخبط الناس إنهم يكتبوا {{You open}}.",
   "whyEn": "English drops the subject completely in an order and starts with the verb, so You open the door sounds like a statement, not an order.",
   "mistake": {
    "bad": "You open the door.",
    "good": "Open the door.",
    "ar": "لو حطيت {{You}} قدام الفعل، الجملة بتبقى خبر مش أمر.",
    "en": "With You in front it becomes a statement about what someone does, not an order."
   },
   "table": {
    "title": "Orders",
    "titleAr": "الأمر والنهي",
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
      "order",
      "verb alone",
      "Close the door."
     ],
     [
      "negative",
      "don't + verb",
      "Don't close it."
     ],
     [
      "polite",
      "please + verb",
      "Please sit down."
     ]
    ]
   },
   "examples": [
    {
     "en": "Open the window, please.",
     "ar": "افتح الشباك لو سمحت.",
     "target": "Open"
    },
    {
     "en": "Don't touch that.",
     "ar": "ما تلمسش ده.",
     "target": "Don't"
    },
    {
     "en": "Sit down and listen.",
     "ar": "اقعد واسمّع.",
     "target": "Sit"
    },
    {
     "en": "Don't be late.",
     "ar": "ما تتأخرش.",
     "target": "Don't"
    },
    {
     "en": "Turn left at the bank.",
     "ar": "خد شمال عند البنك.",
     "target": "Turn"
    },
    {
     "en": "Please help me.",
     "ar": "ساعدني لو سمحت.",
     "target": "help"
    }
   ],
   "choose": [
    {
     "q": "___ the door, please.",
     "opts": [
      "Open",
      "You open",
      "Opening"
     ],
     "a": "Open",
     "why": {
      "You open": "{{You}} بتخلي الجملة خبر مش أمر.",
      "Opening": "{{Opening}} شكل مستمر، والأمر بيبقى الفعل المجرد."
     },
     "whyEn": {
      "You open": "You makes it a statement, not an order.",
      "Opening": "Opening is the -ing form; an order uses the plain verb."
     }
    },
    {
     "q": "___ touch that!",
     "opts": [
      "Not",
      "Don't",
      "No"
     ],
     "a": "Don't",
     "why": {
      "Not": "{{Not}} لوحدها ما تنفيش أمر، لازم {{Don't}}.",
      "No": "{{No}} مش بتنفي فعل، الصح {{Don't}}."
     },
     "whyEn": {
      "Not": "Not alone cannot negate an order; use Don't.",
      "No": "No does not negate a verb; the negative imperative is Don't."
     }
    },
    {
     "q": "___ down and relax.",
     "opts": [
      "Sit",
      "You sit",
      "Sitting"
     ],
     "a": "Sit",
     "why": {
      "You sit": "{{You}} بتحولها لخبر.",
      "Sitting": "{{Sitting}} مش فعل أمر."
     },
     "whyEn": {
      "You sit": "You turns it into a statement.",
      "Sitting": "Sitting is not the imperative form."
     }
    },
    {
     "q": "___ late tomorrow.",
     "opts": [
      "Don't be",
      "Not be",
      "Don't are"
     ],
     "a": "Don't be",
     "why": {
      "Not be": "محتاجة {{Don't}} قبلها.",
      "Don't are": "مع الأمر بنستخدم {{be}} مش {{are}}."
     },
     "whyEn": {
      "Not be": "It needs Don't in front.",
      "Don't are": "The imperative of be is be, not are."
     }
    }
   ],
   "complete": [
    {
     "q": "___ the door, please. (افتح)",
     "accept": [
      "open"
     ],
     "hint": "أمر",
     "hintEn": "an order",
     "why": "الأمر بيبدأ بالفعل المجرد: {{Open}}.",
     "whyEn": "An order starts with the plain verb: Open."
    },
    {
     "q": "___ touch the wall. (نهي)",
     "accept": [
      "don't",
      "do not"
     ],
     "hint": "نهي",
     "hintEn": "negative order",
     "why": "النهي بـ{{Don't}} + الفعل.",
     "whyEn": "The negative imperative is Don't plus the verb."
    },
    {
     "q": "Please ___ me. (ساعد)",
     "accept": [
      "help"
     ],
     "hint": "أمر مؤدب",
     "hintEn": "polite order",
     "why": "بعد {{please}} الفعل المجرد.",
     "whyEn": "After please use the plain verb."
    },
    {
     "q": "___ be late. (نهي)",
     "accept": [
      "don't",
      "do not"
     ],
     "hint": "نهي مع be",
     "hintEn": "negative with be",
     "why": "النهي مع {{be}} بيبقى {{Don't be}}.",
     "whyEn": "The negative with be is Don't be."
    }
   ],
   "produce": [
    {
     "prompt": "Write two instructions for a visitor to your office.",
     "ar": "اكتب تعليمتين لزائر في مكتبك.",
     "model": "Take the lift to the third floor. Don't use the stairs."
    },
    {
     "prompt": "Write a negative order with don't.",
     "ar": "اكتب نهي بـdon't.",
     "model": "Don't open that window."
    },
    {
     "prompt": "Write a polite order with please.",
     "ar": "اكتب أمر مؤدب فيه please.",
     "model": "Please close the door."
    }
   ],
   "part": {
    "num": 5,
    "en": "Imperatives and the Past",
    "ar": "الأمر والزمن الماضي"
   },
   "titleArHtml": "الأمر والنهي",
   "slug": "u20.html"
  },
  {
   "id": "a1-21",
   "num": 21,
   "title": {
    "en": "Was and Were",
    "ar": "was و were"
   },
   "rule": {
    "en": "The past of be is [[was]] with I, he, she and it, and [[were]] with you, we and they. Negative: was not / were not. Question: Was she at home? Were they happy?",
    "ar": "ماضي {{be}} هو {{was}} مع I و he و she و it، و{{were}} مع you و we و they. النفي: was not / were not. السؤال: Was she at home?"
   },
   "why": "زي {{am/is/are}} بالظبط، لكن في الماضي. الغلطة الشائعة إن المتعلم يستخدم {{was}} مع الجمع.",
   "whyEn": "It is the same split as am, is and are, only in the past. The usual mistake is using was with a plural subject.",
   "mistake": {
    "bad": "They was at home.",
    "good": "They were at home.",
    "ar": "{{they}} جمع فبتاخد {{were}} مش {{was}}.",
    "en": "They is plural, so it takes were, not was."
   },
   "table": {
    "title": "was or were",
    "titleAr": "was ولا were",
    "head": {
     "a": "Subject",
     "aAr": "الفاعل",
     "b": "Past",
     "bAr": "الماضي",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "I / he / she / it",
      "was",
      "She was tired."
     ],
     [
      "you / we / they",
      "were",
      "They were late."
     ],
     [
      "negative",
      "wasn't / weren't",
      "I wasn't ready."
     ]
    ]
   },
   "examples": [
    {
     "en": "I was at home last night.",
     "ar": "كنت في البيت امبارح بالليل.",
     "target": "was"
    },
    {
     "en": "They were very happy.",
     "ar": "هم كانوا مبسوطين جدًا.",
     "target": "were"
    },
    {
     "en": "She was not at school yesterday.",
     "ar": "هي ما كانتش في المدرسة امبارح.",
     "target": "was not"
    },
    {
     "en": "Were you at the party?",
     "ar": "كنت في الحفلة؟",
     "target": "Were"
    },
    {
     "en": "It was cold last week.",
     "ar": "كان برد الأسبوع اللي فات.",
     "target": "was"
    },
    {
     "en": "We were in Alexandria last summer.",
     "ar": "كنا في إسكندرية الصيف اللي فات.",
     "target": "were"
    }
   ],
   "choose": [
    {
     "q": "They ___ at home yesterday.",
     "opts": [
      "was",
      "were",
      "are"
     ],
     "a": "were",
     "why": {
      "was": "{{they}} جمع فبتاخد {{were}}.",
      "are": "{{yesterday}} ماضي، فمحتاجين {{were}} مش {{are}}."
     },
     "whyEn": {
      "was": "They is plural, so it takes were.",
      "are": "Yesterday is past, so we need were, not are."
     }
    },
    {
     "q": "I ___ very tired last night.",
     "opts": [
      "was",
      "were",
      "am"
     ],
     "a": "was",
     "why": {
      "were": "مع {{I}} في الماضي بنستخدم {{was}}.",
      "am": "{{last night}} ماضي."
     },
     "whyEn": {
      "were": "With I in the past we use was.",
      "am": "Last night is in the past."
     }
    },
    {
     "q": "___ you at the party?",
     "opts": [
      "Was",
      "Were",
      "Are"
     ],
     "a": "Were",
     "why": {
      "Was": "{{you}} بتاخد {{were}}.",
      "Are": "الجملة في الماضي، فمحتاجة {{Were}}."
     },
     "whyEn": {
      "Was": "You takes were.",
      "Are": "The sentence is in the past, so Were."
     }
    },
    {
     "q": "It ___ cold last week.",
     "opts": [
      "was",
      "were",
      "is"
     ],
     "a": "was",
     "why": {
      "were": "{{it}} مفرد فبياخد {{was}}.",
      "is": "{{last week}} ماضي."
     },
     "whyEn": {
      "were": "It is singular and takes was.",
      "is": "Last week is in the past."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ at home yesterday.",
     "accept": [
      "was"
     ],
     "hint": "I",
     "hintEn": "I",
     "why": "مع {{I}} في الماضي: {{was}}.",
     "whyEn": "With I in the past: was."
    },
    {
     "q": "They ___ very happy.",
     "accept": [
      "were"
     ],
     "hint": "they",
     "hintEn": "they",
     "why": "مع {{they}}: {{were}}.",
     "whyEn": "With they: were."
    },
    {
     "q": "She ___ not at school.",
     "accept": [
      "was"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "مع {{she}} في الماضي: {{was not}}.",
     "whyEn": "With she in the past: was not."
    },
    {
     "q": "___ you at the club last night?",
     "accept": [
      "were"
     ],
     "hint": "you",
     "hintEn": "you",
     "why": "مع {{you}} في السؤال: {{Were}}.",
     "whyEn": "With you in a question: Were."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with was about yesterday.",
     "ar": "اكتب جملة فيها was عن امبارح.",
     "model": "I was at home yesterday evening."
    },
    {
     "prompt": "Write a negative sentence with weren't.",
     "ar": "اكتب جملة نفي فيها weren't.",
     "model": "They weren't at the party."
    },
    {
     "prompt": "Write a question with Were.",
     "ar": "اكتب سؤال يبدأ بـWere.",
     "model": "Were you at school yesterday?"
    }
   ],
   "part": {
    "num": 5,
    "en": "Imperatives and the Past",
    "ar": "الأمر والزمن الماضي"
   },
   "titleArHtml": "<bdi class=\"tok\">was</bdi> و <bdi class=\"tok\">were</bdi>",
   "slug": "u21.html"
  },
  {
   "id": "a1-22",
   "num": 22,
   "title": {
    "en": "Past Simple: Regular Verbs",
    "ar": "الماضي البسيط: الأفعال المنتظمة"
   },
   "rule": {
    "en": "For regular verbs, add [[-ed]] for the past: work → worked, play → played, visit → visited. The form is the same for every subject: I worked, she worked, they worked.",
    "ar": "الأفعال المنتظمة بتاخد {{-ed}} في الماضي: work → worked, visit → visited. والشكل واحد مع كل الفاعلين: I worked, she worked, they worked."
   },
   "why": "العربي بيغيّر الفعل مع كل ضمير، والإنجليزي في الماضي المنتظم بيستخدم شكل واحد لكل الضمائر، فما بنحطش {{-s}} هنا.",
   "whyEn": "One past form serves every subject, so nothing changes for he or she. Adding -s to a past verb is the error to avoid.",
   "mistake": {
    "bad": "She workeds yesterday.",
    "good": "She worked yesterday.",
    "ar": "الماضي المنتظم بياخد {{-ed}} مرة واحدة بس، وما بياخدش {{-s}} كمان.",
    "en": "A regular past verb takes -ed once, and never takes -s as well."
   },
   "table": {
    "title": "Adding -ed",
    "titleAr": "إضافة -ed",
    "head": {
     "a": "Verb",
     "aAr": "الفعل",
     "b": "Past",
     "bAr": "الماضي",
     "c": "Rule",
     "cAr": "القاعدة"
    },
    "rows": [
     [
      "work",
      "worked",
      "add -ed"
     ],
     [
      "live",
      "lived",
      "add -d after e"
     ],
     [
      "study",
      "studied",
      "y → ied"
     ]
    ]
   },
   "examples": [
    {
     "en": "I worked late yesterday.",
     "ar": "اشتغلت لوقت متأخر امبارح.",
     "target": "worked"
    },
    {
     "en": "She visited her aunt last week.",
     "ar": "هي زارت خالتها الأسبوع اللي فات.",
     "target": "visited"
    },
    {
     "en": "We played football on Friday.",
     "ar": "لعبنا كورة يوم الجمعة.",
     "target": "played"
    },
    {
     "en": "They lived in Cairo for ten years.",
     "ar": "هم عاشوا في القاهرة عشر سنين.",
     "target": "lived"
    },
    {
     "en": "He studied English at school.",
     "ar": "هو درس إنجليزي في المدرسة.",
     "target": "studied"
    },
    {
     "en": "I called you this morning.",
     "ar": "كلمتك الصبح النهاردة.",
     "target": "called"
    }
   ],
   "choose": [
    {
     "q": "She ___ her aunt last week.",
     "opts": [
      "visit",
      "visited",
      "visits"
     ],
     "a": "visited",
     "why": {
      "visit": "{{last week}} ماضي، فالفعل بياخد {{-ed}}.",
      "visits": "{{visits}} مضارع، والجملة في الماضي."
     },
     "whyEn": {
      "visit": "Last week is past, so the verb takes -ed.",
      "visits": "Visits is present, and this sentence is past."
     }
    },
    {
     "q": "They ___ football yesterday.",
     "opts": [
      "played",
      "play",
      "playd"
     ],
     "a": "played",
     "why": {
      "play": "{{yesterday}} ماضي.",
      "playd": "{{play}} بتنتهي بحرف متحرك + y، فبتاخد {{-ed}} عادي."
     },
     "whyEn": {
      "play": "Yesterday is past.",
      "playd": "Play ends in a vowel + y, so it takes -ed normally."
     }
    },
    {
     "q": "He ___ English at school.",
     "opts": [
      "studyed",
      "studied",
      "studies"
     ],
     "a": "studied",
     "why": {
      "studyed": "{{study}} ساكن + y، فبتتحول لـ{{studied}}.",
      "studies": "{{studies}} مضارع مع {{he}}، والجملة ماضية."
     },
     "whyEn": {
      "studyed": "Study ends in consonant + y, so it becomes studied.",
      "studies": "That is the present with he; this sentence is past."
     }
    },
    {
     "q": "We ___ in Cairo for ten years.",
     "opts": [
      "lived",
      "live",
      "liveded"
     ],
     "a": "lived",
     "why": {
      "live": "الجملة عن الماضي، فمحتاجة {{lived}}.",
      "liveded": "{{live}} بتنتهي بـe، فبنضيف {{-d}} بس."
     },
     "whyEn": {
      "live": "The sentence is about the past, so lived.",
      "liveded": "Live already ends in e, so add only -d."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ late yesterday. (work)",
     "accept": [
      "worked"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{work}} + {{-ed}} = {{worked}}.",
     "whyEn": "Work plus -ed is worked."
    },
    {
     "q": "She ___ her grandmother. (visit)",
     "accept": [
      "visited"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{visit}} + {{-ed}} = {{visited}}.",
     "whyEn": "Visit plus -ed is visited."
    },
    {
     "q": "They ___ tennis yesterday. (play)",
     "accept": [
      "played"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{play}} + {{-ed}} = {{played}}.",
     "whyEn": "Play plus -ed is played."
    },
    {
     "q": "He ___ for the exam. (study)",
     "accept": [
      "studied"
     ],
     "hint": "ساكن + y",
     "hintEn": "consonant + y",
     "why": "{{study}} بتتحول لـ{{studied}}.",
     "whyEn": "Study becomes studied."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence about what you did yesterday.",
     "ar": "اكتب جملة عن اللي عملته امبارح.",
     "model": "I visited my uncle yesterday."
    },
    {
     "prompt": "Write a sentence with a verb ending in -ied.",
     "ar": "اكتب جملة فيها فعل بينتهي بـ-ied.",
     "model": "She studied all night."
    },
    {
     "prompt": "Write a sentence about last week with a regular verb.",
     "ar": "اكتب جملة عن الأسبوع اللي فات بفعل منتظم.",
     "model": "We played football last Friday."
    }
   ],
   "part": {
    "num": 5,
    "en": "Imperatives and the Past",
    "ar": "الأمر والزمن الماضي"
   },
   "titleArHtml": "الماضي البسيط: الأفعال المنتظمة",
   "slug": "u22.html"
  },
  {
   "id": "a1-23",
   "num": 23,
   "title": {
    "en": "Past Simple: Irregular Verbs",
    "ar": "الماضي البسيط: الأفعال الشاذة"
   },
   "rule": {
    "en": "Many common verbs do not take -ed. They change completely: go → [[went]], see → [[saw]], eat → [[ate]], have → [[had]], buy → [[bought]], come → [[came]]. The past form is the same for every subject.",
    "ar": "فيه أفعال شائعة ما بتاخدش {{-ed}}، بتتغير خالص: go → {{went}}، see → {{saw}}، eat → {{ate}}، have → {{had}}. والشكل واحد مع كل الفاعلين."
   },
   "why": "مافيش قاعدة ثابتة للأفعال الشاذة، فبتتحفظ بالاستخدام. والغلطة الشائعة إنك تضيف {{-ed}} على فعل شاذ: {{goed}}.",
   "whyEn": "There is no rule for irregular verbs, so they are learned by use. The common error is adding -ed to one: goed and buyed are wrong.",
   "mistake": {
    "bad": "I goed to the market and buyed some fruit.",
    "good": "I went to the market and bought some fruit.",
    "ar": "{{go}} ماضيها {{went}}، و{{buy}} ماضيها {{bought}}، وما بياخدوش {{-ed}}.",
    "en": "Go becomes went and buy becomes bought. Neither takes -ed."
   },
   "table": {
    "title": "Common irregulars",
    "titleAr": "أفعال شاذة شائعة",
    "head": {
     "a": "Present",
     "aAr": "المضارع",
     "b": "Past",
     "bAr": "الماضي",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "go / see",
      "went / saw",
      "I went, I saw."
     ],
     [
      "eat / have",
      "ate / had",
      "She ate, she had."
     ],
     [
      "buy / come",
      "bought / came",
      "They bought, they came."
     ]
    ]
   },
   "examples": [
    {
     "en": "I went to the market yesterday.",
     "ar": "رحت السوق امبارح.",
     "target": "went"
    },
    {
     "en": "She saw her friend at the club.",
     "ar": "هي شافت صاحبتها في النادي.",
     "target": "saw"
    },
    {
     "en": "We ate lunch at two.",
     "ar": "أكلنا الغدا الساعة اتنين.",
     "target": "ate"
    },
    {
     "en": "He had a good time.",
     "ar": "هو قضى وقت حلو.",
     "target": "had"
    },
    {
     "en": "They bought a new car.",
     "ar": "هم اشتروا عربية جديدة.",
     "target": "bought"
    },
    {
     "en": "My parents came to visit us.",
     "ar": "أهلي جم يزورونا.",
     "target": "came"
    }
   ],
   "choose": [
    {
     "q": "I ___ to the market yesterday.",
     "opts": [
      "goed",
      "went",
      "go"
     ],
     "a": "went",
     "why": {
      "goed": "{{go}} فعل شاذ، ماضيه {{went}}.",
      "go": "{{yesterday}} ماضي، فمحتاجين {{went}}."
     },
     "whyEn": {
      "goed": "Go is irregular: its past is went.",
      "go": "Yesterday is past, so we need went."
     }
    },
    {
     "q": "She ___ her friend at the club.",
     "opts": [
      "saw",
      "seed",
      "sees"
     ],
     "a": "saw",
     "why": {
      "seed": "{{see}} ماضيها {{saw}}، مش {{seed}}.",
      "sees": "{{sees}} مضارع، والجملة ماضية."
     },
     "whyEn": {
      "seed": "See has the past saw, not seed.",
      "sees": "Sees is present; this sentence is past."
     }
    },
    {
     "q": "We ___ lunch at two.",
     "opts": [
      "eated",
      "ate",
      "eat"
     ],
     "a": "ate",
     "why": {
      "eated": "{{eat}} ماضيها {{ate}}.",
      "eat": "الجملة في الماضي."
     },
     "whyEn": {
      "eated": "Eat has the past ate.",
      "eat": "The sentence is in the past."
     }
    },
    {
     "q": "They ___ a new car last month.",
     "opts": [
      "buyed",
      "bought",
      "buy"
     ],
     "a": "bought",
     "why": {
      "buyed": "{{buy}} ماضيها {{bought}}.",
      "buy": "{{last month}} ماضي."
     },
     "whyEn": {
      "buyed": "Buy has the past bought.",
      "buy": "Last month is past."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ to Cairo yesterday. (go)",
     "accept": [
      "went"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "{{go}} → {{went}}.",
     "whyEn": "Go becomes went."
    },
    {
     "q": "She ___ a film last night. (see)",
     "accept": [
      "saw"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "{{see}} → {{saw}}.",
     "whyEn": "See becomes saw."
    },
    {
     "q": "We ___ dinner at eight. (eat)",
     "accept": [
      "ate"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "{{eat}} → {{ate}}.",
     "whyEn": "Eat becomes ate."
    },
    {
     "q": "He ___ a new phone. (buy)",
     "accept": [
      "bought"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "{{buy}} → {{bought}}.",
     "whyEn": "Buy becomes bought."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with went.",
     "ar": "اكتب جملة فيها went.",
     "model": "I went to the club yesterday."
    },
    {
     "prompt": "Write a sentence with bought.",
     "ar": "اكتب جملة فيها bought.",
     "model": "She bought a new dress."
    },
    {
     "prompt": "Write a sentence about last weekend with an irregular verb.",
     "ar": "اكتب جملة عن الويك إند اللي فات بفعل شاذ.",
     "model": "We saw our friends and had dinner together."
    }
   ],
   "part": {
    "num": 5,
    "en": "Imperatives and the Past",
    "ar": "الأمر والزمن الماضي"
   },
   "titleArHtml": "الماضي البسيط: الأفعال الشاذة",
   "slug": "u23.html"
  },
  {
   "id": "a1-24",
   "num": 24,
   "title": {
    "en": "Past Simple: Negative and Questions",
    "ar": "الماضي البسيط: النفي والسؤال"
   },
   "rule": {
    "en": "Use [[didn't]] + the plain verb for the negative: I didn't go, she didn't see it. Use [[Did]] + subject + plain verb for a question: Did you go? Did she see it? The main verb stays in its plain form.",
    "ar": "النفي بـ{{didn't}} + الفعل الأصلي: I didn't go. والسؤال بـ{{Did}} + الفاعل + الفعل الأصلي: Did you go? والفعل الأساسي بيرجع لأصله."
   },
   "why": "{{did}} هي اللي شايلة الماضي، فالفعل بعدها بيرجع مضارع: {{Did you went}} غلط، الصح {{Did you go}}.",
   "whyEn": "Did carries the past, so the main verb goes back to its plain form. Did you went is wrong; did you go is right.",
   "mistake": {
    "bad": "I didn't went to school.",
    "good": "I didn't go to school.",
    "ar": "{{didn't}} فيها الماضي خلاص، فالفعل بعدها بيبقى أصلي من غير {{-ed}}.",
    "en": "Didn't already marks the past, so the verb after it stays plain."
   },
   "table": {
    "title": "did",
    "titleAr": "did",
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
      "negative",
      "didn't + verb",
      "I didn't go."
     ],
     [
      "question",
      "Did + subject + verb",
      "Did you go?"
     ],
     [
      "short answer",
      "Yes, I did / No, I didn't",
      "—"
     ]
    ]
   },
   "examples": [
    {
     "en": "I didn't go to school yesterday.",
     "ar": "ما رحتش المدرسة امبارح.",
     "target": "didn't go"
    },
    {
     "en": "She didn't see the film.",
     "ar": "هي ما شافتش الفيلم.",
     "target": "didn't see"
    },
    {
     "en": "Did you eat breakfast?",
     "ar": "فطرت؟",
     "target": "Did you eat"
    },
    {
     "en": "Did they come to the party?",
     "ar": "هم جم الحفلة؟",
     "target": "Did they come"
    },
    {
     "en": "He didn't call me.",
     "ar": "هو ما كلمنيش.",
     "target": "didn't call"
    },
    {
     "en": "Did she like the gift?",
     "ar": "هي عجبها الهدية؟",
     "target": "Did she like"
    }
   ],
   "choose": [
    {
     "q": "I ___ to school yesterday.",
     "opts": [
      "didn't went",
      "didn't go",
      "don't go"
     ],
     "a": "didn't go",
     "why": {
      "didn't went": "بعد {{didn't}} الفعل بيرجع أصلي: {{go}}.",
      "don't go": "{{yesterday}} ماضي، فمحتاجين {{didn't}}."
     },
     "whyEn": {
      "didn't went": "After didn't the verb goes back to go.",
      "don't go": "Yesterday is past, so we need didn't."
     }
    },
    {
     "q": "___ you eat breakfast?",
     "opts": [
      "Did",
      "Do",
      "Were"
     ],
     "a": "Did",
     "why": {
      "Do": "{{Do}} للحاضر، والجملة عن الماضي.",
      "Were": "{{Were}} مع {{be}}، والفعل هنا {{eat}}."
     },
     "whyEn": {
      "Do": "Do is for the present; this is about the past.",
      "Were": "Were belongs to be; the verb here is eat."
     }
    },
    {
     "q": "She ___ see the film.",
     "opts": [
      "didn't",
      "doesn't",
      "not"
     ],
     "a": "didn't",
     "why": {
      "doesn't": "{{doesn't}} للحاضر، والجملة ماضية.",
      "not": "{{not}} لوحدها ما بتنفيش فعل عادي."
     },
     "whyEn": {
      "doesn't": "Doesn't is present; this sentence is past.",
      "not": "Not alone cannot negate a normal verb."
     }
    },
    {
     "q": "Did they ___ to the party?",
     "opts": [
      "came",
      "come",
      "coming"
     ],
     "a": "come",
     "why": {
      "came": "بعد {{Did}} الفعل بيرجع أصلي: {{come}}.",
      "coming": "{{coming}} مش الشكل المطلوب بعد {{Did}}."
     },
     "whyEn": {
      "came": "After Did the verb returns to its plain form: come.",
      "coming": "Coming is not the form used after Did."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ go yesterday. (نفي)",
     "accept": [
      "didn't",
      "did not"
     ],
     "hint": "نفي ماضي",
     "hintEn": "past negative",
     "why": "النفي في الماضي {{didn't}} + الفعل.",
     "whyEn": "The past negative is didn't plus the plain verb."
    },
    {
     "q": "___ you see him?",
     "accept": [
      "did"
     ],
     "hint": "سؤال ماضي",
     "hintEn": "past question",
     "why": "السؤال في الماضي بـ{{Did}}.",
     "whyEn": "A past question starts with Did."
    },
    {
     "q": "She ___ come to the party. (نفي)",
     "accept": [
      "didn't",
      "did not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "{{didn't}} + {{come}}.",
     "whyEn": "Didn't plus come."
    },
    {
     "q": "Did they ___ the match? (watch)",
     "accept": [
      "watch"
     ],
     "hint": "بعد did",
     "hintEn": "after did",
     "why": "بعد {{Did}} الفعل أصلي: {{watch}}.",
     "whyEn": "After Did the verb stays plain: watch."
    }
   ],
   "produce": [
    {
     "prompt": "Write a negative sentence about yesterday.",
     "ar": "اكتب جملة نفي عن امبارح.",
     "model": "I didn't go to work yesterday."
    },
    {
     "prompt": "Write a question with Did.",
     "ar": "اكتب سؤال يبدأ بـDid.",
     "model": "Did you see the match last night?"
    },
    {
     "prompt": "Write a question with Did and a short answer.",
     "ar": "اكتب سؤال بـDid وجواب قصير.",
     "model": "Did she call you? No, she didn't."
    }
   ],
   "part": {
    "num": 5,
    "en": "Imperatives and the Past",
    "ar": "الأمر والزمن الماضي"
   },
   "titleArHtml": "الماضي البسيط: النفي والسؤال",
   "slug": "u24.html"
  },
  {
   "id": "a1-r5",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 5",
    "ar": "مراجعة الباب الخامس"
   },
   "summary": [
    {
     "en": "Imperatives start with the verb, and don't makes them negative.",
     "ar": "الأمر بيبدأ بالفعل، والنهي بـ don't."
    },
    {
     "en": "was with I, he, she, it; were with you, we, they.",
     "ar": "was مع I/he/she/it، و were مع you/we/they."
    },
    {
     "en": "Regular past verbs take -ed; irregular verbs change completely.",
     "ar": "الماضي المنتظم بياخد -ed، والشاذ بيتغير خالص."
    },
    {
     "en": "didn't + plain verb for negatives, Did + subject + plain verb for questions.",
     "ar": "النفي didn't + الفعل، والسؤال Did + الفاعل + الفعل."
    }
   ],
   "mistake": {
    "bad": "He didn't went and they was late.",
    "good": "He didn't go, and they were late.",
    "ar": "بعد {{didn't}} الفعل أصلي، و{{they}} بتاخد {{were}}.",
    "en": "After didn't the verb is plain, and they takes were."
   },
   "examples": [
    {
     "en": "Please close the window.",
     "ar": "اقفل الشباك لو سمحت.",
     "target": "close"
    },
    {
     "en": "They were at the club last night.",
     "ar": "كانوا في النادي امبارح.",
     "target": "were"
    },
    {
     "en": "She visited her aunt on Friday.",
     "ar": "هي زارت خالتها يوم الجمعة.",
     "target": "visited"
    },
    {
     "en": "We went to Alexandria last summer.",
     "ar": "رحنا إسكندرية الصيف اللي فات.",
     "target": "went"
    },
    {
     "en": "I didn't see the film.",
     "ar": "ما شفتش الفيلم.",
     "target": "didn't see"
    },
    {
     "en": "Did you eat breakfast?",
     "ar": "فطرت؟",
     "target": "Did you eat"
    }
   ],
   "choose": [
    {
     "q": "They ___ at home yesterday.",
     "opts": [
      "was",
      "were",
      "are"
     ],
     "a": "were",
     "why": {
      "was": "{{they}} بتاخد {{were}}.",
      "are": "الجملة ماضية."
     },
     "whyEn": {
      "was": "They takes were.",
      "are": "The sentence is past."
     }
    },
    {
     "q": "I ___ to the market yesterday.",
     "opts": [
      "goed",
      "went",
      "go"
     ],
     "a": "went",
     "why": {
      "goed": "{{go}} شاذ: {{went}}.",
      "go": "الجملة ماضية."
     },
     "whyEn": {
      "goed": "Go is irregular: went.",
      "go": "The sentence is past."
     }
    },
    {
     "q": "She ___ come to the party.",
     "opts": [
      "didn't",
      "doesn't",
      "not"
     ],
     "a": "didn't",
     "why": {
      "doesn't": "الجملة ماضية.",
      "not": "محتاجة {{didn't}}."
     },
     "whyEn": {
      "doesn't": "The sentence is past.",
      "not": "It needs didn't."
     }
    },
    {
     "q": "___ the door, please.",
     "opts": [
      "Open",
      "You open",
      "Opening"
     ],
     "a": "Open",
     "why": {
      "You open": "{{You}} بتحولها لخبر.",
      "Opening": "الأمر بالفعل المجرد."
     },
     "whyEn": {
      "You open": "You makes it a statement.",
      "Opening": "The imperative uses the plain verb."
     }
    },
    {
     "q": "Did they ___ the match?",
     "opts": [
      "watched",
      "watch",
      "watching"
     ],
     "a": "watch",
     "why": {
      "watched": "بعد {{Did}} الفعل أصلي.",
      "watching": "بعد {{Did}} الفعل أصلي."
     },
     "whyEn": {
      "watched": "After Did the verb is plain.",
      "watching": "After Did the verb is plain."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ at home last night.",
     "accept": [
      "was"
     ],
     "hint": "I",
     "hintEn": "I",
     "why": "مع {{I}}: {{was}}.",
     "whyEn": "With I: was."
    },
    {
     "q": "They ___ football yesterday. (play)",
     "accept": [
      "played"
     ],
     "hint": "منتظم",
     "hintEn": "regular",
     "why": "{{play}} + {{-ed}}.",
     "whyEn": "Play plus -ed."
    },
    {
     "q": "She ___ a new phone. (buy)",
     "accept": [
      "bought"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "{{buy}} → {{bought}}.",
     "whyEn": "Buy becomes bought."
    },
    {
     "q": "I ___ go yesterday. (نفي)",
     "accept": [
      "didn't",
      "did not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "{{didn't}} + الفعل الأصلي.",
     "whyEn": "Didn't plus the plain verb."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences about last weekend: one with was or were, one regular past, one irregular past.",
     "ar": "اكتب تلات جمل عن الويك إند: واحدة بـwas/were، وواحدة فعل منتظم، وواحدة فعل شاذ.",
     "model": "I was at home on Friday. I visited my cousin. We ate lunch together."
    },
    {
     "prompt": "Write a negative past sentence and a past question.",
     "ar": "اكتب جملة نفي في الماضي وسؤال في الماضي.",
     "model": "I didn't watch the match. Did you see it?"
    }
   ],
   "part": {
    "num": 5,
    "en": "Imperatives and the Past",
    "ar": "الأمر والزمن الماضي"
   },
   "titleArHtml": "مراجعة الباب الخامس",
   "slug": "r5.html"
  },
  {
   "id": "a1-25",
   "num": 25,
   "title": {
    "en": "Can and Can't",
    "ar": "can: القدرة والإذن"
   },
   "rule": {
    "en": "Use [[can]] + the plain verb for ability and permission: I can swim, you can sit here. The negative is [[can't]]: I can't swim. For a question put can first: Can you swim? Can never takes -s or to.",
    "ar": "بنستخدم {{can}} + الفعل الأصلي للقدرة والإذن: I can swim. والنفي {{can't}}: I can't swim. والسؤال بتقديم {{can}}: Can you swim? و{{can}} ما بتاخدش {{-s}} ولا {{to}}."
   },
   "why": "{{can}} ما بتتغيرش مع الفاعل زي باقي الأفعال، والفعل بعدها بيبقى أصلي: {{She can swim}} مش {{She cans swim}}.",
   "whyEn": "Can never changes with the subject, and the verb after it stays plain: she can swim, never she cans swim.",
   "mistake": {
    "bad": "She cans speak English.",
    "good": "She can speak English.",
    "ar": "{{can}} ما بتاخدش {{-s}}، والفعل بعدها أصلي.",
    "en": "Can never takes -s, and the verb after it stays plain."
   },
   "table": {
    "title": "can",
    "titleAr": "can",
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
      "ability",
      "can + verb",
      "I can swim."
     ],
     [
      "negative",
      "can't + verb",
      "I can't swim."
     ],
     [
      "question",
      "Can + subject + verb",
      "Can you swim?"
     ]
    ]
   },
   "examples": [
    {
     "en": "I can swim very well.",
     "ar": "أنا بعرف أعوم كويس.",
     "target": "can swim"
    },
    {
     "en": "She can speak three languages.",
     "ar": "هي بتعرف تتكلم تلات لغات.",
     "target": "can speak"
    },
    {
     "en": "We can't come today.",
     "ar": "إحنا ما نفعش نيجي النهاردة.",
     "target": "can't come"
    },
    {
     "en": "Can you help me?",
     "ar": "تقدر تساعدني؟",
     "target": "Can you help"
    },
    {
     "en": "He can play the guitar.",
     "ar": "هو بيعرف يلعب جيتار.",
     "target": "can play"
    },
    {
     "en": "You can sit here.",
     "ar": "ممكن تقعد هنا.",
     "target": "can sit"
    }
   ],
   "choose": [
    {
     "q": "She ___ speak English.",
     "opts": [
      "can",
      "cans",
      "can to"
     ],
     "a": "can",
     "why": {
      "cans": "{{can}} ما بتاخدش {{-s}} أبدًا.",
      "can to": "بعد {{can}} الفعل بييجي من غير {{to}}."
     },
     "whyEn": {
      "cans": "Can never takes -s.",
      "can to": "After can the verb comes without to."
     }
    },
    {
     "q": "I ___ swim.",
     "opts": [
      "can't",
      "don't can",
      "not can"
     ],
     "a": "can't",
     "why": {
      "don't can": "{{can}} نفيها {{can't}}، وما بنستخدمش {{don't}} معاها.",
      "not can": "الترتيب {{can't}} كلمة واحدة."
     },
     "whyEn": {
      "don't can": "Can negates as can't; do not use don't with it.",
      "not can": "The negative is the single word can't."
     }
    },
    {
     "q": "___ you play tennis?",
     "opts": [
      "Can",
      "Are",
      "Is"
     ],
     "a": "Can",
     "why": {
      "Do": "مع {{can}} السؤال بتبدأ بـ{{Can}}.",
      "Are": "{{Are}} مع {{be}}، وهنا {{play}}."
     },
     "whyEn": {
      "Do": "With can the question starts with Can.",
      "Are": "Are belongs to be; the verb here is play."
     }
    },
    {
     "q": "He ___ the guitar very well.",
     "opts": [
      "can play",
      "can plays",
      "cans play"
     ],
     "a": "can play",
     "why": {
      "can plays": "الفعل بعد {{can}} بيبقى أصلي: {{play}}.",
      "cans play": "{{can}} ما بتاخدش {{-s}}."
     },
     "whyEn": {
      "can plays": "After can the verb stays plain: play.",
      "cans play": "Can never takes -s."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ swim. (أقدر)",
     "accept": [
      "can"
     ],
     "hint": "قدرة",
     "hintEn": "ability",
     "why": "القدرة بـ{{can}} + الفعل.",
     "whyEn": "Ability is can plus the verb."
    },
    {
     "q": "She ___ come today. (ما تقدرش)",
     "accept": [
      "can't",
      "cannot",
      "can not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "نفي {{can}} هو {{can't}}.",
     "whyEn": "The negative of can is can't."
    },
    {
     "q": "___ you help me?",
     "accept": [
      "can"
     ],
     "hint": "سؤال",
     "hintEn": "question",
     "why": "السؤال بـ{{Can}} + الفاعل.",
     "whyEn": "A question starts with Can plus the subject."
    },
    {
     "q": "He can ___ English. (speak)",
     "accept": [
      "speak"
     ],
     "hint": "بعد can",
     "hintEn": "after can",
     "why": "بعد {{can}} الفعل أصلي: {{speak}}.",
     "whyEn": "After can the verb is plain: speak."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence about something you can do.",
     "ar": "اكتب جملة عن حاجة بتعرف تعملها.",
     "model": "I can swim very well."
    },
    {
     "prompt": "Write a sentence about something you can't do.",
     "ar": "اكتب جملة عن حاجة ما بتعرفش تعملها.",
     "model": "I can't drive a car."
    },
    {
     "prompt": "Write a question with Can you ...?",
     "ar": "اكتب سؤال يبدأ بـ Can you.",
     "model": "Can you speak French?"
    }
   ],
   "part": {
    "num": 6,
    "en": "Modals and the Future",
    "ar": "الأفعال الناقصة والمستقبل"
   },
   "titleArHtml": "<bdi class=\"tok\">can:</bdi> القدرة والإذن",
   "slug": "u25.html"
  },
  {
   "id": "a1-26",
   "num": 26,
   "title": {
    "en": "Must and Mustn't",
    "ar": "must: الوجوب والمنع"
   },
   "rule": {
    "en": "Use [[must]] for something necessary or a rule: You must wear a seat belt. Use [[mustn't]] for something forbidden: You mustn't smoke here. Like can, must takes the plain verb and never changes.",
    "ar": "{{must}} للواجب أو القاعدة: You must wear a seat belt. و{{mustn't}} للممنوع: You mustn't smoke here. وزي {{can}}، {{must}} بتاخد الفعل الأصلي وما بتتغيرش."
   },
   "why": "{{mustn't}} مش معناها «مش لازم» زي ما الناس بتفتكر، معناها «ممنوع». اللي مش لازم بنقول عليه {{don't have to}}.",
   "whyEn": "Mustn't does not mean not necessary; it means forbidden. For something you simply do not need to do, say don't have to.",
   "mistake": {
    "bad": "You mustn't come if you are tired.",
    "good": "You don't have to come if you are tired.",
    "ar": "لو المقصود «مش لازم»، استخدم {{don't have to}}. {{mustn't}} معناها ممنوع.",
    "en": "If you mean it is not necessary, use don't have to. Mustn't means it is forbidden."
   },
   "table": {
    "title": "must or mustn't",
    "titleAr": "must ولا mustn't",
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
      "necessary",
      "must + verb",
      "You must wear a helmet."
     ],
     [
      "forbidden",
      "mustn't + verb",
      "You mustn't park here."
     ],
     [
      "not necessary",
      "don't have to",
      "You don't have to come."
     ]
    ]
   },
   "examples": [
    {
     "en": "You must wear a seat belt.",
     "ar": "لازم تلبس حزام الأمان.",
     "target": "must wear"
    },
    {
     "en": "You mustn't smoke here.",
     "ar": "ممنوع تدخن هنا.",
     "target": "mustn't smoke"
    },
    {
     "en": "We must finish the work today.",
     "ar": "لازم نخلص الشغل النهاردة.",
     "target": "must finish"
    },
    {
     "en": "You mustn't be late again.",
     "ar": "ممنوع تتأخر تاني.",
     "target": "mustn't be"
    },
    {
     "en": "She must study for the exam.",
     "ar": "لازم تذاكر للامتحان.",
     "target": "must study"
    },
    {
     "en": "You don't have to come early.",
     "ar": "مش لازم تيجي بدري.",
     "target": "don't have to"
    }
   ],
   "choose": [
    {
     "q": "You ___ wear a helmet on a motorbike.",
     "opts": [
      "must",
      "mustn't",
      "aren't"
     ],
     "a": "must",
     "why": {
      "mustn't": "{{mustn't}} معناها ممنوع، والخوذة واجبة.",
      "don't": "{{don't}} لوحدها ما بتوضحش الوجوب."
     },
     "whyEn": {
      "mustn't": "Mustn't means forbidden, but a helmet is required.",
      "don't": "Don't alone does not express a requirement."
     }
    },
    {
     "q": "You ___ smoke in the hospital.",
     "opts": [
      "must",
      "mustn't",
      "don't have to"
     ],
     "a": "mustn't",
     "why": {
      "must": "{{must}} معناها لازم، والتدخين ممنوع.",
      "don't have to": "{{don't have to}} معناها مش لازم، لكن هنا ممنوع."
     },
     "whyEn": {
      "must": "Must means necessary, but smoking here is forbidden.",
      "don't have to": "That means not necessary; this is forbidden."
     }
    },
    {
     "q": "It's Saturday, so you ___ get up early.",
     "opts": [
      "mustn't",
      "don't have to",
      "must"
     ],
     "a": "don't have to",
     "why": {
      "mustn't": "{{mustn't}} معناها ممنوع، والصح إنه مش لازم.",
      "must": "{{must}} معناها لازم، والجملة بتقول العكس."
     },
     "whyEn": {
      "mustn't": "Mustn't means forbidden; here it is simply not necessary.",
      "must": "Must means necessary, which is the opposite of the sentence."
     }
    },
    {
     "q": "We ___ finish this today.",
     "opts": [
      "must",
      "mustn't",
      "not must"
     ],
     "a": "must",
     "why": {
      "mustn't": "{{mustn't}} ممنوع، والجملة عن واجب.",
      "not must": "النفي بيبقى {{mustn't}} مش {{not must}}."
     },
     "whyEn": {
      "mustn't": "Mustn't is forbidden; this sentence is about a duty.",
      "not must": "The negative is mustn't, not not must."
     }
    }
   ],
   "complete": [
    {
     "q": "You ___ wear a seat belt. (واجب)",
     "accept": [
      "must"
     ],
     "hint": "واجب",
     "hintEn": "necessary",
     "why": "الواجب بـ{{must}}.",
     "whyEn": "Necessity is must."
    },
    {
     "q": "You ___ park here. (ممنوع)",
     "accept": [
      "mustn't",
      "must not"
     ],
     "hint": "ممنوع",
     "hintEn": "forbidden",
     "why": "الممنوع بـ{{mustn't}}.",
     "whyEn": "Something forbidden is mustn't."
    },
    {
     "q": "We ___ go now. (واجب)",
     "accept": [
      "must"
     ],
     "hint": "واجب",
     "hintEn": "necessary",
     "why": "{{must}} + الفعل الأصلي.",
     "whyEn": "Must plus the plain verb."
    },
    {
     "q": "You ___ come if you are busy. (مش لازم)",
     "accept": [
      "don't have to",
      "do not have to"
     ],
     "hint": "مش لازم",
     "hintEn": "not necessary",
     "why": "«مش لازم» = {{don't have to}}، مش {{mustn't}}.",
     "whyEn": "Not necessary is don't have to, not mustn't."
    }
   ],
   "produce": [
    {
     "prompt": "Write a rule for your workplace with must.",
     "ar": "اكتب قاعدة في شغلك بـmust.",
     "model": "You must wear a uniform at work."
    },
    {
     "prompt": "Write something forbidden with mustn't.",
     "ar": "اكتب حاجة ممنوعة بـmustn't.",
     "model": "You mustn't use your phone in the exam."
    },
    {
     "prompt": "Write something that is not necessary with don't have to.",
     "ar": "اكتب حاجة مش لازم بـdon't have to.",
     "model": "You don't have to bring your book today."
    }
   ],
   "part": {
    "num": 6,
    "en": "Modals and the Future",
    "ar": "الأفعال الناقصة والمستقبل"
   },
   "titleArHtml": "<bdi class=\"tok\">must:</bdi> الوجوب والمنع",
   "slug": "u26.html"
  },
  {
   "id": "a1-27",
   "num": 27,
   "title": {
    "en": "Should",
    "ar": "should: النصيحة"
   },
   "rule": {
    "en": "Use [[should]] + the plain verb to give advice: You should see a doctor. The negative is [[shouldn't]]: You shouldn't eat late. For a question put should first: Should I call her?",
    "ar": "بنستخدم {{should}} + الفعل الأصلي للنصيحة: You should see a doctor. والنفي {{shouldn't}}: You shouldn't eat late. والسؤال بتقديم {{should}}: Should I call her?"
   },
   "why": "{{should}} نصيحة مش أمر. {{must}} أقوى منها، فلو نصيحتك مش إلزامية استخدم {{should}}.",
   "whyEn": "Should is advice, not an order. Must is much stronger, so use should when the person can decide.",
   "mistake": {
    "bad": "You should to see a doctor.",
    "good": "You should see a doctor.",
    "ar": "بعد {{should}} الفعل بييجي من غير {{to}}.",
    "en": "After should the verb comes without to."
   },
   "table": {
    "title": "should",
    "titleAr": "should",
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
      "advice",
      "should + verb",
      "You should rest."
     ],
     [
      "negative",
      "shouldn't + verb",
      "You shouldn't smoke."
     ],
     [
      "question",
      "Should + subject + verb",
      "Should I go?"
     ]
    ]
   },
   "examples": [
    {
     "en": "You should see a doctor.",
     "ar": "المفروض تشوف دكتور.",
     "target": "should see"
    },
    {
     "en": "You shouldn't eat late at night.",
     "ar": "ما ينفعش تاكل بالليل متأخر.",
     "target": "shouldn't eat"
    },
    {
     "en": "Should I call her?",
     "ar": "أكلمها؟",
     "target": "Should I call"
    },
    {
     "en": "We should leave early.",
     "ar": "المفروض نمشي بدري.",
     "target": "should leave"
    },
    {
     "en": "He should study more.",
     "ar": "المفروض يذاكر أكتر.",
     "target": "should study"
    },
    {
     "en": "You shouldn't worry.",
     "ar": "ما تقلقش.",
     "target": "shouldn't worry"
    }
   ],
   "choose": [
    {
     "q": "You ___ see a doctor.",
     "opts": [
      "should",
      "should to",
      "shoulds"
     ],
     "a": "should",
     "why": {
      "should to": "بعد {{should}} مفيش {{to}}.",
      "shoulds": "{{should}} ما بتاخدش {{-s}}."
     },
     "whyEn": {
      "should to": "There is no to after should.",
      "shoulds": "Should never takes -s."
     }
    },
    {
     "q": "You ___ smoke here. It's bad for you.",
     "opts": [
      "shouldn't",
      "should",
      "aren't"
     ],
     "a": "shouldn't",
     "why": {
      "should": "{{should}} نصيحة إيجابية، والجملة نصيحة بعدم التدخين.",
      "don't": "{{don't}} أمر مباشر، و{{shouldn't}} أنعم وأدق."
     },
     "whyEn": {
      "should": "That would advise smoking; the sentence advises against it.",
      "don't": "Don't is a direct order; shouldn't is the advice form."
     }
    },
    {
     "q": "You look tired. You ___ take a rest.",
     "opts": [
      "should",
      "should to",
      "are should"
     ],
     "a": "should",
     "why": {
      "should to": "بعد {{should}} بنستخدم الفعل من غير to.",
      "are should": "{{should}} فعل مساعد، مش بنحط قبله {{are}}."
     },
     "whyEn": {
      "Do": "With should the question starts with Should.",
      "Am": "Am belongs to be; the verb here is call."
     }
    },
    {
     "q": "We ___ leave early tomorrow.",
     "opts": [
      "should",
      "should to",
      "are should"
     ],
     "a": "should",
     "why": {
      "should to": "مفيش {{to}} بعد {{should}}.",
      "are should": "{{should}} مش محتاجة {{are}}."
     },
     "whyEn": {
      "should to": "No to after should.",
      "are should": "Should does not need are."
     }
    }
   ],
   "complete": [
    {
     "q": "You ___ rest. (نصيحة)",
     "accept": [
      "should"
     ],
     "hint": "نصيحة",
     "hintEn": "advice",
     "why": "النصيحة بـ{{should}} + الفعل.",
     "whyEn": "Advice is should plus the verb."
    },
    {
     "q": "You ___ eat so much sugar. (نصيحة سلبية)",
     "accept": [
      "shouldn't",
      "should not"
     ],
     "hint": "نصيحة بعدم",
     "hintEn": "advice against",
     "why": "النصيحة بعدم الحاجة {{shouldn't}}.",
     "whyEn": "Advice against something is shouldn't."
    },
    {
     "q": "___ I open the window?",
     "accept": [
      "should"
     ],
     "hint": "سؤال",
     "hintEn": "question",
     "why": "السؤال بـ{{Should}} + الفاعل.",
     "whyEn": "The question starts with Should plus the subject."
    },
    {
     "q": "He should ___ more. (study)",
     "accept": [
      "study"
     ],
     "hint": "بعد should",
     "hintEn": "after should",
     "why": "بعد {{should}} الفعل أصلي.",
     "whyEn": "After should the verb is plain."
    }
   ],
   "produce": [
    {
     "prompt": "Give advice to a friend who is tired.",
     "ar": "انصح صاحبك اللي تعبان.",
     "model": "You should go to bed early."
    },
    {
     "prompt": "Write a negative piece of advice with shouldn't.",
     "ar": "اكتب نصيحة بعدم حاجة بـshouldn't.",
     "model": "You shouldn't drink coffee at night."
    },
    {
     "prompt": "Write a question with Should I ...?",
     "ar": "اكتب سؤال يبدأ بـ Should I.",
     "model": "Should I call the doctor?"
    }
   ],
   "part": {
    "num": 6,
    "en": "Modals and the Future",
    "ar": "الأفعال الناقصة والمستقبل"
   },
   "titleArHtml": "<bdi class=\"tok\">should:</bdi> النصيحة",
   "slug": "u27.html"
  },
  {
   "id": "a1-28",
   "num": 28,
   "title": {
    "en": "Be going to",
    "ar": "be going to: المستقبل"
   },
   "rule": {
    "en": "Use am, is or are + [[going to]] + the plain verb for a plan or a prediction: I am going to visit my aunt, it is going to rain. For the negative put not after be: She isn't going to come.",
    "ar": "بنستخدم am/is/are + {{going to}} + الفعل الأصلي للخطة أو التوقع: I am going to visit my aunt. والنفي {{not}} بعد {{be}}: She isn't going to come."
   },
   "why": "العربي بيقول «هروح» أو «ناوي أروح»، والإنجليزي محتاج {{be}} + {{going to}}، ولو نسيت {{be}} الجملة تبقى ناقصة.",
   "whyEn": "English needs the be before going to. Without it the sentence has no tense at all.",
   "mistake": {
    "bad": "I going to visit my aunt.",
    "good": "I am going to visit my aunt.",
    "ar": "{{going to}} محتاجة فعل {{be}} قبلها: {{am going to}}.",
    "en": "Going to needs be in front of it: am going to."
   },
   "table": {
    "title": "be going to",
    "titleAr": "be going to",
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
      "I",
      "am going to",
      "I am going to travel."
     ],
     [
      "he / she / it",
      "is going to",
      "She is going to study."
     ],
     [
      "we / you / they",
      "are going to",
      "They are going to move."
     ]
    ]
   },
   "examples": [
    {
     "en": "I am going to visit my aunt.",
     "ar": "ناوي أزور خالتي.",
     "target": "am going to"
    },
    {
     "en": "She is going to study medicine.",
     "ar": "هي ناوية تدرس طب.",
     "target": "is going to"
    },
    {
     "en": "They are going to move to Giza.",
     "ar": "هم ناويين ينقلوا الجيزة.",
     "target": "are going to"
    },
    {
     "en": "It is going to rain tonight.",
     "ar": "الجو هيمطر الليلة.",
     "target": "is going to"
    },
    {
     "en": "We aren't going to be late.",
     "ar": "إحنا مش هنتأخر.",
     "target": "aren't going to"
    },
    {
     "en": "Are you going to come with us?",
     "ar": "هتيجي معانا؟",
     "target": "Are you going to"
    }
   ],
   "choose": [
    {
     "q": "I ___ visit my aunt tomorrow.",
     "opts": [
      "am going to",
      "going to",
      "is going to"
     ],
     "a": "am going to",
     "why": {
      "going to": "{{going to}} محتاجة {{am}} قبلها.",
      "is going to": "مع {{I}} بنستخدم {{am}} مش {{is}}."
     },
     "whyEn": {
      "going to": "Going to needs am before it.",
      "is going to": "With I we use am, not is."
     }
    },
    {
     "q": "She ___ study medicine.",
     "opts": [
      "is going to",
      "are going to",
      "am going to"
     ],
     "a": "is going to",
     "why": {
      "are going to": "{{she}} مفرد فبتاخد {{is}}.",
      "am going to": "{{am}} مع {{I}} بس."
     },
     "whyEn": {
      "are going to": "She is singular and takes is.",
      "am going to": "Am goes with I only."
     }
    },
    {
     "q": "They ___ move next month.",
     "opts": [
      "are going to",
      "is going to",
      "going to"
     ],
     "a": "are going to",
     "why": {
      "is going to": "{{they}} جمع فبتاخد {{are}}.",
      "going to": "ناقصة {{are}}."
     },
     "whyEn": {
      "is going to": "They is plural and takes are.",
      "going to": "It is missing are."
     }
    },
    {
     "q": "___ you going to come?",
     "opts": [
      "Are",
      "Do",
      "Is"
     ],
     "a": "Are",
     "why": {
      "Do": "السؤال مع {{going to}} بـ{{be}}.",
      "Is": "{{you}} بتاخد {{Are}}."
     },
     "whyEn": {
      "Do": "Questions with going to use be.",
      "Is": "You takes Are."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ going to travel. (be)",
     "accept": [
      "am"
     ],
     "hint": "I",
     "hintEn": "I",
     "why": "مع {{I}}: {{am going to}}.",
     "whyEn": "With I: am going to."
    },
    {
     "q": "She ___ going to study. (be)",
     "accept": [
      "is"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "مع {{she}}: {{is going to}}.",
     "whyEn": "With she: is going to."
    },
    {
     "q": "They ___ going to move. (be)",
     "accept": [
      "are"
     ],
     "hint": "they",
     "hintEn": "they",
     "why": "مع {{they}}: {{are going to}}.",
     "whyEn": "With they: are going to."
    },
    {
     "q": "We ___ going to be late. (نفي)",
     "accept": [
      "aren't",
      "are not"
     ],
     "hint": "نفي",
     "hintEn": "negative",
     "why": "النفي: {{aren't going to}}.",
     "whyEn": "The negative is aren't going to."
    }
   ],
   "produce": [
    {
     "prompt": "Write a plan for the weekend with be going to.",
     "ar": "اكتب خطة للويك إند بـbe going to.",
     "model": "I am going to visit my family on Friday."
    },
    {
     "prompt": "Write a prediction about the weather.",
     "ar": "اكتب توقع عن الجو.",
     "model": "It is going to be very hot tomorrow."
    },
    {
     "prompt": "Write a question with Are you going to ...?",
     "ar": "اكتب سؤال يبدأ بـ Are you going to.",
     "model": "Are you going to come with us?"
    }
   ],
   "part": {
    "num": 6,
    "en": "Modals and the Future",
    "ar": "الأفعال الناقصة والمستقبل"
   },
   "titleArHtml": "<bdi class=\"tok\">be going to:</bdi> المستقبل",
   "slug": "u28.html"
  },
  {
   "id": "a1-r6",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 6",
    "ar": "مراجعة الباب السادس"
   },
   "summary": [
    {
     "en": "can for ability and permission, can't for the negative.",
     "ar": "can للقدرة والإذن، و can't للنفي."
    },
    {
     "en": "must for something necessary, mustn't for something forbidden.",
     "ar": "must للواجب، و mustn't للممنوع."
    },
    {
     "en": "should for advice, shouldn't for advice against something.",
     "ar": "should للنصيحة، و shouldn't للنصيحة بعدم حاجة."
    },
    {
     "en": "be going to for plans and predictions.",
     "ar": "be going to للخطط والتوقعات."
    }
   ],
   "mistake": {
    "bad": "She cans swim and she must to study.",
    "good": "She can swim and she must study.",
    "ar": "{{can}} و{{must}} ما بياخدوش {{-s}} ولا {{to}}.",
    "en": "Can and must take no -s and no to."
   },
   "examples": [
    {
     "en": "I can drive a car.",
     "ar": "أنا بعرف أسوق عربية.",
     "target": "can drive"
    },
    {
     "en": "You mustn't park here.",
     "ar": "ممنوع تقف هنا.",
     "target": "mustn't park"
    },
    {
     "en": "You should see a doctor.",
     "ar": "المفروض تشوف دكتور.",
     "target": "should see"
    },
    {
     "en": "We are going to travel in July.",
     "ar": "إحنا هنسافر في يوليو.",
     "target": "are going to"
    },
    {
     "en": "She can't come today.",
     "ar": "هي ما تقدرش تيجي النهاردة.",
     "target": "can't come"
    },
    {
     "en": "It is going to rain.",
     "ar": "الجو هيمطر.",
     "target": "is going to"
    }
   ],
   "choose": [
    {
     "q": "He ___ play the piano.",
     "opts": [
      "can",
      "cans",
      "can to"
     ],
     "a": "can",
     "why": {
      "cans": "{{can}} ما بتاخدش {{-s}}.",
      "can to": "مفيش {{to}} بعد {{can}}."
     },
     "whyEn": {
      "cans": "Can never takes -s.",
      "can to": "No to after can."
     }
    },
    {
     "q": "You ___ smoke here.",
     "opts": [
      "must",
      "mustn't",
      "should"
     ],
     "a": "mustn't",
     "why": {
      "must": "{{must}} معناها لازم.",
      "should": "{{should}} نصيحة، والتدخين هنا ممنوع."
     },
     "whyEn": {
      "must": "Must means necessary.",
      "should": "Should is advice; smoking here is forbidden."
     }
    },
    {
     "q": "You ___ rest today.",
     "opts": [
      "should",
      "should to",
      "are should"
     ],
     "a": "should",
     "why": {
      "should to": "مفيش {{to}} بعد {{should}}.",
      "are should": "{{should}} مش محتاجة {{are}}."
     },
     "whyEn": {
      "should to": "No to after should.",
      "are should": "Should does not need are."
     }
    },
    {
     "q": "They ___ going to move.",
     "opts": [
      "are",
      "is",
      "am"
     ],
     "a": "are",
     "why": {
      "is": "{{they}} جمع.",
      "am": "{{am}} مع {{I}} بس."
     },
     "whyEn": {
      "is": "They is plural.",
      "am": "Am goes with I only."
     }
    },
    {
     "q": "It's Saturday, so you ___ get up early.",
     "opts": [
      "mustn't",
      "don't have to",
      "must"
     ],
     "a": "don't have to",
     "why": {
      "mustn't": "{{mustn't}} ممنوع.",
      "must": "{{must}} لازم، والجملة بتقول العكس."
     },
     "whyEn": {
      "mustn't": "Mustn't means forbidden.",
      "must": "Must means necessary, the opposite here."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ swim. (أقدر)",
     "accept": [
      "can"
     ],
     "hint": "قدرة",
     "hintEn": "ability",
     "why": "القدرة بـ{{can}}.",
     "whyEn": "Ability is can."
    },
    {
     "q": "You ___ wear a seat belt. (واجب)",
     "accept": [
      "must"
     ],
     "hint": "واجب",
     "hintEn": "necessary",
     "why": "الواجب بـ{{must}}.",
     "whyEn": "Necessity is must."
    },
    {
     "q": "She ___ going to study. (be)",
     "accept": [
      "is"
     ],
     "hint": "she",
     "hintEn": "she",
     "why": "مع {{she}}: {{is going to}}.",
     "whyEn": "With she: is going to."
    },
    {
     "q": "You ___ eat so much sugar. (نصيحة سلبية)",
     "accept": [
      "shouldn't",
      "should not"
     ],
     "hint": "نصيحة",
     "hintEn": "advice",
     "why": "النصيحة بعدم حاجة {{shouldn't}}.",
     "whyEn": "Advice against something is shouldn't."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences: one ability, one rule and one plan.",
     "ar": "اكتب تلات جمل: قدرة، وقاعدة، وخطة.",
     "model": "I can speak English. You must wear a uniform. We are going to travel in July."
    },
    {
     "prompt": "Write advice for a friend who wants to learn English.",
     "ar": "اكتب نصيحة لصاحبك اللي عايز يتعلم إنجليزي.",
     "model": "You should practise every day, and you shouldn't be afraid of mistakes."
    }
   ],
   "part": {
    "num": 6,
    "en": "Modals and the Future",
    "ar": "الأفعال الناقصة والمستقبل"
   },
   "titleArHtml": "مراجعة الباب السادس",
   "slug": "r6.html"
  },
  {
   "id": "a1-29",
   "num": 29,
   "title": {
    "en": "Prepositions of Time",
    "ar": "حروف جر الزمن in / on / at"
   },
   "rule": {
    "en": "Use [[in]] for months, years and long periods: in July, in 2026, in winter. Use [[on]] for days and dates: on Monday, on 3 May. Use [[at]] for clock times and night: at 7 o'clock, at night.",
    "ar": "بنستخدم {{in}} مع الشهور والسنين والفترات الطويلة: in July, in 2026. و{{on}} مع الأيام والتواريخ: on Monday. و{{at}} مع الساعات وكلمة night: at 7 o'clock, at night."
   },
   "why": "العربي بيقول «في يوليو» و«في الاتنين» بنفس الحرف، والإنجليزي بيغيّر الحرف حسب طول الفترة: كبيرة {{in}}، يوم {{on}}، ساعة {{at}}.",
   "whyEn": "English changes the preposition with the size of the time: a long period takes in, a day takes on, a clock time takes at.",
   "mistake": {
    "bad": "I was born in Monday.",
    "good": "I was born on Monday.",
    "ar": "أيام الأسبوع بتاخد {{on}}، مش {{in}}.",
    "en": "Days of the week take on, not in."
   },
   "table": {
    "title": "in, on or at",
    "titleAr": "in ولا on ولا at",
    "head": {
     "a": "Preposition",
     "aAr": "الحرف",
     "b": "Use with",
     "bAr": "بيجي مع",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "in",
      "months, years, seasons",
      "in July, in 2026"
     ],
     [
      "on",
      "days and dates",
      "on Monday, on 3 May"
     ],
     [
      "at",
      "clock times, night",
      "at 7 o'clock, at night"
     ]
    ]
   },
   "examples": [
    {
     "en": "I was born in July.",
     "ar": "اتولدت في يوليو.",
     "target": "in"
    },
    {
     "en": "We meet on Monday.",
     "ar": "إحنا بنتقابل يوم الاتنين.",
     "target": "on"
    },
    {
     "en": "The class starts at nine.",
     "ar": "الحصة بتبدأ الساعة تسعة.",
     "target": "at"
    },
    {
     "en": "She was born in 2003.",
     "ar": "هي اتولدت سنة 2003.",
     "target": "in"
    },
    {
     "en": "My birthday is on 3 May.",
     "ar": "عيد ميلادي في ٣ مايو.",
     "target": "on"
    },
    {
     "en": "I study at night.",
     "ar": "أنا بذاكر بالليل.",
     "target": "at"
    }
   ],
   "choose": [
    {
     "q": "I was born ___ July.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "in",
     "why": {
      "on": "{{July}} شهر، والشهور بتاخد {{in}}.",
      "at": "{{at}} للساعات، والشهور {{in}}."
     },
     "whyEn": {
      "on": "July is a month, and months take in.",
      "at": "At is for clock times; months take in."
     }
    },
    {
     "q": "We meet ___ Monday.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": {
      "in": "أيام الأسبوع بتاخد {{on}}.",
      "at": "{{at}} للساعات مش للأيام."
     },
     "whyEn": {
      "in": "Days of the week take on.",
      "at": "At is for clock times, not days."
     }
    },
    {
     "q": "The class starts ___ nine o'clock.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "at",
     "why": {
      "in": "الساعات بتاخد {{at}}.",
      "on": "{{on}} للأيام والتواريخ."
     },
     "whyEn": {
      "in": "Clock times take at.",
      "on": "On is for days and dates."
     }
    },
    {
     "q": "My birthday is ___ 3 May.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": {
      "in": "التواريخ بتاخد {{on}}.",
      "at": "{{at}} للساعة مش للتاريخ."
     },
     "whyEn": {
      "in": "Dates take on.",
      "at": "At is for the clock, not the date."
     }
    }
   ],
   "complete": [
    {
     "q": "I was born ___ 2003.",
     "accept": [
      "in"
     ],
     "hint": "سنة",
     "hintEn": "a year",
     "why": "السنين بتاخد {{in}}.",
     "whyEn": "Years take in."
    },
    {
     "q": "We meet ___ Friday.",
     "accept": [
      "on"
     ],
     "hint": "يوم",
     "hintEn": "a day",
     "why": "الأيام بتاخد {{on}}.",
     "whyEn": "Days take on."
    },
    {
     "q": "The film starts ___ eight o'clock.",
     "accept": [
      "at"
     ],
     "hint": "ساعة",
     "hintEn": "a clock time",
     "why": "الساعات بتاخد {{at}}.",
     "whyEn": "Clock times take at."
    },
    {
     "q": "I study ___ night.",
     "accept": [
      "at"
     ],
     "hint": "night",
     "hintEn": "night",
     "why": "{{at night}} تعبير ثابت.",
     "whyEn": "At night is a fixed phrase."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with in and a month.",
     "ar": "اكتب جملة فيها in وشهر.",
     "model": "My birthday is in July."
    },
    {
     "prompt": "Write a sentence with on and a day.",
     "ar": "اكتب جملة فيها on ويوم.",
     "model": "We have a lesson on Monday."
    },
    {
     "prompt": "Write a sentence with at and a time.",
     "ar": "اكتب جملة فيها at ووقت.",
     "model": "I get up at six o'clock."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "حروف جر الزمن <bdi class=\"tok\">in / on / at</bdi>",
   "slug": "u29.html"
  },
  {
   "id": "a1-30",
   "num": 30,
   "title": {
    "en": "Prepositions of Place",
    "ar": "حروف جر المكان"
   },
   "rule": {
    "en": "Common place prepositions: [[in]] inside something, [[on]] on a surface, [[at]] at a point or place, [[under]], [[next to]], [[between]], [[behind]] and [[in front of]]. I am in the room, the book is on the table, she is at the door.",
    "ar": "أشهر حروف المكان: {{in}} جوّه حاجة، {{on}} على سطح، {{at}} عند نقطة أو مكان، و{{under}} و{{next to}} و{{between}} و{{behind}} و{{in front of}}."
   },
   "why": "{{in}} و{{on}} و{{at}} التلاتة بيتترجموا «في» في العربي، لكن الإنجليزي بيفرّق: جوّه {{in}}، على السطح {{on}}، عند المكان {{at}}.",
   "whyEn": "Arabic uses one word for in, on and at. English separates them: inside, on a surface, at a point.",
   "mistake": {
    "bad": "The book is in the table.",
    "good": "The book is on the table.",
    "ar": "الكتاب على السطح مش جوّاه، فبنستخدم {{on}}.",
    "en": "The book sits on the surface, so it is on the table."
   },
   "table": {
    "title": "Where",
    "titleAr": "فين",
    "head": {
     "a": "Preposition",
     "aAr": "الحرف",
     "b": "Use",
     "bAr": "الاستخدام",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "in",
      "inside",
      "in the room"
     ],
     [
      "on",
      "on a surface",
      "on the table"
     ],
     [
      "at",
      "at a point",
      "at the door"
     ]
    ]
   },
   "examples": [
    {
     "en": "I am in the kitchen.",
     "ar": "أنا في المطبخ.",
     "target": "in"
    },
    {
     "en": "The keys are on the table.",
     "ar": "المفاتيح على الترابيزة.",
     "target": "on"
    },
    {
     "en": "She is at the door.",
     "ar": "هي على الباب.",
     "target": "at"
    },
    {
     "en": "The cat is under the chair.",
     "ar": "القطة تحت الكرسي.",
     "target": "under"
    },
    {
     "en": "The bank is next to the pharmacy.",
     "ar": "البنك جنب الصيدلية.",
     "target": "next to"
    },
    {
     "en": "He sat between Ali and Sara.",
     "ar": "هو قعد بين علي وسارة.",
     "target": "between"
    }
   ],
   "choose": [
    {
     "q": "The book is ___ the table.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": {
      "in": "الكتاب على السطح، فبنستخدم {{on}}.",
      "at": "{{at}} لنقطة مكان، مش للسطح."
     },
     "whyEn": {
      "in": "The book is on the surface, so on.",
      "at": "At marks a point, not a surface."
     }
    },
    {
     "q": "I am ___ the kitchen.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "in",
     "why": {
      "on": "جوّه المطبخ، فبنستخدم {{in}}.",
      "at": "{{at}} للباب أو المحطة، لكن المطبخ جوّه."
     },
     "whyEn": {
      "on": "You are inside the kitchen, so in.",
      "at": "At is for a point like the door; the kitchen is inside."
     }
    },
    {
     "q": "She is waiting ___ the door.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "at",
     "why": {
      "in": "{{at the door}} تعبير ثابت بمعنى عند الباب.",
      "on": "{{on}} على سطح، والباب مش سطح هنا."
     },
     "whyEn": {
      "in": "At the door is the fixed phrase for waiting there.",
      "on": "On is for a surface, not for waiting at a door."
     }
    },
    {
     "q": "The cat is ___ the chair.",
     "opts": [
      "under",
      "on",
      "in"
     ],
     "a": "under",
     "why": {
      "on": "{{on}} معناها فوق، والقطة تحت.",
      "in": "{{in}} جوّه، والقطة مش جوّه الكرسي."
     },
     "whyEn": {
      "on": "On means on top; the cat is below.",
      "in": "In means inside, and the cat is not inside the chair."
     }
    }
   ],
   "complete": [
    {
     "q": "The keys are ___ the table.",
     "accept": [
      "on"
     ],
     "hint": "سطح",
     "hintEn": "surface",
     "why": "على السطح = {{on}}.",
     "whyEn": "On a surface is on."
    },
    {
     "q": "I am ___ the car.",
     "accept": [
      "in"
     ],
     "hint": "جوّه",
     "hintEn": "inside",
     "why": "جوّه العربية = {{in}}.",
     "whyEn": "Inside a car is in."
    },
    {
     "q": "He is ___ the door.",
     "accept": [
      "at"
     ],
     "hint": "عند",
     "hintEn": "at a point",
     "why": "عند الباب = {{at the door}}.",
     "whyEn": "At the door."
    },
    {
     "q": "The cat is ___ the chair. (تحت)",
     "accept": [
      "under"
     ],
     "hint": "تحت",
     "hintEn": "under",
     "why": "تحت = {{under}}.",
     "whyEn": "Under means below."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with on about your desk.",
     "ar": "اكتب جملة فيها on عن مكتبك.",
     "model": "My laptop is on the desk."
    },
    {
     "prompt": "Write a sentence with next to.",
     "ar": "اكتب جملة فيها next to.",
     "model": "The bank is next to the pharmacy."
    },
    {
     "prompt": "Write a sentence with between.",
     "ar": "اكتب جملة فيها between.",
     "model": "I sit between Ali and Sara in class."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "حروف جر المكان",
   "slug": "u30.html"
  },
  {
   "id": "a1-31",
   "num": 31,
   "title": {
    "en": "Adjectives: Position and very",
    "ar": "الصفات وموقعها"
   },
   "rule": {
    "en": "An adjective goes before a noun: a [[big]] house, or after be: the house is [[big]]. It never takes a plural: two big houses. Use [[very]] before the adjective to strengthen it: very big.",
    "ar": "الصفة بتيجي قبل الاسم: a {{big}} house، أو بعد {{be}}: the house is {{big}}. وما بتاخدش جمع: two big houses. و{{very}} قبل الصفة بتقويها."
   },
   "why": "في العربي الصفة بعد الاسم («بيت كبير»)، وفي الإنجليزي قبل الاسم. والصفة في الإنجليزي ما بتجمعش زي الاسم.",
   "whyEn": "Arabic puts the adjective after the noun; English puts it before. And the adjective itself never becomes plural.",
   "mistake": {
    "bad": "I have two bigs houses.",
    "good": "I have two big houses.",
    "ar": "الصفة ما بتاخدش {{-s}}، الجمع على الاسم بس.",
    "en": "The adjective takes no -s; only the noun becomes plural."
   },
   "table": {
    "title": "Where the adjective goes",
    "titleAr": "الصفة فين",
    "head": {
     "a": "Position",
     "aAr": "المكان",
     "b": "Example",
     "bAr": "مثال",
     "c": "Not",
     "cAr": "الغلط"
    },
    "rows": [
     [
      "before a noun",
      "a big house",
      "a house big"
     ],
     [
      "after be",
      "the house is big",
      "the house big is"
     ],
     [
      "no plural",
      "two big houses",
      "two bigs houses"
     ]
    ]
   },
   "examples": [
    {
     "en": "I live in a big house.",
     "ar": "أنا ساكن في بيت كبير.",
     "target": "big"
    },
    {
     "en": "The house is very big.",
     "ar": "البيت كبير جدًا.",
     "target": "very big"
    },
    {
     "en": "She has two beautiful dresses.",
     "ar": "عندها فستانين حلوين.",
     "target": "beautiful"
    },
    {
     "en": "The food was very good.",
     "ar": "الأكل كان حلو جدًا.",
     "target": "very good"
    },
    {
     "en": "He is a tall man.",
     "ar": "هو راجل طويل.",
     "target": "tall"
    },
    {
     "en": "These shoes are expensive.",
     "ar": "الجزمة دي غالية.",
     "target": "expensive"
    }
   ],
   "choose": [
    {
     "q": "I live in a ___ house.",
     "opts": [
      "big",
      "bigs",
      "house big"
     ],
     "a": "big",
     "why": {
      "bigs": "الصفة ما بتاخدش {{-s}}.",
      "house big": "الصفة بتيجي قبل الاسم: {{a big house}}."
     },
     "whyEn": {
      "bigs": "Adjectives take no -s.",
      "house big": "The adjective goes before the noun."
     }
    },
    {
     "q": "She has two ___ dresses.",
     "opts": [
      "beautiful",
      "beautifuls",
      "beauty"
     ],
     "a": "beautiful",
     "why": {
      "beautifuls": "الصفة ما بتجمعش.",
      "beauty": "{{beauty}} اسم، والجملة محتاجة صفة."
     },
     "whyEn": {
      "beautifuls": "Adjectives never take a plural.",
      "beauty": "Beauty is a noun; the sentence needs an adjective."
     }
    },
    {
     "q": "The film was ___ good.",
     "opts": [
      "very",
      "very much",
      "much"
     ],
     "a": "very",
     "why": {
      "very much": "{{very much}} بتيجي بعد الفعل، لكن قبل الصفة بنقول {{very}}.",
      "much": "{{much}} لوحدها ما بتقويش صفة."
     },
     "whyEn": {
      "very much": "Very much goes after a verb; before an adjective use very.",
      "much": "Much alone does not strengthen an adjective."
     }
    },
    {
     "q": "These shoes are ___.",
     "opts": [
      "expensive",
      "expensives",
      "expensive shoes"
     ],
     "a": "expensive",
     "why": {
      "expensives": "الصفة ما بتاخدش {{-s}}.",
      "expensive shoes": "بعد {{are}} بنحط الصفة لوحدها."
     },
     "whyEn": {
      "expensives": "Adjectives take no -s.",
      "expensive shoes": "After are we put the adjective alone."
     }
    }
   ],
   "complete": [
    {
     "q": "I live in a ___ house. (كبير)",
     "accept": [
      "big",
      "large"
     ],
     "hint": "قبل الاسم",
     "hintEn": "before the noun",
     "why": "الصفة قبل الاسم: {{a big house}}.",
     "whyEn": "The adjective goes before the noun."
    },
    {
     "q": "The food was very ___. (حلو)",
     "accept": [
      "good",
      "nice",
      "tasty",
      "delicious"
     ],
     "hint": "بعد be",
     "hintEn": "after be",
     "why": "بعد {{be}} بنحط الصفة.",
     "whyEn": "After be we put the adjective."
    },
    {
     "q": "She has two ___ dresses. (حلوين)",
     "accept": [
      "beautiful",
      "nice"
     ],
     "hint": "من غير جمع",
     "hintEn": "no plural",
     "why": "الصفة ما بتجمعش: {{beautiful}}.",
     "whyEn": "The adjective stays singular: beautiful."
    },
    {
     "q": "It is ___ hot today. (جدًا)",
     "accept": [
      "very"
     ],
     "hint": "تقوية",
     "hintEn": "strengthen",
     "why": "{{very}} قبل الصفة.",
     "whyEn": "Very goes before the adjective."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with an adjective before a noun.",
     "ar": "اكتب جملة فيها صفة قبل الاسم.",
     "model": "I live in a small flat."
    },
    {
     "prompt": "Write a sentence with be and very.",
     "ar": "اكتب جملة فيها be و very.",
     "model": "The weather is very hot today."
    },
    {
     "prompt": "Write a sentence with a plural noun and an adjective.",
     "ar": "اكتب جملة فيها اسم جمع وصفة.",
     "model": "She bought two beautiful dresses."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "الصفات وموقعها",
   "slug": "u31.html"
  },
  {
   "id": "a1-32",
   "num": 32,
   "title": {
    "en": "Comparatives",
    "ar": "المقارنة"
   },
   "rule": {
    "en": "Short adjectives add [[-er]] and take [[than]]: big → bigger than, old → older than. Long adjectives use [[more]]: more expensive than. Irregular: good → better, bad → worse.",
    "ar": "الصفات القصيرة بتاخد {{-er}} وبعدها {{than}}: bigger than. والصفات الطويلة بتاخد {{more}}: more expensive than. والشاذ: good → {{better}}، bad → {{worse}}."
   },
   "why": "العربي بيقول «أكبر من» بنفس الكلمة، والإنجليزي بيغيّر شكل الصفة نفسها، والصفة الطويلة ما بتاخدش {{-er}}.",
   "whyEn": "English changes the adjective itself, and long adjectives cannot take -er; they take more.",
   "mistake": {
    "bad": "She is more tall than me.",
    "good": "She is taller than me.",
    "ar": "{{tall}} صفة قصيرة، فبتاخد {{-er}} مش {{more}}.",
    "en": "Tall is short, so it takes -er, not more."
   },
   "table": {
    "title": "Comparing",
    "titleAr": "المقارنة",
    "head": {
     "a": "Adjective",
     "aAr": "الصفة",
     "b": "Comparative",
     "bAr": "المقارنة",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "short: tall",
      "taller than",
      "She is taller than me."
     ],
     [
      "long: expensive",
      "more expensive than",
      "This car is more expensive."
     ],
     [
      "irregular: good",
      "better than",
      "This one is better."
     ]
    ]
   },
   "examples": [
    {
     "en": "My brother is taller than me.",
     "ar": "أخويا أطول مني.",
     "target": "taller"
    },
    {
     "en": "This car is more expensive than that one.",
     "ar": "العربية دي أغلى من دي.",
     "target": "more expensive"
    },
    {
     "en": "Cairo is bigger than Giza.",
     "ar": "القاهرة أكبر من الجيزة.",
     "target": "bigger"
    },
    {
     "en": "Her English is better than mine.",
     "ar": "إنجليزيها أحسن من إنجليزيتي.",
     "target": "better"
    },
    {
     "en": "Today is hotter than yesterday.",
     "ar": "النهاردة أحر من امبارح.",
     "target": "hotter"
    },
    {
     "en": "This book is more interesting than the other one.",
     "ar": "الكتاب ده أمتع من التاني.",
     "target": "more interesting"
    }
   ],
   "choose": [
    {
     "q": "She is ___ than me.",
     "opts": [
      "tall",
      "taller",
      "more tall"
     ],
     "a": "taller",
     "why": {
      "tall": "{{than}} بتحتاج مقارنة: {{taller}}.",
      "more tall": "{{tall}} صفة قصيرة، فبتاخد {{-er}} مش {{more}}."
     },
     "whyEn": {
      "tall": "Than needs a comparative: taller.",
      "more tall": "Tall is short, so it takes -er, not more."
     }
    },
    {
     "q": "This car is ___ than that one.",
     "opts": [
      "expensiver",
      "more expensive",
      "expensive"
     ],
     "a": "more expensive",
     "why": {
      "expensiver": "{{expensive}} صفة طويلة، فبتاخد {{more}}.",
      "expensive": "{{than}} بتحتاج مقارنة."
     },
     "whyEn": {
      "expensiver": "Expensive is long, so it takes more.",
      "expensive": "Than needs a comparative form."
     }
    },
    {
     "q": "My English is ___ than yours.",
     "opts": [
      "gooder",
      "better",
      "more good"
     ],
     "a": "better",
     "why": {
      "gooder": "{{good}} شاذة: {{better}}.",
      "more good": "{{good}} ما بتاخدش {{more}}."
     },
     "whyEn": {
      "gooder": "Good is irregular: better.",
      "more good": "Good never takes more."
     }
    },
    {
     "q": "Cairo is ___ than Giza.",
     "opts": [
      "bigger",
      "biger",
      "more big"
     ],
     "a": "bigger",
     "why": {
      "biger": "{{big}} بتضاعف الحرف الأخير: {{bigger}}.",
      "more big": "{{big}} قصيرة فبتاخد {{-er}}."
     },
     "whyEn": {
      "biger": "Big doubles its last letter: bigger.",
      "more big": "Big is short, so it takes -er."
     }
    }
   ],
   "complete": [
    {
     "q": "My brother is ___ than me. (طويل)",
     "accept": [
      "taller"
     ],
     "hint": "صفة قصيرة",
     "hintEn": "short adjective",
     "why": "{{tall}} + {{-er}} = {{taller}}.",
     "whyEn": "Tall plus -er is taller."
    },
    {
     "q": "This phone is ___ than that one. (غالي)",
     "accept": [
      "more expensive"
     ],
     "hint": "صفة طويلة",
     "hintEn": "long adjective",
     "why": "الصفة الطويلة بتاخد {{more}}.",
     "whyEn": "Long adjectives take more."
    },
    {
     "q": "Her English is ___ than mine. (أحسن)",
     "accept": [
      "better"
     ],
     "hint": "شاذة",
     "hintEn": "irregular",
     "why": "{{good}} → {{better}}.",
     "whyEn": "Good becomes better."
    },
    {
     "q": "Today is ___ than yesterday. (أحر)",
     "accept": [
      "hotter"
     ],
     "hint": "مضاعفة",
     "hintEn": "double the letter",
     "why": "{{hot}} بتضاعف الحرف: {{hotter}}.",
     "whyEn": "Hot doubles its letter: hotter."
    }
   ],
   "produce": [
    {
     "prompt": "Compare two cities with -er.",
     "ar": "قارن بين مدينتين بـ-er.",
     "model": "Cairo is bigger than Alexandria."
    },
    {
     "prompt": "Compare two things with more.",
     "ar": "قارن بين حاجتين بـmore.",
     "model": "This phone is more expensive than mine."
    },
    {
     "prompt": "Compare two people with better.",
     "ar": "قارن بين شخصين بـbetter.",
     "model": "My brother is better at football than me."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "المقارنة",
   "slug": "u32.html"
  },
  {
   "id": "a1-33",
   "num": 33,
   "title": {
    "en": "Superlatives",
    "ar": "التفضيل"
   },
   "rule": {
    "en": "Short adjectives take [[the]] + -est: the biggest, the oldest. Long adjectives take [[the most]]: the most expensive. Irregular: good → the best, bad → the worst.",
    "ar": "الصفات القصيرة بتاخد {{the}} + {{-est}}: the biggest. والطويلة بتاخد {{the most}}: the most expensive. والشاذ: good → {{the best}}، bad → {{the worst}}."
   },
   "why": "المقارنة بين اتنين، والتفضيل بين كتير. و{{the}} لازم تيجي قبل التفضيل لأن فيه حاجة واحدة هي الأعلى.",
   "whyEn": "A comparative compares two things; a superlative picks one out of many, so it always takes the.",
   "mistake": {
    "bad": "She is tallest girl in the class.",
    "good": "She is the tallest girl in the class.",
    "ar": "التفضيل بياخد {{the}} قبله على طول.",
    "en": "The superlative always takes the in front of it."
   },
   "table": {
    "title": "The most",
    "titleAr": "الأكثر",
    "head": {
     "a": "Adjective",
     "aAr": "الصفة",
     "b": "Superlative",
     "bAr": "التفضيل",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "short: big",
      "the biggest",
      "the biggest city"
     ],
     [
      "long: expensive",
      "the most expensive",
      "the most expensive car"
     ],
     [
      "irregular: good",
      "the best",
      "the best student"
     ]
    ]
   },
   "examples": [
    {
     "en": "Cairo is the biggest city in Egypt.",
     "ar": "القاهرة أكبر مدينة في مصر.",
     "target": "the biggest"
    },
    {
     "en": "This is the most expensive phone here.",
     "ar": "ده أغلى تليفون هنا.",
     "target": "the most expensive"
    },
    {
     "en": "She is the best student in the class.",
     "ar": "هي أحسن طالبة في الفصل.",
     "target": "the best"
    },
    {
     "en": "It was the worst day of the week.",
     "ar": "كان أسوأ يوم في الأسبوع.",
     "target": "the worst"
    },
    {
     "en": "He is the tallest boy in the team.",
     "ar": "هو أطول ولد في الفريق.",
     "target": "the tallest"
    },
    {
     "en": "This is the most interesting book I have.",
     "ar": "ده أمتع كتاب عندي.",
     "target": "the most interesting"
    }
   ],
   "choose": [
    {
     "q": "Cairo is ___ city in Egypt.",
     "opts": [
      "the biggest",
      "biggest",
      "the most big"
     ],
     "a": "the biggest",
     "why": {
      "biggest": "التفضيل محتاج {{the}}.",
      "the most big": "{{big}} قصيرة فبتاخد {{-est}} مش {{most}}."
     },
     "whyEn": {
      "biggest": "The superlative needs the.",
      "the most big": "Big is short, so it takes -est, not most."
     }
    },
    {
     "q": "This is ___ phone in the shop.",
     "opts": [
      "the most expensive",
      "the expensivest",
      "most expensive"
     ],
     "a": "the most expensive",
     "why": {
      "the expensivest": "{{expensive}} طويلة، فبتاخد {{the most}}.",
      "most expensive": "ناقصة {{the}}."
     },
     "whyEn": {
      "the expensivest": "Expensive is long, so it takes the most.",
      "most expensive": "It is missing the."
     }
    },
    {
     "q": "She is ___ student in the class.",
     "opts": [
      "the best",
      "the goodest",
      "best"
     ],
     "a": "the best",
     "why": {
      "the goodest": "{{good}} شاذة: {{the best}}.",
      "best": "التفضيل محتاج {{the}}."
     },
     "whyEn": {
      "the goodest": "Good is irregular: the best.",
      "best": "The superlative needs the."
     }
    },
    {
     "q": "He is ___ boy in the team.",
     "opts": [
      "the tallest",
      "tallest",
      "the most tall"
     ],
     "a": "the tallest",
     "why": {
      "tallest": "ناقصة {{the}}.",
      "the most tall": "{{tall}} قصيرة فبتاخد {{-est}}."
     },
     "whyEn": {
      "tallest": "It is missing the.",
      "the most tall": "Tall is short and takes -est."
     }
    }
   ],
   "complete": [
    {
     "q": "Cairo is ___ city in Egypt. (أكبر)",
     "accept": [
      "the biggest"
     ],
     "hint": "تفضيل",
     "hintEn": "superlative",
     "why": "{{the}} + {{biggest}}.",
     "whyEn": "The plus biggest."
    },
    {
     "q": "This is ___ phone here. (أغلى)",
     "accept": [
      "the most expensive"
     ],
     "hint": "صفة طويلة",
     "hintEn": "long adjective",
     "why": "الصفة الطويلة: {{the most expensive}}.",
     "whyEn": "Long adjectives take the most."
    },
    {
     "q": "She is ___ student in the class. (أحسن)",
     "accept": [
      "the best"
     ],
     "hint": "شاذة",
     "hintEn": "irregular",
     "why": "{{good}} → {{the best}}.",
     "whyEn": "Good becomes the best."
    },
    {
     "q": "He is ___ boy in the team. (أطول)",
     "accept": [
      "the tallest"
     ],
     "hint": "قصيرة",
     "hintEn": "short",
     "why": "{{the tallest}}.",
     "whyEn": "The tallest."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with the biggest about a city.",
     "ar": "اكتب جملة فيها the biggest عن مدينة.",
     "model": "Alexandria is the biggest city on the coast."
    },
    {
     "prompt": "Write a sentence with the best.",
     "ar": "اكتب جملة فيها the best.",
     "model": "This is the best restaurant in my area."
    },
    {
     "prompt": "Write a sentence with the most and a long adjective.",
     "ar": "اكتب جملة فيها the most وصفة طويلة.",
     "model": "It was the most difficult exam this year."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "التفضيل",
   "slug": "u33.html"
  },
  {
   "id": "a1-34",
   "num": 34,
   "title": {
    "en": "Adverbs of Manner",
    "ar": "ظروف الحال"
   },
   "rule": {
    "en": "Adverbs of manner say how something happens, and most are made by adding [[-ly]] to the adjective: quick → quickly, careful → carefully. They usually go after the verb or the object: She speaks slowly. Irregular: good → well, fast → fast.",
    "ar": "ظروف الحال بتقول إزاي الحاجة بتحصل، وأغلبها بيتكون بإضافة {{-ly}} للصفة: quick → quickly. وبتيجي بعد الفعل أو المفعول: She speaks slowly. والشاذ: good → {{well}}، fast → {{fast}}."
   },
   "why": "في العربي بنقول «بسرعة» أو «بهدوء»، والإنجليزي بيحوّل الصفة لظرف بـ{{-ly}}، والصفة لوحدها ما تنفعش تحل محل الظرف.",
   "whyEn": "English turns the adjective into an adverb with -ly. Using the adjective alone after a verb is the common mistake.",
   "mistake": {
    "bad": "She speaks very slow.",
    "good": "She speaks very slowly.",
    "ar": "بعد الفعل بنستخدم الظرف {{slowly}}، والصفة {{slow}} بتيجي قبل الاسم.",
    "en": "After a verb use the adverb slowly. The adjective slow belongs before a noun."
   },
   "table": {
    "title": "Adjective to adverb",
    "titleAr": "من الصفة للظرف",
    "head": {
     "a": "Adjective",
     "aAr": "الصفة",
     "b": "Adverb",
     "bAr": "الظرف",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "quick",
      "quickly",
      "He runs quickly."
     ],
     [
      "careful",
      "carefully",
      "She drives carefully."
     ],
     [
      "good",
      "well",
      "He speaks English well."
     ]
    ]
   },
   "examples": [
    {
     "en": "She speaks very slowly.",
     "ar": "هي بتتكلم ببطء شديد.",
     "target": "slowly"
    },
    {
     "en": "He drives carefully.",
     "ar": "هو بيسوق بحرص.",
     "target": "carefully"
    },
    {
     "en": "They finished the work quickly.",
     "ar": "هم خلصوا الشغل بسرعة.",
     "target": "quickly"
    },
    {
     "en": "She sings well.",
     "ar": "هي بتغني كويس.",
     "target": "well"
    },
    {
     "en": "He runs fast.",
     "ar": "هو بيجري بسرعة.",
     "target": "fast"
    },
    {
     "en": "Please speak clearly.",
     "ar": "اتكلم بوضوح لو سمحت.",
     "target": "clearly"
    }
   ],
   "choose": [
    {
     "q": "She speaks very ___.",
     "opts": [
      "slow",
      "slowly",
      "slowness"
     ],
     "a": "slowly",
     "why": {
      "slow": "بعد الفعل بنستخدم الظرف {{slowly}}.",
      "slowness": "{{slowness}} اسم، والجملة محتاجة ظرف."
     },
     "whyEn": {
      "slow": "After a verb we use the adverb slowly.",
      "slowness": "Slowness is a noun; the sentence needs an adverb."
     }
    },
    {
     "q": "He drives ___.",
     "opts": [
      "careful",
      "carefully",
      "care"
     ],
     "a": "carefully",
     "why": {
      "careful": "بعد الفعل بنستخدم {{carefully}}.",
      "care": "{{care}} اسم أو فعل، مش ظرف."
     },
     "whyEn": {
      "careful": "After a verb we use carefully.",
      "care": "Care is a noun or verb, not an adverb."
     }
    },
    {
     "q": "She sings ___.",
     "opts": [
      "good",
      "well",
      "goodly"
     ],
     "a": "well",
     "why": {
      "good": "{{good}} صفة، وظرفها {{well}}.",
      "goodly": "{{good}} ظرفها شاذ: {{well}}."
     },
     "whyEn": {
      "good": "Good is an adjective; its adverb is well.",
      "goodly": "Good has the irregular adverb well."
     }
    },
    {
     "q": "He runs very ___.",
     "opts": [
      "fastly",
      "fast",
      "fastness"
     ],
     "a": "fast",
     "why": {
      "fastly": "{{fast}} ظرفها زي الصفة من غير {{-ly}}.",
      "fastness": "{{fastness}} اسم مش ظرف."
     },
     "whyEn": {
      "fastly": "Fast does not take -ly; the form stays fast.",
      "fastness": "Fastness is a noun, not an adverb."
     }
    }
   ],
   "complete": [
    {
     "q": "She speaks ___. (ببطء)",
     "accept": [
      "slowly"
     ],
     "hint": "صفة + ly",
     "hintEn": "adjective + ly",
     "why": "{{slow}} + {{-ly}} = {{slowly}}.",
     "whyEn": "Slow plus -ly is slowly."
    },
    {
     "q": "He drives ___. (بحرص)",
     "accept": [
      "carefully"
     ],
     "hint": "صفة + ly",
     "hintEn": "adjective + ly",
     "why": "{{careful}} + {{-ly}}.",
     "whyEn": "Careful plus -ly."
    },
    {
     "q": "She sings ___. (كويس)",
     "accept": [
      "well"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "{{good}} ظرفها {{well}}.",
     "whyEn": "The adverb of good is well."
    },
    {
     "q": "They finished ___ . (بسرعة)",
     "accept": [
      "quickly",
      "fast"
     ],
     "hint": "ظرف",
     "hintEn": "adverb",
     "why": "{{quick}} + {{-ly}} = {{quickly}}.",
     "whyEn": "Quick plus -ly is quickly."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with an -ly adverb.",
     "ar": "اكتب جملة فيها ظرف بينتهي بـ-ly.",
     "model": "She answered the question quickly."
    },
    {
     "prompt": "Write a sentence with well.",
     "ar": "اكتب جملة فيها well.",
     "model": "He speaks English very well."
    },
    {
     "prompt": "Write a sentence with fast.",
     "ar": "اكتب جملة فيها fast.",
     "model": "My brother runs very fast."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "ظروف الحال",
   "slug": "u34.html"
  },
  {
   "id": "a1-r7",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 7",
    "ar": "مراجعة الباب السابع"
   },
   "summary": [
    {
     "en": "in for months and years, on for days, at for clock times.",
     "ar": "in للشهور والسنين، on للأيام، at للساعات."
    },
    {
     "en": "in inside, on a surface, at a point.",
     "ar": "in جوّه، on على سطح، at عند نقطة."
    },
    {
     "en": "Adjectives go before the noun and never take -s.",
     "ar": "الصفة قبل الاسم وما بتاخدش -s."
    },
    {
     "en": "Comparatives use -er or more + than; superlatives use the -est or the most.",
     "ar": "المقارنة -er أو more + than، والتفضيل the -est أو the most."
    },
    {
     "en": "Adverbs of manner take -ly; good becomes well.",
     "ar": "ظروف الحال بتاخد -ly، و good بتبقى well."
    }
   ],
   "mistake": {
    "bad": "He is the most tall boy and he speaks very slow in July Monday.",
    "good": "He is the tallest boy and he speaks very slowly on Monday in July.",
    "ar": "{{tall}} قصيرة فبتاخد {{the tallest}}، والظرف {{slowly}}، والأيام {{on}}.",
    "en": "Tall takes the tallest, the adverb is slowly, and days take on."
   },
   "examples": [
    {
     "en": "We meet on Friday at seven.",
     "ar": "إحنا بنتقابل يوم الجمعة الساعة سبعة.",
     "target": "on"
    },
    {
     "en": "The keys are on the table.",
     "ar": "المفاتيح على الترابيزة.",
     "target": "on"
    },
    {
     "en": "She is the tallest girl in class.",
     "ar": "هي أطول بنت في الفصل.",
     "target": "the tallest"
    },
    {
     "en": "This car is more expensive than mine.",
     "ar": "العربية دي أغلى من عربيتي.",
     "target": "more expensive"
    },
    {
     "en": "He speaks very slowly.",
     "ar": "هو بيتكلم ببطء شديد.",
     "target": "slowly"
    },
    {
     "en": "I was born in 2003.",
     "ar": "اتولدت سنة 2003.",
     "target": "in"
    }
   ],
   "choose": [
    {
     "q": "We meet ___ Friday.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": {
      "in": "الأيام بتاخد {{on}}.",
      "at": "{{at}} للساعات."
     },
     "whyEn": {
      "in": "Days take on.",
      "at": "At is for clock times."
     }
    },
    {
     "q": "The book is ___ the table.",
     "opts": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": {
      "in": "على السطح {{on}}.",
      "at": "{{at}} لنقطة مكان."
     },
     "whyEn": {
      "in": "On a surface is on.",
      "at": "At marks a point."
     }
    },
    {
     "q": "She is ___ girl in class.",
     "opts": [
      "the tallest",
      "tallest",
      "the most tall"
     ],
     "a": "the tallest",
     "why": {
      "tallest": "ناقصة {{the}}.",
      "the most tall": "{{tall}} قصيرة."
     },
     "whyEn": {
      "tallest": "Missing the.",
      "the most tall": "Tall is short."
     }
    },
    {
     "q": "This car is ___ than mine.",
     "opts": [
      "more expensive",
      "expensiver",
      "most expensive"
     ],
     "a": "more expensive",
     "why": {
      "expensiver": "{{expensive}} طويلة.",
      "most expensive": "{{than}} محتاجة مقارنة مش تفضيل."
     },
     "whyEn": {
      "expensiver": "Expensive is long.",
      "most expensive": "Than needs a comparative, not a superlative."
     }
    },
    {
     "q": "He speaks very ___.",
     "opts": [
      "slow",
      "slowly",
      "slowness"
     ],
     "a": "slowly",
     "why": {
      "slow": "بعد الفعل بنستخدم الظرف.",
      "slowness": "{{slowness}} اسم."
     },
     "whyEn": {
      "slow": "After a verb use the adverb.",
      "slowness": "Slowness is a noun."
     }
    }
   ],
   "complete": [
    {
     "q": "I was born ___ July.",
     "accept": [
      "in"
     ],
     "hint": "شهر",
     "hintEn": "a month",
     "why": "الشهور بتاخد {{in}}.",
     "whyEn": "Months take in."
    },
    {
     "q": "My brother is ___ than me. (أطول)",
     "accept": [
      "taller"
     ],
     "hint": "مقارنة",
     "hintEn": "comparative",
     "why": "{{taller than}}.",
     "whyEn": "Taller than."
    },
    {
     "q": "Cairo is ___ city in Egypt. (أكبر)",
     "accept": [
      "the biggest"
     ],
     "hint": "تفضيل",
     "hintEn": "superlative",
     "why": "{{the biggest}}.",
     "whyEn": "The biggest."
    },
    {
     "q": "She sings ___. (كويس)",
     "accept": [
      "well"
     ],
     "hint": "شاذ",
     "hintEn": "irregular",
     "why": "ظرف {{good}} هو {{well}}.",
     "whyEn": "The adverb of good is well."
    }
   ],
   "produce": [
    {
     "prompt": "Write three sentences about your city: one with a preposition of time, one comparative, one adverb.",
     "ar": "اكتب تلات جمل عن مدينتك: حرف زمن، ومقارنة، وظرف حال.",
     "model": "Cairo is very hot in July. It is bigger than Giza. People drive quickly there."
    },
    {
     "prompt": "Compare two friends with a comparative and a superlative.",
     "ar": "قارن بين صاحبين بمقارنة وتفضيل.",
     "model": "Ali is taller than Omar. Sara is the tallest in the group."
    }
   ],
   "part": {
    "num": 7,
    "en": "Prepositions, Adjectives, Adverbs",
    "ar": "حروف الجر والصفات والظروف"
   },
   "titleArHtml": "مراجعة الباب السابع",
   "slug": "r7.html"
  },
  {
   "id": "a1-35",
   "num": 35,
   "title": {
    "en": "Question Words",
    "ar": "أدوات الاستفهام"
   },
   "rule": {
    "en": "Question words go first: [[What]], [[Where]], [[When]], [[Who]], [[Why]], [[Which]], [[How]]. Then the question order follows: Where do you live? What is your name? How old are you?",
    "ar": "أدوات الاستفهام بتيجي الأول: {{What}} {{Where}} {{When}} {{Who}} {{Why}} {{Which}} {{How}}. وبعدها ترتيب السؤال: Where do you live? What is your name?"
   },
   "why": "العربي بيقول «انت ساكن فين؟» والأداة في الآخر، والإنجليزي بيحطها في الأول على طول.",
   "whyEn": "Arabic can put the question word at the end; English always puts it first.",
   "mistake": {
    "bad": "You live where?",
    "good": "Where do you live?",
    "ar": "الأداة بتيجي الأول، وبعدها {{do}} والفاعل والفعل.",
    "en": "The question word comes first, then do, the subject and the verb."
   },
   "table": {
    "title": "Asking",
    "titleAr": "السؤال",
    "head": {
     "a": "Word",
     "aAr": "الأداة",
     "b": "Asks about",
     "bAr": "بتسأل عن",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "Where",
      "place",
      "Where do you live?"
     ],
     [
      "What",
      "thing",
      "What is your name?"
     ],
     [
      "How old",
      "age",
      "How old are you?"
     ]
    ]
   },
   "examples": [
    {
     "en": "Where do you live?",
     "ar": "انت ساكن فين؟",
     "target": "Where"
    },
    {
     "en": "What is your name?",
     "ar": "اسمك إيه؟",
     "target": "What"
    },
    {
     "en": "When does the class start?",
     "ar": "الحصة بتبدأ امتى؟",
     "target": "When"
    },
    {
     "en": "Why are you late?",
     "ar": "انت متأخر ليه؟",
     "target": "Why"
    },
    {
     "en": "How old are you?",
     "ar": "عندك كام سنة؟",
     "target": "How old"
    },
    {
     "en": "Who is that man?",
     "ar": "الراجل ده مين؟",
     "target": "Who"
    }
   ],
   "choose": [
    {
     "q": "___ do you live?",
     "opts": [
      "Where",
      "What",
      "Who"
     ],
     "a": "Where",
     "why": {
      "What": "{{What}} بتسأل عن حاجة، والسؤال عن مكان.",
      "Who": "{{Who}} بتسأل عن شخص."
     },
     "whyEn": {
      "What": "What asks about a thing; this question asks about a place.",
      "Who": "Who asks about a person."
     }
    },
    {
     "q": "___ is your name?",
     "opts": [
      "What",
      "Where",
      "When"
     ],
     "a": "What",
     "why": {
      "Where": "{{Where}} للسؤال عن مكان.",
      "When": "{{When}} للسؤال عن وقت."
     },
     "whyEn": {
      "Where": "Where asks about a place.",
      "When": "When asks about time."
     }
    },
    {
     "q": "___ old are you?",
     "opts": [
      "How",
      "What",
      "Which"
     ],
     "a": "How",
     "why": {
      "What": "العمر بنسأل عنه بـ{{How old}}.",
      "Which": "{{Which}} للاختيار بين حاجتين."
     },
     "whyEn": {
      "What": "Age is asked with how old.",
      "Which": "Which asks you to choose between things."
     }
    },
    {
     "q": "___ are you late?",
     "opts": [
      "Why",
      "When",
      "Who"
     ],
     "a": "Why",
     "why": {
      "When": "{{When}} بتسأل عن وقت، والسؤال عن السبب.",
      "Who": "{{Who}} بتسأل عن شخص."
     },
     "whyEn": {
      "When": "When asks about time; this asks about a reason.",
      "Who": "Who asks about a person."
     }
    }
   ],
   "complete": [
    {
     "q": "___ do you live? (فين)",
     "accept": [
      "where"
     ],
     "hint": "مكان",
     "hintEn": "place",
     "why": "المكان بنسأل عنه بـ{{Where}}.",
     "whyEn": "A place is asked with Where."
    },
    {
     "q": "___ is your name? (إيه)",
     "accept": [
      "what"
     ],
     "hint": "حاجة",
     "hintEn": "thing",
     "why": "{{What}} للسؤال عن حاجة.",
     "whyEn": "What asks about a thing."
    },
    {
     "q": "___ does the class start? (امتى)",
     "accept": [
      "when"
     ],
     "hint": "وقت",
     "hintEn": "time",
     "why": "الوقت بنسأل عنه بـ{{When}}.",
     "whyEn": "Time is asked with When."
    },
    {
     "q": "___ old are you? (كام)",
     "accept": [
      "how"
     ],
     "hint": "عمر",
     "hintEn": "age",
     "why": "العمر بـ{{How old}}.",
     "whyEn": "Age is asked with How old."
    }
   ],
   "produce": [
    {
     "prompt": "Write a question with Where about your city.",
     "ar": "اكتب سؤال بـWhere عن مدينتك.",
     "model": "Where do you work?"
    },
    {
     "prompt": "Write a question with Why.",
     "ar": "اكتب سؤال بـWhy.",
     "model": "Why are you late today?"
    },
    {
     "prompt": "Write a question with How old.",
     "ar": "اكتب سؤال بـHow old.",
     "model": "How old is your brother?"
    }
   ],
   "part": {
    "num": 8,
    "en": "Questions, Linking and Time",
    "ar": "السؤال والربط والزمن"
   },
   "titleArHtml": "أدوات الاستفهام",
   "slug": "u35.html"
  },
  {
   "id": "a1-36",
   "num": 36,
   "title": {
    "en": "And, But, Or, Because",
    "ar": "الروابط البسيطة"
   },
   "rule": {
    "en": "[[And]] adds information: I like tea and coffee. [[But]] shows contrast: I like tea but I don't like coffee. [[Or]] gives a choice: tea or coffee? [[Because]] gives a reason: I am tired because I worked late.",
    "ar": "{{And}} بتضيف: I like tea and coffee. و{{But}} للتناقض: I like tea but I don't like coffee. و{{Or}} للاختيار. و{{Because}} للسبب: I am tired because I worked late."
   },
   "why": "العربي بيقول «و» في كل حاجة، والإنجليزي بيفرّق: إضافة {{and}}، تناقض {{but}}، سبب {{because}}.",
   "whyEn": "Arabic uses one connector for everything; English separates adding, contrasting and giving a reason.",
   "mistake": {
    "bad": "I am tired and I worked late.",
    "good": "I am tired because I worked late.",
    "ar": "لو الجملة التانية سبب، استخدم {{because}} مش {{and}}.",
    "en": "If the second part gives the reason, use because, not and."
   },
   "table": {
    "title": "Linking",
    "titleAr": "الربط",
    "head": {
     "a": "Word",
     "aAr": "الرابط",
     "b": "Does",
     "bAr": "بيعمل إيه",
     "c": "Example",
     "cAr": "مثال"
    },
    "rows": [
     [
      "and",
      "adds",
      "tea and coffee"
     ],
     [
      "but",
      "contrasts",
      "tea but not coffee"
     ],
     [
      "because",
      "gives a reason",
      "tired because I worked"
     ]
    ]
   },
   "examples": [
    {
     "en": "I like tea and coffee.",
     "ar": "بحب الشاي والقهوة.",
     "target": "and"
    },
    {
     "en": "I like tea but I don't like coffee.",
     "ar": "بحب الشاي بس ما بحبش القهوة.",
     "target": "but"
    },
    {
     "en": "Do you want tea or coffee?",
     "ar": "عايز شاي ولا قهوة؟",
     "target": "or"
    },
    {
     "en": "I am tired because I worked late.",
     "ar": "أنا تعبان عشان اشتغلت متأخر.",
     "target": "because"
    },
    {
     "en": "She is young but very clever.",
     "ar": "هي صغيرة بس ذكية جدًا.",
     "target": "but"
    },
    {
     "en": "We stayed at home because it rained.",
     "ar": "قعدنا في البيت عشان الدنيا مطرت.",
     "target": "because"
    }
   ],
   "choose": [
    {
     "q": "I am tired ___ I worked late.",
     "opts": [
      "and",
      "but",
      "because"
     ],
     "a": "because",
     "why": {
      "and": "{{and}} بتضيف، لكن هنا الجملة التانية سبب.",
      "but": "{{but}} للتناقض، ومفيش تناقض هنا."
     },
     "whyEn": {
      "and": "And adds; here the second part gives the reason.",
      "but": "But contrasts, and there is no contrast here."
     }
    },
    {
     "q": "I like tea ___ I don't like coffee.",
     "opts": [
      "and",
      "but",
      "because"
     ],
     "a": "but",
     "why": {
      "and": "{{and}} بتضيف، لكن هنا فيه تناقض.",
      "because": "{{because}} للسبب، ومفيش سبب هنا."
     },
     "whyEn": {
      "and": "And adds; here there is a contrast.",
      "because": "Because gives a reason, and there is none here."
     }
    },
    {
     "q": "Do you want tea ___ coffee?",
     "opts": [
      "and",
      "or",
      "but"
     ],
     "a": "or",
     "why": {
      "and": "{{and}} بتضيف الاتنين مع بعض، والسؤال اختيار.",
      "but": "{{but}} للتناقض مش للاختيار."
     },
     "whyEn": {
      "and": "And would mean both; the question asks you to choose.",
      "but": "But contrasts, it does not offer a choice."
     }
    },
    {
     "q": "She is young ___ very clever.",
     "opts": [
      "and",
      "but",
      "or"
     ],
     "a": "but",
     "why": {
      "and": "{{and}} بتضيف، لكن فيه تناقض بين الصغر والذكاء.",
      "or": "{{or}} للاختيار."
     },
     "whyEn": {
      "and": "And adds, but there is a contrast between young and clever.",
      "or": "Or offers a choice."
     }
    }
   ],
   "complete": [
    {
     "q": "I am tired ___ I worked late. (سبب)",
     "accept": [
      "because"
     ],
     "hint": "سبب",
     "hintEn": "reason",
     "why": "السبب بـ{{because}}.",
     "whyEn": "A reason takes because."
    },
    {
     "q": "I like tea ___ coffee. (إضافة)",
     "accept": [
      "and"
     ],
     "hint": "إضافة",
     "hintEn": "adding",
     "why": "الإضافة بـ{{and}}.",
     "whyEn": "Adding takes and."
    },
    {
     "q": "Tea ___ coffee? (اختيار)",
     "accept": [
      "or"
     ],
     "hint": "اختيار",
     "hintEn": "choice",
     "why": "الاختيار بـ{{or}}.",
     "whyEn": "A choice takes or."
    },
    {
     "q": "He is small ___ strong. (تناقض)",
     "accept": [
      "but"
     ],
     "hint": "تناقض",
     "hintEn": "contrast",
     "why": "التناقض بـ{{but}}.",
     "whyEn": "Contrast takes but."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with and.",
     "ar": "اكتب جملة فيها and.",
     "model": "I speak Arabic and English."
    },
    {
     "prompt": "Write a sentence with because.",
     "ar": "اكتب جملة فيها because.",
     "model": "I am at home because I am sick."
    },
    {
     "prompt": "Write a sentence with but.",
     "ar": "اكتب جملة فيها but.",
     "model": "The flat is small but very nice."
    }
   ],
   "part": {
    "num": 8,
    "en": "Questions, Linking and Time",
    "ar": "السؤال والربط والزمن"
   },
   "titleArHtml": "الروابط البسيطة",
   "slug": "u36.html"
  },
  {
   "id": "a1-37",
   "num": 37,
   "title": {
    "en": "Time Expressions",
    "ar": "تعبيرات الزمن yesterday / last week…"
   },
   "rule": {
    "en": "Past time expressions: [[yesterday]], [[last night]], [[last week]], [[two days ago]], [[in 2020]]. Present: [[today]], [[this morning]], [[now]]. Future: [[tomorrow]], [[next week]], [[next month]]. The tense has to match the time.",
    "ar": "تعبيرات الماضي: {{yesterday}} {{last night}} {{last week}} {{two days ago}}. والحاضر: {{today}} {{this morning}} {{now}}. والمستقبل: {{tomorrow}} {{next week}}. والزمن لازم يطابق التعبير."
   },
   "why": "{{ago}} بتيجي بعد المدة (two days ago)، و{{last}} و{{next}} قبلها (last week, next week). لو خلطت الترتيب الجملة تتلغبط.",
   "whyEn": "Ago comes after the period, while last and next come before it. And a past expression needs a past verb.",
   "mistake": {
    "bad": "I go to the club yesterday.",
    "good": "I went to the club yesterday.",
    "ar": "{{yesterday}} ماضي، فلازم الفعل يبقى ماضي كمان: {{went}}.",
    "en": "Yesterday is past, so the verb has to be past too: went."
   },
   "table": {
    "title": "When",
    "titleAr": "امتى",
    "head": {
     "a": "Time",
     "aAr": "الزمن",
     "b": "Expressions",
     "bAr": "التعبيرات",
     "c": "Tense",
     "cAr": "الزمن النحوي"
    },
    "rows": [
     [
      "past",
      "yesterday, last week, two days ago",
      "went"
     ],
     [
      "present",
      "today, now, this morning",
      "go / am going"
     ],
     [
      "future",
      "tomorrow, next week",
      "will / going to"
     ]
    ]
   },
   "examples": [
    {
     "en": "I went to the club yesterday.",
     "ar": "رحت النادي امبارح.",
     "target": "yesterday"
    },
    {
     "en": "She called me two days ago.",
     "ar": "هي كلمتني من يومين.",
     "target": "ago"
    },
    {
     "en": "We are working late today.",
     "ar": "إحنا بنشتغل متأخر النهاردة.",
     "target": "today"
    },
    {
     "en": "They will come next week.",
     "ar": "هم هييجوا الأسبوع الجاي.",
     "target": "next week"
    },
    {
     "en": "I saw him last night.",
     "ar": "شوفته امبارح بالليل.",
     "target": "last night"
    },
    {
     "en": "I am going to travel tomorrow.",
     "ar": "أنا هسافر بكرة.",
     "target": "tomorrow"
    }
   ],
   "choose": [
    {
     "q": "I ___ to the club yesterday.",
     "opts": [
      "go",
      "went",
      "am going"
     ],
     "a": "went",
     "why": {
      "go": "{{yesterday}} ماضي، فالفعل لازم ماضي.",
      "am going": "{{am going}} للمستقبل، و{{yesterday}} ماضي."
     },
     "whyEn": {
      "go": "Yesterday is past, so the verb must be past.",
      "am going": "That is future, and yesterday is past."
     }
    },
    {
     "q": "She called me two days ___.",
     "opts": [
      "ago",
      "last",
      "before"
     ],
     "a": "ago",
     "why": {
      "last": "{{last}} بتيجي قبل الفترة: {{last week}}، لكن بعد الفترة بنستخدم {{ago}}.",
      "before": "{{before}} لوحدها ما بتحلش محل {{ago}} هنا."
     },
     "whyEn": {
      "last": "Last comes before the period; after a period we use ago.",
      "before": "Before does not replace ago in this pattern."
     }
    },
    {
     "q": "They will come ___ week.",
     "opts": [
      "next",
      "ago",
      "last"
     ],
     "a": "next",
     "why": {
      "ago": "{{ago}} للماضي، و{{will come}} مستقبل.",
      "last": "{{last week}} ماضي، و{{will}} مستقبل."
     },
     "whyEn": {
      "ago": "Ago is past, and will come is future.",
      "last": "Last week is past, and will is future."
     }
    },
    {
     "q": "We ___ working late today.",
     "opts": [
      "are",
      "were",
      "will"
     ],
     "a": "are",
     "why": {
      "were": "{{today}} مش ماضي، والجملة عن النهاردة.",
      "will": "{{will working}} مش شكل صحيح."
     },
     "whyEn": {
      "were": "Today is not past, and the sentence is about now.",
      "will": "Will working is not a correct form."
     }
    }
   ],
   "complete": [
    {
     "q": "I ___ to the club yesterday. (go)",
     "accept": [
      "went"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{yesterday}} محتاجة ماضي: {{went}}.",
     "whyEn": "Yesterday needs a past verb: went."
    },
    {
     "q": "She called me two days ___.",
     "accept": [
      "ago"
     ],
     "hint": "بعد المدة",
     "hintEn": "after the period",
     "why": "بعد المدة بنستخدم {{ago}}.",
     "whyEn": "After a period we use ago."
    },
    {
     "q": "They will come ___ week.",
     "accept": [
      "next"
     ],
     "hint": "مستقبل",
     "hintEn": "future",
     "why": "{{next week}} للمستقبل.",
     "whyEn": "Next week is future."
    },
    {
     "q": "I saw him ___ night.",
     "accept": [
      "last"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{last night}} تعبير ماضي.",
     "whyEn": "Last night is a past expression."
    }
   ],
   "produce": [
    {
     "prompt": "Write a sentence with yesterday and a past verb.",
     "ar": "اكتب جملة فيها yesterday وفعل ماضي.",
     "model": "I visited my grandmother yesterday."
    },
    {
     "prompt": "Write a sentence with next week.",
     "ar": "اكتب جملة فيها next week.",
     "model": "We are going to travel next week."
    },
    {
     "prompt": "Write a sentence with two days ago.",
     "ar": "اكتب جملة فيها two days ago.",
     "model": "She started her new job two days ago."
    }
   ],
   "part": {
    "num": 8,
    "en": "Questions, Linking and Time",
    "ar": "السؤال والربط والزمن"
   },
   "titleArHtml": "تعبيرات الزمن <bdi class=\"tok\">yesterday / last week…</bdi>",
   "slug": "u37.html"
  },
  {
   "id": "a1-r8",
   "kind": "revision",
   "title": {
    "en": "Revision — Part 8",
    "ar": "مراجعة الباب الثامن"
   },
   "summary": [
    {
     "en": "Question words come first: where, what, when, why, who, how.",
     "ar": "أدوات الاستفهام بتيجي الأول."
    },
    {
     "en": "and adds, but contrasts, or chooses, because gives a reason.",
     "ar": "and للإضافة، but للتناقض، or للاختيار، because للسبب."
    },
    {
     "en": "Yesterday, last week and ago are past; tomorrow and next week are future.",
     "ar": "yesterday و last week و ago للماضي، و tomorrow و next week للمستقبل."
    },
    {
     "en": "The tense has to match the time expression.",
     "ar": "الزمن لازم يطابق تعبير الزمن."
    }
   ],
   "mistake": {
    "bad": "Where you go yesterday and why you are tired?",
    "good": "Where did you go yesterday, and why are you tired?",
    "ar": "السؤال في الماضي محتاج {{did}}، وأداة الاستفهام بتيجي الأول.",
    "en": "A past question needs did, and the question word comes first."
   },
   "examples": [
    {
     "en": "Where did you go yesterday?",
     "ar": "رحت فين امبارح؟",
     "target": "Where"
    },
    {
     "en": "I stayed at home because I was tired.",
     "ar": "قعدت في البيت عشان كنت تعبان.",
     "target": "because"
    },
    {
     "en": "What are you going to do next week?",
     "ar": "هتعمل إيه الأسبوع الجاي؟",
     "target": "next week"
    },
    {
     "en": "She is young but very clever.",
     "ar": "هي صغيرة بس ذكية جدًا.",
     "target": "but"
    },
    {
     "en": "How old is your brother?",
     "ar": "أخوك عنده كام سنة؟",
     "target": "How old"
    },
    {
     "en": "They came two days ago.",
     "ar": "هم جم من يومين.",
     "target": "ago"
    }
   ],
   "choose": [
    {
     "q": "___ did you go yesterday?",
     "opts": [
      "Where",
      "What",
      "Who"
     ],
     "a": "Where",
     "why": {
      "What": "{{What}} عن حاجة، والسؤال عن مكان.",
      "Who": "{{Who}} عن شخص."
     },
     "whyEn": {
      "What": "What asks about a thing.",
      "Who": "Who asks about a person."
     }
    },
    {
     "q": "I stayed at home ___ I was tired.",
     "opts": [
      "and",
      "but",
      "because"
     ],
     "a": "because",
     "why": {
      "and": "{{and}} بتضيف، والجملة سبب.",
      "but": "{{but}} للتناقض."
     },
     "whyEn": {
      "and": "And adds; this is a reason.",
      "but": "But contrasts."
     }
    },
    {
     "q": "They came two days ___.",
     "opts": [
      "ago",
      "last",
      "next"
     ],
     "a": "ago",
     "why": {
      "last": "{{last}} قبل الفترة.",
      "next": "{{next}} للمستقبل."
     },
     "whyEn": {
      "last": "Last comes before the period.",
      "next": "Next is future."
     }
    },
    {
     "q": "What ___ you going to do next week?",
     "opts": [
      "are",
      "do",
      "did"
     ],
     "a": "are",
     "why": {
      "do": "{{going to}} محتاجة {{be}}.",
      "did": "{{next week}} مستقبل."
     },
     "whyEn": {
      "do": "Going to needs be.",
      "did": "Next week is future."
     }
    },
    {
     "q": "She is young ___ very clever.",
     "opts": [
      "and",
      "but",
      "or"
     ],
     "a": "but",
     "why": {
      "and": "{{and}} بتضيف، لكن فيه تناقض.",
      "or": "{{or}} للاختيار."
     },
     "whyEn": {
      "and": "And adds, but there is a contrast.",
      "or": "Or offers a choice."
     }
    }
   ],
   "complete": [
    {
     "q": "___ do you live? (فين)",
     "accept": [
      "where"
     ],
     "hint": "مكان",
     "hintEn": "place",
     "why": "المكان بـ{{Where}}.",
     "whyEn": "A place takes Where."
    },
    {
     "q": "I am tired ___ I worked late.",
     "accept": [
      "because"
     ],
     "hint": "سبب",
     "hintEn": "reason",
     "why": "السبب بـ{{because}}.",
     "whyEn": "A reason takes because."
    },
    {
     "q": "I went to the club ___. (امبارح)",
     "accept": [
      "yesterday"
     ],
     "hint": "ماضي",
     "hintEn": "past",
     "why": "{{yesterday}} مع فعل ماضي.",
     "whyEn": "Yesterday goes with a past verb."
    },
    {
     "q": "They will come ___ week.",
     "accept": [
      "next"
     ],
     "hint": "مستقبل",
     "hintEn": "future",
     "why": "{{next week}}.",
     "whyEn": "Next week."
    }
   ],
   "produce": [
    {
     "prompt": "Write three questions with different question words.",
     "ar": "اكتب تلات أسئلة بأدوات استفهام مختلفة.",
     "model": "Where do you live? What is your job? Why are you late?"
    },
    {
     "prompt": "Write a short paragraph about your week using and, but and because.",
     "ar": "اكتب فقرة قصيرة عن أسبوعك فيها and و but و because.",
     "model": "I worked every day this week and I was very tired, but I finished everything because I planned my time."
    }
   ],
   "part": {
    "num": 8,
    "en": "Questions, Linking and Time",
    "ar": "السؤال والربط والزمن"
   },
   "titleArHtml": "مراجعة الباب الثامن",
   "slug": "r8.html"
  }
 ]
};
