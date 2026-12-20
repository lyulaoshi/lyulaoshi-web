// Tiếng hiệu ứng cho các trò chưa có sẵn (thêm 20/12/2026). Nạp sau vuot-ai/am.js, dùng chung bộ âm và lựa chọn bật/tắt với Vượt ải.
// Trò gọi HU('ok'|'no'|'win'|'lose'|'pick'|'unpick'|'coin'|'hurt'|'time'). Tiếng thắng / thua cuối ván tự phát khi trò vẽ danh hiệu (VUI.rankHTML).
// File này tự gắn nút loa vào thanh điểm (#play .hud); trò không có thanh điểm (Bingo, Đua cùng đề, Gián điệp) thì gắn cạnh nút sáng / tối ở đầu trang.
(function(){
  window.HU=function(n,a){if(window.AM)AM.play(n,a)};
  // trình duyệt chỉ cho phát tiếng sau khi người chơi bấm / gõ
  const mo=()=>{if(window.AM&&AM.on)AM.unlock()};
  document.addEventListener('pointerdown',mo,true);document.addEventListener('keydown',mo,true);
  // cuối ván: chờ một nhịp để không đè tiếng của câu cuối
  if(window.VUI){const goc=VUI.rankHTML;VUI.rankHTML=function(rk,t){setTimeout(()=>HU(t>0?'win':'lose'),350);return goc.apply(this,arguments)}}
  const hud=document.querySelector('#play .hud'),doiNen=document.getElementById('themeBtn');
  if(!(hud||doiNen)||!window.AM)return;
  const b=document.createElement('button');b.type='button';b.id='huBtn';
  if(!hud)b.className='themebtn';
  else b.style.cssText='border:0;background:var(--ground2);color:var(--ink);font:inherit;font-weight:700;padding:6px 12px;border-radius:999px;cursor:pointer';
  const ve=()=>{b.innerHTML='<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=0292ee5e#'+(AM.on?'loa':'loa-tat')+'"></use></svg>';
    b.setAttribute('aria-label',AM.on?'Tắt tiếng hiệu ứng':'Bật tiếng hiệu ứng');b.title=b.getAttribute('aria-label');b.setAttribute('aria-pressed',AM.on)};
  // bấm nút loa không làm mất con trỏ ở ô gõ
  b.addEventListener('pointerdown',e=>e.preventDefault());
  b.onclick=()=>{AM.toggle();ve()};ve();
  if(!hud){doiNen.parentNode.insertBefore(b,doiNen);return}
  const cuoi=hud.lastElementChild;
  if(cuoi&&cuoi.tagName==='BUTTON')hud.insertBefore(b,cuoi);else hud.appendChild(b);
})();
