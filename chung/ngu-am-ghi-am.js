/* Hộp Ngữ âm (14/12/2026): đọc theo mẫu – ghi âm – đối chiếu – gửi clip so sánh cho giảng viên.
   Phần 1–4: thêm một bài vào mục Bài tập. Phần 5 (luyen.js) dùng chung khung gửi qua NA_CLIP.khung().
   Ghi âm chỉ nằm trên máy người học cho tới khi tự bấm gửi. Clip = tiếng mẫu + giọng người học, từng từ một, gộp thành một tệp WAV. */
(function(){
  var HZ=16000;
  function ic(t){return '<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=0292ee5e#'+t+'"></use></svg>'}
  function el(t,c,chu){var e=document.createElement(t);if(c)e.className=c;if(chu!=null)e.textContent=chu;return e}
  function nut(icon,chu,lam,cls){var b=el('button','na-ga-nut'+(cls?' '+cls:''));b.type='button';b.innerHTML=ic(icon)+'<span></span>';b.lastChild.textContent=chu;b.title=chu;if(lam)b.addEventListener('click',lam);return b}
  function doi(b,icon,chu){b.innerHTML=ic(icon)+'<span></span>';b.lastChild.textContent=chu;b.title=chu}
  var st=document.createElement('style');
  st.textContent='.na-ga-ds{display:grid;gap:10px;margin:12px 0}'
    +'.na-ga-hang{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,currentColor 5%,transparent)}'
    +'.na-ga-chu{display:flex;align-items:baseline;gap:10px;flex:1 1 200px;min-width:0}.na-ga-chu b{font:700 30px/1.3 "KhViet","STKaiti","KaiTi",serif}.na-ga-chu span{font-family:PinyinViet,system-ui,sans-serif;font-size:21px}'
    +'.na-ga-ten{margin:18px 0 0;font-size:17px}'
    +'.na-ga-ds.roi{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}'
    +'.na-ga-hang.o{flex-direction:column;flex-wrap:nowrap;justify-content:flex-start;gap:8px;padding:12px 8px}.na-ga-hang.o .na-ga-chu{flex:none}.na-ga-chu span.am{font-size:34px;font-weight:700;line-height:1.3}'
    +'.na-ga-hang.o .na-ga-nuts{display:grid;grid-template-columns:repeat(3,44px);gap:6px;width:auto}.na-ga-hang.o .na-ga-nut{padding:0;width:44px}.na-ga-hang.o .na-ga-nut span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}'
    +'.na-ga-nuts{display:flex;flex-wrap:wrap;gap:8px}'
    +'.na-ga-nut{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid color-mix(in srgb,currentColor 18%,transparent);background:transparent;color:inherit;font:700 15px/1.2 inherit;font-family:inherit;cursor:pointer}'
    +'.na-ga-nut .lli{width:18px;height:18px;flex:none}.na-ga-nut:disabled{opacity:.4;cursor:default}'
    +'.na-ga-nut.ghi{border-color:#E0545F;color:#E0545F}.na-ga-nut.ghi.dang{background:#E0545F;color:#fff}.na-ga-nut.chinh{background:#3B87D6;border-color:#3B87D6;color:#fff}'
    +'.na-ga-gui{margin-top:16px;padding:14px;border-radius:16px;border:2px dashed color-mix(in srgb,#3B87D6 55%,transparent)}'
    +'.na-ga-gui h4{margin:0 0 6px;font-size:18px}.na-ga-gui p{margin:6px 0;font-size:14.5px;line-height:1.55}'
    +'.na-ga-gui input{width:100%;max-width:360px;min-height:44px;padding:8px 12px;margin:4px 0 10px;border-radius:12px;border:2px solid color-mix(in srgb,currentColor 18%,transparent);background:transparent;color:inherit;font:inherit;font-size:16px;display:block}'
    +'.na-ga-gui audio{display:block;width:100%;margin:10px 0}'
    +'@media (max-width:560px){.na-ga-nuts{width:100%;display:grid;grid-template-columns:repeat(3,1fr)}.na-ga-nuts .na-ga-nut{flex-direction:column;padding:8px 4px;font-size:13px}.na-ga-hang.o .na-ga-nuts{grid-template-columns:repeat(3,44px)}.na-ga-hang.o .na-ga-nut{padding:0}}';
  document.head.appendChild(st);

  /* ---------- gộp clip ---------- */
  var AC=window.AudioContext||window.webkitAudioContext,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  function giai(ac,buf){return new Promise(function(ok,loi){ac.decodeAudioData(buf,ok,loi)})}
  async function mau16(ac,buf,tu,den){
    var b=await giai(ac,buf),a=Math.max(0,tu||0),z=Math.min(b.duration,den||b.duration),n=Math.max(1,Math.ceil((z-a)*HZ));
    var o=new OAC(1,n,HZ),s=o.createBufferSource();s.buffer=b;s.connect(o.destination);s.start(0,a,z-a);
    return (await o.startRendering()).getChannelData(0);
  }
  function toLen(x){var m=0,i;for(i=0;i<x.length;i++)m=Math.max(m,Math.abs(x[i]));   // giọng ghi nhỏ thì nâng cho bằng tiếng mẫu
    var k=m>0.01?Math.min(6,0.9/m):1,y=new Float32Array(x.length);for(i=0;i<x.length;i++)y[i]=x[i]*k;return y}
  function wav(khuc){
    var n=khuc.reduce(function(t,k){return t+k.length},0),buf=new ArrayBuffer(44+n*2),w=new DataView(buf),p=44;
    function viet(o,s){for(var i=0;i<s.length;i++)w.setUint8(o+i,s.charCodeAt(i))}
    viet(0,'RIFF');w.setUint32(4,36+n*2,true);viet(8,'WAVEfmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);
    w.setUint32(24,HZ,true);w.setUint32(28,HZ*2,true);w.setUint16(32,2,true);w.setUint16(34,16,true);viet(36,'data');w.setUint32(40,n*2,true);
    khuc.forEach(function(k){for(var i=0;i<k.length;i++,p+=2)w.setInt16(p,Math.max(-1,Math.min(1,k[i]))*32767,true)});
    return buf;
  }
  function tenTep(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')}

  /* khung gửi: layDs() trả về [{mau:{f,tu,den}, blob}] theo thứ tự bài */
  function khung(noi,tenBai,ma,layDs){
    var k=el('div','na-ga-gui'),url=null,tep=null;
    k.appendChild(el('h4',null,'Gửi clip so sánh cho giảng viên'));
    k.appendChild(el('p',null,'Máy ghép tiếng mẫu và giọng của bạn, lần lượt từng mục, thành một tệp âm thanh. Bạn nghe lại rồi gửi qua Zalo. Tải lại trang là mất bản ghi.'));
    var lb=el('label',null,'Họ và tên'),o=el('input');o.type='text';o.maxLength=40;o.autocomplete='name';lb.appendChild(o);k.appendChild(lb);
    try{o.value=localStorage.getItem('na-ga-ten')||''}catch(e){}
    var bao=el('p');bao.setAttribute('role','status');
    var ra=el('div'),nghe=el('audio'),hang=el('div','na-ga-nuts');nghe.controls=true;ra.hidden=true;
    function tai(){var a=el('a');a.href=url;a.download=tep.name;document.body.appendChild(a);a.click();a.remove();bao.textContent='Đã tải tệp "'+tep.name+'". Mở Zalo và gửi tệp này cho giảng viên.'}
    var tao=nut('nhac','Tạo clip so sánh',async function(){
      var ds=layDs(),co=ds.filter(function(x){return x.blob}),ten=o.value.trim();
      if(!co.length){bao.textContent='Bạn chưa ghi âm mục nào.';return}
      if(!ten){bao.textContent='Bạn gõ họ tên trước nhé.';o.focus();return}
      try{localStorage.setItem('na-ga-ten',ten)}catch(e){}
      tao.disabled=true;ra.hidden=true;bao.textContent='Đang ghép clip…';
      var ac=null;
      try{
        ac=new AC();var khuc=[],nghi=new Float32Array(HZ*0.4|0),cach=new Float32Array(HZ);
        for(var i=0;i<co.length;i++){var m=co[i].mau,r=await fetch(m.url||'/chung/am-na/'+m.f);if(!r.ok)throw 0;
          khuc.push(await mau16(ac,await r.arrayBuffer(),m.tu,m.den),nghi,toLen(await mau16(ac,await co[i].blob.arrayBuffer())),cach)}
        tep=new File([wav(khuc)],ma+'_'+tenTep(ten)+'.wav',{type:'audio/wav'});
        if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(tep);nghe.src=url;ra.hidden=false;
        bao.textContent='Đã ghép '+co.length+'/'+ds.length+' mục. Bạn nghe thử rồi bấm gửi.';
      }catch(e){bao.textContent='Chưa ghép được clip. Bạn thử lại bằng Safari hoặc Chrome nhé.'}
      finally{if(ac)ac.close();tao.disabled=false}
    },'chinh');
    hang.appendChild(nut('gui','Gửi cho giảng viên',function(){
      var goi={files:[tep],title:tep.name,text:o.value.trim()+' nộp: '+tenBai};
      if(navigator.canShare&&navigator.canShare({files:[tep]})&&navigator.share)navigator.share(goi).then(function(){bao.textContent='Đã chuyển tệp đi. Bạn kiểm tra trong Zalo xem giảng viên nhận được chưa nhé.'}).catch(function(e){if(e&&e.name!=='AbortError')tai()});
      else tai();
    },'chinh'));
    hang.appendChild(nut('tai-ve','Tải tệp về',tai));
    ra.appendChild(nghe);ra.appendChild(hang);
    k.appendChild(tao);k.appendChild(bao);k.appendChild(ra);noi.appendChild(k);
    return k;
  }
  window.NA_CLIP={khung:khung};

  /* ---------- Phần 1–4: bài đọc – ghi âm – đối chiếu ---------- */
  var TU={
    1:'爸爸 bàba|妈妈 māma|弟弟 dìdi|妹妹 mèimei|努力 nǔlì|你来 nǐ lái|八 bā|马 mǎ|白 bái|女 nǚ',
    2:'哥哥 gēge|可能 kěnéng|很高 hěn gāo|很忙 hěn máng|很难 hěn nán|很冷 hěn lěng|南方 nánfāng|米饭 mǐfàn|汉语 hànyǔ|办公 bàngōng',
    3:'今天 jīntiān|明天 míngtiān|北京 Běijīng|学校 xuéxiào|银行 yínháng|谢谢 xièxie|需要 xūyào|举行 jǔxíng|新鲜 xīnxiān|见面 jiànmiàn',
    4:'老师 lǎoshī|知道 zhīdào|长城 Chángchéng|中文 Zhōngwén|车站 chēzhàn|春天 chūntiān|昨天 zuótiān|作业 zuòyè|四十 sìshí|十四 shísì'};
  /* thanh mẫu, vận mẫu rời: [thanh mẫu, vận mẫu], mỗi mục {chu, url video} */
  var TENAM={yu:'ü',ue:'üe',iou:'iu',uei:'ui',uen:'un'},DAU=/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])$/;
  function amRoi(N){
    var ra=[[],[]];
    function them(k,u){if(!u)return;var la=DAU.test(k)?0:1,chu=TENAM[k]||(N===3&&k==='uan'?'üan':N===3&&k==='un'?'ün':k);ra[la].push({chu:chu,url:u})}
    function bang(m){Object.keys(m).forEach(function(k){var v=m[k];them(k,typeof v==='string'?v:v.mp4||v.src)})}
    try{
      if(N===1){bang(VIDEO_MAP);bang(VOWEL_VIDEO_MAP)}
      if(N===2){bang(CONS_VIDEO_MAP);bang(FINAL_VIDEO_MAP)}
      if(N===3)bang(VIDEO_DATA);
    }catch(e){}
    if(N===4)[].forEach.call(document.querySelectorAll('.cVideoFrame source[type="video/mp4"]'),function(v){
      var g=v.closest('.cVideoFrame').parentElement.querySelector('[id^="vg"]');if(g)them(g.id.slice(2).toLowerCase(),v.getAttribute('src'))});
    return ra;
  }
  function chay(){
    var W=(window.NA_TIENG||{}).w||{};   // bảng tiếng nạp sau tệp này
    var muc=document.getElementById('bai-tap'),h=document.querySelector('header[data-p]');
    var N=+((h&&h.dataset.p)||(location.pathname.match(/phan-(\d)\//)||[])[1]);
    if(!muc||!TU[N])return;
    var soBai=[].filter.call(muc.children,function(x){return x.classList.contains('card')}).length+1;
    var giao=window.NV&&NV.dangLam?NV._.nhiem():null;   // làm bài giao: chỉ hiện khi bài này được giao
    if(/[?&]nv=/.test(location.search)&&!(giao&&giao.v==='am14'&&giao.b&&giao.b.indexOf(soBai)>=0))return;
    var ds=TU[N].split('|').map(function(s){var i=s.indexOf(' '),hz=s.slice(0,i),py=s.slice(i+1),f=W[hz]||W[py.replace(/ /g,'').toLowerCase()];return f?{hz:hz,py:py,mau:{f:f},blob:null}:null}).filter(Boolean);
    var roi=amRoi(N),amDs=[];
    if(!ds.length)return;
    var so=soBai;
    var c=el('div','card');c.id='ghi-am';
    var h3=el('h3');h3.innerHTML=ic('mic')+' <span></span>';h3.lastChild.textContent='Bài '+so+' — Đọc theo, ghi âm và so sánh';c.appendChild(h3);
    c.appendChild(el('p','na-ga-mo','Nút loa: nghe mẫu. Nút micro: ghi âm giọng mình. Nút mũi tên vòng: đối chiếu, nghe mẫu rồi giọng mình liền nhau. Ghi lại bao nhiêu lần cũng được.'));
    var coGhi=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&AC&&OAC);
    if(!coGhi){c.appendChild(el('p',null,'Trình duyệt này chưa ghi âm được. Bạn mở trang bằng Safari hoặc Chrome nhé.'));muc.appendChild(c);return}
    var may=new Audio(),dang=null,luot=0;
    function phat(src,het){var id=++luot;may.pause();may.src=src;may.onended=function(){if(het&&id===luot)setTimeout(function(){if(id===luot)het()},350)};var p=may.play();if(p)p.catch(function(){})}
    var list;
    function hang(x,roiRac){
      var d=el('div',roiRac?'na-ga-hang o':'na-ga-hang'),chu=el('div','na-ga-chu');
      if(roiRac)chu.appendChild(el('span','am',x.hz));else{chu.appendChild(el('b',null,x.hz));chu.appendChild(el('span',null,x.py))}d.appendChild(chu);
      var loi=el('p');loi.style.cssText='width:100%;margin:0';loi.hidden=true;
      var url=null,mau=x.mau.url||'/chung/am-na/'+x.mau.f,nhom=el('div','na-ga-nuts');
      var bMau=nut('loa','Nghe mẫu',function(){phat(mau)});
      var ghi=nut('mic','Ghi âm',function(){
        if(dang){var minh=dang.nut===ghi;dang.rec.stop();if(minh)return}
        luot++;may.pause();loi.hidden=true;ghi.disabled=true;
        navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
          ghi.disabled=false;
          if(dang){s.getTracks().forEach(function(t){t.stop()});return}
          var rec=new MediaRecorder(s),manh=[],hen;dang={rec:rec,nut:ghi};
          rec.ondataavailable=function(e){if(e.data.size)manh.push(e.data)};
          rec.onstop=function(){s.getTracks().forEach(function(t){t.stop()});clearTimeout(hen);dang=null;doi(ghi,'mic','Ghi lại');ghi.classList.remove('dang');
            if(!manh.length)return;x.blob=new Blob(manh,{type:rec.mimeType});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(x.blob);so2.disabled=false;d.dataset.ghi='1'};
          rec.start();doi(ghi,'dung','Dừng');ghi.classList.add('dang');hen=setTimeout(function(){if(rec.state==='recording')rec.stop()},6000);
        }).catch(function(){ghi.disabled=false;loi.hidden=false;loi.textContent='Chưa dùng được micro. Bạn bấm "Cho phép" khi trình duyệt hỏi, hoặc kiểm tra quyền micro của trang.'});
      },'ghi');
      var so2=nut('lai','Đối chiếu',function(){phat(mau,function(){phat(url)})});so2.disabled=true;
      nhom.appendChild(bMau);nhom.appendChild(ghi);nhom.appendChild(so2);d.appendChild(nhom);d.appendChild(loi);list.appendChild(d);
    }
    function khoi(ten,cls){c.appendChild(el('h4','na-ga-ten',ten));list=el('div',cls);c.appendChild(list)}
    [['Thanh mẫu',roi[0]],['Vận mẫu',roi[1]]].forEach(function(g){
      if(!g[1].length)return;khoi(g[0],'na-ga-ds roi');
      g[1].forEach(function(a){var x={hz:a.chu,mau:{url:a.url},blob:null};amDs.push(x);hang(x,true)})});
    khoi('Từ','na-ga-ds');ds.forEach(function(x){hang(x)});
    khung(c,'Ngữ âm Phần '+N+' · Đọc và ghi âm','ngu-am-phan-'+N,function(){return amDs.concat(ds)});
    muc.appendChild(c);
    if(location.hash==='#ghi-am')setTimeout(function(){c.scrollIntoView()},300);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',chay);else chay();
})();
