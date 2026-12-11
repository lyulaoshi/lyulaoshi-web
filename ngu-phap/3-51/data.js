// Bài ngữ pháp 【三51】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三51", title:"数量补语4：动词＋时量补语（动作持续的时间）", vi:"Bổ ngữ số lượng 4 — V + thời lượng: làm bao lâu", tag:"句子成分 · 补语",
goals:[
 "Nói hành động <b>kéo dài bao lâu</b>: V + (了) + thời lượng.",
 "Có tân ngữ: <b>lặp động từ</b> (学中文学了两年) hoặc <b>thời lượng + 的 + tân ngữ</b> (学了两年的中文).",
 "Đại từ chỉ người: V + người + thời lượng (等了他半个小时)."],
intro:"Bổ ngữ thời lượng đứng <b>sau động từ</b>. Khi có tân ngữ, cần sắp xếp theo một trong các cách dưới đây.",
rules:[
 {t:"V + O + V + 了 + thời lượng", sub:"重复动词", fx:[["V + tân ngữ",""],["V + 了",null],["thời lượng",""]], mean:"",
  ex:[["我{1|学中文}{2|学了}{3|两年}。","Wǒ xué Zhōngwén xué le liǎng nián.","Tôi học tiếng Trung được hai năm.","等级标准"],
      ["我{1|等他}{2|等了}{3|半个多小时}。","Wǒ děng tā děng le bàn ge duō xiǎoshí.","Tôi đợi anh ấy hơn nửa tiếng.","等级标准"],
      ["他{1|游泳}{2|游了}{3|四十分钟}。","Tā yóuyǒng yóu le sìshí fēnzhōng.","Anh ấy bơi 40 phút.","等级标准"]]},
 {t:"V + 了 + thời lượng (+ 的) + O", sub:"时量在前", fx:[["V + 了",""],["thời lượng (+ 的)",null],["tân ngữ",""]], mean:"Tân ngữ là người: V + người + thời lượng.",
  ex:[["我{1|学了}{2|两年}{3|中文}。","Wǒ xué le liǎng nián Zhōngwén.","Tôi học hai năm tiếng Trung.","等级标准"],
      ["我{1|等了}{3|他}{2|半个多小时}。","Wǒ děng le tā bàn ge duō xiǎoshí.","Tôi đợi anh ấy hơn nửa tiếng.","等级标准"],
      ["他{1|游了}{2|四十分钟的}{3|泳}。","Tā yóu le sìshí fēnzhōng de yǒng.","Anh ấy bơi 40 phút.","等级标准"]]}],
cmp:[
 {vn:"Tôi học tiếng Trung hai năm rồi.", zh:"我学中文学了[两年]了。", py:"Wǒ xué Zhōngwén xué le liǎng nián le.", ok:true, why:"Có 了 cuối câu = đến giờ vẫn đang học."}],
ex:[
 ["我昨天睡了[八个小时]。","Wǒ zuótiān shuì le bā ge xiǎoshí.","Hôm qua tôi ngủ tám tiếng."],
 ["他看电视看了[两个小时]。","Tā kàn diànshì kàn le liǎng ge xiǎoshí.","Anh ấy xem ti vi hai tiếng."]],
errs:[
 {bad:"我学中文了两年。", good:"我学中文学了两年。/ 我学了两年中文。", why:"Có tân ngữ thì lặp động từ hoặc đặt thời lượng trước tân ngữ."},
 {bad:"我两年学中文。", good:"我学了两年中文。", why:"Thời lượng đứng sau động từ."},
 {bad:"我等了半个小时他。", good:"我等了他半个小时。", why:"Người đứng trước thời lượng."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Tôi học tiếng Trung hai năm.", o:["我学中文了两年。","我学了两年中文。","我两年学中文。"], a:1, why:"V了 + thời lượng + O."},
  {q:"Tôi đợi anh ấy nửa tiếng.", o:["我等了半个小时他。","我等了他半个小时。"], a:1, why:"Người trước thời lượng."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["他","看电视","看了","两个小时"], a:"他看电视看了两个小时。", vi:"Anh ấy xem ti vi hai tiếng."},
  {w:["我","学了","两年","中文"], a:"我学了两年中文。", vi:"Tôi học hai năm tiếng Trung."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Hôm qua tôi ngủ tám tiếng.", a:"我昨天睡了八个小时。/ 昨天我睡了八个小时。", alt:"{昨天|}我{昨天|}睡了八{个|}{小时|钟头}{的觉|}"},
  {q:"Anh ấy bơi 40 phút.", a:"他游泳游了四十分钟。/ 他游了四十分钟的泳。", alt:"他游{泳游|}了四十分钟{的泳|}"}]},
 {t:"D. Đúng hay sai?", sub:"câu này đúng hay sai — sai thì sửa thế nào?", type:"choice", items:[
  {q:"我学了两年中文。", vi:"Tôi học hai năm tiếng Trung.", o:["Đúng","Sai"], a:0, why:"V + 了 + thời lượng + O."},
  {q:"我两个小时看电视。", vi:"Tôi xem ti vi hai tiếng.", o:["Đúng","Sai"], a:1, why:"Thời lượng đứng sau động từ: 我看了两个小时电视。/ 我看电视看了两个小时。"},
  {q:"我等了他半个小时。", vi:"Tôi đợi anh ấy nửa tiếng.", o:["Đúng","Sai"], a:0, why:"Người + thời lượng."},
  {q:"我学中文了两年。", vi:"Tôi học tiếng Trung hai năm.", o:["Đúng","Sai"], a:1, why:"Lặp động từ: 我学中文学了两年。/ 我学了两年中文。"}]},
 {t:"E. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Tôi ngủ 8 tiếng.", o:["我睡了八个小时。", "我八个小时睡了。"], a:0, why:"V + 了 + thời lượng."},
  {q:"Tôi đợi anh ấy nửa tiếng.", o:["我等了他半个小时。", "我等了半个小时他。"], a:0, why:"Đại từ người: V + người + thời lượng."},
  {q:"Anh ấy học tiếng Trung được hai năm rồi (vẫn đang học).", o:["他学中文学了两年了。", "他学中文学了两年。"], a:0, why:"了 cuối câu: đến giờ vẫn tiếp tục."},
  {q:"Hôm qua tôi chạy bộ một tiếng.", o:["昨天我跑步跑了一个小时。", "昨天我跑步了一个小时。"], a:0, why:"V + O + V + 了 + thời lượng."}]},
 {t:"F. Dịch thêm", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Tôi học tiếng Trung một năm.", a:"我学了一年中文。/ 我学中文学了一年。/ 我学了一年的中文。", alt:"我学{了|}一年{的|}{中文|汉语}/我学{中文|汉语}学了一年"},
  {q:"Hôm qua tôi xem ti vi hai tiếng.", a:"昨天我看了两个小时电视。/ 我昨天看了两个小时电视。/ 昨天我看电视看了两个小时。/ 我昨天看电视看了两个小时。/ 昨天我看了两个小时的电视。/ 我昨天看了两个小时的电视。", alt:"{昨天|}我{昨天|}{看电视看|看}了两{个|}{小时|钟头}{的|}{电视|}"},
  {q:"Tôi đợi bạn 20 phút.", a:"我等了你二十分钟。/ 我等你等了二十分钟。", alt:"我{等了你|等你等了}二十分钟"}]}],
rel:["二12","三52","三59","三50"]
};
