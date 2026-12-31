// LocalOffice Service Worker — Bulletproof Offline-First PWA Engine (v2.5.0)
// Pre-caches all 22 local app-shell files (including assets/Sahil.png) + all 5 CDN libraries.
// Cleanup is strictly scoped to "localoffice-" caches so other GitHub Pages repos are untouched.

const CACHE_VERSION = "localoffice-v2.5.0";
const APP_SHELL_CACHE = `${CACHE_VERSION}-shell`;
const CDN_CACHE = `${CACHE_VERSION}-cdn`;

const APP_SHELL_URLS = [
  "./",
  "./index.html",
  "./developer.html",
  "./assets/Sahil.png",
  "./manifest.json",
  "./shared/styles.css",
  "./shared/utils.js",
  "./shared/tools-registry.js",
  "./tools/pdf-to-pptx.html",
  "./tools/pdf-compressor.html",
  "./tools/images-to-pptx.html",
  "./tools/pdf-organiser.html",
  "./tools/pdf-to-images.html",
  "./tools/redact.html",
  "./tools/pdf-watermark.html",
  "./tools/pdf-memo.html",
  "./tools/id-card-merger.html",
  "./tools/passport-photo.html",
  "./tools/signature-stamper.html",
  "./tools/image-converter.html",
  "./tools/doc-scanner.html",
  "./tools/office-calc.html"
];

const CDN_PRECACHE_URLS = [
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",
  "https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js",
  "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"
];

const CACHEABLE_CDN_HOSTS = [
  "cdnjs.cloudflare.com",
  "cdn.jsdelivr.net",
  "unpkg.com"
];

const NETWORK_TIMEOUT_MS = 3500;

async function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function cacheAllAppShell() {
  const cache = await caches.open(APP_SHELL_CACHE);
  await Promise.allSettled(
    APP_SHELL_URLS.map(async (url) => {
      try {
        const res = await fetch(url, { cache: "no-cache" });
        if (res && res.ok) {
          await cache.put(url, res);
        }
      } catch (_) {}
    })
  );
}

async function cacheAllCdnLibs() {
  const cache = await caches.open(CDN_CACHE);
  await Promise.allSettled(
    CDN_PRECACHE_URLS.map(async (url) => {
      try {
        const existing = await cache.match(url, { ignoreVary: true });
        if (existing && existing.ok) return;
        const corsReq = new Request(url, { mode: "cors", credentials: "omit", cache: "reload" });
        const res = await fetch(corsReq);
        if (res && res.ok) {
          await cache.put(url, res);
        }
      } catch (_) {}
    })
  );
}

async function getOfflineStatus() {
  const shellCache = await caches.open(APP_SHELL_CACHE);
  const cdnCache = await caches.open(CDN_CACHE);

  let cachedShell = 0;
  for (const url of APP_SHELL_URLS) {
    if (await shellCache.match(url, { ignoreSearch: true })) cachedShell++;
  }

  let cachedCdn = 0;
  for (const url of CDN_PRECACHE_URLS) {
    const match = await cdnCache.match(url, { ignoreVary: true });
    if (match && (match.ok || match.type === "opaque")) cachedCdn++;
  }

  return {
    version: CACHE_VERSION,
    cachedShell,
    totalShell: APP_SHELL_URLS.length,
    cachedCdn,
    totalCdn: CDN_PRECACHE_URLS.length
  };
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      await Promise.all([cacheAllAppShell(), cacheAllCdnLibs()]);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("localoffice-") && !key.startsWith(CACHE_VERSION))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  const msg = event.data;
  if (!msg || !msg.type) return;

  if (msg.type === "GET_OFFLINE_STATUS") {
    event.waitUntil(
      (async () => {
        const status = await getOfflineStatus();
        if (event.ports && event.ports[0]) event.ports[0].postMessage(status);
      })()
    );
  } else if (msg.type === "WARM_OFFLINE_CACHE") {
    event.waitUntil(
      (async () => {
        await Promise.all([cacheAllAppShell(), cacheAllCdnLibs()]);
        const status = await getOfflineStatus();
        if (event.ports && event.ports[0]) event.ports[0].postMessage(status);
      })()
    );
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isTrustedCdn = CACHEABLE_CDN_HOSTS.includes(url.hostname);

  if (!isSameOrigin && !isTrustedCdn) return;

  if (isTrustedCdn) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CDN_CACHE);
        const cached = await cache.match(request.url, { ignoreVary: true });
        if (cached) return cached;

        try {
          const corsRes = await fetch(new Request(request.url, { mode: "cors", credentials: "omit" }));
          if (corsRes && corsRes.ok) {
            await cache.put(request.url, corsRes.clone());
            return corsRes;
          }
        } catch (_) {}

        const fallbackRes = await fetch(request);
        if (fallbackRes && (fallbackRes.ok || fallbackRes.type === "opaque")) {
          await cache.put(request.url, fallbackRes.clone());
        }
        return fallbackRes;
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(APP_SHELL_CACHE);
      try {
        const networkRes = await fetchWithTimeout(request, NETWORK_TIMEOUT_MS);
        if (networkRes && networkRes.ok) {
          cache.put(request, networkRes.clone());
        }
        return networkRes;
      } catch (_) {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;

        if (request.mode === "navigate") {
          const fallback = await cache.match("./index.html", { ignoreSearch: true });
          if (fallback) return fallback;
        }
        return new Response("Offline: this resource has not been cached yet.", {
          status: 503,
          statusText: "Service Unavailable",
          headers: { "Content-Type": "text/plain" }
        });
      }
    })()
  );
});
