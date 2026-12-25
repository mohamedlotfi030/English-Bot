const LATIN = /[A-Za-z][A-Za-z0-9'’\-\u2019]*(?:\s*\/\s*[A-Za-z0-9'’\-\u2019]+)*(?:\s+[A-Za-z0-9'’\-\u2019]+(?:\s*\/\s*[A-Za-z0-9'’\-\u2019]+)*)*/g;
const STORE = "ce-c1-progress-v2";

/* Arabic line: every Latin run is isolated so nothing reverses on a phone.
   {{x}} marks a run explicitly and is dropped from the output. */
/* Punctuation that follows an English run belongs to that run: it is pulled
   inside the same isolate, so a line break can never strand the comma on the
   other side of the words. Same rule as the print edition. */
const TAIL = "[\u060C\u061B:.,;?!\u061F\u2026]";
function tok(t) { return '<bdi class="tok">' + t + '</bdi>'; }
function arHTML(s) {
  const held = [];
  let t = String(s).replace(new RegExp("\\{\\{(.+?)\\}\\}" + "(" + TAIL + "?)", "g"), (m, p, tail) => {
    held.push(p + (tail || ""));
    return "\u0000" + (held.length - 1) + "\u0001";
  });
  t = t.replace(new RegExp(LATIN.source + "(" + TAIL + "?)", "g"), m => tok(m));
  return t.replace(/\u0000(\d+)\u0001/g, (m, i) => tok(held[+i]));
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
/* English sentence with the target form highlighted. */
function escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function highlight(en, target) {
  const safe = esc(en);
  if (!target) return safe;
  let re;
  try { re = new RegExp("\\b" + escRe(target) + "\\b"); } catch (e) { return safe; }
  return safe.replace(re, '<span class="chip">' + esc(target) + "</span>");
}

const unit = BOOK.units.find(u => u.id === window.UNIT_ID) || BOOK.units[0];

/* language: "both" = English + Arabic, "en" = English only.
   One progress set, shared by both states. */
function loadLang() {
  try {
    const raw = localStorage.getItem(STORE);
    const all = raw ? JSON.parse(raw) : {};
    return all.__lang === "en" ? "en" : "both";
  } catch (e) { return "both"; }
}
function saveLang(v) {
  try {
    const raw = localStorage.getItem(STORE);
    const all = raw ? JSON.parse(raw) : {};
    all.__lang = v;
    localStorage.setItem(STORE, JSON.stringify(all));
  } catch (e) { /* private mode */ }
}
let LANG = loadLang();
function applyLang() {
  document.documentElement.classList.toggle("lang-en", LANG === "en");
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === LANG));
  const inp = document.getElementById("inp");
  if (inp) inp.placeholder = LANG === "en" ? "Type here" : "اكتب هنا";
}
const KEY = unit.id;
const steps = [
  { id: "A", name: "Choose", ar: "اختر", cls: "", items: unit.choose },
  { id: "B", name: "Complete", ar: "أكمل", cls: "s2", items: unit.complete },
  { id: "C", name: "Produce", ar: "اكتب", cls: "s3", items: unit.produce }
];
const TOTAL = steps.reduce((n, s) => n + s.items.length, 0);

/* ---------- state ---------- */
function blankState() {
  return { v: 1, unit: KEY, ans: {}, cursor: { A: 0, B: 0, C: 0 }, open: "A", review: false, finished: false, ts: Date.now() };
}
function load() {
  try {
    const raw = localStorage.getItem(STORE);
    if (!raw) return blankState();
    const all = JSON.parse(raw);
    const st = all[KEY];
    if (!st || st.v !== 1) return blankState();
    if (st.open === undefined) st.open = "A";
    if (st.review === undefined) st.review = false;
    return st;
  } catch (e) { return blankState(); }
}
function save(st) {
  try {
    const raw = localStorage.getItem(STORE);
    const all = raw ? JSON.parse(raw) : {};
    all[KEY] = st;
    localStorage.setItem(STORE, JSON.stringify(all));
  } catch (e) { /* private mode: the page still works, it just forgets */ }
}

let state = load();
const app = document.getElementById("app");
document.getElementById("site").textContent = BOOK.meta.site;

/* ---------- progress ---------- */
function answeredCount() { return Object.keys(state.ans).length; }
function updateBar() {
  const pct = state.finished ? 100 : Math.round((answeredCount() / TOTAL) * 100);
  document.getElementById("pbar").style.width = pct + "%";
}

/* ---------- speech ---------- */
const speechOK = ("speechSynthesis" in window) && typeof SpeechSynthesisUtterance === "function";
let voice = null;
function pickVoice() {
  if (!speechOK) return;
  const vs = speechSynthesis.getVoices() || [];
  voice = vs.find(v => /^en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
}
if (speechOK) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function clearPlaying() {
  document.querySelectorAll(".exlist .ex.playing").forEach(el => el.classList.remove("playing"));
}
function speak(text, card) {
  if (!speechOK) return;
  try {
    speechSynthesis.cancel();
    clearPlaying();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    if (voice) u.voice = voice;
    u.rate = 0.9;
    u.pitch = 1;
    const off = () => { if (card) card.classList.remove("playing"); };
    u.onstart = () => { if (card) card.classList.add("playing"); };
    u.onend = off;
    u.onerror = off;
    if (card) card.classList.add("playing");
    speechSynthesis.speak(u);
  } catch (e) { if (card) card.classList.remove("playing"); }
}

/* ---------- views ---------- */
function pad(n) { return String(n).padStart(2, "0"); }
function enChips(s) {
  return esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="chip">$1</span>');
}
function label(u) { return u.kind === "revision" ? "Revision " + u.part.num : "Unit " + pad(u.num); }

function headBlock() {
  const kicker = unit.kind === "revision"
    ? "Revision &middot; " + esc(unit.part.en)
    : "Unit " + pad(unit.num) + " &middot; " + esc(unit.part.en);
  return `<div class="head">
    <div class="headrow">
      <div class="kicker">${kicker}</div>
      <div class="langsw" role="group" aria-label="Language">
        <button data-lang="en">EN</button>
        <button data-lang="both">EN + عربي</button>
      </div>
    </div>
    <h1>${esc(unit.title.en)}</h1>
    <div class="ar title-ar">${arHTML(unit.title.ar)}</div>
    <div class="rule-bar"></div>
  </div>`;
}

function examplesBlock() {
  if (!unit.examples || !unit.examples.length) return "";
  const exs = unit.examples.map((x, i) => `
    <button class="ex" data-say="${i}" aria-label="Listen to example ${i + 1}: ${esc(x.en)}">
      <div class="tx">
        <div class="en">${highlight(x.en, x.target)}</div>
        <div class="ar ar-only">${arHTML(x.ar)}</div>
        <div class="state"><span class="en-only">Playing…</span><span class="ar-only">بيتكلّم…</span></div>
      </div>
      <span class="say" aria-hidden="true">
        <span class="ico">▶</span>
        <span class="eq"><i></i><i></i><i></i></span>
      </span>
    </button>`).join("");
  return `<div class="lab"><span class="en">Examples</span><span class="ln"></span><span class="ar">أمثلة</span></div>
  <div class="card exlist">${exs}</div>
  <div class="nospeech" id="nospeech"><span class="en-only">Audio is not available in this browser, but every example is written out.</span><span class="ar-only">الصوت مش متاح على المتصفح ده، بس الأمثلة مكتوبة وواضحة.</span></div>`;
}

function mistakeBlock() {
  if (!unit.mistake) return "";
  return `<div class="card mistake">
    <div class="h">Common mistake<span class="ar ar-only">غلطة شائعة</span></div>
    <div class="ln"><span class="bad">✗ ${esc(unit.mistake.bad)}</span><span class="good">✓ ${esc(unit.mistake.good)}</span></div>
    <div class="ar ar-only">${arHTML(unit.mistake.ar)}</div>
    <div class="mistake-en en-only-blk">${esc(unit.mistake.en)}</div>
  </div>`;
}

function ruleCard() {
  if (unit.kind === "revision") {
    const items = unit.summary.map(s =>
      `<li><span class="en">${esc(s.en)}</span><span class="ar ar-only">${arHTML(s.ar)}</span></li>`).join("");
    return headBlock() + `
  <div class="lab"><span class="en">What this part covered</span><span class="ln"></span><span class="ar">الباب ده غطّى إيه</span></div>
  <div class="card rule"><ul class="revlist">${items}</ul></div>
  ${examplesBlock()}
  ${mistakeBlock()}`;
  }

  const t = unit.table;
  const rows = t ? t.rows.map(r =>
    `<div class="trow"><div class="sub">${esc(r[0])}</div>
      <div class="form"><span class="chip">${esc(r[1])}</span></div>
      <div class="ex">${highlight(r[2], r[1])}</div></div>`).join("") : "";
  const tableBlock = t ? `
  <div class="lab"><span class="en">${esc(t.title || "Who takes what")}</span><span class="ln"></span><span class="ar">${arHTML(t.titleAr || "مين ياخد إيه؟")}</span></div>
  <div class="tbl">
    <div class="hrow">
      <div>${esc(t.head.a)}<div class="ar ar-only">${arHTML(t.head.aAr)}</div></div>
      <div style="text-align:center">${esc(t.head.b)}<div class="ar ar-only" style="text-align:center">${arHTML(t.head.bAr)}</div></div>
      <div>${esc(t.head.c)}<div class="ar ar-only">${arHTML(t.head.cAr)}</div></div>
    </div>
    ${rows}
  </div>` : "";

  return headBlock() + `
  <div class="lab"><span class="en">The rule</span><span class="ln"></span><span class="ar">القاعدة</span></div>
  <div class="card rule">
    <div class="rule-en">${enChips(unit.rule.en)}</div>
    <div class="ar rule-ar ar-only">${arHTML(unit.rule.ar)}</div>
    <div class="why ar-only"><span class="lbl">ليه؟</span><span class="tx ar">${arHTML(unit.why)}</span></div>
    <div class="why en-only-blk"><span class="lbl">Why?</span><span class="tx">${esc(unit.whyEn)}</span></div>
  </div>` + tableBlock + examplesBlock() + mistakeBlock();
}

function navBar() {
  const i = BOOK.units.findIndex(u => u.id === unit.id);
  const prev = BOOK.units[i - 1], next = BOOK.units[i + 1];
  return `<div class="navrow">
    ${prev ? `<a class="navbtn" href="${prev.slug}">‹ ${label(prev)}</a>` : `<a class="navbtn" href="index.html">‹ Contents</a>`}
    <a class="navbtn mid" href="index.html">Contents</a>
    <a class="navbtn" id="testlink" href="../lesson-test.html?unit=${unit.id}"><span class="en-only">Test yourself</span><span class="ar-only">اختبر نفسك</span></a>
    ${next ? `<a class="navbtn pri" href="${next.slug}">${label(next)} ›</a>` : `<a class="navbtn" href="index.html">Done</a>`}
  </div>`;
}

function resumeBanner() {
  if (state.finished || answeredCount() === 0) return "";
  return `<div class="resume show">
    <div class="tx"><span class="en-only">Pick up where you stopped — ${answeredCount()} of ${TOTAL} done.</span><span class="ar-only">كمّل من حيث وقفت — خلّصت ${answeredCount()} من ${TOTAL}.</span></div>
    <button class="btn" id="restart2" style="min-height:44px"><span class="en-only">Start over</span><span class="ar-only">من الأول</span></button>
  </div>`;
}

/* ---------- practice: one step at a time ---------- */
function stepIdx(id) { return steps.findIndex(s => s.id === id); }
function isDone(step) { return (state.cursor[step.id] || 0) >= step.items.length; }
function firstOpen() { const s = steps.filter(x => !isDone(x))[0]; return s ? s.id : null; }
/* Arabic counts: 1 = سؤال واحد, 2 = سؤالان, 3-10 = n أسئلة, 11+ = n سؤالًا */
function arQuestions(n) {
  if (n === 1) return "سؤال واحد";
  if (n === 2) return "سؤالان";
  if (n >= 3 && n <= 10) return n + " أسئلة";
  return n + " سؤالًا";
}
function enQuestions(n) { return n === 1 ? "1 question" : n + " questions"; }
function okCount(step) {
  return step.items.filter((_, i) => { const a = state.ans[step.id + i]; return a && a.ok; }).length;
}

function stepBar() {
  const cur = state.open || firstOpen();
  const i = cur ? stepIdx(cur) : steps.length;
  return `<div class="stepbar">
    <span class="dots">${steps.map((s, k) => `<i class="${k < i ? "past" : k === i ? "on" : ""}"></i>`).join("")}</span>
    <span class="sl"><span class="en-only">${state.finished ? "Unit finished" : "Step " + (i + 1) + " of " + steps.length}</span><span class="ar-only">${state.finished ? "خلصت الوحدة" : "خطوة " + (i + 1) + " من " + steps.length}</span></span>
  </div>`;
}

function summaryRow(step) {
  const n = step.items.length;
  const nm = `<span class="nm"><b>${step.name}</b><span class="ar">${step.ar}</span></span>`;
  if (isDone(step)) {
    return `<button class="srow done" data-open="${step.id}">
      <span class="tick">✓</span>${nm}
      <span class="v">${okCount(step)} / ${n}</span><span class="chev">›</span></button>`;
  }
  return `<div class="srow locked"><span class="tick">·</span>${nm}<span class="v"><span class="en-only">${enQuestions(n)}</span><span class="ar-only">${arQuestions(n)}</span></span></div>`;
}

function reviewCard(step) {
  const rows = step.items.map((it, i) => {
    const a = state.ans[step.id + i] || {};
    const q = step.id === "C" ? it.prompt : it.q.replace("___", "____");
    const mine = (a.v === undefined || a.v === "") ? "—" : a.v;
    const right = step.id === "A" ? it.a : step.id === "B" ? it.accept[0] : it.model;
    return `<div class="rrow">
      <div class="rq">${esc(q)}</div>
      <div class="ra"><span class="k"><span class="en-only">Your answer</span><span class="ar-only">إجابتك</span></span> <b class="${a.ok ? "ok" : "no"}"><bdi class="tok">${esc(mine)}</bdi></b></div>
      ${(!a.ok || step.id === "C") ? `<div class="ra"><span class="k"><span class="en-only">${step.id === "C" ? "Model" : "Correct"}</span><span class="ar-only">${step.id === "C" ? "نموذج" : "الصح"}</span></span> <b class="ok"><bdi class="tok">${esc(right)}</bdi></b></div>` : ""}
    </div>`;
  }).join("");
  return `<div class="step ${step.cls} review" data-step="${step.id}">
    <div class="hd"><span class="tag">Step ${step.id} · ${step.name}</span>
      <span class="nm ar">${step.ar}</span><span class="ct">مراجعة</span></div>
    ${rows}
    <button class="btn wide" id="close"><span class="en-only">Close</span><span class="ar-only">اطوي</span></button>
  </div>`;
}

function stepCard(step) {
  const idx = state.cursor[step.id] || 0;
  const n = step.items.length;
  const done = idx >= n;
  const count = done ? `${n} / ${n}` : `${idx + 1} / ${n}`;
  const nextLabel = idx === n - 1
    ? '<span class="en-only">Done — next step</span><span class="ar-only">خلصت — الخطوة اللي بعدها</span>'
    : '<span class="en-only">Next</span><span class="ar-only">التالي</span>';
  let body = "";

  if (done) {
    const nx = steps[stepIdx(step.id) + 1];
    body = `<div class="fb ok show" style="margin-top:14px">
        <div class="h"><span class="en-only">Step done ✓</span><span class="ar-only">خلصت الخطوة دي ✓</span></div>
        <div class="why"><span class="tx en-only">${nx ? "The next step is ready." : "Tap below to see your score for the unit."}</span><span class="tx ar">${nx ? "الخطوة اللي بعدها جاهزة." : "دوس تحت وشوف نتيجتك في الوحدة."}</span></div>
      </div>
      <button class="btn pri wide" id="go"><span class="en-only">${nx ? "Next step" : "See my score"}</span><span class="ar-only">${nx ? "الخطوة اللي بعدها" : "شوف النتيجة"}</span></button>`;
  } else if (step.id === "A") {
    const it = step.items[idx];
    body = `
      <div class="q">${esc(it.q).replace("___", '<span class="blank"></span>')}</div>
      <div class="hint ar">اختار الصورة الصح للفراغ.</div>
      <div class="hint en-only-blk">Choose the right form for the gap.</div>
      <div class="opts" id="opts">
        ${it.opts.map((o, i) => `<button class="opt" data-opt="${esc(o)}">
          <span class="k">${"ABC"[i]}</span><span>${esc(o)}</span></button>`).join("")}
      </div>
      <div class="fb" id="fb"></div>
      <button class="btn pri wide" id="next" disabled>${nextLabel}</button>`;
  } else if (step.id === "B") {
    const it = step.items[idx];
    body = `
      <div class="q">${esc(it.q).replace("___", '<span class="blank"></span>')}</div>
      <div class="hint ar">${it.hint ? arHTML("اكتب الكلمة الناقصة — " + it.hint) : "اكتب الكلمة الناقصة."}</div>
      <div class="hint en-only-blk">${it.hintEn ? "Type the missing word — " + esc(it.hintEn) + "." : "Type the missing word."}</div>
      <div class="field">
        <input id="inp" type="text" inputmode="text" autocomplete="off" autocapitalize="none"
          spellcheck="false" placeholder="اكتب هنا">
        <button class="btn pri" id="check"><span class="en-only">Check</span><span class="ar-only">تحقق</span></button>
      </div>
      <div class="fb" id="fb"></div>
      <button class="btn pri wide" id="next" disabled>${nextLabel}</button>`;
  } else {
    const it = step.items[idx];
    body = `
      <div class="q" style="font-size:16px">${esc(it.prompt)}</div>
      <div class="hint ar">${arHTML(it.ar)}</div>
      <textarea id="ta" placeholder="Write your sentence…"></textarea>
      <button class="btn wide" id="model"><span class="en-only">Show a model answer</span><span class="ar-only">شوف إجابة نموذجية</span></button>
      <div class="fb" id="fb"></div>
      <button class="btn pri wide" id="next" disabled>${nextLabel}</button>`;
  }

  return `<div class="step ${step.cls}" data-step="${step.id}">
    <div class="hd"><span class="tag">Step ${step.id} · ${step.name}</span>
      <span class="nm ar">${step.ar}</span><span class="ct">${count}</span></div>
    ${body}
  </div>`;
}

function scoreCard() {
  const per = steps.map(s => {
    const items = s.items.map((_, i) => state.ans[s.id + i]).filter(Boolean);
    const ok = items.filter(a => a.ok).length;
    return { s, ok, n: s.items.length };
  });
  const ok = per.reduce((n, p) => n + p.ok, 0);
  const pct = Math.round((ok / TOTAL) * 100);
  const C = 2 * Math.PI * 56;
  const off = C - (C * pct) / 100;
  const msg = pct >= 90 ? "ممتاز! القاعدة ثابتة." : pct >= 70 ? "كويس، راجع الغلطة اللي وقعت فيها." : "راجع القاعدة والأمثلة تاني، وبعدين أعد الخطوات.";
  const msgEn = pct >= 90 ? "Excellent. The rule is solid." : pct >= 70 ? "Good. Go back over the one you missed." : "Read the rule and the examples again, then redo the steps.";
  return `<div class="card score">
    <div class="ring">
      <svg width="132" height="132" viewBox="0 0 132 132">
        <circle cx="66" cy="66" r="56" fill="none" stroke="#22323F" stroke-width="10"></circle>
        <circle cx="66" cy="66" r="56" fill="none" stroke="url(#g)" stroke-width="10"
          stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}"></circle>
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5AA9F0"></stop><stop offset="1" stop-color="#5FD3A6"></stop>
        </linearGradient></defs>
      </svg>
      <div class="num"><b>${ok} / ${TOTAL}</b><span>${pct}%</span></div>
    </div>
    <div class="ar" style="margin-top:12px;font-size:15px;color:#DDE9F5">${msg}</div>
    <div class="en-only-blk" style="margin-top:12px;font-size:15px;color:#DDE9F5">${msgEn}</div>
    <div class="rows">
      ${per.map(p => `<div class="r"><span>${p.s.name}</span><span class="d ar">${p.s.ar}</span>
        <span class="v">${p.ok} / ${p.n}</span></div>`).join("")}
    </div>
    <button class="btn wide" id="again"><span class="en-only">Start the unit again</span><span class="ar-only">أعد الوحدة من الأول</span></button>
  </div>`;
}

/* ---------- render ---------- */
function render() {
  const parts = [ruleCard(), resumeBanner()];
  parts.push(`<div class="lab"><span class="en">Practice</span><span class="ln"></span><span class="ar">تدريب</span></div>`);
  parts.push(stepBar());
  steps.forEach(s => parts.push(state.open === s.id ? stepCard(s) : summaryRow(s)));
  if (state.finished) parts.push(scoreCard());
  parts.push(navBar());
  app.innerHTML = parts.join("");
  document.title = unit.title.en + " · Consistency English C1";
  updateBar();
  bind();
  applyLang();
}

/* ---------- answer helpers ---------- */
function norm(s) {
  return String(s).toLowerCase().trim()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "");
}
function accepted(it, value) {
  const v = norm(value);
  if (!v) return false;
  const list = it.accept.map(norm);
  if (list.includes(v)) return true;
  /* tolerate the contraction and the full form: "I'm" == "I am", "'m" == "am" */
  const squash = x => x.replace(/[\s']/g, "");
  return list.some(a => squash(a) === squash(v));
}

function record(stepId, i, ok, value) {
  state.ans[stepId + i] = { ok: !!ok, v: value === undefined ? "" : String(value) };
  save(state);
}

function scrollTo(sel) {
  const el = document.querySelector(sel);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* last question of a step: answer, then hand over to the next step */
function advance(stepId) {
  const step = steps[stepIdx(stepId)];
  const i = state.cursor[stepId] || 0;
  const last = i >= step.items.length - 1;
  state.cursor[stepId] = i + 1;
  const wasFinished = state.finished;
  if (steps.every(isDone)) state.finished = true;
  if (state.finished && !wasFinished) claimUnitReward(/-r\d+$/.test(KEY) ? "unit" : "lesson", KEY);
  save(state);
  if (last) { goNext(stepId); return; }
  render();
  scrollTo('[data-step="' + stepId + '"]');
}

function goNext(stepId) {
  const nx = steps[stepIdx(stepId) + 1];
  state.review = false;
  state.open = (nx && !state.finished) ? nx.id : null;
  save(state);
  render();
  scrollTo(state.open ? '[data-step="' + state.open + '"]' : ".score");
}

/* ---------- bindings ---------- */
function bind() {
  const ns = document.getElementById("nospeech");
  if (ns && !speechOK) ns.classList.add("show");

  app.querySelectorAll("[data-say]").forEach(b => {
    b.addEventListener("click", () => {
      const i = +b.dataset.say;
      speak(unit.examples[i].en, b);
    });
  });

  const restart = document.getElementById("restart2");
  if (restart) restart.addEventListener("click", reset);
  const again = document.getElementById("again");
  if (again) again.addEventListener("click", reset);

  app.querySelectorAll("[data-lang]").forEach(b => {
    b.addEventListener("click", () => {
      LANG = b.dataset.lang;
      saveLang(LANG);
      applyLang();
    });
  });

  const goBtn = document.getElementById("go");
  if (goBtn) goBtn.addEventListener("click", () => goNext(state.open));

  const closeBtn = document.getElementById("close");
  if (closeBtn) closeBtn.addEventListener("click", () => {
    state.review = false;
    state.open = state.finished ? null : firstOpen();
    save(state);
    render();
    scrollTo(state.open ? '[data-step="' + state.open + '"]' : ".score");
  });

  app.querySelectorAll("[data-open]").forEach(b => {
    b.addEventListener("click", () => {
      state.open = b.dataset.open;
      state.review = true;
      save(state);
      render();
      scrollTo('[data-step="' + state.open + '"]');
    });
  });

  const stepA = app.querySelector('[data-step="A"]');
  if (stepA) {
    const idx = state.cursor.A || 0;
    if (idx < unit.choose.length) {
      const it = unit.choose[idx];
      const fb = stepA.querySelector("#fb");
      const nextBtn = stepA.querySelector("#next");
      stepA.querySelectorAll("[data-opt]").forEach(btn => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.opt;
          const ok = val === it.a;
          stepA.querySelectorAll("[data-opt]").forEach(b => {
            b.disabled = true;
            if (b.dataset.opt === it.a) b.classList.add("right");
            else if (b === btn) b.classList.add("wrong");
            else b.classList.add("dim");
          });
          record("A", idx, ok, val);
          updateBar();
          const arWhy = it.why && it.why[val] ? arHTML(it.why[val]) : "";
          const enWhy = it.whyEn && it.whyEn[val] ? esc(it.whyEn[val]) : "";
          if (ok) {
            fb.className = "fb ok show";
            fb.innerHTML = `<div class="h"><span class="en-only">Correct ✓</span><span class="ar-only">صح ✓</span></div>
              <div class="why"><span class="tx ar">${arWhy}</span><span class="tx en-only">${enWhy}</span></div>`;
          } else {
            fb.className = "fb bad show";
            fb.innerHTML = `<div class="h"><span class="en-only">Not quite ✗ — it should be <bdi class="tok">${esc(it.a)}</bdi></span><span class="ar-only">غلط ✗ — الصح: <bdi class="tok">${esc(it.a)}</bdi></span></div>
              <div class="why"><span class="tx ar">${arWhy}</span><span class="tx en-only">${enWhy}</span></div>`;
          }
          nextBtn.disabled = false;
        });
      });
      nextBtn.addEventListener("click", () => advance("A"));
    }
  }

  const stepB = app.querySelector('[data-step="B"]');
  if (stepB) {
    const idx = state.cursor.B || 0;
    if (idx < unit.complete.length) {
      const it = unit.complete[idx];
      const fb = stepB.querySelector("#fb");
      const inp = stepB.querySelector("#inp");
      const nextBtn = stepB.querySelector("#next");
      const check = stepB.querySelector("#check");
      const submit = () => {
        const ok = accepted(it, inp.value);
        check.disabled = true;
        inp.disabled = true;
        record("B", idx, ok, inp.value);
        updateBar();
        fb.className = "fb " + (ok ? "ok show" : "bad show");
        const arWhyB = it.why ? arHTML(it.why) : "";
        const enWhyB = it.whyEn ? esc(it.whyEn) : "";
        fb.innerHTML = ok
          ? `<div class="h"><span class="en-only">Correct ✓</span><span class="ar-only">صح ✓</span></div>
             <div class="why"><span class="tx ar">${arWhyB}</span><span class="tx en-only">${enWhyB}</span></div>`
          : `<div class="h"><span class="en-only">Not quite ✗ — it should be <bdi class="tok">${esc(it.accept[0])}</bdi></span><span class="ar-only">غلط ✗ — الصح: <bdi class="tok">${esc(it.accept[0])}</bdi></span></div>
             <div class="why"><span class="tx ar">${arWhyB}</span><span class="tx en-only">${enWhyB}</span></div>`;
        nextBtn.disabled = false;
      };
      check.addEventListener("click", submit);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
      nextBtn.addEventListener("click", () => advance("B"));
    }
  }

  const stepC = app.querySelector('[data-step="C"]');
  if (stepC) {
    const idx = state.cursor.C || 0;
    if (idx < unit.produce.length) {
      const it = unit.produce[idx];
      const fb = stepC.querySelector("#fb");
      const ta = stepC.querySelector("#ta");
      const nextBtn = stepC.querySelector("#next");
      stepC.querySelector("#model").addEventListener("click", () => {
        const wrote = ta.value.trim().length > 0;
        record("C", idx, wrote, ta.value);
        updateBar();
        fb.className = "fb ok show";
        fb.innerHTML = `<div class="h"><span class="en-only">${wrote ? "Good — compare yours with this" : "A model you can measure against"}</span><span class="ar-only">${wrote ? "تمام، قارن كتابتك بالإجابة دي" : "مثال تقدر تقيس عليه"}</span></div>
          <div class="model"><b>Model answer</b>${highlight(it.model, it.modelTarget || "")}</div>
          <div class="why"><span class="tx ar">قارن: نفس الفاعل؟ نفس صورة {{be}}؟ لو آه يبقى ماشي.</span>
            <span class="tx en-only">Compare: same subject? same form of be? If yes, you are good.</span></div>`;
        nextBtn.disabled = false;
      });
      nextBtn.addEventListener("click", () => advance("C"));
    }
  }
}

function reset() {
  state = blankState();
  save(state);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

render();

/* ---------- عملات: خلصت الدرس +١٠، خلصت المراجعة +٣٠ (مرة واحدة لكل وحدة) ---------- */
function claimUnitReward(kind, unitId) {
  try {
    const url = String((window.EB_CONFIG || {}).adminApiUrl || "");
    const cred = (window.Auth && Auth.credential) ? (Auth.credential() || "") : "";
    if (!url || !cred) return;
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "lessonReward", lessonId: unitId, kind: kind, credential: cred })
    }).then(r => r.json()).then(d => {
      if (d && d.ok && d.awarded) toastCoins(d.awarded, d.coins);
    }).catch(() => {});
  } catch (e) { /* offline */ }
}
function toastCoins(n, coins) {
  const el = document.createElement("div");
  el.className = "coin-toast";
  el.innerHTML = '<bdi>+' + n + '</bdi> <span class="ar-only">عملة</span><span class="en-only">coins</span>';
  el.style.cssText = "position:fixed;inset-inline-end:16px;bottom:24px;z-index:9999;background:#1b2430;color:#f5c86a;border:1px solid #f5c86a55;border-radius:999px;padding:10px 16px;font:600 14px/1 system-ui;box-shadow:0 8px 24px #0008";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}
