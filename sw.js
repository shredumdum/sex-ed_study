const CACHE_NAME = "ybh-offline-v4";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./self-discovery.html",
  "./body-health.html",
  "./intimacy-safety.html",
  "./family-marriage.html",
  "./queer-identity.html",
  "./research.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./images/favicon.png",
  "./images/icon-bloom.jpg",
  "./images/hero-home-sisters.jpg",
  "./images/hero-chai-talk.jpg",
  "./images/chapter-body-health.jpg",
  "./images/chapter-intimacy-lantern.svg",
  "./images/chapter-family-marriage.jpg",
  "./images/chapter-queer-bloom.jpg",
  "./images/chapter-research-india.jpg",
  "./images/stage-1-calm-space.jpg",
  "./images/stage-2-dimmer-switch.jpg",
  "./images/stage-3-gentle-paths.jpg",
  "./images/stage-4-quiet-peace.jpg",
  "./images/anatomy-friendly-map.svg",
  "./images/anatomy-indian-gallery.svg",
  "./images/anatomy-clitoral-size.svg",
  "./images/anatomy-clitoral-iceberg.svg",
  "./images/guide-start-like-this.svg",
  "./images/guide-gentle-motions.svg",
  "./images/guide-pressure-speed.svg",
  "./images/guide-arousal-curve.svg",
  "./images/diagram-cycle-wheel.svg",
  "./images/diagram-hymen-myths.svg",
  "./images/diagram-pelvic-floor.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
