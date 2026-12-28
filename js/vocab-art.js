/* ==========================================================
   Consistency English
   js/vocab-art.js
   The pictures that have no emoji: drawn here as inline SVG,
   so the page still downloads nothing and licenses nothing.
   Every drawing is a 64 x 64 outline in currentColor with one
   accent part in the learner's accent colour (class "a"), so
   it follows the light/dark theme and the accent palette.
   A word in js/vocab-words.js picks one with `svg: "key"`.
========================================================== */

"use strict";

(function () {

    function art(inner) {

        return '<svg class="vb-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" ' +
            'stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
    }

    window.VOCAB_ART = {

        /* home, body, school, clothes */
        shelf: art('<path d="M8 6v52M56 6v52M8 18h48M8 36h48M8 54h48"/><path class="a" d="M14 6h6v12h-6zM22 9h5v9h-5zM30 36h6v-9h-6z"/>'),
        tap: art('<path d="M22 56V28a10 10 0 0 1 10-10h12"/><path d="M44 18v6"/><path class="a" d="M38 34c0 5-4 7-4 11a4 4 0 0 0 8 0c0-4-4-6-4-11z"/>'),
        drawer: art('<rect x="12" y="8" width="40" height="48" rx="4"/><path d="M12 32h40"/><path d="M26 22h12"/><path class="a" d="M24 44h16"/>'),
        sink: art('<path d="M8 28h48v12a10 10 0 0 1-10 10H18A10 10 0 0 1 8 40z"/><path d="M32 28V16h12"/><path class="a" d="M44 18v4"/>'),
        towel: art('<path d="M6 14h52"/><path d="M18 14v34a6 6 0 0 0 6 6h16a6 6 0 0 0 6-6V14"/><path class="a" d="M18 30h28"/>'),
        knee: art('<path d="M24 6v22l-8 14v16"/><path d="M40 6v22l8 14v16"/><circle class="a" cx="32" cy="34" r="6"/>'),
        shoulder: art('<path d="M10 28c6-9 14-12 22-12s16 3 22 12"/><path d="M20 24v34M44 24v34"/><circle class="a" cx="32" cy="16" r="6"/>'),
        neck: art('<circle cx="32" cy="14" r="8"/><path d="M26 22v10h12V22"/><path d="M10 56c4-12 12-18 22-18s18 6 22 18"/>'),
        desk: art('<path d="M6 24h52"/><path d="M14 24v32M50 24v32"/><rect class="a" x="24" y="10" width="16" height="14" rx="2"/>'),
        blackboard: art('<rect x="6" y="8" width="52" height="32" rx="3"/><path d="M16 18h18M16 26h10"/><path d="M20 40l-4 14M44 40l4 14"/><path class="a" d="M36 26h12"/>'),
        homework: art('<rect x="10" y="8" width="32" height="48" rx="3"/><path d="M18 20h16M18 28h16M18 36h10"/><path class="a" d="M44 42l10-10 4 4-10 10-5 1z"/>'),
        belt: art('<rect x="4" y="26" width="56" height="12" rx="3"/><rect class="a" x="24" y="20" width="14" height="24" rx="3"/><path d="M31 26v12"/>'),
        pyjamas: art('<path d="M24 8h16l10 12-6 6v30H20V26l-6-6z"/><path d="M26 8c0 4 3 7 6 7s6-3 6-7"/><circle class="a" cx="32" cy="34" r="3"/>'),

        /* work */
        meeting: art('<rect x="8" y="30" width="48" height="9" rx="3"/><path d="M16 39v15M48 39v15"/><circle class="a" cx="22" cy="16" r="6"/><circle class="a" cx="42" cy="16" r="6"/><path d="M14 26c2-4 5-6 8-6M34 26c2-4 5-6 8-6"/>'),
        deadline: art('<rect x="6" y="14" width="34" height="34" rx="4"/><path d="M6 24h34M14 8v10M32 8v10"/><circle class="a" cx="46" cy="46" r="11"/><path class="a" d="M46 40v6l5 4"/>'),
        salary: art('<rect x="4" y="18" width="38" height="22" rx="3"/><circle cx="23" cy="29" r="5"/><circle class="a" cx="48" cy="42" r="12"/><path class="a" d="M48 36v12M44 39h7"/>'),
        contract: art('<path d="M14 6h24l12 12v40H14z"/><path d="M38 6v12h12"/><path d="M22 30h18M22 38h12"/><path class="a" d="M22 48c5-5 7 3 12 0"/>'),
        badge: art('<rect x="8" y="18" width="48" height="32" rx="4"/><circle class="a" cx="22" cy="30" r="7"/><path d="M34 26h16M34 36h16"/><path d="M32 18v-8"/>'),
        shift: art('<circle cx="30" cy="34" r="20"/><path d="M30 22v12l8 6"/><path class="a" d="M50 8v10M45 13h10"/>'),
        interview: art('<circle cx="18" cy="20" r="7"/><circle cx="46" cy="20" r="7"/><path d="M6 50c0-10 5-16 12-16s12 6 12 16"/><path d="M34 50c0-10 5-16 12-16s12 6 12 16"/>'),
        promotion: art('<path class="a" d="M6 58h16V44h16V30h16V16h4v42z"/><path d="M10 58h44"/><path d="M46 10h10v10"/>'),
        client: art('<circle cx="20" cy="18" r="8"/><path d="M4 54c0-11 7-18 16-18s16 7 16 18"/><path class="a" d="M40 28h18v20H40z"/><path class="a" d="M46 36h6"/>'),
        project: art('<path d="M4 16h18l4 6h34v30H4z"/><path class="a" d="M18 44V34M28 44V26M38 44v-8"/>'),
        task: art('<rect x="12" y="12" width="40" height="46" rx="4"/><rect x="24" y="6" width="16" height="10" rx="2"/><path class="a" d="M20 32l5 5 10-10"/><path d="M20 46h22"/>'),
        overtime: art('<circle cx="26" cy="36" r="18"/><path d="M26 26v10l7 5"/><path class="a" d="M50 8v12M44 14h12"/>'),
        hire: art('<circle cx="22" cy="18" r="8"/><path d="M4 52c0-11 7-18 18-18s18 7 18 18"/><path class="a" d="M52 20v16M44 28h16"/>'),

        /* travel */
        boarding: art('<rect x="4" y="20" width="56" height="24" rx="4"/><path d="M36 20v24" stroke-dasharray="4 5"/><path class="a" d="M12 32h14M16 26v12"/>'),
        visa: art('<rect x="10" y="6" width="44" height="52" rx="4"/><circle class="a" cx="32" cy="26" r="11"/><path d="M18 46h28M18 52h16"/>'),
        booking: art('<rect x="6" y="14" width="52" height="42" rx="4"/><path d="M6 26h52M20 8v12M44 8v12"/><path class="a" d="M20 40l7 7 14-14"/>'),
        luggage: art('<rect x="12" y="20" width="40" height="34" rx="4"/><path d="M24 20v-8h16v8"/><path d="M12 34h40"/><circle class="a" cx="20" cy="44" r="3"/>'),
        sightseeing: art('<path d="M4 52h56"/><path d="M18 52V28l14-14 14 14v24"/><path class="a" d="M26 52V36h12v16"/>'),
        trip: art('<path d="M4 18l18-8 20 8 18-8v36l-18 8-20-8-18 8z"/><path class="a" d="M22 10v36M42 18v36"/>'),
        checkin: art('<circle cx="32" cy="32" r="22"/><path class="a" d="M20 32l9 9 15-16"/>'),

        /* verbs */
        carry: art('<circle cx="18" cy="12" r="6"/><path d="M18 18v16l-6 18M18 34l6 18"/><rect class="a" x="34" y="22" width="20" height="16" rx="2"/><path d="M18 26h16"/>'),
        push: art('<rect class="a" x="34" y="16" width="24" height="32" rx="3"/><path d="M4 32h24"/><path d="M12 24l-8 8 8 8"/>'),
        pull: art('<path d="M60 18v28"/><path d="M44 32H12"/><path d="M20 24l-8 8 8 8"/><path class="a" d="M52 26h-8v12h8"/>'),
        throw: art('<circle cx="16" cy="14" r="6"/><path d="M16 20v16l-6 18M16 36l8 18"/><path d="M22 26l12-10"/><circle class="a" cx="46" cy="14" r="7"/>'),
        catch: art('<path d="M10 44c0-10 5-18 10-18s8 8 8 18"/><path d="M36 44c0-10 5-18 10-18s8 8 8 18"/><circle class="a" cx="32" cy="16" r="8"/>'),
        climb: art('<path d="M16 4v56M48 4v56"/><path d="M16 18h32M16 32h32M16 46h32"/><circle class="a" cx="32" cy="25" r="4"/>'),
        give: art('<path d="M4 36h14l10 6h12"/><rect class="a" x="34" y="18" width="22" height="20" rx="2"/><path d="M45 18v-4M39 14h12"/>'),
        take: art('<path d="M4 42h16l10-8"/><rect class="a" x="30" y="10" width="26" height="10" rx="2"/><rect x="30" y="24" width="26" height="10" rx="2"/>'),

        /* tools */
        drill: art('<rect x="6" y="24" width="22" height="14" rx="3"/><path d="M28 31h16"/><path class="a" d="M44 28l12 3-12 3z"/><path d="M14 38v12h12"/>'),
        screw: art('<path d="M22 6h20M32 6v26"/><path d="M24 14h16M24 22h16"/><path class="a" d="M32 32l-7 10h14z"/>'),
        nail: art('<path d="M20 12h24"/><path d="M32 12v32"/><path class="a" d="M32 44l-5 12h10z"/>'),
        wire: art('<path d="M12 44c9 0 9-20 20-20s11 20 20 20"/><circle class="a" cx="8" cy="44" r="4"/><path class="a" d="M52 44h8"/>'),
        plug: art('<rect x="18" y="22" width="28" height="22" rx="5"/><path d="M26 22V8M38 22V8"/><path class="a" d="M32 44v12"/>'),
        socket: art('<rect x="12" y="8" width="40" height="48" rx="5"/><circle class="a" cx="24" cy="28" r="3"/><circle class="a" cx="40" cy="28" r="3"/><path d="M22 42h20"/>'),
        tape: art('<circle cx="28" cy="34" r="18"/><path class="a" d="M28 24v10l8 5"/><path d="M46 34h14v10"/>')

    };

})();
