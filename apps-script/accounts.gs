/**
 * Consistency English — accounts service (email + password + six-digit code)
 * -------------------------------------------------------------------------
 * A separate Apps Script web app, on purpose: the site's main backend
 * (Code.gs) keeps doing announcements, sessions, the wallet and the
 * books, and this file only answers the account actions the login
 * screen needs. A new deployment here cannot break anything that is
 * already live there.
 *
 * Actions (all POST, JSON body, text/plain so no preflight):
 *   signUp        {name, email, password}          -> {ok, pending:"code"}
 *   verifyCode    {email, code, purpose}           -> {ok, token, email, name}
 *                                                     purpose "reset" -> {ok, resetToken}
 *   signIn        {email, password}                -> {ok, token, email, name}
 *                                                     or {ok:false, error:"need_verify"}
 *   requestCode   {email, purpose}                 -> {ok, sent:true}
 *   setPassword   {email, resetToken, password}    -> {ok, token, email, name}
 *   session       {token}                          -> {ok, email, name}
 *   signOut       {token}                          -> {ok}
 *
 * Storage: ScriptProperties (no sheet, no Drive scope).
 *   acct:<email>   {name, salt, hash, created, verified, status}
 *   sess:<token>   {email, exp}
 *   code:<email>   {hash, purpose, exp, tries, sent}
 *
 * Passwords are never stored: salt + SHA-256(salt + ":" + password).
 * Codes are stored the same way and die after ten minutes or five tries.
 */

var CODE_MINUTES = 10;
var CODE_TRIES = 5;
var SESSION_DAYS = 30;
var MIN_PASSWORD = 8;

function props_() {
  return PropertiesService.getScriptProperties();
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function now_() { return Date.now(); }

function hex_(bytes) {
  return bytes.map(function (b) {
    var v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? "0" + v : v;
  }).join("");
}

function digest_(text) {
  return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(text), Utilities.Charset.UTF_8));
}

function random_(bytes) {
  var out = [];
  var seed = Utilities.getUuid() + Utilities.getUuid() + now_();
  var hash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, seed, Utilities.Charset.UTF_8);
  for (var i = 0; i < bytes; i++) out.push(hash[i % hash.length] ^ Math.floor(Math.random() * 256));
  return hex_(out);
}

function email_(value) {
  return String(value || "").trim().toLowerCase();
}

function validEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(value || "").trim());
}

function read_(key) {
  var raw = props_().getProperty(key);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (error) { return null; }
}

function write_(key, value) {
  props_().setProperty(key, JSON.stringify(value));
}

function drop_(key) {
  props_().deleteProperty(key);
}

function accountKey_(mail) { return "acct:" + mail; }
function sessionKey_(token) { return "sess:" + token; }
function codeKey_(mail) { return "code:" + mail; }

/* ---------------------------------------------------------------
   Sessions
--------------------------------------------------------------- */

function newSession_(mail, name) {
  var token = random_(32);
  write_(sessionKey_(token), { email: mail, exp: now_() + SESSION_DAYS * 86400000 });
  return { ok: true, token: token, email: mail, name: name || "" };
}

function session_(body) {
  var token = String(body.token || "");
  if (!token) return { ok: false, error: "bad_token" };
  var session = read_(sessionKey_(token));
  if (!session) return { ok: false, error: "expired" };
  if (Number(session.exp) < now_()) {
    drop_(sessionKey_(token));
    return { ok: false, error: "expired" };
  }
  var account = read_(accountKey_(session.email)) || {};
  return { ok: true, email: session.email, name: account.name || "" };
}

function signOut_(body) {
  var token = String(body.token || "");
  if (token) drop_(sessionKey_(token));
  return { ok: true };
}

/* ---------------------------------------------------------------
   Codes
--------------------------------------------------------------- */

function sendCode_(mail, purpose) {

  var code = String(Math.floor(100000 + Math.random() * 900000));

  write_(codeKey_(mail), {
    hash: digest_(mail + ":" + code),
    purpose: purpose,
    exp: now_() + CODE_MINUTES * 60000,
    tries: 0,
    sent: now_()
  });

  var isReset = purpose === "reset";

  var subject = isReset
    ? "Consistency English — كود تغيير كلمة السر"
    : "Consistency English — كود تأكيد الحساب";

  var lines = isReset
    ? [
        "وصل طلب لتغيير كلمة السر على Consistency English.",
        "",
        "الكود: " + code,
        "",
        "الكود صالح ١٠ دقايق. لو مش إنت اللي طلبت، تجاهل الرسالة دي وكلمة السر هتفضل زي ما هي."
      ]
    : [
        "أهلاً بيك في Consistency English.",
        "",
        "كود تأكيد حسابك: " + code,
        "",
        "الكود صالح ١٠ دقايق.",
        "",
        "موقع مجاني لتعلم الإنجليزية — مفيش إعلانات ولا اشتراك."
      ];

  MailApp.sendEmail({
    to: mail,
    subject: subject,
    body: lines.join("\n"),
    name: "Consistency English"
  });

  return code;
}

function checkCode_(mail, code, purpose) {

  var saved = read_(codeKey_(mail));

  if (!saved) return { ok: false, error: "expired" };

  if (Number(saved.exp) < now_()) { drop_(codeKey_(mail)); return { ok: false, error: "expired" }; }

  if (String(saved.purpose) !== String(purpose)) return { ok: false, error: "bad_code" };

  if (Number(saved.tries) >= CODE_TRIES) { drop_(codeKey_(mail)); return { ok: false, error: "expired" }; }

  saved.tries = Number(saved.tries) + 1;
  write_(codeKey_(mail), saved);

  if (digest_(mail + ":" + String(code || "").trim()) !== saved.hash) return { ok: false, error: "bad_code" };

  drop_(codeKey_(mail));

  return { ok: true };
}

/* ---------------------------------------------------------------
   Actions
--------------------------------------------------------------- */

function signUp_(body) {

  var mail = email_(body.email);
  var name = String(body.name || "").trim().slice(0, 60);
  var password = String(body.password || "");

  if (!validEmail_(mail)) return { ok: false, error: "bad_email" };
  if (password.length < MIN_PASSWORD) return { ok: false, error: "weak" };
  if (name.length < 2) return { ok: false, error: "bad_name" };

  var existing = read_(accountKey_(mail));

  if (existing && existing.status !== "pending") return { ok: false, error: "exists" };

  var salt = random_(16);

  write_(accountKey_(mail), {
    name: name,
    salt: salt,
    hash: digest_(salt + ":" + password),
    created: existing && existing.created ? existing.created : now_(),
    verified: false,
    status: "pending"
  });

  try { sendCode_(mail, "signup"); }
  catch (error) { return { ok: false, error: "mail" }; }

  return { ok: true, pending: "code", email: mail };
}

function verifyCode_(body) {

  var mail = email_(body.email);
  var purpose = String(body.purpose || "signup");

  var check = checkCode_(mail, body.code, purpose);

  if (!check.ok) return check;

  var account = read_(accountKey_(mail));

  if (!account) return { ok: false, error: "no_account" };

  if (purpose === "reset") {
    /* The token is only good for the next fifteen minutes, and only
       once: setPassword_ clears it the moment it is used. */
    var resetToken = random_(24);
    write_("reset:" + mail, { token: resetToken, exp: now_() + 15 * 60000 });
    return { ok: true, resetToken: resetToken, email: mail };
  }

  account.verified = true;
  account.status = "active";
  write_(accountKey_(mail), account);

  return newSession_(mail, account.name);
}

function signIn_(body) {

  var mail = email_(body.email);
  var password = String(body.password || "");

  var account = read_(accountKey_(mail));

  if (!account) return { ok: false, error: "bad" };

  if (digest_(account.salt + ":" + password) !== account.hash) return { ok: false, error: "bad" };

  if (account.status === "pending") {
    try { sendCode_(mail, "signup"); } catch (error) { /* the screen can resend */ }
    return { ok: false, error: "need_verify" };
  }

  if (account.status === "blocked") return { ok: false, error: "blocked" };

  return newSession_(mail, account.name);
}

function requestCode_(body) {

  var mail = email_(body.email);
  var purpose = String(body.purpose || "reset");

  var account = read_(accountKey_(mail));

  if (!account) return { ok: false, error: "no_account" };

  /* One code a minute per address, whatever the reason. */
  var saved = read_(codeKey_(mail));

  if (saved && now_() - Number(saved.sent || 0) < 60000) {
    return { ok: false, error: "too_soon" };
  }

  try { sendCode_(mail, purpose); }
  catch (error) { return { ok: false, error: "mail" }; }

  return { ok: true, sent: true };
}

function setPassword_(body) {

  var mail = email_(body.email);
  var password = String(body.password || "");

  if (password.length < MIN_PASSWORD) return { ok: false, error: "weak" };

  var account = read_(accountKey_(mail));

  if (!account) return { ok: false, error: "no_account" };

  /* The reset token is only good while the code it came from is fresh:
     verifyCode_ dropped the code, so a short-lived reset stamp stands
     in for it. */
  var stamp = read_("reset:" + mail);

  if (!stamp || String(stamp.token) !== String(body.resetToken || "") || Number(stamp.exp) < now_()) {
    return { ok: false, error: "expired" };
  }

  drop_("reset:" + mail);

  var salt = random_(16);

  account.salt = salt;
  account.hash = digest_(salt + ":" + password);
  account.verified = true;
  account.status = "active";

  write_(accountKey_(mail), account);

  /* Every other session for this address ends here. */
  return newSession_(mail, account.name);
}

/* ---------------------------------------------------------------
   Web app entry points
--------------------------------------------------------------- */

function doPost(e) {

  var body = {};

  try { body = JSON.parse(e.postData.contents); }
  catch (error) { return json_({ ok: false, error: "bad_json" }); }

  var action = String(body.action || "");

  try {

    if (action === "signUp") return json_(signUp_(body));
    if (action === "signIn") return json_(signIn_(body));
    if (action === "verifyCode") return json_(verifyCode_(body));
    if (action === "requestCode") return json_(requestCode_(body));
    if (action === "setPassword") return json_(setPassword_(body));
    if (action === "session") return json_(session_(body));
    if (action === "signOut") return json_(signOut_(body));

    /* Google sign-in stays with the site's own backend (action "auth"),
       which already checks the ID token. Nothing to do here. */
    if (action === "googleSession") return json_({ ok: false, error: "google_elsewhere" });

  }

  catch (error) {
    return json_({ ok: false, error: "server" });
  }

  return json_({ ok: false, error: "unknown_action" });
}

function doGet() {
  return json_({ ok: true, service: "consistency-english-accounts" });
}
