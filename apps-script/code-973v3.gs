/**
 * Consistency English — Apps Script backend
 * -----------------------------------------
 * One web app that does three jobs, all behind a password that is
 * checked here on the server and never in the page:
 *
 *   ideas        suggestions sent from the site (text + picture)
 *   announcement the bar at the top of the site (text + on/off)
 *   sessions     the live-session schedule (add / edit / delete)
 *
 * SETUP (do this once, in the owner's Google account)
 *   1. Create a Google Sheet, open Extensions > Apps Script.
 *   2. Paste this file as Code.gs.
 *   3. Project Settings > Script properties > add
 *        ADMIN_PASSWORD = <the password you want>
 *        SHEET_ID       = <the spreadsheet id from its URL>
 *   4. Deploy > New deployment > Web app
 *        Execute as: Me
 *        Who has access: Anyone
 *      Copy the /exec URL into js/config.js as adminApiUrl.
 *   5. Run setup() once from the editor to create the tabs.
 */

var IDEAS = "Ideas";
var SESSIONS = "Sessions";
var SETTINGS = "Settings";
var FOLDER_NAME = "Consistency English — ideas";

var IDEA_HEADERS = ["id", "created", "name", "email", "idea", "file_name", "file_url", "file_id"];
var SESSION_HEADERS = ["id", "level", "topic", "date", "time", "duration", "join", "notes"];

/* ---------------------------------------------------------------
   Helpers
--------------------------------------------------------------- */

function props() {
  return PropertiesService.getScriptProperties();
}

function adminPassword() {
  return props().getProperty("ADMIN_PASSWORD") || "";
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
  }
  return sh;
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

function newId() {
  return Utilities.getUuid().slice(0, 8);
}

function folder() {
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}

/* ---------------------------------------------------------------
   Setup — run once
--------------------------------------------------------------- */

function setup() {
  sheet(IDEAS, IDEA_HEADERS);
  sheet(SESSIONS, SESSION_HEADERS);
  var s = sheet(SETTINGS, ["key", "value"]);
  var existing = rows(s).map(function (r) { return r.key; });
  if (existing.indexOf("announcement_text") === -1) s.appendRow(["announcement_text", ""]);
  if (existing.indexOf("announcement_on") === -1) s.appendRow(["announcement_on", "false"]);
  if (existing.indexOf("announcement_link") === -1) s.appendRow(["announcement_link", ""]);
  return "ready";
}

/* ---------------------------------------------------------------
   Public reads (no password): the site needs these
--------------------------------------------------------------- */

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "ping";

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
    var list = rows(sheet(SESSIONS, SESSION_HEADERS)).map(function (r) {
      return {
        id: r.id, level: r.level, topic: r.topic,
        date: r.date instanceof Date ? Utilities.formatDate(r.date, Session.getScriptTimeZone(), "yyyy-MM-dd") : String(r.date),
        time: r.time instanceof Date ? Utilities.formatDate(r.time, Session.getScriptTimeZone(), "HH:mm") : String(r.time),
        duration: r.duration, join: r.join, notes: r.notes
      };
    });
    return json({ ok: true, sessions: list });
  }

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
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: "bad json" }); }

  var action = body.action || "";

  /* The public form: an idea with an optional picture. */
  if (action === "idea") return json(saveIdea(body));

  /* Everything else needs the password, checked here. */
  if (!action) return json({ ok: false, error: "no action" });
  if (String(body.password || "") !== adminPassword() || !adminPassword()) {
    return json({ ok: false, error: "auth" });
  }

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
    var map = settingsMap();
    return json({
      ok: true,
      on: String(map.announcement_on).toLowerCase() === "true",
      text: map.announcement_text || "",
      link: map.announcement_link || ""
    });
  }

  if (action === "announcementSet") {
    setSetting("announcement_text", body.text || "");
    setSetting("announcement_link", body.link || "");
    setSetting("announcement_on", body.on ? "true" : "false");
    return json({ ok: true });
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

  return json({ ok: false, error: "unknown action" });
}

function saveIdea(body) {
  var sh = sheet(IDEAS, IDEA_HEADERS);
  var idea = String(body.idea || "").trim();
  if (idea.length < 5) return { ok: false, error: "empty" };

  var fileName = "", fileUrl = "", fileId = "";

  if (body.file && body.file.data) {
    var blob = Utilities.newBlob(
      Utilities.base64Decode(body.file.data),
      body.file.mime || "application/octet-stream",
      body.file.name || "idea-file"
    );
    var created = folder().createFile(blob);
    created.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    fileName = created.getName();
    fileUrl = created.getUrl();
    fileId = created.getId();
  }

  sh.appendRow([newId(), new Date(), body.name || "", body.email || "", idea, fileName, fileUrl, fileId]);

  notifyIdea({ name: body.name || "", email: body.email || "", idea: idea, fileName: fileName, fileUrl: fileUrl });
  return { ok: true };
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

function saveSession(session) {
  var sh = sheet(SESSIONS, SESSION_HEADERS);
  var id = String(session.id || "");

  if (!id) {
    id = newId();
    sh.appendRow([id, session.level || "", session.topic || "", session.date || "",
      session.time || "", session.duration || "", session.join || "", session.notes || ""]);
    return { ok: true, id: id };
  }

  var found = rows(sh).filter(function (r) { return String(r.id) === id; })[0];
  if (!found) return { ok: false, error: "not found" };

  var values = [[id, session.level || "", session.topic || "", session.date || "",
    session.time || "", session.duration || "", session.join || "", session.notes || ""]];
  sh.getRange(found._row, 1, 1, SESSION_HEADERS.length).setValues(values);
  return { ok: true, id: id };
}

function setSetting(key, value) {
  var sh = sheet(SETTINGS, ["key", "value"]);
  var found = rows(sh).filter(function (r) { return r.key === key; })[0];
  if (found) sh.getRange(found._row, 2).setValue(value);
  else sh.appendRow([key, value]);
}
