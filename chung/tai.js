/* Tải bài về máy để học khi mất mạng (27/12/2026). Danh sách gói: /tai-ve/goi.json, từng gói: /tai-ve/g/<id>.json.
   File lưu trong Cache Storage 'll-tai', mỗi file kèm mã nội dung (x-ll-ma) nên tải dở thì lần sau tải tiếp,
   bài đổi thì chỉ tải lại phần đổi. Gói 'nen' (trang chủ, kệ sách, phần dùng chung) tự kèm lần tải đầu. */
(function(){
const KHO='ll-tai',PHONG='ll-phong',DAU='/__goi/';
const duoc='caches' in window&&'serviceWorker' in navigator;
const kho=()=>caches.open(KHO);
let _ds=null,mang=true;
const kb=n=>n<950e3?Math.max(1,Math.round(n/1e3))+' KB':(n/1e6).toFixed(n<9.95e6?1:0).replace('.',',')+' MB';
const bao=()=>dispatchEvent(new Event('ll-tai'));
/* danh sách gói; mất mạng thì bản đã lưu */
async function ds(lai){
  if(_ds&&!lai)return _ds;
  try{const r=await fetch('/tai-ve/goi.json?tai='+Date.now());if(!r.ok)throw 0;_ds=await r.json();mang=true}
  catch(e){mang=false;_ds=await fetch('/tai-ve/goi.json').then(r=>r.json()).catch(()=>[])}
  return _ds;
}
/* gói đã có trong máy: {id:{v,b,f,luc}} */
async function co(){
  const k=await kho(),r={};
  for(const q of await k.keys()){const p=new URL(q.url).pathname;if(p.startsWith(DAU)){const g=await(await k.match(q)).json();r[g.id]=g}}
  return r;
}
async function lay(u,opt){
  for(let i=0;;i++){try{const r=await fetch(u,opt);if(!r.ok)throw new Error(r.status);return r}
    catch(e){if(opt&&opt.signal&&opt.signal.aborted||i>1)throw e;await new Promise(r=>setTimeout(r,600*(i+1)))}}
}
async function song(viec,n,lam){let i=0;await Promise.all(Array.from({length:Math.min(n,viec.length)},async()=>{while(i<viec.length)await lam(viec[i++])}))}

/* phông chữ: chỉ tải lát phông có chữ xuất hiện trong bài; phông Kaiti trên jsdelivr quá nặng nên để máy dùng chữ sẵn có.
   Trả về false nếu còn thiếu món nào vì lỗi mạng (gói sẽ được tải bù lần sau). */
async function phong(urls,chu,signal){
  const k=await caches.open(PHONG),lat=new Set();let du=true;
  const mon=async u=>{
    try{
      let r=await k.match(u,{ignoreVary:true});if(r)return r;
      r=await fetch(u,{mode:'cors',credentials:'omit',signal});
      if(r.ok){await k.put(u,r);return k.match(u,{ignoreVary:true})}   // không giữ bản chưa đọc: 6 kết nối sẽ kẹt
      if(r.status!==404)du=false;            // 404 = chữ không có dữ liệu nét, bỏ qua
    }catch(e){if(signal&&signal.aborted)throw e;du=false}
  };
  await song(urls,6,async u=>{
    const r=await mon(u);if(!r||!/fonts\.googleapis/.test(u))return;
    for(const m of (await r.text()).matchAll(/@font-face\s*\{([^}]*)\}/g)){
      const s=/url\((https:[^)]+)\)/.exec(m[1]),d=/unicode-range:([^;]+)/.exec(m[1]);if(!s)continue;
      const kh=d?d[1].split(',').map(x=>x.trim().slice(2).split('-').map(h=>parseInt(h,16))):null;
      if(!kh||chu.some(c=>kh.some(([a,b])=>c>=a&&c<=(b||a))))lat.add(s[1]);
    }
  });
  await song([...lat],6,mon);
  return du;
}

async function mot(id,tien,signal){
  const g=await(await lay('/tai-ve/g/'+id+'.json?tai='+Date.now(),{signal})).json(),k=await kho();
  const tong=g.f.reduce((t,x)=>t+x[1],0)||1;let xong=0;const chu=new Set();
  const doc=async(u,r)=>{if(/(\/|\.html|\.js)$/.test(u))for(const c of await r.text())chu.add(c.codePointAt(0))};
  await song(g.f,5,async([u,n,ma])=>{
    const cu=await k.match(u);
    if(cu&&cu.headers.get('x-ll-ma')===ma){if(g.n.length)await doc(u,cu)}
    else{
      const r=await lay(u+'?tai='+ma,{signal,cache:'no-cache'}),b=await r.blob();
      const moi=new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream','Content-Length':String(b.size),'x-ll-ma':ma}});
      if(g.n.length)await doc(u,moi.clone());
      await k.put(u,moi);
    }
    xong+=n;tien&&tien(xong/tong);
  });
  const du=!g.n.length||await phong(g.n,[...chu],signal);   // thiếu phông, nét chữ thì vẫn học được, ghi dấu để lần sau tải bù
  const cu=await k.match(DAU+id);
  await k.put(DAU+id,new Response(JSON.stringify({id,v:du?g.v:g.v+'-thieu',b:tong,f:g.f.map(x=>x[0]),luc:Date.now()})));
  if(cu)await don((await cu.json()).f);
}
/* xoá file không gói nào còn dùng */
async function don(f){
  const k=await kho(),giu=new Set();for(const g of Object.values(await co()))g.f.forEach(u=>giu.add(u));
  await Promise.all(f.filter(u=>!giu.has(u)).map(u=>k.delete(u)));
}

/* hàng đợi: tải lần lượt từng gói */
const hang=[],tt={};let dang=null;
const trang=id=>tt[id]||null;
function tai(ids){
  [].concat(ids).forEach(id=>{if(tt[id]&&!tt[id].loi)return;tt[id]={p:0};hang.push(id)});bao();chay();
}
async function chay(){
  if(dang)return;const id=hang.shift();if(!id)return;
  const ac=new AbortController();dang={id,ac};
  try{
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
    const c=await co(),dd=await ds(),n=dd.find(x=>x.id==='nen');
    if(id!=='nen'&&n&&(!c.nen||c.nen.v!==n.v))await mot('nen',null,ac.signal);
    await mot(id,p=>{if(tt[id]){tt[id].p=p;bao()}},ac.signal);
    delete tt[id];
  }catch(e){
    if(ac.signal.aborted)delete tt[id];
    else tt[id]={loi:e&&e.name==='QuotaExceededError'?'Máy hết chỗ trống':'Chưa tải xong, bấm để tải tiếp'};
  }
  dang=null;bao();chay();
}
function dung(id){const i=hang.indexOf(id);if(i>=0){hang.splice(i,1);delete tt[id];bao()}else if(dang&&dang.id===id)dang.ac.abort()}
async function xoa(ids){
  const k=await kho(),c=await co();
  for(const id of [].concat(ids)){const g=c[id];if(!g)continue;await k.delete(DAU+id);await don(g.f)}
  const con=Object.keys(await co());if(con.length===1&&con[0]==='nen'){const g=(await co()).nen;await k.delete(DAU+'nen');await don(g.f)}
  bao();
}
/* có mạng: gói nào cô vừa sửa thì tự tải lại phần đổi */
async function capNhat(){
  if(!duoc||!laApp||(navigator.connection&&navigator.connection.saveData))return;
  const c=await co();if(!Object.keys(c).length)return;
  const d=await ds(true);if(!mang)return;
  const cu=d.filter(g=>c[g.id]&&c[g.id].v!==g.v).map(g=>g.id);if(cu.length)tai(cu);
}
addEventListener('beforeunload',e=>{if(dang)e.preventDefault()});
const laApp=(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true);
window.LLTai={duoc,laApp,ds,co,tai,dung,xoa,capNhat,trang,kb,coMang:()=>mang,dangTai:()=>!!dang};
addEventListener('load',()=>setTimeout(()=>capNhat().catch(()=>{}),1500));
})();
