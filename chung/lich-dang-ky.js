// Nút "Thêm câu mỗi ngày vào điện thoại" dưới tờ lịch Hôm nay (trang chủ). Tệp lịch /thong-diep.ics do tools/lich_dang_ky.py sinh khi ghép.
(function(){
const ve=document.querySelector('.lichve');if(!ve)return;
const DC='lyulaoshi.com/thong-diep.ics';
const ic=n=>'<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#'+n+'"></use></svg>';
const ua=navigator.userAgent;
const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const android=/Android/i.test(ua);
const trongApp=/FBAN|FBAV|FB_IAB|FBIOS|Instagram|Zalo|Line\/|Messenger|musical_ly|TikTok|BytedanceWebview/i.test(ua);
const nut=document.createElement('button');
nut.type='button';nut.className='ldk-nut';nut.setAttribute('aria-haspopup','dialog');
nut.innerHTML=ic('lich')+'<span>Thêm câu mỗi ngày vào điện thoại</span>';
ve.after(nut);
const IOS='<section><h4>iPhone, iPad</h4><ol>'+
  (trongApp?'<li>Mở trang này bằng <b>Safari</b>.</li>':'')+
  '<li>Bấm nút dưới đây, chọn <b>Đăng ký</b>.</li></ol>'+
  '<a class="ldk-chinh" href="webcal://'+DC+'">'+ic('lich')+'Thêm vào Lịch</a>'+
  '<ol start="'+(trongApp?3:2)+'"><li>Nhấn giữ màn hình chính, thêm tiện ích <b>Lịch</b>.</li></ol></section>';
const AND='<section><h4>Android (Google Lịch)</h4><ol><li>Mở liên kết dưới đây <b>trên máy tính</b>, đăng nhập đúng tài khoản Google của điện thoại, bấm <b>Thêm</b>.</li></ol>'+
  '<a class="ldk-chinh" href="https://calendar.google.com/calendar/render?cid='+encodeURIComponent('webcal://'+DC)+'" target="_blank" rel="noopener">'+ic('lich')+'Thêm vào Google Lịch</a>'+
  '<ol start="2"><li>Trên điện thoại, mở Google Lịch và bật đồng bộ cho lịch này.</li><li>Nhấn giữ màn hình chính, thêm tiện ích <b>Lịch</b>.</li></ol></section>';
let hop=null;
function mo(){
  if(!hop){
    hop=document.createElement('dialog');hop.className='ldk';hop.setAttribute('aria-labelledby','ldk-ten');
    hop.innerHTML='<div class="ldk-dau"><h3 id="ldk-ten">Mỗi ngày một câu <span lang="zh">每日一句</span></h3><button type="button" class="ldk-dong" aria-label="Đóng">'+ic('sai')+'</button></div>'+
      '<p>Đăng ký một lần, mỗi ngày tiện ích Lịch tự hiện một câu tiếng Trung mới.</p>'+
      (android?AND+IOS:IOS+AND)+
      '<button type="button" class="ldk-chep">Sao chép địa chỉ lịch</button>';
    document.body.appendChild(hop);
    hop.querySelector('.ldk-dong').addEventListener('click',()=>hop.close());
    hop.addEventListener('click',e=>{if(e.target===hop)hop.close()});
    const chep=hop.querySelector('.ldk-chep');
    chep.addEventListener('click',()=>{
      const u='https://'+DC,xong=()=>chep.textContent='Đã sao chép';
      if(navigator.clipboard)navigator.clipboard.writeText(u).then(xong,()=>chep.textContent=u);else chep.textContent=u;
    });
  }
  hop.showModal();
}
nut.addEventListener('click',mo);
})();
