// NHIỆM VỤ "NGỮ ÂM & TỪ MỚI" (08/12/2026) — giai đoạn đầu: nghe và bấm chọn, chưa gõ chữ Hán. chung/nhiem-vu.js nạp khi link có v:'am'.
// Link ?nv= có v:'am', n:[thanh điệu, phân biệt âm, nghe từ, nhận mặt chữ] = số câu mỗi phần (0 = không giao), w:1 dặn chép từ vựng, r:1 dặn ghi âm.
// Đề lấy từ dữ liệu của chính bài đang mở (VAUD, W1), xáo theo mã bài giao nên cả lớp giống nhau. Chấm LẦN CHỌN ĐẦU, chọn xong mới hiện đáp án.
// Mã nộp cùng dạng NV1 nên trang Thu bài đọc được. Khung màn hình dùng lại .nvn.gd-don của nhiem-vu.css.
(function(){
const N=window.NV,NHIEM=N&&N._.nhiem();if(!NHIEM||NHIEM.v!=='am'||document.querySelector('.nvn'))return;
const {hop,esc,ic,ngay,iso,nenMa,bam,mau}=N._,chep=N.chep;
const ten=document.title.split(/\s[–|]\s/)[0].trim();
const lay=f=>{try{return f()}catch(e){return undefined}};
const V=lay(()=>VAUD)||{},W=lay(()=>W1)||[];

/* ---------- dữ liệu ---------- */
const TU=[];W.forEach(x=>[x,...[].concat(x.sub||[])].forEach(y=>{if(V[y.w]&&!TU.some(t=>t.w===y.w))TU.push({w:y.w,py:y.py,vi:String(y.vi).replace(/<[^>]+>/g,''),src:V[y.w]})}));
const DAU_THANH=['\u0304','\u0301','\u030c','\u0300'];   // ˉ ˊ ˇ ˋ
const thanhCua=s=>DAU_THANH.findIndex(d=>s.normalize('NFD').includes(d))+1;
const tron=s=>s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').toLowerCase();
const motAmTiet=s=>/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouü]{1,3}(ng|n|r)?$/.test(tron(s));
const AM_THANH=Object.keys(V).filter(k=>k.startsWith('1:')&&motAmTiet(k.slice(2))&&thanhCua(k.slice(2)));
// phân biệt âm: có cặp -n / -ng thì hỏi cặp đó (Bài 2), không thì hỏi b/p · d/t · g/k (Bài 1)
const GHEP=Object.keys(V).filter(k=>k.startsWith('p:')).map(k=>k.slice(2));
const doiNg=s=>s.endsWith('ng')?s.slice(0,-1):s.endsWith('n')?s+'g':'';
const doiDau={b:'p',p:'b',d:'t',t:'d',g:'k',k:'g'};
const doiHoi=s=>doiDau[s[0]]?doiDau[s[0]]+s.slice(1):'';
const capNg=GHEP.filter(s=>GHEP.includes(doiNg(s)));
const DOI=capNg.length?doiNg:doiHoi,CAP=capNg.length?capNg:GHEP.filter(s=>GHEP.includes(doiHoi(s)));
const TEN_CAP=capNg.length?'-n / -ng':'b/p · d/t · g/k';

/* ---------- ra đề ---------- */
function ngauNhien(hat){let h=parseInt(bam(hat),36)>>>0||1;return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296}}
const xao=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const so=NHIEM.n||[10,10,8,8],R=ngauNhien(NHIEM.i);
// đủ n phần tử: hết kho thì xáo lại một lượt nữa
const boc=(kho,n)=>{let ra=[];while(kho.length&&ra.length<n)ra=ra.concat(xao(kho,R));return ra.slice(0,n)};
const khacThanh=py=>{const d=py.normalize('NFD'),i=[...d].findIndex(c=>DAU_THANH.includes(c));if(i<0)return[];const a=[...d];return DAU_THANH.filter(t=>t!==a[i]).map(t=>{const b=a.slice();b[i]=t;return b.join('').normalize('NFC')})};
const chonNhieu=(dung,kho,n)=>xao([dung,...xao([...new Set(kho)].filter(x=>x!==dung),R).slice(0,n-1)],R);
const PHAN=['Thanh điệu','Phân biệt âm','Nghe từ','Nhận mặt chữ'],DE=[];
boc(AM_THANH,+so[0]||0).forEach(k=>{const s=k.slice(2);DE.push({p:0,hoi:'Em nghe thấy thanh mấy?',src:V[k],chon:['Thanh 1','Thanh 2','Thanh 3','Thanh 4'],dung:'Thanh '+thanhCua(s),loi:s,kieu:'thanh',nhan:'Thanh điệu: '+s})});
boc(CAP,+so[1]||0).forEach(s=>{const chon=[s,DOI(s)].sort();DE.push({p:1,hoi:'Em nghe thấy âm nào?',src:V['p:'+s],chon,dung:s,kieu:'am',nghe:chon.map(c=>V['p:'+c]),nhan:'Phân biệt âm: '+s})});
boc(TU,+so[2]||0).forEach(t=>{const khac=TU.filter(x=>tron(x.py)!==tron(t.py)||x.py!==t.py).map(x=>x.w);   // không đưa từ đồng âm vào đáp án nhiễu
  DE.push({p:2,hoi:'Chọn chữ em vừa nghe',src:t.src,chon:chonNhieu(t.w,khac,4),dung:t.w,kieu:'chu',loi:t.py+' · '+t.vi,nhan:'Nghe từ: '+t.w})});
{const n=+so[3]||0;boc(TU,Math.ceil(n/2)).forEach((t,i)=>{
  let py=khacThanh(t.py);if(py.length<3)py=py.concat(TU.map(x=>x.py));
  DE.push({p:3,hoi:'Chữ này đọc thế nào?',chu:t.w,sau:t.src,chon:chonNhieu(t.py,py,4),dung:t.py,kieu:'py',nhan:'Đọc chữ: '+t.w});
  if(i*2+1<n)DE.push({p:3,hoi:'Chữ này nghĩa là gì?',chu:t.w,sau:t.src,chon:chonNhieu(t.vi,TU.map(x=>x.vi),4),dung:t.vi,kieu:'nghia',nhan:'Nghĩa: '+t.w})})}
if(!DE.length){hop('<h2>Bài giao chưa có câu nào</h2><p>Em báo lại cho thầy cô nhé.</p>','cong');return}

const css=document.createElement('style');css.textContent=`
.nva:focus{outline:none}
.nva{--pyf:PinyinViet,"Be Vietnam Pro",system-ui,sans-serif;--kai:"LXGW WenKai","STKaiti","KaiTi","Kaiti SC",serif}
.nva .nva-hoi{font-weight:800;font-size:17px;text-align:center}
.nva .nvn-giua{justify-content:center}
.nva.gd-don:not(.da-cham) .nvn-nghe{margin-top:0}.nva.gd-don.da-cham .nvn-tron{width:108px;height:108px;font-size:38px}
.nva .nva-chu{font:400 96px/1.25 var(--kai);text-align:center}
.nva-chon{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
.nva-chon button{min-height:68px;padding:10px 8px;border:2px solid var(--vien);border-radius:18px;background:var(--the);color:var(--chu);font:700 16px/1.35 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;touch-action:manipulation;overflow-wrap:anywhere}
.nva-chon button:not(:disabled):hover{border-color:var(--nhan)}
.nva-chon.k-am button,.nva-chon.k-py button{font:600 28px/1.3 var(--pyf)}
.nva-chon.k-chu button{font:400 36px/1.3 var(--kai)}
.nva-chon.k-thanh button{display:flex;flex-direction:column;align-items:center;gap:4px}
.nva-chon.k-thanh svg{width:54px;height:30px;fill:none;stroke:var(--nhan);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.nva-chon button.dung{border-color:var(--xanh);background:color-mix(in srgb,var(--xanh) 16%,var(--the))}
.nva-chon button.sai{border-color:var(--do);background:color-mix(in srgb,var(--do) 12%,var(--the))}
.nva-chon button:disabled{cursor:default;opacity:1;color:var(--chu)}
.nva .nva-kq{min-height:52px;text-align:center;font-weight:700;color:var(--mo)}
.nva-kq b{display:flex;align-items:center;justify-content:center;gap:6px;color:var(--xanh)}.nva-kq.sai b{color:var(--do)}
.nva-kq span{font-family:var(--pyf);font-size:18px}
.nva .nvn-nut[disabled]{visibility:hidden}
.nva-bang{width:100%;border-collapse:collapse;font-size:14.5px}.nva-bang td{padding:9px 2px;border-top:1px solid var(--vien)}.nva-bang td+td{text-align:right;font-weight:800}
.nva-dan{background:var(--nhan-s);border-radius:16px;padding:12px 16px;font-size:14px}.nva-dan ul{margin:6px 0 0;padding-left:18px}
.nva .nvn-on-lai li{border-top:1px solid var(--vien);padding:10px 0;font-size:14px}
.nva .nvn-on-lai b{font-family:var(--pyf),var(--kai)}`;
document.head.append(css);

const KEY='nva:'+NHIEM.i+':'+location.pathname,DAU=bam(DE.map(x=>x.nhan+x.dung).join('|'));
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const au=new Audio();let man=null;
const bao=t=>{const e=man&&man.querySelector('.nvn-bao');if(e)e.textContent=t};
const phat=src=>{if(!src)return;au.pause();au.src=src;au.play().catch(e=>{if(!e||e.name!=='AbortError')bao('Chưa phát được âm thanh. Bấm nút nghe lần nữa.')})};
['play','pause','ended'].forEach(t=>au.addEventListener(t,()=>{const n=man&&man.querySelector('.nvn-nghe');if(n)n.classList.toggle('dang',!au.paused&&!au.ended)}));
const DUONG=['M4 5H50','M4 25L50 5','M4 16Q16 34 27 26L50 7','M4 5L50 27'];
const logo='<span class="nvn-logo" aria-hidden="true"><i></i><i></i><i></i></span>';
const dau=(h1,phu)=>`<div class="nvn-dau"><div class="nvn-ten">${logo}<div><h1>${h1}</h1><p class="nvn-bai">${esc(ten)}</p>${S?`<p class="nvn-em">${esc(S.ten)}</p>`:''}</div></div>${phu||''}</div>`;
const TEN_DAU='Ngữ âm & từ mới <span lang="zh">语音 · 生词</span>';
function manMoi(cls,html){if(man)man.remove();man=document.createElement('main');man.className='nvn nva gd-don '+(cls||'');man.innerHTML=`<div class="nvn-khung">${html}</div>`;
  man.addEventListener('keydown',e=>e.stopPropagation());document.body.appendChild(man);return man}

/* ---------- làm bài ---------- */
function cau(){
  if(S.kq.length>=DE.length)return xong();
  const i=S.kq.length,it=DE[i];
  manMoi('',`${dau(TEN_DAU,`<div class="nvn-so"><b>${i+1} / ${DE.length}</b><small>${PHAN[it.p]}</small></div>`)}
   <div class="nvn-thanh" aria-hidden="true"><i style="width:${i/DE.length*100}%"></i></div>
   <div class="nvn-giua">
    ${it.src?`<button type="button" class="nvn-nghe" aria-label="Nghe lại"><span class="nvn-tron">${ic('loa')}</span></button>`:`<p class="nva-chu" lang="zh">${esc(it.chu)}</p>`}
    <p class="nva-hoi">${it.hoi}</p>
    <div class="nva-chon k-${it.kieu}">${it.chon.map((c,k)=>`<button type="button" data-k="${k}"${it.kieu==='chu'?' lang="zh"':''}>${it.kieu==='thanh'?`<svg viewBox="0 0 54 32" aria-hidden="true"><path d="${DUONG[k]}"/></svg>`:''}<span>${esc(c)}</span></button>`).join('')}</div>
    <div class="nva-kq" aria-live="polite"></div>
    <p class="nvn-bao" role="status"></p>
    <button type="button" class="nv-btn chinh nvn-nut" disabled>${i+1<DE.length?'Câu tiếp':'Xem kết quả'}</button>
   </div>`);
  const nut=man.querySelector('.nvn-nut'),loa=man.querySelector('.nvn-nghe');let xongCau=false;
  if(loa){loa.onclick=()=>{bao('');phat(it.src)};phat(it.src)}
  man.querySelector('.nva-chon').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,c=it.chon[k];
    if(xongCau){if(it.nghe)phat(it.nghe[k]);return}   // đã chấm: bấm từng ô để nghe so sánh
    xongCau=true;const ok=c===it.dung;S.kq.push({t:c,d:ok?1:0});luu();
    man.querySelectorAll('.nva-chon button').forEach((x,j)=>{if(it.chon[j]===it.dung)x.classList.add('dung');else if(j===k)x.classList.add('sai');if(!it.nghe)x.disabled=true});
    const q=man.querySelector('.nva-kq');q.className='nva-kq'+(ok?'':' sai');
    q.innerHTML=`<b>${ic(ok?'tick':'sai')}${ok?'Chính xác!':'Chưa đúng'}</b>${it.loi?`<span>${esc(it.loi)}</span>`:it.nghe?'<small>Chạm từng ô để nghe so sánh</small>':''}`;
    if(it.sau)phat(it.sau);
    man.querySelector('.nvn-thanh i').style.width=S.kq.length/DE.length*100+'%';
    nut.disabled=false;nut.focus({preventScroll:true});nut.scrollIntoView({block:'nearest'})};
  man.onkeyup=e=>{const k=+e.key-1;const o=man.querySelectorAll('.nva-chon button')[k];if(o&&!xongCau)o.click()};
  nut.onclick=()=>{au.pause();cau()};
  man.tabIndex=-1;man.focus({preventScroll:true});man.scrollTop=0;
}

/* ---------- xong ---------- */
function xong(){
  au.pause();
  const d=S.kq.filter(k=>k.d).length,sai=DE.map((it,i)=>[it,S.kq[i]]).filter(([,k])=>!k.d);
  if(!S.ma){
    const o={i:NHIEM.i,b:location.pathname,t:('Ngữ âm & từ mới · '+ten).slice(0,70),n:S.ten,k:NHIEM.l||'',h:NHIEM.h||'',d:Date.now(),s:S.giay,c:d,m:DE.length,p:0,q:DE.length,a:S.lan,x:sai.slice(0,15).map(([it,k])=>[it.nhan.slice(0,50),k.t.slice(0,60),0])};
    const p=nenMa(o);S.ma='NV1.'+p+'.'+bam(p);S.nopLuc=o.d;luu();
  }
  const tre=NHIEM.h&&iso(new Date(S.nopLuc))>NHIEM.h;
  const bang=PHAN.map((t,p)=>{const c=DE.map((it,i)=>[it,i]).filter(([it])=>it.p===p);return c.length?[t+(p===1?' ('+TEN_CAP+')':''),c.filter(([,i])=>S.kq[i].d).length,c.length]:null}).filter(Boolean);
  const tin=`${S.ten} đã làm xong: Ngữ âm & từ mới · ${ten}\nĐúng ngay lần đầu: ${d}/${DE.length}\n${bang.map(x=>x[0]+' '+x[1]+'/'+x[2]).join(' · ')}${tre?'\n(nộp trễ hạn)':''}\nMã nộp bài:\n${S.ma}`;
  const dan=[+NHIEM.w?'<li><b>Chép từ mới</b> của bài vào vở tập viết, nộp vở cho cô.</li>':'',+NHIEM.r?'<li><b>Ghi âm</b> đọc to bài khoá, gửi thầy cô.</li>':''].join('');
  manMoi('het',`${dau('Xong rồi! <span lang="zh">完成</span>')}
   <p class="nvn-diem"><span><b>${d}</b> / ${DE.length}</span><small>đúng ngay lần đầu${tre?' · trễ hạn':''}</small></p>
   <table class="nva-bang">${bang.map(x=>`<tr><td>${esc(x[0])}</td><td>${x[1]} / ${x[2]}</td></tr>`).join('')}</table>
   <div class="nvn-gui"><p><b>Gửi kết quả:</b> bấm nút dưới đây rồi <b>dán vào Zalo gửi thầy cô</b>.</p>
    <button type="button" class="nv-btn chinh nvn-nut" data-c>${ic('chep')} Chép để gửi thầy cô</button>
    <textarea class="nv-ma" readonly rows="4" aria-label="Tin nhắn kèm mã nộp bài">${esc(tin)}</textarea></div>
   ${dan?`<div class="nva-dan"><b>Thầy cô dặn thêm</b><ul>${dan}</ul></div>`:''}
   ${sai.length?`<h2>Cần ôn lại</h2><ul class="nvn-on-lai">${sai.map(([it,k],j)=>`<li><div><b>${esc(it.nhan)}</b><br>Đáp án: ${esc(it.dung)} · em chọn: ${esc(k.t)}</div>${it.src||it.sau?`<button type="button" data-n="${j}" aria-label="Nghe lại">${ic('loa')}</button>`:''}</li>`).join('')}</ul>`:'<p class="nvn-goi">Em chọn đúng hết. Giỏi lắm!</p>'}
   <button type="button" class="nvn-lam-lai" data-lai>Làm lại từ đầu</button>`);
  man.querySelector('.nvn-khung').onclick=e=>{const c=e.target.closest('[data-c]');if(c)chep(tin,c);
    const n=e.target.closest('[data-n]');if(n){const it=sai[+n.dataset.n][0];phat(it.src||it.sau)}
    const l=e.target.closest('[data-lai]');if(l){if(l.dataset.chac){S={ten:S.ten,dau:DAU,kq:[],giay:0,lan:S.lan+1};luu();location.reload()}else{l.dataset.chac=1;l.textContent='Bấm lần nữa để xoá và làm lại'}}};
  man.scrollTop=0;
}

/* ---------- vào bài ---------- */
document.body.classList.add('nvn-on');mau();
new MutationObserver(mau).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
setInterval(()=>{if(!document.hidden&&S&&!S.ma&&S.ten){S.giay++;if(S.giay%10===0)luu()}},1000);
if(S&&S.ten&&S.dau===DAU){cau();return}
const cu=S;S=null;
const so2=PHAN.map((t,p)=>[t,DE.filter(x=>x.p===p).length]).filter(x=>x[1]);
manMoi('bat-dau',`${dau(TEN_DAU)}
  <div class="nvn-chao"><span class="nvn-tron">${ic('tai-nghe')}</span><div><b>Nghe rồi bấm chọn</b><span>${DE.length} câu · không cần gõ chữ Hán</span></div></div>
  ${NHIEM.l||NHIEM.h?`<p class="nvn-lop">${NHIEM.l?esc(NHIEM.l):''}${NHIEM.l&&NHIEM.h?' · ':''}${NHIEM.h?`Hạn nộp ${ngay(NHIEM.h)}`:''}</p>`:''}
  <table class="nva-bang">${so2.map(x=>`<tr><td>${x[0]}</td><td>${x[1]} câu</td></tr>`).join('')}</table>
  <ul class="nvn-luat"><li>Nghe lại bao nhiêu lần cũng được. Nhớ <b>bật loa</b>.</li><li>Mỗi câu chỉ chấm <b>lần chọn đầu tiên</b>.</li><li>Làm xong, chép <b>mã nộp bài</b> gửi thầy cô qua Zalo.</li></ul>
  <label class="nvn-ten-nhap"><span>Họ và tên của em</span><input id="nvTen" maxlength="40" autocomplete="name" enterkeyhint="go" placeholder="Nguyễn Văn A"></label>
  <p class="nvn-bao" role="status"></p>
  <button type="button" class="nv-btn chinh nvn-nut" data-bd>Bắt đầu</button>`);
const oTen=man.querySelector('#nvTen');
const bd=()=>{const t=oTen.value.trim().replace(/\s+/g,' ');if(t.length<2){bao('Em gõ họ tên (ít nhất 2 chữ cái) rồi bấm Bắt đầu nhé.');oTen.focus();return}
  S={ten:t,dau:DAU,kq:[],giay:0,lan:(cu&&cu.lan)||1};luu();cau()};
man.querySelector('[data-bd]').addEventListener('click',bd);oTen.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();bd()}});
})();
