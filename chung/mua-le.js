/* Logo theo mùa lễ hội (22/11/2026). Logo gốc giữ nguyên; trong mùa lễ, script này phủ thêm lớp trang trí vẽ tay
   (SVG, không emoji) lên hình hộp 哈喽 ở đầu trang chủ + món nhỏ lên logo thanh đầu trang + biểu tượng tab trình duyệt.
   Thêm mùa mới: thêm 1 mục vào MUA (tu/den = "tháng-ngày", tính cả 2 đầu; kieu = kiểu đang dùng) + hình trong VE + CSS trong mua-le.css.
   Mùa vắt qua năm mới thì tu > den (vd 12-27 → 01-10).
   Xem thử ngoài mùa: ?mua=giang-sinh hoặc ?mua=nam-moi (kiểu đang chọn), ?mua=giang-sinh&kieu=3 (xem kiểu khác); tắt hẳn: ?mua=khong. */
(function(){
  var MUA=[
    {ten:"giang-sinh",tu:"12-01",den:"12-26",kieu:5},  /* cô chốt kiểu 5 (tuần lộc giữa trời tuyết) 23/11/2026 */
    {ten:"nam-moi",tu:"12-27",den:"01-10",kieu:11}     /* cô chốt kiểu 11 ngày 27/12/2026 (bố cục kiểu 5 vẽ lại tinh hơn). Trước đó: */ /* Tết Dương lịch, vắt qua năm mới (tu > den); cô chốt kiểu 5 (pháo hoa + bóng bay số) 23/11/2026 */
  ];
  var q=(location.search.match(/[?&]mua=([\w-]+)/)||[])[1];
  var qk=(location.search.match(/[?&]kieu=(\d+)/)||[])[1];
  if(q==="khong")return;
  var d=new Date(),md=("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
  var mua=null;
  for(var i=0;i<MUA.length;i++){
    var m=MUA[i],trong=m.tu<=m.den?(md>=m.tu&&md<=m.den):(md>=m.tu||md<=m.den);
    if(q?m.ten===q:trong){mua=m;break}
  }
  if(!mua)return;

  /* ——— các mảnh vẽ dùng chung (khung toạ độ = khung .art 1508 x 1298) ——— */
  var TUYET_NAP='<path class="ml-tuyet" d="M352 664c40-26 92-6 138-18c52-14 96 8 150 2c58-6 104 10 160 8c62-2 110 22 170 22c50 0 100 22 136 30c14 4 18 18 4 22c-30-6-70-4-104 0c-40 4-74-10-112-6c-44 4-80-6-122-6c-46 0-84-8-128-6c-44 2-84-8-126-4c-40 4-76-6-112-2c-28 2-58-6-60-22c0-12 2-28 6-38z"/>';
  var MU_NHO='<path class="ml-do" d="M16 58c4-26 22-46 46-48c14-2 26 8 32 22c-8-6-18-6-22-2c-6 6-2 18 0 28z"/>'+
    '<path class="ml-vien" d="M10 60c16-6 50-8 66-2c4 2 4 12 0 14c-16-6-48-4-66 2c-4-2-4-12 0-14z"/>'+
    '<circle class="ml-vien" cx="94" cy="34" r="10"/>';
  function f(n){return Math.round(n)}

  /* vòng hoa lá thông ôm quanh bong bóng 哈喽 (chừa chỗ đuôi bong bóng) */
  function vongHoa(){
    var cx=770,cy=318,rx=394,ry=254,s="",N=40;
    for(var i=0;i<N;i++){
      var t=i/N*2*Math.PI,deg=t*180/Math.PI;
      if(deg>100&&deg<142)continue;
      var x=cx+rx*Math.cos(t),y=cy+ry*Math.sin(t),g=Math.atan2(ry*Math.cos(t),-rx*Math.sin(t))*180/Math.PI;
      s+='<ellipse class="ml-la1" cx="'+f(x)+'" cy="'+f(y)+'" rx="52" ry="22" transform="rotate('+f(g+30)+' '+f(x)+' '+f(y)+')"/>'+
         '<ellipse class="ml-la2" cx="'+f(x)+'" cy="'+f(y)+'" rx="48" ry="20" transform="rotate('+f(g-32)+' '+f(x)+' '+f(y)+')"/>';
    }
    for(i=0;i<N;i+=4){
      t=(i+2.5)/N*2*Math.PI;deg=t*180/Math.PI;
      if(deg>96&&deg<146)continue;
      x=cx+rx*Math.cos(t);y=cy+ry*Math.sin(t);
      s+='<circle class="ml-qua" cx="'+f(x-9)+'" cy="'+f(y+4)+'" r="17"/><circle class="ml-qua" cx="'+f(x+12)+'" cy="'+f(y-8)+'" r="16"/>';
    }
    return s;
  }
  /* dây đèn nháy võng 2 nhịp trước mặt hộp */
  function dayDen(){
    var nhip=[[268,884,520,1004,762,892],[762,892,1004,1004,1252,880]],day="",den="",mau=["do","vang","xanh","lam"],n=0;
    nhip.forEach(function(p){
      day+='M'+p[0]+' '+p[1]+'Q'+p[2]+' '+p[3]+' '+p[4]+' '+p[5];
      for(var k=1;k<=5;k++){
        var t=k/6,x=(1-t)*(1-t)*p[0]+2*(1-t)*t*p[2]+t*t*p[4],y=(1-t)*(1-t)*p[1]+2*(1-t)*t*p[3]+t*t*p[5],
            g=Math.atan2(2*(1-t)*(p[3]-p[1])+2*t*(p[5]-p[3]),2*(1-t)*(p[2]-p[0])+2*t*(p[4]-p[2]))*180/Math.PI;
        den+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(g)+')"><rect class="ml-chui" x="-12" y="0" width="24" height="20" rx="4"/>'+
             '<ellipse class="ml-den ml-'+mau[n%4]+'" style="--n:'+n+'" cx="0" cy="48" rx="23" ry="31"/></g>';
        n++;
      }
    });
    return '<path class="ml-day2" d="'+day+'"/>'+den;
  }


  /* sừng tuần lộc (CLS thay bằng lớp nét viền / nét màu) */
  var SUNG_T='<path class="CLS" d="M520 668C512 622 494 590 470 546c-8-16-14-30-18-48M507 620c23-18 41-34 53-64M490 590c-20-10-38-24-48-50M474 552c16-16 26-32 28-54"/>',
      SUNG_P='<path class="CLS" d="M1106 690c8-46 26-78 50-122c8-16 14-30 18-48M1119 642c-23-18-41-34-53-64M1136 612c20-10 38-24 48-50M1152 574c-16-16-26-32-28-54"/>';
  function SUNG(cls){
    return '<g transform="translate(520 668) scale(1.4) translate(-520 -668)">'+SUNG_T.replace(/CLS/g,"ml-sung-v")+SUNG_T.replace(/CLS/g,"ml-sung")+'</g>'+
           '<g transform="translate(1106 690) scale(1.4) translate(-1106 -690)">'+SUNG_P.replace(/CLS/g,"ml-sung-v")+SUNG_P.replace(/CLS/g,"ml-sung")+'</g>';
  }
  /* tai tuần lộc (2 góc nắp) */
  var TAI='<g transform="rotate(-32 430 668)"><path class="ml-tai" d="M486 668c-30-34-90-40-128-6c40 30 96 34 128 6z"/><path class="ml-tai2" d="M470 668c-24-18-58-20-82-4c26 16 58 18 82 4z"/></g>'+'<g transform="rotate(30 1196 692)"><path class="ml-tai" d="M1140 692c30-34 90-40 128-6c-40 30-96 34-128 6z"/><path class="ml-tai2" d="M1156 692c24-18 58-20 82-4c-26 16-58 18-82 4z"/></g>';
  /* bông tuyết 6 cánh vẽ tay */
  function BONG(x,y,r){
    var s="",i,a,c,e;
    for(i=0;i<6;i++){a=i*Math.PI/3;c=Math.cos(a);e=Math.sin(a);
      s+="M"+f(x)+" "+f(y)+"L"+f(x+r*c)+" "+f(y+r*e);
      var mx=x+r*.6*c,my=y+r*.6*e,b1=a+.7,b2=a-.7;
      s+="M"+f(mx)+" "+f(my)+"l"+f(r*.32*Math.cos(b1))+" "+f(r*.32*Math.sin(b1))+"M"+f(mx)+" "+f(my)+"l"+f(r*.32*Math.cos(b2))+" "+f(r*.32*Math.sin(b2));
    }
    return '<path class="ml-bongtuyet" style="transform-origin:'+f(x)+'px '+f(y)+'px" d="'+s+'"/>';
  }
  /* lớp tuyết ôm đỉnh bong bóng (ellipse cx,cy,rx,ry), mép dưới có giọt tuyết chảy */
  function capTuyet(cx,cy,rx,ry){
    var ngoai=[],trong=[],N=16,a0=200,a1=340,i,t,o;
    for(i=0;i<=N;i++){t=(a0+(a1-a0)*i/N)*Math.PI/180;o=12+8*Math.sin(i*2.3);
      ngoai.push([cx+(rx+o)*Math.cos(t),cy+(ry+o)*Math.sin(t)]);}
    for(i=N;i>=0;i--){t=(a0+(a1-a0)*i/N)*Math.PI/180;o=(i===0||i===N)?0:(i%3===1?-54:-26-6*Math.cos(i*1.9));
      trong.push([cx+(rx+o)*Math.cos(t),cy+(ry+o)*Math.sin(t)]);}
    var p=ngoai.concat(trong),d="M"+f(p[0][0])+" "+f(p[0][1]);
    for(i=1;i<p.length;i++){var m=[(p[i-1][0]+p[i][0])/2,(p[i-1][1]+p[i][1])/2];d+="Q"+f(p[i-1][0])+" "+f(p[i-1][1])+" "+f(m[0])+" "+f(m[1]);}
    d+="L"+f(p[p.length-1][0])+" "+f(p[p.length-1][1])+"Z";
    var bt="";for(i=2;i<=N-2;i++){t=(a0+(a1-a0)*i/N)*Math.PI/180;bt+=(i===2?"M":"L")+f(cx+(rx-4)*Math.cos(t))+" "+f(cy+(ry-4)*Math.sin(t));}
    return '<path class="ml-tuyet" d="'+d+'"/><path class="ml-bt" d="'+bt+'"/>';
  }


  /* —— Tết Dương lịch —— */
  /* năm mới: từ tháng 7 trở đi tính sang năm sau (xem thử trong tháng 11–12 vẫn ra đúng năm sắp tới) */
  var NAM=d.getFullYear()+(d.getMonth()>=6?1:0);
  /* pháo hoa: tia + chấm, nở theo vòng (--dl lệch nhịp) */
  function PHAO(x,y,r,mau,dl){
    var s="",c="",i,a,n=14;
    for(i=0;i<n;i++){a=i*2*Math.PI/n;
      s+="M"+f(x+r*.32*Math.cos(a))+" "+f(y+r*.32*Math.sin(a))+"L"+f(x+r*.86*Math.cos(a))+" "+f(y+r*.86*Math.sin(a));
      c+='<circle cx="'+f(x+r*Math.cos(a+.22))+'" cy="'+f(y+r*Math.sin(a+.22))+'" r="'+f(r*.05+3)+'"/>';}
    return '<g class="ml-phao ml-'+mau+'" style="transform-origin:'+f(x)+'px '+f(y)+'px;--dl:'+dl+'s"><path d="'+s+'"/>'+c+'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r*.09)+'"/></g>';
  }
  /* dây kim tuyến xoắn rủ xuống */
  function XOAN(x,y,dai,lech,mau){
    var s="M"+x+" "+y,k;for(k=0;k<dai;k++)s+="c"+lech+" 14 "+lech+" 34 0 44c"+(-lech)+" 10 "+(-lech)+" 30 0 44";
    return '<path class="ml-xoan ml-'+mau+'" d="'+s+'"/>';
  }


  /* ngôi sao 4 cánh lấp lánh */
  function SAO(x,y,r,mau,dl){
    return '<path class="ml-sao4 ml-'+mau+'" style="transform-origin:'+x+'px '+y+'px;--dl:'+(dl||0)+'s" d="M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'z"/>';
  }
  /* bảng lật số năm: 4 thẻ, thẻ cuối lật từ năm cũ sang năm mới */
  function BANG_LAT(){
    var cu=String(NAM-1),moi=String(NAM),s="",i,x;
    for(i=0;i<4;i++){x=456+i*160;
      s+='<rect class="ml-the2" x="'+x+'" y="886" width="140" height="160" rx="16"/>'+
         '<circle class="ml-khoen" cx="'+(x+36)+'" cy="886" r="9"/><circle class="ml-khoen" cx="'+(x+104)+'" cy="886" r="9"/>';
      if(cu[i]===moi[i])s+='<text class="ml-so2" x="'+(x+70)+'" y="1012">'+moi[i]+'</text>';
      else s+='<text class="ml-so2 ml-so-cu" x="'+(x+70)+'" y="1012">'+cu[i]+'</text><text class="ml-so2 ml-so-moi" x="'+(x+70)+'" y="1012">'+moi[i]+'</text>';
      s+='<path class="ml-gach" d="M'+(x+4)+' 966h132"/>';
    }
    return s;
  }
  /* bóng bay số (giấy bạc vàng) + dây buộc về nắp hộp */
  function BONG_SO(ch,x,y,goc,dx,dy,dl){
    return '<g class="ml-bay" style="--dl:'+dl+'s"><path class="ml-daybay" d="M'+x+' '+(y+96)+'Q'+f((x+dx)/2+(dx>x?-50:50))+' '+f((y+96+dy)/2)+' '+dx+' '+dy+'"/>'+
      '<text class="ml-so3" x="'+x+'" y="'+(y+80)+'" transform="rotate('+goc+' '+x+' '+y+')">'+ch+'</text>'+
      '<text class="ml-so3b" x="'+(x-14)+'" y="'+(y+66)+'" transform="rotate('+goc+' '+x+' '+y+')">'+ch+'</text></g>';
  }

  /* nón tiệc nhỏ cho logo thanh đầu trang */
  var NON_NHO='<path class="ml-non" d="M18 62L54 4l26 52z"/><circle class="ml-cham" cx="40" cy="44" r="5"/><circle class="ml-cham" cx="58" cy="34" r="4"/><circle class="ml-cham" cx="50" cy="18" r="3.5"/>'+
      '<path class="ml-vien-vang" d="M16 62c20-6 44-8 66-6"/><circle class="ml-vang2" cx="54" cy="4" r="9"/>';
  /* giấy màu + sao bung từ miệng hộp (kiểu bật nắp): mỗi mảnh bay tới (--tx,--ty) */
  function BUNG(){
    var s="",i,mau=["do","vang","lam","xanh","tim"],n=16;
    for(i=0;i<n;i++){
      var h=i<n/2?-1:1,j=i%(n/2),a=(h<0?(-178+j*5.5):(-2-j*5.5))*Math.PI/180,r=330+((i*53)%5)*60,tx=f(r*Math.cos(a)),ty=f(r*Math.sin(a)*1.1),
          st='style="--tx:'+tx+'px;--ty:'+ty+'px;--xoay:'+((i%2?1:-1)*(180+i*20))+'deg;--dl:'+(-(i%4)*.05).toFixed(2)+'s"';
      if(i%3===0)s+='<g class="ml-manh" '+st+'>'+SAO(780,690,52,mau[i%5])+'</g>';
      else if(i%3===1)s+='<g class="ml-manh" '+st+'><rect class="ml-'+mau[i%5]+'" x="760" y="680" width="40" height="22" rx="4"/></g>';
      else s+='<g class="ml-manh" '+st+'><circle class="ml-'+mau[i%5]+'" cx="780" cy="690" r="16"/></g>';
    }
    return s;
  }

  /* Tết Dương lịch: 3 chùm pháo hoa (kiểu 1) + chùm bóng bay số năm mới (kiểu 3) — kiểu 5 ghép 2 thứ này */
  var NM_PHAO=PHAO(185,150,118,"vang",0)+PHAO(1395,330,92,"lam",-1.1)+PHAO(105,870,78,"tim",-2.1);
  var NM_BONG=
        BONG_SO(String(NAM)[0],150,170,-10,380,690,0)+BONG_SO(String(NAM)[1],250,470,8,420,700,-1.2)+
        BONG_SO(String(NAM)[2],1290,150,10,1250,712,-.6)+BONG_SO(String(NAM)[3],1360,440,-8,1280,716,-1.8)+
        /* vài bóng tròn nhỏ */
        '<g class="ml-bay" style="--dl:-.9s"><path class="ml-daybay" d="M80 820c-10 40 20 60 0 100"/><ellipse class="ml-bongtron ml-lam" cx="80" cy="770" rx="44" ry="54"/><path class="ml-nut" d="M72 822h16l-8-8z"/><ellipse class="ml-bongsang" cx="64" cy="748" rx="10" ry="16"/></g>'+
        '<g class="ml-bay" style="--dl:-2.2s"><path class="ml-daybay" d="M1440 860c10 40-20 60 0 100"/><ellipse class="ml-bongtron ml-tim" cx="1440" cy="810" rx="44" ry="54"/><path class="ml-nut" d="M1432 862h16l-8-8z"/><ellipse class="ml-bongsang" cx="1424" cy="788" rx="10" ry="16"/></g>'+
        /* nơ buộc dây trên 2 góc nắp */
        '<g class="ml-nap"><circle class="ml-vang2" cx="390" cy="690" r="16"/><circle class="ml-vang2" cx="1266" cy="714" r="16"/></g>';
  /* ——— Tết Dương lịch vẽ lại 27/12/2026 (kiểu 11) ———
     Màu + nét ghi thẳng trong hình (style) nên logo lớn, logo nhỏ và biểu tượng tab dùng chung một bản vẽ.
     Khung logo nhỏ (.lld-hop 1135x1248) = khung .art dời (-181,-50), hàm NHO() lo việc này. */
  function P(d,nen,vien,day,them){return '<path '+(them||"")+' d="'+d+'" style="fill:'+(nen||"none")+';stroke:'+(vien||"none")+';stroke-width:'+(day||0)+';stroke-linecap:round;stroke-linejoin:round"/>'}
  function O(x,y,rx,ry,nen,vien,day){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" style="fill:'+nen+';stroke:'+(vien||"none")+';stroke-width:'+(day||0)+'"/>'}
  function NHO(h){return '<g transform="translate(-181 -50)">'+h+'</g>'}
  var NAU="#8b3538",VANG="#f9c83a",DO="#e5484d",KEM="#fff6da";
  /* mười chữ số vẽ bằng nét bút to, ô 100 x 150 */
  var SO=["M50 8C82 8 92 40 92 75S82 142 50 142S8 110 8 75S18 8 50 8Z","M24 36L58 10V142","M12 44C14 18 34 8 52 8C76 8 90 24 88 46C86 78 40 104 12 142H92",
    "M14 26C26 10 44 8 54 8C74 8 86 22 86 40C86 62 66 70 46 70C70 70 92 82 92 106C92 130 72 142 50 142C32 142 18 134 10 120","M66 142V8L8 100H94",
    "M84 8H24L18 66C30 56 44 54 54 54C78 54 92 74 92 98C92 124 74 142 48 142C30 142 18 134 10 122","M78 12C40 20 10 56 10 98C10 126 28 142 50 142C74 142 90 124 90 100C90 76 74 62 52 62C32 62 16 74 11 92",
    "M10 10H90C66 50 48 90 42 142","M50 70C28 70 16 56 16 40C16 20 32 8 50 8S84 20 84 40C84 56 72 70 50 70C26 70 10 84 10 106C10 128 28 142 50 142S90 128 90 106C90 84 74 70 50 70Z",
    "M22 138C60 130 90 94 90 52C90 24 72 8 50 8C26 8 10 26 10 50C10 74 26 88 48 88C68 88 84 76 89 58"];
  /* một bông pháo: tia thon cong nhẹ theo trọng lực, sáng dần ra ngọn, hai tầng màu */
  function BONG_PHAO(x,y,r,m1,m2,dl,id,dam,n1,he){
    n1=n1||20;he=he||1;
    function tang(n,r0,r1,lech,mau,day){var a,i,s="",c="",k;
      for(i=0;i<n;i++){a=lech+i*2*Math.PI/n;k=r1*(i%2?1:.9);
        var ca=Math.cos(a),sa=Math.sin(a),ex=x+k*ca,ey=y+k*sa+r*.1,mx=x+k*.62*ca,my=y+k*.62*sa,nx=-sa*day,ny=ca*day;
        s+="M"+f(x+r0*ca)+" "+f(y+r0*sa)+"Q"+(mx+nx*.7).toFixed(1)+" "+(my+ny*.7).toFixed(1)+" "+(ex+nx).toFixed(1)+" "+(ey+ny).toFixed(1)+"L"+(ex-nx).toFixed(1)+" "+(ey-ny).toFixed(1)+"Q"+(mx-nx*.7).toFixed(1)+" "+(my-ny*.7).toFixed(1)+" "+f(x+r0*ca)+" "+f(y+r0*sa)+"Z";
        c+='<circle cx="'+ex.toFixed(1)+'" cy="'+ey.toFixed(1)+'" r="'+(day*1.5).toFixed(1)+'" style="fill:'+(dam?mau:"#fff")+';stroke:'+mau+';stroke-width:'+(day*.8).toFixed(1)+'"/>';}
      return '<path d="'+s+'" style="fill:url(#'+id+(mau===m1?"a":"b")+');stroke:none"/>'+c;}
    function gr(k,mau){return '<radialGradient id="'+id+k+'" gradientUnits="userSpaceOnUse" cx="'+x+'" cy="'+y+'" r="'+r+'"><stop offset=".1" stop-color="'+mau+'" stop-opacity="0"/><stop offset=".6" stop-color="'+mau+'"/><stop offset="1" stop-color="'+(dam?mau:"#fff6da")+'"/></radialGradient>'}
    return '<g class="ml-hoa" style="transform-origin:'+x+'px '+y+'px;--dl:'+dl+'s"><defs>'+gr("a",m1)+gr("b",m2)+'</defs>'+(dam?"":'<circle cx="'+x+'" cy="'+y+'" r="'+f(r*1.15)+'" style="fill:url(#mlQuang);stroke:none;opacity:.5"/>')+
      tang(n1,r*.2,r,0,m1,r*.02*he)+tang(f(n1*.6),r*.08,r*.55,.13,m2,r*.018*he)+'</g>';
  }
  /* ——— kiểu 11 (27/12/2026): đúng bố cục kiểu 5 cô đã chốt, vẽ lại tinh hơn — nét mảnh, chuyển màu, ít màu ——— */
  function TT_DEFS(id){
    function g(k,x1,y1,x2,y2,ms){return '<linearGradient id="'+id+k+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+ms.map(function(m,i){return '<stop offset="'+(i/(ms.length-1))+'" stop-color="'+m+'"/>'}).join("")+'</linearGradient>'}
    function r(k,a,b,c){return '<radialGradient id="'+id+k+'" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="'+a+'"/><stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>'}
    return '<defs>'+g("v",10,0,90,150,["#fff0b8","#f9cb58","#eda634","#f8cf69"])+g("n",-70,-90,70,-20,["#f58a86","#e5555c","#c43c48"])+
      g("b",270,0,1250,0,["#cf434d","#e9636a","#ea6a6f","#e9636a","#cf434d"])+r("x","#cfe1ff","#7fa9f2","#4d7fdc")+r("o","#fff3c2","#f7cd62","#dd9c35")+r("d","#ffd3cf","#f08a88","#dc5a62")+'</defs>';
  }
  function BONG_TRON(id,k,x,y,r,dl,dx,dy){
    var day=dx?"M"+x+" "+(y+r*1.25)+"C"+x+" "+f(y+r*1.25+(dy-y-r*1.25)*.5)+" "+dx+" "+f(dy-(dy-y-r*1.25)*.35)+" "+dx+" "+dy:"M"+x+" "+(y+r*1.25)+"c-12 34 14 56 0 96";
    return '<g class="ml-bay" style="--dl:'+dl+'s">'+P(day,"","#c9a986",3.5)+P("M"+(x-7)+" "+f(y+r*1.32)+"h14l-7-12z",{x:"#4d7fdc",d:"#dc5a62",o:"#dd9c35"}[k])+
      O(x,y,r,f(r*1.2),"url(#"+id+k+")")+'<ellipse cx="'+f(x-r*.36)+'" cy="'+f(y-r*.5)+'" rx="'+f(r*.16)+'" ry="'+f(r*.27)+'" transform="rotate(24 '+f(x-r*.36)+' '+f(y-r*.5)+')" style="fill:#fff;opacity:.75;stroke:none"/></g>';
  }
  /* một cột hai chữ số trên cùng một sợi dây, buộc về nơ ở góc nắp (trái 20, phải 27 — cô chọn 27/12/2026) */
  function COT_SO(id,ch,x,y,buoc,k,ben,dx,dy,dl){
    var s="",i,n=ch.length,xc=x,yc=y+(n-1)*buoc;
    for(i=0;i<n;i++){var d=SO[+ch[i]],lx=x+(i?10:-6)*ben,g=(i?5:-7)*ben;xc=lx;
      s+='<g transform="translate('+f(lx-50*k)+' '+f(y+i*buoc-75*k)+') rotate('+g+' '+f(50*k)+' '+f(75*k)+') scale('+k+')">'+P(d,"","#b9782a",41)+P(d,"","url(#"+id+"v)",34)+P(d,"","#fffbe6",4.5,'transform="translate(-7 -8)" opacity=".85"')+'</g>';}
    if(ch[n-1]==="7")xc-=8*k;
    var y0=yc+72*k,h=dy-y0;
    return '<g class="ml-bay" style="--dl:'+dl+'s">'+P("M"+x+" "+f(y+buoc/2-26)+"V"+f(y+buoc/2+26)+"M"+f(xc)+" "+f(y0)+"C"+f(xc)+" "+f(y0+h*.6)+" "+(dx-40*ben)+" "+f(dy-h*.55)+" "+dx+" "+dy,"","#c9a986",4)+s+'</g>';
  }
  /* nón giấy: thân hơi phồng, sọc quấn quanh thân, vành trước ôm xuống bong bóng, bóng đổ nhẹ, chùm tua so le */
  function NON_TINH(id,x,y,k,goc){
    var than="M-84 0C-62-58-32-132 5-204C34-134 62-60 84 0Q0 40-84 0Z",i,a,l,s1="",s2="";
    for(i=0;i<22;i++){a=i*Math.PI/11+(i%3)*.09;l=[33,24,29,20,31][i%5];var t="M5-206Q"+f(5+l*.6*Math.cos(a))+" "+f(-206+l*.6*Math.sin(a)-3)+" "+f(5+l*Math.cos(a))+" "+f(-206+l*Math.sin(a)+3);if(i%2)s1+=t;else s2+=t}
    return '<defs><clipPath id="'+id+'c"><path d="'+than+'"/></clipPath><linearGradient id="'+id+'k" gradientUnits="userSpaceOnUse" x1="-78" y1="-40" x2="80" y2="-14"><stop offset="0" stop-color="#d9505a"/><stop offset=".3" stop-color="#f58f88"/><stop offset=".62" stop-color="#e2545d"/><stop offset="1" stop-color="#b23542"/></linearGradient>'+
      '<linearGradient id="'+id+'s" gradientUnits="userSpaceOnUse" x1="-78" y1="0" x2="80" y2="0"><stop offset="0" stop-color="#f3c25a"/><stop offset=".32" stop-color="#fff0be"/><stop offset="1" stop-color="#d99a35"/></linearGradient></defs>'+
      '<g transform="translate('+x+' '+y+') rotate('+goc+') scale('+k+')">'+P("M-70 17Q4 54 82 12","","#27356f",15,'opacity=".17"')+
      P(than,"url(#"+id+"k)")+'<g clip-path="url(#'+id+'c)">'+P("M-96-26Q-8-6 74-78M-70-92Q0-80 54-138M-42-148Q4-140 32-184M-30 34Q50 24 104-34","","url(#"+id+"s)",15)+'</g>'+
      P(than,"","#a23340",4.5)+P("M-85-1Q0 40 85-1","","#b9782a",14)+P("M-85-1Q0 40 85-1","","url(#"+id+"s)",9.5)+
      P(s1,"","#d9962f",5)+P(s2,"","#ffdc82",5)+O(5,-206,8,8,"#fff0be")+'</g>';
  }
  /* băng rôn lụa: thân hơi võng, hai đuôi gấp ra sau */
  function BANG_RON(id,chu){
    return P("M318 996L196 982L230 1036L188 1086L318 1104Z","#bb3843","#92303a",6)+P("M1204 1002L1326 990L1292 1042L1334 1094L1204 1108Z","#bb3843","#92303a",6)+
      P("M272 1068L318 1104V1074Z","#7d2530","#7d2530",3)+P("M1250 1072L1204 1108V1080Z","#7d2530","#7d2530",3)+
      P("M272 934Q760 980 1250 938V1072Q760 1112 272 1068Z","url(#"+id+"b)","#92303a",6)+
      P("M286 949Q760 994 1236 953M286 1055Q760 1099 1236 1059","","#ffdf9a",3)+
      (chu?'<path id="'+id+'t" d="M272 1037Q760 1083 1250 1041" style="fill:none;stroke:none"/><text class="ml-chu11"><textPath href="#'+id+'t" startOffset="50%">新年快乐</textPath></text>':"");
  }
  /* băng rôn logo nhỏ: cao hơn bản lớn một chút cho đọc được chữ, đừng to hơn nữa (cô chê to 27/12); chữ là nét vẽ (ZCOOL KuaiLe) nên biểu tượng tab và trang con không cần phông */
  function BANG_NHO(id){
    return P("M300 958L206 948L234 1016L200 1086L300 1096Z","#b53541","#8a2a35",10)+P("M1222 962L1316 954L1288 1020L1322 1090L1222 1100Z","#b53541","#8a2a35",10)+
      P("M256 918Q760 952 1266 922V1078Q760 1108 256 1074Z","url(#"+id+"b)","#8a2a35",10)+P("M440 959 461 958 456 951 468 942 478 956 502 955 503 969 441 974ZM511 963 517 956 556 947 559 961 527 969 527 991 558 986 561 1001 551 1002 559 1067 544 1068 537 1005 527 1006 529 1073 514 1073ZM481 1031 483 1055 481 1061 467 1076 456 1067 468 1053 466 1030 437 1030V1015L464 1015L464 1008L443 1010L442 995L452 994L445 982L458 975L468 993L478 992L488 971L502 977L495 991L505 990L506 1005L478 1007L479 1016L507 1016L507 1031ZM431 1062 451 1033 464 1041 444 1070ZM483 1045 496 1038 509 1063 496 1070ZM614 992 625 946 640 950 637 962 726 955 727 970 683 973 684 992 716 993 715 1007 684 1007 685 1039 731 1034 732 1049 685 1054 686 1078 671 1078 670 1055 613 1061 612 1046 636 1044 633 999 640 991 669 992 668 974 633 977 628 995ZM651 1042 670 1040 669 1007 648 1006ZM826 1018 857 1016 856 977 835 976 836 961 856 962 855 947 870 947 871 963 902 965 908 974 897 1013 914 1011 915 1026 867 1030 835 1077 823 1068 848 1031 827 1033ZM781 1020 795 989 803 993 805 949 820 950 819 975 842 991 833 1003 818 993 815 1076 800 1075 802 1009 794 1026ZM871 978 872 1014 881 1014 891 979ZM871 1045 881 1035 912 1067 902 1077ZM1036 1012 1039 1044 1036 1050 1011 1075 1001 1064 1024 1042 1021 1013 976 1014 968 1006 972 957 979 951 1079 944 1080 959 986 965 984 999 1020 998 1017 972 1032 970 1034 997 1080 996 1080 1011ZM1076 1063 1051 1028 1063 1019 1088 1054ZM972 1070 960 1062 987 1022 1000 1030Z","#fffaf0","#fffaf0",5);
  }
  var VE={
    "nam-moi":{
      /* Kiểu 1 — Pháo hoa: 3 chùm pháo hoa nở, nón tiệc trên bong bóng 哈喽, băng rôn 新年快乐 + năm mới trước hộp, kim tuyến rủ 2 bên, giấy màu rơi */
      1:{tuyet:22,giay:1,
        nho:NON_NHO,
        tren:
        NM_PHAO+
        '<g class="ml-nap">'+XOAN(372,688,3,-26,"tim")+XOAN(1288,716,3,26,"lam")+
          '<rect class="ml-vang" x="520" y="650" width="22" height="12" rx="2" transform="rotate(-20 531 656)"/><rect class="ml-lam" x="700" y="656" width="22" height="12" rx="2" transform="rotate(25 711 662)"/>'+
          '<rect class="ml-do" x="880" y="664" width="22" height="12" rx="2" transform="rotate(-35 891 670)"/><rect class="ml-xanh" x="1040" y="676" width="22" height="12" rx="2" transform="rotate(15 1051 682)"/>'+
        '</g>'+
        '<path class="ml-duoi" d="M318 948l-96 6l40 50l-44 52l112-6zM1212 948l96 6l-40 50l44 52l-112-6z"/>'+
        '<path class="ml-bangron" d="M300 930c160 26 300 34 466 34s306-8 466-34v124c-160 26-300 34-466 34s-306-8-466-34z"/>'+
        '<path class="ml-vien-vang" d="M318 952c160 24 296 32 448 32s288-8 448-32M318 1066c160 24 296 32 448 32s288-8 448-32"/>'+
        '<text class="ml-chu2" x="766" y="1056" lang="zh">新年快乐</text>'+   /* cô bỏ số năm trên băng rôn 23/11 (năm đã có ở bóng bay) */
        '<g class="ml-mu" transform="translate(0 40) translate(916 160) scale(1.12) translate(-916 -160)">'+
          '<path class="ml-non" d="M836 150L944 -6l52 178c-56-26-110-34-160-22z"/>'+
          '<path class="ml-soc3" d="M872 98c30-6 62-4 98 6M906 50c18-4 38-2 56 4"/>'+
          '<circle class="ml-cham" cx="884" cy="132" r="10"/><circle class="ml-cham" cx="952" cy="118" r="9"/><circle class="ml-cham" cx="930" cy="72" r="8"/><circle class="ml-cham" cx="946" cy="30" r="6"/>'+
          '<path class="ml-vien-vang" d="M826 154c48-18 112-14 176 20"/>'+
          '<circle class="ml-vang2" cx="944" cy="-8" r="26"/><path class="ml-tua3" d="M930 -30l-8-14M944 -34v-16M958 -30l8-14"/>'+
        '</g>'},

      /* Kiểu 2 — Đếm ngược: bảng lật số trên thân hộp (năm cũ lật sang năm mới), đồng hồ báo thức sắp điểm 12 giờ reo trên nắp, sao lấp lánh */
      2:{tuyet:16,giay:1,nho:NON_NHO,
        tren:
        SAO(220,120,46,"vang",0)+SAO(330,250,26,"vang",-.7)+SAO(1300,200,38,"vang",-1.3)+SAO(1440,700,30,"vang",-.4)+SAO(110,760,32,"vang",-1)+
        BANG_LAT()+
        '<text class="ml-chu3 ml-nho3" x="766" y="1112" lang="zh">元旦快乐</text>'+
        /* đồng hồ báo thức */
        '<g class="ml-nap"><g transform="translate(1107 704) scale(1.24) translate(-1131 -704)"><g class="ml-dongho">'+
          '<path class="ml-reo" d="M1040 520c-14 10-22 24-24 40M1022 500c-22 16-34 38-36 62M1222 520c14 10 22 24 24 40M1240 500c22 16 34 38 36 62"/>'+
          '<path class="ml-chan" d="M1080 676l-22 30M1182 676l22 30"/>'+
          '<path class="ml-chuongdh" d="M1052 560c-6-40 30-66 62-56zM1210 560c6-40-30-66-62-56z"/>'+
          '<circle class="ml-matdh" cx="1131" cy="610" r="82"/>'+
          '<path class="ml-vach" d="M1131 540v14M1131 666v14M1061 610h14M1187 610h14"/>'+
          '<path class="ml-kim" d="M1131 610v-52M1131 610l-10-58"/><circle class="ml-tamdh" cx="1131" cy="610" r="9"/>'+
        '</g></g></g>'},

      /* Kiểu 3 — Bóng bay số: 4 bóng bay giấy bạc ghép thành năm mới bay quanh bong bóng 哈喽 (thay 4 bong bóng chữ nhỏ), dây buộc về nắp */
      3:{tuyet:16,giay:1,an_pop:1,
        nho:'<path class="ml-daybay" d="M60 66c-8 10 6 18-2 30"/><ellipse class="ml-bongtron ml-do" cx="60" cy="36" rx="24" ry="30"/><path class="ml-nut" d="M54 66h12l-6-6z"/>',
        duoi:'',
        tren:
        NM_BONG+
        '<text class="ml-chu3 ml-to3" x="766" y="1060" lang="zh">新年快乐</text>'},

      /* Kiểu 4 — Bật nắp: nắp hộp bật mở theo nhịp, giấy màu + sao bung ra từ trong hộp, chữ 新年好 + năm in trên thân hộp */
      4:{tuyet:10,giay:1,bung:1,nho:NON_NHO,
        tren:
        BUNG()+
        '<text class="ml-chu3 ml-to4" x="766" y="990" lang="zh">新年好!</text>'+
        '<text class="ml-so4" x="766" y="1118">'+NAM+'</text>'}
    },
    "giang-sinh":{
      /* Kiểu 1 — Hộp quà: nơ + ruy băng xanh, thẻ 圣诞快乐, nhành thông, mũ Noel trên bong bóng */
      1:{tuyet:14,nho:MU_NHO,tren:
        '<g class="ml-nap">'+TUYET_NAP+
          '<path class="ml-bang" d="M728 652l84 4l2 220l-88-4z"/>'+
          '<g class="ml-no" transform="translate(776 668) scale(1.35) translate(-776 -668)">'+
            '<path class="ml-bang" d="M772 668c-60-80-170-96-178-40c-8 50 90 66 172 50z"/>'+
            '<path class="ml-bang" d="M780 668c50-86 166-118 182-62c14 50-84 72-174 70z"/>'+
            '<path class="ml-bong" d="M640 630c20-14 70-4 112 30M916 612c-22-14-74 6-118 46"/>'+
            '<path class="ml-bang" d="M760 676c-24 40-48 78-84 104l26 18c30-30 54-66 72-108z"/>'+
            '<path class="ml-bang" d="M788 676c20 44 40 80 74 110l-28 16c-28-30-46-70-60-112z"/>'+
            '<ellipse class="ml-bang" cx="776" cy="672" rx="34" ry="28"/>'+
          '</g>'+
        '</g>'+
        '<path class="ml-bang" d="M726 872l88 4l-4 282l-88-2z"/>'+
        '<g class="ml-the">'+
          '<path class="ml-day" d="M820 800c40 30 80 60 110 104"/>'+
          '<path class="ml-giay" d="M900 908l120-24l34 150l-120 26z"/>'+
          '<circle class="ml-lo" cx="934" cy="912" r="9"/>'+
          '<text class="ml-chu" x="978" y="990" transform="rotate(-11 978 990)" lang="zh">圣诞</text>'+
          '<text class="ml-chu" x="986" y="1034" transform="rotate(-11 986 1034)" lang="zh">快乐</text>'+
        '</g>'+
        '<g>'+
          '<path class="ml-thong" d="M262 900c40 10 70 40 86 80M300 914l-24-34M318 934l-36-14M334 956l-12-40M346 976l-40-6"/>'+
          '<path class="ml-ruoi" d="M300 1010c-30-30-6-54 20-44c10-28 44-20 40 10c26 10 16 46-16 40c-10 22-40 20-44-6z"/>'+
          '<circle class="ml-qua" cx="354" cy="1000" r="15"/><circle class="ml-qua" cx="378" cy="984" r="13"/><circle class="ml-qua" cx="376" cy="1012" r="12"/>'+
        '</g>'+
        '<g class="ml-mu" transform="translate(-70 -6) rotate(10 1040 150)">'+
          '<path class="ml-do" d="M930 190c10-90 70-160 150-170c50-6 96 30 120 80c-30-20-60-24-80-8c-20 18-10 60 0 100z"/>'+
          '<path class="ml-vien" d="M908 196c50-22 170-30 222-6c12 6 12 38 0 44c-56-18-160-14-220 8c-12-8-14-38-2-46z"/>'+
          '<circle class="ml-vien" cx="1206" cy="108" r="34"/>'+
        '</g>'},

      /* Kiểu 2 — Đèn nháy: vòng hoa lá thông ôm bong bóng, nơ đỏ, dây đèn 4 màu nhấp nháy trước hộp */
      2:{tuyet:10,nho:MU_NHO,
        tren:
        '<g class="ml-nap">'+TUYET_NAP+'</g>'+vongHoa()+
        '<g transform="translate(1086 470) rotate(-24)">'+
          '<path class="ml-do" d="M0 0c-40-50-110-56-112-14c-2 36 64 34 112 14z"/>'+
          '<path class="ml-do" d="M0 0c40-50 110-56 112-14c2 36-64 34-112 14z"/>'+
          '<path class="ml-do" d="M-6 6c-14 40-34 70-58 92l24 14c22-26 38-60 46-100zM6 6c10 42 26 72 50 96l-26 12c-18-28-28-62-36-104z"/>'+
          '<ellipse class="ml-do" cx="0" cy="2" rx="24" ry="20"/>'+
        '</g>'+
        dayDen()},

      /* Kiểu 3 — Hộp tuần lộc: sừng 2 màu + tai trên nắp (lớp giữa: ngọn sừng khuất sau bong bóng), mặt cười chớp mắt, mũi đỏ phát sáng, khăn len sọc + chuông vàng */
      3:{tuyet:10,
        nho:'<path class="ml-sung-v" d="M38 66C34 48 28 38 20 24M33 48c7-6 11-13 11-22M27 38c-7-2-13-5-17-12M70 66c4-18 10-28 18-42M75 48c-7-6-11-13-11-22M81 38c7-2 13-5 17-12"/>'+
             '<path class="ml-sung" d="M38 66C34 48 28 38 20 24M33 48c7-6 11-13 11-22M27 38c-7-2-13-5-17-12M70 66c4-18 10-28 18-42M75 48c-7-6-11-13-11-22M81 38c7-2 13-5 17-12"/>',
        giua:
        '<g class="ml-nap">'+
          TAI+
          /* sừng: nét viền đậm + nét màu gỗ */
          SUNG()+
        '</g>',
        tren:
        '<defs><radialGradient id="ml-mui-g" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".55" stop-color="#e8343c"/><stop offset="1" stop-color="#b3212a"/></radialGradient></defs>'+

        /* mặt */
        '<ellipse class="ml-ma" cx="584" cy="1046" rx="40" ry="21"/><ellipse class="ml-ma" cx="948" cy="1046" rx="40" ry="21"/>'+
        '<g class="ml-chop"><ellipse class="ml-mat" cx="636" cy="976" rx="25" ry="36"/><ellipse class="ml-mat" cx="894" cy="976" rx="25" ry="36"/>'+
          '<circle class="ml-sao" cx="645" cy="962" r="10"/><circle class="ml-sao" cx="903" cy="962" r="10"/><circle class="ml-sao" cx="628" cy="992" r="5"/><circle class="ml-sao" cx="886" cy="992" r="5"/></g>'+
        '<path class="ml-may" d="M606 934l-12-16M636 926v-18M666 934l12-16M864 934l-12-16M894 926v-18M924 934l12-16"/>'+
        '<path class="ml-mieng" d="M714 1074q52 40 104 0"/><path class="ml-luoi" d="M748 1090q18 22 36 0z"/>'+
        '<circle class="ml-mui" cx="766" cy="1024" r="48"/><ellipse class="ml-sao" cx="748" cy="1006" rx="15" ry="10" transform="rotate(-24 748 1006)"/>'+
        /* khăn len sọc trắng + xanh, 2 đuôi có tua */
        '<path class="ml-khan" d="M262 860c200 30 420 34 560 30c180-6 330-14 440-34l6 66c-120 22-272 28-448 32c-150 4-360 0-558-28z"/>'+
        '<path class="ml-soc" d="M268 884c200 28 420 32 560 28c178-6 326-14 432-32"/>'+
        '<path class="ml-soc2" d="M266 904c200 28 420 32 562 28c178-6 326-14 434-32"/>'+
        '<path class="ml-khan" d="M1178 880c4 66 22 138 52 212l-58 24c-28-76-42-152-46-232z"/>'+
        '<path class="ml-khan" d="M1128 884c-6 72-2 150 16 232l62-10c-14-78-16-152-14-224z"/>'+
        '<path class="ml-soc" d="M1134 950l60-6M1138 1010l62-8"/><path class="ml-soc2" d="M1136 970l60-6M1140 1030l62-8"/>'+
        '<path class="ml-tua" d="M1150 1124l-4 34M1168 1122l0 36M1186 1118l4 36M1204 1114l6 34"/>'+
        /* chuông vàng */
        '<g class="ml-chuong"><path class="ml-day" d="M436 900v28"/><circle class="ml-vang2" cx="436" cy="962" r="36"/>'+
          '<path class="ml-ranh" d="M408 960h56M436 970v22"/><circle class="ml-sao" cx="422" cy="946" r="7"/></g>'},

      /* Kiểu 4 — Người tuyết: tuyết ôm đỉnh bong bóng, tuyết dày + nhũ băng trên nắp, bông tuyết vẽ tay, người tuyết mũ len vẫy tay */
      4:{tuyet:22,
        nho:'<path class="ml-tuyet" d="M4 46c8-18 30-14 42-20c14-8 32-6 42 4c8 8 12 16 4 20c-14 2-26-2-40 0c-16 2-30 6-42 2c-8-2-8-4-6-6z"/>'+
            '<path class="ml-bt" d="M14 50c14 2 30-2 44-2s26 2 34 0"/>',
        tren:
        capTuyet(778,362,380,230)+
        '<g class="ml-nap">'+
          '<path class="ml-tuyet" d="M340 676c30-50 100-40 150-50c56-12 100 0 160-8c60-8 110 6 170 4c70-2 120 18 180 22c60 4 110 26 150 40c22 8 24 30 6 36c-40 0-60 30-90 10c-30-20-60 10-100 0c-40-8-60 24-96 6c-36-18-60 8-110 0c-40-6-70 26-110 4c-36-20-70 6-116 0c-40-6-60 18-100 0c-30-14-60-8-80-20c-18-12-20-30-14-44z"/>'+
          '<path class="ml-bt" d="M370 700c40 10 80 4 120 2c60-4 120 6 180 2c70-4 140 8 210 8c80 0 160 16 240 26"/>'+
          '<path class="ml-bang2" d="M418 714l12 44l12-42M512 716l10 64l12-62M610 718l10 34l10-32M720 718l12 76l12-74M842 720l10 46l10-44M948 724l12 66l12-62M1064 730l10 38l10-34M1170 736l12 58l12-52"/>'+
          '<path class="ml-sang2" d="M432 724v18M526 728v32M734 730v38M962 736v32M1184 748v26"/>'+
        '</g>'+
        /* bông tuyết vẽ tay */
        BONG(150,840,46)+BONG(1290,770,34)+BONG(220,110,30)+
        /* nền tuyết 2 lớp */
        '<path class="ml-tuyet2" d="M90 1262c90-44 220-40 340-34c160 6 300-22 460-12c150 8 290-10 420 6c70 8 120 14 160 34c12 8 6 40-10 40H100c-22 0-28-24-10-34z"/>'+
        '<path class="ml-tuyet" d="M140 1276c80-30 200-26 320-22c160 6 300-16 460-8c150 8 280-6 400 6c50 6 90 12 120 24c10 6 4 22-8 22H150c-18 0-24-16-10-22z"/>'+
        /* người tuyết */
        '<g class="ml-nguoi" transform="translate(1384 1282) scale(.84) translate(-1384 -1282)">'+
          '<path class="ml-tay" d="M1306 1060l-84-40M1252 1034l-20-30M1258 1036l-28 6"/>'+
          '<g class="ml-vay"><path class="ml-tay" d="M1460 1050l30-76M1480 1000l20 2"/><ellipse class="ml-gang" cx="1496" cy="962" rx="22" ry="26" transform="rotate(14 1496 962)"/></g>'+
          '<circle class="ml-tuyet" cx="1384" cy="1170" r="110"/><path class="ml-bong2" d="M1440 1078c40 30 58 80 46 128c-8 34-34 58-64 70c40-34 52-128 18-198z"/>'+
          '<circle class="ml-tuyet" cx="1384" cy="976" r="82"/><path class="ml-bong2" d="M1426 906c30 24 44 60 36 96c-6 26-24 44-46 52c30-30 34-104 10-148z"/>'+
          '<circle class="ml-than" cx="1384" cy="1110" r="11"/><circle class="ml-than" cx="1384" cy="1154" r="11"/><circle class="ml-than" cx="1384" cy="1198" r="11"/>'+
          '<ellipse class="ml-than" cx="1356" cy="958" rx="10" ry="13"/><ellipse class="ml-than" cx="1410" cy="958" rx="10" ry="13"/>'+
          '<circle class="ml-sao" cx="1360" cy="953" r="4"/><circle class="ml-sao" cx="1414" cy="953" r="4"/>'+
          '<ellipse class="ml-ma" cx="1340" cy="990" rx="16" ry="9"/><ellipse class="ml-ma" cx="1430" cy="990" rx="16" ry="9"/>'+
          '<path class="ml-cu" d="M1382 972c26 4 56 12 80 22c-26 6-56 8-80 6z"/><path class="ml-cu2" d="M1404 978l-2 16M1426 984l-2 12"/>'+
          '<circle class="ml-than" cx="1360" cy="1016" r="5"/><circle class="ml-than" cx="1372" cy="1025" r="5"/><circle class="ml-than" cx="1386" cy="1028" r="5"/><circle class="ml-than" cx="1400" cy="1025" r="5"/><circle class="ml-than" cx="1412" cy="1016" r="5"/>'+
          /* khăn xanh sọc trắng */
          '<path class="ml-khan-x" d="M1306 1046c44 24 116 24 158-2l10 36c-50 28-128 28-176 0z"/>'+
          '<path class="ml-khan-x" d="M1424 1070c12 40 16 74 8 106l-44-6c6-28 4-60-6-92z"/>'+
          '<path class="ml-soc" d="M1430 1104l-40 4M1434 1140l-42 2"/><path class="ml-tua2" d="M1394 1172l-4 22M1408 1174v24M1422 1176l4 22"/>'+
          /* mũ len đỏ sọc trắng */
          '<path class="ml-do" d="M1310 930c-6-66 36-104 74-104s82 34 76 104c-44-16-106-16-150 0z"/>'+
          '<path class="ml-soc" d="M1326 880c36-12 82-12 118 0M1318 906c42-12 96-12 136 0"/>'+
          '<path class="ml-vien" d="M1300 926c44-20 124-20 170 0l-4 34c-46-18-114-18-162 0z"/>'+
          '<circle class="ml-vien" cx="1386" cy="822" r="26"/>'+
        '</g>'}
    }
  }[mua.ten];
  if(!VE)return;
  /* Kiểu 5 — ghép 3 + 4: hộp tuần lộc (sừng, tai, mặt, khăn, chuông) đứng giữa trời tuyết (tuyết ôm bong bóng, tuyết nắp, nhũ băng, bông tuyết, người tuyết) */
  /* sừng kiểu 5 vẽ lọt khe giữa bong bóng 哈喽 và 2 bong bóng nhỏ (非常好 / 打开书) nên nằm lớp trên, không bị che */
  var SUNG5='<path class="CLS" d="M470 672C462 630 452 600 440 560c-6-20-10-36-12-54M456 618c22-18 38-34 44-58M444 574c14-14 24-28 26-46M436 548c-12-8-22-18-26-30"/>'+
            '<path class="CLS" d="M1112 694c8-44 22-78 38-118c8-20 16-40 20-64M1124 640c-24-18-38-36-44-62M1140 600c-20-16-30-34-32-56M1158 560c18-8 32-20 38-36"/>';
  /* mũ ông già Noel đội lệch (01/12/2026): dùng cho cả logo lớn và logo nhỏ đầu trang */
  function muNoel(x,y,k){
    return '<g transform="translate('+x+' '+y+') rotate(-24) scale('+k+')">'+
      '<path class="ml-do" d="M-135-6C-130-80-160-120-215-80C-205-215-40-275 55-215C110-178 135-100 140-6Z"/>'+
      '<path class="ml-mu-sang" d="M-60-150C-20-190 30-190 60-165"/>'+
      '<circle class="ml-vien" cx="-222" cy="-62" r="52"/>'+
      '<path class="ml-vien" d="M-126-34H130a42 42 0 0 1 0 84H-126a42 42 0 0 1 0-84Z"/></g>';
  }
  /* tuyết đọng kiểu 5 — bám đúng mép bong bóng (từ mép mũ trở đi) và mép nắp; sinh bằng script, vẽ lại 01/12/2026 cho tự nhiên */
  var TN_BB='<path class="ml-tn" d="M692 127C696 123 708 111 718 104C728 98 741 90 752 89C763 87 776 94 786 93C796 92 805 85 814 84C823 83 832 81 842 84C852 87 864 99 874 102C884 105 893 101 902 104C911 108 921 115 930 120C939 125 946 131 954 135C962 139 971 138 980 142C989 147 997 157 1006 163C1015 169 1024 173 1032 179C1040 186 1052 199 1056 203L1056 211C1052 209 1040 202 1032 199C1024 196 1015 198 1006 194C997 190 989 179 980 175C971 172 962 172 954 173C946 174 939 184 930 182C921 181 911 170 902 163C893 157 884 148 874 145C864 142 852 142 842 144C832 147 823 158 814 160C805 162 796 157 786 154C776 151 763 144 752 143C741 141 728 147 718 147C708 148 696 144 692 143Z"/><path class="ml-tn-bong" d="M692 143C696 141 708 134 718 131C728 129 741 125 752 127C763 128 776 135 786 138C796 141 805 146 814 144C823 142 832 131 842 128C852 126 864 126 874 129C884 132 893 141 902 147C911 154 921 165 930 166C939 168 946 158 954 157C962 156 971 156 980 159C989 163 997 173 1006 178C1015 183 1024 183 1032 188C1040 194 1052 207 1056 211L1056 211C1052 209 1040 200 1032 196C1024 193 1015 195 1006 191C997 187 989 176 980 172C971 169 962 169 954 170C946 171 939 181 930 179C921 178 911 167 902 160C893 154 884 145 874 142C864 139 852 139 842 141C832 144 823 155 814 157C805 159 796 154 786 151C776 148 763 141 752 140C741 138 728 144 718 144C708 145 696 143 692 143Z"/><path class="ml-tn-nep" d="M748 112Q770 99 792 112M850 114Q867 104 884 121"/>',
      TN_NAP='<path class="ml-tn-bang" d="M460 683C466 697 467 715 471 723C475 713 474 695 480 683ZM491 680C494 688 495 698 498 702C500 697 499 687 503 680ZM774 701C781 721 782 747 787 759C792 744 790 718 798 701ZM991 715C998 740 1000 771 1005 785C1010 768 1009 736 1017 715ZM1023 707C1027 718 1028 732 1031 739C1034 731 1032 716 1037 707ZM1173 718C1178 733 1179 753 1183 762C1186 751 1185 731 1191 718Z"/><path class="ml-tn" d="M348 656C353 652 364 639 376 634C388 629 405 626 420 627C435 627 453 634 466 637C479 640 486 641 498 643C510 646 525 650 540 651C555 653 574 654 590 653C606 652 619 649 636 646C653 642 673 632 690 631C707 629 722 635 738 639C754 643 772 654 786 656C800 657 808 653 822 650C836 647 854 642 870 640C886 637 903 634 918 637C933 640 948 652 962 656C976 661 991 664 1004 665C1017 666 1028 662 1042 661C1056 659 1074 656 1090 656C1106 657 1123 661 1138 664C1153 666 1166 671 1180 672C1194 672 1210 664 1224 666C1238 667 1252 671 1264 680C1276 688 1288 706 1296 714C1304 722 1308 726 1310 728L1310 730C1308 731 1304 737 1296 736C1288 736 1276 731 1264 728C1252 724 1238 713 1224 714C1210 714 1194 732 1180 732C1166 732 1153 720 1138 715C1123 710 1106 702 1090 701C1074 701 1056 707 1042 712C1028 717 1017 734 1004 731C991 728 976 699 962 693C948 688 933 697 918 696C903 695 886 687 870 687C854 687 836 691 822 696C808 701 800 719 786 717C772 714 754 687 738 681C722 676 707 682 690 684C673 685 653 691 636 690C619 689 606 679 590 677C574 674 555 672 540 674C525 676 510 684 498 688C486 692 479 699 466 697C453 696 435 683 420 679C405 674 388 674 376 670C364 667 353 660 348 658Z"/><path class="ml-tn-bong" d="M348 658C353 658 364 652 376 653C388 653 405 657 420 661C435 665 453 678 466 679C479 681 486 673 498 670C510 667 525 663 540 662C555 661 574 663 590 664C606 666 619 672 636 672C653 672 673 667 690 666C707 664 722 658 738 663C754 669 772 696 786 699C800 701 808 683 822 678C836 673 854 669 870 669C886 669 903 677 918 678C933 679 948 670 962 676C976 681 991 710 1004 713C1017 716 1028 699 1042 694C1056 689 1074 683 1090 683C1106 684 1123 692 1138 697C1153 702 1166 714 1180 714C1194 714 1210 696 1224 696C1238 695 1252 705 1264 710C1276 714 1288 721 1296 724C1304 728 1308 729 1310 730L1310 730C1308 731 1304 734 1296 733C1288 732 1276 728 1264 724C1252 721 1238 710 1224 711C1210 711 1194 729 1180 729C1166 729 1153 717 1138 712C1123 707 1106 699 1090 698C1074 698 1056 704 1042 709C1028 714 1017 731 1004 728C991 725 976 696 962 690C948 685 933 694 918 693C903 692 886 684 870 684C854 684 836 688 822 693C808 698 800 716 786 714C772 711 754 684 738 678C722 673 707 679 690 681C673 682 653 688 636 687C619 686 606 676 590 674C574 671 555 669 540 671C525 673 510 681 498 685C486 689 479 696 466 694C453 693 435 680 420 676C405 671 388 670 376 667C364 664 353 660 348 658Z"/><path class="ml-tn-nep" d="M398 642Q422 632 446 648M678 649Q704 638 730 655M884 656Q913 646 942 662M1074 674Q1100 664 1126 681"/>';
  if(mua.ten==="giang-sinh"){
    var CAP=capTuyet(778,362,380,230);
    VE[5]={tuyet:18,
      tren:VE[4].tren.replace(CAP,"").replace(/<g class="ml-nap">.*?<\/g>/,'<g class="ml-nap">'+TN_NAP+'</g>')+'<g class="ml-nap">'+TAI+SUNG5.replace(/CLS/g,"ml-sung-v")+SUNG5.replace(/CLS/g,"ml-sung")+'</g>'+VE[3].tren,   /* tai + sừng nằm trên lớp tuyết nắp */
      bb:TN_BB+muNoel(551,144,1),   /* mũ Noel + tuyết chỉ đọng phần bong bóng không bị mũ che (cô yêu cầu 01/12); nhấp nhô cùng bong bóng */
      /* logo nhỏ đầu trang: mũ Noel + mặt mũi, không sừng, không nơ — cô chốt 01/12/2026. Khung = .lld-hop 1135 x 1248, than = trên thân hộp, bb = đi theo bong bóng */
      q:{than:'<ellipse class="ml-qma" cx="268" cy="1010" rx="60" ry="32"/><ellipse class="ml-qma" cx="922" cy="1010" rx="60" ry="32"/>'+
           '<ellipse class="ml-qmat" cx="385" cy="928" rx="46" ry="58"/><ellipse class="ml-qmat" cx="805" cy="928" rx="46" ry="58"/>'+
           '<circle class="ml-qsang" cx="402" cy="906" r="18"/><circle class="ml-qsang" cx="822" cy="906" r="18"/>'+
           '<circle class="ml-qmui" cx="595" cy="962" r="74"/><ellipse class="ml-qsang" cx="568" cy="936" rx="24" ry="16" transform="rotate(-35 568 936)"/>'+
           '<path class="ml-qmieng" d="M530 1062q65 46 130 0"/>',
         bb:muNoel(405,108,.96)}};
  }
  /* Tết Dương lịch kiểu 5 — cô chọn 23/11: kiểu 1 (nón tiệc, băng rôn, kim tuyến, giấy màu) + bóng bay số của kiểu 3;
     pháo hoa lùi xuống lớp dưới làm nền trời, nhường chỗ cho bóng bay (4 bong bóng chữ nhỏ tạm ẩn như kiểu 3) */
  if(mua.ten==="nam-moi")VE[5]={tuyet:22,giay:1,an_pop:1,nho:NON_NHO,
    duoi:PHAO(330,120,124,"vang",0)+PHAO(1180,290,104,"lam",-1.1)+PHAO(620,40,78,"tim",-2.1),
    tren:NM_BONG+VE[1].tren.replace(NM_PHAO,"")};
  if(mua.ten==="nam-moi"){
    VE[11]={tuyet:8,giay:1,an_pop:1,sach:1,vach:1,
      duoi:BONG_PHAO(640,-25,112,"#f3b53f","#ee7a78",0,"mlt1",1,18,.95)+BONG_PHAO(1215,-5,92,"#7aa5f0","#f3b53f",-1.7,"mlt2",1,16,1)+BONG_PHAO(300,20,78,"#ee7a78","#f3b53f",-3.1,"mlt3",1,16,1),
      tren:TT_DEFS("mlT")+COT_SO("mlT",String(NAM).slice(0,2),160,214,206,1.14,1,392,694,0)+COT_SO("mlT",String(NAM).slice(2),1348,214,206,1.14,-1,1262,716,-2.1)+
        BONG_TRON("mlT","x",70,800,40,-.9)+BONG_TRON("mlT","d",1440,830,36,-2.6)+
        '<g class="ml-nap">'+P("M392 694c-34-34-62-20-52 4c6 16 32 14 52-4c34-34 62-20 52 4c-6 16-32 14-52-4Z","#f9cf62","#b9782a",5)+O(392,695,10,10,"#fbe09a","#b9782a",5)+
        P("M1262 716c-34-34-62-20-52 4c6 16 32 14 52-4c34-34 62-20 52 4c-6 16-32 14-52-4Z","#f9cf62","#b9782a",5)+O(1262,717,10,10,"#fbe09a","#b9782a",5)+'</g>'+
        P("M1086 1040H1130V1092H1086Z","#f2c4c4")+   /* che mẩu nét hộp thò dưới băng rôn */
        '<g transform="translate(0 -14)">'+BANG_RON("mlT",1)+'</g>',
      bb:TT_DEFS("mlB")+NON_TINH("mlB",944,170,1.08,16),
      q:{truoc:NHO(TT_DEFS("mlR")+BANG_NHO("mlR")),bb:NHO(TT_DEFS("mlN")+NON_TINH("mlN",944,172,1.24,16))}};
  }
  var kieu=VE[qk]?+qk:mua.kieu;VE=VE[kieu];
  document.documentElement.classList.add("mua-"+mua.ten,"ml-k"+kieu);
  if(VE.an_pop)document.documentElement.classList.add("ml-an-pop");   /* kiểu bóng bay số thay chỗ 4 bong bóng chữ nhỏ */
  if(VE.bung)document.documentElement.classList.add("ml-bung");


  /* biểu tượng tab trình duyệt (favicon) theo mùa: vẽ logo nhỏ + món trang trí (VE.nho) lên canvas rồi thay link rel=icon.
     Biểu tượng app trên màn hình điện thoại (apple-touch-icon, manifest) giữ nguyên vì máy chỉ lưu 1 lần lúc cài.
     Toạ độ trong khung 64: logo [x,y,cỡ], món [x,y,cỡ,góc xoay] */
  var FAV={"giang-sinh":{logo:[6,14,52],phu:[12,-6,40,0]},"nam-moi":{logo:[2,12,52],phu:[22,-1,31,14]}}[mua.ten];
  var FAV_CSS='path,circle,ellipse{stroke:#8b3538;stroke-width:6;stroke-linejoin:round;stroke-linecap:round}'+
    '.ml-non{fill:#4f8ff0}.ml-cham{fill:#fff;stroke:none}.ml-vien-vang{fill:none;stroke:#f6c945;stroke-width:9}.ml-vang2{fill:#f6c945;stroke:#9a6a10}'+
    '.ml-sung-v{fill:none;stroke:#5a3418;stroke-width:16}.ml-sung{fill:none;stroke:#b9804a;stroke-width:9}'+
    '.ml-do{fill:#e0464b}.ml-vien,.ml-tuyet{fill:#fff}.ml-bt{fill:none;stroke:#bcd3ec}.ml-daybay{fill:none;stroke:#c9ced8}.ml-bongtron{fill:#e0464b}.ml-nut{fill:#8b3538;stroke:none}';
  /* mùa dùng VE.q (logo nhỏ vẽ theo khung hộp): ảnh logo-hallo-128 ứng với khung (-106,-50) cỡ 1346; biểu tượng lấy khung (-113,-110) cỡ 1360 cho đủ mũ */
  var Q_ANH="-106 -50 1346 1346",Q_ICON="-113 -110 1360 1360";
  var Q_CSS='path,circle{stroke:#8b3538;stroke-width:34;stroke-linejoin:round;stroke-linecap:round}.ml-do{fill:#e0464b}.ml-vien{fill:#fff}.ml-mu-sang{fill:none;stroke:#ff8f8f}'+
    '.ml-qmat{fill:#3a2420}.ml-qsang{fill:#fff;stroke:none}.ml-qma{fill:#ef8f97}.ml-qmui{fill:#e0343c}.ml-qmieng{fill:none;stroke:#5a2a26}';
  function doiIcon(){
    if(VE.q)FAV={logo:[.33,2.8,63.3],phu:[0,0,64,0]};
    if(!FAV||!(VE.q||VE.nho))return;
    var K=2,c=document.createElement("canvas");c.width=c.height=64*K;var g=c.getContext("2d"),logo=new Image(),phu=new Image(),sau=new Image(),xong=0,can=VE.q&&VE.q.sau?3:2;
    function ve(){
      if(++xong<can)return;
      var L=FAV.logo,a=FAV.phu;
      if(can>2)g.drawImage(sau,0,0,64*K,64*K);
      g.drawImage(logo,L[0]*K,L[1]*K,L[2]*K,L[2]*K);
      g.save();g.translate((a[0]+a[2]/2)*K,(a[1]+a[2]/2)*K);g.rotate(a[3]*Math.PI/180);g.drawImage(phu,-a[2]/2*K,-a[2]/2*K,a[2]*K,a[2]*K);g.restore();
      try{var u=c.toDataURL("image/png");document.querySelectorAll('link[rel="icon"]').forEach(function(l){l.href=u;l.type="image/png"})}catch(e){}
    }
    logo.onload=phu.onload=sau.onload=ve;
    function goi(trong,css,box){return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="'+box+'"><style>'+css+'</style>'+trong+'</svg>')}
    if(can>2)sau.src=goi(VE.q.sau,"",Q_ICON);
    logo.src="/img/logo-hallo-128"+(VE.sach?"-khong-bong":VE.q?"-khong-vach":"")+".png";
    phu.src=VE.q?goi((VE.q.than||"")+(VE.q.truoc||"")+(VE.q.bb||""),Q_CSS,Q_ICON):goi(VE.nho,FAV_CSS,"0 0 100 100");
  }

  var NS="http://www.w3.org/2000/svg";
  function svg(box,cls,html){
    var s=document.createElementNS(NS,"svg");
    s.setAttribute("viewBox",box);s.setAttribute("class","ml-lop "+cls);s.setAttribute("aria-hidden","true");s.setAttribute("focusable","false");
    s.innerHTML=html;return s;
  }
  function gan(){
    var art=document.querySelector(".hero .art");
    if(art&&!art.querySelector(".ml-lop")){
      if(VE.duoi)art.insertBefore(svg("0 0 1508 1298","ml-art",VE.duoi),art.firstChild);
      /* lớp giữa: trên nắp hộp, dưới bong bóng 哈喽 + 4 bong bóng nhỏ */
      var lid=art.querySelector(".lid");if(VE.giua&&lid)lid.parentNode.insertBefore(svg("0 0 1508 1298","ml-art",VE.giua),lid.nextSibling);
      art.appendChild(svg("0 0 1508 1298","ml-art",VE.tren));
      var bb=art.querySelector(".pop.hallo");if(VE.q&&!VE.vach&&bb)bb.src="/img/logo-bubble-khong-vach.png";   /* mũ đội đúng chỗ 3 vạch xanh */
      if(VE.sach){var th=art.querySelector(".body");if(th)th.src="/img/logo-body-khong-bong.png"}   /* bỏ bóng xám dưới hộp */
      if(VE.bb)art.appendChild(svg("0 0 1508 1298","ml-art ml-mu",VE.bb));
      var roi=document.createElement("span");roi.className="ml-roi"+(VE.giay?" ml-giaymau":"");roi.setAttribute("aria-hidden","true");
      for(var k=0;k<VE.tuyet;k++){var b=document.createElement("i"),r=function(a,z){return a+((k*7919+a*31)%97)/97*(z-a)};b.style.cssText="--x:"+(k*(98/VE.tuyet)+1).toFixed(1)+"%;--s:"+r(5,11).toFixed(1)+"px;--t:"+r(7,13).toFixed(1)+"s;--dl:"+(-k*1.3).toFixed(1)+"s;--dx:"+r(-18,18).toFixed(0)+"px;--c:"+["#e0464b","#f6c945","#4f8ff0","#3cbf74","#9b6ce0"][k%5];roi.appendChild(b)}
      art.appendChild(roi);
    }
    document.querySelectorAll("img.logo,.brand .lld-logo").forEach(function(im){
      var hop=VE.q&&im.querySelector(".lld-hop");
      if(hop){
        if(hop.querySelector(".ml-q"))return;
        var lop=function(ten){var s=svg("0 0 1135 1248","",VE.q[ten]);s.setAttribute("class","ml-q ml-q-"+ten);return s};
        if(VE.q.sau)hop.insertBefore(lop("sau"),hop.firstChild);
        if(VE.q.than)hop.insertBefore(lop("than"),hop.querySelector(".lld-nap"));   /* mặt nằm dưới nắp */
        if(VE.q.truoc)hop.appendChild(lop("truoc"));
        if(VE.q.bb)hop.appendChild(lop("bb"));
        return;
      }
      if(im.parentNode.querySelector(".ml-nho,.ml-q"))return;
      var vo=document.createElement("span");vo.className="ml-vo";
      im.parentNode.insertBefore(vo,im);vo.appendChild(im);
      if(VE.q&&!VE.vach&&im.tagName==="IMG")im.src="/img/logo-hallo-128-khong-"+(VE.sach?"bong":"vach")+".png";
      if(VE.q){
        var s=svg(Q_ANH,"",(VE.q.than||"")+(VE.q.truoc||"")+(VE.q.bb||""));s.setAttribute("class","ml-q");vo.appendChild(s);
        if(VE.q.sau){var s0=svg(Q_ANH,"",VE.q.sau);s0.setAttribute("class","ml-q");im.style.position="relative";vo.insertBefore(s0,im)}
      }
      else vo.appendChild(svg("0 0 100 100","ml-nho",VE.nho));
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",gan);else gan();
  doiIcon();
})();
