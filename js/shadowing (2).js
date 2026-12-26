/* ==========================================================
   English-Bot
   shadowing.js
   قسم الشادوينج: تسمع العبارة، تكرّرها معاها في نفس الوقت
   (مش بعدها)، وبعدين تسمع الأصلية وتسجيلك ورا بعض.

   العبارات مسجّلة بصوت واحد ثابت على الموقع
   (assets/shadowing/<id>.mp3 و <id>-slow.mp3)، ومفيش أي API
   مدفوع. لو ملف الصوت فشل، بنرجع لصوت المتصفح.
========================================================== */

"use strict";

(function () {

    var STR = {"ar":{"steps":["اختار العبارة","اسمع وكرّر","قارن"],"groupsTitle":"المجموعات","groupsHint":"عشرين مجموعة من العبارات الشائعة. اختار مجموعة وابدأ.","pickTitle":"العبارات","pickHint":"دوس على أي عبارة تسمعها وتكرّرها معاها.","count":"عبارة","listen":"اسمع","slow":"أبطأ","record":"سجّل معايا","stop":"وقّف","reRecord":"سجّل تاني","next":"عبارة تانية","back":"غيّر العبارة","groups":"المجموعات","original":"الأصلية","mine":"تسجيلك","both":"اسمع الاتنين ورا بعض","originalNote":"تسجيل ثابت للعبارة","mineNote":"اللي سجّلته من المايك","recordingNote":"بتسجّل دلوقتي — كرّر مع الصوت بصوت مسموع.","compareTitle":"قارن","compareHint":"اسمع الأصلي، وبعده تسجيلك، ولاحظ الإيقاع والنغمة.","headphones":"لو سمعت الأصلي جوه تسجيلك، جرّب سماعة — المايك بيسجل الصوت اللي حواليك.","micDenied":"المتصفح رفض المايك. من إعدادات الموقع في المتصفح اسمح بالميكروفون وبعدين جرّب تاني.","micNoDevice":"مفيش ميكروفون متاح على الجهاز ده.","micUnsupported":"المتصفح ده مش بيدعم التسجيل. جرّب Chrome أو Safari حديث.","noSpeech":"المتصفح مش بيرفع صوت. العبارة مكتوبة، والميكروفون لسه شغال.","retry":"حاول تاني"},"en":{"steps":["Pick a phrase","Listen & repeat","Compare"],"groupsTitle":"Groups","groupsHint":"Twenty groups of everyday phrases. Pick one and start.","pickTitle":"Phrases","pickHint":"Tap any phrase to hear it and say it along.","count":"phrases","listen":"Listen","slow":"Slower","record":"Record with it","stop":"Stop","reRecord":"Record again","next":"Next phrase","back":"Change phrase","groups":"Groups","original":"Original","mine":"Your recording","both":"Play both in a row","originalNote":"Recorded phrase","mineNote":"Recorded from your mic","recordingNote":"Recording now — say it out loud along with the audio.","compareTitle":"Compare","compareHint":"Hear the original, then yours. Listen for rhythm and stress.","headphones":"If you can hear the original inside your recording, try headphones — the mic picks up the room.","micDenied":"The browser blocked the mic. Allow the microphone for this site, then try again.","micNoDevice":"No microphone on this device.","micUnsupported":"This browser cannot record. Try a recent Chrome or Safari.","noSpeech":"This browser has no speech voice. The phrase is on screen and the mic still works.","retry":"Try again"}};

    var DATA = {"groups":[{"key":"sleep","en":"Sleep & routine","ar":"النوم والروتين","items":[[801,"I'm sleepy.","أشعر بالنعاس."],[802,"I slept well.","نمت جيدًا."],[803,"I couldn't sleep last night.","لم أستطع النوم ليلة أمس."],[804,"Wake me up at six.","أيقظني في السادسة."],[805,"Set the alarm.","اضبط المنبه."],[806,"I'm a light sleeper.","نومي خفيف."],[807,"I had a bad dream.","رأيت حلمًا مزعجًا."],[808,"Turn off the lights.","أطفئ الأضواء."],[809,"I need a nap.","أحتاج إلى قيلولة."],[810,"Sleep tight.","نم قرير العين."]]},{"key":"transport","en":"Transport","ar":"المواصلات","items":[[811,"Which platform is it?","أي رصيف هو؟"],[812,"The train is delayed.","القطار متأخر."],[813,"Is this the right train?","هل هذا هو القطار الصحيح؟"],[814,"Two tickets, please.","تذكرتان من فضلك."],[815,"Where do I change?","أين أبدل؟"],[816,"When does it leave?","متى يغادر؟"],[817,"Mind the gap.","انتبه للفجوة."],[818,"It's the next stop.","إنها المحطة التالية."],[819,"I missed my bus.","فاتتني الحافلة."],[820,"Is there a direct bus?","هل توجد حافلة مباشرة؟"]]},{"key":"shopping","en":"Shopping","ar":"الشراء والأجهزة","items":[[821,"Does it come with a warranty?","هل يأتي مع ضمان؟"],[822,"How much storage does it have?","كم سعة التخزين؟"],[823,"What's the battery life?","كم تدوم البطارية؟"],[824,"Is it waterproof?","هل هو مقاوم للماء؟"],[825,"Which one do you recommend?","أي واحد تنصح به؟"],[826,"Can I see it working?","هل يمكنني رؤيته يعمل؟"],[827,"I'd like a phone case.","أريد غلاف هاتف."],[828,"Do you have a charger?","هل لديكم شاحن؟"],[829,"It's out of stock.","نفد من المخزون."],[830,"We'll order it for you.","سنطلبه لك."]]},{"key":"thanks","en":"Thanks","ar":"الشكر والمجاملات","items":[[831,"That's very kind of you.","هذا لطف كبير منك."],[832,"I really appreciate your help.","أقدر مساعدتك حقًا."],[833,"You're so helpful.","أنت مفيد جدًا."],[834,"I owe you one.","أنا مدين لك بمعروف."],[835,"It's a pleasure to meet you.","يسرني لقاؤك."],[836,"Your English is excellent.","إنجليزيتك ممتازة."],[837,"You have a lovely voice.","صوتك جميل."],[838,"What a nice surprise!","يا لها من مفاجأة سارة!"],[839,"You've been very helpful.","لقد كنت مفيدًا جدًا."],[840,"I couldn't have done it without you.","ما كنت لأفعلها بدونك."]]},{"key":"past","en":"The past","ar":"الحكاية عن أمس","items":[[841,"What did you do yesterday?","ماذا فعلت أمس؟"],[842,"I stayed at home.","بقيت في البيت."],[843,"I went to the market.","ذهبت إلى السوق."],[844,"We watched a movie.","شاهدنا فيلمًا."],[845,"I met an old friend.","قابلت صديقًا قديمًا."],[846,"I woke up late.","استيقظت متأخرًا."],[847,"I had a great time.","قضيت وقتًا رائعًا."],[848,"Where were you?","أين كنت؟"],[849,"It was a long day.","كان يومًا طويلًا."],[850,"I didn't go out.","لم أخرج."]]},{"key":"future","en":"The future","ar":"الخطط والمستقبل","items":[[851,"I'll call you tomorrow.","سأتصل بك غدًا."],[852,"I'm going to travel.","سأسافر."],[853,"It will rain tonight.","ستمطر الليلة."],[854,"I'll be there soon.","سأكون هناك قريبًا."],[855,"I'll think about it.","سأفكر في الأمر."],[856,"We'll see.","سنرى."],[857,"I will help you.","سأساعدك."],[858,"I'm leaving tonight.","سأغادر الليلة."],[859,"What will you do next?","ماذا ستفعل بعد ذلك؟"],[860,"Maybe I'll stay.","ربما سأبقى."]]},{"key":"comparing","en":"Comparing","ar":"المقارنة","items":[[861,"This one is better.","هذا أفضل."],[862,"It's cheaper than that.","إنه أرخص من ذلك."],[863,"It's the best.","إنه الأفضل."],[864,"It's more expensive.","إنه أغلى."],[865,"It's the same as mine.","إنه مثل الذي عندي."],[866,"It's not as good.","ليس بنفس الجودة."],[867,"It's easier than I thought.","إنه أسهل مما ظننت."],[868,"Which one is better?","أيهما أفضل؟"],[869,"It's the cheapest.","إنه الأرخص."],[870,"Both are fine.","كلاهما جيد."]]},{"key":"health","en":"Health","ar":"الصحة","items":[[871,"Eat healthy food.","تناول طعامًا صحيًا."],[872,"Don't skip breakfast.","لا تفوّت وجبة الفطور."],[873,"Get enough sleep.","احصل على قسط كاف من النوم."],[874,"I walk every day.","أمشي كل يوم."],[875,"Limit sugar.","قلل السكر."],[876,"Brush your teeth twice a day.","نظف أسنانك مرتين يوميًا."],[877,"Eat more vegetables.","تناول مزيدًا من الخضار."],[878,"Wear a mask.","ارتد كمامة."],[879,"Don't smoke.","لا تدخن."],[880,"Stay active.","حافظ على نشاطك."]]},{"key":"travel","en":"Travel","ar":"السفر والمطار","items":[[881,"Passport, please.","الجواز من فضلك."],[882,"What's the purpose of your visit?","ما غرض زيارتك؟"],[883,"I'm here for work.","أنا هنا للعمل."],[884,"How long will you stay?","كم ستبقى؟"],[885,"Where are you staying?","أين تقيم؟"],[886,"Is this your first visit?","هل هذه زيارتك الأولى؟"],[887,"Please open your bag.","افتح حقيبتك من فضلك."],[888,"I'm traveling alone.","أسافر وحدي."],[889,"I'm with my family.","أنا مع عائلتي."],[890,"I have nothing to declare.","ليس لدي ما أصرح به."]]},{"key":"service","en":"Service","ar":"خدمة العملاء","items":[[891,"Can I help you?","هل أستطيع مساعدتك؟"],[892,"What can I do for you?","ماذا أستطيع أن أفعل لك؟"],[893,"Here you are.","تفضل."],[894,"Just a moment, please.","لحظة من فضلك."],[895,"Is that all?","هل هذا كل شيء؟"],[896,"Please come this way.","تفضل من هنا."],[897,"Let me show you.","دعني أريك."],[898,"Are you being served?","هل يخدمك أحد؟"],[899,"Please wait here.","انتظر هنا من فضلك."],[900,"It's on me.","الحساب عليّ."]]},{"key":"questions","en":"Questions","ar":"أسئلة شائعة","items":[[901,"Who is that?","من هذا؟"],[902,"Whose bag is this?","لمن هذه الحقيبة؟"],[903,"Which one is yours?","أيها لك؟"],[904,"How often do you go?","كم مرة تذهب؟"],[905,"How far is it?","كم تبعد المسافة؟"],[906,"How long have you lived here?","منذ متى تسكن هنا؟"],[907,"What's the matter?","ما الأمر؟"],[908,"What's your favorite color?","ما لونك المفضل؟"],[909,"Why are you late?","لماذا تأخرت؟"],[910,"How do you know?","كيف تعرف؟"]]},{"key":"time","en":"Time","ar":"الوقت","items":[[911,"It's half past three.","الساعة الثالثة والنصف."],[912,"It's a quarter to five.","الساعة الخامسة إلا ربعًا."],[913,"It's ten past two.","الساعة الثانية وعشر دقائق."],[914,"At noon.","عند الظهر."],[915,"At midnight.","عند منتصف الليل."],[916,"Every other day.","يومًا بعد يوم."],[917,"Early in the morning.","في الصباح الباكر."],[918,"Late at night.","في وقت متأخر من الليل."],[919,"On time.","في الموعد."],[920,"What time do you finish?","متى تنتهي؟"]]},{"key":"requests","en":"Requests","ar":"الطلبات","items":[[921,"Be on time.","كن في الموعد."],[922,"Keep quiet.","التزم الصمت."],[923,"Don't be late.","لا تتأخر."],[924,"Don't touch it.","لا تلمسه."],[925,"Don't forget.","لا تنسَ."],[926,"Hold this, please.","امسك هذا من فضلك."],[927,"Put it here.","ضعه هنا."],[928,"Come here.","تعال إلى هنا."],[929,"Wait for me.","انتظرني."],[930,"Leave it there.","اتركه هناك."]]},{"key":"refusals","en":"Refusals","ar":"الرفض المهذب","items":[[931,"No, thanks, I'm fine.","لا، شكرًا، أنا بخير."],[932,"I'd rather not.","أفضل ألا أفعل."],[933,"Maybe another time.","ربما في وقت آخر."],[934,"I'm afraid I can't.","أخشى أنني لا أستطيع."],[935,"It's not possible.","هذا غير ممكن."],[936,"I don't think it's a good idea.","لا أظن أنها فكرة جيدة."],[937,"I'm not interested.","لست مهتمًا."],[938,"That's impossible.","هذا مستحيل."],[939,"Not really.","ليس تمامًا."],[940,"I'll pass.","سأتخطى هذا."]]},{"key":"signs","en":"Signs & notices","ar":"اللافتات والتحذيرات","items":[[941,"No entry.","ممنوع الدخول."],[942,"Danger!","خطر!"],[943,"Out of order.","معطل."],[944,"Wet floor.","الأرض مبللة."],[945,"Keep out.","ممنوع الاقتراب."],[946,"Staff only.","للموظفين فقط."],[947,"Push the door.","ادفع الباب."],[948,"We're open.","نحن مفتوحون."],[949,"Sorry, we're closed.","آسفون، نحن مغلقون."],[950,"No smoking.","ممنوع التدخين."]]},{"key":"work","en":"Work","ar":"الشغل والوظائف","items":[[951,"I'm a student.","أنا طالب."],[952,"I'm an engineer.","أنا مهندس."],[953,"I work as a nurse.","أعمل ممرضًا."],[954,"I study at university.","أدرس في الجامعة."],[955,"I work from home.","أعمل من البيت."],[956,"I work part-time.","أعمل بدوام جزئي."],[957,"I'm self-employed.","أعمل لحسابي الخاص."],[958,"I'm retired.","أنا متقاعد."],[959,"I run my own business.","أدير عملي الخاص."],[960,"What's your job?","ما وظيفتك؟"]]},{"key":"agreeing","en":"Agreeing","ar":"الموافقة","items":[[961,"Me too.","وأنا أيضًا."],[962,"Me neither.","ولا أنا."],[963,"So do I.","وأنا كذلك."],[964,"Neither do I.","ولا أنا أيضًا."],[965,"Same here.","وأنا مثلك."],[966,"Exactly!","بالضبط!"],[967,"Absolutely.","بالتأكيد."],[968,"Definitely.","قطعًا."],[969,"I guess so.","أظن ذلك."],[970,"Of course not.","بالطبع لا."]]},{"key":"suggestions","en":"Suggestions","ar":"الاقتراحات","items":[[971,"Let me explain.","دعني أشرح."],[972,"Let me think.","دعني أفكر."],[973,"Let me see.","دعني أرى."],[974,"Let me try.","دعني أجرب."],[975,"Let's begin.","لنبدأ."],[976,"Let's go.","هيا بنا."],[977,"Let's talk.","لنتحدث."],[978,"Let's eat.","لنأكل."],[979,"Let's stop here.","لنتوقف هنا."],[980,"Let's try something new.","لنجرب شيئًا جديدًا."]]},{"key":"seasons","en":"Seasons","ar":"المواسم والإجازات","items":[[981,"Summer is very hot.","الصيف حار جدًا."],[982,"I love winter.","أحب الشتاء."],[983,"Autumn is beautiful.","الخريف جميل."],[984,"It's the holiday season.","إنه موسم الإجازات."],[985,"School starts next week.","تبدأ المدرسة الأسبوع القادم."],[986,"The holidays are over.","انتهت الإجازة."],[987,"We're going on vacation.","سنذهب في إجازة."],[988,"It's the first day of school.","إنه أول يوم دراسي."],[989,"I'm off for two weeks.","أنا في إجازة لمدة أسبوعين."],[990,"Have a wonderful holiday.","أتمنى لك إجازة رائعة."]]},{"key":"encouragement","en":"Encouragement","ar":"التشجيع","items":[[993,"You can speak English.","يمكنك التحدث بالإنجليزية."],[994,"English is easy.","الإنجليزية سهلة."],[995,"Never stop learning.","لا تتوقف عن التعلم أبدًا."],[996,"Keep practicing every day.","واصل التدرب كل يوم."]]}]};

    function isAr() {
        return String(document.documentElement.lang || "").toLowerCase().indexOf("ar") === 0;
    }

    function s(key) {
        var table = STR[isAr() ? "ar" : "en"];
        return table[key] || STR.en[key] || key;
    }

    var state = {
        group: DATA.groups[0].key,
        index: 0,
        phase: "groups",
        recording: false,
        recorder: null,
        stream: null,
        chunks: [],
        url: null,
        mime: "",
        startedAt: 0,
        timerId: null,
        note: "",
        noteKind: "info"
    };

    var host = null;
    var audioEl = null;
    var AUDIO_BASE = null;
    var player = null;

    /* ---------------- الصوت المسجّل ---------------- */

    function audioBase() {
        if (AUDIO_BASE) return AUDIO_BASE;
        try {
            AUDIO_BASE = window.SHADOWING_AUDIO_BASE || new URL("assets/shadowing/", document.baseURI).href;
        } catch (e) {
            AUDIO_BASE = "assets/shadowing/";
        }
        return AUDIO_BASE;
    }

    function audioUrl(item, slow) {
        return audioBase() + item.id + (slow ? "-slow" : "") + ".mp3";
    }

    function modelPlayer() {
        if (!player) {
            player = new Audio();
            player.preload = "none";
            player.setAttribute("preload", "none");
        }
        return player;
    }

    function playModel(slow, onDone) {
        var item = current();
        var url = audioUrl(item, slow);
        var settled = false;
        var fallback = function () {
            if (settled) return;
            settled = true;
            speak(item.en, slow ? 0.7 : 1, onDone);
        };
        var el = modelPlayer();
        el.onerror = fallback;
        el.onended = function () {
            if (settled) return;
            settled = true;
            if (onDone) onDone();
        };
        try { el.pause(); } catch (e) {}
        el.src = url;
        var p = el.play();
        if (p && p.catch) p.catch(fallback);
    }

    function stopModel() {
        if (player) { try { player.pause(); player.currentTime = 0; } catch (e) {} }
    }

    /* ---------------- صوت المتصفح (احتياطي) ---------------- */

    function pickVoice() {
        if (!("speechSynthesis" in window)) return null;
        var voices = window.speechSynthesis.getVoices() || [];
        var want = ["en-US", "en-GB", "en"];
        for (var w = 0; w < want.length; w++) {
            for (var i = 0; i < voices.length; i++) {
                if (String(voices[i].lang || "").replace("_", "-").indexOf(want[w]) === 0) return voices[i];
            }
        }
        return null;
    }

    function speak(text, rate, onDone) {
        if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
            setNote(s("noSpeech"), "warn");
            if (onDone) setTimeout(onDone, 0);
            return false;
        }
        try { window.speechSynthesis.cancel(); } catch (e) {}
        var u = new window.SpeechSynthesisUtterance(String(text));
        u.lang = "en-US";
        u.rate = rate || 1;
        var v = pickVoice();
        if (v) u.voice = v;
        if (onDone) u.onend = function () { onDone(); };
        window.speechSynthesis.speak(u);
        return true;
    }

    function stopSpeaking() {
        try { window.speechSynthesis.cancel(); } catch (e) {}
    }

    function stopAudio() {
        if (audioEl) { try { audioEl.pause(); audioEl.currentTime = 0; } catch (e) {} }
        stopModel();
    }

    /* ---------------- التسجيل ---------------- */

    function pickMime() {
        if (!window.MediaRecorder) return "";
        var types = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
        for (var i = 0; i < types.length; i++) {
            try { if (window.MediaRecorder.isTypeSupported(types[i])) return types[i]; } catch (e) {}
        }
        return "";
    }

    function micSupported() {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    }

    function clearRecording() {
        if (state.url) { try { URL.revokeObjectURL(state.url); } catch (e) {} }
        state.url = null;
        state.chunks = [];
    }

    function stopTracks() {
        if (state.stream) {
            try { state.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        }
        state.stream = null;
    }

    function startRecording() {
        if (state.recording) return;
        if (!micSupported()) { setNote(s("micUnsupported"), "error"); draw(); return; }

        clearRecording();
        setNote("", "info");

        navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
            .then(function (stream) {
                state.stream = stream;
                state.mime = pickMime();
                try {
                    state.recorder = state.mime
                        ? new window.MediaRecorder(stream, { mimeType: state.mime })
                        : new window.MediaRecorder(stream);
                } catch (error) {
                    state.recorder = new window.MediaRecorder(stream);
                }
                state.chunks = [];
                state.recorder.ondataavailable = function (event) {
                    if (event.data && event.data.size) state.chunks.push(event.data);
                };
                state.recorder.onstop = finishRecording;
                state.recorder.start();
                state.recording = true;
                state.startedAt = Date.now();
                state.phase = "practice";
                startTimer();
                draw();
                /* العبارة بتشتغل مع التسجيل: ده الشادوينج — تقولها معاها مش بعدها. */
                playModel(false);
            })
            .catch(function (error) {
                var name = (error && error.name) || "";
                if (name === "NotAllowedError" || name === "SecurityError") setNote(s("micDenied"), "error");
                else if (name === "NotFoundError" || name === "DevicesNotFoundError") setNote(s("micNoDevice"), "error");
                else setNote(s("micUnsupported") + " (" + (name || "error") + ")", "error");
                state.recording = false;
                draw();
            });
    }

    function stopRecording() {
        if (!state.recording) return;
        state.recording = false;
        stopTimer();
        stopSpeaking();
        stopModel();
        /* المايك بيتقفل بعد ما المسجّل يطلّع آخر حزمة، مش قبلها. */
        try {
            if (state.recorder && state.recorder.state !== "inactive") {
                if (state.recorder.requestData) { try { state.recorder.requestData(); } catch (e) {} }
                state.recorder.stop();
            } else {
                stopTracks();
                finishRecording();
            }
        } catch (e) {
            stopTracks();
            finishRecording();
        }
    }

    function finishRecording() {
        stopTracks();
        var blob = null;
        try { blob = new Blob(state.chunks, { type: state.mime || "audio/webm" }); } catch (e) {}
        if (blob && blob.size) {
            state.url = URL.createObjectURL(blob);
            state.phase = "compare";
        } else {
            state.phase = "practice";
            setNote(s("retry"), "warn");
        }
        draw();
    }

    function startTimer() {
        stopTimer();
        state.timerId = setInterval(function () {
            var el = host && host.querySelector(".sh-timer");
            if (!el) return;
            var secs = Math.floor((Date.now() - state.startedAt) / 1000);
            el.textContent = String(Math.floor(secs / 60)) + ":" + String(secs % 60).padStart(2, "0");
        }, 500);
    }

    function stopTimer() {
        if (state.timerId) clearInterval(state.timerId);
        state.timerId = null;
    }

    /* ---------------- الحالة ---------------- */

    function group() {
        for (var i = 0; i < DATA.groups.length; i++) {
            if (DATA.groups[i].key === state.group) return DATA.groups[i];
        }
        return DATA.groups[0];
    }

    function current() {
        var list = group().items;
        var item = list[state.index] || list[0];
        return { id: item[0], en: item[1], ar: item[2] };
    }

    function setNote(text, kind) {
        state.note = text || "";
        state.noteKind = kind || "info";
    }

    /* ---------------- الرسم ---------------- */

    function esc(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function stepsHtml() {
        var labels = s("steps");
        var on = state.phase === "compare" ? 2 : (state.phase === "practice" ? 1 : 0);
        var out = "";
        for (var i = 0; i < labels.length; i++) {
            out += '<span class="sh-step" data-on="' + (i === on ? "1" : "0") + '">' +
                "<b>" + (i + 1) + "</b>" + esc(labels[i]) + "</span>";
        }
        return '<div class="sh-steps">' + out + "</div>";
    }

    function noteHtml() {
        if (!state.note) return "";
        var icon = state.noteKind === "error" ? "fa-circle-exclamation"
            : (state.noteKind === "warn" ? "fa-triangle-exclamation" : "fa-circle-info");
        return '<div class="sh-note" data-kind="' + esc(state.noteKind) + '">' +
            '<i class="fa-solid ' + icon + '" aria-hidden="true"></i><span>' + esc(state.note) + "</span></div>";
    }

    function groupsHtml() {
        var cards = "";
        for (var i = 0; i < DATA.groups.length; i++) {
            var g = DATA.groups[i];
            cards += '<button type="button" class="sh-group" data-group="' + esc(g.key) + '">' +
                '<span class="g-ar">' + esc(g.ar) + "</span>" +
                '<span class="g-en">' + esc(g.en) + "</span>" +
                '<span class="g-n">' + g.items.length + " " + esc(s("count")) + "</span>" +
                "</button>";
        }
        return '<div class="sh-card">' +
            '<div class="sh-h"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>' + esc(s("groupsTitle")) + "</div>" +
            '<p class="sh-sub">' + esc(s("groupsHint")) + "</p>" +
            '<div class="sh-groups">' + cards + "</div>" +
            "</div>" + noteHtml();
    }

    function pickHtml() {
        var g = group();
        var items = "";
        for (var i = 0; i < g.items.length; i++) {
            items += '<li><button type="button" class="sh-sentence" data-i="' + i + '">' +
                '<span class="en" dir="ltr">' + esc(g.items[i][1]) + "</span>" +
                '<span class="ar">' + esc(g.items[i][2]) + "</span>" +
                "</button></li>";
        }
        return '<div class="sh-card">' +
            '<div class="sh-h"><i class="fa-solid fa-list-ul" aria-hidden="true"></i>' + esc(g.ar) + "</div>" +
            '<p class="sh-sub">' + esc(s("pickHint")) + "</p>" +
            '<ul class="sh-list">' + items + "</ul>" +
            '<div class="sh-actions" style="margin-top:12px">' +
            '<button type="button" class="sh-btn wide" data-act="groups"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>' + esc(s("groups")) + "</button>" +
            "</div></div>" + noteHtml();
    }

    function practiceHtml() {
        var item = current();
        var recBtn = state.recording
            ? '<button type="button" class="sh-btn rec wide" data-act="stop"><span class="sh-dot" aria-hidden="true"></span>' +
              esc(s("stop")) + ' <span class="sh-timer">0:00</span></button>'
            : '<button type="button" class="sh-btn rec wide" data-act="record">' +
              '<i class="fa-solid fa-microphone" aria-hidden="true"></i>' + esc(s("record")) + "</button>";
        return '<div class="sh-card">' +
            '<div class="sh-line" dir="ltr">' + esc(item.en) + "</div>" +
            '<p class="sh-ar">' + esc(item.ar) + "</p>" +
            '<div class="sh-actions">' +
            '<button type="button" class="sh-btn" data-act="listen"><i class="fa-solid fa-volume-high" aria-hidden="true"></i>' + esc(s("listen")) + "</button>" +
            '<button type="button" class="sh-btn" data-act="slow"><i class="fa-solid fa-gauge-simple-high" aria-hidden="true"></i>' + esc(s("slow")) + "</button>" +
            recBtn +
            "</div>" +
            (state.recording ? '<div class="sh-note"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i><span>' + esc(s("recordingNote")) + "</span></div>" : "") +
            '<div class="sh-actions" style="margin-top:10px">' +
            '<button type="button" class="sh-btn" data-act="back"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i>' + esc(s("back")) + "</button>" +
            "</div>" +
            noteHtml() +
            "</div>";
    }

    function compareHtml() {
        var item = current();
        return '<div class="sh-card">' +
            '<div class="sh-h"><i class="fa-solid fa-code-compare" aria-hidden="true"></i>' + esc(s("compareTitle")) + "</div>" +
            '<p class="sh-sub">' + esc(s("compareHint")) + "</p>" +
            '<div class="sh-track"><div class="label"><b dir="ltr">' + esc(item.en) + "</b>" +
            '<span class="ar-line">' + esc(item.ar) + "</span>" +
            '<span>' + esc(s("originalNote")) + "</span></div>" +
            '<button type="button" class="sh-play" data-act="play-original" aria-label="' + esc(s("listen")) + '"><i class="fa-solid fa-play" aria-hidden="true"></i></button></div>' +
            '<div class="sh-track"><div class="label"><b>' + esc(s("mine")) + "</b><span>" + esc(s("mineNote")) + "</span></div>" +
            '<button type="button" class="sh-play" data-act="play-mine" aria-label="' + esc(s("mine")) + '"><i class="fa-solid fa-play" aria-hidden="true"></i></button></div>' +
            '<div class="sh-actions" style="margin-top:12px">' +
            '<button type="button" class="sh-btn primary wide" data-act="play-both"><i class="fa-solid fa-play" aria-hidden="true"></i>' + esc(s("both")) + "</button>" +
            '<button type="button" class="sh-btn" data-act="record"><i class="fa-solid fa-microphone" aria-hidden="true"></i>' + esc(s("reRecord")) + "</button>" +
            '<button type="button" class="sh-btn" data-act="next"><i class="fa-solid fa-forward" aria-hidden="true"></i>' + esc(s("next")) + "</button>" +
            "</div>" +
            '<div class="sh-note"><i class="fa-solid fa-headphones" aria-hidden="true"></i><span>' + esc(s("headphones")) + "</span></div>" +
            noteHtml() +
            "</div>";
    }

    function draw() {
        if (!host) return;
        stopAudio();
        var body = state.phase === "groups" ? groupsHtml()
            : (state.phase === "pick" ? pickHtml()
            : (state.phase === "compare" ? compareHtml() : practiceHtml()));
        host.innerHTML = '<div class="sh-page">' + stepsHtml() + body + "</div>";
        bind();
    }

    function playMine() {
        if (!state.url) return;
        if (!audioEl) { audioEl = new Audio(); }
        audioEl.src = state.url;
        try { audioEl.currentTime = 0; } catch (e) {}
        var p = audioEl.play();
        if (p && p.catch) p.catch(function () { setNote(s("retry"), "warn"); draw(); });
    }

    function bind() {
        if (!host) return;

        host.querySelectorAll("[data-group]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                state.group = btn.getAttribute("data-group");
                state.index = 0;
                clearRecording();
                setNote("", "info");
                state.phase = "pick";
                draw();
            });
        });

        host.querySelectorAll(".sh-sentence").forEach(function (btn) {
            btn.addEventListener("click", function () {
                state.index = parseInt(btn.getAttribute("data-i"), 10) || 0;
                clearRecording();
                setNote("", "info");
                state.phase = "practice";
                draw();
            });
        });

        host.querySelectorAll("[data-act]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var act = btn.getAttribute("data-act");
                if (act === "listen") { playModel(false); return; }
                if (act === "slow") { playModel(true); return; }
                if (act === "record") { startRecording(); return; }
                if (act === "stop") { stopRecording(); return; }
                if (act === "groups") { stopRecording(); stopSpeaking(); state.phase = "groups"; draw(); return; }
                if (act === "back") { stopRecording(); stopSpeaking(); state.phase = "pick"; draw(); return; }
                if (act === "next") {
                    var list = group().items;
                    state.index = (state.index + 1) % list.length;
                    clearRecording();
                    setNote("", "info");
                    state.phase = "practice";
                    draw();
                    return;
                }
                if (act === "play-original") { playModel(false); return; }
                if (act === "play-mine") { playMine(); return; }
                if (act === "play-both") {
                    playModel(false, function () { setTimeout(playMine, 260); });
                    return;
                }
            });
        });
    }

    function render(target) {
        host = target;
        if (!host) return;
        if (state.phase === "compare" && !state.url) state.phase = "practice";
        draw();
    }

    window.Shadowing = { render: render };

})();
