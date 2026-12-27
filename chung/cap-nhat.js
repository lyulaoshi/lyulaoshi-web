/* App cài trên điện thoại tự lấy bản mới (01/12/2026): app mở lại từ nền vẫn giữ trang cũ, nên mỗi lần mở lại thì hỏi máy chủ
   trang này đã đổi chưa (so Last-Modified), đổi rồi mới tải lại. Chỉ gắn ở trang chủ và mục Giáo trình — KHÔNG gắn vào bài học,
   trò chơi (tải lại giữa chừng là mất bài đang làm). Đang gõ dở hay đang tích chọn bài thì để yên. Chỉ chạy khi mở bằng app. */
(function(){
  var dangHoi=false;
  var laApp=function(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
  var dangDo=function(){return !!(window.LLTai&&LLTai.dangTai())||Array.prototype.some.call(document.querySelectorAll('input,textarea'),function(o){
    if(o.type==='checkbox'||o.type==='radio')return o.checked;
    return o.type!=='hidden'&&o.value.trim()!=='';})};
  function hoi(){
    if(dangHoi||!laApp()||document.visibilityState!=='visible')return;
    dangHoi=true;
    fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(function(r){
      var moi=r.ok&&r.headers.get('last-modified');dangHoi=false;
      if(!moi||!(Date.parse(moi)>Date.parse(document.lastModified)+1000)||dangDo())return;
      try{ /* mỗi bản mới chỉ tự tải lại một lần, tránh lặp vô tận nếu máy vẫn trả trang cũ */
        var k='ll-capnhat:'+location.pathname;if(sessionStorage.getItem(k)===moi)return;sessionStorage.setItem(k,moi)}catch(e){return}
      location.reload();
    }).catch(function(){dangHoi=false});
  }
  document.addEventListener('visibilitychange',hoi);
  // mở app: service worker hiện trang đã lưu rồi tự tải bản mới, khác thì nhắn về đây (sw.js ll-4)
  var sw=navigator.serviceWorker, moApp=sw&&sw.controller&&laApp();   // trong app, sw.js (ll-7) tự so bản mới cho trang mục lục
 
  if(sw)sw.addEventListener('message',function(e){if(e.data==='ll-trang-moi'&&!dangDo())location.reload()});
  addEventListener('pageshow',function(e){if(!moApp||e.persisted)hoi()});
})();
