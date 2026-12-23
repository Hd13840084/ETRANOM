/* v214 monsters region 1 (source names exact): 5 zones x (4 + miniboss)
   + region boss in zone 5 = 26. Sprites cropped from approved design sheet
   monsters-region-01-design-v209.webp; medallion/emoji replaced. */
const MONSTERS_R1=[
[['کلاغ خاکستر','پر خاکستر'],['سایه‌بان شعله‌مرده','خاکستر فانوس'],['گرگ خاکستری سوخته','پوست سوخته گرگ'],['ریشه‌خوار مرده','ریشه مرده'],['ریشه‌سالار خاکستر','قلب ریشه‌سالار']],
[['روباه خارپوش','خار روباه'],['کلاغ تیغ‌دار','پر تیغ‌دار'],['کرم ریشه‌خوار','لزج کرم ریشه'],['سوسک خارخون','پوسته خارخون'],['مادر بیشه‌خار','خار ملکه']],
[['سوسک سنگستر','پوسته سنگستر'],['مار خاکسترپوش','فلس خاکسترپوش'],['خرگوش خاکستری','پای خرگوش خاکستری'],['خفاش زغالین','بال زغالین'],['سنگ‌شکن اخگر','هسته اخگر']],
[['ماهی فلس‌خاکستری','فلس خاکستری'],['مارماهی ورداش','غده برق ورداش'],['خرچنگ گِل‌سنگ','چنگال گِل‌سنگ'],['پرنده نیزار','منقار نیزار'],['مارسالار ورداش','شاخ مارسالار']],
[['گرگ دشت‌گرد','پوست دشت‌گرد'],['شیر علفزار','یال علفزار'],['نگهبان شکسته','قطعه زره شکسته'],['عنکبوت رون‌خورده','تار رون‌خورده'],['شاخ‌دار دشت جنوبی','شاخ دشت جنوبی'],['نگهبان واپسین ریشه‌پوش','هسته نگهبان واپسین']]];
const monsterAtlasR1=loadPlate(new Image(),'assets/monsters-r1-v214.webp?v='+BUILD);
function monsterDef(r,zi,mi){if(r!==1||!MONSTERS_R1[zi-1]||!MONSTERS_R1[zi-1][mi])return null;
const d=MONSTERS_R1[zi-1][mi];
return{name:d[0],drop:d[1],rank:mi===5?'boss':mi===4?'miniboss':'normal',
rankName:mi===5?'باس منطقه':mi===4?'مینی‌باس':'معمولی',atlas:monsterAtlasR1,cell:(zi-1)*6+mi}}
function mobCount(zi){return zi===5?6:5}
function drawMonsterSprite(def,px,py,size){if(!def||!plateReady(def.atlas))return false;
const col=def.cell%6,row=Math.floor(def.cell/6);
x.save();x.fillStyle='rgba(0,0,0,.52)';x.beginPath();
x.ellipse(px,py+4,size*.34,size*.10,0,0,7);x.fill();
x.beginPath();x.ellipse(px,py-size*.42,size*.46,size*.52,0,0,7);x.clip();
x.imageSmoothingEnabled=true;
x.drawImage(def.atlas,col*200,row*200,200,200,px-size*.46,py-size*.94,size*.92,size*1.04);
x.restore();
x.strokeStyle=def.rank==='boss'?'#ffcf4d':def.rank==='miniboss'?'#c07aff':'rgba(255,90,90,.8)';
x.lineWidth=3.5;x.beginPath();x.ellipse(px,py-size*.42,size*.46,size*.52,0,0,7);x.stroke();
return true}
