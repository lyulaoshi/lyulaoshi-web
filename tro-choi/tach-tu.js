// Tách một dòng từ vựng dán vào, CHỈ LẤY chữ Hán · pinyin · nghĩa (29/11/2026, cô: "chỉ dùng chữ hán pinyin nghĩa").
// Dùng chung cho mọi ô dán từ: Bộ từ của cô (tu-lop.js, góc giáo viên), Giao bài "Tự nhập", Nghiêng đầu.
// Mọi thứ khác bị bỏ: số thứ tự (1. · 1、 · (1) · ① · cột STT), dòng tiêu đề bảng, từ loại (名 · danh từ · n.), cấp HSK, cột chữ Hán thêm, cột thừa phía sau.
// Các cột ngăn bằng | hoặc tab thì đảo thứ tự vẫn nhận ra; viết liền một dòng thì theo thứ tự "chữ pinyin nghĩa".
// TACH_TU(dòng) → [] (bỏ qua) | [chữ] | [chữ, pinyin] | [chữ, pinyin hoặc '', nghĩa]
(function(){
  const SO=/^(?:[（(]?\s*\d{1,3}\s*[)）]?\s*[.．、:：]?|[①-⑳⑴-⒛]|stt|no\.|序号|编号)$/i;
  const DAU=/^(?:[（(]\s*\d{1,3}\s*[)）]|\d{1,3}\s*[.．、)）:：](?!\d)|[①-⑳⑴-⒛]|[•·▪◦])\s*/;
  const boSo=s=>s.replace(DAU,'').replace(/^\d{1,3}\s+(?=[㐀-鿿])/,'');
  const HAN=/[㐀-鿿]/;
  const TIEUDE=/^(pinyin|phiên âm|拼音)$/i;
  const TEN_COT=/^(汉字|生词|词语|单词|拼音|意思|词性|释义|翻译|pinyin|phiên âm|nghĩa|chữ hán|từ|từ vựng|từ mới|từ loại)$/i;
  // từ loại, cấp độ: không phải nghĩa
  const LOAI='danh từ|động từ|tính từ|phó từ|đại từ|lượng từ|giới từ|liên từ|trợ từ|số từ|thán từ|cụm từ|tượng thanh|名词|动词|形容词|副词|代词|数词|量词|介词|连词|助词|叹词|短语|拟声词|离合词|名|动|形|副|代|数|量|介|连|助|叹|adj|adv|pron|num|prep|conj|part|interj|aux|mw|vo|đt|dt|tt|pt|n|v|m';
  const MOT='(?:'+LOAI+')\\.?';
  const NHOM='[（(【\\[〈<]?\\s*'+MOT+'(?:\\s*[,，、/&]\\s*'+MOT+')*\\s*[)）】\\]〉>]?';
  const LA_LOAI=new RegExp('^(?:'+NHOM+'|hsk\\s*\\d(?:\\s*[-–]\\s*\\d)?|[一二三四五六七八九]级|cấp\\s*\\d)$','i');
  // từ loại đứng đầu phần nghĩa khi viết liền: phải có ngoặc hoặc dấu chấm, để không cắt nhầm chữ đầu của nghĩa
  const DAU_LOAI=new RegExp('^(?:[（(【\\[〈<]\\s*'+MOT+'(?:\\s*[,，、/&]\\s*'+MOT+')*\\s*[)）】\\]〉>]|(?:adj|adv|pron|num|prep|conj|aux|mw|đt|dt|tt|n|v)\\.(?=\\s|$))\\s*','i');
  /* ---------- pinyin ---------- */
  const THANH={ā:'a',á:'a',ǎ:'a',à:'a',ē:'e',é:'e',ě:'e',è:'e',ī:'i',í:'i',ǐ:'i',ì:'i',ō:'o',ó:'o',ǒ:'o',ò:'o',ū:'u',ú:'u',ǔ:'u',ù:'u',ǖ:'v',ǘ:'v',ǚ:'v',ǜ:'v',ü:'v',ń:'n',ň:'n',ǹ:'n','ḿ':'m',ɡ:'g',ɑ:'a'};
  const RIENG=/[āēīōūǖǎěǐǒǔǚǘǜ]/i;   // dấu chỉ pinyin mới có, tiếng Việt không
  const AM=/^(?:(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|er|in|un|vn|ia|ie|iu|ua|uo|ui|ue|ve|a|o|e|i|u|v)|r|n|ng|m)$/;
  // số âm tiết của một đoạn nếu toàn bộ là pinyin, không phải thì 0
  function dem(s){
    let g=String(s).normalize('NFC');
    if(/[āáǎàēéěèīíǐìōóǒòūúǔù]/i.test(g))g=g.replace(/(^|\s)[A-Z]{1,3}(?=\s|$)/g,'$1');   // chữ cái trong từ như "sān D dǎyìn", "kǎlā OK"
    const t=g.toLowerCase().replace(/[()（）\[\]【】\/.,，。?？!！…'’\-–·1-5]+/g,' ').replace(/[^\s]/g,c=>THANH[c]||c).trim();
    if(!t)return 0;let tong=0;
    for(const w of t.split(/\s+/)){if(!/^[a-z]+$/.test(w))return 0;
      const d=[0];for(let i=1;i<=w.length;i++){d[i]=Infinity;for(let j=Math.max(0,i-6);j<i;j++)if(d[j]+1<d[i]&&AM.test(w.slice(j,i)))d[i]=d[j]+1}
      if(d[w.length]===Infinity)return 0;tong+=d[w.length]}
    return tong}
  const gon=s=>String(s||'').replace(/^[\s\-–—:：=,，;；.。/\]】)）〉>]+/,'').replace(/[\s\-–—:：=,，;；/(（\[【]+$/,'').trim();
  const kq=(z,p,vi)=>vi?[z,p||'',vi]:p?[z,p]:[z];
  /* viết liền một dòng: "老师 lǎoshī thầy giáo", "老师（lǎoshī）: thầy giáo" */
  const CHU=/^(?:[A-Za-z0-9]{1,3}(?=[㐀-鿿]))?[㐀-鿿](?:[㐀-鿿·…]|[A-Za-z0-9]{1,3}(?=[㐀-鿿])|[A-Z]{1,3}(?![^\s\-–—:：(（\[【]))*/;
  function lien(s){
    const m=CHU.exec(s);if(!m)return null;const z=m[0];let con=s.slice(z.length).replace(/^[\s\-–—:：=,，;；/]+/,'');
    if(!con)return{z,p:'',vi:''};
    con=con.replace(DAU_LOAI,'');
    if(HAN.test(con[0]||''))return null;   // còn chữ Hán khác ngay sau: không đoán
    const can=[...z].filter(c=>HAN.test(c)).length;let p='';
    const ng=/^[（(\[【/]\s*([^)）\]】/]+)[)）\]】/]/.exec(con);
    if(ng&&dem(ng[1])){p=ng[1].trim();con=con.slice(ng[0].length)}
    else{const tu=con.split(/(\s+)/);let n=0,i=0;
      for(;i<tu.length&&n<can;i+=2){const w=tu[i].replace(/^[（(\[【/]+|[:：,，;；\-–)）\]】/]+$/g,''),k=dem(w);if(!k||n+k>can+1)break;n+=k;p+=(p?' ':'')+w;if(/[:：,，;；\-–)）\]】/]$/.test(tu[i])){i+=2;break}}
      if(p){con=tu.slice(i).join('');const hai=/^\s*\/\s*(\S+)\s*/.exec(con);if(hai&&dem(hai[1])){p+=' / '+hai[1];con=con.slice(hai[0].length)}}}   // hai cách đọc: shuí / shéi
    return{z,p,vi:gon(gon(con).replace(DAU_LOAI,''))}}
  window.TACH_TU=function(dong){
    const s=boSo(String(dong==null?'':dong).normalize('NFC').replace(/ /g,' ').trim());
    let c=s.split(/\s*[|\t｜]\s*/).map(x=>x.trim());const coCotSo=/^(stt|no\.|序号|编号)$/i.test(c[0]||'');
    while(c.length&&(c[0]===''||SO.test(c[0])))c.shift();
    if(!c.length||(coCotSo&&c.every(x=>!x||TEN_COT.test(x)))||(c.some(x=>TIEUDE.test(x))&&!c.some(x=>/[āēīōūǎěǐǒǔáéíóúàèìòù]/i.test(x)&&!TIEUDE.test(x)&&dem(x))))return[];   // dòng tiêu đề bảng (từ 拼音 pīnyīn thì vẫn giữ)
    c[0]=boSo(c[0]);
    const iz=c.findIndex(x=>HAN.test(x)&&!(/^[（(【\[〈<]/.test(x)&&LA_LOAI.test(x)));   // 名, 动, 数… đứng đầu vẫn là từ cần học
    if(iz<0)return /\p{L}/u.test(c[0])?kq(c[0],c[1],c[2]):[];   // từ không có chữ Hán (vd. 5G): giữ đúng ba cột đầu
    let z=boSo(c[iz]),p='',vi='';
    const l=lien(z);if(l){z=l.z;p=l.p;vi=l.vi}
    const khac=c.filter((x,i)=>i!==iz&&x&&!SO.test(x)&&!(HAN.test(x)&&!/[A-Za-zÀ-ỹ]/.test(x)));
    const con=khac.filter(x=>!LA_LOAI.test(x));
    /* chọn cột pinyin: có dấu riêng của pinyin → có dấu và đủ số âm tiết → hai cách đọc → cột ngay sau chữ → đủ số âm tiết */
    if(!p){const ung=con.filter(x=>dem(x)),can=[...z].filter(x=>HAN.test(x)).length,dau=x=>/[áéíóúàèìòù]/i.test(x);
      /* kho HSK biết cách đọc của từ này thì lấy đúng cột đó */
      const H=window.HSK_FULL||window.HSK||{},phang=x=>String(x).normalize('NFC').toLowerCase().replace(/[\s'’·]+/g,'');let biet='';
      for(const l in H){const f=(H[l]||[]).find(v=>v[0]===z);if(f&&f[1]){biet=phang(f[1]);break}}
      const chon=(biet&&con.find(x=>phang(x)===biet))||ung.find(x=>RIENG.test(x))||ung.find(x=>dau(x)&&dem(x)===can)||ung.find(x=>dau(x)&&x.includes('/'))||(con.length&&dem(con[0])?con[0]:ung.find(x=>dem(x)===can)||ung.find(dau));
      if(chon){p=chon;con.splice(con.indexOf(chon),1)}}
    if(!vi&&con.length)vi=con[0].replace(DAU_LOAI,'').trim()||con[0];
    if(!vi&&/词$/.test(z))vi=khac.find(x=>/ từ$/i.test(x))||'';   // 名词 = "danh từ": đúng là nghĩa
    return kq(z,p,vi);
  };
})();
