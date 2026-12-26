/* ==========================================================================
   Consistency English — بنك التحدي اليومي
   كل عنصر: جملة فيها غلطة واحدة + التصحيح (أكتر من صيغة مقبولة) + شرح قصير.
   الترتيب من A2 لـ C1، والاختيار اليومي بيعتمد على تاريخ اليوم (مفيش سيرفر).
   ========================================================================== */
window.CE_CHALLENGES = [

  /* ------------------------------- A2 (15) ------------------------------- */
  { lv:'A2', bad:'She go to school every day.',
    good:['She goes to school every day.'],
    tip:'مع he/she/it بنزوّد s على الفعل في المضارع البسيط.' ,
    opts:["She goes to school every day.", "She go to school every day.", "She going to school every day.", "She goes to school every days."]},

  { lv:'A2', bad:"She don't like coffee.",
    good:["She doesn't like coffee."],
    tip:'النفي مع she بيكون doesn’t مش don’t.' ,
    opts:["She doesn't like coffee.", "She don't like coffee.", "She doesn't likes coffee.", "She not like coffee."]},

  { lv:'A2', bad:'I have 20 years old.',
    good:['I am 20 years old.'],
    tip:'العمر بنقوله بـ am/is/are، مش have.' ,
    opts:["I am 20 years old.", "I have 20 years old.", "I has 20 years old.", "I am have 20 years old."]},

  { lv:'A2', bad:'Yesterday I go to the market.',
    good:['Yesterday I went to the market.'],
    tip:'مع yesterday بنستخدم الماضي: go ← went.' ,
    opts:["Yesterday I went to the market.", "Yesterday I go to the market.", "Yesterday I gone to the market.", "Yesterday I was go to the market."]},

  { lv:'A2', bad:'He is more taller than me.',
    good:['He is taller than me.'],
    tip:'taller أصلًا comparative، فمش محتاجة more.' ,
    opts:["He is taller than me.", "He is more taller than me.", "He is more tall than me.", "He is tallest than me."]},

  { lv:'A2', bad:'There is many people in the park.',
    good:['There are many people in the park.'],
    tip:'people جمع، فبنستخدم are.' ,
    opts:["There are many people in the park.", "There is many people in the park.", "There have many people in the park.", "There are much people in the park."]},

  { lv:'A2', bad:'She can sings very well.',
    good:['She can sing very well.'],
    tip:'بعد can الفعل بيبقى في المصدر من غير s.' ,
    opts:["She can sing very well.", "She can sings very well.", "She can singing very well.", "She cans sing very well."]},

  { lv:'A2', bad:"I didn't saw him yesterday.",
    good:["I didn't see him yesterday."],
    tip:'بعد didn’t الفعل بيرجع للمصدر: see مش saw.' ,
    opts:["I didn't see him yesterday.", "I didn't saw him yesterday.", "I didn't seen him yesterday.", "I don't saw him yesterday."]},

  { lv:'A2', bad:'My father work in a bank.',
    good:['My father works in a bank.'],
    tip:'father = he، فالفعل بياخد s.' ,
    opts:["My father works in a bank.", "My father work in a bank.", "My father working in a bank.", "My father works in a banks."]},

  { lv:'A2', bad:'We was at home last night.',
    good:['We were at home last night.'],
    tip:'we معاها were.' ,
    opts:["We were at home last night.", "We was at home last night.", "We been at home last night.", "We was be at home last night."]},

  { lv:'A2', bad:'I am agree with you.',
    good:['I agree with you.'],
    tip:'agree فعل، مش صفة، فمش بنحط قبلها am.' ,
    opts:["I agree with you.", "I am agree with you.", "I am agreeing with you.", "I agrees with you."]},

  { lv:'A2', bad:'I am living here since 2019.',
    good:['I have lived here since 2019.', 'I have been living here since 2019.'],
    tip:'مع since بنستخدم المضارع التام: have lived / have been living.' ,
    opts:["I have lived here since 2019.", "I am living here since 2019.", "I live here since 2019.", "I have living here since 2019."]},

  { lv:'A2', bad:'He don’t have any brothers.',
    good:["He doesn't have any brothers."],
    tip:'مع he بنقول doesn’t، مش don’t.' ,
    opts:["He doesn't have any brothers.", "He don't have any brothers.", "He doesn't has any brothers.", "He not have any brothers."]},

  { lv:'A2', bad:'This book is more interesting that the other one.',
    good:['This book is more interesting than the other one.'],
    tip:'المقارنة بـ than مش that.' ,
    opts:["This book is more interesting than the other one.", "This book is more interesting that the other one.", "This book is most interesting than the other one.", "This book is more interesting then the other one."]},

  { lv:'A2', bad:'I go to bed last night at 11.',
    good:['I went to bed last night at 11.'],
    tip:'last night = ماضي، فـ go ← went.' ,
    opts:["I went to bed last night at 11.", "I go to bed last night at 11.", "I gone to bed last night at 11.", "I was go to bed last night at 11."]},

  /* ------------------------------- B1 (15) ------------------------------- */
  { lv:'B1', bad:'If I will see him, I will tell him.',
    good:['If I see him, I will tell him.'],
    tip:'في الشرط الأول، جملة if بتاخد مضارع بسيط مش will.' },

  { lv:'B1', bad:'I am used to wake up early.',
    good:['I am used to waking up early.'],
    tip:'بعد used to (بمعنى متعوّد) بنستخدم الفعل + ing.' },

  { lv:'B1', bad:'She suggested me to apply for the job.',
    good:['She suggested that I apply for the job.', 'She suggested applying for the job.'],
    tip:'suggest مش بتاخد مفعول + to، بنقول suggest that + فاعل، أو suggest + ing.' },

  { lv:'B1', bad:'He explained me the rule.',
    good:['He explained the rule to me.'],
    tip:'explain + الحاجة + to + الشخص.' },

  { lv:'B1', bad:'I look forward to hear from you.',
    good:['I look forward to hearing from you.'],
    tip:'بعد look forward to الفعل بيبقى + ing: hearing.' },

  { lv:'B1', bad:'The film was so boring that I felt asleep.',
    good:['The film was so boring that I fell asleep.'],
    tip:'التعبير الصح هو fall asleep (fell asleep)، مش feel asleep.' },

  { lv:'B1', bad:'Despite of the rain, we went out.',
    good:['Despite the rain, we went out.', 'In spite of the rain, we went out.'],
    tip:'despite من غير of، أو in spite of بالكامل.' },

  { lv:'B1', bad:'I have been working here since three years.',
    good:['I have been working here for three years.'],
    tip:'since للميعاد المحدد، for للمدة (three years).' },

  { lv:'B1', bad:'She is married with a doctor.',
    good:['She is married to a doctor.'],
    tip:'married to مش married with.' },

  { lv:'B1', bad:'I prefer tea than coffee.',
    good:['I prefer tea to coffee.'],
    tip:'prefer … to … مش than.' },

  { lv:'B1', bad:'Everybody are ready.',
    good:['Everybody is ready.'],
    tip:'everybody مفرد، فالفعل بيبقى is.' },

  { lv:'B1', bad:'He denied to steal the money.',
    good:['He denied stealing the money.'],
    tip:'بعد deny الفعل بيبقى + ing: stealing.' },

  { lv:'B1', bad:'I am boring in this class.',
    good:['I am bored in this class.'],
    tip:'bored = أنا زهقان، boring = الحاجة مملة.' },

  { lv:'B1', bad:'We arrived to the airport late.',
    good:['We arrived at the airport late.'],
    tip:'arrive at للمكان المحدد، arrive in للمدينة.' },

  { lv:'B1', bad:'He asked me where do I live.',
    good:['He asked me where I live.', 'He asked me where I lived.'],
    tip:'في الكلام غير المباشر بنشيل do والترتيب بيرجع طبيعي.' },

  /* ------------------------------- B2 (12) ------------------------------- */
  { lv:'B2', bad:'The report needs to be finish by Friday.',
    good:['The report needs to be finished by Friday.'],
    tip:'بعد to be بنستخدم التصريف التالت: finished.' },

  { lv:'B2', bad:"I would rather you don't smoke here.",
    good:["I would rather you didn't smoke here."],
    tip:'would rather + فاعل + ماضي بسيط.' },

  { lv:'B2', bad:'Hardly he had arrived when it started raining.',
    good:['Hardly had he arrived when it started raining.'],
    tip:'بعد Hardly بنقلب الترتيب: Hardly had he…' },

  { lv:'B2', bad:'Neither of the two options are good.',
    good:['Neither of the two options is good.'],
    tip:'neither of + جمع، بس الفعل بيبقى مفرد رسميًا.' },

  { lv:'B2', bad:'Provided that you will come, I will wait.',
    good:['Provided that you come, I will wait.'],
    tip:'provided that زي if، فبتاخد مضارع مش will.' },

  { lv:'B2', bad:'She made me to feel welcome.',
    good:['She made me feel welcome.'],
    tip:'make + مفعول + مصدر من غير to.' },

  { lv:'B2', bad:"It's high time we go home.",
    good:["It's high time we went home."],
    tip:'it’s high time + ماضي بسيط.' },

  { lv:'B2', bad:'The book, that I bought yesterday, is great.',
    good:['The book, which I bought yesterday, is great.'],
    tip:'في الجملة الوصفية غير المحددة بنستخدم which مش that.' },

  { lv:'B2', bad:'He is capable to run the team.',
    good:['He is capable of running the team.'],
    tip:'capable of + الفعل + ing: of running.' },

  { lv:'B2', bad:'No sooner I had left than the phone rang.',
    good:['No sooner had I left than the phone rang.'],
    tip:'No sooner + had + فاعل…' },

  { lv:'B2', bad:'I wish I would have studied harder.',
    good:['I wish I had studied harder.'],
    tip:'wish عن الماضي = had + التصريف التالت.' },

  { lv:'B2', bad:'The company is consisted of five departments.',
    good:['The company consists of five departments.'],
    tip:'consist فعل عادي، مفيش is consisted.' },

  /* ------------------------------- C1 (9) -------------------------------- */
  { lv:'C1', bad:'Had I would have known, I would have called.',
    good:['Had I known, I would have called.'],
    tip:'الشرط المعكوس: Had I known (مش would have).' },

  { lv:'C1', bad:'Not until he left did I realised how much he mattered.',
    good:['Not until he left did I realise how much he mattered.'],
    tip:'بعد did الفعل بيرجع للمصدر: realise.' },

  { lv:'C1', bad:'Should you need any assistance, please do not hesitate contacting me.',
    good:['Should you need any assistance, please do not hesitate to contact me.'],
    tip:'hesitate to + مصدر.' },

  { lv:'C1', bad:'The findings suggests that the policy requires revising.',
    good:['The findings suggest that the policy requires revising.'],
    tip:'findings جمع، فالفعل بدون s.' },

  { lv:'C1', bad:'Seldom I have seen such dedication.',
    good:['Seldom have I seen such dedication.'],
    tip:'بعد الظروف المنفية زي Seldom بنقلب الترتيب.' },

  { lv:'C1', bad:'Were it not for his help, I would have failed to finished the report.',
    good:['Were it not for his help, I would have failed to finish the report.'],
    tip:'بعد to الفعل في المصدر: finish.' },

  { lv:'C1', bad:'Little she knew that the decision had already been taken.',
    good:['Little did she know that the decision had already been taken.'],
    tip:'Little did she know — تركيب ثابت.' },

  { lv:'C1', bad:'Having been completed the survey, the team analysed the results.',
    good:['Having completed the survey, the team analysed the results.'],
    tip:'Having + التصريف التالت من غير been.' },

  { lv:'C1', bad:'Rarely we get such an opportunity.',
    good:['Rarely do we get such an opportunity.'],
    tip:'Rarely + do + فاعل + مصدر.' }
];

/* الخيارات الجاهزة لكل سؤال: أربع صيغ لنفس الجملة، واحدة صح والتلاتة
   غلط لنفس السبب. الويدجت بيستخدمها لو موجودة، وإلا بيرجع لطريقته القديمة
   اللي كانت بتاخد تصحيحات من أسئلة تانية. */
window.CE_CHALLENGE_OPTS = function (item) {
  if (!item || !item.opts || !item.opts.length) return null;
  return item.opts.slice();
};
