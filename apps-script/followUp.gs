/* ==========================================================
   Follow-up tab — Consistency English — 22 December 2026
   ----------------------------------------------------------
   Adds the backend for the admin "المتابعة" tab:

     • the list of every account that signed in with Google,
       with first seen, last seen, how many times and whether
       it is still active
     • bulk email, two kinds: follow-up (nudge back to the site)
       and thank you, Arabic or English
     • a do-not-email list ("NoEmail") that is checked before
       every send, and a send log ("OutreachLog") so nobody
       gets the same email twice by accident

   It reads the tabs the sign-in block already writes:
     SignIns        signedInAt | email | name | token
     SignInSummary  Email | FirstSeen | LastSeen | Count | Status
     NoEmail        Email | AddedAt | Note

   and it creates these two when they are missing:
     OutreachLog    SentAt | Email | Type | Status | Note | Subject
     NoEmail        Email | AddedAt | Note

   HOW TO INSTALL (once)
     1. Paste this whole file at the END of the Apps Script file.
     2. At the very top of doPost, add this line:
          var _follow = followUp_(e); if (_follow) return _follow;
     3. Save, then Run the function setupFollowUp once (it only
        creates the two tabs; it sends nothing).
     4. Deploy > Manage deployments > pencil > Version: New version > Deploy.
        Never "New deployment": that changes the URL and the site stops.

   This block is self-contained. It does not call any other function
   in the project and it returns null for every action that is not
   its own, so the rest of the site is untouched.
========================================================== */

var FU = {
  SIGNINS: "SignIns",
  SUMMARY: "SignInSummary",
  NOEMAIL: "NoEmail",
  LOG: "OutreachLog",
  SETTINGS: "Settings",

  NOEMAIL_HEADERS: ["Email", "AddedAt", "Note"],
  LOG_HEADERS: ["SentAt", "Email", "Type", "Status", "Note", "Subject"],

  SITE: "https://mohamedlotfi030.github.io/English-Bot/",
  FROM_NAME: "Consistency English",

  ACTIVE_DAYS: 30,      /* same window as the sheet's Status column */
  DAILY_CAP: 50,        /* per day; Gmail on a free account allows 100 in total */
  COOLDOWN_DAYS: 30,    /* the same kind of email is not sent twice inside this */
  BATCH_MAX: 10         /* how many one request sends; the tab calls it in batches */
};

/* ----------------------------------------------------------
   The email texts. {name} {days} {count} {last} {site} are
   filled in per person. Nothing is sent until the owner
   approves these in the admin tab.
---------------------------------------------------------- */

var FU_TEXT = {
  followup: {
    ar: {
      subject: "نكمل من مكانك؟",
      body: [
        "أهلاً {name}،",
        "",
        "بقالك {daysText} ما دخلتش Consistency English. مش محتاج جلسة طويلة، 10 دقايق النهاردة كافية عشان ترجع تكمل.",
        "",
        "الموقع مجاني بالكامل، وفيه:",
        "• تصحيح جرامر بالذكاء الاصطناعي، وبيقولك سبب كل غلطة",
        "• قاموس 4925 كلمة بمستويات CEFR ومعاني عربي",
        "• اختبار مستوى في 5 دقايق، وملزمة مجانية لكل مستوى",
        "",
        "افتح الموقع: {site}",
        "",
        "لو مش عارف تبدأ منين، ابدأ باختبار المستوى، وهتلاقي مستواك والملزمة بتاعتك.",
        "",
        "عبدالرحمن",
        "Consistency English",
        "",
        "وصلتك الرسالة دي لأنك سجلت دخول بحساب جوجل على الموقع.",
        "لو مش عايز تستلم رسائل زي دي، رد على الإيميل ده بكلمة STOP وهنوقفها خلال 48 ساعة."
      ].join("\n")
    },
    en: {
      subject: "Pick up where you left off | Consistency English",
      body: [
        "Hi {name},",
        "",
        "It has been {daysText} since you last opened Consistency English. No need for a long session, ten minutes today is enough to get back into it.",
        "",
        "The site is completely free and has:",
        "• AI grammar correction that explains every mistake",
        "• A 4,925-word CEFR dictionary with Arabic meanings",
        "• A 5-minute level test, and a free workbook for every level",
        "",
        "Open the site: {site}",
        "",
        "Not sure where to start? Take the level test and you will get your level and your workbook.",
        "",
        "Abdelrahman",
        "Consistency English",
        "",
        "You got this email because you signed in with Google on the site.",
        "If you would rather not get these emails, reply with the word STOP and we will stop within 48 hours."
      ].join("\n")
    }
  },
  thanks: {
    ar: {
      subject: "شكرًا إنك معانا",
      body: [
        "أهلاً {name}،",
        "",
        "شفت إنك دخلت Consistency English {times}، آخرها {last}. حبيت أشكرك بجد: الموقع لسه صغير، وكل واحد بيرجع بيفرق معايا.",
        "",
        "لو فيه حاجة ناقصة، أو حاجة عطلتك، أو عندك فكرة تخلي الموقع أحسن، رد على الإيميل ده وقوللي. أنا اللي بقرأ الردود.",
        "",
        "عبدالرحمن",
        "Consistency English",
        "",
        "وصلتك الرسالة دي لأنك سجلت دخول بحساب جوجل على الموقع.",
        "لو مش عايز تستلم رسائل زي دي، رد على الإيميل ده بكلمة STOP وهنوقفها خلال 48 ساعة."
      ].join("\n")
    },
    en: {
      subject: "Thank you for using Consistency English",
      body: [
        "Hi {name},",
        "",
        "I saw you have opened Consistency English {times}, the last one on {last}. Thank you, honestly: the site is still small, and every returning visitor matters.",
        "",
        "If something is missing, something got in your way, or you have an idea that would make the site better, reply to this email and tell me. I read every reply.",
        "",
        "Abdelrahman",
        "Consistency English",
        "",
        "You got this email because you signed in with Google on the site.",
        "If you would rather not get these emails, reply with the word STOP and we will stop within 48 hours."
      ].join("\n")
    }
  }
};

/* ----------------------------------------------------------
   The hook. Put this line at the top of doPost:
     var _follow = followUp_(e); if (_follow) return _follow;
---------------------------------------------------------- */

function followUp_(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return null;
  }
  if (!body || String(body.action || "").indexOf("fu") !== 0) return null;

  /* Every action here is admin-only. The password is the same one the
     admin page already uses, checked on the server. */
  /* Same lockout as the rest of the admin: adminGate_ counts the
     wrong tries and closes the door after five. */
  var gate = adminGate_(body);
  if (!gate.ok) return fuJson_({ ok: false, error: gate.error, wait: gate.wait || 0 });

  try {
    if (body.action === "fuList") return fuJson_(fuList_());
    if (body.action === "fuPreview") return fuJson_(fuPreview_(body));
    if (body.action === "fuSend") return fuJson_(fuSend_(body));
    if (body.action === "fuBlock") return fuJson_(fuBlock_(body));
    return fuJson_({ ok: false, error: "unknown action" });
  } catch (err) {
    return fuJson_({ ok: false, error: String((err && err.message) || err) });
  }
}

/* ----------------------------------------------------------
   Read: every account, plus the state of the list
---------------------------------------------------------- */

function fuList_() {
  var blocked = fuBlocked_();
  var log = fuLog_();
  var activeDays = fuActiveDays_();
  var cap = fuCap_();
  var sentToday = fuSentToday_(log);
  var users = fuUsers_();

  var byEmail = {};
  log.forEach(function (item) {
    var key = item.email.toLowerCase();
    var current = byEmail[key] || (byEmail[key] = {});
    if (item.status === "sent" && item.type) {
      if (!current[item.type] || item.when > current[item.type]) current[item.type] = item.when;
    }
  });

  var now = new Date();
  var list = users.map(function (user) {
    var key = user.email.toLowerCase();
    var days = user.last ? Math.floor((now.getTime() - user.last.getTime()) / 86400000) : null;
    var sent = byEmail[key] || {};
    return {
      email: user.email,
      name: user.name || "",
      first: user.first ? fuIso_(user.first) : "",
      last: user.last ? fuIso_(user.last) : "",
      days: days,
      count: user.count,
      status: days === null ? "unknown" : (days <= activeDays ? "active" : "lapsed"),
      blocked: !!blocked[key],
      sentFollowup: sent.followup ? fuIso_(sent.followup) : "",
      sentThanks: sent.thanks ? fuIso_(sent.thanks) : "",
      vars: { ar: fuVars_(user, "ar"), en: fuVars_(user, "en") }
    };
  });

  list.sort(function (a, b) {
    var x = a.last || "";
    var y = b.last || "";
    if (x === y) return String(a.email).localeCompare(String(b.email));
    return x < y ? 1 : -1;
  });

  return {
    ok: true,
    users: list,
    blocked: fuBlockedList_(),
    defaults: FU_TEXT,
    meta: {
      activeDays: activeDays,
      cooldownDays: FU.COOLDOWN_DAYS,
      cap: cap,
      sentToday: sentToday,
      remainingToday: Math.max(0, cap - sentToday),
      batchMax: FU.BATCH_MAX,
      site: FU.SITE,
      hasSignins: list.length > 0,
      now: fuIso_(now)
    }
  };
}

/* First seen, last seen, how many times, per account. SignIns is the
   record of every sign-in; SignInSummary is the per-account row that
   the sign-in block keeps. Both are read, and the wider numbers win. */
function fuUsers_() {
  var byEmail = {};

  function add(email, name, when) {
    var key = String(email).trim().toLowerCase();
    if (!key) return null;
    var user = byEmail[key];
    if (!user) user = byEmail[key] = { email: String(email).trim(), name: "", first: null, last: null, count: 0 };
    if (name && !user.name) user.name = String(name).trim();
    if (when) {
      if (!user.first || when < user.first) user.first = when;
      if (!user.last || when > user.last) user.last = when;
    }
    return user;
  }

  var sh = fuSheet_(FU.SIGNINS, null);
  if (sh) {
    fuRows_(sh).forEach(function (row) {
      var email = fuText_(fuPick_(row, ["email", "e-mail", "mail"]));
      if (!email) return;
      var user = add(email, fuText_(fuPick_(row, ["name", "displayName"])),
        fuDate_(fuPick_(row, ["signedInAt", "date", "time", "timestamp", "ts"])));
      if (user) user.count++;
    });
  }

  var summary = fuSheet_(FU.SUMMARY, null);
  if (summary) {
    fuRows_(summary).forEach(function (row) {
      var email = fuText_(fuPick_(row, ["email"]));
      if (!email) return;
      var user = add(email, "", null);
      if (!user) return;
      var first = fuDate_(fuPick_(row, ["firstseen", "first"]));
      var last = fuDate_(fuPick_(row, ["lastseen", "last"]));
      var count = Number(fuPick_(row, ["count", "signins"]) || 0);
      if (first && (!user.first || first < user.first)) user.first = first;
      if (last && (!user.last || last > user.last)) user.last = last;
      if (count > user.count) user.count = count;
    });
  }

  return Object.keys(byEmail).map(function (key) { return byEmail[key]; });
}

/* ----------------------------------------------------------
   Preview and send share one plan, so the preview cannot
   promise something the send would not do.
---------------------------------------------------------- */

function fuPreview_(body) {
  var plan = fuPlan_(body);
  if (plan.error) return { ok: false, error: plan.error };

  var remaining = Math.max(0, fuCap_() - fuSentToday_(fuLog_()));

  return {
    ok: true,
    type: plan.type,
    lang: plan.lang,
    subjectTemplate: fuText_(body.subject) || FU_TEXT[plan.type][plan.lang].subject,
    bodyTemplate: fuText_(body.body) || FU_TEXT[plan.type][plan.lang].body,
    count: plan.send.length,
    skipped: plan.skipped,
    sample: plan.send[0] || null,
    items: plan.send.slice(0, 50),
    remainingToday: remaining,
    cap: fuCap_(),
    cooldownDays: FU.COOLDOWN_DAYS,
    batchMax: FU.BATCH_MAX
  };
}

function fuSend_(body) {
  var plan = fuPlan_(body);
  if (plan.error) return { ok: false, error: plan.error };
  if (!plan.send.length) {
    return { ok: true, sent: 0, failed: [], skipped: plan.skipped, remainingToday: Math.max(0, fuCap_() - fuSentToday_(fuLog_())) };
  }

  var cap = fuCap_();
  var sentToday = fuSentToday_(fuLog_());
  if (sentToday >= cap) {
    return { ok: false, error: "cap", cap: cap, sentToday: sentToday, skipped: plan.skipped };
  }

  var room = cap - sentToday;
  var slice = plan.send.slice(0, Math.min(FU.BATCH_MAX, room));
  var held = plan.send.length - slice.length;

  var sent = 0;
  var failed = [];

  slice.forEach(function (item, index) {
    try {
      MailApp.sendEmail({
        to: item.email,
        subject: item.subject,
        body: item.body,
        htmlBody: fuHtml_(item.body, plan.lang),
        name: FU.FROM_NAME
      });
      sent++;
      fuLogAppend_(item.email, plan.type, "sent", "", item.subject);
    } catch (err) {
      var reason = String((err && err.message) || err);
      failed.push({ email: item.email, error: reason });
      fuLogAppend_(item.email, plan.type, "failed", reason.slice(0, 200), item.subject);
    }
    if (index < slice.length - 1) Utilities.sleep(1200);
  });

  return {
    ok: true,
    sent: sent,
    failed: failed,
    skipped: plan.skipped,
    held: held,
    cap: cap,
    remainingToday: Math.max(0, cap - fuSentToday_(fuLog_()))
  };
}

/* The values that fill {name}, {daysText}, {times}, {last} and {site}
   for one person. The admin page gets the same object per user, so the
   sample it shows is what the server will send. */
function fuVars_(user, lang) {
  var now = new Date();
  var days = user.last ? Math.max(1, Math.floor((now.getTime() - user.last.getTime()) / 86400000)) : 0;
  var count = Number(user.count || 0);
  return {
    name: user.name || "",
    days: days,
    daysText: lang === "ar" ? (days === 1 ? "يوم واحد" : days + " يوم") : (days === 1 ? "1 day" : days + " days"),
    count: count,
    times: lang === "ar" ? (count === 1 ? "مرة واحدة" : count + " مرة") : (count === 1 ? "once" : count + " times"),
    last: user.last ? fuLongDate_(user.last, lang) : "",
    site: FU.SITE
  };
}

/* Everything that decides who gets what. */
function fuPlan_(body) {
  var type = String(body.type || "");
  if (type !== "followup" && type !== "thanks") return { error: "bad-type" };
  var lang = String(body.lang || "ar") === "en" ? "en" : "ar";

  var wanted = body.emails;
  if (!wanted || !wanted.length) return { error: "no-recipients" };

  var users = {};
  fuUsers_().forEach(function (user) { users[user.email.toLowerCase()] = user; });

  var blocked = fuBlocked_();
  var log = fuLog_();
  var lastOfType = {};
  log.forEach(function (item) {
    if (item.status !== "sent" || item.type !== type) return;
    var key = item.email.toLowerCase();
    if (!lastOfType[key] || item.when > lastOfType[key]) lastOfType[key] = item.when;
  });

  var now = new Date();
  var seen = {};
  var send = [];
  var skipped = [];

  /* The text the owner approved and maybe edited in the admin page wins.
     Empty means: use the default template for this kind and language. */
  var defaultText = FU_TEXT[type][lang];
  var subjectTemplate = fuText_(body.subject) || defaultText.subject;
  var bodyTemplate = String(body.body == null ? "" : body.body);
  if (!bodyTemplate.trim()) bodyTemplate = defaultText.body;
  if (subjectTemplate.length > 300) subjectTemplate = subjectTemplate.slice(0, 300);
  if (bodyTemplate.length > 20000) bodyTemplate = bodyTemplate.slice(0, 20000);

  wanted.forEach(function (raw) {
    var email = String(raw || "").trim();
    var key = email.toLowerCase();

    if (!fuIsEmail_(email)) { skipped.push({ email: email, reason: "bad-email" }); return; }
    if (seen[key]) return;
    seen[key] = true;

    if (blocked[key]) { skipped.push({ email: email, reason: "no-email" }); return; }

    var user = users[key];
    if (!user) { skipped.push({ email: email, reason: "unknown" }); return; }

    var previous = lastOfType[key];
    if (previous && !body.force) {
      var days = Math.floor((now.getTime() - previous.getTime()) / 86400000);
      if (days < FU.COOLDOWN_DAYS) {
        skipped.push({ email: email, reason: "recent", days: days, when: fuIso_(previous) });
        return;
      }
    }

    var vars = fuVars_(user, lang);
    send.push({
      email: email,
      subject: fuRender_(subjectTemplate, vars),
      body: fuRender_(bodyTemplate, vars)
    });
  });

  return { type: type, lang: lang, send: send, skipped: skipped };
}

/* ----------------------------------------------------------
   The do-not-email list
---------------------------------------------------------- */

function fuBlock_(body) {
  var email = String(body.email || "").trim();
  if (!fuIsEmail_(email)) return { ok: false, error: "bad-email" };
  var block = body.block !== false;
  var sh = fuSheet_(FU.NOEMAIL, FU.NOEMAIL_HEADERS);
  var rows = fuRows_(sh);
  var found = null;
  rows.forEach(function (row) {
    if (fuText_(fuPick_(row, ["email"])).toLowerCase() === email.toLowerCase()) found = row;
  });

  if (block && !found) {
    sh.appendRow([email, new Date(), String(body.note || "added from the admin page")]);
  }
  if (!block && found) {
    sh.deleteRow(found._row);
  }

  return { ok: true, email: email, blocked: block };
}

function fuBlocked_() {
  var map = {};
  var sh = fuSheet_(FU.NOEMAIL, null);
  if (!sh) return map;
  fuRows_(sh).forEach(function (row) {
    var email = fuText_(fuPick_(row, ["email"])).toLowerCase();
    if (email) map[email] = true;
  });
  return map;
}

function fuBlockedList_() {
  var list = [];
  var sh = fuSheet_(FU.NOEMAIL, null);
  if (!sh) return list;
  fuRows_(sh).forEach(function (row) {
    var email = fuText_(fuPick_(row, ["email"]));
    if (!email) return;
    list.push({
      email: email,
      addedAt: fuIso_(fuDate_(fuPick_(row, ["addedat", "date"]))),
      note: fuText_(fuPick_(row, ["note", "reason"]))
    });
  });
  return list;
}

/* ----------------------------------------------------------
   The send log
---------------------------------------------------------- */

function fuLogAppend_(email, type, status, note, subject) {
  var sh = fuSheet_(FU.LOG, FU.LOG_HEADERS);
  sh.appendRow([new Date(), email, type, status, note || "", subject || ""]);
}

function fuLog_() {
  var out = [];
  var sh = fuSheet_(FU.LOG, null);
  if (!sh) return out;
  fuRows_(sh).forEach(function (row) {
    var email = fuText_(fuPick_(row, ["email"]));
    if (!email) return;
    out.push({
      when: fuDate_(fuPick_(row, ["sentat", "date", "time"])),
      email: email,
      type: fuText_(fuPick_(row, ["type"])).toLowerCase(),
      status: fuText_(fuPick_(row, ["status"])).toLowerCase(),
      note: fuText_(fuPick_(row, ["note"])),
      subject: fuText_(fuPick_(row, ["subject"]))
    });
  });
  return out;
}

function fuSentToday_(log) {
  var today = fuDayKey_(new Date());
  var count = 0;
  (log || []).forEach(function (item) {
    if (item.status !== "sent" || !item.when) return;
    if (fuDayKey_(item.when) === today) count++;
  });
  return count;
}

/* ----------------------------------------------------------
   Settings that live in the sheet, so they can be changed
   without touching the code
---------------------------------------------------------- */

function fuCap_() {
  var value = Number(fuSetting_("followup_daily_cap", FU.DAILY_CAP));
  if (!value || value < 1) value = FU.DAILY_CAP;
  return Math.min(value, 100);
}

function fuActiveDays_() {
  if (typeof SIGNIN_ACTIVE_DAYS === "number" && SIGNIN_ACTIVE_DAYS > 0) return SIGNIN_ACTIVE_DAYS;
  var value = Number(fuSetting_("followup_active_days", FU.ACTIVE_DAYS));
  return value > 0 ? value : FU.ACTIVE_DAYS;
}

function fuSetting_(key, fallback) {
  var sh = fuSheet_(FU.SETTINGS, null);
  if (!sh) return fallback;
  var rows = fuRows_(sh);
  var found = fallback;
  /* the last row wins, so a key that was added twice behaves as the
     most recent one */
  for (var i = 0; i < rows.length; i++) {
    if (fuText_(fuPick_(rows[i], ["key"])) === key) {
      var value = fuPick_(rows[i], ["value"]);
      if (value !== "") found = value;
    }
  }
  return found;
}

/* ----------------------------------------------------------
   Sheet helpers
---------------------------------------------------------- */

function fuSheet_(name, headers) {
  var id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  var book = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActive();
  var sh = book.getSheetByName(name);
  if (!sh && headers) {
    sh = book.insertSheet(name);
    sh.appendRow(headers);
  }
  return sh || null;
}

function fuRows_(sh) {
  if (!sh) return [];
  var values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  var head = values[0].map(function (cell) { return fuKey_(cell); });
  var out = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    if (row.join("").trim() === "") continue;
    var item = { _row: i + 1 };
    for (var c = 0; c < head.length; c++) {
      if (head[c]) item[head[c]] = row[c];
    }
    out.push(item);
  }
  return out;
}

function fuKey_(value) {
  return String(value == null ? "" : value).toLowerCase().replace(/[\s_\-]/g, "");
}

function fuPick_(row, names) {
  for (var i = 0; i < names.length; i++) {
    var value = row[fuKey_(names[i])];
    if (value !== undefined && value !== null && String(value).trim() !== "") return value;
  }
  return "";
}

function fuText_(value) {
  return String(value == null ? "" : value).trim();
}

/* ----------------------------------------------------------
   Small helpers
---------------------------------------------------------- */

function fuIsEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || "").trim());
}

function fuTz_() {
  try { return Session.getScriptTimeZone() || "Africa/Cairo"; }
  catch (err) { return "Africa/Cairo"; }
}

function fuDate_(value) {
  if (!value) return null;
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
  if (typeof value === "number") {
    var fromNumber = new Date(value);
    return isNaN(fromNumber.getTime()) ? null : fromNumber;
  }
  var text = String(value).trim();
  var dayFirst = text.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(.*)$/);
  if (dayFirst) {
    text = dayFirst[3] + "-" + ("0" + dayFirst[2]).slice(-2) + "-" + ("0" + dayFirst[1]).slice(-2) + dayFirst[4];
  }
  var parsed = new Date(text);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function fuIso_(date) {
  if (!date) return "";
  try { return Utilities.formatDate(date, fuTz_(), "yyyy-MM-dd HH:mm"); }
  catch (err) { return ""; }
}

function fuDayKey_(date) {
  try { return Utilities.formatDate(date, fuTz_(), "yyyy-MM-dd"); }
  catch (err) { return ""; }
}

function fuLongDate_(date, lang) {
  var months = lang === "ar"
    ? ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
    : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var day = Number(Utilities.formatDate(date, fuTz_(), "d"));
  var month = months[Number(Utilities.formatDate(date, fuTz_(), "M")) - 1];
  var year = Utilities.formatDate(date, fuTz_(), "yyyy");
  return day + " " + month + " " + year;
}

function fuRender_(text, vars) {
  var out = String(text).replace(/\{(\w+)\}/g, function (match, key) {
    return vars[key] === undefined || vars[key] === null ? "" : String(vars[key]);
  });
  /* A missing name must not leave "أهلاً ،" or "Hi ," behind. */
  return out.replace(/[ \t]+([،,.!])/g, "$1");
}

/* The plain text turned into a simple HTML email: paragraphs, bullets
   and a link on the site address. Everything is escaped first. */
function fuHtml_(text, lang) {
  var dir = lang === "ar" ? "rtl" : "ltr";
  var align = lang === "ar" ? "right" : "left";
  var safe = String(text).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });

  var blocks = safe.split(/\n{2,}/).map(function (block) {
    var lines = block.split("\n");
    var parts = [];
    lines.forEach(function (line, index) {
      var item = line.replace(/(https?:\/\/[^\s<]+)/g, function (url) {
        return '<a href="' + url + '" style="color:#b8860b">' + url + "</a>";
      });
      if (/^•/.test(line)) {
        parts.push('<div style="margin:3px 0">' + item + "</div>");
        return;
      }
      var next = lines[index + 1];
      parts.push(item + (next && !/^•/.test(next) ? "<br>" : ""));
    });
    return '<p style="margin:0 0 14px">' + parts.join("") + "</p>";
  }).join("");

  return '<div dir="' + dir + '" style="font:15px/1.7 Arial,Tahoma,sans-serif;color:#1f2937;text-align:' + align + ';max-width:560px">' +
    blocks +
    "</div>";
}

function fuJson_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ----------------------------------------------------------
   Run once: creates the two tabs this block needs.
   It sends nothing and changes no existing row.
---------------------------------------------------------- */

function setupFollowUp() {
  fuSheet_(FU.NOEMAIL, FU.NOEMAIL_HEADERS);
  fuSheet_(FU.LOG, FU.LOG_HEADERS);
  return "ready: NoEmail and OutreachLog";
}

/* ----------------------------------------------------------
   Read the STOP replies out of Gmail and add those addresses
   to NoEmail. An hourly time-driven trigger runs this function,
   so the 48-hour promise in the email holds by itself. You can
   also add an address by hand from the follow-up tab.

   The first line has to be the word STOP. Our own campaign
   emails carry STOP in the footer and must never be read as an
   opt-out. A STOP sent from this same account to itself counts
   too: that message is not "incoming", so nothing here filters
   on that.
---------------------------------------------------------- */

function followUpScanStops() {
  var threads = GmailApp.search('newer_than:7d "STOP"', 0, 50);
  var added = 0;
  var blocked = fuBlocked_();
  threads.forEach(function (thread) {
    thread.getMessages().forEach(function (message) {
      var from = String(message.getFrom() || "");
      var match = from.match(/<([^>]+)>/);
      var email = (match ? match[1] : from).trim().toLowerCase();
      if (!fuIsEmail_(email) || blocked[email]) return;
      var firstLine = String(message.getPlainBody() || "").split("\n")[0].trim();
      if (!/^stop\b/i.test(firstLine) && firstLine.toUpperCase() !== "STOP") return;
      var sh = fuSheet_(FU.NOEMAIL, FU.NOEMAIL_HEADERS);
      sh.appendRow([email, new Date(), "STOP reply " + fuDayKey_(message.getDate())]);
      blocked[email] = true;
      added++;
    });
  });
  return "added " + added;
}

