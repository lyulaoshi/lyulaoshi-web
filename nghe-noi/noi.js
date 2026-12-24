// 听说盒 — bước 5 "Nói tự do": câu hỏi về chính học viên, theo từng đoạn hội thoại (soạn 23/12/2026, chờ cô duyệt).
// Khoá = id bài + "/" + số đoạn. Mỗi câu: [câu hỏi, pinyin, nghĩa, mẫu câu gợi ý, pinyin mẫu câu]. Phần sau dấu = phải là JSON đúng chuẩn (tools/gen_audio_nn.py đọc file này).
window.NN_NOI={
"hanyu-jiaocheng/bai-2/1":[
["你忙吗？","Nǐ máng ma?","Bạn có bận không?","我很忙。/ 我不太忙。","Wǒ hěn máng. / Wǒ bú tài máng."],
["汉语难吗？","Hànyǔ nán ma?","Tiếng Hán có khó không?","汉语很难。/ 汉语不太难。","Hànyǔ hěn nán. / Hànyǔ bú tài nán."],
["你爸爸妈妈忙吗？","Nǐ bàba māma máng ma?","Bố mẹ bạn có bận không?","我爸爸……，我妈妈……。","Wǒ bàba ……, wǒ māma ……."]],
"hanyu-jiaocheng/bai-3/1":[
["你学汉语吗？","Nǐ xué Hànyǔ ma?","Bạn học tiếng Hán phải không?","对，我学汉语。","Duì, wǒ xué Hànyǔ."],
["你学英语吗？","Nǐ xué Yīngyǔ ma?","Bạn có học tiếng Anh không?","我学英语。/ 我不学英语。","Wǒ xué Yīngyǔ. / Wǒ bù xué Yīngyǔ."],
["你去北京吗？","Nǐ qù Běijīng ma?","Bạn có đi Bắc Kinh không?","我去北京。/ 我不去北京，我去……。","Wǒ qù Běijīng. / Wǒ bú qù Běijīng, wǒ qù ……."]],
"hanyu-jiaocheng/bai-3/2":[
["今天你去银行吗？","Jīntiān nǐ qù yínháng ma?","Hôm nay bạn có đi ngân hàng không?","我去银行取钱。/ 我不去银行。","Wǒ qù yínháng qǔ qián. / Wǒ bú qù yínháng."],
["你去邮局寄信吗？","Nǐ qù yóujú jì xìn ma?","Bạn có đi bưu điện gửi thư không?","去。/ 不去，我去……。","Qù. / Bú qù, wǒ qù ……."],
["明天你学汉语吗？","Míngtiān nǐ xué Hànyǔ ma?","Ngày mai bạn có học tiếng Hán không?","明天我……。","Míngtiān wǒ ……."]],
"hanyu-jiaocheng/bai-4/1":[
["今天星期几？","Jīntiān xīngqī jǐ?","Hôm nay thứ mấy?","今天星期……。","Jīntiān xīngqī ……."],
["今天你去哪儿？","Jīntiān nǐ qù nǎr?","Hôm nay bạn đi đâu?","今天我去……。","Jīntiān wǒ qù ……."],
["星期天你去不去学校？","Xīngqītiān nǐ qù bu qù xuéxiào?","Chủ nhật bạn có đến trường không?","星期天我去 / 不去学校。","Xīngqītiān wǒ qù / bú qù xuéxiào."]],
"hanyu-jiaocheng/bai-5/1":[
["你身体好吗？","Nǐ shēntǐ hǎo ma?","Bạn có khoẻ không?","我身体很好，谢谢！","Wǒ shēntǐ hěn hǎo, xièxie!"],
["你爸爸工作忙吗？","Nǐ bàba gōngzuò máng ma?","Công việc của bố bạn có bận không?","我爸爸工作……。","Wǒ bàba gōngzuò ……."],
["老师来你家，你说什么？","Lǎoshī lái nǐ jiā, nǐ shuō shénme?","Thầy cô đến nhà, bạn nói gì?","老师，您好！请……！请……！","Lǎoshī, nín hǎo! Qǐng ……! Qǐng ……!"]],
"hanyu-jiaocheng/bai-6/1":[
["你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?","我姓……，我叫……。","Wǒ xìng ……, wǒ jiào ……."],
["你是哪国人？","Nǐ shì nǎ guó rén?","Bạn là người nước nào?","我是……人。","Wǒ shì …… rén."],
["汉语的发音难吗？汉字呢？","Hànyǔ de fāyīn nán ma? Hànzì ne?","Phát âm tiếng Hán có khó không? Còn chữ Hán?","发音……，汉字……。","Fāyīn ……, Hànzì ……."]],
"hanyu-jiaocheng/bai-6/2":[
["这是什么？","Zhè shì shénme?","Đây là cái gì? (cầm một đồ vật bên cạnh lên)","这是……。","Zhè shì ……."],
["这是谁的？","Zhè shì shéi de?","Cái này của ai?","这是我的 / 我朋友的……。","Zhè shì wǒ de / wǒ péngyou de ……."],
["你有什么书？","Nǐ yǒu shénme shū?","Bạn có sách gì?","我有……书。","Wǒ yǒu …… shū."]],
"hanyu-jiaocheng/bai-7/1":[
["中午你去哪儿吃饭？","Zhōngwǔ nǐ qù nǎr chī fàn?","Buổi trưa bạn đi đâu ăn cơm?","中午我去……吃饭。","Zhōngwǔ wǒ qù …… chī fàn."],
["你吃什么？喝什么？","Nǐ chī shénme? Hē shénme?","Bạn ăn gì? Uống gì?","我吃……，喝……。","Wǒ chī ……, hē ……."],
["你吃不吃饺子？","Nǐ chī bu chī jiǎozi?","Bạn có ăn sủi cảo không?","我吃 / 不吃饺子，我吃……。","Wǒ chī / bù chī jiǎozi, wǒ chī ……."]],
"hanyu-jiaocheng/bai-8/1":[
["你常买什么水果？","Nǐ cháng mǎi shénme shuǐguǒ?","Bạn hay mua hoa quả gì?","我常买……。","Wǒ cháng mǎi ……."],
["在越南，苹果一斤多少钱？","Zài Yuènán, píngguǒ yì jīn duōshao qián?","Ở Việt Nam, táo bao nhiêu tiền một cân?","苹果一斤……，很贵 / 很便宜。","Píngguǒ yì jīn ……, hěn guì / hěn piányi."],
["东西太贵了，你怎么说？","Dōngxi tài guì le, nǐ zěnme shuō?","Đồ đắt quá, bạn nói thế nào?","太贵了，便宜点儿吧，……行吗？","Tài guì le, piányi diǎnr ba, …… xíng ma?"]],
"hanyu-jiaocheng/bai-9/1":[
["下午你去哪儿？","Xiàwǔ nǐ qù nǎr?","Buổi chiều bạn đi đâu?","下午我去……。","Xiàwǔ wǒ qù ……."],
["你去银行做什么？","Nǐ qù yínháng zuò shénme?","Bạn đến ngân hàng làm gì?","我去银行换钱 / 取钱。","Wǒ qù yínháng huàn qián / qǔ qián."],
["你想换多少人民币？","Nǐ xiǎng huàn duōshao rénmínbì?","Bạn muốn đổi bao nhiêu Nhân dân tệ?","我想换……人民币。","Wǒ xiǎng huàn …… rénmínbì."]],
"hanyu-jiaocheng/bai-10/1":[
["你家在哪儿？","Nǐ jiā zài nǎr?","Nhà bạn ở đâu? (chỉ cần nói thành phố)","我家在……。","Wǒ jiā zài ……."],
["现在你在家吗？","Xiànzài nǐ zài jiā ma?","Bây giờ bạn có ở nhà không?","我在家。/ 我不在家，我在……。","Wǒ zài jiā. / Wǒ bú zài jiā, wǒ zài ……."],
["你知道老师的电话号码吗？","Nǐ zhīdào lǎoshī de diànhuà hàomǎ ma?","Bạn có biết số điện thoại của thầy cô không?","我知道。/ 我不知道。","Wǒ zhīdào. / Wǒ bù zhīdào."]],
"301/bai-11/1":[
["你喜欢吃什么水果？","Nǐ xǐhuan chī shénme shuǐguǒ?","Bạn thích ăn hoa quả gì?","我喜欢吃……和……。","Wǒ xǐhuan chī …… hé ……."],
["你常在哪儿买水果？","Nǐ cháng zài nǎr mǎi shuǐguǒ?","Bạn hay mua hoa quả ở đâu?","我常在……买水果。","Wǒ cháng zài …… mǎi shuǐguǒ."],
["那儿的苹果多少钱一斤？","Nàr de píngguǒ duōshao qián yì jīn?","Táo ở đó bao nhiêu tiền một cân?","那儿的苹果……一斤。","Nàr de píngguǒ …… yì jīn."]],
"301/bai-11/2":[
["在越南，什么水果很便宜？","Zài Yuènán, shénme shuǐguǒ hěn piányi?","Ở Việt Nam, hoa quả gì rẻ?","在越南，……很便宜。","Zài Yuènán, …… hěn piányi."],
["买水果的时候，你尝不尝？","Mǎi shuǐguǒ de shíhou, nǐ cháng bu cháng?","Khi mua hoa quả, bạn có nếm thử không?","我先尝尝，好吃再买。","Wǒ xiān chángchang, hǎochī zài mǎi."],
["今天你要买什么？","Jīntiān nǐ yào mǎi shénme?","Hôm nay bạn cần mua gì?","今天我要买……，不买别的。","Jīntiān wǒ yào mǎi ……, bù mǎi biéde."]],
"301/bai-12/1":[
["今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?","Thời tiết hôm nay thế nào?","今天很……，不……。","Jīntiān hěn ……, bù ……."],
["你最近想买什么？","Nǐ zuìjìn xiǎng mǎi shénme?","Dạo này bạn muốn mua gì?","我想买一件 / 一个……。","Wǒ xiǎng mǎi yí jiàn / yí ge ……."],
["你什么时候去买东西？为什么？","Nǐ shénme shíhou qù mǎi dōngxi? Wèi shénme?","Bạn đi mua đồ lúc nào? Vì sao?","我……去，因为……人不多。","Wǒ …… qù, yīnwèi …… rén bù duō."]],
"301/bai-12/2":[
["你喜欢什么颜色的衣服？","Nǐ xǐhuan shénme yánsè de yīfu?","Bạn thích quần áo màu gì?","我喜欢……色的衣服。","Wǒ xǐhuan …… sè de yīfu."],
["买衣服的时候，你试不试？","Mǎi yīfu de shíhou, nǐ shì bu shì?","Khi mua quần áo bạn có thử không?","我试。太大、太短的不买。","Wǒ shì. Tài dà, tài duǎn de bù mǎi."],
["你今天穿的衣服是在哪儿买的？","Nǐ jīntiān chuān de yīfu shì zài nǎr mǎi de?","Bộ đồ bạn mặc hôm nay mua ở đâu?","这件衣服是在……买的，……钱。","Zhè jiàn yīfu shì zài …… mǎi de, …… qián."]],
"301/bai-13/1":[
["你会说汉语吗？还会说什么？","Nǐ huì shuō Hànyǔ ma? Hái huì shuō shénme?","Bạn biết nói tiếng Trung không? Còn biết tiếng gì nữa?","我会说一点儿汉语，还会说……。","Wǒ huì shuō yìdiǎnr Hànyǔ, hái huì shuō ……."],
["你怎么去学校？","Nǐ zěnme qù xuéxiào?","Bạn đến trường bằng gì?","我坐车 / 骑车去学校。","Wǒ zuò chē / qí chē qù xuéxiào."],
["坐公共汽车一张票多少钱？","Zuò gōnggòng qìchē yì zhāng piào duōshao qián?","Đi xe buýt một vé bao nhiêu tiền?","一张票……。","Yì zhāng piào ……."]],
"301/bai-13/2":[
["你常坐几路车？","Nǐ cháng zuò jǐ lù chē?","Bạn hay đi xe buýt số mấy?","我常坐……路车。/ 我不坐公共汽车。","Wǒ cháng zuò …… lù chē. / Wǒ bú zuò gōnggòng qìchē."],
["从你家去学校要换车吗？","Cóng nǐ jiā qù xuéxiào yào huàn chē ma?","Từ nhà bạn đến trường có phải chuyển xe không?","要，在……换车。/ 不用换车。","Yào, zài …… huàn chē. / Búyòng huàn chē."],
["你不知道怎么走，怎么问？","Nǐ bù zhīdào zěnme zǒu, zěnme wèn?","Bạn không biết đường thì hỏi thế nào?","劳驾，去……要坐几路车？","Láojià, qù …… yào zuò jǐ lù chē?"]],
"301/bai-14/1":[
["你换过钱吗？在哪儿换的？","Nǐ huànguo qián ma? Zài nǎr huàn de?","Bạn từng đổi tiền chưa? Đổi ở đâu?","我换过，在……换的。/ 我没换过。","Wǒ huànguo, zài …… huàn de. / Wǒ méi huànguo."],
["你的钱常花在什么地方？","Nǐ de qián cháng huā zài shénme dìfang?","Tiền của bạn thường tiêu vào đâu?","我的钱常花在……上。","Wǒ de qián cháng huā zài …… shang."],
["没钱了，你怎么办？","Méi qián le, nǐ zěnme bàn?","Hết tiền thì bạn làm thế nào?","没钱了，我就……。","Méi qián le, wǒ jiù ……."]],
"301/bai-15/1":[
["你喜欢收集什么？","Nǐ xǐhuan shōují shénme?","Bạn thích sưu tầm gì?","我喜欢收集……。/ 我不收集东西。","Wǒ xǐhuan shōují ……. / Wǒ bù shōují dōngxi."],
["买东西的时候，谁帮你挑？","Mǎi dōngxi de shíhou, shéi bāng nǐ tiāo?","Khi mua đồ, ai chọn giúp bạn?","……帮我挑。/ 我自己挑。","…… bāng wǒ tiāo. / Wǒ zìjǐ tiāo."],
["你想送朋友什么礼物？","Nǐ xiǎng sòng péngyou shénme lǐwù?","Bạn muốn tặng bạn bè quà gì?","我想送他……，因为……。","Wǒ xiǎng sòng tā ……, yīnwèi ……."]],
"301/bai-15/2":[
["你常给谁打电话？","Nǐ cháng gěi shéi dǎ diànhuà?","Bạn hay gọi điện cho ai?","我常给……打电话。","Wǒ cháng gěi …… dǎ diànhuà."],
["你喜欢打电话还是发信息？","Nǐ xǐhuan dǎ diànhuà háishi fā xìnxī?","Bạn thích gọi điện hay nhắn tin?","我喜欢……，因为……。","Wǒ xǐhuan ……, yīnwèi ……."],
["电话打不通，你怎么办？","Diànhuà dǎ bu tōng, nǐ zěnme bàn?","Gọi điện không được thì bạn làm thế nào?","我过一会儿再打。/ 我给他……。","Wǒ guò yíhuìr zài dǎ. / Wǒ gěi tā ……."]],
"301/bai-16/1":[
["你看过京剧吗？","Nǐ kànguo jīngjù ma?","Bạn từng xem Kinh kịch chưa?","我看过。/ 我没看过，很想看。","Wǒ kànguo. / Wǒ méi kànguo, hěn xiǎng kàn."],
["你看过什么中国电影？","Nǐ kànguo shénme Zhōngguó diànyǐng?","Bạn từng xem phim Trung Quốc nào?","我看过……，很有意思。","Wǒ kànguo ……, hěn yǒu yìsi."],
["星期六你想去看什么？","Xīngqīliù nǐ xiǎng qù kàn shénme?","Thứ Bảy bạn muốn đi xem gì?","星期六我想跟……一起去看……。","Xīngqīliù wǒ xiǎng gēn …… yìqǐ qù kàn ……."]],
"301/bai-16/2":[
["你吃过烤鸭吗？","Nǐ chīguo kǎoyā ma?","Bạn từng ăn vịt quay chưa?","我吃过，……。/ 我还没吃过呢。","Wǒ chīguo, ……. / Wǒ hái méi chīguo ne."],
["你家乡的名菜是什么？","Nǐ jiāxiāng de míngcài shì shénme?","Món nổi tiếng quê bạn là gì?","我家乡的名菜是……，应该尝一尝。","Wǒ jiāxiāng de míngcài shì ……, yīnggāi cháng yi cháng."],
["明天晚上你有事吗？","Míngtiān wǎnshang nǐ yǒu shì ma?","Tối mai bạn có bận gì không?","我没事。/ 我有事，要……。","Wǒ méi shì. / Wǒ yǒu shì, yào ……."]],
"301/bai-17/1":[
["天气好的时候，你喜欢去哪儿玩儿？","Tiānqì hǎo de shíhou, nǐ xǐhuan qù nǎr wánr?","Trời đẹp bạn thích đi đâu chơi?","天气好的时候，我喜欢去……。","Tiānqì hǎo de shíhou, wǒ xǐhuan qù ……."],
["你去过动物园吗？看见了什么？","Nǐ qùguo dòngwùyuán ma? Kànjiàn le shénme?","Bạn từng đi sở thú chưa? Đã thấy gì?","我去过，看见了……。","Wǒ qùguo, kànjiàn le ……."],
["这个星期天你想做什么？","Zhège Xīngqītiān nǐ xiǎng zuò shénme?","Chủ nhật này bạn muốn làm gì?","这个星期天我想……。","Zhège Xīngqītiān wǒ xiǎng ……."]],
"301/bai-17/2":[
["你去机场接过朋友吗？","Nǐ qù jīchǎng jiēguo péngyou ma?","Bạn từng ra sân bay đón bạn chưa?","我去接过……。/ 我没接过。","Wǒ qù jiēguo ……. / Wǒ méi jiēguo."],
["从你家到机场怎么去？","Cóng nǐ jiā dào jīchǎng zěnme qù?","Từ nhà bạn ra sân bay đi thế nào?","坐……去，要……分钟。","Zuò …… qù, yào …… fēnzhōng."],
["明天下午你有课吗？","Míngtiān xiàwǔ nǐ yǒu kè ma?","Chiều mai bạn có tiết học không?","明天下午我有课 / 没有课，我……。","Míngtiān xiàwǔ wǒ yǒu kè / méiyǒu kè, wǒ ……."]],
"301/bai-18/1":[
["你坐过飞机吗？去哪儿？","Nǐ zuòguo fēijī ma? Qù nǎr?","Bạn đi máy bay chưa? Đi đâu?","我坐过，去……。/ 我没坐过。","Wǒ zuòguo, qù ……. / Wǒ méi zuòguo."],
["飞机晚点了，你做什么？","Fēijī wǎndiǎn le, nǐ zuò shénme?","Máy bay trễ thì bạn làm gì?","我先去……，一会儿再来。","Wǒ xiān qù ……, yíhuìr zài lái."],
["你今天大概几点回家？","Nǐ jīntiān dàgài jǐ diǎn huí jiā?","Hôm nay bạn khoảng mấy giờ về nhà?","我大概……点回家。","Wǒ dàgài …… diǎn huí jiā."]],
"301/bai-18/2":[
["朋友从很远的地方来，你说什么？","Péngyou cóng hěn yuǎn de dìfang lái, nǐ shuō shénme?","Bạn từ xa đến, bạn nói gì?","你好！路上辛苦了！我们……吧。","Nǐ hǎo! Lùshang xīnkǔ le! Wǒmen …… ba."],
["朋友来你的城市，你带他去哪儿？","Péngyou lái nǐ de chéngshì, nǐ dài tā qù nǎr?","Bạn bè đến thành phố của bạn, bạn đưa đi đâu?","我带他去……，还去……。","Wǒ dài tā qù ……, hái qù ……."],
["是谁告诉你学汉语很有意思的？","Shì shéi gàosu nǐ xué Hànyǔ hěn yǒu yìsi de?","Ai nói với bạn học tiếng Trung rất thú vị?","是……告诉我的。","Shì …… gàosu wǒ de."]],
"301/bai-19/1":[
["你想做翻译吗？","Nǐ xiǎng zuò fānyì ma?","Bạn có muốn làm phiên dịch không?","我想做翻译。/ 我想做……。","Wǒ xiǎng zuò fānyì. / Wǒ xiǎng zuò ……."],
["今天你累不累？","Jīntiān nǐ lèi bu lèi?","Hôm nay bạn có mệt không?","有点儿累。/ 一点儿也不累。","Yǒudiǎnr lèi. / Yìdiǎnr yě bú lèi."],
["第一次见面，你怎么介绍自己？","Dì yī cì jiàn miàn, nǐ zěnme jièshào zìjǐ?","Lần đầu gặp mặt, bạn tự giới thiệu thế nào?","您好！我是……，是……的学生 / 职员。","Nín hǎo! Wǒ shì ……, shì …… de xuésheng / zhíyuán."]],
"301/bai-19/2":[
["你去过中国吗？","Nǐ qùguo Zhōngguó ma?","Bạn từng đến Trung Quốc chưa?","我去过……。/ 我没去过，想去……。","Wǒ qùguo ……. / Wǒ méi qùguo, xiǎng qù ……."],
["你想请谁吃饭？为什么？","Nǐ xiǎng qǐng shéi chī fàn? Wèi shénme?","Bạn muốn mời ai ăn cơm? Vì sao?","我想请……吃饭，因为……。","Wǒ xiǎng qǐng …… chī fàn, yīnwèi ……."],
["朋友请你吃饭，可是你没有时间，你怎么说？","Péngyou qǐng nǐ chī fàn, kěshì nǐ méiyǒu shíjiān, nǐ zěnme shuō?","Bạn mời ăn cơm mà bạn không có thời gian, bạn nói thế nào?","谢谢你！真不好意思，我……。","Xièxie nǐ! Zhēn bù hǎoyìsi, wǒ ……."]],
"301/bai-20/1":[
["这两天你过得怎么样？","Zhè liǎng tiān nǐ guò de zěnmeyàng?","Hai hôm nay bạn sống thế nào?","我过得很……。","Wǒ guò de hěn ……."],
["你喜欢喝什么？","Nǐ xǐhuan hē shénme?","Bạn thích uống gì?","我喜欢喝……，不喜欢喝……。","Wǒ xǐhuan hē ……, bù xǐhuan hē ……."],
["过生日的时候，你想说什么？","Guò shēngrì de shíhou, nǐ xiǎng shuō shénme?","Trong tiệc sinh nhật, bạn muốn nói gì khi nâng ly?","来，为……干杯！","Lái, wèi …… gān bēi!"]],
"301/bai-20/2":[
["你最喜欢吃什么菜？","Nǐ zuì xǐhuan chī shénme cài?","Bạn thích ăn món gì nhất?","我最喜欢吃……了。","Wǒ zuì xǐhuan chī …… le."],
["你会做什么菜？做得怎么样？","Nǐ huì zuò shénme cài? Zuò de zěnmeyàng?","Bạn biết nấu món gì? Nấu thế nào?","我会做……，做得……。","Wǒ huì zuò ……, zuò de ……."],
["你家谁做饭做得最好吃？","Nǐ jiā shéi zuò fàn zuò de zuì hǎochī?","Nhà bạn ai nấu ăn ngon nhất?","我家……做饭做得最好吃。","Wǒ jiā …… zuò fàn zuò de zuì hǎochī."]],
"nn/chao-hoi/1":[
["你最近怎么样？","Nǐ zuìjìn zěnmeyàng?","Dạo này bạn thế nào?","我最近很……，你呢？","Wǒ zuìjìn hěn ……, nǐ ne?"],
["今天你有课吗？","Jīntiān nǐ yǒu kè ma?","Hôm nay bạn có lớp không?","我……有课。/ 今天没有课。","Wǒ …… yǒu kè. / Jīntiān méiyǒu kè."],
["你常去图书馆吗？去做什么？","Nǐ cháng qù túshūguǎn ma? Qù zuò shénme?","Bạn hay đến thư viện không? Đến làm gì?","我常去 / 不常去，去……。","Wǒ cháng qù / bù cháng qù, qù ……."]],
"nn/lam-quen/1":[
["请你介绍一下自己。","Qǐng nǐ jièshào yíxià zìjǐ.","Bạn hãy giới thiệu bản thân.","你好！我叫……，是……人。","Nǐ hǎo! Wǒ jiào ……, shì …… rén."],
["你学汉语多久了？","Nǐ xué Hànyǔ duō jiǔ le?","Bạn học tiếng Trung bao lâu rồi?","我学了……了。","Wǒ xué le …… le."],
["你有中国朋友吗？","Nǐ yǒu Zhōngguó péngyou ma?","Bạn có bạn người Trung Quốc không?","我有……个中国朋友。/ 我还没有。","Wǒ yǒu …… ge Zhōngguó péngyou. / Wǒ hái méiyǒu."]],
"nn/an-uong/1":[
["在饭馆儿，你怎么点菜？","Zài fànguǎnr, nǐ zěnme diǎn cài?","Ở quán ăn bạn gọi món thế nào?","服务员！来一碗……，一盘……。","Fúwùyuán! Lái yì wǎn ……, yì pán ……."],
["你能吃辣的吗？","Nǐ néng chī là de ma?","Bạn ăn cay được không?","我能吃辣的。/ 我不能吃辣的。","Wǒ néng chī là de. / Wǒ bù néng chī là de."],
["今天早上你吃了什么？","Jīntiān zǎoshang nǐ chī le shénme?","Sáng nay bạn ăn gì?","今天早上我吃了……，喝了……。","Jīntiān zǎoshang wǒ chī le ……, hē le ……."]],
"nn/hoc-tap/1":[
["今天的作业你做完了吗？","Jīntiān de zuòyè nǐ zuòwán le ma?","Bài tập hôm nay bạn làm xong chưa?","做完了。/ 还没做完，还有……。","Zuòwán le. / Hái méi zuòwán, hái yǒu ……."],
["不会做的题，你怎么办？","Bú huì zuò de tí, nǐ zěnme bàn?","Bài không biết làm thì bạn làm sao?","我问……。/ 我再看一遍。","Wǒ wèn ……. / Wǒ zài kàn yí biàn."],
["你觉得学汉语什么最难？","Nǐ juéde xué Hànyǔ shénme zuì nán?","Bạn thấy học tiếng Trung cái gì khó nhất?","我觉得……最难，因为……。","Wǒ juéde …… zuì nán, yīnwèi ……."]],
"nn/kham-benh/1":[
["你最近身体怎么样？","Nǐ zuìjìn shēntǐ zěnmeyàng?","Dạo này sức khoẻ bạn thế nào?","我身体很好。/ 我有点儿……。","Wǒ shēntǐ hěn hǎo. / Wǒ yǒudiǎnr ……."],
["感冒的时候，你做什么？","Gǎnmào de shíhou, nǐ zuò shénme?","Khi bị cảm bạn làm gì?","感冒的时候，我多……，多……。","Gǎnmào de shíhou, wǒ duō ……, duō ……."],
["朋友病了，你对他说什么？","Péngyou bìng le, nǐ duì tā shuō shénme?","Bạn bị ốm, bạn nói gì với bạn ấy?","你要……，别……。","Nǐ yào ……, bié ……."]],
"nn/chao-hoi-2/1":[
["你周末过得怎么样？","Nǐ zhōumò guò de zěnmeyàng?","Cuối tuần của bạn thế nào?","我周末过得很……。","Wǒ zhōumò guò de hěn ……."],
["周末你做什么了？","Zhōumò nǐ zuò shénme le?","Cuối tuần bạn đã làm gì?","我和……去……了。","Wǒ hé …… qù …… le."],
["别人说你汉语很好，你怎么说？","Biérén shuō nǐ Hànyǔ hěn hǎo, nǐ zěnme shuō?","Người khác khen tiếng Trung của bạn giỏi, bạn đáp thế nào?","哪里哪里，我还要……。","Nǎlǐ nǎlǐ, wǒ hái yào ……."]],
"nn/lam-quen-2/1":[
["你平时喜欢做什么？","Nǐ píngshí xǐhuan zuò shénme?","Bình thường bạn thích làm gì?","我喜欢……，也喜欢……。","Wǒ xǐhuan ……, yě xǐhuan ……."],
["你喜欢听什么歌？","Nǐ xǐhuan tīng shénme gē?","Bạn thích nghe bài hát gì?","我喜欢听……的歌。","Wǒ xǐhuan tīng …… de gē."],
["你想跟新朋友一起做什么？","Nǐ xiǎng gēn xīn péngyou yìqǐ zuò shénme?","Bạn muốn cùng bạn mới làm gì?","有时间我们一起去……吧！","Yǒu shíjiān wǒmen yìqǐ qù …… ba!"]],
"nn/mua-sam-2/1":[
["你穿多大号的鞋？","Nǐ chuān duō dà hào de xié?","Bạn đi giày cỡ bao nhiêu?","我穿……号的。","Wǒ chuān …… hào de."],
["你喜欢在商店买还是在网上买？","Nǐ xǐhuan zài shāngdiàn mǎi háishi zài wǎngshang mǎi?","Bạn thích mua ở cửa hàng hay mua trên mạng?","我喜欢在……买，因为……。","Wǒ xǐhuan zài …… mǎi, yīnwèi ……."],
["买东西的时候，你怎么付钱？","Mǎi dōngxi de shíhou, nǐ zěnme fù qián?","Khi mua đồ bạn trả tiền thế nào?","我用……付钱，很方便。","Wǒ yòng …… fù qián, hěn fāngbiàn."]],
"nn/an-uong-2/1":[
["你喜欢喝奶茶吗？","Nǐ xǐhuan hē nǎichá ma?","Bạn có thích uống trà sữa không?","我很喜欢 / 不喜欢喝奶茶，我喜欢喝……。","Wǒ hěn xǐhuan / bù xǐhuan hē nǎichá, wǒ xǐhuan hē ……."],
["你要冰的还是热的？要几分糖？","Nǐ yào bīng de háishi rè de? Yào jǐ fēn táng?","Bạn uống lạnh hay nóng? Bao nhiêu đường?","我要……的，……糖。","Wǒ yào …… de, …… táng."],
["一杯奶茶多少钱？你觉得贵吗？","Yì bēi nǎichá duōshao qián? Nǐ juéde guì ma?","Một ly trà sữa bao nhiêu tiền? Bạn thấy đắt không?","一杯……，我觉得……。","Yì bēi ……, wǒ juéde ……."]],
"nn/di-lai-2/1":[
["你每天怎么去上课？","Nǐ měi tiān zěnme qù shàng kè?","Mỗi ngày bạn đi học bằng gì?","我每天……去上课。","Wǒ měi tiān …… qù shàng kè."],
["你家离学校远吗？","Nǐ jiā lí xuéxiào yuǎn ma?","Nhà bạn có xa trường không?","我家离学校……，……分钟就到了。","Wǒ jiā lí xuéxiào ……, …… fēnzhōng jiù dào le."],
["从你家去最近的商店怎么走？","Cóng nǐ jiā qù zuì jìn de shāngdiàn zěnme zǒu?","Từ nhà bạn đến cửa hàng gần nhất đi thế nào?","一直往前走，到……往左 / 往右拐。","Yìzhí wǎng qián zǒu, dào …… wǎng zuǒ / wǎng yòu guǎi."]],
"nn/lam-thu-tuc-2/1":[
["你有银行卡吗？","Nǐ yǒu yínhángkǎ ma?","Bạn có thẻ ngân hàng không?","我有。/ 我还没有，想办一张。","Wǒ yǒu. / Wǒ hái méiyǒu, xiǎng bàn yì zhāng."],
["你常去银行吗？去做什么？","Nǐ cháng qù yínháng ma? Qù zuò shénme?","Bạn hay đến ngân hàng không? Đến làm gì?","我常去 / 不常去，去……。","Wǒ cháng qù / bù cháng qù, qù ……."],
["你有护照吗？想去哪个国家？","Nǐ yǒu hùzhào ma? Xiǎng qù nǎge guójiā?","Bạn có hộ chiếu chưa? Muốn đi nước nào?","我有 / 没有护照，我想去……。","Wǒ yǒu / méiyǒu hùzhào, wǒ xiǎng qù ……."]],
"nn/vui-choi-2/1":[
["这个星期六你有空儿吗？","Zhège Xīngqīliù nǐ yǒu kòngr ma?","Thứ Bảy này bạn rảnh không?","上午……，下午……。","Shàngwǔ ……, xiàwǔ ……."],
["你喜欢看什么电影？","Nǐ xǐhuan kàn shénme diànyǐng?","Bạn thích xem phim gì?","我喜欢看……，很有意思。","Wǒ xǐhuan kàn ……, hěn yǒu yìsi."],
["请你约朋友出去玩儿。","Qǐng nǐ yuē péngyou chūqu wánr.","Bạn hãy rủ một người bạn đi chơi (nói rõ ngày, giờ, chỗ gặp).","……，我们一起去……吧。……点在……见，不见不散！","……, wǒmen yìqǐ qù …… ba. …… diǎn zài …… jiàn, bú jiàn bú sàn!"]],
"nn/don-tiep-2/1":[
["去朋友家，你带什么礼物？","Qù péngyou jiā, nǐ dài shénme lǐwù?","Đến nhà bạn chơi, bạn mang quà gì?","我带……，希望他喜欢。","Wǒ dài ……, xīwàng tā xǐhuan."],
["朋友来你家，你请他吃什么？","Péngyou lái nǐ jiā, nǐ qǐng tā chī shénme?","Bạn đến nhà, bạn mời ăn gì?","我请他吃……，喝……。","Wǒ qǐng tā chī ……, hē ……."],
["你会包饺子吗？","Nǐ huì bāo jiǎozi ma?","Bạn có biết gói sủi cảo không?","我会包。/ 我不会包，我会做……。","Wǒ huì bāo. / Wǒ bú huì bāo, wǒ huì zuò ……."]],
"nn/hoc-tap-2/1":[
["你请过假吗？为什么？","Nǐ qǐngguo jià ma? Wèi shénme?","Bạn từng xin nghỉ chưa? Vì sao?","我请过假，因为……。/ 我没请过假。","Wǒ qǐngguo jià, yīnwèi ……. / Wǒ méi qǐngguo jià."],
["明天的作业是什么？","Míngtiān de zuòyè shì shénme?","Bài tập ngày mai là gì?","明天的作业是……。","Míngtiān de zuòyè shì ……."],
["明天你不能来上课，怎么跟老师说？","Míngtiān nǐ bù néng lái shàng kè, zěnme gēn lǎoshī shuō?","Mai bạn không đi học được, bạn nói với thầy cô thế nào?","老师，我想请个假。明天我要……，不能来上课。","Lǎoshī, wǒ xiǎng qǐng ge jià. Míngtiān wǒ yào ……, bù néng lái shàng kè."]],
"nn/kham-benh-2/1":[
["你家附近有药店吗？","Nǐ jiā fùjìn yǒu yàodiàn ma?","Gần nhà bạn có hiệu thuốc không?","有，离我家……。/ 没有。","Yǒu, lí wǒ jiā ……. / Méiyǒu."],
["你每天喝多少水？几点睡觉？","Nǐ měi tiān hē duōshao shuǐ? Jǐ diǎn shuì jiào?","Mỗi ngày bạn uống bao nhiêu nước? Mấy giờ ngủ?","我每天喝……杯水，……点睡觉。","Wǒ měi tiān hē …… bēi shuǐ, …… diǎn shuì jiào."],
["朋友咳嗽了，你对他说什么？","Péngyou késou le, nǐ duì tā shuō shénme?","Bạn bị ho, bạn khuyên thế nào?","别吃……，多……，多……。","Bié chī ……, duō ……, duō ……."]]
};
