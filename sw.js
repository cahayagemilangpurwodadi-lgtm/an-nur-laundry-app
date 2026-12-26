const CACHE_NAME = "an-nur-laundry-shell-v38.3";
// Nama dan ikon pilihan Owner untuk web yang dipasang di layar utama. Diisi oleh index.html, tidak ikut terhapus saat versi berganti.
const IDENTITY_CACHE = "annur-identitas";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png"
];
// Pustaka, huruf, dan gambar. Kalau salah satunya belum ikut diunggah, aplikasinya tetap terpasang dan berkas itu diambil saat dibutuhkan.
const EXTRAS = [
  "./lib-supabase.js",
  "./lib-chart.js",
  "./lib-jspdf.js",
  "./lib-jsbarcode.js",
  "./lib-autotable.js",
  "./huruf-jakarta.woff2",
  ...["ruang", "masuk", "timbang", "stok", "beres", "mesin", "timbang2", "pelanggan", "uang", "laporan", "tarif", "staf", "toko", "brankas"].map(name => `./gambar-${name}.webp`)
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL).then(() => Promise.all(EXTRAS.map(file => cache.add(file).catch(() => {})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME && key !== IDENTITY_CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Do not cache Supabase/API/auth/database requests: always use the network.
  if (url.origin !== self.location.origin || request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        // Halaman galat (404/500) tidak boleh menggantikan salinan aplikasi yang baik.
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
        }
        return response;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request, { cacheName: IDENTITY_CACHE }).then(own => own || caches.match(request)).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
