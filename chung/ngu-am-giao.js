/* 拼音盒 Phần 1–4: link giao bài (?nv=, v:'am14', b:[số bài]) — chỉ hiện bài được giao, đề giống nhau cho cả lớp, làm xong lấy mã như các bài khác.
   Nạp SAU nhiem-vu.js và TRƯỚC ngu-am-luyen-tai.js (để đề "Luyện tai" sinh theo hạt giống). */
(function(){
  var h=document.querySelector('header[data-p]'),N=+((h&&h.dataset.p)||(location.pathname.match(/phan-(\d)/)||[])[1]);
  if(!(N>=1&&N<=4))return;
  var NV_=window.NV&&NV.dangLam?NV._.nhiem():null,GIAO=NV_&&NV_.v==='am14'&&NV_.b&&NV_.b.length?NV_.b:null;
  var ngauNhien=Math.random;
  if(GIAO){var s=2166136261,c=NV_.i+'|'+N;for(var i=0;i<c.length;i++){s^=c.charCodeAt(i);s=Math.imul(s,16777619)}
    Math.random=function(){s=Math.imul(s^(s>>>15),s|1);s^=s+Math.imul(s^(s>>>7),s|61);return((s^(s>>>14))>>>0)/4294967296}}
  function chay(){
    Math.random=ngauNhien;
    var muc=document.getElementById('bai-tap');if(!muc)return;
    var the=[].filter.call(muc.children,function(x){return x.classList.contains('card')});
    function ten(c){var t=c.querySelector('h3');return t?t.textContent.replace(/Giao bài/g,'').replace(/^\s*Bài\s*\d+\s*[—–-]\s*/,'').trim():''}
    /* cho phần giao bài của giáo viên */
    window.NA_GIAO={ten:'Ngữ âm Phần '+N+' · Bài tập',v:'am14',ds:[{id:'bai-tap',ten:'Bài tập Phần '+N,bai:the.map(function(c,i){return{n:i+1,vi:ten(c),el:c,ghiam:c.id==='ghi-am'}})}]};
    document.dispatchEvent(new Event('na-giao-san'));
    if(!GIAO)return;
    var st=document.createElement('style');
    st.textContent='.sidebar,#na-menu,.na-cuoi,.lls-ve,.na-ml-dau,main>*:not(#bai-tap):not(header),.card.nv-an,.nlt-ds~.quizBtns{display:none!important}'
      +'.layout{display:block!important}main{margin:0 auto!important;max-width:1100px!important;padding-bottom:140px}'
      +'.na-nhac{margin:8px 0;padding:8px 14px;border-radius:12px;background:#FDE6E7;color:#B23A45;font-weight:700}';
    document.head.appendChild(st);
    var PHAN=[],MUC=[];
    the.forEach(function(c,i){
      if(GIAO.indexOf(i+1)<0){c.classList.add('nv-an');return}
      PHAN.push({el:c,name:'Bài '+(i+1)+' · '+ten(c)});
      [].forEach.call(c.querySelectorAll('.abRow,.tfRow,.nlt-cau,.na-ga-hang'),function(r,k){MUC.push({id:'b'+(i+1)+'-'+(k+1),el:r,label:'Bài '+(i+1)+' · câu '+(k+1)})});
    });
    /* chưa làm thì chưa được bấm Kiểm tra (không cho xem đáp án trước) */
    function duLam(pham){return [].every.call(pham.querySelectorAll('.tfRow input'),function(x){return x.value.trim()})&&
      [].every.call(pham.matches('.abRow,.tfRow')?[]:pham.querySelectorAll('.abRow'),function(r){return r.querySelector('.picked')})}
    function nhac(nut){var c=nut.closest('.card'),p=c.querySelector('.na-nhac');if(!p){p=document.createElement('p');p.className='na-nhac';p.setAttribute('role','alert');nut.parentNode.after(p)}
      p.textContent='Em làm xong các câu rồi mới bấm Kiểm tra nhé.';clearTimeout(p.hen);p.hen=setTimeout(function(){p.remove()},3500)}
    muc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!/Kiểm tra/.test(b.textContent))return;
      if(!duLam(b.closest('.tfRow')||b.closest('.card'))){e.stopPropagation();e.preventDefault();nhac(b)}},true);
    muc.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('.tfRow input')&&!e.target.value.trim()){e.stopPropagation();e.preventDefault()}},true);
    function trang(r){
      if(r.classList.contains('na-ga-hang'))return r.dataset.ghi?{dung:null,tl:'đã ghi âm'}:null;
      if(r.classList.contains('abRow')){var p=r.querySelector('.picked');return p&&r.querySelector('.correct,.wrong')?{dung:!r.querySelector('.wrong'),tl:p.textContent.trim()}:null}
      if(r.classList.contains('tfRow')){var o=r.querySelector('input'),k=r.querySelector('.tfResult');return o&&o.value.trim()&&k&&/\b(ok|no)\b/.test(k.className)?{dung:/\bok\b/.test(k.className),tl:o.value.trim()}:null}
      var x=r.querySelector('.nlt-xem');if(!x||!x.childNodes.length)return null;var s=r.querySelector('button.sai');return{dung:!s,tl:s?s.textContent:''}}
    if(!NV.bat({title:'Ngữ âm Phần '+N+' · Bài tập (bài '+GIAO.join(', ')+')',sections:PHAN,items:MUC}))return;
    var da={};
    setInterval(function(){MUC.forEach(function(m){if(da[m.id])return;var t=trang(m.el);if(!t)return;da[m.id]=1;NV.ghi(m.id,{xong:true,dung:t.dung,tl:t.tl})})},500);
  }
  /* chờ một nhịp để bài ghi âm (ngu-am-ghi-am.js) kịp chen vào */
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(chay,0)});else setTimeout(chay,0);
})();
