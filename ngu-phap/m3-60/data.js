// Bài ngữ pháp 【新3.60】 — điểm chỉ có trong đề cương thi HSK mới 2025. Câu ví dụ biên soạn bổ sung, chờ cô duyệt.
window.NP_LESSON={
code:"新3.60", title:"“是……的”句2：强调说话人的看法或态度", vi:"Câu 是……的 2 — nhấn mạnh nhận xét, thái độ", tag:"句子的类型 · 特殊句型",
goals:[
 "Dùng <b>是……的</b> bao quanh vị ngữ để <b>khẳng định chắc chắn</b> nhận xét của người nói.",
 "Phân biệt với 是……的 1 【二60】 (nhấn thời gian, nơi chốn, cách thức của việc đã qua).",
 "Hay đi với 会, 能, 可以, 应该…: 他是会来的."],
intro:"Người nói dùng 是……的 để <b>khẳng định, trấn an, thuyết phục</b>: “chắc chắn là…, … mà”. Bỏ 是 và 的 đi câu vẫn đúng nhưng yếu hơn.",
rules:[
 {t:"S + 是 + nhận xét + 的", sub:"语气", fx:[["S",""],["是",null],["nhận xét (tính từ / 会 V / 能 V…)",""],["的",null]], mean:"Khẳng định ý kiến của người nói.",
  ex:[["{1|学中文}{2|是}{3|很有意思}{4|的}。","Xué Zhōngwén shì hěn yǒu yìsi de.","Học tiếng Trung là rất thú vị đấy."],
      ["你放心，{1|他}{2|是}{3|会来}{4|的}。","Nǐ fàngxīn, tā shì huì lái de.","Bạn yên tâm, anh ấy chắc chắn sẽ đến."],
      ["{1|这个问题}{2|是}{3|可以解决}{4|的}。","Zhège wèntí shì kěyǐ jiějué de.","Vấn đề này hoàn toàn có thể giải quyết."]]}],
notes:[{t:"So sánh 是……的 1", html:"<span class='zh'>我是坐飞机来的。</span> nhấn <b>cách thức</b> của việc đã xảy ra 【二60】. <span class='zh'>他是会来的。</span> nhấn <b>thái độ khẳng định</b>, nói về tương lai cũng được."}],
cmp:[
 {vn:"Việc này chắc chắn làm được mà.", zh:"这件事[是]能做好[的]。", py:"Zhè jiàn shì shì néng zuòhǎo de.", ok:true, why:"“chắc chắn … mà” → 是……的 bao quanh nhận xét."}],
ex:[
 ["多运动对身体[是]有好处[的]。","Duō yùndòng duì shēntǐ shì yǒu hǎochù de.","Vận động nhiều chắc chắn có lợi cho sức khỏe."],
 ["我[是]不会忘记你[的]。","Wǒ shì bú huì wàngjì nǐ de.","Tôi sẽ không bao giờ quên bạn đâu."]],
errs:[
 {bad:"他是会来。", good:"他是会来的。", why:"Có 是 thì cuối câu cần 的."},
 {bad:"他会是来的。", good:"他是会来的。", why:"是 đứng trước cả cụm nhận xét (会来)."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Bạn yên tâm, anh ấy chắc chắn sẽ đến.", o:["他是会来。","他会是来的。","他是会来的。"], a:2, why:"是 + 会来 + 的."},
  {q:"“我是坐飞机来的” nhấn mạnh điều gì?", vi:"Tôi đến bằng máy bay.", o:["Cách thức của việc đã xảy ra","Thái độ khẳng định về tương lai"], a:0, why:"Đây là 是……的 1 【二60】."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["学中文","是","很有意思","的"], a:"学中文是很有意思的。", vi:"Học tiếng Trung là rất thú vị đấy."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Tôi sẽ không quên bạn đâu.", a:"我是不会忘记你的。/ 我不会忘记你的。", alt:"我{是|}不会忘{记|}{你的|你}"},
  {q:"Vấn đề này có thể giải quyết được.", a:"这个问题是可以解决的。/ 这个问题是能解决的。", alt:"这个问题是{可以|能}解决的"}]}],
rel:["二60","三77","新2.46","一02"]
};
