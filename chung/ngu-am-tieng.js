/* Hộp Ngữ âm: bảng âm tiết / từ ví dụ phát tiếng giáo trình Hán ngữ; thẻ thanh điệu phát giọng Gemini (NA_THANH). Chỗ chưa có tiếng giữ nguyên. */
(function(){
  var M=window.NA_TIENG; if(!M) return;
  var CHON='.chip,.pchip,.exChip,.vocabChip,.toneCard', may=new Audio(), dang=null;
  function n(s){return (s||'').normalize('NFC').replace(/[\s'’\-!?.,，。？！]/g,'').toLowerCase()}
  function chu(el,q){var x=el.querySelector(q);return x?x.textContent.trim():''}
  function tim(el){
    if(el.classList.contains('vocabChip')){var h=chu(el,'.hz'),p=n(chu(el,'.py'));return M.w[h]||M.w[p]||M.t[p]}
    if(el.classList.contains('toneCard')){
      var x=el.querySelector('.mark'), t=n(x?x.textContent:(el.firstChild&&el.firstChild.textContent));
      var g=(window.NA_THANH||{})[t.replace(/v/g,'ü')];return g?'../am-thanh/'+g:undefined}
    var v=n(el.dataset.word||el.textContent.split(/[—→]/)[0]);
    return M.t[v]||M.w[v]||M.s[v.replace(/v/g,'ü')];
  }
  // bảng thẻ bốn thanh: bỏ thanh không có trong tiếng Hán (thanh đã có tiếng thì luôn giữ)
  function boThanh(){
    var td=document.getElementById('dbTitle'); if(td&&td.textContent.indexOf('4 thanh')>=0) td.textContent=td.textContent.replace('4 thanh','các thanh');
    document.querySelectorAll('#detailTones .toneCard,#dbTones .toneCard').forEach(function(el){
      var x=el.querySelector('.mark'), t=n(x?x.textContent:(el.firstChild&&el.firstChild.textContent));
      var d=t.normalize('NFD'), thanh=['\u0304','\u0301','\u030c','\u0300'], k=0;
      thanh.forEach(function(c,i){if(d.indexOf(c)>=0){k=i+1;d=d.replace(c,'')}});
      var goc=d.normalize('NFC').replace(/v/g,'ü'), co=M.c&&M.c[goc];
      if(k&&co&&co.indexOf(k)<0&&!tim(el)) el.style.setProperty('display','none','important');
    });
  }
  function danh(){
    boThanh();
    document.querySelectorAll(CHON).forEach(function(el){el.classList.toggle('na-co-tieng',!!tim(el))});
  }
  var hen; new MutationObserver(function(){clearTimeout(hen);hen=setTimeout(danh,60)}).observe(document.body,{childList:true,subtree:true});
  danh();
  document.addEventListener('click',function(e){
    var el=e.target.closest(CHON); if(!el) return;
    var m=tim(el); if(!m) return;
    if(dang) dang.classList.remove('na-dang-phat');
    dang=el; el.classList.add('na-dang-phat');
    may.src='/chung/am-na/'+m; may.onended=function(){el.classList.remove('na-dang-phat')};
    may.play().catch(function(){el.classList.remove('na-dang-phat')});
  },true);
  var st=document.createElement('style');
  st.textContent='.na-co-tieng{cursor:pointer;position:relative}'
   +'.na-co-tieng::after{content:"";position:absolute;top:1px;right:1px;width:9px;height:9px;opacity:.55;background:currentColor;'
   +'-webkit-mask:var(--na-loa) center/contain no-repeat;mask:var(--na-loa) center/contain no-repeat;pointer-events:none}'
   +'.na-dang-phat{outline:2px solid currentColor;outline-offset:1px}'
   +':root{--na-loa:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 9v6h4l6 5V4L7 9H3zm13-1.5v9a5 5 0 000-9z\'/%3E%3C/svg%3E")}';
  document.head.appendChild(st);
})();
