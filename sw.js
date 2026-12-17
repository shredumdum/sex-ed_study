const CACHE_NAME = "ybh-offline-v23";
const CORE_ASSETS = [
  "./styles.css?v=21",
  "./app.js?v=21",
  "./manifest.json",
  "./hindi-guide.html",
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
  "./images/anatomy-male-friendly.svg",
  "./images/anatomy-male-gallery.svg",
  "./images/guide-sex-timeline.svg",
  "./images/guide-types-of-sex.svg",
  "./images/guide-beginner-positions.svg",
  "./images/guide-common-mistakes.svg",
  "./images/guide-condom-steps.svg",
  "./images/anatomy-breast-gallery.svg",
  "./images/guide-breast-check.svg",
  "./images/guide-sex-toys.svg",
  "./images/guide-pregnancy-scare.svg",
  "./images/guide-trimming-shaving.svg",
  "./images/guide-puberty-timeline.svg",
  "./images/guide-india-data-gaps.svg",
  "./images/diagram-pelvic-floor.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const isImage = event.request.url.includes("/images/");

  // Network-first for HTML, CSS & JS so updates appear immediately on Vercel
  if (event.request.mode === "navigate" || !isImage) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic" && !res.redirected) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-first for static images (fast on Indian 4G)
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached && !cached.redirected) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === "basic" && !res.redirected) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      });
    })
  );
});
