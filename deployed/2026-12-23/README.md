# Deployed copies — 23 Dec 2026

These files are **copies of what is actually running**, kept here as the backup.
Nothing in this folder is built, served or imported by the site.

- `Code.gs`, `followUp.gs`, `appsscript.json` — the Google Apps Script backend
  ("Consistency English backend"), taken from the editor with **Version 14**
  deployed on 23 Dec 2026 01:40 (Cairo). Web app URL and deployment ID are
  unchanged from Version 13.
- `worker.js`, `wrangler.toml` — the Cloudflare Worker `english-fix`, the
  version live after the hardening: `X-EB-Key` header required, per-IP limit
  of 30 requests a minute and 1,000 a day counted in a Durable Object.

The editable sources of these two systems stay in their own places (the Apps
Script editor and the Cloudflare dashboard). If you change them there, refresh
the copies here afterwards so this folder keeps matching what runs.
