// Bài ngữ pháp 【新3.21】 — điểm chỉ có trong đề cương thi HSK mới 2025. Câu ví dụ biên soạn bổ sung, chờ cô duyệt.
window.NP_LESSON={
code:"新3.21", title:"否定副词：不必、不用", vi:"不必, 不用 — không cần", tag:"词类 · 副词",
goals:[
 "Dùng <b>不用 / 不必 + động từ</b> = không cần làm gì.",
 "Biết 不用 hay dùng khi nói, 不必 trang trọng hơn.",
 "Phân biệt 不用 (không cần) với 别 (đừng)."],
intro:"Khi việc gì <b>không cần thiết</b>, tiếng Trung dùng 不用 hoặc 不必 trước động từ. Đây là cách từ chối lịch sự, hay gặp khi đáp lời cảm ơn, lời mời.",
rules:[
 {t:"S + 不用 / 不必 + V", sub:"不用 · 不必", fx:[["S",""],["不用 / 不必",null],["V",""]], mean:"Không cần làm gì.",
  ex:[["{1|明天}{2|不用}{3|上课}。","Míngtiān búyòng shàngkè.","Mai không cần đi học."],
      ["{1|你}{2|不必}{3|来接我}，我自己去。","Nǐ búbì lái jiē wǒ, wǒ zìjǐ qù.","Bạn không cần đến đón tôi, tôi tự đi."]]},
 {t:"不用 + 谢 / 客气", sub:"đáp lời", fx:[["不用",null],["谢 / 客气",""]], mean:"Đáp lời cảm ơn: không có gì.",
  ex:[["——谢谢你！——{1|不用}{2|谢}。","— Xièxie nǐ! — Búyòng xiè.","— Cảm ơn bạn! — Không có gì."]]}],
notes:[{t:"不用 và 别", html:"<span class='zh'>不用去</span> = không cần đi (đi cũng được); <span class='zh'>别去</span> = đừng đi (khuyên, cấm)."}],
cmp:[
 {vn:"Bạn không cần mua, tôi có rồi.", zh:"你[不用]买，我有了。", py:"Nǐ búyòng mǎi, wǒ yǒu le.", ok:true, why:"“không cần” = 不用, đặt trước động từ."}],
ex:[
 ["[不用]着急，我们时间很多。","Búyòng zháojí, wǒmen shíjiān hěn duō.","Không cần vội, chúng ta còn nhiều thời gian."],
 ["这件事你[不必]告诉他。","Zhè jiàn shì nǐ búbì gàosu tā.","Chuyện này bạn không cần nói với anh ấy."]],
errs:[
 {bad:"你没用来接我。", good:"你不用来接我。", why:"“không cần” là 不用 (búyòng); 没用 (méiyòng) nghĩa là “vô dụng”."},
 {bad:"你用不来接我。", good:"你不用来接我。", why:"不用 đi liền nhau, đứng trước động từ."},
 {bad:"你不用去！（ý: cấm, nguy hiểm）", good:"你别去！", why:"Cấm, khuyên ngăn → 别; 不用 chỉ là “không cần”."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Bạn không cần đến đón tôi.", o:["你用不来接我。","你不用来接我。"], a:1, why:"S + 不用 + V."},
  {q:"Đừng đi, bên ngoài mưa to lắm!", o:["别去，外面雨很大！","不用去，外面雨很大！"], a:0, why:"Khuyên ngăn → 别."},
  {q:"——谢谢！——＿＿谢。", vi:"— Cảm ơn! — Không có gì.", o:["不用","不要"], a:0, why:"不用谢 = không có gì."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["明天","不用","上课"], a:"明天不用上课。", vi:"Mai không cần đi học."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Bạn không cần mua, tôi có rồi.", a:"你不用买，我有了。/ 你不必买，我有了。/ 你不用买了，我有了。", alt:"你{不用|不必|不需要}买{了|}{，|}我{已经|}有了"},
  {q:"Không cần vội.", a:"不用着急。/ 不必着急。/ 不用急。", alt:"{不用|不必|不要|别}{着急|急}"}]}],
rel:["一14","一34","二02","三04"]
};
