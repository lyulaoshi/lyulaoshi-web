/* Hộp Ngữ âm — bài "Luyện tai" cuối mỗi phần: Giống hay khác · Âm nào khác · Nghe thứ tự · Thanh điệu · Ghép âm (4 câu mỗi kiểu). Tiếng giáo trình Hán ngữ (am-na). */
(function(){
  var M=window.NA_TIENG, muc=document.getElementById('bai-tap'), h=document.querySelector('header[data-p]');
  var N=+((h&&h.dataset.p)||(location.pathname.match(/phan-(\d)/)||[])[1]); if(!M||!muc||!(N>=1&&N<=4)) return;
  var PHAN=[['b p m f d t n l','a o e i u ü ai ei ao ou'],['g k h','an ang en eng ong'],['j q x','ia ie iao iu ian iang in ing iong üe üan ün'],['z c s zh ch sh r','ua uo uai ui uan un uang ueng er']];
  var DAU='b p|d t|g k|k h|n l|m n|f h|j q|q x|j x|z c|c s|z s|zh ch|ch sh|sh r|z zh|c ch|s sh|j zh|q ch|x sh|r l'.split('|').map(function(s){return s.split(' ')});
  var VAN='an ang|en eng|in ing|ian iang|uan uang|un ong|ai ei|ao ou|e o|u ü|i ü|ia ie|ie üe|uan üan|un ün|a e|ong eng|iao iu|ui uai|ua uo|an en|ang eng'.split('|').map(function(s){return s.split(' ')});
  var ZERO={yi:'i',ya:'ia',ye:'ie',yao:'iao',you:'iu',yan:'ian',yin:'in',yang:'iang',ying:'ing',yong:'iong',yu:'ü',yue:'üe',yuan:'üan',yun:'ün',wu:'u',wa:'ua',wo:'uo',wai:'uai',wei:'ui',wan:'uan',wen:'un',wang:'uang',weng:'ueng'};
  function tach(s){ if(ZERO[s]) return ['',ZERO[s]]; var m=s.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/), d=m?m[1]:'', v=s.slice(d.length);
    if(d&&'jqx'.indexOf(d)>=0&&v[0]==='u') v='ü'+v.slice(1); return [d,v]; }
  var capD={'':1},capV={}; PHAN.forEach(function(p,i){p[0].split(' ').forEach(function(x){capD[x]=i+1});p[1].split(' ').forEach(function(x){capV[x]=i+1})});
  function cap(a){return Math.max(capD[a[0]]||9,capV[a[1]]||9)}
  var bang={}; Object.keys(M.s).forEach(function(s){var a=tach(s);if(cap(a)<9) bang[a[0]+'|'+a[1]]={chu:s,f:M.s[s],c:cap(a),d:a[0],v:a[1]}});

  /* cặp dễ lẫn của phần N: một âm mới của phần này, âm kia đã học */
  var CAP=[], co={};
  function them(a,b){ if(!a||!b||a.chu===b.chu||a.f===b.f||Math.max(a.c,b.c)!==N) return; var k=[a.chu,b.chu].sort().join('/'); if(!co[k]){co[k]=1;CAP.push([a,b])} }
  Object.keys(bang).forEach(function(k){var x=bang[k];
    DAU.forEach(function(g){ if(g[0]===x.d) them(x,bang[g[1]+'|'+x.v]) });
    VAN.forEach(function(g){ if(g[0]===x.v) them(x,bang[x.d+'|'+g[1]]) });
  });
  /* cặp khác thanh điệu */
  var DT=['̄','́','̌','̀'], theoGoc={};
  Object.keys(M.t).forEach(function(t){var d=t.normalize('NFD'),k=0;DT.forEach(function(c,i){if(d.indexOf(c)>=0){k=i+1;d=d.replace(c,'')}});
    var s=d.normalize('NFC'),a=tach(s); if(k&&cap(a)===N)(theoGoc[s]=theoGoc[s]||[]).push({chu:t,f:M.t[t]})});
  var CAPT=[]; Object.keys(theoGoc).forEach(function(s){var l=theoGoc[s];for(var i=0;i<l.length;i++)for(var j=i+1;j<l.length;j++)if(l[i].f!==l[j].f)CAPT.push([l[i],l[j]])});
  if(CAP.length<6) return;

  function tron(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
  /* âm đơn của phần N để hỏi thanh điệu và ghép âm */
  var CO_T=[]; Object.keys(theoGoc).forEach(function(g){theoGoc[g].forEach(function(x){var d=x.chu.normalize('NFD');DT.forEach(function(c,i){if(d.indexOf(c)>=0)CO_T.push({chu:x.chu,f:x.f,k:i})})})});
  var MOI=Object.keys(bang).map(function(k){return bang[k]}).filter(function(x){return x.c===N&&x.d});
  function nhieu(dung,nhom,ca,hop){ /* 4 lựa chọn: đáp án + âm dễ lẫn, thiếu thì lấy âm đã học */
    var l=[]; nhom.forEach(function(g){if(g.indexOf(dung)>=0)g.forEach(function(k){if(k!==dung&&hop[k]<=N&&l.indexOf(k)<0)l.push(k)})});
    l=tron(l); tron(ca).forEach(function(k){if(l.length<3&&k!==dung&&l.indexOf(k)<0)l.push(k)});
    return tron([dung].concat(l.slice(0,3)));
  }
  function soan(){
    var c=tron(CAP), t=tron(CAPT), i=0, ra=[];
    function lay(coThanh){ var p=coThanh&&t.length?t.pop():c[i++%c.length]; return tron(p) }
    var giong=tron([1,1,0,0]);
    giong.forEach(function(g,k){var p=lay(k===1);ra.push({loai:'giong',phat:g?[p[0],p[0]]:p,dung:g?0:1,chon:['Giống nhau','Khác nhau'],xem:g?[p[0]]:p})});
    [0,1,2,3].forEach(function(k){var p=lay(k===1),vt=Math.random()*3|0,d=[p[0],p[0],p[0]];d[vt]=p[1];ra.push({loai:'le',phat:d,dung:vt,chon:['Âm 1','Âm 2','Âm 3'],xem:p})});
    [0,1,2,3].forEach(function(k){var p=lay(k===2),dung=Math.random()*2|0,d=dung?[p[1],p[0]]:[p[0],p[1]];ra.push({loai:'thutu',phat:d,dung:dung,chon:[p[0].chu+' → '+p[1].chu,p[1].chu+' → '+p[0].chu],xem:p,py:true})});
    tron(CO_T).slice(0,4).forEach(function(a){ra.push({loai:'thanh',phat:[a],dung:a.k,chon:['Thanh 1 ˉ','Thanh 2 ˊ','Thanh 3 ˇ','Thanh 4 ˋ'],xem:[a]})});
    var caD=PHAN.slice(0,N).join().split(/[ ,]/), dauN=PHAN[N-1][0].split(' '), vanN=PHAN[N-1][1].split(' ');
    tron(MOI).slice(0,4).forEach(function(a){
      var d=nhieu(a.d,DAU,dauN,capD), v=nhieu(a.v,VAN,vanN,capV);
      ra.push({loai:'ghep',phat:[a],hang:[{ten:'Thanh mẫu',chon:d,dung:d.indexOf(a.d)},{ten:'Vận mẫu',chon:v,dung:v.indexOf(a.v)}],xem:[a],py:true});
    });
    return ra;
  }
  var HOI={giong:'Hai âm vừa nghe giống nhau hay khác nhau?',le:'Ba âm, có một âm khác hai âm còn lại. Âm số mấy?',thutu:'Em nghe thấy thứ tự nào?',thanh:'Âm vừa nghe mang thanh mấy?',ghep:'Ghép lại âm vừa nghe: chọn thanh mẫu và vận mẫu.'};
  var NHOM={giong:'Giống hay khác',le:'Âm nào khác',thutu:'Nghe thứ tự',thanh:'Nghe thanh điệu',ghep:'Nghe và ghép âm'};

  var css=document.createElement('style');
  css.textContent='.nlt-ds{display:grid;gap:10px;margin:10px 0}'
   +'.nlt-cau{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center;border:1.5px solid var(--line);border-radius:16px;padding:12px 14px}'
   +'.nlt-nghe{grid-row:span 3;width:52px;height:52px;border-radius:50%;border:0;background:var(--ps,#eee);color:var(--pd,#444);cursor:pointer;display:grid;place-items:center;font-size:24px;align-self:start}'
   +'.nlt-nghe.dang{outline:3px solid var(--pc,#888)}'
   +'.nlt-hoi{margin:0!important;font-size:15px!important;font-weight:700;color:var(--ink)}'
   +'.nlt-chon{display:flex;flex-wrap:wrap;gap:8px}'
   +'.nlt-chon button,.nlt-xem button{font:700 16px/1.2 "Be Vietnam Pro",system-ui,sans-serif;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 16px;cursor:pointer}'
   +'.nlt-py .nlt-chon button,.nlt-xem button{font-family:PinyinViet,"Be Vietnam Pro",sans-serif;font-size:21px;padding:5px 16px}'
   +'.nlt-chon button.nlt-thanh{display:inline-flex;align-items:center;gap:7px;padding:6px 14px 6px 10px;font-size:17px}'
   +'.nlt-thanh svg{width:38px;height:30px;flex:none;fill:none;stroke:var(--tc);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}'
   +'.nlt-thanh.dung svg{stroke:#1C8A5F}.nlt-thanh.sai svg{stroke:var(--coral-deep,#C0434E)}'
   +'.nlt-chon button:disabled{cursor:default;opacity:.55}'
   +'.nlt-chon button.dung{opacity:1;border-color:#1C8A5F;color:#1C8A5F;box-shadow:0 0 0 2px #1C8A5F}'
   +'.nlt-chon button.sai{opacity:1;border-color:var(--coral-deep,#C0434E);color:var(--coral-deep,#C0434E);text-decoration:line-through}'
   +'.nlt-xem{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14px;color:var(--muted)}'
   +'.nlt-xem:empty{display:none}'
   +'.nlt-nhom{margin:8px 0 0;font-weight:800;font-size:15px;color:var(--pd,#444)}'
   +'.nlt-chon.nlt-hang{align-items:center}.nlt-hang span{font-size:13px;font-weight:700;color:var(--muted);min-width:80px}'
   +'.nlt-chon button.dang-chon{border-color:var(--pc,#888);background:var(--ps,#eee)}';
  document.head.appendChild(css);

  var so=[].filter.call(muc.querySelectorAll('h3'),function(x){return /Bài \d/.test(x.textContent)}).length+1;
  var the=document.createElement('div'); the.className='card';
  the.innerHTML='<h3><svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#tai-nghe"></use></svg> Bài '+so+' — Luyện tai: phân biệt âm</h3>'
    +'<p style="font-size:15px;color:var(--muted)">Bấm loa để nghe (nghe lại bao nhiêu lần cũng được), rồi chọn. Mỗi lần "Đổi đề" sẽ ra câu khác.</p>'
    +'<div class="nlt-ds"></div><div class="quizBtns" style="justify-content:flex-start"><button type="button" class="btn btn-outline">↺ Đổi đề</button></div>'
    +'<div class="scoreLine">Kết quả: <b>0</b> / 20 câu đúng</div>';
  muc.appendChild(the);
  var ds=the.querySelector('.nlt-ds'), diem=the.querySelector('.scoreLine b'), may=new Audio(), luot=0, nutDang=null;
  function dung(){ luot++; may.pause(); if(nutDang) nutDang.classList.remove('dang') }
  function phat(files,nut){
    dung(); var id=luot, i=0; nutDang=nut; if(nut) nut.classList.add('dang');
    (function tiep(){ if(id!==luot) return; if(i>=files.length){ if(nut) nut.classList.remove('dang'); return }
      may.src='/chung/am-na/'+files[i++].f; may.onended=function(){setTimeout(tiep,450)};
      var p=may.play(); if(p) p.catch(function(){ if(nut) nut.classList.remove('dang') }) })();
  }
  /* tiếng khác trên trang bắt đầu phát thì dừng chuỗi đang đọc */
  document.addEventListener('play',function(){dung()},true);
  function de(){
    dung(); ds.textContent=''; var d=0; diem.textContent=0;
    var truoc='';
    soan().forEach(function(q){
      if(q.loai!==truoc){truoc=q.loai;var td=document.createElement('p');td.className='nlt-nhom';td.textContent=NHOM[q.loai];ds.appendChild(td)}
      var el=document.createElement('div'); el.className='nlt-cau'+(q.py?' nlt-py':'');
      el.innerHTML='<button type="button" class="nlt-nghe" aria-label="Nghe"><svg class="lli" aria-hidden="true"><use href="/chung/ic.svg?v=6fb322a0#loa"></use></svg></button><p class="nlt-hoi"></p><div class="nlt-chon"></div><div class="nlt-xem"></div>';
      el.querySelector('.nlt-hoi').textContent=HOI[q.loai];
      var nghe=el.querySelector('.nlt-nghe'), chon=el.querySelector('.nlt-chon'), xem=el.querySelector('.nlt-xem');
      nghe.onclick=function(){phat(q.phat,nghe)};
      function xong(ok){
        if(ok) diem.textContent=++d;
        xem.appendChild(document.createTextNode(q.xem.length>1?'Nghe so:':'Âm đó là:'));
        q.xem.forEach(function(a){var n=document.createElement('button');n.type='button';n.textContent=a.chu;n.onclick=function(){phat([a])};xem.appendChild(n)});
      }
      function nut(hop,t,bam){var b=document.createElement('button');b.type='button';b.onclick=bam;
        var m=/^Thanh ([1-4])/.exec(t);
        if(m){var k=+m[1];b.className='nlt-thanh';b.style.setProperty('--tc',['#E0545F','#2E9E73','#3B87D6','#7C6BD6'][k-1]);   /* vẽ đường nét thanh điệu thay cho dấu nhỏ */
          b.innerHTML='<svg viewBox="0 0 40 32" aria-hidden="true"><path d="'+['M5 8H35','M6 26L34 6','M6 14L15 26L35 6','M7 5L33 27'][k-1]+'"/></svg><span></span>';b.lastChild.textContent='Thanh '+k;b.setAttribute('aria-label','Thanh '+k)}
        else b.textContent=t;
        hop.appendChild(b);return b}
      function cham(hop,dungSo,chonSo){var l=hop.querySelectorAll('button');[].forEach.call(l,function(x,j){x.disabled=true;x.classList.remove('dang-chon');if(j===dungSo)x.classList.add('dung')});if(chonSo!==dungSo)l[chonSo].classList.add('sai')}
      if(q.hang){ var da=[], hop=[];
        q.hang.forEach(function(h,r){
          var o=r?document.createElement('div'):chon; o.className='nlt-chon nlt-hang';
          if(r) el.insertBefore(o,xem);
          var ten=document.createElement('span');ten.textContent=h.ten;o.appendChild(ten);hop[r]=o;
          h.chon.forEach(function(t,i){var b=nut(o,t,function(){
            da[r]=i; [].forEach.call(o.querySelectorAll('button'),function(x){x.classList.remove('dang-chon')}); b.classList.add('dang-chon');
            if(da[0]!=null&&da[1]!=null){q.hang.forEach(function(h2,k){cham(hop[k],h2.dung,da[k])});xong(q.hang.every(function(h2,k){return da[k]===h2.dung}))}
          })});
        });
        nghe.style.gridRow='span 4';
      } else q.chon.forEach(function(t,i){nut(chon,t,function(){cham(chon,q.dung,i);xong(i===q.dung)})});
      ds.appendChild(el);
    });
  }
  the.querySelector('.quizBtns button').onclick=de; de();
})();
