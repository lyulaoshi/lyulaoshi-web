// NHIỆM VỤ HỌC TẬP (27/11/2026): học viên mở link nhiệm vụ trên bài giảng;
// học viên mở link phải ĐỌC HẾT các phần và LÀM HẾT bài tập mới nộp được, rồi gửi MÃ NỘP BÀI.
// Web tĩnh, không máy chủ: mã có số kiểm tra để phát hiện chép thiếu / sửa tay, không chống được người rành kỹ thuật.
// Dùng ở: bài ngữ pháp (bai.js gọi NV.bat) · bài giáo trình khung slide (tự nhận #deck; build_site.py gắn script khi ghép).
window.NV=(function(){
const P=new URLSearchParams(location.search).get('nv');
const b64j=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const un64j=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
/* LINK GIAO BÀI NGẮN (15/12/2026): "~i_abc12.l_HSK1A.h~261220" thay cho base64 của JSON.
   Mỗi mục = khoá + dấu loại + giá trị: _ chữ · - số nguyên · ~ ngày YYMMDD · , dãy số nối bằng -.
   Chữ lạ đổi thành -mã- (mã base36). Cái gì không vừa khuôn (số âm, lồng nhau…) thì quay về base64 cũ; mã cũ vẫn mở được. */
const nenLink=o=>{
  if(!o||typeof o!=='object'||Array.isArray(o))return null;const r=[];
  for(const k of Object.keys(o)){const v=o[k];if(!/^[A-Za-z0-9]+$/.test(k))return null;if(v===undefined)continue;
    if(typeof v==='string'){const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v);
      if(m&&m[1].slice(0,2)==='20')r.push(k+'~'+m[1].slice(2)+m[2]+m[3]);
      else r.push(k+'_'+[...v].map(c=>/[A-Za-z0-9]/.test(c)?c:'-'+c.codePointAt(0).toString(36)+'-').join(''))}
    else if(Number.isInteger(v)&&v>=0)r.push(k+'-'+v);
    else if(Array.isArray(v)&&v.every(x=>Number.isInteger(x)&&x>=0))r.push(k+','+v.join('-'));
    else return null}
  return '~'+r.join('.')};
const giaiLink=s=>{const o={};
  s.slice(1).split('.').forEach(e=>{if(!e)return;const m=/^([A-Za-z0-9]+)([_~,-])(.*)$/.exec(e);if(!m)throw 0;const [,k,t,v]=m;
    o[k]=t==='_'?v.replace(/-([0-9a-z]+)-/g,(_,c)=>String.fromCodePoint(parseInt(c,36))):t==='-'?+v:t===','?(v?v.split('-').map(Number):[]):'20'+v.slice(0,2)+'-'+v.slice(2,4)+'-'+v.slice(4,6)});
  return o};
const sapKhoa=o=>JSON.stringify(Object.keys(o).sort().map(k=>[k,o[k]]));
const b64=o=>{try{const c=nenLink(o);if(c&&sapKhoa(giaiLink(c))===sapKhoa(JSON.parse(JSON.stringify(o))))return c}catch(e){}return b64j(o)};
/* MÃ NỘP BÀI NGẮN: mảng không khoá ["2",i,b,t,n,k,h,d(base36),s,c,m,p,q,a,x] thay cho đối tượng JSON; un64 tự bung lại về đối tượng cũ. */
const nenMa=(o,gen)=>{const x=(o.x||[]).slice(0,8).map(q=>[typeof q[0]==='number'?q[0]:String(q[0]).slice(0,24),String(q[1]).slice(0,30),q[2]]);
  return b64j(['2',o.i,String(o.b).replace(/^\//,''),gen?'':String(o.t||'').slice(0,40),o.n,o.k||'',/^20(\d\d)-(\d\d)-(\d\d)$/.test(o.h||'')?o.h.slice(2).replace(/-/g,''):(o.h||''),(+o.d).toString(36),o.s,o.c,o.m,o.p,o.q,o.a,x])};
const bungMa=v=>Array.isArray(v)?(v[0]==='2'?{i:v[1],b:v[2][0]==='/'?v[2]:'/'+v[2],t:v[3],n:v[4],k:v[5],h:/^\d{6}$/.test(v[6])?'20'+v[6].slice(0,2)+'-'+v[6].slice(2,4)+'-'+v[6].slice(4):v[6],d:parseInt(v[7],36),s:v[8],c:v[9],m:v[10],p:v[11],q:v[12],a:v[13],x:v[14]||[]}:null):v;
const un64=s=>s[0]==='~'?giaiLink(s):bungMa(un64j(s));
const bam=s=>{let h=2166136261;for(const c of 'lyulaoshi-nv|'+s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(36).padStart(7,'0')};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic=n=>`<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=5ed4bfb2#${n}"/></svg>`;
const ngay=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?`${m[3]}/${m[2]}/${m[1]}`:''};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// phần mở thêm: bản mã ở GOI, chỉ chạy trên máy đã nhớ khoá (xem tools/khoa_trang.py)
const GOI='/chung/nhiem-vu-gv.khoa.json';
let daMo=false;
const napKhoa=()=>window.LLKhoa?Promise.resolve():new Promise((ok,loi)=>{const s=document.createElement('script');s.src='/chung/khoa.js';s.onload=ok;s.onerror=loi;document.head.append(s)});
const layGoi=async()=>{const r=await fetch(GOI,{cache:'no-cache'});if(!r.ok)throw 0;return r.json()};
const chayRieng=ma=>{if(daMo)return;daMo=true;new Function(ma)()};
const laCo=(async()=>{try{
  if(!(localStorage.getItem('ll-khoa')||sessionStorage.getItem('ll-khoa')))return false;
  await napKhoa();if(!LLKhoa.duoc)return false;
  const t=await LLKhoa.thuNho(await layGoi());if(!t)return false;chayRieng(t);return true}catch(e){return false}})();
let coGV=false;laCo.then(v=>coGV=v);   // máy giáo viên được xem đáp án ngay, kể cả khi mở link giao (cô yêu cầu 08/12/2026)
// bấm 5 lần liên tiếp vào phần tử
function loiRieng(nutCham){let lan=0,luc=0;nutCham.addEventListener('click',async()=>{const t=Date.now();lan=t-luc<1500?lan+1:1;luc=t;if(lan<5||daMo)return;lan=0;
  try{await napKhoa();hoiKhoa(await layGoi())}catch(e){}})}
function hoiKhoa(goi){
  if(document.querySelector('.nv-nen'))return;
  const d=hop(`<button type="button" class="nv-x" data-x aria-label="Đóng">${ic('sai')}</button><h2>Lối riêng</h2>
   <form><input type="text" name="username" autocomplete="username" value="chu-trang" hidden>
   <label class="nv-lb" for="nvMk">Mật khẩu</label><input id="nvMk" class="nv-in" type="password" autocomplete="current-password" required>
   <div class="nv-chon" style="margin-top:10px"><button type="button" data-lau aria-pressed="true">Nhớ máy này</button></div>
   <p class="nv-nho" role="alert">${window.LLKhoa.duoc?'':'Trình duyệt này không mở khoá được. Hãy dùng Safari hoặc Chrome.'}</p>
   <div class="nv-nut"><button type="submit" class="nv-btn chinh">Mở</button></div></form>`);
  const mk=d.querySelector('#nvMk'),lau=d.querySelector('[data-lau]');mk.focus();
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove();else if(e.target.closest('[data-lau]'))lau.setAttribute('aria-pressed',lau.getAttribute('aria-pressed')!=='true')});
  d.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const b=e.target.querySelector('[type=submit]'),bao=d.querySelector('[role=alert]');b.disabled=true;bao.textContent='';
    try{const t=await LLKhoa.thuMatKhau(mk.value,goi,lau.getAttribute('aria-pressed')==='true');d.remove();chayRieng(t)}
    catch(x){bao.textContent='Chưa đúng mật khẩu.';mk.select();b.disabled=false}});
}
let NHIEM=null;try{if(P){const o=un64(P);if(o&&o.i)NHIEM=o}}catch(e){}

// giao diện tối: dò theo nền thật của trang (bài ngữ pháp và bài giáo trình đặt chế độ tối khác nhau)
function mau(){const m=(getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)||[]).map(Number);
  const toi=m.length>=3&&m[3]!==0&&(m[0]*.3+m[1]*.6+m[2]*.1)<110;document.documentElement.classList.toggle('nv-toi',toi)}
function hop(html,cls){mau();const d=document.createElement('div');d.className='nv-nen '+(cls||'');d.innerHTML=`<div class="nv-hop" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(d);return d}
// ----- không dùng được micro (26/12/2026): nói đúng chỗ phải bấm. App chat (Zalo, Facebook…) mở link ngay bên trong, ở đó thường không có chỗ cho phép micro -----
const UA=navigator.userAgent,LA_IOS=/iP(hone|ad|od)/.test(UA)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
const LA_APP=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;   // web cài như ứng dụng
const trongApp=!LA_APP&&(/Zalo|FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|MicroMessenger|Line\/|TikTok|musical_ly|Bytedance/i.test(UA)||(LA_IOS?!/Safari\//.test(UA):/; wv\)/.test(UA)));
const buocMo=()=>`<ol class="nv-ds"><li>Bấm <b>Chép link bài này</b> bên dưới.</li><li>Mở <b>${LA_IOS?'Safari':'Chrome'}</b>, dán link vào thanh địa chỉ.</li><li>Bấm <b>Ghi âm</b>, máy hỏi dùng micro thì chọn <b>Cho phép</b>.</li></ol><p class="nv-nho">Cách khác: bấm dấu <b>···</b> ở góc trên bên phải, chọn mở bằng ${LA_IOS?'Safari':'trình duyệt'} nếu có.</p>`;
function loiMic(e){
  const ten=e&&e.name||'';let t,b,link=false;
  if(ten==='NotFoundError'){t='Máy không tìm thấy micro';b='<p>Em cắm hoặc kết nối micro rồi bấm Ghi âm lại nhé.</p>'}
  else if(trongApp){t=`Mở bài bằng ${LA_IOS?'Safari':'Chrome'} để ghi âm`;link=true;b='<p>Em đang mở bài ngay trong ứng dụng chat, ở đây không dùng được micro.</p>'+buocMo()}
  else if(ten==='InvalidStateError'){t='Mở lại bài để ghi âm';link=true;b='<ol class="nv-ds"><li>Bấm <b>Chép link bài này</b>.</li><li><b>Đóng hẳn trang (tab) này</b>, mở trang mới rồi dán link.</li><li>Bấm <b>Ghi âm</b> lại.</li></ol><p>Các câu đã ghi vẫn được giữ nếu em dùng đúng trình duyệt này.</p>'}
  else if(ten&&ten!=='NotAllowedError'&&ten!=='SecurityError'){t='Micro đang bận';b='<p>Em tắt cuộc gọi hoặc ứng dụng đang dùng micro, tải lại trang rồi bấm Ghi âm lại nhé.</p>'}
  else{t='Máy chưa cho dùng micro';b=LA_IOS?`<ol class="nv-ds"><li>Tải lại trang, bấm <b>Ghi âm</b>, chọn <b>Cho phép</b>.</li><li>Máy không hỏi: mở <b>Cài đặt</b> của iPhone, tìm ${/CriOS/.test(UA)?'<b>Chrome</b>, bật <b>Micro</b>':'<b>Safari</b>, vào <b>Micro</b>, chọn <b>Hỏi</b> hoặc <b>Cho phép</b>'}, rồi mở lại bài.</li></ol>`
    :'<ol class="nv-ds"><li>Bấm biểu tượng bên trái thanh địa chỉ.</li><li>Bật <b>Micro</b> (Cho phép), tải lại trang rồi bấm Ghi âm.</li></ol>'}
  document.querySelectorAll('.nv-loimic').forEach(x=>x.remove());
  const h=hop(`<h2>${t}</h2>${b}<div class="nv-nut">${link?'<button type="button" class="nv-btn chinh" data-chep>Chép link bài này</button>':''}<button type="button" class="nv-btn" data-dong>Đóng</button></div>${ten?`<p class="nv-nho">Mã lỗi: ${esc(ten)}</p>`:''}`,'nv-loimic');
  h.addEventListener('click',x=>{const c=x.target.closest('[data-chep]');if(c)chep(location.href,c);else if(x.target===h||x.target.closest('[data-dong]'))h.remove()});
  h.querySelector('button').focus()}
async function chep(text,btn){let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch(e){const t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(_){}t.remove()}
  if(btn){const c=btn.innerHTML;btn.innerHTML=ok?ic('tick')+' Đã chép':'Chưa chép được, hãy bôi đen rồi chép';setTimeout(()=>btn.innerHTML=c,1800)}}

// ---------- HỌC VIÊN: làm nhiệm vụ ----------
// cau = {title, sections:[{el,name}], items:[{id,el,label}]}; khung bài gọi NV.ghi(id,{xong,dung,tl}) mỗi khi học viên làm một câu
let S=null,CFG=null,KEY='',dock=null;
let khongLuu=false;   // máy chặn lưu / đầy bộ nhớ: phải báo, không thì học viên làm xong mới biết mất bài
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));khongLuu=false}catch(e){khongLuu=true}
  const t=dock&&dock.querySelector('.nv-ten');if(t)t.textContent=khongLuu?'⚠ Máy không lưu được bài, đừng đóng trang':S.ten};
function ghi(id,r){if(!S)return;const o=S.it[id]||(S.it[id]={x:0,d:null,t:''});
  if(o.d===null&&r.dung!==null&&r.dung!==undefined)o.d=r.dung?1:0;     // chỉ tính kết quả LẦN ĐẦU
  if(r.tl!==undefined&&(!o.x||o.d!==1))o.t=String(r.tl).slice(0,60);
  if(r.v!==undefined)o.v=r.v;                     // câu trả lời mới nhất, để mở lại trang thì hiện lại
  if(r.xong)o.x=1;luu();ve()}
const daDoc=i=>!!S.doc[i], daLam=id=>!!(S.it[id]&&S.it[id].x);
function ve(){if(!dock)return;
  const nd=CFG.sections.filter((s,i)=>daDoc(i)).length,nl=CFG.items.filter(it=>daLam(it.id)).length;
  CFG.sections.forEach((s,i)=>s.el.classList.toggle('nv-read',daDoc(i)));
  const khoi=new Map();CFG.items.forEach(it=>khoi.set(it.el,(khoi.has(it.el)?khoi.get(it.el):true)&&daLam(it.id)));khoi.forEach((x,el)=>el.classList.toggle('nv-done',x));   // một khối nhiều câu: xong hết mới đánh dấu
  const du=nd===CFG.sections.length&&nl===CFG.items.length;
  dock.querySelector('#nvD').textContent=nd+'/'+CFG.sections.length;dock.querySelector('#nvL').textContent=nl+'/'+CFG.items.length;
  dock.querySelector('.nv-thanh i').style.width=((nd+nl)/(CFG.sections.length+CFG.items.length)*100)+'%';
  const b=dock.querySelector('#nvNop');b.classList.toggle('san',du);const thieu=[CFG.items.length-nl?`${CFG.items.length-nl} ${CFG.chep?'từ':'câu'}`:'',CFG.sections.length-nd?`${CFG.sections.length-nd} phần`:''].filter(Boolean).join(', ');
  b.innerHTML=ic(du?(CFG.chep?'tick':'gui'):'khoa')+(S.ma?' Xem mã':du?(CFG.chep?' Hoàn thành':' Nộp bài'):' Còn '+thieu)}
// đọc: một phần được tính khi đã nhìn thấy tới cuối phần VÀ dừng ở đó đủ lâu (theo độ dài chữ)
function nhip(){
  if(!S||document.hidden||document.querySelector('.nv-nen'))return;
  S.giay++;const H=innerHeight;let doi=false;
  CFG.sections.forEach((s,i)=>{if(S.doc[i])return;const r=s.el.getBoundingClientRect();if(!r.height)return;
    const thay=Math.min(r.bottom,H)-Math.max(r.top,0);if(thay<Math.min(r.height,H)*0.4)return;
    s._t=(s._t||0)+1;if(r.bottom<=H+40)s._cuoi=true;
    const con=s.can-s._t;s.el.dataset.nv=con>0?'Đang đọc… còn '+con+' giây':'Đọc tiếp đến cuối phần này';
    if(con<=0&&s._cuoi){S.doc[i]=1;doi=true}});
  if(doi){luu();ve()}else if(S.giay%10===0)luu();
}
function conThieu(){
  const d=CFG.sections.map((s,i)=>({s,i})).filter(x=>!daDoc(x.i)),l=CFG.items.filter(it=>!daLam(it.id));
  if(!d.length&&!l.length)return false;
  const h=hop(`<h2>Chưa xong đâu</h2><p>Em còn ${[d.length?`<b>${d.length} phần chưa đọc</b>`:'',l.length?`<b>${l.length} ${CFG.chep?'từ chưa viết':'câu chưa làm'}</b>`:''].filter(Boolean).join(' và ')}.</p>
    <ul class="nv-ds">${d.slice(0,4).map(x=>`<li>Đọc: ${esc(x.s.name)}</li>`).join('')}${l.slice(0,4).map(x=>`<li>${CFG.chep?'Viết':'Làm'}: ${esc(x.label)}</li>`).join('')}${d.length+l.length>8?'<li>…</li>':''}</ul>
    <div class="nv-nut"><button type="button" class="nv-btn chinh" data-di>Đến chỗ còn thiếu</button><button type="button" class="nv-btn" data-x>Đóng</button></div>`);
  h.addEventListener('click',e=>{if(e.target.closest('[data-di]')){h.remove();const el=d.length?d[0].s.el:CFG.chep?l[0].el.closest('.slide'):l[0].el;el.scrollIntoView({behavior:'smooth',block:'start'})}else if(e.target===h||e.target.closest('[data-x]'))h.remove()});
  return true;
}
function nop(){
  if(CFG.chep){if(conThieu())return;   // chép từ vựng: học viên nộp vở tập viết, không cần mã hay ảnh (cô dặn 30/12/2026)
    const h=hop(`<div class="nv-xong">${ic('cup')}</div><h2>Em chép xong rồi!</h2><p>${esc(S.ten)} · đã viết ${CFG.items.length} từ</p><p><b>Em nhớ nộp vở tập viết cho cô nhé.</b></p><div class="nv-nut"><button type="button" class="nv-btn chinh" data-x>Đóng</button></div>`);
    h.addEventListener('click',e=>{if(e.target===h||e.target.closest('[data-x]'))h.remove()});return}
  if(!S.ma&&conThieu())return;   // đã có mã thì luôn xem lại được, kể cả khi bài được thêm câu sau này
  if(!S.ma){
    const cham=CFG.items.filter(it=>S.it[it.id].d!==null),dung=cham.filter(it=>S.it[it.id].d===1).length;
    const xem=CFG.items.filter(it=>S.it[it.id].d!==1&&S.it[it.id].t).slice(0,15).map(it=>[CFG.items.indexOf(it)+1,S.it[it.id].t,S.it[it.id].d===0?0:1]);   // 0 = sai / chưa khớp, 1 = câu tự viết
    const o={i:NHIEM.i,b:location.pathname,t:CFG.title.slice(0,70),n:S.ten,k:NHIEM.l||'',h:NHIEM.h||'',d:Date.now(),s:S.giay,c:dung,m:cham.length,p:CFG.sections.length,q:CFG.items.length,a:S.lan,x:xem};
    const p=nenMa(o,true);S.ma='NV1.'+p+'.'+bam(p);S.nopLuc=o.d;S.kq=[dung,cham.length];luu();ve();
    if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'nop-nhiem-vu',event:true});
  }
  const tre=NHIEM.h&&iso(new Date(S.nopLuc))>NHIEM.h;
  const tin=`${S.ten} đã hoàn thành: ${CFG.title}${S.kq[1]?`\nĐúng ngay lần đầu: ${S.kq[0]}/${S.kq[1]}`:''}${tre?'\n(nộp trễ hạn)':''}\nMã nộp bài:\n${S.ma}`;
  const h=hop(`<div class="nv-xong">${ic('cup')}</div><h2>Hoàn thành nhiệm vụ!</h2><p>${esc(S.ten)} · đã đọc ${CFG.sections.length} phần, làm ${CFG.items.length} câu${S.kq[1]?` · đúng ngay lần đầu <b>${S.kq[0]}/${S.kq[1]}</b>`:''}${tre?' · <b>trễ hạn</b>':''}</p>
    <p><b>Bước cuối:</b> bấm nút dưới đây rồi <b>dán vào Zalo gửi thầy cô</b>.</p>
    <textarea class="nv-ma" readonly rows="4" aria-label="Tin nhắn kèm mã nộp bài">${esc(tin)}</textarea>
    <div class="nv-nut"><button type="button" class="nv-btn chinh" data-c>${ic('chep')} Chép để gửi</button><button type="button" class="nv-btn" data-x>Đóng</button><button type="button" class="nv-btn mo" data-lai>Làm lại từ đầu</button></div>`);
  h.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c)chep(tin,c);
    if(e.target.closest('[data-x]'))h.remove();
    const l=e.target.closest('[data-lai]');if(l){if(l.dataset.chac){try{localStorage.setItem(KEY,JSON.stringify({ten:S.ten,doc:{},it:{},giay:0,lan:S.lan+1}))}catch(_){}location.reload()}else{l.dataset.chac=1;l.textContent='Bấm lần nữa để xoá và làm lại'}}});
}
function chay(){mau();new MutationObserver(mau).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.body.classList.add('nv-on');
  CFG.sections.forEach(s=>{const n=(s.el.innerText||s.el.textContent||'').length;s.can=Math.max(3,Math.min(20,Math.round(n/35)));s.el.classList.add('nv-sec');s.el.dataset.nv='Chưa đọc'});
  dock=document.createElement('div');dock.className='nv-dock';
  dock.innerHTML=`<div class="nv-thanh"><i></i></div><div class="nv-dong"><span class="nv-ten">${esc(S.ten)}</span><span${CFG.chep?' hidden':''}>Đã đọc <b id="nvD"></b></span><span>${CFG.chep?'Đã viết':'Bài tập'} <b id="nvL"></b></span><button type="button" class="nv-btn" id="nvNop"></button></div>`;
  document.body.appendChild(dock);
  const cao=()=>document.documentElement.style.setProperty('--nv-cao',dock.offsetHeight+'px');new ResizeObserver(cao).observe(dock);cao();dock.querySelector('#nvNop').addEventListener('click',()=>S.ma?nop():nop());
  ve();setInterval(nhip,1000);
}
function bat(cfg){
  if(!NHIEM||CFG)return false;CFG=cfg;KEY='nv:'+NHIEM.i+':'+location.pathname;
  try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(S&&S.ten){chay();return true}
  S=null;
  const h=hop(`<div class="nv-xong">${ic('sach')}</div><h2>Nhiệm vụ học tập <span>学习任务</span></h2><p class="nv-bai">${esc(cfg.title)}</p>
    ${NHIEM.l||NHIEM.h?`<p>${NHIEM.l?`<b>${esc(NHIEM.l)}</b>`:''}${NHIEM.l&&NHIEM.h?' · ':''}${NHIEM.h?`Hạn nộp <b>${ngay(NHIEM.h)}</b>`:''}</p>`:''}
    <ol class="nv-ds">${cfg.chep?`<li>Xem từng từ mới (<b>${cfg.items.length} từ</b>), bấm vào chữ để xem nét viết.</li><li>Viết từ đó vào vở tập viết rồi bấm <b>Em viết xong</b>.</li><li>Chép hết các từ, <b>nộp vở tập viết cho cô</b>.</li>`:`<li>Đọc hết <b>${cfg.sections.length} phần</b> của bài (đọc lướt sẽ chưa được tính).</li><li>Làm hết <b>${cfg.items.length} câu</b> bài tập.</li><li>Bấm <b>Nộp bài</b>, chép mã gửi thầy cô qua Zalo.</li>`}</ol>
    <label class="nv-lb" for="nvTen">Họ và tên của em</label><input id="nvTen" class="nv-in" maxlength="40" autocomplete="name" placeholder="Nguyễn Văn A">
    <div class="nv-nut"><button type="button" class="nv-btn chinh" data-bd>Bắt đầu</button></div><p class="nv-nho" id="nvBao" hidden>Em gõ họ tên (ít nhất 2 chữ cái) rồi bấm Bắt đầu nhé.</p>`,'cong');
  const vao=()=>{const t=h.querySelector('#nvTen').value.trim().replace(/\s+/g,' ');if(t.length<2){h.querySelector('#nvBao').hidden=false;h.querySelector('#nvTen').focus();return}
    let cu=null;try{cu=JSON.parse(localStorage.getItem(KEY))}catch(e){}
    S={ten:t,doc:{},it:{},giay:0,lan:(cu&&cu.lan)||1};luu();h.remove();chay()};
  h.querySelector('[data-bd]').addEventListener('click',vao);h.querySelector('#nvTen').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)vao()});
  return true;
}

// ---------- NGHE VIẾT: từ và câu có âm thanh của bài giáo trình đang mở ----------
// Đọc thẳng dữ liệu của bài (AUD, VAUD, SEG, W1, W2, D1, D2 khai báo bằng const nên gọi theo tên, không qua window)
const SAI_MOC=[];   // đường dẫn bài có mốc cắt câu (SEG) lệch âm thanh, tạm không cho giao câu (TTTC Bài 7 đã sửa 30/11/2026)
function nguonNghe(){
  if(!document.getElementById('dict'))return null;
  const khoaCau=SAI_MOC.some(x=>location.pathname.includes(x));
  const lay=f=>{try{return f()}catch(e){return undefined}};
  const A=lay(()=>AUD)||{},V=lay(()=>VAUD)||{},G=lay(()=>SEG)||{};
  const gon=h=>String(h==null?'':h).replace(/<sup[^>]*>.*?<\/sup>/g,'').replace(/<[^>]+>/g,'').trim();
  const tu=[],cau=[],da=new Set();
  [lay(()=>W1),lay(()=>W2)].forEach(W=>(W||[]).forEach(x=>{if(V[x.w]&&V[x.w]!=='tts'&&!da.has(x.w)){da.add(x.w);tu.push({a:x.w,py:x.py,vi:gon(x.vi),src:V[x.w]})}}));
  if(!khoaCau)[[lay(()=>D1),'k1'],[lay(()=>D2),'k2']].forEach(([D,k])=>(D||[]).filter(r=>r[0]!=='__stage').forEach((r,i)=>{const seg=(G[k]||[])[i];if(A[k]&&seg)cau.push({a:gon(r[2]),py:gon(r[3]),vi:gon(r[4]),src:A[k],seg})}));
  /* câu để DỊCH Việt – Trung: chỉ cần chữ Hán + nghĩa; có âm thanh đúng mốc thì cho nghe sau khi trả lời */
  const dich=[];
  [[lay(()=>D1),'k1'],[lay(()=>D2),'k2']].forEach(([D,k])=>(D||[]).filter(r=>r[0]!=='__stage').forEach((r,i)=>{const a=gon(r[2]),vi=gon(r[4]),seg=(G[k]||[])[i],co=!khoaCau&&A[k]&&seg;
    if(/[\u3400-\u9fff]/.test(a)&&vi)dich.push({a,py:gon(r[3]),vi,nguoi:/[\u3400-\u9fff]/.test(r[0]||'')&&!/[第段节]/.test(r[0])?gon(r[0]):'',src:co?A[k]:'',seg:co?seg:null})}));
  return tu.length||cau.length||dich.length?{tu,cau,dich,khoaCau}:null}

// ---------- NGỮ ÂM & TỪ MỚI: bài có âm đọc theo thanh (1:…) và bảng ghép âm (p:…) mới giao được (汉语教程) ----------
function nguonAm(){let k=[];try{k=Object.keys(VAUD)}catch(e){}
  const p=k.filter(x=>x.startsWith('p:')).map(x=>x.slice(2));if(!p.length||!k.some(x=>x.startsWith('1:')))return null;
  return {cap:p.some(s=>s.endsWith('n')&&p.includes(s+'g'))?'-n / -ng':'b/p · d/t · g/k'}}

// ---------- CHÉP TỪ VỰNG (汉语教程): từ mới của bài có đủ nét viết ----------
function nguonChep(){
  if(!/\/hanyu-jiaocheng\//.test(location.pathname))return null;
  let W=[],V={},T={};try{W=W1;T=STROKES;V=VAUD}catch(e){}
  const da=new Set(),ra=[];W.forEach(x=>{const chu=String(x.w).match(/[\u3400-\u9fff]/g)||[];
    if(!chu.length||da.has(x.w)||!chu.every(c=>T[c]))return;da.add(x.w);
    ra.push({w:x.w,py:x.py,vi:String(x.vi||'').replace(/<[^>]+>/g,''),src:V[x.w]&&V[x.w]!=='tts'?V[x.w]:'',chu,net:chu.reduce((a,c)=>a+T[c].s.length,0)})});
  return ra.length?ra:null}

/* Link v:'chep' (30/12/2026, cô chọn "giao thẳng phần từ trong bài"): chỉ để lại các trang từ mới (.wc) của chính bài, mở sẵn tab chữ có nét viết.
   Viết xong từ nào thì bấm nút dưới từ đó; đủ hết thì hiện lời dặn nộp vở tập viết (không mã, không ảnh). Không chấm điểm, KHÔNG ghi số lần chép. */
function chepTu(slides,tenBai){
  const co=new Set((nguonChep()||[]).map(x=>x.w)),ds=slides.map(s=>({s,w:s.querySelector('.wc')&&(s.querySelector('.wc .w')||{}).textContent})).filter(x=>x.w&&co.has(x.w=x.w.trim()));
  if(!ds.length)return false;
  const st=document.createElement('style');st.textContent='body.nv-chep #deck>.slide:not(.nv-tu){display:none!important}body.nv-chep #tToc,body.nv-chep #tvBtn{display:none!important}'
    +'.nv-viet{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px 16px;margin-top:18px;font:600 15px/1.4 "Be Vietnam Pro",system-ui,sans-serif}.nv-viet .nv-btn{min-height:48px}.nv-viet.nv-done{box-shadow:none}.nv-viet.nv-done .nv-btn{background:var(--nv-xong);border-color:var(--nv-xong);color:#fff}';
  document.head.append(st);document.body.classList.add('nv-chep');
  const items=ds.map((x,i)=>{x.s.classList.add('nv-tu');try{initSlide(x.s)}catch(e){}
    const t=[...x.s.querySelectorAll('.ctab')].find(b=>!b.classList.contains('tab-anh'));if(t)t.click();
    const d=document.createElement('div');d.className='nv-viet';d.innerHTML='<span>Xem nét chữ, viết từ này vào vở tập viết</span><button type="button" class="nv-btn chinh">'+ic('but')+' Em viết xong</button>';
    (x.s.querySelector('.inner')||x.s).append(d);
    const it={id:'v'+(i+1),el:d,label:x.w},b=d.querySelector('button'),xong=()=>{b.innerHTML=ic('tick')+' Đã viết xong'};
    b.addEventListener('click',()=>{const cu=daLam(it.id);ghi(it.id,{xong:true});xong();const n=ds[i+1];if(!cu&&n)setTimeout(()=>n.s.scrollIntoView({behavior:'smooth',block:'start'}),350)});
    it.xong=xong;return it});
  bat({title:'Chép từ vựng · '+tenBai,sections:[],items,chep:true});
  if(S)items.forEach(it=>{if(daLam(it.id))it.xong()});
  return true}

// ---------- BÀI GIÁO TRÌNH KHUNG SLIDE (shared/kit) ----------
function khungSlide(){
  const deck=document.getElementById('deck');if(!deck)return;
  const slides=[...deck.querySelectorAll(':scope > section.slide')];if(!slides.length)return;
  const tenBai=document.title.split(/\s[–|]\s/)[0].trim();
  if(!NHIEM)return;
  if(NHIEM.v==='am'){const s=document.createElement('script');s.src='/chung/nhiem-vu-am.js?v=3e07ec49';document.head.append(s);return}   // giao riêng ngữ âm & từ mới
  if(NHIEM.v==='nghe'||NHIEM.v==='dich'){const s=document.createElement('script');s.src='/chung/nhiem-vu-nghe.js?v=6f5422f3';document.head.append(s);return}   // giao riêng nghe viết / dịch Việt – Trung
  const cuon=document.getElementById('mScroll');if(cuon&&cuon.getAttribute('aria-pressed')!=='true')cuon.click();   // nhiệm vụ: đọc kiểu cuộn
  if(NHIEM.v==='chep'&&chepTu(slides,tenBai))return;   // giao phần từ mới: xem từng từ, viết theo vào vở
  const HN=/\/hanyu-jiaocheng\//.test(location.pathname),lay=f=>{try{return f()}catch(e){return undefined}};   // 汉语教程: trang bài tập không có h2, lấy tên trang ở SL
  const ten=s=>{const h=s.querySelector('h1,h2'),i=slides.indexOf(s),t=HN&&!h&&(lay(()=>SL)||[])[i];return (h?h.textContent:t?String(t.title).replace(/<[^>]+>/g,''):'').trim().slice(0,40)||'Trang '+(i+1)};
  // nhiều trang không tự tô đáp án đã bấm: tô viền để học viên biết mình đã chọn (không báo đúng / sai)
  const kieu=document.createElement('style');kieu.textContent='.opt.nv-chon-r,.slot.nv-chon-r{outline:3px solid #3B87D6;outline-offset:1px}';document.head.append(kieu);
  const items=[];let n=0;
  const them=(el,s,loai)=>{const it={id:'k'+(++n),el,label:ten(s)+' · câu '+(items.filter(x=>x.s===s).length+1),s,loai};items.push(it);return it};
  /* 汉语教程 (29/12/2026): nối từ với ảnh, ghép cụm từ / hỏi đáp, xếp thành câu cũng là câu phải làm. Mã riêng 'a…' để mã 'k…' của bài làm dở không lệch.
     Chỉ chấm lần đầu; nối nhầm thì ghi là sai rồi vẫn phải nối đúng mới xong. Nhận kết quả qua lớp .chon / .dung / .sai của khung bài. */
  const laiHN=[];let na=0;
  const themHN=(el,s,nhan)=>{const it={id:'a'+(++na),el,label:ten(s)+' · '+nhan,s,loai:'ghep'};items.push(it);return it};
  function ghepHN(s){
    s.querySelectorAll('.noia').forEach(g=>{const m={};g.querySelectorAll('.noia-o').forEach(o=>{m[o.dataset.w]=themHN(g,s,o.dataset.w)});
      g.addEventListener('click',e=>{const b=e.target.closest('.noia-the,.noia-o'),c=g.querySelector('.chon');if(!b||!c||b.classList.contains('dung'))return;
        const la=b.classList.contains('noia-the');if(c===b||c.classList.contains('noia-the')===la)return;
        const w=(la?b:c).dataset.w,o=(la?c:b).dataset.w,it=m[w];if(it)ghi(it.id,w===o?{xong:true,dung:true,v:1}:{dung:false,tl:w+' → ảnh '+o})},true);
      laiHN.push(()=>Object.keys(m).forEach(w=>{if(!daLam(m[w].id))return;const tim=k=>[...g.querySelectorAll(k)].find(x=>x.dataset.w===w&&!x.classList.contains('dung')),t=tim('.noia-the'),o=tim('.noia-o');if(t&&o){t.click();o.click()}}))});
    // nghe rồi chọn ảnh: chỉ biết từ đang hỏi khi đã chọn đúng (.dung), lúc đó xem trước đấy có chọn nhầm (.sai) không; mở lại trang thì trò bắt đầu lượt mới, câu đã xong vẫn tính
    s.querySelectorAll('.ngh').forEach(g=>{const m={};(lay(()=>Object.keys(ANH).filter(w=>VAUD[w]))||[]).forEach(w=>{m[w]=themHN(g,s,w)});
      document.addEventListener('click',e=>{const b=e.target.closest('.ngh-o');if(!b||!g.contains(b))return;const d=g.querySelector('.ngh-luoi .dung'),it=d&&m[d.dataset.w];if(!it||daLam(it.id))return;
        const x=g.querySelector('.ngh-luoi .sai');if(x)ghi(it.id,{dung:false,tl:'nghe '+d.dataset.w+' → ảnh '+x.dataset.w});ghi(it.id,{xong:true,dung:true,v:1})})});
    const T=s.querySelector('#ccT'),P_=s.querySelector('#ccP'),cap=T&&P_&&(lay(()=>CC_GHEP)||{}).cap;
    if(cap){const g=T.parentNode,ds=cap.map(x=>themHN(g,s,x[0]));let c=null;
      g.addEventListener('click',e=>{const b=e.target.closest('.cc-o');c=b&&!b.classList.contains('dung')?g.querySelector('.chon'):null},true);   // bấm vào ô đã ghép xong thì không tính
      g.addEventListener('click',e=>{const b=e.target.closest('.cc-o');if(!b||!c||b===c||b.parentNode===c.parentNode||(b.parentNode!==T&&b.parentNode!==P_))return;
        const t=b.parentNode===T?b:c,p=t===b?c:b,it=ds[[...T.children].indexOf(t)];if(!it||p.classList.contains('chon'))return;
        ghi(it.id,t.classList.contains('dung')?{xong:true,dung:true,v:1}:{dung:false,tl:t.textContent+' → '+p.textContent})});
      laiHN.push(()=>ds.forEach((it,i)=>{if(!daLam(it.id))return;const t=T.children[i],p=[...P_.children].find(x=>x.textContent===cap[i][2]&&!x.classList.contains('dung'));if(t&&p&&!t.classList.contains('dung')){t.click();p.click()}}))}
    const C=s.querySelector('#ccC'),cau=C&&lay(()=>CC_CAU);
    if(cau&&cau.length){const ds=cau.map((x,i)=>themHN(C,s,'câu '+(i+1)));
      C.addEventListener('click',e=>{const d=e.target.closest('.cc-dong'),it=d&&ds[[...C.children].indexOf(d)];if(!it||!e.target.closest('.cc-o')||!/ (dung|sai)$/.test(' '+d.className))return;
        const v=[...d.querySelectorAll('.cc-xep .cc-o')].map(x=>x.textContent);ghi(it.id,{xong:true,dung:d.classList.contains('dung'),tl:v.join(''),v})});
      laiHN.push(()=>ds.forEach((it,i)=>{const v=daLam(it.id)&&S.it[it.id].v,d=C.children[i];if(!Array.isArray(v)||!d)return;v.forEach(t=>{const x=[...d.querySelectorAll('.cc-roi .cc-o')].find(y=>y.textContent===t);if(x)x.click()})}))}
  }
  slides.forEach(s=>{
    if(HN)ghepHN(s);
    s.querySelectorAll('.opts,.pos').forEach(g=>{const it=them(g.closest('.qi,.q')||g,s,'chon');it.g=g;
      g.addEventListener('click',e=>{const o=e.target.closest('.opt,.slot');if(o){g.querySelectorAll('.opt,.slot').forEach(x=>x.classList.toggle('nv-chon-r',x===o));ghi(it.id,{xong:true,dung:o.hasAttribute('data-ok'),tl:o.textContent.trim(),v:[...g.querySelectorAll('.opt,.slot')].indexOf(o)})}})});
    s.querySelectorAll('input.fill').forEach(f=>{const it=them(f.closest('.blank')||f,s,'dien');it.f=f;const a=f.dataset.a||'';
      const nhan=()=>{const v=f.value.trim();if(!v)return;const g=x=>x.replace(/[\s。，、！？!?,.：:；;“”"'（）()]/g,'');ghi(it.id,{xong:true,dung:/…/.test(a)||!a?null:g(v)===g(a),tl:v,v})};
      // ghi ngay khi đang gõ (chưa chấm), phòng khi đóng trang trước lúc rời ô
      f.addEventListener('input',e=>{const v=f.value.trim();if(v&&!e.isComposing)ghi(it.id,{xong:true,dung:null,tl:v,v})});
      f.addEventListener('compositionend',()=>{const v=f.value.trim();if(v)ghi(it.id,{xong:true,dung:null,tl:v,v})});
      f.addEventListener('change',nhan);f.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)nhan()})});
    // bài tự luận (chỉ có đáp án gợi ý): thêm ô trả lời, viết xong mới xem được đáp án
    s.querySelectorAll('.ansrow').forEach(row=>{const nhom=[];   // đúng nhóm mà khung bài gắn nút đáp án: các khối liền trước có đáp án
      for(let p=row.previousElementSibling;p&&!p.matches('.ansrow,h2.t');p=p.previousElementSibling){if(p.matches('.tip'))continue;if(!p.matches('.ans,.ansblk,[data-ok]')&&!p.querySelector('.ans,.ansblk,[data-ok]'))break;nhom.push(p)}
      const co=nhom.some(x=>x.matches('.opts,.pos')||x.querySelector('.opts,.pos,input.fill'));const btn=row.querySelector('.ansbtn');if(!btn)return;
      let cua=items.filter(it=>nhom.some(x=>x===it.el||x.contains(it.el)));
      // hoạt động nói theo nhóm (四人一组…): làm trên lớp, không bắt viết; vẫn giữ số thứ tự câu để bài làm dở không bị lệch
      if(!co&&/\/301\/on-tap-4\//.test(location.pathname)&&/人一组/.test(ten(s))){n++;return}
      if(!co){const t=document.createElement('textarea');t.className='nv-tl';t.rows=3;t.placeholder='Viết câu trả lời của em cho phần này rồi mới xem được đáp án…';t.setAttribute('aria-label','Câu trả lời của em');row.before(t);
        const it=them(t,s,'viet');cua=[it];t.addEventListener('input',()=>{const v=t.value.trim();if(v.length>=2){ghi(it.id,{xong:true,dung:null,tl:v,v:v.slice(0,2000)})}});it.o=t}
      btn.addEventListener('click',e=>{if(!coGV&&cua.some(it=>!daLam(it.id))){e.stopImmediatePropagation();e.preventDefault();row.dataset.bao='Làm xong phần này rồi mới xem đáp án nhé.';setTimeout(()=>delete row.dataset.bao,2500)}},true)});
  });
  // nút xem đáp án ngoài khung câu hỏi (nghe – viết từ, nghe – viết bài khoá, gợi ý): gõ chữ Hán rồi mới mở được
  const CHAN=[['#dShow',b=>[b.closest('.dbox')&&b.closest('.dbox').querySelector('.dinp')],'Gõ câu trả lời trước rồi mới xem đáp án nhé.'],
    ['.bks,.bkh1',b=>[b.closest('.bkr')&&b.closest('.bkr').querySelector('.bki')],'Gõ câu này trước rồi mới xem được nhé.'],
    ['#bkShow',()=>[...deck.querySelectorAll('.bki')],'Gõ hết các câu rồi mới xem tất cả đáp án nhé.']];
  document.addEventListener('click',e=>{if(coGV)return;for(const [chon,o,loi] of CHAN){const b=e.target.closest&&e.target.closest(chon);if(!b)continue;
    const ds=o(b).filter(Boolean);if(ds.length&&ds.every(i=>/[\u3400-\u9fff]/.test(i.value)))return;
    e.stopImmediatePropagation();e.preventDefault();const cu=b.parentNode.querySelector(':scope > .nv-bao');if(cu)cu.remove();
    const s=document.createElement('span');s.className='nv-bao';s.setAttribute('role','status');s.textContent=loi;b.parentNode.appendChild(s);setTimeout(()=>s.remove(),3000);return}},true);
  bat({title:tenBai,sections:slides.map(s=>({el:s,name:ten(s)})),items});
  // mở lại trang: hiện lại câu đã chọn, đã điền (bài làm trước 16/12/2026 chưa lưu v thì dò theo t)
  if(S&&laiHN.length)setTimeout(()=>{const A=HTMLMediaElement.prototype,cu=A.play,H=lay(()=>AM),hu=H&&H.play;A.play=()=>Promise.resolve();if(H)H.play=()=>{};   // bày lại ô đã ghép, không phát tiếng
    try{laiHN.forEach(f=>f())}finally{lay(()=>BT.dung());A.play=cu;if(H)H.play=hu}},60);
  if(S)items.forEach(it=>{const r=S.it[it.id];if(!r||it.loai==='ghep')return;
    if(it.g){const ds=[...it.g.querySelectorAll('.opt,.slot')];let o=ds[r.v];
      if(!o){const k=r.d===1?ds.filter(x=>x.hasAttribute('data-ok')):ds.filter(x=>r.t&&x.textContent.trim().slice(0,60)===r.t);if(k.length===1)o=k[0]}
      if(o)o.click()}
    else{const o=it.f||it.o;if(o)o.value=r.v!==undefined?r.v:r.t||''}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',khungSlide);else setTimeout(khungSlide,0);
return {loiMic,trongApp,buocMo,dangLam:!!NHIEM,laCo,bat,ghi,daLam:id=>!!S&&daLam(id),chep,loiRieng,_:{hop,esc,ic,ngay,iso,b64,un64,nenMa,bam,mau,nguonNghe,nguonAm,nguonChep,nhiem:()=>NHIEM}};
})();
