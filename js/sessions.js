"use strict";

/* ==========================================================
   English-Bot — sessions.js
   Live sessions come from a published Google Sheet (CSV).
   Nothing here needs a server: one fetch, cached for a few
   minutes, and every page can ask for the next session.
========================================================== */

const Sessions = (() => {

    const CACHE_KEY = "eb.sessions.v1";

    const CACHE_MS = 10 * 60 * 1000;

    function config() {

        return (window.EB_CONFIG || {});
    }

    /* A small CSV reader: handles quoted cells, commas and newlines
       inside quotes. Enough for a sheet of sessions. */
    function parseCsv(text) {

        const rows = [];

        let row = [];

        let cell = "";

        let quoted = false;

        const pushCell = () => { row.push(cell.trim()); cell = ""; };

        const pushRow = () => { pushCell(); if (row.some(v => v !== "")) rows.push(row); row = []; };

        for (let i = 0; i < text.length; i += 1) {

            const ch = text[i];

            if (quoted) {

                if (ch === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }

                else if (ch === '"') { quoted = false; }

                else { cell += ch; }

            }

            else if (ch === '"') { quoted = true; }

            else if (ch === ",") { pushCell(); }

            else if (ch === "\n") { pushRow(); }

            else if (ch !== "\r") { cell += ch; }

        }

        pushRow();

        return rows;
    }

    function parseDate(value) {

        const text = String(value || "").trim();

        let m = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

        if (m) return { y: +m[1], m: +m[2], d: +m[3] };

        m = text.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);

        if (m) return { y: +m[3], m: +m[2], d: +m[1] };

        return null;
    }

    function parseTime(value) {

        const text = String(value || "").trim().toLowerCase();

        let m = text.match(/^(\d{1,2}):(\d{2})/);

        if (!m) return null;

        let h = +m[1];

        const min = +m[2];

        if (/pm/.test(text) && h < 12) h += 12;

        if (/am/.test(text) && h === 12) h = 0;

        if (h > 23 || min > 59) return null;

        return { h: h, min: min };
    }

    function when(row) {

        const date = parseDate(row.date);

        if (!date) return null;

        const time = parseTime(row.time) || { h: 0, min: 0 };

        return new Date(date.y, date.m - 1, date.d, time.h, time.min, 0, 0);
    }

    function rowsToSessions(rows) {

        if (!rows.length) return [];

        const header = rows[0].map(h => h.toLowerCase());

        const index = (name, fallback) => {

            const at = header.indexOf(name);

            return at > -1 ? at : fallback;
        };

        const iLevel = index("level", 0);

        const iTopic = index("topic", 1);

        const iDate = index("date", 2);

        const iTime = index("time", 3);

        const iDuration = index("duration", 4);

        const iJoin = index("join", 5);

        const iNotes = index("notes", 6);

        return rows.slice(1).map(row => {

            const item = {

                level: row[iLevel] || "",

                topic: row[iTopic] || "",

                date: row[iDate] || "",

                time: row[iTime] || "",

                duration: row[iDuration] || "",

                join: row[iJoin] || "",

                notes: row[iNotes] || ""

            };

            item.start = when(item);

            return item;

        }).filter(item => item.start && item.topic);
    }

    function readCache() {

        try {

            const raw = localStorage.getItem(CACHE_KEY);

            if (!raw) return null;

            const saved = JSON.parse(raw);

            if (!saved || !saved.at || (Date.now() - saved.at) > CACHE_MS) return null;

            return saved;

        }

        catch (error) { return null; }

    }

    function writeCache(rows) {

        try {

            localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), rows: rows }));

        }

        catch (error) { /* a full storage is not a reason to break the page */ }

    }

    function cached() {

        const saved = readCache();

        if (!saved) return [];

        return saved.rows.map(row => ({ ...row, start: row.start ? new Date(row.start) : null }))

            .filter(item => item.start);

    }

    function fromApi(list) {

        return (list || []).map(item => ({ ...item, start: when(item) })).filter(item => item.start);
    }

    async function load(force) {

        const url = config().sessionsCsvUrl;

        const api = config().adminApiUrl;

        if (!url && api) {

            const saved = force ? null : readCache();

            if (saved) return cached();

            const response = await fetch(api + "?action=sessions", { cache: "no-store" });

            if (!response.ok) throw new Error("sessions " + response.status);

            const data = await response.json();

            const list = fromApi(data.sessions);

            writeCache(list.map(item => ({ ...item, start: item.start.toISOString() })));

            return list;

        }

        if (!url) return [];

        if (!force) {

            const saved = readCache();

            if (saved) return cached();

        }

        const response = await fetch(url, { cache: "no-store" });

        if (!response.ok) throw new Error("sessions " + response.status);

        const list = rowsToSessions(parseCsv(await response.text()));

        writeCache(list.map(item => ({ ...item, start: item.start.toISOString() })));

        return list;

    }

    function upcoming(list) {

        const now = new Date();

        return (list || []).filter(item => item.start && item.start.getTime() >= now.getTime() - 15 * 60000)

            .sort((a, b) => a.start - b.start);

    }

    function next(list) {

        const list2 = upcoming(list);

        return list2.length ? list2[0] : null;

    }

    function formatDay(date) {

        return date.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

    }

    function formatTime(date) {

        return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

    }

    return { load, cached, upcoming, next, formatDay, formatTime, parseCsv, rowsToSessions };

})();

window.Sessions = Sessions;
