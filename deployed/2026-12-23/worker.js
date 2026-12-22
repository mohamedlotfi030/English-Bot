/* ==========================================================
   Consistency English — AI proxy (Cloudflare Worker)

   The page sends an OpenAI-style chat request here; the Worker
   answers with Workers AI first, then Gemini, then Groq, and
   falls back down the chain when one of them is out of quota.

   Two things guard the URL:
   1. X-EB-Key: the header the site sends. It is not a real
      secret (it ships inside the page's JavaScript), it only
      stops scripts that stumble onto this URL.
   2. A per-IP rate limit, counted in a Durable Object so every
      request for one address shares the same counter.
   =========================================================== */

const DEFAULT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

const DEFAULT_ORIGINS = [
    "https://mohamedlotfi030.github.io",
    "http://localhost:8000",
    "http://127.0.0.1:8000"
];

// Only these may be asked for by name from the page; anything else
// falls back to the configured default. All are on the free tier.
const ALLOWED_MODELS = [
    "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    "@cf/meta/llama-3.1-8b-instruct-fp8-fast",
    "@cf/google/gemma-3-12b-it",
    "@cf/mistralai/mistral-small-3.1-24b-instruct",
    "@cf/qwen/qwen2.5-coder-32b-instruct"
];

const GEMINI_MODEL = "gemini-3.1-flash-lite";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const TOTAL_BUDGET_MS = 4800;
const PROVIDER_BUDGET_MS = 2600;

// The header the site sends with every call.
const WORKER_KEY = "eb-9f3c2a71d84b4e60";

// One grammar check costs at most three requests (answer, repair,
// verify) and repeats are served from the page's own cache, so thirty
// a minute is about ten checks a minute from one address — well past
// what a person does, and a hard ceiling on a scripted burst. The
// daily number is the same idea stretched over a day.
const PER_MINUTE = 30;
const PER_DAY = 1000;
const MINUTE_MS = 60 * 1000;
const MAX_TRACKED_IPS = 5000;

// Provider id -> the day it ran out of quota. In memory only: a new
// instance simply tries every provider again.
const exhausted = new Map();

// Fallback counters, used only if the Durable Object binding is missing.
// Plain Worker memory is not shared between instances, so this is a best
// effort: the real counter lives in the RateLimiter object below.
const minuteHits = new Map();
const dayHits = new Map();

function todayKey() {
    return new Date().toISOString().slice(0, 10);
}

function isExhausted(id) {
    return exhausted.get(id) === todayKey();
}

function markExhausted(id) {
    exhausted.set(id, todayKey());
}

/* ---------- rate limit ---------- */

function memoryLimit(ip, now) {
    const day = todayKey();

    let daily = dayHits.get(ip);
    if (!daily || daily.day !== day) {
        daily = { day, count: 0 };
        dayHits.set(ip, daily);
    }
    if (daily.count >= PER_DAY) {
        return { retryAfter: 3600, reason: "daily" };
    }

    let minute = minuteHits.get(ip);
    if (!minute || now - minute.start >= MINUTE_MS) {
        minute = { start: now, count: 0 };
        minuteHits.set(ip, minute);
    }
    if (minute.count >= PER_MINUTE) {
        return {
            retryAfter: Math.max(1, Math.ceil((MINUTE_MS - (now - minute.start)) / 1000)),
            reason: "minute"
        };
    }

    daily.count += 1;
    minute.count += 1;

    if (minuteHits.size > MAX_TRACKED_IPS) {
        for (const [key, hit] of minuteHits) {
            if (now - hit.start >= MINUTE_MS) minuteHits.delete(key);
        }
    }
    if (dayHits.size > MAX_TRACKED_IPS) {
        for (const [key, hit] of dayHits) {
            if (hit.day !== day) dayHits.delete(key);
        }
    }
    return null;
}

function callerIp(request) {
    return request.headers.get("CF-Connecting-IP")
        || request.headers.get("X-Forwarded-For")
        || "unknown";
}

// Returns { allowed:false, retryAfter, reason } when this address has had
// its share, otherwise a note of which counter answered.
async function overLimit(request, env) {
    const ip = callerIp(request);

    if (env.RATE) {
        try {
            const id = env.RATE.idFromName(ip);
            const reply = await env.RATE.get(id).fetch("https://rate/check");
            const verdict = await reply.json();
            if (verdict && verdict.allowed === false) return verdict;
            return { allowed: true, source: "object:" + (verdict && verdict.minute) };
        }
        catch (error) {
            // the counter is down: let the request through rather than
            // take the grammar checker offline
            return { allowed: true, source: "object-error:" + String((error && error.message) || error).slice(0, 80) };
        }
    }

    const verdict = memoryLimit(ip, Date.now());
    if (verdict) return verdict;
    return { allowed: true, source: "memory" };
}

/* ---------- plumbing ---------- */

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
        // X-EB-Key has to be listed or the browser's preflight refuses it
        "Access-Control-Allow-Headers": "Content-Type, X-EB-Key",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin"
    };

    if (allow) headers["Access-Control-Allow-Origin"] = allow;
    headers["Access-Control-Expose-Headers"] = "X-AI-Provider, X-Rate";
    return headers;
}

function json(body, status, headers, extra) {
    return new Response(JSON.stringify(body), {
        status: status || 200,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            ...headers,
            ...(extra || {})
        }
    });
}

function withTimeout(promise, ms) {
    let timer;
    const timeout = new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error("provider timeout")), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function textFrom(value) {
    if (value === null || value === undefined) return "";
    if (typeof value === "string") return value;
    return JSON.stringify(value);
}

/* ---------- providers ---------- */

async function callWorkersAi(body, env, ms) {
    const asked = String(body.model || "");
    const model = ALLOWED_MODELS.indexOf(asked) > -1 ? asked : String(env.MODEL || DEFAULT_MODEL);

    const answer = await withTimeout(env.AI.run(model, {
        messages: body.messages,
        max_tokens: Math.min(Number(body.max_tokens) || 900, 1200),
        temperature: Number.isFinite(Number(body.temperature)) ? Number(body.temperature) : 0
    }), ms);

    // Workers AI hands back a parsed object when the model answers in
    // JSON. The page expects the OpenAI shape, where content is text.
    const content = textFrom(
        answer && (answer.response !== undefined
            ? answer.response
            : answer.result !== undefined
                ? answer.result
                : answer)
    );

    if (!content) throw new Error("empty answer");
    return { content, model };
}

async function callGemini(body, env, ms) {
    if (!env.GEMINI_KEY) throw new Error("no key");

    const system = body.messages
        .filter(message => message.role === "system")
        .map(message => message.content)
        .join("\n");
    const user = body.messages
        .filter(message => message.role !== "system")
        .map(message => message.content)
        .join("\n");

    const url = "https://generativelanguage.googleapis.com/v1beta/models/"
        + GEMINI_MODEL + ":generateContent";

    const response = await withTimeout(fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_KEY
        },
        body: JSON.stringify({
            systemInstruction: system ? { parts: [{ text: system }] } : undefined,
            contents: [{ role: "user", parts: [{ text: user }] }],
            generationConfig: { temperature: 0, maxOutputTokens: 1200 }
        })
    }), ms);

    if (response.status === 429) {
        const error = new Error("gemini quota");
        error.quota = true;
        throw error;
    }
    if (!response.ok) throw new Error("gemini HTTP " + response.status);

    const data = await response.json();
    const candidate = data && data.candidates && data.candidates[0];
    const parts = (candidate && candidate.content && candidate.content.parts) || [];
    const content = parts.map(part => part.text || "").join("").trim();

    if (!content) throw new Error("gemini empty");
    return { content, model: GEMINI_MODEL };
}

async function callGroq(body, env, ms) {
    if (!env.GROQ_KEY) throw new Error("no key");

    const response = await withTimeout(fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + env.GROQ_KEY
        },
        body: JSON.stringify({
            model: GROQ_MODEL,
            messages: body.messages,
            temperature: 0,
            max_tokens: Math.min(Number(body.max_tokens) || 900, 1200)
        })
    }), ms);

    if (response.status === 429) {
        const error = new Error("groq quota");
        error.quota = true;
        throw error;
    }
    if (!response.ok) throw new Error("groq HTTP " + response.status);

    const data = await response.json();
    const content = data
        && data.choices
        && data.choices[0]
        && data.choices[0].message
        && data.choices[0].message.content;

    if (!content) throw new Error("groq empty");
    return { content, model: GROQ_MODEL };
}

const CHAIN = [
    { id: "workers-ai", call: callWorkersAi },
    { id: "gemini", call: callGemini },
    { id: "groq", call: callGroq }
];

/* ---------- rate limiter object ---------- */

// One object per caller address, so a burst cannot be spread over several
// Worker instances and counted several times.
export class RateLimiter {

    constructor(state, env) {
        this.state = state;
        this.env = env;
        this.minute = { start: 0, count: 0 };
        this.day = { key: "", count: 0 };
    }

    async fetch() {
        const now = Date.now();
        const day = todayKey();

        if (this.day.key !== day) this.day = { key: day, count: 0 };
        if (now - this.minute.start >= MINUTE_MS) this.minute = { start: now, count: 0 };

        if (this.day.count >= PER_DAY) {
            return json({ allowed: false, retryAfter: 3600, reason: "daily" });
        }
        if (this.minute.count >= PER_MINUTE) {
            return json({
                allowed: false,
                retryAfter: Math.max(1, Math.ceil((MINUTE_MS - (now - this.minute.start)) / 1000)),
                reason: "minute"
            });
        }

        this.minute.count += 1;
        this.day.count += 1;
        return json({ allowed: true, minute: this.minute.count, day: this.day.count });
    }
}

/* ---------- request ---------- */

async function handle(request, env) {
    {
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

        // the header the site sends; anything else gets nothing
        const key = request.headers.get("X-EB-Key") || "";
        if (key !== WORKER_KEY) {
            return json({ error: "unauthorized" }, 401, headers);
        }

        const limited = await overLimit(request, env);
        headers["X-Rate"] = String(limited.source || "");
        if (limited.allowed === false) {
            return json(
                { error: "rate limited", reason: limited.reason },
                429,
                headers,
                { "Retry-After": String(limited.retryAfter) }
            );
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
        const total = messages.reduce(
            (sum, message) => sum + String((message && message.content) || "").length,
            0
        );
        if (total > 6000) {
            return json({ error: "too long" }, 413, headers);
        }

        const started = Date.now();
        const tried = [];
        let lastError = "no provider";

        for (const provider of CHAIN) {
            if (isExhausted(provider.id)) {
                tried.push(provider.id + ":exhausted");
                continue;
            }

            const left = TOTAL_BUDGET_MS - (Date.now() - started);
            if (left < 400) break;

            const budget = Math.min(PROVIDER_BUDGET_MS, left - 200);

            try {
                const answer = await provider.call(body, env, budget);
                return json({
                    choices: [{ message: { role: "assistant", content: answer.content } }],
                    provider: provider.id,
                    model: answer.model
                }, 200, headers, { "X-AI-Provider": provider.id });
            }
            catch (error) {
                lastError = provider.id + ": " + String((error && error.message) || error);
                tried.push(lastError);
                if (error && error.quota) markExhausted(provider.id);
            }
        }

        // the free daily allowance is used up everywhere: tell the page to
        // run on the local rules instead of retrying
        const quota = CHAIN.every(provider => isExhausted(provider.id));
        return json(
            { error: quota ? "quota" : "model failed", detail: lastError, tried },
            quota ? 429 : 502,
            headers
        );
    }
}

export default {
    async fetch(request, env) {
        try {
            return await handle(request, env);
        }
        catch (error) {
            // never answer a visitor with the platform's error page
            return json(
                { error: "worker error", detail: String((error && error.message) || error).slice(0, 200) },
                500,
                { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json; charset=utf-8" }
            );
        }
    }
};
