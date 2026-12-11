// Bài ngữ pháp 【二28】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"二28", title:"介词：为", vi:"Giới từ 为¹ — “vì, cho” (đối tượng, nguyên nhân của cảm xúc)", tag:"词类 · 介词 · 引出目的、原因",
goals:[
 "Dùng <b>为 + người / việc + động từ / tính từ</b>: 为你高兴 (mừng cho bạn).",
 "Dùng câu chúc <b>为……干杯！</b>",
 "Đặt cụm 为…… trước động từ / tính từ."],
intro:"为¹ (wèi) dẫn ra <b>người / việc</b> mà hành động, cảm xúc hướng tới. Hay gặp: 为……高兴, 为……干杯.",
rules:[
 {t:"为 + đối tượng + V / Adj", sub:"为¹", fx:[["(S)",""],["为",null],["người / việc",""],["高兴 / 干杯 / 担心…",""]], mean:"Vì, cho ai / điều gì.",
  ex:[["{2|为}{3|大家的健康}{4|干杯}！","Wèi dàjiā de jiànkāng gān bēi!","Cạn ly vì sức khỏe của mọi người!","等级标准"],
      ["{1|我们}都{2|为}{3|你的好成绩}{4|高兴}。","Wǒmen dōu wèi nǐ de hǎo chéngjì gāoxìng.","Chúng tôi đều mừng cho thành tích tốt của bạn.","等级标准"]]}],
notes:[
 {t:"为 · 为了", html:"为了 (vì mục đích) học ở 【三26】; 为² (thay, cho) ở 【三23】."}],
cmp:[
 {vn:"Tôi mừng cho bạn.", zh:"我[为你]高兴。", py:"Wǒ wèi nǐ gāoxìng.", ok:true, why:"“cho bạn” lên trước tính từ."},
 {vn:"Cạn ly vì tình bạn!", zh:"[为]我们的友谊干杯！", py:"Wèi wǒmen de yǒuyì gān bēi!", ok:true, why:"Câu chúc cố định."}],
ex:[
 ["妈妈常常[为]我担心。","Māma chángcháng wèi wǒ dānxīn.","Mẹ thường lo lắng cho tôi."],
 ["[为]我们的友谊干杯！","Wèi wǒmen de yǒuyì gān bēi!","Cạn ly vì tình bạn của chúng ta!"],
 ["我真[为]他高兴。","Wǒ zhēn wèi tā gāoxìng.","Tôi thật mừng cho anh ấy."]],
errs:[
 {bad:"我高兴为你。", good:"我为你高兴。", why:"Cụm 为 trước tính từ."},
 {bad:"干杯为大家的健康！", good:"为大家的健康干杯！", why:"为… đứng trước 干杯."},
 {bad:"妈妈担心为我。", good:"妈妈为我担心。", why:"Cụm 为 trước động từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Tôi mừng cho bạn.", o:["我高兴为你。","我为你高兴。","为我你高兴。"], a:1, why:"为 + N + Adj."},
  {q:"Cạn ly vì sức khỏe mọi người!", o:["为大家的健康干杯！","干杯为大家的健康！","大家的健康为干杯！"], a:0, why:"为…干杯."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["我们","都","为","你的","好成绩","高兴"], a:"我们都为你的好成绩高兴。", vi:"Chúng tôi đều mừng cho thành tích tốt của bạn."},
  {w:["妈妈","常常","为","我","担心"], a:"妈妈常常为我担心。", vi:"Mẹ thường lo cho tôi."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Cạn ly vì tình bạn của chúng ta!", a:"为我们的友谊干杯！", alt:"为{了|}我们的友{谊|情}干杯"},
  {q:"Tôi thật mừng cho anh ấy.", a:"我真为他高兴。", alt:"我{真|很|真的}{为|替}他{感到|}高兴"}]}],
rel:["三26","三23","二26","二25"]
};
