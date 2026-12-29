// Màn bắt đầu trên điện thoại: ghim nút Bắt đầu, hiện lựa chọn đang có, thu gọn lời giới thiệu (khoi-dau.css).
(function(){const nut=document.getElementById('startBtn')||document.getElementById('start');if(!nut)return;
  const man=nut.closest('#setup')||nut.closest('.screen'),thanh=nut.parentElement;if(!man)return;
  man.classList.add('kd-man');thanh.classList.add('kd-thanh');nut.classList.add('kd-nut');
  man.querySelectorAll('.hero-demo,.demo').forEach(x=>x.classList.add('kd-phu'));
  const tt=document.createElement('span');tt.className='kd-tt';thanh.prepend(tt);
  const chu=c=>{const k=c.cloneNode(true);k.querySelectorAll('small,svg').forEach(x=>x.remove());return k.textContent.replace(/\s+/g,' ').trim().replace(/^汉 [↔+] \S+ /,'')};
  function ve(){const b=[...man.querySelectorAll('.chip[aria-pressed="true"],.seg [aria-pressed="true"]')].filter(c=>c.offsetParent).map(chu).filter(Boolean),h=b.filter(x=>/^HSK \d/.test(x)),bai=b.filter(x=>/^Bài \d+$/.test(x)),con=b.filter(x=>!h.includes(x)&&x!=='Tất cả'&&(bai.length<2||!bai.includes(x)));if(bai.length>1)con.unshift(bai.length+' bài');
    const t=[h.length>1?'HSK '+h.map(x=>x.match(/\d(?:[–-]\d)?/)[0]).join(', '):h[0]].concat(con).filter(Boolean).join(' · ');if(tt.textContent!==t)tt.textContent=t}
  let cho=0;new MutationObserver(()=>{if(!cho)cho=requestAnimationFrame(()=>{cho=0;ve()})}).observe(man,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','hidden']});ve();
  const loi=man.querySelector('.lead');if(loi){loi.classList.add('kd-loi');const b=document.createElement('button');b.type='button';b.className='kd-them';b.textContent='Xem thêm';b.setAttribute('aria-expanded','false');
    b.onclick=()=>{const m=loi.classList.toggle('mo');b.textContent=m?'Thu gọn':'Xem thêm';b.setAttribute('aria-expanded',m)};loi.after(b);
    const du=()=>{if(!loi.classList.contains('mo'))b.hidden=loi.scrollHeight<=loi.clientHeight+2;b.style.display=b.hidden?'none':''};du();addEventListener('resize',du);document.fonts&&document.fonts.ready.then(du)}
})();
