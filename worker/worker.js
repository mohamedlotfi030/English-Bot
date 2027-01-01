/* ==========================================================
   Consistency English — AI proxy (Cloudflare Worker)

   The browser sends an OpenAI-style chat request here; this
   Worker calls Workers AI with the account's own binding.
   No API key is stored anywhere and nothing is exposed to the
   page except this Worker's URL.

   Deploy: see README-AR.md (الذكاء الاصطناعي).
========================================================== */

const DEFAULT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

const DEFAULT_ORIGINS = [

    "https://mohamedlotfi030.github.io",

    "http://localhost:8000",

    "http://127.0.0.1:8000"

];

function corsHeaders(request, env) {

    const origin = request.headers.get("Origin") || "";

    const allowed = String(env.ALLOWED_ORIGINS || "")

        .split(",")

        .map(item => item.trim())

        .filter(Boolean);

    const list = allowed.length ? allowed : DEFAULT_ORIGINS;

    const allow = !origin || list.indexOf(origin) > -1 ? (origin || "*") : "";

    const headers = {

        "Access-Control-Allow-Methods": "POST, OPTIONS",

        "Access-Control-Allow-Headers": "Content-Type",

        "Access-Control-Max-Age": "86400",

        "Vary": "Origin"

    };

    if (allow) headers["Access-Control-Allow-Origin"] = allow;

    return headers;

}

function json(body, status, headers) {

    return new Response(JSON.stringify(body), {

        status: status || 200,

        headers: { "Content-Type": "application/json; charset=utf-8", ...headers }

    });

}

/* ----------------------------------------------------------
   The chain
   Ordered by how well the model does at this one job: read a short
   English sentence, fix it, and explain the fix in Arabic. The first
   answer wins; the rest only fire when one errors or runs out of time,
   so a dead model never leaves the learner with a dead button.

   real  — does the job well enough to be the answer
   weak  — a fallback that still produces a usable correction
   last  — emergency only: slow, or weak at Arabic, or both
---------------------------------------------------------- */

const CHAIN = [

    { id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", tier: "real" },

    { id: "@cf/meta/llama-4-scout-17b-16e-instruct", tier: "real" },

    { id: "@cf/mistralai/mistral-small-3.1-24b-instruct", tier: "real" },

    { id: "@cf/google/gemma-3-12b-it", tier: "real" },

    { id: "@cf/meta/llama-3.1-8b-instruct-fp8-fast", tier: "weak" },

    { id: "@cf/meta/llama-3.1-8b-instruct", tier: "weak" },

    { id: "@cf/mistral/mistral-7b-instruct-v0.1", tier: "weak" },

    { id: "@cf/qwen/qwen1.5-14b-chat-awq", tier: "last" },

    { id: "@cf/meta/llama-3-8b-instruct", tier: "last" },

    { id: "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b", tier: "last" }

];

const CHAIN_IDS = CHAIN.map(item => item.id);

/* A model that has not answered in this long is treated as down. The
   whole chain has its own budget: the page gives up at about 30s. */
const PER_MODEL_MS = 8000;

const TOTAL_MS = 24000;

function withTimeout(promise, ms) {

    let timer = null;

    const timeout = new Promise((resolve, reject) => {

        timer = setTimeout(() => reject(new Error("timeout")), ms);

    });

    return Promise.race([promise, timeout]).finally(() => { if (timer) clearTimeout(timer); });

}

function textOf(answer) {

    const raw = typeof answer === "string"

        ? answer

        : (answer && (answer.response || answer.result || (answer.choices && answer.choices[0] && answer.choices[0].message && answer.choices[0].message.content))) || "";

    if (!raw) return "";

    /* Workers AI hands back a parsed object when the model answers in JSON.
       The page expects the OpenAI shape, where content is text. */
    return typeof raw === "string" ? raw : JSON.stringify(raw);

}

export default {

    async fetch(request, env) {

        const headers = corsHeaders(request, env);

        if (request.method === "OPTIONS") {

            return new Response(null, { status: 204, headers });

        }

        if (request.method !== "POST") {

            return json({ error: "POST only" }, 405, headers);

        }

        if (!headers["Access-Control-Allow-Origin"]) {

            return json({ error: "origin not allowed" }, 403, headers);

        }

        let body;

        try {

            body = await request.json();

        }

        catch (error) {

            return json({ error: "bad json" }, 400, headers);

        }

        const messages = Array.isArray(body && body.messages) ? body.messages : null;

        if (!messages || !messages.length) {

            return json({ error: "messages required" }, 400, headers);

        }

        // one short sentence at a time: refuse anything that looks like
        // someone using the Worker as a free general-purpose chat model
        const total = messages.reduce((sum, message) => sum + String((message && message.content) || "").length, 0);

        if (total > 6000) {

            return json({ error: "too long" }, 413, headers);

        }

        const payload = {

            messages,

            max_tokens: Math.min(Number(body.max_tokens) || 900, 1200),

            temperature: Number.isFinite(Number(body.temperature)) ? Number(body.temperature) : 0

        };

        /* The page may name a model. If it is in the chain, start there and
           keep the rest as fallbacks; anything else starts at the top. */
        const asked = String(body.model || "");

        const at = CHAIN_IDS.indexOf(asked);

        const order = at > -1 ? CHAIN.slice(at) : CHAIN;

        const started = Date.now();

        const tried = [];

        for (const item of order) {

            const left = TOTAL_MS - (Date.now() - started);

            if (left < 1200) break;

            try {

                const answer = await withTimeout(env.AI.run(item.id, payload), Math.min(PER_MODEL_MS, left));

                const content = textOf(answer);

                if (!content) { tried.push(item.id + ":empty"); continue; }

                return json({

                    choices: [{ message: { role: "assistant", content } }],

                    model: item.id,

                    tier: item.tier,

                    tried

                }, 200, headers);

            }

            catch (error) {

                const text = String((error && error.message) || error);

                /* the free daily allowance is used up account-wide: stop and
                   tell the page to run on the local rules */
                if (/neuron|quota|daily limit|exceeded/i.test(text)) {

                    return json({ error: "quota", tried: tried.concat(item.id + ":quota") }, 429, headers);

                }

                tried.push(item.id + ":" + (/timeout/.test(text) ? "timeout" : "error"));

            }

        }

        return json({ error: "model failed", detail: "every model in the chain failed", tried }, 502, headers);

    }

};

