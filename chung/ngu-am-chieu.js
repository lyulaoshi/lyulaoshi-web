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
      var b=document.createElement('button');b.type='button';b.className='nac-nut';b.textContent='Phóng to bảng (chiếu lớp)';
      b.onclick=function(){mo(t,ten)};
      t.parentNode.insertBefore(b,t);
    });
  }
  if(document.readyState!=='loading')chay();else document.addEventListener('DOMContentLoaded',chay);
  setTimeout(chay,600);setTimeout(chay,1800);
})();
