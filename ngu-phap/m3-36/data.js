// Bài ngữ pháp 【新3.36】 — điểm chỉ có trong đề cương thi HSK mới 2025. Câu ví dụ biên soạn bổ sung, chờ cô duyệt.
window.NP_LESSON={
code:"新3.36", title:"一般来说；不怎么样", vi:"一般来说 — nói chung; 不怎么样 — chẳng ra sao", tag:"短语 · 固定短语",
goals:[
 "Dùng <b>一般来说</b> ở đầu câu để nói điều <b>thường đúng</b>: “nói chung, thông thường”.",
 "Dùng <b>不怎么样</b> để chê nhẹ: “không ra sao, chẳng hay lắm”.",
 "Biết 不怎么样 thường đứng cuối câu, làm vị ngữ."],
intro:"Hai cụm cố định rất hay gặp trong hội thoại: 一般来说 để <b>khái quát</b>, 不怎么样 để <b>đánh giá không tốt</b> một cách nhẹ nhàng.",
rules:[
 {t:"一般来说，……", sub:"一般来说", fx:[["一般来说",null],["·",""],["điều thường xảy ra",""]], mean:"Nói chung, thông thường.",
  ex:[["{1|一般来说}，{2|南方比北方热}。","Yìbān lái shuō, nánfāng bǐ běifāng rè.","Nói chung, miền Nam nóng hơn miền Bắc."],
      ["{1|一般来说}，{2|我晚上十一点睡觉}。","Yìbān lái shuō, wǒ wǎnshang shíyī diǎn shuìjiào.","Thông thường tôi ngủ lúc 11 giờ tối."]]},
 {t:"S + 不怎么样", sub:"不怎么样", fx:[["S",""],["不怎么样",null]], mean:"Không ra sao, không tốt lắm (chê nhẹ).",
  ex:[["{1|这个饭店的菜}{2|不怎么样}。","Zhège fàndiàn de cài bù zěnmeyàng.","Món ở nhà hàng này chẳng ra sao."],
      ["{1|他的汉字写得}{2|不怎么样}。","Tā de Hànzì xiě de bù zěnmeyàng.","Chữ Hán anh ấy viết không đẹp lắm."]]}],
cmp:[
 {vn:"Bộ phim đó chẳng hay lắm.", zh:"那个电影[不怎么样]。", py:"Nàge diànyǐng bù zěnmeyàng.", ok:true, why:"Không nói × 不怎么好看样; 不怎么样 là một cụm cố định."}],
ex:[
 ["[一般来说]，周末人比较多。","Yìbān lái shuō, zhōumò rén bǐjiào duō.","Nói chung cuối tuần người khá đông."],
 ["——这件衣服怎么样？——[不怎么样]，太贵了。","— Zhè jiàn yīfu zěnmeyàng? — Bù zěnmeyàng, tài guì le.","— Chiếc áo này thế nào? — Chẳng ra sao, đắt quá."]],
errs:[
 {bad:"一般说来说，南方很热。", good:"一般来说，南方很热。", why:"Cụm cố định: 一般来说."},
 {bad:"这个菜很不怎么样。", good:"这个菜不怎么样。", why:"不怎么样 không thêm 很 phía trước."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Nói chung, miền Nam nóng hơn miền Bắc.", o:["一般来说，南方比北方热。","一般说来说，南方比北方热。"], a:0, why:"一般来说."},
  {q:"Món này chẳng ra sao.", o:["这个菜很不怎么样。","这个菜不怎么样。"], a:1, why:"Không thêm 很."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["他的","汉字","写得","不怎么样"], a:"他的汉字写得不怎么样。", vi:"Chữ Hán anh ấy viết không đẹp lắm."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Thông thường tôi ngủ lúc 11 giờ tối.", a:"一般来说，我晚上十一点睡觉。", alt:"一般来说{，|}我{晚上|}十一点{钟|}睡{觉|}"},
  {q:"Bộ phim đó chẳng ra sao.", a:"那个电影不怎么样。/ 那部电影不怎么样。", alt:"{那个|那部}电影不怎么样"}]}],
rel:["二19","新3.33","三12","二76"]
};
