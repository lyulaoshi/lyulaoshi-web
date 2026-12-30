// Vượt ải 闯关 — đề ôn 发展汉语 (初级综合 II Bài 1–25, 中级综合 I Bài 1–15). CHỜ CÔ DUYỆT.
// Câu xếp / dịch lấy từ các bài bổ sung (补二 连词成句, 补三 翻译, 补四/补五) và hội thoại 试一试 trong bài giảng; đáp án nhiễu + lời giải thích do Claude soạn nháp.
// Sơ cấp 3–8 và Trung cấp 2–6 (30/11/2026): ngữ pháp, câu xếp / dịch theo bài giảng; câu trả lời, đáp án nhiễu, lời giải thích do Claude soạn nháp.
// Khuôn dữ liệu giống de-tttc.js. Điểm ngữ pháp `tu` = từ vựng và cấu trúc của phần bài bổ sung (补一).
(function(){
const S=(id,p,py,vi,g)=>({id,p:p.split('|'),py,vi,g});
const H=(id,who,q,ok,bad,g)=>({id,who,q,ok:ok.split('|'),bad:bad.map(b=>b.split('~')),g});
const D=(id,s,o,why,g)=>({id,s,o:o.split('|'),ok:0,why,g});
const T=(id,vi,p,nhieu,py,g,boss)=>({id,vi,p:p.split('|'),nhieu:nhieu.split('|'),py,g,boss:boss?1:0});
const B=(mon,n,zh,vi,gr,sap,hoi,dien,dich)=>({id:mon+'-bai-'+n,mon,n,zh,vi:'Bài '+n+' · '+vi,lk:'../../'+mon+'/bai-'+n+'/',gr,sap,hoi,dien,dich});

window.VA_SACH=(window.VA_SACH||[]).concat([
  {id:'fazhan-sc2',zh:'发展汉语 初级综合 II',vi:'Phát triển Hán ngữ, Sơ cấp II'},
  {id:'fazhan-tc1',zh:'发展汉语 中级综合 I',vi:'Phát triển Hán ngữ, Trung cấp I'}
]);
window.VA_BAI=(window.VA_BAI||[]).concat([

B('fazhan-sc2',1,'入乡随俗','Nhập gia tùy tục',{
  zhe:{zh:'V + 着',vi:'V + 着: trạng thái duy trì',huy:'Đang giữ nguyên đó',ct:'V + 着 (+ O): trạng thái đang duy trì; không dùng chung 着 và 了 sau một động từ.',s:29},
  bude:{zh:'不得不 / 不能不 / 不会不',vi:'Phủ định kép',huy:'Phủ định hai lần là chắc chắn',ct:'Hai lần phủ định = khẳng định mạnh: 不会不 (chắc chắn), 不能不 (phải), 不得不 (đành phải) + V.',s:30},
  bushi:{zh:'不是A，而是B',vi:'Không phải A mà là B',huy:'Không A mà là B',ct:'不是 + A，而是 + B: phủ nhận A, nhấn mạnh B mới đúng.',s:50},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:66}
},[
  S('s1','我|每天|早上|都|跟邻居|打招呼','Wǒ měitiān zǎoshang dōu gēn línjū dǎ zhāohu.','Mỗi sáng tôi đều chào hỏi hàng xóm.','tu'),
  S('s2','为了|不迟到|，|他|买了|一个|闹钟','Wèile bù chídào, tā mǎi le yí ge nàozhōng.','Để không đến muộn, anh ấy mua một cái đồng hồ báo thức.','tu'),
  S('s3','外面|下着|雨呢|，|带伞了吗','Wàimiàn xià zhe yǔ ne, dài sǎn le ma?','Bên ngoài đang mưa, bạn mang ô chưa?','zhe'),
  S('s4','你放心|，|他|不会不|来的','Nǐ fàngxīn, tā bú huì bù lái de.','Bạn yên tâm, anh ấy chắc chắn sẽ đến.','bude'),
  S('s5','他|不是|不想学|，|而是|没时间','Tā bú shì bù xiǎng xué, ér shì méi shíjiān.','Anh ấy không phải không muốn học mà là không có thời gian.','bushi'),
  S('s6','我|渐渐|习惯了|这里的|生活','Wǒ jiànjiàn xíguàn le zhèlǐ de shēnghuó.','Dần dần tôi quen với cuộc sống ở đây.','tu')
],[
  H('h1','Péngyou 朋友','别人都去旅行了，你不想去吗？','我不是不想去，而是没有时间。|我不是不想去，而是没时间。',['我不是不想去，不是没有时间。~Vế sau phải là 而是 + lý do thật.','我不想去，而是没有时间。~Thiếu 不是 ở vế đầu: 不是……，而是…….'],'bushi'),
  H('h2','Péngyou 朋友','我们是这个星期三有考试吧？','不是这个星期三，而是星期四。',['不是这个星期三，是而星期四。~Thứ tự đúng: 不是 A，而是 B (而是 đi liền nhau).','这个星期三不是，而是星期四。~不是 phải đứng trước A: 不是这个星期三.'],'bushi'),
  H('h3','Péngyou 朋友','这件事他知道吗？','他不会不知道。|他不会不知道的。',['他不会知道不。~Phủ định kép đặt trước động từ: 不会不 + V.','他不会不没知道。~Chỉ dùng hai từ phủ định liên tiếp: 不会不知道.'],'bude'),
  H('h4','Péngyou 朋友','明天的活动很重要，你参加吗？','我不能不参加。',['我不能参加不。~Cấu trúc 不能不 + V đứng trước động từ.','我不能不参加了吗。~Đáp bằng câu khẳng định mạnh, không thêm 了吗.'],'bude'),
  H('h5','Péngyou 朋友','路上堵车了，你怎么去？','我不得不打车去。',['我不得打车不去。~Cấu trúc 不得不 + V: “đành phải”.','我不得不没打车去。~Không thêm 没: 不得不 + động từ.'],'bude'),
  H('h6','Péngyou 朋友','她手里拿着什么？','她拿着一束花。',['她拿一束花着。~着 đứng ngay sau động từ: 拿着一束花.','她拿了着一束花。~了 và 着 không đứng chung sau một động từ.'],'zhe')
],[
  D('d1','秋天到了，天气_变冷了。','渐渐|迟到|风俗','Quá trình thay đổi từ từ: 渐渐 + động từ.','tu'),
  D('d2','明天有考试，你可不能_！','迟到|邻居|风俗','Sau 不能 cần động từ: 迟到.','tu'),
  D('d3','外面下_雨呢。','着|过|的','Trạng thái đang diễn ra: 下着雨呢.','zhe'),
  D('d4','这件事他不会_知道。','不|没|很','不会不 + V = chắc chắn sẽ.','bude'),
  D('d5','他不是不会说汉语，_是不好意思说。','而|很|也','Mẫu 不是 A，而是 B.','bushi'),
  D('d6','她这么努力，_能考上大学。','肯定|适应|风俗','Phó từ chỉ sự chắc chắn: 肯定.','tu')
],[
  T('t1','Dần dần tôi quen với cuộc sống ở đây.','我|渐渐|习惯了|这里的|生活','却|了','Wǒ jiànjiàn xíguàn le zhèlǐ de shēnghuó.','tu'),
  T('t2','Cô ấy đang cầm một bó hoa.','她|拿|着|一束花','了|过','Tā ná zhe yí shù huā.','zhe'),
  T('t3','Không phải tôi không thích, mà là tôi quá bận.','我|不是|不喜欢|，|而是|太忙了','但是|吗','Wǒ bú shì bù xǐhuan, ér shì tài máng le.','bushi',1)
]),

B('fazhan-sc2',2,'儿子要回家','Con trai sắp về nhà',{
  conglai:{zh:'从来',vi:'从来 + 不 / 没(有)',huy:'Xưa nay chưa từng',ct:'从来不 + V: xưa nay không; 从来没(有) + V + 过: chưa từng.',s:25},
  bubu:{zh:'不A不B',vi:'不 A 不 B: vừa phải',huy:'Vừa vặn',ct:'不 + A + 不 + B (cặp tính từ trái nghĩa) = vừa phải: 不大不小.',s:26},
  chusuo:{zh:'处所 + V着 + N',vi:'Câu tồn hiện',huy:'Ở đó có gì',ct:'Nơi chốn đứng đầu câu + V着 + vật: 墙上挂着一幅地图.',s:54},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:71}
},[
  S('s1','他|从来|不|吃|早饭','Tā cónglái bù chī zǎofàn.','Xưa nay anh ấy không ăn sáng.','conglai'),
  S('s2','墙角|放着|一个|垃圾箱','Qiángjiǎo fàng zhe yí ge lājīxiāng.','Ở góc tường đặt một cái thùng rác.','chusuo'),
  S('s3','我的|房间|不大|不小','Wǒ de fángjiān bú dà bù xiǎo.','Phòng của mình không to không nhỏ.','bubu'),
  S('s4','桌子上|摆着|许多|旧书','Zhuōzi shang bǎi zhe xǔduō jiù shū.','Trên bàn bày nhiều sách cũ.','chusuo'),
  S('s5','你|最好|小心|点儿','Nǐ zuìhǎo xiǎoxīn diǎnr.','Bạn nên cẩn thận một chút.','tu'),
  S('s6','这件事|跟我|没有|关系','Zhè jiàn shì gēn wǒ méiyǒu guānxi.','Chuyện này không liên quan đến tôi.','tu')
],[
  H('h1','Péngyou 朋友','你喝酒吗？','我从来不喝酒。|我从来都不喝酒。',['我不从来喝酒。~从来 đứng trước 不: 从来不 + V.','我从来喝酒不。~Thứ tự: 从来不喝酒.'],'conglai'),
  H('h2','Péngyou 朋友','你去过云南吗？','我从来没去过云南。|我从来没有去过云南。',['我从来没去云南过。~Địa điểm đứng sau động từ, trước 过 không đảo: 去过云南.','我从来不去过云南。~Chưa từng trải qua dùng 从来没(有) + V + 过, không dùng 不.'],'conglai'),
  H('h3','Péngyou 朋友','你的房间大吗？','不大不小，一个人住正合适。',['不大小。~Cấu trúc 不A不B cần đủ hai chữ: 不大不小.','不是大不是小。~Dùng 不A不B, không dùng 不是…不是….'],'bubu'),
  H('h4','Péngyou 朋友','今天天气怎么样？','不冷不热，很舒服。',['不冷热。~Cấu trúc 不A不B phải lặp 不: 不冷不热.','不冷不太热。~A, B phải là cặp tính từ trái nghĩa: 冷 – 热.'],'bubu'),
  H('h5','Péngyou 朋友','桌子上有什么？','桌子上摆着一束花。|桌子上放着一本书。',['一本书放着桌子上。~Nơi chốn đứng đầu câu: 桌子上放着一本书.','桌子上摆一束花着。~着 đứng ngay sau động từ: 摆着一束花.'],'chusuo'),
  H('h6','Péngyou 朋友','床下放着什么？','床下放着一堆脏衣服。',['放着床下一堆脏衣服。~Nơi chốn đứng đầu câu.','床下放一堆脏衣服着。~着 đứng ngay sau động từ.'],'chusuo')
],[
  D('d1','我_不喝咖啡。','从来|迟到|渐渐','从来不 + V: xưa nay không làm.','conglai'),
  D('d2','他从来_迟到过。','没|不|别','从来没 + V + 过: chưa từng.','conglai'),
  D('d3','房间不大_小，住两个人正好。','不|也|很','Mẫu 不A不B: 不大不小.','bubu'),
  D('d4','你来得不早_晚，正好。','不|也|太','Mẫu 不A不B: 不早不晚.','bubu'),
  D('d5','门上贴_一个“福”字。','着|得|把','处所 + V着 + vật.','chusuo'),
  D('d6','听说你考上大学了，_你！','恭喜|毕业|自由','Lời chúc khi người ta đạt kết quả tốt: 恭喜.','tu')
],[
  T('t1','Xưa nay tôi chưa từng ăn món cay như vậy.','我|从来|没|吃|过|这么|辣|的|菜','不|了','Wǒ cónglái méi chī guo zhème là de cài.','conglai'),
  T('t2','Trên tường treo một tấm bản đồ thế giới.','墙上|挂着|一幅|世界|地图','了|的','Qiáng shang guà zhe yì fú shìjiè dìtú.','chusuo'),
  T('t3','Phòng của anh ấy không to không nhỏ, ở hai người vừa đẹp.','他的|房间|不大|不小|，|正好|住|两个人','很|了','Tā de fángjiān bú dà bù xiǎo, zhènghǎo zhù liǎng ge rén.','bubu',1)
]),

B('fazhan-sc2',3,'卖辣椒的女孩儿','Cô bé bán ớt',{
  quxiang:{zh:'复合趋向补语',vi:'Bổ ngữ xu hướng kép',huy:'Ra vào đúng hướng',ct:'V + 上/下/进/出/回/过/起 + 来/去: 来 là về phía người nói, 去 là rời xa người nói.',s:27},
  yiye:{zh:'一……也/都 + 不/没',vi:'Một … cũng không',huy:'Phủ định tuyệt đối',ct:'一 + lượng từ (+ N) + 都/也 + 不/没 + V: nhấn mạnh phủ định hoàn toàn.',s:28},
  ji:{zh:'既……也/又……',vi:'Vừa … lại …',huy:'Một công đôi việc',ct:'S + 既 + A + 也/又 + B: hai tính chất cùng tồn tại.',s:44},
  ba:{zh:'把 + O + V + 趋向补语',vi:'Câu 把 chỉ hướng',huy:'Mang đi đúng chỗ',ct:'S + 把 + O (vật xác định) + V + bổ ngữ xu hướng: sau động từ phải có bổ ngữ.',s:45},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:63}
},[
  S('s1','顾客|走|过来|问','Gùkè zǒu guòlái wèn.','Người khách đi tới hỏi.','quxiang'),
  S('s2','她|一个|辣椒|都|没卖出去','Tā yí ge làjiāo dōu méi mài chūqù.','Cô bé chẳng bán được quả ớt nào.','yiye'),
  S('s3','她|只好|把辣椒|拿回家去','Tā zhǐhǎo bǎ làjiāo ná huí jiā qù.','Cô đành phải mang ớt về nhà.','ba'),
  S('s4','这种辣椒|既不辣|也不甜','Zhè zhǒng làjiāo jì bú là yě bù tián.','Loại ớt này vừa không cay vừa không ngọt.','ji'),
  S('s5','老师|走进|教室|来了','Lǎoshī zǒu jìn jiàoshì lái le.','Thầy giáo đi vào lớp rồi.','quxiang'),
  S('s6','请|把|护照|拿出来|看一下','Qǐng bǎ hùzhào ná chūlái kàn yíxià.','Xin đưa hộ chiếu ra cho xem một chút.','ba')
],[
  H('h1','Péngyou 朋友','那个女孩儿的辣椒卖得怎么样？','她一个辣椒都没卖出去。',['她没卖出去一个辣椒都。~“一个 + N + 都” phải đứng trước động từ.','她一个辣椒都卖出去没。~没 đứng trước động từ: 都没卖出去.','她都一个辣椒没卖出去。~都 đứng sau “一个辣椒”.'],'yiye'),
  H('h2','Tóngxué 同学','上课了，老师呢？','老师走进教室来了。',['老师走来进教室了。~Thứ tự: V + 进 + nơi chốn + 来.','老师进走教室来了。~Động từ chính 走 đứng trước 进.','老师走进来教室了。~Nơi chốn phải đứng trước 来: 走进教室来.'],'quxiang'),
  H('h3','Péngyou 朋友','这个菜怎么样？','这个菜既好吃又便宜。',['这个菜既好吃既便宜。~Vế sau dùng 又 hoặc 也, không lặp 既.','这个菜又好吃既便宜。~既 phải đứng ở vế đầu.','这个菜好吃既又便宜。~既 đứng trước tính từ thứ nhất.'],'ji'),
  H('h4','Péngyou 朋友','辣椒没卖出去，她怎么办？','她只好把辣椒拿回家去。',['她只好把辣椒拿。~Sau động từ trong câu 把 phải có bổ ngữ.','她只好拿把辣椒回家去。~把 + O đứng trước động từ.','她把只好辣椒拿回家去。~只好 đứng trước 把.'],'ba'),
  H('h5','Māma 妈妈','你今天喝咖啡了吗？','今天我一口咖啡也没喝。|我一口也没喝。',['今天我喝一口咖啡也没。~“一口咖啡也没” đứng trước động từ 喝.','今天我一口咖啡也喝没。~没 đứng trước động từ: 也没喝.','今天我没喝一口咖啡也。~也 đứng sau “一口咖啡”, trước 没.'],'yiye')
],[
  D('d1','我们在教室里等着，老师走进教室_了。','来|去|起|过','Người nói ở trong lớp, thầy đi về phía mình: dùng 来.','quxiang'),
  D('d2','小姑娘一个辣椒_没卖出去。','都|很|太|更','一个 + N + 都/也 + 没 + V.','yiye'),
  D('d3','这种辣椒既不辣_不甜。','也|很|但|才','既……也……: vừa … vừa ….','ji'),
  D('d4','请你_护照拿出来看一下。','把|被|从|比','把 + O + V + bổ ngữ xu hướng.','ba'),
  D('d5','下雨了，我们_待在家里。','只好|只要|要是|难过','只好: đành phải.','tu'),
  D('d6','她_自己的辣椒一定好卖。','相信|赶紧|摇头|发生','相信: tin rằng.','tu')
],[
  T('t1','Cô bé chẳng bán được quả ớt nào.','她|一个辣椒|都|没|卖出去','不|很','Tā yí ge làjiāo dōu méi mài chūqù.','yiye'),
  T('t2','Món ăn ở quán này vừa ngon vừa rẻ.','这家饭馆的菜|既|好吃|又|便宜','都|很','Zhè jiā fànguǎn de cài jì hǎochī yòu piányi.','ji'),
  T('t3','Hãy lấy từ điển ra.','请|把|词典|拿出来','拿进去|被','Qǐng bǎ cídiǎn ná chūlái.','ba'),
  T('t4','Thầy giáo đi vào lớp, mọi người đều đứng dậy.','老师|走进|教室|来|，|大家|都|站起来|了','去|也','Lǎoshī zǒu jìn jiàoshì lái, dàjiā dōu zhàn qǐlái le.','quxiang',1)
]),

B('fazhan-sc2',4,'我和中国有个约会','Tôi có hẹn với Trung Quốc',{
  shide:{zh:'（是）……的',vi:'Nhấn mạnh việc đã xảy ra',huy:'Hỏi đúng trọng tâm',ct:'S + (是) + thời gian/nơi chốn/cách thức + V + 的: nhấn mạnh chi tiết của việc đã xảy ra.',s:27},
  budan:{zh:'不但……而且/还/也……',vi:'Không những … mà còn …',huy:'Đã hay còn hay hơn',ct:'Cùng chủ ngữ: S + 不但 + A，而且/还 + B. Khác chủ ngữ: 不但 + S1……，S2 + 也…….',s:28},
  qishi:{zh:'其实',vi:'Thật ra',huy:'Nói lời thật lòng',ct:'其实 nói ra tình hình thực tế, đứng đầu câu hoặc sau chủ ngữ.',s:46},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:64}
},[
  S('s1','我|是|从越南|来的','Wǒ shì cóng Yuènán lái de.','Tôi là người từ Việt Nam đến.','shide'),
  S('s2','你|是|怎么|来|学校的','Nǐ shì zěnme lái xuéxiào de?','Bạn đến trường bằng cách nào?','shide'),
  S('s3','他|不但|会说汉语|，|而且|说得很好','Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn hǎo.','Anh ấy không những biết nói tiếng Hán mà còn nói rất giỏi.','budan'),
  S('s4','不但|我|喜欢中国|，|我的朋友|也|喜欢','Búdàn wǒ xǐhuan Zhōngguó, wǒ de péngyou yě xǐhuan.','Không chỉ tôi thích Trung Quốc, bạn tôi cũng thích.','budan'),
  S('s5','其实这本书|一点儿|也|不难','Qíshí zhè běn shū yìdiǎnr yě bù nán.','Thật ra quyển sách này không khó chút nào.','qishi'),
  S('s6','我们|是|昨天|到北京的','Wǒmen shì zuótiān dào Běijīng de.','Chúng tôi đến Bắc Kinh hôm qua.','shide')
],[
  H('h1','Péngyou 朋友','你们是哪天到北京的？','我们是昨天到北京的。',['我们是到北京昨天的。~Thời gian đứng trước động từ: 是昨天到.','我们昨天是到北京吗。~Câu trả lời dùng 是……的, không dùng 吗.','我们的是昨天到北京。~的 đứng cuối câu.'],'shide'),
  H('h2','Péngyou 朋友','你是怎么来中国的？','我是坐飞机来的。',['我是来坐飞机的。~Cách thức 坐飞机 đứng trước động từ 来.','我是坐飞机来了的。~Trong 是……的 không thêm 了.','我坐飞机是来的。~是 đứng trước phần được nhấn mạnh: 是坐飞机.'],'shide'),
  H('h3','Lǎoshī 老师','你是从美国来的吗？','不是，我是从越南来的。',['我没是从美国来的。~Phủ định 是……的 dùng 不是, không dùng 没.','我是不从美国来的。~Phủ định đặt trước 是: 不是.','我从美国不是来的。~不是 đứng trước 从美国.'],'shide'),
  H('h4','Péngyou 朋友','小王会说什么外语？','小王不但会说英语，还会说韩国语。',['小王不但会说英语，不但会说韩国语。~Vế sau dùng 而且 hoặc 还.','不但小王会说英语，还会说韩国语。~Cùng chủ ngữ thì 不但 đứng sau chủ ngữ.','小王还会说英语，不但会说韩国语。~不但 ở vế đầu, 还 ở vế sau.'],'budan'),
  H('h5','Péngyou 朋友','汉语很难吧？','其实汉语不太难。|其实不太难。',['汉语不其实太难。~其实 không chen vào giữa 不 và 太.','汉语不太其实难。~其实 đứng đầu câu hoặc sau chủ ngữ.','汉语不太难其实吗。~其实 không đứng cuối câu hỏi.'],'qishi')
],[
  D('d1','我们是昨天到北京_。','的|地|过|着','是……的 nhấn mạnh thời gian của việc đã xảy ra.','shide'),
  D('d2','他不但是我们的老师，_是我们的朋友。','也|但|才|很','不但……也……: không những … mà còn ….','budan'),
  D('d3','有人说北京的夏天很热，_不太热。','其实|而且|不但|如果','其实: thật ra (ngược với lời người ta nói).','qishi'),
  D('d4','你说得很有_，我同意。','道理|学费|口水|导游','有道理: có lý.','tu'),
  D('d5','我们在国外遇见了，真是_！','缘分|道理|文化|学费','缘分: duyên phận.','tu'),
  D('d6','他每个月_的钱不多，但是工作很开心。','挣|唱|教|穿','挣钱: kiếm tiền.','tu')
],[
  T('t1','Tôi bắt đầu học tiếng Hán từ năm ngoái. (nhấn mạnh thời gian)','我|是|从去年|开始|学汉语的','了|在','Wǒ shì cóng qùnián kāishǐ xué Hànyǔ de.','shide'),
  T('t2','Chiếc áo kiểu Đường này bạn mua ở đâu vậy?','这件唐装|你是|在哪儿|买的','了|从','Zhè jiàn tángzhuāng nǐ shì zài nǎr mǎi de?','shide'),
  T('t3','Thật ra tôi không thích làm hướng dẫn viên lắm.','其实我|不太|喜欢|当导游','很不|是','Qíshí wǒ bú tài xǐhuan dāng dǎoyóu.','qishi'),
  T('t4','Thầy giáo không những dạy chúng tôi tiếng Hán mà còn dạy đạo lý làm người.','老师|不但|教我们汉语|，|而且|教我们|做人的道理','但是|其实','Lǎoshī búdàn jiāo wǒmen Hànyǔ, érqiě jiāo wǒmen zuòrén de dàolǐ.','budan',1)
]),

B('fazhan-sc2',5,'为什么我一个人站着吃','Sao một mình tôi phải đứng ăn?',{
  zhe:{zh:'V₁ + 着 + V₂',vi:'Vừa … vừa …',huy:'Một lúc hai việc',ct:'V₁ + 着 nói cách thức hoặc trạng thái đi kèm của động tác chính V₂.',s:23},
  renzhi:{zh:'疑问代词 + 也/都',vi:'Ai cũng, gì cũng',huy:'Không trừ một ai',ct:'谁/什么/哪儿/什么时候/怎么 + 都/也: bất kỳ, không có ngoại lệ.',s:45}
},[
  S('s1','我|喜欢|听着音乐|开车','Wǒ xǐhuan tīngzhe yīnyuè kāichē.','Tôi thích vừa nghe nhạc vừa lái xe.','zhe'),
  S('s2','他|拿着伞|走了','Tā názhe sǎn zǒu le.','Anh ấy cầm ô đi rồi.','zhe'),
  S('s3','星期天我|哪儿|都|不去','Xīngqītiān wǒ nǎr dōu bú qù.','Chủ nhật tôi chẳng đi đâu cả.','renzhi'),
  S('s4','他是有名的歌手|，|谁|都|认识他','Tā shì yǒumíng de gēshǒu, shéi dōu rènshi tā.','Anh ấy là ca sĩ nổi tiếng, ai cũng biết anh ấy.','renzhi'),
  S('s5','她|笑着|对我说|：|我找到工作了','Tā xiàozhe duì wǒ shuō: wǒ zhǎodào gōngzuò le.','Cô ấy cười nói với tôi: mình tìm được việc rồi.','zhe'),
  S('s6','这些菜我|什么|也|不想吃','Zhèxiē cài wǒ shénme yě bù xiǎng chī.','Mấy món này tôi chẳng muốn ăn món nào.','renzhi')
],[
  H('h1','Péngyou 朋友','没有公共汽车了，我们怎么回家？','我们只好走着回家。',['我们只好回家着走。~V₁着 chỉ cách thức đứng trước động tác chính: 走着回家.','我们只好走回家着。~着 đứng ngay sau 走.','我们只好着走回家。~着 đứng sau động từ, không đứng trước.'],'zhe'),
  H('h2','Péngyou 朋友','星期天你想去哪儿？','星期天我哪儿也不想去。|我哪儿都不想去。',['星期天我不想哪儿也去。~“哪儿也” đứng trước 不想.','星期天我哪儿不也想去。~也 đứng trước 不.','星期天我也哪儿不想去。~Thứ tự: 哪儿 + 也 + 不.'],'renzhi'),
  H('h3','Péngyou 朋友','你喜欢吃什么水果？','什么水果我都喜欢吃。',['我都喜欢吃什么水果吗。~Đại từ chỉ “bất kỳ” phải đứng trước 都.','什么水果都我喜欢吃。~都 đứng sau chủ ngữ 我.','水果什么我喜欢都吃。~Phải nói 什么水果, và 都 trước 喜欢.'],'renzhi'),
  H('h4','Péngyou 朋友','我什么时候去找你方便？','你什么时候来都可以。',['你都可以什么时候来吗。~“什么时候” đứng trước 都.','你什么时候可以都来。~Thứ tự: 什么时候来 + 都可以.','你来什么时候可以都。~都 đứng trước 可以.'],'renzhi'),
  H('h5','Tóngxué 同学','大家认识他吗？','他很有名，谁都认识他。',['他很有名，谁认识他都。~都 đứng trước động từ.','他很有名，都谁认识他。~谁 đứng trước 都.','他很有名，他都认识谁。~Đảo vị trí làm nghĩa thành “anh ấy quen ai cũng được”.'],'renzhi')
],[
  D('d1','她拿_伞走了。','着|得|吧|吗','V₁ + 着 + (O) + V₂: cầm ô mà đi.','zhe'),
  D('d2','他非常喜欢旅行，_都想去。','哪儿|几个|多少|为什么','哪儿都: đâu cũng.','renzhi'),
  D('d3','他是新来的学生，_都不认识他。','谁|哪儿|几点|多少','谁都不: không ai.','renzhi'),
  D('d4','这儿太吵了，我_都听不见。','什么|为什么|怎么样|几个','什么都听不见: chẳng nghe thấy gì.','renzhi'),
  D('d5','这家药店二十四小时营业，_都开门。','几点|多少|为什么|几个','几点都: giờ nào cũng.','renzhi'),
  D('d6','你们都坐着吃，为什么我一个人_着吃？','站|睡|写|回','站着吃: đứng mà ăn.','zhe')
],[
  T('t1','Mẹ cười nói: “Con về rồi à!”','妈妈|笑着|说|：|你回来了','得|笑了','Māma xiàozhe shuō: nǐ huílái le!','zhe'),
  T('t2','Chủ nhật tôi chẳng muốn đi đâu cả.','星期天我|哪儿|也|不想去','没|什么','Xīngqītiān wǒ nǎr yě bù xiǎng qù.','renzhi'),
  T('t3','Bạn đến lúc nào cũng được.','你|什么时候|来|都|可以','才|吗','Nǐ shénme shíhou lái dōu kěyǐ.','renzhi'),
  T('t4','Hết xe buýt rồi, chúng tôi đành đi bộ về nhà.','没有公共汽车了|，|我们|只好|走着|回家','坐着|只要','Méiyǒu gōnggòng qìchē le, wǒmen zhǐhǎo zǒuzhe huí jiā.','zhe',1)
]),

B('fazhan-sc2',6,'我这里一切都好','Ở chỗ con mọi thứ đều tốt',{
  yue:{zh:'越 A 越 B',vi:'Càng … càng …',huy:'Càng chơi càng hay',ct:'越 A 越 B: mức độ của B thay đổi theo A.',s:22},
  keneng:{zh:'V + 得/不 + C',vi:'Bổ ngữ khả năng',huy:'Làm được hay không',ct:'V + 得/不 + bổ ngữ kết quả hoặc xu hướng: có thể hay không thể đạt kết quả.',s:42},
  tu:{zh:'可能补语词语',vi:'Cụm bổ ngữ khả năng',huy:'Thuộc cụm cố định',ct:'Ôn các cụm V不C hay gặp trong bài bổ sung.',s:60}
},[
  S('s1','汉语|越学|越|有意思','Hànyǔ yuè xué yuè yǒu yìsi.','Tiếng Hán càng học càng thú vị.','yue'),
  S('s2','雨|越下|越大','Yǔ yuè xià yuè dà.','Mưa càng lúc càng to.','yue'),
  S('s3','他|越说|，|我|越|不懂','Tā yuè shuō, wǒ yuè bù dǒng.','Anh ấy càng nói tôi càng không hiểu.','yue'),
  S('s4','行李太多了|，|我一个人|拿不了','Xíngli tài duō le, wǒ yí ge rén ná bu liǎo.','Hành lý nhiều quá, một mình tôi mang không hết.','keneng'),
  S('s5','今天我没带眼镜|，|黑板上的字|看不清','Jīntiān wǒ méi dài yǎnjìng, hēibǎn shang de zì kàn bu qīng.','Hôm nay tôi không đeo kính, chữ trên bảng nhìn không rõ.','keneng'),
  S('s6','他的脚受伤了|，|走|不了了','Tā de jiǎo shòushāng le, zǒu bu liǎo le.','Chân anh ấy bị thương rồi, không đi được nữa.','keneng'),
  S('s7','你|越长|越|漂亮了','Nǐ yuè zhǎng yuè piàoliang le.','Bạn càng lớn càng xinh.','yue')
],[
  H('h1','Māma 妈妈','这个假期你回家吗？','这个假期我回不去了。',['这个假期我不回去得了。~Dạng phủ định: 回不去.','这个假期我回去不了得。~Không thêm 得 ở cuối.','这个假期我不能回得去。~Đã dùng 不能 thì không thêm 得.'],'keneng'),
  H('h2','Péngyou 朋友','这么多饺子，你一个人吃得完吗？','太多了，我一个人吃不完。|我吃不完。',['太多了，我不吃完得。~Phủ định: 不 đứng giữa 吃 và 完.','太多了，我一个人吃完不。~不 đứng trước bổ ngữ 完.','太多了，我吃不得完。~Chỉ nói 吃不完, không thêm 得.'],'keneng'),
  H('h3','Péngyou 朋友','你觉得汉语怎么样？','汉语越学越有意思。',['汉语越有意思越学吗。~A là 学, B là 有意思.','汉语学越有意思越。~越 đứng trước cả hai vế.','汉语越学有意思越。~越 thứ hai đứng trước tính từ.'],'yue'),
  H('h4','Péngyou 朋友','外面的雨小了吗？','没有，雨越下越大。',['没有，雨越来越下大。~越来越 đi với tính từ; ở đây dùng 越下越大.','没有，雨下越大越。~越 đứng trước 下 và trước 大.','没有，雨越大下越。~Thứ tự: 越下 rồi mới 越大.'],'yue'),
  H('h5','Péngyou 朋友','电影里的对话你听得懂吗？','说得太快了，我听不懂。',['说得太快了，我不听懂得。~Phủ định: 听不懂.','说得太快了，我听懂不。~不 đứng giữa 听 và 懂.','说得太快了，我听得不懂。~Không dùng 得 và 不 cùng lúc.'],'keneng')
],[
  D('d1','我的手机_了，你看见了吗？','找不到|睡不着|看不起|吃不惯','找不到: tìm không thấy.','tu'),
  D('d2','雨越下_大。','越|更|很|最','越下越大: càng mưa càng to.','yue'),
  D('d3','我没带眼镜，黑板上的字看_清。','不|没|很|太','看不清: nhìn không rõ.','keneng'),
  D('d4','这本书现在已经_了，你去图书馆借来看看吧。','买不到|睡不着|吃不惯|走不动','买不到: không mua được.','tu'),
  D('d5','就这样办吧，我_更好的办法了。','想不出|忍不住|睡不着|吃不惯','想不出办法: nghĩ không ra cách.','tu'),
  D('d6','听了他的话，同学们都_笑了起来。','忍不住|跟不上|说不清|买不到','忍不住: không nhịn được.','tu')
],[
  T('t1','Tiếng Hán càng học càng thú vị.','汉语|越|学|越|有意思','更|很','Hànyǔ yuè xué yuè yǒu yìsi.','yue'),
  T('t2','Chiếc xe đạp này có sửa được không?','这辆|自行车|修得好|吗','修好得|呢','Zhè liàng zìxíngchē xiū de hǎo ma?','keneng'),
  T('t3','Hội trường này ngồi được 500 người.','这个礼堂|坐得下|五百|个|人','坐下得|很','Zhège lǐtáng zuò de xià wǔbǎi ge rén.','keneng'),
  T('t4','Hôm qua anh ấy hai giờ mới ngủ, sáng nay sao mà dậy nổi?','他|昨天两点|才睡|，|今天早上|怎么|起得来|呢','就睡|起不来','Tā zuótiān liǎng diǎn cái shuì, jīntiān zǎoshang zěnme qǐ de lái ne?','keneng',1)
]),

B('fazhan-sc2',7,'我要去埃及','Tôi muốn đến Ai Cập',{
  qilai:{zh:'V/Adj + 起来',vi:'Bắt đầu và tiếp diễn',huy:'Khởi động nào',ct:'V/Adj + 起来: bắt đầu và tiếp tục. Có tân ngữ thì đặt giữa 起 và 来.',s:34},
  shenme:{zh:'V + 什么',vi:'Ngăn cản, phủ định',huy:'Thôi ngay đi',ct:'V + 什么 (+ O): không phải câu hỏi mà là ngăn cản, khuyên đừng làm.',s:35},
  deliao:{zh:'V + 得了/不了',vi:'Được hay không được',huy:'Lượng sức mình',ct:'V + 得了/不了 (liǎo): có thể hoặc không thể làm, hoặc làm hết.',s:52},
  xiaqu:{zh:'V/Adj + 下去',vi:'Tiếp tục',huy:'Kiên trì đến cùng',ct:'V/Adj + 下去: việc đã bắt đầu và sẽ còn tiếp tục.',s:53}
},[
  S('s1','听了我的话|，|她|笑了起来','Tīngle wǒ de huà, tā xiàole qǐlái.','Nghe tôi nói, cô ấy bật cười.','qilai'),
  S('s2','他|高兴得|唱起|歌来','Tā gāoxìng de chàngqǐ gē lái.','Anh ấy vui đến mức hát lên.','qilai'),
  S('s3','她|不想|说下去','Tā bù xiǎng shuō xiàqù.','Cô ấy không muốn nói tiếp.','xiaqu'),
  S('s4','最近天气|热|起来了','Zuìjìn tiānqì rè qǐlái le.','Dạo này trời bắt đầu nóng lên.','qilai'),
  S('s5','这么难听的歌|，|我|听|不下去','Zhème nántīng de gē, wǒ tīng bu xiàqù.','Bài hát khó nghe thế này, tôi nghe không nổi nữa.','xiaqu'),
  S('s6','这么多菜|，|咱们肯定|吃不了','Zhème duō cài, zánmen kěndìng chī bu liǎo.','Nhiều món thế này, chắc chắn chúng ta ăn không hết.','deliao')
],[
  H('h1','Péngyou 朋友','听了你的话，她怎么样了？','她笑了起来。',['她起来笑了吗。~起来 đứng sau động từ 笑.','她笑起了来。~了 đứng trước 起来: 笑了起来.','她起笑来了。~起来 đi sau động từ.'],'qilai'),
  H('h2','Péngyou 朋友','这个工作你还想做吗？','太累了，我不想干下去了。',['太累了，我不想下去干了。~下去 đứng sau động từ 干.','太累了，我下去不想干了。~下去 đi liền sau 干.','太累了，我不干想下去了。~不想 đứng trước 干下去.'],'xiaqu'),
  H('h3','Lǎoshī 老师','明天的活动他来吗？','他病了，来不了。',['他病了，不来了得。~Nói 来不了 (không đến được).','他病了，来了不。~不 đứng giữa 来 và 了.','他病了，来得不了。~Không dùng 得 và 不 cùng lúc.'],'deliao'),
  H('h4','Háizi 孩子','爸爸，我在看地图呢。','看什么地图！快烧火！',['看地图什么！快烧火！~什么 đứng ngay sau động từ.','什么看地图！快烧火！~Mẫu là V + 什么 + O.','看地图吗什么！快烧火！~Không thêm 吗: đây không phải câu hỏi.'],'shenme'),
  H('h5','Péngyou 朋友','外语这么难，你还学吗？','虽然很难，但是我还要学下去。',['虽然很难，但是我还要下去学。~下去 đứng sau động từ 学.','虽然很难，但是我还学要下去。~要 đứng trước động từ.','虽然很难，但是我下去还要学。~下去 đi liền sau 学.'],'xiaqu')
],[
  D('d1','听了我的话，她笑了_。','起来|出去|回来|过去','笑了起来: bật cười.','qilai'),
  D('d2','他高兴得唱起歌_。','来|去|过|上','Có tân ngữ: V + 起 + O + 来.','qilai'),
  D('d3','都快迟到了，还吃_！','什么|怎么|哪里|几时','还吃什么: còn ăn uống gì nữa.','shenme'),
  D('d4','车坏了，开_，我们走着去吧。','不了|得了|起来|下去','开不了: không lái được.','deliao'),
  D('d5','虽然汉语很难，可是我还会坚持学_。','下去|回来|过去|进来','学下去: học tiếp.','xiaqu'),
  D('d6','这么多啤酒，你一个人喝得_吗？','了|地|的|吧','喝得了: uống hết được.','deliao')
],[
  T('t1','Dạo này trời bắt đầu nóng lên.','最近|热|起来|了','下去|很','Zuìjìn rè qǐlái le.','qilai'),
  T('t2','Tôi không muốn xem tiếp nữa.','我|不想|看下去|了','起来|没','Wǒ bù xiǎng kàn xiàqù le.','xiaqu'),
  T('t3','Nhiều thế này, chắc chắn chúng ta ăn không hết.','这么多|，|我们肯定|吃不了','没吃|得了','Zhème duō, wǒmen kěndìng chī bu liǎo.','deliao'),
  T('t4','Anh ấy vui đến mức hát lên, chúng tôi cũng bật cười.','他|高兴得|唱起歌来|，|我们|也|笑了起来','唱起来歌|下去','Tā gāoxìng de chàngqǐ gē lái, wǒmen yě xiàole qǐlái.','qilai',1)
]),

B('fazhan-sc2',8,'旧梦','Giấc mơ xưa',{
  bi:{zh:'A 比 B + Adj',vi:'Câu so sánh 比',huy:'So đâu trúng đó',ct:'A 比 B + Adj: không thêm 很, 非常, 太. Phủ định: A 没有 B + Adj.',s:28},
  shuliang:{zh:'A 比 B + Adj + 数量',vi:'Hơn bao nhiêu',huy:'Đo đếm rõ ràng',ct:'Mức chênh lệch đứng sau tính từ: 一点儿, 得多, 多了, 五岁.',s:29},
  geng:{zh:'A 比 B + 还/更 + Adj',vi:'Còn hơn',huy:'Hơn nữa, hơn mãi',ct:'还/更 + Adj: B đã đạt mức nào đó, A còn hơn thế; không thêm 一点儿, 得多.',s:56}
},[
  S('s1','今天|比|昨天|冷','Jīntiān bǐ zuótiān lěng.','Hôm nay lạnh hơn hôm qua.','bi'),
  S('s2','弟弟|没有|我|高','Dìdi méiyǒu wǒ gāo.','Em trai không cao bằng tôi.','bi'),
  S('s3','姐姐|比|弟弟|大|五岁','Jiějie bǐ dìdi dà wǔ suì.','Chị gái hơn em trai năm tuổi.','shuliang'),
  S('s4','北京|比|上海|凉快|多了','Běijīng bǐ Shànghǎi liángkuai duō le.','Bắc Kinh mát hơn Thượng Hải nhiều.','shuliang'),
  S('s5','这个月|比|上个月|更|忙','Zhège yuè bǐ shàng ge yuè gèng máng.','Tháng này còn bận hơn tháng trước.','geng'),
  S('s6','我|比|姐姐|睡得晚','Wǒ bǐ jiějie shuì de wǎn.','Tôi ngủ muộn hơn chị.','bi')
],[
  H('h1','Péngyou 朋友','今天天气比昨天冷吗？','今天比昨天冷多了。',['今天比昨天很冷。~Câu 比 không dùng 很.','今天冷比昨天。~比 + B đứng trước tính từ.','今天很比昨天冷。~Không thêm 很 trước 比.'],'shuliang'),
  H('h2','Péngyou 朋友','你和你弟弟谁高？','弟弟没有我高。',['弟弟不有我高。~Phủ định so sánh dùng 没有.','弟弟比我没高。~Mẫu: A 没有 B + Adj.','弟弟高没有我。~Tính từ đứng cuối câu.'],'bi'),
  H('h3','Lǎoshī 老师','你姐姐比你大几岁？','她比我大五岁。',['她比我五岁大。~Số lượng đứng sau tính từ.','她大比我五岁。~比我 đứng trước 大.','她比大我五岁。~Mẫu: A 比 B + Adj + số lượng.'],'shuliang'),
  H('h4','Péngyou 朋友','昨天很暖和，今天呢？','今天比昨天还暖和。|今天比昨天更暖和。',['今天更比昨天暖和一点儿。~更 đứng sau “比昨天” và không thêm 一点儿.','今天比昨天更暖和得多。~Đã dùng 更 thì không thêm 得多.','今天比昨天暖和更。~更 đứng trước tính từ.'],'geng'),
  H('h5','Péngyou 朋友','这儿的东西贵不贵？','这儿的东西比我们那儿便宜多了。',['这儿的东西比我们那儿很便宜。~Câu 比 không dùng 很.','这儿的东西便宜比我们那儿多了。~比 + B đứng trước tính từ.','这儿的东西比我们那儿多了便宜。~多了 đứng sau tính từ.'],'shuliang')
],[
  D('d1','他_我努力。','比|被|把|从','A 比 B + Adj: so sánh hơn.','bi'),
  D('d2','我个子高，弟弟个子矮，弟弟_我高。','没有|很|最|太','A 没有 B + Adj: A không bằng B.','bi'),
  D('d3','长江比黄河长_。','一点儿|很|非常|太','Hơn một chút: Adj + 一点儿.','shuliang'),
  D('d4','这个故事很有意思，那个故事比这个_有意思。','更|很|太|非常','更 + Adj: còn hơn.','geng'),
  D('d5','这儿的东西比我们国家便宜_了。','多|很|太|非常','Hơn nhiều: Adj + 多了.','shuliang'),
  D('d6','他比我多喝了三_啤酒。','瓶|岁|头|件','Lượng từ của bia: 瓶.','shuliang')
],[
  T('t1','Chị gái hơn em trai năm tuổi.','姐姐|比|弟弟|大|五岁','很|多','Jiějie bǐ dìdi dà wǔ suì.','shuliang'),
  T('t2','Tiếng Hán của tôi không giỏi bằng của anh ấy.','我的汉语|没有|他的|好','比|很','Wǒ de Hànyǔ méiyǒu tā de hǎo.','bi'),
  T('t3','Bắc Kinh mát hơn Thượng Hải nhiều.','北京|比|上海|凉快|多了','很|一些','Běijīng bǐ Shànghǎi liángkuai duō le.','shuliang'),
  T('t4','Hôm qua ấm hơn hôm kia, hôm nay còn ấm hơn nữa.','昨天|比|前天|暖和|，|今天|比|昨天|还|暖和','很|太','Zuótiān bǐ qiántiān nuǎnhuo, jīntiān bǐ zuótiān hái nuǎnhuo.','geng',1)
]),

B('fazhan-sc2',9,'爱的教育','Giáo dục bằng tình yêu',{
  rang:{zh:'让 / 叫 + 人 + V',vi:'Câu kiêm ngữ 让/叫',huy:'Bảo đâu làm đó',ct:'A + 让/叫 + B + V: A bảo / để B làm gì. Phủ định: 不让、没让 (không phải 让不).',s:25},
  tebieshi:{zh:'……，特别是……',vi:'Đặc biệt là',huy:'Điểm mặt chỉ tên',ct:'Nói ý chung trước, sau đó 特别是 + một đối tượng nổi bật nhất trong số đó.',s:26},
  buru:{zh:'A 不如 B (+ Adj)',vi:'A không bằng B',huy:'Thua một bậc',ct:'A 不如 B + Adj: A không bằng B; không thêm 很、非常 trước tính từ.',s:50},
  you:{zh:'A 有 B 这么/那么 + Adj',vi:'A bằng B',huy:'Ngang tài ngang sức',ct:'A 有 B + 这么/那么 + Adj: A đạt mức như B. Phủ định: A 没有 B 那么 + Adj.',s:51}
},[
  S('s1','老师|让|每个人|在纸上|写|一个数字','Lǎoshī ràng měi ge rén zài zhǐ shang xiě yí ge shùzì.','Cô giáo bảo mỗi người viết một con số lên giấy.','rang'),
  S('s2','妈妈|不让|我|一个人|去','Māma bú ràng wǒ yí ge rén qù.','Mẹ không cho tôi đi một mình.','rang'),
  S('s3','大家|都|很喜欢|她|，|特别是|男同学','Dàjiā dōu hěn xǐhuan tā, tèbié shì nán tóngxué.','Mọi người đều rất thích cô ấy, đặc biệt là các bạn nam.','tebieshi'),
  S('s4','我的汉语|不如|他|好','Wǒ de Hànyǔ bùrú tā hǎo.','Tiếng Hán của tôi không giỏi bằng anh ấy.','buru'),
  S('s5','坐公共汽车|不如|骑自行车|快','Zuò gōnggòng qìchē bùrú qí zìxíngchē kuài.','Đi xe buýt không nhanh bằng đi xe đạp.','buru'),
  S('s6','现在|谁|有|我|这么|幸福','Xiànzài shéi yǒu wǒ zhème xìngfú?','Bây giờ ai hạnh phúc được như tôi?','you')
],[
  H('h1','Péngyou 朋友','你怎么不去看电影？','妈妈不让我去。|我妈妈不让我去。',['妈妈让不我去。~不 đứng trước 让: 不让.','妈妈不让去我。~Mẫu: 让 + người + V.'],'rang'),
  H('h2','Lǎoshī 老师','你喜欢吃水果吗？','喜欢，特别是苹果。',['喜欢，是特别苹果。~Đúng thứ tự là 特别是.','特别是喜欢，苹果。~特别是 đứng ở vế sau, trước đối tượng được nhấn mạnh.'],'tebieshi'),
  H('h3','Péngyou 朋友','你和你哥哥谁跑得快？','我跑得不如哥哥快。|我不如哥哥跑得快。',['我跑得不如快哥哥。~Tính từ đứng cuối: 不如 + B + Adj.','我比不如哥哥快。~Không dùng 比 cùng 不如.'],'buru'),
  H('h4','Péngyou 朋友','你的汉语跟他一样好吗？','我的汉语不如他好。|我的汉语没有他好。',['我的汉语不如好他。~Mẫu: A 不如 B + Adj.','我的汉语不如他很好。~Câu so sánh không dùng 很.'],'buru'),
  H('h5','Péngyou 朋友','你弟弟多高了？','他已经有我这么高了。',['他已经有这么我高了。~Mẫu: 有 + B + 这么 + Adj.','他已经有我这么很高了。~Không thêm 很 trước tính từ.'],'you'),
  H('h6','Péngyou 朋友','北京的冬天冷吗？','冷，可是没有哈尔滨那么冷。',['冷，可是没有那么哈尔滨冷。~那么 đứng sau B, trước tính từ.','冷，可是不有哈尔滨那么冷。~Phủ định của 有 là 没有.'],'you')
],[
  D('d1','医生_他多休息。','让|被|把|给','让 + người + V: bảo ai làm gì.','rang'),
  D('d2','我们班的同学都很努力，_是安娜。','特别|非常|最|很','特别是: nhấn mạnh một người trong số đó.','tebieshi'),
  D('d3','我的汉字写得_你好看。','不如|很|太|最','不如 + B + Adj: không bằng B.','buru'),
  D('d4','他已经有爸爸_高了。','那么|多么|什么|怎么','有 + B + 那么/这么 + Adj: bằng B.','you'),
  D('d5','这个房间_那个房间大。','没有|不|别|很','Phủ định của 有……那么: 没有 + B + Adj.','you'),
  D('d6','这件事_我很感动。','让|被|把|从','让 + người + cảm xúc: khiến ai thấy thế nào.','rang')
],[
  T('t1','Mẹ không cho tôi xem tivi.','妈妈|不让|我|看电视','被|把','Māma bú ràng wǒ kàn diànshì.','rang'),
  T('t2','Tôi thích hoa quả, đặc biệt là táo.','我|喜欢|水果|，|特别是|苹果','最|很','Wǒ xǐhuan shuǐguǒ, tèbié shì píngguǒ.','tebieshi'),
  T('t3','Tôi hát không hay bằng cô ấy.','我|唱得|不如|她|好','比|很','Wǒ chàng de bùrú tā hǎo.','buru'),
  T('t4','Em trai đã cao bằng tôi, nhưng vẫn chưa cao bằng anh trai.','弟弟|已经|有|我|这么|高|了|，|可是|还|没有|哥哥|那么|高','比|很','Dìdi yǐjīng yǒu wǒ zhème gāo le, kěshì hái méiyǒu gēge nàme gāo.','you',1)
]),

B('fazhan-sc2',10,'快乐，其实很简单','Niềm vui thật ra rất đơn giản',{
  yimm:{zh:'一M一M（地）+ V',vi:'Lần lượt từng cái một',huy:'Đâu ra đấy',ct:'一 + lượng từ + 一 + lượng từ (+ 地) + V: làm lần lượt từng đơn vị; đứng trước động từ.',s:27},
  yitian:{zh:'一天比一天 + Adj',vi:'Ngày càng',huy:'Mỗi ngày một khá',ct:'一天/一年/一次 + 比 + 一天/一年/一次 + Adj / VP: thay đổi dần; không thêm 很.',s:28},
  dongliang:{zh:'V + 动量补语',vi:'Bổ ngữ chỉ số lần',huy:'Đếm không sót',ct:'V (+ 过/了) + đại từ + số lần; V (+ 了) + số lần + danh từ: 见过他两次、看了一遍课文.',s:45},
  tu:{zh:'补充练习 · 使',vi:'A 使 B + cảm xúc',huy:'Giỏi từ vựng',ct:'A 使 B + Adj / VP: A làm cho B thế nào; không dùng để sai bảo.',s:63}
},[
  S('s1','她|一张一张地|打印|文件','Tā yì zhāng yì zhāng de dǎyìn wénjiàn.','Cô ấy in tài liệu từng tờ một.','yimm'),
  S('s2','请|大家|一个一个地|上车','Qǐng dàjiā yí ge yí ge de shàng chē.','Mời mọi người lên xe từng người một.','yimm'),
  S('s3','天气|一天比一天|冷|了','Tiānqì yì tiān bǐ yì tiān lěng le.','Trời ngày một lạnh hơn.','yitian'),
  S('s4','她的汉语|一年比一年|流利','Tā de Hànyǔ yì nián bǐ yì nián liúlì.','Tiếng Hán của cô ấy mỗi năm một lưu loát.','yitian'),
  S('s5','我|以前|见过|他|两次','Wǒ yǐqián jiànguo tā liǎng cì.','Trước đây tôi đã gặp anh ấy hai lần.','dongliang'),
  S('s6','这个消息|使|全家人|很高兴','Zhège xiāoxi shǐ quán jiā rén hěn gāoxìng.','Tin này làm cả nhà rất vui.','tu')
],[
  H('h1','Péngyou 朋友','你怎么记汉字？','我把汉字一个一个地写在卡片上。',['我把汉字写一个一个地在卡片上。~Cụm lặp lượng từ đứng trước động từ.','我一个一个地写把汉字在卡片上。~把 + O đứng trước cụm 一个一个地.'],'yimm'),
  H('h2','Lǎoshī 老师','学过的课文你都复习了吗？','我一篇一篇地都复习了。',['我都复习了一篇一篇地。~Trạng ngữ không đứng sau động từ.','我一篇地一篇都复习了。~地 đặt sau cả cụm 一篇一篇.'],'yimm'),
  H('h3','Péngyou 朋友','你觉得马丁的发音进步了吗？','进步了，他的发音一天比一天好。',['进步了，他的发音一天比一天很好。~Không thêm 很 trước tính từ.','进步了，他的发音好一天比一天。~Tính từ đứng sau 一天比一天.'],'yitian'),
  H('h4','Péngyou 朋友','这里的环境变好了吧？','是啊，这里的环境一年比一年好。',['是啊，这里的环境一年好比一年。~Mẫu: 一年比一年 + Adj.','是啊，这里的环境比一年一年好。~Thứ tự là 一年比一年.'],'yitian'),
  H('h5','Péngyou 朋友','你见过他吗？','见过，我见过他两次。',['见过，我见过两次他。~Đại từ đứng trước số lần: 见过他两次.','见过，我两次见过他了吗。~Số lần đứng sau động từ; câu trả lời không dùng 吗.'],'dongliang'),
  H('h6','Péngyou 朋友','他不好意思了？','可不是嘛，他的脸红了好一阵子。',['可不是嘛，他的脸好一阵子红了他。~Bổ ngữ thời lượng đứng sau 红了.','可不是嘛，他的脸好一阵子了红。~了 đứng ngay sau 红.'],'dongliang')
],[
  D('d1','她要一张一张_打印文件。','地|得|的','Cụm lặp làm trạng ngữ: 一张一张地 + V.','yimm'),
  D('d2','天气一天_一天暖和了。','比|跟|像','一天比一天 + Adj: ngày càng.','yitian'),
  D('d3','爷爷的身体一天比一天好_。','了|吗|过','Thay đổi đã xảy ra: thêm 了 ở cuối.','yitian'),
  D('d4','请你等一_。','下|张|本','等一下: đợi một chút.','dongliang'),
  D('d5','昨天学过的课文，我又看了一_。','遍|级|台','看一遍: xem một lượt.','dongliang'),
  D('d6','工作_我快乐。','使|被|把','A 使 B + Adj: A làm cho B thế nào.','tu')
],[
  T('t1','Mọi người leo lên núi từng bước một.','大家|一步一步地|往山上|爬','得|的','Dàjiā yí bù yí bù de wǎng shān shang pá.','yimm'),
  T('t2','Cuộc sống của các con ngày một tốt hơn.','孩子们的生活|一天比一天|好','很|更','Háizimen de shēnghuó yì tiān bǐ yì tiān hǎo.','yitian'),
  T('t3','Tôi lại xem một lượt bài khóa.','我|又|看了|一遍|课文','次数|过','Wǒ yòu kàn le yí biàn kèwén.','dongliang'),
  T('t4','Một lời dịu dàng khiến chúng ta vui một hồi.','一句温柔的话|使|我们|高兴|一阵子','被|把','Yí jù wēnróu de huà shǐ wǒmen gāoxìng yízhènzi.','dongliang',1)
]),

B('fazhan-sc2',11,'书本里的蚂蚁','Chú kiến trong sách',{
  shenme:{zh:'谁 / 什么 / 哪儿（不定指）',vi:'Đại từ nghi vấn không để hỏi',huy:'Hỏi mà không hỏi',ct:'谁 / 什么 / 哪儿 / 哪天 chỉ người, vật, nơi, lúc chưa rõ hoặc không cần nói rõ: 想吃点儿什么吗？',s:24},
  jiu:{zh:'……什么就……什么',vi:'Gì … thì … nấy',huy:'Hô ứng ăn ý',ct:'Hai đại từ nghi vấn giống nhau ở hai vế, cùng chỉ một người / vật / nơi / cách: 你吃什么，我就吃什么。',s:25},
  chulai:{zh:'V + 出来',vi:'Nhận ra, tạo ra',huy:'Mắt tinh tai thính',ct:'V + 出来: qua hành động mà nhận ra điều chưa rõ hoặc làm cái mới xuất hiện; không làm được thì V + 不 + 出来.',s:44},
  tu:{zh:'补充练习 · 再也不',vi:'Không bao giờ … nữa',huy:'Nói là làm',ct:'再也不 + V + 了: từ nay không lặp lại nữa.',s:64}
},[
  S('s1','它|好像|听到|谁|在说话','Tā hǎoxiàng tīngdào shéi zài shuō huà.','Nó dường như nghe thấy ai đó đang nói.','shenme'),
  S('s2','我们|找|哪儿|坐一会儿|吧','Wǒmen zhǎo nǎr zuò yíhuìr ba.','Mình tìm chỗ nào ngồi một lát đi.','shenme'),
  S('s3','你|想怎么写|就|怎么写','Nǐ xiǎng zěnme xiě jiù zěnme xiě.','Bạn muốn viết thế nào thì viết thế ấy.','jiu'),
  S('s4','哪个班人少|我|就去|哪个班','Nǎge bān rén shǎo, wǒ jiù qù nǎge bān.','Lớp nào ít người thì tôi vào lớp đó.','jiu'),
  S('s5','我|想出来|一个|好办法','Wǒ xiǎng chūlai yí ge hǎo bànfǎ.','Tôi nghĩ ra một cách hay.','chulai'),
  S('s6','从此|他|再也不|迟到|了','Cóngcǐ tā zài yě bù chídào le.','Từ đó anh ấy không bao giờ đến muộn nữa.','tu')
],[
  H('h1','Péngyou 朋友','你饿吗？','有点儿饿，我想吃点儿什么。',['有点儿饿，什么我想吃点儿。~Đại từ không để hỏi đứng ở vị trí tân ngữ, sau 吃点儿.','有点儿饿，我什么想吃点儿。~什么 đứng sau 吃点儿, không đứng trước động từ.'],'shenme'),
  H('h2','Péngyou 朋友','我们不知道怎么走，怎么办？','我们找谁问问吧。',['我们谁找问问吧。~谁 là tân ngữ của 找: 找谁问问.','我们问问找谁吧。~Thứ tự: 找谁 rồi mới 问问.'],'shenme'),
  H('h3','Péngyou 朋友','你想吃什么？','你吃什么，我就吃什么。',['你吃什么，就我吃什么。~就 đứng sau chủ ngữ: 我就.','你吃什么，我就吃这个。~Vế sau phải lặp lại 什么.'],'jiu'),
  H('h4','Péngyou 朋友','我们去哪儿玩儿？','今天我们哪儿热闹去哪儿。',['今天我们热闹哪儿去哪儿。~哪儿 đứng trước 热闹: 哪儿热闹.','今天我们哪儿热闹哪儿去。~Vế sau: 去 + 哪儿.'],'jiu'),
  H('h5','Péngyou 朋友','外边谁在说话？','我听出来了，是小王的声音。',['我出来听了，是小王的声音。~出来 đứng sau động từ: 听出来.','我听了出来，是小王的声音。~了 đứng sau 出来: 听出来了.'],'chulai'),
  H('h6','Péngyou 朋友','看看我是谁？不认识我了？','你变化太大了，我都认不出来了。',['你变化太大了，我都不认出来了。~Không nhận ra được: V + 不 + 出来.','你变化太大了，我都认出不来了。~不 đứng giữa 认 và 出来.'],'chulai')
],[
  D('d1','你想喝点儿_吗？','什么|怎么|多少','喝点儿什么: uống chút gì đó.','shenme'),
  D('d2','你_天有时间，到我家来玩儿吧。','哪|那|几个','哪天: hôm nào đó.','shenme'),
  D('d3','你喜欢什么，_买什么吧。','就|才|也','……什么就……什么: gì thì nấy.','jiu'),
  D('d4','它喜欢去哪儿就去_。','哪儿|这儿|那儿','Vế sau lặp lại đúng đại từ 哪儿.','jiu'),
  D('d5','她仔细看了看，才看_，那是一个字。','出来|下去|上去','看出来: nhìn mà nhận ra.','chulai'),
  D('d6','喝了那么多酒，头疼得很，我再_不喝了。','也|还|又','再也不 …… 了: không bao giờ nữa.','tu')
],[
  T('t1','Bạn muốn uống chút gì không?','你|想喝|点儿|什么|吗','怎么|多少','Nǐ xiǎng hē diǎnr shénme ma?','shenme'),
  T('t2','Ai biết thì người đó trả lời.','谁知道|谁|就|回答','什么|才','Shéi zhīdào shéi jiù huídá.','jiu'),
  T('t3','Tôi không nghe ra là giọng ai.','我|听不出来|是|谁的|声音','不听出来|什么','Wǒ tīng bu chūlai shì shéi de shēngyīn.','chulai'),
  T('t4','Cô bé không bao giờ phải mua truyện khác nữa.','小女孩儿|再也不用|买|别的|故事书|了','没|过','Xiǎo nǚháir zài yě bú yòng mǎi bié de gùshi shū le.','tu',1)
]),

B('fazhan-sc2',12,'是“枕头”，不是“针头”','Là “cái gối”, không phải “kim tiêm”',{
  laishuo:{zh:'对……来说',vi:'Đối với … mà nói',huy:'Góc nhìn riêng',ct:'对 + người / đối tượng + 来说: nêu ý kiến từ góc nhìn của đối tượng đó.',s:26},
  bacheng:{zh:'把 + A + V成 + B',vi:'Biến A thành B',huy:'Biến hoá khéo',ct:'S + 把 + A + V 成 + B: qua hành động, A thành ra B (đổi hoặc nhầm thành).',s:27},
  fanwen:{zh:'反问句',vi:'Câu hỏi tu từ',huy:'Hỏi mà khẳng định',ct:'不是……吗 = khẳng định; 有这么……吗 / 能……吗 = phủ định. Không cần trả lời.',s:48},
  tu:{zh:'补充练习 · 明明',vi:'Rõ ràng là … (mà lại)',huy:'Bắt bài tài tình',ct:'S + 明明 + V，却 / 怎么……: sự thật hiển nhiên mà vế sau lại trái ngược.',s:66}
},[
  S('s1','对我来说|汉语的四声|真是|太难了','Duì wǒ lái shuō, Hànyǔ de sìshēng zhēn shì tài nán le.','Đối với tôi, bốn thanh tiếng Trung thật quá khó.','laishuo'),
  S('s2','对孩子们来说|玩儿|是|最高兴的事','Duì háizimen lái shuō, wánr shì zuì gāoxìng de shì.','Với trẻ con, chơi là chuyện vui nhất.','laishuo'),
  S('s3','我|把|“被子”|说成|“杯子”了','Wǒ bǎ “bèizi” shuōchéng “bēizi” le.','Tôi nói “chăn” thành “cốc” mất rồi.','bacheng'),
  S('s4','理发师|把|我的头发|剪成|板寸了','Lǐfàshī bǎ wǒ de tóufa jiǎnchéng bǎncùn le.','Thợ cắt tóc tôi thành đầu đinh.','bacheng'),
  S('s5','你|不是|做得很好|吗','Nǐ bú shì zuò de hěn hǎo ma?','Chẳng phải bạn làm rất tốt sao?','fanwen'),
  S('s6','他|明明知道|却|说不知道','Tā míngmíng zhīdào, què shuō bù zhīdào.','Anh ấy rõ ràng biết mà lại nói không.','tu')
],[
  H('h1','Péngyou 朋友','英语和法语哪个难？','对我来说，法语更难。',['我对来说，法语更难。~对 đứng trước người: 对我来说.','对我说来，法语更难说。~Cụm cố định là 对……来说.'],'laishuo'),
  H('h2','Péngyou 朋友','健康和金钱哪个更重要？','对我来说，健康更重要。',['对我来说，健康很更重要。~Không dùng 很 trước 更.','健康对来说我更重要。~我 nằm giữa 对 và 来说.'],'laishuo'),
  H('h3','Lǎoshī 老师','你怎么闹笑话了？','我把“被子”说成“杯子”了。',['我说把“被子”成“杯子”了。~把 + A đứng trước động từ: 把“被子”说成.','我把“被子”成说“杯子”了。~成 đứng ngay sau động từ: 说成.'],'bacheng'),
  H('h4','Péngyou 朋友','你的头发怎么了？','理发师把我的头发剪成板寸了！',['理发师把我的头发成剪板寸了！~Phải là V + 成: 剪成.','理发师剪成把我的头发板寸了！~把 + O đứng trước 剪成.'],'bacheng'),
  H('h5','Péngyou 朋友','我的手机找不到了。','你看，桌子上不是你的手机吗？',['你看，桌子上不是你的手机。~Câu hỏi tu từ 不是…… cần 吗.','你看，桌子上是不你的手机吗？~Phải là 不是.'],'fanwen'),
  H('h6','Péngyou 朋友','这么多菜，再点一个吧。','这么多，我们吃得了吗？',['这么多，我们吃了得吗？~Bổ ngữ khả năng: V + 得了.','这么多，我们得吃了吗？~得 đứng sau động từ: 吃得了.'],'fanwen')
],[
  D('d1','_我来说，学汉字最难。','对|给|跟','对……来说: đối với … mà nói.','laishuo'),
  D('d2','对外国人_说，拼音很有用。','来|去|过','Cụm cố định 对……来说.','laishuo'),
  D('d3','请把汉语翻译_英语。','成|得|过','把 + A + 翻译成 + B.','bacheng'),
  D('d4','我把“十四”说成“四十”_。','了|吗|过','Sự việc đã xảy ra: thêm 了.','bacheng'),
  D('d5','我不是告诉你了_？','吗|吧|呢','不是……吗: chẳng phải … sao.','fanwen'),
  D('d6','词典_放在桌子上，怎么不见了？','明明|明白|明天','明明: rõ ràng là (mà lại…).','tu')
],[
  T('t1','Với tôi, đây là việc rất quan trọng.','对我来说|这|是|一件|大事','跟|说来','Duì wǒ lái shuō, zhè shì yí jiàn dàshì.','laishuo'),
  T('t2','Anh ấy nhuộm tóc thành màu đỏ.','他|把|头发|染成了|红色','被|得','Tā bǎ tóufa rǎnchéng le hóngsè.','bacheng'),
  T('t3','Có cửa hàng nào kỳ lạ thế không?','有|这么|奇怪的|商店|吗','呢|很','Yǒu zhème qíguài de shāngdiàn ma?','fanwen'),
  T('t4','Bạn rõ ràng đã thấy, sao không nói?','你|明明|看见了|为什么|不说','明白|没','Nǐ míngmíng kànjiàn le, wèi shénme bù shuō?','tu',1)
]),

B('fazhan-sc2',13,'中国来信改变了我的生活','Bức thư từ Trung Quốc đổi đời tôi',{
  chule:{zh:'除了……以外',vi:'Ngoài / trừ … ra',huy:'Thêm bớt tài tình',ct:'除了 A（以外），还 / 也……: cộng thêm. 除了 A（以外），都……: loại A ra.',s:22},
  bushi:{zh:'不是 A 就是 B',vi:'Không A thì B',huy:'Đoán trúng một trong hai',ct:'Một trong hai A, B chắc chắn đúng. Khác 不是……而是…….',s:23},
  chongdie:{zh:'名量词重叠',vi:'Lặp danh từ, lượng từ',huy:'Ai cũng như ai',ct:'人人 / 个个 / 天天 = mỗi, tất cả; thường đi với 都, không làm tân ngữ.',s:44},
  tu:{zh:'由于 · 连忙 · 并且',vi:'Do, vội, hơn nữa',huy:'Chữ nghĩa trôi chảy',ct:'由于 + nguyên nhân; 连忙 chỉ việc đã xảy ra; 并且 nối hai động từ.',s:14}
},[
  S('s1','除了汉语以外|他|还|会|法语','Chúle Hànyǔ yǐwài, tā hái huì Fǎyǔ.','Ngoài tiếng Trung, anh ấy còn biết tiếng Pháp.','chule'),
  S('s2','除了我以外|别人|都|参加|考试了','Chúle wǒ yǐwài, biérén dōu cānjiā kǎoshì le.','Trừ tôi ra, người khác đều dự thi.','chule'),
  S('s3','周末|他|不是|睡觉|就是上网','Zhōumò tā bú shì shuìjiào jiù shì shàng wǎng.','Cuối tuần anh ấy không ngủ thì lên mạng.','bushi',1),
  S('s4','我的朋友|个个|都|喜欢|开玩笑','Wǒ de péngyou gègè dōu xǐhuan kāi wánxiào.','Bạn tôi ai cũng thích đùa.','chongdie'),
  S('s5','由于天气不好|比赛|改到|明天','Yóuyú tiānqì bù hǎo, bǐsài gǎi dào míngtiān.','Do thời tiết xấu, trận đấu dời sang mai.','tu'),
  S('s6','听到铃声|我|连忙|拿起|电话','Tīngdào língshēng, wǒ liánmáng náqǐ diànhuà.','Nghe chuông, tôi vội nhấc máy.','tu')
],[
  H('h1','Péngyou 朋友','他都会什么外语？','他除了汉语以外，还会英语和法语。',['他除了汉语以外，都会英语和法语。~Bổ sung thêm dùng 还, không dùng 都.','他还除了汉语以外，会英语和法语。~还 đứng sau chủ ngữ ở vế sau.'],'chule'),
  H('h2','Péngyou 朋友','你们什么时候休息？','除了星期天以外，我们哪天都不休息。',['除了星期天以外，我们哪天还不休息。~Loại trừ dùng 都.','星期天除了以外，我们都不休息。~除了……以外 kẹp từ ở giữa.'],'chule'),
  H('h3','Péngyou 朋友','他现在在哪儿？','他不是在宿舍，就是在图书馆。',['他不是在宿舍，还是在图书馆。~不是 đi với 就是.','他就是在宿舍，不是在图书馆。~Thứ tự: 不是 A 就是 B.'],'bushi'),
  H('h4','Lǎoshī 老师','你们班谁喜欢看电影？','我们个个都喜欢看电影。',['我们喜欢看电影个个。~个个 đứng trước 都 + động từ.','我们一个个不喜欢都看电影。~Câu sai trật tự.'],'chongdie'),
  H('h5','Lǎoshī 老师','你为什么上网请求帮助？','由于我不了解中国，只好请别人帮忙。',['我不了解中国由于，只好请别人帮忙。~由于 đứng đầu vế nguyên nhân.','由于只好请别人帮忙，我不了解中国。~Vế sau 由于 phải là nguyên nhân.'],'tu'),
  H('h6','Péngyou 朋友','看到那封信以后，你做什么了？','我连忙打开看。',['我打开连忙看。~连忙 đứng trước động từ.','你连忙打开看吧！~连忙 không dùng trong câu cầu khiến.'],'tu')
],[
  D('d1','_英语以外，我还会说汉语。','除了|为了|由于','除了……以外: ngoài … ra.','chule'),
  D('d2','除了他以外，我们_没去过重庆。','都|还|也','Loại trừ: 都.','chule'),
  D('d3','不是法语，_是德语。','就|还|也','不是……就是…….','bushi'),
  D('d4','现在_都有汽车。','家家|家里|一家','Lặp danh từ: nhà nào cũng.','chongdie'),
  D('d5','他开了一家公司，_做得很好。','并且|由于|除了','并且 nối hai động từ.','tu'),
  D('d6','_工作太忙，他很久没回家了。','由于|并且|连忙','由于: do, bởi vì.','tu')
],[
  T('t1','Ngoài tôi ra, mọi người đều đến rồi.','除了|我|大家|都|来了','还|就是','Chúle wǒ, dàjiā dōu lái le.','chule'),
  T('t2','Không bạn đi thì tôi đi.','不是|你去|就是|我去','还是|也','Bú shì nǐ qù, jiù shì wǒ qù.','bushi'),
  T('t3','Ngày nào tôi cũng lên mạng.','我|天天|都|上网','天|每','Wǒ tiāntiān dōu shàng wǎng.','chongdie'),
  T('t4','Cậu ấy vội xin lỗi.','他|连忙|道歉','连|忙着','Tā liánmáng dàoqiàn.','tu',1)
]),

B('fazhan-sc2',14,'第一次打的','Lần đầu đi taxi',{
cheng:{zh:'百、千、万',vi:'Cách đọc số lớn',huy:'Đếm tiền như thần',ct:'Đếm theo bậc 万: 15.000 = 一万五千; số 0 ở giữa đọc 零.',s:25},
  bei:{zh:'被字句',vi:'Câu bị động',huy:'Không sợ bị động',ct:'S + 被 / 让 / 叫 + N + V + thành phần khác; phủ định 没 đứng trước 被.',s:50},
  xinghao:{zh:'幸好……才……',vi:'May mà … mới …',huy:'Gặp may đúng lúc',ct:'幸好 + điều kiện thuận lợi，才 / 就 + kết quả tốt.',s:51},
  tu:{zh:'稍微 · 果然 · 就是',vi:'Một chút, quả nhiên, cứ nhất định',huy:'Dùng từ đắt',ct:'稍微 + V + 一下 / 一点儿; 果然 = đúng như dự đoán; 就是 = kiên quyết.',s:20}
},[
  S('s1','我|赶紧|借了|一万五千|块钱','Wǒ gǎnjǐn jiè le yíwàn wǔqiān kuài qián.','Tôi vội vay 15.000 tệ.','cheng'),
  S('s2','我的钱包|被|小偷|偷走了','Wǒ de qiánbāo bèi xiǎotōu tōuzǒu le.','Ví của tôi bị trộm lấy mất.','bei'),
  S('s3','我的电脑|没|被|弄坏','Wǒ de diànnǎo méi bèi nònghuài.','Máy tính của tôi không bị làm hỏng.','bei'),
  S('s4','幸好|我们|带了伞','Xìnghǎo wǒmen dài le sǎn.','May mà chúng tôi mang ô.','xinghao'),
  S('s5','小刘|果然|来了','Xiǎo Liú guǒrán lái le.','Tiểu Lưu quả nhiên đến.','tu'),
  S('s6','请|稍微|等|一下','Qǐng shāowēi děng yíxià.','Xin đợi một lát.','tu')
],[
  H('h1','Péngyou 朋友','你的书呢？','我的书被同学借走了。',['我的书借走被同学了。~被 + người đứng trước động từ.','同学被我的书借走了。~Đối tượng chịu tác động làm chủ ngữ.'],'bei'),
  H('h2','Péngyou 朋友','你怎么不骑自行车了？','我的自行车被偷了。',['我的自行车偷被了。~被 đứng trước động từ.','我被自行车偷了。~Xe bị trộm, không phải người.'],'bei'),
  H('h3','Lǎoshī 老师','这个城市有多少人？','有两百多万人。',['有二千千多人。~Đếm theo 万.','有两万百人多。~多 đứng trước 万.'],'cheng'),
  H('h4','Péngyou 朋友','下这么大雨，你没淋湿吧？','幸好我带了伞。',['幸好我没带伞。~幸好 đi với điều có lợi.','我带了幸好伞。~幸好 đứng đầu vế.'],'xinghao'),
  H('h5','Péngyou 朋友','谢谢你帮我把包送回来！','谢什么！这是我应该做的。',['什么谢！这是我应该做的。~Phải là 谢什么.','谢什么！这是我应该被做的。~Không cần 被.'],'tu'),
  H('h6','Péngyou 朋友','天气预报说今天有雨。','你看，果然下雨了。',['你看，下雨果然了。~果然 đứng trước động từ.','你看，虽然下雨了。~虽然 không chỉ kết quả đúng dự đoán.'],'tu')
],[
  D('d1','一万五_块钱','千|百|十','15.000 = 一万五千.','cheng'),
  D('d2','101 读作一百_一。','零|十|个','Số 0 ở giữa đọc 零.','cheng'),
  D('d3','提包_我忘在车里了。','被|把|给','Đối tượng đứng đầu dùng 被.','bei'),
  D('d4','钱_弄丢了。','被|让|叫','Không nêu người gây ra: chỉ dùng 被.','bei'),
  D('d5','幸好有电话号码，_和您联系上。','才|还|也','幸好……才…….','xinghao'),
  D('d6','我_休息一下就好。','稍微|果然|幸好','稍微 + V + 一下.','tu')
],[
  T('t1','Tôi có 20.000 tệ.','我|有|两万|块|钱','二千|个','Wǒ yǒu liǎngwàn kuài qián.','cheng'),
  T('t2','Sách của tôi bị bạn mượn đi rồi.','我的书|被|同学|借走了','把|给','Wǒ de shū bèi tóngxué jièzǒu le.','bei'),
  T('t3','May mà hôm nay không tắc đường.','幸好|今天|不|堵车','没有|才','Xìnghǎo jīntiān bù dǔchē.','xinghao'),
  T('t4','Anh ấy quả nhiên không đến.','他|果然|没|来','不|虽然','Tā guǒrán méi lái.','tu',1)
]),

B('fazhan-sc2',15,'飞回来的信鸽','Chú bồ câu đưa thư bay về',{
ashia:{zh:'A是A，可是……',vi:'… thì … thật, nhưng …',huy:'Khen trước chê sau',ct:'A + 是 + A，但是 / 可是 / 就是 + ý ngược lại.',s:26},
  dang:{zh:'当……的时候',vi:'Khi …',huy:'Đúng thời điểm',ct:'当 + sự việc + 的时候，câu chính.',s:50},
  beidong:{zh:'无标记被动句',vi:'Bị động không cần 被',huy:'Bị động ẩn',ct:'Vật chịu tác động + (trạng ngữ) + V + kết quả: 伤治好了。',s:51},
  tu:{zh:'任何 · 几乎',vi:'Bất cứ, gần như',huy:'Dùng từ đắt',ct:'任何 + N + 都 / 也; 几乎 + V / Adj = gần như.',s:11}
},[
  S('s1','这件衣服|好看是好看|就是|太贵了','Zhè jiàn yīfu hǎokàn shì hǎokàn, jiùshì tài guì le.','Áo này đẹp thì đẹp, chỉ là đắt quá.','ashia'),
  S('s2','当我回来的时候|他|已经|睡了','Dāng wǒ huílai de shíhou tā yǐjīng shuì le.','Khi tôi về, anh ấy đã ngủ.','dang'),
  S('s3','它的伤|已经|治好了','Tā de shāng yǐjīng zhìhǎo le.','Vết thương của nó đã lành.','beidong'),
  S('s4','作业|早就|写完了','Zuòyè zǎojiù xiěwán le.','Bài tập viết xong từ lâu.','beidong'),
  S('s5','任何人|都|可以参加','Rènhé rén dōu kěyǐ cānjiā.','Ai cũng có thể tham gia.','tu'),
  S('s6','我|几乎|认不出|她了','Wǒ jīhū rèn bu chū tā le.','Tôi gần như không nhận ra cô ấy.','tu')
],[
  H('h1','Péngyou 朋友','坐飞机回去吧！','快是快，可是太贵了。',['很快是快，可是太贵了。~Trước 是 không thêm 很.','快是慢，可是太贵了。~Hai vế của 是 phải giống nhau.'],'ashia'),
  H('h2','Péngyou 朋友','你什么时候回来的？','当你睡觉的时候回来的。',['当你睡觉时候回来的。~Thiếu 的.','你睡觉当的时候回来的。~当 đứng trước cả cụm.'],'dang'),
  H('h3','Māma 妈妈','衣服洗了吗？','衣服早就洗干净了。',['衣服早就洗了干净。~Bổ ngữ đứng ngay sau động từ.','衣服把早就洗干净了。~Không dùng 把.'],'beidong'),
  H('h4','Péngyou 朋友','你最近见过小王吗？','没有，我没有他的任何消息。',['没有，我任何没有他的消息。~任何 đứng trước danh từ.','没有，我有他的任何消息没。~Trật tự sai.'],'tu'),
  H('h5','Lǎoshī 老师','她变化大吗？','太大了，我几乎认不出来了。',['太大了，我认几乎不出来了。~几乎 đứng trước động từ.','太大了，我认不几乎出来了。~Không tách bổ ngữ.'],'tu'),
  H('h6','Péngyou 朋友','这个电影怎么样？','好看是好看，就是太长了。',['好看是好看，就是不长了。~Vế sau phải là ý trái với khen.','是好看好看，就是太长了。~Trật tự là A是A.'],'ashia')
],[
  D('d1','棒是_，可是它会遇到雷雨。','棒|好|很','A是A: hai vế giống nhau.','ashia'),
  D('d2','_我回家的时候，狗跑过来。','当|从|在于','当……的时候.','dang'),
  D('d3','当火车开动的_，她哭了。','时候|时间|小时','当……的时候.','dang'),
  D('d4','信读_了。','完|得|着','Kết quả sau động từ.','beidong'),
  D('d5','他不怕_困难。','任何|唯一|几乎','任何 + N.','tu'),
  D('d6','声音太小，_听不见。','几乎|任何|相同','几乎 = gần như.','tu')
],[
  T('t1','Ở đây tốt thì tốt, nhưng tôi muốn về nhà.','这儿|好是好|可是|我想回家','很|所以','Zhèr hǎo shì hǎo, kěshì wǒ xiǎng huí jiā.','ashia'),
  T('t2','Khi tôi đến đó, trời đã tối.','当我到那儿的时候|天|已经|黑了','从|过','Dāng wǒ dào nàr de shíhou tiān yǐjīng hēi le.','dang'),
  T('t3','Xe đạp vẫn chưa sửa xong.','自行车|还|没|修好呢','被|了过','Zìxíngchē hái méi xiūhǎo ne.','beidong'),
  T('t4','Tôi gần như quên mất.','我|几乎|忘了','任何|很','Wǒ jīhū wàng le.','tu',1)
]),

B('fazhan-sc2',16,'把表拨快三分钟','Vặn đồng hồ nhanh ba phút',{
ba:{zh:'把…拨快三分钟',vi:'把 + O + V + số lượng',huy:'Chỉnh giờ chuẩn',ct:'S + 把 + O + V + số lượng: 把表拨快三分钟。',s:23},
  fanwen:{zh:'反问句',vi:'Câu hỏi ngược',huy:'Hỏi mà như khẳng định',ct:'为什么 / 谁 / 怎么 / 哪儿 …呢: phủ định = khẳng định mạnh.',s:49},
  nandao:{zh:'难道……吗',vi:'Chẳng lẽ … sao',huy:'Phản vấn đỉnh cao',ct:'难道 + S + (不) V + 吗？',s:50},
  tu:{zh:'守时 · 准时 · 当上',vi:'Đúng giờ, được làm',huy:'Dùng từ đắt',ct:'守时 tả tính cách; 准时 tả hành động; 当上 = được làm.',s:13}
},[
  S('s1','我|把表|拨快了|三分钟','Wǒ bǎ biǎo bōkuài le sān fēnzhōng.','Tôi vặn đồng hồ nhanh ba phút.','ba'),
  S('s2','你能不能|把时间|提前|半小时','Nǐ néng bu néng bǎ shíjiān tíqián bàn xiǎoshí?','Bạn dời sớm nửa tiếng được không?','ba'),
  S('s3','谁|不知道|这件事|呀','Shéi bù zhīdào zhè jiàn shì ya!','Ai mà không biết chuyện này!','fanwen'),
  S('s4','难道|你|没听见|吗','Nándào nǐ méi tīngjiàn ma?','Chẳng lẽ bạn không nghe thấy?','nandao'),
  S('s5','她|大学一毕业|就当上了|秘书','Tā dàxué yí bìyè jiù dāngshàng le mìshū.','Cô vừa tốt nghiệp đã được làm thư ký.','tu'),
  S('s6','明天的会|大家|要|准时到','Míngtiān de huì dàjiā yào zhǔnshí dào.','Cuộc họp mai mọi người phải đến đúng giờ.','tu')
],[
  H('h1','Péngyou 朋友','你的表怎么快了？','我把表拨快了十分钟。',['我把表十分钟拨快了。~Số lượng đứng sau động từ.','我拨快把表十分钟了。~把 + tân ngữ đứng trước động từ.'],'ba'),
  H('h2','Péngyou 朋友','他知道这件事吗？','他怎么会不知道呢？',['他怎么会知道呢？~Nghĩa thành “không biết”.','他怎么不会知道吗？~怎么 không đi với 吗.'],'fanwen'),
  H('h3','Lǎobǎn 老板','你怎么又迟到了？','对不起，我下次一定注意。',['难道我迟到了吗？~Vô lễ, chối cãi.','你为什么不早点儿来呢？~Trách ngược lại sếp.'],'fanwen'),
  H('h4','Péngyou 朋友','你太极拳打得真好！','哪里啊，我打得还差得远呢。',['难道不好吗？~Nghe kiêu.','谁说不好了？~Không phải lời khiêm tốn.'],'fanwen'),
  H('h5','Māma 妈妈','我不想吃早饭。','难道你不饿吗？',['难道你不饿呢？~难道 đi với 吗.','你不饿难道吗？~难道 đứng trước vị ngữ.'],'nandao'),
  H('h6','Jīnglǐ 经理','明天的会几点开始？','八点准时开始。',['八点守时开始。~守时 tả người.','准时八点守时。~Trật tự sai.'],'tu')
],[
  D('d1','我_表拨快了三分钟。','把|被|让','把 + O + V + số lượng.','ba'),
  D('d2','别人能，你_不能呢？','为什么|多少|几','Phản vấn: bạn nên làm được.','fanwen'),
  D('d3','我太忙了，_有时间啊？','哪|几|多','哪有 = không có.','fanwen'),
  D('d4','_你忘了吗？','难道|难过|困难','难道…吗.','nandao'),
  D('d5','爱惜时间的人，才有可能_成功。','取得|浪费|放弃','取得成功.','tu'),
  D('d6','她想_一下迟到的原因。','解释|计算|访问','解释原因.','tu')
],[
  T('t1','Anh ấy chỉnh điều hoà cao hai độ.','他|把空调|调高了|两度','被|二次','Tā bǎ kōngtiáo tiáogāo le liǎng dù.','ba'),
  T('t2','Chuyện này ai mà không biết!','这件事|谁|不知道|呀','什么|没','Zhè jiàn shì shéi bù zhīdào ya!','fanwen'),
  T('t3','Chẳng lẽ tôi sai sao?','难道|是|我错了|吗','呢|很','Nándào shì wǒ cuò le ma?','nandao'),
  T('t4','Cô ấy đến muộn ba phút.','她|迟到了|三分钟','从|次','Tā chídào le sān fēnzhōng.','tu',1)
]),

B('fazhan-sc2',17,'约会','Cuộc hẹn',{
jinguan:{zh:'尽管……但是……',vi:'Mặc dù … nhưng …',huy:'Dù sao vẫn làm',ct:'尽管 + sự thật，但是 / 可是 / 却 / 还是 + ý chuyển.',s:26},
  daodi1:{zh:'到底（终于）',vi:'Cuối cùng cũng',huy:'Về đích',ct:'到底 + V + 了 = 终于.',s:27},
  daodi2:{zh:'到底……？',vi:'Rốt cuộc …?',huy:'Hỏi cho ra lẽ',ct:'到底 + V 不 V / 谁 / 什么; không đi với 吗.',s:52},
  tu:{zh:'于是 · 特意 · 朝',vi:'Thế là, cất công, về phía',huy:'Dùng từ đắt',ct:'于是 nối việc; 特意 + V; 朝 + hướng + V.',s:38}
},[
  S('s1','尽管下雨|他|还是|来了','Jǐnguǎn xià yǔ, tā háishi lái le.','Dù mưa, anh ấy vẫn đến.','jinguan'),
  S('s2','找了半天|我|到底|找到了','Zhǎo le bàntiān, wǒ dàodǐ zhǎodào le.','Tìm mãi cuối cùng cũng thấy.','daodi1'),
  S('s3','你|到底|去|不去','Nǐ dàodǐ qù bu qù?','Rốt cuộc bạn đi không?','daodi2'),
  S('s4','下雨了|于是|我们|打车了','Xià yǔ le, yúshì wǒmen dǎchē le.','Trời mưa, thế là chúng tôi đi taxi.','tu'),
  S('s5','我|特意|给你|买了一束花','Wǒ tèyì gěi nǐ mǎi le yí shù huā.','Tôi cất công mua bó hoa cho bạn.','tu'),
  S('s6','一个姑娘|朝我|走|来','Yí ge gūniang cháo wǒ zǒulái.','Một cô gái đi về phía tôi.','tu')
],[
  H('h1','Péngyou 朋友','你感冒了，怎么还来上课？','尽管感冒了，我还是想来。',['尽管感冒了，所以我想来。~尽管 không đi với 所以.','感冒尽管了，我还是来。~尽管 đứng trước sự việc.'],'jinguan'),
  H('h2','Péngyou 朋友','你的钥匙找到了吗？','找了一个小时，到底找到了。',['到底会找到了。~到底 = 终于, việc đã xảy ra.','找到到底了。~到底 đứng trước động từ.'],'daodi1'),
  H('h3','Māma 妈妈','我一会儿想去，一会儿不想去。','你到底去不去？',['你到底去吗？~到底 không đi với 吗.','你去到底不去？~到底 đứng trước V 不 V.'],'daodi2'),
  H('h4','Péngyou 朋友','这么多花，是给我的吗？','是啊，我特意给你买的。',['是啊，我特别给你买的花很。~Sai trật tự.','是啊，我到底给你买的。~到底 không phải “riêng”.'],'tu'),
  H('h5','Péngyou 朋友','昨天你们怎么回来的？','车来不了，于是我们走回来了。',['车来不了，尽管我们走回来了。~尽管 là “mặc dù”.','于是车来不了，我们走回来了。~于是 đứng trước kết quả.'],'tu'),
  H('h6','Lǎoshī 老师','他会三门外语，找到工作了吗？','尽管他会三门外语，可还是没找到。',['尽管他会三门外语，因为没找到。~Phải là vế chuyển ý.','他尽管没找到，所以会外语。~Ngược nghĩa.'],'jinguan')
],[
  D('d1','_天气不好，我们还是去了。','尽管|因为|于是','尽管……还是…….','jinguan'),
  D('d2','尽管很忙，他_每天给我打电话。','却|所以|就是说','尽管……却…….','jinguan'),
  D('d3','他们试验了三年，_成功了。','到底|尽管|忽然','到底 = 终于.','daodi1'),
  D('d4','你_是怎么想的？','到底|于是|不再','Hỏi dồn: 到底.','daodi2'),
  D('d5','他_我点了点头。','朝|从|把','朝 + người + V.','tu'),
  D('d6','她说她_爱我了。','不再|不知|不满','不再 = không còn.','tu')
],[
  T('t1','Tuy đắt nhưng tôi vẫn mua.','尽管很贵|我|还是|买了','因为|所以','Jǐnguǎn hěn guì, wǒ háishi mǎi le.','jinguan'),
  T('t2','Điều tôi lo cuối cùng vẫn xảy ra.','我担心的事|到底|还是|发生了','尽管|吗','Wǒ dānxīn de shì dàodǐ háishi fāshēng le.','daodi1'),
  T('t3','Rốt cuộc anh ấy là ai?','他|到底|是|谁','吗|终于','Tā dàodǐ shì shéi?','daodi2'),
  T('t4','Đợi mãi không thấy, thế là anh ấy đi.','等了半天没来|于是|他|走了','尽管|却','Děng le bàntiān méi lái, yúshì tā zǒu le.','tu',1)
]),

B('fazhan-sc2',18,'听电影','Nghe phim',{
jishi:{zh:'即使……也……',vi:'Cho dù … cũng …',huy:'Không gì cản nổi',ct:'即使 + giả định，也 + kết quả không đổi.',s:27},
  lai:{zh:'十来个',vi:'Số ước lượng với 来',huy:'Ước lượng chuẩn',ct:'Số (十/百/千) + 来 + lượng từ: chừng …',s:49},
  shide:{zh:'好像……似的',vi:'Như là …',huy:'Bậc thầy ví von',ct:'（好）像 + N / VP + 似的.',s:50},
  tu:{zh:'亲眼 · 不时 · 左右',vi:'Tận mắt, chốc chốc, chừng',huy:'Dùng từ đắt',ct:'亲眼 + 看; 不时（地）+ V; số lượng + 左右.',s:42}
},[
  S('s1','即使下雨|我们|也|要去','Jíshǐ xià yǔ, wǒmen yě yào qù.','Dù mưa chúng tôi vẫn đi.','jishi'),
  S('s2','教室里|有|二十来个|学生','Jiàoshì li yǒu èrshí lái ge xuésheng.','Lớp có chừng hai mươi học sinh.','lai'),
  S('s3','他跑起来|像|一阵风|似的','Tā pǎo qǐlai xiàng yí zhèn fēng shìde.','Anh chạy như cơn gió.','shide'),
  S('s4','这是我|亲眼|看到|的','Zhè shì wǒ qīnyǎn kàndào de.','Đây là tôi tận mắt thấy.','tu'),
  S('s5','他|不时地|看看|手表','Tā bùshí de kànkan shǒubiǎo.','Anh chốc chốc xem đồng hồ.','tu'),
  S('s6','她|好像|没听懂|似的','Tā hǎoxiàng méi tīngdǒng shìde.','Cô ấy như không hiểu.','shide')
],[
  H('h1','Péngyou 朋友','汉语这么难，你还学吗？','即使再难，我也要学。',['即使再难，所以我学。~即使 đi với 也.','即使难了，我学不也。~Trật tự sai.'],'jishi'),
  H('h2','Péngyou 朋友','你们班有多少人？','二十来个。',['二十个来。~来 đứng trước lượng từ.','来二十个。~来 đứng sau số.'],'lai'),
  H('h3','Péngyou 朋友','今天天气怎么样？','暖和得像春天似的。',['暖和得像春天似的一样。~似的 và 一样 không đi cùng.','春天似的像暖和。~Trật tự sai.'],'shide'),
  H('h4','Māma 妈妈','你听谁说的？','我亲眼看到的。',['我亲手看到的。~亲手 = tự tay.','我眼亲看到的。~Phải là 亲眼.'],'tu'),
  H('h5','Péngyou 朋友','你几点到？','八点左右到。',['左右八点到。~左右 đứng sau số lượng.','八点左右的到。~Thừa 的.'],'tu'),
  H('h6','Lǎoshī 老师','他听懂了吗？','他好像没听懂似的。',['他好像没听懂似得。~Phải là 似的.','他似的没听懂。~似的 đứng sau.'],'shide')
],[
  D('d1','即使工资不高，我_要去。','也|就是|所以','即使……也…….','jishi'),
  D('d2','即使下_下不大。','也|就|才','即使下也下不大.','jishi'),
  D('d3','他四十_岁。','来|过|成','四十来岁.','lai'),
  D('d4','月光像水_。','似的|一样的|那么','像……似的.','shide'),
  D('d5','书架上摆_了书。','满|完|到','摆满: bổ ngữ kết quả.','tu'),
  D('d6','女孩儿开始_电影画面。','讲解|点头|计算','讲解画面.','tu')
],[
  T('t1','Dù đắt tôi cũng mua.','即使很贵|我|也|买','所以|尽','Jíshǐ hěn guì, wǒ yě mǎi.','jishi'),
  T('t2','Anh đi Thượng Hải chừng mười ngày.','他|去上海|玩儿了|十来天','个|过','Tā qù Shànghǎi wánr le shí lái tiān.','lai'),
  T('t3','Cậu bé như đã hiểu.','男孩儿|好像|听懂了|似的','一样|很','Nánháir hǎoxiàng tīngdǒng le shìde.','shide'),
  T('t4','Mọi người lặng lẽ lắng nghe.','人们|静静地|听|着','很|了','Rénmen jìngjìng de tīngzhe.','tu',1)
]),

B('fazhan-sc2',19,'笔友','Bạn qua thư',{
zhiyou:{zh:'只有……才……',vi:'Chỉ có … mới …',huy:'Chìa khoá duy nhất',ct:'只有 + điều kiện duy nhất，才 + kết quả.',s:25},
  shide:{zh:'是……的',vi:'Nêu nhận xét',huy:'Lời khẳng định',ct:'S + 是 + đánh giá + 的.',s:48},
  haozai:{zh:'好在',vi:'May mà',huy:'Người may mắn',ct:'Bất lợi，好在 + điều may.',s:49},
  tu:{zh:'曾经 · 保持 · 接受',vi:'Đã từng, giữ, nhận',huy:'Dùng từ đắt',ct:'曾经 + V + 过; 保持联系; 接受礼物.',s:33}
},[
  S('s1','只有|努力|才能|进步','Zhǐyǒu nǔlì cái néng jìnbù.','Chỉ có cố gắng mới tiến bộ.','zhiyou'),
  S('s2','你的看法|是|对|的','Nǐ de kànfǎ shì duì de.','Ý bạn là đúng.','shide'),
  S('s3','好在|我|带了|伞','Hǎozài wǒ dài le sǎn.','May mà tôi mang ô.','haozai'),
  S('s4','我们|一直|保持|联系','Wǒmen yìzhí bǎochí liánxì.','Chúng tôi vẫn giữ liên lạc.','tu'),
  S('s5','他|曾经|在北京|住过','Tā céngjīng zài Běijīng zhùguo.','Anh từng sống ở Bắc Kinh.','tu'),
  S('s6','只有|他|才|明白我','Zhǐyǒu tā cái míngbai wǒ.','Chỉ anh ấy hiểu tôi.','zhiyou')
],[
  H('h1','Péngyou 朋友','怎么才能学好汉语？','只有多练习，才能学好。',['只有多练习，就能学好。~只有 đi với 才.','多练习只有，才能学好。~只有 đứng trước điều kiện.'],'zhiyou'),
  H('h2','Māma 妈妈','路上堵车了吧？','堵了，好在我出门早。',['堵了，可惜我出门早。~Điều may phải dùng 好在.','好在堵车了。~好在 nói điều có lợi.'],'haozai'),
  H('h3','Péngyou 朋友','我可以问女孩子的年龄吗？','问年龄是不礼貌的。',['问年龄是不礼貌。~Thiếu 的.','问年龄的是不礼貌。~Trật tự sai.'],'shide'),
  H('h4','Lǎoshī 老师','你去过上海吗？','我曾经去过。',['我曾经去了过。~曾经 + V + 过.','我去过曾经。~曾经 đứng trước động từ.'],'tu'),
  H('h5','Péngyou 朋友','毕业以后常联系啊！','好，我们保持联系。',['好，我们保存联系。~Liên lạc dùng 保持.','好，我们保持联系着过。~Thừa 过.'],'tu'),
  H('h6','Māma 妈妈','这么晚了还不睡？','只有做完作业，我才能睡。',['只要做完作业，我才能睡。~只要 đi với 就.','只有做完作业，我就能睡。~只有 đi với 才.'],'zhiyou')
],[
  D('d1','只有你去请，_能把他叫过来。','才|就|也','只有……才…….','zhiyou'),
  D('d2','去那儿旅游是很安全_。','的|了|吗','是……的.','shide'),
  D('d3','下雨了，_我们带了伞。','好在|好像|正在','好在 = may mà.','haozai'),
  D('d4','买张地图吧，_在旅行时用。','好|很|都','好 = để.','haozai'),
  D('d5','请_我的礼物。','接受|保存|提出','接受礼物.','tu'),
  D('d6','这张照片我一直_到现在。','保存|保持|接受','Đồ vật dùng 保存.','tu')
],[
  T('t1','Chỉ có kiên trì mới thành công.','只有|坚持|才能|成功','就|只要','Zhǐyǒu jiānchí cái néng chénggōng.','zhiyou'),
  T('t2','Ngoại ngữ là rất quan trọng.','外语|是|很重要|的','了|得','Wàiyǔ shì hěn zhòngyào de.','shide'),
  T('t3','May mà bệnh viện không xa.','好在|医院|不远','好像|没','Hǎozài yīyuàn bù yuǎn.','haozai'),
  T('t4','Tôi từng thích anh ấy.','我|曾经|喜欢过|他','已经|着','Wǒ céngjīng xǐhuanguo tā.','tu',1)
]),

B('fazhan-sc2',20,'第一人格','Nhân cách hàng đầu',{
ba:{zh:'把……V一下',vi:'Làm một lát',huy:'Việc gọn gàng',ct:'S + 把 + O + V（一/了）V / V一下.',s:29},
  cong:{zh:'从……起',vi:'Kể từ …',huy:'Mốc khởi đầu',ct:'从 + mốc thời gian + 起.',s:48},
  qian:{zh:'千万',vi:'Nhất định',huy:'Dặn dò chu đáo',ct:'千万 + 别 / 要 + V (câu cầu khiến).',s:49},
  tu:{zh:'亲手 · 整整 · 靠',vi:'Tự tay, tròn, dựa vào',huy:'Dùng từ đắt',ct:'亲手 + V; 整整 + V + thời lượng; 靠 + N.',s:18}
},[
  S('s1','你|把房间|打扫|一下','Nǐ bǎ fángjiān dǎsǎo yíxià.','Cậu dọn phòng chút.','ba'),
  S('s2','从那天起|我|一直|记着您的话','Cóng nà tiān qǐ, wǒ yìzhí jìzhe nín de huà.','Từ hôm đó tôi nhớ lời bà.','cong'),
  S('s3','您可|千万|别|谢我','Nín kě qiānwàn bié xiè wǒ.','Xin đừng cảm ơn tôi.','qian'),
  S('s4','这是我|亲手|做的|蛋糕','Zhè shì wǒ qīnshǒu zuò de dàngāo.','Đây là bánh tôi tự làm.','tu'),
  S('s5','我|整整|等了|三个小时','Wǒ zhěngzhěng děng le sān ge xiǎoshí.','Tôi đợi tròn ba tiếng.','tu'),
  S('s6','她|把脸上的汗|擦了擦','Tā bǎ liǎn shang de hàn cā le cā.','Bà lau mồ hôi.','ba')
],[
  H('h1','Māma 妈妈','房间这么乱！','好，我把房间收拾一下。',['好，我收拾把房间一下。~把 + O + V.','好，我把房间收拾收拾一下。~Đã lặp thì không thêm 一下.'],'ba'),
  H('h2','Péngyou 朋友','你什么时候开始学汉语的？','从去年起。',['从去年以起。~Chỉ dùng 起.','起从去年。~Trật tự sai.'],'cong'),
  H('h3','Māma 妈妈','我要一个人去旅行了。','你千万要小心！',['你千万小心了！~千万 đi với 要.','你千万昨天小心！~千万 không nói việc đã qua.'],'qian'),
  H('h4','Péngyou 朋友','这蛋糕真好吃！','是我亲手做的。',['是我亲眼做的。~亲眼 = tận mắt.','是我手亲做的。~Phải là 亲手.'],'tu'),
  H('h5','Péngyou 朋友','你等了多久？','整整两个小时。',['两个整整小时。~整整 đứng trước số lượng.','整两小时整。~Trật tự sai.'],'tu'),
  H('h6','Lǎoshī 老师','这个秘密能告诉别人吗？','千万别说出去。',['千万别说出去吗。~Câu dặn không có 吗.','别千万说出去。~千万 đứng trước 别.'],'qian')
],[
  D('d1','他把院子扫_扫。','了|过|着','扫了扫 = đã quét.','ba'),
  D('d2','从走出校门的那天_，他就在这儿工作。','起|来|上','从……起.','cong'),
  D('d3','这件事你可千万_忘了。','不要|不会|没','千万不要 = đừng.','qian'),
  D('d4','他_自己的努力成功了。','靠|叫|让','靠 + N.','tu'),
  D('d5','那棵树是我_种的。','亲手|亲耳|亲口','亲手种.','tu'),
  D('d6','远处有一_大山。','座|只|条','一座山.','tu')
],[
  T('t1','Cậu lau bàn cho kỹ.','你|把桌子|好好儿|擦一下','了|过','Nǐ bǎ zhuōzi hǎohāor cā yíxià.','ba'),
  T('t2','Từ mai tôi chạy bộ.','从明天起|我|天天|跑步','以|过','Cóng míngtiān qǐ, wǒ tiāntiān pǎobù.','cong'),
  T('t3','Tuyệt đối đừng lái xe sau khi uống.','你|千万|不能|酒后开车','没|了','Nǐ qiānwàn bù néng jiǔ hòu kāichē.','qian'),
  T('t4','Ông đợi suốt cả ngày.','我|整整|等了|一天','都|很','Wǒ zhěngzhěng děng le yì tiān.','tu',1)
]),

B('fazhan-sc2',21,'愚公移山','Ngu Công dời núi',{
buguan:{zh:'不管……都……',vi:'Bất kể … đều …',huy:'Không điều kiện nào cản',ct:'不管 + nghi vấn，S + 都/也 + V.',s:29},
  zaishuo:{zh:'再说',vi:'Hơn nữa',huy:'Lý lẽ dồi dào',ct:'Lý do 1，再说 + lý do 2.',s:30},
  daodi:{zh:'V到底',vi:'Đến cùng',huy:'Người kiên trì',ct:'V + 到底.',s:53},
  tu:{zh:'赞成 · 带领 · 感动',vi:'Tán thành, dẫn dắt, cảm động',huy:'Dùng từ đắt',ct:'赞成 + 意见; 带领 + 人; 被…感动.',s:16}
},[
  S('s1','不管|多难|我|都要学','Bùguǎn duō nán, wǒ dōu yào xué.','Khó mấy tôi cũng học.','buguan'),
  S('s2','太晚了|再说|外面|在下雨','Tài wǎn le, zàishuō wàimiàn zài xià yǔ.','Muộn rồi, lại đang mưa.','zaishuo'),
  S('s3','我们|要|坚持|到底','Wǒmen yào jiānchí dàodǐ.','Phải kiên trì đến cùng.','daodi'),
  S('s4','大家|都|赞成|他的意见','Dàjiā dōu zànchéng tā de yìjiàn.','Mọi người tán thành ý anh.','tu'),
  S('s5','老师|带领|我们|参观博物馆','Lǎoshī dàilǐng wǒmen cānguān bówùguǎn.','Thầy dẫn chúng tôi thăm bảo tàng.','tu'),
  S('s6','不管|去哪儿|他们|都得翻山','Bùguǎn qù nǎr, tāmen dōu děi fān shān.','Đi đâu cũng phải vượt núi.','buguan')
],[
  H('h1','Péngyou 朋友','下雨了，你还去跑步吗？','不管下不下雨，我都去。',['不管下雨很大，我都去。~不管 cần dạng nghi vấn.','不管下不下雨，我就去。~Đi với 都/也.'],'buguan'),
  H('h2','Māma 妈妈','今天别回学校了。','好，太晚了，再说也累了。',['好，太晚了，再说一遍累了。~Bổ sung lý do dùng 再说.','好，再说太晚了也累了一点儿再。~Trật tự rối.'],'zaishuo'),
  H('h3','Lǎoshī 老师','这么难，你还学吗？','学，我要坚持到底。',['学，我要到底坚持。~到底 đứng sau V.','学，我坚持底到。~Phải là 到底.'],'daodi'),
  H('h4','Péngyou 朋友','你爸爸同意吗？','他不但同意，还很赞成。',['他不但同意，还很赞助。~赞助 = tài trợ.','他赞成得同意不。~Trật tự sai.'],'tu'),
  H('h5','Péngyou 朋友','那部电影怎么样？','很好看，我被感动了。',['很好看，我被感动人了。~Thừa 人.','很好看，我感动了它被。~被 đứng trước.'],'tu'),
  H('h6','Māma 妈妈','帮我移一下桌子。','好，移到哪儿？',['好，移在哪儿去？~移到.','好，把移桌子。~把 + N + V.'],'tu')
],[
  D('d1','不管你同意不同意，我_要去。','都|就|才','不管……都…….','buguan'),
  D('d2','我很忙，_身体也不舒服。','再说|所以|可是','再说 = thêm lý do.','zaishuo'),
  D('d3','既然做了，就做_底。','到|在|给','做到底.','daodi'),
  D('d4','这两座山_住了路。','挡|带|派','挡住 = chắn.','tu'),
  D('d5','公司_他去上海出差。','派|赞|挖','派 + 人.','tu'),
  D('d6','他每天跑步，很有_。','毅力|年纪|石头','有毅力.','tu')
],[
  T('t1','Đi đâu tôi cũng mang điện thoại.','不管|去哪儿|我|都带着手机','才|虽然','Bùguǎn qù nǎr, wǒ dōu dàizhe shǒujī.','buguan'),
  T('t2','Đắt quá, hơn nữa tôi không thích.','太贵了|再说|我|不喜欢','因为|就','Tài guì le, zàishuō wǒ bù xǐhuan.','zaishuo'),
  T('t3','Chúng ta đi đến cuối đường.','我们|一直|走|到底','在|过','Wǒmen yìzhí zǒu dào dǐ.','daodi'),
  T('t4','Mọi người bàn hồi lâu.','大家|商量了|半天','天半|着','Dàjiā shāngliang le bàntiān.','tu',1)
]),

B('fazhan-sc2',22,'卡','Thẻ',{
bubi:{zh:'不必',vi:'Không cần',huy:'Người thong thả',ct:'不必 + V / Adj.',s:23},
  zhiyao:{zh:'只要……就……',vi:'Chỉ cần … là …',huy:'Điều kiện đủ',ct:'只要 + điều kiện，就 + kết quả.',s:24},
  jiran:{zh:'既然……就……',vi:'Đã … thì …',huy:'Người quyết đoán',ct:'既然 + sự thật，就 + kết luận.',s:51},
  tu:{zh:'代替 · 计划 · 密码',vi:'Thay thế, kế hoạch, mật khẩu',huy:'Dùng từ đắt',ct:'代替 + N; 订计划; 输入密码.',s:33}
},[
  S('s1','你|不必|为这件事|担心','Nǐ búbì wèi zhè jiàn shì dānxīn.','Bạn không cần lo chuyện này.','bubi'),
  S('s2','只要|有时间|我就|上网','Zhǐyào yǒu shíjiān, wǒ jiù shàngwǎng.','Có thời gian là tôi lên mạng.','zhiyao'),
  S('s3','既然|下雨了|我们就|别出去了','Jìrán xià yǔ le, wǒmen jiù bié chūqu le.','Đã mưa thì đừng ra ngoài.','jiran'),
  S('s4','卡|不能|完全|代替现金','Kǎ bù néng wánquán dàitì xiànjīn.','Thẻ không thay hẳn tiền mặt.','tu'),
  S('s5','我们|订个|学习|计划吧','Wǒmen dìng ge xuéxí jìhuà ba.','Ta lập kế hoạch học đi.','tu'),
  S('s6','请|输入|你的|密码','Qǐng shūrù nǐ de mìmǎ.','Xin nhập mật khẩu.','tu')
],[
  H('h1','Péngyou 朋友','我去接你吧！','不必了，我自己能去。',['不必须了，我自己能去。~Không nói 不必须.','必不了，我自己能去。~Trật tự sai.'],'bubi'),
  H('h2','Māma 妈妈','这件衣服你喜欢吗？','只要便宜，我就买。',['只要便宜，我才买。~只要 đi với 就.','便宜只要，我就买。~只要 đứng trước điều kiện.'],'zhiyao'),
  H('h3','Péngyou 朋友','我决定去中国了！','既然决定了，就好好准备吧。',['既然决定了，所以好好准备。~既然 đi với 就.','既决定然，就准备。~Phải là 既然.'],'jiran'),
  H('h4','Lǎoshī 老师','机器能代替老师吗？','不能完全代替。',['不能代替完全。~完全 đứng trước V.','完全能代替不。~Trật tự sai.'],'tu'),
  H('h5','Māma 妈妈','取钱的时候遇到什么了？','机器出毛病了。',['机器出病毛了。~Phải là 毛病.','机器毛病出了。~出 + 毛病.'],'tu'),
  H('h6','Péngyou 朋友','你为什么不办信用卡？','我怕成为卡奴。',['我怕成卡为奴。~Sai trật tự.','我怕卡奴成为。~成为 + N.'],'tu')
],[
  D('d1','这件事_商量了，我们都同意。','不必|不必须|别必','不必 = không cần.','bubi'),
  D('d2','只要下功夫，有什么学不会_？','的|了|吗','Câu hỏi tu từ.','zhiyao'),
  D('d3','既然你身体不舒服，_别去上课了。','就|才|还是因为','既然……就…….','jiran'),
  D('d4','要是机器出了毛病，卡就_现金方便了。','不如|不如意|比','A 不如 B.','tu'),
  D('d5','_自动取款机里插卡。','往|把|被','往……里.','tu'),
  D('d6','现在_人人都有手机。','如今|将来|刚才','如今 = ngày nay.','tu')
],[
  T('t1','Bạn không cần đến sớm.','你|不必|来得|那么早','必须|了','Nǐ búbì lái de nàme zǎo.','bubi'),
  T('t2','Chỉ cần cố gắng là tiến bộ.','只要|努力|就能|进步','才|只有','Zhǐyào nǔlì jiù néng jìnbù.','zhiyao'),
  T('t3','Đã đến rồi thì ngồi chút.','既然|来了|就|坐一会儿吧','因为|所以','Jìrán lái le, jiù zuò yíhuìr ba.','jiran'),
  T('t4','Chúng ta nên giải quyết vấn đề trước.','我们|应该|先|解决问题','了|过','Wǒmen yīnggāi xiān jiějué wèntí.','tu',1)
]),

B('fazhan-sc2',23,'我的低碳生活','Cuộc sống ít các-bon của tôi',{
qilai:{zh:'V + 起来',vi:'Xét về mặt …',huy:'Nhà thẩm định',ct:'V + 起来 + đánh giá.',s:26},
  zenme:{zh:'怎么也……不……',vi:'Cách nào cũng không',huy:'Người kiên trì',ct:'怎么也 + V + 不 + kết quả.',s:27},
  fenshu:{zh:'分数 · 倍数',vi:'Phân số, bội số',huy:'Máy tính sống',ct:'mẫu + 分之 + tử; A 是 B 的 N 倍.',s:28},
  lian:{zh:'连……都/也……',vi:'Ngay cả … cũng',huy:'Người nhấn mạnh',ct:'连 + X + 都/也 + V.',s:53}
},[
  S('s1','这件衣服|穿起来|很|舒服','Zhè jiàn yīfu chuān qǐlai hěn shūfu.','Áo này mặc dễ chịu.','qilai'),
  S('s2','这个字|我|怎么也|写不好','Zhège zì wǒ zěnme yě xiě bu hǎo.','Chữ này viết mãi không đẹp.','zenme'),
  S('s3','女生人数|是男生的|两倍','Nǚshēng rénshù shì nánshēng de liǎng bèi.','Số nữ gấp đôi nam.','fenshu'),
  S('s4','他忙得|连饭|都|没吃','Tā máng de lián fàn dōu méi chī.','Bận đến cơm cũng chưa ăn.','lian'),
  S('s5','那件事|说起来|容易|做起来难','Nà jiàn shì shuō qǐlai róngyì, zuò qǐlai nán.','Nói dễ làm khó.','qilai'),
  S('s6','三分之一的|学生|喜欢|骑车','Sān fēnzhī yī de xuésheng xǐhuan qí chē.','1/3 học sinh thích đạp xe.','fenshu')
],[
  H('h1','Péngyou 朋友','这个菜怎么样？','看起来不错。',['看不错起来。~起来 đứng ngay sau V.','不错看起来了。~Đánh giá đứng sau.'],'qilai'),
  H('h2','Māma 妈妈','你的钥匙找到了吗？','没有，我怎么也找不到。',['没有，我怎么找也到不了。~Sai trật tự.','没有，我怎么也找到不。~不 đứng trước kết quả.'],'zenme'),
  H('h3','Lǎoshī 老师','百分之五十是多少？','就是二分之一。',['就是一分之二。~Mẫu đọc trước.','就是二之一分。~Phải là 二分之一.'],'fenshu'),
  H('h4','Péngyou 朋友','你去过长城吗？','我连一次都没去过。',['我连一次没去过。~Thiếu 都/也.','我一次连都没去过。~连 đứng trước.'],'lian'),
  H('h5','Māma 妈妈','这道题难吗？','太难了，连老师都不会。',['太难了，老师连不会都。~Sai trật tự.','太难了，连老师就不会。~连 đi với 都/也.'],'lian'),
  H('h6','Péngyou 朋友','汉语难不难？','听起来容易，学起来难。',['容易听起来，难学起来。~Sai trật tự.','听容易起来，学难起来。~起来 đứng sau V.'],'qilai')
],[
  D('d1','这把椅子_起来很舒服。','坐|做|座','坐 = ngồi.','qilai'),
  D('d2','那本书我怎么也看_懂。','不|没|别','V + 不 + kết quả.','zenme'),
  D('d3','1/5 读作_。','五分之一|一分之五|五之分一','Mẫu số đọc trước.','fenshu'),
  D('d4','他_一个汉字也不认识。','连|连着|甚','连……也…….','lian'),
  D('d5','这双鞋太小，我怎么_穿不进去。','都|就|才','怎么都 + V不.','zenme'),
  D('d6','6 是 2 的三_。','倍|次|遍','Gấp 3 lần = 三倍.','fenshu')
],[
  T('t1','Món này ngửi thơm quá.','这个菜|闻起来|真|香','看|了','Zhège cài wén qǐlai zhēn xiāng.','qilai'),
  T('t2','Tôi nghĩ mãi không ra.','我|怎么也|想|不起来','没|了','Wǒ zěnme yě xiǎng bu qǐlai.','zenme'),
  T('t3','Ngay cả trẻ con cũng biết.','连|小孩子|都|知道','就|才','Lián xiǎoháizi dōu zhīdào.','lian'),
  T('t4','Một nửa số người đồng ý.','二分之一的|人|同意|了','倍|都','Èr fēnzhī yī de rén tóngyì le.','fenshu',1)
]),

B('fazhan-sc2',24,'父子长城','Cha con và Vạn Lý Trường Thành',{
napa:{zh:'哪怕……也……',vi:'Cho dù … cũng …',huy:'Người kiên định',ct:'哪怕 + giả thiết，也 + kết quả.',s:26},
  wanyi:{zh:'万一',vi:'Lỡ như',huy:'Người lo xa',ct:'万一 + điều xấu có thể xảy ra.',s:56},
  yong:{zh:'用不着',vi:'Không cần',huy:'Người thong thả',ct:'用不着 + V / mệnh đề.',s:57},
  tu:{zh:'多亏 · 差点儿 · 以来',vi:'May nhờ, suýt, từ đó đến nay',huy:'Dùng từ đắt',ct:'多亏 + người / việc; 差点儿 + V.',s:44}
},[
  S('s1','哪怕|再累|他也|要坚持','Nǎpà zài lèi, tā yě yào jiānchí.','Mệt mấy anh ấy cũng kiên trì.','napa'),
  S('s2','带上雨伞吧|万一|下雨|呢','Dàishàng yǔsǎn ba, wànyī xià yǔ ne.','Mang ô đi, lỡ mưa.','wanyi'),
  S('s3','你|用不着|为这件事|操心','Nǐ yòngbuzháo wèi zhè jiàn shì cāoxīn.','Bạn khỏi phải lo việc này.','yong'),
  S('s4','多亏你|提醒我|不然我|就忘了','Duōkuī nǐ tíxǐng wǒ, bùrán wǒ jiù wàng le.','May bạn nhắc, không thì quên.','tu'),
  S('s5','我|差点儿|就|迟到了','Wǒ chàdiǎnr jiù chídào le.','Tôi suýt đến muộn.','tu'),
  S('s6','三年以来|他一直|在学习|汉语','Sān nián yǐlái tā yìzhí zài xuéxí Hànyǔ.','Ba năm nay anh ấy vẫn học tiếng Trung.','tu')
],[
  H('h1','Péngyou 朋友','下雨了，你还去吗？','哪怕下雨，我也去。',['哪怕下雨，我就去。~哪怕 đi với 也.','我也去哪怕下雨吗。~Sai trật tự.'],'napa'),
  H('h2','Māma 妈妈','不用带药了吧？','带着吧，万一生病呢。',['带着吧，一万生病呢。~Phải là 万一.','带着吧，生病万一呢。~万一 đứng trước.'],'wanyi'),
  H('h3','Péngyou 朋友','要我帮你拿吗？','用不着，我自己行。',['用着不，我自己行。~Phải là 用不着.','不用着了我行自己。~Sai trật tự.'],'yong'),
  H('h4','Lǎoshī 老师','你考上了吗？','考上了，多亏您帮忙。',['考上了，多亏了帮忙您。~帮忙 không mang tân ngữ.','考上了，亏多您帮忙。~Phải là 多亏.'],'tu'),
  H('h5','Māma 妈妈','你赶上车了吗？','差一点儿就没赶上。',['差一点儿赶不上就了。~Sai trật tự.','一点儿差就没赶上。~Phải là 差一点儿.'],'tu'),
  H('h6','Péngyou 朋友','你走了多少地方？','我走遍了北方。',['我遍走了北方。~V + 遍.','我走了遍北方。~了 đứng sau 遍.'],'tu')
],[
  D('d1','哪怕再忙，他_回家吃饭。','也|就|才','哪怕……也…….','napa'),
  D('d2','还是检查一下吧，_错了呢。','万一|一万|万分','万一 = lỡ như.','wanyi'),
  D('d3','我们做就行了，_您动手。','用不着|用不了|不得了','用不着 = không cần.','yong'),
  D('d4','_儿子手快，一把拉住了父亲。','多亏|多么|吃亏','多亏 = may nhờ.','tu'),
  D('d5','每_一段时间，他们爬一次长城。','隔|间|过着','每隔 = cứ cách.','tu'),
  D('d6','他几乎走_了全中国。','遍|边|变','V + 遍.','tu')
],[
  T('t1','Dù đắt mấy tôi cũng mua.','哪怕|再贵|我也|要买','就|才','Nǎpà zài guì wǒ yě yào mǎi.','napa'),
  T('t2','Lỡ mất chìa khoá thì sao?','万一|钥匙|丢了|怎么办','一万|了吗','Wànyī yàoshi diū le zěnme bàn?','wanyi'),
  T('t3','Khỏi hỏi người khác.','你|用不着|问|别人','用着不|了','Nǐ yòngbuzháo wèn biéren.','yong'),
  T('t4','Tôi suýt quên mất.','我|差点儿|忘|了','不|没有','Wǒ chàdiǎnr wàng le.','tu',1)
]),

B('fazhan-sc2',25,'搭车去柏林','Đi nhờ xe đến Berlin',{
jing:{zh:'竟然',vi:'Không ngờ',huy:'Người hay bất ngờ',ct:'S + 竟然 + V.',s:26},
  you:{zh:'由 + N + V',vi:'Do ai đảm nhận',huy:'Người chịu trách nhiệm',ct:'Việc + 由 + người + V.',s:27},
  xialai:{zh:'Adj + 下来',vi:'Dần chuyển sang',huy:'Người bình tĩnh',ct:'Adj + 下来.',s:51},
  yi:{zh:'一……就……',vi:'Vừa … đã …',huy:'Người nhanh nhạy',ct:'一 + V/Adj，就 + kết quả.',s:52}
},[
  S('s1','他|竟然|忘了|我的生日','Tā jìngrán wàng le wǒ de shēngrì.','Anh ấy lại quên sinh nhật tôi.','jing'),
  S('s2','这件事|由|我来|负责','Zhè jiàn shì yóu wǒ lái fùzé.','Việc này tôi phụ trách.','you'),
  S('s3','教室里|慢慢|安静|下来了','Jiàoshì li mànmàn ānjìng xiàlai le.','Lớp dần yên.','xialai'),
  S('s4','我一|看|就|明白了','Wǒ yí kàn jiù míngbai le.','Tôi nhìn là hiểu.','yi'),
  S('s5','签证|一下来|他们就|上路了','Qiānzhèng yí xiàlai tāmen jiù shàng lù le.','Có visa là lên đường.','yi'),
  S('s6','电影票|今天|由我|买','Diànyǐngpiào jīntiān yóu wǒ mǎi.','Vé phim nay tôi mua.','you')
],[
  H('h1','Péngyou 朋友','他只学了一年汉语。','他竟然说得这么好！',['竟然他说得这么好！~竟然 đứng sau chủ ngữ.','他说得竟然这么好了吗一年！~Sai trật tự.'],'jing'),
  H('h2','Māma 妈妈','今天谁做饭？','今天由我来做。',['今天我由来做。~由 + người.','今天做由我来饭。~Sai trật tự.'],'you'),
  H('h3','Péngyou 朋友','你现在还紧张吗？','好多了，心情平静下来了。',['好多了，心情平静起来了。~Tĩnh lại dùng 下来.','好多了，心情下来平静了。~下来 đứng sau Adj.'],'xialai'),
  H('h4','Lǎoshī 老师','小王怎么了？','他一紧张，脸就红了。',['他紧张一，脸就红了。~一 đứng trước.','他一紧张，就脸红了一。~Sai trật tự.'],'yi'),
  H('h5','Māma 妈妈','天怎么样了？','天慢慢黑下来了。',['天慢慢下来黑了。~Adj + 下来.','天黑慢慢起下来了。~Sai.'],'xialai'),
  H('h6','Péngyou 朋友','考试怎么样？','我竟然忘了写名字。',['我忘了竟然写名字。~竟然 đứng trước V.','竟然我忘了名字写。~Sai trật tự.'],'jing')
],[
  D('d1','这么厚的书，你_一天就看完了！','竟然|当然|突然','Ngoài dự đoán.','jing'),
  D('d2','订餐的事_小王负责。','由|被|从','由 + người đảm nhận.','you'),
  D('d3','到了半夜，外面才安静_。','下来|起来|出来','Động → tĩnh.','xialai'),
  D('d4','他_高兴，想说什么都忘了。','一|就|才','一 + Adj.','yi'),
  D('d5','天黑_了。','下来|过来|上来','Sáng → tối.','xialai'),
  D('d6','这顿饭_我请。','由|让于|被','由 + người.','you')
],[
  T('t1','Không ngờ anh ấy đồng ý.','他|竟然|同意|了','当然|吗','Tā jìngrán tóngyì le.','jing'),
  T('t2','Việc này do ai lo?','这件事|由|谁|负责','被|把','Zhè jiàn shì yóu shéi fùzé?','you'),
  T('t3','Lớp dần yên lại.','教室|安静|下来|了','起来|上去','Jiàoshì ānjìng xiàlai le.','xialai'),
  T('t4','Tôi nghe là hiểu.','我|一听|就|懂了','才|没','Wǒ yì tīng jiù dǒng le.','yi',1)
]),

B('fazhan-tc1',1,'北京的四季','Bốn mùa Bắc Kinh',{
  ba:{zh:'把……V得+C',vi:'Câu chữ 把 có bổ ngữ trạng thái',huy:'Xử lý đâu ra đấy',ct:'把 + O + V + 得 + phần miêu tả kết quả (thường là tính từ lặp): 把房间打扫得干干净净.',s:56},
  jiushuo:{zh:'（就）拿……来说',vi:'Lấy … làm ví dụ',huy:'Nêu ví dụ gọn gàng',ct:'Nêu ý chung rồi (就)拿 + ví dụ + 来说(吧) + giải thích cụ thể.',s:57},
  yi:{zh:'“一”+名词',vi:'“一” + danh từ = cả, toàn bộ',huy:'Cả đêm cả ngày',ct:'一 + N đứng trước danh từ nghĩa là “cả / suốt / đầy”; vế sau hay có 都 / 没.',s:58},
  buzhidao:{zh:'不知道…多少 / 多…',vi:'Nhấn mạnh mức độ',huy:'Biết bao nhiêu mà kể',ct:'不知(道) + 多 + tính từ / 多少 + danh từ: nhấn mạnh rất nhiều, rất cao.',s:59},
  guan:{zh:'管A叫B',vi:'A còn gọi là B',huy:'Gọi tên đúng chuẩn',ct:'(Người ta) 管 + A + 叫 + B: gọi A là B.',s:60},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:70}
},[
  S('s1','他|把|房间|打扫|得|干干净净','Tā bǎ fángjiān dǎsǎo de gānganjìngjìng.','Anh ấy dọn căn phòng sạch sẽ tinh tươm.','ba'),
  S('s2','就拿|汉字|来说吧|，|我|觉得|最难','Jiù ná Hànzì láishuō ba, wǒ juéde zuì nán.','Cứ lấy chữ Hán mà nói, tôi thấy khó nhất.','jiushuo'),
  S('s3','北京人|管|这种萝卜|叫|“心儿里美”','Běijīngrén guǎn zhè zhǒng luóbo jiào "xīnr lǐ měi".','Người Bắc Kinh gọi loại củ cải này là “tâm nhi lý mỹ”.','guan'),
  S('s4','一屋子|的|人|都|笑|了','Yì wūzi de rén dōu xiào le.','Cả phòng người đều bật cười.','yi'),
  S('s5','他|为这次旅行|不知道|要花|多少|钱','Tā wèi zhè cì lǚxíng bù zhīdào yào huā duōshao qián.','Không biết anh ấy tốn bao nhiêu tiền cho chuyến đi này.','buzhidao'),
  S('s6','我们|来不及|吃饭|了','Wǒmen láibují chīfàn le.','Chúng tôi không kịp ăn cơm rồi.','tu'),
  S('s7','风|把|树叶|吹|得|满地都是','Fēng bǎ shùyè chuī de mǎn dì dōu shì.','Gió thổi lá rụng đầy đất.','ba')
],[
  H('h1','Péngyou 朋友','那件事情他办得怎么样了？','放心吧，他把事情办得漂亮极了。',['放心吧，他把事情得办漂亮极了。~得 phải đứng ngay sau động từ 办: 办得….','放心吧，他办把事情得漂亮极了。~把 đứng trước tân ngữ, trước động từ: 把事情办得….'],'ba'),
  H('h2','Péngyou 朋友','你们把教室布置得怎么样？','我们把教室布置得很漂亮。',['我们把教室布置很漂亮得。~Phần miêu tả đứng sau 得.','我们布置把教室得很漂亮。~Trật tự: 把 + O + V + 得 + C.'],'ba'),
  H('h3','Péngyou 朋友','你们喜欢吃中国菜吗？','大家都喜欢，就拿我来说吧，我常常去中国饭馆吃饭。',['大家都喜欢，就拿说我来吧，我常常去中国饭馆。~Cấu trúc đúng: 就拿……来说吧.','大家都喜欢，我来说拿吧。~Thứ tự: 就拿 + ví dụ + 来说吧.'],'jiushuo'),
  H('h4','Péngyou 朋友','这个孩子怎么样？','这个孩子不知道多可爱！',['这个孩子多不知道可爱！~不知道 đứng trước 多: 不知道多 + tính từ.','这个孩子不知道可爱多！~Thứ tự: 不知道 + 多 + tính từ.'],'buzhidao'),
  H('h5','Péngyou 朋友','中国人管老师的妻子叫什么？','中国人管老师的妻子叫“师母”。',['中国人叫老师的妻子管“师母”。~Mẫu: 管 A 叫 B (管 đứng trước A).','中国人管“师母”叫老师的妻子。~A và B bị đảo: 管 + người + 叫 + tên gọi.'],'guan'),
  H('h6','Péngyou 朋友','去年冬天下雪了吗？','一冬都没下雪，真奇怪。',['冬一都没下雪。~“一 + N” phải đúng thứ tự: 一冬.','一冬没都下雪。~都 đứng trước 没: 都没下雪.'],'yi')
],[
  D('d1','他把房间打扫_干干净净。','得|的|了','把 + O + V + 得 + bổ ngữ trạng thái.','ba'),
  D('d2','_拿我来说吧，我从来没吃过涮羊肉。','就|在|给','Nêu ví dụ: 就拿……来说吧.','jiushuo'),
  D('d3','他一晚上_睡。','没|不|别','一晚上 = cả đêm; vế sau thường 没 / 都.','yi'),
  D('d4','这个孩子不知道_可爱！','多|多少|几','不知道 + 多 + tính từ.','buzhidao'),
  D('d5','人们_网上认识的朋友叫“网友”。','管|对|往','Mẫu 管 A 叫 B.','guan'),
  D('d6','去机场要_这座大桥。','经过|度过|然而','Đi ngang qua nơi chốn: 经过.','tu')
],[
  T('t1','Anh ấy lau căn phòng sạch bóng.','他|把|房间|擦|得|干干净净','了|很','Tā bǎ fángjiān cā de gānganjìngjìng.','ba'),
  T('t2','Cả đêm tôi không ngủ.','我|一夜|没|睡','不|了','Wǒ yí yè méi shuì.','yi'),
  T('t3','Người Trung Quốc gọi điện thoại di động là “shǒujī”.','中国人|管|移动电话|叫|“手机”','把|在','Zhōngguórén guǎn yídòng diànhuà jiào "shǒujī".','guan',1)
]),

B('fazhan-tc1',2,'租房只要一个条件','Thuê nhà chỉ cần một điều kiện',{
  xiangjiu:{zh:'想……就……',vi:'Muốn gì làm nấy',huy:'Thích là làm',ct:'想 + V (+ từ nghi vấn) + 就 + V (+ cùng từ nghi vấn).',s:48},
  laikan:{zh:'从……来看',vi:'Xét về …',huy:'Nhìn từ mọi phía',ct:'从 + phương diện + 来看，kết luận hoặc đánh giá.',s:49},
  zaibuguo:{zh:'再……不过了',vi:'Không gì … hơn',huy:'Nhất rồi',ct:'再 + tính từ + 不过了: mức độ cao nhất.',s:50},
  kuangqie:{zh:'况且',vi:'Vả lại',huy:'Lý lẽ đầy đủ',ct:'Nêu lý do，况且 + thêm lý do (thường kèm 也/还/又).',s:51},
  kanlai:{zh:'在……看来',vi:'Theo cách nhìn của …',huy:'Nêu quan điểm',ct:'在 + người + 看来，ý kiến. Đã dùng thì không thêm 觉得.',s:52},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:64}
},[
  S('s1','你|想吃什么|就|买什么','Nǐ xiǎng chī shénme jiù mǎi shénme.','Bạn muốn ăn gì thì mua nấy.','xiangjiu'),
  S('s2','从地点|来看|，|这套房子|再合适|不过了','Cóng dìdiǎn lái kàn, zhè tào fángzi zài héshì búguò le.','Xét về vị trí, căn nhà này không gì hợp hơn.','laikan'),
  S('s3','我不想去|，|况且|天|也晚了','Wǒ bù xiǎng qù, kuàngqiě tiān yě wǎn le.','Tôi không muốn đi, vả lại trời cũng muộn rồi.','kuangqie'),
  S('s4','在他看来|，|图书馆|不是|重要的设施','Zài tā kànlái, túshūguǎn bú shì zhòngyào de shèshī.','Theo anh ấy, thư viện không phải công trình quan trọng.','kanlai'),
  S('s5','这个方法|再|简单|不过了','Zhège fāngfǎ zài jiǎndān búguò le.','Cách này không thể đơn giản hơn.','zaibuguo'),
  S('s6','我给朋友|一一|介绍了|这几套房子','Wǒ gěi péngyou yīyī jièshàole zhè jǐ tào fángzi.','Tôi giới thiệu lần lượt mấy căn nhà này cho bạn.','tu')
],[
  H('h1','Péngyou 朋友','周末你打算怎么过？','我想睡就睡，想玩儿就玩儿。',['我想睡玩儿就，想就睡。~Mẫu: 想 + V + 就 + V.','我就想睡睡，就想玩儿玩儿想。~想 đứng đầu, 就 đứng giữa hai động từ.','我睡就想睡，玩儿就想玩儿想。~想 phải đứng trước động từ thứ nhất.'],'xiangjiu'),
  H('h2','Péngyou 朋友','你觉得这套房子贵吗？','从价格来看，这套房子不贵。',['从来看价格，这套房子不贵。~Phương diện đứng giữa 从 và 来看.','来看从价格，这套房子不贵。~从 đứng đầu cụm.','价格从来看，这套房子不贵。~Mẫu: 从 + N + 来看.'],'laikan'),
  H('h3','Péngyou 朋友','我想帮助那个失学的孩子。','这样做再好不过了。',['这样做不过再好了。~Mẫu: 再 + Adj + 不过了.','这样做好再不过了。~再 đứng trước tính từ.','这样做再不过好了。~Tính từ đứng giữa 再 và 不过.'],'zaibuguo'),
  H('h4','Péngyou 朋友','现在就走吗？','别走了，天晚了，况且又下雨了。',['别走了，天晚了，又况且下雨了。~况且 đứng trước 又.','别走了，天晚了，下雨又况且了。~况且 đứng đầu vế bổ sung lý do.','别走了，天晚了，况下雨且又了。~况且 là một từ, không tách.'],'kuangqie'),
  H('h5','Lǎoshī 老师','学汉语什么最难？','在我看来，声调最难。',['在看来我，声调最难。~Người đứng giữa 在 và 看来.','看来在我，声调最难。~Mẫu: 在 + người + 看来.','在我看来，我觉得声调最难。~在我看来 đã nghĩa là “tôi cho rằng”, không thêm 我觉得.'],'kanlai')
],[
  D('d1','你想学什么专业_报什么专业吧。','就|才|但|被','想……就……: muốn gì chọn nấy.','xiangjiu'),
  D('d2','_价格来看，这套房子不贵。','从|对|把|被','从……来看: xét về ….','laikan'),
  D('d3','能成为志愿者，真是_幸福不过了！','再|更|很|太','再……不过了.','zaibuguo'),
  D('d4','我不想去，_天也晚了。','况且|如果|难道|为了','况且: vả lại.','kuangqie'),
  D('d5','在很多人_，买房子是人生中的一件大事。','看来|看见|看书|看病','在……看来: theo cách nhìn của ….','kanlai'),
  D('d6','这家超市的商品很_。','齐全|骄傲|步行|考虑','齐全: đầy đủ.','tu')
],[
  T('t1','Bạn muốn ăn gì thì cứ gọi nấy.','你|想吃什么|就|点什么','才|哪儿','Nǐ xiǎng chī shénme jiù diǎn shénme.','xiangjiu'),
  T('t2','Chuyện này đối với anh ấy thì không gì dễ hơn.','这件事|对他来说|再|容易|不过了','更|很','Zhè jiàn shì duì tā lái shuō zài róngyì búguò le.','zaibuguo'),
  T('t3','Theo tôi, thư viện quan trọng hơn siêu thị.','在我看来|，|图书馆|比超市|更重要','我觉得|很重要','Zài wǒ kànlái, túshūguǎn bǐ chāoshì gèng zhòngyào.','kanlai'),
  T('t4','Xét về vị trí, căn nhà này rất gần chỗ tôi đi làm.','从地点|来看|，|这套房子|离我上班的地方|很近','看来|在','Cóng dìdiǎn lái kàn, zhè tào fángzi lí wǒ shàngbān de dìfang hěn jìn.','laikan',1)
]),

B('fazhan-tc1',3,'我和父亲的“战争”','“Cuộc chiến” giữa tôi và bố',{
  shuojiu:{zh:'说V就V',vi:'Nói là làm',huy:'Nhanh như chớp',ct:'说 + V + 就 + V (cùng một động từ): xảy ra rất nhanh.',s:60},
  zhidao:{zh:'直到……为止',vi:'Cho đến khi … mới thôi',huy:'Theo đến cùng',ct:'S + V，直到 + mốc thời gian hoặc sự việc + 为止.',s:61},
  hao:{zh:'……，好……',vi:'Để (mục đích)',huy:'Có mục đích rõ',ct:'Vế 1 nêu việc làm，好 + mục đích. Vế sau có chủ ngữ thì 好 đứng sau chủ ngữ.',s:62},
  zaijiu:{zh:'再……，就……',vi:'Còn … nữa thì …',huy:'Cảnh báo trước',ct:'再 + V/不V，就 + kết quả: nếu còn tiếp tục thì sẽ ….',s:63},
  eryi:{zh:'只不过……而已',vi:'Chẳng qua chỉ … mà thôi',huy:'Chuyện nhỏ thôi',ct:'只不过(是) + N/VP + 而已: nói nhẹ đi mức độ sự việc.',s:64},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:75}
},[
  S('s1','名字|怎么能|说改|就改','Míngzi zěnme néng shuō gǎi jiù gǎi?','Tên sao nói đổi là đổi được?','shuojiu'),
  S('s2','我就不吃饭|，|直到|他答应|为止','Wǒ jiù bù chīfàn, zhídào tā dāying wéizhǐ.','Tôi sẽ không ăn cơm cho đến khi bố đồng ý.','zhidao'),
  S('s3','我想去外地上大学|，|好|摆脱他的控制','Wǒ xiǎng qù wàidì shàng dàxué, hǎo bǎituō tā de kòngzhì.','Tôi muốn đi học đại học xa để thoát khỏi sự kiểm soát của bố.','hao'),
  S('s4','你们|再这样|，|就|到大街上去吵','Nǐmen zài zhèyàng, jiù dào dàjiē shang qù chǎo.','Hai người còn thế nữa thì ra đường mà cãi.','zaijiu'),
  S('s5','只不过|是|开个玩笑|而已','Zhǐ búguò shì kāi ge wánxiào éryǐ.','Chẳng qua chỉ là đùa một chút thôi.','eryi'),
  S('s6','我|悄悄地|看了|他一眼','Wǒ qiāoqiāo de kànle tā yì yǎn.','Tôi lặng lẽ nhìn ông một cái.','tu')
],[
  H('h1','Péngyou 朋友','他刚才还在这儿，人呢？','他说走就走了。',['他说就走走了。~Mẫu: 说 + V + 就 + V.','他走说就走了。~说 đứng trước động từ thứ nhất.','他就说走走了。~就 đứng giữa hai động từ.'],'shuojiu'),
  H('h2','Péngyou 朋友','他们每天练到什么时候？','他们一直练，直到跑不动为止。',['他们一直练，为止跑不动直到。~直到 đứng đầu, 为止 đứng cuối.','他们一直练，直到为止跑不动。~Sự việc nằm giữa 直到 và 为止.','他们一直练，跑不动直到为止。~直到 đứng trước sự việc.'],'zhidao'),
  H('h3','Péngyou 朋友','你为什么每天跑步？','我每天跑步，好减肥。',['我每天跑步，减肥好。~好 đứng trước mục đích.','我好每天跑步，减肥。~好 ở vế sau.','我每天跑步，减好肥。~好 không chen vào giữa động từ.'],'hao'),
  H('h4','Háizi 孩子','我不想复习，我想玩儿。','你再不复习，就考不及格了。',['你不再复习，才考不及格了。~Mẫu: 再不 V，就…….','你就不复习，再考不及格了。~再 ở vế điều kiện, 就 ở vế kết quả.','你再不复习，考就不及格了。~就 đứng trước động từ 考.'],'zaijiu'),
  H('h5','Péngyou 朋友','你刚才的话让她生气了。','我只不过开个玩笑而已。',['我而已开个玩笑只不过。~而已 đứng cuối câu.','我只不过而已开个玩笑。~Nội dung nằm giữa 只不过 và 而已.','我开个玩笑而已只不过。~只不过 đứng trước động từ.'],'eryi')
],[
  D('d1','这天气说变_变。','就|才|也|都','说V就V.','shuojiu'),
  D('d2','他不答应，我就不吃饭，直到他答应_。','为止|而已|以来|起来','直到……为止.','zhidao'),
  D('d3','请您留个电话，到时候我们_通知您。','好|很|太|最','……，好……: để tiện thông báo.','hao'),
  D('d4','你_不离开，我就打110了！','再|很|太|更','再不……就…….','zaijiu'),
  D('d5','我只不过问了一句_。','而已|为止|以来|左右','只不过……而已.','eryi'),
  D('d6','这么简单的题，他_做错了。','居然|重新|答应|保险','居然: vậy mà (bất ngờ).','tu')
],[
  T('t1','Sao bạn nói đi là đi vậy?','你怎么|说走|就走|啊','才走|走说','Nǐ zěnme shuō zǒu jiù zǒu a?','shuojiu'),
  T('t2','Tôi chẳng qua chỉ đùa một chút thôi.','我|只不过|开个玩笑|而已','为止|才','Wǒ zhǐ búguò kāi ge wánxiào éryǐ.','eryi'),
  T('t3','Bạn còn không ôn bài thì sẽ thi trượt đấy.','你|再不复习|，|就|考不及格了','才|又','Nǐ zài bú fùxí, jiù kǎo bù jígé le.','zaijiu'),
  T('t4','Tôi sẽ đợi ở đây cho đến khi anh ấy về mới thôi.','我要在这里等|，|直到|他回来|为止','而已|才','Wǒ yào zài zhèlǐ děng, zhídào tā huílái wéizhǐ.','zhidao',1)
]),

B('fazhan-tc1',4,'最认真的快递员','Nhân viên giao hàng tận tâm nhất',{
  haimei:{zh:'还没……，就……',vi:'Chưa … đã …',huy:'Nhanh hơn dự tính',ct:'还没 + V₁，就 + V₂: việc sau đến trước khi việc trước xảy ra.',s:48},
  feibuke:{zh:'非……不可',vi:'Nhất định phải …',huy:'Quyết không lùi',ct:'非 + (要/得) V + 不可/不行: nhất định phải, hoặc chắc chắn sẽ.',s:49},
  meiyou:{zh:'没有……不……',vi:'Không ai không …',huy:'Phủ định hai lần',ct:'没有 + 一个人/谁/哪个 + 不 + V: ai cũng, cái gì cũng.',s:50},
  dao:{zh:'倒',vi:'Lại (trái dự đoán)',huy:'Bất ngờ chưa',ct:'S + 倒 + V/Adj ở vế sau: kết quả ngược với điều thường nghĩ.',s:51},
  yijiu:{zh:'一……就是……',vi:'Một mạch tới …',huy:'Một hơi dài',ct:'一 + V + 就是 + số lượng: nhiều hoặc kéo dài lâu.',s:52},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:65}
},[
  S('s1','我|还没|说完|，|他|就走了','Wǒ hái méi shuōwán, tā jiù zǒu le.','Tôi chưa nói xong anh ấy đã đi.','haimei'),
  S('s2','这件事我|非|告诉他|不可','Zhè jiàn shì wǒ fēi gàosu tā bùkě.','Chuyện này tôi nhất định phải nói cho anh ấy.','feibuke'),
  S('s3','班里|没有一个人|不喜欢|她','Bān li méiyǒu yí ge rén bù xǐhuan tā.','Trong lớp không ai là không thích cô ấy.','meiyou'),
  S('s4','这包|不漂亮|，|倒|很实用','Zhè bāo bú piàoliang, dào hěn shíyòng.','Cái túi này không đẹp nhưng lại rất tiện dụng.','dao'),
  S('s5','她|在中国|一住|就是|十年','Tā zài Zhōngguó yí zhù jiùshì shí nián.','Cô ấy sống ở Trung Quốc một mạch mười năm.','yijiu'),
  S('s6','他|每次都要|认真确认|签收人的身份','Tā měi cì dōu yào rènzhēn quèrèn qiānshōurén de shēnfèn.','Lần nào anh ấy cũng xác nhận kỹ danh tính người ký nhận.','tu')
],[
  H('h1','Péngyou 朋友','他进门以后说什么了？','他还没说话，脸就红了。',['他没还说话，脸就红了。~还没 là một cụm, 还 đứng trước 没.','他还没说话，脸才红了。~Vế sau dùng 就.','他就没说话，脸还红了。~还没 ở vế đầu, 就 ở vế sau.'],'haimei'),
  H('h2','Péngyou 朋友','这件事你要告诉妈妈吗？','这件事我非告诉她不可。',['这件事我不可告诉她非。~非 đứng trước động từ, 不可 đứng cuối.','这件事我非不可告诉她。~Nội dung nằm giữa 非 và 不可.','这件事我非告诉她可不。~Đúng thứ tự là 不可.'],'feibuke'),
  H('h3','Lǎoshī 老师','班里的同学喜欢王老师吗？','班里没有一个人不喜欢王老师。',['班里没有一个人喜欢不王老师。~不 đứng trước động từ.','班里一个人不没有喜欢王老师。~Mẫu: 没有 + 一个人 + 不 + V.','班里不有一个人没喜欢王老师。~Phủ định của 有 là 没有.'],'meiyou'),
  H('h4','Péngyou 朋友','哥哥和弟弟谁去了？','哥哥没去，弟弟倒去了。',['哥哥没去，倒弟弟去了。~倒 đứng sau chủ ngữ.','哥哥没去，弟弟去倒了。~倒 đứng trước động từ.','哥哥没去，弟弟去了倒。~倒 không đứng cuối câu.'],'dao'),
  H('h5','Māma 妈妈','他玩儿游戏玩儿了多长时间？','他一玩儿就是一整天。',['他一玩儿是就一整天。~Mẫu: 一 + V + 就是.','他就玩儿一是一整天。~一 đứng trước động từ.','他一玩儿一整天就是。~就是 đứng trước thời lượng.'],'yijiu')
],[
  D('d1','比赛_开始，大家就已经知道结果了。','还没|别|很|太','还没……就……: chưa … đã ….','haimei'),
  D('d2','要想通过考试，平时非得好好儿学习_。','不行|而已|为止|不过','非得……不行.','feibuke'),
  D('d3','到了北京，没有谁_想去天安门看一看。','不|把|被|吗','没有谁不……: ai cũng ….','meiyou'),
  D('d4','他看起来不像经理，_像个还没毕业的大学生。','倒|非|递|被','倒: lại, trái lại.','dao'),
  D('d5','别的快递员很快改行了，他一干_是两年。','就|很|太|把','一……就是…….','yijiu'),
  D('d6','您的快件到了，请您_。','签收|出头|整洁|流利','签收: ký nhận.','tu')
],[
  T('t1','Tôi chưa nói xong anh ấy đã đi mất.','我|还没|说完|，|他|就走了','才|不','Wǒ hái méi shuōwán, tā jiù zǒu le.','haimei'),
  T('t2','Căn phòng không to nhưng lại rất sáng.','房间|不大|，|倒|很亮','非|老','Fángjiān bú dà, dào hěn liàng.','dao'),
  T('t3','Bà tôi sống ở Hà Nội một mạch năm mươi năm.','我奶奶|在河内|一住|就是|五十年','才是|很','Wǒ nǎinai zài Hénèi yí zhù jiùshì wǔshí nián.','yijiu'),
  T('t4','Cả lớp không ai là không thích cô giáo Vương.','全班|没有一个人|不|喜欢|王老师','没|都','Quán bān méiyǒu yí ge rén bù xǐhuan Wáng lǎoshī.','meiyou',1)
]),

B('fazhan-tc1',5,'最好的教育','Nền giáo dục tốt nhất',{
  bijing:{zh:'……，可毕竟……',vi:'Nhưng dù sao …',huy:'Xét cho cùng',ct:'A是A/虽然……，可毕竟 + sự thật quan trọng.',s:59},
  zenme:{zh:'怎么V也V不+C',vi:'Thế nào cũng không …',huy:'Cố hết cách',ct:'怎么 + V + 也 + V + 不 + C: làm đủ cách vẫn không đạt.',s:60},
  zhezhe:{zh:'V着V着',vi:'Đang … thì …',huy:'Đang vui thì …',ct:'V着V着，xuất hiện hành động hoặc tình huống mới.',s:61},
  wulun:{zh:'无论……，都……',vi:'Bất kể … đều …',huy:'Mọi hoàn cảnh',ct:'无论 + từ nghi vấn / A还是B / A不A，都/也 + kết quả.',s:62},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:75}
},[
  S('s1','房子小是小|，|可毕竟|是我们自己的家','Fángzi xiǎo shì xiǎo, kě bìjìng shì wǒmen zìjǐ de jiā.','Nhà nhỏ thì nhỏ, nhưng dù sao cũng là nhà của mình.','bijing'),
  S('s2','我|怎么学|也|学不会','Wǒ zěnme xué yě xué bu huì.','Tôi học thế nào cũng không biết.','zenme'),
  S('s3','她|走着走着|，|忽然|看到一辆车','Tā zǒuzhe zǒuzhe, hūrán kàndào yí liàng chē.','Cô ấy đang đi thì bỗng thấy một chiếc xe.','zhezhe'),
  S('s4','无论多忙|，|他都|给父母打电话','Wúlùn duō máng, tā dōu gěi fùmǔ dǎ diànhuà.','Dù bận đến đâu, anh ấy cũng gọi điện cho bố mẹ.','wulun'),
  S('s5','父母|教育我|珍惜|每一粒米','Fùmǔ jiàoyù wǒ zhēnxī měi yí lì mǐ.','Bố mẹ dạy tôi quý từng hạt gạo.','tu'),
  S('s6','朋友|劝我|别抽烟了','Péngyou quàn wǒ bié chōuyān le.','Bạn khuyên tôi đừng hút thuốc nữa.','tu')
],[
  H('h1','Péngyou 朋友','这套房子这么小，你喜欢吗？','小是小，可毕竟是自己的家。',['小是小，毕竟可是自己的家。~Thứ tự: 可毕竟.','是小小，可毕竟是自己的家。~Mẫu: A 是 A (小是小).','小是小，可是自己的毕竟家。~毕竟 đứng trước vị ngữ.'],'bijing'),
  H('h2','Tóngxué 同学','这道题你做出来了吗？','我怎么做也做不出来。',['我怎么做也做出来不。~不 đứng giữa V và bổ ngữ.','我做怎么也做不出来。~怎么 đứng trước động từ.','我也做怎么做不出来。~Mẫu: 怎么 V 也 V 不 C.'],'zenme'),
  H('h3','Péngyou 朋友','他们俩怎么吵起来了？','两个人说着说着就吵起来了。',['两个人说说着着就吵起来了。~Lặp cả cụm V着: 说着说着.','两个人着说着说就吵起来了。~着 đứng sau động từ.','两个人说着就说吵起来了。~说着说着 đi liền nhau.'],'zhezhe'),
  H('h4','Péngyou 朋友','天气不好你也去跑步吗？','无论天气好不好，我都去跑步。',['无论天气很不好，我都去跑步。~Sau 无论 phải là từ nghi vấn, A还是B hoặc A不A.','无论天气好不好，都我去跑步。~都 đứng sau chủ ngữ.','天气无论好，我不都去跑步。~Mẫu: 无论 + A不A，S + 都 + V.'],'wulun'),
  H('h5','Māma 妈妈','老同学见面聊得怎么样？','想说的话太多了，怎么说也说不完。',['想说的话太多了，怎么说也说完不。~不 đứng giữa 说 và 完.','想说的话太多了，怎么也说说不完。~Mẫu: 怎么 V 也 V 不 C.','想说的话太多了，怎么说不也说完。~也 đứng giữa hai động từ.'],'zenme')
],[
  D('d1','这房子不错是不错，可_不是自己的家。','毕竟|无论|如果|只要','可毕竟: nhưng dù sao.','bijing'),
  D('d2','书法太难了，我怎么学_学不会。','也|很|太|被','怎么V也V不C.','zenme'),
  D('d3','我们谈着_，老板进来了。','谈着|谈了|谈过|着谈','V着V着: đang … thì ….','zhezhe'),
  D('d4','_走到哪儿，我都不会忘记自己的亲人。','无论|虽然|因为|毕竟','无论……都…….','wulun'),
  D('d5','他被北京大学_了。','录取|合作|剩下|老实','录取: trúng tuyển, nhận vào.','tu'),
  D('d6','当老师要有_。','责任心|露天|沿海|剩下','责任心: tinh thần trách nhiệm.','tu')
],[
  T('t1','Đắt thì đắt, nhưng dù sao chất lượng cũng tốt.','贵是贵|，|可毕竟|质量好','无论|是贵贵','Guì shì guì, kě bìjìng zhìliàng hǎo.','bijing'),
  T('t2','Hai người nói chuyện một hồi thì cãi nhau.','两个人|说着说着|就|吵起来了','才|说了说','Liǎng ge rén shuōzhe shuōzhe jiù chǎo qǐlái le.','zhezhe'),
  T('t3','Dù bận đến đâu, anh ấy cũng gọi điện cho bố mẹ.','无论多忙|，|他都|给父母打电话','虽然|才','Wúlùn duō máng, tā dōu gěi fùmǔ dǎ diànhuà.','wulun'),
  T('t4','Bài này khó quá, tôi làm thế nào cũng không ra.','这道题|太难了|，|我|怎么做|也|做不出来','做出来|就','Zhè dào tí tài nán le, wǒ zěnme zuò yě zuò bu chūlái.','zenme',1)
]),

B('fazhan-tc1',6,'电梯里的1分27秒','1 phút 27 giây trong thang máy',{
  youqi:{zh:'……，尤其是……',vi:'…, nhất là …',huy:'Chỉ đúng điểm nhấn',ct:'Nêu tình hình chung，尤其是 + phần nổi bật nhất.',s:49},
  xingkui:{zh:'幸亏',vi:'May mà',huy:'May quá đi',ct:'幸亏 + điều kiện thuận lợi，不然/要不 + kết quả xấu đã tránh được.',s:50},
  meiyoubi:{zh:'没有比……更……的了',vi:'Không gì … hơn',huy:'Số một',ct:'没有比 + A + 更 + Adj + 的了: A là nhất.',s:51},
  ningke:{zh:'宁可……，也不/也要……',vi:'Thà … còn hơn …',huy:'Chọn có chủ kiến',ct:'宁可 + A，也不 + B: thà A còn hơn B.',s:52},
  laiqu:{zh:'V来V去',vi:'… đi … lại',huy:'Tới lui nhiều lần',ct:'V来V去: động tác lặp đi lặp lại, vế sau thường là kết quả.',s:53},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:65}
},[
  S('s1','她喜欢运动|，|尤其是|游泳','Tā xǐhuan yùndòng, yóuqí shì yóuyǒng.','Cô ấy thích thể thao, nhất là bơi.','youqi'),
  S('s2','幸亏|你没告诉她|，|不然|她又要担心了','Xìngkuī nǐ méi gàosu tā, bùrán tā yòu yào dānxīn le.','May mà bạn không nói với cô ấy, không thì cô ấy lại lo.','xingkui'),
  S('s3','没有比|健康|更重要的了','Méiyǒu bǐ jiànkāng gèng zhòngyào de le.','Không gì quan trọng hơn sức khỏe.','meiyoubi'),
  S('s4','我宁可走路|，|也不|挤公交车','Wǒ nìngkě zǒulù, yě bù jǐ gōngjiāochē.','Tôi thà đi bộ còn hơn chen xe buýt.','ningke'),
  S('s5','我找来找去|，|也|没找到','Wǒ zhǎo lái zhǎo qù, yě méi zhǎodào.','Tôi tìm tới tìm lui vẫn không thấy.','laiqu'),
  S('s6','当老师|每天都要|和学生|打交道','Dāng lǎoshī měi tiān dōu yào hé xuésheng dǎ jiāodào.','Làm giáo viên ngày nào cũng phải tiếp xúc với học sinh.','tu')
],[
  H('h1','Péngyou 朋友','你喜欢吃水果吗？','喜欢，尤其是芒果。',['喜欢，芒果尤其是。~尤其是 đứng trước phần được nhấn mạnh.','喜欢，是尤其芒果。~Đúng thứ tự là 尤其是.','喜欢，尤芒果其是。~尤其 là một từ, không tách.'],'youqi'),
  H('h2','Péngyou 朋友','昨天下雨，你淋湿了吗？','幸亏我带了伞，不然就淋湿了。',['幸亏我带了伞，就不然淋湿了。~不然 đứng trước 就.','不然我带了伞，幸亏就淋湿了。~幸亏 nêu điều may, 不然 nêu hậu quả.','我带了伞幸亏，不然就淋湿了。~幸亏 đứng trước điều kiện may mắn.'],'xingkui'),
  H('h3','Péngyou 朋友','你妈妈做的菜怎么样？','没有比妈妈做的菜更好吃的了。',['没有比更好吃妈妈做的菜了。~Đối tượng đứng ngay sau 比.','没有妈妈做的菜比更好吃的了。~Mẫu: 没有比 + A + 更…….','没比有妈妈做的菜更好吃的了。~Cụm mở đầu là 没有比.'],'meiyoubi'),
  H('h4','Péngyou 朋友','现在公交车很挤，你坐吗？','我宁可走路，也不挤公交车。',['我宁可挤公交车，也不坐公交车。~Hai vế mâu thuẫn: vế sau phải là điều muốn tránh.','我宁可走路，不也挤公交车。~Đúng thứ tự là 也不.','我走路宁可，也不挤公交车。~宁可 đứng trước lựa chọn.'],'ningke'),
  H('h5','Māma 妈妈','你的钥匙找到了吗？','我找来找去，也没找到。',['我找来去找，也没找到。~Mẫu: V来V去.','我来找去找，也没找到。~来 đứng sau động từ.','我找来找去，没也找到。~也 đứng trước 没.'],'laiqu')
],[
  D('d1','她常常头疼，_是在工作紧张的时候。','尤其|宁可|幸亏|无论','尤其是: nhất là.','youqi'),
  D('d2','_你提醒了我，要不我早把这件事忘了。','幸亏|宁可|尤其|即使','幸亏: may mà.','xingkui'),
  D('d3','没有比这次考试_糟糕的了。','更|很|太|最','没有比……更……的了.','meiyoubi'),
  D('d4','我宁可多花点儿钱坐出租车，也_挤公交车。','不|很|才|被','宁可……也不…….','ningke'),
  D('d5','想_想去，还是应该改变自己。','来|着|了|过','想来想去: nghĩ đi nghĩ lại.','laiqu'),
  D('d6','刚到这儿，这个城市对我来说很_。','陌生|害羞|消失|打交道','陌生: lạ lẫm.','tu')
],[
  T('t1','May mà bạn nhắc tôi, không thì tôi quên mất rồi.','幸亏|你提醒了我|，|不然|我就忘了','尤其|虽然','Xìngkuī nǐ tíxǐngle wǒ, bùrán wǒ jiù wàng le.','xingkui'),
  T('t2','Không gì quan trọng hơn sức khỏe.','没有比|健康|更|重要的了','很|最','Méiyǒu bǐ jiànkāng gèng zhòngyào de le.','meiyoubi'),
  T('t3','Tôi thà đi bộ còn hơn chen xe buýt.','我|宁可|走路|，|也不|挤公交车','幸亏|也要','Wǒ nìngkě zǒulù, yě bù jǐ gōngjiāochē.','ningke'),
  T('t4','Nghĩ đi nghĩ lại, tôi vẫn quyết định học tiếng Trung.','想来想去|，|我|还是|决定|学汉语','想着想着|尤其','Xiǎng lái xiǎng qù, wǒ háishi juédìng xué Hànyǔ.','laiqu',1)
]),

B('fazhan-tc1',7,'我在中国学“大方”','Tôi học cách “hào phóng” ở Trung Quốc',{
  fanzheng:{zh:'反正',vi:'Dù sao, đằng nào cũng',huy:'Chắc như đinh',ct:'反正 + lý do / kết quả không đổi; vế trước thường có 无论、不管.',s:58},
  weier:{zh:'因为……而…… / 为……而……',vi:'Vì … mà …',huy:'Rõ nguyên do',ct:'S + 为 / 因为 + nguyên nhân, mục đích + 而 + hành động, kết quả.',s:59},
  jiusuan:{zh:'就算……，也……',vi:'Dù cho … cũng …',huy:'Không lay chuyển',ct:'就算 + giả định，S + 也 + kết quả không đổi.',s:60},
  yaoburan:{zh:'要不然',vi:'Nếu không thì',huy:'Lo xa',ct:'Việc nên làm，要不然 + kết quả không hay.',s:61},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:74}
},[
  S('s1','反正|我今天没事|，|我陪你去吧','Fǎnzhèng wǒ jīntiān méi shì, wǒ péi nǐ qù ba.','Đằng nào hôm nay tôi cũng rảnh, để tôi đi cùng bạn.','fanzheng'),
  S('s2','他|为|学好汉语|而|来中国','Tā wèi xuéhǎo Hànyǔ ér lái Zhōngguó.','Anh ấy đến Trung Quốc để học tốt tiếng Hán.','weier'),
  S('s3','就算|工作很忙|，|我|也|要给父母打电话','Jiùsuàn gōngzuò hěn máng, wǒ yě yào gěi fùmǔ dǎ diànhuà.','Dù công việc bận, tôi cũng phải gọi điện cho bố mẹ.','jiusuan'),
  S('s4','快走吧|，|要不然|我们|就迟到了','Kuài zǒu ba, yàobùrán wǒmen jiù chídào le.','Đi nhanh đi, không thì chúng ta muộn mất.','yaoburan'),
  S('s5','他们|正|抢着|付钱','Tāmen zhèng qiǎngzhe fù qián.','Họ đang giành nhau trả tiền.','tu'),
  S('s6','新郎新娘|给客人们|敬酒','Xīnláng xīnniáng gěi kèrénmen jìngjiǔ.','Cô dâu chú rể mời rượu khách.','tu')
],[
  H('h1','Péngyou 朋友','外面下雨了，我们还去吗？','去吧，反正我们有伞。',['去吧，我们反正有伞吗。~Câu khẳng định nêu lý do, không thêm 吗.','去吧，有反正我们伞。~反正 đứng trước cả cụm “chủ ngữ + vị ngữ”.'],'fanzheng'),
  H('h2','Péngyou 朋友','你为什么每天这么早起床？','我为锻炼身体而早起。',['我而锻炼身体为早起。~Thứ tự là 为……而…….','我早起而为锻炼身体。~Mục đích đứng sau 为, hành động đứng sau 而.'],'weier'),
  H('h3','Péngyou 朋友','这件衣服很贵，你还买吗？','就算很贵，我也要买。',['就算很贵，也我要买。~也 đứng sau chủ ngữ.','虽然就很贵，我算也要买。~就算 là một từ, không tách.'],'jiusuan'),
  H('h4','Māma 妈妈','今天天气很冷，我穿这件可以吗？','多穿点儿吧，要不然会感冒的。',['多穿点儿吧，虽然会感冒的。~Nêu hậu quả dùng 要不然, không dùng 虽然.','要不然多穿点儿吧，会感冒的。~要不然 đứng trước hậu quả.'],'yaoburan'),
  H('h5','Péngyou 朋友','谢谢你请我吃饭，下次我请你。','别客气，朋友之间不用在乎这些。',['别客气，朋友之间不用在这些乎。~在乎 là một từ, không tách.','别客气，朋友之间在乎不用这些。~不用 đứng trước động từ.'],'tu')
],[
  D('d1','_你去不去，反正我是要去的。','不管|就算|因为|要不然','不管……反正……: dù thế nào thì cũng vậy.','fanzheng'),
  D('d2','他为实现自己的理想_努力工作。','而|却|才|就','为……而…….','weier'),
  D('d3','就算你不告诉我，别人_会跟我说的。','也|就|才|却','就算……，也…….','jiusuan'),
  D('d4','谢谢你提醒我，_我早把这件事忘了。','要不然|就算|反正|因为','要不然: nếu không thì.','yaoburan'),
  D('d5','中国人很爱_，请客时总是抢着付钱。','面子|环境|物价|收入','爱面子: trọng thể diện.','tu'),
  D('d6','送礼物以前，别忘了把_撕下来。','价签|贺卡|护身符|花招','价签: tem giá.','tu')
],[
  T('t1','Đằng nào cũng còn sớm, chúng ta đi bộ đi.','反正|时间还早|，|我们|走路去吧','就算|因为','Fǎnzhèng shíjiān hái zǎo, wǒmen zǒulù qù ba.','fanzheng'),
  T('t2','Tôi còn mừng vì giá cả ở Trung Quốc thấp.','我|还|因为|中国的物价低|而|感到惊喜','所以|但是','Wǒ hái yīnwèi Zhōngguó de wùjià dī ér gǎndào jīngxǐ.','weier'),
  T('t3','Dù anh ấy rất có năng lực cũng không có bạn.','就算|他|很有能力|，|也|没有朋友','反正|要不然','Jiùsuàn tā hěn yǒu nénglì, yě méiyǒu péngyou.','jiusuan'),
  T('t4','Bạn nên mặc áo bông, không thì sẽ cảm đấy.','你应该穿棉衣|，|要不然|会感冒的','就算|而','Nǐ yīnggāi chuān miányī, yàobùrán huì gǎnmào de.','yaoburan',1)
]),

B('fazhan-tc1',8,'天使之笔','Ngòi bút thiên thần',{
  yaome:{zh:'要么……，要么……',vi:'Hoặc … hoặc …',huy:'Chọn một trong hai',ct:'要么 + lựa chọn A，要么 + lựa chọn B.',s:62},
  hebi:{zh:'何必……（呢）',vi:'Cần gì phải …',huy:'Nhẹ lòng',ct:'S + 何必 + động từ / tính từ +（呢）？ Ý là không cần thiết.',s:63},
  jianzhi:{zh:'简直',vi:'Quả thực là',huy:'Nhấn hết cỡ',ct:'简直 + 像… / 是… / tính từ + mức độ cao; giọng phóng đại.',s:64},
  guaibude:{zh:'怪不得',vi:'Thảo nào',huy:'Hiểu ra rồi',ct:'怪不得 + kết quả，原来 + nguyên nhân.',s:65},
  chayidianr:{zh:'差（一）点儿',vi:'Suýt nữa',huy:'Thoát trong gang tấc',ct:'Việc không mong muốn: 差点儿（没）+ V đều là chưa xảy ra.',s:66},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:79}
},[
  S('s1','周末我|要么|在家看书|，|要么|去公园散步','Zhōumò wǒ yàome zài jiā kàn shū, yàome qù gōngyuán sànbù.','Cuối tuần tôi hoặc ở nhà đọc sách, hoặc ra công viên đi dạo.','yaome'),
  S('s2','为了一点儿小事|，|何必|生这么大的气呢','Wèile yìdiǎnr xiǎo shì, hébì shēng zhème dà de qì ne?','Vì chút chuyện nhỏ, cần gì giận đến thế?','hebi'),
  S('s3','这里的风景|简直|像|一幅画','Zhèlǐ de fēngjǐng jiǎnzhí xiàng yì fú huà.','Phong cảnh ở đây quả thực như một bức tranh.','jianzhi'),
  S('s4','怪不得|他没来上课|，|原来|他病了','Guàibude tā méi lái shàngkè, yuánlái tā bìng le.','Thảo nào anh ấy không đi học, hóa ra bị ốm.','guaibude'),
  S('s5','路太滑了|，|我|差点儿|摔倒','Lù tài huá le, wǒ chàdiǎnr shuāidǎo.','Đường trơn quá, tôi suýt ngã.','chayidianr'),
  S('s6','她的诗|吸引了|很多读者','Tā de shī xīyǐnle hěn duō dúzhě.','Thơ của cô ấy đã thu hút nhiều độc giả.','tu')
],[
  H('h1','Péngyou 朋友','这个暑假你打算做什么？','要么去旅游，要么在家学汉语。',['要么去旅游，或者要么在家学汉语。~Không dùng 或者 cùng 要么.','去要么旅游，在家要么学汉语。~要么 đứng trước mỗi lựa chọn.'],'yaome'),
  H('h2','Péngyou 朋友','他不想来聚会，我再打个电话请他吧？','他不想来就算了，何必一再请他呢？',['他不想来就算了，何必不请他呢？~何必 đi với việc cho là không cần làm.','他不想来就算了，一再何必请他呢？~何必 đứng trước 一再.'],'hebi'),
  H('h3','Péngyou 朋友','你觉得汉字难不难？','刚开始学的时候，简直像天书一样。',['刚开始学的时候，像简直天书一样。~简直 đứng trước 像.','刚开始学的时候，天书简直一样像。~Mẫu: 简直像……一样.'],'jianzhi'),
  H('h4','Péngyou 朋友','小王在中国住过五年。','怪不得他汉语说得这么好。',['怪不得他在中国住过五年。~Sau 怪不得 là điều trước đó thấy lạ, không lặp lại nguyên nhân.','他汉语怪不得说得这么好吗。~怪不得 đứng đầu câu, không thêm 吗.'],'guaibude'),
  H('h5','Māma 妈妈','你怎么现在才到？','路上堵车，我差点儿没赶上火车，还好赶上了。',['路上堵车，我差点儿赶上火车，还好赶上了。~差点儿 + 赶上 (việc mong muốn, khẳng định) nghĩa là KHÔNG kịp.','路上堵车，我没差点儿赶上火车。~差点儿 đứng trước 没.'],'chayidianr')
],[
  D('d1','我们_坐飞机去，要么坐火车去。','要么|何必|简直|忍不住','要么……，要么…….','yaome'),
  D('d2','大方一点儿嘛，_那么小气呢？','何必|要么|简直|怪不得','何必: cần gì phải.','hebi'),
  D('d3','这儿夏天热得_让人受不了。','简直|何必|反复|随便','简直: quả thực là.','jianzhi'),
  D('d4','_他今天没有精神，原来昨天晚上他一夜没睡。','怪不得|要么|何必|差点儿','怪不得……原来…….','guaibude'),
  D('d5','昨天我_了，翻来翻去睡不着。','失眠|兴奋|掌握|废除','失眠: mất ngủ.','tu'),
  D('d6','学了三年，他已经_了两千多个汉字。','掌握|开设|拨通|比喻','掌握: nắm vững.','tu')
],[
  T('t1','Bạn đến hoặc tôi đi, cuối tuần chúng ta gặp nhau.','要么你来|，|要么我去|，|我们周末见面','何必|还是','Yàome nǐ lái, yàome wǒ qù, wǒmen zhōumò jiànmiàn.','yaome'),
  T('t2','Cần gì keo kiệt như thế?','何必|那么|小气|呢','简直|要么','Hébì nàme xiǎoqi ne?','hebi'),
  T('t3','Thảo nào trời lạnh thế, hóa ra tuyết rơi rồi.','怪不得|这么冷|，|原来|下雪了','何必|虽然','Guàibude zhème lěng, yuánlái xià xuě le.','guaibude'),
  T('t4','Cô ấy đẹp quá, quả thực như minh tinh.','她太漂亮了|，|简直|像|电影明星','何必|要么','Tā tài piàoliang le, jiǎnzhí xiàng diànyǐng míngxīng.','jianzhi',1)
]),

B('fazhan-tc1',9,'生物钟','Đồng hồ sinh học',{
  mei:{zh:'每……就／都……',vi:'Cứ mỗi … lại …',huy:'Đều như đồng hồ',ct:'每 + động từ / cụm động từ，就 / 都 + kết quả: việc lặp lại đều đặn.',s:67},
  nadang:{zh:'拿A当B',vi:'Coi A là B',huy:'Nhầm mà vui',ct:'S + 拿 + A + 当 + B = coi A như B; phủ định 拿A不当B.',s:68},
  weideshi:{zh:'……，为的是……',vi:'… là để …',huy:'Có mục đích',ct:'Vế trước nêu việc làm，为的是 + mục đích.',s:69},
  shenzhi:{zh:'甚至',vi:'Thậm chí',huy:'Nhấn tới cùng',ct:'A、B，甚至 + C + 都 / 也……: C là ví dụ nổi bật nhất.',s:70},
  fanshi:{zh:'凡是……，都……',vi:'Phàm … đều …',huy:'Không ngoại lệ',ct:'凡是 + phạm vi，都 + …; đứng trước chủ ngữ.',s:71},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:84}
},[
  S('s1','我们|每过十分钟|就|休息一会儿','Wǒmen měi guò shí fēnzhōng jiù xiūxi yíhuìr.','Cứ mười phút chúng tôi lại nghỉ một lát.','mei'),
  S('s2','我|一直|拿|中国|当|自己的第二故乡','Wǒ yìzhí ná Zhōngguó dàng zìjǐ de dì-èr gùxiāng.','Tôi luôn coi Trung Quốc là quê hương thứ hai.','nadang'),
  S('s3','他每天走路上学|，|为的是|锻炼身体','Tā měi tiān zǒulù shàngxué, wèi de shì duànliàn shēntǐ.','Anh ấy đi bộ đến trường mỗi ngày là để rèn luyện sức khỏe.','weideshi'),
  S('s4','他忙得|甚至|没有时间|吃饭','Tā máng de shènzhì méiyǒu shíjiān chīfàn.','Anh ấy bận đến mức không có cả thời gian ăn cơm.','shenzhi'),
  S('s5','凡是|学过的生词|，|他|都会用','Fánshì xué guo de shēngcí, tā dōu huì yòng.','Phàm là từ mới đã học, anh ấy đều biết dùng.','fanshi'),
  S('s6','睡眠|不足|会|影响|人的情绪','Shuìmián bùzú huì yǐngxiǎng rén de qíngxù.','Thiếu ngủ sẽ ảnh hưởng đến tâm trạng.','tu')
],[
  H('h1','Péngyou 朋友','你们多久休息一次？','我们每过一个小时，就休息十分钟。',['我们过每一个小时，就休息十分钟。~每 đứng trước 过.','我们每过一个小时，十分钟就休息。~Vế sau: 就 + động từ.'],'mei'),
  H('h2','Péngyou 朋友','你觉得这个老师怎么样？','她很好，拿我们当自己的孩子。',['她很好，拿我们当成自己孩子的。~Mẫu: 拿A当B, không thêm 的 ở cuối.','她很好，当我们拿自己的孩子。~Thứ tự: 拿 trước 当.'],'nadang'),
  H('h3','Péngyou 朋友','你为什么学汉语？','我想去中国工作，为的是多了解中国文化。',['我想去中国工作，为的是为了解中国文化。~为的是 đã mang nghĩa mục đích, không thêm 为了.','我为的是想去中国工作，多了解中国文化。~为的是 đứng ở vế sau.'],'weideshi'),
  H('h4','Péngyou 朋友','你妹妹怕动物吗？','怕，猫、狗，甚至小鸟她都怕。',['怕，猫、狗，小鸟甚至她都怕。~甚至 đứng trước ví dụ nổi bật nhất.','怕，甚至猫、狗，小鸟她都怕。~甚至 nêu mục cuối, không đứng đầu cả dãy.'],'shenzhi'),
  H('h5','Péngyou 朋友','哪些人可以参加晚会？','凡是这个学校的学生，都可以参加。',['这个学校的学生凡是，都可以参加。~凡是 đứng trước phạm vi.','凡是这个学校的学生，可以参加。~Vế sau thường có 都.'],'fanshi')
],[
  D('d1','公共汽车_过十分钟就来一辆。','每|凡|甚|总','每……就…….','mei'),
  D('d2','她们姐妹太像了，我常常_姐姐当妹妹。','拿|被|把到|对','拿A当B.','nadang'),
  D('d3','我不让你玩儿游戏，为的_让你好好儿复习。','是|要|有|了','……，为的是…….','weideshi'),
  D('d4','他很爱运动，足球、篮球，_游泳他都喜欢。','甚至|因为|可是|如果','甚至: thậm chí.','shenzhi'),
  D('d5','_是来过北京的人，都想去长城。','凡|每|只|总','凡是……，都…….','fanshi'),
  D('d6','熬夜对健康没有好处，容易让人_。','衰老|报时|开放|捉','衰老: già yếu.','tu')
],[
  T('t1','Cứ đến cuối tuần, chúng tôi đều đi leo núi.','每到|周末|，|我们|都去爬山','凡是|甚至','Měi dào zhōumò, wǒmen dōu qù páshān.','mei'),
  T('t2','Tôi luôn coi cô ấy như em gái ruột.','我|一直|拿|她|当|亲妹妹','把|为的是','Wǒ yìzhí ná tā dàng qīn mèimei.','nadang'),
  T('t3','Anh ấy dậy sớm mỗi ngày là để rèn luyện sức khỏe.','他|每天早起|，|为的是|锻炼身体','甚至|凡是','Tā měi tiān zǎoqǐ, wèi de shì duànliàn shēntǐ.','weideshi'),
  T('t4','Hễ là người từng đến đây đều thích nơi này.','凡是|来过这里的人|，|都|喜欢这个地方','每|甚至','Fánshì láiguo zhèlǐ de rén, dōu xǐhuan zhège dìfang.','fanshi',1)
]),

B('fazhan-tc1',10,'给咖啡加点儿盐','Cho thêm chút muối vào cà phê',{
  mingming:{zh:'明明',vi:'Rõ ràng là …',huy:'Biết rõ mà vẫn …',ct:'明明 + động từ / 是…，vế sau thường nêu điều trái ngược hoặc khó hiểu: 明明……，可是 / 怎么……',s:46},
  chuyu:{zh:'出于……',vi:'Vì, xuất phát từ …',huy:'Lý do trang trọng',ct:'出于 + lý do (对…的关心 / …考虑)，+ hành động; thường dùng trong văn viết.',s:47},
  zhisuoyi:{zh:'之所以……，是因为……',vi:'Sở dĩ … là vì …',huy:'Kết quả trước, nguyên nhân sau',ct:'之所以 + kết quả，是因为 + nguyên nhân: nhấn mạnh nguyên nhân.',s:48},
  gei:{zh:'被／让／叫……给+VP',vi:'Câu bị động thêm 给',huy:'Thêm 给 cho khẩu ngữ',ct:'受事 + 被 / 让 / 叫 + 施事 + 给 + động từ + thành phần khác.',s:49},
  zhiyu:{zh:'至于',vi:'Còn về …',huy:'Chuyển chủ đề',ct:'Nói xong một nội dung, dùng 至于 + chủ đề liên quan để chuyển sang việc khác.',s:50},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:64}
},[
  S('s1','你|明明|知道答案|，|为什么|不告诉我','Nǐ míngmíng zhīdào dá’àn, wèi shénme bú gàosu wǒ?','Rõ ràng bạn biết đáp án, sao không nói cho tôi?','mingming'),
  S('s2','出于|对她的关心|，|他|去医院看望了她','Chūyú duì tā de guānxīn, tā qù yīyuàn kànwàng le tā.','Vì quan tâm đến cô ấy, anh đã đến bệnh viện thăm cô.','chuyu'),
  S('s3','我|之所以|学汉语|，|是因为|想去中国工作','Wǒ zhīsuǒyǐ xué Hànyǔ, shì yīnwèi xiǎng qù Zhōngguó gōngzuò.','Sở dĩ tôi học tiếng Trung là vì muốn đến Trung Quốc làm việc.','zhisuoyi'),
  S('s4','我的自行车|让|弟弟|给|借走了','Wǒ de zìxíngchē ràng dìdi gěi jièzǒu le.','Xe đạp của tôi bị em trai mượn mất rồi.','gei'),
  S('s5','我们|先决定去不去|，|至于|怎么去|，|以后再说','Wǒmen xiān juédìng qù bu qù, zhìyú zěnme qù, yǐhòu zàishuō.','Chúng ta quyết định đi hay không trước, còn đi thế nào thì tính sau.','zhiyu'),
  S('s6','两国之间的往来|越来越|频繁','Liǎng guó zhījiān de wǎnglái yuè lái yuè pínfán.','Sự qua lại giữa hai nước ngày càng thường xuyên.','tu')
],[
  H('h1','Péngyou 朋友','他怎么又迟到了？','他明明知道八点开会，怎么还迟到呢？',['他明明知道八点开会，所以怎么还迟到呢？~Vế sau là câu hỏi trái ngược, không dùng 所以.','他知道明明八点开会，怎么还迟到呢？~明明 đứng trước động từ 知道.'],'mingming'),
  H('h2','Péngyou 朋友','你为什么送她去医院？','出于对她的关心，我送她去医院。',['因为出于对她的关心，我送她去医院。~出于 đã có nghĩa “vì”, không thêm 因为.','出于她的关心，我送她去医院。~Phải là 出于对她的关心.'],'chuyu'),
  H('h3','Péngyou 朋友','你为什么选这个学校？','我之所以选这个学校，是因为老师很好。',['我因为选这个学校，之所以老师很好。~Kết quả sau 之所以, nguyên nhân sau 是因为.','我之所以选这个学校，因为老师很好。~Vế sau cần có 是因为.'],'zhisuoyi'),
  H('h4','Péngyou 朋友','你的杯子怎么了？','杯子叫弟弟给打碎了。',['杯子给弟弟叫打碎了。~Thứ tự: 叫 + người + 给 + động từ.','杯子叫弟弟打给碎了。~给 đứng trước động từ.'],'gei'),
  H('h5','Péngyou 朋友','我们明天去哪儿，怎么去？','先决定去哪儿，至于怎么去，以后再说。',['至于先决定去哪儿，怎么去，以后再说。~至于 dẫn chủ đề thứ hai, không đứng đầu câu.','先决定去哪儿，至于，怎么去以后再说。~至于 phải liền với chủ đề phía sau.'],'zhiyu')
],[
  D('d1','你_是在欺骗她啊！','明明|已经|正好|大概','明明: rõ ràng là.','mingming'),
  D('d2','_安全考虑，这里不让停车。','出于|对于|关于|终于','出于……考虑: vì lý do ….','chuyu'),
  D('d3','我_喜欢喝咖啡，是因为它让我清醒。','之所以|因为|所以|虽然','之所以……，是因为……','zhisuoyi'),
  D('d4','我的自行车让同学_借走了。','给|把|被|对','让……给+VP','gei'),
  D('d5','这个字就该这样写，_为什么，我也不知道。','至于|关于|对于|由于','至于: còn về.','zhiyu'),
  D('d6','学汉语要经常_，光学不练不行。','实践|频繁|贫穷|勇敢','实践: thực hành.','tu')
],[
  T('t1','Rõ ràng anh ấy biết, sao còn hỏi tôi?','他|明明|知道|，|为什么|还问我','已经|所以','Tā míngmíng zhīdào, wèi shénme hái wèn wǒ?','mingming'),
  T('t2','Vì tôn trọng họ, anh ấy không hỏi thêm.','出于|对他们的尊重|，|他|没有再问','因为|由于','Chūyú duì tāmen de zūnzhòng, tā méiyǒu zài wèn.','chuyu'),
  T('t3','Sở dĩ cô ấy khóc là vì quá cảm động.','她|之所以|哭|，|是因为|太感动了','所以|虽然','Tā zhīsuǒyǐ kū, shì yīnwèi tài gǎndòng le.','zhisuoyi'),
  T('t4','Điện thoại của tôi bị em gái làm rơi hỏng rồi.','我的手机|被|妹妹|给|摔坏了','把|对','Wǒ de shǒujī bèi mèimei gěi shuāihuài le.','gei',1)
]),

B('fazhan-tc1',11,'“SOHO一族”的快乐与烦恼','Niềm vui và nỗi phiền của “hội SOHO”',{
  xiangbi:{zh:'与／和A相比',vi:'So với A thì …',huy:'So sánh B với A',ct:'与 / 和 + A + 相比，B……：nêu đặc điểm của B khi so với A.',s:63},
  chen:{zh:'趁（着）',vi:'Nhân lúc …',huy:'Chớp lấy cơ hội',ct:'趁（着） + điều kiện, cơ hội，+ hành động.',s:64},
  youguan:{zh:'A跟／和／与B有关／无关',vi:'Liên quan / không liên quan',huy:'Nói về quan hệ',ct:'A + 跟 / 和 / 与 + B + 有关 / 无关.',s:65},
  xiangfan:{zh:'相反',vi:'Ngược lại',huy:'Ý đối lập',ct:'不 / 没……，相反，（却）……：vế sau trái ngược với vế trước.',s:66},
  dongbudong:{zh:'动不动',vi:'Hơi tí là …',huy:'Việc hay xảy ra',ct:'动不动 + 就 + động từ: thường nói việc không mong muốn.',s:67},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:80}
},[
  S('s1','与过去相比|，|中国|发生了|巨大的变化','Yǔ guòqù xiāngbǐ, Zhōngguó fāshēng le jùdà de biànhuà.','So với trước đây, Trung Quốc đã thay đổi rất lớn.','xiangbi'),
  S('s2','趁着|现在年轻|，|我要|多学点儿东西','Chènzhe xiànzài niánqīng, wǒ yào duō xué diǎnr dōngxi.','Nhân lúc còn trẻ, tôi phải học thêm.','chen'),
  S('s3','这件事|跟|我|无关','Zhè jiàn shì gēn wǒ wúguān.','Chuyện này không liên quan đến tôi.','youguan'),
  S('s4','他没有生气|，|相反|，|还感谢我','Tā méiyǒu shēngqì, xiāngfǎn, hái gǎnxiè wǒ.','Anh ấy không giận, ngược lại còn cảm ơn tôi.','xiangfan'),
  S('s5','妹妹|动不动|就|哭','Mèimei dòngbudòng jiù kū.','Em gái hơi tí là khóc.','dongbudong'),
  S('s6','听到那首歌|，|我|不禁|想起家乡','Tīngdào nà shǒu gē, wǒ bùjīn xiǎngqǐ jiāxiāng.','Nghe bài hát ấy, tôi bất giác nhớ quê.','tu')
],[
  H('h1','Péngyou 朋友','今年的房价怎么样？','与去年相比，今年的房价便宜了。',['去年与相比，今年的房价便宜了。~Thứ tự: 与 + A + 相比.','与去年比相，今年的房价便宜了。~Phải là 相比.'],'xiangbi'),
  H('h2','Péngyou 朋友','我们什么时候去看电影？','趁今天有空儿，我们今天就去吧。',['今天有空儿趁，我们今天就去吧。~趁 đứng trước điều kiện.','趁有空儿的今天了，我们就去吧。~趁 + tình huống, không thêm 的……了.'],'chen'),
  H('h3','Péngyou 朋友','你最近为什么总是头疼？','可能和工作压力大有关。',['可能工作压力大和有关。~Thứ tự: 和 + B + 有关.','可能有关和工作压力大。~有关 đứng cuối.'],'youguan'),
  H('h4','Péngyou 朋友','运动以后你瘦了吗？','没有瘦，相反，还胖了三公斤。',['没有瘦，相反，还瘦了三公斤。~相反 phải nêu ý ngược lại.','相反没有瘦，还胖了三公斤。~相反 đặt ở vế sau.'],'xiangfan'),
  H('h5','Péngyou 朋友','她最近心情好吗？','不太好，动不动就哭。',['不太好，就动不动哭。~Thứ tự: 动不动就 + động từ.','不太好，哭动不动。~动不动 đứng trước động từ.'],'dongbudong')
],[
  D('d1','_其他同学相比，他学习更认真。','和|对|从|给','和……相比: so với ….','xiangbi'),
  D('d2','饺子要_热吃，凉了就不好吃了。','趁|从|向|离','趁热: ăn lúc còn nóng.','chen'),
  D('d3','孩子的生活习惯跟父母的影响_。','有关|关于|有趣|相反','跟……有关: liên quan đến ….','youguan'),
  D('d4','父亲没有责备我，_，还鼓励我。','相反|反对|相比|反正','相反: ngược lại.','xiangfan'),
  D('d5','你别_就生气，也听听别人的话。','动不动|差不多|来不及|了不起','动不动就: hơi tí là.','dongbudong'),
  D('d6','你_来了，我们都快急死了。','总算|总是|打算|计算','总算: cuối cùng cũng.','tu')
],[
  T('t1','So với khu khác, khu này yên tĩnh hơn.','与其他小区相比|，|这个小区|更安静','对于|比较','Yǔ qítā xiǎoqū xiāngbǐ, zhège xiǎoqū gèng ānjìng.','xiangbi'),
  T('t2','Nhân lúc cửa hàng giảm giá, tôi mua rất nhiều quần áo.','趁着|商场打折|，|我买了|很多衣服','向着|因为','Chènzhe shāngchǎng dǎzhé, wǒ mǎile hěn duō yīfu.','chen'),
  T('t3','Đây là việc của riêng tôi, không liên quan đến người khác.','这是我自己的事情|，|与|别人|无关','有关|对于','Zhè shì wǒ zìjǐ de shìqing, yǔ biérén wúguān.','youguan'),
  T('t4','Công ty hơi tí là họp.','公司|动不动|就|开会','总算|难免','Gōngsī dòngbudòng jiù kāihuì.','dongbudong',1)
]),

B('fazhan-tc1',12,'让拇指说话','Để ngón cái lên tiếng',{
  chengwei:{zh:'把A称为／叫做B',vi:'Gọi A là B',huy:'Đặt tên cho sự vật',ct:'把 + A + 称为 / 称做 / 叫做 + B：B là tên gọi của A.',s:58},
  yuanlai:{zh:'原来……，现在……',vi:'Trước …, nay …',huy:'So xưa và nay',ct:'原来 + tình hình trước，现在 + tình hình bây giờ.',s:59},
  chule:{zh:'除了……还是……',vi:'Toàn là …',huy:'Chỉ có một thứ',ct:'除了 + A + 还是 + A：hai vế dùng cùng một từ.',s:60},
  shenme:{zh:'（V）什么（N）都V不＋C',vi:'… gì cũng không …',huy:'Không ngoại lệ',ct:'V + 什么 + (N) + 都 + V不 + bổ ngữ.',s:61},
  shuoshenme:{zh:'说什么都／也……',vi:'Thế nào cũng …',huy:'Quyết tâm không đổi',ct:'说什么都 / 也 + (不) + động từ：= 无论如何都…….',s:62},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:75}
},[
  S('s1','人们|把蛇|叫做|“小龙”','Rénmen bǎ shé jiàozuò “xiǎolóng”.','Người ta gọi rắn là “rồng nhỏ”.','chengwei'),
  S('s2','原来我不会用手机|，|现在|每天都用','Yuánlái wǒ bú huì yòng shǒujī, xiànzài měi tiān dōu yòng.','Trước đây tôi không biết dùng điện thoại, giờ ngày nào cũng dùng.','yuanlai'),
  S('s3','这个周末|我|除了睡觉|还是睡觉','Zhège zhōumò wǒ chúle shuìjiào háishi shuìjiào.','Cuối tuần này tôi toàn ngủ là ngủ.','chule'),
  S('s4','我太累了|，|看什么|都看不进去','Wǒ tài lèi le, kàn shénme dōu kàn bu jìnqù.','Tôi mệt quá, đọc gì cũng không vào.','shenme'),
  S('s5','他|说什么|都不去|医院','Tā shuō shénme dōu bú qù yīyuàn.','Có nói gì anh ấy cũng không đi bệnh viện.','shuoshenme'),
  S('s6','孩子|一个劲儿地|哭','Háizi yígejìnr de kū.','Đứa bé cứ khóc mãi.','tu')
],[
  H('h1','Péngyou 朋友','什么是“拇指族”？','人们把热衷于发短信的人叫做“拇指族”。',['人们叫热衷于发短信的人做把“拇指族”。~把 đứng trước đối tượng được gọi.','人们把“拇指族”叫做热衷于发短信的人。~Tên gọi phải đứng sau 叫做.'],'chengwei'),
  H('h2','Péngyou 朋友','你的家乡有什么变化？','原来交通很不方便，现在方便多了。',['原来交通很不方便了，现在方便多。~Sau 原来 không thêm 了.','现在交通很不方便，原来方便多了。~原来 nói trước đây, 现在 nói bây giờ.'],'yuanlai'),
  H('h3','Péngyou 朋友','你周末干什么了？','除了作业还是作业。',['除了作业还是电影。~Hai vế phải dùng cùng một từ.','还是作业除了作业。~Thứ tự: 除了 + A + 还是 + A.'],'chule'),
  H('h4','Péngyou 朋友','你怎么不吃饭？','我感冒了，吃什么都吃不下。',['我感冒了，吃什么都不吃下。~Phủ định bổ ngữ khả năng: 吃不下.','我感冒了，什么吃都吃不下。~Thứ tự: 吃 + 什么 + 都.'],'shenme'),
  H('h5','Péngyou 朋友','别等他了，我们走吧。','不行，我说什么也要等他。',['不行，我什么说也要等他。~Cố định: 说什么也.','不行，我说什么也他要等。~说什么也 + động từ.'],'shuoshenme')
],[
  D('d1','人们_老虎称为“百兽之王”。','把|被|对|给','把A称为B: gọi A là B.','chengwei'),
  D('d2','这里_是一片农田，现在成了大商场。','原来|本来就要|后来|从来','原来……，现在……: trước … nay ….','yuanlai'),
  D('d3','冰箱里除了啤酒_啤酒。','还是|或者|还有|以及','除了A还是A: toàn là A.','chule'),
  D('d4','他太紧张了，_什么都说不出来。','说|讲话|话|问题','说什么都说不出来: nói gì cũng không ra.','shenme'),
  D('d5','你别劝了，我_什么也不去。','说|讲|话|谈','说什么也……: thế nào cũng ….','shuoshenme'),
  D('d6','他刚工作，还_经验。','缺乏|缺席|缺点|缺口','缺乏经验: thiếu kinh nghiệm.','tu')
],[
  T('t1','Người ta gọi người mê nhắn tin là “tộc ngón cái”.','人们|把|热衷于发短信的人|称为|“拇指族”','被|对','Rénmen bǎ rèzhōng yú fā duǎnxìn de rén chēngwéi “mǔzhǐzú”.','chengwei'),
  T('t2','Trước đây anh ấy ở với bố mẹ, giờ đã dọn ra riêng.','他原来|和父母住在一起|，|现在|搬出来了','以后|从来','Tā yuánlái hé fùmǔ zhù zài yìqǐ, xiànzài bān chūlái le.','yuanlai'),
  T('t3','Trong đầu cô ấy chỉ toàn là tin nhắn.','她脑子里想的|除了短信|还是|短信','或者|还有','Tā nǎozi li xiǎng de chúle duǎnxìn háishi duǎnxìn.','chule'),
  T('t4','Lo quá, tôi làm gì cũng không nổi.','我太担心了|，|干什么|都|干不下去','不干|怎么','Wǒ tài dānxīn le, gàn shénme dōu gàn bu xiàqù.','shenme',1)
]),

B('fazhan-tc1',13,'人生最重要的三件事','Ba việc quan trọng nhất đời người',{
  zhengyinwei:{zh:'正因为……，才……',vi:'Chính vì … nên mới …',huy:'Chỉ rõ nguyên nhân',ct:'正因为 + nguyên nhân，（S）才 + kết quả.',s:65},
  suan:{zh:'算（是）',vi:'Coi là, kể như',huy:'Xếp loại sự việc',ct:'S + 算（是）+ N / Adj / V；phủ định: 不算.',s:66},
  bideshang:{zh:'比得上／过／了',vi:'Sánh được với',huy:'So hơn so kém',ct:'A 比得上 B：A bằng hoặc hơn B；A 比不上 B：A không bằng B.',s:67},
  faner:{zh:'反而',vi:'Trái lại',huy:'Ngoài dự đoán',ct:'不但不／没……，反而……：kết quả ngược với mong đợi.',s:68},
  qilai:{zh:'V＋起来',vi:'Gom lại',huy:'Từ rời thành gộp',ct:'V + 起来：động tác làm sự vật từ phân tán thành tập trung.',s:69},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:81}
},[
  S('s1','正因为喜欢汉语|，|我才|去留学','Zhèng yīnwèi xǐhuan Hànyǔ, wǒ cái qù liúxué.','Chính vì thích tiếng Trung nên tôi mới đi du học.','zhengyinwei'),
  S('s2','今天|算|我|请客','Jīntiān suàn wǒ qǐngkè.','Hôm nay coi như tôi mời.','suan'),
  S('s3','饭店的饭菜|比不上|妈妈做的|好吃','Fàndiàn de fàncài bǐ bu shàng māma zuò de hǎochī.','Cơm quán không ngon bằng cơm mẹ nấu.','bideshang'),
  S('s4','吃了药|反而|更|难受了','Chī le yào fǎn’ér gèng nánshòu le.','Uống thuốc rồi mà lại càng khó chịu.','faner'),
  S('s5','这些钱|是奶奶|一点点|攒起来的','Zhèxiē qián shì nǎinai yìdiǎndiǎn zǎn qǐlái de.','Số tiền này là bà gom góp từng chút.','qilai'),
  S('s6','你的梦想|早晚|会|实现的','Nǐ de mèngxiǎng zǎowǎn huì shíxiàn de.','Sớm muộn gì ước mơ của bạn cũng thành hiện thực.','tu')
],[
  H('h1','Péngyou 朋友','你为什么学汉语？','正因为对中国感兴趣，我才学汉语。',['正因为对中国感兴趣，我就学汉语。~正因为 đi với 才.','我才对中国感兴趣，正因为学汉语。~Vế 正因为 nêu nguyên nhân, đứng trước.'],'zhengyinwei'),
  H('h2','Péngyou 朋友','这里的冬天冷吗？','和我们那儿比，这里不算太冷。',['和我们那儿比，这里算不太冷。~Phủ định là 不算, đặt 不 trước 算.','和我们那儿比，这里不算是很不。~Thiếu tính từ sau 算.'],'suan'),
  H('h3','Péngyou 朋友','超市的饺子好吃吗？','一般，比不上妈妈包的好吃。',['一般，不比得上妈妈包的好吃。~Phủ định là 比不上.','一般，妈妈包的比不上它好吃。~Đảo chủ thể, ý thành ngược lại.'],'bideshang'),
  H('h4','Péngyou 朋友','雨停了吗？','没有，反而越下越大了。',['没有，越下反而大了越。~Thứ tự: 反而 + 越下越大.','停了，反而越下越大了。~Mâu thuẫn: đã tạnh thì không thể càng to.'],'faner'),
  H('h5','Péngyou 朋友','你哪儿来的钱买电脑？','是我一点点攒起来的。',['是我一点点攒出去的。~Gom lại dùng 起来.','是我一点点起来攒的。~起来 đứng sau động từ.'],'qilai'),
  H('h6','Péngyou 朋友','他为什么辞职？','他想自己创办一家公司。',['他想自己创造一家公司。~Lập công ty dùng 创办.','他想自己辞职一家公司。~辞职 không mang tân ngữ.'],'tu')
],[
  D('d1','_有大家的帮助，我才能成功。','正因为|正好|因此|为了','正因为……，才……: chính vì … nên mới.','zhengyinwei'),
  D('d2','你只喝了杯咖啡，就_吃早饭了？','算是|算了|打算|计算','算是: coi là.','suan'),
  D('d3','什么都_健康重要。','比不上|不比上|比上不|不如比','比不上: không gì bằng.','bideshang'),
  D('d4','他住得最远，_最早到了。','反而|反正|相反的|反复','反而: trái lại.','faner'),
  D('d5','请帮我把这些礼物包_。','起来|出去|下去|过来','包起来: gói lại.','qilai'),
  D('d6','老师看了，_地笑了。','意味深长|五花八门|心灰意冷|晕头转向','意味深长地笑: cười đầy ẩn ý.','tu')
],[
  T('t1','Chính vì không muốn sống như bố mẹ, anh ấy mới học chăm chỉ.','正因为|他不想像父母那样生活|，|才|用功读书','就|所以','Zhèng yīnwèi tā bù xiǎng xiàng fùmǔ nàyàng shēnghuó, cái yònggōng dúshū.','zhengyinwei'),
  T('t2','Đây coi như bài văn cuối cùng thời cấp ba.','这|算是|高中|最后一篇作文','打算|算了','Zhè suàn shì gāozhōng zuìhòu yì piān zuòwén.','suan'),
  T('t3','Không ai hơn được năng lực của cô ấy.','没有人|比得过|她的|工作能力','比不上|比一比','Méiyǒu rén bǐ de guò tā de gōngzuò nénglì.','bideshang'),
  T('t4','Chẳng những không kiếm được tiền mà còn mắc nợ.','不但没赚到钱|，|反而|还|欠了债','反正|因为','Búdàn méi zhuàndào qián, fǎn’ér hái qiàn le zhài.','faner',1)
]),

B('fazhan-tc1',14,'梦里有你','Trong mơ có bạn',{
  huaine:{zh:'还……呢，能……就不错了',vi:'Còn nói gì …, được … là tốt rồi',huy:'Hạ nhiệt kỳ vọng',ct:'还 + yêu cầu cao + 呢，能 + mức thấp hơn + 就不错了.',s:51},
  yiwenci:{zh:'疑问词重叠',vi:'Từ nghi vấn lặp',huy:'Nói mà không nêu tên',ct:'谁谁谁 / 什么什么 / 哪儿哪儿：chỉ chung, không nêu cụ thể.',s:52},
  pianpian:{zh:'偏偏',vi:'Lại đúng lúc',huy:'Gặp chuyện trái ý',ct:'（可）偏偏 + việc trái với điều mong muốn.',s:53},
  caiguai:{zh:'（没／不）……才怪呢',vi:'… mới lạ',huy:'Khẳng định mạnh',ct:'Khẳng định + 才怪呢 = chắc chắn không；不／没 + …… + 才怪呢 = chắc chắn có.',s:54},
  jinguan:{zh:'尽管',vi:'Cứ … đi',huy:'Mở lời rộng rãi',ct:'尽管 + V（dạng khẳng định）：cứ yên tâm làm.',s:55},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:68}
},[
  S('s1','还买汽车呢|，|能买辆摩托车|就不错了','Hái mǎi qìchē ne, néng mǎi liàng mótuōchē jiù búcuò le.','Còn đòi mua ô tô, mua được xe máy là tốt rồi.','huaine'),
  S('s2','他总说|谁谁谁|是|他的朋友','Tā zǒng shuō shéi shéi shéi shì tā de péngyou.','Anh ấy cứ nói ai đó ai đó là bạn mình.','yiwenci'),
  S('s3','我刚出门|，|偏偏|下雨了','Wǒ gāng chūmén, piānpiān xià yǔ le.','Tôi vừa ra khỏi nhà thì trời lại mưa.','pianpian'),
  S('s4','现在还玩儿|，|能考好|才怪呢','Xiànzài hái wánr, néng kǎohǎo cái guài ne.','Giờ còn chơi, thi tốt mới lạ.','caiguai'),
  S('s5','有什么困难|尽管|跟我|说','Yǒu shénme kùnnan jǐnguǎn gēn wǒ shuō.','Có khó khăn gì cứ nói với tôi.','jinguan'),
  S('s6','兄弟|，|我一直|惦记着你','Xiōngdì, wǒ yìzhí diànjì zhe nǐ.','Người anh em, tôi lúc nào cũng nhớ đến cậu.','tu')
],[
  H('h1','Péngyou 朋友','你今年打算买房吗？','还买房呢，能租得起房子就不错了。',['能租得起房子呢，还买房就不错了。~Yêu cầu cao đứng sau 还, mức thấp đứng sau 能.','还买房，能租房才怪呢。~才怪呢 nghĩa là không thể, ý thành ngược lại.'],'huaine'),
  H('h2','Péngyou 朋友','同学会上大家聊了什么？','聊了谁谁结婚了，谁谁出国了。',['聊了谁结婚了吗，谁出国了吗。~Đây là câu hỏi, không phải nói chung chung.','聊了谁都结婚了，谁都出国了。~谁都 là “ai cũng”.'],'yiwenci'),
  H('h3','Péngyou 朋友','昨天你见到王老师了吗？','没有，我去找他，偏偏他不在。',['没有，我去找他，尽管他不在。~尽管 (phó từ) là cứ làm, không chỉ việc trái ý.','见到了，偏偏他不在。~Đã gặp thì không thể vắng mặt.'],'pianpian'),
  H('h4','Péngyou 朋友','他天天熬夜，身体怎么样？','这样下去，不生病才怪呢！',['这样下去，生病才怪呢！~Câu này nghĩa là chắc chắn không bệnh.','这样下去，才怪不生病呢！~才怪呢 đứng cuối câu.'],'caiguai'),
  H('h5','Péngyou 朋友','我可以问你一个问题吗？','当然，有问题尽管问。',['当然，有问题尽管不问。~Sau 尽管 dùng dạng khẳng định.','当然，有问题偏偏问。~偏偏 là cố tình làm trái.'],'jinguan'),
  H('h6','Péngyou 朋友','奶奶一个人在老家，你放心吗？','不太放心，我一直惦记着她。',['不太放心，我一直迷信她。~迷信 là tin mù quáng.','不太放心，我一直催着她。~催 là giục.'],'tu')
],[
  D('d1','还出国旅游呢，能在国内转转就_了。','不错|不对|不行|不同','……就不错了: … là tốt rồi.','huaine'),
  D('d2','你把地址写好，再写上_收就可以了。','谁谁谁|谁都|谁也|是谁','谁谁谁: ai đó.','yiwenci'),
  D('d3','我今天没带雨伞，可_下雨了。','偏偏|常常|往往|渐渐','偏偏: lại đúng lúc.','pianpian'),
  D('d4','这么差的服务，顾客满意才_呢！','怪|好|对|难','……才怪呢: … mới lạ.','caiguai'),
  D('d5','你有什么意见，_说。','尽管|不管|只好|难怪','尽管 + V: cứ … đi.','jinguan'),
  D('d6','学好汉语_需要两年。','起码|起来|起点|一起','起码: ít nhất.','tu')
],[
  T('t1','Được ăn no, không ốm đau là tốt lắm rồi.','能吃饱饭|、|不生病|就不错了','就要|不对','Néng chībǎo fàn, bù shēngbìng jiù búcuò le.','huaine'),
  T('t2','Cô ấy luôn bảo tôi phải làm thế này thế nọ.','她总是告诉我|必须|怎么怎么|做','什么什么|多少','Tā zǒngshì gàosu wǒ bìxū zěnme zěnme zuò.','yiwenci'),
  T('t3','Mà chiều mình lại đúng lúc có cuộc họp.','偏偏|自己下午|还有个|会','尽管|才怪','Piānpiān zìjǐ xiàwǔ hái yǒu ge huì.','pianpian'),
  T('t4','Cậu ấy từ xa đến nhà mình, không có việc gì mới lạ.','他这么远来我家|，|没事|才怪呢','有事|不错','Tā zhème yuǎn lái wǒ jiā, méi shì cái guài ne.','caiguai',1)
]),

B('fazhan-tc1',15,'绿色屋顶','Mái nhà xanh',{
  ashia:{zh:'A是A，B是B',vi:'A ra A, B ra B',huy:'Rạch ròi từng việc',ct:'A是A，B是B：hai người, hai việc không liên quan.',s:67},
  bushuo:{zh:'……不说，还……',vi:'Đã … lại còn …',huy:'Thêm một tầng ý',ct:'分句1 + 不说，还 + 分句2：tăng tiến, giống 不但……还…….',s:68},
  liandai:{zh:'连……带……',vi:'Vừa … vừa …',huy:'Gộp hai việc',ct:'连 + V1/N1 + 带 + V2/N2：cùng xảy ra hoặc gộp cả hai.',s:69},
  yizhiyu:{zh:'以至于',vi:'Đến nỗi',huy:'Mức cao sinh kết quả',ct:'情况（程度很深），以至于 + 结果.',s:70},
  yifangmian:{zh:'一方面……，（另）一方面……',vi:'Một mặt …, mặt khác …',huy:'Nhìn đủ hai mặt',ct:'一方面 A，（另）一方面（又／还／也）B.',s:71},
  tu:{zh:'补充词语',vi:'Từ vựng bài bổ sung',huy:'Giỏi từ vựng',ct:'Ôn từ vựng và cấu trúc trong phần bài bổ sung.',s:84}
},[
  S('s1','工作是工作|，|生活|是生活','Gōngzuò shì gōngzuò, shēnghuó shì shēnghuó.','Công việc ra công việc, cuộc sống ra cuộc sống.','ashia'),
  S('s2','这家饭馆|贵不说|，|还不好吃','Zhè jiā fànguǎn guì bù shuō, hái bù hǎochī.','Quán này đã đắt lại còn không ngon.','bushuo'),
  S('s3','他们|连吃带住|一天|要花六百元','Tāmen lián chī dài zhù yì tiān yào huā liùbǎi yuán.','Họ cả ăn lẫn ở một ngày tốn sáu trăm tệ.','liandai'),
  S('s4','他太忙了|，|以至于|忘了自己的生日','Tā tài máng le, yǐzhìyú wàng le zìjǐ de shēngrì.','Anh ấy bận đến nỗi quên cả sinh nhật mình.','yizhiyu'),
  S('s5','种菜一方面可以省钱|，|另一方面|对身体|有好处','Zhòng cài yì fāngmiàn kěyǐ shěng qián, lìng yì fāngmiàn duì shēntǐ yǒu hǎochu.','Trồng rau một mặt tiết kiệm tiền, mặt khác tốt cho sức khỏe.','yifangmian'),
  S('s6','她终于|实现了|自己的|梦想','Tā zhōngyú shíxiàn le zìjǐ de mèngxiǎng.','Cuối cùng cô ấy đã thực hiện được ước mơ.','tu')
],[
  H('h1','Péngyou 朋友','你们是兄弟，他借钱你也不借吗？','兄弟是兄弟，钱是钱，得说清楚。',['兄弟不是兄弟，钱不是钱。~Cấu trúc dùng 是, không phủ định.','兄弟是钱，钱是兄弟。~A是A: mỗi vế lặp lại chính nó.'],'ashia'),
  H('h2','Péngyou 朋友','昨天的电影好看吗？','没意思不说，还特别长。',['没意思不说，才特别长。~……不说 đi với 还.','好看不说，还特别没意思。~Hai vế phải cùng chiều khen hoặc chê.'],'bushuo'),
  H('h3','Péngyou 朋友','孩子们放学以后怎么回家？','他们连跑带跳地回家。',['他们连跑地带跳回家。~地 đứng sau cả cụm 连……带…….','他们带跑连跳地回家。~连 đứng trước, 带 đứng sau.'],'liandai'),
  H('h4','Péngyou 朋友','你怎么又迟到了？','昨晚睡得太晚，以至于没听见闹钟。',['昨晚睡得太晚，以至于闹钟响了我就起来了。~以至于 dẫn kết quả do mức độ quá cao.','以至于昨晚睡得太晚，没听见闹钟。~以至于 đứng đầu vế sau.'],'yizhiyu'),
  H('h5','Péngyou 朋友','你为什么想去中国？','一方面想学好汉语，另一方面想看看长城。',['一方面想学好汉语，一下子想看看长城。~Vế sau là (另)一方面.','一边想学好汉语，另一方面想看看长城。~一方面 đi cặp với (另)一方面.'],'yifangmian'),
  H('h6','Péngyou 朋友','这些菜打过农药吗？','没有，绝对是绿色食品。',['没有，绝对是绿色农药。~农药 là thuốc trừ sâu.','没有，绝对是化肥食品。~化肥 là phân hóa học.'],'tu')
],[
  D('d1','理想是理想，现实_现实。','是|有|在|像','A是A，B是B: hai chuyện khác nhau.','ashia'),
  D('d2','雪没停不说，_更大了。','还|才|就|却是','……不说，还……: đã … lại còn ….','bushuo'),
  D('d3','孩子们连蹦_跳地回家去了。','带|和|又|与','连……带……: vừa … vừa ….','liandai'),
  D('d4','他工作太专心了，_有人敲门都没听到。','以至于|由于|对于|关于','以至于: đến nỗi.','yizhiyu'),
  D('d5','一方面要准备考试，另一_又要照顾孩子。','方面|方向|方法|方式','(另)一方面: mặt khác.','yifangmian'),
  D('d6','这里的服务很_，大家都很满意。','周到|周围|周末|周年','周到: chu đáo.','tu')
],[
  T('t1','Nghĩ một đằng, làm một nẻo.','想是想|，|做是做','想做|就是','Xiǎng shì xiǎng, zuò shì zuò.','ashia'),
  T('t2','Mái nhà đã đẹp lên, lại còn được ăn thực phẩm sạch.','楼顶变漂亮了|不说|，|还|吃到了绿色食品','不但|才','Lóudǐng biàn piàoliang le bù shuō, hái chīdào le lǜsè shípǐn.','bushuo'),
  T('t3','Họ vừa tham quan vừa làm vườn.','他们|连参观|带劳动','和劳动|又是','Tāmen lián cānguān dài láodòng.','liandai'),
  T('t4','Việc nhiều đến nỗi cô ấy nghỉ việc luôn.','活儿太多了|，|以至于|她干脆辞去了工作','由于|所以','Huór tài duō le, yǐzhìyú tā gāncuì cíqù le gōngzuò.','yizhiyu',1)
])
]);
})();

// ---- 中级综合 II (fazhan-tc2) Bài 1–11: chuyển từ tools/bai-rieng/cau.json khi mở giáo trình 30/12/2026. Claude soạn 25/12/2026, CHỜ CÔ DUYỆT.
window.VA_SACH=(window.VA_SACH||[]).concat([{"id":"fazhan-tc2","zh":"发展汉语 中级综合 II","vi":"Phát triển Hán ngữ, Trung cấp II"}]);
window.VA_BAI=(window.VA_BAI||[]).concat([
{"id":"fazhan-tc2-bai-1","mon":"fazhan-tc2","n":1,"zh":"故事二则","vi":"Bài 1 · Hai câu chuyện","lk":"../../fazhan-tc2/bai-1/","gr":{"kanwode":{"zh":"（就/全）看N的了/吧","vi":"Trông cả vào N","huy":"Gánh được cả đội","ct":"（就/全）+ 看 + người + 的了 / 的吧: mọi hi vọng đặt vào người đó.","s":35},"vleyou":{"zh":"V₁了（又）V₂，V₂了（又）V₁","vi":"Hết … lại …","huy":"Làm đi làm lại","ct":"V₁了（又）V₂，V₂了（又）V₁: hai động tác thay phiên lặp lại.","s":36},"nishuo":{"zh":"你V你的，我V我的","vi":"Việc ai nấy làm","huy":"Ai lo việc nấy","ct":"S₁ + V₁ + S₁的，S₂ + V₂ + S₂的: mỗi người làm việc của mình, không ai theo ai.","s":64},"jiubei":{"zh":"V（了）就V（了）呗","vi":"… thì … thôi","huy":"Chẳng sao cả","ct":"V/Adj（了）就 + V/Adj（了）+ 呗: chấp nhận, không coi là chuyện lớn.","s":89},"aizenme":{"zh":"爱怎么V就怎么V","vi":"Muốn … thế nào thì …","huy":"Tuỳ ý bạn","ct":"爱 + đại từ nghi vấn + V + 就 + đại từ nghi vấn + V: tuỳ ý người đó.","s":90},"shi":{"zh":"是（肯定）","vi":"Đúng là …","huy":"Chắc như đinh","ct":"S + 是 + V / Adj: đọc nhấn 是 để khẳng định chắc chắn.","s":91},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":108}},"sap":[{"id":"s1","p":["这次比赛","能不能赢","，","就看","你的了"],"py":"Zhè cì bǐsài néng bu néng yíng, jiù kàn nǐ de le.","vi":"Trận này thắng được hay không là trông vào bạn.","g":"kanwode"},{"id":"s2","p":["这封信","她","看了又看","，","舍不得放下"],"py":"Zhè fēng xìn tā kànle yòu kàn, shěbude fàngxià.","vi":"Bức thư này cô ấy đọc đi đọc lại, không nỡ đặt xuống.","g":"vleyou"},{"id":"s3","p":["妈妈在旁边","说妈妈的","，","他","玩他的"],"py":"Māma zài pángbiān shuō māma de, tā wán tā de.","vi":"Mẹ đứng bên cứ nói, cậu ấy cứ chơi.","g":"nishuo"},{"id":"s4","p":["下雨","就下雨呗","，","我们","打车去"],"py":"Xiàyǔ jiù xiàyǔ bei, wǒmen dǎchē qù.","vi":"Mưa thì mưa thôi, chúng ta đi taxi.","g":"jiubei"},{"id":"s5","p":["这是你的房间","，","你","爱怎么布置","就怎么布置"],"py":"Zhè shì nǐ de fángjiān, nǐ ài zěnme bùzhì jiù zěnme bùzhì.","vi":"Đây là phòng của con, con muốn bày thế nào thì bày.","g":"aizenme"},{"id":"s6","p":["我","是","不知道","这件事"],"py":"Wǒ shì bù zhīdào zhè jiàn shì.","vi":"Tôi đúng là không biết chuyện này.","g":"shi"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"这次比赛我们能赢吗？","ok":["能不能赢，就看你的了！"],"bad":[["能不能赢，看就你的了！","就 đứng trước 看."],["能不能赢，就看了你的。","Mẫu: 就看 + người + 的了, 了 ở cuối câu."]],"g":"kanwode"},{"id":"h2","who":"Péngyou 朋友","q":"那件衣服你买了吗？","ok":["没有。我试了又脱，脱了又试，还是没买。"],"bad":[["没有。我又试了脱，又脱了试，还是没买。","Mẫu: V₁了又V₂，V₂了又V₁."],["没有。我试又了脱，脱又了试，还是没买。","了 đứng ngay sau động từ, trước 又."]],"g":"vleyou"},{"id":"h3","who":"Māma 妈妈","q":"你跟他说了那么多，他听了吗？","ok":["没有，我说我的，他玩他的。"],"bad":[["没有，我说的我，他玩的他。","Mẫu: S + V + S的."],["没有，我说他的，他玩我的。","Ai làm việc nấy: 我说我的，他玩他的."]],"g":"nishuo"},{"id":"h4","who":"Péngyou 朋友","q":"要是他不同意，怎么办？","ok":["不同意就不同意呗，我们自己做。"],"bad":[["不同意就呗不同意，我们自己做。","呗 đứng cuối vế."],["不同意就不同意吗，我们自己做。","Ý “chẳng sao” dùng 呗, không dùng 吗."]],"g":"jiubei"},{"id":"h5","who":"Érzi 儿子","q":"周末我想睡到中午，可以吗？","ok":["你爱睡到几点就睡到几点。"],"bad":[["你爱就睡到几点睡到几点。","就 đứng giữa hai vế."],["你爱睡到几点就起到几点。","Hai vế lặp cùng một động từ."]],"g":"aizenme"}],"dien":[{"id":"d1","s":"我能做的都做了，剩下的就看你_了。","o":["的","得","地","过"],"ok":0,"why":"看 + người + 的了.","g":"kanwode"},{"id":"d2","s":"这个字我写了_擦，擦了又写。","o":["又","再","也","才"],"ok":0,"why":"V₁了又V₂，V₂了又V₁.","g":"vleyou"},{"id":"d3","s":"你说你的，他干他_。","o":["的","了","吧","呢"],"ok":0,"why":"Hai vế cùng dạng “S + V + S的”.","g":"nishuo"},{"id":"d4","s":"贵就贵_，质量好就行。","o":["呗","吗","把","被"],"ok":0,"why":"就……呗: chẳng sao.","g":"jiubei"},{"id":"d5","s":"小男孩儿一脸_的笑容。","o":["灿烂","轻易","丝毫","随手"],"ok":0,"why":"灿烂: rạng rỡ.","g":"tu"},{"id":"d6","s":"这个机会很难得，你要好好儿_。","o":["珍惜","计较","怀疑","失去"],"ok":0,"why":"珍惜: trân trọng.","g":"tu"}],"dich":[{"id":"t1","vi":"Việc này trông cả vào bạn đấy.","p":["这件事","就","看","你的了"],"nhieu":["你的吗","才"],"py":"Zhè jiàn shì jiù kàn nǐ de le.","g":"kanwode","boss":0},{"id":"t2","vi":"Anh ấy xoá rồi lại viết, viết rồi lại xoá.","p":["他","删了又写","，","写了又删"],"nhieu":["删又了写","再写"],"py":"Tā shānle yòu xiě, xiěle yòu shān.","g":"vleyou","boss":0},{"id":"t3","vi":"Bạn muốn đi đâu thì đi đó.","p":["你","爱去哪儿","就去哪儿"],"nhieu":["爱哪儿去","才去哪儿"],"py":"Nǐ ài qù nǎr jiù qù nǎr.","g":"aizenme","boss":0},{"id":"t4","vi":"Mưa thì mưa thôi, chúng ta vẫn đi.","p":["下雨","就下雨呗","，","我们","还是去"],"nhieu":["下雨了吗","但是"],"py":"Xiàyǔ jiù xiàyǔ bei, wǒmen háishi qù.","g":"jiubei","boss":1}]},
{"id":"fazhan-tc2-bai-2","mon":"fazhan-tc2","n":2,"zh":"测试你的生存技巧","vi":"Bài 2 · Kiểm tra kỹ năng sinh tồn","lk":"../../fazhan-tc2/bai-2/","gr":{"yimian":{"zh":"以免","vi":"Để khỏi, kẻo","huy":"Phòng xa có nghề","ct":"Việc nên làm，以免 + điều không mong muốn: “để khỏi, kẻo”.","s":36},"yuqi":{"zh":"与其……宁可 / 不如……","vi":"Thà … còn hơn …","huy":"Biết chọn cái hơn","ct":"与其 + A (không chọn)，宁可 / 不如 + B (chọn).","s":65},"chufeicai":{"zh":"除非……才……","vi":"Chỉ khi … mới …","huy":"Chỉ một điều kiện","ct":"除非 + điều kiện duy nhất，才 + kết quả.","s":66},"chufeifouze":{"zh":"除非……否则……","vi":"Phải …, không thì …","huy":"Không thì sao nhỉ","ct":"除非 + điều kiện，否则 + hậu quả nếu thiếu điều kiện đó.","s":67},"weisuo":{"zh":"为……所……","vi":"Bị / được … (văn viết)","huy":"Giọng văn cổ","ct":"S + 为 + người / vật tác động + 所 + V: câu bị động trong văn viết.","s":68},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":109}},"sap":[{"id":"s1","p":["把电话号码","记下来","，","以免","忘了"],"py":"Bǎ diànhuà hàomǎ jì xiàlai, yǐmiǎn wàng le.","vi":"Ghi số điện thoại lại, kẻo quên.","g":"yimian"},{"id":"s2","p":["与其","等别人帮忙","，","不如","自己想办法"],"py":"Yǔqí děng biéren bāngmáng, bùrú zìjǐ xiǎng bànfǎ.","vi":"Thay vì chờ người khác giúp, chi bằng tự nghĩ cách.","g":"yuqi"},{"id":"s3","p":["除非","放暑假","，","我","才有时间","回老家"],"py":"Chúfēi fàng shǔjià, wǒ cái yǒu shíjiān huí lǎojiā.","vi":"Chỉ khi nghỉ hè tôi mới có thời gian về quê.","g":"chufeicai"},{"id":"s4","p":["除非","有急事","，","否则","我","不会请假"],"py":"Chúfēi yǒu jíshì, fǒuzé wǒ bú huì qǐngjià.","vi":"Trừ khi có việc gấp, còn không tôi sẽ không xin nghỉ.","g":"chufeifouze"},{"id":"s5","p":["她","为","那儿的风景","所","吸引"],"py":"Tā wéi nàr de fēngjǐng suǒ xīyǐn.","vi":"Cô ấy bị phong cảnh ở đó thu hút.","g":"weisuo"},{"id":"s6","p":["地震","发生时","，","要","保持","冷静"],"py":"Dìzhèn fāshēng shí, yào bǎochí lěngjìng.","vi":"Khi xảy ra động đất phải giữ bình tĩnh.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"明天八点的火车，我们几点出发？","ok":["早点儿走，以免迟到。"],"bad":[["早点儿走，以免不迟到。","以免 đã có nghĩa “để tránh”, không thêm 不."],["以免迟到，早点儿走。","Việc nên làm đứng trước, 以免 mở đầu vế sau."]],"g":"yimian"},{"id":"h2","who":"Péngyou 朋友","q":"我们在这儿等他来帮忙吗？","ok":["与其等他，不如自己想办法。"],"bad":[["不如等他，与其自己想办法。","与其 + điều không chọn，不如 + điều chọn."],["与其等他，才自己想办法。","Vế sau của 与其 dùng 不如 hoặc 宁可."]],"g":"yuqi"},{"id":"h3","who":"Péngyou 朋友","q":"你什么时候回老家？","ok":["除非放暑假，我才有时间回去。"],"bad":[["除非放暑假，否则我才有时间回去。","否则 dẫn hậu quả khi thiếu điều kiện; ở đây dùng 才."],["除非放暑假，我才没时间回去。","Nghỉ hè thì mới CÓ thời gian, không phải không có."]],"g":"chufeicai"},{"id":"h4","who":"Péngyou 朋友","q":"去机场要提前多久？","ok":["除非提前一个小时到，否则来不及托运行李。"],"bad":[["除非提前一个小时到，否则来得及托运行李。","Sau 否则 là hậu quả khi thiếu điều kiện: 来不及."],["否则提前一个小时到，除非来不及托运行李。","除非 + điều kiện đứng trước，否则 + hậu quả đứng sau."]],"g":"chufeifouze"},{"id":"h5","who":"Péngyou 朋友","q":"很多人知道这件事吗？","ok":["不，这件事很少为人所知。"],"bad":[["不，这件事很少所为人知。","Mẫu: 为 + người + 所 + động từ."],["不，这件事很少为所人知。","所 đứng ngay trước động từ, sau người."]],"g":"weisuo"}],"dien":[{"id":"d1","s":"小声点儿，_吵醒孩子。","o":["以免","以便","为了","除非"],"ok":0,"why":"以免 + điều không mong muốn.","g":"yimian"},{"id":"d2","s":"与其说大话，_多办点儿实事。","o":["不如","否则","才","以免"],"ok":0,"why":"与其 A，不如 B.","g":"yuqi"},{"id":"d3","s":"除非你陪我去，我_去。","o":["才","所","以免","否则"],"ok":0,"why":"除非……，……才…….","g":"chufeicai"},{"id":"d4","s":"除非你努力学习，_考不上。","o":["否则","才","不如","以免"],"ok":0,"why":"除非……，否则 + hậu quả.","g":"chufeifouze"},{"id":"d5","s":"地球表面的71%为海洋_覆盖。","o":["所","被","把","得"],"ok":0,"why":"为 + N + 所 + V.","g":"weisuo"},{"id":"d6","s":"他对这次考试_准备，结果没及格。","o":["毫无","具备","万分","剧烈"],"ok":0,"why":"毫无: không một chút nào.","g":"tu"}],"dich":[{"id":"t1","vi":"Đừng chạy, kẻo ngã.","p":["别跑","，","以免","摔倒"],"nhieu":["除非","不如"],"py":"Bié pǎo, yǐmiǎn shuāidǎo.","g":"yimian","boss":0},{"id":"t2","vi":"Thay vì ở nhà xem tivi, chi bằng ra ngoài đi dạo.","p":["与其","在家看电视","，","不如","出去走走"],"nhieu":["否则","以免"],"py":"Yǔqí zài jiā kàn diànshì, bùrú chūqu zǒuzou.","g":"yuqi","boss":0},{"id":"t3","vi":"Phải tự mình thử, không thì bạn không hiểu được.","p":["除非","亲自试过","，","否则","你","不会理解"],"nhieu":["才","以免"],"py":"Chúfēi qīnzì shìguo, fǒuzé nǐ bú huì lǐjiě.","g":"chufeifouze","boss":0},{"id":"t4","vi":"Bí mật này người khác không hay biết.","p":["这个秘密","不","为","他人","所知"],"nhieu":["被","把"],"py":"Zhège mìmì bù wéi tārén suǒ zhī.","g":"weisuo","boss":1}]},
{"id":"fazhan-tc2-bai-3","mon":"fazhan-tc2","n":3,"zh":"乖乖回家之路","vi":"Bài 3 · Đường về nhà của Quai Quai","lk":"../../fazhan-tc2/bai-3/","gr":{"ban":{"zh":"……般（的 / 地）","vi":"Như …, tựa như …","huy":"Vua ví von","ct":"N / V + 般的 + N; N / V + 般地 + V / Adj: “như …”, văn viết.","s":32},"shide":{"zh":"V / Adj + 得什么似的","vi":"… không tả nổi","huy":"Hết cả mức","ct":"V / Adj + 得什么似的: mức độ cao đến mức khó tả, khẩu ngữ.","s":33},"yizhi":{"zh":"……，以致……","vi":"…, đến nỗi …","huy":"Truy ra hậu quả","ct":"Nguyên nhân，以致 + kết quả (phần lớn là không tốt).","s":72},"bubu":{"zh":"不……不 / 别……","vi":"Không … thì không / đừng …","huy":"Có điều kiện đấy","ct":"不 + A + 不 / 别 + B: có A thì mới B.","s":73},"youzhe":{"zh":"有着","vi":"Có, mang (văn viết)","huy":"Có mà sang","ct":"S + 有着 + định ngữ + N: tân ngữ phải có định ngữ đứng trước.","s":74},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":116}},"sap":[{"id":"s1","p":["她","有着","小鸟般的","声音"],"py":"Tā yǒuzhe xiǎoniǎo bān de shēngyīn.","vi":"Cô ấy có giọng nói như chim hót.","g":"ban"},{"id":"s2","p":["收到","礼物","，","她","高兴得","什么似的"],"py":"Shōudào lǐwù, tā gāoxìng de shénme shìde.","vi":"Nhận được quà, cô bé vui không tả nổi.","g":"shide"},{"id":"s3","p":["昨晚我","睡得太晚","，","以致","今天早上","起晚了"],"py":"Zuówǎn wǒ shuì de tài wǎn, yǐzhì jīntiān zǎoshang qǐwǎn le.","vi":"Tối qua tôi ngủ muộn quá, đến nỗi sáng nay dậy muộn.","g":"yizhi"},{"id":"s4","p":["我儿子","不听故事","不睡觉"],"py":"Wǒ érzi bù tīng gùshi bú shuìjiào.","vi":"Con trai tôi không nghe kể chuyện thì không ngủ.","g":"bubu"},{"id":"s5","p":["这座城市","有着","悠久的","历史"],"py":"Zhè zuò chéngshì yǒuzhe yōujiǔ de lìshǐ.","vi":"Thành phố này có một lịch sử lâu đời.","g":"youzhe"},{"id":"s6","p":["他","犹豫了","半天","，","还是","没说"],"py":"Tā yóuyùle bàntiān, háishi méi shuō.","vi":"Anh ấy do dự mãi, cuối cùng vẫn không nói.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"两国人民的关系怎么样？","ok":["他们有着兄弟般的友谊。"],"bad":[["他们有着般兄弟的友谊。","般 đứng sau danh từ: 兄弟般的."],["他们有着很兄弟般的友谊。","般 đã là “như”, không thêm 很."]],"g":"ban"},{"id":"h2","who":"Péngyou 朋友","q":"她收到礼物高兴吗？","ok":["她高兴得什么似的。"],"bad":[["她高兴的什么似的。","Trước 什么似的 dùng 得."],["她很高兴得什么似的。","Đã nêu mức độ ở sau nên không thêm 很."]],"g":"shide"},{"id":"h3","who":"Péngyou 朋友","q":"他怎么出车祸了？","ok":["他开得太快，以致出了车祸。"],"bad":[["他开得太快，以免出了车祸。","以免 là “để tránh”; hậu quả đã xảy ra dùng 以致."],["以致开得太快，他出了车祸。","以致 đứng trước kết quả, ở vế sau."]],"g":"yizhi"},{"id":"h4","who":"Érzi 儿子","q":"妈妈，我可以看电视吗？","ok":["不写完作业别看电视。"],"bad":[["不写完作业看电视。","Vế sau phải có 不 hoặc 别."],["写完作业别看电视。","Thiếu 不 ở vế đầu thì ngược ý."]],"g":"bubu"},{"id":"h5","who":"Péngyou 朋友","q":"你们俩为什么这么要好？","ok":["我们有着很多共同的爱好。"],"bad":[["我们有着爱好。","Tân ngữ của 有着 phải có định ngữ đứng trước."],["我们没有着很多不同。","有着 không phủ định bằng 没."]],"g":"youzhe"}],"dien":[{"id":"d1","s":"丢了三个月的手机又奇迹_地找回来了。","o":["般","像","着","得"],"ok":0,"why":"奇迹般地: như một phép màu.","g":"ban"},{"id":"d2","s":"一想起那件事，他就后悔得_似的。","o":["什么","怎么","这么","多么"],"ok":0,"why":"V / Adj + 得什么似的.","g":"shide"},{"id":"d3","s":"他大病一场，没时间复习，_两门考试不及格。","o":["以致","以免","除非","不如"],"ok":0,"why":"以致 + kết quả không tốt.","g":"yizhi"},{"id":"d4","s":"他是个足球迷，不看完球赛_睡觉。","o":["不","才","没","被"],"ok":0,"why":"不……不……: chưa … thì không ….","g":"bubu"},{"id":"d5","s":"教授家里有_数以万计的藏书。","o":["着","的","得","地"],"ok":0,"why":"有着 + định ngữ + N.","g":"youzhe"},{"id":"d6","s":"老师一进门，孩子们就跑过来跟她打_。","o":["招呼","报酬","信息","证件"],"ok":0,"why":"打招呼: chào hỏi.","g":"tu"}],"dich":[{"id":"t1","vi":"Đi bộ cả ngày, tôi mệt bã người.","p":["走了一天路","，","我","累得","什么似的"],"nhieu":["累的","什么样"],"py":"Zǒule yì tiān lù, wǒ lèi de shénme shìde.","g":"shide","boss":0},{"id":"t2","vi":"Anh ấy uống quá nhiều rượu, đến nỗi quên hết mọi chuyện.","p":["他","喝了太多酒","，","以致","什么都忘了"],"nhieu":["以免","除非"],"py":"Tā hēle tài duō jiǔ, yǐzhì shénme dōu wàng le.","g":"yizhi","boss":0},{"id":"t3","vi":"Đồ không tốt thì đừng mua.","p":["东西","不好","就","别买"],"nhieu":["也","不别买"],"py":"Dōngxi bù hǎo jiù bié mǎi.","g":"bubu","boss":0},{"id":"t4","vi":"Giữa mọi người có tình cảm rất sâu đậm.","p":["大家之间","有着","很深的","感情"],"nhieu":["有得","很深地"],"py":"Dàjiā zhījiān yǒuzhe hěn shēn de gǎnqíng.","g":"youzhe","boss":1}]},
{"id":"fazhan-tc2-bai-4","mon":"fazhan-tc2","n":4,"zh":"桑兰的微笑","vi":"Bài 4 · Nụ cười của Tang Lan","lk":"../../fazhan-tc2/bai-4/","gr":{"toushang":{"zh":"V到……头上来","vi":"(chuyện không hay) rơi xuống đầu …","huy":"Oan quá đi thôi","ct":"V到 + người + 头上来: chuyện không hay đổ đến ai, người nói không hài lòng.","s":26},"yebude":{"zh":"V₁也V₁不得，V₂也V₂不得","vi":"… cũng không được, … cũng không xong","huy":"Tiến thoái lưỡng nan","ct":"V₁也V₁不得，V₂也V₂不得: muốn làm gì cũng không được.","s":27},"vbude":{"zh":"V不得","vi":"Không thể …, không được …","huy":"Biết điểm dừng","ct":"V + 不得: không thể hoặc không nên làm; khẳng định là V得.","s":58},"guobuqu":{"zh":"A跟B过不去","vi":"A gây khó dễ cho B","huy":"Hoá giải hiềm khích","ct":"A + 跟 / 和 + B + 过不去: làm khó B; 跟自己过不去: tự làm khổ mình.","s":59},"yingyao":{"zh":"应邀","vi":"Nhận lời mời","huy":"Khách quý được mời","ct":"应邀 + V; nêu bên mời thì chèn vào giữa: 应……的邀请 / 之邀 + V.","s":94},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":111}},"sap":[{"id":"s1","p":["他","做错了","，","却","推到","我头上来"],"py":"Tā zuòcuò le, què tuīdào wǒ tóushang lái.","vi":"Anh ấy làm sai mà lại đổ lên đầu tôi.","g":"toushang"},{"id":"s2","p":["我牙疼","，","吃也吃不得","，","睡也睡不得"],"py":"Wǒ yá téng, chī yě chī bude, shuì yě shuì bude.","vi":"Tôi đau răng, ăn cũng không được, ngủ cũng không xong.","g":"yebude"},{"id":"s3","p":["这件事","急不得","，","要","慢慢做"],"py":"Zhè jiàn shì jí bude, yào mànmàn zuò.","vi":"Chuyện này gấp không được, phải làm từ từ.","g":"vbude"},{"id":"s4","p":["累了","就休息","，","别","跟自己","过不去"],"py":"Lèi le jiù xiūxi, bié gēn zìjǐ guò bu qù.","vi":"Mệt thì nghỉ đi, đừng tự làm khổ mình.","g":"guobuqu"},{"id":"s5","p":["她","应邀","参加","这次比赛"],"py":"Tā yìngyāo cānjiā zhè cì bǐsài.","vi":"Cô ấy nhận lời mời tham gia cuộc thi này.","g":"yingyao"},{"id":"s6","p":["他","终于","战胜了","疾病"],"py":"Tā zhōngyú zhànshèngle jíbìng.","vi":"Cuối cùng anh ấy đã chiến thắng bệnh tật.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"他做错了，为什么说是你？","ok":["他总是推到我头上来。"],"bad":[["他总是推到我头来上。","Cụm đúng: V到 + người + 头上来."],["他总是推我到头上来。","到 đứng ngay sau động từ."]],"g":"toushang"},{"id":"h2","who":"Yīshēng 医生","q":"你牙疼，能吃东西吗？","ok":["不行，吃也吃不得，睡也睡不得。"],"bad":[["不行，也吃吃不得，也睡睡不得。","Mẫu: V也V不得, 也 đứng giữa hai động từ."],["不行，吃也不得吃，睡也不得睡。","不得 đứng sau động từ."]],"g":"yebude"},{"id":"h3","who":"Péngyou 朋友","q":"这盘剩菜还能吃吗？","ok":["放了好几天了，吃不得了。"],"bad":[["放了好几天了，不得吃了。","不得 đứng sau động từ."],["放了好几天了，吃得了。","吃得了 nghĩa là ăn được, ngược ý."]],"g":"vbude"},{"id":"h4","who":"Péngyou 朋友","q":"你为什么不喜欢他？","ok":["他总跟我过不去。"],"bad":[["他总跟我不过去。","Cụm cố định là 过不去."],["他总过不去跟我。","跟 + người đứng trước 过不去."]],"g":"guobuqu"},{"id":"h5","who":"Péngyou 朋友","q":"李医生为什么来你们学校？","ok":["他应学校的邀请来讲课。","他应邀来讲课。"],"bad":[["他应邀学校来讲课。","Nêu bên mời thì chèn vào giữa: 应学校的邀请."],["他应学校来讲课。","Thiếu 的邀请 hoặc 之邀."]],"g":"yingyao"}],"dien":[{"id":"d1","s":"你谁都欺负，现在欺负到他_上来了。","o":["头","嘴","眼","脚"],"ok":0,"why":"V到 + người + 头上来.","g":"toushang"},{"id":"d2","s":"听了他的话，大家哭也哭不得，笑也笑_。","o":["不得","不要","得了","别的"],"ok":0,"why":"V₁也V₁不得，V₂也V₂不得.","g":"yebude"},{"id":"d3","s":"这水喝_，还没烧开。","o":["不得","不要","没有","得了"],"ok":0,"why":"V不得: không nên, không thể.","g":"vbude"},{"id":"d4","s":"你为什么总_我过不去？","o":["跟","把","被","给"],"ok":0,"why":"跟 + người + 过不去.","g":"guobuqu"},{"id":"d5","s":"王教授_南方一所大学之邀前去讲学。","o":["应","请","被","让"],"ok":0,"why":"应……之邀: nhận lời mời của ….","g":"yingyao"},{"id":"d6","s":"他受伤以后，只能坐_。","o":["轮椅","仪器","笑容","杂志"],"ok":0,"why":"轮椅: xe lăn.","g":"tu"}],"dich":[{"id":"t1","vi":"Sao lại mắng cả đến tôi thế?","p":["怎么","骂到","我","头上来了"],"nhieu":["骂得","身体上"],"py":"Zěnme màdào wǒ tóushang lái le?","g":"toushang","boss":0},{"id":"t2","vi":"Cái ghế hỏng này ngồi không được mà vứt cũng không xong.","p":["这把坏椅子","，","坐也坐不得","，","扔也扔不得"],"nhieu":["不得坐","不得扔"],"py":"Zhè bǎ huài yǐzi, zuò yě zuò bude, rēng yě rēng bude.","g":"yebude","boss":0},{"id":"t3","vi":"Cứ yên tâm, anh ấy sẽ không làm khó bạn đâu.","p":["请放心","，","他","不会","跟你","过不去的"],"nhieu":["不过去的","把你"],"py":"Qǐng fàngxīn, tā bú huì gēn nǐ guò bu qù de.","g":"guobuqu","boss":0},{"id":"t4","vi":"Tháng 11, ông ấy sẽ sang thăm Trung Quốc theo lời mời.","p":["11月","，","他","将","应邀","访问中国"],"nhieu":["被邀请了","应请"],"py":"Shíyī yuè, tā jiāng yìngyāo fǎngwèn Zhōngguó.","g":"yingyao","boss":1}]},
{"id":"fazhan-tc2-bai-5","mon":"fazhan-tc2","n":5,"zh":"再平凡也可以活成一座丰碑","vi":"Bài 5 · Dù bình dị cũng có thể sống thành một tượng đài","lk":"../../fazhan-tc2/bai-5/","gr":{"zaiye":{"zh":"再……也……","vi":"Dù … đến mấy cũng …","huy":"Không gì cản nổi","ct":"再 + Adj / V + 也 + V: tình huống thế nào thì kết quả cũng không đổi.","s":86},"hekuang":{"zh":"（更 / 又）何况","vi":"Huống hồ, vả lại","huy":"Thêm một lý do","ct":"Lý do 1，(更 / 又)何况 + lý do bổ sung mạnh hơn.","s":26},"buvyiv":{"zh":"不V……，一V……","vi":"Chưa … thì …, hễ … là …","huy":"Thử là biết","ct":"不V……，一V……: cùng một động từ, hai tình huống trái ngược.","s":27},"zheye":{"zh":"这也不……，那也不……","vi":"Cái này cũng không …, cái kia cũng không …","huy":"Khó chiều quá đi","ct":"这也不 + V / Adj，那也不 + V / Adj: thường tỏ ý không hài lòng.","s":58},"meiyou":{"zh":"没有A就没有B","vi":"Không có A thì không có B","huy":"Nhớ nguồn","ct":"没有 + A，(也)就没有 + B: A là điều kiện phải có trước.","s":87},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":103}},"sap":[{"id":"s1","p":["天气","再冷","，","爷爷","也","早起锻炼"],"py":"Tiānqì zài lěng, yéye yě zǎoqǐ duànliàn.","vi":"Trời lạnh đến mấy ông cũng dậy sớm tập thể dục.","g":"zaiye"},{"id":"s2","p":["这个房间","又大又亮","，","何况","还很便宜"],"py":"Zhège fángjiān yòu dà yòu liàng, hékuàng hái hěn piányi.","vi":"Phòng này vừa to vừa sáng, huống hồ còn rất rẻ.","g":"hekuang"},{"id":"s3","p":["我","不喝咖啡","还好","，","一喝","就睡不着"],"py":"Wǒ bù hē kāfēi hái hǎo, yì hē jiù shuì bu zháo.","vi":"Tôi không uống cà phê thì còn được, hễ uống là không ngủ được.","g":"buvyiv"},{"id":"s4","p":["她试了半天","，","这也不合适","，","那也不合适"],"py":"Tā shìle bàntiān, zhè yě bù héshì, nà yě bù héshì.","vi":"Cô ấy thử cả buổi, cái này cũng không hợp, cái kia cũng không hợp.","g":"zheye"},{"id":"s5","p":["没有","老师的帮助","，","就没有","今天的我"],"py":"Méiyǒu lǎoshī de bāngzhù, jiù méiyǒu jīntiān de wǒ.","vi":"Không có sự giúp đỡ của thầy thì không có tôi hôm nay.","g":"meiyou"},{"id":"s6","p":["退休以后","，","他","每天","照看","孙子"],"py":"Tuìxiū yǐhòu, tā měi tiān zhàokàn sūnzi.","vi":"Sau khi nghỉ hưu, ông ấy ngày nào cũng trông cháu.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"作业这么难，你还做吗？","ok":["作业再难，我也要做完。"],"bad":[["作业再难，我就要做完。","再…… đi với 也, không đi với 就."],["再作业难，我也要做完。","再 đứng ngay trước tính từ."]],"g":"zaiye"},{"id":"h2","who":"Péngyou 朋友","q":"你为什么不想出去？","ok":["我累了，更何况外面还在下雨。"],"bad":[["我更何况累了，外面还在下雨。","何况 dẫn lý do bổ sung, đứng đầu vế sau."],["我累了，更何况外面不下雨。","Lý do thêm vào phải cùng chiều với lý do trước."]],"g":"hekuang"},{"id":"h3","who":"Péngyou 朋友","q":"你能喝咖啡吗？","ok":["不喝还好，一喝就睡不着。"],"bad":[["一不喝还好，喝就睡不着。","Mẫu: 不V……，一V……."],["不喝还好，一睡就睡不着。","Hai vế dùng cùng một động từ: 喝 và 喝."]],"g":"buvyiv"},{"id":"h4","who":"Péngyou 朋友","q":"她买到衣服了吗？","ok":["没有，她觉得这也不好，那也不好。"],"bad":[["没有，她觉得这不也好，那不也好。","也 đứng trước 不."],["没有，她觉得这也不好，那也很好。","Hai vế cùng phủ định."]],"g":"zheye"},{"id":"h5","who":"Péngyou 朋友","q":"谁对你的帮助最大？","ok":["我的老师。没有他，就没有今天的我。"],"bad":[["我的老师。没有他，就有今天的我。","Hai vế đều dùng 没有."],["我的老师。不有他，就不有今天的我。","Phủ định của 有 là 没有."]],"g":"meiyou"}],"dien":[{"id":"d1","s":"你_忙也得给父母打个电话。","o":["再","更","最","真"],"ok":0,"why":"再 + Adj + 也…….","g":"zaiye"},{"id":"d2","s":"他又聪明又努力，_还很有礼貌，谁不喜欢他？","o":["何况","以免","除非","否则"],"ok":0,"why":"何况 + lý do bổ sung.","g":"hekuang"},{"id":"d3","s":"不比不知道，一_吓一跳。","o":["比","知","不","再"],"ok":0,"why":"不V……，一V……: cùng một động từ.","g":"buvyiv"},{"id":"d4","s":"你别这也不吃，那_不吃。","o":["也","就","才","再"],"ok":0,"why":"这也不……，那也不…….","g":"zheye"},{"id":"d5","s":"没有想象，也就没_创造。","o":["有","是","把","很"],"ok":0,"why":"没有A，也就没有B.","g":"meiyou"},{"id":"d6","s":"朋友们站在车站，_地告别。","o":["依依不舍","如期而至","日益","雪白"],"ok":0,"why":"依依不舍: lưu luyến không nỡ rời.","g":"tu"}],"dich":[{"id":"t1","vi":"Bạn có bận đến mấy cũng phải ăn cơm.","p":["你","再忙","也","得吃饭"],"nhieu":["就","更忙"],"py":"Nǐ zài máng yě děi chīfàn.","g":"zaiye","boss":0},{"id":"t2","vi":"Không hỏi thì không biết, hỏi rồi mới giật mình.","p":["不问","不知道","，","一问","吓一跳"],"nhieu":["再问","没知道"],"py":"Bú wèn bù zhīdào, yí wèn xià yí tiào.","g":"buvyiv","boss":0},{"id":"t3","vi":"Anh ta cái này không cho mượn, cái kia cũng không cho mượn.","p":["他","这也不借","，","那也不借"],"nhieu":["这不也借","都借"],"py":"Tā zhè yě bú jiè, nà yě bú jiè.","g":"zheye","boss":0},{"id":"t4","vi":"Không có nước thì không có sự sống.","p":["没有水","，","就","没有生命"],"nhieu":["不有水","才"],"py":"Méiyǒu shuǐ, jiù méiyǒu shēngmìng.","g":"meiyou","boss":1}]},
{"id":"fazhan-tc2-bai-6","mon":"fazhan-tc2","n":6,"zh":"从“鸡毛换糖”到“世界超市”","vi":"Bài 6 · Từ “lông gà đổi đường” đến “siêu thị thế giới”","lk":"../../fazhan-tc2/bai-6/","gr":{"yi":{"zh":"以","vi":"Để, nhằm (chỉ mục đích)","huy":"Có đích để đi","ct":"Việc làm，以 + V hai âm tiết + mục đích; văn viết.","s":32},"qianwan":{"zh":"千……万……","vi":"Muôn … nghìn …","huy":"Thiên biến vạn hoá","ct":"千 + A + 万 + B: nói rất nhiều hoặc nhấn mạnh, không phải số thật.","s":63},"baba":{"zh":"百 / 千 / 万把 + 量词","vi":"Chừng, khoảng","huy":"Ước lượng chuẩn","ct":"百 / 千 / 万 + 把 + lượng từ: khoảng chừng ấy; trước đó không thêm số khác.","s":64},"yedei":{"zh":"V也得V，不V也得V","vi":"Muốn hay không cũng phải …","huy":"Không thoát được đâu","ct":"V也得V，不V也得V: bốn chỗ V là cùng một động từ, giọng kiên quyết.","s":65},"yiju":{"zh":"依据","vi":"Căn cứ vào, theo","huy":"Nói có căn cứ","ct":"依据 + tình hình / sự thật / tiêu chuẩn，+ kết luận hoặc việc làm; văn viết.","s":91},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":107}},"sap":[{"id":"s1","p":["她","每天","跑步","，","以","保持健康"],"py":"Tā měi tiān pǎobù, yǐ bǎochí jiànkāng.","vi":"Cô ấy ngày nào cũng chạy bộ để giữ gìn sức khỏe.","g":"yi"},{"id":"s2","p":["他","千辛万苦","才","找到了","孩子"],"py":"Tā qiānxīn-wànkǔ cái zhǎodàole háizi.","vi":"Anh ấy muôn vàn vất vả mới tìm được con.","g":"qianwan"},{"id":"s3","p":["今天","只","来了","百把人"],"py":"Jīntiān zhǐ láile bǎi bǎ rén.","vi":"Hôm nay chỉ có chừng trăm người đến.","g":"baba"},{"id":"s4","p":["这种药你","吃也得吃","，","不吃也得吃"],"py":"Zhè zhǒng yào nǐ chī yě děi chī, bù chī yě děi chī.","vi":"Thuốc này con muốn hay không cũng phải uống.","g":"yedei"},{"id":"s5","p":["依据","现在的情况","，","我们","不能涨价"],"py":"Yījù xiànzài de qíngkuàng, wǒmen bù néng zhǎngjià.","vi":"Căn cứ vào tình hình hiện nay, chúng ta không thể tăng giá.","g":"yiju"},{"id":"s6","p":["他","靠","卖菜","赚钱"],"py":"Tā kào mài cài zhuànqián.","vi":"Anh ấy kiếm tiền nhờ bán rau.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"学校为什么增加晚上的课？","ok":["学校增加晚上的课，以满足学生的需要。"],"bad":[["学校以满足学生的需要，增加晚上的课。","以 + mục đích đứng ở vế sau."],["学校增加晚上的课，以免满足学生的需要。","以免 là “để tránh”, ngược ý."]],"g":"yi"},{"id":"h2","who":"Péngyou 朋友","q":"那儿的天气怎么样？","ok":["那儿的天气千变万化。"],"bad":[["那儿的天气千变化万。","Mẫu: 千A万B, 千 và 万 đứng trước từng chữ."],["那儿的天气很千变万化。","千……万…… đã nhấn mạnh, không thêm 很."]],"g":"qianwan"},{"id":"h3","who":"Péngyou 朋友","q":"这双鞋多少钱？","ok":["千把块钱。"],"bad":[["三千把块钱。","Trước 千把 không thêm số khác."],["把千块钱。","把 đứng sau 百 / 千 / 万."]],"g":"baba"},{"id":"h4","who":"Érzi 儿子","q":"我不想吃药，行吗？","ok":["不行，你吃也得吃，不吃也得吃。"],"bad":[["不行，你吃得也吃，不吃得也吃。","也 đứng trước 得."],["不行，你吃也得吃，不吃就不吃。","Vế sau cũng là 也得 + V."]],"g":"yedei"},{"id":"h5","who":"Péngyou 朋友","q":"给孩子选书要注意什么？","ok":["要依据孩子的特点来选书。"],"bad":[["要孩子的特点依据来选书。","依据 đứng trước phần căn cứ."],["要依据孩子来特点选书。","Phần căn cứ 孩子的特点 không tách ra."]],"g":"yiju"}],"dien":[{"id":"d1","s":"我们要不断努力，_提高企业的竞争力。","o":["以","把","被","因"],"ok":0,"why":"以 + V + mục đích.","g":"yi"},{"id":"d2","s":"一张图片胜过千言_语。","o":["万","百","十","两"],"ok":0,"why":"千言万语: muôn vạn lời nói.","g":"qianwan"},{"id":"d3","s":"他东借西借，也只借到万_块钱。","o":["把","被","给","对"],"ok":0,"why":"万把块钱: chừng chục nghìn tệ.","g":"baba"},{"id":"d4","s":"错事是你做的，你承认也得承认，不承认也_承认。","o":["得","的","地","把"],"ok":0,"why":"V也得V，不V也得V; 得 đọc děi.","g":"yedei"},{"id":"d5","s":"这些团体都_法律独立地开展活动。","o":["依据","以便","所谓","聚集"],"ok":0,"why":"依据 + 法律.","g":"yiju"},{"id":"d6","s":"这家超市商品_齐全，什么都有。","o":["种类","信念","担子","奇迹"],"ok":0,"why":"种类: chủng loại.","g":"tu"}],"dich":[{"id":"t1","vi":"Chúng tôi không ngừng cố gắng để nâng cao trình độ.","p":["我们","不断努力","，","以","提高水平"],"nhieu":["以免","因此"],"py":"Wǒmen búduàn nǔlì, yǐ tígāo shuǐpíng.","g":"yi","boss":0},{"id":"t2","vi":"Muôn sai nghìn sai đều là lỗi của tôi.","p":["千错万错","都是","我的错"],"nhieu":["千万错","把"],"py":"Qiān cuò wàn cuò dōu shì wǒ de cuò.","g":"qianwan","boss":0},{"id":"t3","vi":"Ngày mai thi rồi, muốn hay không cũng phải ôn.","p":["明天就考试了","，","复习也得复习","，","不复习也得复习"],"nhieu":["不得复习","复习得也"],"py":"Míngtiān jiù kǎoshì le, fùxí yě děi fùxí, bú fùxí yě děi fùxí.","g":"yedei","boss":0},{"id":"t4","vi":"Căn cứ vào sự thật, tôi cho rằng anh ấy không sai.","p":["依据","事实","，","我认为","他没有错"],"nhieu":["以致","所谓"],"py":"Yījù shìshí, wǒ rènwéi tā méiyǒu cuò.","g":"yiju","boss":1}]},
{"id":"fazhan-tc2-bai-7","mon":"fazhan-tc2","n":7,"zh":"彩票","vi":"Bài 7 · Xổ số","lk":"../../fazhan-tc2/bai-7/","gr":{"yaobushi":{"zh":"要不是……，（就）……","vi":"Nếu không (nhờ / vì) … thì …","huy":"Suýt nữa thì","ct":"要不是 + việc đã xảy ra，(就) + kết quả trái với sự thật.","s":57},"jutongji":{"zh":"据统计","vi":"Theo thống kê","huy":"Nói bằng con số","ct":"据 + (người / cơ quan) + 统计，+ số liệu; văn viết.","s":58},"yu":{"zh":"愈……愈……","vi":"Càng … càng …","huy":"Càng chơi càng giỏi","ct":"愈A，愈B = 越……越……, chủ yếu trong văn viết.","s":59},"gebuting":{"zh":"V个不停 / 没完 / 够","vi":"… mãi không thôi","huy":"Không biết mệt","ct":"V + 个 + 不停 / 没完 / 没够; riêng 够 có dạng khẳng định: V个够.","s":88},"haizhen":{"zh":"让 / 叫N+V，N还 / 就真V（呀）","vi":"Bảo … mà … thật à?","huy":"Đừng tin vội","ct":"让 / 叫 + N + V，N + 还真 / 就真 + V + 呀？: câu phản vấn, không hài lòng.","s":89},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":105}},"sap":[{"id":"s1","p":["要不是","你叫我","，","我","就","睡过头了"],"py":"Yàobushì nǐ jiào wǒ, wǒ jiù shuì guòtóu le.","vi":"Nếu không có bạn gọi, tôi đã ngủ quên rồi.","g":"yaobushi"},{"id":"s2","p":["据统计","，","这所学校","一半以上的学生","是女生"],"py":"Jù tǒngjì, zhè suǒ xuéxiào yíbàn yǐshàng de xuésheng shì nǚshēng.","vi":"Theo thống kê, hơn một nửa sinh viên trường này là nữ.","g":"jutongji"},{"id":"s3","p":["夜","愈深","，","城市","愈美"],"py":"Yè yù shēn, chéngshì yù měi.","vi":"Càng về đêm, thành phố càng đẹp.","g":"yu"},{"id":"s4","p":["放暑假了","，","我","要","睡个够"],"py":"Fàng shǔjià le, wǒ yào shuì ge gòu.","vi":"Nghỉ hè rồi, tôi phải ngủ cho đã.","g":"gebuting"},{"id":"s5","p":["他让你别来","，","你","就真","不来呀"],"py":"Tā ràng nǐ bié lái, nǐ jiù zhēn bù lái ya?","vi":"Nó bảo bạn đừng đến là bạn không đến thật à?","g":"haizhen"},{"id":"s6","p":["他","舍得","给孩子","花钱"],"py":"Tā shěde gěi háizi huāqián.","vi":"Anh ấy không tiếc tiền chi cho con.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"你怎么没去爬山？","ok":["要不是下雨，我就去了。"],"bad":[["要不是没下雨，我就去了。","Vế 要不是 nêu việc đã thật sự xảy ra: 下雨."],["要不是下雨，我就没去。","Vế sau là điều trái với sự thật: 我就去了."]],"g":"yaobushi"},{"id":"h2","who":"Péngyou 朋友","q":"今年的病人多吗？","ok":["据医院统计，今年的病人比去年多。"],"bad":[["医院据统计，今年的病人比去年多。","Bên thống kê đứng giữa 据 và 统计."],["统计据医院，今年的病人比去年多。","Mẫu: 据 + cơ quan + 统计."]],"g":"jutongji"},{"id":"h3","who":"Péngyou 朋友","q":"这首歌好听吗？","ok":["愈听愈好听。"],"bad":[["愈听更好听。","愈 đi thành cặp: 愈……愈……."],["听愈好听愈。","愈 đứng trước động từ, tính từ."]],"g":"yu"},{"id":"h4","who":"Péngyou 朋友","q":"孩子怎么了？","ok":["他哭个不停。"],"bad":[["他哭不个停。","个 đứng ngay sau động từ."],["他哭个停。","停 chỉ dùng dạng phủ định: 个不停."]],"g":"gebuting"},{"id":"h5","who":"Péngyou 朋友","q":"他叫我喝完，我就都喝完了。","ok":["他是开玩笑的，叫你喝完，你还真喝完呀？"],"bad":[["他是开玩笑的，叫你喝完，你还真不喝呀？","Hai chỗ V là cùng một việc: 喝完."],["他是开玩笑的，叫你喝完，真你还喝完呀？","还真 đứng sau chủ ngữ 你."]],"g":"haizhen"}],"dien":[{"id":"d1","s":"要不_堵车，我早就到学校了。","o":["是","有","会","能"],"ok":0,"why":"要不是 = 如果不是.","g":"yaobushi"},{"id":"d2","s":"_教育部统计，今年报考的人数增加了13%。","o":["据","以","为","把"],"ok":0,"why":"据 + cơ quan + 统计.","g":"jutongji"},{"id":"d3","s":"吃药的时间愈长，效果_明显。","o":["愈","太","很","最"],"ok":0,"why":"愈……愈…….","g":"yu"},{"id":"d4","s":"她走到哪儿，都拿着照相机拍_没完。","o":["个","了","得","过"],"ok":0,"why":"V + 个 + 没完.","g":"gebuting"},{"id":"d5","s":"现在刚下午四点，他让你睡觉，你就_睡呀？","o":["真","很","太","更"],"ok":0,"why":"N + 就真 + V + 呀？","g":"haizhen"},{"id":"d6","s":"他买彩票中了大奖，一夜之间成了百万_。","o":["富翁","彩民","社区","岗位"],"ok":0,"why":"富翁: người giàu, phú ông.","g":"tu"}],"dich":[{"id":"t1","vi":"Nếu không có anh ấy giúp, tôi đã không làm xong được.","p":["要不是","他帮忙","，","我","就做不完了"],"nhieu":["就是","除非"],"py":"Yàobushì tā bāngmáng, wǒ jiù zuò bu wán le.","g":"yaobushi","boss":0},{"id":"t2","vi":"Nội dung càng gay cấn, độc giả càng hào hứng.","p":["内容","愈刺激","，","读者","愈兴奋"],"nhieu":["更刺激","很兴奋"],"py":"Nèiróng yù cìjī, dúzhě yù xīngfèn.","g":"yu","boss":0},{"id":"t3","vi":"Chuông điện thoại reo mãi không dứt.","p":["电话铃","响","个","不停"],"nhieu":["得停","没"],"py":"Diànhuàlíng xiǎng ge bù tíng.","g":"gebuting","boss":0},{"id":"t4","vi":"Nó bảo tôi về nhà là tôi về thật chắc?","p":["他让我回家","，","我","就真","回家呀"],"nhieu":["真就","才回家"],"py":"Tā ràng wǒ huíjiā, wǒ jiù zhēn huíjiā ya?","g":"haizhen","boss":1}]},
{"id":"fazhan-tc2-bai-8","mon":"fazhan-tc2","n":8,"zh":"燕子买房记","vi":"Bài 8 · Chuyện mua nhà của Yến Tử","lk":"../../fazhan-tc2/bai-8/","gr":{"kanba":{"zh":"看（把）你 / 他V / Adj的","vi":"Xem … chưa kìa","huy":"Tinh mắt ghê","ct":"看(把) + 你 / 他 + V / Adj + 的: trạng thái đã đến mức rất cao.","s":39},"jiushi":{"zh":"就是……也……","vi":"Dù … cũng …","huy":"Quyết không đổi","ct":"就是 + tình huống giả định，也 + kết quả không đổi; 就是 = 即使.","s":40},"congchufa":{"zh":"从……出发","vi":"Xuất phát từ …","huy":"Đi đúng hướng","ct":"从 + 实际 / 利益 / 需要… + 出发: nghĩ, làm phải dựa vào điểm đó trước.","s":41},"jiaoni":{"zh":"让 / 叫你V你就V","vi":"Bảo … thì cứ …","huy":"Lệnh là lệnh","ct":"让 / 叫你 + V，你就 + V: giọng ra lệnh, không cho bàn lại.","s":68},"yaome":{"zh":"要么","vi":"Hay là …","huy":"Luôn có cách khác","ct":"Tình huống，要么，+ lựa chọn khác: giọng thăm dò, bàn bạc.","s":69},"dijiudi":{"zh":"Adj / V（点儿）就Adj / V（点儿）（吧）","vi":"… thì … một chút (cũng được)","huy":"Dễ tính thật đấy","ct":"Lặp cùng một từ: Adj / V(点儿) + 就 + Adj / V(点儿) + 吧: chấp nhận được.","s":97},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":113}},"sap":[{"id":"s1","p":["看把","你","饿的","，","慢慢吃"],"py":"Kàn bǎ nǐ è de, mànmàn chī!","vi":"Xem con đói chưa kìa, ăn từ từ thôi!","g":"kanba"},{"id":"s2","p":["就是","父母不同意","，","他们","也","要结婚"],"py":"Jiùshì fùmǔ bù tóngyì, tāmen yě yào jiéhūn.","vi":"Dù bố mẹ không đồng ý, họ cũng sẽ kết hôn.","g":"jiushi"},{"id":"s3","p":["备课","要","从","学生的水平","出发"],"py":"Bèikè yào cóng xuésheng de shuǐpíng chūfā.","vi":"Soạn bài phải xuất phát từ trình độ của học sinh.","g":"congchufa"},{"id":"s4","p":["让你拿","你就拿","，","别","问那么多"],"py":"Ràng nǐ ná nǐ jiù ná, bié wèn nàme duō.","vi":"Bảo cậu cầm thì cứ cầm, đừng hỏi nhiều.","g":"jiaoni"},{"id":"s5","p":["这家饭馆","人太多了","，","要么","，","咱们","换一家吧"],"py":"Zhè jiā fànguǎn rén tài duō le, yàome, zánmen huàn yì jiā ba?","vi":"Quán này đông quá, hay là mình đổi quán khác?","g":"yaome"},{"id":"s6","p":["衣服","大就大点儿吧","，","穿着舒服","就行"],"py":"Yīfu dà jiù dà diǎnr ba, chuānzhe shūfu jiù xíng.","vi":"Áo rộng thì rộng một chút, mặc thoải mái là được.","g":"dijiudi"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"外面太冷了！","ok":["看把你冻的，脸都红了。"],"bad":[["把看你冻的，脸都红了。","看 đứng trước 把."],["看把你冻了，脸都红了。","Cuối cụm dùng 的, không dùng 了."]],"g":"kanba"},{"id":"h2","who":"Péngyou 朋友","q":"父母不同意，你们还结婚吗？","ok":["就是父母不同意，我们也要结婚。"],"bad":[["就是父母不同意，我们就要结婚。","就是…… đi với 也."],["也是父母不同意，我们就要结婚。","就是 mở đầu vế giả định, 也 ở vế sau."]],"g":"jiushi"},{"id":"h3","who":"Péngyou 朋友","q":"怎么备课才好？","ok":["要从学生的水平出发。"],"bad":[["要出发从学生的水平。","从…… đứng trước 出发."],["要从出发学生的水平。","Điểm xuất phát nằm giữa 从 và 出发."]],"g":"congchufa"},{"id":"h4","who":"Érzi 儿子","q":"妈，我不想穿大衣。","ok":["叫你穿你就穿，外面很冷。"],"bad":[["叫你穿就你穿，外面很冷。","就 đứng sau 你."],["叫你穿你也穿，外面很冷。","Mẫu này dùng 就, không dùng 也."]],"g":"jiaoni"},{"id":"h5","who":"Péngyou 朋友","q":"修手机要八百块呢！","ok":["太贵了，要么，买个新的？"],"bad":[["要么太贵了，买个新的？","要么 dẫn ra lựa chọn khác, không đứng trước lý do."],["太贵了，要是，买个新的？","要是 là “nếu”; gợi ý lựa chọn khác dùng 要么."]],"g":"yaome"}],"dien":[{"id":"d1","s":"看把他高兴_，都不知道姓什么了！","o":["的","了","着","过"],"ok":0,"why":"看把 + 他 + Adj + 的.","g":"kanba"},{"id":"d2","s":"你必须写，就是一夜不睡_得写完。","o":["也","就","才","却"],"ok":0,"why":"就是……，也…….","g":"jiushi"},{"id":"d3","s":"处理问题要从实际_。","o":["出发","出来","回来","过去"],"ok":0,"why":"从实际出发: xuất phát từ thực tế.","g":"congchufa"},{"id":"d4","s":"别问了，叫你干什么你_干什么。","o":["就","才","却","还"],"ok":0,"why":"叫你V你就V.","g":"jiaoni"},{"id":"d5","s":"别等他了，_，咱们先开始吧。","o":["要么","以致","何况","否则"],"ok":0,"why":"要么: hay là, đưa ra lựa chọn khác.","g":"yaome"},{"id":"d6","s":"超市正在_，很多东西都降价了。","o":["促销","吃亏","议论","签订"],"ok":0,"why":"促销: khuyến mãi.","g":"tu"}],"dich":[{"id":"t1","vi":"Dù phải đi bộ, tôi cũng về nhà ăn Tết.","p":["就是","走路","，","我","也要","回家过年"],"nhieu":["就要","不是"],"py":"Jiùshì zǒulù, wǒ yě yào huíjiā guònián.","g":"jiushi","boss":0},{"id":"t2","vi":"Anh ấy làm gì cũng xuất phát từ lợi ích của mình.","p":["他","做什么","都","从","自己的利益","出发"],"nhieu":["出来","到"],"py":"Tā zuò shénme dōu cóng zìjǐ de lìyì chūfā.","g":"congchufa","boss":0},{"id":"t3","vi":"Sốt ruột cũng vô ích, hay là gọi điện hỏi trước xem?","p":["急也没用","，","要么","，","先","打个电话","问问"],"nhieu":["要是","以致"],"py":"Jí yě méiyòng, yàome, xiān dǎ ge diànhuà wènwen?","g":"yaome","boss":0},{"id":"t4","vi":"Thua thì thua thôi, lần sau cố gắng.","p":["输了","就输了吧","，","下次努力"],"nhieu":["才输了","也输了"],"py":"Shūle jiù shūle ba, xià cì nǔlì.","g":"dijiudi","boss":1}]},
{"id":"fazhan-tc2-bai-9","mon":"fazhan-tc2","n":9,"zh":"李连杰和他的“壹基金”","vi":"Bài 9 · Lý Liên Kiệt và “Quỹ Nhất”","lk":"../../fazhan-tc2/bai-9/","gr":{"nayou":{"zh":"哪有N这么V / Adj的","vi":"Làm gì có ai … như …","huy":"Hỏi xoáy đáp hay","ct":"哪有 + N + 这么 / 那么 + V / Adj + 的？: câu hỏi tu từ, ý chê hoặc ngạc nhiên.","s":40},"bingleng":{"zh":"状态形容词（冰冷、漆黑……）","vi":"Tính từ trạng thái","huy":"Tả là thấy ngay","ct":"冰冷, 雪白, 漆黑, 笔直…: không thêm 很, 极了; lặp lại theo kiểu ABAB.","s":69},"yiweizhe":{"zh":"意味着","vi":"Có nghĩa là, đồng nghĩa với","huy":"Hiểu tận ý","ct":"A，(这 / 那)意味着 + B: B là ý nghĩa chứa trong A.","s":70},"renci":{"zh":"人次","vi":"Lượt người","huy":"Thống kê viên","ct":"số từ + 人次 / 架次: tính tổng số lượt, dùng trong thống kê, tin tức.","s":101},"mingzhuang":{"zh":"名词做状语","vi":"Danh từ làm trạng ngữ","huy":"Nói gọn mà đủ","ct":"danh từ / cụm danh từ + (地) + V: 邮件联系, 低价买, 科学地分析.","s":102},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":118}},"sap":[{"id":"s1","p":["哪有","你","这么","开车的"],"py":"Nǎ yǒu nǐ zhème kāichē de?","vi":"Làm gì có ai lái xe như bạn?","g":"nayou"},{"id":"s2","p":["停电了","，","屋子里","漆黑一片"],"py":"Tíngdiàn le, wūzi li qīhēi yí piàn.","vi":"Mất điện, trong phòng tối đen như mực.","g":"bingleng"},{"id":"s3","p":["雨下得这么大","，","这意味着","今天","不能去爬山了"],"py":"Yǔ xià de zhème dà, zhè yìwèizhe jīntiān bù néng qù páshān le.","vi":"Mưa to như vậy có nghĩa là hôm nay không đi leo núi được.","g":"yiweizhe"},{"id":"s4","p":["这个展览","已经","接待了","三万人次"],"py":"Zhège zhǎnlǎn yǐjīng jiēdàile sānwàn réncì.","vi":"Triển lãm này đã đón ba vạn lượt người.","g":"renci"},{"id":"s5","p":["他","低价","买下了","这辆车"],"py":"Tā dījià mǎixiàle zhè liàng chē.","vi":"Anh ấy mua lại chiếc xe này với giá thấp.","g":"mingzhuang"},{"id":"s6","p":["他的话","引起了","很多人的","关注"],"py":"Tā de huà yǐnqǐle hěn duō rén de guānzhù.","vi":"Lời anh ấy nói thu hút sự quan tâm của nhiều người.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"他开车开得怎么样？","ok":["太危险了，哪有他这么开车的？"],"bad":[["太危险了，哪有他开车这么的？","这么 đứng trước động từ."],["太危险了，哪有这么他开车的？","Người đứng trước 这么."]],"g":"nayou"},{"id":"h2","who":"Péngyou 朋友","q":"你家怎么这么黑？","ok":["停电了，屋子里漆黑漆黑的。"],"bad":[["停电了，屋子里很漆黑。","漆黑 đã có ý mức độ, không thêm 很."],["停电了，屋子里漆漆黑黑的。","Lặp lại theo kiểu ABAB: 漆黑漆黑."]],"g":"bingleng"},{"id":"h3","who":"Péngyou 朋友","q":"他什么也没说，是同意了吗？","ok":["不说话不一定意味着同意。"],"bad":[["不说话不一定意味同意。","Phải đủ 意味着."],["意味着不说话不一定同意。","Hành động A đứng trước 意味着."]],"g":"yiweizhe"},{"id":"h4","who":"Péngyou 朋友","q":"看这个展览的人多吗？","ok":["很多，已经接待了三万人次。"],"bad":[["很多，已经接待了三万次人。","Lượng từ kép là 人次."],["很多，已经接待了三万个人次。","人次 đã là lượng từ, không thêm 个."]],"g":"renci"},{"id":"h5","who":"Péngyou 朋友","q":"以后我们怎么联系？","ok":["咱们邮件联系吧。"],"bad":[["咱们联系邮件吧。","Danh từ chỉ cách thức đứng trước động từ."],["咱们邮件地联系吧。","Danh từ chỉ cách thức cụ thể không thêm 地."]],"g":"mingzhuang"}],"dien":[{"id":"d1","s":"一张嘴就骂人，_有你这么说话的？","o":["哪","什么","几","多"],"ok":0,"why":"哪有 + N + 这么V的？","g":"nayou"},{"id":"d2","s":"她一动不动地站得笔_。","o":["直","白","黑","冷"],"ok":0,"why":"笔直: thẳng tắp.","g":"bingleng"},{"id":"d3","s":"考试结束，这_最紧张的学习阶段过去了。","o":["意味着","挣扎着","回想着","责备着"],"ok":0,"why":"这意味着: điều này có nghĩa là.","g":"yiweizhe"},{"id":"d4","s":"这个机场每天起降五百架_。","o":["次","人","个","辆"],"ok":0,"why":"架次: lượt máy bay.","g":"renci"},{"id":"d5","s":"我们要科学_分析这里的气候条件。","o":["地","的","得","着"],"ok":0,"why":"Danh từ trừu tượng làm trạng ngữ thêm 地.","g":"mingzhuang"},{"id":"d6","s":"他拿出一半的钱做_事业。","o":["慈善","冰冷","强烈","深情"],"ok":0,"why":"慈善: từ thiện.","g":"tu"}],"dich":[{"id":"t1","vi":"Làm gì có ai nói năng như bạn?","p":["哪有","你","这么","说话的"],"nhieu":["说话吗","很"],"py":"Nǎ yǒu nǐ zhème shuōhuà de?","g":"nayou","boss":0},{"id":"t2","vi":"Con đường này thẳng tắp.","p":["这条","路","笔直笔直","的"],"nhieu":["很","笔笔直直"],"py":"Zhè tiáo lù bǐzhí bǐzhí de.","g":"bingleng","boss":0},{"id":"t3","vi":"Năm mới đến có nghĩa là chúng ta có khởi đầu mới.","p":["新年到来","，","意味着","我们","有了","新的开始"],"nhieu":["意味","以致"],"py":"Xīnnián dàolái, yìwèizhe wǒmen yǒule xīn de kāishǐ.","g":"yiweizhe","boss":0},{"id":"t4","vi":"Trường đại học này tuyển giáo sư với mức lương cao.","p":["这所大学","高薪","招聘","教授"],"nhieu":["高薪地","把"],"py":"Zhè suǒ dàxué gāoxīn zhāopìn jiàoshòu.","g":"mingzhuang","boss":1}]},
{"id":"fazhan-tc2-bai-10","mon":"fazhan-tc2","n":10,"zh":"谁在安排你的生活","vi":"Bài 10 · Ai đang sắp đặt cuộc sống của bạn?","lk":"../../fazhan-tc2/bai-10/","gr":{"zhuangyu":{"zh":"多项状语","vi":"Nhiều trạng ngữ","huy":"Xếp hàng ngay ngắn","ct":"Thứ tự thường gặp: thời gian → phạm vi → nơi chốn → cách thức (地) → động từ.","s":34},"dingyu":{"zh":"多项定语","vi":"Nhiều định ngữ","huy":"Gọi đúng tên vật","ct":"Thứ tự: sở thuộc → 这 / 那 → số lượng → cụm động từ → tính từ → danh từ chỉ loại → N.","s":35},"yankan":{"zh":"眼看（着）","vi":"Trơ mắt nhìn; sắp sửa","huy":"Nhìn mà tiếc","ct":"S + 眼看着 + sự việc: trơ mắt nhìn; 眼看就要……了: sắp … đến nơi.","s":63},"budeshi":{"zh":"……不Adj / V，Adj / V的是……","vi":"Không …, cái … là …","huy":"Nói trúng trọng tâm","ct":"A + 不 + Adj / V，Adj / V + 的是 + B: hai vế dùng cùng một từ.","s":64},"bude":{"zh":"V₁不得，V₂不得","vi":"… không được, … cũng không xong","huy":"Khó xử ghê","ct":"V₁ / Adj₁ + 不得，V₂ / Adj₂ + 不得: thế này không được, thế kia cũng không xong.","s":65},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":107}},"sap":[{"id":"s1","p":["今天上午","全班同学","都","在教室里","认真地","听课"],"py":"Jīntiān shàngwǔ quán bān tóngxué dōu zài jiàoshì li rènzhēn de tīngkè.","vi":"Sáng nay cả lớp đều chăm chú nghe giảng trong phòng học.","g":"zhuangyu"},{"id":"s2","p":["我妈妈","那个","新买的","黑色","皮包","丢了"],"py":"Wǒ māma nàge xīn mǎi de hēisè píbāo diū le.","vi":"Cái túi da màu đen mới mua của mẹ tôi mất rồi.","g":"dingyu"},{"id":"s3","p":["我","只能","眼看着","公共汽车","开走了"],"py":"Wǒ zhǐ néng yǎnkànzhe gōnggòng qìchē kāizǒu le.","vi":"Tôi đành trơ mắt nhìn chiếc xe buýt chạy mất.","g":"yankan"},{"id":"s4","p":["晚了","不可怕","，","可怕的是","不开始"],"py":"Wǎn le bù kěpà, kěpà de shì bù kāishǐ.","vi":"Muộn không đáng sợ, đáng sợ là không bắt đầu.","g":"budeshi"},{"id":"s5","p":["这个孩子","真是","打不得","，","骂不得"],"py":"Zhège háizi zhēn shì dǎ bude, mà bude.","vi":"Đứa bé này đúng là đánh không được, mắng cũng không xong.","g":"bude"},{"id":"s6","p":["他","偶尔","坐地铁","上班"],"py":"Tā ǒu'ěr zuò dìtiě shàngbān.","vi":"Anh ấy thỉnh thoảng đi tàu điện ngầm đi làm.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"昨天晚上他几点回家的？","ok":["昨天晚上他一个人很晚才回家。"],"bad":[["他很晚才昨天晚上一个人回家。","Trạng ngữ thời gian 昨天晚上 đứng trước."],["他一个人回家昨天晚上很晚才。","Trạng ngữ đứng trước động từ 回家."]],"g":"zhuangyu"},{"id":"h2","who":"Péngyou 朋友","q":"那是什么书？","ok":["那是一本很有意思的汉语书。"],"bad":[["那是一本汉语很有意思的书。","汉语 nói rõ loại sách, đứng sát 书."],["那是很有意思一本的汉语书。","Số lượng 一本 đứng trước, 的 theo sau 很有意思."]],"g":"dingyu"},{"id":"h3","who":"Péngyou 朋友","q":"你赶上公共汽车了吗？","ok":["没有，我只能眼看着它开走了。"],"bad":[["没有，我只能看眼着它开走了。","Từ đúng là 眼看着."],["没有，我只能它眼看着开走了。","眼看着 đứng trước sự việc đang diễn ra."]],"g":"yankan"},{"id":"h4","who":"Péngyou 朋友","q":"他迟到了，你生气了？","ok":["我不生气他迟到，生气的是他不道歉。"],"bad":[["我不生气他迟到，是生气的他不道歉。","Vế sau: V + 的是 + …."],["我不生气他迟到，高兴的是他不道歉。","Hai vế dùng cùng một từ: 生气."]],"g":"budeshi"},{"id":"h5","who":"Péngyou 朋友","q":"他发脾气的时候怎么样？","ok":["说不得，问不得，大家都不敢出声。"],"bad":[["不得说，不得问，大家都不敢出声。","不得 đứng sau động từ."],["说不得，问得，大家都不敢出声。","Cả hai vế đều là V不得."]],"g":"bude"}],"dien":[{"id":"d1","s":"孩子们在教室里安静_看书。","o":["地","的","得","了"],"ok":0,"why":"Trạng ngữ cách thức: Adj + 地 + V.","g":"zhuangyu"},{"id":"d2","s":"他有一个很聪明_女儿。","o":["的","地","得","了"],"ok":0,"why":"Định ngữ là cụm tính từ thêm 的.","g":"dingyu"},{"id":"d3","s":"眼看_要下雨了，咱们快走吧。","o":["就","才","却","还"],"ok":0,"why":"眼看就要……了: sắp … đến nơi.","g":"yankan"},{"id":"d4","s":"失败并不重要，重要_是如何面对失败。","o":["的","得","地","了"],"ok":0,"why":"……不Adj，Adj的是…….","g":"budeshi"},{"id":"d5","s":"碰上这样的事，真是哭不得，笑不_。","o":["得","的","要","能"],"ok":0,"why":"V₁不得，V₂不得.","g":"bude"},{"id":"d6","s":"路上堵车，_了不少时间。","o":["耽误","摆脱","维持","复制"],"ok":0,"why":"耽误: làm lỡ, làm mất (thời gian).","g":"tu"}],"dich":[{"id":"t1","vi":"Anh ấy ngày nào cũng chăm chú đọc sách ở thư viện.","p":["他","每天","都","在图书馆","认真地","看书"],"nhieu":["认真的","看书在"],"py":"Tā měi tiān dōu zài túshūguǎn rènzhēn de kàn shū.","g":"zhuangyu","boss":0},{"id":"t2","vi":"Đó là một chiếc áo len trắng rất đẹp.","p":["那是","一件","很漂亮的","白毛衣"],"nhieu":["很漂亮地","一个"],"py":"Nà shì yí jiàn hěn piàoliang de bái máoyī.","g":"dingyu","boss":0},{"id":"t3","vi":"Sắp tốt nghiệp đến nơi rồi, anh ấy vẫn chưa tìm được việc.","p":["眼看","就要毕业了","，","他","还没","找到工作"],"nhieu":["看眼","才"],"py":"Yǎnkàn jiù yào bìyè le, tā hái méi zhǎodào gōngzuò.","g":"yankan","boss":0},{"id":"t4","vi":"Thua không quan trọng, quan trọng là không bỏ cuộc.","p":["输","不重要","，","重要的是","不放弃"],"nhieu":["是重要的","重要得"],"py":"Shū bú zhòngyào, zhòngyào de shì bú fàngqì.","g":"budeshi","boss":1}]},
{"id":"fazhan-tc2-bai-11","mon":"fazhan-tc2","n":11,"zh":"代沟","vi":"Bài 11 · Khoảng cách thế hệ","lk":"../../fazhan-tc2/bai-11/","gr":{"wu":{"zh":"勿","vi":"Đừng, chớ (văn viết)","huy":"Đọc được biển báo","ct":"请 + 勿 + V: đừng, chớ; gặp trên biển báo. Khi nói dùng 别.","s":31},"zongyan":{"zh":"总而言之","vi":"Nói tóm lại","huy":"Chốt ý đỉnh cao","ct":"Ý 1、ý 2……，总而言之，+ câu tổng kết; nói gọn: 总之.","s":32},"vshu":{"zh":"V + 数量 + 是 + 数量","vi":"Được chút nào hay chút ấy","huy":"Góp gió thành bão","ct":"V + số lượng + 是 + số lượng: hai bên 是 giống nhau; ít cũng đáng làm.","s":56},"feiwei":{"zh":"非谓形容词（新式、共同……）","vi":"Tính từ không làm vị ngữ","huy":"Đứng đúng chỗ","ct":"新式, 高档, 共同… chỉ đứng trước danh từ; không thêm 很, 不; không làm vị ngữ.","s":81},"ren":{"zh":"人称代词泛指、虚指","vi":"Đại từ dùng chung chung","huy":"Ai cũng là bạn","ct":"你 = bất kỳ ai; 你……，我……: người này …, người kia ….","s":82},"tu":{"zh":"补充词语","vi":"Từ vựng bài này","huy":"Giỏi từ vựng","ct":"Ôn từ vựng và cấu trúc của bài.","s":96}},"sap":[{"id":"s1","p":["会议室","正在开会","，","请勿","打扰"],"py":"Huìyìshì zhèngzài kāihuì, qǐng wù dǎrǎo.","vi":"Phòng họp đang họp, xin đừng làm phiền.","g":"wu"},{"id":"s2","p":["房子不大","，","离公司","又远","，","总而言之","，","我不太满意"],"py":"Fángzi bú dà, lí gōngsī yòu yuǎn, zǒng'éryánzhī, wǒ bú tài mǎnyì.","vi":"Nhà nhỏ, lại xa công ty, nói chung là tôi không ưng lắm.","g":"zongyan"},{"id":"s3","p":["工资不高","也要存钱","，","存一块","是一块"],"py":"Gōngzī bù gāo yě yào cúnqián, cún yí kuài shì yí kuài.","vi":"Lương thấp cũng phải để dành, được đồng nào hay đồng ấy.","g":"vshu"},{"id":"s4","p":["我们","有","一个","共同的","爱好"],"py":"Wǒmen yǒu yí ge gòngtóng de àihào.","vi":"Chúng tôi có một sở thích chung.","g":"feiwei"},{"id":"s5","p":["大家","你一句","，","我一句","，","说得","很热闹"],"py":"Dàjiā nǐ yí jù, wǒ yí jù, shuō de hěn rènao.","vi":"Mọi người kẻ một câu người một câu, rất rôm rả.","g":"ren"},{"id":"s6","p":["他","不由得","笑了起来"],"py":"Tā bùyóude xiàole qǐlai.","vi":"Anh ấy không nhịn được bật cười.","g":"tu"}],"hoi":[{"id":"h1","who":"Péngyou 朋友","q":"门上写着什么？","ok":["正在休息，请勿打扰。"],"bad":[["正在休息，勿请打扰。","请 đứng trước 勿."],["正在休息，请打扰勿。","勿 đứng trước động từ."]],"g":"wu"},{"id":"h2","who":"Péngyou 朋友","q":"这套房子怎么样？","ok":["不大，离公司又远，总而言之，我不太满意。"],"bad":[["总而言之不大，离公司又远，我不太满意。","总而言之 đứng trước câu tổng kết."],["不大，离公司又远，总而言之，我非常满意。","Câu chốt phải khớp với các ý đã nêu."]],"g":"zongyan"},{"id":"h3","who":"Péngyou 朋友","q":"生词太多了，我记不住！","ok":["别着急，记住一个是一个。"],"bad":[["别着急，记住是一个一个。","Mẫu: V + số lượng + 是 + số lượng."],["别着急，记住一个是十个。","Hai bên 是 cùng một số lượng."]],"g":"vshu"},{"id":"h4","who":"Péngyou 朋友","q":"你们为什么是好朋友？","ok":["因为我们有共同的爱好。"],"bad":[["因为我们的爱好很共同。","共同 không làm vị ngữ, không thêm 很."],["因为我们有不共同的爱好。","共同 không phủ định bằng 不."]],"g":"feiwei"},{"id":"h5","who":"Péngyou 朋友","q":"怎么跟别人相处？","ok":["你关心别人，别人也会关心你。"],"bad":[["你关心别人，别人也会关心他。","Cùng một người thì hai vế đều dùng 你."],["你关心别人，也会别人关心你。","Chủ ngữ 别人 đứng trước 也会."]],"g":"ren"}],"dien":[{"id":"d1","s":"为了您和大家的健康，请_吸烟。","o":["勿","没","非","无"],"ok":0,"why":"请勿 + V: xin đừng ….","g":"wu"},{"id":"d2","s":"他聪明好学，勤奋努力，_，大家都喜欢他。","o":["总而言之","不像话","不由得","无可奈何"],"ok":0,"why":"总而言之 + câu tổng kết.","g":"zongyan"},{"id":"d3","s":"没时间学外语就挤时间学，学一句_一句。","o":["是","把","被","很"],"ok":0,"why":"V + số lượng + 是 + số lượng.","g":"vshu"},{"id":"d4","s":"这是_家具，我们刚买的。","o":["新式","很新式","不新式","太新式"],"ok":0,"why":"新式 không thêm 很, 不, 太.","g":"feiwei"},{"id":"d5","s":"他们谁也不说话，你望着我，我望着_。","o":["你","谁","咱们","自己"],"ok":0,"why":"你……我，我……你: người này … người kia.","g":"ren"},{"id":"d6","s":"两代人之间有_，要多谅解对方。","o":["代沟","袖子","喇叭","凳子"],"ok":0,"why":"代沟: khoảng cách thế hệ.","g":"tu"}],"dich":[{"id":"t1","vi":"Vì an toàn, xin đừng đến gần.","p":["为了安全","，","请勿","靠近"],"nhieu":["勿请","没"],"py":"Wèile ānquán, qǐng wù kàojìn.","g":"wu","boss":0},{"id":"t2","vi":"Tóm lại, sức khỏe là quan trọng nhất.","p":["总而言之","，","健康","最重要"],"nhieu":["甚至于","很最"],"py":"Zǒng'éryánzhī, jiànkāng zuì zhòngyào.","g":"zongyan","boss":0},{"id":"t3","vi":"Đừng sốt ruột, làm được câu nào hay câu ấy.","p":["别着急","，","做一题","是一题"],"nhieu":["有一题","的"],"py":"Bié zháojí, zuò yì tí shì yì tí.","g":"vshu","boss":0},{"id":"t4","vi":"Bạn không khoan dung người khác thì người khác cũng không khoan dung bạn.","p":["你","不宽容别人","，","别人","也就","不宽容你"],"nhieu":["才","不别宽容"],"py":"Nǐ bù kuānróng biéren, biéren yě jiù bù kuānróng nǐ.","g":"ren","boss":1}]}
]);
