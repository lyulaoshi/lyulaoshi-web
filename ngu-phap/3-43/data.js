// Bài ngữ pháp 【三43】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三43", title:"动词性词语、形容词性词语作主语", vi:"Động từ, tính từ làm chủ ngữ", tag:"句子成分 · 主语",
goals:[
 "Dùng <b>động từ / cụm động từ</b> làm chủ ngữ: 哭对身体有好处.",
 "Dùng <b>tính từ / cụm tính từ</b> làm chủ ngữ: 紧张有什么用?",
 "Không thêm “việc / sự” như tiếng Việt."],
intro:"Tiếng Việt thường thêm “việc, sự”: “<b>Việc</b> khóc có lợi…”. Tiếng Trung để <b>động từ / tính từ đứng thẳng</b> làm chủ ngữ.",
rules:[
 {t:"Động từ / tính từ (cụm) + vị ngữ", sub:"动词性 · 形容词性主语", fx:[["Động từ / tính từ (cụm)",null],["Vị ngữ",""]], mean:"",
  ex:[["{1|哭}{2|对身体有好处}。","Kū duì shēntǐ yǒu hǎochù.","Khóc có lợi cho sức khỏe.","等级标准"],
      ["{1|早一点儿来}{2|比较合适}。","Zǎo yìdiǎnr lái bǐjiào héshì.","Đến sớm một chút thì hợp hơn.","等级标准"],
      ["{1|紧张}{2|有什么用}？","Jǐnzhāng yǒu shénme yòng?","Căng thẳng thì có ích gì?","等级标准"],
      ["{1|太冷了}{2|不好}，{1|太热了}{2|也不好}。","Tài lěng le bù hǎo, tài rè le yě bù hǎo.","Lạnh quá không tốt, nóng quá cũng không tốt.","等级标准"]]}],
cmp:[
 {vn:"Việc học tiếng Trung rất thú vị.", zh:"[学中文]很有意思。", py:"Xué Zhōngwén hěn yǒu yìsi.", ok:false, tag:"(không dịch “việc”)", why:"Cụm động từ tự làm chủ ngữ."}],
ex:[
 ["[运动]对身体好。","Yùndòng duì shēntǐ hǎo.","Vận động tốt cho sức khỏe."],
 ["[学中文]不太难。","Xué Zhōngwén bú tài nán.","Học tiếng Trung không khó lắm."]],
errs:[
 {bad:"事情学中文很有意思。", good:"学中文很有意思。", why:"Không dịch “việc” thành 事情."},
 {bad:"的学中文很有意思。", good:"学中文很有意思。", why:"Không cần thêm từ nào trước cụm động từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Việc học tiếng Trung rất thú vị.", o:["事情学中文很有意思。","学中文很有意思。"], a:1, why:"Cụm động từ làm chủ ngữ."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["哭","对身体","有","好处"], a:"哭对身体有好处。", vi:"Khóc có lợi cho sức khỏe."},
  {w:["紧张","有","什么","用"], a:"紧张有什么用？", vi:"Căng thẳng thì có ích gì?"}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Vận động tốt cho sức khỏe.", a:"运动对身体好。/ 运动对身体很好。", alt:"{运动|锻炼}对{身体|健康}{很|}好/运动有益健康"}]}],
rel:["一24","三44","三45","二40"]
};
