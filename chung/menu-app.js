/* Menu dưới đáy (27/12/2026). Chỉ hiện khi mở bằng app, ở các trang mục lục (danh sách MENU trong tools/menu_app.py). */
(function(){
if(!(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true))return;
const ic=n=>'<i><svg class="lli" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><use href="/chung/ic.svg?v=5ed4bfb2#'+n+'"></use></svg></i>';
const o=location.pathname.split('/')[1]||'';
const LT=[['tu-vung','词汇盒','Từ vựng','#7C6BD6'],['ngu-phap','语法盒','Ngữ pháp','#16949E'],['ngu-am','拼音盒','Ngữ âm','#3B87D6'],['nghe-noi','听说盒','Nghe – nói','#E7823A'],['luyen-doc','阅读盒','Luyện đọc','#2E9E73'],['van-hoa','文化盒','Văn hoá','#C99A14']];
const sw=navigator.serviceWorker;
if(sw){
  /* báo cho sw.js biết đang ở trong app: mục đã mở sẽ hiện ngay từ máy; lúc rảnh thì lấy sẵn các mục hay dùng */
  addEventListener('load',()=>setTimeout(()=>sw.ready.then(r=>r.active&&r.active.postMessage({app:1,tietKiem:!!(navigator.connection&&navigator.connection.saveData)})),2500));
  /* trang vừa hiện là bản cũ: học viên chưa đụng vào thì tải lại, đang dùng thì để lần sau (trang có cap-nhat.js tự lo) */
  let dung=false;['pointerdown','keydown','scroll'].forEach(k=>addEventListener(k,()=>dung=true,{passive:true,once:true}));
  if(!document.querySelector('script[src*="cap-nhat.js"]'))sw.addEventListener('message',e=>{if(e.data==='ll-trang-moi'&&!dung)location.reload()});
}
const lt=LT.some(x=>x[0]===o),nay=x=>x?' aria-current="page"':'';
const n=document.createElement('nav');n.className='mna';n.setAttribute('aria-label','Menu app');
n.innerHTML='<a href="/?app=1"'+nay(!o)+'>'+ic('nha')+'Trang chủ</a><a href="/giao-trinh/"'+nay(o==='giao-trinh')+'>'+ic('sach')+'Giáo trình</a>'
 +'<button type="button" aria-haspopup="dialog" aria-expanded="false"'+nay(lt)+'>'+ic('the-bai')+'Luyện tập</button>'
 +'<a href="/tro-choi/"'+nay(o==='tro-choi')+'>'+ic('xuc-xac')+'Trò chơi</a>';
/* ô thứ 5 ở giữa: giáo trình học viên đã ghim (chung/ghim.js) */
const gt=n.querySelector('a[href="/giao-trinh/"]');
function ghim(){
  let g=null;try{g=JSON.parse(localStorage.getItem('ll-ghim'))}catch(e){}
  let a=n.querySelector('.g');
  if(!g||!/^[\w-]+$/.test(g.id||'')){if(a)a.remove();n.classList.remove('nam')}
  else{
    if(!a){a=document.createElement('a');a.className='g';a.innerHTML=ic('sach-mo')+'<span></span>';gt.after(a);n.classList.add('nam')}
    a.href='/giao-trinh/#'+g.id;a.querySelector('span').textContent=g.ten;a.setAttribute('aria-label','Giáo trình đã ghim: '+g.ten);
  }
  if(o!=='giao-trinh')return;
  const o5=!!g&&location.hash==='#'+g.id;[[a,o5],[gt,!o5]].forEach(([x,y])=>{if(x)y?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')});
}
ghim();['ll-ghim','hashchange','pageshow','storage'].forEach(k=>addEventListener(k,ghim));
const d=document.createElement('dialog');d.className='mna-tam';d.setAttribute('aria-labelledby','mnaT');
d.innerHTML='<header><h2 id="mnaT">Luyện tập</h2><button type="button" aria-label="Đóng">'+ic('sai')+'</button></header><ul>'
 +LT.map(x=>'<li><a href="/'+x[0]+'/" style="--h:'+x[3]+'"'+nay(x[0]===o)+'><span lang="zh">'+x[1]+'</span><b>'+x[2]+'</b></a></li>').join('')+'</ul>';
document.body.append(n,d);document.body.classList.add('co-mna');
const b=n.querySelector('button');
b.onclick=()=>{d.showModal();b.setAttribute('aria-expanded','true')};
d.onclose=()=>b.setAttribute('aria-expanded','false');
d.onclick=e=>{if(e.target===d||e.target.closest('header button'))d.close()};
/* đang gõ thì cất menu, khỏi nằm chồng lên bàn phím */
const go=e=>e.matches&&e.matches('textarea,[contenteditable=true],input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button])');
addEventListener('focusin',e=>{if(go(e.target))document.body.classList.add('dang-go')});
addEventListener('focusout',()=>document.body.classList.remove('dang-go'));
addEventListener('pageshow',e=>{if(e.persisted&&d.open)d.close()});
/* đỡ giật trên iPhone (29/12/2026): hình trang trí động chỉ chạy khi đang thấy trên màn hình và không cuộn */
if(document.getAnimations&&window.IntersectionObserver){
  const nhom=new Map();let cuon=0,hen;   // khung chứa hình → {thay, ds}
  const dat=(g,chay)=>g.ds.forEach(a=>{try{chay?a.playState==='paused'&&a.play():a.playState==='running'&&a.pause()}catch(e){}});
  const io=new IntersectionObserver(ds=>ds.forEach(x=>{const g=nhom.get(x.target);g.thay=x.isIntersecting;dat(g,g.thay&&!cuon)}),{rootMargin:'40px'});
  const gom=()=>document.getAnimations().forEach(a=>{
    const f=a.effect,t=f&&f.target;if(!t||f.getTiming().iterations!==Infinity)return;
    const s=t.closest('.art,.lh-art,svg'),k=(s&&s.closest('.art,.lh-art'))||s||t.parentElement||t;
    let g=nhom.get(k);if(!g){g={thay:true,ds:new Set()};nhom.set(k,g);io.observe(k)}
    g.ds.add(a);
  });
  addEventListener('load',()=>setTimeout(gom,1200));
  addEventListener('scroll',()=>{if(!cuon){cuon=1;nhom.forEach(g=>dat(g,false))}clearTimeout(hen);hen=setTimeout(()=>{cuon=0;nhom.forEach(g=>dat(g,g.thay))},180)},{passive:true});
}
})();
