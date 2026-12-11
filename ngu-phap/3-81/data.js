// Bài ngữ pháp 【三81】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三81", title:"X什么（啊）", vi:"X什么（啊） — … cái gì mà … (phủ nhận)", tag:"口语格式",
goals:[
 "Dùng <b>X + 什么 (啊)</b> để <b>phản đối, phủ nhận</b> điều người khác nói / làm.",
 "Hiểu đây <b>không phải câu hỏi</b>: 舒服什么 = chẳng thoải mái gì cả."],
intro:"Giống “Chơi gì mà chơi!”, “Thoải mái gì chứ!” trong tiếng Việt. Giọng hơi gắt, chỉ dùng khi nói với người thân quen.",
rules:[
 {t:"X + 什么 (啊)，lý do / đề nghị", sub:"口语", fx:[["X (V / Adj)",""],["什么 (啊)",null],["·",""],["lý do / đề nghị",""]], mean:"",
  ex:[["{1|玩儿}{2|什么}，{3|我们赶快工作吧}。","Wánr shénme, wǒmen gǎnkuài gōngzuò ba.","Chơi gì mà chơi, chúng ta mau làm việc đi.","等级标准"],
      ["{1|舒服}{2|什么啊}，{3|办公室空调坏了}。","Shūfu shénme a, bàngōngshì kōngtiáo huài le.","Thoải mái gì chứ, điều hòa văn phòng hỏng rồi.","等级标准"]]}],
cmp:[
 {vn:"Đẹp gì mà đẹp!", zh:"[好看什么]！", py:"Hǎokàn shénme!", ok:true, why:"X + 什么 = “X gì mà X”; không có dấu hỏi."}],
ex:[
 ["A：这个菜很便宜。B：[便宜什么啊]，一百块呢！","A: Zhège cài hěn piányi. B: Piányi shénme a, yìbǎi kuài ne!","A: Món này rẻ lắm. B: Rẻ gì mà rẻ, những một trăm tệ đấy!"]],
errs:[
 {bad:"什么舒服啊，空调坏了。", good:"舒服什么啊，空调坏了。", why:"什么 đứng sau X."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"“舒服什么啊” nghĩa là gì?", vi:"Thoải mái gì chứ.", o:["Thoải mái thế nào?","Chẳng thoải mái gì cả."], a:1, why:"Phủ nhận, không phải câu hỏi."},
  {q:"Thoải mái gì chứ, điều hòa hỏng rồi.", o:["什么舒服啊，空调坏了。","舒服什么啊，空调坏了。"], a:1, why:"X + 什么."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["玩儿","什么，","我们","赶快","工作吧"], a:"玩儿什么，我们赶快工作吧。", vi:"Chơi gì mà chơi, chúng ta mau làm việc đi."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Rẻ gì mà rẻ, những một trăm tệ đấy!", a:"便宜什么啊，一百块呢！/ 便宜什么，一百块呢！", alt:"便宜什么{啊|}{，|}{要|}一百{块|元}{钱|}呢"}]}],
rel:["三07","三76","三80","三79"]
};
