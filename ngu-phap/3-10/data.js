// Bài ngữ pháp 【三10】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三10", title:"动量词：顿、口、眼", vi:"Lượng từ động tác 顿, 口, 眼 — trận, ngụm, cái (nhìn)", tag:"词类 · 量词",
goals:[
 "Dùng <b>顿</b> cho bữa ăn, trận mắng; <b>口</b> cho ngụm, miếng; <b>眼</b> cho cái nhìn.",
 "Đặt <b>động từ + số + 顿 / 口 / 眼</b>.",
 "Dùng 一眼、一口 cho hành động nhanh, ít."],
intro:"Ba lượng từ động tác này mượn danh từ chỉ <b>bộ phận / dụng cụ</b> của hành động: 口 (miệng), 眼 (mắt).",
rules:[
 {cap:[3,4,5], t:"V + số + 顿 / 口 / 眼", sub:"动量词", fx:[["Động từ",""],["Số",""],["顿 / 口 / 眼",null]], mean:"批评一顿 mắng một trận · 喝一口 uống một ngụm · 看一眼 nhìn một cái.",
  ex:[["{1|批评}{2|一}{3|顿}　{1|喝}{2|一}{3|口}　{1|看}{2|一}{3|眼}","pīpíng yí dùn　hē yì kǒu　kàn yì yǎn","mắng một trận　uống một ngụm　nhìn một cái","等级标准"]]},
 {cap:[3], t:"声: số lần phát ra tiếng", sub:"声", fx:[["V",""],["(了)",""],["Số",""],["声",null]], mean:"声 đếm số tiếng kêu, tiếng gọi.",
  ex:[["他大{1|叫}{2|了}{3|一}{4|声}。", "Tā dà jiàole yì shēng.", "Anh ấy kêu to một tiếng."],
      ["门外{1|响}{2|了}{3|两}{4|声}。", "Mén wài xiǎngle liǎng shēng.", "Ngoài cửa vang lên hai tiếng."]]}],
notes:[{t:"顿 cho bữa ăn", html:"<span class='zh'>一天吃三顿饭</span> (một ngày ăn ba bữa) — ở đây 顿 là lượng từ danh từ."}],
cmp:[
 {vn:"Bạn nếm thử một miếng đi.", zh:"你尝一[口]吧。", py:"Nǐ cháng yì kǒu ba.", ok:true, why:"“một miếng” sau động từ."},
 {vn:"Anh ấy nhìn tôi một cái.", zh:"他看了我一[眼]。", py:"Tā kàn le wǒ yì yǎn.", ok:true, why:"Người (tân ngữ đại từ) đứng trước 一眼."}],
ex:[
 ["妈妈把我批评了一[顿]。","Māma bǎ wǒ pīpíng le yí dùn.","Mẹ mắng tôi một trận."],
 ["我只喝了一[口]咖啡。","Wǒ zhǐ hē le yì kǒu kāfēi.","Tôi chỉ uống một ngụm cà phê."],
 ["他看了一[眼]手机。","Tā kàn le yì yǎn shǒujī.","Anh ấy liếc nhìn điện thoại một cái."]],
errs:[
 {bad:"我喝一口了咖啡。", good:"我喝了一口咖啡。", why:"了 đứng ngay sau động từ, rồi mới đến số lượng."},
 {bad:"他看了一眼我。", good:"他看了我一眼。", why:"Tân ngữ là đại từ chỉ người đứng trước 一眼."}],
practice:[
 {t:"A. Chọn lượng từ đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"喝一＿水", vi:"uống một ＿ nước", o:["口","眼","顿"], a:0, why:"Ngụm → 口."},
  {q:"看一＿", vi:"nhìn một ＿", o:["口","眼","顿"], a:1, why:"Cái nhìn → 眼."},
  {q:"批评一＿", vi:"mắng một ＿", o:["口","眼","顿"], a:2, why:"Trận → 顿."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["他","看了","我","一眼"], a:"他看了我一眼。", vi:"Anh ấy nhìn tôi một cái."},
  {w:["我","只","喝了","一口","咖啡"], a:"我只喝了一口咖啡。", vi:"Tôi chỉ uống một ngụm cà phê."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Bạn nếm thử một miếng đi.", a:"你尝一口吧。", alt:"你{尝尝|尝一尝|尝一下}{吧|}"},
  {q:"Một ngày tôi ăn ba bữa.", a:"我一天吃三顿饭。", alt:"我{一天|每天}吃三{顿|餐}{饭|}"}]},
 {t:"D. Từ bổ sung", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"走的时候叫我一＿。", vi:"Lúc đi gọi tôi một tiếng.", o:["声", "趟的", "页"], a:0, why:"叫一声."}]}],
rel:["二11","三09","二52","三50"]
};
