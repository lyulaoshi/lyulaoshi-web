// Bài ngữ pháp 【三29】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三29", title:"介词：按、按照", vi:"Giới từ 按, 按照 — theo, dựa theo", tag:"词类 · 介词 · 引出凭借、依据",
goals:[
 "Dùng <b>按 / 按照 + căn cứ + động từ</b>: làm theo cái gì.",
 "按 thường đi với danh từ một âm tiết (按天、按月); 按照 với cụm dài hơn.",
 "Đặt cụm 按…… trước động từ."],
intro:"按 / 按照 = “theo, dựa theo” (quy định, kế hoạch, thời gian…). Cụm giới từ đứng <b>trước động từ</b>.",
rules:[
 {t:"按 / 按照 + căn cứ + V", sub:"依据", fx:[["(S)",""],["按 / 按照",null],["căn cứ",""],["Động từ",""]], mean:"",
  ex:[["{1|房租}{2|按}{3|天}或者{2|按}{3|月}{4|计算}。","Fángzū àn tiān huòzhě àn yuè jìsuàn.","Tiền thuê nhà tính theo ngày hoặc theo tháng.","等级标准"],
      ["{1|他们}{2|按照}{3|地图}{4|找到了全部东西}，顺利完成了任务。","Tāmen ànzhào dìtú zhǎodào le quánbù dōngxi, shùnlì wánchéng le rènwu.","Họ tìm được tất cả đồ theo bản đồ, hoàn thành nhiệm vụ suôn sẻ.","等级标准"]]}],
cmp:[
 {vn:"Làm theo kế hoạch.", zh:"[按照]计划做。", py:"Ànzhào jìhuà zuò.", ok:true, why:"“theo kế hoạch” lên trước động từ."}],
ex:[
 ["请[按照]老师说的做。","Qǐng ànzhào lǎoshī shuō de zuò.","Hãy làm theo lời thầy cô nói."],
 ["我们[按]时上课。","Wǒmen àn shí shàng kè.","Chúng tôi lên lớp đúng giờ."]],
errs:[
 {bad:"请做按照老师说的。", good:"请按照老师说的做。", why:"Cụm 按照 trước động từ."},
 {bad:"房租计算按月。", good:"房租按月计算。", why:"Cụm 按 trước động từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Hãy làm theo lời thầy nói.", o:["请做按照老师说的。","请按照老师说的做。"], a:1, why:"按照 + căn cứ + V."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["房租","按月","计算"], a:"房租按月计算。", vi:"Tiền thuê nhà tính theo tháng."},
  {w:["他们","按照","地图","找到了","东西"], a:"他们按照地图找到了东西。", vi:"Họ tìm được đồ theo bản đồ."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Làm theo kế hoạch.", a:"按照计划做。/ 按计划做。", alt:"{按照|按|照|依照}计划{做|进行|办}"}]}],
rel:["三25","一28","三26","三20"]
};
