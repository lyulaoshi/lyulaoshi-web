// NHIỆM VỤ "RIÊNG NGHE VIẾT" (30/11/2026): học viên nghe audio CỦA BÀI GIẢNG rồi gõ chữ Hán.
// chung/nhiem-vu.js nạp file này khi link nhiệm vụ có v:'nghe' (t = số từ, c = số câu). Dữ liệu lấy từ bài đang mở (NV._.nguonNghe).
// Mỗi câu chấm LẦN TRẢ LỜI ĐẦU. Mã nộp cùng dạng NV1 nên trang Thu bài đọc như bài tập thường.
// v:'dich' = DỊCH VIỆT – TRUNG (01/12/2026, c = số câu): hiện câu tiếng Việt của bài khoá, gõ lại câu tiếng Trung; so với ĐÚNG câu trong bài
// (viết cách khác vẫn tính "khác câu trong bài", thầy cô xem ở trang Thu bài). Âm thanh chỉ nghe được sau khi trả lời.
// Bốn giao diện, chọn khi giao (g trống = Đơn giản; 'bento' = Hộp bento — cô chọn 30/11; 'vo' = Vở tập viết, 'bang' = Băng cassette — thêm 01/12).
// Cùng một khung HTML, khác CSS (.gd-don / .gd-bento / .gd-vo / .gd-bang). Vở có thêm ô 田字格 hiện chữ đang gõ; Băng có hình băng quay khi đang đọc.
(function(){
const N=window.NV,NHIEM=N&&N._.nhiem();if(!NHIEM||(NHIEM.v!=='nghe'&&NHIEM.v!=='dich')||document.querySelector('.nvn'))return;
const DICH=NHIEM.v==='dich',LOAI=DICH?'Dịch Việt – Trung':'Nghe viết';
const {hop,esc,ic,ngay,iso,nenMa,bam,nguonNghe,mau}=N._,chep=N.chep;
const nguon=nguonNghe();
const ten=document.title.split(/\s[–|]\s/)[0].trim();
if(!nguon){hop(`<h2>Chưa mở được bài ${LOAI.toLowerCase()}</h2><p>Bài này chưa có dữ liệu cho phần này. Em báo lại cho thầy cô nhé.</p>`,'cong');return}

/* chọn câu: xáo theo mã bài giao nên cả lớp nhận cùng một đề. Từ xáo thứ tự, câu giữ thứ tự trong bài */
function ngauNhien(hat){let h=parseInt(bam(hat),36)>>>0||1;return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296}}
function xao(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const soHan=a=>(String(a).match(/[\u3400-\u9fff]/g)||[]).length;
const khoCau=DICH?nguon.dich.filter(x=>!+NHIEM.m||soHan(x.a)<=+NHIEM.m):nguon.cau;   // m = chỉ lấy câu không quá m chữ Hán
const soTu=DICH?0:Math.max(0,Math.min(+NHIEM.t||0,nguon.tu.length)),soCau=Math.max(0,Math.min(+NHIEM.c||0,khoCau.length));
const DE=[...xao(nguon.tu.map(x=>({...x,loai:'tu'})),ngauNhien(NHIEM.i+'t')).slice(0,soTu),
  ...xao(khoCau.map((x,i)=>({...x,loai:'cau',stt:i})),ngauNhien(NHIEM.i+'c')).slice(0,soCau).sort((a,b)=>a.stt-b.stt)];
if(!DE.length){hop(`<h2>Bài giao chưa có câu nào</h2><p>Em báo lại cho thầy cô nhé.</p>`,'cong');return}

/* so đáp án: bỏ dấu câu; chữ trong ngoặc viết hay bỏ đều được (有(一)点儿) */
const sach=s=>String(s).normalize('NFC').replace(/[\s。，、！？!?,.．：:；;“”‘’"'《》〈〉【】\[\]（）()—…·～~\-]/g,'').toLowerCase();
const dapAn=a=>[sach(a),sach(String(a).replace(/[（(][^）)]*[）)]/g,''))].filter(Boolean);
const GD=['bento','vo','bang'].includes(NHIEM.g)?NHIEM.g:'don';
const BENTO=GD==='bento',VO=GD==='vo',BANG=GD==='bang',CAC_O=BENTO||VO;   // CAC_O: tiến độ là dãy ô, mỗi câu một ô
const soBai=(location.pathname.match(/bai-(\d+)/)||[])[1]||'';
/* hình băng cassette: hai trục quay khi đang phát (CSS .dang) */
const trucQuay=x=>`<g class="truc"><circle cx="${x}" cy="75" r="17" fill="#E8DFC9"/><circle cx="${x}" cy="75" r="6" fill="#1B1E23"/><path d="M${x} 58v9M${x} 83v9M${x-17} 75h9M${x+8} 75h9" stroke="#1B1E23" stroke-width="4"/></g>`;
const hinhBang=()=>`<svg class="nvn-bang" viewBox="0 0 300 150" aria-hidden="true"><rect x="3" y="3" width="294" height="144" rx="14" fill="#2B2F36" stroke="#586069" stroke-width="3"/><rect x="20" y="16" width="260" height="92" rx="9" fill="#F2EBDD"/><rect x="20" y="16" width="260" height="20" rx="9" fill="#F26B4E"/><rect x="20" y="32" width="260" height="8" fill="#F2B544"/><text x="34" y="30" font-size="12" font-weight="800" fill="#fff" font-family="sans-serif">${DICH?'翻译':'听写'}${soBai?' · BÀI '+soBai:''} · MẶT ${DICH?'B':'A'}</text><rect x="62" y="52" width="176" height="46" rx="23" fill="#1B1E23"/>${trucQuay(92)}${trucQuay(208)}<rect x="124" y="64" width="52" height="22" rx="4" fill="#4A3222"/><path d="M62 147l16-30h144l16 30z" fill="#3A4049"/><g fill="#14161A"><circle cx="104" cy="133" r="6"/><circle cx="196" cy="133" r="6"/><rect x="138" y="127" width="24" height="9" rx="2"/></g></svg>`;
/* chữ trong đáp án mà học viên chưa viết được (so theo dãy chung dài nhất) → [[chữ, thiếu?], …] */
function soChu(dung,viet){const A=[...dung],B=[...sach(viet)],n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  const g=c=>sach(c);
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=g(A[i])&&g(A[i])===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  let i=0,j=0;const ra=[];
  while(i<n){if(!g(A[i])){ra.push([A[i++],false]);continue}
    if(j<m&&g(A[i])===B[j]&&L[i][j]===L[i+1][j+1]+1){ra.push([A[i++],false]);j++}
    else if(j<m&&L[i][j+1]>=L[i+1][j])j++;else ra.push([A[i++],true])}
  return ra}
const toThieu=(dung,viet)=>soChu(dung,viet).map(([c,t])=>t?'<mark>'+esc(c)+'</mark>':esc(c)).join('');
const logo=VO?`<span class="nvn-an" lang="zh" aria-hidden="true">${DICH?'翻译':'听写'}</span>`:'<span class="nvn-logo" aria-hidden="true"><i></i><i></i><i></i></span>';
const TEN_DAU=DICH?'Dịch Việt – Trung <span lang="zh">翻译</span>':'Nghe viết <span lang="zh">听写</span>';
const dau=(h1,phu)=>`<div class="nvn-dau"><div class="nvn-ten">${logo}<div><h1>${h1}</h1><p class="nvn-bai">${esc(ten)}</p>${S?`<p class="nvn-em">${esc(S.ten)}</p>`:''}</div></div>${phu||''}</div>`;

const KEY='nvn:'+NHIEM.i+':'+location.pathname,DAU=bam(DE.map(x=>x.a).join('|'));
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const mota=[soTu?soTu+' từ':'',soCau?soCau+' câu':''].filter(Boolean).join(' và ');

/* ---------- âm thanh: dùng chính file của bài ---------- */
const au=new Audio();au.preload='auto';let dich=null,cham=false,dangSrc='';
function im(){dich=null;au.pause()}
function phat(){const it2=man&&man._it||DE[0];if(!it2.src)return;
  if(dangSrc!==it2.src){dangSrc=it2.src;au.src=it2.src}
  au.defaultPlaybackRate=au.playbackRate=cham?0.75:1;
  const tu=it2.seg?it2.seg[0]:0;dich=it2.seg?it2.seg[1]:null;
  const tua=()=>{if(dangSrc===it2.src)try{au.currentTime=tu}catch(e){}};
  if(au.readyState>=1)tua();else au.addEventListener('loadedmetadata',tua,{once:true});
  au.play().catch(e=>{if(e&&e.name==='AbortError')return;bao('Chưa phát được âm thanh. Bấm nút nghe lần nữa.')})}
au.addEventListener('error',()=>bao('Không tải được âm thanh. Kiểm tra mạng rồi bấm nghe lại.'));
setInterval(()=>{if(dich!==null&&!au.paused&&au.currentTime>=dich){au.pause()}
  const n=man&&man.querySelector('.nvn-nghe');if(n)n.classList.toggle('dang',!au.paused);if(man)man.classList.toggle('dang',!au.paused)},60);

/* ---------- màn làm bài ---------- */
let man=null;
const bao=t=>{const e=man&&man.querySelector('.nvn-bao');if(e)e.textContent=t};
function dung(){
  mau();document.body.classList.add('nvn-on');
  man=document.createElement('main');man.className='nvn gd-'+GD+(DICH?' v-dich':'');
  man.innerHTML=`<div class="nvn-khung">
    ${dau(TEN_DAU,'<div class="nvn-so"><b class="nvn-stt"></b><small class="nvn-loai"></small></div>')}
    <div class="nvn-thanh" aria-hidden="true">${CAC_O?DE.map(()=>'<i></i>').join(''):'<i></i>'}</div>
    <div class="nvn-giua">
      ${DICH?'<div class="nvn-de"><small></small><p></p><span></span></div>':''}
      <div class="nvn-kq" aria-live="polite" hidden></div>
      ${BANG?hinhBang():''}
      <button type="button" class="nvn-nghe" aria-label="Nghe"><span class="nvn-tron">${ic('loa')}</span><span class="nvn-chu"><b>Nghe</b><span class="nvn-song" aria-hidden="true">${'<i></i>'.repeat(13)}</span><small>Chạm để nghe lại</small></span><span class="nvn-lai">Nghe lại</span></button>
      <div class="nvn-phu"><button type="button" class="nvn-cham" aria-pressed="false">Đọc chậm</button><span class="nvn-dung"></span></div>
      <label class="nvn-nhap"><span>${BANG?'Viết lên nhãn băng':DICH?'Gõ tiếng Trung':'Gõ chữ Hán'}</span>${VO?'<div class="nvn-otu" aria-hidden="true" lang="zh"></div>':''}<textarea class="nvn-o" lang="zh-CN" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${DICH?'Gõ câu tiếng Trung…':'Gõ chữ Hán vừa nghe…'}" aria-label="${DICH?'Gõ câu tiếng Trung':'Gõ chữ Hán vừa nghe'}"></textarea></label>
      <p class="nvn-bao" role="status"></p>
      <button type="button" class="nv-btn chinh nvn-nut"></button>
    </div></div>`;
  document.body.appendChild(man);
  const o=man.querySelector('.nvn-o');
  o.onpaste=o.ondrop=e=>e.preventDefault();
  if(VO){o.addEventListener('input',veO);o.addEventListener('compositionend',veO)}
  o.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();if(!e.isComposing&&e.keyCode!==229)bam1()};
  man.addEventListener('keydown',e=>e.stopPropagation());   // phím không lọt xuống phím tắt lật trang của bài
  man.querySelector('.nvn-nghe').onclick=()=>{bao('');phat();if(!o.readOnly)o.focus({preventScroll:true})};
  man.querySelector('.nvn-cham').onclick=e=>{cham=!cham;e.currentTarget.setAttribute('aria-pressed',cham);phat()};
  man.querySelector('.nvn-nut').onclick=bam1;
  cau();
}
/* ô 田字格 hiện các chữ đã gõ + một ô chờ; chữ cái pinyin đang gõ dở thì không đưa vào ô */
function veO(){const h=man&&man.querySelector('.nvn-nhap .nvn-otu');if(!h)return;
  const c=[...man.querySelector('.nvn-o').value].filter(x=>!/[\sa-zA-Z'’]/.test(x));
  h.className='nvn-otu'+(c.length>14?' rat-nho':c.length>5?' nho':'');
  h.innerHTML=c.map(x=>`<span class="tian"><b>${esc(x)}</b></span>`).join('')+'<span class="tian cho"><b></b></span>'}
function dem(){const n=S.kq.length,d=S.kq.filter(k=>k.d).length;
  if(CAC_O)man.querySelectorAll('.nvn-thanh i').forEach((e,i)=>e.className=i<n?(S.kq[i].d?'d':'s'):i===n?'h':'');
  else man.querySelector('.nvn-thanh i').style.width=n/DE.length*100+'%';
  man.querySelector('.nvn-dung').innerHTML=ic('sao')+'Đúng '+d}
function cau(){
  if(S.kq.length>=DE.length)return xong();
  const i=S.kq.length,it=DE[i],o=man.querySelector('.nvn-o'),b=man.querySelector('.nvn-nut');
  man._it=it;man._cho=false;dem();
  man.classList.remove('da-cham');
  man.querySelector('.nvn-stt').textContent=(i+1)+' / '+DE.length;man.querySelector('.nvn-loai').textContent=DICH?'Dịch câu':it.loai==='tu'?'Từ mới':'Câu bài khoá';
  if(DICH){const de=man.querySelector('.nvn-de');de.querySelector('small').textContent=it.nguoi?it.nguoi+' nói':'Câu trong bài';de.querySelector('p').textContent=it.vi;de.querySelector('span').textContent=soHan(it.a)+' chữ Hán';
    man.querySelector('.nvn-lai').textContent='Nghe câu trong bài';man.classList.toggle('khong-am',!it.src)}
  o.value='';o.readOnly=false;o.rows=it.loai==='tu'||VO?1:2;o.className='nvn-o '+it.loai;veO();
  man.querySelector('.nvn-kq').hidden=true;bao('');b.innerHTML=ic('tick')+'Trả lời';
  o.focus({preventScroll:true});
}
function bam1(){
  if(man._cho){man._cho=false;im();cau();if(!DICH&&S.kq.length<DE.length)phat();return}
  const i=S.kq.length,it=DE[i],o=man.querySelector('.nvn-o'),t=o.value.trim();
  if(!t){bao(DICH?'Em gõ câu tiếng Trung rồi hãy bấm Trả lời.':'Em gõ chữ Hán vừa nghe rồi hãy bấm Trả lời.');o.focus();return}
  if(!/[\u3400-\u9fff]/.test(t)){bao('Gõ bằng chữ Hán nhé. Em bật bộ gõ tiếng Trung rồi gõ lại.');o.focus();return}
  const ok=dapAn(it.a).includes(sach(t));
  S.kq.push({t:t.slice(0,80),d:ok?1:0});luu();dem();
  man._cho=true;o.readOnly=true;o.classList.add(ok?'ok':'sai');bao('');man.classList.add('da-cham');
  const k=man.querySelector('.nvn-kq');k.hidden=false;k.className='nvn-kq '+(ok?'ok':'sai');
  /* bento: từ ngắn thì mỗi chữ một ngăn */
  const chu=ok?[...it.a].map(c=>[c,false]):soChu(it.a,t),ngan=BENTO&&!DICH&&chu.length<=4;
  /* vở: đáp án trong ô 田字格, chữ viết được khoanh bút đỏ, chữ còn thiếu tô đỏ */
  const han=VO?`<div class="nvn-otu cham${chu.length>14?' rat-nho':chu.length>5?' nho':' khoanh'}" lang="zh">${chu.map(([c,th])=>`<span class="tian ${th?'s':sach(c)?'d':''}"><b>${esc(c)}</b></span>`).join('')}</div>`
    :ngan?`<div class="nvn-o-chu" lang="zh">${chu.map(([c,th])=>`<span class="${th?'s':''}">${esc(c)}</span>`).join('')}</div>`:`<p class="nvn-han" lang="zh">${ok?esc(it.a):toThieu(it.a,t)}</p>`;
  k.innerHTML=`<b class="nvn-tin">${ic(ok?'tick':'sai')}${DICH?(ok?'Khớp câu trong bài!':'Khác câu trong bài'):ok?'Chính xác!':'Chưa đúng'}</b>${han}<div class="nvn-nghia"><p class="nvn-py">${esc(it.py||'')}</p><p class="nvn-vi">${esc(it.vi||'')}</p></div>${ok?'':`<p class="nvn-viet">Em viết: <span lang="zh">${esc(t)}</span></p>`}`;
  const b=man.querySelector('.nvn-nut');b.innerHTML=ic(i+1<DE.length?'tg-phai':'cup')+(i+1<DE.length?'Câu tiếp':'Xem kết quả');
  b.focus({preventScroll:true});setTimeout(()=>b.scrollIntoView({block:'nearest',behavior:'smooth'}),60);
}

/* ---------- xong: mã nộp bài ---------- */
function maNop(){
  const d=S.kq.filter(k=>k.d).length;
  if(!S.ma){
    const x=DE.map((it,i)=>[it,S.kq[i]]).filter(([,k])=>!k.d).slice(0,15).map(([it,k])=>[((it.loai==='tu'?'Từ: ':'Câu: ')+it.a).slice(0,50),k.t.slice(0,60),0]);
    const o={i:NHIEM.i,b:location.pathname,t:(LOAI+' · '+ten).slice(0,70),n:S.ten,k:NHIEM.l||'',h:NHIEM.h||'',d:Date.now(),s:S.giay,c:d,m:DE.length,p:0,q:DE.length,a:S.lan,x};
    const p=nenMa(o);S.ma='NV1.'+p+'.'+bam(p);S.nopLuc=o.d;luu();
    if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'nop-nghe-viet',event:true});
  }
  return d;
}
function xong(){
  im();const d=maNop(),sai=DE.map((it,i)=>[it,S.kq[i]]).filter(([,k])=>!k.d),tre=NHIEM.h&&iso(new Date(S.nopLuc))>NHIEM.h;
  const tin=`${S.ten} đã làm xong: ${LOAI} · ${ten}\nĐúng ngay lần đầu: ${d}/${DE.length}${tre?'\n(nộp trễ hạn)':''}\nMã nộp bài:\n${S.ma}`;
  man._cho=false;
  man.classList.remove('da-cham');man.classList.add('het');
  man.querySelector('.nvn-khung').innerHTML=`${dau('Xong rồi! <span lang="zh">完成</span>')}
    <p class="nvn-diem"><span><b>${d}</b> / ${DE.length}</span>${VO?`<em lang="zh">${d/DE.length>=.8?'很好':'加油'}</em>`:''}<small>${DICH?'khớp câu trong bài ngay lần đầu':'đúng ngay lần đầu'}${tre?' · trễ hạn':''}</small></p>
    ${BANG?hinhBang():''}
    ${CAC_O?`<div class="nvn-thanh bam">${DE.map((it,i)=>`<button type="button" class="${S.kq[i].d?'d':'s'}" data-i="${i}" aria-label="Câu ${i+1}, ${S.kq[i].d?'đúng':'sai'}"></button>`).join('')}</div>${DE.some(it=>it.src)?'<p class="nvn-goi">Chạm một ô để nghe lại</p>':''}`:''}
    <div class="nvn-gui"><p><b>Bước cuối:</b> bấm nút dưới đây rồi <b>dán vào Zalo gửi thầy cô</b>.</p>
    <button type="button" class="nv-btn chinh nvn-nut" data-c>${ic('chep')} Chép để gửi thầy cô</button>
    <textarea class="nv-ma" readonly rows="3" aria-label="Tin nhắn kèm mã nộp bài">${esc(tin)}</textarea></div>
    ${sai.length?`<h2>Cần ôn lại</h2><ul class="nvn-on-lai">${sai.map(([it,k],j)=>`<li class="${it.loai}"><div><p class="nvn-han" lang="zh">${toThieu(it.a,k.t)}</p><p class="nvn-py">${esc(it.py||'')}</p><p class="nvn-vi">${esc(it.vi||'')}</p><p class="nvn-viet">Em viết: <span lang="zh">${esc(k.t)}</span></p></div>${it.src?`<button type="button" data-n="${j}" aria-label="Nghe lại">${ic('loa')}</button>`:''}</li>`).join('')}</ul>`:`<p class="nvn-goi">${DICH?'Em dịch khớp hết. Giỏi lắm!':'Em viết đúng hết. Giỏi lắm!'}</p>`}
    <button type="button" class="nvn-lam-lai" data-lai>Làm lại từ đầu</button>`;
  const k=man.querySelector('.nvn-khung');
  k.onclick=e=>{const c=e.target.closest('[data-c]');if(c)chep(tin,c);
    const n=e.target.closest('[data-n]');if(n){man._it=sai[+n.dataset.n][0];nghe1(man._it)}
    const i=e.target.closest('[data-i]');if(i){man._it=DE[+i.dataset.i];nghe1(man._it)}
    const l=e.target.closest('[data-lai]');if(l){if(l.dataset.chac){S={ten:S.ten,dau:DAU,kq:[],giay:0,lan:S.lan+1};luu();location.reload()}else{l.dataset.chac=1;l.textContent='Bấm lần nữa để xoá và làm lại'}}};
  scrollTo(0,0);man.scrollTop=0;
}
function nghe1(it){if(!it.src)return;if(dangSrc!==it.src){dangSrc=it.src;au.src=it.src}au.playbackRate=1;dich=it.seg?it.seg[1]:null;
  const tua=()=>{try{au.currentTime=it.seg?it.seg[0]:0}catch(e){}};if(au.readyState>=1)tua();else au.addEventListener('loadedmetadata',tua,{once:true});au.play().catch(()=>{})}

function vao(){dung();
  setInterval(()=>{if(!document.hidden&&S&&!S.ma){S.giay++;if(S.giay%10===0)luu()}},1000);
  new MutationObserver(mau).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})}
if(S&&S.ten&&S.dau===DAU){document.body.classList.add('nvn-on');vao();return}
/* màn bắt đầu: cùng giao diện với màn làm bài */
const cu=S;S=null;document.body.classList.add('nvn-on');mau();
const dauVao=document.createElement('main');dauVao.className='nvn bat-dau gd-'+GD;
dauVao.innerHTML=`<div class="nvn-khung">
  ${dau(TEN_DAU,BENTO||BANG?`<div class="nvn-so"><b>${DE.length}</b><small>câu</small></div>`:'')}
  ${BANG?hinhBang():''}
  <div class="nvn-chao"><span class="nvn-tron">${ic(DICH?'hoi-thoai':'tai-nghe')}</span><div><b>${DICH?'Đọc tiếng Việt, gõ tiếng Trung':'Nghe rồi gõ chữ Hán'}</b><span>${mota}</span></div></div>
  ${NHIEM.l||NHIEM.h?`<p class="nvn-lop">${NHIEM.l?esc(NHIEM.l):''}${NHIEM.l&&NHIEM.h?' · ':''}${NHIEM.h?`Hạn nộp ${ngay(NHIEM.h)}`:''}</p>`:''}
  <ul class="nvn-luat"><li>${DICH?'Dịch <b>đúng như câu trong bài khoá</b>.':'Nghe lại bao nhiêu lần cũng được.'}</li><li>Mỗi câu chỉ chấm <b>lần trả lời đầu tiên</b>.</li><li>Làm xong, chép <b>mã nộp bài</b> gửi thầy cô qua Zalo.</li><li class="nvn-may">Dùng máy tính: bật <b>bộ gõ tiếng Trung</b>, bấm <b>Enter</b> để trả lời và sang câu.</li></ul>
  <label class="nvn-ten-nhap"><span>Họ và tên của em</span><input id="nvTen" maxlength="40" autocomplete="name" enterkeyhint="go" placeholder="Nguyễn Văn A"></label>
  <p class="nvn-bao" role="status"></p>
  <button type="button" class="nv-btn chinh nvn-nut" data-bd>${DICH?'Bắt đầu dịch':'Bắt đầu nghe'}</button></div>`;
document.body.appendChild(dauVao);
const oTen=dauVao.querySelector('#nvTen');
const bd=()=>{const t=oTen.value.trim().replace(/\s+/g,' ');if(t.length<2){dauVao.querySelector('.nvn-bao').textContent='Em gõ họ tên (ít nhất 2 chữ cái) rồi bấm Bắt đầu nhé.';oTen.focus();return}
  S={ten:t,dau:DAU,kq:[],giay:0,lan:(cu&&cu.lan)||1};luu();dauVao.remove();vao();if(!DICH)phat()};
dauVao.querySelector('[data-bd]').addEventListener('click',bd);oTen.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();bd()}});
dauVao.addEventListener('keydown',e=>e.stopPropagation());
new MutationObserver(mau).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
