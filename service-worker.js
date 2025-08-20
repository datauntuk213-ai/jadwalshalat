    const CACHE_NAME = 'shalat-app-v1';
    const urlsToCache = [
      './', // Cache the root (index.html)
      './index.html',
      './manifest.json',
      'https://cdn.tailwindcss.com', // Cache Tailwind CSS CDN
      'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css', // Cache Font Awesome
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap' // Cache Google Fonts stylesheet
      // Tambahkan path ke ikon Anda di sini, misalnya:
      // '/icons/icon-192x192.png',
      // '/icons/icon-512x512.png'
    ];

    // Event: Install - Menginstal service worker dan meng-cache aset dasar
    self.addEventListener('install', (event) => {
      event.waitUntil(
        caches.open(CACHE_NAME)
          .then((cache) => {
            console.log('Opened cache');
            return cache.addAll(urlsToCache);
          })
      );
    });

    // Event: Fetch - Mencegat permintaan jaringan
    self.addEventListener('fetch', (event) => {
      event.respondWith(
        caches.match(event.request)
          .then((response) => {
            // Jika ada di cache, gunakan dari cache
            if (response) {
              return response;
            }
            // Jika tidak ada di cache, ambil dari jaringan
            return fetch(event.request);
          })
      );
    });

    // Event: Activate - Membersihkan cache lama
    self.addEventListener('activate', (event) => {
      const cacheWhitelist = [CACHE_NAME];
      event.waitUntil(
        caches.keys().then((cacheNames) => {
          return Promise.all(
            cacheNames.map((cacheName) => {
              if (cacheWhitelist.indexOf(cacheName) === -1) {
                return caches.delete(cacheName); // Hapus cache yang tidak ada dalam whitelist
              }
            })
          );
        })
      );
    });
    