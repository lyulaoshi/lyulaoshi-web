/* Bài đang ở chế độ được giao (?giao=…) thì không mở đáp án liền: phải làm trước, xem đáp án xong thì khoá câu trả lời (chấm một lần).
   Máy giáo viên (đã mở khoá bản đầy đủ, khoá 'll-khoa') được miễn. Cô yêu cầu 08/12/2026.
   build_site.py gắn vào bài khung slide của 汉语教程 và 发展汉语. Link ?nv= do nhiem-vu.js lo, cùng quy tắc. */
(function(){
const qs=new URLSearchParams(location.search);
if(!qs.get('giao')&&!qs.get('phan'))return;
if(['localStorage','sessionStorage'].some(n=>{try{return !!JSON.parse(window[n].getItem('ll-khoa')).k}catch(e){return false}}))return;
const HAN=/[㐀-鿿]/;
const KEY='giao-cham:'+location.pathname+':'+(qs.get('giao')||'')+':'+(qs.get('phan')||'');
let cham=new Set();try{cham=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){}
const st=document.createElement('style');
st.textContent='.ansrow{flex-wrap:wrap;align-items:center}.ansrow .ansbtn{flex:none}.pg-nhac{display:inline-block;flex:1 1 12em;min-width:0;text-align:right;margin:0 12px 6px;color:var(--coral,#E0525E);font:700 14px/1.5 var(--vi)}.pg-khoa{pointer-events:none}';
document.head.appendChild(st);
function nhac(b,loi){const cha=b.parentNode;let s=cha.querySelector(':scope > .pg-nhac');
  if(!s){s=document.createElement('span');s.className='pg-nhac';s.setAttribute('role','status');cha.insertBefore(s,b)}
  s.textContent=loi;clearTimeout(s._h);s._h=setTimeout(()=>s.remove(),5000)}
// nhóm câu của một nút đáp án: các khối liền trước có đáp án (đúng cách khung bài gắn nút)
function nhom(row){const ds=[];for(let p=row.previousElementSibling;p&&!p.matches('.ansrow,h2.t');p=p.previousElementSibling){
  if(p.matches('.tip,.pg-nhac'))continue;if(!p.matches('.ans,.ansblk,[data-ok]')&&!p.querySelector('.ans,.ansblk,[data-ok]'))break;ds.push(p)}return ds}
const tim=(ds,sel)=>ds.flatMap(x=>[...(x.matches(sel)?[x]:[]),...x.querySelectorAll(sel)]);
function conLai(ds){
  const o=tim(ds,'input.fill'),c=tim(ds,'.opts,.pos'),x=tim(ds,'.dzone.dz,.dzone.sbl'),
    k=tim(ds,'.dzone.dbk').length?tim(ds,'.dzone.dtray .dchip'):[];   // bài xếp nhóm: phải đưa hết thẻ khỏi khay
  if(!o.length&&!c.length&&!x.length&&!k.length)return null;
  return o.filter(f=>HAN.test(f.dataset.a||'')?!HAN.test(f.value):!f.value.trim()).length
    +c.filter(g=>!g.querySelector('.right,.wrong')).length+x.filter(z=>!z.querySelector('.dchip')).length+k.filter(w=>!w.classList.contains('used')).length}
const khoa=ds=>{tim(ds,'input.fill').forEach(f=>f.readOnly=true);tim(ds,'.dzone,.dtray').forEach(z=>z.classList.add('pg-khoa'))};
const hang=()=>[...document.querySelectorAll('.ansrow')];
// các nút lộ đáp án khác (nghe – viết từ, nghe – viết bài khoá): gõ chữ Hán rồi mới mở được
const KHAC=[['#dShow',b=>[b.closest('.dbox')&&b.closest('.dbox').querySelector('.dinp')]],
  ['.bks,.bkh1',b=>[b.closest('.bkr')&&b.closest('.bkr').querySelector('.bki')]],
  ['#bkShow',()=>[...document.querySelectorAll('.bki')]]];
const chan=(e,b,loi)=>{e.stopImmediatePropagation();e.preventDefault();nhac(b,loi)};
window.addEventListener('click',e=>{if(!e.target.closest)return;
  const b=e.target.closest('.ansbtn');
  if(b){const row=b.closest('.ansrow');if(!row)return;const i=hang().indexOf(row);if(cham.has(i))return;
    const ds=nhom(row),n=conLai(ds);
    if(n===null)return chan(e,b,'Bài đang được giao: đáp án phần này thầy cô sẽ chữa.');
    if(n)return chan(e,b,'Em làm đủ các câu rồi mới xem được đáp án (còn '+n+' chỗ).');
    cham.add(i);khoa(ds);try{localStorage.setItem(KEY,JSON.stringify([...cham]))}catch(x){}
    return}
  for(const [sel,o] of KHAC){const k=e.target.closest(sel);if(!k)continue;const ds=o(k).filter(Boolean);
    if(!ds.length||!ds.every(i=>HAN.test(i.value)))chan(e,k,'Em gõ chữ Hán trả lời trước rồi mới xem được đáp án.');return}
},true);
const moLai=()=>hang().forEach((r,i)=>{if(cham.has(i))khoa(nhom(r))});
if(document.readyState==='complete')setTimeout(moLai,300);else addEventListener('load',()=>setTimeout(moLai,300));
})();
