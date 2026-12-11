// Bài ngữ pháp 【三23】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三23", title:"介词：为", vi:"Giới từ 为² — cho, vì (người được hưởng)", tag:"词类 · 介词 · 引出对象",
goals:[
 "Dùng <b>为 + người + động từ</b>: làm gì <b>cho</b> ai.",
 "Biết 为² gần nghĩa 给 nhưng trang trọng hơn.",
 "Đặt cụm 为…… trước động từ."],
intro:"为² (wèi) dẫn ra người <b>được hưởng lợi</b> từ hành động — “làm … cho ai”.",
rules:[
 {t:"为 + người + V", sub:"为²", fx:[["(S)",""],["为",null],["người",""],["Động từ",""]], mean:"",
  ex:[["{1|妈妈}每天{2|为}{3|我们}{4|做饭}。","Māma měi tiān wèi wǒmen zuò fàn.","Mẹ ngày nào cũng nấu cơm cho chúng tôi.","等级标准"],
      ["{1|他}{2|为}{3|我}{4|买了一束花}。","Tā wèi wǒ mǎi le yí shù huā.","Anh ấy mua cho tôi một bó hoa.","等级标准"]]}],
cmp:[
 {vn:"Mẹ nấu cơm cho chúng tôi.", zh:"妈妈[为我们]做饭。", py:"Māma wèi wǒmen zuò fàn.", ok:true, why:"“cho chúng tôi” lên trước động từ (giống 给)."}],
ex:[
 ["老师[为]我们准备了很多资料。","Lǎoshī wèi wǒmen zhǔnbèi le hěn duō zīliào.","Thầy cô chuẩn bị cho chúng tôi rất nhiều tài liệu."],
 ["我们应该[为]人民服务。","Wǒmen yīnggāi wèi rénmín fúwù.","Chúng ta nên phục vụ nhân dân."]],
errs:[
 {bad:"妈妈做饭为我们。", good:"妈妈为我们做饭。", why:"Cụm 为 trước động từ."},
 {bad:"他买了一束花为我。", good:"他为我买了一束花。", why:"Cụm 为 trước động từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Anh ấy mua cho tôi một bó hoa.", o:["他买了一束花为我。","他为我买了一束花。"], a:1, why:"为 + người + V."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["妈妈","每天","为","我们","做饭"], a:"妈妈每天为我们做饭。", vi:"Mẹ ngày nào cũng nấu cơm cho chúng tôi."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Thầy cô chuẩn bị cho chúng tôi nhiều tài liệu.", a:"老师为我们准备了很多资料。/ 老师给我们准备了很多资料。", alt:"老师{为|给}我们准备了{很多|许多|不少}{资料|材料}"}]}],
rel:["二28","二26","三26","三24"]
};
