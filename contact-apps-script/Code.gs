/**
 * Contact form backend for the Consistency English app.
 *
 * It receives the message from the app, adds a row to a Google
 * Sheet, and emails the same message to the owner.
 *
 * ONE-TIME SETUP (about three minutes):
 *   1. Sign in to script.google.com with the account that should
 *      receive the messages (mohamedlotfi030@gmail.com).
 *   2. Create a new project, delete the sample code, and paste this
 *      whole file into Code.gs. Save.
 *   3. Deploy -> New deployment -> type "Web app".
 *        Execute as:        Me
 *        Who has access:    Anyone
 *      Then Deploy and approve the permissions it asks for.
 *   4. Copy the Web app URL (it ends with /exec).
 *   5. Paste that URL into js/contact.js, in the line
 *        const CONTACT_ENDPOINT = "";
 *      between the quotes, then upload the new js/contact.js.
 *
 * After that, every message appears in a Sheet called
 * "Contact messages" in the same Google account, and arrives by
 * email. Nothing else is needed.
 *
 * The script keeps the front end free of secrets: the only thing
 * the page knows is this public URL. Recipients, limits and the
 * Sheet are decided here, on the server side.
 */

var OWNER_EMAIL = "mohamedlotfi030@gmail.com";

var SHEET_NAME = "Contact messages";

var MAX_MESSAGE = 2000;

var MAX_EMAIL = 120;

var MIN_GAP_SECONDS = 30;      // one message per sender per 30 seconds

var DAILY_CAP = 40;            // the whole form, per day

function doPost(e) {
  try {
    var body = {};
    try {
      body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    } catch (parseError) {
      body = {};
    }

    var message = String(body.message || "").trim().slice(0, MAX_MESSAGE);
    var email = String(body.email || "").trim().slice(0, MAX_EMAIL);
    var honeypot = String(body.website || "").trim();

    // a person never fills the hidden field: pretend it worked, send nothing
    if (honeypot) {
      return reply({ ok: true });
    }

    if (message.length < 5) {
      return reply({ ok: false, error: "empty" });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return reply({ ok: false, error: "email" });
    }

    var cache = CacheService.getScriptCache();

    var dayKey = "count_" + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
    var used = Number(cache.get(dayKey) || 0);
    if (used >= DAILY_CAP) {
      return reply({ ok: false, error: "busy" });
    }
    cache.put(dayKey, String(used + 1), 60 * 60 * 26);

    // best effort spacing: Apps Script does not expose the visitor IP
    var gapKey = "gap_" + (email || "anonymous");
    if (cache.get(gapKey)) {
      return reply({ ok: false, error: "slow" });
    }
    cache.put(gapKey, "1", MIN_GAP_SECONDS);

    var sheet = getSheet();
    sheet.appendRow([new Date(), message, email || "(no email given)"]);

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: "رسالة جديدة من Consistency English",
      body: message + (email ? "\n\n---\nReply to: " + email : "\n\n---\nNo email address was given.")
    });

    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: "server" });
  }
}

function doGet() {
  return reply({ ok: true, message: "This address only accepts the contact form." });
}

function getSheet() {
  var properties = PropertiesService.getScriptProperties();
  var id = properties.getProperty("SHEET_ID");
  var sheet = null;

  if (id) {
    try {
      sheet = SpreadsheetApp.openById(id).getSheets()[0];
    } catch (error) {
      sheet = null;
    }
  }

  if (!sheet) {
    var book = SpreadsheetApp.create(SHEET_NAME);
    sheet = book.getSheets()[0];
    sheet.appendRow(["When", "What went wrong", "Email"]);
    properties.setProperty("SHEET_ID", book.getId());
  }

  return sheet;
}

function reply(object) {
  return ContentService
    .createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}
