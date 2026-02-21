const cacheName = 'electric-tech-v1';
const assets = [
  '/',
  '/index.html',
  '/calc.html',
  '/gallery.html',
  '/quote.html',
  '/contact.html',
  'https://cdn.tailwindcss.com'
];

// تثبيت التطبيق وتخزين الملفات
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      cache.addAll(assets);
    })
  );
});

// تشغيل التطبيق في حالة الأوفلاين
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});