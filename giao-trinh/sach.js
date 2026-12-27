// 课本盒 · Giá sách giáo trình — dữ liệu SOẠN TAY (sửa trực tiếp file này).
// Bài nào đã có trên web do tools/build_site.py tự dò các thư mục courses/<môn>/bai-N/ và ghi vào bai-co.js khi ghép;
// từ mới lấy từ ../tu-vung/bai-data.js, điểm ngữ pháp từ ../ngu-phap/bai-data.js — không cần khai ở đây.
//   id    : thư mục môn trong courses/        c    : màu (""=đỏ san hô, c-sky, c-mint, c-lav, c-peach, c-rose, c-indigo, c-teal, c-gold; còn dự phòng c-brown, c-olive, c-wine, c-plum — SÁCH MỚI PHẢI DÙNG MÀU CHƯA AI DÙNG, cô dặn 09/12/2026; hết thì thêm màu ở index.html + lyulaoshi-home.html + luyen-doc/index.html)
//   seal  : chữ trên dấu triện ở gáy          dim  : [độ dày, chiều cao] gáy sách (px)
//   spine : tên in dọc trên gáy ("|" = xuống cột)
//   pin   : tên ngắn ở ô ghim trên menu app (tối đa 4 chữ Hán hoặc 8 chữ cái; chung/ghim.js)
//   total : bài cuối cùng dạy trên lớp (null = chưa rõ → mục lục vẽ tới bài cuối đã có rồi thêm dòng "……")
//   from  : bài đầu tiên dạy trên lớp (mặc định 1) — vd. 301 học Bài 11–20
//   on    : bài ôn tập [{sau: ôn sau bài số, tu: từ bài số, id: tên thư mục khi lên web (courses/<môn>/<id>/), zh, vi}]
//           chưa có thư mục thì dòng ôn tập trong mục lục mở 词汇盒 ôn gộp từ vựng các bài đó
//   t     : tên bài {số: [tên Trung, nghĩa Việt]} — bài đã có mà chưa khai tên thì mục lục chỉ ghi 第N课
window.GT_SACH=[
 {id:"tttc",c:"",seal:"综",dim:[80,252],spine:"预科汉语|强化教程",zh:"预科汉语强化教程 综合课本",vi:"Giáo trình Tiếng Trung tăng cường giáo trình tổng hợp 1",short:"TTTC",pin:"TTTC",total:12,
  on:[{sau:4,tu:1,id:"on-tap-1",zh:"复习（一）",vi:"Ôn tập Bài 1–4"},{sau:8,tu:5,id:"on-tap-2",zh:"复习（二）",vi:"Ôn tập Bài 5–8"},{sau:12,tu:9,id:"on-tap-3",zh:"复习（三）",vi:"Ôn tập Bài 9–12"}],
  t:{1:["你好","Chào hỏi, hỏi tên, quốc tịch"],2:["这是你的手机吗","Đây là điện thoại của bạn à?"],3:["你家有几口人","Nhà bạn có mấy người?"],4:["电影开始了吗","Phim đã bắt đầu chưa?"],5:["办公楼在哪儿","Tòa nhà văn phòng ở đâu?"],6:["苹果多少钱一斤","Táo bao nhiêu tiền một cân?"],7:["你喜欢什么运动","Bạn thích môn thể thao nào?"]}},
 {id:"ledu",c:"c-sky",en:"LEDU",seal:"乐",dim:[62,214],spine:"乐读 1",zh:"乐读 1",vi:"Giáo trình môn đọc hiểu tiếng Trung 1",short:"乐读",pin:"乐读",total:10,
  t:{1:["横、竖、撇、捺、点、提","Các nét cơ bản"],2:["一二三，三二一，一二三四五六七","Chữ số"],3:["象形字","Chữ tượng hình"],4:["木上末，木下本","Chữ chỉ sự · từ về thời gian"],5:["二人土上坐，一月日边明","Chữ hội ý"],6:["江河湖海都是水，吃喝哈哈全用嘴","Chữ hình thanh"],7:["秀才认字读半边","Chữ hình thanh 2"],8:["“中国很行”","Chữ cận hình · đồng âm · đa âm"],9:["见树木，也要见森林","Chữ Hán và từ · họ từ"]}},
 {id:"yuedu",c:"c-mint",seal:"阅",dim:[72,246],spine:"汉语阅读教程",zh:"汉语阅读教程",vi:"Giáo trình Đọc hiểu Hán ngữ Tập 1",short:"阅读教程",pin:"阅读",from:16,total:25,   // học phần dạy Bài 16–25
  on:[{sau:25,tu:16,id:"on-tap-1",zh:"总复习",vi:"Ôn tập"}],
  t:{}},   // mục lục chỉ ghi 第N课 (cô bỏ tên tiếng Việt 29/09/2026)
 {id:"boya",c:"c-lav",seal:"博",dim:[68,226],spine:"博雅汉语",zh:"博雅汉语",vi:"Giáo trình BOYA sơ cấp 1",short:"博雅",pin:"博雅",total:10,   // sách 30 bài, học phần dạy 10 bài đầu
  t:{1:["你好","Chào hỏi · hỏi tên"],2:["你是哪国人","Bạn là người nước nào?"],3:["那是你的书吗","Kia là sách của bạn à?"],4:["图书馆在哪儿","Thư viện ở đâu?"],5:["在北京大学的东边","Ở phía đông của Đại học Bắc Kinh"],
     6:["现在几点","Bây giờ mấy giờ?"],7:["明天你有课吗","Ngày mai có lớp không?"],8:["你的电话号码是多少","Số điện thoại là bao nhiêu?"],9:["多少钱一瓶","Bao nhiêu tiền một chai?"],10:["你家有几口人","Gia đình bạn có mấy người?"]}},
 {id:"fazhan-sc2",c:"c-rose",seal:"发",dim:[70,238],spine:"发展汉语|初级综合 II",zh:"发展汉语初级综合 II",vi:"Phát triển Hán ngữ Sơ cấp 2",short:"发展汉语",pin:"初级 II",total:null,
  on:[{sau:7,tu:1,id:"on-tap-1",zh:"复习（一）",vi:"Ôn tập Bài 1–7"}],
  t:{1:["入乡随俗","Nhập gia tùy tục"],2:["儿子要回家","Con trai sắp về nhà"],3:["卖辣椒的女孩儿","Cô bé bán ớt"],4:["我和中国有个约会","Tôi có hẹn với Trung Quốc"],5:["为什么我一个人站着吃","Sao một mình tôi phải đứng ăn?"],6:["我这里一切都好","Ở chỗ con mọi thứ đều tốt"],7:["我要去埃及","Tôi muốn đến Ai Cập"],8:["旧梦","Giấc mơ xưa"],9:["爱的教育","Giáo dục bằng tình yêu"],10:["快乐，其实很简单","Niềm vui thật ra rất đơn giản"],11:["书本里的蚂蚁","Chú kiến trong sách"],12:["是“枕头”，不是“针头”","Là “cái gối”, không phải “kim tiêm”"],13:["中国来信改变了我的生活","Bức thư từ Trung Quốc đổi đời tôi"],14:["第一次打的","Lần đầu đi taxi"],15:["飞回来的信鸽","Chú bồ câu đưa thư bay về"],16:["把表拨快三分钟","Vặn đồng hồ nhanh ba phút"],17:["约会","Cuộc hẹn"],18:["听电影","Nghe phim"],19:["笔友","Bạn qua thư"],20:["第一人格","Nhân cách hàng đầu"],21:["愚公移山","Ngu Công dời núi"],22:["卡","Thẻ"],23:["我的低碳生活","Cuộc sống ít các-bon của tôi"],24:["父子长城","Cha con và Vạn Lý Trường Thành"],25:["搭车去柏林","Đi nhờ xe đến Berlin"]}},
 {id:"fazhan-tc1",c:"c-indigo",seal:"中",dim:[72,242],spine:"发展汉语|中级综合 I",zh:"发展汉语中级综合 I",vi:"Phát triển Hán ngữ Trung cấp 1",short:"发展汉语中级",pin:"中级 I",total:15,
  t:{1:["北京的四季","Bốn mùa Bắc Kinh"],2:["租房只要一个条件","Thuê nhà chỉ cần một điều kiện"],3:["我和父亲的“战争”","“Cuộc chiến” giữa tôi và bố"],4:["最认真的快递员","Nhân viên giao hàng tận tâm nhất"],5:["最好的教育","Nền giáo dục tốt nhất"],6:["电梯里的1分27秒","1 phút 27 giây trong thang máy"],7:["我在中国学“大方”","Tôi học cách “hào phóng” ở Trung Quốc"],8:["天使之笔","Ngòi bút thiên thần"],9:["生物钟","Đồng hồ sinh học"],10:["给咖啡加点儿盐","Cho thêm chút muối vào cà phê"],11:["“SOHO一族”的快乐与烦恼","Niềm vui và nỗi phiền của “hội SOHO”"],12:["让拇指说话","Để ngón cái lên tiếng"],13:["人生最重要的三件事","Ba việc quan trọng nhất đời người"],14:["梦里有你","Trong mơ có bạn"],15:["绿色屋顶","Mái nhà xanh"]}},
 {id:"fazhan-tc2",c:"c-olive",seal:"中",dim:[72,242],spine:"发展汉语|中级综合 II",zh:"发展汉语中级综合 II",vi:"Phát triển Hán ngữ Trung cấp 2",short:"发展汉语中级",pin:"中级 II",total:null,
  t:{1:["故事二则","Hai câu chuyện"],2:["测试你的生存技巧","Kiểm tra kỹ năng sinh tồn"],3:["乖乖回家之路","Đường về nhà của Quai Quai"],4:["桑兰的微笑","Nụ cười của Tang Lan"],5:["再平凡也可以活成一座丰碑","Dù bình dị cũng có thể sống thành một tượng đài"],6:["从“鸡毛换糖”到“世界超市”","Từ “lông gà đổi đường” đến “siêu thị thế giới”"],7:["彩票","Xổ số"],8:["燕子买房记","Chuyện mua nhà của Yến Tử"],9:["李连杰和他的“壹基金”","Lý Liên Kiệt và “Quỹ Nhất”"],10:["谁在安排你的生活","Ai đang sắp đặt cuộc sống của bạn?"],11:["代沟","Khoảng cách thế hệ"],12:["错觉","Ảo giác"],13:["你是家养的还是野生的","Bạn được nuôi trong nhà hay sống hoang dã?"],14:["公说公有理，婆说婆有理","Ông nói ông có lý, bà nói bà có lý"],15:["俺爹俺娘","Bố tôi, mẹ tôi"]}},
 {id:"fazhan-tk1",c:"c-teal",seal:"口",dim:[72,236],spine:"发展汉语|中级口语 I",zh:"发展汉语中级口语 I",vi:"Phát triển Hán ngữ Khẩu ngữ Trung cấp 1",short:"发展汉语口语",pin:"口语 I",total:null,
  t:{1:["第一天","Ngày đầu tiên"],2:["入乡随俗","Nhập gia tuỳ tục"],3:["家乡","Quê hương"],4:["去还是留","Đi hay ở"],5:["工作狂","Nghiện việc"],6:["学校社团","Câu lạc bộ ở trường"],7:["请客","Mời khách"],8:["退货","Trả hàng"],9:["租房","Thuê nhà"],10:["信与不信","Tin hay không tin"],11:["学习与考试","Học và thi"],12:["勤工俭学","Vừa học vừa làm"],13:["旅游","Du lịch"],14:["看什么书","Đọc sách gì"],15:["最难忘的","Điều khó quên nhất"]}},
 {id:"301",c:"c-peach",seal:"会",dim:[76,256],spine:"汉语会话301句",zh:"汉语会话301句",vi:"Giáo trình 301 câu đàm thoại tiếng Hoa",short:"301 câu",pin:"301 câu",from:11,total:20,   // học phần dạy Bài 11–20 + 2 bài ôn (như sách: 复习 sau mỗi 5 bài)
  on:[{sau:15,tu:11,id:"on-tap-3",zh:"复习（三）",vi:"Ôn tập Bài 11–15"},{sau:20,tu:16,id:"on-tap-4",zh:"复习（四）",vi:"Ôn tập Bài 16–20"}],
  // tên bài theo sách (mục lục chỉ dùng Bài 11–20; bài chưa lên web hiện mờ) — cần cô đối chiếu với sách
  t:{1:["你好"],2:["你身体好吗"],3:["你工作忙吗"],4:["您贵姓"],5:["我介绍一下儿"],6:["你的生日是几月几号"],7:["你家有几口人"],8:["现在几点"],9:["你住在哪儿"],10:["邮局在哪儿"],
     11:["我要买橘子","Tôi muốn mua quýt"],12:["我想买毛衣","Tôi muốn mua áo len"],13:["要换车","Phải đổi xe"],14:["我要去换钱","Tôi phải đi đổi tiền"],
     15:["我要打国际电话","Tôi muốn gọi điện thoại ra nước ngoài"],16:["你看过京剧吗","Bạn đã từng xem Kinh kịch chưa?"],17:["去动物园","Đi sở thú"],18:["路上辛苦了","Đi đường vất vả không?"],19:["欢迎你","Xin chào mừng ông!"],20:["为我们的友谊干杯","Hãy cạn ly vì tình hữu nghị của chúng ta"],21:["请你参加"],22:["我不能去"],23:["对不起"],24:["真遗憾，我没见到他"],25:["这张画儿真美"],
     26:["祝贺你"],27:["你别抽烟了"],28:["今天比昨天冷"],29:["我也喜欢游泳"],30:["请你慢点儿说"],31:["那儿的风景美极了"],32:["买到票了没有"],33:["我们预订了两个房间"],34:["我头疼"],35:["你好点儿了吗"],
     36:["我要回国了"],37:["真舍不得你们走"],38:["这是托运单"],39:["不能送你去机场了"],40:["祝你一路平安"]}},
 {id:"hanyu-jiaocheng",c:"c-gold",seal:"汉",dim:[74,248],spine:"汉语教程|第一册（上）",zh:"汉语教程 第一册（上）",vi:"Giáo trình Hán ngữ Quyển 1",short:"汉语教程",pin:"汉语教程",total:15,
  t:{1:["你好","Xin chào"],2:["汉语不太难","Tiếng Hán không khó lắm"],3:["明天见","Mai gặp nhé"],4:["你去哪儿","Bạn đi đâu?"],5:["这是王老师","Đây là thầy Vương"],6:["我学习汉语","Tôi học tiếng Hán"],7:["你吃什么","Bạn ăn gì?"],8:["苹果一斤多少钱","Táo bao nhiêu tiền một cân?"],9:["我换人民币","Tôi đổi Nhân dân tệ"],10:["他住哪儿","Anh ấy sống ở đâu?"],11:["我们都是留学生","Chúng tôi đều là lưu học sinh"],12:["你在哪儿学习汉语","Bạn học tiếng Hán ở đâu?"],13:["这是不是中药","Đây có phải thuốc bắc không?"],14:["你的车是新的还是旧的","Xe của bạn mới hay cũ?"],15:["你家有几口人","Nhà bạn có mấy người?"]}}
];
