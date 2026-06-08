const CACHE_NAME = "kjv-bible-v1";

// Cache all 66 book pages + static assets on install
const PRECACHE_URLS = [
  "/",
  "/Genesis", "/Exodus", "/Leviticus", "/Numbers", "/Deuteronomy",
  "/Joshua", "/Judges", "/Ruth", "/1_Samuel", "/2_Samuel",
  "/1_Kings", "/2_Kings", "/1_Chronicles", "/2_Chronicles",
  "/Ezra", "/Nehemiah", "/Esther", "/Job", "/Psalms", "/Proverbs",
  "/Ecclesiastes", "/Song_of_Solomon", "/Isaiah", "/Jeremiah",
  "/Lamentations", "/Ezekiel", "/Daniel", "/Hosea", "/Joel", "/Amos",
  "/Obadiah", "/Jonah", "/Micah", "/Nahum", "/Habakkuk", "/Zephaniah",
  "/Haggai", "/Zechariah", "/Malachi",
  "/Matthew", "/Mark", "/Luke", "/John", "/Acts", "/Romans",
  "/1_Corinthians", "/2_Corinthians", "/Galatians", "/Ephesians",
  "/Philippians", "/Colossians", "/1_Thessalonians", "/2_Thessalonians",
  "/1_Timothy", "/2_Timothy", "/Titus", "/Philemon", "/Hebrews",
  "/James", "/1_Peter", "/2_Peter", "/1_John", "/2_John", "/3_John",
  "/Jude", "/Revelation",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Cache pages best-effort — don't fail install if some miss
      return Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(url).catch(() => {
            /* ignore individual failures */
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first for navigation, cache-first for assets
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // Cache-first for static assets (fonts, images, json data)
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/data/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.endsWith(".json") ||
    url.pathname.endsWith(".png") ||
    url.pathname.endsWith(".ico")
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) => cached || fetch(request).then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          return res;
        })
      )
    );
    return;
  }

  // Network-first for HTML navigation — fall back to cache when offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request))
    );
  }
});
