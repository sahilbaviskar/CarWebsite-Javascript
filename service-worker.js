const CACHE_NAME = "travilia-v1";

// Files we want available offline
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",

  // CSS
  "/css/custom.css",

  // JS
  "/js/main.js",
  "/js/priceSlider.js",
  "/js/chatbot.js",

  // Images (add important ones only)
  "/assets/images/carImg.jpg",
  "/assets/images/mailbox.png",

  // Icons
  "/assets/icons/logo.svg",
  "/assets/icons/logo.svg"
];

// INSTALL
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching static assets");
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

// ACTIVATE (clean old caches)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
});

// FETCH (serve cache first, then network)
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
