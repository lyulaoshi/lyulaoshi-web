// Con dấu trên vé Hôm nay + Sổ vé 票根本 (trang chủ): đóng dấu thì cuống vé hôm đó vào sổ, mỗi tháng một trang.
// Cần lich-hom-nay.js nạp trước (ve._to = tờ đang hiện, sự kiện 'lv-to', window.LV_LE). Lưu ở localStorage.llSoVe = {"2026-12-28":{c:[câu,pinyin,nghĩa],h:'元旦'}}.
// Giữa con dấu là một chữ trong câu của ngày (chuDau): RIENG = 'đoạn trong câu' + chữ cuối là chữ chọn tay; câu khác lấy chữ đầu tiên có trong UT.
// Không tính chuỗi ngày, ngày lỡ để ô trống.
(function(){
const ve=document.querySelector('.lichve');if(!ve||!window.LV_LE)return;
const KHOA='llSoVe',VI=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],WK='日一二三四五六';
const HIEM=['元旦','春节','中秋节','越南教师节'];   // vé hiếm: tên lễ trong bảng LE của lich-hom-nay.js
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic=n=>'<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=5ed4bfb2#'+n+'"></use></svg>';
const ma=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ngay=k=>{const p=k.split('-');return new Date(+p[0],p[1]-1,+p[2])};
const doc=()=>{if(window.LV_MAU)return window.LV_MAU;try{const o=JSON.parse(localStorage.getItem(KHOA));return o&&typeof o==='object'?o:{}}catch(e){return{}}};
const ghi=o=>{if(window.LV_MAU){window.LV_MAU=o;return true}try{localStorage.setItem(KHOA,JSON.stringify(o));return true}catch(e){return false}};
const tenHiem=d=>{const l=window.LV_LE(d).find(x=>HIEM.includes(x[0]));return l||null};
const UT='笑福梦爱诗歌茶花虹月星灯暖甜拥抱勇信仁义德礼善诚谢赞夸掌梅松晨春泉湖海云霞雨风山阳光晒画书舞影照糖汤菜饭粥餐瓜乐友朋亲家妈宝秘贵珍智慧思学知问听音说话讲写读记睡觉歇休息静慢稳早跑走行路步旅地远飞跃强力努坚恒专细耐认真志奇趣玩妙想念忆喜美香漂精神魅活热温柔软帮助援养恩和谐让公直容宽原自由新鲜变换始发芽成功赢胜棒酷帅亮帽衣穿平安康顺财金富钱运吉万事好开心值准备标目计划整清洁净放松轻深呼吸相处特与众才年时日明等待到做天今人小大一';
const RIENG='好心情会传染好|难过就哭一会儿过|认输一次认|今天扔掉一样今|旧事就让它让|用旧东西新|不用全背在身上用|少一点儿担心开|少挑一点儿毛病今|抄一句喜欢喜|生气的时候先|热水澡能洗热|今天去一个没去过今|失败了也没关系来|先数到十先|做到八分到|点子特别多特|万事开头难开|记得还有我们记|聚沙成塔成|做最好的自己好|你的大方喜|照顾自己的身体照|照张相精|列一个清单心|你的靠谱靠|别把自己逼自|今天跟长辈今|周末的计划想|一点点靠近想|与众不同才|知其不可知|抬头看看天空天|体会别人心|父母之年喜|父母唯其父|把今天过好好|过犹不及及|吵不起来家|跟所有人一样你|己所不欲人|求诸己君|必先利其器善|君子不器君|要和昨天的自己和|不怨天天|万事如意如|过而不改改|冰冻三尺日|马上做完今|再开始下一件始|不用太完美美|不舍昼夜昼|夜深了想|人无远虑远|慎言其余言|存一点儿钱乐|今天给自己买好|第一个举手今|别忘了照顾照|考试没问题步|跌倒了笑|换个角度世|选让你开心心|伸个懒腰忙|今天给朋友打个电话友|给爸爸妈妈妈|有些事，放一放好|别把所有事都放心|你做事让人很放心心|失败是成功功|把一件小事好|先吃饱吃|写下三件开|抬头挺胸狮|先喝口水水|给花浇点儿水花|今天看一部好|今天夸自己三句夸|今天少看手机今|先写下来写|今天写几句心|脚踏实地，前途实|眼睛会更亮亮|前人栽树凉|擦擦眼镜清|故事思|答应别人人|先喝杯热的热|自由很好，也别由|今天做一道菜|今天也要加油加|少一点儿比较赏|第一个举手举|少看手机看|你就是主角角|不怨天人|用不着的东西扔|天道酬勤勤|跟长辈聊辈|抬头看看天空空|比你想象的更棒棒|想到就去做做|开始不晚始|夜深了夜|周末的计划计|一点点靠近近|独处独|想哭就哭眼|是个好日子好|吃点儿好吃的吃|天气好，心情天|会好起来的好|明天会更好明|一个人也可以好|把今天过好过|吃好喝好吃|差不多也挺好好|好心情会传染染|跌倒了站|多喝水水|以直报怨直|人不知而不愠君|莫愁前路路|不患人之不己知知|想念一个人念|父母之年父|不知道选哪个选|知其不可为|用中文说说你最爱菜|认真生活活|说真话真|温柔地拒绝柔|但愿人长久久|坦荡荡坦|己所不欲己|求诸己己|跟所有人一样你|前人栽树树|不是一个人你|别人的难过背|白羊座今天很有活力动|用在喜欢的事上力|专注的你专|抬头挺胸挺|劳逸结合逸|每一步都算数步|少一点儿担心少|不开心也是一天开|开卷有益卷|别人的开心果果|敏于行敏|三人行师|其身正正|先行其言言|帮到刚刚好帮|轻装前行轻|心软的人，也很勇敢软|真痛快快|放一放就好了放|愿你今天遇见好事遇|拖了很久的事完|别忘了哦答|别把所有事放|小事快点儿快|做一件从来做|欲速则不达达|过而不改改|后生可畏生|逝者如斯夫夜|熟能生巧巧|你的存在就很重要在|忙里偷闲闲|苦尽甘来甘|不迁怒过|冲动之前水|多闻阙疑慎|唯其疾之忧父|泰而不骄泰|过犹不及过|文质彬彬文|周而不比周|内省不疚省|三十而立立|君子不器器|毋意我|有朋自远方来朋|存一点儿钱存|听一段轻音乐静|有意思的小故事故|有意思的中文词词|奇思妙想奇|晒晒太阳晒|成人之美成|完美也很美美|完美，开心完|美好的事情美|万事开头难头|岁寒松|玩一个汉字字|送给明天的礼物礼|做自己就好做|对自己好一点儿好|顺其自然顺|给自己买点儿买|做最好的自己最|别忘了对自己好对|小目标标|放个小假假|多一点儿自由由|已经很新鲜鲜|工欲善其事器|和昨天的自己比|兄弟姐妹聊|很重要，你的感受谐|盖好被子梦|做一顿大餐餐|看看风景景|长风破浪浪|风会为你让路跑|给花浇点儿水水|书店或者花店逛|人无远虑虑|不远游游|厚而薄责厚|永远新鲜鲜|远比自己想象强|眼前也不差远|未来很远来|吾日三省省|冰冻三尺冰|分耕耘耕|哭一会儿哭|再来一次再|骑上车骑|眼前的苟且诗|自己开心的小事开|直爽爽|做事让人很放心放|窗户打开窗|感到舒服舒|旧事就让它旧|做最好最|电话吧电|先吃饱再说饱|喜欢就说出来说|大声说中文，你声|说话之前想|我真棒棒|适合大声说中文声|有心事就说心|不说话力|说走就走旅|今天动手吧动|有耐心，大家耐|靠得住靠|大胆说出胆|早点儿回家回|视频电话家|把好心情分享享|大家都看得见真|找家咖啡馆闲|吵不起来在|换一条路路|想法太多时写|三件开心的事三|冬天来了冬|还有我们们|别人的小事记|伸个懒腰腰|喜欢的事，就多喜|一起分享享|最喜欢的衣服衣|你的大方方|喜欢的杯子杯|一寸光阴金|烦恼全跑光跑|日久见人心久|列一个清单单|桌面整洁洁|擦擦眼镜镜|体会别人会|三军可夺帅志|水滴石穿水|翻翻老照片照|涌泉相报恩|老照片照|积少成多多|愿所有的等待待|没去过的地方去|前途无量途|像火一样火|洗掉一天的累洗|喝杯热的杯|目标定好标|一切都在掌握吸|打个招呼招|小不忍忍|先数到十数|做到八分八|听别人说完听|安静一会儿静|很好听柔|输了也很帅赢|照顾自己的身体身|照顾好自己顾|照张相相|好看的照片拍|重让人安心安|听一首新歌新|你认定的事定|认输一次输|新水果果|样子最迷人迷|奖励一下奖|样子，有人认|换个角度角|床换一套净|宝藏奇|冷静是好事静|问自己想要什么问|总能看到深处深|考试没问题考|点子特别多点|当仁，不让师|从现在开始始|再开始下一件完|被需要觉|抱抱自己抱|尝试点儿尝|正的强大强|变了也没关系变|穿得漂漂亮亮漂|过得漂亮亮|一句好话话|几句心里话写|抄一句抄|道不同道|原谅别人谅|好消息好|先别回消息气|忘了回个消息回|早点儿下班早|靠谱本|累了不是不行歇|与众不同众|与生俱来漫|新玩意儿旧|窗户窗|处女座，今天少挑少|别想太多，先睡|什么都会好睡|闹钟晨'.split('|').map(x=>[x.slice(0,-1),x.slice(-1)]);
const chuDau=s=>{const r=RIENG.find(x=>s.includes(x[0])&&s.includes(x[1]));return r?r[1]:[...UT].find(k=>s.includes(k))||(s.match(/[\u4e00-\u9fff]/)||['好'])[0]};
window.LV_CHU=chuDau;
// dấu kỷ niệm kiểu nhà ga: vòng tròn, 吕老师汉语盒 ở trên, LYULAOSHI.COM ở dưới (phông --hz như logo), một chữ ở giữa; nghiêng và lấm mực hơi khác nhau theo ngày
let so=0;
function hinhDau(d,chu,le){
  const i='svd'+(++so),n=d.getDate(),r=-5-(n*7%9),x=52+(n*13%60),y=50+(n*29%64);
  return '<svg class="sv-dk'+(le?' le':'')+'" viewBox="0 0 164 164" aria-hidden="true" lang="zh"><defs><path id="'+i+'a" d="M30 82A52 52 0 0 1 134 82"/><path id="'+i+'b" d="M15 82A67 67 0 0 0 149 82"/><mask id="'+i+'m"><rect width="164" height="164" fill="#fff"/><g fill="#000"><circle cx="'+x+'" cy="'+y+'" r="1.7"/><circle cx="'+(164-x)+'" cy="'+(y+9)+'" r="1.2"/><circle cx="'+y+'" cy="'+(164-x)+'" r="1.4"/><circle cx="'+(20+n)+'" cy="'+(36+n)+'" r="1.8"/></g></mask></defs>'+
    '<g transform="rotate('+r+' 82 82)" mask="url(#'+i+'m)"><g class="v"><circle cx="82" cy="82" r="77" stroke-width="4"/><circle class="t" cx="82" cy="82" r="43" stroke-width="2"/></g>'+
    '<g class="q"><text font-size="25" letter-spacing="1.5"><textPath href="#'+i+'a" startOffset="50%" text-anchor="middle">吕老师汉语盒</textPath></text><text class="w" font-size="17" letter-spacing="1"><textPath href="#'+i+'b" startOffset="50%" text-anchor="middle">LYULAOSHI.COM</textPath></text></g>'+
    '<text class="c" x="82" y="102" font-size="56" text-anchor="middle">'+esc(chu)+'</text></g></svg>';
}
// con dấu cán gỗ nhìn từ trên xuống: đế che kín dấu mực, tâm mặt dấu ở (65,96)
const TAY='<svg viewBox="0 0 130 156"><defs><radialGradient id="svt1" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#EDBE8C"/><stop offset=".45" stop-color="#C0813F"/><stop offset="1" stop-color="#7C4A22"/></radialGradient><linearGradient id="svt2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C98F58"/><stop offset="1" stop-color="#8F5A2F"/></linearGradient><linearGradient id="svt3" x1="0" x2="1"><stop offset="0" stop-color="#D59A60"/><stop offset=".5" stop-color="#A8693A"/><stop offset="1" stop-color="#70421F"/></linearGradient></defs>'+
  '<ellipse cx="65" cy="96" rx="61" ry="58" fill="#8E1F2B"/><ellipse cx="65" cy="92" rx="61" ry="58" fill="#B8323E"/><ellipse cx="65" cy="88" rx="60" ry="57" fill="#5F371A"/><ellipse cx="65" cy="78" rx="60" ry="57" fill="url(#svt2)"/><ellipse cx="65" cy="78" rx="50" ry="47" fill="none" stroke="#7C4A22" stroke-opacity=".45" stroke-width="2"/>'+
  '<ellipse cx="74" cy="88" rx="30" ry="25" fill="#3A1F0C" opacity=".28"/><ellipse cx="65" cy="78" rx="24" ry="20" fill="#D9A84E"/><ellipse cx="65" cy="76" rx="21" ry="17" fill="#A87524"/><path d="M47 76C50 64 49 54 46 44H84C81 54 80 64 83 76A18 13 0 0 1 47 76Z" fill="url(#svt3)"/><circle cx="65" cy="37" r="31" fill="url(#svt1)"/><ellipse cx="53" cy="24" rx="10" ry="6" fill="#fff" opacity=".38" transform="rotate(-32 53 24)"/></svg>';
const tinh=matchMedia('(prefers-reduced-motion:reduce)');

// hàng nút dưới vé: Sổ vé (khung dùng chung kiểu .ldk trong lich-dang-ky.css)
const hang=document.createElement('div');hang.className='lv-duoi';
const nutSo=document.createElement('button');nutSo.type='button';nutSo.className='ldk-nut sv-nut';nutSo.setAttribute('aria-haspopup','dialog');
nutSo.innerHTML=ic('sotay')+'<span>Sổ vé</span><b class="sv-dem"></b>';
ve.after(hang);hang.append(nutSo);
const bao=document.createElement('p');bao.className='sv-bao';bao.setAttribute('aria-live','polite');hang.after(bao);
const dem=()=>{const n=Object.keys(doc()).length;nutSo.querySelector('.sv-dem').textContent=n||'';nutSo.setAttribute('aria-label','Mở Sổ vé, đang có '+n+' cuống')};

// con dấu
function veDau(){
  const t=ve._to;if(!t)return;
  // chữ của câu in chìm trên cuống
  const cg=ve.querySelector('.cuong:not(.xe-lop *)');
  if(cg){let n=cg.querySelector('.nen');if(!n){n=document.createElement('i');n.className='nen';n.lang='zh';n.setAttribute('aria-hidden','true');cg.appendChild(n)}n.textContent=chuDau(t.cau[0])}
  if(t.lech)return;
  const cho=ve.querySelector('.than:not(.xe-lop *) .tdg');if(!cho)return;
  const co=!!doc()[ma(t.d)],h=tenHiem(t.d),b=document.createElement('button');
  b.type='button';b.className='con-dau'+(co?' roi-dau':'')+(h?' hiem':'');
  b.innerHTML='<span class="an">'+hinhDau(t.d,chuDau(t.cau[0]),h&&h[0])+'</span><small>'+(co?'Xem sổ':'Đóng dấu')+'</small>';
  b.setAttribute('aria-label',co?'Đã đóng dấu, mở Sổ vé':'Đóng dấu, cất cuống vé hôm nay vào Sổ vé');
  b.addEventListener('click',()=>{if(doc()[ma(t.d)]){mo(t.d);return}dong(t)});
  const cu=ve.querySelector('.than:not(.xe-lop *) .con-dau');if(cu)cu.remove();
  cho.appendChild(b);return b;
}
function dong(t){
  const o=Object.assign({},doc()),h=tenHiem(t.d);
  o[ma(t.d)]=h?{c:t.cau,h:h[0]}:{c:t.cau};
  if(!ghi(o)){bao.textContent='Máy này không cho lưu nên chưa cất được cuống vé.';return}
  const b=veDau();if(b)b.focus({preventScroll:true});
  bao.textContent=(h?'Vé hiếm! ':'')+'Đã cất cuống '+t.d.getDate()+'/'+(t.d.getMonth()+1)+' vào Sổ vé.';
  if(tinh.matches||!b||!b.animate){dem();return}
  // con dấu: đưa tới, ngắm, đập xuống, ấn nghiêng qua lại, nhấc lên. Bóng đổ chụm lại khi gần giấy. Dấu mực nằm sẵn dưới đế lúc ấn, nhấc lên mới lộ ra
  const an=b.querySelector('.an'),k=an.getBoundingClientRect(),w=k.width*1.07,LAU=1500,san=document.createElement('div');
  san.className='sv-san';san.setAttribute('aria-hidden','true');san.innerHTML='<i class="sv-bong"></i><span class="sv-tay">'+TAY+'</span>';
  san.style.top=k.top+k.height/2+scrollY+'px';
  const bong=san.firstChild,tay=san.lastChild,x0=k.left+k.width/2;
  tay.style.cssText='width:'+w+'px;left:'+(x0-w/2)+'px;top:'+(-w*96/130)+'px';
  bong.style.cssText='width:'+k.width+'px;height:'+k.width*.95+'px;left:'+(x0-k.width/2)+'px;top:'+(-k.width*.475)+'px';
  document.body.appendChild(san);
  const cat=()=>san.remove(),roi='cubic-bezier(.7,0,1,.55)',nhac='cubic-bezier(.3,0,.5,1)';
  tay.animate([
    {offset:0,transform:'translate(56px,-104px) scale(1.5) rotate(13deg)',opacity:0,easing:'ease-out'},
    {offset:.1,transform:'translate(40px,-88px) scale(1.45) rotate(10deg)',opacity:1,easing:'ease-in-out'},
    {offset:.3,transform:'translate(2px,-62px) scale(1.34) rotate(1deg)',opacity:1,easing:roi},
    {offset:.4,transform:'none',opacity:1,easing:'ease-out'},
    {offset:.44,transform:'scale(.955)',opacity:1,easing:'ease-in-out'},
    {offset:.52,transform:'scale(.96) rotate(-2.5deg)',opacity:1,easing:'ease-in-out'},
    {offset:.6,transform:'scale(.96) rotate(2deg)',opacity:1,easing:'ease-in-out'},
    {offset:.66,transform:'none',opacity:1,easing:nhac},
    {offset:.86,transform:'translate(16px,-74px) scale(1.38) rotate(6deg)',opacity:1,easing:'ease-in'},
    {offset:1,transform:'translate(52px,-108px) scale(1.5) rotate(13deg)',opacity:0}],{duration:LAU,fill:'both'}).onfinish=cat;
  bong.animate([
    {offset:0,transform:'translate(64px,40px) scale(1.3)',opacity:0,filter:'blur(16px)'},
    {offset:.1,transform:'translate(56px,36px) scale(1.25)',opacity:.16,filter:'blur(14px)',easing:'ease-in-out'},
    {offset:.3,transform:'translate(24px,30px) scale(1.12)',opacity:.24,filter:'blur(11px)',easing:roi},
    {offset:.4,transform:'translate(3px,5px) scale(1.03)',opacity:.55,filter:'blur(3px)'},
    {offset:.66,transform:'translate(3px,5px) scale(1.03)',opacity:.55,filter:'blur(3px)',easing:nhac},
    {offset:.86,transform:'translate(34px,34px) scale(1.18)',opacity:.18,filter:'blur(13px)'},
    {offset:1,transform:'translate(64px,42px) scale(1.3)',opacity:0,filter:'blur(16px)'}],{duration:LAU,fill:'both'});
  setTimeout(cat,LAU+1200);
  // mực còn ướt thì đậm, khô dần
  an.animate([{offset:0,opacity:0},{offset:.44,opacity:0},{offset:.45,opacity:1,filter:'brightness(.72) saturate(1.25)'},{offset:.8,opacity:1,filter:'brightness(.72) saturate(1.25)'},{offset:1,opacity:1,filter:'none'}],{duration:LAU+500});
  // tấm vé lún phía con dấu rồi bật lại
  ve.animate([{transform:'none'},{transform:'translateY(4px) rotate(.35deg)',offset:.18},{transform:'translateY(2px) rotate(.2deg)',offset:.8},{transform:'none'}],{duration:LAU*.32,delay:LAU*.39,easing:'ease-out'});
  setTimeout(()=>{try{navigator.vibrate&&navigator.vibrate(22)}catch(e){}},LAU*.4);
  // cuống nhỏ bay xuống nút Sổ vé
  const a=ve.querySelector('.cuong').getBoundingClientRect(),z=nutSo.getBoundingClientRect(),m=document.createElement('span');
  m.className='sv-bay';m.dataset.thu=t.d.getDay();if(h)m.dataset.hiem='';m.textContent=t.d.getDate();m.setAttribute('aria-hidden','true');
  m.style.left=a.left+a.width/2-23+'px';m.style.top=a.top+a.height/2-28+'px';document.body.appendChild(m);
  const dx=z.left+z.width/2-(a.left+a.width/2),dy=z.top+z.height/2-(a.top+a.height/2);
  const xong=()=>{if(!m.isConnected)return;m.remove();dem();nutSo.animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:220})};
  m.animate([{transform:'scale(.6)',opacity:0},{transform:'translate(0,-14px) scale(1.15)',opacity:1,offset:.3},{transform:'translate('+dx+'px,'+dy+'px) scale(.35)',opacity:.6}],{duration:760,delay:1450,easing:'ease-in-out',fill:'both'}).onfinish=xong;
  setTimeout(xong,3000);
}

// sổ vé
let hop,xem,chon;
const homNay=()=>ve._to?(ve._to.lech?new Date(ve._to.d.getFullYear(),ve._to.d.getMonth(),ve._to.d.getDate()-1):ve._to.d):new Date();
function sapToi(ten){const n=homNay();for(let i=0;i<=400;i++){const d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+i);const l=window.LV_LE(d).find(x=>x[0]===ten);if(l)return[d,l]}return null}
function chiTiet(k){
  const x=doc()[k],d=ngay(k),e=hop.querySelector('.sv-ct');
  if(!x){e.innerHTML='<p class="sv-trong">'+(Object.keys(doc()).length?'Bấm một cuống để xem lại câu hôm đó.':'Bấm con dấu trên vé để cất cuống đầu tiên.')+'</p>';return}
  e.innerHTML='<div class="sv-the" data-thu="'+d.getDay()+'"'+(x.h?' data-hiem':'')+'><div class="sv-c"><b>'+d.getDate()+'</b><span lang="zh">星期'+WK[d.getDay()]+'</span></div><div class="sv-t"><p class="z" lang="zh">'+esc(x.c[0])+'</p><p class="p">'+esc(x.c[1])+'</p><p>'+esc(x.c[2])+'</p><small>'+(x.h?'<b lang="zh">'+esc(x.h)+'</b> · ':'')+VI[d.getDay()]+', '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()+'</small></div><div class="sv-d">'+hinhDau(d,chuDau(x.c[0]),x.h)+'</div></div>';
}
function ve1(){
  const o=doc(),n=homNay(),y=xem.getFullYear(),m=xem.getMonth(),so=new Date(y,m+1,0).getDate(),lui=(new Date(y,m,1).getDay()+6)%7;
  const dau=Object.keys(o).sort()[0],d0=dau?ngay(dau):n;let co=0,h='';
  for(let i=1;i<=so;i++){
    const d=new Date(y,m,i),k=ma(d),x=o[k],st=i===1?' style="grid-column-start:'+(lui+1)+'"':'';
    if(x){co++;h+='<button type="button" class="sv-o" data-k="'+k+'" data-thu="'+d.getDay()+'"'+(x.h?' data-hiem':'')+st+' aria-pressed="'+(k===chon)+'" aria-label="Cuống '+i+'/'+(m+1)+(x.h?', vé hiếm':'')+'"><b lang="zh">'+esc(chuDau(x.c[0]))+'</b><small>'+i+'</small></button>'}
    else h+='<span class="sv-o'+(k===ma(n)?' nay':'')+'"'+st+(k===ma(n)?' title="Hôm nay, chưa đóng dấu"':'')+'>'+i+'</span>';
  }
  hop.querySelector('.sv-thang').innerHTML='<b lang="zh">'+y+'年'+(m+1)+'月</b><span>'+(co?co+' cuống':'Chưa có cuống')+'</span>';
  hop.querySelector('.sv-luoi').innerHTML='一二三四五六日'.split('').map(c=>'<i lang="zh" aria-hidden="true">'+c+'</i>').join('')+h;
  hop.querySelector('[data-di="-1"]').disabled=y*12+m<=d0.getFullYear()*12+d0.getMonth();
  hop.querySelector('[data-di="1"]').disabled=y*12+m>=n.getFullYear()*12+n.getMonth();
  chiTiet(chon&&o[chon]&&ngay(chon).getMonth()===m&&ngay(chon).getFullYear()===y?chon:'');
}
function veHiem(){
  const o=doc();
  hop.querySelector('.sv-hiem').innerHTML=HIEM.map(t=>{
    const co=Object.keys(o).filter(k=>o[k].h===t).sort().pop(),s=sapToi(t),vi=s?s[1][1]:'',d=co?ngay(co):s&&s[0];
    const ruot='<b lang="zh">'+t.replace('越南','')+'</b><span>'+vi+'</span><small>'+(co?'Đã có · ':'')+(d?d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear():'')+'</small>';
    return co?'<button type="button" class="co" data-k="'+co+'">'+ruot+'</button>':'<div>'+ruot+'</div>'}).join('');
}
function mo(d){
  if(!hop){
    hop=document.createElement('dialog');hop.className='ldk sove';hop.setAttribute('aria-labelledby','sv-ten');
    hop.innerHTML='<div class="ldk-dau"><h3 id="sv-ten">Sổ vé <span lang="zh">票根本</span></h3><button type="button" class="ldk-dong" aria-label="Đóng">'+ic('sai')+'</button></div>'+
      '<div class="sv-dau"><button type="button" data-di="-1" aria-label="Tháng trước">'+ic('truoc')+'</button><div class="sv-thang" aria-live="polite"></div><button type="button" data-di="1" aria-label="Tháng sau">'+ic('sau')+'</button></div>'+
      '<div class="sv-luoi"></div><div class="sv-ct" aria-live="polite"></div><h4>Vé hiếm <span>chỉ đóng dấu được đúng ngày lễ</span></h4><div class="sv-hiem"></div><p class="sv-luu">Sổ lưu trong máy này.</p>';
    document.body.appendChild(hop);
    hop.querySelector('.ldk-dong').addEventListener('click',()=>hop.close());
    hop.addEventListener('click',e=>{
      if(e.target===hop)return hop.close();
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.di){xem=new Date(xem.getFullYear(),xem.getMonth()+ +b.dataset.di,1);chon='';ve1()}
      else if(b.dataset.k){chon=b.dataset.k;const x=ngay(chon);xem=new Date(x.getFullYear(),x.getMonth(),1);ve1();const f=hop.querySelector('.sv-o[data-k="'+chon+'"]');if(f)f.focus()}
    });
  }
  const o=doc(),n=homNay();chon=o[ma(d||n)]?ma(d||n):'';xem=new Date(n.getFullYear(),n.getMonth(),1);ve1();veHiem();hop.showModal();hop.scrollTop=0;
}
nutSo.addEventListener('click',()=>mo());
ve.addEventListener('lv-to',veDau);veDau();dem();
})();
