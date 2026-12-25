// 文化盒 · Cảnh 360° (25/12/2026). Khoá = id điểm 景点 trong VH_BJ.tq; điểm có khoá ở đây thì thu-diem.html tự hiện nút "Đứng giữa cảnh 360°".
// vat: o = [[x, y, bán kính chạm]] đo trên ảnh 2000×1000, phần tử đầu là chỗ đặt chấm. nen = vật phủ khắp cảnh, chạm đâu cũng đúng trừ các vật liệt kê.
// Ảnh: Poly Haven (CC0), anh/360/<anh>-4k.webp (mọi máy) + -8k.webp (máy tính). Sao lưu ở localStorage 'vh-360' {id: sao}, từ đã xem vào Sổ từ 'vh-tu'.
window.VH_360={
changcheng:{c:'bj',anh:'mutianyu',zh:'慕田峪',py:'Mùtiányù',ten:'Trường Thành',tac:'Greg Zaal',sang:1,yaw:43,pitch:2,gioi:'Đứng trong tháp canh Trường Thành, đoạn Mộ Điền Dục, Bắc Kinh.',tro:'Chơi: Tìm trong tháp',lai:'Xem lại tháp',
vat:[
 {id:'chuang',zh:'窗户',py:'chuānghu',vi:'cửa sổ',mo:'Lính canh đứng trong tháp, nhìn ra và bắn tên qua những ô cửa này. Tên riêng của chúng là 箭窗.',o:[[1237,358,45],[1237,480,92],[1237,610,95],[1237,710,60],[1815,510,68],[266,508,22],[745,505,20]]},
 {id:'tian',zh:'天空',py:'tiānkōng',vi:'bầu trời',mo:'Nói “trời xanh” là 蓝天: 今天的天空很蓝。',o:[[1237,440,55],[1815,452,28]]},
 {id:'shan',zh:'山',py:'shān',vi:'núi',mo:'Trường Thành ở đây chạy trên sống núi, hai bên là rừng cây xanh.',o:[[1237,585,75],[1790,495,26],[266,515,20]]},
 {id:'cheng',zh:'长城',py:'Chángchéng',vi:'Trường Thành',lien:'不到长城非好汉。',mo:'Chưa đến Trường Thành chưa phải hảo hán. Nhìn kỹ sẽ thấy du khách đang leo trên mặt thành.',o:[[1822,545,30],[1862,530,28]]},
 {id:'zhuan',nen:['tian','shan','cheng','guang','di'],zh:'砖',py:'zhuān',vi:'viên gạch',mo:'Vữa gắn gạch ở một số đoạn thành có trộn nước cháo gạo nếp nên rất bền.',o:[[400,585,75],[540,580,60],[80,620,90],[920,700,60],[1000,560,45],[1420,600,45],[1560,660,65],[1950,660,50],[1830,650,45],[1240,790,60],[200,330,150],[600,250,190],[1000,220,170],[1500,250,190],[1800,270,170]]},
 {id:'men',zh:'拱门',py:'gǒngmén',vi:'cửa vòm',mo:'Gạch xếp thành vòm cong, đỡ được sức nặng phía trên mà không cần xà.',o:[[750,590,85],[750,470,70],[750,700,60],[250,540,55],[250,640,50]]},
 {id:'guang',zh:'阳光',py:'yángguāng',vi:'ánh nắng',mo:'Nắng lọt qua cửa sổ, in một vệt sáng lên chân tường.',o:[[876,797,34],[1130,700,40]]},
 {id:'di',zh:'地面',py:'dìmiàn',vi:'mặt đất, nền',mo:'Nền tháp lát gạch và đá, qua mấy trăm năm vẫn đi lại được.',o:[[560,850,60],[1000,1000,190],[750,740,40],[262,730,45],[1770,770,40]]}
]},
yiheyuan:{c:'bj',anh:'xiequyuan',zh:'谐趣园',py:'Xiéqùyuán',ten:'Vườn Hài Thú',tac:'Greg Zaal',sang:.86,yaw:-20,pitch:-3,gioi:'“Vườn trong vườn” của Di Hoà Viên, Bắc Kinh.',tro:'Chơi: Tìm trong vườn',lai:'Dạo lại vườn',
vat:[
 {id:'liu',zh:'柳树',py:'liǔshù',vi:'cây liễu',mo:'Liễu rủ bên hồ là hình ảnh quen thuộc của vườn Trung Hoa. Cành ra lá non báo hiệu mùa xuân.',o:[[330,300,150],[610,440,45],[810,440,65],[1110,470,65]]},
 {id:'yu',zh:'金鱼',py:'jīnyú',vi:'cá vàng',mo:'Chữ 鱼 (cá) đọc giống 余 (dư): cá gợi lời chúc dư dả, 年年有余.',o:[[955,768,40],[375,665,55],[530,750,24],[626,768,24],[1032,735,24],[750,670,22],[815,625,45],[830,660,20]]},
 {id:'ting',zh:'亭子',py:'tíngzi',vi:'đình hóng mát',mo:'Có mái, bốn phía để thoáng: chỗ ngồi nghỉ và ngắm cảnh.',o:[[904,480,55],[1240,484,42]]},
 {id:'bian',zh:'匾',py:'biǎn',vi:'biển gỗ treo trên cửa',mo:'Biển này viết 澄爽斋, tên của ngôi nhà. Chữ trên biển cổ đọc từ phải sang trái.',o:[[1729,372,38]]},
 {id:'lian',zh:'对联',py:'duìlián',vi:'câu đối',lien:'芝砌春光，兰池夏气；<br>菊含秋馥，桂映冬荣。',mo:'Hai vế có đủ bốn mùa: 春 xuân, 夏 hạ, 秋 thu, 冬 đông. Đọc vế bên phải trước.',o:[[1809,450,36],[1654,450,36]]},
 {id:'lang',zh:'走廊',py:'zǒuláng',vi:'hành lang',mo:'Hành lang có mái nối các ngôi nhà quanh hồ, nắng mưa đều đi dạo được.',o:[[1429,482,48],[70,480,65]]},
 {id:'gan',zh:'栏杆',py:'lángān',vi:'lan can',mo:'Lan can đá chạy quanh hồ, vừa giữ an toàn vừa để trang trí.',o:[[1390,645,75],[1270,660,85],[1480,615,45],[100,650,95],[270,690,75]]},
 {id:'jie',zh:'台阶',py:'táijiē',vi:'bậc thềm',mo:'Bước lên mấy bậc đá này là tới cửa nhà 澄爽斋.',o:[[1730,566,60]]}
]}
};
