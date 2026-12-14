// Tự tạo bởi may-tinh-bi-mat/tools/make_shells.py – đừng sửa tay
// Mở app tức thì: mọi file lấy từ bộ nhớ trong máy (cùng 1 bản, không lẫn cũ/mới), không chờ mạng.
// Bản mới được tải ngầm khi có mạng và dùng từ lần mở sau. Đổi VERSION (tools/release.py) mỗi lần cập nhật.
const VERSION = 'ti-v1.9.13';
const FILES = [
  'ghi-chu/iphone/',
  'ghi-chu/iphone/index.html',
  'ghi-chu/iphone/manifest.webmanifest',
  'ghi-chu/samsung/',
  'ghi-chu/samsung/index.html',
  'ghi-chu/samsung/manifest.webmanifest',
  'ghi-chu/oppo/',
  'ghi-chu/oppo/index.html',
  'ghi-chu/oppo/manifest.webmanifest',
  'ghi-chu/xiaomi/',
  'ghi-chu/xiaomi/index.html',
  'ghi-chu/xiaomi/manifest.webmanifest',
  'nhac-nho/iphone/',
  'nhac-nho/iphone/index.html',
  'nhac-nho/iphone/manifest.webmanifest',
  'nhac-nho/samsung/',
  'nhac-nho/samsung/index.html',
  'nhac-nho/samsung/manifest.webmanifest',
  'nhac-nho/oppo/',
  'nhac-nho/oppo/index.html',
  'nhac-nho/oppo/manifest.webmanifest',
  'nhac-nho/xiaomi/',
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
  '../may-tinh-bi-mat/js/xlsx.js',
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

const PREFIX = VERSION.replace(/v[\d.]+$/, '');          // '' (app Máy tính) hoặc 'ti-' (trang vỏ tien-ich)
const OWN = new RegExp('^' + PREFIX + 'v\\d');           // chỉ dọn bộ nhớ của chính mình, không đụng của app kia

self.addEventListener('install', e => {
  // cache: 'reload' → tải thẳng từ máy chủ, cả bộ file cùng một bản
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && OWN.test(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Lấy ngay từ bộ nhớ trong máy; chỉ khi chưa có mới hỏi mạng
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok && req.mode !== 'navigate') c.put(req, res.clone());
      return res;
    } catch {
      return (await caches.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});

// Bấm vào thông báo lời nhắc → mở lại app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});
