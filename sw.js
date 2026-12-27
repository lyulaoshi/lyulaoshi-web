// Service worker của lyulaoshi.com: cài web như ứng dụng (09/11/2026), mở app nhanh (21/12/2026), học khi mất mạng (ll-7, 27/12/2026).
// Đổi file này thì tăng số ở KHO. KHÔNG đổi tên 'll-tai': đó là bài học viên đã tải về máy.
// Bài học vẫn luôn lấy bản mới nhất trên mạng; bản đã tải chỉ dùng khi mất mạng hoặc mạng quá chậm.
// Riêng ảnh, tiếng, phim của bài đã tải thì lấy trong máy luôn (đỡ tốn 4G); bài đổi thì chung/tai.js tự tải lại phần đổi.
const KHO='ll-7',KHO_TAI='ll-tai',KHO_PHONG='ll-phong';
const TRANG_CHU='/?app=1',CHO=4000;
const SAN=['/tai-ve/','/tai-ve/goi.json','/chung/ic.svg?v=caede0ec','/chung/ic.css?v=0fb5dc3e','/chung/menu-app.css?v=1967fcb2','/chung/menu-app.js?v=810102d4','/chung/tai.js?v=58a8a126','/chung/dau-trang.css?v=8f80d16d','/chung/chu-viet.css?v=69d18d68','/giao-trinh/sach.js','/img/logo-hallo-128.png'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{const k=await caches.open(KHO);
    await Promise.all([TRANG_CHU,...SAN].map(async u=>{try{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await k.put(u,r)}catch(_){}}));
  })());
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(![KHO,KHO_TAI,KHO_PHONG].includes(k))await caches.delete(k);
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
a,button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:12px 24px;cursor:pointer;text-decoration:none}
a{background:#C23F4B;color:#fff}html:not(.app) .chi-app,html.app .chi-web{display:none}button{background:transparent;color:inherit;box-shadow:inset 0 0 0 1.5px currentColor}</style>
<script>try{if(localStorage.getItem('cb-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)document.documentElement.classList.add('app')</script>
</head><body><div><p class="zh">网络断了…</p><p class="chi-app">Trang này chưa được tải về máy nên cần có mạng mới mở được.</p><p class="chi-web">Máy em đang mất mạng. Em kiểm tra Wi-Fi hoặc 4G rồi bấm thử lại nhé.</p>
<div class="n"><a class="chi-app" href="/tai-ve/">Mở bài đã tải</a><button onclick="location.reload()">Thử lại</button></div></div></body></html>`;
const matMang=()=>new Response(MAT_MANG,{headers:{'Content-Type':'text/html; charset=utf-8'}});

const khoa=url=>url.pathname.replace(/\/index\.html$/,'/');
async function daTai(url){return(await caches.open(KHO_TAI)).match(khoa(url))}
async function sanCo(url){return(await daTai(url))||(await caches.open(KHO)).match(khoa(url),{ignoreSearch:true})}

// iPhone chỉ phát tiếng / phim khi máy chủ trả đúng từng đoạn (206), nên bản lưu cũng phải cắt đoạn
async function catDoan(req,r){
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range')||'');
  if(!m)return r;
  const b=await r.blob(),n=b.size;
  let a=m[1]?+m[1]:Math.max(0,n-(+m[2]||0)),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  if(a>=n||a>z)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream','Content-Length':String(z-a+1),'Content-Range':`bytes ${a}-${z}/${n}`,'Accept-Ranges':'bytes'}});
}

async function baoTrangMoi(id){
  for(let i=0;i<20;i++){const c=id&&await self.clients.get(id);if(c)return c.postMessage('ll-trang-moi');await new Promise(r=>setTimeout(r,250))}
}
/* Trong app (cờ '/__app' do chung/menu-app.js báo): trang mục lục hiện ngay bản đã lưu, tải bản mới ở sau; khác thì báo trang tự tải lại.
   Trang mục lục trỏ tới js/css kèm mã ?v= (tools/goi_tai.py ma_ban) nên bản cũ và bản mới không lẫn file của nhau. */
const MUC=['/','/giao-trinh/','/tu-vung/','/ngu-phap/','/tro-choi/','/ngu-am/','/nghe-noi/','/luyen-doc/','/van-hoa/','/tai-ve/'];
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

let yeu=0;   // lúc gần nhất thấy mạng quá chậm: trong 30 giây sau đó, phần đã tải lấy thẳng trong máy
async function moTrang(e,url){
  const luu=await daTai(url);   // chỉ bài học viên đã tải mới được thay khi mạng chậm
  if(!luu)return fetch(e.request,{cache:'no-cache'}).catch(async()=>(await sanCo(url))||matMang());
  let hen;
  const cham=new Promise(r=>{hen=setTimeout(()=>{yeu=Date.now();r(luu.clone())},CHO)});
  return Promise.race([fetch(e.request,{cache:'no-cache'}).then(r=>r.status>=500?luu:r,()=>luu).finally(()=>clearTimeout(hen)),cham]);
}

// giữ hai mã gần nhất của mỗi file: trang mục lục đang lưu có thể còn trỏ tới mã trước
async function luuMa(k,u,r){
  const p=new URL(u).pathname,cu=(await k.keys()).filter(q=>q.url!==u&&new URL(q.url).pathname===p&&new URL(q.url).search);
  for(const q of cu.slice(0,-1))await k.delete(q);
  await k.put(u,r);
}
// CSS/JS có ?v=: dùng bản đã lưu cho khỏi chờ mạng; mất mạng thì lấy bản trong bài đã tải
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
// logo, hình dùng chung (/img/): hiện ngay bản trong máy, hỏi bản mới ở phía sau
function hinhChung(e,url){
  const kho=caches.open(KHO),cu=kho.then(k=>k.match(url.pathname));
  const moi=fetch(e.request).then(async r=>{if(r.status===200)await(await kho).put(url.pathname,r.clone());return r});
  e.waitUntil(moi.catch(()=>{}));
  return cu.then(c=>c||moi.catch(async x=>(await daTai(url))||Promise.reject(x)));
}
async function thuong(req,url){
  const media=/\.(mp3|m4a|mp4|webm|wav|ogg|png|jpe?g|webp|gif|woff2?)$/i.test(url.pathname);
  if(media||Date.now()-yeu<30000){const s=await daTai(url);if(s)return catDoan(req,s)}
  try{return await fetch(req)}catch(x){const s=await sanCo(url);if(s)return catDoan(req,s);throw x}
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
  if(nha&&url.searchParams.has('tai'))return e.respondWith(fetch(e.request));            // chung/tai.js đang tải bài: phải lấy từ mạng
  if(nha&&url.searchParams.has('v')&&(/^(style|script)$/.test(e.request.destination)||url.pathname==='/chung/ic.svg?v=caede0ec'))return e.respondWith(coMa(e.request,url));
  if(nha&&/^\/img\/[^/]+\.(png|jpe?g|webp|svg)$/.test(url.pathname))return e.respondWith(hinhChung(e,url));
  if(nha)return e.respondWith(thuong(e.request,url));
  if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(url.hostname))return e.respondWith(tuPhong(e.request));
});
