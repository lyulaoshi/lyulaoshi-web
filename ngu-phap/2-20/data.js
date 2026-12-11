// Bài ngữ pháp 【二20】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"二20", title:"语气副词：才、都、就、正好", vi:"Phó từ ngữ khí — mới (muộn / ít), đã (… rồi), (sớm) đã, vừa đúng", tag:"词类 · 副词",
goals:[
 "Dùng <b>才¹</b> khi người nói thấy <b>muộn, chậm, ít</b>; <b>就²</b> khi thấy <b>sớm, nhanh, dễ</b>.",
 "Dùng <b>都²……了</b> nghĩa “đã … rồi” (nhấn mạnh thời gian đã muộn).",
 "Dùng <b>正好</b> (vừa đúng, vừa khéo)."],
intro:"Đây là các phó từ thể hiện <b>cảm nhận của người nói</b>. Cặp quan trọng: <b>才</b> (muộn hơn mong đợi) ↔ <b>就</b> (sớm hơn mong đợi). Câu có 才 thường <b>không có 了</b>, câu có 就 thường <b>có 了</b>.",
rules:[
 {cap:[3,4], t:"才: mới (muộn, chậm, ít hơn mong đợi)", sub:"才¹", fx:[["Thời gian / số lượng",""],["才",null],["Động từ","(không có 了)"]], mean:"",
  ex:[["{1|我今天八点}{2|才}{3|起床}。","Wǒ jīntiān bā diǎn cái qǐ chuáng.","Hôm nay 8 giờ tôi mới dậy.","等级标准"],
      ["她{1|一百块钱}{2|才}{3|买了两本书}。","Tā yìbǎi kuài qián cái mǎi le liǎng běn shū.","Cô ấy 100 tệ mà chỉ mua được hai quyển sách.","等级标准"]]},
 {cap:[2,4], t:"就: (sớm, nhanh) đã", sub:"就²", fx:[["Thời gian / số lượng",""],["就",null],["Động từ","(+了)"]], mean:"Sớm hơn, nhanh hơn, dễ hơn mong đợi.",
  ex:[["班长{1|七点半}{2|就}{3|到教室了}。","Bānzhǎng qī diǎn bàn jiù dào jiàoshì le.","Lớp trưởng 7 rưỡi đã đến lớp rồi.","等级标准"],
      ["他{1|一遍}{2|就}{3|听懂了}这个很长的句子。","Tā yí biàn jiù tīngdǒng le zhège hěn cháng de jùzi.","Anh ấy nghe một lượt đã hiểu câu dài này.","等级标准"]]},
 {cap:[2], t:"都……了: đã … rồi", sub:"都²", fx:[["都",null],["thời gian / tình huống",""],["了",null]], mean:"Nhấn mạnh đã muộn, đã nhiều.",
  ex:[["{1|都}{2|十二点}{3|了}，我们该睡觉了。","Dōu shí'èr diǎn le, wǒmen gāi shuì jiào le.","Đã 12 giờ rồi, chúng ta nên đi ngủ.","等级标准"]]},
 {cap:[4], t:"正好: vừa đúng, vừa khéo", sub:"正好", fx:[["正好",null],["Động từ / 是…",""]], mean:"",
  ex:[["今年我的生日{1|正好}{2|是星期天}。","Jīnnián wǒ de shēngrì zhènghǎo shì xīngqītiān.","Năm nay sinh nhật tôi đúng vào Chủ nhật.","等级标准"]]}],
cmp:[
 {vn:"10 giờ anh ấy mới đến.", zh:"他十点[才]来。", py:"Tā shí diǎn cái lái.", ok:true, why:"“mới” (muộn) = 才, không có 了."},
 {vn:"7 giờ anh ấy đã đến rồi.", zh:"他七点[就]来了。", py:"Tā qī diǎn jiù lái le.", ok:true, why:"“đã … rồi” (sớm) = 就……了."}],
ex:[
 ["他学了三年中文，[才]会说一点儿。","Tā xué le sān nián Zhōngwén, cái huì shuō yìdiǎnr.","Anh ấy học tiếng Trung ba năm mới nói được một chút."],
 ["我五分钟[就]做完了。","Wǒ wǔ fēnzhōng jiù zuòwán le.","Tôi năm phút đã làm xong."],
 ["[都]九月[了]，天还这么热。","Dōu jiǔ yuè le, tiān hái zhème rè.","Đã tháng Chín rồi mà trời vẫn nóng thế."],
 ["你来得[正好]，我们一起吃饭吧。","Nǐ lái de zhènghǎo, wǒmen yìqǐ chī fàn ba.","Bạn đến đúng lúc quá, mình cùng ăn cơm nhé."]],
errs:[
 {bad:"我八点才起床了。", good:"我八点才起床。", why:"Câu có 才 không dùng 了."},
 {bad:"他七点就来。（ý: đã đến rồi）", good:"他七点就来了。", why:"Việc đã xảy ra với 就 thường có 了."},
 {bad:"才我八点起床。", good:"我八点才起床。", why:"才 đứng trước động từ, sau thời gian."}],
practice:[
 {t:"A. Điền 才 hoặc 就", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"他十点＿＿起床，太晚了。", vi:"10 giờ anh ấy ＿＿ dậy, muộn quá.", o:["才","就"], a:0, why:"Muộn → 才."},
  {q:"我六点＿＿起床了，很早。", vi:"6 giờ tôi ＿＿ dậy rồi, rất sớm.", o:["才","就"], a:1, why:"Sớm → 就……了."},
  {q:"这么难的题，他五分钟＿＿做完了。", vi:"Bài khó thế này, anh ấy 5 phút ＿＿ làm xong rồi.", o:["才","就"], a:1, why:"Nhanh → 就."},
  {q:"我等了一个小时，他＿＿来。", vi:"Tôi đợi một tiếng, anh ấy ＿＿ đến.", o:["才","就"], a:0, why:"Chậm → 才."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["我","今天","八点","才","起床"], a:"我今天八点才起床。", vi:"Hôm nay 8 giờ tôi mới dậy."},
  {w:["班长","七点半","就","到","教室","了"], a:"班长七点半就到教室了。", vi:"Lớp trưởng 7 rưỡi đã đến lớp rồi."},
  {w:["都","十二点","了","我们","该","睡觉","了"], a:"都十二点了，我们该睡觉了。", vi:"Đã 12 giờ rồi, chúng ta nên đi ngủ."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Năm nay sinh nhật tôi đúng vào Chủ nhật.", a:"今年我的生日正好是星期天。", alt:"{今年|}我{的|}生日{今年|}{正好|刚好|恰好}{是|在}{星期天|星期日|周日}"},
  {q:"Tôi năm phút đã làm xong.", a:"我五分钟就做完了。", alt:"我五分钟就{做|干}{完|好}了/我只用了五分钟就做完了"},
  {q:"11 giờ anh ấy mới về nhà.", a:"他十一点才回家。", alt:"他{到|}十一点{钟|}才{回家|回到家|回来}"}]},
 {t:"D. Đúng hay sai?", sub:"câu này đúng hay sai — sai thì sửa thế nào?", type:"choice", items:[
  {q:"他十点才起床了。", vi:"10 giờ anh ấy mới dậy.", o:["Đúng","Sai"], a:1, why:"Câu có 才 không dùng 了: 他十点才起床。"},
  {q:"我五分钟就做完了。", vi:"Tôi năm phút đã làm xong.", o:["Đúng","Sai"], a:0, why:"Nhanh → 就……了."},
  {q:"他七点就来了。", vi:"7 giờ anh ấy đã đến rồi.", o:["Đúng","Sai"], a:0, why:"Sớm → 就……了."},
  {q:"我等了半天，他就来。", vi:"Tôi đợi mãi anh ấy mới đến.", o:["Đúng","Sai"], a:1, why:"Muộn → 才: 我等了半天，他才来。"}]},
 {t:"E. Điền 才 hay 就", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"电影七点开始，他七点半＿＿到。", vi:"Phim bắt đầu lúc 7 giờ, 7 rưỡi anh ấy ＿＿ đến.", o:["才", "就"], a:0, why:"Muộn → 才."},
  {q:"这件衣服很便宜，五十块＿＿买到了。", vi:"Áo này rẻ lắm, 50 tệ ＿＿ mua được rồi.", o:["才", "就"], a:1, why:"Dễ, rẻ → 就……了."},
  {q:"他学了两年，＿＿会说一点儿中文。", vi:"Anh ấy học hai năm ＿＿ nói được chút tiếng Trung.", o:["才", "就"], a:0, why:"Lâu mà được ít → 才."},
  {q:"我一看＿＿明白了。", vi:"Tôi vừa nhìn ＿＿ hiểu rồi.", o:["才", "就"], a:1, why:"Nhanh → 就."}]},
 {t:"F. Dịch thêm", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"8 giờ tôi mới dậy.", a:"我八点才起床。/ 八点我才起床。", alt:"我八点{钟|}才{起来|起}"},
  {q:"6 giờ anh ấy đã đi rồi.", a:"他六点就走了。/ 他六点就去了。", alt:"他六点{钟|}就{走|去|出发}了"},
  {q:"Đã 12 giờ rồi, đi ngủ thôi.", a:"都十二点了，睡觉吧。/ 都十二点了，我们睡觉吧。/ 都十二点了，该睡觉了。", alt:"{已经|都}十二点{钟|}了{，|}{我们|咱们|}{快|该|}{去|}睡{觉|}{吧|了}"}]}],
rel:["二17","二15","三14","二80"]
};
