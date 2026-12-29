/* Consistency English — service worker
 *
 * The app is a single static page under /English-Bot/, so the worker
 * only has to do two things well:
 *   1. keep the shell (html, css, js, icons) on the device so the app
 *      opens without a connection, and
 *   2. never serve an old shell after a new version is deployed: the
 *      code files go to the network first and only fall back to the
 *      cached copy when there is no connection.
 *
 * Rule for updates: the cache name carries the version. A new deploy
 * means a new cache, the old ones are deleted on activate, and the
 * page asks the browser to check for a new worker on every open.
 * Assets are served from the cache first and refreshed in the
 * background, so the next open already has the new file; navigation
 * goes to the network first and falls back to the cached shell only
 * when the network is gone.
 */

const VERSION = "9.9.61";
const CACHE = "consistency-english-" + VERSION;

/* Every file the app needs to start. Querystrings are added by the
   page (?v=...), so lookups below ignore the search string. */
const CORE = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./css/style.css",
    "./css/bundle.css",
    "./css/responsive.css",
    "./css/themes.css",
    "./css/rtl.css",
    "./css/placement-focus.css",
    "./css/home.css",
    "./css/phonetics.css",
    "./app.bundle.js",
    "./js/utils.js",
    "./js/i18n.js",
    "./js/storage.js",
    "./js/activity.js",
    "./js/daily-quiz.js",
    "./js/level-sync.js",
    "./js/speech.js",
    "./js/api.js",
    "./js/local-grammar.js",
    "./js/ai-grammar.js",
    "./js/checker.js",
    "./js/dictionary.js",
    "./js/vocab-data.js",
    "./js/vocab.js",
    "./js/daily.js",
    "./js/quiz.js",
    "./js/placement-data.js",
    "./js/placement-focus.js",
    "./js/placement.js",
    "./js/contact.js",
    "./css/gate.css",
    "./js/gate.js",
    "./js/config.js",
    "./js/auth.js",
    "./js/sessions.js",
    "./companion.css",
    "./companion-en.js",
    "./audio-manifest-en.js",
    "./companion.js",
    "./shop.html",
    "./css/shop-page.css",
    "./js/shop-page.js",
    "./js/level-report.js",
    "./js/ui.js",
    "./js/phonetics.js",
    "./phonetics.html",
    "./js/typing.js",
    "./css/typing.css",
    "./typing.html",
    "./js/app.js",
    "./assets/ASI-logo.svg",
    "./assets/ASI-logo-light.svg",
    "./assets/favicon.svg",
    "./assets/favicon-32.png",
    "./assets/favicon-192.png",
    "./assets/icon-512.png",
    "./assets/apple-touch-icon.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache => {
            // addAll fails the whole install if one file is missing,
            // so each file is added on its own and a miss is ignored.
            return Promise.all(CORE.map(url => cache.add(new Request(url, { cache: "reload" })).catch(() => null)));
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(key => key !== CACHE).map(key => caches.delete(key))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener("message", event => {
    if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
    const request = event.request;

    if (request.method !== "GET") return;

    const url = new URL(request.url);

    // Fonts, Font Awesome and the analytics tag stay on the network.
    if (url.origin !== self.location.origin) return;

    if (request.mode === "navigate") {
        // Only the app shell is kept as the offline copy. Saving every
        // navigation would let a visit to privacy.html or cookies.html
        // overwrite it, so the app would open on that page offline.
        const isShell = /\/$/.test(url.pathname) || /\/index\.html$/.test(url.pathname);

        event.respondWith(
            fetch(request)
                .then(response => {
                    if (isShell) {
                        const copy = response.clone();
                        caches.open(CACHE).then(cache => cache.put("./index.html", copy)).catch(() => null);
                    }
                    return response;
                })
                .catch(() => caches.match("./index.html", { ignoreSearch: true }).then(hit => hit || caches.match("./", { ignoreSearch: true })))
        );
        return;
    }

    const isImage = /\.(png|jpe?g|webp|gif|svg|ico)$/i.test(url.pathname);

    // Pictures change only with a version bump, so they come from the
    // cache first. Everything else — html, css, js, the manifest — goes
    // to the network first, so a new deploy is visible on the very next
    // visit instead of the one after it; the cached copy is only used
    // when the network is gone.
    if (isImage) {

        event.respondWith(
            caches.match(request, { ignoreSearch: true }).then(hit => {
                const fresh = fetch(request).then(response => {
                    if (response && response.ok && response.type === "basic") {
                        const copy = response.clone();
                        caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => null);
                    }
                    return response;
                }).catch(() => hit);

                return hit || fresh;
            })
        );

        return;
    }

    event.respondWith(
        fetch(request).then(response => {
            if (response && response.ok && response.type === "basic") {
                const copy = response.clone();
                caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => null);
            }
            return response;
        }).catch(() => caches.match(request, { ignoreSearch: true }))
    );
});
