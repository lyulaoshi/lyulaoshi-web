// Bài ngữ pháp 【三64】. Câu ví dụ: [chữ Hán, pinyin, nghĩa, nguồn]; [..] = phần tô đậm.
window.NP_LESSON={
code:"三64", title:"顺承复句：首先……，然后……", vi:"首先…，然后… — trước hết …, sau đó …", tag:"句子的类型 · 复句",
goals:[
 "Kể các bước <b>theo thứ tự</b> bằng 首先……，然后…….",
 "Đặt 首先, 然后 ở <b>đầu vế</b> hoặc sau chủ ngữ."],
intro:"Giống “trước hết / đầu tiên …, sau đó …” khi hướng dẫn, kể quy trình.",
rules:[
 {t:"(S) + 首先 + V1，然后 + V2", sub:"顺承", fx:[["首先",null],["việc 1",""],["·",""],["然后",null],["việc 2",""]], mean:"",
  ex:[["同学们{1|首先}{2|读了一遍课文}，{3|然后}{4|认真地回答了黑板上的问题}。","Tóngxuémen shǒuxiān dú le yí biàn kèwén, ránhòu rènzhēn de huídá le hēibǎn shang de wèntí.","Các bạn trước hết đọc bài khóa một lượt, sau đó nghiêm túc trả lời câu hỏi trên bảng.","等级标准"],
      ["我们{1|首先}{2|要找到科学的练习方法}，{3|然后}{4|坚持每天练习}。","Wǒmen shǒuxiān yào zhǎodào kēxué de liànxí fāngfǎ, ránhòu jiānchí měi tiān liànxí.","Trước hết chúng ta phải tìm phương pháp luyện tập khoa học, sau đó kiên trì luyện mỗi ngày.","等级标准"]]}],
notes:[{t:"Thêm bước", html:"<span class='zh'>首先……，然后……，最后……</span> — trước hết …, sau đó …, cuối cùng …"}],
cmp:[
 {vn:"Đầu tiên rửa tay, sau đó ăn cơm.", zh:"[首先]洗手，[然后]吃饭。", py:"Shǒuxiān xǐ shǒu, ránhòu chī fàn.", ok:true, why:"Không nói <svg class='lli no' aria-hidden='true'><use href='/chung/ic.svg?v=6fb322a0#sai'/></svg> 以后吃饭 khi kể bước kế tiếp."}],
ex:[
 ["[首先]打开电脑，[然后]输入密码，[最后]点“确定”。","Shǒuxiān dǎkāi diànnǎo, ránhòu shūrù mìmǎ, zuìhòu diǎn “quèdìng”.","Đầu tiên mở máy tính, sau đó nhập mật khẩu, cuối cùng bấm “OK”."]],
errs:[
 {bad:"首先我们读课文，以后回答问题。", good:"首先我们读课文，然后回答问题。", why:"Kể bước kế tiếp dùng 然后."}],
practice:[
 {t:"A. Chọn câu đúng", sub:"bấm vào đáp án", type:"choice", items:[
  {q:"Trước hết đọc bài khóa, sau đó trả lời câu hỏi.", o:["首先读课文，然后回答问题。","首先读课文，以后回答问题。"], a:0, why:"首先…然后…"}]},
 {t:"B. Sắp xếp thành câu", sub:"bấm thẻ theo thứ tự", type:"order", items:[
  {w:["首先","洗手，","然后","吃饭"], a:"首先洗手，然后吃饭。", vi:"Đầu tiên rửa tay, sau đó ăn cơm."}]},
 {t:"C. Dịch sang tiếng Trung", sub:"tự làm rồi xem đáp án", type:"show", items:[
  {q:"Đầu tiên mở máy tính, sau đó nhập mật khẩu.", a:"首先打开电脑，然后输入密码。", alt:"{首先|先}{打开|开}电脑{，|}然后{再|}输入密码"}]}],
rel:["二62","三73","三65","三62"]
};
