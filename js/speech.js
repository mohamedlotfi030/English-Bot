/* ==========================================================
   English-Bot
   speech.js
   Pronunciation for the Grammar and Vocabulary tabs.

   Two ways to hear a word or a sentence:
     1. a recorded MP3 from the dictionary API (when available)
     2. the browser's built-in speech voices (en-US / en-GB)
   Both are free and need no key. If a device has no voice for
   a language the app says so instead of failing silently.
========================================================== */

"use strict";

const Speech = (() => {

    function tr(key) {

        return (typeof I18N !== "undefined") ? I18N.t(key) : key;

    }

    const VOICES = {

        us: "en-US",

        uk: "en-GB"

    };

    let voices = [];

    let audioPlayer = null;

    let activeButton = null;

    // Goes up on every stop, so a late event from the previous word or clip
    // cannot switch off, or talk over, the one that is playing now.
    let turn = 0;

    /* ======================================================
       Voices
    ====================================================== */

    function refreshVoices() {

        if (!("speechSynthesis" in window)) return;

        voices = window.speechSynthesis.getVoices() || [];

    }

    if ("speechSynthesis" in window) {

        refreshVoices();

        window.speechSynthesis.onvoiceschanged = refreshVoices;

    }

    function voiceFor(lang) {

        if (!voices.length) refreshVoices();

        if (!voices.length) return null;

        const exact = voices.find(v => v.lang && v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());

        if (exact) return exact;

        const language = lang.split("-")[0].toLowerCase();

        return voices.find(v => v.lang && v.lang.toLowerCase().indexOf(language) === 0) || null;

    }

    function hasVoice(lang) {

        return !!voiceFor(lang);

    }

    function supportsSpeech() {

        return "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";

    }

    /* ======================================================
       Speak
    ====================================================== */

    function stop() {

        turn += 1;

        if (supportsSpeech()) window.speechSynthesis.cancel();

        if (audioPlayer) {

            audioPlayer.pause();

            audioPlayer.currentTime = 0;

        }

        setActive(null);

    }

    function setActive(button) {

        if (activeButton && activeButton !== button) {

            activeButton.classList.remove("playing");

        }

        activeButton = button || null;

        if (activeButton) activeButton.classList.add("playing");

    }

    function speakText(text, lang, options) {

        const settings = (typeof loadSettings === "function") ? loadSettings() : {};

        const rate = (options && options.rate) || settings.speechRate || 1;

        const button = options && options.button;

        const value = String(text || "").trim();

        if (!value) return false;

        if (!supportsSpeech()) {

            if (typeof showToast === "function") {

                showToast(tr("common.no_speech"), "warning");

            }

            return false;

        }

        stop();

        const mine = turn;

        setActive(button || null);

        const voice = voiceFor(lang);

        const chunks = value.length > 220

            ? value.match(/[^.!?]{1,220}(?:[.!?]+|(?=\s)|$)/g) || [value]

            : [value];

        chunks.forEach((chunk, index) => {

            const utterance = new SpeechSynthesisUtterance(chunk.trim());

            utterance.lang = lang;

            utterance.rate = rate;

            utterance.pitch = 1;

            utterance.volume = 1;

            if (voice) {

                try {

                    utterance.voice = voice;

                }

                catch (error) {

                    /* a device can expose a voice the speech engine refuses;

                       the language below still picks a usable one */

                }

            }

            if (index === chunks.length - 1) {

                utterance.onend = () => { if (mine === turn) setActive(null); };

                utterance.onerror = () => { if (mine === turn) setActive(null); };

            }

            window.speechSynthesis.speak(utterance);

        });

        return true;

    }

    /**
     * Say a word or sentence with an American or British accent.
     * @param {string} text
     * @param {"us"|"uk"} accent
     * @param {HTMLElement} [button]
     */

    function say(text, accent, button) {

        const lang = VOICES[accent] || VOICES.us;

        const spoken = speakText(text, lang, { button });

        if (!spoken) return false;

        if (voices.length && !voices.some(v => v.lang && v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase()) && typeof showToast === "function") {

            showToast(

                accent === "uk" ? tr("common.no_voice_uk") : tr("common.no_voice_us"),

                "warning"

            );

        }

        return true;
    }

    /**
     * Play a recorded MP3, then fall back to a speech voice.
     * @param {string} url
     * @param {string} fallbackText
     * @param {"us"|"uk"} accent
     * @param {HTMLElement} [button]
     */

    function playOrSay(url, fallbackText, accent, button, options) {

        if (!url) return say(fallbackText, accent, button);

        stop();

        const mine = turn;

        setActive(button || null);

        if (!audioPlayer) audioPlayer = new Audio();

        const player = audioPlayer;

        // One fallback only: a failed clip must not fire twice.
        let handled = false;

        const fallback = () => {

            if (handled || mine !== turn) return;

            handled = true;

            setActive(null);

            say(fallbackText, accent, button);

            if (options && typeof options.onFallback === "function") options.onFallback();
        };

        player.onerror = fallback;

        player.onended = () => { if (mine === turn) setActive(null); };

        player.src = url;

        const promise = player.play();

        if (promise && typeof promise.catch === "function") {

            promise.catch(fallback);

        }

        return true;

    }


    /**
     * Say several short lines one after another, as a short exchange.
     * The pitch changes between lines so two speakers can be told
     * apart without naming them.
     * @param {string[]} lines
     * @param {string} lang
     * @param {Object} [options]
     */
    function speakLines(lines, lang, options) {

        const list = (lines || []).map(line => String(line || "").trim()).filter(Boolean);

        if (!list.length) return false;

        if (!supportsSpeech()) {

            if (typeof showToast === "function") showToast(tr("common.no_speech"), "warning");

            return false;
        }

        stop();

        const mine = turn;

        setActive((options && options.button) || null);

        const settings = (typeof loadSettings === "function") ? loadSettings() : {};

        const rate = (options && options.rate) || settings.speechRate || 1;

        const voice = voiceFor(lang);

        list.forEach((line, index) => {

            const utterance = new SpeechSynthesisUtterance(line);

            utterance.lang = lang;

            utterance.rate = rate;

            utterance.pitch = index % 2 === 0 ? 0.95 : 1.25;

            utterance.volume = 1;

            if (voice) {

                try {

                    utterance.voice = voice;

                }

                catch (error) {

                    /* the language still picks a usable voice */

                }
            }

            if (index === list.length - 1) {

                utterance.onend = () => { if (mine === turn) setActive(null); };

                utterance.onerror = () => { if (mine === turn) setActive(null); };
            }

            window.speechSynthesis.speak(utterance);
        });

        return true;
    }

    /* ======================================================
       Public API
    ====================================================== */

    return {

        say,

        speakText,

        speakLines,

        stop,

        playOrSay,

        supportsSpeech,

        hasVoice,

        voiceFor,

        getVoices() {

            refreshVoices();

            return voices.slice();

        }

    };

})();

/* ==========================================================
   Backwards compatible helpers (older files call these)
========================================================== */

function speak(text, lang, rate) {

    return Speech.speakText

        ? Speech.speakText(text, lang || "en-US", { rate: rate || 1 })

        : false;

}

function speakWord(text, lang) {

    return Speech.say(text, (lang || "en-US").toLowerCase() === "en-gb" ? "uk" : "us");

}

function stopSpeaking() {

    Speech.stop();

}

/* ==========================================================
   End of speech.js
========================================================== */
