// Bài ngữ pháp 【三21】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三21", title:"介词：自从", vi:"Giới từ 自从 — từ khi (trong quá khứ)", tag:"词类 · 介词 · 引出时间、处所",
goals:[
 "Dùng <b>自从 + mốc / sự việc (+ 以后)，……</b> nói từ một thời điểm trong quá khứ đến nay.",
 "Chỉ dùng cho <b>quá khứ</b> (không dùng cho tương lai).",
 "Vế sau thường có 就 / 一直 / 都."],
intro:"自从 = “từ khi / kể từ khi” — mốc bắt đầu luôn ở <b>quá khứ</b>, kéo dài đến hiện tại.",
rules:[
 {t:"自从 + sự việc (+ 以后)，vế sau", sub:"自从", fx:[["自从",null],["sự việc / thời điểm (quá khứ)",""],["(以后)",""],["，",""],["vế sau",""]], mean:"",
  ex:[["{1|自从}{2|修了公路}，{4|这儿的交通就方便多了}。","Zìcóng xiū le gōnglù, zhèr de jiāotōng jiù fāngbiàn duō le.","Từ khi làm đường, giao thông ở đây thuận tiện hơn nhiều.","等级标准"],
      ["{1|自从}{2|来到中国}，{4|他就喜欢上了中国菜}。","Zìcóng láidào Zhōngguó, tā jiù xǐhuanshang le Zhōngguó cài.","Từ khi đến Trung Quốc, anh ấy thích món Trung Quốc.","等级标准"]]}],
notes:[{t:"自从 và 从", html:"Tương lai dùng <span class='zh'>从</span>: <span class='zh'>从明天起……</span> (<svg class='lli no' aria-hidden='true'><use href='/chung/ic.svg?v=6fb322a0#sai'/></svg> 自从明天) 【三39】."}],
cmp:[
 {vn:"Từ khi học tiếng Trung, tôi rất thích Trung Quốc.", zh:"[自从]学了中文，我就很喜欢中国。", py:"Zìcóng xué le Zhōngwén, wǒ jiù hěn xǐhuan Zhōngguó.", ok:true, why:"Mốc quá khứ → 自从."}],
ex:[
 ["[自从]上了大学，我就很少回家。","Zìcóng shàng le dàxué, wǒ jiù hěn shǎo huí jiā.","Từ khi vào đại học, tôi ít về nhà."],
 ["[自从]那天以后，我再也没见过他。","Zìcóng nà tiān yǐhòu, wǒ zài yě méi jiàn guo tā.","Từ hôm đó, tôi không gặp lại anh ấy nữa."]],
errs:[
 {bad:"自从明天，我要早起。", good:"从明天起，我要早起。", why:"自从 chỉ dùng cho quá khứ."},
 {bad:"自从来到中国，就他喜欢中国菜。", good:"自从来到中国，他就喜欢中国菜。", why:"就 sau chủ ngữ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Từ mai tôi sẽ dậy sớm.", o:["自从明天，我要早起。","从明天起，我要早起。"], a:1, why:"Tương lai dùng 从……起."},
  {q:"Từ khi vào đại học, tôi ít về nhà.", o:["自从上了大学，我就很少回家。","自从上了大学，就我很少回家。"], a:0, why:"S + 就."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["自从","来到中国","他","就","喜欢上了","中国菜"], a:"自从来到中国，他就喜欢上了中国菜。", vi:"Từ khi đến Trung Quốc, anh ấy thích món Trung Quốc."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Từ hôm đó, tôi không gặp lại anh ấy nữa.", a:"自从那天以后，我再也没见过他。/ 自从那天，我再也没见过他。", alt:"{自从|从}那天{以后|起|开始|}{，|}我{就|}{再也没|再也没有}见{过|到}他"}]}],
rel:["三39","一15","二47","三20"]
};
