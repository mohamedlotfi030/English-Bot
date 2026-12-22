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

  return { user: { email: String(data.email || "").toLowerCase(), name: String(data.name || "") } };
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

function doPost(e) {
  var _signIn = signInLog_(e); if (_signIn) return _signIn;
  var _follow = followUp_(e); if (_follow) return _follow;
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

  try {
    signInAppend_(email, String(info.name || "").trim());
    signInSummarise_(email, String(info.name || "").trim());
  } catch (err) {
    return signInJson_({ ok: false, error: "sheet" });
  }

  return signInJson_({ ok: true });
}

/* The raw log: one row per sign-in. */
function signInAppend_(email, name) {
  var sh = signInSheet_(SIGNINS, SIGNIN_HEADERS);
  sh.appendRow([new Date(), email, name, "ok"]);
}

/* The summary: one row per account, updated in place. */
function signInSummarise_(email, name) {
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

