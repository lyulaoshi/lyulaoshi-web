// Kệ hộp bento (trang chủ): lấy số liệu thật từ dòng số ở đầu trang (<b data-count>) để ô nào cũng khớp khi build_site.py đếm lại.
(function(){
  document.querySelectorAll('.bento [data-dem]').forEach(b=>{
    const g=document.querySelector('[data-count="'+b.dataset.dem+'"]');if(g)b.textContent=g.textContent;
  });
})();
// Tên giáo trình trên ô 课本盒 bấm được: vào thẳng mục lục cuốn đó (giao-trinh/#<id>), không qua kệ sách (17/12/2026).
(function(){
  const di=i=>{const g=i.dataset.gt;if(g)location.href='giao-trinh/#'+g};
  document.addEventListener('click',e=>{const i=e.target.closest('.o .sach i[data-gt]');if(!i)return;e.preventDefault();e.stopPropagation();di(i)},true);
  document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const i=e.target.closest&&e.target.closest('.o .sach i[data-gt]');if(!i)return;e.preventDefault();di(i)});
})();
