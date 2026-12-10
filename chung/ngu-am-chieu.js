/* Hộp Ngữ âm: nút "Phóng to bảng" (chiếu lớp) + thẻ 4 thanh điệu bấm đâu cũng tắt */
(function(){
  var bar=function(){return document.getElementById('detailBar')};
  // thẻ 4 thanh: bấm bất kỳ chỗ nào (trừ ô âm tiết khác) thì tắt
  document.addEventListener('click',function(e){
    var b=bar();if(!b||!b.classList.contains('show'))return;
    if(e.target.closest&&e.target.closest('.pchip:not(.dash),.chip:not(.dash),.exChip,.toneAudioBtn,audio,video,a'))return;
    b.classList.remove('show');
  },true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var n=document.getElementById('nac');if(n)n.remove();var b=bar();b&&b.classList.remove('show')}});
  function mo(t,ten){
    var n=document.createElement('div');n.id='nac';n.setAttribute('role','dialog');n.setAttribute('aria-label','Bảng phóng to');
    n.innerHTML='<div class="nac-dau"><span></span><button type="button">Đóng</button></div><div class="nac-than"></div>';
    n.querySelector('span').textContent=ten;
    var c=t.cloneNode(true);c.removeAttribute('id');n.querySelector('.nac-than').appendChild(c);
    n.querySelector('button').onclick=function(){n.remove()};
    n.addEventListener('click',function(e){
      if(e.target.closest('button'))return;
      var ch=e.target.closest('.chip:not(.dash),.pchip:not(.dash)');
      if(ch&&!ch.getAttribute('onclick')&&ch.dataset.word&&window.showDetail)window.showDetail(ch.dataset.word);
      else if(!ch&&e.target.closest('.nac-than')===e.target)n.remove();
    });
    document.body.appendChild(n);
    var w=c.offsetWidth||1,h=c.offsetHeight||1,z=Math.min(3,(innerWidth-56)/w,(innerHeight-240)/h);
    if(z>1)c.style.zoom=z;
  }
  function chay(){
    document.querySelectorAll('main table.pinyin-table').forEach(function(t,i){
      if(t.dataset.nac)return;t.dataset.nac=1;
      var h=t.closest('.group-block')||t.parentElement,s=h.previousElementSibling,ten='Bảng luyện tập';
      var tt=t.closest('section');var hd=tt&&tt.querySelector('h2,h3');if(hd)ten=hd.textContent.trim().slice(0,60);
      var b=document.createElement('button');b.type='button';b.className='nac-nut';b.title='Phóng to bảng';b.setAttribute('aria-label','Phóng to bảng');b.innerHTML='<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#phong-to"></use></svg>';
      b.onclick=function(){mo(t,ten)};
      t.parentNode.insertBefore(b,t);
    });
  }
  if(document.readyState!=='loading')chay();else document.addEventListener('DOMContentLoaded',chay);
  setTimeout(chay,600);setTimeout(chay,1800);
})();
/* nhãn đọc màn hình cho ô gõ và nút nghe trong bài tập */
(function(){function g(){document.querySelectorAll('#bai-tap input.tfInput').forEach(function(i,n){if(!i.getAttribute('aria-label'))i.setAttribute('aria-label','Ô gõ đáp án câu '+(n+1))});document.querySelectorAll('#bai-tap .miniPlayBtn,#bai-tap .miniPlay').forEach(function(b){if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.title||'Nghe')})}
setTimeout(g,800);setTimeout(g,2500)})();
/* ảnh bìa video: tải khung đầu khi cuộn gần tới (09/12/2026) */
(function(){
  var vs=[].slice.call(document.querySelectorAll('video'));if(!vs.length||!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var v=e.target;io.unobserve(v);
    if(v.poster||v.currentTime>0||v.dataset.nacP)return;v.dataset.nacP=1;
    var s=v.querySelector('source');if(s&&s.src&&s.src.indexOf('#')<0){s.src=s.src+'#t=0.1'}else if(!s&&v.src&&v.src.indexOf('#')<0){v.src=v.src+'#t=0.1'}
    v.preload='metadata';try{v.load()}catch(x){}
  })},{rootMargin:'500px 0px'});
  vs.forEach(function(v){io.observe(v)});
})();
/* lời nhận xét cuối bài tập */
(function(){
  function nx(el,ok,n,sai){
    var b=el.parentNode.querySelector('.nac-nx[data-for="'+(el.id||'x')+'"]');
    if(!b){b=document.createElement('div');b.className='nac-nx';b.dataset.for=el.id||'x';el.insertAdjacentElement('afterend',b)}
    var r=ok/n,m=r>=.9?'Xuất sắc! Bạn nghe và phân biệt rất chuẩn.':r>=.7?'Khá tốt! Nghe lại những câu sai rồi bấm Làm lại để chắc hơn.':'Cần luyện thêm: quay lại bảng luyện tập, nghe từng âm rồi làm lại bài này.';
    b.innerHTML='<b>'+ok+'/'+n+'</b> '+m+(sai.length?' <span>Xem lại câu: '+sai.join(', ')+'.</span>':'');
    b.className='nac-nx '+(r>=.9?'tot':r>=.7?'kha':'on')}
  function theo(el){
    var t=el.textContent,m=t.match(/Điểm:\s*(\d+)\/(\d+)\s*\(đã \S+ (\d+)\)/);var b=el.parentNode.querySelector('.nac-nx[data-for="'+(el.id||'x')+'"]');
    if(!m||+m[3]<+m[2]){b&&b.remove();return}
    var c=el.closest('.card')||el.parentNode,sai=[];
    c.querySelectorAll('.abBtn.wrong,.tfResult.no').forEach(function(x){var row=x.closest('.abRow,.tfRow');var k=row&&row.querySelector('.abNum,.tfIdx,.tfNum');var s=k&&k.textContent.replace(/\D/g,'');if(s&&sai.indexOf(s)<0)sai.push(s)});
    nx(el,+m[1],+m[2],sai)}
  function chay(){document.querySelectorAll('#bai-tap .scoreBar').forEach(function(el){
    if(el.dataset.nacO)return;el.dataset.nacO=1;new MutationObserver(function(){theo(el)}).observe(el,{childList:true,characterData:true,subtree:true})})}
  setTimeout(chay,800);setTimeout(chay,2500);
})();
/* chế độ chiếu lớp: ẩn mục lục, phóng 130%, ← → nhảy từng mục, P bật/tắt */
(function(){
  var R=document.documentElement,K='na-chieu',tb;
  function muc(){return [].slice.call(document.querySelectorAll('main section[id]')).filter(function(s){return s.offsetParent&&s.querySelector('h2')})}
  function hien(){var l=muc(),y=innerHeight*.35,c=0;l.forEach(function(s,i){if(s.getBoundingClientRect().top<y)c=i});return {l:l,c:c}}
  function ten(){var h=hien();var s=h.l[h.c],t=s&&s.querySelector('h2');var b=document.getElementById('nacTen');if(b)b.textContent=t?t.textContent.replace(/\s+/g,' ').trim():''}
  function di(d){var h=hien(),n=Math.max(0,Math.min(h.l.length-1,h.c+d)),s=h.l[n];if(!s)return;
    var z=parseFloat(getComputedStyle(document.getElementById('zoomRoot')||document.body).zoom)||1;
    var y=s.getBoundingClientRect().top+scrollY;scrollTo({top:y,behavior:'smooth'});setTimeout(ten,500)}
  function bat(on){R.classList.toggle(K,on);try{localStorage.setItem(K,on?'1':'')}catch(e){}ten();var b=document.getElementById('nacChieu');if(b)b.setAttribute('aria-pressed',on)}
  function lap(){
    tb=document.querySelector('.globalToolbar');if(!tb||document.getElementById('nacChieu'))return;
    var d=document.createElement('span');d.className='nac-dieu';
    d.innerHTML='<button class="iconBtn" id="nacTruoc" type="button" title="Mục trước (←)">‹</button><span id="nacTen"></span><button class="iconBtn" id="nacSau" type="button" title="Mục sau (→)">›</button>';
    var b=document.createElement('button');b.type='button';b.id='nacChieu';b.className='iconBtn nac-chieu-nut';b.setAttribute('aria-label','Chiếu lớp');
    function bieu(on){b.innerHTML='<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#'+(on?'sai':'tv')+'"></use></svg>';b.title=on?'Thoát chiếu lớp (P)':'Chiếu lớp (P): chữ to, ẩn mục lục, ← → đổi mục'}
    new MutationObserver(function(){bieu(R.classList.contains(K))}).observe(R,{attributes:true,attributeFilter:['class']});bieu(R.classList.contains(K));b.setAttribute('aria-pressed','false');
    tb.insertBefore(b,tb.firstChild);tb.insertBefore(d,b.nextSibling);
    b.onclick=function(){bat(!R.classList.contains(K))};
    d.querySelector('#nacTruoc').onclick=function(){di(-1)};d.querySelector('#nacSau').onclick=function(){di(1)};
    addEventListener('scroll',function(){if(R.classList.contains(K))ten()},{passive:true});
    try{if(localStorage.getItem(K)&&innerWidth>=900)bat(true)}catch(e){}
  }
  document.addEventListener('keydown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]')||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='p'||e.key==='P'){bat(!R.classList.contains(K));e.preventDefault()}
    else if(R.classList.contains(K)&&(e.key==='ArrowRight'||e.key==='PageDown')){di(1);e.preventDefault()}
    else if(R.classList.contains(K)&&(e.key==='ArrowLeft'||e.key==='PageUp')){di(-1);e.preventDefault()}
  });
  if(document.readyState!=='loading')lap();else document.addEventListener('DOMContentLoaded',lap);
  setTimeout(lap,700);
})();
/* thanh điệu động: khi nghe mẫu từng thanh, nét vẽ chạy theo tiếng đọc (09/12/2026) */
(function(){
  var raf=0,cur=null;
  function nap(a){var card=a.closest&&a.closest('.toneVividCard');if(!card)return null;
    var svg=card.querySelector('.miniPitch svg'),p=svg&&svg.querySelector('path[stroke]:not([data-gh])');if(!p)return null;
    if(!p._nd){var g=p.cloneNode();g.setAttribute('data-gh','1');g.style.opacity='.22';p.parentNode.insertBefore(g,p);
      var d=document.createElementNS('http://www.w3.org/2000/svg','circle');d.setAttribute('r','11');d.setAttribute('fill',p.getAttribute('stroke'));d.setAttribute('stroke','#fff');d.setAttribute('stroke-width','3');d.style.display='none';svg.appendChild(d);
      p._nd={L:p.getTotalLength(),dot:d,ends:[].slice.call(svg.querySelectorAll('circle')).filter(function(c){return c!==d})}}
    var n=+(card.querySelector('.audioPlayBtn')||{dataset:{}}).dataset.tone||0;
    return {card:card,p:p,s:p._nd,n:n}}
  function ve(){
    if(!cur)return;/* bỏ đoạn lặng 2 đầu file (0,02s trước, 0,03s sau) để nét chạy đúng lúc có tiếng */
    var a=cur.a,t=a.duration>0?Math.max(0,Math.min(1,(a.currentTime-.02)/(a.duration-.07))):0,s=cur.o.s,p=cur.o.p;
    var L=s.L;p.style.strokeDasharray=L;p.style.strokeDashoffset=L*(1-t);
    var pt=p.getPointAtLength(L*t);s.dot.setAttribute('cx',pt.x);s.dot.setAttribute('cy',pt.y);
    if(!a.paused&&!a.ended)raf=requestAnimationFrame(ve)}
  function dung(o,xong){cancelAnimationFrame(raf);if(!o)return;o.s.dot.style.display='none';o.s.ends.forEach(function(c){c.style.visibility=''});
    if(xong){o.p.style.strokeDasharray='';o.p.style.strokeDashoffset=''}
    var m=document.querySelector('.na-so-do');if(m)m.querySelectorAll('path[stroke]').forEach(function(x){x.style.opacity=''})}
  document.addEventListener('play',function(e){var a=e.target;if(!a.matches||!a.matches('audio[data-tone-audio]'))return;
    if(cur&&cur.a!==a)dung(cur.o,true);
    var o=nap(a);if(!o)return;cur={a:a,o:o};o.s.dot.style.display='';o.s.ends.forEach(function(c){c.style.visibility='hidden'});
    var m=document.querySelector('.na-so-do');if(m&&o.n){var ps=m.querySelectorAll('g[fill=none] path');ps.forEach(function(x,i){x.style.opacity=(i+1===o.n)?'':'.2'})}
    cancelAnimationFrame(raf);raf=requestAnimationFrame(ve)},true);
  ['pause','ended'].forEach(function(ev){document.addEventListener(ev,function(e){var a=e.target;if(!cur||cur.a!==a)return;
    if(ev==='ended'||a.currentTime===0){dung(cur.o,true);cur=null}else{dung(cur.o,false)}},true)});
  document.addEventListener('seeked',function(e){if(cur&&cur.a===e.target)ve()},true);
})();
/* 2. thanh zoom hiện rõ khi chuột/ngón tay di chuyển, mờ sau 2,5 giây */
(function(){var R=document.documentElement,t=0;function on(){R.classList.add('na-tb-on');clearTimeout(t);t=setTimeout(function(){R.classList.remove('na-tb-on')},2500)}
['mousemove','touchstart','keydown'].forEach(function(e){addEventListener(e,on,{passive:true})})})();
/* ô góc bảng luyện tập: Vận mẫu (cột) / Thanh mẫu (hàng) */
(function(){function g(){document.querySelectorAll('main table.pinyin-table').forEach(function(t){var c=t.rows[0]&&t.rows[0].cells[0];if(!c||c.classList.contains('nac-goc'))return;
 c.classList.add('nac-goc');c.innerHTML='<svg class="nac-cheo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="100" y2="100" vector-effect="non-scaling-stroke"/></svg><span class="vm">Vận mẫu</span><span class="tm">Thanh mẫu</span>'})}
if(document.readyState!=='loading')g();else document.addEventListener('DOMContentLoaded',g);setTimeout(g,500);setTimeout(g,1500);setTimeout(g,3000)})();
