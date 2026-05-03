// ==========================================
// Service Worker - Ainmisr
// دعم العمل بدون اتصال (Offline)
// ==========================================

const CACHE_NAME = 'ayn-masr-v1';
const ASSETS = [
  './',
  './index.html',
  './article.html',
  './category.html',
  './search.html',
  './login.html',
  './about.html',
  './contact.html',
  './404.html',
  './styles.css',
  './article.css',
  './pages.css',
  './auth.css',
  './common.js',
  './data.js',
  './script.js',
  './article.js',
  './category.js',
  './search.js',
  './manifest.json',
  './icon.svg'
];

// تثبيت Service Worker وتخزين الموارد
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

// تفعيل Service Worker وحذف الكاش القديم
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))
      );
    })
  );
  self.clients.claim();
});

// استراتيجية Cache First للموارد المحلية، Network First للـ API
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // للموارد المحلية: الكاش أولاً ثم الشبكة
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        return cached || fetch(event.request).then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        }).catch(() => {
          // عرض صفحة 404 المخزنة إذا فشل الاتصال
          if (event.request.mode === 'navigate') {
            return caches.match('./404.html');
          }
        });
      })
    );
  } else {
    // للموارد الخارجية (CDN): من الشبكة أولاً
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
  }
});

// الإشعارات الفورية للأخبار العاجلة
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Ainmisr - خبر عاجل';
  const options = {
    body: data.body || 'لديك خبر عاجل جديد',
    icon: './icon.svg',
    badge: './icon.svg',
    dir: 'rtl',
    lang: 'ar',
    tag: 'breaking-news',
    renotify: true,
    vibrate: [200, 100, 200]
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('./index.html'));
});
