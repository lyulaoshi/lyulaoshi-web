// Bài ngữ pháp 【新3.25】 — điểm chỉ có trong đề cương thi HSK mới 2025. Câu ví dụ biên soạn bổ sung, chờ cô duyệt.
window.NP_LESSON={
code:"新3.25", title:"介词：根据", vi:"Giới từ 根据 — căn cứ vào, dựa theo", tag:"词类 · 介词",
goals:[
 "Dùng <b>根据 + căn cứ</b> để nói làm gì dựa vào đâu.",
 "Đặt cụm 根据…… ở <b>đầu câu</b> (hay dùng nhất) hoặc trước động từ.",
 "Nhận ra cách nói <b>根据……，……</b> trong bài đọc, thông báo."],
intro:"根据 = “căn cứ vào / theo”. Dùng khi nói <b>dựa vào thông tin, quy định, tình hình</b> nào đó để làm việc gì.",
rules:[
 {t:"根据 + căn cứ，S + V", sub:"根据", fx:[["根据",null],["căn cứ",""],["·",""],["S + V",""]], mean:"",
  ex:[["{1|根据}{2|天气情况}，{3|我们明天不去了}。","Gēnjù tiānqì qíngkuàng, wǒmen míngtiān bú qù le.","Căn cứ tình hình thời tiết, mai chúng ta không đi nữa."],
      ["{1|根据}{2|学校的要求}，{3|学生八点以前要到教室}。","Gēnjù xuéxiào de yāoqiú, xuésheng bā diǎn yǐqián yào dào jiàoshì.","Theo yêu cầu của trường, học sinh phải đến lớp trước 8 giờ."]]}],
cmp:[
 {vn:"Theo giáo viên, bài này rất quan trọng.", zh:"[根据]老师的话，这课很重要。", py:"Gēnjù lǎoshī de huà, zhè kè hěn zhòngyào.", ok:true, why:"根据 + danh từ / cụm danh từ, không đi trực tiếp với động từ."}],
ex:[
 ["[根据]你的情况，我觉得你应该多休息。","Gēnjù nǐ de qíngkuàng, wǒ juéde nǐ yīnggāi duō xiūxi.","Căn cứ vào tình hình của bạn, tôi thấy bạn nên nghỉ ngơi nhiều."],
 ["[根据]地图，前面就是火车站。","Gēnjù dìtú, qiánmian jiù shì huǒchēzhàn.","Theo bản đồ, phía trước là ga tàu."]],
errs:[
 {bad:"根据老师说，明天考试。", good:"根据老师的话，明天考试。/ 老师说，明天考试。", why:"根据 đi với danh từ; muốn dùng động từ 说 thì bỏ 根据."},
 {bad:"我们根据去了天气。", good:"根据天气，我们没去。", why:"根据 + căn cứ đặt trước; không tách ra sau động từ."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Theo bản đồ, phía trước là ga tàu.", o:["根据地图，前面是火车站。","根据看地图，前面是火车站。"], a:0, why:"根据 + danh từ."},
  {q:"Theo lời thầy, mai thi.", o:["根据老师说，明天考试。","根据老师的话，明天考试。"], a:1, why:"根据 + cụm danh từ (老师的话)."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["根据","天气","情况，","我们","明天","不去了"], a:"根据天气情况，我们明天不去了。", vi:"Căn cứ tình hình thời tiết, mai chúng ta không đi nữa."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Theo yêu cầu của trường, học sinh phải đến lớp trước 8 giờ.", a:"根据学校的要求，学生八点以前要到教室。/ 根据学校的要求，学生八点以前要到学校。", alt:"{根据|按照}学校{的|}要求{，|}学生{必须|要|应该}{在|}八点{以前|之前|前}{到教室|到学校}"}]}],
rel:["三29","三20","新3.33","三26"]
};
