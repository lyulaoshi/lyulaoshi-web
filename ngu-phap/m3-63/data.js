// Bài ngữ pháp 【新3.63】 — điểm chỉ có trong đề cương thi HSK mới 2025. Câu ví dụ biên soạn bổ sung, chờ cô duyệt.
window.NP_LESSON={
code:"新3.63", title:"选择复句：或者……，或者……", vi:"或者…，或者… — hoặc …, hoặc …", tag:"句子的类型 · 复句",
goals:[
 "Nêu <b>các khả năng / lựa chọn</b> (chọn cái nào cũng được) bằng 或者……，或者…….",
 "Dùng trong <b>câu kể</b>, không dùng để hỏi (hỏi thì dùng 还是).",
 "Đặt 或者 ở đầu mỗi vế / trước mỗi lựa chọn."],
intro:"【二64】 dùng 还是 để <b>hỏi</b> lựa chọn. Khi <b>kể</b> các khả năng, liệt kê “hoặc … hoặc …”, tiếng Trung dùng 或者.",
rules:[
 {t:"或者 + A，或者 + B", sub:"选择", fx:[["或者",null],["lựa chọn A",""],["·",""],["或者",null],["lựa chọn B",""]], mean:"A hay B đều được / có thể A, có thể B.",
  ex:[["周末我{1|或者}{2|在家看书}，{3|或者}{4|去看电影}。","Zhōumò wǒ huòzhě zài jiā kàn shū, huòzhě qù kàn diànyǐng.","Cuối tuần tôi hoặc ở nhà đọc sách, hoặc đi xem phim."],
      ["{1|或者}{2|你来}，{3|或者}{4|我去}，都可以。","Huòzhě nǐ lái, huòzhě wǒ qù, dōu kěyǐ.","Hoặc bạn đến, hoặc tôi đi, đều được."]]}],
notes:[{t:"或者 và 还是", html:"<span class='zh'>你喝茶还是喝咖啡？</span> (hỏi) · <span class='zh'>我喝茶或者喝咖啡都行。</span> (kể)."}],
cmp:[
 {vn:"Hoặc hôm nay, hoặc ngày mai, tôi đều rảnh.", zh:"[或者]今天，[或者]明天，我都有时间。", py:"Huòzhě jīntiān, huòzhě míngtiān, wǒ dōu yǒu shíjiān.", ok:true, why:"Kể các lựa chọn → 或者; không dùng 还是."}],
ex:[
 ["你[或者]坐地铁，[或者]坐公交车，都能到。","Nǐ huòzhě zuò dìtiě, huòzhě zuò gōngjiāochē, dōu néng dào.","Bạn đi tàu điện ngầm hoặc xe buýt đều tới được."],
 ["晚饭[或者]吃米饭，[或者]吃面条儿。","Wǎnfàn huòzhě chī mǐfàn, huòzhě chī miàntiáor.","Bữa tối ăn cơm hoặc ăn mì."]],
errs:[
 {bad:"你或者喝茶或者喝咖啡？", good:"你喝茶还是喝咖啡？", why:"Câu hỏi lựa chọn dùng 还是."},
 {bad:"周末我在家看书，还是去看电影。", good:"周末我或者在家看书，或者去看电影。", why:"Câu kể dùng 或者."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Bạn uống trà hay cà phê? (hỏi)", o:["你或者喝茶或者喝咖啡？","你喝茶还是喝咖啡？"], a:1, why:"Hỏi → 还是."},
  {q:"Hoặc bạn đến, hoặc tôi đi, đều được.", o:["或者你来，或者我去，都可以。","还是你来，还是我去，都可以。"], a:0, why:"Kể → 或者."}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["周末","我","或者","在家","看书，","或者","去","看电影"], a:"周末我或者在家看书，或者去看电影。", vi:"Cuối tuần tôi hoặc ở nhà đọc sách, hoặc đi xem phim."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"gõ chữ Hán rồi bấm Kiểm tra", type:"show", items:[
  {q:"Bạn đi tàu điện ngầm hoặc xe buýt đều tới được.", a:"你或者坐地铁，或者坐公交车，都能到。/ 你坐地铁或者坐公交车，都能到。", alt:"你{或者|}坐地铁{，|}或者坐{公交车|公共汽车}{，|}都{能|可以}到"}]}],
rel:["二64","二29","三26","新3.33"]
};
