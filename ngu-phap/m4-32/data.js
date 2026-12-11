// Bài ngữ pháp 【新4.32】 — theo đề cương thi HSK mới 2025. Câu ví dụ biên soạn bổ sung, chờ cô duyệt.
window.NP_LESSON={
code:"新4.32", title:"拿……来说", vi:"拿……来说 — lấy … mà nói", tag:"短语 · 固定格式",
goals:[
 "Nêu <b>ví dụ cụ thể</b> bằng 拿……来说: lấy … mà nói / chẳng hạn như …",
 "Dùng sau một nhận xét chung.",
 "Phân biệt với 对……来说 (đối với … mà nói)."],
intro:"Muốn nói “<b>lấy tôi làm ví dụ</b>” → <b>拿</b>我<b>来说</b>. Khác với 对我来说 (đối với tôi).",
rules:[
 {t:"Nhận xét chung。拿 + X + 来说，ví dụ", sub:"举例", fx:[["拿",null],["X",""],["来说",null],["·",""],["chi tiết",""]], mean:"Lấy X làm ví dụ.",
  ex:[["很多东西都贵了。{1|拿}{2|蔬菜}{3|来说}，{4|价钱比去年高了不少}。","Hěn duō dōngxi dōu guì le. Ná shūcài láishuō, jiàqián bǐ qùnián gāole bù shǎo.","Nhiều thứ đắt lên. Lấy rau mà nói, giá cao hơn năm ngoái khá nhiều."]]}],
notes:[{t:"拿……来说 ≠ 对……来说", html:"<span class='zh'>对我来说，汉字很难。</span> = đối với tôi, chữ Hán khó. <span class='zh'>拿汉字来说，……</span> = lấy chữ Hán làm ví dụ."}],
cmp:[
 {vn:"Lấy lớp chúng tôi mà nói, hầu hết đều thích tiếng Trung.", zh:"[拿]我们班[来说]，大部分人都喜欢汉语。", py:"Ná wǒmen bān láishuō, dàbùfen rén dōu xǐhuan Hànyǔ.", ok:true, why:"X đặt giữa 拿 và 来说."}],
ex:[
 ["中国菜很不一样。[拿]四川菜[来说]，就很辣。","Zhōngguó cài hěn bù yíyàng. Ná Sìchuān cài láishuō, jiù hěn là.","Món Trung Quốc rất khác nhau. Như món Tứ Xuyên thì rất cay."],
 ["学外语要多练习。[拿]听力[来说]，每天都得听一听。","Xué wàiyǔ yào duō liànxí. Ná tīnglì láishuō, měi tiān dōu děi tīng yi tīng.","Học ngoại ngữ phải luyện nhiều. Như kỹ năng nghe, ngày nào cũng phải nghe."],
 ["[拿]我[来说]，我最喜欢春天。","Ná wǒ láishuō, wǒ zuì xǐhuan chūntiān.","Như tôi thì thích mùa xuân nhất."]],
errs:[
 {bad:"对汉字来说，笔顺很重要。（muốn nêu ví dụ）", good:"拿汉字来说，笔顺很重要。", why:"Nêu ví dụ → 拿……来说."},
 {bad:"拿来说我们班，很多人喜欢汉语。", good:"拿我们班来说，很多人喜欢汉语。", why:"X nằm giữa 拿 và 来说."},
 {bad:"拿我说，我喜欢春天。", good:"拿我来说，我喜欢春天。", why:"Giữ đủ 来说."}],
practice:[
 {t:"A. Chọn đáp án", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"很多东西都贵了。＿蔬菜来说，贵了不少。", vi:"Nhiều thứ đắt lên. Lấy rau mà nói, đắt lên khá nhiều.", o:["拿","对","把"], a:0, why:"拿……来说 nêu ví dụ."},
  {q:"＿我来说，汉语的发音很难。", vi:"Đối với tôi, phát âm tiếng Trung rất khó.", o:["对","拿","给"], a:0, why:"Đối với ai → 对……来说."},
  {q:"Lấy lớp tôi làm ví dụ:", o:["拿我们班来说","拿来说我们班","我们班拿来说"], a:0, why:"拿 + X + 来说."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["拿","我","来说，","我","最喜欢","春天"], a:"拿我来说，我最喜欢春天。", vi:"Như tôi thì thích mùa xuân nhất."},
  {w:["拿","四川菜","来说，","就","很辣"], a:"拿四川菜来说，就很辣。", vi:"Như món Tứ Xuyên thì rất cay."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Lấy lớp chúng tôi mà nói, rất nhiều người thích tiếng Trung.", a:"拿我们班来说，很多人喜欢汉语。/ 拿我们班来说，很多人都喜欢汉语。", alt:"拿我们班来说{，|}{有|}很多人{都|}喜欢{中文|汉语}"}]}],
rel:["三40","新4.30","二25"]
};
