/* Ghim giáo trình lên menu app (28/12/2026): nút Ghim + "Học tiếp" ở khối tên sách của kệ sách giao-trinh/, gợi ý ghim đúng một lần.
   Chỉ khi mở bằng app và menu đang hiện (≤760px). Máy nhớ: 'll-ghim' {id,seal,ten}; 'll-ghim-hoi' = đã gợi ý; 'll-da-mo' {id:[bài đã mở]}. Tên ngắn trên menu: 'pin' trong sach.js. */
(function(){
if(!(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true))return;
const doc=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},ghi=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ic=n=>'<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=5ed4bfb2#'+n+'"></use></svg>',ten=B=>B.pin||B.short,pn=document.getElementById('pn');
const tim=id=>BOOKS.find(B=>B.id===id),dang=()=>(doc('ll-ghim',{})||{}).id;
function dat(B){ghi('ll-ghim',B?{id:B.id,seal:B.seal,ten:ten(B)}:null);if(B){ghi('ll-ghim-hoi',1);tat()}dispatchEvent(new Event('ll-ghim'));ve()}
const cu=dang();if(cu){const B=tim(cu);if(!B)dat(null);else ghi('ll-ghim',{id:B.id,seal:B.seal,ten:ten(B)})}   // sách đổi tên hoặc bị bỏ
function ve(){
  const B=book(),h=pn.querySelector('.pn-h');if(!B||!h)return;
  let k=h.querySelector('.gh');
  if(!k){
    k=document.createElement('div');k.className='gh';h.appendChild(k);
    const m=/\/bai-(\d+)\/$/.exec(doc('llTiep',{})[B.id]||''),n=m&&+m[1];
    if(n&&B.ls[n]){const t=title(B,n),a=document.createElement('a');a.className='ht';a.href=SITE+B.id+'/bai-'+n+'/';a.innerHTML='<b>Học tiếp Bài '+n+'</b><span>'+esc(t.zh)+'</span>';a.onclick=()=>store.set('gt-last',B.id+'|'+n);k.appendChild(a)}
    const b=document.createElement('button');b.type='button';b.className='gm';b.onclick=()=>dat(dang()===B.id?null:B);k.appendChild(b);
  }
  const b=k.querySelector('.gm'),co=dang()===B.id;
  if(b.getAttribute('aria-pressed')===String(co))return;
  b.setAttribute('aria-pressed',co);b.setAttribute('aria-label',(co?'Bỏ ghim ':'Ghim ')+ten(B)+(co?' khỏi menu':' lên menu'));b.innerHTML=ic('ghim-giay')+(co?'Đã ghim':'Ghim');
}
/* gợi ý một lần: đã mở 3 bài khác nhau của cùng một cuốn mà chưa ghim cuốn nào */
let hop=null;
function tat(){if(hop){hop.remove();hop=null}}
function goiY(){
  const st=doc('llTiep',{}),m=/^([^/]+)\/bai-(\d+)\/$/.exec(st._cuoi||'');if(!m)return;
  const mo=doc('ll-da-mo',{}),L=mo[m[1]]=mo[m[1]]||[];if(!L.includes(+m[2])){L.push(+m[2]);ghi('ll-da-mo',mo)}
  const B=tim(m[1]);
  if(!B||L.length<3||hop||dang()||doc('ll-ghim-hoi',0)||KHOA.includes(B.id)||!matchMedia('(max-width:760px)').matches||document.body.classList.contains('has-bar'))return;
  ghi('ll-ghim-hoi',1);
  hop=document.createElement('section');hop.className='mna-gy';hop.setAttribute('aria-label','Gợi ý ghim giáo trình');
  hop.innerHTML='<p><b>Bạn đang học '+esc(ten(B))+'</b>Ghim lên menu để lần sau mở nhanh nhé?</p><div><button type="button" class="co">'+ic('ghim-giay')+'Ghim</button><button type="button">Để sau</button></div>';
  hop.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.className==='co'?dat(B):tat()};
  document.body.appendChild(hop);
}
/* đang ở kệ sách mà bấm ô ghim: mở đúng cuốn đó, khỏi tải lại trang */
document.addEventListener('click',e=>{const a=e.target.closest('.mna a.g');if(!a)return;const B=tim(dang());if(!B)return;e.preventDefault();choose(B.id,true);dispatchEvent(new Event('ll-ghim'))});
new MutationObserver(()=>{ve();if(document.body.classList.contains('has-bar'))tat();dispatchEvent(new Event('ll-ghim'))}).observe(pn,{childList:true});
ve();setTimeout(goiY,900);
addEventListener('pageshow',e=>{if(e.persisted)setTimeout(goiY,900)});
})();
