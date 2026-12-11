// Bài ngữ pháp 【三25】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三25", title:"介词：由于、因为", vi:"Giới từ 由于, 因为 — do, vì (dẫn ra nguyên nhân)", tag:"词类 · 介词 · 引出目的、原因",
goals:[
 "Dùng <b>由于 / 因为 + danh từ / cụm danh từ</b> làm trạng ngữ nguyên nhân.",
 "Biết 由于 trang trọng hơn 因为.",
 "Phân biệt với 因为……所以…… nối hai vế câu 【二68】."],
intro:"Ở đây 由于、因为 là <b>giới từ</b>: đi với một <b>cụm danh từ</b> (vì lý do gì), đặt đầu câu hoặc trước động từ.",
rules:[
 {cap:[2,4], t:"由于 / 因为 + cụm danh từ", sub:"原因", fx:[["由于 / 因为",null],["nguyên nhân (cụm danh từ)",""],["，",""],["vế chính",""]], mean:"",
  ex:[["{1|由于}{2|各种原因}，{3|大家没有接受他的意见}。","Yóuyú gè zhǒng yuányīn, dàjiā méiyǒu jiēshòu tā de yìjiàn.","Vì nhiều lý do, mọi người không chấp nhận ý kiến của anh ấy.","等级标准"],
      ["他{1|因为}{2|这件事}{3|一直不跟我说话}。","Tā yīnwèi zhè jiàn shì yìzhí bù gēn wǒ shuō huà.","Vì chuyện này mà anh ấy không nói chuyện với tôi suốt.","等级标准"]]}],
cmp:[
 {vn:"Vì thời tiết, chuyến bay bị hoãn.", zh:"[由于]天气原因，航班推迟了。", py:"Yóuyú tiānqì yuányīn, hángbān tuīchí le.", ok:true, why:"由于 + cụm danh từ, trang trọng."}],
ex:[
 ["[因为]下雨，比赛取消了。","Yīnwèi xià yǔ, bǐsài qǔxiāo le.","Vì trời mưa, trận đấu bị hủy."],
 ["[由于]时间关系，今天就讲到这儿。","Yóuyú shíjiān guānxi, jīntiān jiù jiǎngdào zhèr.","Do thời gian, hôm nay giảng đến đây thôi."]],
errs:[
 {bad:"由于各种原因，但是大家没接受。", good:"由于各种原因，大家没有接受。", why:"Vế chính không dùng 但是."},
 {bad:"他一直不跟我说话因为这件事。", good:"他因为这件事一直不跟我说话。", why:"Cụm nguyên nhân đứng trước động từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Vì trời mưa, trận đấu bị hủy.", o:["因为下雨，比赛取消了。","因为下雨，但是比赛取消了。"], a:0, why:"Không dùng 但是."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["他","因为","这件事","一直","不跟我","说话"], a:"他因为这件事一直不跟我说话。", vi:"Vì chuyện này anh ấy không nói chuyện với tôi suốt."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Do thời gian, hôm nay giảng đến đây.", a:"由于时间关系，今天就讲到这儿。/ 由于时间关系，今天讲到这儿。", alt:"由于时间{的|}关系{，|}今天就{讲|说}到{这儿|这}"}]}],
rel:["二68","三71","三26","二05"]
};
