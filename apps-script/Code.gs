/**
 * Consistency English — Apps Script backend
 * -----------------------------------------
 * One web app that does four jobs, all behind a password that is
 * checked here on the server and never in the page:
 *
 *   ideas         suggestions sent from the site (text + picture)
 *   announcement  the bar at the top of the site (text + on/off + link)
 *   sessions      the live-session schedule (add / edit / delete)
 *   booking       seats per session, booked with a Google sign-in token
 *
 * SETUP (do this once, in the owner's Google account)
 *   1. Create a Google Sheet, open Extensions > Apps Script.
 *   2. Paste this file as Code.gs.
 *   3. Project Settings > Script properties > add
 *        ADMIN_PASSWORD = <the password you want>
 *        SHEET_ID       = <the spreadsheet id from its URL>
 *        CLIENT_ID      = <the Google sign-in client id used by the site>
 *   4. Deploy > New deployment > Web app
 *        Execute as: Me
 *        Who has access: Anyone
 *      Copy the /exec URL into js/config.js as adminApiUrl.
 *   5. Run setup() once from the editor to create the tabs.
 */

var IDEAS = "Ideas";
var SESSIONS = "Sessions";
var SETTINGS = "Settings";
var REGISTRATIONS = "Registrations";
var USERS = "Users";
var FOLDER_NAME = "Consistency English — ideas";

var IDEA_HEADERS = ["id", "created", "name", "email", "idea", "file_name", "file_url", "file_id"];
var SESSION_HEADERS = ["id", "level", "topic", "date", "time", "duration", "join", "notes", "capacity"];
var REGISTRATION_HEADERS = ["sessionId", "email", "name", "bookedAt", "status", "token"];
var USER_HEADERS = ["email", "level", "score", "takenAt"];

/* ---------------------------------------------------------------
   Helpers
--------------------------------------------------------------- */

function props() {
  return PropertiesService.getScriptProperties();
}

function adminPassword() {
  return props().getProperty("ADMIN_PASSWORD") || "";
}

function clientId() {
  return props().getProperty("CLIENT_ID") || "";
}

/* ---- Admin lockout -------------------------------------------------
   Five wrong passwords lock the admin for fifteen minutes, and the
   whole endpoint refuses more than sixty wrong tries in a day, so the
   password cannot be ground down by a script. Counters live in the
   script cache and expire on their own. */
var LOCK_LIMIT = 5;
var LOCK_MINUTES = 15;
var LOCK_DAY_CAP = 60;

/* Run this once from the editor (Run > unlockAdmin) if you ever lock
   yourself out: it clears the wrong-password counters immediately. */
function unlockAdmin() {
  var cache = CacheService.getScriptCache();
  cache.remove("adm_lock");
  cache.remove("adm_tries");
  return "unlocked";
}

function adminGate_(body) {
  var expected = adminPassword();
  if (!expected) return { ok: false, error: "auth" };

  var cache = CacheService.getScriptCache();
  var now = new Date();
  var dayKey = "adm_day_" + Utilities.formatDate(now, tz(), "yyyy-MM-dd");

  if (cache.get("adm_lock")) return { ok: false, error: "locked", wait: LOCK_MINUTES };

  var tries = Number(cache.get(dayKey) || 0);
  if (tries >= LOCK_DAY_CAP) return { ok: false, error: "locked", wait: 0, scope: "day" };

  if (String(body.password || "") === expected) {
    cache.remove("adm_tries");
    return { ok: true };
  }

  cache.put(dayKey, String(tries + 1), 60 * 60 * 26);
  var used = Number(cache.get("adm_tries") || 0) + 1;
  if (used >= LOCK_LIMIT) {
    cache.put("adm_lock", "1", LOCK_MINUTES * 60);
    cache.remove("adm_tries");
    return { ok: false, error: "locked", wait: LOCK_MINUTES };
  }
  cache.put("adm_tries", String(used), LOCK_MINUTES * 60);
  return { ok: false, error: "auth", left: LOCK_LIMIT - used };
}

/* A Drive link of any shape -> the file id inside it. */
var BOOK_MAX_BYTES = 20 * 1024 * 1024;

function driveIdFrom_(value) {
  var text = String(value || "");
  var match = text.match(/\/d\/([-\w]{20,})/) || text.match(/[?&]id=([-\w]{20,})/);
  return match ? match[1] : "";
}

function book() {
  var id = props().getProperty("SHEET_ID");
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActive();
}

function sheet(name, headers) {
  var ss = book();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    return sh;
  }
  ensureHeaders(sh, headers);
  return sh;
}

/* Older tabs were created with fewer columns. Add any header that is
   missing on the right, so the file stays backward compatible. */
function ensureHeaders(sh, headers) {
  var width = Math.max(sh.getLastColumn(), 1);
  var head = sh.getRange(1, 1, 1, width).getValues()[0].map(function (h) {
    return String(h).trim();
  });
  headers.forEach(function (key) {
    if (head.indexOf(key) === -1) {
      sh.getRange(1, head.length + 1).setValue(key);
      head.push(key);
    }
  });
}

function rows(sh) {
  var values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  var head = values[0].map(function (h) { return String(h).trim(); });
  return values.slice(1).filter(function (row) {
    return row.join("").trim() !== "";
  }).map(function (row, i) {
    var item = { _row: i + 2 };
    head.forEach(function (key, c) { item[key] = row[c]; });
    return item;
  });
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function page(title, line) {
  var html = [
    '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + title + '</title>',
    '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;',
    'font-family:system-ui,-apple-system,Segoe UI,Tahoma,sans-serif;background:#0f172a;color:#e8eefc}',
    '.card{max-width:420px;padding:32px 28px;border-radius:18px;background:#16213d;text-align:center}',
    'h1{font-size:20px;margin:0 0 8px}p{margin:0;opacity:.85;line-height:1.7}</style></head><body>',
    '<div class="card"><h1>' + title + '</h1><p>' + line + '</p></div></body></html>'
  ].join("");
  return ContentService.createTextOutput(html).setMimeType(ContentService.MimeType.HTML);
}

function newId() {
  return Utilities.getUuid().slice(0, 8);
}

function folder() {
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}

function tz() {
  return Session.getScriptTimeZone();
}

function dayString(value) {
  if (value instanceof Date) return Utilities.formatDate(value, tz(), "yyyy-MM-dd");
  return String(value || "").trim();
}

function timeString(value) {
  if (value instanceof Date) return Utilities.formatDate(value, tz(), "HH:mm");
  return String(value || "").trim();
}

/* ---------------------------------------------------------------
   Setup — run once
--------------------------------------------------------------- */

function setup() {
  sheet(IDEAS, IDEA_HEADERS);
  sheet(SESSIONS, SESSION_HEADERS);
  sheet(REGISTRATIONS, REGISTRATION_HEADERS);
  sheet(USERS, USER_HEADERS);
  var s = sheet(SETTINGS, ["key", "value"]);
  var existing = rows(s).map(function (r) { return r.key; });
  if (existing.indexOf("announcement_text") === -1) s.appendRow(["announcement_text", ""]);
  if (existing.indexOf("announcement_on") === -1) s.appendRow(["announcement_on", "false"]);
  if (existing.indexOf("announcement_link") === -1) s.appendRow(["announcement_link", ""]);
  return "ready";
}

/* ---------------------------------------------------------------
   Google sign-in verification
   The page sends the Google ID token; we check it here, against our
   own client id as the audience. Name and email always come from the
   verified token, never from the request body.
--------------------------------------------------------------- */

function verifyCredential(credential) {
  var result = verifyCredentialDetailed(credential);
  return result.user || null;
}

/* Same check, but says what went wrong. Used by the auth action so the
   site can show a real reason instead of a bare "auth". */
function verifyCredentialDetailed(credential) {
  if (!credential) return { error: "no_credential" };
  var raw = String(credential).trim();
  if (raw.indexOf(" ") !== -1) return { error: "credential_has_space", detail: raw.slice(0, 12) };
  var id = clientId();
  if (!id) return { error: "no_client_id" };

  var response;
  try {
    response = UrlFetchApp.fetch(
      "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(raw),
      { muteHttpExceptions: true }
    );
  } catch (error) {
    return { error: "fetch_failed", detail: String(error && error.message ? error.message : error) };
  }

  var code = response.getResponseCode();
  var text = response.getContentText();
  if (code !== 200) return { error: "tokeninfo_" + code, detail: String(text).slice(0, 240) };

  var data;
  try { data = JSON.parse(text); } catch (error) { return { error: "bad_json" }; }

  if (String(data.aud) !== id) {
    return { error: "aud_mismatch", detail: "got=" + String(data.aud || "") + " want=" + id };
  }
  if (String(data.email_verified) !== "true") {
    return { error: "not_verified", detail: String(data.email_verified) };
  }
  if (data.exp && Number(data.exp) * 1000 < new Date().getTime()) return { error: "expired" };

  var verified = { user: { email: String(data.email || "").toLowerCase(), name: String(data.name || "") } };

  /* A verified token is a real sign-in. Record it here, on the server, so
     the sheet does not depend on the page calling a second function. */
  try { signInRecord_(verified.user.email, verified.user.name, "verify"); } catch (e) {}

  return verified;
}

/* ---------------------------------------------------------------
   Sessions
--------------------------------------------------------------- */

function sessionList(showJoin) {
  var regs = rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS));
  return rows(sheet(SESSIONS, SESSION_HEADERS)).map(function (r) {
    var taken = regs.filter(function (g) {
      return String(g.sessionId) === String(r.id) && String(g.status) !== "cancelled";
    }).length;
    var capacity = capacityOf(r);
    var seatsLeft = capacity === null ? null : Math.max(capacity - taken, 0);
    var item = {
      id: r.id,
      level: r.level,
      topic: r.topic,
      date: dayString(r.date),
      time: timeString(r.time),
      duration: r.duration,
      notes: r.notes,
      capacity: capacity,
      booked: taken,
      seatsLeft: seatsLeft,
      full: capacity === null ? false : taken >= capacity
    };
    /* The meeting link is not public: only the admin list and a person
       who booked the session gets it. */
    if (showJoin) item.join = r.join;
    return item;
  });
}

/* Blank capacity means unlimited, so seatsLeft is null and full is false. */
function capacityOf(row) {
  var raw = row.capacity;
  if (raw === "" || raw === null || raw === undefined) return null;
  var n = Number(raw);
  if (!isFinite(n) || n <= 0) return null;
  return Math.floor(n);
}

function findSession(id) {
  return rows(sheet(SESSIONS, SESSION_HEADERS)).filter(function (r) {
    return String(r.id) === String(id);
  })[0];
}

/* A session is closed once its start time has passed. */
function sessionClosed(session) {
  var day = dayString(session.date);
  var time = timeString(session.time) || "00:00";
  if (!day) return false;
  var start = new Date(day + "T" + (time.length === 5 ? time : "00:00") + ":00");
  if (isNaN(start.getTime())) return false;
  return start.getTime() <= new Date().getTime();
}

function seatsLeftFor(sessionId, capacity) {
  if (capacity === null) return null;
  var taken = rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS)).filter(function (g) {
    return String(g.sessionId) === String(sessionId) && String(g.status) !== "cancelled";
  }).length;
  return Math.max(capacity - taken, 0);
}

function registrationFor(sessionId, email) {
  return rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS)).filter(function (g) {
    return String(g.sessionId) === String(sessionId) &&
      String(g.email).toLowerCase() === String(email).toLowerCase();
  })[0];
}

function execUrl() {
  try { return ScriptApp.getService().getUrl(); } catch (error) { return ""; }
}

/* ---------------------------------------------------------------
   The learner's placement level, kept on their Google account
--------------------------------------------------------------- */

var LEVELS = ["A1", "A2", "B1", "B2", "C1"];

function cleanLevel(value) {
  var level = String(value || "").trim().toUpperCase();
  return LEVELS.indexOf(level) === -1 ? "" : level;
}

function saveLevel(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  var level = cleanLevel(body.level);
  if (!level) return { ok: false, error: "bad_level" };

  var score = body.score;
  var numeric = score === undefined || score === null || score === "" ? "" : Number(score);
  var value = isFinite(numeric) && numeric !== "" ? numeric : "";

  var sh = sheet(USERS, USER_HEADERS);
  var found = rows(sh).filter(function (r) {
    return String(r.email).toLowerCase() === user.email;
  })[0];
  var takenAt = new Date();

  if (found) {
    sh.getRange(found._row, 1, 1, USER_HEADERS.length).setValues([[user.email, level, value, takenAt]]);
  } else {
    sh.appendRow([user.email, level, value, takenAt]);
  }

  return { ok: true, level: level };
}

function getLevel(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  var found = rows(sheet(USERS, USER_HEADERS)).filter(function (r) {
    return String(r.email).toLowerCase() === user.email;
  })[0];
  if (!found) return { ok: true, level: null };

  return {
    ok: true,
    level: cleanLevel(found.level) || null,
    score: found.score === "" || found.score === undefined ? null : Number(found.score),
    takenAt: found.takenAt instanceof Date ? found.takenAt.toISOString() : String(found.takenAt)
  };
}

/* ---------------------------------------------------------------
   Coins (wallet)
   One balance per Google account, in the Balances tab, with every
   movement in WalletLog so a wrong balance can be explained later.
   The amount is decided here, not in the page: a placement test pays
   once, a challenge pays a fixed small amount, and a day is capped.
--------------------------------------------------------------- */

var WALLET = "Balances";
var WALLET_HEADERS = ["email", "coins", "earned", "spent", "placementPaid", "updated"];
var WALLET_LOG = "WalletLog";
var WALLET_LOG_HEADERS = ["at", "email", "reason", "delta", "balance"];

var WALLET_PLACEMENT = 100;
var WALLET_PER_CALL_MAX = 15;
var WALLET_DAILY_CAP = 150;

function wallet(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  var email = String(user.email || "").trim().toLowerCase();
  if (!email) return { ok: false, error: "no_email" };

  var sh = sheet(WALLET, WALLET_HEADERS);
  var list = rows(sh);
  var found = null;
  for (var i = 0; i < list.length; i++) {
    if (String(list[i].email).trim().toLowerCase() === email) { found = list[i]; break; }
  }

  var coins = found ? Math.max(0, Math.round(Number(found.coins) || 0)) : 0;
  var earned = found ? Math.max(0, Math.round(Number(found.earned) || 0)) : 0;
  var spent = found ? Math.max(0, Math.round(Number(found.spent) || 0)) : 0;
  var paid = found ? String(found.placementPaid).toLowerCase() === "true" : false;

  var reason = String(body.reason || "").trim();
  var added = 0;

  if (reason === "placement") {
    if (!paid) { added = WALLET_PLACEMENT; paid = true; }
  } else if (reason) {
    var want = Math.round(Number(body.delta) || 0);
    if (!isFinite(want) || want <= 0) return { ok: false, error: "bad_delta" };
    added = Math.min(want, WALLET_PER_CALL_MAX);
    var left = WALLET_DAILY_CAP - walletToday_(email);
    if (left <= 0) added = 0;
    else if (added > left) added = left;
  }

  var spend = Math.round(Number(body.spend) || 0);
  if (spend < 0) spend = 0;
  if (spend > coins) return { ok: false, error: "no_coins", coins: coins, earned: earned, spent: spent };

  coins = coins + added - spend;
  earned = earned + added;
  spent = spent + spend;

  var now = new Date();
  try {
    if (found) {
      sh.getRange(found._row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, earned, spent, paid, now]]);
    } else {
      sh.appendRow([email, coins, earned, spent, paid, now]);
    }
    if (added || spend) {
      sheet(WALLET_LOG, WALLET_LOG_HEADERS)
        .appendRow([now, email, reason || "spend", added - spend, coins]);
    }
  } catch (err) {
    /* The balance is not worth losing a sign-in over; say what happened. */
    try { console.error("wallet write failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: coins, earned: earned, spent: spent };
  }

  return { ok: true, coins: coins, earned: earned, spent: spent, added: added, spentNow: spend };
}

/* كشف العملات: آخر الحركات للحساب من WalletLog، للعرض في لوحة العملات. */
function walletLedger(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  var email = String(user.email || "").trim().toLowerCase();
  if (!email) return { ok: false, error: "no_email" };

  var limit = Math.round(Number(body.limit) || 12);
  if (!isFinite(limit) || limit < 1) limit = 12;
  if (limit > 50) limit = 50;

  var sh = sheet(WALLET_LOG, WALLET_LOG_HEADERS);
  var list = rows(sh);
  var entries = [];
  for (var i = list.length - 1; i >= 0 && entries.length < limit; i--) {
    var r = list[i];
    if (String(r.email).trim().toLowerCase() !== email) continue;
    var at = r.at instanceof Date ? r.at : new Date(r.at);
    entries.push({
      at: isNaN(at.getTime()) ? "" : at.toISOString(),
      reason: String(r.reason || ""),
      delta: Math.round(Number(r.delta) || 0),
      balance: Math.round(Number(r.balance) || 0)
    });
  }

  var coins = 0;
  var bsh = sheet(WALLET, WALLET_HEADERS);
  var bl = rows(bsh);
  for (var j = 0; j < bl.length; j++) {
    if (String(bl[j].email).trim().toLowerCase() === email) {
      coins = Math.max(0, Math.round(Number(bl[j].coins) || 0));
      break;
    }
  }

  return { ok: true, coins: coins, entries: entries };
}

/* What this account has already been paid today, from the log. */
function walletToday_(email) {
  var sh = sheet(WALLET_LOG, WALLET_LOG_HEADERS);
  var start = new Date();
  start.setHours(0, 0, 0, 0);
  var total = 0;
  rows(sh).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() !== email) return;
    var at = r.at instanceof Date ? r.at : new Date(r.at);
    if (isNaN(at.getTime()) || at.getTime() < start.getTime()) return;
    var delta = Number(r.delta) || 0;
    if (delta > 0) total += delta;
  });
  return total;
}

/* ---------------------------------------------------------------
   Booking
--------------------------------------------------------------- */

function bookSession(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  var session = findSession(body.sessionId);
  if (!session) return { ok: false, error: "unknown_session" };

  if (sessionClosed(session)) return { ok: false, error: "closed" };

  var existing = registrationFor(session.id, user.email);
  if (existing && String(existing.status) !== "cancelled") return { ok: false, error: "duplicate" };

  var capacity = capacityOf(session);
  var taken = rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS)).filter(function (g) {
    return String(g.sessionId) === String(session.id) && String(g.status) !== "cancelled";
  }).length;
  if (capacity !== null && taken >= capacity) return { ok: false, error: "full" };

  var sh = sheet(REGISTRATIONS, REGISTRATION_HEADERS);
  var token = Utilities.getUuid() + Utilities.getUuid().slice(0, 8);
  var bookedAt = new Date();

  if (existing) {
    sh.getRange(existing._row, 1, 1, REGISTRATION_HEADERS.length).setValues([[
      String(session.id), user.email, user.name, bookedAt, "booked", token
    ]]);
  } else {
    sh.appendRow([String(session.id), user.email, user.name, bookedAt, "booked", token]);
  }

  sendBookingMail(user, session, token);

  return {
    ok: true,
    sessionId: String(session.id),
    seatsLeft: seatsLeftFor(session.id, capacity),
    booking: { id: String(session.id), name: user.name, email: user.email }
  };
}

function cancelBooking(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  var session = findSession(body.sessionId);
  if (!session) return { ok: false, error: "unknown_session" };

  var existing = registrationFor(session.id, user.email);
  if (!existing || String(existing.status) === "cancelled") return { ok: false, error: "no_booking" };

  if (sessionClosed(session)) return { ok: false, error: "closed" };

  var sh = sheet(REGISTRATIONS, REGISTRATION_HEADERS);
  var col = REGISTRATION_HEADERS.indexOf("status") + 1;
  sh.getRange(existing._row, col).setValue("cancelled");

  return { ok: true, sessionId: String(session.id), seatsLeft: seatsLeftFor(session.id, capacityOf(session)) };
}

function myBookings(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };

  /* A cancelled booking is not a booking: the seat is free and the page
     must stop saying "you are booked". */
  var list = rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS))
    .filter(function (g) {
      return String(g.email).toLowerCase() === user.email &&
        String(g.status) !== "cancelled";
    })
    .map(function (g) {
      var status = String(g.status || "booked");
      return {
        sessionId: String(g.sessionId),
        bookedAt: g.bookedAt instanceof Date ? g.bookedAt.toISOString() : String(g.bookedAt),
        confirmed: status === "confirmed",
        status: status
      };
    });

  return { ok: true, bookings: list };
}

function bookingByToken(token) {
  if (!token) return null;
  return rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS)).filter(function (g) {
    return String(g.token) === String(token);
  })[0];
}

function confirmPage(token, status) {
  var found = bookingByToken(token);
  if (!found) return page("الرابط مش صالح", "مقدرناش نلاقي الحجز ده.");
  var sh = sheet(REGISTRATIONS, REGISTRATION_HEADERS);
  var col = REGISTRATION_HEADERS.indexOf("status") + 1;
  if (String(found.status) === "cancelled" && status === "confirmed") {
    return page("الحجز ملغي", "الحجز ده اتلغى، فمقدرناش نأكده.");
  }
  sh.getRange(found._row, col).setValue(status);
  if (status === "confirmed") {
    return page("تم تأكيد حضورك", "مستنيينك في السيشن. لو اتغير رأيك، استخدم لينك الإلغاء اللي في الإيميل.");
  }
  return page("تم إلغاء حجزك، المكان رجع", "المكان رجع متاح لغيره. نتمنى نشوفك في سيشن جاية.");
}

/* ---------------------------------------------------------------
   Mail
--------------------------------------------------------------- */

function sendBookingMail(user, session, token) {
  var base = execUrl();
  var lines = [
    "تم تسجيلك في سيشن Consistency English",
    "",
    "المستوى: " + (session.level || "—"),
    "الموضوع: " + (session.topic || "—"),
    "الميعاد: " + dayString(session.date) + " — " + timeString(session.time)
  ];

  if (session.join) lines.push("لينك السيشن: " + session.join);
  lines.push("");
  if (base) {
    lines.push("أكد حضورك: " + base + "?action=confirm&token=" + encodeURIComponent(token));
    lines.push("مش هتقدر تيجي؟ الغي من هنا: " + base + "?action=decline&token=" + encodeURIComponent(token));
  }
  lines.push("", "لو محتاج تعدل حجزك، افتح الموقع تاني.");

  try {
    MailApp.sendEmail({
      to: user.email,
      subject: "Consistency English — تأكيد حجز السيشن",
      body: lines.join("\n")
    });
  } catch (error) {
    // A mail failure must never lose the booking itself.
  }
}

function sendSessionLink(sessionId) {
  var session = findSession(sessionId);
  if (!session) return { ok: false, error: "unknown_session" };
  if (!String(session.join || "").trim()) return { ok: false, error: "no_link" };

  var people = rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS)).filter(function (g) {
    return String(g.sessionId) === String(session.id) && String(g.status) !== "cancelled";
  });

  var sent = 0;
  people.forEach(function (person) {
    try {
      MailApp.sendEmail({
        to: String(person.email),
        subject: "Consistency English — لينك سيشن " + (session.topic || session.level || ""),
        body: [
          "أهلاً " + (person.name || ""),
          "",
          "لينك سيشن " + (session.topic || session.level || "") + ":",
          String(session.join),
          "",
          "الميعاد: " + dayString(session.date) + " — " + timeString(session.time)
        ].join("\n")
      });
      sent++;
    } catch (error) {
      // Skip the person, keep sending to the rest.
    }
  });

  return { ok: true, sent: sent };
}

/* Every new idea also lands in the inbox of the account that deployed
   this script, so nobody has to open the sheet to notice it. */
function notifyIdea(item) {
  var to = Session.getEffectiveUser().getEmail();
  if (!to) return;

  var lines = [
    "New idea on Consistency English",
    "",
    "Name: " + (item.name || "—"),
    "Email: " + (item.email || "—"),
    "",
    item.idea,
    ""
  ];

  if (item.fileUrl) lines.push("File: " + item.fileName + " — " + item.fileUrl);

  lines.push("", "Open the admin page to see every idea.");

  try {
    MailApp.sendEmail({
      to: to,
      subject: "Consistency English — new idea",
      body: lines.join("\n")
    });
  } catch (error) {
    // A mail failure must never lose the idea itself.
  }
}

/* ---------------------------------------------------------------
   Public reads (no password): the site needs these
--------------------------------------------------------------- */

function doGet(e) {
  var params = (e && e.parameter) || {};
  var action = params.action || "ping";
  var _cePub = cePublic_(e); if (_cePub) return _cePub;

  if (action === "ping") return json({ ok: true, service: "consistency-english" });

  if (action === "announcement") {
    var map = settingsMap();
    return json({
      ok: true,
      on: String(map.announcement_on).toLowerCase() === "true",
      text: map.announcement_text || "",
      link: map.announcement_link || ""
    });
  }

  if (action === "sessions") {
    return json({ ok: true, sessions: sessionList(false) });
  }

  if (action === "confirm") return confirmPage(params.token, "confirmed");
  if (action === "decline") return confirmPage(params.token, "cancelled");

  return json({ ok: false, error: "unknown action" });
}

function settingsMap() {
  var map = {};
  rows(sheet(SETTINGS, ["key", "value"])).forEach(function (r) { map[r.key] = r.value; });
  return map;
}

/* ---------------------------------------------------------------
   Writes
--------------------------------------------------------------- */

/* ---------------------------------------------------------------
   Shop
   The price of every item is decided here, never in the page, and the
   balance is checked against the sheet before anything is written. The
   purchase is a row in Purchases, so what an account owns survives a
   new browser, a cleared cache and a different device.
--------------------------------------------------------------- */

var SHOP = "Purchases";
var SHOP_HEADERS = ["at", "email", "item", "price", "note", "status", "name"];
var SHOP_PRICES = {
  banner: 40,
  "theme-royal": 60,
  "theme-emerald": 70,
  "theme-rose": 80,
  "theme-sand": 90,
  session: 500
};
var THEME_NAMES = {
  "theme-royal": "Royal",
  "theme-emerald": "Emerald",
  "theme-rose": "Rose",
  "theme-sand": "Sand"
};
var BANNER_DAYS = 2;

function shopEmail_(user) {
  return String((user && user.email) || "").trim().toLowerCase();
}

function shopOwned_(email) {
  var out = [];
  rows(sheet(SHOP, SHOP_HEADERS)).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() !== email) return;
    var at = r.at instanceof Date ? r.at : new Date(r.at);
    out.push({
      item: String(r.item || ""),
      price: Math.round(Number(r.price) || 0),
      note: String(r.note || ""),
      status: String(r.status || ""),
      at: isNaN(at.getTime()) ? "" : at.toISOString()
    });
  });
  return out;
}

function shopBalance_(email) {
  var sh = sheet(WALLET, WALLET_HEADERS);
  var list = rows(sh);
  for (var i = 0; i < list.length; i++) {
    if (String(list[i].email).trim().toLowerCase() !== email) continue;
    return {
      row: list[i]._row,
      coins: Math.max(0, Math.round(Number(list[i].coins) || 0)),
      earned: Math.max(0, Math.round(Number(list[i].earned) || 0)),
      spent: Math.max(0, Math.round(Number(list[i].spent) || 0)),
      paid: String(list[i].placementPaid).toLowerCase() === "true"
    };
  }
  return { row: 0, coins: 0, earned: 0, spent: 0, paid: false };
}

function shop(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var bal = shopBalance_(email);
  return { ok: true, coins: bal.coins, prices: SHOP_PRICES, owned: shopOwned_(email), banner: bannerInfo_(email) };
}

function buyItem(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var item = String(body.item || "").trim();
  if (item === "theme") item = "theme-royal";
  var price = SHOP_PRICES[item];
  if (!price) return { ok: false, error: "no_item" };

  var owned = shopOwned_(email);
  if (item !== "session" && item !== "banner") {
    for (var i = 0; i < owned.length; i++) {
      if (owned[i].item === item && owned[i].status !== "refunded") {
        return { ok: false, error: "owned", coins: shopBalance_(email).coins, owned: owned };
      }
    }
  }

  var bal = shopBalance_(email);
  if (bal.coins < price) {
    return { ok: false, error: "no_coins", coins: bal.coins, price: price, owned: owned };
  }

  var coins = bal.coins - price;
  var now = new Date();
  try {
    if (!bal.row) {
      /* No balance row yet means nothing was ever earned: nothing to spend. */
      return { ok: false, error: "no_coins", coins: 0, price: price, owned: owned };
    }
    sheet(WALLET, WALLET_HEADERS)
      .getRange(bal.row, 1, 1, WALLET_HEADERS.length)
      .setValues([[email, coins, bal.earned, bal.spent + price, bal.paid, now]]);
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "shop-" + item, -price, coins]);
    if (item === "banner") {
      /* كل شرا بيضيف ٣ أيام على الميعاد الشغال، فالتجديد بيمد مش بيبدأ من الأول */
      var until = bannerUntilMs_(email);
      var start = Math.max(now.getTime(), until);
      var end = new Date(start + BANNER_DAYS * 24 * 60 * 60 * 1000);
      /* الاسم اللي هيظهر على البانر العام هو اللي صاحبه داخل بيه وقت الشراء،
         ومفيش إيميل ولا أي حاجة تانية بتطلع منه. */
      sheet(SHOP, SHOP_HEADERS).appendRow([now, email, "banner", price, end.toISOString(), "active", buyerName_(user)]);
    } else {
      sheet(SHOP, SHOP_HEADERS).appendRow([now, email, item, price, "", item === "session" ? "new" : "owned", ""]);
    }
  } catch (err) {
    try { console.error("buy failed for " + email + " " + item + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins, owned: owned };
  }

  var mailed = notifyOrder_(email, user.name, item, price, coins);
  notifyBuyer_(email, user.name, item, price, coins);
  return { ok: true, coins: coins, item: item, price: price, mailed: mailed, owned: shopOwned_(email) };
}

/* A custom session is bought first, then the time is chosen. The request
   lands on the purchase row so the admin sees the time next to the buyer. */
function requestSession(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var when = String(body.when || "").trim();
  if (!when) return { ok: false, error: "no_time" };
  if (when.length > 80) when = when.slice(0, 80);

  var sh = sheet(SHOP, SHOP_HEADERS);
  var list = rows(sh);
  var target = null;
  for (var i = list.length - 1; i >= 0; i--) {
    var r = list[i];
    if (String(r.email).trim().toLowerCase() !== email) continue;
    if (String(r.item || "") !== "session") continue;
    if (String(r.status || "") === "refunded") continue;
    target = r;
    break;
  }
  if (!target) return { ok: false, error: "no_session" };

  try {
    sh.getRange(target._row, 5, 1, 2).setValues([[when, "requested"]]);
  } catch (err) {
    try { console.error("session request failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet" };
  }
  var mailed = notifySessionRequest_(email, when, user.name);
  return { ok: true, when: when, mailed: mailed, owned: shopOwned_(email) };
}

/* البانر: الميعاد اللي الاسم بيقعد عليه. الشراء بيمد، والقراءة بترجع
   الاسم والميعاد للصفحة عشان ترسمه، ولو الميعاد عدى بترجع فاضي. */
function bannerUntilMs_(email) {
  var best = 0;
  rows(sheet(SHOP, SHOP_HEADERS)).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() !== email) return;
    if (String(r.item || "") !== "banner") return;
    var at = r.note instanceof Date ? r.note : new Date(String(r.note || ""));
    if (isNaN(at.getTime())) return;
    if (at.getTime() > best) best = at.getTime();
  });
  return best;
}

/* الاسم المعروض: أول ٤٠ حرف من الاسم اللي جوجل رجّعه وقت الشراء. */
function buyerName_(user) {
  return String((user && user.name) || "").trim().slice(0, 40);
}

/* بانر الرئيسية للزوار: من غير تسجيل دخول، بيرجّع اسم واحد وتاريخه وبس.
   لو فيه أكتر من بانر نشط، اللي معاده أبعد هو اللي بيظهر. */
function bannerBoard(body) {
  var now = Date.now();
  var best = null;
  rows(sheet(SHOP, SHOP_HEADERS)).forEach(function (r) {
    if (String(r.item || "") !== "banner") return;
    if (String(r.status || "") === "refunded") return;
    var at = r.note instanceof Date ? r.note : new Date(String(r.note || ""));
    if (isNaN(at.getTime()) || at.getTime() <= now) return;
    var name = String(r.name || "").trim().slice(0, 40);
    if (!name) return;
    if (!best || at.getTime() > best.untilMs) best = { name: name, untilMs: at.getTime() };
  });
  if (!best) return { ok: true, banner: null };
  return { ok: true, banner: { name: best.name, until: new Date(best.untilMs).toISOString() } };
}

function bannerInfo_(email) {
  var until = bannerUntilMs_(email);
  if (!until || until <= Date.now()) return null;
  return { until: new Date(until).toISOString() };
}

/* Every order lands in the inbox of the account that deployed this script,
   so nothing paid for goes unnoticed. A session also asks for a time, which
   is the part the owner has to act on. */
function notifyOrder_(email, name, item, price, coinsLeft) {
  var to = "";
  try { to = Session.getEffectiveUser().getEmail(); } catch (e) { to = ""; }
  if (!to) return false;

  var label = item === "session" ? "سيشن في وقت يختاره العميل"
    : (item === "banner" ? "اسمه على البانر"
      : ("ثيم " + (THEME_NAMES[item] || item)));

  var lines = [
    "طلب جديد في متجر Consistency English",
    "",
    "الحساب: " + email,
    "الاسم: " + (name || "—"),
    "اللي اشتراه: " + label,
    "السعر: " + price + " عملة",
    "رصيده بعد الشراء: " + coinsLeft + " عملة",
    ""
  ];

  if (item === "session") {
    lines.push("محتاج منك حاجة: العميل هيختار وقت السيشن بعد كده، وهيوصلك إيميل تاني بالوقت.",
      "تاب Purchases في الشيت فيه الصف بحالة new.");
  } else {
    lines.push("مفيش حاجة مطلوبة منك: الحاجة بتتطبق على حسابه على طول.");
  }

  try {
    MailApp.sendEmail({
      to: to,
      subject: "Consistency English — طلب شراء: " + label,
      body: lines.join("\n")
    });
    return true;
  } catch (error) {
    try { console.error("order mail failed: " + error); } catch (e) {}
    return false;
  }
}

/* إيصال للمشتري: الحاجة اسمها إيه وبقت على حسابه. */
function notifyBuyer_(email, name, item, price, coinsLeft) {
  if (!email) return false;
  var label;
  if (item === "session") label = "سيشن في وقتك";
  else if (item === "banner") label = "اسمك على البانر";
  else label = "ثيم " + (THEME_NAMES[item] || item) + " (دائم)";

  var lines = [
    "أهلاً " + (name || ""),
    "",
    "اشتريت: " + label,
    "السعر: " + price + " عملة",
    "رصيدك بعد الشراء: " + coinsLeft + " عملة",
    ""
  ];
  if (item === "session") {
    lines.push("اختار وقت السيشن من المتجر، والمدرّس هيأكد الميعاد ويبعتلك اللينك.");
  } else if (item === "banner") {
    lines.push("اسمك ظاهر على بانر الرئيسية ٣ أيام، وكل شرا بيضيف ٣ أيام كمان.");
  } else {
    lines.push("الثيم بقى على حسابك بشكل دائم. اختاره من المتجر في أي وقت.");
  }
  lines.push("", "لو الشراء مش منك، رد على الإيميل ده.");

  try {
    MailApp.sendEmail({
      to: email,
      subject: "Consistency English — تم شراء " + label,
      body: lines.join("\n")
    });
    return true;
  } catch (error) {
    try { console.error("buyer mail failed: " + error); } catch (e) {}
    return false;
  }
}

/* تشغيل يدوي من المحرر للتأكد إن مسار الإيميل شغال فعلًا. */
function testShopMail() {
  var c = notifyBuyer_("test@example.com", "Test Buyer", "theme-royal", 60, 0);
  var a = notifyOrder_("test@example.com", "Test Buyer", "theme-royal", 60, 0);
  var b = notifySessionRequest_("test@example.com", "2026-12-30 19:00", "Test Buyer");
  var to = "";
  try { to = Session.getEffectiveUser().getEmail(); } catch (e) {}
  return { buyer: c, order: a, session: b, to: to };
}

/* A paid session that nobody hears about is a miss, so the request also
   lands in the inbox of the account that deployed this script. */
function notifySessionRequest_(email, when, name) {
  var to = "";
  try { to = Session.getEffectiveUser().getEmail(); } catch (e) { to = ""; }
  if (!to) return false;

  var lines = [
    "طلب سيشن في وقت يختاره العميل — Consistency English",
    "",
    "الحساب: " + email,
    "الاسم: " + (name || "—"),
    "الوقت المطلوب: " + when,
    "",
    "السعر المدفوع: 500 عملة (اتخصمت من رصيده وقت الشراء).",
    "",
    "افتح تاب Purchases في الشيت: الصف فيه status = requested والوقت في عمود note.",
    "بعد ما تأكد الميعاد، ابعت اللينك للعميل."
  ];

  try {
    MailApp.sendEmail({
      to: to,
      subject: "Consistency English — طلب سيشن جديد: " + when,
      body: lines.join("\n")
    });
    return true;
  } catch (error) {
    try { console.error("session request mail failed: " + error); } catch (e) {}
    return false;
  }
}

function doPost(e) {
  var _signIn = signInLog_(e); if (_signIn) return _signIn;
  var _follow = followUp_(e); if (_follow) return _follow;
  var _ce = ceExtra_(e); if (_ce) return _ce;
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: "bad json" }); }

  var action = body.action || "";
  if (!action) return json({ ok: false, error: "no action" });

  /* The public form: an idea with an optional picture. */
  if (action === "idea") return json(saveIdea(body));

  /* Public booking, with a verified Google sign-in token. */
  if (action === "auth") {
    var check = verifyCredentialDetailed(body.credential);
    if (!check.user) {
      /* The reason stays in the server log. The caller only learns that
         the token was refused. */
      try { console.error("auth refused: " + check.error + " " + (check.detail || "")); } catch (err) {}
      return json({ ok: false, error: "auth" });
    }
    return json({ ok: true, email: check.user.email, name: check.user.name });
  }

  /* The meeting link, for someone who actually booked the session. */
  if (action === "joinLink") {
    var bookedUser = verifyCredential(body.credential);
    if (!bookedUser) return json({ ok: false, error: "auth" });
    var booked = registrationFor(String(body.sessionId || ""), bookedUser.email);
    if (!booked || String(booked.status) === "cancelled") return json({ ok: false, error: "no_booking" });
    var bookedSession = findSession(body.sessionId);
    if (!bookedSession || !String(bookedSession.join || "").trim()) return json({ ok: false, error: "no_link" });
    return json({ ok: true, join: String(bookedSession.join) });
  }

  if (action === "saveLevel") return json(saveLevel(body));
  if (action === "getLevel") return json(getLevel(body));

  /* Coins: one balance per account, kept in the sheet next to the level. */
  if (action === "wallet") return json(wallet(body));
  if (action === "ledger") return json(walletLedger(body));

  /* Shop: prices live here, the balance is checked before anything is written. */
  /* البانر العام: أي زائر، من غير توكن. اسم بس وتاريخ. */
  if (action === "bannerBoard") return json(bannerBoard(body));
  if (action === "shop") return json(shop(body));
  if (action === "buy") return json(buyItem(body));

/* ===== لوحة الستريك =====
   الاسم بينزل اللوحة بس لما صاحبه يوافق. الصف واحد لكل إيميل. */
var STREAKS = "Streaks";
var STREAK_HEADERS = ["email", "name", "days", "consent", "at"];

function streakBoard_(limit) {
  var out = [];
  rows(sheet(STREAKS, STREAK_HEADERS)).forEach(function (r) {
    if (String(r.consent).toLowerCase() !== "yes") return;
    var days = Math.round(Number(r.days) || 0);
    if (days < 1) return;
    var at = r.at instanceof Date ? r.at : new Date(r.at);
    out.push({ name: String(r.name || ""), email: String(r.email || ""), days: days, at: isNaN(at.getTime()) ? 0 : at.getTime() });
  });
  out.sort(function (a, b) { return b.days - a.days || b.at - a.at; });
  var cap = Math.max(1, Math.min(100, Math.round(Number(limit) || 50)));
  /* مستوى كل حساب من شيت USERS */
  var lv = {};
  rows(sheet(USERS, USER_HEADERS)).forEach(function (r) {
    var e = String(r.email || "").trim().toLowerCase();
    if (e) lv[e] = cleanLevel(r.level) || "";
  });
  return out.slice(0, cap).map(function (x) {
    return { name: x.name, days: x.days, level: lv[String(x.email || "").toLowerCase()] || "" };
  });
}

function streakBoard(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  return { ok: true, rows: streakBoard_(body.limit) };
}

function streakConsent(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var name = String(body.name || user.name || "").trim().split(/\s+/)[0].slice(0, 40);
  var days = Math.round(Number(body.days) || 0);
  var consent = String(body.consent || "yes").toLowerCase() === "no" ? "no" : "yes";
  var sh = sheet(STREAKS, STREAK_HEADERS);
  var found = null;
  rows(sh).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() === email) found = r;
  });
  var stamp = new Date();
  if (found) {
    var keepName = name || String(found.name || "");
    var keepDays = Math.max(days, Math.round(Number(found.days) || 0));
    sh.getRange(found._row, 1, 1, 5).setValues([[email, keepName, keepDays, consent, stamp]]);
  } else {
    sh.appendRow([email, name, days, consent, stamp]);
  }
  return { ok: true, rows: streakBoard_(50) };
}

  if (action === "requestSession") return json(requestSession(body));

/* ===== مكافآت الدروس والملازم =====
   مرة واحدة لكل (حساب + درس + نوع). الأرقام هنا هي اللي متفق عليها. */
var LESSONS = "Lessons";
var LESSON_HEADERS = ["email", "lesson", "kind", "score", "at"];
var LESSON_REWARD = { lesson: 10, test: 20, unit: 30, note: 5, "note-test": 15, "note-live": 20, "note-live-test": 25, "note-open": 5 };

var WORD_COIN_CAP = 20;   /* أقصى عدد عملات من الكلمات في اليوم — السيرفر هو اللي بيحسبها */


/* ==========================================================
   شحن العملات — للمالك بس
   ADMIN_EMAILS في Script Properties (مفصولة بفاصلة). لو مش موجودة،
   الافتراضي حساب المالك. أي حد تاني بيترفض.
========================================================== */
var OWNER_EMAIL_DEFAULT = "mohamedlotfi030@gmail.com";

function ownerEmails_() {
  var raw = "";
  try { raw = PropertiesService.getScriptProperties().getProperty("ADMIN_EMAILS") || ""; } catch (e) { raw = ""; }
  var list = String(raw || OWNER_EMAIL_DEFAULT).split(",").map(function (x) {
    return String(x).trim().toLowerCase();
  }).filter(Boolean);
  return list.length ? list : [OWNER_EMAIL_DEFAULT];
}


/* شحن أول مرة للمالك — مرة واحدة بس في عمر المشروع.
   محمي بإنه بيشتغل لو مفيش أي صف "seed" في السجل، ومش بيدّي عملات لحد غير المالك. */
function bootstrapCoins(body) {
  var log = rows(sheet(WALLET_LOG, WALLET_LOG_HEADERS));
  var already = log.some(function (r) { return String(r.reason || r.kind || "").trim() === "seed"; });
  if (already) return { ok: false, error: "already" };

  var amount = 5000;
  var email = OWNER_EMAIL_DEFAULT;
  var bal = shopBalance_(email);
  var coins = bal.coins + amount;
  var now = new Date();
  var wsh = sheet(WALLET, WALLET_HEADERS);
  if (bal.row) {
    wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
      .setValues([[email, coins, bal.earned + amount, bal.spent, bal.paid, now]]);
  } else {
    wsh.appendRow([email, coins, amount, 0, false, now]);
  }
  sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "seed", amount, coins]);
  return { ok: true, email: email, coins: coins };
}

function adminCredit(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var who = String(user.email || "").trim().toLowerCase();
  if (ownerEmails_().indexOf(who) === -1) return { ok: false, error: "forbidden" };

  var email = String(body.email || "").trim().toLowerCase();
  var amount = Math.round(Number(body.amount) || 0);
  if (!email || !/@/.test(email)) return { ok: false, error: "no_email" };
  if (!amount) return { ok: false, error: "no_amount" };
  if (Math.abs(amount) > 100000) return { ok: false, error: "too_big" };

  var bal = shopBalance_(email);
  var coins = bal.coins + amount;
  if (coins < 0) coins = 0;
  var now = new Date();
  try {
    var wsh = sheet(WALLET, WALLET_HEADERS);
    var earned = bal.earned + (amount > 0 ? amount : 0);
    if (bal.row) {
      wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, earned, bal.spent, bal.paid, now]]);
    } else {
      wsh.appendRow([email, coins, earned, 0, false, now]);
    }
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "admin", amount, coins]);
  } catch (err) {
    return { ok: false, error: "sheet" };
  }
  return { ok: true, email: email, amount: amount, coins: coins };
}

/* تشغيل مرة واحدة من المحرر: ٥٠٠٠ للمالك + ٥٠٠ لكل حساب تجريبي */
function seedTestEconomy() {
  var out = [];
  var targets = [
    { email: OWNER_EMAIL_DEFAULT, amount: 5000 }
  ];
  var tests = "";
  try { tests = PropertiesService.getScriptProperties().getProperty("TEST_EMAILS") || ""; } catch (e) { tests = ""; }
  String(tests).split(",").map(function (x) { return String(x).trim().toLowerCase(); })
    .filter(Boolean).forEach(function (e) { targets.push({ email: e, amount: 500 }); });

  targets.forEach(function (t) {
    var bal = shopBalance_(t.email);
    var coins = bal.coins + t.amount;
    var now = new Date();
    var wsh = sheet(WALLET, WALLET_HEADERS);
    if (bal.row) {
      wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[t.email, coins, bal.earned + t.amount, bal.spent, bal.paid, now]]);
    } else {
      wsh.appendRow([t.email, coins, t.amount, 0, false, now]);
    }
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, t.email, "seed", t.amount, coins]);
    out.push(t.email + " -> " + coins);
  });
  var line = "seeded: " + out.join(" | ");
  try { console.log(line); } catch (e) {}
  return line;
}

function wordReward(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var word = String(body.word || "").trim().toLowerCase().slice(0, 40);
  if (!word) return { ok: false, error: "no_word" };

  /* الكلمة لازم تكون بمستوى الحساب أو أعلى. السيرفر هو اللي بيقرر،
     مش الصفحة، عشان محدش يجمع عملات من كلمات أقل من مستواه. */
  var wordLevel = cleanLevel(body.wordLevel);
  var accountLevel = "";
  var urow = rows(sheet(USERS, USER_HEADERS)).filter(function (r) {
    return String(r.email).trim().toLowerCase() === email;
  })[0];
  if (urow) accountLevel = cleanLevel(urow.level);
  /* حساب لسه ماعملش اختبار المستوى = A1، فكل الكلمات بتدفع لحد ما يعمل الاختبار */
  if (!accountLevel) accountLevel = "A1";
  if (accountLevel && wordLevel && LEVELS.indexOf(wordLevel) < LEVELS.indexOf(accountLevel)) {
    return { ok: true, awarded: 0, coins: shopBalance_(email).coins, belowLevel: true };
  }

  var sh = sheet(LESSONS, LESSON_HEADERS);
  var now = new Date();
  var usedToday = 0, already = false;
  rows(sh).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() !== email) return;
    if (String(r.kind).trim() !== "word") return;
    if (String(r.lesson).trim().toLowerCase() === word) already = true;
    var t = (r.at instanceof Date) ? r.at : new Date(r.at);
    if (t && !isNaN(t) && t.getFullYear() === now.getFullYear() &&
        t.getMonth() === now.getMonth() && t.getDate() === now.getDate()) usedToday++;
  });

  var bal = shopBalance_(email);
  if (already) return { ok: true, awarded: 0, coins: bal.coins, left: Math.max(0, WORD_COIN_CAP - usedToday) };
  if (usedToday >= WORD_COIN_CAP) return { ok: false, error: "cap", coins: bal.coins, left: 0 };

  var coins = bal.coins + 1;
  try {
    var wsh = sheet(WALLET, WALLET_HEADERS);
    if (bal.row) {
      wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, bal.earned + 1, bal.spent, bal.paid, now]]);
    } else {
      wsh.appendRow([email, coins, 1, 0, false, now]);
    }
    sh.appendRow([email, word, "word", 0, now]);
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "word", 1, coins]);
  } catch (err) {
    try { console.error("wordReward failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, awarded: 1, coins: coins, left: WORD_COIN_CAP - usedToday - 1 };
}

/* تحدي اليوم في البروفايل: خمس أسئلة، وكل سؤال صح بيكسب
   COINS_PER_DAILY_QUESTION. المكافأة مرة واحدة في اليوم لكل حساب، واليوم
   نفسه هو المفتاح في تبويب Lessons، فإعادة تشغيل التحدي مش بتدفع تاني.
   الرقم هنا مش في الصفحة عشان يتغيّر من مكان واحد. */
var COINS_PER_DAILY_QUESTION = 3;
var DAILY_QUIZ_QUESTIONS = 5;

function dailyQuizReward(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  /* البادئة مقصودة: خلية فيها "2026-12-26" لوحدها شيت جوجل بيحوّلها لتاريخ،
     والقيمة بترجع Date مش نص، فالمقارنة بتفشل والمكافأة بتتدفع كل مرة.
     "daily-2026-12-26" بيفضل نص. */
  var day = "daily-" + Utilities.formatDate(new Date(), tz(), "yyyy-MM-dd");
  var correct = Math.round(Number(body.correct) || 0);
  if (correct < 0) correct = 0;
  if (correct > DAILY_QUIZ_QUESTIONS) correct = DAILY_QUIZ_QUESTIONS;

  var sh = sheet(LESSONS, LESSON_HEADERS);
  var already = false;
  rows(sh).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() !== email) return;
    if (String(r.kind).trim() !== "daily") return;
    if (String(r.lesson).trim() === day) already = true;
  });

  var bal = shopBalance_(email);
  if (already) return { ok: true, awarded: 0, already: true, coins: bal.coins };

  var amount = correct * COINS_PER_DAILY_QUESTION;
  var coins = bal.coins + amount;
  var now = new Date();
  try {
    var wsh = sheet(WALLET, WALLET_HEADERS);
    if (bal.row) {
      wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, bal.earned + amount, bal.spent, bal.paid, now]]);
    } else {
      wsh.appendRow([email, coins, amount, 0, false, now]);
    }
    sh.appendRow([email, day, "daily", correct, now]);
    if (amount) sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "daily", amount, coins]);
  } catch (err) {
    try { console.error("dailyQuizReward failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, awarded: amount, coins: coins, correct: correct };
}

function lessonReward(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var lesson = String(body.lessonId || "").trim().slice(0, 60);
  var kind = String(body.kind || "test").trim();
  if (!lesson) return { ok: false, error: "no_lesson" };
  var amount = LESSON_REWARD[kind];
  if (!amount) return { ok: false, error: "no_kind" };

  var sh = sheet(LESSONS, LESSON_HEADERS);
  var already = false;
  rows(sh).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() === email &&
        String(r.lesson).trim() === lesson &&
        String(r.kind).trim() === kind) already = true;
  });

  var bal = shopBalance_(email);
  if (already) return { ok: true, awarded: 0, coins: bal.coins };

  var coins = bal.coins + amount;
  var now = new Date();
  try {
    var wsh = sheet(WALLET, WALLET_HEADERS);
    if (bal.row) {
      wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, bal.earned + amount, bal.spent, bal.paid, now]]);
    } else {
      wsh.appendRow([email, coins, amount, 0, false, now]);
    }
    sh.appendRow([email, lesson, kind, Math.round(Number(body.score) || 0), now]);
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "lesson-" + kind, amount, coins]);
  } catch (err) {
    try { console.error("lessonReward failed for " + email + " " + lesson + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, awarded: amount, coins: coins };
}
  if (action === "streakBoard") return json(streakBoard(body));

/* ===== امتحان الترقية =====
   الدخول بـ١٠٠ عملة (مش بترجع)، محاولتين في اليوم، والنجاح ٣٠٠ + ترقية المستوى. */
var EXAMS = "Exams";
var EXAMS_HEADERS = ["email", "level", "day", "attempts", "passed", "at"];
var EXAM_ATTEMPTS_PER_DAY = 2;
var EXAM_FIRST_FEE = 100;
var EXAM_RETRY_FEE = 50;
var LEVEL_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

function nextLevel_(level) {
  var i = LEVEL_ORDER.indexOf(String(level || "").toUpperCase());
  if (i < 0) return "A1";
  return LEVEL_ORDER[Math.min(i + 1, LEVEL_ORDER.length - 1)];
}

function examDay_() {
  return Utilities.formatDate(new Date(), tz(), "yyyy-MM-dd");
}

function examRow_(email, level) {
  var sh = sheet(EXAMS, EXAMS_HEADERS);
  var day = examDay_();
  var found = null;
  rows(sh).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() === email &&
        String(r.level).trim().toUpperCase() === level &&
        String(r.day).trim() === day) found = r;
  });
  return { sh: sh, row: found, day: day };
}

function examFee_(email, level) {
  var ever = false;
  rows(sheet(EXAMS, EXAMS_HEADERS)).forEach(function (r) {
    if (String(r.email).trim().toLowerCase() === email &&
        String(r.level).trim().toUpperCase() === level) ever = true;
  });
  return ever ? EXAM_RETRY_FEE : EXAM_FIRST_FEE;
}

function examInfo(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var level = String(body.level || "").trim().toUpperCase();
  if (!level) return { ok: false, error: "no_level" };
  var state = examRow_(email, level);
  var used = state.row ? Math.round(Number(state.row.attempts) || 0) : 0;
  var bal = shopBalance_(email);
  return {
    ok: true,
    level: level,
    fee: examFee_(email, level),
    usedToday: used,
    left: Math.max(0, EXAM_ATTEMPTS_PER_DAY - used),
    coins: bal.coins
  };
}

function examStart(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var level = String(body.level || "").trim().toUpperCase();
  if (!level) return { ok: false, error: "no_level" };

  var state = examRow_(email, level);
  var used = state.row ? Math.round(Number(state.row.attempts) || 0) : 0;
  if (used >= EXAM_ATTEMPTS_PER_DAY) return { ok: false, error: "limit", attempts: used };

  /* أول محاولة في المستوى بـ١٠٠، وكل محاولة بعدها (حتى في يوم تاني) بـ٥٠ */
  var fee = examFee_(email, level);
  var bal = shopBalance_(email);
  if (!bal.row || bal.coins < fee) return { ok: false, error: "no_coins", coins: bal.coins };

  var coins = bal.coins - fee;
  var now = new Date();
  try {
    if (fee > 0) {
      sheet(WALLET, WALLET_HEADERS)
        .getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, bal.earned, bal.spent + fee, bal.paid, now]]);
      sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "exam-entry-" + level, -fee, coins]);
    }
    if (state.row) {
      state.sh.getRange(state.row._row, 1, 1, EXAMS_HEADERS.length)
        .setValues([[email, level, state.day, used + 1, String(state.row.passed), now]]);
    } else {
      state.sh.appendRow([email, level, state.day, 1, "false", now]);
    }
  } catch (err) {
    try { console.error("examStart failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, coins: coins, attempts: used + 1, fee: fee };
}

function examFinish(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var level = String(body.level || "").trim().toUpperCase();
  if (!level) return { ok: false, error: "no_level" };

  var prize = Math.max(0, Math.min(1000, Math.round(Number(body.prize) || 0)));
  var bal = shopBalance_(email);
  var coins = bal.coins + prize;
  var now = new Date();
  var next = nextLevel_(level);
  try {
    var wsh = sheet(WALLET, WALLET_HEADERS);
    if (bal.row) {
      wsh.getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[email, coins, bal.earned + prize, bal.spent, bal.paid, now]]);
    } else {
      wsh.appendRow([email, coins, prize, 0, false, now]);
    }
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, email, "exam-pass-" + level, prize, coins]);
    var state = examRow_(email, level);
    if (state.row) {
      state.sh.getRange(state.row._row, 1, 1, EXAMS_HEADERS.length)
        .setValues([[email, level, state.day, Math.round(Number(state.row.attempts) || 0), "true", now]]);
    }
    var ush = sheet(USERS, USER_HEADERS);
    var found = rows(ush).filter(function (r) { return String(r.email).toLowerCase() === email; })[0];
    var score = Math.round(Number(body.score) || 0);
    if (found) ush.getRange(found._row, 1, 1, USER_HEADERS.length).setValues([[email, next, score, now]]);
    else ush.appendRow([email, next, score, now]);
  } catch (err) {
    try { console.error("examFinish failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, awarded: prize, coins: coins, level: next };
}
  if (action === "lessonReward") return json(lessonReward(body));
  if (action === "dailyQuiz") return json(dailyQuizReward(body));
  if (action === "bootstrapCoins") return json(bootstrapCoins(body));
  if (action === "adminCredit") return json(adminCredit(body));
  if (action === "wordReward") return json(wordReward(body));
  if (action === "examInfo") return json(examInfo(body));
  if (action === "examStart") return json(examStart(body));
  if (action === "examFinish") return json(examFinish(body));
  if (action === "streakConsent") return json(streakConsent(body));

  if (action === "book") return json(bookSession(body));
  if (action === "cancel") return json(cancelBooking(body));
  if (action === "myBookings") return json(myBookings(body));

  /* The books are private in Drive, so the script reads the file itself
     and hands the bytes to the signed-in visitor. url is still returned
     while the site moves over to the bytes. */
  if (action === "bookFile") {
    var user = verifyCredential(body.credential);
    if (!user) return json({ ok: false, error: "auth" });
    var url = settingValue("book_" + String(body.level || "").trim());
    if (!url) return json({ ok: false, error: "no_file" });
    var out = { ok: true, url: url };
    try {
      var fileId = driveIdFrom_(url);
      if (fileId) {
        var file = DriveApp.getFileById(fileId);
        var blob = file.getBlob();
        var bytes = blob.getBytes();
        if (bytes.length <= BOOK_MAX_BYTES) {
          out.name = file.getName();
          out.mime = blob.getContentType() || "application/pdf";
          out.data = Utilities.base64Encode(bytes);
        }
      }
    } catch (err) {
      /* a file the owner cannot read stays a plain url */
    }
    return json(out);
  }

  /* Everything else needs the password, checked here. */
  var gate = adminGate_(body);
  if (!gate.ok) return json({ ok: false, error: gate.error, wait: gate.wait || 0, left: gate.left || 0 });

  if (action === "login") return json({ ok: true });

  if (action === "ideas") {
    return json({
      ok: true,
      ideas: rows(sheet(IDEAS, IDEA_HEADERS)).map(function (r) {
        return {
          id: r.id, created: String(r.created), name: r.name, email: r.email,
          idea: r.idea, fileName: r.file_name, fileUrl: r.file_url, fileId: r.file_id
        };
      }).reverse()
    });
  }

  if (action === "announcementGet") {
    var settings = settingsMap();
    return json({
      ok: true,
      on: String(settings.announcement_on).toLowerCase() === "true",
      text: settings.announcement_text || "",
      link: settings.announcement_link || ""
    });
  }

  if (action === "settingsGet") {
    var all = settingsMap();
    var out = {};
    Object.keys(all).forEach(function (k) {
      var v = all[k];
      out[k] = v === undefined || v === null ? "" : String(v);
    });
    return json({ ok: true, settings: out });
  }

  if (action === "announcementSet") {
    setSetting("announcement_text", body.text || "");
    setSetting("announcement_link", body.link || "");
    setSetting("announcement_on", body.on ? "true" : "false");
    return json({ ok: true });
  }

  /* One key at a time, for the admin page: book links live here as
     book_A1 ... book_C1. */
  if (action === "setSetting") {
    var wanted = String(body.key || "").trim();
    if (!wanted) return json({ ok: false, error: "no_key" });
    setSetting(wanted, body.value === undefined || body.value === null ? "" : String(body.value));
    return json({ ok: true, key: wanted });
  }

  if (action === "sessionSave") {
    return json(saveSession(body.session || {}));
  }

  if (action === "sessionDelete") {
    var sh = sheet(SESSIONS, SESSION_HEADERS);
    var found = rows(sh).filter(function (r) { return String(r.id) === String(body.id); })[0];
    if (!found) return json({ ok: false, error: "not found" });
    sh.deleteRow(found._row);
    return json({ ok: true });
  }

  if (action === "registrations") {
    var session = findSession(body.sessionId);
    if (!session) return json({ ok: false, error: "unknown_session" });
    var list = rows(sheet(REGISTRATIONS, REGISTRATION_HEADERS))
      .filter(function (g) { return String(g.sessionId) === String(session.id); })
      .map(function (g) {
        return {
          name: g.name,
          email: g.email,
          bookedAt: g.bookedAt instanceof Date ? g.bookedAt.toISOString() : String(g.bookedAt),
          status: String(g.status)
        };
      });
    return json({ ok: true, rows: list });
  }

  if (action === "sendLink") {
    return json(sendSessionLink(body.sessionId));
  }

  if (action === "sessionsFull") {
    return json({ ok: true, sessions: sessionList(true) });
  }

  return json({ ok: false, error: "unknown action" });
}

var IDEA_DAILY_CAP = 30;
var IDEA_GAP_SECONDS = 20;
var IDEA_MAX_BYTES = 3 * 1024 * 1024;
var IDEA_ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf"];

function cleanFileName_(value) {
  var name = String(value || "idea-file").split(/[\\\/]/).pop().replace(/[^\w.\- ]+/g, "").trim();
  if (!name) name = "idea-file";
  return name.slice(0, 80);
}

function saveIdea(body) {
  var idea = String(body.idea || "").trim();
  if (idea.length < 5) return { ok: false, error: "empty" };
  if (idea.length > 4000) return { ok: false, error: "too_long" };

  var cache = CacheService.getScriptCache();
  var dayKey = "idea_day_" + Utilities.formatDate(new Date(), tz(), "yyyy-MM-dd");
  var used = Number(cache.get(dayKey) || 0);
  if (used >= IDEA_DAILY_CAP) return { ok: false, error: "busy" };

  /* Apps Script does not expose the visitor IP, so the gap is kept per
     address given, and everything anonymous shares one bucket. */
  var who = String(body.email || "").trim().toLowerCase() || "anon";
  var gapKey = "idea_gap_" + who;
  if (cache.get(gapKey)) return { ok: false, error: "slow" };

  var fileName = "", fileUrl = "", fileId = "";

  if (body.file && body.file.data) {
    var mime = String(body.file.mime || "").split(";")[0].trim().toLowerCase();
    if (IDEA_ALLOWED_TYPES.indexOf(mime) === -1) return { ok: false, error: "bad_type" };
    var encoded = String(body.file.data);
    if (encoded.length * 0.75 > IDEA_MAX_BYTES) return { ok: false, error: "too_big" };

    var blob = Utilities.newBlob(Utilities.base64Decode(encoded), mime, cleanFileName_(body.file.name));
    var created = folder().createFile(blob);
    /* Nothing is shared publicly: the owner opens the file while signed
       in to their own Drive. */
    fileName = created.getName();
    fileUrl = created.getUrl();
    fileId = created.getId();
  }

  cache.put(dayKey, String(used + 1), 60 * 60 * 26);
  cache.put(gapKey, "1", IDEA_GAP_SECONDS);

  sheet(IDEAS, IDEA_HEADERS).appendRow([
    newId(), new Date(), String(body.name || "").slice(0, 120),
    String(body.email || "").slice(0, 160), idea, fileName, fileUrl, fileId
  ]);

  notifyIdea({ name: body.name || "", email: body.email || "", idea: idea, fileName: fileName, fileUrl: fileUrl });
  return { ok: true };
}

function saveSession(session) {
  var sh = sheet(SESSIONS, SESSION_HEADERS);
  var id = String(session.id || "");
  var values = [
    session.level || "", session.topic || "", session.date || "",
    session.time || "", session.duration || "", session.join || "",
    session.notes || "",
    session.capacity === undefined || session.capacity === null ? "" : session.capacity
  ];

  if (!id) {
    id = newId();
    sh.appendRow([id].concat(values));
    return { ok: true, id: id };
  }

  var found = rows(sh).filter(function (r) { return String(r.id) === id; })[0];
  if (!found) return { ok: false, error: "not found" };

  sh.getRange(found._row, 1, 1, SESSION_HEADERS.length).setValues([[id].concat(values)]);
  return { ok: true, id: id };
}

/* Settings keys are written by hand in the admin page, so match them
   without caring about case or stray spaces, and always read the sheet
   as it is now rather than a cached copy. */
function settingValue(key) {
  var wanted = String(key || "").trim().toLowerCase();
  if (!wanted) return "";
  var map = settingsMap();
  var keys = Object.keys(map);
  for (var i = 0; i < keys.length; i++) {
    if (String(keys[i]).trim().toLowerCase() === wanted) {
      var found = map[keys[i]];
      return found === undefined || found === null ? "" : String(found).trim();
    }
  }
  return "";
}

function setSetting(key, value) {
  var sh = sheet(SETTINGS, ["key", "value"]);
  var wanted = String(key || "").trim().toLowerCase();
  var found = rows(sh).filter(function (r) {
    return String(r.key).trim().toLowerCase() === wanted;
  })[0];
  if (found) sh.getRange(found._row, 2).setValue(value);
  else sh.appendRow([key, value]);
}


/* ==========================================================
   Sign-in log — Consistency English — 22 December 2026
   ----------------------------------------------------------
   Two tabs in the same spreadsheet:

   1) "SignIns" — one row per confirmed Google sign-in
        signedInAt | email | name | token

   2) "SignInSummary" — one row per account, updated on every sign-in
        Email | FirstSeen | LastSeen | Count | Status
        Status is a live formula: "active" if the last sign-in was
        within ACTIVE_DAYS days, "lapsed" after that.

   3) "NoEmail" — the do-not-email list: Email | AddedAt | Note
        An address on this list is never recorded and never emailed.

   The Google token is verified here, on the server, before anything
   is written. If the token is not valid nothing is written.
   If the sheet write fails the sign-in itself is not affected.

   This block is self-contained: it does not use any other function
   in your project, so it can be pasted as it is.
========================================================== */

var SIGNINS = "SignIns";
var SIGNIN_HEADERS = ["signedInAt", "email", "name", "token"];

var SIGNIN_SUMMARY = "SignInSummary";
var SIGNIN_SUMMARY_HEADERS = ["Email", "FirstSeen", "LastSeen", "Count", "Status"];

/* How many days without a sign-in still counts as active. */
var SIGNIN_ACTIVE_DAYS = 30;

var NOEMAIL = "NoEmail";
var NOEMAIL_HEADERS = ["Email", "AddedAt", "Note"];

var SIGNIN_CLIENT_ID = "582560118579-5l3mcd2bdme2g655fj1sqp019mh61kkr.apps.googleusercontent.com";

/* Called at the very top of doPost. It answers only the new action and
   returns null for everything else, so the rest of doPost runs untouched. */
function signInLog_(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return null;
  }
  if (!body || body.action !== "logSignIn") return null;

  var credential = String(body.credential || "");
  if (!credential) return signInJson_({ ok: false, error: "no-token" });

  var info = signInVerify_(credential);
  if (!info) return signInJson_({ ok: false, error: "rejected" });

  var email = String(info.email || "").trim();
  if (!email) return signInJson_({ ok: false, error: "no-email" });

  // Someone who asked us to stop: nothing is written for them at all.
  try {
    if (signInOptedOut_(email)) return signInJson_({ ok: true, skipped: "no-email" });
  } catch (err) {
    return signInJson_({ ok: false, error: "sheet" });
  }

  var wrote = signInRecord_(email, String(info.name || "").trim(), "logSignIn");
  if (!wrote.ok) return signInJson_({ ok: false, error: "sheet" });
  return signInJson_({ ok: true, logged: wrote.logged });
}

/* The raw log: one row per sign-in. */
function signInAppend_(email, name) {
  var sh = signInSheet_(SIGNINS, SIGNIN_HEADERS);
  sh.appendRow([new Date(), email, name, "ok"]);
}

/* The summary: one row per account, updated in place. */
function signInSummarise_(email, name) {
  /* قفل: قراءة ثم كتابة. من غير القفل، تسجيلين في نفس اللحظة بيقرروا
     الاتنين إن الإيميل مش موجود، فبيتضاف صفين لنفس الحساب. */
  var lock = LockService.getScriptLock();
  try { lock.waitLock(15000); } catch (e) {
    try { console.error("signInSummarise lock timeout: " + e); } catch (e2) {}
  }
  try {
    return signInSummariseLocked_(email, name);
  } finally {
    try { lock.releaseLock(); } catch (e3) {}
  }
}

/* تصليح مرة واحدة: بيدمج أي صفوف مكررة في SignInSummary ويجمع العدّاد
   ويحتفظ بأقدم FirstSeen وأحدث LastSeen. */
function signInSummaryDedupe() {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(15000); } catch (e) {}
  try {
    var sh = signInSheet_(SIGNIN_SUMMARY, SIGNIN_SUMMARY_HEADERS);
    var last = sh.getLastRow();
    if (last < 3) return "nothing to dedupe";
    var values = sh.getRange(2, 1, last - 1, 4).getValues();
    var seen = {}, keep = [], drop = [];
    values.forEach(function (r, i) {
      var key = String(r[0] || "").trim().toLowerCase();
      if (!key) return;
      if (!seen[key]) { seen[key] = { row: i + 2, first: r[1], last: r[2], count: Number(r[3] || 0) }; keep.push(seen[key]); }
      else {
        var k = seen[key];
        k.count += Number(r[3] || 0);
        if (r[1] && (!k.first || new Date(r[1]) < new Date(k.first))) k.first = r[1];
        if (r[2] && (!k.last || new Date(r[2]) > new Date(k.last))) k.last = r[2];
        drop.push(i + 2);
      }
    });
    keep.forEach(function (k) {
      sh.getRange(k.row, 2, 1, 3).setValues([[k.first, k.last, k.count]]);
    });
    drop.sort(function (a, b) { return b - a; }).forEach(function (row) { sh.deleteRow(row); });
    return "merged " + drop.length + " duplicate row(s)";
  } finally {
    try { lock.releaseLock(); } catch (e4) {}
  }
}

function signInSummariseLocked_(email, name) {
  var sh = signInSheet_(SIGNIN_SUMMARY, SIGNIN_SUMMARY_HEADERS);
  var last = sh.getLastRow();
  var now = new Date();

  if (last > 1) {
    var values = sh.getRange(2, 1, last - 1, 4).getValues();
    for (var i = 0; i < values.length; i++) {
      if (String(values[i][0]).trim().toLowerCase() === email.toLowerCase()) {
        var row = i + 2;
        var count = Number(values[i][3] || 0) + 1;
        sh.getRange(row, 3).setValue(now);
        sh.getRange(row, 4).setValue(count);
        if (!sh.getRange(row, 5).getFormula()) sh.getRange(row, 5).setFormula(signInStatusFormula_(row));
        return;
      }
    }
  }

  sh.appendRow([email, now, now, 1, ""]);
  var added = sh.getLastRow();
  sh.getRange(added, 5).setFormula(signInStatusFormula_(added));
}

/* Is this address on the do-not-email list? */
function signInOptedOut_(email) {
  var sh = signInSheet_(NOEMAIL, NOEMAIL_HEADERS);
  var last = sh.getLastRow();
  if (last < 2) return false;
  var values = sh.getRange(2, 1, last - 1, 1).getValues();
  var key = email.trim().toLowerCase();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim().toLowerCase() === key) return true;
  }
  return false;
}

function signInStatusFormula_(row) {
  return '=IF(TODAY()-C' + row + '<=' + SIGNIN_ACTIVE_DAYS + ',"active","lapsed")';
}

/* One place that writes a sign-in, called by every path that verifies a
   token. It never throws: a failed write lands in the SignInErrors tab, so
   a silent failure is impossible to miss again. */
var SIGNIN_DEDUPE_SECONDS = 600;
var SIGNIN_ERRORS = "SignInErrors";
var SIGNIN_ERROR_HEADERS = ["at", "email", "error", "source"];

function signInRecord_(email, name, source) {
  var key = String(email || "").trim().toLowerCase();
  if (!key) return { ok: false, error: "no-email" };
  try {
    if (signInOptedOut_(key)) return { ok: true, logged: false, skipped: "no-email" };
    if (signInRecent_(key)) return { ok: true, logged: false, skipped: "duplicate" };
    signInAppend_(key, String(name || "").trim());
    signInSummarise_(key, String(name || "").trim());
    return { ok: true, logged: true };
  } catch (err) {
    var message = String(err && err.message ? err.message : err);
    try { console.error("signInRecord_ failed for " + key + ": " + message); } catch (e) {}
    try { signInError_(key, message, source); } catch (e2) {}
    return { ok: false, error: "sheet", detail: message };
  }
}

/* Was this account already written moments ago? Absorbs the client log and
   the server-side one for the same sign-in, and bursts of authenticated
   calls in one visit, without dropping a later visit. */
function signInRecent_(key) {
  var sh = signInSheet_(SIGNINS, SIGNIN_HEADERS);
  var last = sh.getLastRow();
  if (last < 2) return false;
  var from = Math.max(2, last - 49);
  var values = sh.getRange(from, 1, last - from + 1, 2).getValues();
  var cutoff = new Date().getTime() - SIGNIN_DEDUPE_SECONDS * 1000;
  for (var i = values.length - 1; i >= 0; i--) {
    if (String(values[i][1]).trim().toLowerCase() !== key) continue;
    var at = values[i][0] instanceof Date ? values[i][0].getTime() : new Date(values[i][0]).getTime();
    if (!isNaN(at) && at >= cutoff) return true;
  }
  return false;
}

/* The visible record of a write that failed: when, who, why. */
function signInError_(email, message, source) {
  var sh = signInSheet_(SIGNIN_ERRORS, SIGNIN_ERROR_HEADERS);
  sh.appendRow([new Date(), email, String(message).slice(0, 400), String(source || "")]);
}

/* Asks Google whether the ID token is real, for this site, and unexpired. */
function signInVerify_(credential) {
  try {
    var url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential);
    var response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (response.getResponseCode() !== 200) return null;
    var info = JSON.parse(response.getContentText());
    if (!info || String(info.aud) !== SIGNIN_CLIENT_ID) return null;
    if (String(info.email_verified) !== "true") return null;
    var expires = Number(info.exp || 0) * 1000;
    if (!expires || expires < Date.now()) return null;
    return info;
  } catch (err) {
    return null;
  }
}

function signInSheet_(name, headers) {
  var id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
  }
  return sh;
}

function signInJson_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}



/* ==========================================================================
   Consistency English — coins extras
   Referral links, the custom website logo, characters as shop items and the
   roleplay price. Self-contained: one hook at the top of doPost and one at
   the top of doGet. Nothing else in this file is touched by this block.
   ========================================================================== */

var CE_REF = "Referrals";
var CE_REF_HEADERS = ["code", "email", "name", "joinedAt", "sharer", "credited", "creditedAt"];
var CE_REF_NEWCOMER = 30;
var CE_REF_SHARER = 50;

var CE_LOGO_PRICE = 200;
var CE_LOGO_PUBLIC_DAYS = 3;
var CE_LOGO_FOLDER = "Consistency English — logos";

/* Character prices live here, never in the page. nour is the free default. */
var CE_CHARACTERS = { nour: 0, omar: 350, yara: 350 };

/* كل سيشن روليبلاي بيتخصم من الرصيد. الصفحة لسه «قريبًا»، فالسعر معروض
   ومحسوب هنا لحد ما المحرك يشتغل. */
var CE_ROLEPLAY_PRICE = 20;

function ceJson_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ---------------------------------------------------------------- wallet */

function ceSpend_(email, price, reason) {
  var key = String(email || "").trim().toLowerCase();
  var bal = shopBalance_(key);
  if (!bal.row) return { ok: false, error: "no_coins", coins: 0, price: price };
  if (bal.coins < price) return { ok: false, error: "no_coins", coins: bal.coins, price: price };
  var coins = bal.coins - price;
  var now = new Date();
  try {
    sheet(WALLET, WALLET_HEADERS)
      .getRange(bal.row, 1, 1, WALLET_HEADERS.length)
      .setValues([[key, coins, bal.earned, bal.spent + price, bal.paid, now]]);
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, key, reason, -price, coins]);
  } catch (err) {
    try { console.error("ceSpend_ failed for " + key + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, coins: coins };
}

function ceCredit_(email, amount, reason) {
  var key = String(email || "").trim().toLowerCase();
  var bal = shopBalance_(key);
  var coins = bal.coins + amount;
  var now = new Date();
  try {
    if (bal.row) {
      sheet(WALLET, WALLET_HEADERS)
        .getRange(bal.row, 1, 1, WALLET_HEADERS.length)
        .setValues([[key, coins, bal.earned + amount, bal.spent, bal.paid, now]]);
    } else {
      sheet(WALLET, WALLET_HEADERS).appendRow([key, coins, amount, 0, bal.paid, now]);
    }
    sheet(WALLET_LOG, WALLET_LOG_HEADERS).appendRow([now, key, reason, amount, coins]);
  } catch (err) {
    try { console.error("ceCredit_ failed for " + key + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: bal.coins };
  }
  return { ok: true, coins: coins };
}

function cePaidBefore_(email, reason) {
  var key = String(email || "").trim().toLowerCase();
  var found = false;
  rows(sheet(WALLET_LOG, WALLET_LOG_HEADERS)).forEach(function (r) {
    if (found) return;
    if (String(r.email || "").trim().toLowerCase() !== key) return;
    if (String(r.reason || "") !== reason) return;
    found = true;
  });
  return found;
}

function ceOwner_() {
  var to = "";
  try { to = Session.getEffectiveUser().getEmail(); } catch (e) { to = ""; }
  return to || "";
}

function ceMail_(to, subject, lines) {
  if (!to) return false;
  try {
    MailApp.sendEmail({ to: to, subject: subject, body: lines.join("\n") });
    return true;
  } catch (err) {
    try { console.error("ceMail_ failed for " + to + ": " + err); } catch (e) {}
    return false;
  }
}

/* -------------------------------------------------------------- referral */

function ceCode_(email) {
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    "ce-ref-v1:" + String(email || "").trim().toLowerCase(),
    Utilities.Charset.UTF_8
  );
  var alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  var out = "";
  for (var i = 0; i < digest.length && out.length < 8; i++) {
    var b = (digest[i] + 256) % 256;
    out += alphabet.charAt(b % alphabet.length);
  }
  return out;
}

function ceRefRow_(email) {
  var key = String(email || "").trim().toLowerCase();
  var list = rows(sheet(CE_REF, CE_REF_HEADERS));
  for (var i = 0; i < list.length; i++) {
    if (String(list[i].email || "").trim().toLowerCase() === key) return list[i];
  }
  return null;
}

function ceRefInfo_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var sh = sheet(CE_REF, CE_REF_HEADERS);
  var row = ceRefRow_(email);
  var code = row ? String(row.code || "") : "";
  if (!code) {
    code = ceCode_(email);
    sh.appendRow([code, email, String(user.name || ""), new Date(), "", "false", ""]);
  }

  var invited = 0, earned = 0, pending = 0;
  rows(sh).forEach(function (r) {
    if (String(r.sharer || "").trim().toUpperCase() !== code) return;
    invited += 1;
    if (String(r.credited || "").toLowerCase() === "true") earned += CE_REF_SHARER;
    else pending += 1;
  });
  var mine = ceRefRow_(email);
  return {
    ok: true,
    code: code,
    invited: invited,
    earned: earned,
    pending: pending,
    joined: Boolean(mine && String(mine.sharer || "").trim()),
    newcomer: CE_REF_NEWCOMER,
    sharer: CE_REF_SHARER
  };
}

/* The invited account calls this once after its first sign-in. The sharer is
   paid later, from refCredit, so an account that never does anything pays
   nobody. */
function ceRefJoin_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var code = String(body.code || "").trim().toUpperCase();
  if (!code) return { ok: false, error: "no_code" };
  if (code === ceCode_(email)) return { ok: true, self: true };

  var sh = sheet(CE_REF, CE_REF_HEADERS);
  var mine = ceRefRow_(email);
  if (mine && String(mine.sharer || "").trim()) {
    return { ok: true, already: true, coins: shopBalance_(email).coins };
  }

  var owner = null;
  rows(sh).forEach(function (r) {
    if (owner) return;
    if (String(r.code || "").trim().toUpperCase() === code) owner = r;
  });
  if (!owner) return { ok: false, error: "unknown_code" };

  try {
    if (mine) sh.getRange(mine._row, 5, 1, 1).setValue(code);
    else sh.appendRow([ceCode_(email), email, String(user.name || ""), new Date(), code, "false", ""]);
  } catch (err) {
    try { console.error("refJoin failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet" };
  }

  var paid = cePaidBefore_(email, "ref-new");
  var welcome = 0;
  if (!paid) {
    var credited = ceCredit_(email, CE_REF_NEWCOMER, "ref-new");
    if (credited.ok) welcome = CE_REF_NEWCOMER;
  }
  return { ok: true, coins: shopBalance_(email).coins, welcome: welcome };
}

/* Called by the newcomer after a real activity (a finished lesson, a saved
   word, a passed test). That is when the sharer is paid, once. */
function ceRefCredit_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var mine = ceRefRow_(email);
  if (!mine) return { ok: true, credited: false };
  /* الدعوة بتتحسب بعد نشاط حقيقي: لازم يبقى في WalletLog حركة مكافأة للحساب */
  if (!ceHasActivity_(email)) return { ok: true, credited: false, waiting: true };
  var code = String(mine.sharer || "").trim().toUpperCase();
  if (!code) return { ok: true, credited: false };
  if (String(mine.credited || "").toLowerCase() === "true") return { ok: true, credited: false, done: true };

  var sharer = null;
  rows(sheet(CE_REF, CE_REF_HEADERS)).forEach(function (r) {
    if (sharer) return;
    if (String(r.code || "").trim().toUpperCase() === code) sharer = r;
  });
  if (!sharer || !sharer.email) return { ok: false, error: "unknown_code" };
  var sharerEmail = String(sharer.email).trim().toLowerCase();
  if (sharerEmail === email) return { ok: true, credited: false };

  var paid = ceCredit_(sharerEmail, CE_REF_SHARER, "ref-share");
  if (!paid.ok) return { ok: false, error: "sheet" };
  try {
    sheet(CE_REF, CE_REF_HEADERS).getRange(mine._row, 6, 1, 2).setValues([["true", new Date()]]);
  } catch (err) {
    try { console.error("refCredit mark failed for " + email + ": " + err); } catch (e) {}
  }
  ceMail_(sharerEmail, "Consistency English — " + CE_REF_SHARER + " عملة من دعوة صاحبك", [
    "أهلاً،",
    "",
    "الحساب اللي دعوته (" + email + ") بدأ يستخدم الموقع فعلًا، فالدعوة اتحسبت.",
    "اتضاف لرصيدك " + CE_REF_SHARER + " عملة.",
    "",
    "رصيدك دلوقتي: " + shopBalance_(sharerEmail).coins + " عملة."
  ]);
  return { ok: true, credited: true };
}

/* ----------------------------------------------------------- custom logo */

function ceLogoFolder_() {
  var it = DriveApp.getFoldersByName(CE_LOGO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CE_LOGO_FOLDER);
}

function ceLogoRows_(email) {
  var key = String(email || "").trim().toLowerCase();
  var out = [];
  rows(sheet(SHOP, SHOP_HEADERS)).forEach(function (r) {
    if (String(r.email || "").trim().toLowerCase() !== key) return;
    if (String(r.item || "") !== "logo") return;
    if (String(r.status || "") === "refunded") return;
    var at = r.at instanceof Date ? r.at : new Date(String(r.at || ""));
    out.push({ row: r, at: isNaN(at.getTime()) ? 0 : at.getTime(), url: String(r.note || "") });
  });
  return out;
}

function ceLogoState_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  var mine = ceLogoRows_(email);
  var best = null;
  mine.forEach(function (r) { if (!best || r.at > best.at) best = r; });
  return {
    ok: true,
    owned: Boolean(best && best.url),
    url: best ? best.url : "",
    price: CE_LOGO_PRICE,
    publicDays: CE_LOGO_PUBLIC_DAYS,
    coins: shopBalance_(email).coins
  };
}

function ceLogoBuy_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var file = body.file || {};
  var data = String(file.data || "");
  if (!data) return { ok: false, error: "no_file" };
  if (data.length > 3 * 1024 * 1024) return { ok: false, error: "too_big" };
  var mime = String(file.mime || "image/png").toLowerCase();
  if (!/^image\/(png|jpe?g|webp|gif|svg\+xml)$/.test(mime)) return { ok: false, error: "bad_type" };

  var mine = ceLogoRows_(email);
  var existing = null;
  mine.forEach(function (r) { if (!existing || r.at > existing.at) existing = r; });
  var alreadyPaid = Boolean(existing && existing.url);

  var coins = shopBalance_(email).coins;
  if (!alreadyPaid) {
    if (coins < CE_LOGO_PRICE) return { ok: false, error: "no_coins", coins: coins, price: CE_LOGO_PRICE };
    var spent = ceSpend_(email, CE_LOGO_PRICE, "shop-logo");
    if (!spent.ok) return spent;
    coins = spent.coins;
  }

  var url = "";
  try {
    var blob = Utilities.newBlob(
      Utilities.base64Decode(data),
      mime,
      "logo-" + email.replace(/[^a-z0-9]+/g, "-") + "-" + Date.now()
    );
    var created = ceLogoFolder_().createFile(blob);
    created.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    url = "https://lh3.googleusercontent.com/d/" + created.getId() + "=w512";
  } catch (err) {
    try { console.error("logo upload failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "upload", coins: coins };
  }

  var now = new Date();
  try {
    if (existing && existing.row) {
      sheet(SHOP, SHOP_HEADERS).getRange(existing.row._row, 1, 1, 1).setValue(now);
      sheet(SHOP, SHOP_HEADERS).getRange(existing.row._row, 5, 1, 1).setValue(url);
    } else {
      sheet(SHOP, SHOP_HEADERS).appendRow([now, email, "logo", CE_LOGO_PRICE, url, "owned"]);
    }
  } catch (err) {
    try { console.error("logo row failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: coins, url: url };
  }

  var until = new Date(now.getTime() + CE_LOGO_PUBLIC_DAYS * 24 * 60 * 60 * 1000);
  ceMail_(email, "Consistency English — لوجوك على الموقع", [
    "أهلاً " + (user.name || "") + "",
    "",
    alreadyPaid
      ? "اللوجو بتاعك اتغيّر على حسابك."
      : "اشتريت لوجو خاص بيك بـ" + CE_LOGO_PRICE + " عملة.",
    "رصيدك بعد الشراء: " + coins + " عملة.",
    "",
    "اللوجو هيظهر لكل زوار الموقع " + CE_LOGO_PUBLIC_DAYS + " أيام من دلوقتي، وبعد كده يفضل على حسابك انت لوحدك.",
    "",
    "لو الشراء مش منك، رد على الإيميل ده."
  ]);
  ceMail_(ceOwner_(), "Consistency English — لوجو جديد", [
    "حساب: " + email,
    "الاسم: " + (user.name || "—"),
    "السعر: " + (alreadyPaid ? "متغيّر (مدفوع قبل كده)" : CE_LOGO_PRICE + " عملة"),
    "الصورة: " + url,
    "",
    "بيظهر لكل الزوار لحد " + Utilities.formatDate(until, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm") + "."
  ]);

  return { ok: true, coins: coins, url: url, until: until.toISOString() };
}

/* ------------------------------------------------------------- characters */

function ceCharOwned_(email) {
  var key = String(email || "").trim().toLowerCase();
  var out = [];
  rows(sheet(SHOP, SHOP_HEADERS)).forEach(function (r) {
    if (String(r.email || "").trim().toLowerCase() !== key) return;
    var item = String(r.item || "");
    if (item.indexOf("char-") !== 0) return;
    if (String(r.status || "") === "refunded") return;
    out.push(item.slice(5));
  });
  return out;
}

function ceCharList_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };
  return {
    ok: true,
    prices: CE_CHARACTERS,
    owned: ceCharOwned_(email),
    coins: shopBalance_(email).coins
  };
}

function ceCharBuy_(body) {
  var user = verifyCredential(body.credential);
  if (!user) return { ok: false, error: "auth" };
  var email = shopEmail_(user);
  if (!email) return { ok: false, error: "no_email" };

  var id = String(body.id || "").trim().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(CE_CHARACTERS, id)) return { ok: false, error: "no_item" };
  if (ceCharOwned_(email).indexOf(id) > -1) {
    return { ok: false, error: "owned", coins: shopBalance_(email).coins, owned: ceCharOwned_(email) };
  }

  var price = Math.round(Number(CE_CHARACTERS[id]) || 0);
  var coins = shopBalance_(email).coins;
  if (price > 0) {
    var spent = ceSpend_(email, price, "shop-char-" + id);
    if (!spent.ok) return spent;
    coins = spent.coins;
  }

  try {
    sheet(SHOP, SHOP_HEADERS).appendRow([new Date(), email, "char-" + id, price, "", "owned"]);
  } catch (err) {
    try { console.error("charBuy failed for " + email + ": " + err); } catch (e) {}
    return { ok: false, error: "sheet", coins: coins };
  }

  ceMail_(email, "Consistency English — شخصية جديدة على حسابك", [
    "أهلاً " + (user.name || "") + "",
    "",
    "اشتريت الشخصية: " + id,
    "السعر: " + price + " عملة",
    "رصيدك بعد الشراء: " + coins + " عملة.",
    "",
    "الشخصية على حسابك بشكل دائم. اختارها من المتجر في أي وقت."
  ]);
  return { ok: true, coins: coins, id: id, owned: ceCharOwned_(email) };
}

/* ----------------------------------------------------------------- router */

function ceExtra_(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return null; }
  var action = String((body && body.action) || "");
  if (!action) return null;

  if (action === "refInfo") return ceJson_(ceRefInfo_(body));
  if (action === "refJoin") return ceJson_(ceRefJoin_(body));
  if (action === "refCredit") return ceJson_(ceRefCredit_(body));
  if (action === "logoState") return ceJson_(ceLogoState_(body));
  if (action === "logoBuy") return ceJson_(ceLogoBuy_(body));
  if (action === "charList") return ceJson_(ceCharList_(body));
  if (action === "charBuy") return ceJson_(ceCharBuy_(body));
  if (action === "roleplayInfo") return ceJson_({ ok: true, price: CE_ROLEPLAY_PRICE });
  return null;
}

/* The public logo: whoever bought one most recently, for the first days. */
function cePublic_(e) {
  var params = (e && e.parameter) || {};
  if (String(params.action || "") !== "logo") return null;

  var best = null;
  try {
    rows(sheet(SHOP, SHOP_HEADERS)).forEach(function (r) {
      if (String(r.item || "") !== "logo") return;
      if (String(r.status || "") === "refunded") return;
      if (!String(r.note || "")) return;
      var at = r.at instanceof Date ? r.at : new Date(String(r.at || ""));
      if (isNaN(at.getTime())) return;
      if (!best || at.getTime() > best.at) best = { at: at.getTime(), url: String(r.note || "") };
    });
  } catch (err) {
    return ceJson_({ ok: false, error: "sheet" });
  }

  if (!best) return ceJson_({ ok: true, url: "", until: "" });
  var until = best.at + CE_LOGO_PUBLIC_DAYS * 24 * 60 * 60 * 1000;
  if (until <= Date.now()) return ceJson_({ ok: true, url: "", until: new Date(until).toISOString(), expired: true });
  return ceJson_({ ok: true, url: best.url, until: new Date(until).toISOString() });
}

/* هل الحساب عمل حاجة حقيقية؟ أي مكافأة في السجل بتعتبر نشاط. */
function ceHasActivity_(email) {
  var key = String(email || "").trim().toLowerCase();
  var found = false;
  rows(sheet(WALLET_LOG, WALLET_LOG_HEADERS)).forEach(function (r) {
    if (found) return;
    if (String(r.email || "").trim().toLowerCase() !== key) return;
    if ((Number(r.delta) || 0) <= 0) return;
    var reason = String(r.reason || "");
    if (/^(word|lesson-|exam-pass-|daily$|extra$|placement$)/.test(reason)) found = true;
  });
  return found;
}
