// Bài ngữ pháp 【三35】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三35", title:"看起来", vi:"看起来 — trông có vẻ", tag:"短语 · 固定短语",
goals:[
 "Dùng <b>(S) + 看起来 + tính từ / cụm từ</b> để nhận xét dựa trên vẻ ngoài.",
 "Đặt 看起来 sau chủ ngữ hoặc đầu câu.",
 "Phân biệt với 看上去 【三36】 (gần nghĩa)."],
intro:"看起来 = “trông có vẻ”: đánh giá dựa vào những gì <b>nhìn thấy</b>, chưa chắc chắn.",
rules:[
 {t:"S + 看起来 + Adj / cụm từ", sub:"看起来", fx:[["Chủ ngữ",""],["看起来",null],["(很 / 有点儿) + tính từ",""]], mean:"",
  ex:[["{1|这些苹果}{2|看起来}{3|很好吃}。","Zhèxiē píngguǒ kàn qǐlai hěn hǎochī.","Những quả táo này trông có vẻ rất ngon.","等级标准"],
      ["{1|她}工作了一天，{2|看起来}{3|有点儿累}。","Tā gōngzuò le yì tiān, kàn qǐlai yǒudiǎnr lèi.","Cô ấy làm cả ngày, trông có vẻ hơi mệt.","等级标准"]]}],
cmp:[
 {vn:"Trông anh ấy có vẻ rất vui.", zh:"他[看起来]很高兴。", py:"Tā kàn qǐlai hěn gāoxìng.", ok:true, why:"“trông … có vẻ” = 看起来, đặt sau chủ ngữ."}],
ex:[
 ["这道题[看起来]很难，其实很简单。","Zhè dào tí kàn qǐlai hěn nán, qíshí hěn jiǎndān.","Bài này trông có vẻ khó, thật ra rất đơn giản."],
 ["[看起来]要下雨了。","Kàn qǐlai yào xià yǔ le.","Trông như sắp mưa rồi."]],
errs:[
 {bad:"他很高兴看起来。", good:"他看起来很高兴。", why:"看起来 đứng trước phần nhận xét."},
 {bad:"他看起来是很高兴。", good:"他看起来很高兴。", why:"Không chèn 是 trước tính từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Táo này trông có vẻ ngon.", o:["这些苹果很好吃看起来。","这些苹果看起来很好吃。"], a:1, why:"S + 看起来 + Adj."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["她","看起来","有点儿","累"], a:"她看起来有点儿累。", vi:"Cô ấy trông có vẻ hơi mệt."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Trông anh ấy có vẻ rất vui.", a:"他看起来很高兴。", alt:"他看{起来|上去|样子}{很|挺|非常}{高兴|开心}"},
  {q:"Trông như sắp mưa rồi.", a:"看起来要下雨了。/ 看起来快要下雨了。", alt:"{看起来|看上去|看样子}{快|就|快要|要}{要|}下雨了"}]}],
rel:["三36","二19","三47","三18"]
};
