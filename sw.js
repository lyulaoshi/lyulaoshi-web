// Service worker của lyulaoshi.com — để web "cài" được như ứng dụng trên điện thoại (09/11/2026).
// CỐ Ý KHÔNG lưu bài vào máy: bài học luôn lấy bản mới nhất trên mạng, nên cô sửa bài là học viên thấy ngay.
// Riêng lúc MỞ APP (ll-4, 21/12/2026, cô đồng ý): hiện ngay trang chủ đã lưu từ lần trước cho đỡ chờ màn đen, đồng thời tải
// bản mới ở phía sau; khác bản cũ thì báo trang tự tải lại (chung/cap-nhat.js). Lưu kèm CSS/JS có ?v= (đổi nội dung là đổi mã).
// Chỉ khi mất mạng mới hiện trang báo nhẹ nhàng (không lưu audio/bài nặng vào điện thoại học viên).
// Đổi file này thì tăng số phiên bản để máy học viên nhận bản mới.
const PHIEN_BAN = 'll-5';
const KHO = 'll-5';
const TRANG_CHU = '/?app=1';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {   // lưu sẵn trang chủ để lần mở app kế tiếp đã có
    try { const r = await fetch(TRANG_CHU, { cache: 'no-cache' }); if (r.ok) await (await caches.open(KHO)).put(TRANG_CHU, r); } catch (_) {}
  })());
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== KHO) await caches.delete(k);   // dọn bộ nhớ cũ
  if (self.registration.navigationPreload) await self.registration.navigationPreload.disable();   // máy đã bật từ bản ll-2
  await self.clients.claim();
})()));

const MAT_MANG = `<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#F7F5FB">
<title>Mất mạng · 吕老师汉语盒</title>
<style>:root{color-scheme:light}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F7F5FB;color:#2B2E45;
font:16px/1.55 "Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center;padding:24px;box-sizing:border-box}
:root[data-theme=dark]{color-scheme:dark}:root[data-theme=dark] body{background:#1B1C27;color:#ECEBF5}
.zh{font:32px/1.2 "STKaiti","KaiTi","Kaiti SC",serif;color:#E0545F;margin:0 0 8px}
p{margin:0 0 18px;max-width:320px}button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:10px 22px;background:#E0545F;color:#fff;cursor:pointer}</style>
<script>try{if(localStorage.getItem('cb-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
</head><body><div><p class="zh">网络断了…</p><p>Máy em đang mất mạng. Em kiểm tra Wi-Fi hoặc 4G rồi bấm thử lại nhé.</p>
<button onclick="location.reload()">Thử lại</button></div></body></html>`;

const matMang = () => new Response(MAT_MANG, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });

async function baoTrangMoi(id) {
  for (let i = 0; i < 20; i++) {                       // trang có thể chưa dựng xong
    const c = id && await self.clients.get(id);
    if (c) return c.postMessage('ll-trang-moi');
    await new Promise(r => setTimeout(r, 250));
  }
}

function moApp(e) {
  const kho = caches.open(KHO);
  const cu = kho.then(k => k.match(TRANG_CHU));
  const moi = (async () => {
    const r = await fetch(TRANG_CHU, { cache: 'no-cache' });
    if (!r.ok) return { r };
    const truoc = await (await kho).match(TRANG_CHU);   // đọc riêng: bản trong `cu` đã đưa cho trang, không đọc lại được
    const doi = truoc ? (await truoc.text()) !== (await r.clone().text()) : false;
    await (await kho).put(TRANG_CHU, r.clone());
    return { r, doi };
  })();
  e.respondWith((async () => (await cu) || moi.then(x => x.r, matMang))());
  e.waitUntil(moi.then(async x => { if (x.doi) await baoTrangMoi(e.resultingClientId); }, () => {}));
}

// CSS/JS có ?v= và bảng phông chữ Google: dùng bản đã lưu cho khỏi chờ mạng
function tuKho(e, url, phong) {
  const kho = caches.open(KHO);
  const cu = kho.then(k => k.match(e.request));
  const tai = () => fetch(e.request).then(async r => {
    if (r.ok || (phong && r.type === 'opaque')) {
      const k = await kho, ban = r.clone();
      if (!phong) for (const q of await k.keys()) if (new URL(q.url).pathname === url.pathname) await k.delete(q);   // bỏ mã ?v= cũ
      await k.put(e.request, ban);
    }
    return r;
  });
  const lam = cu.then(c => c && !phong ? null : tai());
  e.respondWith(cu.then(c => c || lam));
  e.waitUntil(lam.catch(() => {}));
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const nha = url.origin === self.location.origin;
  if (e.request.mode === 'navigate') {
    if (nha && url.pathname === '/' && url.searchParams.has('app')) return moApp(e);
    // trang không đổi thì máy chủ chỉ trả 304, vẫn nhanh
    return e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(matMang));
  }
  if (nha && url.searchParams.has('v') && /^(style|script)$/.test(e.request.destination)) return tuKho(e, url, false);
  if (url.hostname === 'fonts.googleapis.com' && e.request.destination === 'style') return tuKho(e, url, true);
  // còn lại (ảnh, audio, bài…) để trình duyệt tự tải như bình thường
});
