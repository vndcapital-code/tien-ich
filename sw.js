// Tự tạo bởi may-tinh-bi-mat/tools/make_shells.py – đừng sửa tay
// Cho app chạy không cần mạng. Đổi VERSION mỗi lần cập nhật để máy khách tự nhận bản mới.
const VERSION = 'ti-v1.9.6';
const FILES = [
  'ghi-chu/iphone/index.html',
  'ghi-chu/iphone/manifest.webmanifest',
  'ghi-chu/samsung/index.html',
  'ghi-chu/samsung/manifest.webmanifest',
  'ghi-chu/oppo/index.html',
  'ghi-chu/oppo/manifest.webmanifest',
  'ghi-chu/xiaomi/index.html',
  'ghi-chu/xiaomi/manifest.webmanifest',
  'nhac-nho/iphone/index.html',
  'nhac-nho/iphone/manifest.webmanifest',
  'nhac-nho/samsung/index.html',
  'nhac-nho/samsung/manifest.webmanifest',
  'nhac-nho/oppo/index.html',
  'nhac-nho/oppo/manifest.webmanifest',
  'nhac-nho/xiaomi/index.html',
  'nhac-nho/xiaomi/manifest.webmanifest',
  '../may-tinh-bi-mat/./',
  '../may-tinh-bi-mat/index.html',
  '../may-tinh-bi-mat/style.css',
  '../may-tinh-bi-mat/manifest.webmanifest',
  '../may-tinh-bi-mat/js/app.js',
  '../may-tinh-bi-mat/js/apps.js',
  '../may-tinh-bi-mat/js/icons.js',
  '../may-tinh-bi-mat/js/calc.js',
  '../may-tinh-bi-mat/js/totp.js',
  '../may-tinh-bi-mat/js/vaultcrypto.js',
  '../may-tinh-bi-mat/js/jsQR.js',
  '../may-tinh-bi-mat/js/qrcode.js',
  '../may-tinh-bi-mat/icons/icon-192.png',
  '../may-tinh-bi-mat/icons/icon-512.png',
  '../may-tinh-bi-mat/icons/apple-touch-icon.png',
  '../may-tinh-bi-mat/icons/icon-maskable-512.png',
  '../may-tinh-bi-mat/fonts/bvp-latin-400.woff2',
  '../may-tinh-bi-mat/fonts/bvp-latin-500.woff2',
  '../may-tinh-bi-mat/fonts/bvp-latin-600.woff2',
  '../may-tinh-bi-mat/fonts/bvp-vietnamese-400.woff2',
  '../may-tinh-bi-mat/fonts/bvp-vietnamese-500.woff2',
  '../may-tinh-bi-mat/fonts/bvp-vietnamese-600.woff2',
  '../may-tinh-bi-mat/icons/shell/notes-iphone-192.png',
  '../may-tinh-bi-mat/icons/shell/notes-iphone-180.png',
  '../may-tinh-bi-mat/icons/shell/notes-samsung-192.png',
  '../may-tinh-bi-mat/icons/shell/notes-samsung-180.png',
  '../may-tinh-bi-mat/icons/shell/notes-oppo-192.png',
  '../may-tinh-bi-mat/icons/shell/notes-oppo-180.png',
  '../may-tinh-bi-mat/icons/shell/notes-xiaomi-192.png',
  '../may-tinh-bi-mat/icons/shell/notes-xiaomi-180.png',
  '../may-tinh-bi-mat/icons/shell/remind-iphone-192.png',
  '../may-tinh-bi-mat/icons/shell/remind-iphone-180.png',
  '../may-tinh-bi-mat/icons/shell/remind-samsung-192.png',
  '../may-tinh-bi-mat/icons/shell/remind-samsung-180.png',
  '../may-tinh-bi-mat/icons/shell/remind-oppo-192.png',
  '../may-tinh-bi-mat/icons/shell/remind-oppo-180.png',
  '../may-tinh-bi-mat/icons/shell/remind-xiaomi-192.png',
  '../may-tinh-bi-mat/icons/shell/remind-xiaomi-180.png',
  '../may-tinh-bi-mat/js/shells.js'
];

self.addEventListener('install', e => {
  // cache: 'reload' → luôn tải file mới từ máy chủ, không lấy bản cũ trong bộ nhớ đệm trình duyệt
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Có mạng: lấy bản mới nhất rồi lưu lại. Mất mạng: dùng bản đã lưu.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // Hỏi lại máy chủ mỗi lần (không dùng bản cũ trong bộ nhớ đệm) → không bị lẫn file cũ với file mới
    fetch(e.request.mode === 'navigate' ? e.request : new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }))
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('../may-tinh-bi-mat/index.html')))
  );
});

// Bấm vào thông báo lời nhắc → mở lại app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});
