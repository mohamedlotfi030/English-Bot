/* Consistency English — encouragement lines (Egyptian Arabic)
   Bank, not AI: nothing here is generated at runtime.
   To add lines, append to the array for that state. Any number of variants works.
   {n} is replaced by a number written the Arabic way: 1 يوم واحد, 2 يومين, 3-10 أيام, 11+ يوم.
   Rules: no emoji, no preaching, <= 12 words, never promise a feature that does not exist. */
(function (root) {
  var LINES = {
    correct: [
      'كده بالظبط.',
      'صح، وواضح إنك فاهم.',
      'مظبوطة، كمّل كده.',
      'إجابة صح من غير تفكير كتير.',
      'برافو عليك، دي كانت صح.'
    ],
    wrong: [
      'مش مشكلة، جرّب تاني.',
      'قربت أوي، ركّز في الكلمة.',
      'غلط بسيط، عادي.',
      'مفيش حاجة، كلنا بنغلط ونتعلم.',
      'خد نفسك وجرّب تاني.'
    ],
    streak: [
      'يوم جديد وانت مكمّل.',
      '{n} ورا بعض، استمر.',
      'حافظ على السلسلة، إنت قادر.',
      'يوم كمان في السلسلة.',
      'الاستمرار ده هو الفرق.'
    ],
    newWord: [
      'كلمة جديدة في جعبتك.',
      'الكلمة دي بقت معاك.',
      'حفظت واحدة جديدة النهاردة.',
      'كمّل، كل كلمة بتحسب.',
      'دي هتفضل معاك.'
    ],
    comeback: [
      'نورت، وحشتنا.',
      'رجعت، وده أهم حاجة.',
      'مش مهم الغياب، المهم إنك هنا.',
      'يلا نكمّل من حيث ما وقفت.',
      'بداية جديدة من النهاردة.'
    ],
    lessonDone: [
      'خلصت الدرس، شغل حلو.',
      'درس كامل خلص.',
      'وصلت لآخر الدرس، تمام.',
      'ده إنجاز، خد لحظة ترتاح.',
      'الدرس خلص، وجه اللي بعده.'
    ],
    firstHello: [
      'أهلاً بيك، أنا نور.',
      'أهلاً، نبدأ واحدة واحدة.',
      'مرحبا، هكون معاك خطوة بخطوة.',
      'أهلاً بيك في أول درس.',
      'يسعدني أكون معاك.'
    ]
  };

  // Arabic number agreement for the {n} placeholder.
  function daysWord(n) {
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    if (n >= 3 && n <= 10) return n + ' أيام';
    return n + ' يوم';
  }

  var last = {};
  function pick(state, n) {
    var arr = LINES[state];
    if (!arr || !arr.length) return '';
    var pool = arr.length > 1 ? arr.filter(function (_, i) { return i !== last[state]; }) : arr;
    var i = Math.floor(Math.random() * pool.length);
    var line = pool[i];
    last[state] = arr.indexOf(line);
    if (n != null) line = line.replace('{n}', daysWord(n));
    return line;
  }

  // زي pick بس بترجّع السطر ورقمه مع بعض، عشان الكود يعرف يشغّل مقطع الصوت المطابق.
  function pickLine(state, n) {
    var arr = LINES[state];
    if (!arr || !arr.length) return null;
    var pool = arr.length > 1 ? arr.filter(function (_, i) { return i !== last[state]; }) : arr;
    var line = pool[Math.floor(Math.random() * pool.length)];
    last[state] = arr.indexOf(line);
    var text = n != null ? line.replace('{n}', daysWord(n)) : line;
    return { text: text, i: last[state] };
  }

  var api = { LINES: LINES, pick: pick, pickLine: pickLine, daysWord: daysWord };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CEEncouragement = api;
})(typeof window !== 'undefined' ? window : globalThis);
