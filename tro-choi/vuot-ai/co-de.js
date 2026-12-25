// Bài nào đã có đề Vượt ải (để 课本盒 hiện nút "Ôn câu" mà không phải tải cả file đề). Thêm/bớt bài ở de-*.js thì sửa ở đây.
window.VA_CO={"tttc":[1,2,3,4,5,6,7],"301":[11,12,13,14,15,16,17,18,19,20],"fazhan-sc2":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],"fazhan-tc1":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],"boya":[1,2,3,4,5,6,7,8,9,10],"yuedu":[16,17,18,19,20,21,22,23,24,25],"ledu":[3,4,5,6,7,8,9]};
;/* Từ và câu của giáo trình chưa mở cho học viên (tools/khoa_trang.py bai_rieng, 25/12/2026). Gắn cuối bốn file dữ liệu công khai.
   Máy đã nhập mật khẩu: giải mã gói /chung/bai-rieng.khoa.json một lần, giữ trên máy, tải lại trang; các lần sau có ngay. Máy khác: không có gì. */
(function(){
var V='b6b16e7a',K='ll-bai-rieng',W=window,ks=['localStorage','sessionStorage'];
function lay(n,k){try{return W[n].getItem(k)}catch(e){return null}}
function xoa(k){ks.forEach(function(n){try{W[n].removeItem(k)}catch(e){}})}
function noi(){return ks.filter(function(n){return lay(n,'ll-khoa')})[0]}
function doc(){var n=noi(),t=n&&(lay(n,K)||'');if(!t||t.slice(0,V.length+1)!==V+'|')return null;try{return JSON.parse(t.slice(V.length+1))}catch(e){return null}}
var d=W.LL_BR===undefined?(W.LL_BR=doc()):W.LL_BR,da=W.LL_BRX=W.LL_BRX||{};
if(d){
  if(W.BAI&&!da.b){da.b=1;d.tu.forEach(function(b){var i=-1;W.BAI.forEach(function(x,j){if(x.id==='fazhan-tc1')i=j});W.BAI.splice(i<0?W.BAI.length:i+1,0,b)})}
  if(W.VA_CO&&!da.c){da.c=1;d.cau.bai.forEach(function(b){(W.VA_CO[b.mon]=W.VA_CO[b.mon]||[]).push(b.n)})}
  if('co'==='de'&&W.VA_BAI&&!da.d){da.d=1;W.VA_SACH=(W.VA_SACH||[]).concat(d.cau.sach);W.VA_BAI=W.VA_BAI.concat(d.cau.bai)}
  if(W.VA_VI&&!da.v){da.v=1;Object.assign(W.VA_VI,d.cau.vi)}
}
if(W.LL_BRN)return;W.LL_BRN=1;
var dang=0;
async function mo(){
  var n=noi();if(!n){xoa(K);if(W.LL_BR)location.reload();return}
  if(W.LL_BR||doc()){if(!W.LL_BR)location.reload();return}
  if(dang)return;dang=1;
  try{
    if(!W.LLKhoa)await new Promise(function(ok,loi){var s=document.createElement('script');s.src='/chung/khoa.js';s.onload=ok;s.onerror=loi;document.head.append(s)});
    if(LLKhoa.duoc){var r=await fetch('/chung/bai-rieng.khoa.json?v='+V);
      if(r.ok){var t=await LLKhoa.thuNho(await r.json());
        if(t){JSON.parse(t);xoa(K);W[n].setItem(K,V+'|'+t);if(doc())location.reload()}else xoa(K)}}
  }catch(e){}
  dang=0;
}
if(noi()||lay('localStorage',K)||lay('sessionStorage',K))mo();
addEventListener('ll-khoa',mo);
addEventListener('pageshow',function(e){if(e.persisted)mo()});
})();
