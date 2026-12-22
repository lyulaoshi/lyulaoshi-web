/* Bài giảng: đường dẫn sang hộp Ngữ âm / Ngữ pháp mở đè ngay trên bài, đóng lại là còn nguyên chỗ đang học. */
(function(){
  var lop=null, ghi=false;
  function dong(tuLui){
    if(!lop) return;
    lop.remove(); lop=null; document.documentElement.style.overflow='';
    removeEventListener('keydown',phim,true);
    if(ghi){ghi=false; if(!tuLui&&history.state&&history.state.naMo) history.back();}
  }
  function phim(e){ if(e.key==='Escape'){e.preventDefault();dong()} e.stopImmediatePropagation(); }
  function mo(url,ten){
    document.querySelectorAll('audio,video').forEach(function(m){m.pause()});
    lop=document.createElement('div'); lop.id='naLop'; lop.setAttribute('role','dialog'); lop.setAttribute('aria-label',ten);
    lop.innerHTML='<div class="naThanh"><button type="button">&larr; Về bài giảng</button><span></span></div><iframe allow="autoplay; fullscreen"></iframe>';
    var f=lop.querySelector('iframe'); f.title=ten; f.src=url; lop.querySelector('span').textContent=ten;
    f.addEventListener('load',function(){try{
      var w=f.contentWindow;
      // bấm link "về bài" ngay trong hộp: đóng lớp, không mở bài lồng trong bài
      if(w.location.pathname===location.pathname){dong(); return}
      w.addEventListener('keydown',function(e){if(e.key==='Escape')dong()});
    }catch(x){}});
    lop.querySelector('button').onclick=function(){dong()};
    (document.fullscreenElement||document.body).appendChild(lop);
    document.documentElement.style.overflow='hidden';
    addEventListener('keydown',phim,true);
    history.pushState({naMo:1},''); ghi=true;
    lop.querySelector('button').focus();
  }
  addEventListener('popstate',function(){dong(true)});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="/ngu-am/phan-"],a[href*="/ngu-phap/"]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button) return;
    var u=new URL(a.href,location.href);
    e.preventDefault(); e.stopPropagation(); mo(u.pathname+u.search+u.hash, u.pathname.indexOf('/ngu-phap/')>=0?'Hộp Ngữ pháp 语法盒':'Hộp Ngữ âm 拼音盒');
  },true);
  var st=document.createElement('style');
  st.textContent='#naLop{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:#1d1d28}'
   +'#naLop .naThanh{display:flex;align-items:center;gap:14px;padding:8px 12px;padding-top:max(8px,env(safe-area-inset-top));background:#262633;color:#c9c9d6;font:600 14px/1.3 "Be Vietnam Pro",system-ui,sans-serif}'
   +'#naLop button{border:0;border-radius:999px;padding:10px 18px;background:#E0545F;color:#fff;font:700 15px/1 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer}'
   +'#naLop iframe{flex:1;width:100%;border:0}';
  document.head.appendChild(st);
})();
