// Phần dùng chung của hai trò thử thách: Mật thất chữ Hán (mat-that/) và Đấu trùm Quái Chữ (dau-trum/).
// Lo: bộ từ + nghĩa, chọn cấp / độ khó, 4 dạng câu hỏi, đồng hồ, âm thanh, màn kết quả, kỷ lục, giao bài.
// Nạp sau hsk-words.js, bai-data.js, chu-de.js, nghia-hsk*.js, bo-tu.js, giao-bai.js, tts.js, vuot-ai/am.js.
// Trò chỉ cần gọi TT.mo({id, lop, kyChu, ketQua…, choi(api)}).
window.TT=(function(){
const $=i=>document.getElementById(i);
const IC=(n,c)=>'<svg class="'+(c||'lli')+'" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#'+n+'"></use></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const KHO=['Vừa sức','Thử thách','Siêu khó'];

/* ---------- nút sáng / tối ---------- */
(function(){const r=document.documentElement,b=$('themeBtn');if(!b)return;
  const cur=()=>r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  const paint=()=>{b.innerHTML=IC(cur()==='dark'?'mattroi':'trang')};paint();
  b.addEventListener('click',()=>{r.dataset.theme=cur()==='dark'?'light':'dark';try{localStorage.setItem('cb-theme',r.dataset.theme)}catch(e){}paint()})})();

/* ---------- bộ từ + nghĩa tiếng Việt ---------- */
const HAN=/^\p{Script=Han}{1,6}$/u;
const gon=p=>String(p||'').toLowerCase().replace(/[\s'’-]/g,'');
let nghiaBo=null,nghiaChung=null;
function napNghia(){
  nghiaBo=new Map();nghiaChung=new Map();
  const them=(m,z,p,v)=>{if(!v)return;const k=z+'|'+gon(p);if(!m.has(k))m.set(k,v);if(!m.has(z))m.set(z,v)};
  const id=new URLSearchParams(location.search).get('bo');
  if(id){const [t,a,b]=id.split(':');
    if(t==='bai'){const bk=(window.BAI||[]).find(x=>x.id===a);(b||'').split(/[+ ]/).forEach(y=>{const l=bk&&bk.bai.find(x=>x.id===y);if(l)l.w.forEach(w=>them(nghiaBo,w[0],w[1],w[2]))})}
    if(t==='cd'){const c=(window.CHUDE||[]).find(x=>x.id===a);if(c)c.w.forEach(w=>them(nghiaBo,w[0],w[1],w[2]))}}
  Object.entries(window.BO_NGHIA||{}).forEach(([z,v])=>{if(v)nghiaBo.set(z,v)});
  (window.BAI||[]).forEach(bk=>bk.bai.forEach(l=>l.w.forEach(w=>them(nghiaChung,w[0],w[1],w[2]))));
  (window.CHUDE||[]).forEach(c=>c.w.forEach(w=>them(nghiaChung,w[0],w[1],w[2])));
}
/* nghĩa gọn cho vừa nút bấm */
function ngan(s){const goc=String(s||'').trim();let t=goc.replace(/\s*[（(][^)）]*[)）]/g,'').split(/\s*[;；]\s*/)[0].trim()||goc;
  if(t.length>26){const a=t.split(/\s*,\s*/);let r=a[0];for(let i=1;i<a.length&&(r+', '+a[i]).length<=26;i++)r+=', '+a[i];t=r}return t}
function nghia(z,p){if(!nghiaBo)napNghia();const N=window.NGHIA||{},k=z+'|'+gon(p);
  return ngan(nghiaBo.get(k)||nghiaBo.get(z)||N[z+'|'+p]||N[z]||nghiaChung.get(k)||nghiaChung.get(z)||'')}
function tuCuaCap(l){const co=new Set(),ra=[];((window.HSK||{})[l]||[]).forEach(([z,p])=>{if(!p||co.has(z)||!HAN.test(z))return;const v=nghia(z,p);if(v){co.add(z);ra.push({z,p,v})}});return ra}

/* ---------- pinyin ---------- */
const boDau=s=>String(s).normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').toLowerCase().replace(/u:/g,'v').replace(/ü/g,'v').replace(/[^a-z]/g,'');
const TELEX=/[\u0302\u0306\u031b\u0309\u0323\u0303đĐ]/;
const NA={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù','ü':'ǖǘǚǜ'};
/* đáp án nhiễu: cùng chữ cái, đổi thanh ở một hai âm */
function bienThe(p){const k=[...p.normalize('NFC')],ds=new Set(),cho=[];
  k.forEach((c,i)=>{for(const g in NA){const t=NA[g].indexOf(c);if(t>=0)cho.push([i,g,t])}});
  if(!cho.length){const i=k.findIndex(c=>NA[c]);if(i>=0)cho.push([i,k[i],-1])}
  if(!cho.length)return[];
  let thu=0;while(ds.size<3&&thu++<80){const a=k.slice(),n=1+(Math.random()<.35&&cho.length>1?1:0);
    tron(cho).slice(0,n).forEach(([i,g,t])=>{a[i]=NA[g][tron([0,1,2,3].filter(x=>x!==t))[0]]});const s=a.join('');if(s!==p.normalize('NFC'))ds.add(s)}
  return[...ds]}

/* ---------- 4 dạng câu hỏi: ve(vùng, từ, cả bộ, xong(đúng?)) → trả hàm lộ đáp án (dùng khi hết giờ) ---------- */
function chonMot(vung,xong){const nut=[...vung.querySelectorAll('.da .o')];
  const lo=()=>nut.forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('dung')});
  nut.forEach(b=>b.onclick=()=>{const ok=!!b.dataset.ok;lo();if(!ok)b.classList.add('sai');xong(ok)});return lo}
const nutDA=(ds,dung,chu,lang)=>'<div class="da">'+ds.map((x,i)=>'<button type="button" class="o"'+(x===dung?' data-ok="1"':'')+(lang?' lang="'+lang+'"':'')+'><kbd>'+(i+1)+'</kbd>'+esc(chu(x))+'</button>').join('')+'</div>';
/* hai nghĩa "đụng nhau" (hỏi / xin hỏi; cha, bố / bố) thì không đặt cùng một câu */
const manh=v=>v.toLowerCase().split(/\s*[,\/]\s*/).filter(Boolean);
const dung=(a,b)=>manh(a).some(x=>manh(b).some(y=>x===y||(' '+x+' ').includes(' '+y+' ')||(' '+y+' ').includes(' '+x+' ')));
function hoiNghia(vung,q,bo,xong){const khac=[],tr=tron(bo);
  for(const x of tr){if(khac.length===3)break;if(x.z!==q.z&&![q,...khac].some(y=>dung(x.v,y.v)))khac.push(x)}
  /* bộ từ nhỏ, nhiều nghĩa gần nhau: bù cho đủ, chỉ cần khác chữ */
  for(const x of tr){if(khac.length===3)break;if(x.z!==q.z&&x.v!==q.v&&!khac.some(y=>y.v===x.v))khac.push(x)}
  vung.innerHTML='<div class="the"><div class="to" lang="zh">'+esc(q.z)+'</div><p>Từ này nghĩa là gì?</p></div>'+nutDA(tron([q,...khac]),q,x=>x.v);
  return chonMot(vung,xong)}
function hoiThanh(vung,q,bo,xong){const dung=q.p.normalize('NFC');
  vung.innerHTML='<div class="the"><div class="to" lang="zh">'+esc(q.z)+'</div><p>'+esc(q.v)+' · đọc thế nào cho đúng thanh?</p></div>'+nutDA(tron([dung,...bienThe(q.p)]),dung,x=>x);
  return chonMot(vung,xong)}
function hoiXep(vung,q,bo,xong){const can=[...q.z];
  const nhieu=tron([...new Set(bo.flatMap(x=>[...x.z]))].filter(c=>!can.includes(c))).slice(0,Math.max(4,8-can.length)),o=tron([...can,...nhieu]);let da=[],het=false;
  vung.innerHTML='<div class="the"><div class="vi">'+esc(q.v)+'</div><p>Bấm các chữ theo đúng thứ tự</p></div><div class="o-go">'+can.map(()=>'<span lang="zh"></span>').join('')+'</div><div class="luoi bon">'+o.map(c=>'<button type="button" class="o z" lang="zh">'+c+'</button>').join('')+'</div>';
  const cho=vung.querySelectorAll('.o-go span'),nut=[...vung.querySelectorAll('.luoi .o')];
  const lo=()=>{het=true;nut.forEach(x=>x.disabled=true);cho.forEach((c,i)=>c.textContent=can[i])};
  /* bấm ô đã điền để gỡ chữ cuối, đỡ chạm nhầm */
  vung.querySelector('.o-go').onclick=()=>{if(het||!da.length)return;const c=da.pop();cho[da.length].textContent='';c.disabled=false;c.classList.remove('chon')};
  nut.forEach(b=>b.onclick=()=>{if(het||da.length>=can.length)return;b.disabled=true;b.classList.add('chon');cho[da.length].textContent=b.textContent;da.push(b);if(da.length<can.length)return;
    const ok=da.map(x=>x.textContent).join('')===q.z;if(ok){het=true;nut.forEach(x=>x.disabled=true);cho.forEach(c=>c.classList.add('dung'))}else{lo();cho.forEach(c=>c.classList.add('sai'))}xong(ok)});
  return lo}
function hoiGo(vung,q,bo,xong){
  vung.innerHTML='<div class="the"><div class="to" lang="zh">'+esc(q.z)+'</div><p>'+esc(q.v)+' · gõ pinyin, không cần dấu</p></div><form class="go" autocomplete="off"><input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="pinyin" aria-label="Gõ pinyin"><p class="nhac" aria-live="polite"></p><button class="nut" type="submit">'+IC('tick')+'Trả lời</button></form>';
  const f=vung.querySelector('form'),i=f.querySelector('input'),n=f.querySelector('.nhac'),b=f.querySelector('button');let het=false,daNhac=false;
  const dap=String(q.p).split('/').map(boDau).filter(Boolean);
  const dung=s=>s.replace(/\s/g,'')===q.z||dap.some(d=>{const t=boDau(s);return t===d||t===d.replace(/v/g,'u')});
  const lo=ok=>{het=true;i.readOnly=true;b.disabled=true;if(ok!==true){i.value=q.p;i.classList.add('sai')}else i.classList.add('dung')};
  i.onpaste=i.ondrop=e=>e.preventDefault();
  i.onkeydown=e=>{if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))e.preventDefault()};
  f.onsubmit=e=>{e.preventDefault();const s=i.value.trim();if(het||!s)return;const ok=dung(s);
    if(!ok){const d=s.normalize('NFD');
      if(TELEX.test(d)||(!daNhac&&/[\u0300\u0301]/.test(d)&&!/[āēīōūǖǎěǐǒǔǚ]/i.test(s))){daNhac=true;n.textContent='Hình như bộ gõ tiếng Việt đang bật. Tắt đi rồi gõ lại nhé.';i.select();return}}
    n.textContent='';lo(ok);xong(ok)};
  i.focus({preventScroll:true});setTimeout(()=>b.scrollIntoView({block:'nearest'}),350);
  return lo}
/* phím 1–4 chọn đáp án trên máy tính */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return;
  const n=+e.key;if(!(n>=1&&n<=4))return;const p=$('play');if(!p||p.hidden)return;const b=p.querySelectorAll('.da .o')[n-1];if(b&&!b.disabled&&!b.classList.contains('an'))b.click()});

/* ---------- khung trò chơi ---------- */
function mo(C){
  const G=window.GIAOBAI,giao=G&&G.tuyChon?G.tuyChon:null;
  const bo=new URLSearchParams(location.search).get('bo')||'';
  const LV=['1','2','3','4','5','6'],tu={};LV.forEach(l=>{tu[l]=tuCuaCap(l)});
  let chon=new Set((store.get(C.id+'-levels')||['1']).filter(l=>tu[l]&&tu[l].length>=6));if(!chon.size)chon.add('1');
  if(window.BO_TU)chon=new Set(['1']);
  let kho=giao?giao.kho:(+store.get(C.id+'-kho')||0);if(!KHO[kho])kho=0;
  const lvChips=$('lvChips');
  LV.forEach(l=>{const b=document.createElement('button');b.type='button';b.className='chip';b.dataset.lv=l;b.innerHTML='HSK '+l+'<small>'+tu[l].length+' từ</small>';
    b.disabled=tu[l].length<6;b.setAttribute('aria-pressed',chon.has(l));
    b.onclick=()=>{if(chon.has(l)){if(chon.size>1)chon.delete(l)}else chon.add(l);lvChips.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',chon.has(c.dataset.lv)));veSetup()};
    lvChips.appendChild(b)});
  const khoChips=$('khoChips');
  KHO.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.innerHTML=t+'<small>'+C.khoTa[i]+'</small>';b.disabled=!!giao&&i!==kho;b.setAttribute('aria-pressed',i===kho);
    b.onclick=()=>{if(giao)return;kho=i;store.set(C.id+'-kho',i);[...khoChips.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i));veSetup()};khoChips.appendChild(b)});
  const boTu=()=>{const co=new Set();return[...chon].flatMap(l=>window.BO_TU?tuCuaCap(l):tu[l]).filter(x=>!co.has(x.z)&&co.add(x.z))};
  const khoaKL=()=>C.id+'-best-'+kho+'-'+[...chon].sort().join('');
  /* kỷ lục để phá: bài giao thì theo thành tích thầy cô đi cùng link, chơi thường thì theo kỷ lục của chính mình */
  const mucTieu=()=>giao?{v:giao.ky,cua:'thầy cô'}:{v:+store.get(khoaKL())||0,cua:'em'};
  function veSetup(){const n=boTu().length,m=mucTieu();
    $('startBtn').disabled=n<6;
    $('bestSetup').textContent=n<6?'Cần ít nhất 6 từ có nghĩa tiếng Việt, đang có '+n+'.':(m.v>=1000?'Kỷ lục của '+m.cua+': '+C.kyChu(m.v):'');
    $('khoNote').textContent=giao?'Bài giao đặt sẵn độ khó '+KHO[kho]+'.':''}

  /* đồng hồ + hẹn giờ của một ván: đổi ván là huỷ hết */
  let van=0,hen=[],nhip=[],dangChoi=false;
  function ngung(){van++;hen.forEach(clearTimeout);nhip.forEach(clearInterval);hen=[];nhip=[]}
  const san=$('san');
  const nutAm=()=>{const b=$('soundBtn');b.innerHTML=IC(AM.on?'loa':'loa-tat');b.setAttribute('aria-pressed',AM.on)};
  $('soundBtn').onclick=()=>{AM.toggle();if(!AM.on&&window.TTS&&TTS.stop)TTS.stop();nutAm()};nutAm();
  const man=id=>{['setup','play','over'].forEach(x=>$(x).hidden=x!==id);scrollTo(0,0)};

  function batDau(){const ds=boTu();if(ds.length<6){man('setup');return}
    ngung();dangChoi=true;AM.unlock();store.set(C.id+'-levels',[...chon]);man('play');san.className='mh k-'+C.lop;
    const v=van,sai=new Map();
    const api={tu:ds,kho,sai,san,tron,IC,esc,mmss,mucTieu:mucTieu(),
      hoi:{nghia:hoiNghia,thanh:hoiThanh,xep:hoiXep,go:hoiGo},
      con:()=>v===van,
      sau:(ms,f)=>hen.push(setTimeout(()=>{if(v===van)f()},ms)),
      moi:(ms,f)=>{const h=setInterval(()=>{if(v===van)f()},ms);nhip.push(h);return h},
      tat:h=>clearInterval(h),
      am:(n,a)=>AM.play(n,a),
      doc:z=>{if(AM.on&&window.TTS&&TTS.can(z))hen.push(setTimeout(()=>{if(v===van)TTS.say(z)},260))},
      noi:(t,xau)=>{const s=document.createElement('div');s.className='sat'+(xau?' do':'');s.textContent=t;s.setAttribute('role','status');san.append(s);api.sau(1100,()=>s.remove())},
      rung:()=>{san.classList.remove('rung');void san.offsetWidth;san.classList.add('rung')},
      ghiSai:q=>sai.set(q.z,q),
      het:r=>ketThuc(r,sai)};
    C.choi(api)}

  function ketThuc(r,sai){if(!dangChoi)return;dangChoi=false;ngung();
    window.TCX&&TCX.xong();
    const m=mucTieu(),phaKL=r.v>=1000&&r.v>(m.v||0);
    if(!giao&&r.v>=1000&&r.v>(+store.get(khoaKL())||0))store.set(khoaKL(),r.v);
    /* bài giao: nhớ thành tích tốt nhất trên máy này để trang Giao bài lấy làm kỷ lục gửi kèm link */
    if(giao&&r.v>=1000){const k=G.khoaKy(C.id,bo,kho);if(r.v>(+store.get(k)||0))store.set(k,r.v)}
    G&&G.xong(r.v,r.x);
    AM.play(r.thang?'win':'lose');
    let kl='';
    if(m.v>=1000)kl=phaKL?'Phá kỷ lục của '+m.cua+'!':'Kỷ lục của '+m.cua+' cần phá: '+C.kyChu(m.v);
    else if(r.thang&&!giao)kl='Kỷ lục đầu tiên của em!';
    const on=[...sai.values()].slice(0,12);
    $('kq').className='mh k-'+C.lop;
    $('kq').innerHTML='<div class="giua"><div class="hang-sao" aria-label="Xếp loại '+r.hang+'">'+r.hang+'</div><h2>'+r.tieu+'</h2><p>'+r.dong+'</p>'+(kl?'<span class="pill'+(phaKL?' pha':'')+'">'+IC('cup')+esc(kl)+'</span>':'')
      +(on.length?'<p class="nho">Từ cần ôn lại, bấm để nghe</p><div class="sai-ds">'+on.map(q=>'<button type="button" data-z="'+esc(q.z)+'"><b lang="zh">'+esc(q.z)+'</b><i>'+esc(q.p)+'</i><span>'+esc(q.v)+'</span></button>').join('')+'</div>':'<p>Không sai từ nào!</p>')
      +'<div class="hang"><button class="nut" type="button" id="againBtn">'+IC('lai')+(r.thang?'Chơi lại, phá kỷ lục':'Phục thù')+'</button><button class="nut phu" type="button" id="setupBtn">'+(giao?'Về đầu bài':'Đổi cấp / độ khó')+'</button></div></div>';
    $('againBtn').onclick=batDau;$('setupBtn').onclick=()=>{veSetup();man('setup')};
    $('kq').querySelectorAll('.sai-ds button').forEach(b=>b.onclick=()=>{if(window.TTS)TTS.say(b.dataset.z)});
    man('over')}

  $('startBtn').onclick=batDau;
  $('quitBtn').onclick=()=>{ngung();dangChoi=false;if(window.TTS&&TTS.stop)TTS.stop();veSetup();man('setup')};
  veSetup();
}
return{mo,IC,KHO,mmss};
})();
