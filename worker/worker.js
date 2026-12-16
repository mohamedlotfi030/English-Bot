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

        // Only these may be asked for by name from the page; anything else
        // falls back to the configured default. All are on the free tier.
        const ALLOWED_MODELS = [

            "@cf/meta/llama-3.3-70b-instruct-fp8-fast",

            "@cf/meta/llama-3.1-8b-instruct-fp8-fast",

            "@cf/google/gemma-3-12b-it",

            "@cf/mistralai/mistral-small-3.1-24b-instruct",

            "@cf/qwen/qwen2.5-coder-32b-instruct"

        ];

        const asked = String(body.model || "");

        const model = ALLOWED_MODELS.indexOf(asked) > -1 ? asked : String(env.MODEL || DEFAULT_MODEL);

        try {

            const answer = await env.AI.run(model, {

                messages,

                max_tokens: Math.min(Number(body.max_tokens) || 900, 1200),

                temperature: Number.isFinite(Number(body.temperature)) ? Number(body.temperature) : 0

            });

            let content = typeof answer === "string"

                ? answer

                : (answer && (answer.response || answer.result || (answer.choices && answer.choices[0] && answer.choices[0].message && answer.choices[0].message.content))) || "";

            // Workers AI hands back a parsed object when the model answers in
            // JSON. The page expects the OpenAI shape, where content is text.
            if (content && typeof content !== "string") {

                content = JSON.stringify(content);

            }

            if (!content) {

                return json({ error: "empty answer" }, 502, headers);

            }

            return json({

                choices: [{ message: { role: "assistant", content } }],

                model

            }, 200, headers);

        }

        catch (error) {

            const text = String((error && error.message) || error);

            // the free daily allowance is used up: tell the page to run on
            // the local rules instead of retrying
            if (/neuron|daily|quota|limit/i.test(text)) {

                return json({ error: "quota" }, 429, headers);

            }

            return json({ error: "model failed", detail: text }, 502, headers);

        }

    }

};
