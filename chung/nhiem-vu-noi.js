// BÀI NÓI "ĐÓNG VAI BÀI KHOÁ" (07/12/2026): link ?nv= mang v:'noi', d:'d1' (đoạn hội thoại), r:'A'|'B'|'' (vai).
// Học viên ghi âm từng câu của vai mình, máy ghép thành MỘT file âm thanh mang tên học viên để gửi thầy cô.
// THEO CẶP (p:1, mỗi bạn một máy): bạn thứ nhất ghi vai của mình, gửi file cho bạn cùng cặp; bạn thứ hai nạp file đó
// (nghe được giọng bạn theo từng câu), ghi vai còn lại, máy ghép thành một đoạn đối thoại đủ hai giọng.
// NHÓM BA (08/12/2026): đoạn ba vai cũng p:1. File chuyền bạn 1 -> bạn 2 -> bạn 3, mỗi chặng mang giọng của mọi bạn trước;
// meta.ds liệt kê từng bạn (vai, tên, hình). Chỉ bạn ghi cuối làm video nộp thầy cô.
// HAI BẠN BA VAI (08/12/2026): p:2. Vai nhiều câu nhất là một phần, hai vai còn lại gộp thành phần kia; S.vai, meta.v là mã PHẦN.
// Mốc từng câu nằm trong khối 'llnv' cuối file WAV, nên file phải được chuyển nguyên vẹn (gửi dạng tệp).
// Web tĩnh, không máy chủ: âm thanh chỉ nằm trên máy học viên cho tới khi em tự gửi đi.
// ĐỌC ĐOẠN VĂN (07/12/2026): đoạn trong trang mang class "dlg doan" -> một mình đọc cả đoạn, không chọn vai; video là trang đọc.
// ĐOẠN TÌNH HUỐNG (13/12/2026): đoạn có câu class "line free" (chỉ có gợi ý .cue, học viên tự nói). Không bao giờ hiện câu mẫu;
// màn ghi âm hiện gợi ý, học viên nói xong thì GÕ LẠI câu đã nói bằng chữ Hán (S.go, đi kèm file qua meta.g); video hiện đúng câu đó.
// Làm một mình thì câu tự nói của vai kia (không ai đọc) video lấy câu mẫu.
// Trang bài đặt window.NVNOI={say(chữ,giọng)->Promise, stop(), co(chữ)->bool} rồi mới nạp file này.
(function(){
const N=window.NV,B=window.NVNOI;if(!N||!B||!N._.nhiem())return;
const NV=N._.nhiem(),{hop,esc,ic,ngay,iso,mau}=N._;
const root=document.getElementById(NV.d);if(!root)return;
const DOC=root.classList.contains('doan');
const TEN_BAI=document.title.split(/\s[–|]\s/)[0].trim();
const TINH=!!root.querySelector('.line.free');
const so=[...document.querySelectorAll('.dlg[id]')].filter(e=>!!e.querySelector('.line.free')===TINH).indexOf(root)+1;
const DOAN=(TINH?'Tình huống ':'Bài khoá ')+so;
const chu=(l,c)=>{const e=l.querySelector(c);return e?e.textContent.trim():''};
const CAU=[...root.querySelectorAll('.line[data-who]')].map(l=>{const tu=l.classList.contains('free');return {who:DOC?'A':l.dataset.who,p:l.hasAttribute('data-p'),sex:l.dataset.sex,tu,cue:tu?chu(l,'.cue'):'',mau:tu?chu(l,'.hz'):'',say:tu?'':l.dataset.say,ten:chu(l,'.ai'),hz:tu?'':chu(l,'.hz'),py:tu?'':chu(l,'.py'),vi:tu?'':chu(l,'.vi')}});
const TEN={};CAU.forEach(c=>TEN[c.who]=DOC?'đoạn văn':c.ten);
const KEY='nv:'+NV.i+':'+location.pathname;
const coGhi=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&(window.AudioContext||window.webkitAudioContext));
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(S&&S.ban){S.truoc=[S.ban];delete S.ban}   // bản lưu từ trước khi có nhóm ba
const daGo=i=>(S&&S.go&&S.go[i]||'').trim();   // câu tự nói học viên đã gõ
const coHan=t=>/[\u3400-\u9fff]/.test(t);
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const AM={};          // số thứ tự câu -> Blob đã ghi
let REC=null,FILE=null,man=null,giuaGhep=0,MOC=null,VIDEO=null,PHIM=null;   // PHIM: màn tạo video đang mở

// ----- cất bản ghi trong máy để lỡ chuyển sang Zalo rồi quay lại không mất -----
const kho=()=>new Promise((ok,loi)=>{const q=indexedDB.open('nv-noi',1);q.onupgradeneeded=()=>q.result.createObjectStore('am');q.onsuccess=()=>ok(q.result);q.onerror=()=>loi(q.error)});
async function cat(i,blob){try{const d=await kho(),t=d.transaction('am','readwrite');blob?t.objectStore('am').put(blob,KEY+'#'+i):t.objectStore('am').delete(KEY+'#'+i)}catch(e){}}
async function lay(){try{const d=await kho(),s=d.transaction('am').objectStore('am');
  await Promise.all(CAU.map((c,i)=>new Promise(ok=>{const q=s.get(KEY+'#'+i);q.onsuccess=()=>{if(q.result)AM[i]=q.result;ok()};q.onerror=()=>ok()})))}catch(e){}}

const CAP=!!NV.p&&!DOC,HZ=16000;
const NHANVAT=Object.keys(TEN).sort();
const GOP=CAP&&NV.p===2&&NHANVAT.length>2;   // hai bạn chia ba vai
const soCauVai=v=>CAU.filter(c=>c.who===v).length;
const CHINH=NHANVAT.reduce((a,b)=>soCauVai(b)>soCauVai(a)?b:a,NHANVAT[0]);
const phanVai=v=>!GOP||v===CHINH?v:NHANVAT.find(x=>x!==CHINH);   // vai trong bài -> phần một học viên nhận
const PHAN=[...new Set(NHANVAT.map(phanVai))].sort(),TENP={};
PHAN.forEach(p=>TENP[p]=NHANVAT.filter(v=>phanVai(v)===p).map(v=>TEN[v]).join(' + '));
const SOVAI=PHAN.length,BA=CAP&&SOVAI>2;
const truoc=()=>S&&S.truoc||[];                        // các bạn đã ghi trước, lấy từ file nhận được
const nguoiCua=v=>truoc().find(p=>p.vai===phanVai(v));
const chuaDu=()=>CAP&&truoc().length<SOVAI-1;          // sau em còn bạn phải ghi
const tenNhom=()=>[...truoc().map(p=>p.ten),S.ten];
const noiTen=ds=>ds.length<2?ds[0]||'':ds.slice(0,-1).join(', ')+' và '+ds[ds.length-1];
const banSau=()=>!BA?'bạn cùng cặp':truoc().length?'bạn ghi cuối':'bạn thứ hai';
function wav(mau16,meta){   // mau16: Int16Array mono 16 kHz
  const them=meta?new TextEncoder().encode(JSON.stringify(meta)):null,le=them?them.length%2:0,n=mau16.length*2;
  const buf=new ArrayBuffer(44+n+(them?8+them.length+le:0)),w=new DataView(buf),viet=(p,t)=>{for(let k=0;k<t.length;k++)w.setUint8(p+k,t.charCodeAt(k))};
  viet(0,'RIFF');w.setUint32(4,buf.byteLength-8,true);viet(8,'WAVEfmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);
  w.setUint32(24,HZ,true);w.setUint32(28,HZ*2,true);w.setUint16(32,2,true);w.setUint16(34,16,true);viet(36,'data');w.setUint32(40,n,true);
  for(let k=0;k<mau16.length;k++)w.setInt16(44+k*2,mau16[k],true);
  if(them){viet(44+n,'llnv');w.setUint32(48+n,them.length,true);new Uint8Array(buf,52+n).set(them)}
  return buf;
}
// file của bạn -> {nguoi:[{ten,vai,av}], am:{số câu: Blob}}; ném lỗi bằng câu nói cho học viên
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
  if(meta.ghep)throw `File này đã ghép đủ ${BA?'ba':'hai'} bạn rồi, chỉ cần gửi cho thầy cô.`;
  const ds=Array.isArray(meta.ds)?meta.ds:[{v:meta.v,n:meta.n,av:meta.av}];
  const nguoi=ds.map(p=>({ten:String(p&&p.n||'bạn cùng nhóm').slice(0,40),vai:p&&p.v,av:p&&hopLe(p.av)?p.av:''}));
  const vai=new Set(nguoi.map(p=>p.vai));
  if(!nguoi.length||vai.size!==nguoi.length||vai.size>=SOVAI||nguoi.some(p=>!Object.prototype.hasOwnProperty.call(TENP,p.vai)))throw LA;
  const am={};meta.c.forEach(([i,a,b])=>{if(CAU[i]&&vai.has(phanVai(CAU[i].who))&&b>a)am[i]=new Blob([wav(data.subarray(a,b))],{type:'audio/wav'})});
  if(CAU.some((c,i)=>vai.has(phanVai(c.who))&&!am[i]))throw 'File của bạn chưa đủ câu. Em nhờ bạn gửi lại nhé.';
  const go={};Object.keys(am).forEach(i=>{const t=meta.g&&meta.g[i];if(CAU[i].tu&&typeof t==='string')go[i]=t.slice(0,80)});
  return {nguoi,am,go};
}

const cuaEm=()=>CAU.map((c,i)=>i).filter(i=>phanVai(CAU[i].who)===S.vai);
const duBan=()=>CAU.every((c,i)=>!nguoiCua(c.who)||AM[i]);
const daGhi=()=>cuaEm().filter(i=>AM[i]);
const thieuChu=()=>cuaEm().filter(i=>CAU[i].tu&&!coHan(daGo(i)));

// ----- hình đại diện cho video: 8 hình tự vẽ ('h0'..'h7') hoặc ảnh của học viên (JPEG 192px, nằm trong máy và trong file) -----
const mat=(x1,x2,y,r)=>`<circle cx="${x1}" cy="${y}" r="${r||4}" fill="#2E2226"/><circle cx="${x2}" cy="${y}" r="${r||4}" fill="#2E2226"/>`;
const cuoi=(y,m)=>`<path d="M43 ${y}q7 7 14 0" fill="none" stroke="${m||'#2E2226'}" stroke-width="3" stroke-linecap="round"/>`;
const ma=(y)=>`<g fill="#F58C9A" opacity=".55"><circle cx="30" cy="${y}" r="5.5"/><circle cx="70" cy="${y}" r="5.5"/></g>`;
const mui=(y,m)=>`<ellipse cx="50" cy="${y}" rx="4.5" ry="3.2" fill="${m||'#2E2226'}"/>`;
const HINH=[['Gấu trúc','#BFE3D0','<g fill="#2E2226"><circle cx="27" cy="31" r="12"/><circle cx="73" cy="31" r="12"/></g><ellipse cx="50" cy="57" rx="34" ry="31" fill="#fff"/><g fill="#2E2226"><ellipse cx="37" cy="52" rx="9" ry="11" transform="rotate(30 37 52)"/><ellipse cx="63" cy="52" rx="9" ry="11" transform="rotate(-30 63 52)"/></g><g fill="#fff"><circle cx="38" cy="52" r="3.5"/><circle cx="62" cy="52" r="3.5"/></g>'+mui(66)+cuoi(70)],
  ['Mèo','#FFD3C2','<path d="M20 50L23 17l24 17zM80 50L77 17 53 34z" fill="#F6A04D"/><ellipse cx="50" cy="58" rx="33" ry="29" fill="#F6A04D"/><ellipse cx="50" cy="70" rx="17" ry="12" fill="#FFF3E6"/>'+mat(38,62,54)+mui(64,'#C8505E')+cuoi(68)+'<path d="M12 60l17 3M12 72l17-3M88 60l-17 3M88 72l-17-3" stroke="#8A5A33" stroke-width="2" stroke-linecap="round"/>'],
  ['Thỏ','#CFE0FA','<g fill="#fff"><ellipse cx="37" cy="27" rx="9" ry="23"/><ellipse cx="63" cy="27" rx="9" ry="23"/></g><g fill="#F7B6C2"><ellipse cx="37" cy="28" rx="4" ry="15"/><ellipse cx="63" cy="28" rx="4" ry="15"/></g><circle cx="50" cy="64" r="28" fill="#fff"/>'+mat(40,60,60)+ma(70)+mui(69,'#E0545F')+cuoi(73)],
  ['Gấu','#FBE6A8','<g fill="#9A6A45"><circle cx="26" cy="32" r="12"/><circle cx="74" cy="32" r="12"/></g><circle cx="50" cy="57" r="32" fill="#9A6A45"/><ellipse cx="50" cy="68" rx="15" ry="12" fill="#EBD3B7"/>'+mat(38,62,52)+mui(63)+cuoi(69)],
  ['Hổ','#D9CFF3','<g fill="#F2A52B"><circle cx="25" cy="33" r="11"/><circle cx="75" cy="33" r="11"/></g><circle cx="50" cy="57" r="32" fill="#F2A52B"/><path d="M50 26v13M41 28l3 10M59 28l-3 10M19 54l11 2M81 54l-11 2" stroke="#5A3A20" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="50" cy="69" rx="18" ry="13" fill="#FFF3E6"/>'+mat(38,62,52)+mui(64,'#5A3A20')+cuoi(69)],
  ['Ếch','#FFD9E1','<g fill="#7CBF6B"><circle cx="31" cy="35" r="15"/><circle cx="69" cy="35" r="15"/><ellipse cx="50" cy="60" rx="35" ry="27"/></g><g fill="#fff"><circle cx="31" cy="35" r="9"/><circle cx="69" cy="35" r="9"/></g>'+mat(31,69,35,4.5)+ma(62)+'<path d="M34 64q16 15 32 0" fill="none" stroke="#2E2226" stroke-width="3" stroke-linecap="round"/>'],
  ['Chim cánh cụt','#C4E7EE','<ellipse cx="50" cy="56" rx="33" ry="34" fill="#34435E"/><path d="M50 42c-6-12-27-7-25 11 1 17 14 30 25 30s24-13 25-30c2-18-19-23-25-11z" fill="#fff"/>'+mat(39,61,54)+ma(65)+'<path d="M42 63h16l-8 11z" fill="#F2A52B"/>'],
  ['Cáo','#E3EDC4','<path d="M16 56L20 16l27 20zM84 56L80 16 53 36z" fill="#E2703A"/><path d="M50 86C28 82 16 66 18 52c4-14 18-20 32-20s28 6 32 20c2 14-10 30-32 34z" fill="#E2703A"/><path d="M50 86C32 82 20 70 19 58c12-2 24 5 31 16 7-11 19-18 31-16-1 12-13 24-31 28z" fill="#fff"/>'+mat(37,63,53)+mui(80)]];
const svgHinh=n=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200"><rect width="100" height="100" fill="${HINH[n][1]}"/>${HINH[n][2]}</svg>`);
const hopLe=a=>typeof a==='string'&&(/^h[0-7]$/.test(a)||a.length<90000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/]+=*$/.test(a));
const nguonAv=a=>a[0]==='h'?svgHinh(+a[1]):a;
const catTron=f=>new Promise((ok,loi)=>{const a=new Image(),u=URL.createObjectURL(f);   // cắt vuông ở giữa, thu còn 192px
  a.onload=()=>{const c=document.createElement('canvas'),n=Math.min(a.naturalWidth,a.naturalHeight);c.width=c.height=192;
    c.getContext('2d').drawImage(a,(a.naturalWidth-n)/2,(a.naturalHeight-n)/2,n,n,0,0,192,192);URL.revokeObjectURL(u);const d=c.toDataURL('image/jpeg',.8);hopLe(d)?ok(d):loi()};
  a.onerror=()=>{URL.revokeObjectURL(u);loi()};a.src=u});

// ----- hướng dẫn cho học viên -----
const NOP1='Ghi đủ các câu, bấm <b>Tạo video để gửi</b>, giữ màn hình mở đến khi xong.',NOP2='Bấm <b>Gửi video</b>, chọn Zalo rồi chọn thầy cô.';
const ol=ds=>`<ol class="nv-ds">${ds.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const MOT=['Bấm <b>Ghi âm</b> ở câu của em, đọc xong bấm <b>Dừng ghi</b>. Lần đầu máy hỏi dùng micro thì chọn <b>Cho phép</b>.'+(TINH?' Câu ghi <b>Em tự nói</b> thì em nói bằng tiếng Trung theo gợi ý, rồi gõ lại câu vừa nói bằng chữ Hán vào ô bên dưới.':''),
  'Bấm nút phát để nghe lại. Chưa ưng thì bấm <b>Ghi lại</b>.',
  NOP1,NOP2];
const TRUOC=['Chọn vai, gõ họ tên, chọn hình đại diện, bấm <b>Bắt đầu</b>.',MOT[0],MOT[1],
  'Ghi đủ các câu, bấm <b>Gửi cho bạn cùng cặp</b>, chọn Zalo rồi chọn bạn. Đừng đổi tên hay chỉnh sửa tệp.'];
const SAU=['Mở Zalo, <b>lưu tệp bạn gửi về máy</b> (bấm giữ vào tệp, chọn lưu về máy; iPhone lưu vào ứng dụng <b>Tệp</b>).',
  'Mở link bài nói, bấm <b>Chọn file của bạn</b> và chọn tệp vừa lưu. Máy tự giao em vai còn lại.',
  'Gõ họ tên, chọn hình đại diện, bấm <b>Bắt đầu</b>. Nghe giọng bạn ở từng câu rồi ghi câu đáp của em.',
  NOP1+' Video có giọng của cả hai bạn.',NOP2];
const NHAT=[TRUOC[0],MOT[0],MOT[1],'Ghi đủ các câu, bấm <b>Gửi cho bạn thứ hai</b>, chọn Zalo rồi chọn bạn. Đừng đổi tên hay chỉnh sửa tệp.'];
const HAI=[SAU[0],'Mở link bài nói, bấm <b>Chọn file của bạn</b> và chọn tệp vừa lưu. Chọn một trong hai vai còn lại.',
  'Gõ họ tên, chọn hình đại diện, bấm <b>Bắt đầu</b>. Nghe giọng bạn rồi ghi các câu của em.',
  'Ghi đủ các câu, bấm <b>Gửi cho bạn ghi cuối</b>, chọn Zalo rồi chọn bạn. Tệp này có giọng của cả hai bạn.'];
const CUOI=[SAU[0],'Mở link bài nói, bấm <b>Chọn file của bạn</b> và chọn tệp <b>bạn thứ hai</b> gửi. Máy tự giao em vai còn lại.',
  'Gõ họ tên, chọn hình đại diện, bấm <b>Bắt đầu</b>. Nghe giọng hai bạn rồi ghi các câu của em.',
  NOP1+' Video có giọng của cả ba bạn.',NOP2];
const SUCO=()=>`<details class="nvg-suco"><summary>Gặp trục trặc?</summary><ul class="nv-ds">
  <li><b>Không ghi âm được:</b> mở link bằng Safari (iPhone) hoặc Chrome (Android), không mở ngay trong Zalo, và cho phép dùng micro.</li>
  <li><b>Bấm Gửi mà không thấy Zalo:</b> bấm <b>Tải video</b> (hoặc <b>Tải file</b>), rồi mở Zalo gửi tệp đó.</li>
  <li><b>Không tạo được video:</b> bấm <b>Gửi file âm thanh</b> để nộp tiếng trước.</li>
  ${CAP?'<li><b>Máy báo file không đọc được:</b> nhờ bạn gửi lại, gửi dạng tệp, rồi lưu lại về máy.</li>':''}
  <li><b>Lỡ thoát ra:</b> mở lại link bằng đúng trình duyệt đã ghi, bản ghi thường vẫn còn.</li></ul></details>`;
const DOCMOT=['Bấm <b>Ghi âm</b> ở từng câu, đọc xong bấm <b>Dừng ghi</b>. Lần đầu máy hỏi dùng micro thì chọn <b>Cho phép</b>.',MOT[1],NOP1,NOP2];
const huongDan=()=>DOC?ol(['Gõ họ tên, chọn hình đại diện, bấm <b>Bắt đầu</b>.',...DOCMOT]):BA?`<p class="nvg-ai-lam">Bạn ghi thứ nhất</p>${ol(NHAT)}<p class="nvg-ai-lam">Bạn ghi thứ hai</p>${ol(HAI)}<p class="nvg-ai-lam">Bạn ghi cuối</p>${ol(CUOI)}`:CAP?`<p class="nvg-ai-lam">Bạn ghi trước</p>${ol(TRUOC)}<p class="nvg-ai-lam">Bạn ghi sau</p>${ol(SAU)}`:ol(['Gõ họ tên'+(NV.r?'':', chọn vai')+', chọn hình đại diện, bấm <b>Bắt đầu</b>.',...MOT]);
// trong màn làm bài: chỉ các bước của đúng người đang làm
const buocCuaEm=()=>{if(DOC)return DOCMOT;if(!CAP)return MOT;if(!truoc().length)return (BA?NHAT:TRUOC).slice(1);
  const nghe='Bấm nút phát dưới chữ '+truoc().map(p=>'<b>Giọng của '+esc(p.ten)+'</b>').join(', ')+' để nghe bạn nói.';
  return [nghe,MOT[0],MOT[1],...(chuaDu()?[HAI[3]]:(BA?CUOI:SAU).slice(3))]};
const nopVideo=()=>!chuaDu()&&!!kieuPhim();   // người nộp bài cho thầy cô thì gửi video (máy không quay được mới gửi file tiếng)

// ----- cổng vào: họ tên (và vai nếu thầy cô để em tự chọn) -----
function cong(){
  const vai=PHAN,chon=DOC?'A':!CAP&&NV.r&&TEN[NV.r]?NV.r:'';
  const soCau=v=>CAU.filter(c=>phanVai(c.who)===v).length;
  const h=hop(`<div class="nv-xong">${ic('mic')}</div><h2>${DOC?'Bài nói: đọc đoạn văn <span>朗读</span>':`Bài nói: đóng vai${BA?' nhóm ba':CAP?' theo cặp':''} <span>角色扮演</span>`}</h2><p class="nv-bai">${esc(TEN_BAI)} · ${DOAN}</p>
    ${NV.l||NV.h?`<p>${NV.l?`<b>${esc(NV.l)}</b>`:''}${NV.l&&NV.h?' · ':''}${NV.h?`Hạn nộp <b>${ngay(NV.h)}</b>`:''}</p>`:''}
    ${huongDan()}${SUCO()}
    ${coGhi?'':'<p role="alert"><b>Trình duyệt này không ghi âm được.</b> Em chép link rồi mở bằng Safari (iPhone) hoặc Chrome (Android) nhé.</p>'}
    ${/Zalo|FBAN|FBAV|Instagram/i.test(navigator.userAgent)&&coGhi?'<p class="nv-nho">Em đang mở trong ứng dụng. Nếu không ghi âm được, hãy mở link bằng Safari hoặc Chrome.</p>':''}
    ${CAP?`<span class="nv-lb">${BA?'Bạn cùng nhóm':'Bạn cùng cặp'} đã gửi file cho em?</span><label class="nv-btn nvg-chon">${ic('tai-ve')} <span>Chọn file của bạn</span><input type="file" accept=".wav,audio/wav,audio/x-wav" data-file></label><p class="nv-nho" data-ban>Chưa có file thì em là người ghi trước: chọn vai bên dưới.</p>`:''}
    ${DOC?'':chon?`<p>Em đóng vai <b>${esc(TENP[chon])}</b> (${soCau(chon)} câu).</p>`:`<span class="nv-lb" data-lbvai>Em chọn vai</span><div class="nv-chon" role="group" aria-label="Chọn vai">${vai.map(v=>`<button type="button" data-vai="${v}" aria-pressed="false">${esc(TENP[v])} · ${soCau(v)} câu</button>`).join('')}</div>`}
    <label class="nv-lb" for="nvTen">Họ và tên của em</label><input id="nvTen" class="nv-in" maxlength="40" autocomplete="name" placeholder="Nguyễn Văn A">
    <span class="nv-lb">Hình đại diện của em <small>(hiện trong video, không chọn cũng được)</small></span><div class="nvg-av" role="group" aria-label="Chọn hình đại diện">${HINH.map((x,n)=>`<button type="button" data-av="h${n}" aria-pressed="false" aria-label="${x[0]}" title="${x[0]}"><img src="${svgHinh(n)}" alt=""></button>`).join('')}<label class="nvg-anh" title="Tải ảnh của em">${ic('tai-ve')}<span>Ảnh của em</span><input type="file" accept="image/*" data-anh aria-label="Tải ảnh của em"></label></div>
    <div class="nv-nut"><button type="button" class="nv-btn chinh" data-bd>Bắt đầu</button><button type="button" class="nv-btn" data-link>${ic('link')} Chép link</button></div>
    <p class="nv-nho" id="nvBao" role="alert" hidden></p>`,'cong');
  let v=chon,ban=null,hinh='';const bao=t=>{const p=h.querySelector('#nvBao');p.textContent=t;p.hidden=!t};
  const chonHinh=a=>{hinh=a;h.querySelectorAll('[data-av]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.av===a));
    const l=h.querySelector('.nvg-anh');if(!l)return;const co=a.length>2;l.classList.toggle('co',co);l.style.backgroundImage=co?`url("${a}")`:''};
  const anh=h.querySelector('[data-anh]');
  if(anh)anh.addEventListener('change',async()=>{const f=anh.files[0];if(!f)return;
    try{chonHinh(await catTron(f));bao('')}catch(e){bao('Chưa dùng được ảnh này. Em chọn ảnh khác hoặc một hình vẽ nhé.')}anh.value=''});
  const chonVai=x=>{v=x;h.querySelectorAll('[data-vai]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vai===x))};
  const daCo=x=>!!ban&&ban.nguoi.some(p=>p.vai===x);
  const file=h.querySelector('[data-file]');
  if(file)file.addEventListener('change',async()=>{const f=file.files[0];if(!f)return;const p=h.querySelector('[data-ban]');
    try{ban=await docFileBan(f);bao('');const con=vai.filter(x=>!daCo(x));if(con.length===1)chonVai(con[0]);else if(!con.includes(v))chonVai('');
      const co=ban.nguoi.map(x=>`<b>${esc(x.ten)}</b> (vai ${esc(TENP[x.vai])})`).join(' và ');
      p.innerHTML=!BA?`Đã nhận file của ${co}. Em đóng vai <b>${esc(TENP[con[0]])}</b>.`
        :con.length>1?`File có giọng của ${co}. Em là <b>bạn thứ hai</b>: chọn một trong hai vai còn lại, ghi xong gửi tiếp cho bạn ghi cuối.`
        :`File có giọng của ${co}. Em là <b>bạn ghi cuối</b>, đóng vai <b>${esc(TENP[con[0]])}</b>, ghi xong làm video nộp thầy cô.`}
    catch(e){ban=null;bao(typeof e==='string'?e:'Chưa đọc được file này.')}
    h.querySelectorAll('[data-vai]').forEach(b=>b.disabled=daCo(b.dataset.vai));file.value=''});
  const vao=()=>{const t=h.querySelector('#nvTen').value.trim().replace(/\s+/g,' ');
    if(!v){bao('Em chọn một vai trước nhé.');return}
    if(t.length<2){bao('Em gõ họ tên (ít nhất 2 chữ cái) rồi bấm Bắt đầu nhé.');h.querySelector('#nvTen').focus();return}
    S={ten:t,vai:v};if(hinh)S.av=hinh;
    if(ban){S.truoc=ban.nguoi;S.go={...ban.go};Object.keys(ban.am).forEach(i=>{AM[i]=ban.am[i];cat(i,ban.am[i])})}
    luu();h.remove();chay()};
  h.addEventListener('click',e=>{const b=e.target.closest('[data-vai]');
    if(b){chonVai(b.dataset.vai);return}
    const a=e.target.closest('[data-av]');if(a){chonHinh(a.dataset.av);return}
    const l=e.target.closest('[data-link]');if(l){N.chep(location.href,l);return}
    if(e.target.closest('[data-bd]'))vao()});
  h.querySelector('#nvTen').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)vao()});
}

// ----- màn làm bài -----
function chay(){
  mau();new MutationObserver(mau).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  man=document.createElement('div');man.className=DOC?'nvg doc':'nvg';
  const NHAN=chuaDu()?'Gửi cho '+banSau():'Gửi cho thầy cô';
  const moSan=!daGhi().length;
  man.innerHTML=`<header class="nvg-dau"><b>${esc(TEN_BAI)} · ${DOAN}</b><span>${esc(S.ten)}${DOC?' · đọc đoạn văn':` · vai <b>${esc(TENP[S.vai])}</b>`}${truoc().length?` · cùng <b>${esc(noiTen(truoc().map(p=>p.ten)))}</b>`:''}${NV.h?' · hạn '+ngay(NV.h):''}</span><button type="button" class="nvg-lai" data-lai>${CAP?'Đổi vai, làm lại':'Làm lại từ đầu'}</button></header>
    <ol class="nvg-ds"><li class="nvg-hd"><details${moSan?' open':''}><summary>${ic('hoi-thoai')} Cách làm</summary>${ol(buocCuaEm())}${SUCO()}</details></li>${CAU.map((c,i)=>{const em=phanVai(c.who)===S.vai,am=B.co(c.say);
      return `<li class="${em?'em':'ban'}" data-i="${i}"><span class="nvg-ai">${DOC?'Câu '+(i+1):esc(c.ten)+(em?' (em)':'')}</span><div class="nvg-bb">
        ${c.tu?`<p class="nvg-tu"><b>${em?'Em tự nói':CAP?esc(c.ten)+' tự nói':'Gợi ý câu của '+esc(c.ten)}</b> ${esc(c.cue)}</p>${em?`<textarea class="nvg-go" lang="zh-CN" rows="2" maxlength="80" placeholder="Gõ lại câu em vừa nói bằng chữ Hán" aria-label="Câu em vừa nói">${esc(daGo(i))}</textarea>`:daGo(i)?`<p class="nvg-hz" lang="zh-CN">${esc(daGo(i))}</p>`:''}`:`<p class="nvg-hz" lang="zh-CN">${esc(c.hz)}</p><p class="nvg-py">${esc(c.py)}</p><p class="nvg-vi">${esc(c.vi)}</p>`}
        <div class="nvg-nut">${em?`<button type="button" class="nvg-ghi" data-ghi>${ic('mic')}<span>Ghi âm</span></button>`:''}
        ${am?`<button type="button" data-nghe>${ic('loa')}<span>${em?'Nghe mẫu':nguoiCua(c.who)?'Băng gốc':'Nghe'}</span></button>`:''}
        ${c.tu?'':`<button type="button" data-goiy aria-pressed="false">${ic('mat')}<span>Pinyin, nghĩa</span></button>`}</div></div></li>`}).join('')}</ol>
    <footer class="nvg-chan"><div class="nvg-thanh"><i></i></div><div class="nvg-hang"><span>Đã ghi <b class="nvg-so"></b> câu</span><span class="nvg-tb" role="status"></span>
      <button type="button" class="nv-btn" data-tai hidden>${ic('tai-ve')} Tải file</button><button type="button" class="nv-btn chinh" data-gui>${ic(nopVideo()?'phat':'gui')} ${nopVideo()?'Tạo video để gửi':NHAN}</button></div></footer>`;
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
  let hen=0;
  man.addEventListener('input',e=>{const o=e.target.closest('.nvg-go');if(!o)return;
    (S.go||(S.go={}))[+o.closest('li').dataset.i]=o.value;luu();FILE=null;VIDEO=null;giuaGhep++;nutFile(false);clearTimeout(hen);hen=setTimeout(ve,600)});
  man.addEventListener('play',e=>{B.stop();man.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})},true);
  lay().then(()=>{daGhi().forEach(gan);
    if(truoc().length){CAU.forEach((c,i)=>{if(nguoiCua(c.who)&&AM[i])ganBan(i)});
      if(!duBan())man.querySelector('.nvg-tb').textContent='Máy không còn giữ file của bạn. Em bấm "Đổi vai, làm lại" rồi chọn lại file.'}
    ve()});
}
async function lamLai(b){
  if(REC)return;
  if(!b.dataset.chac){b.dataset.chac=1;b.textContent='Bấm lần nữa để xoá bản ghi';setTimeout(()=>{delete b.dataset.chac;b.textContent=CAP?'Đổi vai, làm lại':'Làm lại từ đầu'},4000);return}
  await Promise.all(CAU.map((c,i)=>cat(i,null)));try{localStorage.removeItem(KEY)}catch(e){}location.reload()}
function ganBan(i){const li=man.querySelector(`li[data-i="${i}"]`);if(li.querySelector('audio'))return;
  const p=document.createElement('span');p.className='nvg-giong';p.textContent='Giọng của '+nguoiCua(CAU[i].who).ten;
  const a=document.createElement('audio');a.controls=true;a.preload='metadata';a.src=URL.createObjectURL(AM[i]);li.querySelector('.nvg-bb').append(p,a)}
function dungHet(){B.stop();man.querySelectorAll('audio').forEach(a=>a.pause())}
function gan(i){const li=man.querySelector(`li[data-i="${i}"]`);let a=li.querySelector('audio');
  if(!a){a=document.createElement('audio');a.controls=true;a.preload='metadata';li.querySelector('.nvg-bb').appendChild(a)}
  if(a.src)URL.revokeObjectURL(a.src);a.src=URL.createObjectURL(AM[i]);li.classList.add('xong');
  li.querySelector('[data-ghi] span').textContent='Ghi lại'}
function ve(){if(!man||!S)return;const n=daGhi().length,t=cuaEm().length;
  man.querySelector('.nvg-so').textContent=n+'/'+t;man.querySelector('.nvg-thanh i').style.width=(n/t*100)+'%';
  const chu=n===t?thieuChu().length:0;
  man.querySelector('[data-gui]').classList.toggle('san',n===t&&!chu);
  if(n<t){FILE=null;nutFile(false);man.querySelector('.nvg-tb').textContent=''}
  else if(chu){FILE=null;nutFile(false);man.querySelector('.nvg-tb').textContent=`Em còn ${chu} câu chưa gõ chữ Hán.`}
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
    AM[i]=blob;FILE=null;nutFile(false);cat(i,blob);gan(i);ve()};
  r.start();REC={i,r};b.classList.add('dang');b.querySelector('span').textContent='Dừng ghi';
}

// ----- ghép các câu (đã có bạn ghi trước thì gồm cả giọng các bạn, đúng thứ tự hội thoại) thành một file WAV 16 kHz, cách nhau 0,7 giây -----
async function ghep(){
  if(thieuChu().length)return;
  const luot=++giuaGhep,tb=man.querySelector('.nvg-tb');tb.textContent='Đang ghép file…';
  try{
    const AC=window.AudioContext||window.webkitAudioContext,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,ctx=new AC();
    const ds=CAU.map((c,i)=>i).filter(i=>phanVai(CAU[i].who)===S.vai||nguoiCua(CAU[i].who)),buf=[];
    for(const i of ds){const ab=await AM[i].arrayBuffer();buf.push(await new Promise((ok,loi)=>{const p=ctx.decodeAudioData(ab,ok,loi);if(p&&p.then)p.then(ok,loi)}))}
    if(ctx.close)ctx.close();
    const NGHI=.7,dai=buf.reduce((s,b)=>s+b.duration+NGHI,0),o=new OC(1,Math.ceil(dai*HZ),HZ),moc=[];
    let t=0;buf.forEach((b,k)=>{const n=o.createBufferSource();n.buffer=b;n.connect(o.destination);n.start(t);moc.push([ds[k],Math.round(t*HZ),Math.round((t+b.duration)*HZ)]);t+=b.duration+NGHI});
    const ra=await new Promise((ok,loi)=>{o.oncomplete=e=>ok(e.renderedBuffer);const p=o.startRendering();if(p&&p.catch)p.catch(loi)});
    if(luot!==giuaGhep||daGhi().length<cuaEm().length)return;
    const d=ra.getChannelData(0),m=new Int16Array(d.length);
    for(let k=0;k<d.length;k++){const x=Math.max(-1,Math.min(1,d[k]));m[k]=x<0?x*32768:x*32767}
    const sach=s=>s.replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim();
    const ai=(chuaDu()?'GUI BAN - ':'')+tenNhom().join(' + ');
    const ten=sach(`${ai} - ${NV.l?NV.l+' - ':''}${TINH?'Tinh huong':'Bai khoa'} ${so}${truoc().length||DOC?'':' - vai '+TENP[S.vai]}`)+'.wav';
    const nhom=truoc().length?[...truoc(),{ten:S.ten,vai:S.vai,av:S.av}].map(p=>({v:p.vai,n:p.ten,av:p.av})):undefined;
    FILE=new File([wav(m,{b:location.pathname,d:NV.d,v:S.vai,n:S.ten,ghep:CAP&&!chuaDu()?1:0,av:S.av,ds:nhom,c:moc,g:S.go})],ten,{type:'audio/wav'});
    MOC=moc;VIDEO=null;tb.textContent=nopVideo()?`Đã ghi đủ. Tạo video mất khoảng ${dai<60?Math.ceil(dai)+' giây':String(Math.ceil(dai/30)/2).replace('.',',')+' phút'}, em giữ màn hình mở.`:`File đã sẵn sàng (${Math.round(dai)} giây)`;nutFile(true);
  }catch(e){if(luot===giuaGhep){tb.textContent='Chưa ghép được file. Em bấm Gửi để thử lại.';FILE=null}}
}
let LOIPHIM=false;   // quay video không được thì mở lại đường nộp file tiếng
function nutFile(co){man.querySelector('[data-tai]').hidden=!co||nopVideo()&&!LOIPHIM}
function taiVe(){if(!FILE)return;const a=document.createElement('a');a.href=URL.createObjectURL(FILE);a.download=FILE.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  man.querySelector('.nvg-tb').textContent=chuaDu()?`Đã tải. Em mở Zalo, gửi tệp này cho ${banSau()}.`:'Đã tải. Em mở Zalo, gửi file này cho thầy cô.'}
function dem(){if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'nop-bai-noi',event:true})}
// chia sẻ phải gọi ngay trong lúc bấm, nên file được ghép sẵn từ trước
function gui(){
  const thieu=cuaEm().filter(i=>!AM[i]);
  if(thieu.length){man.querySelector('.nvg-tb').textContent=`Em còn ${thieu.length} câu chưa ghi.`;man.querySelector(`li[data-i="${thieu[0]}"]`).scrollIntoView({behavior:'smooth',block:'center'});return}
  const thieuGo=thieuChu();
  if(thieuGo.length){man.querySelector('.nvg-tb').textContent=`Em còn ${thieuGo.length} câu chưa gõ chữ Hán.`;const li=man.querySelector(`li[data-i="${thieuGo[0]}"]`);li.scrollIntoView({behavior:'smooth',block:'center'});li.querySelector('.nvg-go').focus({preventScroll:true});return}
  if(REC)return;
  if(!duBan()){man.querySelector('.nvg-tb').textContent='Thiếu file của bạn. Em bấm "Đổi vai, làm lại" rồi chọn lại file.';return}
  if(!FILE){ghep();return}
  if(nopVideo()){moPhim();return}
  guiAm();
}
function guiAm(){
  dungHet();
  const tre=NV.h&&iso(new Date())>NV.h,goi={files:[FILE],title:FILE.name,text:chuaDu()?`${noiTen(tenNhom())} đã ghi vai ${noiTen([...truoc().map(p=>p.vai),S.vai].map(v=>TENP[v]))}. Bạn lưu tệp này, mở link bài nói, chọn tệp rồi ghi ${BA&&!truoc().length?'một trong hai vai còn lại':'vai còn lại'}.`
    :`${noiTen(tenNhom())} nộp bài nói: ${TEN_BAI} · ${DOAN}${truoc().length||DOC?'':' · vai '+TENP[S.vai]}${tre?' (trễ hạn)':''}`};
  if(navigator.canShare&&navigator.canShare({files:[FILE]})&&navigator.share){
    navigator.share(goi).then(()=>{dem();man.querySelector('.nvg-tb').textContent=`Đã chuyển file đi. Em kiểm tra trong Zalo xem ${chuaDu()?'bạn':'thầy cô'} nhận được chưa nhé.`})
      .catch(e=>{if(e&&e.name!=='AbortError')taiVe()});
  }else{dem();taiVe()}
}

// ----- video lời thoại chạy theo giọng (theo cặp, nhóm thì chỉ khi đã đủ người): vẽ lên canvas, quay cùng tiếng đã ghép, ngay trên máy -----
// Quay theo thời gian thực: dài bằng bài đọc, màn hình phải mở. mp4 nếu máy quay được, không thì webm.
const KIEU_PHIM=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
const R=720,C=1280,KAI='"KhViet","LyuKai","STKaiti","KaiTi","Kaiti SC",serif',SANS='"Be Vietnam Pro",system-ui,sans-serif';
const kieuPhim=()=>window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?KIEU_PHIM.find(k=>MediaRecorder.isTypeSupported(k)):'';
function ngat(g,chu,rong,tung){   // chia dòng: chữ Hán ngắt từng chữ, pinyin ngắt theo từ
  const manh=tung?[...chu]:chu.split(/(?<=\s)/),ra=[];let d='';
  manh.forEach(m=>{if(d&&g.measureText(d+m).width>rong){   // dấu câu không đứng đầu dòng
      if(tung&&/^[，。！？、；：”）》]/.test(m)){ra.push(d.slice(0,-1));d=d.slice(-1)+m}else{ra.push(d.trim());d=m}}else d+=m});
  if(d.trim())ra.push(d.trim());
  const n=ra.length;   // không để một hai chữ rơi xuống dòng cuối
  if(tung&&n>1&&ra[n-1].length<=2&&ra[n-2].length>5){ra[n-1]=ra[n-2].slice(-2)+ra[n-1];ra[n-2]=ra[n-2].slice(0,-2)}
  return ra;
}
function khung(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function veAv(g,a,x,y,d,mau,vien){   // hình tròn tâm (x,y), đường kính d
  g.save();g.beginPath();g.arc(x,y,d/2,0,7);g.closePath();g.fillStyle='#fff';g.fill();g.clip();if(a)g.drawImage(a,x-d/2,y-d/2,d,d);g.restore();
  g.beginPath();g.arc(x,y,d/2+vien/2,0,7);g.lineWidth=vien;g.strokeStyle=mau;g.stroke()}
function bong(g,x,y,w,h,trai){   // bong bóng tin nhắn: MỘT đường liền gồm cả đuôi ở góc dưới phía người nói (để viền ôm trọn)
  const r=28,ph=x+w,day=y+h;
  g.beginPath();g.moveTo(x+r,y);g.arcTo(ph,y,ph,day,r);
  if(trai){g.arcTo(ph,day,x,day,r);g.lineTo(x+30,day);g.quadraticCurveTo(x+4,day,x-13,day+1);g.quadraticCurveTo(x,day-8,x,day-30)}
  else{g.lineTo(ph,day-30);g.quadraticCurveTo(ph,day-8,ph+13,day+1);g.quadraticCurveTo(ph-4,day,ph-30,day);g.arcTo(x,day,x,y,r)}
  g.arcTo(x,y,ph,y,r);g.closePath();g.fill();
}
const phut=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const dongBong=(g,mau,mo,y)=>{g.shadowColor=mau;g.shadowBlur=mo;g.shadowOffsetY=y};
const hetBong=g=>{g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0};
function nenPhim(g){const n=g.createLinearGradient(0,0,R,C);n.addColorStop(0,'#FFE9E4');n.addColorStop(.5,'#F3EDFC');n.addColorStop(1,'#E1F0FF');g.fillStyle=n;g.fillRect(0,0,R,C)}
function theDau(g){   // thẻ trắng trên cùng + tên bài
  dongBong(g,'rgba(90,60,110,.16)',30,10);g.fillStyle='#FFFFFF';khung(g,18,18,R-36,336,40);g.fill();hetBong(g);
  const ten=TEN_BAI.split(' · ');g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#E0545F';g.font='400 32px "ZCOOL KuaiLe",'+KAI;g.fillText(ten[0],R/2,62,R-90);
  g.fillStyle='#766C80';g.font='600 19px '+SANS;g.fillText([...ten.slice(1),DOAN].join(' · '),R/2,96,R-90);
}
function chanPhim(g,t,DAI,DUOI){   // thời gian, thanh tiến độ, bản quyền
  g.textAlign='center';g.textBaseline='middle';
  dongBong(g,'rgba(90,60,110,.12)',22,2);g.fillStyle='#FFFFFF';khung(g,18,DUOI+8,R-36,C-DUOI-22,30);g.fill();hetBong(g);
  const x0=112,rong=R-224,phan=Math.max(0,Math.min(1,t/DAI));
  g.fillStyle='#766C80';g.font='600 19px '+SANS;g.fillText(phut(Math.min(t,DAI)),70,DUOI+36);g.fillText(phut(DAI),R-70,DUOI+36);
  g.fillStyle='#EDE7F1';khung(g,x0,DUOI+31,rong,10,5);g.fill();
  const thanh=g.createLinearGradient(x0,0,x0+rong,0);thanh.addColorStop(0,'#F4707C');thanh.addColorStop(1,'#55A3EE');
  g.fillStyle=thanh;khung(g,x0,DUOI+31,Math.max(10,rong*phan),10,5);g.fill();
  g.fillStyle='#FFFFFF';dongBong(g,'rgba(70,50,90,.35)',8,2);g.beginPath();g.arc(x0+rong*phan,DUOI+36,9,0,7);g.fill();hetBong(g);
  g.fillStyle='#8A7C90';g.font='400 21px '+KAI;g.fillText('© 吕老师汉语盒 · lyulaoshi.com',R/2,DUOI+70);
}
// đọc đoạn văn: một người đọc; phần dưới là trang giấy, chữ chảy liền thành đoạn, câu đang đọc được tô nền, câu chưa tới còn mờ
function dungTrang(g,logo,anh){
  const TREN=372,DUOI=C-104,TRAI=54,PHAI=R-54,DONG=70,DAI=MOC[MOC.length-1][2]/HZ;
  g.font='400 40px '+KAI;
  const chu=[],cau=[];let x=TRAI,d=0;
  MOC.forEach(([i,a,b],n)=>{
    if(n&&CAU[i].p){d+=1.25;x=TRAI}
    if(!n||CAU[i].p)x=TRAI+g.measureText('汉汉').width;   // thụt đầu đoạn
    const o={a:a/HZ,b:b/HZ,d:null,doan:{}};
    [...CAU[i].hz].forEach(c=>{const w=g.measureText(c).width;
      if(x+w>PHAI&&!/[，。！？、；：”’）》…]/.test(c)){d+=1;x=TRAI}
      chu.push({c,x,d,n});if(o.d===null)o.d=d;
      const v=o.doan[d]||(o.doan[d]=[x,x]);v[1]=x+w;x+=w});
    cau.push(o)});
  const CAO=DUOI-TREN-60,TONG=(d+1)*DONG;let cuon=0;
  return function(t){
    nenPhim(g);
    let k=-1;while(k+1<cau.length&&t>=cau[k+1].a-.12)k++;
    const noi=k>=0&&t<=cau[k].b+.2;
    dongBong(g,'rgba(90,60,110,.12)',24,6);g.fillStyle='#FFFFFF';khung(g,18,TREN,R-36,DUOI-TREN-6,36);g.fill();hetBong(g);
    const dich=k<0?0:Math.max(0,Math.min(TONG-CAO,cau[k].d*DONG-CAO*.35));cuon+=(dich-cuon)*.12;
    const goc=TREN+30-cuon,giua=n=>goc+n*DONG+DONG/2;
    g.save();khung(g,18,TREN+6,R-36,DUOI-TREN-18,30);g.clip();
    if(k>=0){g.fillStyle='#FFE3E7';Object.entries(cau[k].doan).forEach(([n,[a,b]])=>{khung(g,a-6,giua(+n)-30,b-a+12,60,14);g.fill()})}
    g.font='400 40px '+KAI;g.textAlign='left';g.textBaseline='middle';
    chu.forEach(m=>{const y=giua(m.d);if(y<TREN-40||y>DUOI+40)return;g.fillStyle=m.n===k?'#B42335':m.n<k?'#2B2430':'#BDB3C2';g.fillText(m.c,m.x,y)});
    const mo=(y1,y2,c1,c2)=>{const l=g.createLinearGradient(0,y1,0,y2);l.addColorStop(0,c1);l.addColorStop(1,c2);g.fillStyle=l;g.fillRect(18,y1,R-36,y2-y1)};
    if(cuon>1)mo(TREN+6,TREN+52,'rgba(255,255,255,1)','rgba(255,255,255,0)');
    if(TONG-cuon>CAO+20)mo(DUOI-70,DUOI-12,'rgba(255,255,255,0)','rgba(255,255,255,1)');
    g.restore();
    theDau(g);
    if(logo)g.drawImage(logo,84,140,96,96);
    if(noi){const p=(t*1.2)%1;g.fillStyle='rgba(224,84,95,.16)';g.beginPath();g.arc(R/2,194,74,0,7);g.fill();
      g.strokeStyle=`rgba(224,84,95,${.5*(1-p)})`;g.lineWidth=3;g.beginPath();g.arc(R/2,194,70+14*p,0,7);g.stroke()}
    veAv(g,anh.A,R/2,194,noi?126:114,'#F4707C',noi?7:5);
    for(let n=0;n<9;n++){const cao=noi?8+34*Math.abs(Math.sin(t*9+n*1.7))*(1-Math.abs(n-4)/6):6;
      g.fillStyle=noi?'#F4707C':'#DCD3E4';khung(g,R-182+n*12,188-cao/2,7,cao,Math.min(3.5,cao/2));g.fill()}
    g.textAlign='center';g.fillStyle='#2B2430';g.font='700 26px '+SANS;g.fillText(S.ten,R/2,310,R-90);
    chanPhim(g,t,DAI,DUOI);
  };
}
function dungCanh(g,logo,anh){   // đầu: thẻ tên bài + hai hoặc ba người; giữa: khung chat, tin mới hiện ở dưới cùng; chân: tiến độ
  const vai=Object.keys(TEN).sort(),nguoi=v=>phanVai(v)===S.vai?S.ten:nguoiCua(v)?nguoiCua(v).ten:'';
  // theo thứ tự vai: [viền, chữ tên, màu quầng, nền bong bóng bên trái]; vai thứ hai nằm bên phải, vai thứ ba bên trái màu xanh lá
  const MAU=[['#F4707C','#D94856','224,84,95','#FFFFFF'],['#55A3EE','#3274C9','59,135,214',''],['#4DB27C','#2C8657','47,150,98','#E6F6EC']],mauVai=v=>MAU[vai.indexOf(v)]||MAU[0];
  const doc=(y1,y2,c1,c2)=>{const d=g.createLinearGradient(0,y1,0,y2);d.addColorStop(0,c1);d.addColorStop(1,c2);return d};
  const bongMo=(mau,mo,y)=>{g.shadowColor=mau;g.shadowBlur=mo;g.shadowOffsetY=y};
  const het=()=>{g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0};
  let y=0;
  const coTieng={};MOC.forEach(([i,a,b])=>coTieng[i]=[a,b]);let moc=0;
  const o=CAU.map((c,i)=>{const im=!coTieng[i],[a,b]=coTieng[i]||[moc+2400,moc+2400];moc=Math.max(moc,b);const rong=548;
    const loi=c.tu?daGo(i)||(nguoi(c.who)?'……':c.mau):c.hz;   // câu tự nói: đúng câu người nói đã gõ; không ai đọc thì lấy câu mẫu
    g.font='400 42px '+KAI;const hz=ngat(g,loi,rong-52,true),w1=Math.max(...hz.map(t=>g.measureText(t).width));
    const w=Math.min(rong,Math.max(w1,96)+52),h=hz.length*58+30,   // cô chốt: video không ghi pinyin
      o={a:a/HZ,b:b/HZ,im,who:c.who,trai:vai.indexOf(c.who)!==1,nhan:nguoi(c.who),hz,w,h,y};
    y+=34+h+24;return o});
  const TREN=372,DUOI=C-104,CAO=DUOI-TREN-16,DAI=MOC[MOC.length-1][2]/HZ;let cuon=0;
  const hinh=(m,day,vien)=>veAv(g,anh[m.who],m.trai?56:R-56,day-33,66,mauVai(m.who)[0],vien);
  return function(t){
    nenPhim(g);
    // khung chat
    let k=-1;while(k+1<o.length&&t>=o[k+1].a-.12)k++;
    const sau=o[k+1],go=sau&&t>=sau.a-.62&&(k<0||t>o[k].b+.05);   // ba chấm "đang nhập" trước tin kế
    const cuoiKhung=go?sau.y+34+66+24:k<0?0:o[k].y+34+o[k].h+24;
    cuon+=(Math.max(0,cuoiKhung-CAO)-cuon)*.2;
    const goc=TREN+14-cuon;
    g.save();g.beginPath();g.rect(0,TREN-12,R,DUOI-TREN+12);g.clip();g.textBaseline='top';
    for(let n=0;n<=k;n++){const m=o[n],y=goc+m.y,x=m.trai?104:R-104-m.w,day=y+34+m.h,dang=n===k&&!m.im&&t<=m.b+.2,mau=mauVai(m.who);
      if(day<TREN-40)continue;
      const lon=Math.min(1,Math.max(0,(t-(m.a-.12))/.18)),co=.7+.3*lon;
      hinh(m,day,dang?5:3);
      g.fillStyle=mau[1];g.font='700 20px '+SANS;g.textAlign=m.trai?'left':'right';g.fillText(m.nhan,m.trai?x+12:x+m.w-12,y+4);
      g.save();const tx=m.trai?x:x+m.w;g.translate(tx,day);g.scale(co,co);g.translate(-tx,-day);g.globalAlpha=lon;
      bongMo(dang?`rgba(${mau[2]},.5)`:'rgba(70,50,90,.12)',dang?30:14,dang?8:4);
      g.fillStyle=m.trai?mau[3]:doc(y+34,day,'#E6F2FF','#D3E7FD');bong(g,x,y+34,m.w,m.h,m.trai);het();
      if(dang){g.lineWidth=3;g.lineJoin='round';g.strokeStyle=mau[0];g.stroke()}   // viền theo đúng đường vừa tô
      g.textAlign='left';let d=y+48;
      g.fillStyle='#2B2430';g.font='400 42px '+KAI;m.hz.forEach(s=>{g.fillText(s,x+26,d);d+=58});
      g.restore();
    }
    if(go){const y=goc+sau.y,x=sau.trai?104:R-104-124,day=y+34+66;
      hinh(sau,day,3);bongMo('rgba(70,50,90,.12)',14,4);g.fillStyle=sau.trai?mauVai(sau.who)[3]:'#DCECFE';bong(g,x,y+34,124,66,sau.trai);het();
      for(let n=0;n<3;n++){g.fillStyle=sau.trai?'#B6A9BC':'#7FAEE6';g.beginPath();g.arc(x+36+n*26,y+67-6*Math.max(0,Math.sin(t*10-n*1.1)),7,0,7);g.fill()}}
    g.restore();
    if(cuon>1){g.fillStyle=doc(TREN-18,TREN+34,'rgba(250,235,241,1)','rgba(250,235,241,0)');g.fillRect(0,TREN-18,R,52)}   // tin cũ mờ dần khi chui lên
    theDau(g);
    const noi=k>=0&&!o[k].im&&t<=o[k].b+.2?o[k].who:'';   // ai đang đọc thì hình to hơn, có quầng sáng
    // ba vai: người bên phải khung chat cũng đứng bên phải ở thẻ đầu
    const ba=vai.length>2;
    (ba?[vai[0],vai[2],vai[1]]:vai.slice(0,2)).forEach((v,n)=>{const x=ba?130+n*230:n?R-170:170,dang=v===noi,mau=mauVai(v);
      if(dang){const p=(t*1.2)%1;g.fillStyle=`rgba(${mau[2]},.16)`;g.beginPath();g.arc(x,194,70,0,7);g.fill();
        g.strokeStyle=`rgba(${mau[2]},${.5*(1-p)})`;g.lineWidth=3;g.beginPath();g.arc(x,194,66+14*p,0,7);g.stroke()}
      veAv(g,anh[v],x,194,dang?116:104,mau[0],dang?7:5);
      g.font='400 28px "ZCOOL KuaiLe",'+KAI;const w=g.measureText(TEN[v]).width+40;
      g.fillStyle=doc(252,294,mau[0],mau[1]);khung(g,x-w/2,252,w,40,20);g.fill();g.fillStyle='#FFFFFF';g.fillText(TEN[v],x,273);
      g.fillStyle='#2B2430';g.font='700 22px '+SANS;g.fillText(nguoi(v),x,322,ba?214:290)});
    if(logo)ba?g.drawImage(logo,36,34,56,56):g.drawImage(logo,R/2-46,138,92,92);
    for(let n=0;n<9&&!ba;n++){const cao=noi?8+28*Math.abs(Math.sin(t*9+n*1.7))*(1-Math.abs(n-4)/6):6;   // sóng âm
      g.fillStyle=noi?mauVai(noi)[0]:'#DCD3E4';khung(g,R/2-52+n*12,262-cao/2,7,cao,Math.min(3.5,cao/2));g.fill()}
    chanPhim(g,t,DAI,DUOI);
  };
}
// đồng hồ âm thanh có chạy không: máy chặn tiếng thì currentTime đứng yên và video kẹt ở 0%
async function chayTieng(ctx){
  try{await Promise.race([ctx.resume(),new Promise(ok=>setTimeout(ok,1500))])}catch(e){}
  const a=ctx.currentTime;await new Promise(ok=>setTimeout(ok,350));return ctx.state==='running'&&ctx.currentTime>a;
}
async function moPhim(){
  if(PHIM||REC||!FILE||!MOC)return;
  const kieu=kieuPhim(),tb=man.querySelector('.nvg-tb');
  if(!kieu){tb.textContent='Máy này chưa tạo được video. Em cứ gửi file âm thanh như bình thường nhé.';return}
  dungHet();
  const AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();ctx.resume();   // phải mở ngay trong lúc bấm
  const m=document.createElement('div');m.className='nvg-phim';m.setAttribute('role','dialog');m.setAttribute('aria-label','Video bài đọc');
  m.innerHTML=`<p class="nvg-phim-tb" role="status">Đang chuẩn bị…</p><div class="nvg-phim-xem"><canvas width="${R}" height="${C}"></canvas></div><div class="nvg-phim-nut"><button type="button" class="nv-btn" data-dong>Huỷ</button></div>`;
  man.appendChild(m);
  const P=PHIM={dung:null},noi=m.querySelector('.nvg-phim-tb'),nut=m.querySelector('.nvg-phim-nut');
  const tat=()=>{if(ctx.state!=='closed')ctx.close().catch(()=>{})};
  const dong=()=>{if(P.dung)P.dung(false);else tat();PHIM=null;m.remove()};
  m.addEventListener('click',e=>{if(e.target.closest('[data-am]')){guiAm();noi.textContent='Em chọn Zalo rồi chọn thầy cô. Nếu máy chỉ tải file về thì mở Zalo gửi tệp đó.'}else if(e.target.closest('[data-dong]'))dong();else if(e.target.closest('[data-gv]'))guiPhim(noi);else if(e.target.closest('[data-tp]'))taiPhim(noi)});
  const xong=()=>{const v=document.createElement('video');v.controls=true;v.playsInline=true;v.src=URL.createObjectURL(VIDEO);m.querySelector('.nvg-phim-xem').replaceChildren(v);
    noi.textContent=VIDEO.type.includes('webm')?'Video đã xong (loại webm). Nếu Zalo không phát được, em gửi thêm file âm thanh.':'Video đã xong. Em xem lại rồi gửi.';
    nut.innerHTML=`<button type="button" class="nv-btn" data-dong>Đóng</button><button type="button" class="nv-btn" data-tp>${ic('tai-ve')} Tải video</button><button type="button" class="nv-btn chinh" data-gv>${ic('gui')} Gửi video</button>`};
  const hong=t=>{noi.textContent=t;LOIPHIM=true;nutFile(true);
    if(!nut.querySelector('[data-am]'))nut.insertAdjacentHTML('beforeend',`<button type="button" class="nv-btn chinh" data-am>${ic('gui')} Gửi file âm thanh</button>`)};
  if(VIDEO){tat();xong();return}
  try{
    const cv=m.querySelector('canvas'),g=cv.getContext('2d');
    const tai=u=>new Promise(ok=>{const a=new Image();a.onload=()=>ok(a);a.onerror=()=>ok(null);a.src=u});
    const logo=await tai('/img/logo-hallo-128.png');
    // ai không chọn hình thì được một hình mặc định, khác hình của bạn
    const chon={[S.vai]:S.av},anh={};truoc().forEach(p=>chon[p.vai]=p.av);
    for(const x of NHANVAT){const p=phanVai(x);let a=hopLe(chon[p])?chon[p]:'';if(!a){const n=[0,2,1,3].find(n=>!Object.values(chon).includes('h'+n));a=chon[p]='h'+n}anh[x]=await tai(nguonAv(a))}
    try{await Promise.all([document.fonts.load('42px "LyuKai"',CAU.map((c,i)=>c.hz||daGo(i)||c.mau).join('')),document.fonts.load('600 24px "Be Vietnam Pro"'),document.fonts.load('42px "ZCOOL KuaiLe"',TEN_BAI+Object.values(TEN).join(''))])}catch(e){}
    const ab=await FILE.arrayBuffer(),am=await new Promise((ok,loi)=>{const p=ctx.decodeAudioData(ab,ok,loi);if(p&&p.then)p.then(ok,loi)});
    if(PHIM!==P){tat();return}
    // đồng hồ chưa chạy thì xin một lần bấm nữa (điện thoại chỉ mở tiếng ngay trong lúc bấm)
    if(!await chayTieng(ctx)){
      if(PHIM!==P)return;
      noi.textContent='Máy cần em bấm thêm một lần để bắt đầu quay.';
      await new Promise(ok=>{const b=document.createElement('button');b.type='button';b.className='nv-btn chinh';b.textContent='Bắt đầu quay';
        b.onclick=()=>{ctx.resume().catch(()=>{});b.remove();ok()};nut.appendChild(b)});
      if(PHIM!==P)return;
      if(!await chayTieng(ctx)){hong(`Máy này chưa phát được tiếng để quay video (mã ${ctx.state}). Em đóng trang, mở lại link rồi thử, hoặc gửi file âm thanh nhé.`);tat();return}
    }
    if(PHIM!==P){tat();return}
    const ve1=(DOC?dungTrang:dungCanh)(g,logo,anh);ve1(0);
    const ra=ctx.createMediaStreamDestination(),nguon=ctx.createBufferSource();nguon.buffer=am;nguon.connect(ra);nguon.connect(ctx.destination);
    const luong=new MediaStream([...cv.captureStream(30).getVideoTracks(),...ra.stream.getAudioTracks()]);
    const r=new MediaRecorder(luong,{mimeType:kieu,videoBitsPerSecond:900000,audioBitsPerSecond:96000}),manh=[];
    let nhip=0,giu=false,t0=0,khoa=null,tCu=-1,moi=0;
    const an=()=>{if(document.hidden){P.dung(false);hong('Màn hình bị tắt giữa chừng nên video chưa xong. Em đóng rồi bấm Tạo video lại nhé.')}};
    P.dung=lay=>{if(!r)return;giu=lay;clearInterval(nhip);document.removeEventListener('visibilitychange',an);try{nguon.stop()}catch(e){}if(r.state!=='inactive')r.stop();P.dung=null};
    r.ondataavailable=e=>{if(e.data&&e.data.size)manh.push(e.data)};
    r.onstop=()=>{luong.getTracks().forEach(t=>t.stop());tat();if(khoa)khoa.release().catch(()=>{});
      if(!giu||PHIM!==P)return;
      const loai=(r.mimeType||kieu).split(';')[0],blob=new Blob(manh,{type:loai});
      if(blob.size<5000){hong('Chưa tạo được video. Em đóng rồi thử lại, hoặc gửi file âm thanh nhé.');return}
      VIDEO=new File([blob],FILE.name.replace(/\.wav$/,loai.includes('mp4')?'.mp4':'.webm'),{type:loai});xong()};
    if(navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>khoa=k).catch(()=>{});
    document.addEventListener('visibilitychange',an);
    r.start(1000);t0=ctx.currentTime;moi=Date.now();nguon.start();
    nhip=setInterval(()=>{const t=ctx.currentTime-t0;
      if(t!==tCu){tCu=t;moi=Date.now()}else if(Date.now()-moi>5000){const ma=ctx.state;P.dung(false);hong(`Tiếng bị ngắt giữa chừng (mã ${ma}) nên video chưa xong. Em đóng rồi bấm Tạo video lại nhé.`);return}
      ve1(t);noi.textContent=`Đang tạo video ${Math.min(99,Math.floor(t/am.duration*100))}% · giữ màn hình mở`;if(t>=am.duration+.3)P.dung(true)},33);
  }catch(e){if(P.dung)P.dung(false);hong('Chưa tạo được video. Em đóng rồi thử lại, hoặc gửi file âm thanh nhé.')}
}
function taiPhim(noi){const a=document.createElement('a');a.href=URL.createObjectURL(VIDEO);a.download=VIDEO.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  if(noi)noi.textContent='Đã tải. Em mở Zalo, gửi video này cho thầy cô.'}
function guiPhim(noi){
  const goi={files:[VIDEO],title:VIDEO.name,text:`${noiTen(tenNhom())} nộp video bài đọc: ${TEN_BAI} · ${DOAN}${truoc().length||DOC?'':' · vai '+TENP[S.vai]}${NV.h&&iso(new Date())>NV.h?' (trễ hạn)':''}`};
  if(navigator.canShare&&navigator.canShare({files:[VIDEO]})&&navigator.share)
    navigator.share(goi).then(()=>{dem();noi.textContent='Đã chuyển video đi. Em kiểm tra trong Zalo xem thầy cô nhận được chưa nhé.'}).catch(e=>{if(e&&e.name!=='AbortError')taiPhim(noi)});
  else{dem();taiPhim(noi)}
}

if(S&&S.ten&&TENP[S.vai]&&(CAP||!NV.r||NV.r===S.vai))chay();else{S=null;cong()}
})();
