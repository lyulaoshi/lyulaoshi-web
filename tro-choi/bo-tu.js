// Chơi với một bộ từ của 词汇盒 thay cho cả cấp HSK: ?bo=bai:301:bai-13 (nhiều bài: bai-11+bai-13) · cd:gia-dinh · hsk:1:40
// · cot:<base64url của {n:tên, w:[[chữ,pinyin,nghĩa]]}> = Bộ từ của cô, cô tự nhập ở ô chọn bài (tu-lop.js); nghĩa để ở window.BO_NGHIA.
// · cz:<base64url của deflate-raw "tên\nchữ|pinyin|nghĩa\n…"> = cùng bộ từ nhưng NÉN, link ngắn bằng nửa (01/12: link dài bị cắt, học viên không thấy bộ từ).
//   Pinyin trùng kho HSK thì bỏ trống. NEN_BO(bo) đổi cot: → cz: (trang Giao bài, tu-lop.js). Link cot: cũ vẫn mở được.
// Nạp sau hsk-words.js, ../tu-vung/bai-data.js, ../tu-vung/chu-de.js và TRƯỚC script của trò chơi.
// Bộ từ được đặt vào "HSK 1" (các cấp khác để trống); ô chọn cấp được thay bằng dòng tên bộ từ.
(function(){
  const py=x=>{const H=window.HSK_FULL||window.HSK||{};for(const l in H){const f=H[l].find(([v])=>v===x);if(f)return f[1]}};
  const byte=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  const docCot=a=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(byte(a)));
  const docNen=a=>{const [n,...ds]=new TextDecoder('utf-8',{fatal:true}).decode(giaiNen(byte(a))).split('\n');return{n,w:ds.map(d=>d.split('|'))}};
  /* giải nén deflate-raw chạy ngay (DecompressionStream chạy chậm một nhịp, trò chơi đã dựng xong mất). Dữ liệu thiếu thì ném lỗi */
  function giaiNen(src){let p=0,bit=0;const ra=[];
    const bits=n=>{let v=0;for(let i=0;i<n;i++){if(p>=src.length)throw 0;v|=((src[p]>>bit)&1)<<i;if(++bit===8){bit=0;p++}}return v};
    const cay=ls=>{const so=new Array(16).fill(0);ls.forEach(l=>so[l]++);so[0]=0;const o=[0,0];for(let i=1;i<16;i++)o[i+1]=o[i]+so[i];const ky=[];ls.forEach((l,i)=>{if(l)ky[o[l]++]=i});return{so,ky}};
    const doc=t=>{let ma=0,dau=0,vt=0;for(let l=1;l<16;l++){ma|=bits(1);const c=t.so[l];if(ma-dau<c)return t.ky[vt+ma-dau];vt+=c;dau=(dau+c)<<1;ma<<=1}throw 0};
    const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
      DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
    let cuoi;do{cuoi=bits(1);const kieu=bits(2);
      if(kieu===0){if(bit){bit=0;p++}const n=bits(16);bits(16);for(let i=0;i<n;i++)ra.push(bits(8));continue}
      if(kieu===3)throw 0;let tc,tk;
      if(kieu===1){const l=[];for(let i=0;i<288;i++)l.push(i<144?8:i<256?9:i<280?7:8);tc=cay(l);tk=cay(new Array(30).fill(5))}
      else{const nc=bits(5)+257,nk=bits(5)+1,nm=bits(4)+4,m=new Array(19).fill(0);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,nm).forEach(i=>m[i]=bits(3));
        const tm=cay(m),l=[];while(l.length<nc+nk){const s=doc(tm);if(s<16)l.push(s);else{const v=s===16?l[l.length-1]:0;let r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);while(r--)l.push(v)}}
        tc=cay(l.slice(0,nc));tk=cay(l.slice(nc))}
      for(;;){const s=doc(tc);if(s===256)break;if(s<256){ra.push(s);continue}
        const dai=LB[s-257]+bits(LE[s-257]),k=doc(tk),xa=DB[k]+bits(DE[k]);if(!(dai>0&&xa<=ra.length))throw 0;for(let i=0;i<dai;i++)ra.push(ra[ra.length-xa])}
    }while(!cuoi);return new Uint8Array(ra)}
  /* cot:… → cz:… ; máy không nén được (trình duyệt cũ) thì trả nguyên */
  window.NEN_BO=async bo=>{if(!/^cot:/.test(bo)||!window.CompressionStream)return bo;
    try{const d=docCot(bo.slice(4)),s=x=>String(x||'').replace(/[|\r\n]+/g,' ').trim();
      const chu=[s(d.n),...d.w.map(x=>{const z=s(x[0]),p=s(x[1]);return[z,p===py(z)?'':p,s(x[2])].join('|').replace(/\|+$/,'')})].join('\n');
      const nen=new Uint8Array(await new Response(new Blob([chu]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
      const ra='cz:'+btoa(Array.from(nen,c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
      return ra.length<bo.length?ra:bo}catch(e){return bo}};
  const q=new URLSearchParams(location.search);let id=q.get('bo')||'';if(!window.HSK||!(id||q.get('giao')))return;   // link giao bài mà mất bộ từ (bị cắt) cũng phải báo
  if(/^(cot|cz)%3a/i.test(id))try{id=decodeURIComponent(id)}catch(e){}   // link bị mã hoá hai lần khi chuyển tiếp
  const [t,a,b]=id.split(':');let name='',back='',w=null;
  if(t==='bai'){const bk=(window.BAI||[]).find(x=>x.id===a),ls=bk?(b||'').split(/[+ ]/).map(y=>bk.bai.find(x=>x.id===y)).filter(Boolean):[];   // nhiều bài: bai-11+bai-12 (ôn gộp từ 课本盒)
    if(ls.length){const seen=new Set();w=ls.flatMap(l=>l.w).filter(x=>!seen.has(x[0])&&seen.add(x[0])).map(x=>[x[0],x[1]]);name=bk.zh+' · Bài '+ls.map(l=>l.n).join(', ');back=a+'/'+ls.map(l=>l.id).join('+')}}
  else if(t==='cd'){const c=(window.CHUDE||[]).find(x=>x.id===a);if(c){w=c.w.map(x=>[x[0],x[1]]);name=c.zh+' · '+c.vi;back='chu-de/'+a}}
  else if(t==='hsk'&&HSK[a]){w=HSK[a].slice(+b,+b+20);name='HSK '+a+' · Gói '+(+b/20+1);back='hsk/'+a}
  else if(t==='tu'){const ws=(a||'').split(',');  // bộ tuỳ chọn, ví dụ từ trò Đoán từ
    w=ws.map(x=>[x,py(x)]).filter(x=>x[1]);name='Từ vừa gặp · '+ws[0];back='tu/'+a}
  else if(t==='cot'||t==='cz'){try{const d=(t==='cz'?docNen:docCot)(a||''),ng={};
    const STT=/^[（(]?\d{1,3}[)）]?[.．、]?$|^[①-⑳⑴-⒛]$/,HAN=/[\u3400-\u9fff]/;
    // link tạo trước 29/11 có thể lẫn số thứ tự: cột số đứng trước thì dồn lại, "1. 老师" thì bỏ số
    const sach=x=>STT.test(String(x[0]||'').trim())&&HAN.test(x[1]||'')?[x[1],x[2]]:[String(x[0]||'').replace(/^\s*\d{1,3}\s*[.．、)）]\s*(?=[\u3400-\u9fff])/,''),x[1],x[2]];
    w=(d.w||[]).map(sach).filter(x=>!STT.test(String(x[0]||'').trim())).map(x=>{const z=String(x[0]||'').trim(),p=String(x[1]||'').trim()||py(z)||'';if(z&&x[2])ng[z]=String(x[2]);return[z,p]}).filter(x=>x[0]&&x[1]);
    window.BO_NGHIA=ng;name='Bộ từ của cô · '+(d.n||'không tên')}catch(e){w=null}}
  if(!w||w.length<4){
    // link bộ từ của cô / link giao bài bị cắt thiếu: báo rõ, KHÔNG lặng lẽ cho chơi HSK 1 (30/11: học viên tưởng đó là bài được giao)
    if(/^(cot|cz)/i.test(id)||q.get('giao'))document.addEventListener('DOMContentLoaded',()=>{
      const s=document.getElementById('setup'),p=document.createElement('div');p.className='bo-hong';p.setAttribute('role','alert');
      p.innerHTML='<b><svg class=lli aria-hidden=true><use href=/chung/ic.svg?v=6fb322a0#sai></use></svg> Không mở được bộ từ</b><span>Link bị thiếu hoặc hỏng. Em nhờ thầy cô gửi lại link đầy đủ rồi bấm thẳng vào link đó.</span><a href="./">Chơi theo HSK</a>';
      if(s){s.before(p);s.style.display='none'}else(document.querySelector('main')||document.body).prepend(p)});
    const st=document.createElement('style');
    st.textContent='.bo-hong{display:grid;gap:8px;justify-items:start;margin:16px auto;max-width:560px;padding:18px 20px;border-radius:18px;border:3px solid var(--coral,#E0545F);background:var(--card,#fff);color:var(--ink,#222);line-height:1.6}.bo-hong b{font-size:18px}.bo-hong a{font-weight:700;color:inherit}';
    document.head.appendChild(st);return}
  const all=HSK;window.HSK_FULL=all;window.HSK={};Object.keys(all).forEach(k=>HSK[k]=k==='1'?w:[]);
  window.BO_TU={id,name,n:w.length};
  // cấp đã chọn & kỷ lục của chế độ bộ từ lưu riêng từng bộ, không đè lên chế độ HSK (trừ giao diện sáng/tối)
  try{const P=Storage.prototype,g=P.getItem,s=P.setItem,r=P.removeItem,k=x=>x==='cb-theme'||x==='dcd-ds'||/^cot-/.test(x)?x:'bo:'+id+':'+x;   // danh sách lớp và các bộ từ của cô dùng chung mọi chế độ
    P.getItem=function(x){return g.call(this,k(x))};P.setItem=function(x,v){return s.call(this,k(x),v)};P.removeItem=function(x){return r.call(this,k(x))};}catch(e){}
  document.addEventListener('DOMContentLoaded',()=>{
    const row=document.getElementById('lvChips');if(!row)return;
    // chỉ chọn "cấp 1" (= bộ từ) bằng chính nút của trò chơi, rồi ẩn hàng chọn cấp
    const c1=row.querySelector('[data-lv="1"]');if(c1&&c1.getAttribute('aria-pressed')!=='true')c1.click();
    row.querySelectorAll('.chip[aria-pressed="true"]').forEach(c=>{if(c!==c1)c.click()});
    row.hidden=true;
    const h=row.previousElementSibling;   // "1. Chọn cấp HSK …" -> "1. Bộ từ"
    if(h&&/^H\d$/.test(h.tagName))h.textContent=(h.textContent.match(/^\s*\d+\.\s*/)||[''])[0]+'Bộ từ';
    const p=document.createElement('p');p.className='bo-tu';
    p.innerHTML='<svg class=lli aria-hidden=true><use href=/chung/ic.svg?v=6fb322a0#the-bai></use></svg> Đang chơi bộ từ <b lang="zh"></b><span class="bo-vi"></span> ('+w.length+' từ) · '+(back?'<a href="../../tu-vung/#'+back+'">Về thẻ từ</a> · ':'')+'<a href="./">Chơi theo HSK</a>';
    /* chỉ phần chữ Hán (tên sách, chủ đề) dùng phông KuaiLe; tên tiếng Việt như "Bộ từ của cô · …" nằm trọn trong .bo-vi */
    const k=name.indexOf(' · '),dau=k<0?name:name.slice(0,k),han=/[\u3400-\u9fff]/.test(dau),b=p.querySelector('b');
    if(han)b.textContent=dau;else b.remove();
    p.querySelector('.bo-vi').textContent=han?(k<0?'':' ·'+name.slice(k+2)):name;
    row.after(p);
  });
  const st=document.createElement('style');
  st.textContent='.bo-tu{margin:6px 0 0;padding:10px 14px;border-radius:14px;background:var(--lav-s);color:var(--ink);font-size:14.5px}.bo-tu b{font-family:var(--hz);font-weight:400;color:var(--lav);font-size:17px}.bo-tu .bo-vi{font-weight:700;color:var(--lav)}.bo-tu a{color:var(--lav);font-weight:700}';
  document.head.appendChild(st);
})();
