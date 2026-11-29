/* Bài khoá — hai hoạt động mở cho mọi người (29/11/2026, cô bảo "mở phần đóng vai, bảng 5 câu hỏi"): Đóng vai 角色扮演, Bảng 5 câu hỏi 五个问题.
   Chuyển nguyên từ rieng.js; nạp sau bk.js, trước BK.khoiDong(). */
(function(){
const {$,esc,store,toast}=GV,{tron}=GVT,K=BK;
const css=document.createElement('style');
css.textContent=`
.the5{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.the5 button{display:flex;flex-direction:column;gap:4px;align-items:center;min-height:150px;padding:14px;border:2px solid transparent;border-radius:18px;background:var(--ground2);color:var(--ink);font:inherit;cursor:pointer}
.the5 .q{font-family:var(--kai);font-size:calc(32px*var(--co))}.the5 small{color:var(--muted);font-weight:700}
.the5 .a{font-family:var(--kai);font-size:calc(26px*var(--co));color:var(--teal);line-height:1.45;overflow-wrap:anywhere}`;
document.head.append(css);
const lop=()=>String(store.get('dcd-ds')||'').split('\n').map(x=>x.trim()).filter(Boolean);
const chuaCo=t=>{$('bai').innerHTML='<p class="muted giua">'+t+'</p>'};
K.them([
{k:'vai',g:'sau',o:2,z:'角色扮演',t:'Đóng vai',m:'Ẩn lời một vai',ic:'bat-tay',c:'coral',nghe:true,ve(){const vai=K.vai,T=K.tam,D=K.dong;
  if(!vai.length){chuaCo('Bài này chưa ghi vai. Viết tên vai trước dấu hai chấm.');return}
  if(!vai.includes(T.vai))T.vai=vai[0];const M=T.hienVai||(T.hienVai=new Set());
  K.chon('Ẩn lời của',vai.map(v=>[v,v]),T.vai,v=>{T.vai=v;M.clear();K.ve()});K.gat('Pinyin gợi ý','py');K.gat('Bản dịch gợi ý','dich');K.chonGiong();
  $('bai').innerHTML=D.map((x,i)=>{const cua=x.v===T.vai,an=cua&&!M.has(i);return K.dongHtml(x,i,an?'<span class="an">…… (lượt của '+esc(x.v)+')</span>':esc(x.z),an||!cua?K.phu(x):'')}).join('');
  $('bai').onclick=e=>{const b=e.target.closest('.cau');if(!b)return;const i=+b.dataset.i;if(D[i].v===T.vai){M.has(i)?M.delete(i):M.add(i);K.ve()}else K.phat(D[i])};
  K.nutTao('gio-tay','Bốc người đóng vai',()=>{const ds=lop();if(ds.length<vai.length){toast('Dán danh sách lớp ở trang Quản lý lớp');return}const a=tron(ds);$('ten').textContent=vai.map((v,i)=>v+': '+a[i]).join('  ·  ')},'tl');
  K.nutTao('lai','Ẩn lại',()=>{M.clear();K.ve()})}},

{k:'nam',g:'sau',o:7,z:'五个问题',t:'Bảng 5 câu hỏi',m:'Ai, khi nào, ở đâu…',ic:'them-vuong',c:'sky',ve(){
  const Q=[['谁？','Shéi?','Ai?'],['什么时候？','Shénme shíhou?','Khi nào?'],['在哪儿？','Zài nǎr?','Ở đâu?'],['做什么？','Zuò shénme?','Làm gì?'],['为什么？','Wèi shénme?','Vì sao?']];
  const a=K.lay('nam',['小明和小芳','中午','图书馆、教学楼后面','借书，先去喝咖啡','图书馆两点才开门'],['','','','','']),T=K.tam,M=T.nam||(T.nam=new Set());
  const d=document.createElement('details');d.className='soan';d.open=!!(T.mo&&T.mo.nam);
  d.innerHTML='<summary>Soạn đáp án</summary><div class="luoi5">'+Q.map((q,i)=>'<label>'+q[0]+' '+q[2]+'<input type="text" lang="zh" data-i="'+i+'" value="'+esc(a[i]||'')+'"></label>').join('')+'</div>';
  d.ontoggle=()=>(T.mo||(T.mo={})).nam=d.open;d.onchange=e=>{const b=a.slice();b[+e.target.dataset.i]=e.target.value;K.du().nam=b;K.luu();K.ve()};$('cong').append(d);
  $('bai').innerHTML='<div class="the5">'+Q.map((q,i)=>'<button type="button" data-i="'+i+'"><span class="q" lang="zh">'+q[0]+'</span><small>'+q[1]+' · '+q[2]+'</small>'+(M.has(i)?'<span class="a" lang="zh">'+esc(a[i]||'(chưa ghi)')+'</span>':'')+'</button>').join('')+'</div>';
  $('bai').onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;const i=+b.dataset.i;if(!M.has(i))K.noi(Q[i][0]);M.has(i)?M.delete(i):M.add(i);K.ve()};
  K.nutTao('mat',M.size===5?'Giấu hết':'Hiện hết đáp án',()=>{M.size===5?M.clear():Q.forEach((_,i)=>M.add(i));K.ve()},'tl')}}
]);
})();
