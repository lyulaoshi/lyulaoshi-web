/* 拼音盒 Phần 5 · Luyện tập tổng hợp. Dạng bài tham khảo sổ tay dạy ngữ âm; câu tự soạn; tiếng giáo trình Hán ngữ (am-na, khoá w của ngu-am-tieng-map.js). */
(function(){
  var r=document.documentElement,tb=document.getElementById('themeBtn');
  function cur(){return r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
  function son(){tb.innerHTML='<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#'+(cur()==='dark'?'mattroi':'trang')+'"></use></svg>'} son();
  tb.onclick=function(){r.dataset.theme=cur()==='dark'?'light':'dark';try{localStorage.setItem('cb-theme',r.dataset.theme)}catch(e){}son()};
  var W=(window.NA_TIENG||{}).w||{};
  function tron(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
  function co(w){return !!W[w.replace(/[ ]/g,'')]}
  var DT=['̄','́','̌','̀'];
  function boDau(s){var d=s.normalize('NFD'),k=0;DT.forEach(function(c,i){if(d.indexOf(c)>=0){k=i+1;d=d.replace(c,'')}});return [d.normalize('NFC'),k]}

  /* đặt dấu thanh k (1–4) lên âm tiết không dấu: a, e trước; ou đặt trên o; còn lại đặt trên nguyên âm cuối */
  function datThanh(a,k){
    var i=a.search(/[ae]/); if(i<0)i=a.indexOf('ou'); if(i<0){for(var j=a.length-1;j>=0;j--)if('iouü'.indexOf(a[j])>=0){i=j;break}}
    return i<0?a:a.slice(0,i)+(a[i]+DT[k-1]).normalize('NFC')+a.slice(i+1);
  }
  /* chỉ vẽ dấu thanh, không kèm chữ: nét to, rõ hơn ký tự ˉ ˊ ˇ ˋ */
  var DAU=['M6 16H34','M8 25L32 7','M5 11L15 24L35 7','M8 7L32 25'];
  function veDau(b,i){b.innerHTML='<svg class="dau" viewBox="0 0 40 32" aria-hidden="true"><path d="'+DAU[i]+'"/></svg>';b.setAttribute('aria-label','Thanh '+(i+1))}
  var AAA=['1','2','3','4'];
  var may=new Audio(),luot=0,nut=null;
  function phat(tu,b){
    var id=++luot,i=0; may.pause(); if(nut)nut.classList.remove('dang'); nut=b; if(b)b.classList.add('dang');
    (function tiep(){ if(id!==luot)return; if(i>=tu.length){if(b)b.classList.remove('dang');return}
      var k=tu[i++].replace(/ /g,'');may.ontimeupdate=null;may.src='/chung/am-na/'+(W[k]||T[k]||S[k]); may.onended=function(){setTimeout(tiep,500)};
      var p=may.play(); if(p)p.catch(function(){if(b)b.classList.remove('dang')}) })();
  }
  /* một câu là một đoạn trong tệp băng bài khoá: [chữ Hán, pinyin, nghĩa, tệp, từ giây, đến giây] */
  var CAU=(window.NA_TIENG||{}).cau||[];
  function phatCau(q,b,het){
    var id=++luot; may.pause(); if(nut)nut.classList.remove('dang'); nut=b; if(b)b.classList.add('dang');
    function xong(){may.ontimeupdate=may.onended=null;if(b)b.classList.remove('dang');if(het&&id===luot)het()}
    may.onended=xong; may.src='/chung/am-na/'+q[3]; may.currentTime=q[4];
    may.ontimeupdate=function(){if(id===luot&&may.currentTime>=q[5]){may.pause();xong()}};
    var p=may.play(); if(p)p.catch(function(){if(b)b.classList.remove('dang')});
  }
  function ic(ten){return '<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#'+ten+'"></use></svg>'}
  function nutIc(b,ten,chu){b.innerHTML=ic(ten);b.appendChild(document.createTextNode(' '+chu))}
  function el(tag,cls,chu){var e=document.createElement(tag);if(cls)e.className=cls;if(chu!=null)e.textContent=chu;return e}
  function loa(tu){var b=el('button','nghe');b.type='button';b.setAttribute('aria-label','Nghe');b.innerHTML='<svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#loa"></use></svg>';b.onclick=function(){if(tu&&tu.cau)phatCau(tu.cau,b);else phat(tu,b)};return b}
  function o(chu,cls,bam){var b=el('button','o'+(cls?' '+cls:''),chu);b.type='button';b.onclick=bam;return b}
  function giai(g,html){g.innerHTML=html}
  /* một hàng lựa chọn: bấm là chấm ngay */
  function hang(chon,dung,cls,xong){
    var h=el('div','hang'),l=chon.map(function(t,i){return o(t,cls,function(){
      l.forEach(function(x,j){x.disabled=true;if(j===dung)x.classList.add('dung')}); if(i!==dung)l[i].classList.add('sai'); xong(i===dung)})});
    l.forEach(function(x){h.appendChild(x)}); return h;
  }
  /* cặp nút lớn có biểu tượng tròn, và lời khen / nhắc sau khi chọn */
  function nutCap(chu,bieu,dung,xong){
    var h=hang(chu,dung,'cap',xong);
    [].forEach.call(h.children,function(b,i){var h_=el('i');h_.innerHTML=ic(bieu[i]);b.insertBefore(h_,b.firstChild);b.classList.add('cap-'+i)});
    return h;
  }
  function cuoiNheo(ok,ghiAm_){
    var d=el('span','khen '+(ok?'vui':'tiec'));d.innerHTML=ic(ok?'mat-cuoi':'mat-choang');
    var loi=ghiAm_?['Ghi xong rồi!','Giọng hay đấy!','Đối chiếu thử nhé!']:ok?['Chuẩn luôn!','Tai thính ghê!','Quá đỉnh!']:['Ôi, nhầm rồi!','Suýt nữa thì đúng!','Nghe lại nhé!'];
    d.appendChild(document.createTextNode(' '+loi[Math.random()*3|0]));return d;
  }
  function cau(ds,tieng){var c=el('div','cau'),t=el('div','than'),g=el('div','giai');if(tieng)c.appendChild(loa(tieng));c.appendChild(t);ds.appendChild(c);return {than:t,giai:g,xep:function(){t.appendChild(g)}}}

  /* ---------- dữ liệu ---------- */
  var HAI='jīn tiān|míng tiān|jīn nián|míng nián|xīn xiān|quán miàn|tí qián|xū yào|jī qì|cí diǎn|sì tiān|zài jiàn|xiàn zài|bǐ sài|zǔ guó|cǎi sè|sù dù|dì tú|zá jì|cái néng|zuó tiān|cuò wù|zuò yè|cān jiā|sàn bù|zá zhì|zhōng wén|chē zhàn|shī wàng|shāng xīn|shèng lì|shāng diàn|jiàn miàn|hǎi biān|hǎo chī|jiǎn dān|jiǎn chá|lǚ xíng|děng dài|gǎn xiè'.split('|').filter(co);
  var CAP='jīqì,jǔqí|xūyào,xīyào|nǔlì,lǚlì|jǔxíng,jùxíng|zhēnchéng,zhēnzhèng|shīwàng,xīwàng|shāngxīn,xiāngxìn|zhījǐ,shíjī|quánxiàn,quánmiàn|zìdiǎn,cídiǎn|sìdiǎn,sìtiān|qǔqián,tíqián|chuánshang,chuángshang|hěnmáng,hěnmàn|běnbān,běnlái|bàngōng,bànkōng|jīntiān,jīnnián|zēngjiā,cānjiā'.split('|').map(function(s){return s.split(',')}).filter(function(p){return p.every(co)});
  var NHE='tāde hóngde mángma láima báide hǎoma bǎole lèima lèile hǎoba hǎole dōngbian qiánbian hòubian 爸爸 妈妈 哥哥 弟弟 妹妹 谢谢'.split(' ').filter(co);
  var DU='hěngāo hěnnán hěndà jīntiān xīnnián zàijiàn dìtú chēzhàn shāngdiàn cídiǎn hǎochī xiànzài'.split(' ').filter(co);
  var BU='bù hē|bù máng|bù hǎo|bú yào|bù tīng|bù xué|bù dǒng|bú kàn|bù bān|bù tián|bù jiǎng|bú niàn|bù xīn|bù xíng|bù qǐng|bú jìn'.split('|').filter(co);
  var BA3='nǐ hǎo|měi hǎo|wǔ bǎi|běi hǎi|gěi nǐ|yǔ fǎ|kě yǐ|fǔ dǎo'.split('|').filter(co), NUA='hěn gāo|hěn nán|hěn dà|hěn máng|hěn màn|nǐ hē|nǐ lái'.split('|').filter(co);
  /* cặp âm tiết dễ lẫn, mỗi nhóm một kiểu lẫn */
  var TM=["ba/pa|bo/po|bi/pi|bu/pu|bai/pai|bei/pei|bao/pao|ban/pan|ben/pen|bang/pang|beng/peng|bie/pie|biao/piao|bian/pian|bin/pin|bing/ping", "da/ta|de/te|di/ti|du/tu|dai/tai|dei/tei|dao/tao|dou/tou|dan/tan|dang/tang|deng/teng|dong/tong|die/tie|diao/tiao|dian/tian|ding/ting|duo/tuo|dui/tui|duan/tuan|dun/tun", "ga/ka|ge/ke|gu/ku|gai/kai|gei/kei|gao/kao|gou/kou|gan/kan|gen/ken|gang/kang|geng/keng|gong/kong|gua/kua|guo/kuo|guai/kuai|gui/kui|guan/kuan|gun/kun|guang/kuang", "ha/fa|hu/fu|hei/fei|hou/fou|han/fan|hen/fen|hang/fang|heng/feng", "na/la|ne/le|ni/li|nu/lu|nü/lü|nai/lai|nei/lei|nao/lao|nou/lou|nan/lan|nang/lang|neng/leng|nong/long|nie/lie|niao/liao|niu/liu|nian/lian|niang/liang|nin/lin|ning/ling|nuo/luo|nuan/luan|nüe/lüe", "le/re|li/ri|lu/ru|lao/rao|lou/rou|lan/ran|lang/rang|leng/reng|long/rong|luo/ruo|luan/ruan|lun/run", "za/zha|ze/zhe|zi/zhi|zu/zhu|zai/zhai|zei/zhei|zao/zhao|zou/zhou|zan/zhan|zen/zhen|zang/zhang|zeng/zheng|zong/zhong|zuo/zhuo|zui/zhui|zuan/zhuan|zun/zhun", "ca/cha|ce/che|ci/chi|cu/chu|cai/chai|cao/chao|cou/chou|can/chan|cen/chen|cang/chang|ceng/cheng|cong/chong|cuo/chuo|cui/chui|cuan/chuan|cun/chun", "sa/sha|se/she|si/shi|su/shu|sai/shai|sao/shao|sou/shou|san/shan|sen/shen|sang/shang|seng/sheng|suo/shuo|sui/shui|suan/shuan|sun/shun", "za/ca|ze/ce|zi/ci|zu/cu|zai/cai|zei/cei|zao/cao|zou/cou|zan/can|zen/cen|zang/cang|zeng/ceng|zong/cong|zuo/cuo|zui/cui|zuan/cuan|zun/cun", "ji/qi|ju/qu|jia/qia|jie/qie|jiao/qiao|jiu/qiu|jian/qian|jiang/qiang|jin/qin|jing/qing|jiong/qiong|jue/que|juan/quan|jun/qun", "ji/xi|ju/xu|jia/xia|jie/xie|jiao/xiao|jiu/xiu|jian/xian|jiang/xiang|jin/xin|jing/xing|jiong/xiong|jue/xue|juan/xuan|jun/xun", "qi/xi|qu/xu|qia/xia|qie/xie|qiao/xiao|qiu/xiu|qian/xian|qiang/xiang|qin/xin|qing/xing|qiong/xiong|que/xue|quan/xuan|qun/xun", "ji/zhi", "qi/chi", "xi/shi"], VM=["ban/bang|pan/pang|man/mang|fan/fang|dan/dang|tan/tang|nan/nang|lan/lang|gan/gang|kan/kang|han/hang|zhan/zhang|chan/chang|shan/shang|ran/rang|zan/zang|can/cang|san/sang", "ben/beng|pen/peng|men/meng|fen/feng|den/deng|nen/neng|gen/geng|ken/keng|hen/heng|zhen/zheng|chen/cheng|shen/sheng|ren/reng|zen/zeng|cen/ceng|sen/seng", "bin/bing|pin/ping|min/ming|nin/ning|lin/ling|jin/jing|qin/qing|xin/xing", "nian/niang|lian/liang|jian/jiang|qian/qiang|xian/xiang", "guan/guang|kuan/kuang|huan/huang|zhuan/zhuang|chuan/chuang|shuan/shuang", "dun/dong|tun/tong|lun/long|gun/gong|kun/kong|hun/hong|zhun/zhong|chun/chong|run/rong|zun/zong|cun/cong|sun/song", "ni/nü|li/lü|ji/ju|qi/qu|xi/xu", "jin/jun|qin/qun|xin/xun", "nie/nüe|lie/lüe|jie/jue|qie/que|xie/xue", "bai/bei|pai/pei|mai/mei|dai/dei|tai/tei|nai/nei|lai/lei|gai/gei|kai/kei|hai/hei|zhai/zhei|shai/shei|zai/zei|cai/cei", "pao/pou|mao/mou|dao/dou|tao/tou|nao/nou|lao/lou|gao/gou|kao/kou|hao/hou|zhao/zhou|chao/chou|shao/shou|rao/rou|zao/zou|cao/cou|sao/sou", "jian/juan|qian/quan|xian/xuan"];
  var S=(window.NA_TIENG||{}).s||{};
  function nghePhanBiet(nhom){return function(ds,ghi){
    var capCap=function(c){return Math.max.apply(null,c.split('/').map(capAm))};
    var kho=tron(nhom).map(function(g){return tron(g.split('|').filter(function(c){return !PH||capCap(c)===PH}))}).filter(function(g){return g.length});
    var l=[];while(l.length<8&&kho.some(function(g){return g.length}))kho.forEach(function(g){if(l.length<8&&g.length)l.push(g.pop())});
    tron(l).forEach(function(g){
    var cap=g.split('/'),dung=Math.random()*2|0,c=cau(ds,[cap[dung]]);
    c.than.appendChild(hang(cap,dung,'p',function(ok){c.giai.appendChild(document.createTextNode('Nghe so: '));
      cap.forEach(function(a){c.giai.appendChild(o(a,'p',function(){phat([a])}));c.giai.appendChild(document.createTextNode(' '))});ghi(ok)}));c.xep()})}}
  /* ---------- âm tiết đơn: tách thanh mẫu / vận mẫu ---------- */
  var T=(window.NA_TIENG||{}).t||{};
  var ZERO={yi:'i',ya:'ia',ye:'ie',yao:'iao',you:'iu',yan:'ian',yin:'in',yang:'iang',ying:'ing',yong:'iong',yu:'ü',yue:'üe',yuan:'üan',yun:'ün',wu:'u',wa:'ua',wo:'uo',wai:'uai',wei:'ui',wan:'uan',wen:'un',wang:'uang',weng:'ueng'};
  function tach(a){if(ZERO[a])return['',ZERO[a]];var m=a.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/),d=m?m[1]:'',v=a.slice(d.length);if(d&&'jqx'.indexOf(d)>=0&&v[0]==='u')v='ü'+v.slice(1);return[d,v]}
  var AM=Object.keys(S).map(function(a){var t=tach(a);return{a:a,d:t[0],v:t[1]}}).filter(function(x){return x.d});
  function nhieu(dung,ds,n){var l=[];NH.forEach(function(g){if(g.indexOf(dung)>=0)g.forEach(function(k){if(k!==dung&&l.indexOf(k)<0)l.push(k)})});
    l=tron(l);tron(ds).forEach(function(k){if(l.length<n-1&&k!==dung&&l.indexOf(k)<0)l.push(k)});return tron([dung].concat(l.slice(0,n-1)))}
  var NH=['b p','d t','g k h','n l','f h','j q x','z c s','zh ch sh r','z zh','c ch','s sh','an ang','en eng','in ing','ian iang','uan uang','un ong','ai ei','ao ou','e o','u ü','i ü','ia ie','ie üe','uan üan','iao iu','ui uai','ua uo','an en','ang eng'].map(function(x){return x.split(' ')});
  var DAUS='b p m f d t n l g k h j q x zh ch sh r z c s'.split(' ');
  var VANS='a o e i u ü ai ei ao ou an en ang eng ong ia ie iao iu ian iang in ing iong ua uo uai ui uan un uang üe üan ün'.split(' ');

  /* ---------- lọc theo phần: một âm thuộc phần mới nhất trong thanh mẫu / vận mẫu của nó ---------- */
  var PH=0, PHAN=[['b p m f d t n l','a o e i u ü ai ei ao ou'],['g k h','an ang en eng ong'],['j q x','ia ie iao iu ian iang in ing iong üe üan ün'],['z c s zh ch sh r','ua uo uai ui uan un uang ueng er']];
  var capD={'':1},capV={};PHAN.forEach(function(x,i){x[0].split(' ').forEach(function(k){capD[k]=i+1});x[1].split(' ').forEach(function(k){capV[k]=i+1})});
  var HAN={'爸爸':['ba','ba'],'妈妈':['ma','ma'],'哥哥':['ge','ge'],'弟弟':['di','di'],'妹妹':['mei','mei'],'谢谢':['xie','xie']};
  var COS={};Object.keys(S).forEach(function(a){COS[a]=1});Object.keys(ZERO).forEach(function(a){COS[a]=1});
  /* từ lấy tiếng theo chữ Hán thì trên màn hình vẫn ghi pinyin */
  var PY={'爸爸':'bàba','妈妈':'māma','哥哥':'gēge','弟弟':'dìdi','妹妹':'mèimei','谢谢':'xièxie'};
  function py(w){return PY[w]||w}
  function catAm(w){ /* cắt từ pinyin thành các âm tiết không dấu */
    if(HAN[w])return HAN[w]; var x=w.replace(/ /g,'').normalize('NFD').replace(/[̄́̌̀]/g,'').normalize('NFC');
    var nho={};
    function f(i){if(i===x.length)return[];if(i in nho)return nho[i];nho[i]=null;for(var n=6;n>0;n--){var a=x.slice(i,i+n);if(COS[a]){var r=f(i+a.length);if(r)return nho[i]=[a].concat(r)}}return null}
    return f(0)||[x];
  }
  function capAm(a){var t=tach(a);return Math.max(capD[t[0]]||4,capV[t[1]]||4)}
  /* một từ thuộc phần đang chọn khi có ít nhất một âm tiết của phần đó */
  function capTu(w){var l=catAm(w).map(capAm);return l.indexOf(PH)>=0?PH:Math.max.apply(null,l)}
  /* lấy câu của phần đang chọn; thiếu thì bù bằng âm đã học ở các phần trước */
  function loc(ds,cap,can){
    if(!PH)return tron(ds);
    var dung=tron(ds.filter(function(x){return cap(x)===PH}));
    if(dung.length<can)dung=dung.concat(tron(ds.filter(function(x){return cap(x)<PH})).slice(0,can-dung.length));
    return tron(dung);
  }
  function hoc(k,bangCap){return !PH||(bangCap[k]||4)<=PH}

  /* cho một nửa âm tiết, nghe và chọn nửa còn lại */
  function ghep(layDau){return function(ds,ghi){loc(AM,function(x){return capAm(x.a)},8).slice(0,8).forEach(function(x){
    var c=cau(ds,[x.a]);c.than.appendChild(el('div','py',layDau?'__ + '+x.v:x.d+' + __'));
    var l=nhieu(layDau?x.d:x.v,(layDau?DAUS:VANS).filter(function(k){return hoc(k,layDau?capD:capV)}),4).filter(function(k){return hoc(k,layDau?capD:capV)});
    c.than.appendChild(hang(l,l.indexOf(layDau?x.d:x.v),'p',function(ok){c.giai.innerHTML='<b>'+x.a+'</b>';ghi(ok)}));c.xep()})}}

  /* bảng khoanh: mỗi dòng một âm, đánh dấu vào cột. dong: [{nhan, tieng, dung, giai}] */
  function bang(ds,cot,dong,ghi){
    var c=el('div','cau rong'),w=el('div','cuon'),t=el('table','bk'),h=el('tr');h.appendChild(el('th'));h.appendChild(el('th'));
    cot.forEach(function(x,j){var th=el('th',null,x);if(cot===AAA)veDau(th,j);h.appendChild(th)});t.appendChild(h);
    dong.forEach(function(d,i){var r=el('tr'),a=el('td'),n=el('td','nhan',(i+1)+'. '+d.nhan);a.appendChild(loa([d.tieng]));r.appendChild(a);r.appendChild(n);
      var o_=cot.map(function(x,j){var td=el('td'),b=o('○','',function(){o_.forEach(function(y,k){y.disabled=true;if(k===d.dung){y.classList.add('dung');y.textContent='●'}});
        if(j!==d.dung){b.classList.add('sai');b.textContent='×'}n.textContent=(i+1)+'. '+d.giai;ghi(j===d.dung)});b.setAttribute('aria-label',cot===AAA?'Thanh '+x:x);td.appendChild(b);r.appendChild(td);return b});
      t.appendChild(r)});
    w.appendChild(t);c.appendChild(w);ds.appendChild(c)}
  function bangVan(ds,ghi){
    var BO=[[['a','o','e','i','u'],['ai','ei','ao','ou','ü']],[['an','en','ang','eng','ong']],[['ie','iao','ian','iang','ing'],['ia','iu','in','üe','ün']],[['ua','uo','ui','uan','un'],['uo','uai','uan','uang','un']]];
    var bo=tron(PH?BO[PH-1]:[].concat.apply([],BO))[0];
    var l=loc(AM.filter(function(x){return bo.indexOf(x.v)>=0}),function(x){return capAm(x.a)},8).slice(0,8);
    bang(ds,bo,l.map(function(x){return{nhan:x.d+'…',tieng:x.a,dung:bo.indexOf(x.v),giai:x.a}}),ghi)}
  function bangThanh(ds,ghi){
    var l=loc(Object.keys(T).filter(function(t){return boDau(t)[1]}),capTu,10).slice(0,10);
    bang(ds,AAA,l.map(function(t){var g=boDau(t);return{nhan:g[0],tieng:t,dung:g[1]-1,giai:t}}),ghi)}

  /* bảng thanh mẫu × vận mẫu: nghe âm số 1–6 rồi bấm vào ô của âm đó */
  function bangSo(ds,ghi){
    var BS=[[[['b','p','m','f'],['a','i','u','ai','ei','ao']],[['d','t','n','l'],['a','e','i','u','ai','ao']]],[[['g','k','h'],['an','ang','en','eng','ong','ou']]],[[['j','q','x'],['ia','ie','iao','ian','in','ing']]],[[['zh','ch','sh','r'],['an','ang','ou','u','uo','ui']],[['z','c','s'],['a','ai','an','en','ui','uo']]]];
    var bo=tron(PH?BS[PH-1]:[].concat.apply([],BS))[0];
    var l=[];tron(AM).forEach(function(x){if(l.length<6&&bo[0].indexOf(x.d)>=0&&bo[1].indexOf(x.v)>=0)l.push(x)});
    var c=el('div','cau rong'),than=el('div','than'),loas=el('div','hang'),w=el('div','cuon'),t=el('table','bk'),g=el('div','giai'),chon=0,dat={},o_={};
    function to(i){chon=i;[].forEach.call(loas.children,function(b,k){b.classList.toggle('chon-',k===i)})}
    l.forEach(function(x,i){loas.appendChild(o('Âm '+(i+1),'',function(){to(i);phat([x.a])}))});
    var h=el('tr');h.appendChild(el('th'));bo[1].forEach(function(v){h.appendChild(el('th',null,v))});t.appendChild(h);
    bo[0].forEach(function(d){var r=el('tr');r.appendChild(el('th',null,d));bo[1].forEach(function(v){var td=el('td'),k=d+'|'+v,b=o('·','',function(){
      Object.keys(dat).forEach(function(q){if(dat[q]===chon){delete dat[q];o_[q].textContent='·'}});
      dat[k]=chon;b.textContent=chon+1;
      var xong=Object.keys(dat).length===l.length;
      if(xong){var dung=0;l.forEach(function(x,i){var q=x.d+'|'+x.v;if(dat[q]===i)dung++});
        Object.keys(o_).forEach(function(q){o_[q].disabled=true});
        l.forEach(function(x,i){var q=x.d+'|'+x.v;o_[q].textContent=i+1;o_[q].classList.add(dat[q]===i?'dung':'sai')});
        g.textContent='Đúng '+dung+'/'+l.length+' âm: '+l.map(function(x,i){return (i+1)+'. '+x.a}).join('  ');ghi(dung===l.length)}
      else{var tiep=l.findIndex(function(x,i){return Object.keys(dat).every(function(q){return dat[q]!==i})});to(tiep)}
    });o_[k]=b;td.appendChild(b);r.appendChild(td)});t.appendChild(r)});
    than.appendChild(el('div','giai','Bấm "Âm 1" để nghe, rồi bấm vào ô ghép đúng âm đó trong bảng. Làm lần lượt đến Âm 6.'));
    than.appendChild(loas);w.appendChild(t);than.appendChild(w);than.appendChild(g);c.appendChild(than);ds.appendChild(c);to(0)}

  /* tổ hợp thanh: cho âm tiết đầu, chọn âm tiết thứ hai nghe được */
  var TO='hěn:gāo,nán,dà,máng,màn,lán,lěng,bàng|bù:hē,máng,hǎo,tīng,xué,dǒng,bān,tián,jiǎng,xīn,xíng,qǐng|nǐ:hǎo,hē,lái';
  function toHop(ds,ghi){var l=[];TO.split('|').forEach(function(g){var p=g.split(':'),duoi=p[1].split(',').filter(function(x){return co(p[0]+x)});
      duoi.forEach(function(x){l.push({dau:p[0],x:x,ca:duoi})})});
    loc(l,function(q){return capTu(q.dau+q.x)},8).slice(0,8).forEach(function(q){var c=cau(ds,[q.dau+q.x]),chon=tron([q.x].concat(nhieuAm(q.x,6).filter(function(y){return q.dau!=='bù'||boDau(y)[1]!==4}).slice(0,3)));
      c.than.appendChild(el('div','py',q.dau+' + __'));c.than.appendChild(hang(chon,chon.indexOf(q.x),'p',function(ok){c.giai.innerHTML='<b>'+q.dau+q.x+'</b>';ghi(ok)}));c.xep()})}

  /* điền vận mẫu và thanh còn thiếu ở âm tiết thứ hai */
  function dien(ds,ghi){
    var l=loc(HAI.filter(function(w){var a=boDau(w.split(' ')[1])[0];return tach(a)[0]}),capTu,6).slice(0,6);
    l.forEach(function(w){var p=w.split(' '),g=boDau(p[1]),t=tach(g[0]),c=cau(ds,[w]),van=nhieu(t[1],VANS,4),da={},hs=[];
      c.than.appendChild(el('div','py',p[0]+' '+t[0]+'___'));
      [['v',van,van.indexOf(t[1]),'p'],['t',AAA,g[1]-1,'p']].forEach(function(h,r){var d=el('div','hang');hs[r]={h:d,dung:h[2]};
        h[1].forEach(function(x,i){var b=o(x,h[3],function(){da[r]=i;[].forEach.call(d.children,function(y){y.classList.remove('chon-')});b.classList.add('chon-');
          if(da[0]!=null&&da[1]!=null){var ok=true;hs.forEach(function(q,k){[].forEach.call(q.h.children,function(y,j){y.disabled=true;y.classList.remove('chon-');if(j===q.dung)y.classList.add('dung')});if(da[k]!==q.dung){q.h.children[da[k]].classList.add('sai');ok=false}});
            c.giai.innerHTML='<b>'+p.join('')+'</b>';ghi(ok)}});if(r===1){veDau(b,i);b.classList.add('chi-dau')}d.appendChild(b)});c.than.appendChild(d)});c.xep()})}

  /* chọn từ nghe được trong cặp gần giống */
  function capCapTu(p){var a=capTu(p[0]),b=capTu(p[1]);return a===PH||b===PH?PH:Math.max(a,b)}
  function chonTu(ds,ghi){loc(CAP,capCapTu,8).slice(0,8).forEach(function(p){p=tron(p);var dung=Math.random()*2|0,c=cau(ds,[p[dung]]);
    c.than.appendChild(hang(p,dung,'p',function(ok){c.giai.appendChild(document.createTextNode('Nghe so: '));
      p.forEach(function(a){c.giai.appendChild(o(a,'p',function(){phat([a])}));c.giai.appendChild(document.createTextNode(' '))});ghi(ok)}));c.xep()})}

  /* đọc, ghi âm, đối chiếu với tiếng mẫu. Ghi âm chỉ nằm trên máy người học. */
  var dangThu=null;
  function dungThu(){if(dangThu&&dangThu.state!=='inactive')dangThu.stop()}
  function ghiAm(layDs){return function(ds,ghi){
    var co_=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
    if(!co_){var c0=el('div','cau rong','Trình duyệt này chưa ghi âm được. Em mở trang bằng Safari hoặc Chrome nhé.');ds.appendChild(c0);return}
    var gom=[];
    layDs().forEach(function(w){
      var laCau=Array.isArray(w),tu=laCau?w[1]:w.replace(' ',''),c=cau(ds,laCau?{cau:w}:[w]),url=null,may2=new Audio(),h=el('div','hang'),xong=false;
      c.than.appendChild(el('div',laCau?'py cau-py':'py',laCau?tu:py(tu)));if(laCau)c.than.appendChild(el('div','giai',w[0]+' · '+w[2]));
      var muc={mau:laCau?{f:w[3],tu:w[4],den:w[5]}:{f:W[tu]||T[tu]||S[tu]},blob:null};gom.push(muc);
      var thu=o('','thu',function(){
        if(dangThu&&dangThu.state==='recording'){var minh=dangThu===thu.rec;dungThu();if(minh)return}
        luot++;may.pause();may2.pause();c.giai.textContent='';
        navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
          var rec=new MediaRecorder(st),manh=[];thu.rec=rec;dangThu=rec;
          rec.ondataavailable=function(e){if(e.data.size)manh.push(e.data)};
          rec.onstop=function(){st.getTracks().forEach(function(x){x.stop()});clearTimeout(rec.hen);nutIc(thu,'mic','Ghi lại');thu.classList.remove('dang-thu');
            if(url)URL.revokeObjectURL(url);muc.blob=new Blob(manh,{type:rec.mimeType});url=URL.createObjectURL(muc.blob);nghe.disabled=so.disabled=false;
            if(!xong){xong=true;ghi(true)}};
          rec.start();nutIc(thu,'dung','Dừng');thu.classList.add('dang-thu');rec.hen=setTimeout(function(){if(rec.state==='recording')rec.stop()},laCau?12000:6000);
        }).catch(function(){c.giai.textContent='Chưa dùng được micro. Em bấm "Cho phép" khi trình duyệt hỏi, hoặc kiểm tra quyền micro của trang.'});
      });
      nutIc(thu,'mic','Ghi âm');
      var nghe=o('','',function(){luot++;may.pause();may2.src=url;may2.play()});
      nutIc(nghe,'phat','Giọng mình');
      var so=o('','',function(){may2.pause();var id=luot+1,sau=function(){if(id===luot)setTimeout(function(){if(id===luot){may2.src=url;may2.play()}},350)};
        if(laCau)phatCau(w,null,sau);else{phat([w]);may.onended=sau}});
      nutIc(so,'lai','Đối chiếu');
      nghe.disabled=so.disabled=true;[thu,nghe,so].forEach(function(b){h.appendChild(b)});c.than.appendChild(h);c.xep()});
    if(window.NA_CLIP&&!window.NV.dangLam){var la=Array.isArray(layDs()[0]);NA_CLIP.khung(ds,'Ngữ âm Phần 5 · Đọc '+(la?'câu':'từ')+' và ghi âm','ngu-am-phan-5-'+(la?'cau':'tu'),function(){return gom})}}}
  /* ---------- cụm từ và câu ---------- */
  function cumTu(ds,ghi){
    var kho=BA3.concat(NUA,BU);
    tron(kho).slice(0,8).forEach(function(w){
      /* chỉ đổi âm tiết sau: âm tiết đầu hay biến điệu */
      var p=w.split(' '),chon=tron([w].concat(nhieuAm(p[1],3).map(function(x){return (BU.indexOf(w)>=0?(boDau(x)[1]===4?'bú':'bù'):p[0])+' '+x})));
      var c=cau(ds,[w]);c.than.appendChild(hang(chon,chon.indexOf(w),'p',function(ok){giai(c.giai,'<b>'+w+'</b>');ghi(ok)}));c.xep()})}
  function loiGiai(g,q){g.textContent='';g.appendChild(el('span','han',q[0]));g.appendChild(el('span',null,q[2]))}
  var DAI=CAU.filter(function(q){return q[1].indexOf(' ')>0});
  /* bốn câu chỉ khác nhau ở một hoặc hai âm tiết: không đoán được bằng mắt */
  function bienThe(q){
    var l=amCau(q[1]),duoc=tron(l.filter(function(x,i){return doiDuoc(x,l[i+1])&&nhieuAm(x.a,1).length}));
    var A=duoc[0],B=duoc[1]; if(!A)return null;
    if(!B)return [q[1]].concat(nhieuAm(A.a,3).map(function(m){return doiAm(q[1],A,m)}));
    var a=doiAm(q[1],A,nhieuAm(A.a,1)[0]),mb=nhieuAm(B.a,1)[0];
    return [q[1],a,doiAm(q[1],B,mb),doiAm(a,{i:B.i+(a.length-q[1].length)*(B.i>A.i),n:B.n},mb)];
  }
  function chonCau(ds,ghi){
    var so=0;tron(DAI).forEach(function(q){if(so>=6)return;var ca=bienThe(q);if(!ca)return;so++;
      var chon=tron(ca),c=cau(ds,{cau:q}),h=hang(chon,chon.indexOf(q[1]),'p dai',function(ok){loiGiai(c.giai,q);ghi(ok)});
      h.classList.add('doc');c.than.appendChild(h);c.xep()})}
  /* tách câu thành âm tiết có dấu: [vị trí đầu, độ dài, âm tiết viết thường] */
  function amCau(py_){
    var l=[],re=/[A-Za-zÀ-ɏǍ-ǰ]+/g,m;
    while((m=re.exec(py_))){var tu=m[0].normalize('NFC'),i=m.index;
      catAm(tu.toLowerCase()).forEach(function(a){l.push({i:i,n:a.length,a:py_.substr(i,a.length).toLowerCase()});i+=a.length})}
    return l;
  }
  /* mỗi câu một ô trống; bỏ qua 不 và 一 vì đổi thanh theo âm đứng sau */
  function oTrong(loc_){
    var ra=[];tron(DAI).forEach(function(q){
      var l=amCau(q[1]),ok=tron(l.filter(function(x,i){return COS[boDau(x.a)[0]]&&loc_(x,l[i+1])}))[0];
      if(ok)ra.push({q:q,x:ok})});return ra;
  }
  function hienCau(q,x,thay_){var d=el('div','py cau-py');d.appendChild(document.createTextNode(q[1].slice(0,x.i)));var u=el('u',null,thay_);d.appendChild(u);d.appendChild(document.createTextNode(q[1].slice(x.i+x.n)));return {dong:d,o:u,goc:q[1].substr(x.i,x.n)}}
  function dienCau(ds,ghi){
    oTrong(function(x,sau){return doiDuoc(x,sau)&&nhieuAm(x.a,3).length>=3}).slice(0,6).forEach(function(p){
      var c=cau(ds,{cau:p.q}),h=hienCau(p.q,p.x,'____'),chon=tron([p.x.a].concat(nhieuAm(p.x.a,3)));
      c.than.appendChild(h.dong);c.than.appendChild(hang(chon,chon.indexOf(p.x.a),'p',function(ok){h.o.textContent=h.goc;loiGiai(c.giai,p.q);ghi(ok)}));c.xep()})}
  function thanhCau(ds,ghi){
    oTrong(function(x,sau){var g=boDau(x.a);return g[1]&&g[0]!=='bu'&&g[0]!=='yi'&&!(g[1]===3&&sau&&boDau(sau.a)[1]===3)}).slice(0,6).forEach(function(p){
      var g=boDau(p.x.a),c=cau(ds,{cau:p.q}),h=hienCau(p.q,p.x,boDau(p.q[1].substr(p.x.i,p.x.n))[0]);
      c.than.appendChild(h.dong);c.than.appendChild(hang([1,2,3,4].map(function(k){return datThanh(boDau(p.x.a)[0],k)}),g[1]-1,'p thanh',function(ok){h.o.textContent=h.goc;loiGiai(c.giai,p.q);ghi(ok)}));c.xep()})}

  /* đáp án nhiễu "sát": cùng âm khác thanh, hoặc âm dễ lẫn giữ nguyên thanh */
  function nhieuAm(a,n){
    var g=boDau(a),goc=g[0],k=g[1],t=tach(goc),gan=[];
    NH.forEach(function(nh){
      if(t[0]&&nh.indexOf(t[0])>=0)nh.forEach(function(x){gan.push(x+t[1])});
      if(t[0]&&nh.indexOf(t[1])>=0)nh.forEach(function(x){gan.push(t[0]+x)})});
    gan=tron(gan.filter(function(x,i){return x!==goc&&COS[x]&&gan.indexOf(x)===i})).map(function(x){return k?datThanh(x,k):x});
    var khacThanh=k?tron([1,2,3,4].filter(function(i){return i!==k})).map(function(i){return datThanh(goc,i)}):[];
    return khacThanh.slice(0,n-1).concat(gan.slice(0,1),khacThanh.slice(n-1),gan.slice(1)).slice(0,n);
  }
  /* thay âm tiết ở vị trí x trong chuỗi pinyin, giữ chữ hoa */
  function doiAm(s_,x,moi){if(s_[x.i]!==s_[x.i].toLowerCase())moi=moi[0].toUpperCase()+moi.slice(1);return s_.slice(0,x.i)+moi+s_.slice(x.i+x.n)}
  /* chỗ đổi được mà không nhập nhằng vì biến điệu: có dấu, không phải 不 / 一, không phải thanh 3 trước thanh 3 */
  function doiDuoc(x,sau){var g=boDau(x.a);return g[1]&&g[0]!=='bu'&&g[0]!=='yi'&&!(g[1]===3&&sau&&boDau(sau.a)[1]===3)}

  var BAI=[
   {nhom:'A · Thanh mẫu, vận mẫu',zh:'辨声母',vi:'Nghe phân biệt thanh mẫu',mo:'Nghe một âm tiết, chọn âm tiết em nghe được. Hai âm chỉ khác thanh mẫu.',so:8,lam:nghePhanBiet(TM)},
   {zh:'辨韵母',vi:'Nghe phân biệt vận mẫu',mo:'Nghe một âm tiết, chọn âm tiết em nghe được. Hai âm chỉ khác vận mẫu.',so:8,lam:nghePhanBiet(VM)},
   {zh:'听拼声母',vi:'Nghe và ghép thanh mẫu',mo:'Cho sẵn vận mẫu. Nghe rồi chọn thanh mẫu.',so:8,lam:ghep(true)},
   {zh:'听拼韵母',vi:'Nghe và ghép vận mẫu',mo:'Cho sẵn thanh mẫu. Nghe rồi chọn vận mẫu.',so:8,lam:ghep(false)},
   {zh:'韵母表',vi:'Bảng khoanh vận mẫu',mo:'Nghe từng dòng, đánh dấu vào cột vận mẫu em nghe được.',so:8,lam:bangVan},
   {zh:'填拼音表',vi:'Điền số vào bảng âm tiết',mo:'Nghe sáu âm, ghi số của mỗi âm vào đúng ô.',so:1,lam:bangSo},
   {nhom:'B · Thanh điệu',zh:'辨声调',vi:'Bảng khoanh thanh điệu',mo:'Nghe từng âm, đánh dấu vào cột thanh em nghe được.',so:10,lam:bangThanh},
   {zh:'标声调',vi:'Nghe và đánh thanh điệu',mo:'Nghe từ hai âm tiết, chọn thanh cho từng âm tiết.',so:8,
    lam:function(ds,ghi){loc(HAI,capTu,8).slice(0,8).forEach(function(w){
      var s=w.split(' '),c=cau(ds,[w]),da=[],hs=[];
      s.forEach(function(a,r){var g=boDau(a),h=el('div','hang');h.appendChild(el('span',null,g[0]));hs[r]=h;
        [1,2,3,4].forEach(function(t,i){var b=o(datThanh(g[0],t),'p thanh',function(){
          da[r]=i+1;[].forEach.call(h.querySelectorAll('button'),function(x){x.classList.remove('chon-')});b.classList.add('chon-');
          if(da[0]&&da[1]){var dung=true;s.forEach(function(a2,k){var d=boDau(a2)[1],l=hs[k].querySelectorAll('button');[].forEach.call(l,function(x,j){x.disabled=true;x.classList.remove('chon-');if(j===d-1)x.classList.add('dung')});if(da[k]!==d){l[da[k]-1].classList.add('sai');dung=false}});
            giai(c.giai,'<b>'+w.replace(' ','')+'</b>');ghi(dung)}});h.appendChild(b)});
        c.than.appendChild(h)});c.xep()})}},
   {zh:'声调组合',vi:'Tổ hợp thanh',mo:'Cho sẵn âm tiết đầu. Nghe rồi chọn âm tiết đi sau.',so:8,lam:toHop},
   {nhom:'C · Điền chỗ trống',zh:'填韵母声调',vi:'Điền vận mẫu và thanh',mo:'Nghe từ, chọn vận mẫu và thanh còn thiếu ở âm tiết thứ hai.',so:6,lam:dien},
   {nhom:'D · Nghe đối chiếu',zh:'听和看',vi:'Nghe và xem có khớp không',mo:'Đọc pinyin trên màn hình, nghe, rồi cho biết âm nghe được có đúng như chữ viết không.',so:8,
    lam:function(ds,ghi){loc(CAP,capCapTu,8).slice(0,8).forEach(function(p){
      p=tron(p);var khop=Math.random()<.5,doc=khop?p[0]:p[1],c=cau(ds,[doc]);c.than.appendChild(el('div','py',p[0]));
      var cap=nutCap(['Khớp','Không khớp'],['tick','sai'],khop?0:1,function(ok){giai(c.giai,khop?'Đúng là <b>'+doc+'</b>':'Âm vừa nghe là <b>'+doc+'</b>');if(!khop){var b=o(p[0],'p',function(){phat([p[0]])});c.giai.appendChild(document.createTextNode(' · nghe thử '));c.giai.appendChild(b)}ghi(ok)});c.than.appendChild(cap);c.xep()})}},
   {zh:'辨词语',vi:'Chọn từ nghe được',mo:'Hai từ gần giống nhau. Nghe rồi chọn từ em nghe được.',so:8,lam:chonTu},
   {zh:'排顺序',vi:'Nghe và xếp thứ tự',mo:'Bấm loa nghe liền bốn từ, rồi bấm các từ theo đúng thứ tự đã nghe.',so:3,
    lam:function(ds,ghi){var kho=loc(HAI,capTu,12);[0,1,2].filter(function(n){return kho.length>=n*4+4}).forEach(function(n){
      var bon=kho.slice(n*4,n*4+4),thutu=tron(bon),c=cau(ds,thutu),chon=[],h=el('div','hang');
      var lai=o('Chọn lại','',function(){chon=[];[].forEach.call(h.querySelectorAll('button'),function(x){x.disabled=false;x.classList.remove('chon-');x.textContent=x.dataset.t})});
      bon.forEach(function(w){var t=w.replace(' ',''),b=o(t,'p',function(){
        chon.push(w);b.disabled=true;b.classList.add('chon-');b.textContent=chon.length+'. '+t;
        if(chon.length===4){var ok=true;[].forEach.call(h.querySelectorAll('button'),function(x){var i=chon.map(function(y){return y.replace(' ','')}).indexOf(x.dataset.t);x.classList.remove('chon-');x.classList.add(chon[i]===thutu[i]?'dung':'sai');if(chon[i]!==thutu[i])ok=false});
          lai.remove();giai(c.giai,'Thứ tự đúng: <b>'+thutu.map(function(w){return w.replace(' ','')}).join(' → ')+'</b>');ghi(ok)}});b.dataset.t=t;h.appendChild(b)});
      c.than.appendChild(h);c.than.appendChild(lai);c.xep()})}},
   {nhom:'E · Biến âm',zh:'轻声',vi:'Thanh nhẹ hay có thanh điệu',mo:'Nghe từ hai âm tiết: âm tiết thứ hai đọc nhẹ hay đọc đủ thanh?',so:8,
    lam:function(ds,ghi){tron(loc(NHE,capTu,4).slice(0,4).map(function(w){return [w,0]}).concat(loc(DU,capTu,4).slice(0,4).map(function(w){return [w,1]}))).forEach(function(x){
      var c=cau(ds,[x[0]]);c.than.appendChild(nutCap(['Thanh nhẹ','Có thanh điệu'],['la','thanh-dieu'],x[1],function(ok){giai(c.giai,'<b>'+py(x[0])+'</b>');ghi(ok)}));c.xep()})}},
   {zh:'变调',vi:'Biến điệu 不 và thanh 3',mo:'Nghe rồi chọn cách đọc đúng của âm tiết đầu.',so:8,
    lam:function(ds,ghi){
      var l=loc(BU,capTu,4).slice(0,4).map(function(w){return {w:w,hoi:'bu + '+w.split(' ')[1],chon:['bù (thanh 4)','bú (thanh 2)'],dung:w.indexOf('bú')===0?1:0,vi:w.indexOf('bú')===0?'不 đứng trước thanh 4 đọc là bú.':'Không đứng trước thanh 4 thì 不 vẫn đọc bù.'}})
        .concat(loc(BA3,capTu,2).slice(0,2).map(function(w){return {w:w,hoi:w.replace(' ',''),chon:['Đọc như thanh 2','Đọc nửa thanh 3'],dung:0,vi:'Hai thanh 3 liền nhau: âm trước đọc thành thanh 2 (vẫn viết dấu thanh 3).'}}),
                loc(NUA,capTu,2).slice(0,2).map(function(w){return {w:w,hoi:w.replace(' ',''),chon:['Đọc như thanh 2','Đọc nửa thanh 3'],dung:1,vi:'Thanh 3 đứng trước thanh 1, 2, 4 đọc nửa thanh 3.'}}));
      tron(l).forEach(function(x){var c=cau(ds,[x.w]);c.than.appendChild(el('div','py',x.hoi));c.than.appendChild(hang(x.chon,x.dung,'',function(ok){giai(c.giai,x.vi);ghi(ok)}));c.xep()})}},
   {zh:'听短语',vi:'Nghe cụm từ',mo:'Nghe một cụm hai từ, chọn cụm em nghe được.',lam:cumTu},
   {zh:'听句子',vi:'Nghe câu, chọn câu',mo:'Nghe cả câu rồi chọn câu pinyin đúng.',lam:chonCau},
   {zh:'句中填音节',vi:'Điền âm tiết trong câu',mo:'Nghe câu, chọn âm tiết còn thiếu ở chỗ gạch.',lam:dienCau},
   {zh:'句中标声调',vi:'Đánh thanh điệu trong câu',mo:'Nghe câu, chọn thanh cho âm tiết được gạch dưới.',lam:thanhCau},
   {nhom:'F · Luyện nói',zh:'录音对比',vi:'Đọc từ, ghi âm và đối chiếu',mo:'Nghe mẫu (loa), bấm Ghi âm rồi đọc, sau đó bấm Đối chiếu để nghe mẫu và giọng mình liền nhau. Bản ghi chỉ nằm trên máy em; muốn gửi cho giảng viên thì dùng khung ở cuối bài.',so:8,dem:'Đã ghi ',lam:ghiAm(function(){return tron(HAI).slice(0,5).concat(tron(BA3).slice(0,2),tron(NHE).slice(0,1))})},
   {zh:'句子跟读',vi:'Đọc câu, ghi âm và đối chiếu',mo:'Nghe cả câu theo băng bài khoá, bấm Ghi âm rồi đọc, sau đó bấm Đối chiếu để so ngữ điệu và nhịp ngắt.',so:8,dem:'Đã ghi ',lam:ghiAm(function(){return tron(DAI).slice(0,8)})}
  ];
  var goc=document.getElementById('cac-bai');
  /* link giao bài (?nv=, v:'luyen', b:[số bài]): chỉ hiện các bài được giao, đề giống nhau cho cả lớp */
  var NV_=window.NV&&NV.dangLam?NV._.nhiem():null, GIAO=NV_&&NV_.v==='luyen'&&NV_.b&&NV_.b.length?NV_.b:null, MUC=[], PHAN_GIAO=[];
  function hatGiong(chuoi){var h=2166136261;for(var i=0;i<chuoi.length;i++){h^=chuoi.charCodeAt(i);h=Math.imul(h,16777619)}
    return function(){h=Math.imul(h^(h>>>15),h|1);h^=h+Math.imul(h^(h>>>7),h|61);return((h^(h>>>14))>>>0)/4294967296}}
  function veBai(noi,b,n){
    var s=el('div','card bai');s.id='bai-'+(n+1);s.innerHTML='<h3><span class="zh"></span></h3><p class="mota"></p><div class="ds"></div><div class="cuoi"><span></span></div>';
    var h=s.querySelector('h3');h.firstChild.textContent=b.zh;h.appendChild(document.createTextNode('Bài '+(n+1)+' — '+b.vi));
    s.querySelector('p').textContent=b.mo;
    h.textContent='';h.appendChild(el('span','so',String(n+1)));var ten=el('span','ten',b.vi);ten.appendChild(el('span','zh',b.zh));h.appendChild(ten);
    var tien=el('div','tien'),vach=el('i');tien.appendChild(vach);s.insertBefore(tien,s.querySelector('.ds'));
    var ds=s.querySelector('.ds'),kq=s.querySelector('.cuoi span'),vua=null,dong_=null,bam_=null,don=[];
    ds.addEventListener('click',function(e){var c=e.target.closest('.cau');if(c)vua=c;dong_=e.target.closest('tr');bam_=e.target.closest('button')},true);
    function de(){var ngauNhien=Math.random;if(GIAO)Math.random=hatGiong(NV_.i+'|'+n);luot++;may.pause();dungThu();ds.textContent='';var d=0,lam=0,so=0,dem=b.dem||'Đúng ';function viet(){kq.textContent=dem+d+' / '+so;vach.style.width=(so?100*lam/so:0)+'%';s.classList.toggle('xong',so>0&&lam>=so)}
      b.lam(ds,function(ok){lam++;if(ok)d++;viet();
        if(GIAO){var u=don.indexOf(don.indexOf(dong_)>=0?dong_:vua);if(u>=0)NV.ghi('b'+(n+1)+'-'+(u+1),{xong:true,dung:b.dem?null:ok,tl:bam_?(bam_.textContent||bam_.getAttribute('aria-label')||''):''})}
        if(!vua)return;var cu=vua.querySelector('.khen');if(cu)cu.remove();
        var than=vua.querySelector('.than'),k=cuoiNheo(ok,!!b.dem);
        if(than)than.insertBefore(k,than.querySelector(':scope>.giai:last-child'));else vua.appendChild(k)});
      var c=ds.querySelectorAll('.cau'),dong=ds.querySelectorAll('table.bk tr').length;
      so=/bangVan|bangThanh/.test(b.lam.name)?dong-1:b.lam.name==='bangSo'?1:c.length;viet();s.hidden=!c.length;
      Math.random=ngauNhien;
      don=/bangVan|bangThanh/.test(b.lam.name)?[].slice.call(ds.querySelectorAll('table.bk tr'),1):[].slice.call(c)}
    var doi=o('','doi',de);nutIc(doi,'lai','Đổi đề');s.querySelector('.cuoi').appendChild(doi);noi.appendChild(s);de();
    if(GIAO){doi.remove();PHAN_GIAO.push({el:s,name:'Bài '+(n+1)+' · '+b.vi});don.forEach(function(x,k){MUC.push({id:'b'+(n+1)+'-'+(k+1),el:x,label:'Bài '+(n+1)+' · câu '+(k+1)})})}
  }
  /* bốn nhóm theo dạng bài; mỗi nhóm một khối gập, bài chỉ dựng khi mở khối */
  var NHOM=[
    ['nhan-am','A · Nghe nhận âm','Thanh mẫu và vận mẫu',['辨声母','辨韵母','听拼声母','听拼韵母','韵母表','填拼音表'],'听'],
    ['thanh-dieu','B · Thanh điệu và biến âm','Thanh, tổ hợp thanh, thanh nhẹ, biến điệu',['辨声调','标声调','声调组合','轻声','变调'],'调'],
    ['nghe-tu','C · Nghe từ','Đối chiếu, chọn từ, xếp thứ tự, điền chỗ trống',['听和看','辨词语','排顺序','填韵母声调'],'词'],
    ['cum-cau','D · Nghe cụm từ, câu','Câu lấy từ băng bài khoá',['听短语','听句子','句中填音节','句中标声调'],'句'],
    ['noi','E · Luyện nói','Đọc, ghi âm và đối chiếu',['录音对比','句子跟读'],'说']];
  var so=0, KHOI=NHOM.map(function(g){
    /* cùng kiểu đầu mục với Phần 1–4: biểu ngữ màu, chữ Hán mờ; bấm để mở / gập */
    var k=el('section','khoi k-'+g[0]);k.id=g[0];
    var h=el('h2'),nut=el('button','mo'),than=el('div','khoi-than');nut.type='button';than.hidden=true;
    nut.appendChild(el('b',null,g[1]));nut.appendChild(el('small',null,g[2]+' · '+g[3].filter(function(z,i){return !GIAO||GIAO.indexOf(so+i+1)>=0}).length+' bài'));
    h.appendChild(nut);var wm=el('span','zh',g[4]);wm.setAttribute('aria-hidden','true');h.appendChild(wm);
    k.appendChild(h);k.appendChild(than);goc.appendChild(k);
    var dau=so; so+=g[3].length;
    var dung=false;
    function dat(mo){than.hidden=!mo;nut.setAttribute('aria-expanded',mo);if(mo&&!dung){dung=true;
      g[3].forEach(function(zh,i){if(!GIAO||GIAO.indexOf(dau+i+1)>=0)veBai(than,BAI.filter(function(b){return b.zh===zh})[0],dau+i)})}}
    nut.onclick=function(){dat(than.hidden)};
    nut.setAttribute('aria-expanded',false);
    k.moNgay=function(){dat(true)};
    k.ds={id:g[0],ten:g[1],bai:g[3].map(function(zh,i){var b=BAI.filter(function(x){return x.zh===zh})[0];return{n:dau+i+1,zh:zh,vi:b.vi}}).filter(function(x){return!GIAO||GIAO.indexOf(x.n)>=0})};
    return k;
  });
  /* mục lục: cột trái trên máy tính, thanh ngang trên điện thoại */
  window.NA_LUYEN=KHOI.map(function(k){return k.ds});
  /* mục lục cùng kiểu Phần 1–4: đầu 目录 + vạch tiến độ, nhóm có biểu tượng tròn, bài là viên nhỏ */
  var MAU={'nhan-am':['辨音','#4E86C8','tai-nghe'],'thanh-dieu':['声调','#7C6BD6','thanh-dieu'],'nghe-tu':['听词语','#2E9E73','loa'],'cum-cau':['听句子','#D9813F','hoi-thoai'],'noi':['朗读','#D25A62','mic']};
  var ml=el('nav','p5-ml');ml.setAttribute('aria-label','Mục lục');
  var dau=el('div','p5-dau');dau.innerHTML='<p><span lang="zh">目录</span>Mục lục bài học</p><i><b></b></i>';ml.appendChild(dau);
  dau.setAttribute('role','button');dau.tabIndex=0;dau.title='Về đầu trang';function lenDau(){scrollTo({top:0,behavior:'smooth'})}dau.addEventListener('click',lenDau);dau.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();lenDau()}});
  var cuon=el('div','p5-cuon');ml.appendChild(cuon);
  function moNhom(nh){[].forEach.call(cuon.children,function(x){x.classList.toggle('mo',x===nh);x.classList.toggle('on',x===nh)})}
  KHOI.forEach(function(k){if(!k.ds.bai.length){k.hidden=true;return}
    var m=MAU[k.id],nh=el('div','p5-nhom'),a=el('a','p5-ten'),con=el('div','p5-con');nh.setAttribute('data-k',k.id);nh.style.setProperty('--m',m[1]);a.href='#'+k.id;
    a.innerHTML='<span class="p5-ic"><svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#'+m[2]+'"></use></svg></span><span class="p5-chu"><b lang="zh"></b><small></small></span><em aria-hidden="true">▾</em>';
    a.querySelector('b').textContent=m[0];a.querySelector('small').textContent=k.ds.ten.replace(/^[A-E] · /,'');
    a.onclick=function(e){e.preventDefault();if(e.target.tagName==='EM'){nh.classList.toggle('mo');return}moNhom(nh);k.moNgay();k.scrollIntoView({behavior:'smooth'})};
    k.ds.bai.forEach(function(x){var l=el('a','p5-bai',x.n+'. '+x.vi);l.href='#bai-'+x.n;l.setAttribute('data-n',x.n);
      l.onclick=function(e){e.preventDefault();k.moNgay();var t=document.getElementById('bai-'+x.n);if(t)t.scrollIntoView({behavior:'smooth'})};con.appendChild(l)});
    nh.appendChild(a);nh.appendChild(con);cuon.appendChild(nh)});
  ml.appendChild(el('p','p5-chan','Giảng viên:\nThS. Lã Thị Thuỳ Phương'));
  var chinh=document.querySelector('main.wrap'),khung=el('div','p5-khung');chinh.parentNode.insertBefore(khung,chinh);khung.appendChild(ml);khung.appendChild(chinh);
  if(cuon.firstChild)moNhom(cuon.firstChild);
  var vach=dau.querySelector('i b'),dangO=null;
  function ve(){var n=null,kh=null;[].forEach.call(document.querySelectorAll('.card.bai'),function(c){var r=c.getBoundingClientRect();if(r.height&&r.top<innerHeight*.4){n=c.id.slice(4);kh=c.closest('.khoi')}});
    [].forEach.call(ml.querySelectorAll('.p5-bai'),function(l){l.classList.toggle('day',l.getAttribute('data-n')===n)});
    if(kh&&kh.id!==dangO){dangO=kh.id;var nh=cuon.querySelector('[data-k="'+kh.id+'"]');if(nh){moNhom(nh);if(cuon.scrollWidth>cuon.clientWidth)cuon.scrollLeft=nh.offsetLeft-cuon.offsetLeft-8}}
    var h=document.documentElement.scrollHeight-innerHeight;vach.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%'}
  addEventListener('scroll',ve,{passive:true});addEventListener('resize',ve);ve();
  if(GIAO){KHOI.forEach(function(k){if(k.ds.bai.length)k.moNgay()});
    NV.bat({title:'Ngữ âm · Luyện tập tổng hợp (bài '+GIAO.join(', ')+')',sections:PHAN_GIAO,items:MUC});
  }else{
    var chon=KHOI.filter(function(k){return location.hash==='#'+k.id})[0];
    (chon||KHOI[0]).moNgay();
    if(chon)chon.scrollIntoView();
  }
})();
