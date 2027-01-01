// 长沙冬日行记 v24 · 轻量同源离线缓存 Service Worker
const CACHE_NAME = "changsha-trip-2027-v24";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles/main.css?v=24",
  "./js/app.js?v=24",
  "./js/trip-data.js?v=24",
  "./js/cartoon-map.js?v=24",
  "./js/ics.js?v=24",
  "./assets/hero-changsha.jpg",
  "./assets/apple-touch-icon.png?v=24",
  "./changsha-2027-alarms.ics"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // 只处理同源请求，绝不拦截高德等外部域名
  if (url.origin !== self.location.origin) return;
  // 跳过 Service Worker 自身，确保后续版本更新即时生效
  if (url.pathname.endsWith("/sw.js")) return;

  const scopePath = new URL(self.registration.scope).pathname;
  const indexUrl = new URL("./index.html", self.registration.scope).href;
  const rootUrl = new URL("./", self.registration.scope).href;

  const isNavigation =
    request.mode === "navigate" ||
    request.destination === "document" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html");

  if (isNavigation) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === "basic") {
            const isRootIndex = url.pathname === scopePath || url.pathname === `${scopePath}index.html`;
            if (isRootIndex) {
              const copyIndex = response.clone();
              const copyRoot = response.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(indexUrl, copyIndex).catch(() => {});
                cache.put(rootUrl, copyRoot).catch(() => {});
              });
            }
          }
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(request)) ||
            (await cache.match(indexUrl)) ||
            (await cache.match(rootUrl)) ||
            new Response("当前离线且暂无本地缓存，请联网刷新一次。", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            })
          );
        })
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) return cached;

      try {
        const response = await fetch(request);
        if (response && response.ok && response.type === "basic") {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch {
        const fallback = await cache.match(request, { ignoreSearch: true });
        if (fallback) return fallback;
        return new Response("", { status: 504 });
      }
    })
  );
});
