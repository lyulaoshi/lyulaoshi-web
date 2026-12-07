// BÀI NÓI "ĐÓNG VAI BÀI KHOÁ" (07/12/2026): link ?nv= mang v:'noi', d:'d1' (đoạn hội thoại), r:'A'|'B'|'' (vai).
// Học viên ghi âm từng câu của vai mình, máy ghép thành MỘT file âm thanh mang tên học viên để gửi thầy cô.
// THEO CẶP (p:1, mỗi bạn một máy): bạn thứ nhất ghi vai của mình, gửi file cho bạn cùng cặp; bạn thứ hai nạp file đó
// (nghe được giọng bạn theo từng câu), ghi vai còn lại, máy ghép thành một đoạn đối thoại đủ hai giọng.
// Mốc từng câu nằm trong khối 'llnv' cuối file WAV, nên file phải được chuyển nguyên vẹn (gửi dạng tệp).
// Web tĩnh, không máy chủ: âm thanh chỉ nằm trên máy học viên cho tới khi em tự gửi đi.
// Trang bài đặt window.NVNOI={say(chữ,giọng)->Promise, stop(), co(chữ)->bool} rồi mới nạp file này.
(function(){
const N=window.NV,B=window.NVNOI;if(!N||!B||!N._.nhiem())return;
const NV=N._.nhiem(),{hop,esc,ic,ngay,iso,mau}=N._;
const root=document.getElementById(NV.d);if(!root)return;
const TEN_BAI=document.title.split(/\s[–|]\s/)[0].trim();
const so=[...document.querySelectorAll('.dlg[id]')].indexOf(root)+1;
const chu=(l,c)=>{const e=l.querySelector(c);return e?e.textContent.trim():''};
const CAU=[...root.querySelectorAll('.line[data-who]')].map(l=>({who:l.dataset.who,sex:l.dataset.sex,say:l.dataset.say,ten:chu(l,'.ai'),hz:chu(l,'.hz'),py:chu(l,'.py'),vi:chu(l,'.vi')}));
const TEN={};CAU.forEach(c=>TEN[c.who]=c.ten);
const KEY='nv:'+NV.i+':'+location.pathname;
const coGhi=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&(window.AudioContext||window.webkitAudioContext));
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const AM={};          // số thứ tự câu -> Blob đã ghi
let REC=null,FILE=null,man=null,giuaGhep=0;

// ----- cất bản ghi trong máy để lỡ chuyển sang Zalo rồi quay lại không mất -----
const kho=()=>new Promise((ok,loi)=>{const q=indexedDB.open('nv-noi',1);q.onupgradeneeded=()=>q.result.createObjectStore('am');q.onsuccess=()=>ok(q.result);q.onerror=()=>loi(q.error)});
async function cat(i,blob){try{const d=await kho(),t=d.transaction('am','readwrite');blob?t.objectStore('am').put(blob,KEY+'#'+i):t.objectStore('am').delete(KEY+'#'+i)}catch(e){}}
async function lay(){try{const d=await kho(),s=d.transaction('am').objectStore('am');
  await Promise.all(CAU.map((c,i)=>new Promise(ok=>{const q=s.get(KEY+'#'+i);q.onsuccess=()=>{if(q.result)AM[i]=q.result;ok()};q.onerror=()=>ok()})))}catch(e){}}

const CAP=!!NV.p,HZ=16000;
function wav(mau16,meta){   // mau16: Int16Array mono 16 kHz
  const them=meta?new TextEncoder().encode(JSON.stringify(meta)):null,le=them?them.length%2:0,n=mau16.length*2;
  const buf=new ArrayBuffer(44+n+(them?8+them.length+le:0)),w=new DataView(buf),viet=(p,t)=>{for(let k=0;k<t.length;k++)w.setUint8(p+k,t.charCodeAt(k))};
  viet(0,'RIFF');w.setUint32(4,buf.byteLength-8,true);viet(8,'WAVEfmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);
  w.setUint32(24,HZ,true);w.setUint32(28,HZ*2,true);w.setUint16(32,2,true);w.setUint16(34,16,true);viet(36,'data');w.setUint32(40,n,true);
  for(let k=0;k<mau16.length;k++)w.setInt16(44+k*2,mau16[k],true);
  if(them){viet(44+n,'llnv');w.setUint32(48+n,them.length,true);new Uint8Array(buf,52+n).set(them)}
  return buf;
}
// file của bạn -> {ten, vai, am:{số câu: Blob}}; ném lỗi bằng câu nói cho học viên
async function docFileBan(f){
  const LA='File này không phải file ghi âm bài nói, hoặc đã bị đổi khi chuyển. Em nhờ bạn gửi lại dạng tệp nhé.';
  let meta=null,data=null;
  try{const buf=await f.arrayBuffer(),w=new DataView(buf),chu=p=>String.fromCharCode(...new Uint8Array(buf,p,4));
    if(chu(0)!=='RIFF'||chu(8)!=='WAVE')throw 0;
    for(let p=12;p+8<=buf.byteLength;){const t=chu(p),n=w.getUint32(p+4,true);
      if(t==='data')data=new Int16Array(buf.slice(p+8,p+8+n));
      if(t==='llnv')meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,p+8,n)));
      p+=8+n+n%2}
  }catch(e){throw LA}
  if(!meta||!data||!Array.isArray(meta.c))throw LA;
  if(meta.b!==location.pathname||meta.d!==NV.d)throw 'File này là của bài khác. Em kiểm tra lại với bạn nhé.';
  if(meta.ghep)throw 'File này đã ghép đủ hai bạn rồi, chỉ cần gửi cho thầy cô.';
  const am={};meta.c.forEach(([i,a,b])=>{if(CAU[i]&&CAU[i].who===meta.v&&b>a)am[i]=new Blob([wav(data.subarray(a,b))],{type:'audio/wav'})});
  if(!TEN[meta.v]||CAU.some((c,i)=>c.who===meta.v&&!am[i]))throw 'File của bạn chưa đủ câu. Em nhờ bạn gửi lại nhé.';
  return {ten:String(meta.n||'bạn cùng cặp').slice(0,40),vai:meta.v,am};
}

const cuaEm=()=>CAU.map((c,i)=>i).filter(i=>CAU[i].who===S.vai);
const duBan=()=>!S.ban||CAU.every((c,i)=>c.who!==S.ban.vai||AM[i]);
const daGhi=()=>cuaEm().filter(i=>AM[i]);

// ----- hướng dẫn cho học viên -----
const ol=ds=>`<ol class="nv-ds">${ds.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const MOT=['Bấm <b>Ghi âm</b> ở câu của em, đọc xong bấm <b>Dừng ghi</b>. Lần đầu máy hỏi dùng micro thì chọn <b>Cho phép</b>.',
  'Bấm nút phát để nghe lại. Chưa ưng thì bấm <b>Ghi lại</b>.',
  'Ghi đủ các câu, bấm <b>Gửi cho thầy cô</b>, chọn Zalo rồi chọn người nhận.'];
const TRUOC=['Chọn vai, gõ họ tên, bấm <b>Bắt đầu</b>.',MOT[0],MOT[1],
  'Ghi đủ các câu, bấm <b>Gửi cho bạn cùng cặp</b>, chọn Zalo rồi chọn bạn. Đừng đổi tên hay chỉnh sửa tệp.'];
const SAU=['Mở Zalo, <b>lưu tệp bạn gửi về máy</b> (bấm giữ vào tệp, chọn lưu về máy; iPhone lưu vào ứng dụng <b>Tệp</b>).',
  'Mở link bài nói, bấm <b>Chọn file của bạn</b> và chọn tệp vừa lưu. Máy tự giao em vai còn lại.',
  'Gõ họ tên, bấm <b>Bắt đầu</b>. Nghe giọng bạn ở từng câu rồi ghi câu đáp của em.',
  'Ghi đủ các câu, bấm <b>Gửi cho thầy cô</b>. Tệp gửi đi có giọng của cả hai bạn.'];
const SUCO=()=>`<details class="nvg-suco"><summary>Gặp trục trặc?</summary><ul class="nv-ds">
  <li><b>Không ghi âm được:</b> mở link bằng Safari (iPhone) hoặc Chrome (Android), không mở ngay trong Zalo, và cho phép dùng micro.</li>
  <li><b>Bấm Gửi mà không thấy Zalo:</b> bấm <b>Tải file</b>, rồi mở Zalo gửi tệp đó.</li>
  ${CAP?'<li><b>Máy báo file không đọc được:</b> nhờ bạn gửi lại, gửi dạng tệp, rồi lưu lại về máy.</li>':''}
  <li><b>Lỡ thoát ra:</b> mở lại link bằng đúng trình duyệt đã ghi, bản ghi thường vẫn còn.</li></ul></details>`;
const huongDan=()=>CAP?`<p class="nvg-ai-lam">Bạn ghi trước</p>${ol(TRUOC)}<p class="nvg-ai-lam">Bạn ghi sau</p>${ol(SAU)}`:ol(['Gõ họ tên'+(NV.r?'':', chọn vai')+', bấm <b>Bắt đầu</b>.',...MOT]);
// trong màn làm bài: chỉ các bước của đúng người đang làm
const buocCuaEm=()=>!CAP?MOT:S.ban?['Bấm nút phát dưới chữ <b>Giọng của '+esc(S.ban.ten)+'</b> để nghe bạn nói.',MOT[0],MOT[1],SAU[3]]:TRUOC.slice(1);

// ----- cổng vào: họ tên (và vai nếu thầy cô để em tự chọn) -----
function cong(){
  const vai=Object.keys(TEN).sort(),chon=!CAP&&NV.r&&TEN[NV.r]?NV.r:'';
  const soCau=v=>CAU.filter(c=>c.who===v).length;
  const h=hop(`<div class="nv-xong">${ic('mic')}</div><h2>Bài nói: đóng vai${CAP?' theo cặp':''} <span>角色扮演</span></h2><p class="nv-bai">${esc(TEN_BAI)} · Bài khoá ${so}</p>
    ${NV.l||NV.h?`<p>${NV.l?`<b>${esc(NV.l)}</b>`:''}${NV.l&&NV.h?' · ':''}${NV.h?`Hạn nộp <b>${ngay(NV.h)}</b>`:''}</p>`:''}
    ${huongDan()}${SUCO()}
    ${coGhi?'':'<p role="alert"><b>Trình duyệt này không ghi âm được.</b> Em chép link rồi mở bằng Safari (iPhone) hoặc Chrome (Android) nhé.</p>'}
    ${/Zalo|FBAN|FBAV|Instagram/i.test(navigator.userAgent)&&coGhi?'<p class="nv-nho">Em đang mở trong ứng dụng. Nếu không ghi âm được, hãy mở link bằng Safari hoặc Chrome.</p>':''}
    ${CAP?`<span class="nv-lb">Bạn cùng cặp đã gửi file cho em?</span><label class="nv-btn nvg-chon">${ic('tai-ve')} <span>Chọn file của bạn</span><input type="file" accept=".wav,audio/wav,audio/x-wav" data-file></label><p class="nv-nho" data-ban>Chưa có file thì em là người ghi trước: chọn vai bên dưới.</p>`:''}
    ${chon?`<p>Em đóng vai <b>${esc(TEN[chon])}</b> (${soCau(chon)} câu).</p>`:`<span class="nv-lb" data-lbvai>Em chọn vai</span><div class="nv-chon" role="group" aria-label="Chọn vai">${vai.map(v=>`<button type="button" data-vai="${v}" aria-pressed="false">${esc(TEN[v])} · ${soCau(v)} câu</button>`).join('')}</div>`}
    <label class="nv-lb" for="nvTen">Họ và tên của em</label><input id="nvTen" class="nv-in" maxlength="40" autocomplete="name" placeholder="Nguyễn Văn A">
    <div class="nv-nut"><button type="button" class="nv-btn chinh" data-bd>Bắt đầu</button><button type="button" class="nv-btn" data-link>${ic('link')} Chép link</button></div>
    <p class="nv-nho" id="nvBao" role="alert" hidden></p>`,'cong');
  let v=chon,ban=null;const bao=t=>{const p=h.querySelector('#nvBao');p.textContent=t;p.hidden=!t};
  const chonVai=x=>{v=x;h.querySelectorAll('[data-vai]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vai===x))};
  const file=h.querySelector('[data-file]');
  if(file)file.addEventListener('change',async()=>{const f=file.files[0];if(!f)return;const p=h.querySelector('[data-ban]');
    try{ban=await docFileBan(f);bao('');const con=vai.find(x=>x!==ban.vai);chonVai(con);
      p.innerHTML=`Đã nhận file của <b>${esc(ban.ten)}</b> (vai ${esc(TEN[ban.vai])}). Em đóng vai <b>${esc(TEN[con])}</b>.`}
    catch(e){ban=null;bao(typeof e==='string'?e:'Chưa đọc được file này.')}
    h.querySelectorAll('[data-vai]').forEach(b=>b.disabled=!!ban&&b.dataset.vai===ban.vai);file.value=''});
  const vao=()=>{const t=h.querySelector('#nvTen').value.trim().replace(/\s+/g,' ');
    if(!v){bao('Em chọn một vai trước nhé.');return}
    if(t.length<2){bao('Em gõ họ tên (ít nhất 2 chữ cái) rồi bấm Bắt đầu nhé.');h.querySelector('#nvTen').focus();return}
    S={ten:t,vai:v};
    if(ban){S.ban={ten:ban.ten,vai:ban.vai};Object.keys(ban.am).forEach(i=>{AM[i]=ban.am[i];cat(i,ban.am[i])})}
    luu();h.remove();chay()};
  h.addEventListener('click',e=>{const b=e.target.closest('[data-vai]');
    if(b){chonVai(b.dataset.vai);return}
    const l=e.target.closest('[data-link]');if(l){N.chep(location.href,l);return}
    if(e.target.closest('[data-bd]'))vao()});
  h.querySelector('#nvTen').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)vao()});
}

// ----- màn làm bài -----
function chay(){
  mau();new MutationObserver(mau).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  man=document.createElement('div');man.className='nvg';
  const NHAN=CAP&&!S.ban?'Gửi cho bạn cùng cặp':'Gửi cho thầy cô';
  const moSan=!daGhi().length;
  man.innerHTML=`<header class="nvg-dau"><b>${esc(TEN_BAI)} · Bài khoá ${so}</b><span>${esc(S.ten)} · vai <b>${esc(TEN[S.vai])}</b>${S.ban?` · cùng <b>${esc(S.ban.ten)}</b>`:''}${NV.h?' · hạn '+ngay(NV.h):''}</span><button type="button" class="nvg-lai" data-lai>${CAP?'Đổi vai, làm lại':'Làm lại từ đầu'}</button></header>
    <ol class="nvg-ds"><li class="nvg-hd"><details${moSan?' open':''}><summary>${ic('hoi-thoai')} Cách làm</summary>${ol(buocCuaEm())}${SUCO()}</details></li>${CAU.map((c,i)=>{const em=c.who===S.vai,am=B.co(c.say);
      return `<li class="${em?'em':'ban'}" data-i="${i}"><span class="nvg-ai">${esc(c.ten)}${em?' (em)':''}</span><div class="nvg-bb">
        <p class="nvg-hz" lang="zh-CN">${esc(c.hz)}</p><p class="nvg-py">${esc(c.py)}</p><p class="nvg-vi">${esc(c.vi)}</p>
        <div class="nvg-nut">${em?`<button type="button" class="nvg-ghi" data-ghi>${ic('mic')}<span>Ghi âm</span></button>`:''}
        ${am?`<button type="button" data-nghe>${ic('loa')}<span>${em?'Nghe mẫu':S.ban?'Băng gốc':'Nghe'}</span></button>`:''}
        <button type="button" data-goiy aria-pressed="false">${ic('mat')}<span>Pinyin, nghĩa</span></button></div></div></li>`}).join('')}</ol>
    <footer class="nvg-chan"><div class="nvg-thanh"><i></i></div><div class="nvg-hang"><span>Đã ghi <b class="nvg-so"></b> câu</span><span class="nvg-tb" role="status"></span>
      <button type="button" class="nv-btn" data-tai hidden>${ic('tai-ve')} Tải file</button><button type="button" class="nv-btn chinh" data-gui>${ic('gui')} ${NHAN}</button></div></footer>`;
  document.body.classList.add('nvg-on');document.body.appendChild(man);
  man.addEventListener('click',e=>{
    const li=e.target.closest('li[data-i]'),i=li?+li.dataset.i:-1;
    if(e.target.closest('[data-ghi]'))ghiAm(i);
    else if(e.target.closest('[data-nghe]')){if(REC)return;dungHet();B.say(CAU[i].say,CAU[i].sex)}
    else if(e.target.closest('[data-goiy]')){const b=e.target.closest('[data-goiy]');b.setAttribute('aria-pressed',li.classList.toggle('hien'))}
    else if(e.target.closest('[data-gui]'))gui();
    else if(e.target.closest('[data-tai]'))taiVe();
    else if(e.target.closest('[data-lai]'))lamLai(e.target.closest('[data-lai]'));
  });
  man.addEventListener('play',e=>{B.stop();man.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})},true);
  lay().then(()=>{daGhi().forEach(gan);
    if(S.ban){CAU.forEach((c,i)=>{if(c.who===S.ban.vai&&AM[i])ganBan(i)});
      if(!duBan())man.querySelector('.nvg-tb').textContent='Máy không còn giữ file của bạn. Em bấm "Đổi vai, làm lại" rồi chọn lại file.'}
    ve()});
}
async function lamLai(b){
  if(REC)return;
  if(!b.dataset.chac){b.dataset.chac=1;b.textContent='Bấm lần nữa để xoá bản ghi';setTimeout(()=>{delete b.dataset.chac;b.textContent=CAP?'Đổi vai, làm lại':'Làm lại từ đầu'},4000);return}
  await Promise.all(CAU.map((c,i)=>cat(i,null)));try{localStorage.removeItem(KEY)}catch(e){}location.reload()}
function ganBan(i){const li=man.querySelector(`li[data-i="${i}"]`);if(li.querySelector('audio'))return;
  const p=document.createElement('span');p.className='nvg-giong';p.textContent='Giọng của '+S.ban.ten;
  const a=document.createElement('audio');a.controls=true;a.preload='metadata';a.src=URL.createObjectURL(AM[i]);li.querySelector('.nvg-bb').append(p,a)}
function dungHet(){B.stop();man.querySelectorAll('audio').forEach(a=>a.pause())}
function gan(i){const li=man.querySelector(`li[data-i="${i}"]`);let a=li.querySelector('audio');
  if(!a){a=document.createElement('audio');a.controls=true;a.preload='metadata';li.querySelector('.nvg-bb').appendChild(a)}
  if(a.src)URL.revokeObjectURL(a.src);a.src=URL.createObjectURL(AM[i]);li.classList.add('xong');
  li.querySelector('[data-ghi] span').textContent='Ghi lại'}
function ve(){if(!man||!S)return;const n=daGhi().length,t=cuaEm().length;
  man.querySelector('.nvg-so').textContent=n+'/'+t;man.querySelector('.nvg-thanh i').style.width=(n/t*100)+'%';
  man.querySelector('[data-gui]').classList.toggle('san',n===t);
  if(n<t){FILE=null;man.querySelector('[data-tai]').hidden=true;man.querySelector('.nvg-tb').textContent=''}
  else if(!FILE&&duBan())ghep()}

async function ghiAm(i){
  const li=man.querySelector(`li[data-i="${i}"]`);
  if(REC){const cu=REC.i;REC.r.stop();if(cu===i)return;return}   // đang ghi: bấm lần nữa để dừng trước
  if(!coGhi){alert('Trình duyệt này không ghi âm được. Em mở link bằng Safari hoặc Chrome nhé.');return}
  dungHet();REC={i,r:{stop(){}}};   // giữ chỗ trong lúc chờ máy cho dùng micro
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}
  catch(e){REC=null;alert('Chưa ghi âm được vì máy chưa cho dùng micro. Em cho phép dùng micro trong cài đặt trình duyệt rồi thử lại nhé.');return}
  const b=li.querySelector('[data-ghi]'),manh=[];let r;
  try{r=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());REC=null;alert('Máy này chưa ghi âm được. Em thử bằng Safari hoặc Chrome nhé.');return}
  const hen=setTimeout(()=>{if(r.state!=='inactive')r.stop()},60000);
  r.ondataavailable=e=>{if(e.data&&e.data.size)manh.push(e.data)};
  r.onstop=()=>{clearTimeout(hen);stream.getTracks().forEach(t=>t.stop());REC=null;b.classList.remove('dang');
    const blob=new Blob(manh,{type:r.mimeType||'audio/webm'});
    if(blob.size<800){b.querySelector('span').textContent=AM[i]?'Ghi lại':'Ghi âm';man.querySelector('.nvg-tb').textContent='Chưa thu được tiếng, em ghi lại nhé.';return}
    AM[i]=blob;FILE=null;cat(i,blob);gan(i);ve()};
  r.start();REC={i,r};b.classList.add('dang');b.querySelector('span').textContent='Dừng ghi';
}

// ----- ghép các câu (có bạn cùng cặp thì đủ hai vai, đúng thứ tự hội thoại) thành một file WAV 16 kHz, cách nhau 0,7 giây -----
async function ghep(){
  const luot=++giuaGhep,tb=man.querySelector('.nvg-tb');tb.textContent='Đang ghép file…';
  try{
    const AC=window.AudioContext||window.webkitAudioContext,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,ctx=new AC();
    const ds=S.ban?CAU.map((c,i)=>i):cuaEm(),buf=[];
    for(const i of ds){const ab=await AM[i].arrayBuffer();buf.push(await new Promise((ok,loi)=>{const p=ctx.decodeAudioData(ab,ok,loi);if(p&&p.then)p.then(ok,loi)}))}
    if(ctx.close)ctx.close();
    const NGHI=.7,dai=buf.reduce((s,b)=>s+b.duration+NGHI,0),o=new OC(1,Math.ceil(dai*HZ),HZ),moc=[];
    let t=0;buf.forEach((b,k)=>{const n=o.createBufferSource();n.buffer=b;n.connect(o.destination);n.start(t);moc.push([ds[k],Math.round(t*HZ),Math.round((t+b.duration)*HZ)]);t+=b.duration+NGHI});
    const ra=await new Promise((ok,loi)=>{o.oncomplete=e=>ok(e.renderedBuffer);const p=o.startRendering();if(p&&p.catch)p.catch(loi)});
    if(luot!==giuaGhep||daGhi().length<cuaEm().length)return;
    const d=ra.getChannelData(0),m=new Int16Array(d.length);
    for(let k=0;k<d.length;k++){const x=Math.max(-1,Math.min(1,d[k]));m[k]=x<0?x*32768:x*32767}
    const sach=s=>s.replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim();
    const ai=S.ban?`${S.ban.ten} + ${S.ten}`:CAP?`GUI BAN - ${S.ten}`:S.ten;
    const ten=sach(`${ai} - ${NV.l?NV.l+' - ':''}Bai khoa ${so}${S.ban?'':' - vai '+TEN[S.vai]}`)+'.wav';
    FILE=new File([wav(m,{b:location.pathname,d:NV.d,v:S.vai,n:S.ten,ghep:S.ban?1:0,c:moc})],ten,{type:'audio/wav'});
    tb.textContent=`File đã sẵn sàng (${Math.round(dai)} giây)`;man.querySelector('[data-tai]').hidden=false;
  }catch(e){if(luot===giuaGhep){tb.textContent='Chưa ghép được file. Em bấm Gửi để thử lại.';FILE=null}}
}
function taiVe(){if(!FILE)return;const a=document.createElement('a');a.href=URL.createObjectURL(FILE);a.download=FILE.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  man.querySelector('.nvg-tb').textContent=CAP&&!S.ban?'Đã tải. Em mở Zalo, gửi tệp này cho bạn cùng cặp.':'Đã tải. Em mở Zalo, gửi file này cho thầy cô.'}
function dem(){if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'nop-bai-noi',event:true})}
// chia sẻ phải gọi ngay trong lúc bấm, nên file được ghép sẵn từ trước
function gui(){
  const thieu=cuaEm().filter(i=>!AM[i]);
  if(thieu.length){man.querySelector('.nvg-tb').textContent=`Em còn ${thieu.length} câu chưa ghi.`;man.querySelector(`li[data-i="${thieu[0]}"]`).scrollIntoView({behavior:'smooth',block:'center'});return}
  if(REC)return;
  if(!duBan()){man.querySelector('.nvg-tb').textContent='Thiếu file của bạn. Em bấm "Đổi vai, làm lại" rồi chọn lại file.';return}
  if(!FILE){ghep();return}
  dungHet();
  const tre=NV.h&&iso(new Date())>NV.h,goi={files:[FILE],title:FILE.name,text:CAP&&!S.ban?`${S.ten} đã ghi vai ${TEN[S.vai]}. Bạn lưu tệp này, mở link bài nói, chọn tệp rồi ghi vai còn lại.`
    :`${S.ban?S.ban.ten+' và '+S.ten:S.ten} nộp bài nói: ${TEN_BAI} · Bài khoá ${so}${S.ban?'':' · vai '+TEN[S.vai]}${tre?' (trễ hạn)':''}`};
  if(navigator.canShare&&navigator.canShare({files:[FILE]})&&navigator.share){
    navigator.share(goi).then(()=>{dem();man.querySelector('.nvg-tb').textContent=`Đã chuyển file đi. Em kiểm tra trong Zalo xem ${CAP&&!S.ban?'bạn':'thầy cô'} nhận được chưa nhé.`})
      .catch(e=>{if(e&&e.name!=='AbortError')taiVe()});
  }else{dem();taiVe()}
}

if(S&&S.ten&&TEN[S.vai]&&(CAP||!NV.r||NV.r===S.vai))chay();else{S=null;cong()}
})();
