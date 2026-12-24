// 听说盒 — dữ liệu hội thoại. Mỗi bài: sach (mã giáo trình), bai, ten, doan[].
// Mỗi đoạn: ten, vai {A:[tên Trung, tên Việt], B:[…]}, cau [[vai, hán, pinyin, nghĩa]],
//   hoi (câu hỏi nghe hiểu: q hán, vi nghĩa đề, opts, dap = vị trí đáp án đúng),
//   viet (chỉ số câu dùng cho nghe – viết; đáp án nhiều cách "A / B", phần có thể bỏ trong （）).
window.NN_BAI=window.NN_BAI||[];
NN_BAI.push({
  id:"301/bai-11", sach:"301", sachTen:"汉语会话301句", bai:11, ten:"我要买橘子", tenVi:"Tôi muốn mua quýt", hsk:"1–3", th:"mua-sam",  // cấp theo từ vựng đề cương thi HSK 2025 (斤 毛 种 尝 别的 = HSK 3; 橘子 = HSK 5)
  doan:[
    {ten:"大卫买苹果", tenVi:"Đại Vệ mua táo",
     vai:{A:["售货员","Người bán hàng"],B:["大卫","Đại Vệ"]},
     cau:[
      ["A","您要什么？","Nín yào shénme?","Ông/bà cần gì?"],
      ["B","我要苹果。多少钱一斤？","Wǒ yào píngguǒ. Duōshao qián yì jīn?","Tôi cần táo. Bao nhiêu tiền một cân?"],
      ["A","两块五（毛）。","Liǎng kuài wǔ (máo).","Hai đồng năm (hào)."],
      ["B","那种呢？","Nà zhǒng ne?","Loại kia thì sao?"],
      ["A","一块三。","Yí kuài sān.","Một đồng ba (hào)."],
      ["B","要这种吧。","Yào zhè zhǒng ba.","Lấy loại này vậy."],
      ["A","要多少？","Yào duōshao?","Cần bao nhiêu?"],
      ["B","两斤。","Liǎng jīn.","Hai cân."],
      ["A","还要别的吗？","Hái yào biéde ma?","Còn cần gì khác không?"],
      ["B","不要了。","Bú yào le.","Không cần nữa."]
     ],
     hoi:[
      {q:"大卫要买什么？",vi:"Đại Vệ muốn mua gì?",opts:["苹果","橘子","香蕉"],dap:0},
      {q:"那种苹果多少钱一斤？",vi:"Loại táo kia bao nhiêu tiền một cân?",opts:["两块五","一块三","两块八"],dap:1},
      {q:"大卫要多少？",vi:"Đại Vệ lấy bao nhiêu?",opts:["一斤","两斤","四个"],dap:1}
     ],
     viet:[0,1,6,8]},
    {ten:"玛丽买橘子", tenVi:"Mary mua quýt",
     vai:{A:["售货员","Người bán hàng"],B:["玛丽","Mary"]},
     cau:[
      ["A","您要买什么？","Nín yào mǎi shénme?","Ông/bà muốn mua gì?"],
      ["B","我要买橘子。一斤多少钱？","Wǒ yào mǎi júzi. Yì jīn duōshao qián?","Tôi muốn mua quýt. Một cân bao nhiêu tiền?"],
      ["A","两块八。","Liǎng kuài bā.","Hai đồng tám."],
      ["B","太贵了。","Tài guì le.","Đắt quá."],
      ["A","那种便宜。","Nà zhǒng piányi.","Loại kia rẻ."],
      ["B","那种好不好？","Nà zhǒng hǎo bu hǎo?","Loại đó có ngon không?"],
      ["A","您尝尝。","Nín chángchang.","Mời ông/bà nếm thử."],
      ["B","好，我要四个。","Hǎo, wǒ yào sì ge.","Được, tôi lấy bốn quả."],
      ["A","这是一斤半，三块七毛五分。还买别的吗？","Zhè shì yì jīn bàn, sān kuài qī máo wǔ fēn. Hái mǎi biéde ma?","Đây là một cân rưỡi, ba đồng bảy hào năm xu. Còn mua gì khác không?"],
      ["B","不要了。","Bú yào le.","Không cần nữa."]
     ],
     hoi:[
      {q:"玛丽要买什么？",vi:"Mary muốn mua gì?",opts:["苹果","橘子","别的"],dap:1},
      {q:"两块八一斤的橘子，玛丽说什么？",vi:"Quýt hai đồng tám một cân, Mary nói gì?",opts:["很便宜","太贵了","我要四个"],dap:1},
      {q:"玛丽要了几个橘子？",vi:"Mary lấy mấy quả quýt?",opts:["两个","四个","十个"],dap:1}
     ],
     viet:[1,3,5,7]}
  ]
});

NN_BAI.push({
  id:"301/bai-12", sach:"301", sachTen:"汉语会话301句", bai:12, ten:"我想买件毛衣", tenVi:"Tôi muốn mua áo len", hsk:"1–3", th:"mua-sam",
  doan:[
    {ten:"什么时候去买？", tenVi:"Khi nào đi mua?",
     vai:{A:["大卫","Đại Vệ"], B:["玛丽","Mary"]},
     cau:[
      ["A","天冷了。我想买件毛衣。","Tiān lěng le. Wǒ xiǎng mǎi jiàn máoyī.","Trời lạnh rồi. Tôi muốn mua một chiếc áo len."],
      ["B","我也要买东西。我们什么时候去？","Wǒ yě yào mǎi dōngxi. Wǒmen shénme shíhou qù?","Tôi cũng muốn mua đồ. Chúng ta đi khi nào?"],
      ["A","星期天去，怎么样？","Xīngqītiān qù, zěnmeyàng?","Chủ nhật đi, thế nào?"],
      ["B","星期天人太多。","Xīngqītiān rén tài duō.","Chủ nhật đông người lắm."],
      ["A","那明天下午去吧。","Nà míngtiān xiàwǔ qù ba.","Vậy chiều mai đi nhé."]
     ],
     hoi:[
      {q:"大卫要买什么？",vi:"Đại Vệ muốn mua gì?",opts:["毛衣","大衣","裙子"],dap:0},
      {q:"为什么不星期天去？",vi:"Tại sao không đi vào chủ nhật?",opts:["天气不好","钱不够","人太多"],dap:2},
      {q:"他们什么时候去买东西？",vi:"Họ đi mua đồ khi nào?",opts:["今天下午","明天下午","星期天"],dap:1}
     ],
     viet:[0,2,4]},
    {ten:"买毛衣", tenVi:"Mua áo len",
     vai:{A:["售货员","Người bán hàng"], B:["大卫/玛丽","Đại Vệ / Mary"]},
     cau:[
      ["B","小姐，我看看那件毛衣。","Xiǎojie, wǒ kànkan nà jiàn máoyī.","Cô ơi, cho tôi xem chiếc áo len kia."],
      ["A","好。","Hǎo.","Dạ được ạ."],
      ["B","我可以试试吗？","Wǒ kěyǐ shìshi ma?","Tôi có thể mặc thử không?"],
      ["A","您试一下儿吧。","Nín shì yíxiàr ba.","Anh mặc thử một chút xem sao."],
      ["B","这件太短了。","Zhè jiàn tài duǎn le.","Chiếc này ngắn quá rồi."],
      ["A","您试试那件。","Nín shìshi nà jiàn.","Anh thử chiếc kia xem."],
      ["B","好，我再试一下儿。","Hǎo, wǒ zài shì yíxiàr.","Được, để tôi thử lại xem."],
      ["B","这件不大也不小。","Zhè jiàn bú dà yě bù xiǎo.","Chiếc này không to cũng không nhỏ."],
      ["B","好极了，我就买这件。","Hǎo jí le, wǒ jiù mǎi zhè jiàn.","Tốt quá rồi, tôi mua chiếc này."]
     ],
     hoi:[
      {q:"第一件毛衣怎么了？",vi:"Chiếc áo len đầu tiên thế nào?",opts:["太短了","太长了","太贵了"],dap:0},
      {q:"玛丽说第二件怎么样？",vi:"Mary nói chiếc thứ hai thế nào?",opts:["太大了","不大也不小","太小了"],dap:1},
      {q:"大卫最后买了哪件？",vi:"Cuối cùng Đại Vệ mua chiếc nào?",opts:["第一件","第二件","两件都买了"],dap:1}
     ],
     viet:[0,2,4,8]}
  ]
});

NN_BAI.push({
  id:"301/bai-13", sach:"301", sachTen:"汉语会话301句", bai:13, ten:"要换车", tenVi:"Phải chuyển tuyến xe", hsk:"1–3", th:"di-lai",
  doan:[
    {ten:"乘公共汽车", tenVi:"Đi xe buýt",
     vai:{A:["售票员/乘客","Nhân viên xe / Hành khách"], B:["留学生","Lưu học sinh"]},
     cau:[
      ["B","请问，这路车到天安门吗？","Qǐng wèn, zhè lù chē dào Tiān'ānmén ma?","Xin hỏi, tuyến xe này có đến Thiên An Môn không?"],
      ["A","到。上车吧。","Dào. Shàng chē ba.","Có. Lên xe đi."],
      ["B","买两张票。多少钱一张？","Mǎi liǎng zhāng piào. Duōshao qián yì zhāng?","Mua hai vé. Một vé bao nhiêu tiền?"],
      ["A","五毛。","Wǔ máo.","Năm hào."],
      ["B","给你两块钱。","Gěi nǐ liǎng kuài qián.","Gửi chị hai đồng."],
      ["A","找你一块。","Zhǎo nǐ yí kuài.","Trả lại anh một đồng."],
      ["B","请问，到天安门还有几站？","Qǐng wèn, dào Tiān'ānmén hái yǒu jǐ zhàn?","Xin hỏi, đến Thiên An Môn còn mấy trạm nữa?"],
      ["A","三站。你们会说汉语？","Sān zhàn. Nǐmen huì shuō Hànyǔ?","Ba trạm. Các bạn biết nói tiếng Hoa à?"],
      ["B","会说一点儿。","Huì shuō yìdiǎnr.","Biết nói một chút."],
      ["B","我说汉语，你懂吗？","Wǒ shuō Hànyǔ, nǐ dǒng ma?","Tôi nói tiếng Hoa, anh có hiểu không?"],
      ["A","懂。你们是哪国人？","Dǒng. Nǐmen shì nǎ guó rén?","Hiểu. Các bạn là người nước nào?"],
      ["B","我是法国人。","Wǒ shì Fǎguó rén.","Tôi là người Pháp."],
      ["B","我是美国人。","Wǒ shì Měiguó rén.","Tôi là người Mỹ."],
      ["A","天安门到了。请下车吧。","Tiān'ānmén dào le. Qǐng xià chē ba.","Đến Thiên An Môn rồi. Mời xuống xe."]
     ],
     hoi:[
      {q:"他们要去哪儿？",vi:"Họ muốn đến đâu?",opts:["天安门","颐和园","北京大学"],dap:0},
      {q:"一张票多少钱？",vi:"Một vé bao nhiêu tiền?",opts:["两毛","五毛","一块"],dap:1},
      {q:"大卫是哪国人？",vi:"Đại Vệ là người nước nào?",opts:["法国人","美国人","中国人"],dap:0}
     ],
     viet:[0,2,6,8]},
    {ten:"买车票换车", tenVi:"Mua vé và chuyển tuyến xe",
     vai:{A:["售票员","Nhân viên bán vé"], B:["大卫","Đại Vệ"]},
     cau:[
      ["B","劳驾，我买一张票。","Láojià, wǒ mǎi yì zhāng piào.","Làm phiền, tôi mua một vé."],
      ["A","哪儿上的？","Nǎr shàng de?","Lên xe ở đâu?"],
      ["B","前一站。","Qián yí zhàn.","Trạm phía trước."],
      ["A","去哪儿？","Qù nǎr?","Đi đâu?"],
      ["B","去语言文化大学。要换车吗？","Qù Yǔyán Wénhuà Dàxué. Yào huàn chē ma?","Đến Đại học Ngôn ngữ Văn hóa. Có phải đổi tuyến xe không?"],
      ["A","要换车。","Yào huàn chē.","Phải đổi tuyến xe."],
      ["B","在哪儿换车？","Zài nǎr huàn chē?","Đổi tuyến xe ở đâu?"],
      ["A","北京师范大学。","Běijīng Shīfàn Dàxué.","Đại học Sư phạm Bắc Kinh."],
      ["B","换几路车？","Huàn jǐ lù chē?","Đổi tuyến xe số mấy?"],
      ["A","换331路。","Huàn sānsānyāo lù.","Đổi tuyến 331."],
      ["B","谢谢！","Xièxie!","Cảm ơn!"],
      ["A","不谢。","Bú xiè.","Không có gì."]
     ],
     hoi:[
      {q:"大卫要去哪里？",vi:"Đại Vệ muốn đến đâu?",opts:["北京大学","语言文化大学","北京师范大学"],dap:1},
      {q:"在哪儿换车？",vi:"Đổi xe ở đâu?",opts:["语言文化大学","北京大学","北京师范大学"],dap:2},
      {q:"换几路车？",vi:"Đổi tuyến xe số mấy?",opts:["311路","321路","331路"],dap:2}
     ],
     viet:[0,4,6,8]}
  ]
});

NN_BAI.push({
  id:"nn/chao-hoi", sach:"nn", sachTen:"Hội thoại", bai:1,
  ten:"好久不见", tenVi:"Lâu rồi không gặp", hsk:"2–3", th:"chao-hoi",
  doan:[{
    ten:"校园相遇", tenVi:"Gặp nhau ở trường",
    vai:{A:["玛丽","Mary"], B:["大卫","Đại Vệ"]},
    cau:[
      ["A","大卫！好久不见。最近怎么样？","Dàwèi! Hǎo jiǔ bú jiàn. Zuìjìn zěnmeyàng?","Đại Vệ! Lâu rồi không gặp. Dạo này thế nào?"],
      ["B","玛丽！我很好，你呢？","Mǎlì! Wǒ hěn hǎo, nǐ ne?","Mary! Tôi khỏe, còn bạn?"],
      ["A","我也不错。你去哪儿？","Wǒ yě búcuò. Nǐ qù nǎr?","Tôi cũng ổn. Bạn đi đâu vậy?"],
      ["B","我去图书馆。你有课吗？","Wǒ qù túshūguǎn. Nǐ yǒu kè ma?","Tôi đến thư viện. Bạn có lớp không?"],
      ["A","有，我现在去上课。一会儿见！","Yǒu, wǒ xiànzài qù shàng kè. Yíhuìr jiàn!","Có, tôi đang đi lên lớp. Lát nữa gặp nhé!"],
      ["B","好，一会儿见！","Hǎo, yíhuìr jiàn!","Được, lát nữa gặp!"]
    ],
    hoi:[
      {q:"玛丽要去做什么？",vi:"Mary chuẩn bị đi đâu?",opts:["去图书馆","去上课","去吃饭"],dap:1},
      {q:"大卫要去哪儿？",vi:"Đại Vệ muốn đi đâu?",opts:["图书馆","教室","食堂"],dap:0},
      {q:"他们怎么告别？",vi:"Họ chia tay bằng câu gì?",opts:["明天见","一会儿见","再见"],dap:1}
    ],
    viet:[1,3,5]
  }]
});

NN_BAI.push({
  id:"nn/lam-quen", sach:"nn", sachTen:"Hội thoại", bai:2,
  ten:"认识你很高兴", tenVi:"Rất vui được quen bạn", hsk:"1–3", th:"lam-quen",
  doan:[{
    ten:"初次见面", tenVi:"Gặp mặt lần đầu",
    vai:{A:["陈明","Trần Minh"], B:["大卫","Đại Vệ"]},
    cau:[
      ["A","你好！我叫陈明，你叫什么名字？","Nǐ hǎo! Wǒ jiào Chén Míng, nǐ jiào shénme míngzi?","Xin chào! Tôi tên là Trần Minh, bạn tên là gì?"],
      ["B","你好，陈明！我叫大卫。你是哪国人？","Nǐ hǎo, Chén Míng! Wǒ jiào Dàwèi. Nǐ shì nǎ guó rén?","Xin chào, Trần Minh! Tôi tên là Đại Vệ. Bạn là người nước nào?"],
      ["A","我是越南人。你呢？","Wǒ shì Yuènán rén. Nǐ ne?","Tôi là người Việt Nam. Còn bạn?"],
      ["B","我是法国人。你来中国多久了？","Wǒ shì Fǎguó rén. Nǐ lái Zhōngguó duō jiǔ le?","Tôi là người Pháp. Bạn đến Trung Quốc bao lâu rồi?"],
      ["A","我来了两个月了。你呢？","Wǒ lái le liǎng ge yuè le. Nǐ ne?","Tôi đến được hai tháng rồi. Còn bạn?"],
      ["B","我来了半年了。有问题可以问我！","Wǒ lái le bàn nián le. Yǒu wèntí kěyǐ wèn wǒ!","Tôi đến được nửa năm rồi. Có câu hỏi gì cứ hỏi tôi nhé!"],
      ["A","太好了！认识你，很高兴！","Tài hǎo le! Rènshi nǐ, hěn gāoxìng!","Tốt quá! Rất vui được quen bạn!"],
      ["B","我也是。欢迎你来这里！","Wǒ yě shì. Huānyíng nǐ lái zhèlǐ!","Tôi cũng vậy. Chào mừng bạn đến đây!"]
    ],
    hoi:[
      {q:"陈明是哪国人？",vi:"Trần Minh là người nước nào?",opts:["中国人","法国人","越南人"],dap:2},
      {q:"大卫来中国多久了？",vi:"Đại Vệ đến Trung Quốc bao lâu rồi?",opts:["两个月","半年","一年"],dap:1},
      {q:"他们认识以后感觉怎么样？",vi:"Sau khi quen nhau họ cảm thấy thế nào?",opts:["很高兴","有点儿紧张","没感觉"],dap:0}
    ],
    viet:[1,3,5,7]
  }]
});

NN_BAI.push({
  id:"nn/an-uong", sach:"nn", sachTen:"Hội thoại", bai:3,
  ten:"来两碗面条", tenVi:"Cho hai bát mì", hsk:"2–3", th:"an-uong",
  doan:[{
    ten:"在餐厅点菜", tenVi:"Gọi món ở nhà hàng",
    vai:{A:["服务员","Phục vụ"], B:["大卫","Đại Vệ"]},
    cau:[
      ["B","服务员！","Fúwùyuán!","Phục vụ ơi!"],
      ["A","来了！请问要点什么？","Lái le! Qǐng wèn yào diǎn shénme?","Đến ngay! Quý khách muốn gọi món gì?"],
      ["B","来两碗面条，一盘饺子。","Lái liǎng wǎn miàntiáo, yì pán jiǎozi.","Cho hai bát mì, một đĩa sủi cảo."],
      ["A","好的。喝什么？","Hǎo de. Hē shénme?","Vâng ạ. Quý khách uống gì?"],
      ["B","两杯茶，谢谢。有辣的菜吗？","Liǎng bēi chá, xièxie. Yǒu là de cài ma?","Hai cốc trà, cảm ơn. Có món cay không?"],
      ["A","有，我们有几道辣菜，都很好吃。","Yǒu, wǒmen yǒu jǐ dào là cài, dōu hěn hǎo chī.","Có ạ, chúng tôi có vài món cay, đều rất ngon."],
      ["B","好，再加一份辣菜，谢谢。","Hǎo, zài jiā yí fèn là cài, xièxie.","Được, thêm một phần món cay, cảm ơn."],
      ["A","好的，请等一下。","Hǎo de, qǐng děng yíxià.","Được ạ, xin chờ một lát."]
    ],
    hoi:[
      {q:"他们点了什么面食？",vi:"Họ gọi loại mì gì?",opts:["面条","米饭","包子"],dap:0},
      {q:"他们喝什么？",vi:"Họ uống gì?",opts:["茶","咖啡","水"],dap:0},
      {q:"他们还要了什么？",vi:"Họ còn gọi thêm món gì?",opts:["辣的菜","甜点","汤"],dap:0}
    ],
    viet:[0,2,4,6]
  }]
});

NN_BAI.push({
  id:"nn/hoc-tap", sach:"nn", sachTen:"Hội thoại", bai:4,
  ten:"这道题我不会做", tenVi:"Câu này tôi không biết làm", hsk:"2–3", th:"hoc-tap",
  doan:[{
    ten:"一起做作业", tenVi:"Cùng làm bài tập",
    vai:{A:["玛丽","Mary"], B:["大卫","Đại Vệ"]},
    cau:[
      ["A","大卫，今天的作业你做完了吗？","Dàwèi, jīntiān de zuòyè nǐ zuò wán le ma?","Đại Vệ, bài tập hôm nay bạn làm xong chưa?"],
      ["B","还没有。有一道题我不会做。","Hái méiyǒu. Yǒu yí dào tí wǒ bú huì zuò.","Chưa xong. Có một câu tôi không biết làm."],
      ["A","哪道？我来看看。","Nǎ dào? Wǒ lái kànkan.","Câu nào? Để tôi xem."],
      ["B","第五题。我看了很多遍，还是不懂。","Dì wǔ tí. Wǒ kàn le hěn duō biàn, háishi bù dǒng.","Câu số 5. Tôi đọc nhiều lần rồi mà vẫn không hiểu."],
      ["A","这个我懂。你听我说……","Zhège wǒ dǒng. Nǐ tīng wǒ shuō……","Cái này tôi hiểu. Bạn nghe tôi nói nhé..."],
      ["B","哦，明白了！原来是这样！谢谢你！","Ò, míngbai le! Yuánlái shì zhèyàng! Xièxie nǐ!","À, hiểu rồi! Hóa ra là vậy! Cảm ơn bạn!"],
      ["A","不客气。不懂的话，多问问老师。","Bú kèqi. Bù dǒng de huà, duō wènwen lǎoshī.","Không có gì. Không hiểu thì cứ hỏi thầy cô thêm nhé."]
    ],
    hoi:[
      {q:"大卫做完作业了吗？",vi:"Đại Vệ làm xong bài tập chưa?",opts:["做完了","没做完","没做"],dap:1},
      {q:"哪道题他不会做？",vi:"Câu nào anh ấy không biết làm?",opts:["第三题","第四题","第五题"],dap:2},
      {q:"最后大卫明白了吗？",vi:"Cuối cùng Đại Vệ có hiểu không?",opts:["明白了","还是不懂","去问了老师"],dap:0}
    ],
    viet:[1,3,5]
  }]
});

NN_BAI.push({
  id:"nn/kham-benh", sach:"nn", sachTen:"Hội thoại", bai:5,
  ten:"我头很痛", tenVi:"Tôi bị đau đầu", hsk:"2–3", th:"kham-benh",
  doan:[{
    ten:"在医务室", tenVi:"Ở phòng y tế",
    vai:{A:["医生","Bác sĩ"], B:["大卫","Đại Vệ"]},
    cau:[
      ["A","你好！请坐。哪里不舒服？","Nǐ hǎo! Qǐng zuò. Nǎlǐ bù shūfu?","Xin chào! Mời ngồi. Bạn cảm thấy khó chịu ở đâu?"],
      ["B","医生，我头很痛，还有点儿发烧。","Yīshēng, wǒ tóu hěn tòng, hái yǒudiǎnr fāshāo.","Bác sĩ, tôi bị đau đầu, lại còn hơi sốt nữa."],
      ["A","从什么时候开始的？","Cóng shénme shíhou kāishǐ de?","Bắt đầu từ khi nào vậy?"],
      ["B","从昨天晚上开始。今天更厉害了。","Cóng zuótiān wǎnshang kāishǐ. Jīntiān gèng lìhài le.","Từ tối qua. Hôm nay nặng hơn rồi."],
      ["A","你感冒了。要多休息，多喝水。","Nǐ gǎnmào le. Yào duō xiūxi, duō hē shuǐ.","Bạn bị cảm rồi. Cần nghỉ ngơi nhiều, uống nhiều nước."],
      ["B","需要吃药吗？","Xūyào chī yào ma?","Có cần uống thuốc không ạ?"],
      ["A","需要。一天三次，每次两片。","Xūyào. Yì tiān sān cì, měi cì liǎng piàn.","Cần. Mỗi ngày 3 lần, mỗi lần 2 viên."],
      ["B","好的，谢谢医生。","Hǎo de, xièxie yīshēng.","Được ạ, cảm ơn bác sĩ."]
    ],
    hoi:[
      {q:"大卫哪里不舒服？",vi:"Đại Vệ khó chịu ở đâu?",opts:["头痛，有点儿发烧","肚子痛","眼睛不舒服"],dap:0},
      {q:"从什么时候开始不舒服？",vi:"Bắt đầu không khỏe từ khi nào?",opts:["今天早上","昨天晚上","上个星期"],dap:1},
      {q:"医生说每次吃几片药？",vi:"Bác sĩ nói mỗi lần uống mấy viên?",opts:["每次一片","每次两片","每次三片"],dap:1}
    ],
    viet:[1,3,5,7]
  }]
});

/* ===== 汉语会话301句 Bài 14–20 (lời thoại lấy từ bài giảng 301 của cô; thêm 21/11/2026) =====
   Vai có phần tử thứ 3 "nam"/"nu" = giới tính để tools/gen_audio_nn.py chọn giọng.
   Câu có phần tử thứ 5 = cách máy đọc (số điện thoại…), chữ hiển thị vẫn là phần tử thứ 2. */
NN_BAI.push({
  id:"301/bai-14", sach:"301", sachTen:"汉语会话301句", bai:14, ten:"我要去换钱", tenVi:"Tôi phải đi đổi tiền", hsk:"1–3", th:"lam-thu-tuc",  // 人民币 = HSK 5
  doan:[
    {ten:"在饭店换钱", tenVi:"Đổi tiền ở khách sạn",
     vai:{A:["营业员","Nhân viên","nu"],B:["玛丽","Mary","nu"],C:["大卫","Đại Vệ","nam"]},
     cau:[
      ["B","钱都花了，我没钱了。我要去换钱。","Qián dōu huā le, wǒ méi qián le. Wǒ yào qù huàn qián.","Tiền tiêu hết rồi, tôi hết tiền rồi. Tôi phải đi đổi tiền."],
      ["C","听说，饭店里可以换钱。","Tīngshuō, fàndiàn li kěyǐ huàn qián.","Nghe nói trong khách sạn có thể đổi tiền."],
      ["B","我们去问问吧。","Wǒmen qù wènwen ba.","Chúng ta đi hỏi thử xem."],
      ["B","请问，这儿能不能换钱？","Qǐng wèn, zhèr néng bu néng huàn qián?","Xin hỏi, ở đây có đổi tiền được không?"],
      ["A","能。您带的什么钱？","Néng. Nín dài de shénme qián?","Được. Chị mang theo tiền gì?"],
      ["B","美元。","Měiyuán.","Đô-la Mỹ."],
      ["A","换多少？","Huàn duōshao?","Đổi bao nhiêu?"],
      ["B","五百美元。一美元换多少人民币？","Wǔbǎi Měiyuán. Yì Měiyuán huàn duōshao rénmínbì?","Năm trăm đô-la Mỹ. Một đô-la đổi được bao nhiêu nhân dân tệ?"],
      ["A","八块二毛七。请您写一下儿钱数。再写一下儿名字。","Bā kuài èr máo qī. Qǐng nín xiě yíxiàr qián shù. Zài xiě yíxiàr míngzi.","Tám đồng hai hào bảy xu. Xin chị viết số tiền. Rồi viết thêm tên."],
      ["B","这样写，对不对？","Zhèyàng xiě, duì bu duì?","Viết thế này, có đúng không?"],
      ["A","对。给您钱，请数一数。","Duì. Gěi nín qián, qǐng shǔ yi shǔ.","Đúng rồi. Gửi chị tiền, xin chị đếm lại."],
      ["B","谢谢！","Xièxie!","Cảm ơn!"],
      ["C","时间不早了。我们快走吧！","Shíjiān bù zǎo le. Wǒmen kuài zǒu ba!","Muộn rồi. Chúng ta đi nhanh lên!"]
     ],
     hoi:[
      {q:"玛丽为什么要去换钱？",vi:"Vì sao Mary phải đi đổi tiền?",opts:["钱都花了","要去旅行","要买毛衣"],dap:0},
      {q:"玛丽换了多少美元？",vi:"Mary đổi bao nhiêu đô-la Mỹ?",opts:["五十美元","五百美元","八百美元"],dap:1},
      {q:"一美元换多少人民币？",vi:"Một đô-la đổi được bao nhiêu nhân dân tệ?",opts:["八块二毛七","八块七毛二","七块二毛八"],dap:0}
     ],
     viet:[3,6,9,12]}
  ]
});

NN_BAI.push({
  id:"301/bai-15", sach:"301", sachTen:"汉语会话301句", bai:15, ten:"我要打国际电话", tenVi:"Tôi muốn gọi điện thoại quốc tế", hsk:"1–5", th:"lam-thu-tuc",  // 纪念 邮票 套 挑 地区 小姐 = HSK 5
  doan:[
    {ten:"买纪念邮票", tenVi:"Mua tem kỷ niệm ở bưu điện",
     vai:{A:["营业员","Nhân viên bưu điện","nu"],B:["和子","Hòa Tử","nu"]},
     cau:[
      ["B","有纪念邮票吗？","Yǒu jìniàn yóupiào ma?","Có tem kỷ niệm không ạ?"],
      ["A","有，这是新出的。","Yǒu, zhè shì xīn chū de.","Có, đây là loại mới phát hành."],
      ["B","好。买两套。还有好看的吗？","Hǎo. Mǎi liǎng tào. Hái yǒu hǎokàn de ma?","Được. Tôi mua hai bộ. Còn loại nào đẹp nữa không?"],
      ["A","你看看，这几种怎么样？","Nǐ kànkan, zhè jǐ zhǒng zěnmeyàng?","Chị xem thử, mấy loại này thế nào?"],
      ["B","请你帮我挑挑。","Qǐng nǐ bāng wǒ tiāotiao.","Nhờ chị chọn giúp tôi."],
      ["A","我看这四种都很好。","Wǒ kàn zhè sì zhǒng dōu hěn hǎo.","Tôi thấy bốn loại này đều đẹp."],
      ["B","那一样买一套吧。这儿能打国际电话吗？","Nà yí yàng mǎi yí tào ba. Zhèr néng dǎ guójì diànhuà ma?","Vậy mỗi kiểu mua một bộ. Ở đây gọi điện thoại quốc tế được không?"],
      ["A","能，在那儿。买电话卡吗？","Néng, zài nàr. Mǎi diànhuàkǎ ma?","Được, ở đằng kia. Chị có mua thẻ điện thoại không?"],
      ["B","不，我有。","Bù, wǒ yǒu.","Không, tôi có rồi."]
     ],
     hoi:[
      {q:"新出的纪念邮票，和子买了几套？",vi:"Bộ tem kỷ niệm mới phát hành, Hòa Tử mua mấy bộ?",opts:["一套","两套","四套"],dap:1},
      {q:"营业员觉得那四种邮票怎么样？",vi:"Nhân viên thấy bốn loại tem đó thế nào?",opts:["都很好","都不好看","太贵了"],dap:0},
      {q:"和子买电话卡吗？",vi:"Hòa Tử có mua thẻ điện thoại không?",opts:["买两张","不买，她有","买一张"],dap:1}
     ],
     viet:[0,3,4,5]},
    {ten:"打国际电话", tenVi:"Gọi điện thoại quốc tế",
     vai:{A:["营业员","Nhân viên bưu điện","nu"],B:["和子","Hòa Tử","nu"]},
     cau:[
      ["B","小姐，我要打国际电话。","Xiǎojie, wǒ yào dǎ guójì diànhuà.","Chị ơi, tôi muốn gọi điện thoại quốc tế."],
      ["A","你打到哪儿？","Nǐ dǎ dào nǎr?","Chị gọi đi đâu?"],
      ["B","东京。我的电话号码是03-390-78160。","Dōngjīng. Wǒ de diànhuà hàomǎ shì líng sān - sān jiǔ líng - qī bā yāo liù líng.","Tô-ky-ô. Số điện thoại của tôi là 03-390-78160.","东京。我的电话号码是零三，三九零，七八幺六零。"],
      ["A","还要拨地区号。","Hái yào bō dìqū hào.","Còn phải quay mã vùng nữa."],
      ["B","东京的地区号是多少？","Dōngjīng de dìqū hào shì duōshao?","Mã vùng của Tô-ky-ô là bao nhiêu?"],
      ["A","不拨03，拨00813。","Bù bō líng sān, bō líng líng bā yāo sān.","Không quay 03, quay 00813.","不拨零三，拨零零八幺三。"],
      ["A","电话打通了吗？","Diànhuà dǎ tōng le ma?","Điện thoại gọi được chưa?"],
      ["B","谢谢！打通了。","Xièxie! Dǎ tōng le.","Cảm ơn chị! Gọi được rồi."]
     ],
     hoi:[
      {q:"和子要给哪儿打电话？",vi:"Hòa Tử muốn gọi điện đi đâu?",opts:["北京","上海","东京"],dap:2},
      {q:"打国际电话还要拨什么？",vi:"Gọi điện quốc tế còn phải quay gì nữa?",opts:["地区号","房间号","手机号"],dap:0},
      {q:"最后电话打通了吗？",vi:"Cuối cùng điện thoại có gọi được không?",opts:["打通了","没打通","没打"],dap:0}
     ],
     viet:[0,1,3,7]}
  ]
});

NN_BAI.push({
  id:"301/bai-16", sach:"301", sachTen:"汉语会话301句", bai:16, ten:"你看过京剧吗？", tenVi:"Bạn đã từng xem Kinh kịch chưa?", hsk:"1–4", th:"vui-choi",
  doan:[
    {ten:"去看京剧", tenVi:"Đi xem Kinh kịch",
     vai:{A:["玛丽","Mary","nu"],B:["大卫","Đại Vệ","nam"]},
     cau:[
      ["A","你看过京剧吗？","Nǐ kànguo jīngjù ma?","Bạn xem Kinh kịch bao giờ chưa?"],
      ["B","没看过。","Méi kànguo.","Chưa xem bao giờ."],
      ["A","听说很有意思。","Tīngshuō hěn yǒuyìsi.","Nghe nói hay lắm."],
      ["B","我很想看，你呢？","Wǒ hěn xiǎng kàn, nǐ ne?","Mình rất muốn xem, còn bạn?"],
      ["A","我也很想看。你知道哪儿演吗？","Wǒ yě hěn xiǎng kàn. Nǐ zhīdao nǎr yǎn ma?","Mình cũng rất muốn xem. Bạn biết ở đâu diễn không?"],
      ["B","人民剧场常演。","Rénmín Jùchǎng cháng yǎn.","Rạp hát Nhân Dân thường diễn."],
      ["A","那我们星期六去看，好不好？","Nà wǒmen xīngqīliù qù kàn, hǎo bu hǎo?","Vậy thứ bảy chúng ta đi xem, được không?"],
      ["B","当然好。明天我去买票。","Dāngrán hǎo. Míngtiān wǒ qù mǎi piào.","Đương nhiên là được. Mai mình đi mua vé."],
      ["A","买到票以后告诉我。","Mǎidào piào yǐhòu gàosu wǒ.","Mua được vé thì bảo mình nhé."],
      ["B","好。","Hǎo.","Ừ."]
     ],
     hoi:[
      {q:"大卫看过京剧吗？",vi:"Đại Vệ đã từng xem Kinh kịch chưa?",opts:["看过","没看过","看过两次"],dap:1},
      {q:"哪儿常演京剧？",vi:"Ở đâu thường diễn Kinh kịch?",opts:["人民剧场","北京饭店","学校"],dap:0},
      {q:"他们打算什么时候去看？",vi:"Họ định khi nào đi xem?",opts:["星期六","星期天","明天"],dap:0}
     ],
     viet:[0,1,4,8]},
    {ten:"去吃烤鸭", tenVi:"Đi ăn vịt quay",
     vai:{A:["和子","Hòa Tử","nu"],B:["玛丽","Mary","nu"]},
     cau:[
      ["A","听说，烤鸭是北京的名菜。","Tīngshuō, kǎoyā shì Běijīng de míngcài.","Nghe nói vịt quay là món nổi tiếng của Bắc Kinh."],
      ["B","我还没吃过呢！","Wǒ hái méi chīguo ne!","Mình còn chưa ăn bao giờ đấy!"],
      ["A","我们应该去尝一尝。","Wǒmen yīnggāi qù cháng yi cháng.","Chúng ta nên đi ăn thử xem."],
      ["B","二十八号晚上我没事，你呢？","Èrshíbā hào wǎnshang wǒ méi shì, nǐ ne?","Tối ngày 28 mình rảnh, còn bạn?"],
      ["A","不行，有朋友来看我。","Bù xíng, yǒu péngyou lái kàn wǒ.","Không được, có bạn đến thăm mình."],
      ["B","三十号晚上怎么样？","Sānshí hào wǎnshang zěnmeyàng?","Tối ngày 30 thì sao?"],
      ["A","可以。","Kěyǐ.","Được."]
     ],
     hoi:[
      {q:"北京的名菜是什么？",vi:"Món nổi tiếng của Bắc Kinh là gì?",opts:["烤鸭","饺子","面条"],dap:0},
      {q:"二十八号晚上和子为什么不行？",vi:"Tối ngày 28 vì sao Hòa Tử không đi được?",opts:["要上课","有朋友来看她","要去看京剧"],dap:1},
      {q:"她们哪天晚上去吃烤鸭？",vi:"Họ đi ăn vịt quay vào tối ngày nào?",opts:["二十八号","二十九号","三十号"],dap:2}
     ],
     viet:[0,1,3,5]}
  ]
});

NN_BAI.push({
  id:"301/bai-17", sach:"301", sachTen:"汉语会话301句", bai:17, ten:"去动物园", tenVi:"Đi sở thú", hsk:"1–3", th:"vui-choi",  // 划 = HSK 5
  doan:[
    {ten:"去哪儿玩儿？", tenVi:"Đi đâu chơi?",
     vai:{A:["张丽英","Trương Lệ Anh","nu"],B:["和子","Hòa Tử","nu"]},
     cau:[
      ["A","这两天天气很好。我们出去玩儿玩儿吧。","Zhè liǎng tiān tiānqì hěn hǎo. Wǒmen chūqu wánr wanr ba.","Mấy hôm nay thời tiết rất tốt. Chúng ta ra ngoài chơi một chút nhé."],
      ["B","去哪儿玩儿好呢？","Qù nǎr wánr hǎo ne?","Đi đâu chơi cho vui đây?"],
      ["A","去北海公园，看看花儿，划划船，多好啊！","Qù Běihǎi Gōngyuán, kànkan huār, huáhua chuán, duō hǎo a!","Đi công viên Bắc Hải, ngắm hoa, chèo thuyền, thích biết bao!"],
      ["B","上星期我去过了，去别的地方吧。","Shàng xīngqī wǒ qùguo le, qù biéde dìfang ba.","Tuần trước tôi đi rồi, đi chỗ khác đi."],
      ["A","去动物园怎么样？","Qù dòngwùyuán zěnmeyàng?","Đi sở thú thì sao?"],
      ["B","行，还可以看看熊猫呢。","Xíng, hái kěyǐ kànkan xióngmāo ne.","Được, còn có thể xem gấu trúc nữa."],
      ["A","什么时候去？","Shénme shíhou qù?","Khi nào đi?"],
      ["B","星期天吧。","Xīngqītiān ba.","Chủ nhật nhé."]
     ],
     hoi:[
      {q:"张丽英先说去哪儿玩儿？",vi:"Lúc đầu Trương Lệ Anh rủ đi chơi ở đâu?",opts:["北海公园","动物园","长城"],dap:0},
      {q:"和子为什么不想去北海公园？",vi:"Vì sao Hòa Tử không muốn đi công viên Bắc Hải?",opts:["上星期去过了","太远了","人太多"],dap:0},
      {q:"在动物园，和子想看什么？",vi:"Ở sở thú, Hòa Tử muốn xem gì?",opts:["熊猫","花儿","船"],dap:0}
     ],
     viet:[1,4,6,7]},
    {ten:"去机场接朋友", tenVi:"Ra sân bay đón bạn",
     vai:{A:["和子","Hòa Tử","nu"],B:["刘京","Lưu Kinh","nam"]},
     cau:[
      ["A","你认识西川一郎吗？","Nǐ rènshi Xīchuān Yīláng ma?","Bạn có quen Nishikawa Ichirō không?"],
      ["B","当然认识。去年他在这儿学过汉语。","Dāngrán rènshi. Qùnián tā zài zhèr xuéguo Hànyǔ.","Đương nhiên quen. Năm ngoái anh ấy từng học tiếng Hán ở đây."],
      ["A","你知道吗？明天他来北京。","Nǐ zhīdao ma? Míngtiān tā lái Běijīng.","Bạn biết không? Ngày mai anh ấy đến Bắc Kinh."],
      ["B","不知道。他上午到还是下午到？","Bù zhīdao. Tā shàngwǔ dào háishi xiàwǔ dào?","Không biết. Anh ấy đến buổi sáng hay buổi chiều?"],
      ["A","下午两点，我去机场接他。","Xiàwǔ liǎng diǎn, wǒ qù jīchǎng jiē tā.","Hai giờ chiều, mình ra sân bay đón anh ấy."],
      ["B","明天下午没有课，我跟你一起去。","Míngtiān xiàwǔ méi yǒu kè, wǒ gēn nǐ yìqǐ qù.","Chiều mai không có tiết, mình đi cùng bạn."],
      ["A","好的。","Hǎo de.","Được."],
      ["B","怎么去？","Zěnme qù?","Đi bằng gì?"],
      ["A","坐车去，一点我去叫你。","Zuò chē qù, yì diǎn wǒ qù jiào nǐ.","Đi xe, một giờ mình qua gọi bạn."]
     ],
     hoi:[
      {q:"去年西川在这儿做什么？",vi:"Năm ngoái Nishikawa làm gì ở đây?",opts:["学过汉语","工作过","旅行过"],dap:0},
      {q:"西川明天什么时候到？",vi:"Ngày mai Nishikawa đến lúc nào?",opts:["上午十点","下午两点","下午一点"],dap:1},
      {q:"和子几点去叫刘京？",vi:"Mấy giờ Hòa Tử qua gọi Lưu Kinh?",opts:["一点","两点","三点"],dap:0}
     ],
     viet:[3,5,7,8]}
  ]
});

NN_BAI.push({
  id:"301/bai-18", sach:"301", sachTen:"汉语会话301句", bai:18, ten:"路上辛苦了", tenVi:"Đi đường vất vả rồi", hsk:"1–4", th:"don-tiep",  // 辛苦 感谢 = HSK 4; 贸易 = HSK 6
  doan:[
    {ten:"飞机晚点了", tenVi:"Máy bay trễ giờ (ở sân bay)",
     vai:{A:["服务员","Nhân viên sân bay","nu"],B:["和子","Hòa Tử","nu"]},
     cau:[
      ["B","从东京来的飞机到了吗？","Cóng Dōngjīng lái de fēijī dào le ma?","Máy bay từ Tô-ky-ô đã đến chưa?"],
      ["A","还没到。","Hái méi dào.","Vẫn chưa đến."],
      ["B","为什么？","Wèishénme?","Tại sao vậy?"],
      ["A","晚点了。飞机现在在上海。","Wǎn diǎn le. Fēijī xiànzài zài Shànghǎi.","Trễ giờ rồi. Máy bay bây giờ đang ở Thượng Hải."],
      ["B","起飞了吗？","Qǐfēi le ma?","Cất cánh chưa?"],
      ["A","快要起飞了。","Kuài yào qǐfēi le.","Sắp cất cánh rồi."],
      ["B","什么时候能到？","Shénme shíhou néng dào?","Khi nào thì đến được?"],
      ["A","大概三点半能到。","Dàgài sān diǎn bàn néng dào.","Khoảng ba giờ rưỡi thì đến."],
      ["B","刘京，我们先去喝点儿水，一会儿再来这儿吧。","Liú Jīng, wǒmen xiān qù hē diǎnr shuǐ, yíhuìr zài lái zhèr ba.","Lưu Kinh, chúng ta đi uống chút nước trước, lát nữa lại đến đây nhé."]
     ],
     hoi:[
      {q:"从东京来的飞机到了吗？",vi:"Máy bay từ Tô-ky-ô đến chưa?",opts:["到了","还没到","不来了"],dap:1},
      {q:"飞机现在在哪儿？",vi:"Máy bay bây giờ đang ở đâu?",opts:["东京","上海","北京"],dap:1},
      {q:"飞机大概什么时候能到？",vi:"Máy bay khoảng mấy giờ thì đến?",opts:["两点","三点","三点半"],dap:2}
     ],
     viet:[0,2,5,7]},
    {ten:"路上辛苦了", tenVi:"Đi đường vất vả rồi",
     vai:{A:["和子","Hòa Tử","nu"],B:["西川","Nishikawa","nam"],C:["刘京","Lưu Kinh","nam"]},
     cau:[
      ["A","你看，西川来了。","Nǐ kàn, Xīchuān lái le.","Bạn xem, Nishikawa đến rồi."],
      ["C","你好！路上辛苦了。","Nǐ hǎo! Lù shang xīnkǔ le.","Chào anh! Đi đường vất vả rồi."],
      ["B","你们好！刘京，你怎么知道我要来？","Nǐmen hǎo! Liú Jīng, nǐ zěnme zhīdao wǒ yào lái?","Chào các bạn! Lưu Kinh, sao bạn biết là tôi sẽ đến?"],
      ["C","是她告诉我的。","Shì tā gàosu wǒ de.","Chính cô ấy nói cho mình biết."],
      ["B","感谢你们来接我。","Gǎnxiè nǐmen lái jiē wǒ.","Cảm ơn các bạn đã đến đón tôi."],
      ["A","我们出去吧！","Wǒmen chūqu ba!","Chúng ta ra ngoài đi thôi!"],
      ["B","等一等，还有贸易公司的人接我呢。","Děng yi děng, hái yǒu màoyì gōngsī de rén jiē wǒ ne.","Đợi một chút, còn có người của công ty thương mại đón mình nữa."],
      ["C","好，我们在这儿等你。","Hǎo, wǒmen zài zhèr děng nǐ.","Được, chúng mình đợi bạn ở đây."]
     ],
     hoi:[
      {q:"刘京怎么知道西川要来？",vi:"Làm sao Lưu Kinh biết Nishikawa sẽ đến?",opts:["和子告诉他的","西川告诉他的","公司告诉他的"],dap:0},
      {q:"见到西川，刘京先说什么？",vi:"Gặp Nishikawa, Lưu Kinh nói câu gì trước?",opts:["路上辛苦了","欢迎你","好久不见"],dap:0},
      {q:"西川为什么让他们等一等？",vi:"Vì sao Nishikawa bảo họ đợi một chút?",opts:["他要买东西","还有贸易公司的人接他","飞机晚点了"],dap:1}
     ],
     viet:[1,3,4,7]}
  ]
});

NN_BAI.push({
  id:"301/bai-19", sach:"301", sachTen:"汉语会话301句", bai:19, ten:"欢迎你！", tenVi:"Xin chào mừng ông!", hsk:"1–4", th:"don-tiep",
  doan:[
    {ten:"公司的人来接", tenVi:"Người của công ty ra sân bay đón",
     vai:{A:["王大年","Vương Đại Niên","nam"],B:["西川","Nishikawa","nam"]},
     cau:[
      ["A","您好！西川先生。我是王大年，公司的翻译。","Nín hǎo! Xīchuān xiānsheng. Wǒ shì Wáng Dànián, gōngsī de fānyì.","Chào ông! Ông Nishikawa. Tôi là Vương Đại Niên, phiên dịch của công ty."],
      ["B","谢谢您来接我。","Xièxie nín lái jiē wǒ.","Cảm ơn ông đã đến đón tôi."],
      ["A","别客气，路上辛苦了。","Bié kèqi, lù shang xīnkǔ le.","Đừng khách sáo, trên đường vất vả rồi."],
      ["B","一点儿也不累，很顺利。","Yìdiǎnr yě bú lèi, hěn shùnlì.","Không mệt chút nào, rất thuận lợi."],
      ["A","汽车在外边，我们送您去饭店。","Qìchē zài wàibian, wǒmen sòng nín qù fàndiàn.","Xe ô tô ở bên ngoài, chúng tôi đưa ông về khách sạn."],
      ["B","我还有两个朋友。","Wǒ hái yǒu liǎng ge péngyou.","Tôi còn có hai người bạn nữa."],
      ["A","那一起走吧。","Nà yìqǐ zǒu ba.","Vậy cùng đi nhé."],
      ["B","谢谢！","Xièxie!","Cảm ơn!"]
     ],
     hoi:[
      {q:"王大年是谁？",vi:"Vương Đại Niên là ai?",opts:["公司的翻译","公司的经理","西川的同学"],dap:0},
      {q:"西川路上累不累？",vi:"Nishikawa đi đường có mệt không?",opts:["很累","一点儿也不累","有点儿累"],dap:1},
      {q:"王大年送西川去哪儿？",vi:"Vương Đại Niên đưa Nishikawa đi đâu?",opts:["饭店","公司","朋友那儿"],dap:0}
     ],
     viet:[1,2,4,6]},
    {ten:"经理请吃饭", tenVi:"Giám đốc mời dùng cơm",
     vai:{A:["经理","Giám đốc","nam"],B:["西川","Nishikawa","nam"]},
     cau:[
      ["A","欢迎您！西川先生。","Huānyíng nín! Xīchuān xiānsheng.","Hoan nghênh ông! Ông Nishikawa."],
      ["B","谢谢！","Xièxie!","Cảm ơn!"],
      ["A","您第一次来中国吗？","Nín dì yī cì lái Zhōngguó ma?","Lần đầu tiên ông đến Trung Quốc phải không?"],
      ["B","不，我以前来过。这是我们经理给您的信。","Bù, wǒ yǐqián láiguo. Zhè shì wǒmen jīnglǐ gěi nín de xìn.","Không, trước đây tôi từng đến. Đây là thư của giám đốc chúng tôi gửi cho ông."],
      ["A","麻烦您了。","Máfan nín le.","Làm phiền ông quá."],
      ["B","他问您好。","Tā wèn nín hǎo.","Ông ấy gửi lời hỏi thăm ông."],
      ["A","谢谢。今天晚上我们在北京饭店请您吃晚饭。","Xièxie. Jīntiān wǎnshang wǒmen zài Běijīng Fàndiàn qǐng nín chī wǎnfàn.","Cảm ơn. Tối nay chúng tôi mời ông dùng cơm tối ở khách sạn Bắc Kinh."],
      ["B","您太客气了，真不好意思。","Nín tài kèqi le, zhēn bùhǎoyìsi.","Ông khách sáo quá, thật ngại quá."],
      ["A","您有时间吗？","Nín yǒu shíjiān ma?","Ông có thời gian không?"],
      ["B","下午我去朋友那儿。晚上我没事。","Xiàwǔ wǒ qù péngyou nàr. Wǎnshang wǒ méi shì.","Chiều tôi đến chỗ bạn. Tối tôi không có việc gì."],
      ["A","我们去接您。","Wǒmen qù jiē nín.","Chúng tôi đến đón ông."],
      ["B","不用了，我可以打的，我从朋友那儿去。","Búyòng le, wǒ kěyǐ dǎdī, wǒ cóng péngyou nàr qù.","Khỏi cần, tôi có thể đi taxi, tôi đi từ chỗ bạn."]
     ],
     hoi:[
      {q:"西川是第一次来中国吗？",vi:"Đây có phải lần đầu Nishikawa đến Trung Quốc không?",opts:["是，第一次来","不，以前来过","不知道"],dap:1},
      {q:"今天晚上经理请西川做什么？",vi:"Tối nay giám đốc mời Nishikawa làm gì?",opts:["吃晚饭","看京剧","喝茶"],dap:0},
      {q:"晚上西川怎么去北京饭店？",vi:"Tối nay Nishikawa đến khách sạn Bắc Kinh bằng cách nào?",opts:["经理去接他","他自己打的去","朋友送他去"],dap:1}
     ],
     viet:[2,4,5,7]}
  ]
});

NN_BAI.push({
  id:"301/bai-20", sach:"301", sachTen:"汉语会话301句", bai:20, ten:"为我们的友谊干杯！", tenVi:"Cạn ly vì tình hữu nghị của chúng ta!", hsk:"1–4", th:"an-uong",
  doan:[
    {ten:"在宴会上", tenVi:"Trong bữa tiệc chiêu đãi",
     vai:{A:["经理","Giám đốc","nam"],B:["西川","Nishikawa","nam"],C:["翻译","Phiên dịch","nam"]},
     cau:[
      ["C","西川先生，请这儿坐。","Xīchuān xiānsheng, qǐng zhèr zuò.","Ông Nishikawa, mời ngồi đây."],
      ["B","谢谢！","Xièxie!","Cảm ơn!"],
      ["A","这两天过得怎么样？","Zhè liǎng tiān guò de zěnmeyàng?","Hai hôm nay ông sống thế nào?"],
      ["B","过得很愉快。","Guò de hěn yúkuài.","Rất vui vẻ."],
      ["C","您喜欢喝什么酒？","Nín xǐhuan hē shénme jiǔ?","Ông thích uống rượu gì?"],
      ["B","啤酒吧。","Píjiǔ ba.","Bia vậy."],
      ["A","您尝尝这个菜怎么样？","Nín chángchang zhè ge cài zěnmeyàng?","Ông nếm thử món này xem thế nào?"],
      ["B","很好吃。","Hěn hǎochī.","Rất ngon."],
      ["A","吃啊，别客气。","Chī a, bié kèqi.","Ăn đi, đừng khách sáo."],
      ["B","不客气。","Bú kèqi.","Không khách sáo đâu."],
      ["A","来，为我们的友谊干杯！","Lái, wèi wǒmen de yǒuyì gān bēi!","Nào, cạn ly vì tình hữu nghị của chúng ta!"],
      ["C","干杯！","Gān bēi!","Cạn ly!"],
      ["B","干杯！","Gān bēi!","Cạn ly!"]
     ],
     hoi:[
      {q:"西川这两天过得怎么样？",vi:"Hai hôm nay Nishikawa sống thế nào?",opts:["很愉快","很忙","不太好"],dap:0},
      {q:"西川想喝什么酒？",vi:"Nishikawa muốn uống rượu gì?",opts:["啤酒","葡萄酒","白酒"],dap:0},
      {q:"他们为什么干杯？",vi:"Họ cạn ly vì điều gì?",opts:["为我们的友谊","为西川的生日","为新的工作"],dap:0}
     ],
     viet:[2,3,6,10]},
    {ten:"在刘京家吃饭", tenVi:"Ăn cơm ở nhà Lưu Kinh",
     vai:{A:["刘母","Mẹ Lưu Kinh","nu"],B:["和子","Hòa Tử","nu"],C:["刘京","Lưu Kinh","nam"],D:["西川","Nishikawa","nam"]},
     cau:[
      ["C","我们先喝酒吧。","Wǒmen xiān hē jiǔ ba.","Chúng ta uống rượu trước nhé."],
      ["D","这个鱼做得真好吃。","Zhè ge yú zuò de zhēn hǎochī.","Món cá này nấu thật ngon."],
      ["A","你们别客气，像在家一样。","Nǐmen bié kèqi, xiàng zài jiā yíyàng.","Các cháu đừng khách sáo, cứ như ở nhà nhé."],
      ["D","我们不客气。","Wǒmen bú kèqi.","Chúng cháu không khách sáo đâu ạ."],
      ["A","吃饺子吧。","Chī jiǎozi ba.","Ăn sủi cảo đi."],
      ["B","我最喜欢吃饺子了。","Wǒ zuì xǐhuan chī jiǎozi le.","Cháu thích ăn sủi cảo nhất."],
      ["C","听说你很会做日本菜。","Tīngshuō nǐ hěn huì zuò Rìběn cài.","Nghe nói bạn rất giỏi nấu món Nhật."],
      ["B","哪儿啊，我做得不好。","Nǎr a, wǒ zuò de bù hǎo.","Đâu có, mình nấu không ngon đâu."],
      ["C","你怎么不吃了？","Nǐ zěnme bù chī le?","Sao bạn không ăn nữa?"],
      ["B","吃饱了。你们慢吃。","Chībǎo le. Nǐmen màn chī.","Mình no rồi. Các bạn ăn từ từ."]
     ],
     hoi:[
      {q:"西川觉得什么菜做得真好吃？",vi:"Nishikawa thấy món gì nấu thật ngon?",opts:["鱼","饺子","日本菜"],dap:0},
      {q:"和子最喜欢吃什么？",vi:"Hòa Tử thích ăn gì nhất?",opts:["饺子","鱼","烤鸭"],dap:0},
      {q:"和子为什么不吃了？",vi:"Vì sao Hòa Tử không ăn nữa?",opts:["吃饱了","不好吃","太辣了"],dap:0}
     ],
     viet:[1,4,5,9]}
  ]
});

/* ===== 汉语教程 第一册上 Bài 2–10 (lời thoại lấy đúng từ bài giảng Hán ngữ của cô; câu hỏi soạn thêm 23/12/2026, chờ cô duyệt) =====
   Bài 1 chỉ có hai câu 你好 nên không đưa vào. */
NN_BAI.push({
  id:"hanyu-jiaocheng/bai-2", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:2, ten:"汉语不太难", tenVi:"Tiếng Hán không khó lắm", hsk:"1–3", th:"chao-hoi",
  doan:[
    {ten:"你忙吗？", tenVi:"Bạn có bận không?",
     vai:{A:["A","Bạn nữ","nu"],B:["B","Bạn nam","nam"]},
     cau:[
      ["A","你忙吗？","Nǐ máng ma?","Bạn có bận không?"],
      ["B","很忙。","Hěn máng.","Bận lắm."],
      ["A","汉语难吗？","Hànyǔ nán ma?","Tiếng Hán có khó không?"],
      ["B","不太难。","Bú tài nán.","Không khó lắm."]
     ],
     hoi:[
      {q:"B忙吗？",vi:"B có bận không?",opts:["很忙","不忙","不太忙"],dap:0},
      {q:"汉语难吗？",vi:"Theo B, tiếng Hán có khó không?",opts:["很难","不太难","太难了"],dap:1}
     ],
     viet:[0,1,2,3]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-3", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:3, ten:"明天见", tenVi:"Mai gặp nhé", hsk:"1–3", th:"lam-thu-tuc",
  doan:[
    {ten:"学汉语", tenVi:"Học tiếng Hán",
     vai:{A:["A","Bạn nữ","nu"],B:["B","Bạn nam","nam"]},
     cau:[
      ["A","你学英语吗？","Nǐ xué Yīngyǔ ma?","Bạn học tiếng Anh à?"],
      ["B","不，学汉语。","Bù, xué Hànyǔ.","Không, mình học tiếng Hán."],
      ["A","去北京吗？","Qù Běijīng ma?","Bạn đi Bắc Kinh à?"],
      ["B","对。","Duì.","Đúng vậy."]
     ],
     hoi:[
      {q:"B学什么？",vi:"B học gì?",opts:["英语","汉语","法语"],dap:1},
      {q:"B去哪儿？",vi:"B đi đâu?",opts:["北京","上海","学校"],dap:0}
     ],
     viet:[0,1,2]},
    {ten:"去银行取钱", tenVi:"Đi ngân hàng rút tiền",
     vai:{A:["A","Bạn nữ","nu"],B:["B","Bạn nam","nam"]},
     cau:[
      ["A","你去邮局寄信吗？","Nǐ qù yóujú jì xìn ma?","Bạn đi bưu điện gửi thư à?"],
      ["B","不去。去银行取钱。","Bú qù. Qù yínháng qǔ qián.","Không đi. Mình đi ngân hàng rút tiền."],
      ["A","明天见！","Míngtiān jiàn!","Mai gặp nhé!"],
      ["B","明天见！","Míngtiān jiàn!","Mai gặp nhé!"]
     ],
     hoi:[
      {q:"B去哪儿？",vi:"B đi đâu?",opts:["邮局","银行","学校"],dap:1},
      {q:"B去做什么？",vi:"B đi làm gì?",opts:["寄信","取钱","学汉语"],dap:1},
      {q:"他们什么时候见？",vi:"Khi nào họ gặp lại nhau?",opts:["今天","明天","星期天"],dap:1}
     ],
     viet:[0,1,2]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-4", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:4, ten:"你去哪儿", tenVi:"Bạn đi đâu?", hsk:"1", th:"di-lai",
  doan:[
    {ten:"你去哪儿？", tenVi:"Bạn đi đâu đấy?",
     vai:{A:["A","Bạn nữ","nu"],B:["B","Bạn nam","nam"]},
     cau:[
      ["A","今天星期几？","Jīntiān xīngqī jǐ?","Hôm nay thứ mấy?"],
      ["B","今天星期二。","Jīntiān Xīngqī'èr.","Hôm nay thứ Ba."],
      ["A","你去哪儿？","Nǐ qù nǎr?","Bạn đi đâu đấy?"],
      ["B","我去天安门，你去不去？","Wǒ qù Tiān'ān Mén, nǐ qù bu qù?","Mình đi Thiên An Môn, bạn đi không?"],
      ["A","不去，我回学校。","Bú qù, wǒ huí xuéxiào.","Không đi, mình về trường."],
      ["B","再见！","Zàijiàn!","Tạm biệt!"],
      ["A","再见！","Zàijiàn!","Tạm biệt!"]
     ],
     hoi:[
      {q:"今天星期几？",vi:"Hôm nay thứ mấy?",opts:["星期一","星期二","星期四"],dap:1},
      {q:"B去哪儿？",vi:"B đi đâu?",opts:["学校","天安门","银行"],dap:1},
      {q:"A去天安门吗？",vi:"A có đi Thiên An Môn không?",opts:["去","不去，回学校","不去，去邮局"],dap:1}
     ],
     viet:[0,2,3,4]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-5", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:5, ten:"这是王老师", tenVi:"Đây là thầy Vương", hsk:"1", th:"don-tiep",
  doan:[
    {ten:"请进，请坐", tenVi:"Mời vào, mời ngồi",
     vai:{A:["学生","Học sinh","nu"],B:["爸爸","Bố của học sinh","nam"],C:["王老师","Thầy Vương","nam"]},
     cau:[
      ["A","这是王老师，这是我爸爸。","Zhè shì Wáng lǎoshī, zhè shì wǒ bàba.","Đây là thầy Vương, đây là bố em."],
      ["B","王老师，您好！","Wáng lǎoshī, nín hǎo!","Chào thầy Vương!"],
      ["C","您好！请进！请坐！请喝茶！","Nín hǎo! Qǐng jìn! Qǐng zuò! Qǐng hē chá!","Chào bác! Mời vào! Mời ngồi! Mời uống trà!"],
      ["B","谢谢！","Xièxie!","Cảm ơn thầy!"],
      ["C","不客气！","Bú kèqi!","Không có gì ạ!"],
      ["C","工作忙吗？","Gōngzuò máng ma?","Công việc có bận không ạ?"],
      ["B","不太忙。","Bú tài máng.","Không bận lắm."],
      ["C","身体好吗？","Shēntǐ hǎo ma?","Bác có khoẻ không ạ?"],
      ["B","很好！","Hěn hǎo!","Khoẻ lắm!"]
     ],
     hoi:[
      {q:"王老师请爸爸喝什么？",vi:"Thầy Vương mời bố uống gì?",opts:["茶","水","咖啡"],dap:0},
      {q:"爸爸工作忙吗？",vi:"Công việc của bố có bận không?",opts:["很忙","不太忙","太忙了"],dap:1},
      {q:"爸爸身体好吗？",vi:"Bố có khoẻ không?",opts:["很好","不好","不太好"],dap:0}
     ],
     viet:[0,2,5,7]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-6", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:6, ten:"我学习汉语", tenVi:"Tôi học tiếng Hán", hsk:"1–4", th:"lam-quen",
  doan:[
    {ten:"我学习汉语", tenVi:"Tôi học tiếng Hán",
     vai:{A:["张东","Trương Đông","nam"],B:["麦克","Mike","nam"]},
     cau:[
      ["B","请问，你贵姓？","Qǐngwèn, nǐ guìxìng?","Xin hỏi, bạn họ gì?"],
      ["A","我姓张。","Wǒ xìng Zhāng.","Tôi họ Trương."],
      ["B","你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?"],
      ["A","我叫张东。","Wǒ jiào Zhāng Dōng.","Tôi tên là Trương Đông."],
      ["B","你是哪国人？","Nǐ shì nǎ guó rén?","Bạn là người nước nào?"],
      ["A","我是中国人。你是哪国人？","Wǒ shì Zhōngguó rén. Nǐ shì nǎ guó rén?","Tôi là người Trung Quốc. Bạn là người nước nào?"],
      ["B","我是美国人。","Wǒ shì Měiguó rén.","Tôi là người Mỹ."],
      ["A","认识你很高兴。","Rènshi nǐ hěn gāoxìng.","Rất vui được quen bạn."],
      ["B","认识你我也很高兴。","Rènshi nǐ wǒ yě hěn gāoxìng.","Quen bạn tôi cũng rất vui."],
      ["A","你学习什么？","Nǐ xuéxí shénme?","Bạn học gì?"],
      ["B","我学习汉语。","Wǒ xuéxí Hànyǔ.","Tôi học tiếng Hán."],
      ["A","汉语难吗？","Hànyǔ nán ma?","Tiếng Hán có khó không?"],
      ["B","发音不太难，汉字很难。","Fāyīn bú tài nán, Hànzì hěn nán.","Phát âm không khó lắm, chữ Hán rất khó."]
     ],
     hoi:[
      {q:"麦克是哪国人？",vi:"Mike là người nước nào?",opts:["中国人","美国人","英国人"],dap:1},
      {q:"麦克学习什么？",vi:"Mike học gì?",opts:["英语","汉语","法语"],dap:1},
      {q:"麦克觉得什么很难？",vi:"Mike thấy cái gì rất khó?",opts:["发音","汉字","发音和汉字"],dap:1}
     ],
     viet:[2,4,7,10]},
    {ten:"这是什么书？", tenVi:"Đây là sách gì?",
     vai:{A:["A","Bạn nữ","nu"],B:["B","Bạn nam","nam"]},
     cau:[
      ["A","这是什么？","Zhè shì shénme?","Đây là cái gì?"],
      ["B","这是书。","Zhè shì shū.","Đây là sách."],
      ["A","这是什么书？","Zhè shì shénme shū?","Đây là sách gì?"],
      ["B","这是中文书。","Zhè shì Zhōngwén shū.","Đây là sách tiếng Trung."],
      ["A","这是谁的书？","Zhè shì shéi de shū?","Đây là sách của ai?"],
      ["B","这是老师的书。","Zhè shì lǎoshī de shū.","Đây là sách của thầy giáo."],
      ["A","那是什么？","Nà shì shénme?","Kia là cái gì?"],
      ["B","那是杂志。","Nà shì zázhì.","Kia là tạp chí."],
      ["A","那是什么杂志？","Nà shì shénme zázhì?","Kia là tạp chí gì?"],
      ["B","那是英文杂志。","Nà shì Yīngwén zázhì.","Kia là tạp chí tiếng Anh."],
      ["A","那是谁的杂志？","Nà shì shéi de zázhì?","Kia là tạp chí của ai?"],
      ["B","那是我朋友的杂志。","Nà shì wǒ péngyou de zázhì.","Kia là tạp chí của bạn tôi."]
     ],
     hoi:[
      {q:"中文书是谁的？",vi:"Sách tiếng Trung là của ai?",opts:["老师的","B的","B的朋友的"],dap:0},
      {q:"那是什么杂志？",vi:"Kia là tạp chí gì?",opts:["中文杂志","英文杂志","法文杂志"],dap:1},
      {q:"杂志是谁的？",vi:"Tạp chí là của ai?",opts:["老师的","A的","B的朋友的"],dap:2}
     ],
     viet:[2,5,9,11]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-7", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:7, ten:"你吃什么", tenVi:"Bạn ăn gì?", hsk:"1–4", th:"an-uong",
  doan:[
    {ten:"在食堂吃饭", tenVi:"Ăn cơm ở nhà ăn",
     vai:{A:["玛丽","Mary","nu"],B:["麦克","Mike","nam"]},
     cau:[
      ["B","中午你去哪儿吃饭？","Zhōngwǔ nǐ qù nǎr chī fàn?","Trưa bạn đi đâu ăn cơm?"],
      ["A","我去食堂。","Wǒ qù shítáng.","Tôi đi nhà ăn."],
      ["B","你吃什么？","Nǐ chī shénme?","Bạn ăn gì?"],
      ["A","我吃馒头。","Wǒ chī mántou.","Tôi ăn màn thầu."],
      ["B","你要几个？","Nǐ yào jǐ ge?","Bạn lấy mấy cái?"],
      ["A","一个。你也吃馒头吗？","Yí ge. Nǐ yě chī mántou ma?","Một cái. Bạn cũng ăn màn thầu à?"],
      ["B","我不吃馒头，我吃米饭。你喝什么？","Wǒ bù chī mántou, wǒ chī mǐfàn. Nǐ hē shénme?","Tôi không ăn màn thầu, tôi ăn cơm. Bạn uống gì?"],
      ["A","我要一碗鸡蛋汤。你要吗？","Wǒ yào yì wǎn jīdàntāng. Nǐ yào ma?","Tôi lấy một bát canh trứng. Bạn có lấy không?"],
      ["B","不要，我喝啤酒。","Bú yào, wǒ hē píjiǔ.","Không lấy, tôi uống bia."],
      ["A","这些是什么？","Zhèxiē shì shénme?","Những cái này là gì?"],
      ["B","这是饺子，这是包子，那是面条儿。","Zhè shì jiǎozi, zhè shì bāozi, nà shì miàntiáor.","Đây là sủi cảo, đây là bánh bao, kia là mì sợi."]
     ],
     hoi:[
      {q:"玛丽要几个馒头？",vi:"Mary lấy mấy cái màn thầu?",opts:["一个","两个","三个"],dap:0},
      {q:"麦克吃什么？",vi:"Mike ăn gì?",opts:["馒头","米饭","面条儿"],dap:1},
      {q:"麦克喝什么？",vi:"Mike uống gì?",opts:["鸡蛋汤","茶","啤酒"],dap:2}
     ],
     viet:[0,3,7,8]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-8", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:8, ten:"苹果一斤多少钱", tenVi:"Táo bao nhiêu tiền một cân?", hsk:"1–3", th:"mua-sam",
  doan:[
    {ten:"买水果", tenVi:"Mua hoa quả",
     vai:{A:["售货员","Người bán hàng","nu"],B:["顾客","Khách hàng","nam"]},
     cau:[
      ["A","您好，您买什么？","Nín hǎo, nín mǎi shénme?","Chào anh, anh mua gì ạ?"],
      ["B","我买水果。苹果一斤多少钱？","Wǒ mǎi shuǐguǒ. Píngguǒ yì jīn duōshao qián?","Tôi mua hoa quả. Táo bao nhiêu tiền một cân?"],
      ["A","六块。","Liù kuài.","Sáu đồng."],
      ["B","六块？太贵了。便宜点儿吧。","Liù kuài? Tài guì le. Piányi diǎnr ba.","Sáu đồng ư? Đắt quá. Rẻ một chút đi."],
      ["A","你要多少？","Nǐ yào duōshao?","Anh lấy bao nhiêu?"],
      ["B","来五个吧。","Lái wǔ ge ba.","Cho năm quả đi."],
      ["A","还要别的吗？","Hái yào bié de ma?","Còn lấy gì khác không?"],
      ["B","橘子怎么卖？","Júzi zěnme mài?","Quýt bán thế nào?"],
      ["A","八块。","Bā kuài.","Tám đồng."],
      ["B","要两斤吧。一共多少钱？","Yào liǎng jīn ba. Yígòng duōshao qián?","Lấy hai cân vậy. Tất cả bao nhiêu tiền?"],
      ["A","一共二十一块三（毛）。你给二十一吧。","Yígòng èrshíyī kuài sān (máo). Nǐ gěi èrshíyī ba.","Tất cả 21 đồng 3 hào. Anh đưa 21 đồng thôi."],
      ["B","好。给你钱。","Hǎo. Gěi nǐ qián.","Được. Gửi anh tiền."],
      ["A","这是五十，找您二十九块。","Zhè shì wǔshí, zhǎo nín èrshíjiǔ kuài.","Đây là 50, trả lại anh 29 đồng."]
     ],
     hoi:[
      {q:"苹果一斤多少钱？",vi:"Táo bao nhiêu tiền một cân?",opts:["五块","六块","八块"],dap:1},
      {q:"他买几斤橘子？",vi:"Anh ấy mua mấy cân quýt?",opts:["一斤","两斤","五斤"],dap:1},
      {q:"售货员找他多少钱？",vi:"Người bán trả lại anh ấy bao nhiêu tiền?",opts:["二十一块","二十九块","五十块"],dap:1}
     ],
     viet:[1,3,7,9]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-9", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:9, ten:"我换人民币", tenVi:"Tôi đổi Nhân dân tệ", hsk:"1–3", th:"lam-thu-tuc",
  doan:[
    {ten:"去银行换钱", tenVi:"Đi ngân hàng đổi tiền",
     vai:{A:["营业员","Nhân viên ngân hàng","nu"],B:["麦克","Mike","nam"],C:["玛丽","Mary","nu"]},
     cau:[
      ["C","下午我去图书馆，你去不去？","Xiàwǔ wǒ qù túshūguǎn, nǐ qù bu qù?","Chiều mình đi thư viện, bạn có đi không?"],
      ["B","我不去。我要去银行换钱。","Wǒ bú qù. Wǒ yào qù yínháng huàn qián.","Mình không đi. Mình phải ra ngân hàng đổi tiền."],
      ["B","小姐，我换钱。","Xiǎojiě, wǒ huàn qián.","Cô ơi, tôi đổi tiền."],
      ["A","您换什么钱？","Nín huàn shénme qián?","Anh đổi tiền gì ạ?"],
      ["B","我换人民币。","Wǒ huàn rénmínbì.","Tôi đổi Nhân dân tệ."],
      ["A","换多少？","Huàn duōshao?","Đổi bao nhiêu ạ?"],
      ["B","二百美元。","Èrbǎi měiyuán.","Hai trăm đô la Mỹ."],
      ["A","请等一会儿。……先生，给您钱。请数数。","Qǐng děng yíhuìr. …… Xiānsheng, gěi nín qián. Qǐng shǔshu.","Xin đợi một lát. …… Thưa anh, gửi anh tiền. Anh đếm lại ạ."],
      ["B","对。谢谢！","Duì. Xièxie!","Đúng rồi. Cảm ơn!"],
      ["A","不客气！","Bú kèqi!","Không có gì ạ!"]
     ],
     hoi:[
      {q:"下午玛丽去哪儿？",vi:"Buổi chiều Mary đi đâu?",opts:["图书馆","银行","食堂"],dap:0},
      {q:"麦克去银行做什么？",vi:"Mike đến ngân hàng làm gì?",opts:["取钱","换钱","找玛丽"],dap:1},
      {q:"麦克换多少美元？",vi:"Mike đổi bao nhiêu đô la Mỹ?",opts:["一百","二百","五百"],dap:1}
     ],
     viet:[0,1,3,4]}
  ]
});

NN_BAI.push({
  id:"hanyu-jiaocheng/bai-10", sach:"hanyu-jiaocheng", sachTen:"汉语教程", bai:10, ten:"他住哪儿", tenVi:"Anh ấy sống ở đâu?", hsk:"1–3", th:"hoc-tap",
  doan:[
    {ten:"在办公室", tenVi:"Ở văn phòng",
     vai:{A:["老师","Giáo viên","nu"],B:["李昌浩","Lee Chang-ho","nam"]},
     cau:[
      ["B","请问，这是办公室吗？","Qǐngwèn, zhè shì bàngōngshì ma?","Cho em hỏi, đây là văn phòng phải không ạ?"],
      ["A","是。你找谁？","Shì. Nǐ zhǎo shéi?","Phải. Em tìm ai?"],
      ["B","王老师在吗？我是他的学生。","Wáng lǎoshī zài ma? Wǒ shì tā de xuésheng.","Thầy Vương có đây không ạ? Em là học trò của thầy."],
      ["A","他不在。他在家呢。","Tā bú zài. Tā zài jiā ne.","Thầy ấy không ở đây, thầy ở nhà."],
      ["B","他住哪儿？","Tā zhù nǎr?","Thầy ấy ở đâu ạ?"],
      ["A","他住18号楼1门601房间。","Tā zhù shíbā hào lóu yī mén liù líng yāo fángjiān.","Thầy ấy ở phòng 601, đơn nguyên 1, nhà số 18.","他住十八号楼一门六零幺房间。"],
      ["B","您知道他家的电话号码吗？","Nín zhīdào tā jiā de diànhuà hàomǎ ma?","Cô có biết số điện thoại nhà thầy ấy không ạ?"],
      ["A","知道，62931074。","Zhīdào, liù èr jiǔ sān yāo líng qī sì.","Biết, 62931074.","知道，六二九三，幺零七四。"],
      ["B","他的手机号码是多少？","Tā de shǒujī hàomǎ shì duōshao?","Số di động của thầy ấy là bao nhiêu ạ?"],
      ["A","不知道。","Bù zhīdào.","Không biết."],
      ["B","谢谢您。","Xièxie nín.","Em cảm ơn cô."],
      ["A","不客气。","Bú kèqi.","Đừng khách sáo."]
     ],
     hoi:[
      {q:"李昌浩找谁？",vi:"Lee Chang-ho tìm ai?",opts:["张老师","王老师","他的同学"],dap:1},
      {q:"王老师在哪儿？",vi:"Thầy Vương đang ở đâu?",opts:["在办公室","在家","在图书馆"],dap:1},
      {q:"老师不知道什么？",vi:"Cô giáo không biết điều gì?",opts:["王老师的手机号码","王老师家的电话号码","王老师住哪儿"],dap:0}
     ],
     viet:[0,2,6,8]}
  ]
});

/* ===== Hội thoại tình huống bài 6–15 (tự soạn 23/12/2026, chờ cô duyệt): mỗi tình huống thêm một bài =====
   Luôn 2 vai khác giới để sau này đổi được sang giọng Gemini. */
NN_BAI.push({
  id:"nn/chao-hoi-2", sach:"nn", sachTen:"Hội thoại", bai:6, ten:"周末过得怎么样？", tenVi:"Cuối tuần thế nào?", hsk:"1–3", th:"chao-hoi",
  doan:[{
    ten:"上课前", tenVi:"Trước giờ học",
    vai:{A:["王老师","Cô Vương","nu"],B:["阿明","Minh","nam"]},
    cau:[
      ["A","阿明，早上好！","Ā Míng, zǎoshang hǎo!","Minh ơi, chào buổi sáng!"],
      ["B","王老师，您早！","Wáng lǎoshī, nín zǎo!","Em chào cô Vương ạ!"],
      ["A","周末过得怎么样？","Zhōumò guò de zěnmeyàng?","Cuối tuần của em thế nào?"],
      ["B","过得很开心。我和朋友去爬山了。","Guò de hěn kāixīn. Wǒ hé péngyou qù pá shān le.","Vui lắm ạ. Em đi leo núi với bạn."],
      ["A","是吗？累不累？","Shì ma? Lèi bu lèi?","Thế à? Có mệt không?"],
      ["B","有点儿累，但是山上很漂亮。","Yǒudiǎnr lèi, dànshì shān shang hěn piàoliang.","Hơi mệt ạ, nhưng trên núi đẹp lắm."],
      ["A","你的汉语说得越来越好了！","Nǐ de Hànyǔ shuō de yuè lái yuè hǎo le!","Em nói tiếng Trung ngày càng giỏi đấy!"],
      ["B","哪里哪里，我还要多练习。","Nǎlǐ nǎlǐ, wǒ hái yào duō liànxí.","Đâu có ạ, em còn phải luyện nhiều."],
      ["A","快上课了，我们进去吧。","Kuài shàng kè le, wǒmen jìnqu ba.","Sắp vào học rồi, mình vào thôi."],
      ["B","好的，老师您先请。","Hǎo de, lǎoshī nín xiān qǐng.","Vâng, mời cô vào trước ạ."]
    ],
    hoi:[
      {q:"阿明周末做什么了？",vi:"Cuối tuần Minh làm gì?",opts:["去爬山了","在家休息了","去看电影了"],dap:0},
      {q:"阿明觉得山上怎么样？",vi:"Minh thấy trên núi thế nào?",opts:["人太多","很漂亮","太冷了"],dap:1},
      {q:"老师说阿明的汉语怎么样？",vi:"Cô nói tiếng Trung của Minh thế nào?",opts:["越来越好了","不太好","要多写汉字"],dap:0}
    ],
    viet:[2,3,5,8]
  }]
});

NN_BAI.push({
  id:"nn/lam-quen-2", sach:"nn", sachTen:"Hội thoại", bai:7, ten:"你平时喜欢做什么？", tenVi:"Bình thường bạn thích làm gì?", hsk:"1–4", th:"lam-quen",
  doan:[{
    ten:"在汉语角", tenVi:"Ở góc tiếng Trung",
    vai:{A:["小雨","Tiểu Vũ","nu"],B:["阿南","Nam","nam"]},
    cau:[
      ["A","你好，这儿有人吗？","Nǐ hǎo, zhèr yǒu rén ma?","Chào bạn, chỗ này có ai ngồi chưa?"],
      ["B","没有，请坐。你常来汉语角吗？","Méiyǒu, qǐng zuò. Nǐ cháng lái Hànyǔjiǎo ma?","Chưa, mời bạn ngồi. Bạn hay đến góc tiếng Trung không?"],
      ["A","我第一次来。我叫小雨。","Wǒ dì yī cì lái. Wǒ jiào Xiǎoyǔ.","Mình đến lần đầu. Mình tên là Tiểu Vũ."],
      ["B","我叫阿南，是越南留学生。认识你很高兴。","Wǒ jiào Ā Nán, shì Yuènán liúxuéshēng. Rènshi nǐ hěn gāoxìng.","Mình tên là Nam, du học sinh Việt Nam. Rất vui được quen bạn."],
      ["A","你平时喜欢做什么？","Nǐ píngshí xǐhuan zuò shénme?","Bình thường bạn thích làm gì?"],
      ["B","我喜欢打篮球，也喜欢听中文歌。你呢？","Wǒ xǐhuan dǎ lánqiú, yě xǐhuan tīng Zhōngwén gē. Nǐ ne?","Mình thích chơi bóng rổ, cũng thích nghe nhạc Trung. Còn bạn?"],
      ["A","我喜欢唱歌。有时间我们一起去唱歌吧！","Wǒ xǐhuan chàng gē. Yǒu shíjiān wǒmen yìqǐ qù chàng gē ba!","Mình thích hát. Có thời gian tụi mình cùng đi hát nhé!"],
      ["B","好啊！我们加个微信吧。","Hǎo a! Wǒmen jiā ge Wēixìn ba.","Được đó! Tụi mình kết bạn WeChat đi."],
      ["A","好，我扫你。","Hǎo, wǒ sǎo nǐ.","Ừ, mình quét mã của bạn nhé."],
      ["B","加好了，以后常联系！","Jiāhǎo le, yǐhòu cháng liánxì!","Kết bạn xong rồi, sau này liên lạc thường xuyên nhé!"]
    ],
    hoi:[
      {q:"小雨是第几次来汉语角？",vi:"Tiểu Vũ đến góc tiếng Trung lần thứ mấy?",opts:["第一次","第二次","她常来"],dap:0},
      {q:"阿南喜欢做什么？",vi:"Nam thích làm gì?",opts:["唱歌和跳舞","打篮球和听歌","看电影和听歌"],dap:1},
      {q:"他们以后怎么联系？",vi:"Sau này họ liên lạc bằng cách nào?",opts:["打电话","写信","用微信"],dap:2}
    ],
    viet:[1,4,6,9]
  }]
});

NN_BAI.push({
  id:"nn/mua-sam-2", sach:"nn", sachTen:"Hội thoại", bai:8, ten:"可以试一试吗？", tenVi:"Có thể thử không?", hsk:"1–4", th:"mua-sam",
  doan:[{
    ten:"买运动鞋", tenVi:"Mua giày thể thao",
    vai:{A:["售货员","Người bán hàng","nu"],B:["阿明","Minh","nam"]},
    cau:[
      ["A","您好！您想买点儿什么？","Nín hǎo! Nín xiǎng mǎi diǎnr shénme?","Chào anh! Anh muốn mua gì ạ?"],
      ["B","我想买一双运动鞋。","Wǒ xiǎng mǎi yì shuāng yùndòngxié.","Tôi muốn mua một đôi giày thể thao."],
      ["A","这双怎么样？今年很流行。","Zhè shuāng zěnmeyàng? Jīnnián hěn liúxíng.","Đôi này thế nào ạ? Năm nay rất thịnh hành."],
      ["B","不错，可以试一试吗？","Búcuò, kěyǐ shì yi shì ma?","Được đấy, tôi thử được không?"],
      ["A","当然可以。您穿多大号的？","Dāngrán kěyǐ. Nín chuān duō dà hào de?","Được chứ ạ. Anh đi cỡ bao nhiêu?"],
      ["B","四十二号。……这双有点儿小。","Sìshí'èr hào. …… Zhè shuāng yǒudiǎnr xiǎo.","Cỡ 42. …… Đôi này hơi chật."],
      ["A","您试试这双，大一号。","Nín shìshi zhè shuāng, dà yí hào.","Anh thử đôi này, lớn hơn một cỡ."],
      ["B","这双很合适。能便宜点儿吗？","Zhè shuāng hěn héshì. Néng piányi diǎnr ma?","Đôi này rất vừa. Bớt chút được không?"],
      ["A","今天打八折，两百四十块。","Jīntiān dǎ bā zhé, liǎngbǎi sìshí kuài.","Hôm nay giảm 20%, còn 240 tệ ạ."],
      ["B","好，我买这双。可以用手机付钱吗？","Hǎo, wǒ mǎi zhè shuāng. Kěyǐ yòng shǒujī fù qián ma?","Được, tôi lấy đôi này. Trả tiền bằng điện thoại được không?"],
      ["A","可以，请扫这儿。","Kěyǐ, qǐng sǎo zhèr.","Được ạ, mời anh quét ở đây."]
    ],
    hoi:[
      {q:"四十二号的鞋怎么样？",vi:"Đôi giày cỡ 42 thế nào?",opts:["有点儿大","有点儿小","很合适"],dap:1},
      {q:"今天打几折？",vi:"Hôm nay giảm còn mấy phần?",opts:["打七折","打八折","打九折"],dap:1},
      {q:"阿明怎么付钱？",vi:"Minh trả tiền bằng cách nào?",opts:["用手机","用银行卡","用现金"],dap:0}
    ],
    viet:[1,3,7,9]
  }]
});

NN_BAI.push({
  id:"nn/an-uong-2", sach:"nn", sachTen:"Hội thoại", bai:9, ten:"要冰的还是热的？", tenVi:"Uống lạnh hay nóng?", hsk:"1–4", th:"an-uong",
  doan:[{
    ten:"买奶茶", tenVi:"Mua trà sữa",
    vai:{A:["店员","Nhân viên quán","nu"],B:["阿南","Nam","nam"]},
    cau:[
      ["A","你好，喝点儿什么？","Nǐ hǎo, hē diǎnr shénme?","Chào anh, anh uống gì ạ?"],
      ["B","我要一杯珍珠奶茶。","Wǒ yào yì bēi zhēnzhū nǎichá.","Cho tôi một ly trà sữa trân châu."],
      ["A","大杯还是中杯？","Dà bēi háishi zhōng bēi?","Ly lớn hay ly vừa ạ?"],
      ["B","中杯。","Zhōng bēi.","Ly vừa."],
      ["A","要冰的还是热的？","Yào bīng de háishi rè de?","Anh uống lạnh hay nóng?"],
      ["B","冰的，少放点儿冰。","Bīng de, shǎo fàng diǎnr bīng.","Lạnh, cho ít đá thôi."],
      ["A","要几分糖？","Yào jǐ fēn táng?","Anh muốn bao nhiêu đường?"],
      ["B","半糖吧。一共多少钱？","Bàn táng ba. Yígòng duōshao qián?","Nửa đường đi. Tất cả bao nhiêu tiền?"],
      ["A","十五块。在这儿喝还是带走？","Shíwǔ kuài. Zài zhèr hē háishi dàizǒu?","15 tệ. Anh uống tại đây hay mang đi?"],
      ["B","带走，谢谢。","Dàizǒu, xièxie.","Mang đi, cảm ơn."],
      ["A","好的，请等一下。","Hǎo de, qǐng děng yíxià.","Vâng, anh đợi một chút ạ."]
    ],
    hoi:[
      {q:"阿南要大杯还是中杯？",vi:"Nam lấy ly lớn hay ly vừa?",opts:["大杯","中杯","小杯"],dap:1},
      {q:"阿南的奶茶要多少糖？",vi:"Trà sữa của Nam bao nhiêu đường?",opts:["不要糖","半糖","多放糖"],dap:1},
      {q:"阿南在哪儿喝？",vi:"Nam uống ở đâu?",opts:["在店里喝","带走","还不知道"],dap:1}
    ],
    viet:[1,4,7,8]
  }]
});

NN_BAI.push({
  id:"nn/di-lai-2", sach:"nn", sachTen:"Hội thoại", bai:10, ten:"火车站怎么走？", tenVi:"Ga tàu đi thế nào?", hsk:"1–4", th:"di-lai",
  doan:[{
    ten:"问路", tenVi:"Hỏi đường",
    vai:{A:["路人","Người qua đường","nu"],B:["阿明","Minh","nam"]},
    cau:[
      ["B","请问，去火车站怎么走？","Qǐngwèn, qù huǒchēzhàn zěnme zǒu?","Cho tôi hỏi, đến ga tàu đi thế nào ạ?"],
      ["A","你可以坐地铁去，又快又方便。","Nǐ kěyǐ zuò dìtiě qù, yòu kuài yòu fāngbiàn.","Bạn đi tàu điện ngầm được, vừa nhanh vừa tiện."],
      ["B","地铁站离这儿远吗？","Dìtiězhàn lí zhèr yuǎn ma?","Ga tàu điện ngầm có xa đây không ạ?"],
      ["A","不远，走路五分钟就到了。","Bù yuǎn, zǒu lù wǔ fēnzhōng jiù dào le.","Không xa, đi bộ năm phút là tới."],
      ["B","往哪边走？","Wǎng nǎbiān zǒu?","Đi về hướng nào ạ?"],
      ["A","一直往前走，到红绿灯那儿往右拐。","Yìzhí wǎng qián zǒu, dào hónglǜdēng nàr wǎng yòu guǎi.","Đi thẳng, tới đèn giao thông thì rẽ phải."],
      ["B","坐几号线？","Zuò jǐ hào xiàn?","Đi tuyến số mấy ạ?"],
      ["A","坐二号线，三站就到了，不用换车。","Zuò èr hào xiàn, sān zhàn jiù dào le, búyòng huàn chē.","Đi tuyến số 2, ba trạm là tới, không cần chuyển tàu."],
      ["B","太谢谢您了！","Tài xièxie nín le!","Cảm ơn chị nhiều lắm!"],
      ["A","不客气。","Bú kèqi.","Không có gì."]
    ],
    hoi:[
      {q:"阿明要去哪儿？",vi:"Minh muốn đi đâu?",opts:["飞机场","火车站","电影院"],dap:1},
      {q:"到红绿灯那儿怎么走？",vi:"Tới đèn giao thông thì đi thế nào?",opts:["往左拐","往右拐","一直走"],dap:1},
      {q:"坐地铁要坐几站？",vi:"Đi tàu điện ngầm mấy trạm?",opts:["两站","三站","五站"],dap:1}
    ],
    viet:[0,2,3,5]
  }]
});

NN_BAI.push({
  id:"nn/lam-thu-tuc-2", sach:"nn", sachTen:"Hội thoại", bai:11, ten:"我想办一张银行卡", tenVi:"Tôi muốn làm một thẻ ngân hàng", hsk:"1–4", th:"lam-thu-tuc",
  doan:[{
    ten:"在银行", tenVi:"Ở ngân hàng",
    vai:{A:["银行职员","Nhân viên ngân hàng","nu"],B:["阿南","Nam","nam"]},
    cau:[
      ["A","您好，请问您要办什么？","Nín hǎo, qǐngwèn nín yào bàn shénme?","Chào anh, anh cần làm thủ tục gì ạ?"],
      ["B","我想办一张银行卡。","Wǒ xiǎng bàn yì zhāng yínhángkǎ.","Tôi muốn làm một thẻ ngân hàng."],
      ["A","请给我看一下您的护照。","Qǐng gěi wǒ kàn yíxià nín de hùzhào.","Anh cho tôi xem hộ chiếu ạ."],
      ["B","给您。还需要别的吗？","Gěi nín. Hái xūyào bié de ma?","Đây ạ. Còn cần gì khác không?"],
      ["A","请填一下这张表，写上名字和手机号码。","Qǐng tián yíxià zhè zhāng biǎo, xiěshang míngzi hé shǒujī hàomǎ.","Anh điền tờ này, ghi tên và số di động ạ."],
      ["B","填好了，您看对不对？","Tiánhǎo le, nín kàn duì bu duì?","Tôi điền xong rồi, chị xem đúng không?"],
      ["A","没问题。请等几分钟。","Méi wèntí. Qǐng děng jǐ fēnzhōng.","Được rồi ạ. Anh đợi vài phút."],
      ["B","今天就能拿到卡吗？","Jīntiān jiù néng nádào kǎ ma?","Hôm nay lấy được thẻ luôn không?"],
      ["A","能。这是您的卡和护照，请拿好。","Néng. Zhè shì nín de kǎ hé hùzhào, qǐng náhǎo.","Được ạ. Đây là thẻ và hộ chiếu của anh, anh cầm cẩn thận."],
      ["B","谢谢您！","Xièxie nín!","Cảm ơn chị!"]
    ],
    hoi:[
      {q:"阿南来银行做什么？",vi:"Nam đến ngân hàng làm gì?",opts:["换钱","办银行卡","取钱"],dap:1},
      {q:"阿南要给职员看什么？",vi:"Nam phải cho nhân viên xem gì?",opts:["护照","学生证","手机"],dap:0},
      {q:"阿南什么时候能拿到卡？",vi:"Khi nào Nam lấy được thẻ?",opts:["今天","明天","下个星期"],dap:0}
    ],
    viet:[1,2,3,7]
  }]
});

NN_BAI.push({
  id:"nn/vui-choi-2", sach:"nn", sachTen:"Hội thoại", bai:12, ten:"不见不散！", tenVi:"Không gặp không về!", hsk:"1–3", th:"vui-choi",
  doan:[{
    ten:"打电话约朋友看电影", tenVi:"Gọi điện hẹn bạn xem phim",
    vai:{A:["小雨","Tiểu Vũ","nu"],B:["阿南","Nam","nam"]},
    cau:[
      ["A","喂，阿南，你星期六有空儿吗？","Wéi, Ā Nán, nǐ Xīngqīliù yǒu kòngr ma?","A lô, Nam à, thứ Bảy bạn rảnh không?"],
      ["B","上午有课，下午有空儿。怎么了？","Shàngwǔ yǒu kè, xiàwǔ yǒu kòngr. Zěnme le?","Sáng có tiết học, chiều rảnh. Có gì thế?"],
      ["A","有个新电影很有意思，我们一起去看吧。","Yǒu ge xīn diànyǐng hěn yǒu yìsi, wǒmen yìqǐ qù kàn ba.","Có phim mới hay lắm, tụi mình đi xem đi."],
      ["B","太好了！几点的？","Tài hǎo le! Jǐ diǎn de?","Hay quá! Suất mấy giờ?"],
      ["A","下午三点半的。","Xiàwǔ sān diǎn bàn de.","Suất ba rưỡi chiều."],
      ["B","我们在哪儿见面？","Wǒmen zài nǎr jiàn miàn?","Tụi mình gặp nhau ở đâu?"],
      ["A","三点在电影院门口见，怎么样？","Sān diǎn zài diànyǐngyuàn ménkǒu jiàn, zěnmeyàng?","Ba giờ gặp ở cửa rạp phim, được không?"],
      ["B","没问题。看完电影，我请你吃晚饭。","Méi wèntí. Kànwán diànyǐng, wǒ qǐng nǐ chī wǎnfàn.","Không thành vấn đề. Xem phim xong mình mời bạn ăn tối."],
      ["A","好，不见不散！","Hǎo, bú jiàn bú sàn!","Được, không gặp không về nhé!"],
      ["B","不见不散！","Bú jiàn bú sàn!","Không gặp không về!"]
    ],
    hoi:[
      {q:"阿南星期六什么时候有空儿？",vi:"Thứ Bảy Nam rảnh lúc nào?",opts:["上午","下午","晚上"],dap:1},
      {q:"他们几点见面？",vi:"Họ gặp nhau lúc mấy giờ?",opts:["三点","三点半","四点"],dap:0},
      {q:"看完电影他们做什么？",vi:"Xem phim xong họ làm gì?",opts:["去喝茶","吃晚饭","去唱歌"],dap:1}
    ],
    viet:[0,2,5,6]
  }]
});

NN_BAI.push({
  id:"nn/don-tiep-2", sach:"nn", sachTen:"Hội thoại", bai:13, ten:"欢迎来我家", tenVi:"Mời đến nhà mình chơi", hsk:"1–4", th:"don-tiep",
  doan:[{
    ten:"去朋友家做客", tenVi:"Đến chơi nhà bạn",
    vai:{A:["小雨","Tiểu Vũ","nu"],B:["阿南","Nam","nam"]},
    cau:[
      ["A","阿南，欢迎欢迎！快请进！","Ā Nán, huānyíng huānyíng! Kuài qǐng jìn!","Nam ơi, mời vào mời vào!"],
      ["B","你好！这是送给你的礼物。","Nǐ hǎo! Zhè shì sònggěi nǐ de lǐwù.","Chào bạn! Đây là quà tặng bạn."],
      ["A","你太客气了！这是什么？","Nǐ tài kèqi le! Zhè shì shénme?","Bạn khách sáo quá! Gì thế này?"],
      ["B","是越南咖啡，希望你喜欢。","Shì Yuènán kāfēi, xīwàng nǐ xǐhuan.","Cà phê Việt Nam đó, mong là bạn thích."],
      ["A","谢谢！请坐，喝茶还是喝水？","Xièxie! Qǐng zuò, hē chá háishi hē shuǐ?","Cảm ơn bạn! Ngồi đi, uống trà hay uống nước?"],
      ["B","喝茶吧。你家真漂亮！","Hē chá ba. Nǐ jiā zhēn piàoliang!","Trà đi. Nhà bạn đẹp thật!"],
      ["A","哪里哪里。今天我们包饺子吃。","Nǎlǐ nǎlǐ. Jīntiān wǒmen bāo jiǎozi chī.","Đâu có. Hôm nay tụi mình gói sủi cảo ăn nhé."],
      ["B","太好了！我不会包，你教我吧。","Tài hǎo le! Wǒ bú huì bāo, nǐ jiāo wǒ ba.","Hay quá! Mình không biết gói, bạn dạy mình nhé."],
      ["A","没问题，很容易。","Méi wèntí, hěn róngyì.","Được chứ, dễ lắm."]
    ],
    hoi:[
      {q:"阿南送给小雨什么？",vi:"Nam tặng Tiểu Vũ cái gì?",opts:["越南咖啡","中国茶","水果"],dap:0},
      {q:"阿南想喝什么？",vi:"Nam muốn uống gì?",opts:["水","茶","咖啡"],dap:1},
      {q:"阿南会包饺子吗？",vi:"Nam có biết gói sủi cảo không?",opts:["会","不会","会一点儿"],dap:1}
    ],
    viet:[1,3,4,7]
  }]
});

NN_BAI.push({
  id:"nn/hoc-tap-2", sach:"nn", sachTen:"Hội thoại", bai:14, ten:"我想请个假", tenVi:"Em muốn xin nghỉ học", hsk:"1–4", th:"hoc-tap",
  doan:[{
    ten:"跟老师请假", tenVi:"Xin phép cô nghỉ học",
    vai:{A:["王老师","Cô Vương","nu"],B:["阿明","Minh","nam"]},
    cau:[
      ["B","王老师，我想跟您请个假。","Wáng lǎoshī, wǒ xiǎng gēn nín qǐng ge jià.","Cô Vương ơi, em muốn xin phép nghỉ ạ."],
      ["A","怎么了？不舒服吗？","Zěnme le? Bù shūfu ma?","Sao thế? Em không khoẻ à?"],
      ["B","不是，明天我要去机场接妈妈，不能来上课。","Bú shì, míngtiān wǒ yào qù jīchǎng jiē māma, bù néng lái shàng kè.","Không ạ, mai em phải ra sân bay đón mẹ nên không đi học được."],
      ["A","好的，没问题。","Hǎo de, méi wèntí.","Được, không sao."],
      ["B","老师，明天的作业是什么？","Lǎoshī, míngtiān de zuòyè shì shénme?","Cô ơi, bài tập ngày mai là gì ạ?"],
      ["A","写第八课的生词，每个写五遍。","Xiě dì bā kè de shēngcí, měi ge xiě wǔ biàn.","Viết từ mới Bài 8, mỗi từ viết năm lần."],
      ["B","什么时候给您？","Shénme shíhou gěi nín?","Khi nào em nộp cho cô ạ?"],
      ["A","后天上课的时候给我。","Hòutiān shàng kè de shíhou gěi wǒ.","Ngày kia đi học thì nộp cho cô."],
      ["B","好的，谢谢老师！","Hǎo de, xièxie lǎoshī!","Vâng, em cảm ơn cô!"],
      ["A","不客气。有问题可以给我发微信。","Bú kèqi. Yǒu wèntí kěyǐ gěi wǒ fā Wēixìn.","Không có gì. Có gì thắc mắc thì nhắn WeChat cho cô."]
    ],
    hoi:[
      {q:"阿明明天为什么不能来上课？",vi:"Vì sao mai Minh không đi học được?",opts:["他不舒服","他要去接妈妈","他要回国"],dap:1},
      {q:"每个生词要写几遍？",vi:"Mỗi từ mới phải viết mấy lần?",opts:["三遍","五遍","八遍"],dap:1},
      {q:"阿明什么时候给老师作业？",vi:"Khi nào Minh nộp bài tập cho cô?",opts:["今天","明天","后天"],dap:2}
    ],
    viet:[0,4,5,7]
  }]
});

NN_BAI.push({
  id:"nn/kham-benh-2", sach:"nn", sachTen:"Hội thoại", bai:15, ten:"我想买点儿感冒药", tenVi:"Tôi muốn mua thuốc cảm", hsk:"1–4", th:"kham-benh",
  doan:[{
    ten:"在药店", tenVi:"Ở hiệu thuốc",
    vai:{A:["药店店员","Nhân viên hiệu thuốc","nu"],B:["阿明","Minh","nam"]},
    cau:[
      ["B","你好，我想买点儿感冒药。","Nǐ hǎo, wǒ xiǎng mǎi diǎnr gǎnmào yào.","Chào chị, tôi muốn mua ít thuốc cảm."],
      ["A","您哪儿不舒服？","Nín nǎr bù shūfu?","Anh khó chịu ở đâu ạ?"],
      ["B","我咳嗽，嗓子也很疼。","Wǒ késou, sǎngzi yě hěn téng.","Tôi bị ho, họng cũng rất đau."],
      ["A","发烧吗？","Fāshāo ma?","Anh có sốt không?"],
      ["B","不发烧。","Bù fāshāo.","Không sốt."],
      ["A","几天了？","Jǐ tiān le?","Mấy ngày rồi ạ?"],
      ["B","两天了。","Liǎng tiān le.","Hai ngày rồi."],
      ["A","您吃这个药吧，一天三次，饭后吃。","Nín chī zhège yào ba, yì tiān sān cì, fàn hòu chī.","Anh uống thuốc này đi, ngày ba lần, uống sau bữa ăn."],
      ["B","好的。还要注意什么？","Hǎo de. Hái yào zhùyì shénme?","Vâng. Còn phải chú ý gì nữa không?"],
      ["A","别吃辣的，多喝水，多休息。","Bié chī là de, duō hē shuǐ, duō xiūxi.","Đừng ăn cay, uống nhiều nước, nghỉ ngơi nhiều."],
      ["B","明白了，谢谢！","Míngbai le, xièxie!","Tôi hiểu rồi, cảm ơn chị!"]
    ],
    hoi:[
      {q:"阿明哪儿不舒服？",vi:"Minh khó chịu ở đâu?",opts:["咳嗽，嗓子疼","头疼，发烧","肚子疼"],dap:0},
      {q:"他不舒服几天了？",vi:"Minh khó chịu mấy ngày rồi?",opts:["一天","两天","三天"],dap:1},
      {q:"这个药什么时候吃？",vi:"Thuốc này uống khi nào?",opts:["饭前","饭后","睡觉前"],dap:1}
    ],
    viet:[0,2,7,9]
  }]
});
