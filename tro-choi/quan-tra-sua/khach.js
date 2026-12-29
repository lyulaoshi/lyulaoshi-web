// Khách của Quán trà sữa. ly = các ly khách gọi; mục nào không ghi là khách không nói tới (chọn gì cũng được), riêng them mặc định "khong".
// Lời khách cô duyệt 29/12/2026.
window.QTS={
TIENG:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],   // khách đã có giọng Gemini ở am/ (tools/giong_quan_tra.py)
NHOM:[['mon','Món',{nai:'奶茶',luc:'绿茶',hong:'红茶',chanh:'柠檬茶'}],['co','Cỡ ly',{vua:'中杯',lon:'大杯'}],['duong','Đường',{du:'全糖',nua:'半糖',it:'少糖',khong:'不要糖'}],['da','Đá / nóng',{it:'少冰',bo:'去冰',nong:'热的'}],['them','Thêm',{khong:'不加',tran:'珍珠',dua:'椰果'}]],
NHAN:{tai:'在这儿喝',mang:'带走'},
KHACH:[
{muc:1,toc:.75,loi:'你好，我要一杯珍珠奶茶，大杯的。',vi:'Chào bạn, cho mình một ly trà sữa trân châu, ly lớn.',ly:[{mon:'nai',co:'lon',them:'tran'}],ve:{toc:'bim',mau:'#3A2A2E',da:'#F8D9BF',ao:'#D24E86'}},
{muc:1,toc:.8,loi:'我要一杯绿茶，中杯，不要糖，要热的。',vi:'Cho tôi một ly trà xanh, ly vừa, không đường, uống nóng.',ly:[{mon:'luc',co:'vua',duong:'khong',da:'nong'}],ve:{toc:'ngan',mau:'#9A9CA8',da:'#F3CDA8',ao:'#5B6B7F',kinh:1}},
{muc:2,toc:.85,loi:'来一杯奶茶，大杯，半糖，去冰，带走。',vi:'Cho một ly trà sữa, ly lớn, nửa đường, không đá, mang đi.',ly:[{mon:'nai',co:'lon',duong:'nua',da:'bo'}],nhan:'mang',ve:{toc:'ngan',mau:'#2B2430',da:'#F6D3B6',ao:'#E7823A'}},
{muc:2,toc:.9,loi:'我要两杯奶茶，一杯加珍珠，一杯不加，都要少冰。',vi:'Cho tôi hai ly trà sữa, một ly thêm trân châu, một ly không, cả hai đều ít đá.',ly:[{mon:'nai',da:'it',them:'tran'},{mon:'nai',da:'it'}],ve:{toc:'dai',mau:'#5A3426',da:'#FBE0CC',ao:'#2E9E73'}},
{muc:3,toc:.95,loi:'给我一杯柠檬茶，大杯，少糖……啊，不对，还是中杯吧。在这儿喝。',vi:'Cho mình một ly trà chanh, ly lớn, ít đường… à không, thôi ly vừa đi. Uống tại đây.',ly:[{mon:'chanh',co:'vua',duong:'it'}],nhan:'tai',ve:{toc:'xoan',mau:'#B9772F',da:'#F6D3B6',ao:'#3B87D6'}},
{muc:3,toc:1,loi:'我朋友怕冷，她那杯要热的，全糖；我这杯去冰，不要糖。都是大杯奶茶，打包。',vi:'Bạn mình sợ lạnh, ly của bạn ấy uống nóng, đủ đường; ly của mình không đá, không đường. Đều là trà sữa ly lớn, gói mang đi.',ly:[{mon:'nai',co:'lon',duong:'du',da:'nong'},{mon:'nai',co:'lon',duong:'khong',da:'bo'}],nhan:'mang',ve:{toc:'buoi',mau:'#8A3F2B',da:'#FBE0CC',ao:'#7C6BD6'}},
{muc:1,toc:0.8,loi:"您好，一杯红茶，大杯，要热的。",vi:"Chào anh chị, một ly hồng trà, ly lớn, uống nóng.",ly:[{mon:'hong',co:'lon',da:'nong'}],ve:{toc:'dai',mau:'#5A3426',da:'#FBE0CC',ao:'#2E9E73'}},
{muc:1,toc:0.8,loi:"我想喝柠檬茶，中杯的，少冰，谢谢。",vi:"Tôi muốn uống trà chanh, ly vừa, ít đá, cảm ơn.",ly:[{mon:'chanh',co:'vua',da:'it'}],ve:{toc:'ngan',mau:'#9A9CA8',da:'#F3CDA8',ao:'#8A5A3C',kinh:1}},
{muc:1,toc:0.8,loi:"给我一杯绿茶，不要糖，在这儿喝。",vi:"Cho tôi một ly trà xanh, không đường, uống tại đây.",ly:[{mon:'luc',duong:'khong'}],nhan:'tai',ve:{toc:'xoan',mau:'#2B2430',da:'#E8B98F',ao:'#C99A14'}},
{muc:2,toc:0.88,loi:"来一杯大杯奶茶，加椰果，少糖，少冰。",vi:"Cho một ly trà sữa lớn, thêm thạch dừa, ít đường, ít đá.",ly:[{mon:'nai',co:'lon',them:'dua',duong:'it',da:'it'}],ve:{toc:'buoi',mau:'#2B2430',da:'#F8D9BF',ao:'#E0545F'}},
{muc:2,toc:0.88,loi:"我要一杯热奶茶，中杯，半糖，不加珍珠，带走。",vi:"Cho tôi một ly trà sữa nóng, ly vừa, nửa đường, không thêm trân châu, mang đi.",ly:[{mon:'nai',co:'vua',duong:'nua',da:'nong'}],nhan:'mang',ve:{toc:'ngan',mau:'#5A3426',da:'#F6D3B6',ao:'#16949E'}},
{muc:2,toc:0.88,loi:"两杯柠檬茶，都要大杯，一杯少糖，一杯不要糖。",vi:"Hai ly trà chanh, đều ly lớn, một ly ít đường, một ly không đường.",ly:[{mon:'chanh',co:'lon',duong:'it'},{mon:'chanh',co:'lon',duong:'khong'}],ve:{toc:'dai',mau:'#5A3426',da:'#FBE0CC',ao:'#2E9E73'}},
{muc:2,toc:0.88,loi:"一杯红茶，一杯绿茶，都是中杯，去冰，打包。",vi:"Một ly hồng trà, một ly trà xanh, đều ly vừa, không đá, gói mang đi.",ly:[{mon:'hong',co:'vua',da:'bo'},{mon:'luc',co:'vua',da:'bo'}],nhan:'mang',ve:{toc:'ngan',mau:'#9A9CA8',da:'#F3CDA8',ao:'#8A5A3C',kinh:1}},
{muc:3,toc:0.97,loi:"我要一杯珍珠奶茶，大杯，半糖。啊？珍珠没有了？那就换成椰果吧。",vi:"Cho tôi một ly trà sữa trân châu, ly lớn, nửa đường. Hả? Hết trân châu rồi à? Vậy đổi sang thạch dừa nhé.",ly:[{mon:'nai',co:'lon',duong:'nua',them:'dua'}],ve:{toc:'xoan',mau:'#2B2430',da:'#E8B98F',ao:'#C99A14'}},
{muc:3,toc:0.97,loi:"来一杯红茶，中杯，要热的。我最近在减肥，糖就不要了，打包。",vi:"Cho một ly hồng trà, ly vừa, uống nóng. Dạo này tôi đang giảm cân, đường thì thôi nhé, gói mang đi.",ly:[{mon:'hong',co:'vua',da:'nong',duong:'khong'}],nhan:'mang',ve:{toc:'buoi',mau:'#2B2430',da:'#F8D9BF',ao:'#E0545F'}},
{muc:3,toc:0.97,loi:"我要大杯绿茶，去冰；我女儿要中杯奶茶，不能太甜，半糖吧，她那杯要热的。在这儿喝。",vi:"Tôi lấy trà xanh ly lớn, không đá; con gái tôi lấy trà sữa ly vừa, không được ngọt quá, nửa đường nhé, ly của cháu uống nóng. Uống tại đây.",ly:[{mon:'luc',co:'lon',da:'bo'},{mon:'nai',co:'vua',duong:'nua',da:'nong'}],nhan:'tai',ve:{toc:'ngan',mau:'#5A3426',da:'#F6D3B6',ao:'#16949E'}}
]};
