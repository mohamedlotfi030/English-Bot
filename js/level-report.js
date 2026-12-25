/* ==========================================================
   English-Bot — level-report.js
   بعد اختبار المستوى: التقرير والخطة.

   الاختبار بيرجّع نتيجة لكل مهارة على حدة (مفردات، قواعد،
   قراءة، استماع). الملف ده بيحوّلها لتقرير مفهوم + خطة ٣٠ يوم،
   وكل بند في الخطة بيشاور على صفحة حقيقية في الموقع.

   مفيش أي ادعاء بمهارة الاختبار ما قاسهاش: الكلام (speaking)
   مش مقاس هنا، فبيتكتب "مش مقاس" ومش بيتخمّن.
========================================================== */

window.LevelReport = (function () {

    "use strict";

    var KEY = "eb.level.report.v1";

    /* التقرير والخطة بلغة الواجهة: إنجليزي على واجهة إنجليزية */
    function isEN() {
        try { return !(typeof I18N !== "undefined" && I18N.get && I18N.get() === "ar"); }
        catch (e) { return true; }
    }
    function L(ar, en) { return isEN() ? en : ar; }

    var SKILLS = [
        { key: "vocabulary", label: "المفردات", labelEn: "Vocabulary", page: "#vocabulary", tool: "قاموس الكلمات وخمس كلمات اليوم", toolEn: "the word bank and the daily five words" },
        { key: "grammar", label: "القواعد", labelEn: "Grammar", page: "#checker", tool: "تصحيح الجمل وشرح السبب", toolEn: "the sentence checker and the reason behind each correction" },
        { key: "reading", label: "القراءة", labelEn: "Reading", page: "./books.html", tool: "الملازم والقراءة", toolEn: "the booklets and the reading passages" },
        { key: "listening", label: "الاستماع", labelEn: "Listening", page: "./phonetics.html", tool: "الصوتيات والسمع", toolEn: "the phonics and listening pages" }
    ];

    function who() {
        try {
            var u = (window.Auth && Auth.current) ? Auth.current() : null;
            return u && u.email ? String(u.email).toLowerCase() : "guest";
        } catch (e) { return "guest"; }
    }

    function readAll() {
        try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
    }

    function save(score) {
        if (!score || !score.sections) return null;
        var all = readAll();
        all[who()] = {
            level: String(score.level || "").toUpperCase(),
            percent: Number(score.percent) || 0,
            right: Number(score.right) || 0,
            total: Number(score.total) || 0,
            sections: score.sections,
            bands: score.bands || null,
            mode: score.mode === "short" ? "short" : "full",
            at: Date.now()
        };
        try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
        return all[who()];
    }

    function get() {
        var r = readAll()[who()];
        return (r && r.sections) ? r : null;
    }

    /* ------------------------------------------------------------ التقرير */
    function pctOf(part) {
        if (!part || !part.total) return null;
        return Math.round((part.right / part.total) * 100);
    }

    function verdict(pct) {
        if (pct === null) return { key: "unknown", label: L("مش مقاس", "Not measured") };
        if (pct >= 80) return { key: "strong", label: L("قوي", "Strong") };
        if (pct >= 60) return { key: "ok", label: L("تمام", "Fine") };
        if (pct >= 40) return { key: "weak", label: L("محتاج شغل", "Needs work") };
        return { key: "low", label: L("ضعيف", "Weak") };
    }

    function analyse(r) {
        if (!r) return null;
        var rows = SKILLS.map(function (s) {
            var part = r.sections[s.key];
            var pct = pctOf(part);
            return {
                key: s.key, label: isEN() ? (s.labelEn || s.label) : s.label, page: s.page,
                tool: isEN() ? (s.toolEn || s.tool) : s.tool,
                right: part ? part.right : 0,
                total: part ? part.total : 0,
                pct: pct,
                verdict: verdict(pct)
            };
        });

        /* الكلام مش مقاس في الاختبار ده، فبيتكتب صريح كده */
        rows.push({ key: "speaking", label: L("الكلام", "Speaking"), pct: null,
            verdict: { key: "unknown", label: L("مش مقاس", "Not measured") },
            page: "#sessions", tool: L("جلسات لايف", "the live sessions") });

        var measured = rows.filter(function (x) { return x.pct !== null; });
        var strong = measured.filter(function (x) { return x.verdict.key === "strong"; })
            .sort(function (a, b) { return b.pct - a.pct; });
        var weak = measured.filter(function (x) { return x.verdict.key === "weak" || x.verdict.key === "low"; })
            .sort(function (a, b) { return a.pct - b.pct; });

        /* أضعف مستوى في الباندات: هو اللي بيحدد منين يبدأ */
        var worstBand = null;
        if (r.bands) {
            Object.keys(r.bands).forEach(function (lv) {
                var b = r.bands[lv];
                if (!b || !b.total) return;
                var p = Math.round((b.right / b.total) * 100);
                if (!worstBand || p < worstBand.pct) worstBand = { level: lv, pct: p, right: b.right, total: b.total };
            });
        }

        var improve = measured.filter(function (x) { return x.pct < 60; })
            .sort(function (a, b) { return a.pct - b.pct; });
        var good = measured.filter(function (x) { return x.pct >= 60 && x.pct < 80; });
        var solid = measured.filter(function (x) { return x.pct >= 80; });
        var tighten = measured.slice().sort(function (a, b) { return a.pct - b.pct; })[0] || null;

        return {
            rows: rows, strong: strong, weak: weak, worstBand: worstBand,
            buckets: { improve: improve, good: good, solid: solid, tighten: tighten }
        };
    }

    /* -------------------------------------------------------------- الخطة */
    /* ٣٠ يوم، كل يوم مختلف: الهدف الأسبوعي واحد، والبنود بتتبدّل عشان
       ميبقاش نفس اليوم متكرر، وكل بند بيشاور على صفحة حقيقية. */
    function plan(r, a) {
        if (!r || !a) return [];
        var level = r.level || "A1";
        var minutes = (level === "A1" || level === "A2") ? 15 : (level === "B1" ? 20 : 25);
        var w1 = a.weak[0] || { key: "vocabulary", label: L("المفردات", "Vocabulary"), page: "#vocabulary" };
        var w2 = a.weak[1] || { key: "grammar", label: L("القواعد", "Grammar"), page: "#checker" };

        var POOL = {
            words: function () { return { label: L("٥ كلمات جديدة من مستواك", "5 new words at your level"), page: "#vocabulary" }; },
            review: function () { return { label: L("راجع كلمات الأيام اللي فاتت", "Review the words from the past days"), page: "#vocabulary" }; },
            fix: function (d) {
                return {
                    label: isEN()
                        ? "Correct " + (d % 2 ? "3" : "5") + " sentences in the checker"
                        : "صحّح " + (d % 2 ? "٣" : "٥") + " جمل في المصحح",
                    page: "#checker"
                };
            },
            quiz: function () { return { label: L("اختبار اليوم (٥ أسئلة)", "Today's quiz (5 questions)"), page: "#quiz" }; },
            listen: function () { return { label: L("٥ دقايق صوتيات واستماع", "5 minutes of phonics and listening"), page: "./phonetics.html" }; },
            dict: function () { return { label: L("١٠ كلمات في القاموس بالمعنى والنطق", "10 dictionary words with meaning and audio"), page: "#dictionary" }; },
            book: function () { return { label: L("صفحة من ملزمة " + level, "One page from the " + level + " booklet"), page: "./books.html" }; },
            role: function () { return { label: L("موقف روليبلاي واحد", "One roleplay situation"), page: "./roleplay.html" }; },
            live: function () { return { label: L("بص على مواعيد الجلسات اللايف", "Check the live session times"), page: "#sessions" }; },
            retake: function () { return { label: L("أعد اختبار المستوى الكامل وقارن", "Retake the full level test and compare"), page: "#placement" }; }
        };

        var days = [];
        for (var d = 1; d <= 30; d++) {
            var week = Math.min(4, Math.ceil(d / 7));   /* آخر يومين في الأسبوع الرابع */
            var items = [];
            var title = "";

            if (week === 1) {
                title = L("الأساس: ", "Foundations: ") + w1.label;
                items.push(w1.key === "vocabulary" ? POOL.words(d) : POOL.fix(d));
                items.push(POOL.quiz());
                if (d % 2 === 0) items.push(POOL.listen());
                if (d === 7) items.push(POOL.review());
            } else if (week === 2) {
                title = L("التثبيت: ", "Consolidation: ") + w2.label;
                items.push(POOL.words(d));
                items.push(w2.key === "grammar" ? POOL.fix(d) : POOL.listen());
                items.push(POOL.book());
                if (d % 3 === 0) items.push(POOL.role());
            } else if (week === 3) {
                title = L("الاستخدام: اسمع واتكلم", "Use it: listen and speak");
                items.push(POOL.listen());
                items.push(POOL.fix(d));
                items.push(POOL.role());
                if (d % 2 === 0) items.push(POOL.dict());
                if (d === 21) items.push(POOL.live());
            } else {
                title = L("المراجعة والقياس", "Review and measure");
                items.push(POOL.review());
                items.push(POOL.quiz());
                if (d >= 27) items.push(POOL.retake());
                else items.push(d % 2 ? POOL.role() : POOL.book());
            }

            days.push({ day: d, week: week, title: title, minutes: minutes, items: items });
        }
        return days;
    }

    return { save: save, get: get, analyse: analyse, plan: plan, skills: SKILLS };
})();
