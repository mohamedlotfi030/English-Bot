/* Contents page: parts, units, per-unit progress, resume row, language. */
(function () {
  const STORE = "ce-c1-progress-v2";
  function loadAll() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; } catch (e) { return {}; }
  }
  const all = loadAll();
  let LANG = all.__lang === "en" ? "en" : "both";

  function total(u) { return u.choose.length + u.complete.length + u.produce.length; }
  function done(u) { const s = all[u.id]; return s ? Object.keys(s.ans || {}).length : 0; }
  function finished(u) { const s = all[u.id]; return !!(s && s.finished); }
  function pad(n) { return String(n).padStart(2, "0"); }

  function ring(pct, ok) {
    const C = 2 * Math.PI * 17;
    const off = C - (C * pct) / 100;
    return `<span class="ring-s"><svg width="40" height="40" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="17" fill="none" stroke="#22323F" stroke-width="4"></circle>
      <circle cx="20" cy="20" r="17" fill="none" stroke="${ok ? "#5FD3A6" : "#5AA9F0"}" stroke-width="4"
        stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}"></circle></svg>
      <span class="p">${pct}%</span></span>`;
  }

  function card(u) {
    const n = total(u), d = done(u), pct = Math.round((d / n) * 100);
    const isRev = u.kind === "revision";
    const num = isRev ? "REV" : pad(u.num);
    const sub = isRev ? "Mixed practice on the whole part" : (d ? d + " of " + n + " answered" : n + " questions");
    return `<a class="ucard${finished(u) ? " done" : ""}" href="${u.slug}">
      <span class="num">${num}</span>
      <span class="tt"><b>${u.title.en}</b><span class="ar ar-only">${u.titleArHtml || u.title.ar}</span><span class="sub2">${sub}</span></span>
      ${pct ? ring(pct, finished(u)) : '<span class="chev2">›</span>'}
    </a>`;
  }

  function render() {
    const parts = BOOK.parts.map(p => {
      const units = BOOK.units.filter(u => u.part.num === p.num);
      return `<section class="part">
        <div class="ph"><span class="n">Part ${p.num}</span><span class="en">${p.en}</span></div>
        <div class="ulist">${units.map(card).join("")}</div>
      </section>`;
    }).join("");
    document.getElementById("parts").innerHTML = parts;

    /* resume: the most recent unit that has progress and is not finished */
    let best = null;
    BOOK.units.forEach(u => {
      const s = all[u.id];
      if (!s || !s.ts || s.finished) return;
      if (!best || s.ts > (all[best.id].ts || 0)) best = u;
    });
    const box = document.getElementById("resume");
    if (best) {
      const d = done(best), n = total(best);
      box.innerHTML = `<a class="resume-card" href="${best.slug}">
        <span class="tx"><b><span class="en-only">Pick up where you stopped</span><span class="ar-only">كمّل من حيث وقفت</span></b>
        <span class="small">${best.title.en} — ${d} / ${n}</span></span>
        <span class="go">›</span></a>`;
    } else {
      box.innerHTML = "";
    }
  }

  function applyLang() {
    document.documentElement.classList.toggle("lang-en", LANG === "en");
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === LANG));
  }

  document.querySelectorAll("[data-lang]").forEach(b => {
    b.addEventListener("click", () => {
      LANG = b.dataset.lang;
      try { const a = loadAll(); a.__lang = LANG; localStorage.setItem(STORE, JSON.stringify(a)); } catch (e) {}
      applyLang();
    });
  });

  render();
  applyLang();
})();
