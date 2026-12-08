/* Giao từng mục bài tập cho 汉语教程 (08/12/2026), cùng cách với bài 发展汉语:
   trang goc-giao-vien/giao-bai-giang/ đọc danh sách mục qua iframe (postMessage {pg}), tạo link ?giao=…&phan=hh,tai,ghep,cau;
   học viên mở link thì thấy mục "Được giao", thanh tiến độ và nút Nộp bài (mã LL1, trang Thu bài chung).
   Mở bài bình thường (không có ?giao) thì không hiện gì. build_site.py gắn file này vào mọi bài hanyu-jiaocheng. */
(function(){
const m=location.pathname.match(/(hanyu-jiaocheng\/bai-(\d+))\//);if(!m)return;
const duong=m[1],soBai=m[2],qs=new URLSearchParams(location.search),coGiao=!!qs.get('giao');
if(!coGiao&&window.parent===window)return;
const TAI=10;   // luyện tai: số lượt chọn đúng phải đạt
const css=`.pg-cnt{display:inline-block;margin-left:10px;padding:1px 12px;border-radius:999px;background:var(--surface,#fff);color:inherit;font:700 14px/1.7 var(--vi);vertical-align:middle;white-space:nowrap}
.pg-cnt.ok{background:#e3f4ea;color:#1f8a4c}
.slide.pg-giao{box-shadow:inset 0 0 0 4px var(--coral,#E0525E)}
.pg-giao-tag{display:inline-block;margin-left:8px;padding:1px 10px;border-radius:999px;background:var(--coral,#E0525E);color:#fff;font:700 13px/1.7 var(--vi);vertical-align:middle;white-space:nowrap}
#pg-chip{position:fixed;left:12px;bottom:calc(68px + env(safe-area-inset-bottom,0px));z-index:45;display:flex;align-items:center;gap:10px;padding:7px 8px 7px 14px;border-radius:999px;background:var(--surface,#fff);color:var(--ink,#30344C);border:2px solid var(--coral,#E0525E);box-shadow:0 4px 18px rgba(48,52,76,.18);font:700 14px/1.3 var(--vi);max-width:calc(100vw - 24px)}
#pg-chip .txt{border:0;background:none;color:inherit;font:inherit;padding:0;cursor:pointer}
.pg-btn{border:0;border-radius:999px;padding:7px 15px;font:800 14px var(--vi);cursor:pointer;background:var(--coral,#E0525E);color:#fff}
.pg-btn.alt{background:var(--surface2,#f3f4f8);color:var(--ink,#30344C)}
.pg-btn:active{transform:scale(.96)}
#pg-ban,#pg-pan{position:fixed;z-index:46;background:var(--surface,#fff);color:var(--ink,#30344C);border-radius:16px;box-shadow:0 10px 34px rgba(48,52,76,.22);font:15px/1.5 var(--vi)}
#pg-ban{left:50%;transform:translateX(-50%);top:calc(66px + env(safe-area-inset-top,0px));width:min(560px,calc(100vw - 24px));display:grid;gap:8px;padding:13px 16px;border:3px solid var(--coral,#E0525E)}
#pg-pan{left:12px;bottom:calc(120px + env(safe-area-inset-bottom,0px));width:min(360px,calc(100vw - 24px));max-height:60vh;overflow:auto;padding:14px 16px;display:grid;gap:8px}
#pg-ban[hidden],#pg-pan[hidden],#pg-chip [hidden]{display:none}
#pg-ban label{display:grid;gap:4px;font-weight:700;font-size:14px}
#pg-ban input{font:inherit;font-size:16px;padding:8px 12px;border-radius:12px;border:2px solid var(--line,#e5e7ef);background:var(--paper,#fff);color:var(--ink,#30344C)}
#pg-ban input.thieu{border-color:var(--coral,#E0525E)}
#pg-ban small{color:var(--muted,#6b7084)}
.pg-di{display:flex;flex-wrap:wrap;gap:6px}
.pg-dong{display:flex;justify-content:space-between;gap:10px;text-align:left;border:0;border-bottom:1px solid var(--line,#e5e7ef);background:none;color:inherit;font:inherit;padding:6px 0;cursor:pointer}
.gb-d{--card:var(--surface,#fff);--ground:var(--paper,#fff);--ground2:var(--surface2,#f3f4f8);--teal:var(--coral,#E0525E);font-family:var(--vi)}
@media print{#pg-chip,#pg-pan,#pg-ban{display:none}}`;

function init(){
  const S=[...document.querySelectorAll('.slide')];if(!S.length)return;
  const items=[],secs=[];
  const them=(k,n,ds)=>{if(!ds.length)return;let sec=secs.find(x=>x.k===k);if(!sec)secs.push(sec={k,n,cnt:0,slides:[]});
    ds.forEach(d=>{items.push({id:k+'-'+sec.cnt,sec:k,si:d.si,ok:d.ok});sec.cnt++;if(!sec.slides.includes(d.si))sec.slides.push(d.si)})};
  const lab=s=>((s.querySelector('.lab')||{}).textContent||'');
  S.forEach((s,si)=>{   // 完成会话: mỗi đoạn hội thoại có số là một câu, đúng khi mọi ô trống của đoạn đã chấm đúng
    if(/完成会话/.test(lab(s)))them('hh','完成会话 · Hoàn thành hội thoại',[...s.querySelectorAll('.qi')].map(q=>[...q.querySelectorAll('input.fill')]).filter(f=>f.length).map(f=>({si,ok:()=>f.every(x=>x.classList.contains('f-ok'))})));
    if(s.querySelector('#ccT')&&typeof CC_GHEP!=='undefined')them('ghep',/问答/.test(lab(s))?'问答 · Ghép hỏi đáp':'搭配 · Ghép cụm từ',CC_GHEP.cap.map((x,i)=>({si,ok:()=>s.querySelectorAll('#ccK>*').length>i})));
    if(s.querySelector('#ccC'))them('cau','组句 · Xếp thành câu',[...s.querySelectorAll('.cc-dong')].map((x,i)=>({si,ok:()=>{const d=s.querySelectorAll('.cc-dong')[i];return !!d&&d.classList.contains('dung')}})));
    if(s.querySelector('#ear'))them('tai','听辨 · Luyện tai',Array.from({length:TAI},()=>({si,ok:()=>false})));
  });
  if(!items.length)return;
  const zh=(document.title.split(' · ')[0]||'').split(' ').slice(1).join(' ');
  const pg={duong,ten:'汉语教程 Bài '+soBai+(zh?' · '+zh:''),total:items.length,secs:secs.map(s=>({k:s.k,n:s.n,cnt:s.cnt}))};
  try{if(window.parent!==window)window.parent.postMessage({pg},'*')}catch(e){}
  if(!coGiao)return;

  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const G=new Set(String(qs.get('phan')||'').split(',').filter(k=>secs.some(s=>s.k===k)));
  const giao=secs.filter(s=>!G.size||G.has(s.k)),cua=k=>items.filter(it=>it.sec===k);
  const KEY='hy-prog:'+duong+':'+items.length+':'+qs.get('giao');
  let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){}
  const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify([...done]))}catch(e){}};
  const dem=()=>{const t=items.filter(it=>!G.size||G.has(it.sec));return {tot:t.length,d:t.filter(it=>done.has(it.id)).length}};
  giao.forEach(sec=>sec.slides.forEach(si=>{const s=S[si],h=s.querySelector('.lab');s.classList.add('pg-giao');if(!h)return;
    const b=document.createElement('span');b.className='pg-cnt';b.dataset.si=si;h.appendChild(b);
    const t=document.createElement('span');t.className='pg-giao-tag';t.textContent='Được giao';h.appendChild(t)}));

  const chip=document.createElement('div');chip.id='pg-chip';
  chip.innerHTML='<button type="button" class="txt" title="Bấm để xem từng mục"></button><button type="button" class="pg-btn" data-nop hidden>Nộp bài</button>';
  const pan=document.createElement('div');pan.id='pg-pan';pan.hidden=true;
  document.body.append(chip,pan);
  const den=k=>{const sec=secs.find(x=>x.k===k);if(!sec)return;pan.hidden=true;
    const si=sec.slides.find(i=>items.some(it=>it.si===i&&!done.has(it.id)))??sec.slides[0];
    if(typeof go==='function')go(si,false);
    setTimeout(()=>{if(document.documentElement.classList.contains('scroll'))S[si].scrollIntoView({block:'start'})},80)};
  const ve=()=>{const {tot,d}=dem();
    chip.querySelector('.txt').textContent='Bài được giao: '+d+' / '+tot+' câu';
    document.querySelectorAll('.pg-cnt').forEach(b=>{const l=items.filter(it=>it.si===+b.dataset.si),n=l.filter(it=>done.has(it.id)).length;
      b.textContent=n+' / '+l.length+' câu đúng';b.classList.toggle('ok',n===l.length)});
    pan.innerHTML='<b>Phần được giao</b>'+giao.map(s=>'<button type="button" class="pg-dong" data-go="'+s.k+'"><span>'+s.n+'</span><b>'+cua(s.k).filter(it=>done.has(it.id)).length+' / '+s.cnt+'</b></button>').join('')};
  const soat=()=>{let doi=false;items.forEach(it=>{if(!done.has(it.id)&&it.ok()){done.add(it.id);doi=true}});if(doi){luu();ve()}};
  let hen=null;new MutationObserver(()=>{clearTimeout(hen);hen=setTimeout(soat,120)}).observe(document.getElementById('deck')||document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
  // luyện tai: mỗi câu chỉ tính lần chọn đầu tiên
  const tai=document.querySelector('#ear .topts');
  if(tai)tai.addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o||tai.querySelector('[data-pg]'))return;o.dataset.pg='1';
    if(o.classList.contains('right')&&!o.classList.contains('wrong')){const it=cua('tai').find(x=>!done.has(x.id));if(it){done.add(it.id);luu();ve()}}});
  chip.querySelector('.txt').onclick=()=>{pan.hidden=!pan.hidden};
  pan.onclick=e=>{const b=e.target.closest('[data-go]');if(b)den(b.dataset.go)};
  document.addEventListener('click',e=>{if(!pan.hidden&&!pan.contains(e.target)&&!chip.contains(e.target))pan.hidden=true},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')pan.hidden=true});
  ve();soat();

  const sc=document.createElement('script');sc.src='/tro-choi/giao-bai.js?v=8';
  sc.onload=()=>{const B=window.GIAOBAI;if(!B||!B.hs)return;const hs=B.hs,nop=chip.querySelector('[data-nop]');nop.hidden=false;
    const ban=document.createElement('div');ban.id='pg-ban';
    ban.innerHTML='<b></b><label>Họ tên của em <input type="text" maxlength="40" autocomplete="name" placeholder="Ví dụ: Nguyễn Minh Anh"></label><div class="pg-di">'
      +giao.map(s=>'<button type="button" class="pg-btn alt" data-go="'+s.k+'">'+s.n+' ('+s.cnt+')</button>').join('')
      +'</div><small>Gõ tên rồi bấm tên phần để đến bài. Phần điền câu: gõ chữ Hán đủ các ô rồi bấm “Xem đáp án” để chấm (chỉ chấm một lần).'+(!G.size||G.has('tai')?' Luyện tai: cần chọn đúng '+TAI+' lượt.':'')+' Làm xong bấm <b>Nộp bài</b> để nhận mã gửi thầy cô.</small><button type="button" class="pg-btn alt" data-x style="justify-self:end">Ẩn</button>';
    ban.querySelector('b').textContent='Bài giao: '+hs.bai+' · '+dem().tot+' câu';
    const ip=ban.querySelector('input');ip.value=hs.ten();ip.oninput=()=>{hs.ghiTen(ip.value);ip.classList.remove('thieu')};
    ip.addEventListener('keydown',e=>e.stopPropagation());   // phím cách, mũi tên không chuyển trang khi đang gõ tên
    ban.onclick=e=>{const b=e.target.closest('[data-go]');if(b){ban.hidden=true;den(b.dataset.go)}else if(e.target.closest('[data-x]'))ban.hidden=true};
    document.body.appendChild(ban);
    nop.onclick=()=>{if(!ip.value.trim()){ban.hidden=false;ip.classList.add('thieu');ip.focus();return}
      soat();const {tot,d}=dem();
      if(d<tot&&!confirm('Em mới làm đúng '+d+' / '+tot+' câu. Vẫn nộp bài?'))return;
      B.xong(d,tot)};
  };
  document.head.appendChild(sc);
}
if(document.readyState==='complete')setTimeout(init,300);else addEventListener('load',()=>setTimeout(init,300));
})();
