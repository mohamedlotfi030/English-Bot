/* ==========================================================
   English-Bot
   shadowing.js
   قسم الشادوينج: تسمع الجملة، تكرّرها معاها في نفس الوقت
   (مش بعدها)، وبعدين تسمع الأصلي وتسجيلك ورا بعض.

   كله من المتصفح: speechSynthesis للجملة الأصلية، و
   getUserMedia + MediaRecorder للتسجيل. مفيش أي API مدفوع
   ومفيش ملفات صوت محتاجة تتحمّل.
========================================================== */

"use strict";

(function () {

    var STR = {
        ar: {
            steps: ["اختار الجملة", "اسمع وكرّر", "قارن"],
            level: "المستوى",
            pickTitle: "اختار جملة",
            pickHint: "جمل قصيرة تنفع تتكرر مع الصوت في نفس الوقت.",
            listen: "اسمع",
            slow: "أبطأ",
            record: "سجّل معايا",
            stop: "وقّف",
            reRecord: "سجّل تاني",
            next: "جملة تانية",
            back: "غيّر الجملة",
            original: "الأصلية",
            mine: "تسجيلك",
            both: "اسمع الاتنين ورا بعض",
            originalNote: "صوت المتصفح الإنجليزي",
            mineNote: "اللي سجّلته من المايك",
            recordingNote: "بتسجّل دلوقتي — كرّر مع الصوت بصوت مسموع.",
            compareTitle: "قارن",
            compareHint: "اسمع الأصلي، وبعده تسجيلك، ولاحظ الإيقاع والنغمة.",
            headphones: "لو سمعت الأصلي جوه تسجيلك، جرّب سماعة — المايك بيسجل الصوت اللي حواليك.",
            micDenied: "المتصفح رفض المايك. من إعدادات الموقع في المتصفح اسمح بالميكروفون وبعدين جرّب تاني.",
            micNoDevice: "مفيش ميكروفون متاح على الجهاز ده.",
            micUnsupported: "المتصفح ده مش بيدعم التسجيل. جرّب Chrome أو Safari حديث.",
            noSpeech: "المتصفح مش بيرفع صوت. الجملة مكتوبة، والميكروفون لسه شغال.",
            retry: "حاول تاني",
            sentence: "الجملة"
        },
        en: {
            steps: ["Pick a sentence", "Listen & repeat", "Compare"],
            level: "Level",
            pickTitle: "Pick a sentence",
            pickHint: "Short lines you can say along with the audio.",
            listen: "Listen",
            slow: "Slower",
            record: "Record with it",
            stop: "Stop",
            reRecord: "Record again",
            next: "Another sentence",
            back: "Change sentence",
            original: "Original",
            mine: "Your recording",
            both: "Play both in a row",
            originalNote: "Browser English voice",
            mineNote: "Recorded from your mic",
            recordingNote: "Recording now — say it out loud along with the audio.",
            compareTitle: "Compare",
            compareHint: "Hear the original, then yours. Listen for rhythm and stress.",
            headphones: "If you can hear the original inside your recording, try headphones — the mic picks up the room.",
            micDenied: "The browser blocked the mic. Allow the microphone for this site, then try again.",
            micNoDevice: "No microphone on this device.",
            micUnsupported: "This browser cannot record. Try a recent Chrome or Safari.",
            noSpeech: "This browser has no speech voice. The sentence is on screen and the mic still works.",
            retry: "Try again",
            sentence: "Sentence"
        }
    };

    function isAr() {
        return String(document.documentElement.lang || "").toLowerCase().indexOf("ar") === 0;
    }

    function s(key) {
        var table = STR[isAr() ? "ar" : "en"];
        return table[key] || STR.en[key] || key;
    }

    /* جمل قصيرة لكل مستوى: تنفع تتقال مع الصوت في نفس الوقت. */
    var DATA = {
        A1: [
            ["I drink coffee every morning.", "أنا بشرب قهوة كل صباح."],
            ["Where is the nearest station?", "فين أقرب محطة؟"],
            ["She works in a small office.", "هي بتشتغل في مكتب صغير."],
            ["Can you help me, please?", "ممكن تساعدني، لو سمحت؟"]
        ],
        A2: [
            ["I usually walk to work when it is not raining.", "عادة بمشي للشغل لما مايكونش بتمطر."],
            ["Could you say that again a little slower?", "ممكن تقولها تاني أبطأ شوية؟"],
            ["I have been waiting for the bus for ten minutes.", "أنا مستني الأتوبيس عشر دقايق."],
            ["Let me know when you are ready to order.", "قولّي لما تكون جاهز تطلب."]
        ],
        B1: [
            ["I would rather stay home tonight than go out.", "أفضّل أقعد في البيت الليلة بدل ما أخرج."],
            ["The meeting was moved to Thursday afternoon.", "الاجتماع اتأجّل لخميس بعد الضهر."],
            ["If I had more time, I would learn another language.", "لو كان عندي وقت أكتر كنت اتعلمت لغة تانية."],
            ["She told me she had already finished the report.", "قالتلي إنها خلصت التقرير خلاص."]
        ],
        B2: [
            ["The company is planning to expand into two new markets.", "الشركة بتخطط تدخل سوقين جداد."],
            ["I am not entirely convinced that the plan will work.", "مش مقتنع تمامًا إن الخطة هتنجح."],
            ["Had I known about the delay, I would have left later.", "لو كنت عرفت بالتأخير كنت خرجت متأخر."],
            ["What struck me most was how calmly she handled it.", "أكتر حاجة لفتتني إزاي تعاملت بهدوء."]
        ],
        C1: [
            ["The proposal was rejected on the grounds that it was too costly.", "المقترح اترفض بحجة إنه مكلف جدًا."],
            ["He has a tendency to overstate his role in the project.", "عنده ميل إنه يبالغ في دوره في المشروع."],
            ["Far from being a setback, the delay gave us time to rethink.", "التأخير ما كانش انتكاسة، بالعكس ادانا وقت نفكر تاني."],
            ["There is little point in arguing once the decision has been made.", "مفيش فايدة من الجدل بعد ما القرار اتاخد."]
        ]
    };

    var LEVELS = ["A1", "A2", "B1", "B2", "C1"];

    var state = {
        level: "A1",
        index: 0,
        phase: "pick",          /* pick | practice | compare */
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

    /* ---------------- الصوت ---------------- */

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

    /* الجمل متسجّلة بصوت واحد ثابت على الموقع (assets/shadowing/*.mp3).
       لو الملف مش موجود أو فشل، بنرجع لصوت المتصفح بدل ما الزرار يبقى ميت. */
    var AUDIO_BASE = null;
    var player = null;

    function audioBase() {
        if (AUDIO_BASE) return AUDIO_BASE;
        try {
            AUDIO_BASE = window.SHADOWING_AUDIO_BASE || new URL("assets/shadowing/", document.baseURI).href;
        } catch (e) {
            AUDIO_BASE = "assets/shadowing/";
        }
        return AUDIO_BASE;
    }

    function audioUrl(slow) {
        var key = String(state.level).toLowerCase() + "-" + (state.index + 1);
        return audioBase() + key + (slow ? "-slow" : "") + ".mp3";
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
        var url = audioUrl(slow);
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
                /* الجملة بتشتغل مع التسجيل: ده الشادوينج — تقولها معاها مش بعدها. */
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
        /* المايك بيتقفل بعد ما المسجّل يطلّع آخر حزمة، مش قبلها:
           لو قفلناه الأول التسجيل بيرجع فاضي. */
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

    function current() {
        var list = DATA[state.level] || DATA.A1;
        var item = list[state.index] || list[0];
        return { en: item[0], ar: item[1] };
    }

    function setNote(text, kind) {
        state.note = text || "";
        state.noteKind = kind || "info";
    }

    function setPhase(phase) {
        state.phase = phase;
        draw();
    }

    /* ---------------- الرسم ---------------- */

    function esc(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function stepsHtml() {
        var labels = s("steps");
        var on = state.phase === "pick" ? 0 : (state.phase === "compare" ? 2 : 1);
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

    function levelsHtml() {
        var out = "";
        for (var i = 0; i < LEVELS.length; i++) {
            var lv = LEVELS[i];
            out += '<button type="button" class="sh-level" data-level="' + lv + '" aria-pressed="' +
                (lv === state.level ? "true" : "false") + '">' + lv + "</button>";
        }
        return '<div class="sh-h"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>' + esc(s("level")) + "</div>" +
            '<div class="sh-levels">' + out + "</div>";
    }

    function pickHtml() {
        var list = DATA[state.level] || [];
        var items = "";
        for (var i = 0; i < list.length; i++) {
            items += '<li><button type="button" class="sh-sentence" data-i="' + i + '">' +
                '<span class="en" dir="ltr">' + esc(list[i][0]) + "</span>" +
                '<span class="ar">' + esc(isAr() ? list[i][1] : "") + "</span>" +
                "</button></li>";
        }
        return '<div class="sh-card">' + levelsHtml() + "</div>" +
            '<div class="sh-card">' +
            '<div class="sh-h"><i class="fa-solid fa-list-ul" aria-hidden="true"></i>' + esc(s("pickTitle")) + "</div>" +
            '<p class="sh-sub">' + esc(s("pickHint")) + "</p>" +
            '<ul class="sh-list">' + items + "</ul></div>" + noteHtml();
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
            (isAr() ? '<p class="sh-sub">' + esc(item.ar) + "</p>" : "") +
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
            '<div class="sh-track"><div class="label"><b dir="ltr">' + esc(item.en) + "</b><span>" + esc(s("originalNote")) + "</span></div>" +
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
        host.innerHTML = '<div class="sh-page">' + stepsHtml() +
            (state.phase === "pick" ? pickHtml() : (state.phase === "compare" ? compareHtml() : practiceHtml())) +
            "</div>";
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

        host.querySelectorAll("[data-level]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                state.level = btn.getAttribute("data-level");
                state.index = 0;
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
                var item = current();

                if (act === "listen") { playModel(false); return; }
                if (act === "slow") { playModel(true); return; }
                if (act === "record") { startRecording(); return; }
                if (act === "stop") { stopRecording(); return; }
                if (act === "back") { stopRecording(); stopSpeaking(); state.phase = "pick"; draw(); return; }
                if (act === "next") {
                    var list = DATA[state.level] || [];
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
                    /* الأصلي الأول، وبعد ما يخلص تسجيلك. */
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
        if (state.phase !== "pick" && !DATA[state.level]) state.phase = "pick";
        draw();
    }

    window.Shadowing = { render: render };

})();
