/* v223 بیرون شهر غنی: replaces the flat v217 skeleton entirely.
   Every visible thing is its own entity with depth, contact shadow and
   collision where it should block; only the camera chunk is drawn. */
const OUT_PAL=[
{g:'#3d6b3f',a:'#2f5734',b:'#57854c',road:'#9a7d55',tree:'#1f4d2c',acc:'#7fd4e8'},
{g:'#47784a',a:'#38603d',b:'#6b9a58',road:'#a8895e',tree:'#e88bb0',acc:'#9fe8ff'},
{g:'#6d6a58',a:'#57543f',b:'#8a8568',road:'#8d7a5c',tree:'#3d5a45',acc:'#c8d8e8'},
{g:'#5c5c62',a:'#484850',b:'#74747c',road:'#7d7468',tree:'#3a3f3a',acc:'#ffb35c'},
{g:'#7d8a45',a:'#68743a',b:'#9aa858',road:'#b08d5a',tree:'#4d6d35',acc:'#f2d06b'},
{g:'#c2a878',a:'#a8905e',b:'#dcc492',road:'#b89a68',tree:'#3d7a5a',acc:'#4db8d8'},
{g:'#4d7d55',a:'#3d6645',b:'#679a68',road:'#9a7d55',tree:'#2e5d3a',acc:'#5cc8e8'},
{g:'#456b42',a:'#375737',b:'#5d8552',road:'#8a7552',tree:'#234d30',acc:'#ffd75e'},
{g:'#4a3d6d',a:'#3a3057',b:'#5d4d85',road:'#7a6a9a',tree:'#7a4de8',acc:'#6be8ff'},
{g:'#6d5d3d',a:'#594b30',b:'#8a7550',road:'#b09a68',tree:'#4d5d35',acc:'#ffd75e'}];
const outHash=(a,b)=>hash(a*127+11,b*131+7);
function outDistrictAt(px,py){const col=clamp(Math.floor(px/(OUT_W/5)),0,4),
row=clamp(Math.floor(py/(OUT_H/2)),0,1);return row*5+col+1}
function outEllipse(px,py,rx,ry,fill){x.fillStyle=fill;x.beginPath();
x.ellipse(px,py,rx,ry,0,0,7);x.fill()}
function outShadow(px,py,rx){outEllipse(px,py,rx,rx*.3,'rgba(0,0,0,.38)')}
function outPoly(pts,fill){x.fillStyle=fill;x.beginPath();
pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()}
function outLine(pts,w,style){x.strokeStyle=style;x.lineWidth=w;x.lineCap='round';
x.lineJoin='round';x.beginPath();
pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}
/* water shapes per district, in district-local coordinates */
function outWater(d){const r=districtRect(d);
if(d===1)return[{t:'e',x:r.x+760,y:r.y+1500,rx:620,ry:760}];
if(d===2)return[{t:'e',x:r.x+2900,y:r.y+1700,rx:560,ry:520}];
if(d===6)return[{t:'r',x:r.x+2500,y:r.y+6500,w:r.w-2500,h:3500}];
if(d===7)return[{t:'p',pts:[[r.x+500,r.y],[r.x+1100,r.y+2600],[r.x+700,r.y+5200],
[r.x+1400,r.y+7800],[r.x+1000,r.y+r.h]],w:300}];
if(d===9)return[{t:'e',x:r.x+3300,y:r.y+7600,rx:520,ry:420}];
return[]}
function outInWater(px,py){const d=outDistrictAt(px,py);
for(const w of outWater(d)){
if(w.t==='e'&&((px-w.x)/w.rx)**2+((py-w.y)/w.ry)**2<1)return true;
if(w.t==='r'&&px>w.x&&py>w.y)return true;
if(w.t==='p'){for(let i=0;i<w.pts.length-1;i++){
const[a,b]=[w.pts[i],w.pts[i+1]],ex=b[0]-a[0],ey=b[1]-a[1];
let t=((px-a[0])*ex+(py-a[1])*ey)/(ex*ex+ey*ey);t=clamp(t,0,1);
if(dist(px,py,a[0]+ex*t,a[1]+ey*t)<w.w/2)return true}}}
return false}
function outOnBridge(px,py){const r=districtRect(7);
return Math.abs(py-(r.y+4000))<110&&px>r.x+200&&px<r.x+1900||
Math.abs(py-(r.y+7000))<110&&px>r.x+500&&px<r.x+2200}
function drawGround(vx0,vy0,vx1,vy1){
for(let d=1;d<=10;d++){const r=districtRect(d),pal=OUT_PAL[d-1];
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
x.fillStyle=pal.g;x.fillRect(Math.max(r.x,vx0),Math.max(r.y,vy0),
Math.min(r.x+r.w,vx1)-Math.max(r.x,vx0),
Math.min(r.y+r.h,vy1)-Math.max(r.y,vy0))}
/* textured ground: patches, grass, flowers, pebbles, district detail */
const cell=110;
for(let gx=Math.floor(vx0/cell);gx*cell<vx1;gx++)
for(let gy=Math.floor(vy0/cell);gy*cell<vy1;gy++){
const px=gx*cell,py=gy*cell,d=outDistrictAt(px,py),pal=OUT_PAL[d-1],
h=outHash(gx,gy),h2=outHash(gy,gx+40);
if(h<.55)outEllipse(px+h2*90,py+h*90,46+h*52,20+h*24,h<.28?pal.a:pal.b);
if(outInWater(px+55,py+55))continue;
if(h>.35){x.strokeStyle=pal.b;x.lineWidth=2;
for(let i=0;i<4;i++){const bx=px+14+outHash(gx+i,gy)*82,
by=py+20+outHash(gy+i,gx)*76;
x.beginPath();x.moveTo(bx,by);x.lineTo(bx-3,by-11);x.moveTo(bx,by);
x.lineTo(bx+4,by-13);x.stroke()}}
if(h>.82){x.fillStyle=d===9?'#6be8ff':d===2?'#ffb7d5':'#ffe9a8';
for(let i=0;i<5;i++){x.beginPath();
x.arc(px+16+outHash(gx+i*3,gy)*78,py+16+outHash(gy+i*3,gx)*78,3.4,0,7);x.fill()}}
if(h>.68&&h<.8)outEllipse(px+h2*80,py+h*80,9+h*10,5+h*5,'rgba(0,0,0,.22)');
if(d===5&&h>.5){x.strokeStyle='rgba(242,208,107,.5)';x.lineWidth=3;
x.beginPath();x.moveTo(px+10,py+96);x.lineTo(px+96,py+10);x.stroke()}
if(d===3&&h>.6)outPoly([[px+20,py+92],[px+55,py+30],[px+92,py+92]],'rgba(0,0,0,.18)')}
}
function drawRoads(vx0,vy0,vx1,vy1){
/* district lanes between plot rows/columns */
for(let d=1;d<=10;d++){const r=districtRect(d),pal=OUT_PAL[d-1];
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
x.fillStyle=pal.road;
for(let row=0;row<=10;row++){const y=r.y+260+row*880;
if(y>vy0-70&&y<vy1+70)x.fillRect(Math.max(r.x,vx0),y-46,
Math.min(r.x+r.w,vx1)-Math.max(r.x,vx0),92)}
for(let col=0;col<=10;col++){const px=r.x+130+col*380;
if(px>vx0-70&&px<vx1+70)x.fillRect(px-40,Math.max(r.y,vy0),80,
Math.min(r.y+r.h,vy1)-Math.max(r.y,vy0))}}
/* cobble main roads + central plaza */
x.fillStyle='#9a8262';
x.fillRect(OUT_W/2-105,Math.max(0,vy0),210,vy1-vy0);
x.fillRect(Math.max(0,vx0),OUT_H/2-105,vx1-vx0,210);
outEllipse(OUT_W/2,OUT_H/2,640,450,'#a89068');
const cell=64;
for(let gx=Math.floor(vx0/cell);gx*cell<vx1;gx++)
for(let gy=Math.floor(vy0/cell);gy*cell<vy1;gy++){
const px=gx*cell+32,py=gy*cell+32;
const onMain=Math.abs(px-OUT_W/2)<105||Math.abs(py-OUT_H/2)<105||
((px-OUT_W/2)/640)**2+((py-OUT_H/2)/450)**2<1;
if(!onMain)continue;const h=outHash(gx,gy);
outEllipse(px+(h-.5)*22,py+(outHash(gy,gx)-.5)*22,25,14,
h>.5?'rgba(255,240,200,.20)':'rgba(60,45,30,.20)')}
x.strokeStyle='rgba(255,215,94,.55)';x.lineWidth=5;
x.beginPath();x.ellipse(OUT_W/2,OUT_H/2,640,450,0,0,7);x.stroke()}
function drawWater(vx0,vy0,vx1,vy1){const t=performance.now()/700;
for(let d=1;d<=10;d++)for(const w of outWater(d)){
x.save();
if(w.t==='e'){outEllipse(w.x,w.y,w.rx+36,w.ry+36,'#c8b088');
outEllipse(w.x,w.y,w.rx,w.ry,'#2e7ab8');
outEllipse(w.x-w.rx*.25,w.y-w.ry*.3,w.rx*.55,w.ry*.4,'rgba(140,220,255,.35)')}
else if(w.t==='r'){x.fillStyle='#dcc492';x.fillRect(w.x-70,w.y-70,w.w+70,140);
x.fillStyle='#2e7ab8';x.fillRect(w.x,w.y,w.w,w.h);
x.fillStyle='rgba(160,230,255,.35)';
for(let i=0;i<26;i++){const px=w.x+outHash(i,9)*w.w,
py=w.y+((i*337+t*40)%w.h);outEllipse(px,py,70,12,'rgba(200,240,255,.35)')}}
else{outLine(w.pts,w.w+70,'#c8b088');outLine(w.pts,w.w,'#2e7ab8');
outLine(w.pts,w.w*.45,'rgba(140,220,255,.4)')}
x.restore()}
/* animated sparkle + waterfall + bridges */
for(let i=0;i<40;i++){const px=vx0+outHash(i,Math.floor(t))*(vx1-vx0),
py=vy0+outHash(Math.floor(t),i)*(vy1-vy0);
if(outInWater(px,py))outEllipse(px,py,26,6,'rgba(255,255,255,.55)')}
const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
if(wx>vx0-500&&wx<vx1+500&&wy>vy0-700&&wy<vy1+700){
outPoly([[wx-330,wy-560],[wx+330,wy-560],[wx+430,wy+80],[wx-430,wy+80]],'#6d7a72');
x.fillStyle='rgba(190,240,255,.85)';
for(let i=-2;i<=2;i++)x.fillRect(wx+i*72-24,wy-520,48,600);
outEllipse(wx,wy+110,430,90,'rgba(230,250,255,.8)')}
const r7=districtRect(7);
for(const by of[r7.y+4000,r7.y+7000]){
if(by<vy0-200||by>vy1+200)continue;
x.fillStyle='#8a6844';x.fillRect(r7.x+200,by-95,1900,190);
x.fillStyle='#a87f52';
for(let px=r7.x+220;px<r7.x+2080;px+=92)x.fillRect(px,by-95,74,190);
x.fillStyle='#6d4f30';x.fillRect(r7.x+200,by-118,1900,26);
x.fillRect(r7.x+200,by+92,1900,26)}}
function drawTree(px,py,d,h){outShadow(px,py+8,44+h*22);
const s=.85+h*.55;
if(d===9){outPoly([[px-34*s,py],[px,py-150*s],[px+34*s,py]],'#7a4de8');
outPoly([[px-20*s,py-40*s],[px+8*s,py-120*s],[px+30*s,py-30*s]],'#6be8ff');return}
x.fillStyle='#5a4030';x.fillRect(px-7*s,py-52*s,14*s,54*s);
if(d===3||d===8||d===1){for(let i=0;i<3;i++)
outPoly([[px-(58-i*13)*s,py-(38+i*42)*s],[px,py-(118+i*42)*s],
[px+(58-i*13)*s,py-(38+i*42)*s]],i?'#2e6d45':'#234d30')}
else{const c=OUT_PAL[d-1].tree;
outEllipse(px,py-96*s,58*s,52*s,c);
outEllipse(px-38*s,py-70*s,40*s,36*s,c);
outEllipse(px+38*s,py-72*s,42*s,38*s,c);
outEllipse(px-14*s,py-112*s,30*s,24*s,'rgba(255,255,255,.18)');
if(d===2){x.fillStyle='#ffd7e8';
for(let i=0;i<9;i++){x.beginPath();
x.arc(px+(outHash(i,px)-.5)*105*s,py-(66+outHash(py,i)*70)*s,5,0,7);x.fill()}}}}
function drawProp(px,py,d,h){const kind=Math.floor(h*7)%7;
if(kind===0)return drawTree(px,py,d,h);
outShadow(px,py+6,30);
if(kind===1){outPoly([[px-42,py+8],[px-14,py-44],[px+28,py-30],[px+46,py+8]],
d===9?'#7a5de8':'#7d7d88');
outPoly([[px-14,py-44],[px+10,py-18],[px-4,py+6]],'rgba(255,255,255,.25)')}
else if(kind===2){x.fillStyle='#3d2c1e';x.fillRect(px-4,py-92,8,94);
x.fillStyle='#ffd75e';x.beginPath();x.arc(px,py-104,15,0,7);x.fill();
x.fillStyle='rgba(255,190,80,.28)';x.beginPath();x.arc(px,py-104,40,0,7);x.fill();
x.fillStyle='#2b1d4a';x.fillRect(px-19,py-132,38,12)}
else if(kind===3){x.fillStyle='#8a6844';x.fillRect(px-52,py-30,104,16);
x.fillRect(px-52,py-58,104,13);x.fillRect(px-44,py-14,12,24);
x.fillRect(px+32,py-14,12,24)}
else if(kind===4){x.fillStyle='#7a5230';
x.beginPath();x.ellipse(px,py-28,30,36,0,0,7);x.fill();
x.strokeStyle='#4d3319';x.lineWidth=5;
x.beginPath();x.ellipse(px,py-28,30,36,0,0,7);x.stroke();
x.beginPath();x.moveTo(px-30,py-40);x.lineTo(px+30,py-40);x.stroke()}
else if(kind===5){x.fillStyle='#6d4f30';x.fillRect(px-5,py-76,10,78);
x.fillStyle='#a87f52';x.fillRect(px-52,py-104,104,42);
x.strokeStyle='#5a4030';x.lineWidth=4;x.strokeRect(px-52,py-104,104,42)}
else{for(let i=0;i<7;i++){x.fillStyle=['#ff9ec4','#ffe9a8','#b79cff'][i%3];
x.beginPath();x.arc(px+(outHash(i,px)-.5)*86,py-8-outHash(py,i)*30,6,0,7);x.fill()}}}
function outPropAt(gx,gy){const cell=300,h=outHash(gx*3,gy*5);
if(h<.34)return null;
const px=gx*cell+60+h*180,py=gy*cell+70+outHash(gy,gx)*170;
if(Math.abs(px-OUT_W/2)<760&&Math.abs(py-OUT_H/2)<560)return null;
if(Math.abs(px-OUT_W/2)<190||Math.abs(py-OUT_H/2)<190)return null;
if(outInWater(px,py))return null;
const pq=plotAt(px,py);if(pq&&Math.abs(px-pq.x)<235&&Math.abs(py-pq.y)<225)return null;
return{x:px,y:py,d:outDistrictAt(px,py),h}}
function drawLandmark(d){const r=districtRect(d),cx=r.x+r.w/2;
const spots={1:[r.x+1500,r.y+1500],2:[r.x+1500,r.y+1500],3:[r.x+2000,r.y+1300],
4:[r.x+2000,r.y+1300],5:[r.x+2000,r.y+1300],6:[r.x+1700,r.y+8200],
7:[r.x+2300,r.y+4000],8:[r.x+2000,r.y+1300],9:[r.x+1800,r.y+1500],
10:[cx,r.y+1300]};
const[px,py]=spots[d];outShadow(px,py+16,190);
if(d===1){x.fillStyle='#8a6844';x.fillRect(px-40,py-30,620,110);
for(let i=0;i<7;i++)x.fillRect(px+i*92,py-30,72,110);
outPoly([[px+430,py+120],[px+560,py+40],[px+700,py+120]],'#7a4a32');
x.fillStyle='#fff2c4';outPoly([[px+560,py+40],[px+560,py-90],[px+660,py+30]],'#fff2c4')}
else if(d===2){drawTree(px-260,py+80,2,.8);drawTree(px+300,py+60,2,.6);
outEllipse(px,py,300,90,'rgba(255,183,213,.5)')}
else if(d===3){outPoly([[px-420,py+120],[px-80,py-360],[px+300,py+120]],'#6d6a72');
outPoly([[px-80,py-360],[px+40,py-170],[px-190,py-150]],'#eef6ff');
x.fillStyle='#241a12';x.beginPath();x.ellipse(px+40,py+60,105,135,0,Math.PI,0);x.fill();
x.fillRect(px-65,py+58,210,70);label(px+40,py-90,'⛏️ معدن آهن سرد','#ffe9a8',24,true)}
else if(d===4){for(let i=-2;i<=2;i++){x.fillStyle='#8d8578';
x.fillRect(px+i*170-38,py-260+Math.abs(i)*36,76,330-Math.abs(i)*36);
x.fillRect(px+i*170-54,py-292+Math.abs(i)*36,108,36)}
x.fillStyle='#1c1626';x.beginPath();x.ellipse(px,py+120,190,150,0,Math.PI,0);x.fill();
label(px,py-360,'🗿 خرابه و غار','#ffe9a8',24,true)}
else if(d===5){for(let i=0;i<6;i++){x.fillStyle=i%2?'#c9a84c':'#9aa858';
x.fillRect(px-560,py-160+i*58,1120,48)}
x.strokeStyle='#6d4f30';x.lineWidth=8;x.strokeRect(px-560,py-160,1120,348);
outEllipse(px+720,py+80,86,86,'#8d8578');outEllipse(px+720,py+66,58,58,'#2e7ab8');
x.fillStyle='#6d4f30';x.fillRect(px+700,py-130,14,150);x.fillRect(px+742,py-130,14,150);
outPoly([[px+650,py-130],[px+720,py-210],[px+790,py-130]],'#a84a32')}
else if(d===6){x.fillStyle='#8a6844';x.fillRect(px-80,py-50,980,120);
for(let i=0;i<10;i++)x.fillRect(px-60+i*100,py-50,78,120);
for(let i=0;i<3;i++){const bx=px+180+i*300,by=py+230+i*70;
outPoly([[bx-130,by],[bx+150,by],[bx+80,by+70],[bx-70,by+70]],'#7a4a32');
x.fillStyle='#5a4030';x.fillRect(bx-4,by-150,9,150);
outPoly([[bx+6,by-148],[bx+6,by-10],[bx+105,by-18]],i?'#fff2c4':'#e86a5a')}}
else if(d===7){x.fillStyle='#a87f52';x.fillRect(px-150,py-330,300,360);
outPoly([[px-190,py-330],[px,py-500],[px+190,py-330]],'#7a3d2e');
x.strokeStyle='#6d4f30';x.lineWidth=22;
x.beginPath();x.arc(px-250,py-60,165,0,7);x.stroke();
for(let i=0;i<8;i++){const a=i*Math.PI/4;
x.beginPath();x.moveTo(px-250,py-60);
x.lineTo(px-250+Math.cos(a)*165,py-60+Math.sin(a)*165);x.stroke()}
label(px,py-560,'🌾 آسیاب رود','#ffe9a8',24,true)}
else if(d===8){outPoly([[px-360,py+150],[px,py-300],[px+360,py+150]],'#5d6d52');
x.fillStyle='#8d8578';x.fillRect(px-95,py-560,190,430);
outPoly([[px-150,py-560],[px,py-720],[px+150,py-560]],'#3d4a6d');
x.fillStyle='#ffd75e';x.fillRect(px-42,py-500,84,96);
label(px,py-780,'🗼 برج دیده‌بانی','#ffe9a8',24,true)}
else if(d===9){for(let i=-3;i<=3;i++)
outPoly([[px+i*150-58,py+110],[px+i*150,py-210-Math.abs(i)*-24],
[px+i*150+58,py+110]],i%2?'#6be8ff':'#9a6bff');
outEllipse(px,py+130,520,80,'rgba(107,232,255,.35)')}
else{x.fillStyle='#8d8578';x.fillRect(px-430,py-300,860,360);
for(const tx of[-430,300]){x.fillRect(px+tx,py-520,130,580);
outPoly([[px+tx-30,py-520],[px+tx+65,py-700],[px+tx+160,py-520]],'#2b1d4a')}
outPoly([[px-470,py-300],[px,py-560],[px+470,py-300]],'#2b1d4a');
x.fillStyle='#ffd75e';x.fillRect(px-55,py-190,110,250);
label(px,py-760,'👑 تاج خاکستر','#ffd75e',28,true)}
return{x:px,y:py}}
function drawCentralPlaza(){const cx=OUT_W/2,cy=OUT_H/2;
outShadow(cx,cy+30,240);
outEllipse(cx,cy,250,150,'#7d7468');outEllipse(cx,cy-18,205,118,'#2e7ab8');
outEllipse(cx,cy-34,120,68,'rgba(160,230,255,.55)');
x.fillStyle='#8d8578';x.fillRect(cx-34,cy-250,68,230);
outEllipse(cx,cy-258,92,42,'#a89f92');outEllipse(cx,cy-268,66,30,'#5cc8e8');
x.strokeStyle='rgba(220,250,255,.85)';x.lineWidth=7;
for(const dx of[-120,-60,0,60,120]){x.beginPath();
x.moveTo(cx,cy-300);x.quadraticCurveTo(cx+dx,cy-360,cx+dx*1.5,cy-120);x.stroke()}
for(let i=0;i<8;i++){const a=i*Math.PI/4,px=cx+Math.cos(a)*520,
py=cy+Math.sin(a)*360;outShadow(px,py+14,105);
x.fillStyle='#8a6844';x.fillRect(px-105,py-80,210,105);
outPoly([[px-130,py-80],[px,py-180],[px+130,py-80]],
['#a84a32','#3d6d8a','#6d4a8a','#3d7a4a'][i%4]);
x.fillStyle='#ffe9a8';for(let j=0;j<4;j++)
x.fillRect(px-78+j*44,py-58,28,34)}
label(cx,cy-470,'⛲ میدان مرکزی و بازارچهٔ بازیکن‌ها','#ffd75e',30,true)}
function drawRichPlot(d,p,q){const occ=outsidePlots.find(v=>v.district===d&&v.plot===p);
const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
const pal=OUT_PAL[d-1];
/* yard ground, garden, path */
x.fillStyle=mine?'rgba(255,215,94,.20)':'rgba(255,255,255,.07)';
x.fillRect(q.x-185,q.y-165,370,330);
for(let i=0;i<5;i++){x.fillStyle=i%2?'rgba(90,140,70,.55)':'rgba(120,170,85,.5)';
x.fillRect(q.x-172,q.y+72+i*18,118,12)}
x.fillStyle='#c8b088';x.beginPath();
x.moveTo(q.x-34,q.y+165);x.lineTo(q.x-22,q.y+34);
x.lineTo(q.x+22,q.y+34);x.lineTo(q.x+34,q.y+165);x.closePath();x.fill();
for(let i=0;i<6;i++)outEllipse(q.x+(outHash(i,p)-.5)*30,q.y+52+i*20,15,8,
'rgba(90,70,50,.35)');
/* fence with gate gap at bottom center */
x.strokeStyle='#6d4f30';x.lineWidth=7;
x.strokeRect(q.x-185,q.y-165,370,330);
x.fillStyle=pal.g;x.fillRect(q.x-42,q.y+158,84,16);
x.fillStyle='#8a6844';
for(let px=q.x-185;px<=q.x+185;px+=46){x.fillRect(px-5,q.y-178,10,28);
if(Math.abs(px-q.x)>48)x.fillRect(px-5,q.y+152,10,28)}
for(let py=q.y-165;py<=q.y+165;py+=46){x.fillRect(q.x-198,py-5,28,10);
x.fillRect(q.x+170,py-5,28,10)}
/* sign board */
x.fillStyle='#5a4030';x.fillRect(q.x+128,q.y+96,10,62);
x.fillStyle='#a87f52';x.fillRect(q.x+82,q.y+62,104,44);
x.strokeStyle='#5a4030';x.lineWidth=4;x.strokeRect(q.x+82,q.y+62,104,44);
label(q.x+134,q.y+84,fa(p),'#fff2c4',22,true);
if(occ||mine){const t=(mine?myPlot().type:occ.house_type)||1;
const size=380+Math.min(19,t-1)*11;
x.fillStyle='rgba(0,0,0,.30)';x.beginPath();x.moveTo(q.x-size*.42,q.y+26);x.lineTo(q.x+size*.42,q.y+26);x.lineTo(q.x+size*.42+72,q.y+62);x.lineTo(q.x-size*.42+72,q.y+62);x.closePath();x.fill();
outShadow(q.x,q.y+30,size*.44);
x.fillStyle='#6d6257';x.fillRect(q.x-size*.40,q.y+16,size*.80,18);
x.fillStyle='#857768';for(let px=q.x-size*.38;px<q.x+size*.36;px+=36)x.fillRect(px,q.y+20,27,5);
x.fillStyle='rgba(74,58,40,.85)';x.fillRect(q.x-size*.42,q.y+33,size*.84,7);
if(plateReady(houseAtlas)){const col=(t-1)%5,row=Math.floor((t-1)/5);
x.drawImage(houseAtlas,col*200,row*200,200,200,
q.x-size/2,q.y-size+34,size,size)}
x.strokeStyle='rgba(255,215,94,.8)';x.lineWidth=4;
x.beginPath();x.ellipse(q.x,q.y+42,58,18,0,0,7);x.stroke();
label(q.x,q.y-size-6,(mine?'🏠 خانهٔ تو — ':'🏡 '+(occ?occ.hero_name+' — ':''))+
HOUSE_TYPES[t-1],'#ffe9a8',21,true)}
else{outEllipse(q.x,q.y+34,72,24,'rgba(0,0,0,.25)');
label(q.x,q.y-18,'قطعه '+fa(p)+' — زمین خالی','rgba(255,242,196,.95)',20,true);
drawTree(q.x-128,q.y+92,d,outHash(d,p));drawProp(q.x+132,q.y-104,d,.92)}}
drawOutside=function(cam){const vx0=cam.x-cam.viewW/2-260,
vx1=cam.x+cam.viewW/2+260,vy0=cam.y-cam.viewH/2-320,
vy1=cam.y+cam.viewH/2+260;
drawGround(vx0,vy0,vx1,vy1);
drawRoads(vx0,vy0,vx1,vy1);
drawWater(vx0,vy0,vx1,vy1);
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
label(r.x+r.w/2,r.y+300,'🏡 منطقه '+fa(d)+' — '+DISTRICTS[d-1][0]+
' — ۱۰۰ خانه','#ffe9a8',30,true)}
const ents=[];
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0-700||r.x>vx1+700||r.y+r.h<vy0-700||r.y>vy1+700)continue;
ents.push({y:r.y+1500,x:r.x+2000,f:()=>drawLandmark(d)});
for(let p=1;p<=100;p++){const q=plotPos(d,p);
if(q.x<vx0||q.x>vx1||q.y<vy0||q.y>vy1)continue;
ents.push({y:q.y+40,x:q.x,f:()=>drawRichPlot(d,p,q)})}}
const cell=300;
for(let gx=Math.floor(vx0/cell);gx*cell<vx1;gx++)
for(let gy=Math.floor(vy0/cell);gy*cell<vy1;gy++){
const pr=outPropAt(gx,gy);if(pr)ents.push({y:pr.y,x:pr.x,
f:()=>drawProp(pr.x,pr.y,pr.d,pr.h)})}
if(OUT_W/2>vx0-800&&OUT_W/2<vx1+800&&OUT_H/2>vy0-800&&OUT_H/2<vy1+800)
ents.push({y:OUT_H/2+40,x:OUT_W/2,f:drawCentralPlaza});
for(const rp of remotePlayers.values())if(rp.scene===scene)
ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
ents.push({y:hero.y+16,x:hero.x,f:drawCompanion});
ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
/* return gate entity */
const gx=OUT_W/2,gy=OUT_H-420;outShadow(gx,gy+14,170);
x.fillStyle='#7d7468';x.fillRect(gx-190,gy-330,72,350);
x.fillRect(gx+118,gy-330,72,350);
outPoly([[gx-240,gy-330],[gx,gy-520],[gx+240,gy-330]],'#2b1d4a');
x.fillStyle='#ffd75e';x.beginPath();x.arc(gx-154,gy-120,18,0,7);x.fill();
x.beginPath();x.arc(gx+154,gy-120,18,0,7);x.fill();
label(gx,gy-560,'🏰 دروازه برگشت به شهر خاکستر','#ffd75e',28,true)};
const _outPrevSolid=solidAt;
solidAt=function(px,py){if(scene!=='outside')return _outPrevSolid(px,py);
if(px<120||px>OUT_W-120||py<120||py>OUT_H-120)return true;
if(outInWater(px,py)&&!outOnBridge(px,py))return true;
if(dist(px,py,OUT_W/2,OUT_H/2)<265)return true;
const pq=plotAt(px,py);
if(pq){const occ=outsidePlots.find(v=>v.district===pq.district&&v.plot===pq.plot);
const mine=myPlot()&&myPlot().district===pq.district&&myPlot().plot===pq.plot;
if((occ||mine)&&Math.abs(px-pq.x)<150&&py<pq.y+30&&py>pq.y-300)return true}
const cell=300,gx=Math.floor(px/cell),gy=Math.floor(py/cell);
for(let ix=gx-1;ix<=gx+1;ix++)for(let iy=gy-1;iy<=gy+1;iy++){
const pr=outPropAt(ix,iy);
if(pr&&Math.floor(pr.h*7)%7<2&&dist(px,py,pr.x,pr.y)<34)return true}
return false};
