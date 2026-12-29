// Service worker của lyulaoshi.com: cài web như ứng dụng (09/11/2026), mở app nhanh (ll-9, 29/12/2026: tiếng đã nghe phát ngay, phông bài học lưu trong máy, bớt hỏi lại hình).
// Đổi file này thì tăng số ở KHO. Bài học luôn lấy bản mới nhất trên mạng; chỉ trang mục lục và phần dùng chung được lưu trong máy.
const KHO='ll-9',KHO_PHONG='ll-phong',KHO_TIENG='ll-tieng';
const TRANG_CHU='/?app=1';
const SAN=['/chung/ic.svg?v=5ed4bfb2','/chung/ic.css?v=0fb5dc3e','/chung/menu-app.css?v=bdfb16f0','/chung/menu-app.js?v=77d53f45','/chung/dau-trang.css?v=8f80d16d','/chung/chu-viet.css?v=69d18d68','/giao-trinh/sach.js','/img/logo-hallo-128.png'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{const k=await caches.open(KHO);
    await Promise.all([TRANG_CHU,...SAN].map(async u=>{try{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await k.put(u,r)}catch(_){}}));
  })());
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(![KHO,KHO_PHONG,KHO_TIENG].includes(k))await caches.delete(k);
  if(self.registration.navigationPreload)await self.registration.navigationPreload.disable();
  await self.clients.claim();
})()));

const MAT_MANG=`<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#F7F5FB">
<title>Mất mạng · 吕老师汉语盒</title>
<style>:root{color-scheme:light}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F7F5FB;color:#2B2E45;
font:16px/1.55 "Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center;padding:24px;box-sizing:border-box}
:root[data-theme=dark]{color-scheme:dark}:root[data-theme=dark] body{background:#1B1C27;color:#ECEBF5}
.zh{font:32px/1.2 "STKaiti","KaiTi","Kaiti SC",serif;color:#E0545F;margin:0 0 8px}
p{margin:0 auto 18px;max-width:320px}.n{display:flex;flex-direction:column;gap:10px;align-items:center}
button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:12px 24px;cursor:pointer;background:#C23F4B;color:#fff}</style>
<script>try{if(localStorage.getItem('cb-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
</head><body><div><p class="zh">网络断了…</p><p>Máy em đang mất mạng. Em kiểm tra Wi-Fi hoặc 4G rồi bấm thử lại nhé.</p>
<div class="n"><button onclick="location.reload()">Thử lại</button></div></div></body></html>`;
const matMang=()=>new Response(MAT_MANG,{headers:{'Content-Type':'text/html; charset=utf-8'}});

const khoa=url=>url.pathname.replace(/\/index\.html$/,'/');
async function sanCo(url){return(await caches.open(KHO)).match(khoa(url),{ignoreSearch:true})}

async function baoTrangMoi(id){
  for(let i=0;i<20;i++){const c=id&&await self.clients.get(id);if(c)return c.postMessage('ll-trang-moi');await new Promise(r=>setTimeout(r,250))}
}
/* Trong app (cờ '/__app' do chung/menu-app.js báo): trang mục lục hiện ngay bản đã lưu, tải bản mới ở sau; khác thì báo trang tự tải lại.
   Trang mục lục trỏ tới js/css kèm mã ?v= (tools/menu_app.py ma_ban) nên bản cũ và bản mới không lẫn file của nhau. */
const MUC=['/','/giao-trinh/','/tu-vung/','/ngu-phap/','/tro-choi/','/ngu-am/','/nghe-noi/','/luyen-doc/','/van-hoa/'];
const SAN_APP=['/giao-trinh/','/tro-choi/','/tu-vung/','/ngu-phap/'];   // mở app xong thì lấy sẵn các mục hay dùng
const khoaMuc=p=>p==='/'?TRANG_CHU:p;
let app=null;
const laApp=async()=>app===null?(app=!!(await(await caches.open(KHO)).match('/__app'))):app;
async function lamMoi(khoa){   // tải bản mới của một trang mục lục, trả về {r, doi}
  const k=await caches.open(KHO),r=await fetch(khoa,{cache:'no-cache'});
  if(!r.ok||r.redirected)return{r};
  const truoc=await k.match(khoa),moi=await r.clone().text(),doi=truoc?(await truoc.text())!==moi:false;
  if(!truoc||doi)await k.put(khoa,r.clone());
  return{r,doi,moi};
}
function moMuc(e,url){
  const khoa=khoaMuc(url.pathname),cu=caches.open(KHO).then(k=>k.match(khoa)),moi=lamMoi(khoa);
  e.waitUntil(moi.then(async x=>{if(x.doi)await baoTrangMoi(e.resultingClientId)},()=>{}));
  return cu.then(c=>c||moi.then(x=>x.r,async()=>(await sanCo(url))||matMang()));
}
let dangSan=false;
async function laySan(){
  if(dangSan)return;dangSan=true;
  try{
    const k=await caches.open(KHO);
    for(const p of SAN_APP){
      if(await k.match(p))continue;
      const {moi}=await lamMoi(p);if(!moi)continue;
      for(const m of moi.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+\.(?:js|css)\?v=[0-9a-f]+)"/g)){
        const u=new URL(m[1],self.location.origin+p);
        if(u.origin===self.location.origin&&!await k.match(u.href)){const r=await fetch(u.href);if(r.ok)await luuMa(k,u.href,r)}
      }
    }
  }catch(_){}
  dangSan=false;
}
self.addEventListener('message',e=>{
  if(!e.data||!e.data.app)return;
  e.waitUntil((async()=>{if(!await laApp()){app=true;await(await caches.open(KHO)).put('/__app',new Response('1'))}if(!e.data.tietKiem)await laySan()})());
});

async function moTrang(e,url){
  return fetch(e.request,{cache:'no-cache'}).catch(async()=>(await sanCo(url))||matMang());
}

// giữ hai mã gần nhất của mỗi file: trang mục lục đang lưu có thể còn trỏ tới mã trước
async function luuMa(k,u,r){
  const p=new URL(u).pathname,cu=(await k.keys()).filter(q=>q.url!==u&&new URL(q.url).pathname===p&&new URL(q.url).search);
  for(const q of cu.slice(0,-1))await k.delete(q);
  await k.put(u,r);
}
// CSS/JS có ?v=: dùng bản đã lưu cho khỏi chờ mạng
async function coMa(req,url){
  const k=await caches.open(KHO),c=await k.match(req);if(c)return c;
  try{const r=await fetch(req);
    if(r.ok)await luuMa(k,req.url,r.clone());
    return r;
  }catch(x){const s=await sanCo(url);if(s)return s;throw x}
}
// phông chữ, thư viện nét chữ: địa chỉ có số phiên bản, không bao giờ đổi
async function tuPhong(req){
  const k=await caches.open(KHO_PHONG),c=await k.match(req.url,{ignoreVary:true});if(c)return c;
  const r=await fetch(req.url,{mode:'cors',credentials:'omit'});if(r.ok)await k.put(req.url,r.clone());return r;
}
// logo, hình dùng chung (/img/): hiện ngay bản trong máy, hỏi bản mới ở phía sau (mỗi hình nhiều nhất 30 phút một lần, khỏi tranh mạng với trang đang mở)
const hoiHinh=new Map();
function hinhChung(e,url){
  if(Date.now()-(hoiHinh.get(url.pathname)||0)<18e5)return caches.open(KHO).then(k=>k.match(url.pathname)).then(c=>c||fetch(e.request));
  const kho=caches.open(KHO),cu=kho.then(k=>k.match(url.pathname));
  const moi=fetch(e.request).then(async r=>{if(r.status===200){await(await kho).put(url.pathname,r.clone());hoiHinh.set(url.pathname,Date.now())}return r});
  e.waitUntil(moi.catch(()=>{}));
  return cu.then(c=>c||moi);
}
/* Tiếng ngắn (từ, câu; ≤ 200KB) trong app: lần đầu lấy từ mạng và cất lại, lần sau phát ngay. File trong bài mang mã theo nội dung nên không bao giờ cũ;
   kho giọng /chung/am/ mang mã theo chữ, có thể được đọc lại, nên mỗi lần app chạy thì hỏi lại một lần ở phía sau. Giữ 500 file gần nhất. */
const TIENG=/^\/(chung\/am\/[0-9a-f]{8}|.+\/am\/[0-9a-f]{12})\.(mp3|m4a)$/,hoiTieng=new Set();
async function catTieng(p,r){
  const k=await caches.open(KHO_TIENG);
  if(!r)r=await fetch(p);
  if(r.status!==200)return;
  await k.put(p,r);
  const ds=await k.keys();for(const q of ds.slice(0,Math.max(0,ds.length-500)))await k.delete(q);
}
async function phatTieng(e,url){
  const p=url.pathname,rg=e.request.headers.get('range'),c=await caches.open(KHO_TIENG).then(k=>k.match(p)).catch(()=>null);
  if(!c){
    const r=await fetch(e.request),cr=r.headers.get('content-range'),dai=+(cr?cr.split('/')[1]:r.headers.get('content-length'));
    if(r.ok&&dai>0&&dai<=204800&&!hoiTieng.has(p)){hoiTieng.add(p);e.waitUntil(catTieng(p,r.status===200?r.clone():null).catch(()=>hoiTieng.delete(p)))}
    return r;
  }
  if(p.startsWith('/chung/am/')&&!hoiTieng.has(p)){hoiTieng.add(p);e.waitUntil(catTieng(p).catch(()=>{}))}
  const m=rg&&/^bytes=(\d+)-(\d*)$/.exec(rg);if(!m)return c;
  const b=await c.arrayBuffer(),n=b.byteLength,x=+m[1],y=Math.min(m[2]?+m[2]:n-1,n-1);
  if(x>y)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
  return new Response(b.slice(x,y+1),{status:206,headers:{'Content-Type':c.headers.get('content-type')||'audio/mpeg','Content-Range':`bytes ${x}-${y}/${n}`,'Content-Length':String(y-x+1),'Accept-Ranges':'bytes'}});
}
async function thuong(req,url){
  try{return await fetch(req)}catch(x){const s=await sanCo(url);if(s)return s;throw x}
}

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),nha=url.origin===self.location.origin;
  if(e.request.mode==='navigate'){
    if(!nha)return;
    const p=khoa(url);
    if(p==='/'&&url.searchParams.has('app'))return e.respondWith(moMuc(e,url));
    if(MUC.includes(p))return e.respondWith(laApp().then(a=>a?moMuc(e,url):moTrang(e,url)));
    return e.respondWith(moTrang(e,url));
  }
  if(nha&&url.searchParams.has('v')&&(/^(style|script)$/.test(e.request.destination)||url.pathname==='/chung/ic.svg?v=5ed4bfb2'))return e.respondWith(coMa(e.request,url));
  if(nha&&/\.woff2?$/.test(url.pathname)&&(url.searchParams.has('v')||url.pathname.startsWith('/chung/phong/')))return e.respondWith(tuPhong(e.request));   // phông của bài: tên hoặc ?v= theo nội dung
  if(nha&&TIENG.test(url.pathname))return e.respondWith(laApp().then(a=>a?phatTieng(e,url):thuong(e.request,url)));
  if(nha&&/^\/img\/[^/]+\.(png|jpe?g|webp|svg)$/.test(url.pathname))return e.respondWith(hinhChung(e,url));
  if(nha)return e.respondWith(thuong(e.request,url));
  if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(url.hostname))return e.respondWith(tuPhong(e.request));
});
