/* Nút "Tải về" ở từng bài trong kệ sách giao-trinh/ (27/12/2026), chỉ khi mở bằng app: iPhone để bộ nhớ của app và của Safari riêng nhau */
(function(){
if(!window.LLTai||!LLTai.duoc||!LLTai.laApp)return;
const T=LLTai,st=document.createElement('style');
st.textContent='.ac button.tv{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:14px;font-weight:700;padding:8px 14px;border:0;border-radius:12px;white-space:nowrap;cursor:pointer;background:var(--ground2);color:var(--ink)}.ac button.tv:hover{background:var(--cs)}.ac button.tv.co{background:var(--mint-s);color:color-mix(in srgb,var(--mint) 60%,var(--ink))}.ac button.tv:focus-visible{outline:3px solid var(--sky);outline-offset:2px}.ac button.tv .lli{width:1.1em;height:1.1em}';
st.textContent+='.pick-h .dt{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-left:auto;padding:0 16px;border-radius:99px;background:var(--mint-s);color:color-mix(in srgb,var(--mint) 60%,var(--ink));font-size:14.5px;font-weight:700;text-decoration:none;white-space:nowrap}.pick-h .dt:focus-visible{outline:3px solid var(--sky);outline-offset:2px}.pick-h{align-items:center}.pick-h h2{white-space:nowrap}@media (max-width:700px){.pick-h>span{display:none}}';
document.head.appendChild(st);
const ic=n=>'<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=caede0ec#'+n+'"></use></svg>';
const dt=document.createElement('a');dt.className='dt';dt.href='/tai-ve/';dt.innerHTML=ic('tai-ve')+'Bài đã tải';
const ph=document.querySelector('.pick-h');if(ph)ph.appendChild(dt);
let D=[],C={};
function ve(){
  document.querySelectorAll('#lessons article.lr .ac').forEach(ac=>{
    const a=ac.querySelector('a.go');if(!a)return;
    const [m,n]=a.dataset.r.split('|'),id=m+'~bai-'+n,g=D.find(x=>x.id===id);if(!g)return;
    let b=ac.querySelector('.tv');if(!b){b=document.createElement('button');b.type='button';b.dataset.id=id;ac.appendChild(b)}
    const t=T.trang(id),k=t?(t.loi?'l'+t.loi:'p'+Math.round(t.p*100)):C[id]?'co':'chua';
    if(b.dataset.k===k)return;b.dataset.k=k;b.className='tv'+(k==='co'?' co':'');
    b.innerHTML=k==='co'?ic('tick')+'Đã tải':k==='chua'?ic('tai-ve')+'Tải về <small>'+T.kb(g.b)+'</small>':t.loi?ic('lai')+t.loi:ic('dung')+(t.p?'Đang tải '+Math.round(t.p*100)+'%':'Đang chờ…');
    b.setAttribute('aria-label',k==='co'?'Bài '+n+' đã tải về máy, mở trang quản lý':k==='chua'?'Tải Bài '+n+' về máy':t.loi?t.loi:'Dừng tải Bài '+n);
  });
}
document.addEventListener('click',e=>{const b=e.target.closest('.tv');if(!b)return;const id=b.dataset.id,t=T.trang(id);
  if(t&&!t.loi)T.dung(id);else if(C[id]&&!t)location.href='/tai-ve/';else T.tai(id)});
let truoc='';
addEventListener('ll-tai',async()=>{ve();const k=T.dangTai()+'';if(k!==truoc||k==='false'){truoc=k;C=await T.co();ve()}});
new MutationObserver(ve).observe(document.getElementById('pn'),{childList:true,subtree:true});
(async()=>{D=await T.ds();C=await T.co();ve()})();
})();
