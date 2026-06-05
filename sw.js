// Service Worker - ناقل الخضار PWA
// يتيح العمل بدون إنترنت وتسريع التطبيق

const CACHE_NAME = 'naqil-khudaar-v1';
const OFFLINE_URL = './index.html';

// الملفات التي سيتم تخزينها مؤقتاً
const ASSETS_TO_CACHE = [
  './index.html',
  './manifest.json',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png',
];

// تثبيت Service Worker وتخزين الملفات الأساسية
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] تخزين الملفات الأساسية');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => {
      return self.skipWaiting();
    })
  );
});

// تفعيل Service Worker وحذف الكاش القديم
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('[SW] حذف كاش قديم:', name);
            return caches.delete(name);
          })
      );
    }).then(() => {
      console.log('[SW] Service Worker مفعّل');
      return self.clients.claim();
    })
  );
});

// استراتيجية: Cache First ثم Network للملفات الأساسية
self.addEventListener('fetch', event => {
  // تجاهل طلبات خارج النطاق
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // تجاهل طلبات chrome-extension
  if (event.request.url.includes('chrome-extension')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        // إرجاع من الكاش وتحديث في الخلفية
        const networkFetch = fetch(event.request).then(networkResponse => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        }).catch(() => {});
        
        return cachedResponse;
      }

      // إذا لم يكن في الكاش، اجلبه من الشبكة
      return fetch(event.request).then(networkResponse => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }

        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseClone);
        });

        return networkResponse;
      }).catch(() => {
        // في حالة عدم الاتصال، إرجاع الصفحة الرئيسية
        if (event.request.destination === 'document') {
          return caches.match(OFFLINE_URL);
        }
      });
    })
  );
});
