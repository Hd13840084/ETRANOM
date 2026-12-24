/* v223 بیرون شهر غنی: replaces the flat v217 skeleton entirely.
   Every visible thing is its own entity with depth, contact shadow and
   collision where it should block; only the camera chunk is drawn. */
const OUT_PAL=[
{g:'#3d6b3f',a:'#2f5734',b:'#57854c',road:'#9a7d55',tree:'#1f4d2c',acc:'#7fd4e8'},
{g:'#47784a',a:'#38603d',b:'#6b9a58',road:'#a8895e',tree:'#e88bb0',acc:'#9fe8ff'},
{g:'#6d6a58',a:'#57543f',b:'#8a8568',road:'#8d7a5c',tree:'#3d5a45',acc:'#c8d8e8'},
{g:'#6d7a52',a:'#55663f',b:'#8a9a62',road:'#a8895e',tree:'#3d5a45',acc:'#ffb35c'}, /* v714 warm stone district, never grey slab */
{g:'#7d8a45',a:'#68743a',b:'#9aa858',road:'#b08d5a',tree:'#4d6d35',acc:'#f2d06b'},
{g:'#c2a878',a:'#a8905e',b:'#dcc492',road:'#b89a68',tree:'#3d7a5a',acc:'#4db8d8'},
{g:'#4d7d55',a:'#3d6645',b:'#679a68',road:'#9a7d55',tree:'#2e5d3a',acc:'#5cc8e8'},
{g:'#456b42',a:'#375737',b:'#5d8552',road:'#8a7552',tree:'#234d30',acc:'#ffd75e'},
{g:'#4a3d6d',a:'#3a3057',b:'#5d4d85',road:'#7a6a9a',tree:'#7a4de8',acc:'#6be8ff'},
{g:'#6d5d3d',a:'#594b30',b:'#8a7550',road:'#b09a68',tree:'#4d5d35',acc:'#ffd75e'}];
const outHash=(a,b)=>hash(a*127+11,b*131+7);
const outGatePlate859=typeof loadPlate==='function'?loadPlate(new Image(),'assets/ash-city-wall-gates.webp','high'):null; /* v859 return gate = actual city gate piece */
const outLandmarkPlates865={grain:typeof loadPlate==='function'?loadPlate(new Image(),'assets/settlements/grainfield.webp','high'):null,
iron:typeof loadPlate==='function'?loadPlate(new Image(),'assets/settlements/ironhollow.webp','high'):null};
const outCityPieces864=typeof loadPlate==='function'?loadPlate(new Image(),'assets/ash-city-pieces-masterpiece-v792.webp','high'):null; /* v864 actual city market/fountain pieces */
const outRealPlates866={swamp:typeof loadPlate==='function'?loadPlate(new Image(),'assets/regions/r2.webp','high'):null,
sky:typeof loadPlate==='function'?loadPlate(new Image(),'assets/regions/r9.webp','high'):null,
root:typeof loadPlate==='function'?loadPlate(new Image(),'assets/settlements/rootwood.webp','high'):null}; /* v866 dock/harbour/boat/blossom/crystal/bridge/waterfall actual plate pieces */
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
if(d===1)return[{t:'e',x:r.x+2048,y:r.y+1140,rx:1500,ry:240}]; /* v700 lake in lane between plot rows, all plots dry */
if(d===2)return[{t:'e',x:r.x+2048,y:r.y+2020,rx:1300,ry:240}];
if(d===6)return[{t:'r',x:r.x+3950,y:r.y,w:r.w-3950,h:r.h}]; /* v700 sea east of last fence */
if(d===7)return[{t:'p',pts:[[r.x,r.y+1140],[r.x+1400,r.y+1140],[r.x+2800,r.y+1140],[r.x+r.w,r.y+1140]],w:300}]; /* v700 river in dry lane */
if(d===9)return[{t:'e',x:r.x+2048,y:r.y+7300,rx:1200,ry:240}];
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
return Math.abs(px-(r.x+2000))<110&&py>r.y+800&&py<r.y+1480} /* v700 bridge crosses dry-lane river */
function drawGround(vx0,vy0,vx1,vy1){
for(let d=1;d<=10;d++){const r=districtRect(d),pal=OUT_PAL[d-1];
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
x.fillStyle=pal.g;x.fillRect(Math.max(r.x,vx0),Math.max(r.y,vy0),
Math.min(r.x+r.w,vx1)-Math.max(r.x,vx0),
Math.min(r.y+r.h,vy1)-Math.max(r.y,vy0))}
/* v588 district borders feather into neighbours, no hard map seams */
for(let d=1;d<=10;d++){const r=districtRect(d),pal=OUT_PAL[d-1];
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
for(let px=Math.max(r.x,vx0);px<Math.min(r.x+r.w,vx1);px+=72){
const h=outHash(px,d);outEllipse(px+h*36,r.y+8,54+h*36,18+h*12,pal.b);
outEllipse(px+h*36,r.y+r.h-8,54+h*36,18+h*12,pal.a)}
for(let py=Math.max(r.y,vy0);py<Math.min(r.y+r.h,vy1);py+=72){
const h=outHash(d,py);outEllipse(r.x+8,py+h*36,20+h*12,54+h*36,pal.b);
outEllipse(r.x+r.w-8,py+h*36,20+h*12,54+h*36,pal.a)}}
/* textured ground: patches, grass, flowers, pebbles, district detail */
const cell=176; /* v849 less repetitive outside texture */
for(let gx=Math.floor(vx0/cell);gx*cell<vx1;gx++)
for(let gy=Math.floor(vy0/cell);gy*cell<vy1;gy++){
const px=gx*cell,py=gy*cell,d=outDistrictAt(px,py),pal=OUT_PAL[d-1],
h=outHash(gx,gy),h2=outHash(gy,gx+40);
if(h<.42)outEllipse(px+h2*140,py+h*140,58+h*70,26+h*34,h<.21?pal.a:pal.b);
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
if(d===5&&h>.5){x.strokeStyle='rgba(242,208,107,.45)';x.lineWidth=3;x.lineCap='round';
x.beginPath();x.moveTo(px+8,py+78);x.quadraticCurveTo(px+55,py+58,px+102,py+78);x.stroke()} /* v714 crop curve, no dark X */
if(d===3&&h>.6)outPoly([[px+20,py+92],[px+55,py+30],[px+92,py+92]],'rgba(0,0,0,.18)')}
}
function drawRoads(vx0,vy0,vx1,vy1){
/* district lanes between plot rows/columns */
for(let d=1;d<=10;d++){const r=districtRect(d),pal=OUT_PAL[d-1];
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
/* v584 district lanes wavy feathered strokes, no hard rectangular strips */
for(const pass of[[124,'rgba(154,130,98,.24)'],[92,pal.road]]){
x.strokeStyle=pass[1];x.lineWidth=pass[0];x.lineCap='round';x.lineJoin='round';
for(let row=0;row<=10;row++){const y=r.y+260+row*880;
if(y<vy0-90||y>vy1+90)continue;x.beginPath();
for(let px=Math.max(r.x,vx0)-80;px<Math.min(r.x+r.w,vx1)+80;px+=72){
const py=y+Math.sin((px+row*137)*.004)*9;
px===Math.max(r.x,vx0)-80?x.moveTo(px,py):x.lineTo(px,py)}x.stroke()}
for(let col=0;col<=10;col++){const px=r.x+130+col*380;
if(px<vx0-90||px>vx1+90)continue;x.beginPath();
for(let py=Math.max(r.y,vy0)-80;py<Math.min(r.y+r.h,vy1)+80;py+=72){
const qx=px+Math.sin((py+col*149)*.004)*9;
py===Math.max(r.y,vy0)-80?x.moveTo(qx,py):x.lineTo(qx,py)}x.stroke()}}
for(let row=0;row<=10;row++){const y=r.y+260+row*880;
for(let px=Math.floor(vx0/72)*72;px<vx1;px+=72)for(const side of[-1,1]){
const h=outHash(px+row*31,side);outEllipse(px+h*40,y+side*(48+h*34),16+h*20,7+h*8,h>.5?'rgba(84,104,63,.26)':'rgba(170,150,118,.26)')}}
for(let col=0;col<=10;col++){const px=r.x+130+col*380;
for(let py=Math.floor(vy0/72)*72;py<vy1;py+=72)for(const side of[-1,1]){
const h=outHash(py+col*37,side);outEllipse(px+side*(42+h*32),py+h*40,16+h*20,7+h*8,h>.5?'rgba(84,104,63,.26)':'rgba(170,150,118,.26)')}}}
/* cobble main roads + central plaza */
/* v581 main cross roads wavy feathered like screenshot paths, no hard strips */
for(const pass of[[264,'rgba(154,130,98,.28)'],[210,'#9a8262']]){
x.strokeStyle=pass[1];x.lineWidth=pass[0];x.lineCap='round';
x.beginPath();for(let py=Math.max(0,vy0)-80;py<vy1+80;py+=72){
const px=OUT_W/2+Math.sin(py*.004)*10;py===Math.max(0,vy0)-80?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();
x.beginPath();for(let px=Math.max(0,vx0)-80;px<vx1+80;px+=72){
const py=OUT_H/2+Math.sin(px*.004)*10;px===Math.max(0,vx0)-80?x.moveTo(px,py):x.lineTo(px,py)}x.stroke()}
for(let py=Math.floor(vy0/72)*72;py<vy1;py+=72)for(const side of[-1,1]){
const h=outHash(py,side);outEllipse(OUT_W/2+side*(102+h*42),py+h*40,16+h*20,7+h*8,h>.5?'rgba(84,104,63,.30)':'rgba(170,150,118,.30)')}
for(let px=Math.floor(vx0/72)*72;px<vx1;px+=72)for(const side of[-1,1]){
const h=outHash(side,px);outEllipse(px+h*40,OUT_H/2+side*(102+h*42),16+h*20,7+h*8,h>.5?'rgba(84,104,63,.30)':'rgba(170,150,118,.30)')}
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
else if(w.t==='r'){/* v582 sea coast wavy sand/water edge, no hard rectangle */
x.fillStyle='#dcc492';x.beginPath();x.moveTo(w.x-70,w.y+w.h);
for(let py=w.y+w.h;py>w.y-70;py-=72)x.lineTo(w.x-70+Math.sin(py*.01)*22,py);
x.lineTo(w.x+w.w,w.y-70);x.lineTo(w.x+w.w,w.y+w.h);x.closePath();x.fill();
x.fillStyle='#2e7ab8';x.beginPath();x.moveTo(w.x,w.y+w.h);
for(let py=w.y+w.h;py>w.y;py-=72)x.lineTo(w.x+Math.sin(py*.01)*18,py);
x.lineTo(w.x+w.w,w.y);x.lineTo(w.x+w.w,w.y+w.h);x.closePath();x.fill();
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
}
/* v865 district landmarks real pieces: mine/ruins/farm/mill/
   watchtower/crown are actual masterpiece plate pieces cut with the
   same soft polygon mask as city/settlement buildings, depth entity
   at real base, front-band collision with entrance notch. Procedural
   polygon bodies for these landmarks are deleted. */
function drawLandmarkPiece865(img,box,px,baseY,scale){
if(!img||!plateReady(img))return false;
const w=(box[2]-box[0])*scale,h=(box[3]-box[1])*scale;
x.save();if(hero.y<baseY-8&&hero.y>baseY-h&&Math.abs(hero.x-px)<w*.42)x.globalAlpha=.42; /* v902 hero readable behind landmark, exactly city/settlement piece */
x.beginPath();
const inset=Math.min(70,w/5),top=Math.min(90,h/4);
x.moveTo(px-w/2+inset,baseY-h);x.lineTo(px+w/2-inset,baseY-h);
x.lineTo(px+w/2,baseY-h+top);x.lineTo(px+w/2,baseY-22);
x.lineTo(px+w/2-34,baseY);x.lineTo(px-w/2+34,baseY);
x.lineTo(px-w/2,baseY-22);x.lineTo(px-w/2,baseY-h+top);
x.closePath();x.clip();
x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
x.drawImage(img,box[0],box[1],box[2]-box[0],box[3]-box[1],
px-w/2,baseY-h,w,h);x.restore();return true}
function drawRealPiece866(img,box,cx,baseY,w){
if(!img||!plateReady(img))return false;
const h=w*(box[3]-box[1])/(box[2]-box[0]);
x.save();if(hero.y<baseY-8&&hero.y>baseY-h&&Math.abs(hero.x-cx)<w*.42)x.globalAlpha=.42; /* v902 hero readable behind real piece, exactly city/settlement piece */
x.beginPath();
const inset=Math.min(64,w/6),top=Math.min(80,h/4);
x.moveTo(cx-w/2+inset,baseY-h);x.lineTo(cx+w/2-inset,baseY-h);
x.lineTo(cx+w/2,baseY-h+top);x.lineTo(cx+w/2,baseY-18);
x.lineTo(cx+w/2-30,baseY);x.lineTo(cx-w/2+30,baseY);
x.lineTo(cx-w/2,baseY-18);x.lineTo(cx-w/2,baseY-h+top);
x.closePath();x.clip();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
x.drawImage(img,box[0],box[1],box[2]-box[0],box[3]-box[1],cx-w/2,baseY-h,w,h);
x.restore();return true}
function drawWaterfall866(){
const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
outShadow(wx,wy+120,360);
drawRealPiece866(outRealPlates866.sky,[1170,880,1440,1190],wx,wy+150,760);
if(dist(hero.x,hero.y,wx,wy)<980)label(wx,wy-620,'💧 آبشار شکوفه','#bfefff',24,true)}
function drawBridge866(){
const r7=districtRect(7),bx=r7.x+2000,by=r7.y+1140;
outShadow(bx,by+330,180);
if(outRealPlates866.root&&plateReady(outRealPlates866.root)){
x.save();x.translate(bx,by);x.rotate(-Math.PI/2);
x.beginPath();x.moveTo(-330,-105);x.lineTo(330,-105);x.lineTo(360,-40);
x.lineTo(360,95);x.lineTo(300,125);x.lineTo(-300,125);x.lineTo(-360,95);
x.lineTo(-360,-40);x.closePath();x.clip();
x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
x.drawImage(outRealPlates866.root,205,1115,230,150,-360,-125,720,250);x.restore()}
if(dist(hero.x,hero.y,bx,by)<980)label(bx,by-430,'🌉 پل رود','#ffe9a8',24,true)}
function drawBridgeWaterfall866(){drawWaterfall866();drawBridge866()} /* v892 bridge/waterfall separate depth entities */
window.__outsideReal866={dock:true,harbour:true,boats:true,blossom:true,
crystal:true,bridge:true,waterfall:true,proceduralBodiesDeleted:true,
depthEntity:true,extraButton:false,newSql:false};
window.__outsideLandmarks865={realPieces:[3,4,5,7,8,10],
proceduralBodiesDeleted:true,depthEntity:true,extraButton:false,newSql:false};
function drawLandmark(d){const r=districtRect(d),cx=r.x+r.w/2;const _label892=label;const label=(lx,ly,...a)=>{if(dist(hero.x,hero.y,lx,ly)<980)_label892(lx,ly,...a)}; /* v892 landmark label only near, no far clutter */
const spots={1:[r.x+1500,r.y+1500],2:[r.x+1500,r.y+1500],3:[r.x+2000,r.y+1300],
4:[r.x+2000,r.y+1300],5:[r.x+2000,r.y+1300],6:[r.x+1700,r.y+8200],
7:[r.x+2300,r.y+4000],8:[r.x+2000,r.y+1300],9:[r.x+1800,r.y+1500],
10:[cx,r.y+1300]};
const[px,py]=spots[d];outShadow(px,py+16,190);
if(d===1){drawRealPiece866(outRealPlates866.swamp,[120,300,500,520],px+250,py+150,980);
drawRealPiece866(outRealPlates866.swamp,[1160,410,1290,500],px+565,py+150,300);
label(px+250,py-430,'⚓ اسکله دریاچه','#ffe9a8',24,true)}
else if(d===2){drawRealPiece866(outRealPlates866.root,[790,420,1080,660],px,py+150,820);
drawEnvSpriteAt('oak',px-430,py+90,210,3);drawEnvSpriteAt('pine',px+430,py+70,190,5);
label(px,py-560,'🌸 باغ شکوفه','#ffd7ea',24,true)}
else if(d===3){drawLandmarkPiece865(outLandmarkPlates865.iron,[755,85,1025,305],px,py+130,2.3);label(px,py-420,'⛏️ معدن آهن سرد','#ffe9a8',24,true)}
else if(d===4){drawLandmarkPiece865(outLandmarkPlates865.iron,[1005,235,1375,565],px,py+130,1.8);label(px,py-520,'🗿 خرابه و غار','#ffe9a8',24,true)}
else if(d===5){/* v585 farm curved crop rows, no hard field rectangle */
for(let i=0;i<6;i++){x.strokeStyle=i%2?'rgba(201,168,76,.85)':'rgba(154,168,88,.85)';
x.lineWidth=42;x.lineCap='round';x.beginPath();x.moveTo(px-560,py-136+i*58);
x.quadraticCurveTo(px,py-162+i*58,px+560,py-136+i*58);x.stroke()}
drawLandmarkPiece865(outLandmarkPlates865.grain,[945,915,1335,1185],px+620,py+150,1.7);label(px+620,py-360,'🌾 انبار مزرعه','#ffe9a8',24,true)}
else if(d===6){drawRealPiece866(outRealPlates866.swamp,[920,290,1320,520],px+360,py+150,1120);
drawRealPiece866(outRealPlates866.swamp,[1160,410,1290,500],px+180,py+360,320);
drawRealPiece866(outRealPlates866.swamp,[1160,410,1290,500],px+560,py+430,320);
label(px+360,py-500,'⛵ بندر و قایق‌ها','#ffe9a8',24,true)}
else if(d===7){drawLandmarkPiece865(outLandmarkPlates865.grain,[245,25,595,505],px,py+150,1.55);label(px,py-640,'🌾 آسیاب رود','#ffe9a8',24,true)}
else if(d===8){drawLandmarkPiece865(outGatePlate859,[1005,325,1115,610],px,py+150,2.5);label(px,py-620,'🗼 برج دیده‌بانی','#ffe9a8',24,true)}
else if(d===9){drawRealPiece866(outRealPlates866.sky,[70,120,260,360],px-260,py+150,560);
drawRealPiece866(outRealPlates866.sky,[520,40,660,220],px+300,py+150,460);
label(px,py-620,'🔮 بلورهای آسمانی','#c9f4ff',24,true)}
else{drawLandmarkPiece865(outGatePlate859,[315,175,575,390],px,py+140,2.7);label(px,py-500,'👑 تاج خاکستر','#ffd75e',28,true)}
return{x:px,y:py}}
/* v864 central plaza real pieces: fountain and each of the 8 stalls
   are actual Ash City masterpiece pieces (market + fountain cells of
   ash-city-pieces), each its own depth entity at its real base.
   Procedural polygon stalls and the wrong wall-gate crop that stood
   for the fountain are deleted. Stall crops are polygon-masked from
   the market cell so no neighbouring stall or rectangular seam shows;
   keeper stands behind his own stall, counter footprint is solid,
   plaza path around every stall and the fountain basin stays open. */
const OUT_STALL_CROPS864=[[700,640,104,132],[788,632,104,132],
[684,752,112,124],[784,758,104,122]];
function drawPlazaStall864(i,px,py){
outShadow(px,py+72,118);
if(outCityPieces864&&plateReady(outCityPieces864)){
const c=OUT_STALL_CROPS864[i%4];
x.save();x.beginPath();
x.moveTo(px-118,py+74);x.lineTo(px-104,py-58);
x.quadraticCurveTo(px,py-118,px+104,py-58);
x.lineTo(px+118,py+74);x.quadraticCurveTo(px,py+92,px-118,py+74);
x.closePath();x.clip();
x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
x.drawImage(outCityPieces864,c[0],c[1],c[2],c[3],
px-124,py-112,248,248*c[3]/c[2]);x.restore()}}
function drawPlazaFountain864(){
const cx=OUT_W/2,cy=OUT_H/2;outShadow(cx,cy+148,230);
if(outCityPieces864&&plateReady(outCityPieces864)){
x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
/* fountain cell (960,600,320,300): piece bbox measured inside it */
x.drawImage(outCityPieces864,982,618,282,264,cx-282,cy-264,564,528);
x.restore()}
label(cx,cy-470,'⛲ میدان مرکزی و بازارچهٔ بازیکن‌ها','#ffd75e',30,true)}
function drawCentralPlaza(){drawPlazaFountain864()}
window.__outsidePlaza864={realCityPieces:true,stalls:8,
stallDepthEntities:true,proceduralStallsDeleted:true,
wrongGateCropFountainDeleted:true,keeperBehindOwnStall:true,
extraButton:false,newSql:false};
let _occArr892=null,_occMap892=new Map(),_occAt892=0;
function outOcc892(d,p){const now=Date.now();
if(_occArr892!==outsidePlots||now-_occAt892>2000){_occArr892=outsidePlots;_occAt892=now;
_occMap892=new Map(outsidePlots.map(v=>[v.district+'_'+v.plot,v]))}
return _occMap892.get(d+'_'+p)} /* v892 occupancy map, no linear scan per plot/probe */
function drawRichPlotBand855(d,p,q,front){
x.save();x.beginPath();
if(front)x.rect(q.x-260,q.y+40,520,220);else x.rect(q.x-260,q.y-420,520,460);
x.clip();window.__plotBand857=front;drawRichPlot(d,p,q);window.__plotBand857=false;x.restore()}
function drawRichPlotGround900(d,p,q){const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
const pal=OUT_PAL[d-1];
/* v900 yard/garden/path are GROUND: drawn under every living entity,
   never as a depth band over the hero/label inside the plot. */
/* v583 plot yard soft oval apron + garden rows, no hard grey rectangle */
{const yg=x.createRadialGradient(q.x,q.y,40,q.x,q.y,235);
yg.addColorStop(0,mine?'rgba(255,215,94,.30)':'rgba(214,178,110,.34)'); /* v714 dry plot warm soil */
yg.addColorStop(.78,mine?'rgba(255,215,94,.16)':'rgba(196,154,92,.20)');
yg.addColorStop(1,'rgba(0,0,0,0)');x.save();x.translate(q.x,q.y);x.scale(1,.82);
x.fillStyle=yg;x.beginPath();x.arc(0,0,235,0,7);x.fill();x.restore()}
for(let i=0;i<5;i++){x.strokeStyle=i%2?'rgba(90,140,70,.55)':'rgba(120,170,85,.5)';
x.lineWidth=11;x.lineCap='round';x.beginPath();
x.moveTo(q.x-166,q.y+78+i*18);x.quadraticCurveTo(q.x-112,q.y+70+i*18,q.x-58,q.y+78+i*18);x.stroke()}
x.fillStyle='#c8b088';x.beginPath();
x.moveTo(q.x-34,q.y+165);x.lineTo(q.x-22,q.y+34);
x.lineTo(q.x+22,q.y+34);x.lineTo(q.x+34,q.y+165);x.closePath();x.fill();
for(let i=0;i<6;i++)outEllipse(q.x+(outHash(i,p)-.5)*30,q.y+52+i*20,15,8,
'rgba(90,70,50,.35)')}
function drawRichPlot(d,p,q){const occ=outOcc892(d,p);
const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
const pal=OUT_PAL[d-1];
if(!window.__plotBand857)drawRichPlotGround900(d,p,q);
/* fence with gate gap at bottom center */
/* v587 plot fence rounded corners + open entrance, no hard frame */
x.strokeStyle='#9a7448';x.lineWidth=7;x.lineJoin='round'; /* v714 warm timber fence, no dark grey grid */
x.beginPath();x.roundRect(q.x-165,q.y-165,330,330,26);x.stroke();
x.fillStyle=pal.g;x.beginPath();x.ellipse(q.x,q.y+165,48,12,0,0,7);x.fill();
/* v668 fence tapered posts follow rounded yard; 330 wide leaves a real
   lane between neighbouring plots instead of a 10px squeeze. */
for(let px=q.x-165;px<=q.x+165;px+=46){
outPoly([[px-6,q.y-150],[px-4,q.y-180],[px+4,q.y-180],[px+6,q.y-150]],'#8a6844');
if(Math.abs(px-q.x)>48)outPoly([[px-6,q.y+180],[px-4,q.y+150],[px+4,q.y+150],[px+6,q.y+180]],'#8a6844')}
for(let py=q.y-165;py<=q.y+165;py+=46){
outPoly([[q.x-178,py+6],[q.x-150,py+4],[q.x-150,py-4],[q.x-178,py-6]],'#8a6844');
outPoly([[q.x+150,py+6],[q.x+178,py+4],[q.x+178,py-4],[q.x+150,py-6]],'#8a6844')}
/* sign board */
outLine([[q.x+133,q.y+158],[q.x+133,q.y+96]],11,'#5a4030');
outPoly([[q.x+82,q.y+66],[q.x+186,q.y+62],[q.x+182,q.y+106],[q.x+86,q.y+110]],'#a87f52');
if(window.__plotBand857&&(mine||occ||dist(q.x,q.y,hero.x,hero.y)<520))label(q.x+134,q.y+86,'قطعه '+fa(p),'#fff2c4',19,true); /* v829 no duplicate far labels */
const building253=mine&&S.houseBuild&&!S.houseBuild.complete&&S.houseBuild.type;
if((occ||mine)&&!building253&&(mine?myPlot().type:occ.house_type)>0){const t=(mine?myPlot().type:occ.house_type)||0 /* v744 empty plot is not a finished cabin */; /* v283 one house entity: construction stage replaces finished house, never both */
const size=Math.min(330,300+Math.min(19,t-1)*4) /* v744 house never overlaps neighbours */;
x.fillStyle='rgba(0,0,0,.30)';x.beginPath();x.moveTo(q.x-size*.42,q.y+26);x.lineTo(q.x+size*.42,q.y+26);x.lineTo(q.x+size*.42+72,q.y+62);x.lineTo(q.x-size*.42+72,q.y+62);x.closePath();x.fill();
outShadow(q.x,q.y+30,size*.44);
/* v591 house stone foundation tapered + individual stones */
outPoly([[q.x-size*.42,q.y+40],[q.x-size*.38,q.y+14],[q.x+size*.38,q.y+14],[q.x+size*.42,q.y+40]],'#6d6257');
for(let px=q.x-size*.38;px<q.x+size*.36;px+=36)outEllipse(px+14,q.y+27,17,7,'#857768');
if(plateReady(houseAtlas)){const col=(t-1)%5,row=Math.floor((t-1)/5);
x.save();if(hero.y<q.y+26&&hero.y>q.y-size&&Math.abs(hero.x-q.x)<size*.42)x.globalAlpha=.42; /* v902 hero readable behind house, exactly city/settlement piece */
x.drawImage(houseAtlas,col*200,row*200,200,200,
q.x-size/2,q.y-size+34,size,size);x.restore()}
else{ /* v622 loading house body: tapered walls, tiled roof, arch door, warm windows */
outPoly([[q.x-size*.38,q.y+22],[q.x-size*.32,q.y-size*.48],[q.x+size*.32,q.y-size*.48],[q.x+size*.38,q.y+22]],t>=16?'#e8dcc4':'#c8a878');
outPoly([[q.x-size*.46,q.y-size*.44],[q.x,q.y-size*.86],[q.x+size*.46,q.y-size*.44],[q.x+size*.34,q.y-size*.34],[q.x,q.y-size*.68],[q.x-size*.34,q.y-size*.34]],t>=16?'#2b1d4a':'#a84a32');
outPoly([[q.x-34,q.y+22],[q.x-30,q.y-72],[q.x,q.y-104],[q.x+30,q.y-72],[q.x+34,q.y+22]],'#3a2818');
for(const wx of[-size*.22,size*.22])outEllipse(q.x+wx,q.y-size*.28,24,30,'#ffd75e')}
x.strokeStyle='rgba(255,215,94,.8)';x.lineWidth=4;
x.beginPath();x.ellipse(q.x,q.y+42,58,18,0,0,7);x.stroke();
if(!window.__plotBand857)label(q.x,q.y-size-6,(mine?'🏠 خانهٔ تو — ':'🏡 '+(occ?occ.hero_name+' — ':''))+
HOUSE_TYPES[t-1],'#ffe9a8',21,true)}
if((occ||mine)&&(mine?myPlot().type:occ.house_type)>0&&dist(hero.x,hero.y,q.x,q.y)<760&&typeof drawEnvSpriteAt==='function'){
if(window.__plotBand857===true){drawEnvSpriteAt('lantern',q.x-138,q.y+112,86,d*3+p);drawEnvSpriteAt(d%2?'flower':'stone',q.x+112,q.y+132,78,d*5+p);
drawEnvSpriteAt('bench',q.x-118,q.y+58,92,d+p);drawEnvSpriteAt('barrel',q.x+128,q.y+64,76,d*7+p);
drawEnvSpriteAt('lantern',q.x-64,q.y+158,80,d*17+p);drawEnvSpriteAt('lantern',q.x+64,q.y+158,80,d*19+p)} /* v894 yard gate lantern pair, gate/path centre open */
else if(window.__plotBand857===false){drawEnvSpriteAt(d%3===0?'bush':d%3===1?'flower':'grass',q.x-142,q.y-96,84,d*11+p);
drawEnvSpriteAt(d%2?'grass':'flower',q.x+142,q.y-96,80,d*13+p)}} /* v893 lived-in yard: bench/barrel front band, garden back band, near only, FPS kept */
if(!((occ||mine)&&(mine?myPlot().type:occ.house_type)>0)&&!building253){outEllipse(q.x,q.y+34,72,24,'rgba(0,0,0,.25)');
if(!window.__plotBand857&&(mine||dist(q.x,q.y,hero.x,hero.y)<520))label(q.x,q.y-18,'قطعه '+fa(p)+' — زمین خالی','rgba(255,242,196,.95)',20,true);
/* empty plot stays empty; sparse props live outside plots */}}
drawOutside=function(cam){const vx0=cam.x-cam.viewW/2-260,
vx1=cam.x+cam.viewW/2+260,vy0=cam.y-cam.viewH/2-320,
vy1=cam.y+cam.viewH/2+260;
drawGround(vx0,vy0,vx1,vy1);
drawRoads(vx0,vy0,vx1,vy1);
drawWater(vx0,vy0,vx1,vy1);
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
if(dist(hero.x,hero.y,r.x+r.w/2,r.y+300)<1100)label(r.x+r.w/2,r.y+300,'🏡 منطقه '+fa(d)+' — '+DISTRICTS[d-1][0]+
' — ۱۰۰ خانه','#ffe9a8',30,true)}
/* v900 near plot ground under hero/NPCs, before depth entities */
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0-700||r.x>vx1+700||r.y+r.h<vy0-700||r.y>vy1+700)continue;
for(let p=1;p<=100;p++){const q=plotPos(d,p);
if(q.x<vx0||q.x>vx1||q.y<vy0||q.y>vy1)continue;
if(dist(hero.x,hero.y,q.x,q.y)<=760)drawRichPlotGround900(d,p,q)}}
const ents=[];
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0-700||r.x>vx1+700||r.y+r.h<vy0-700||r.y>vy1+700)continue;
{const ls=outLandmarkSpot669(d);ents.push({y:ls[1]+150,x:ls[0],f:()=>drawLandmark(d)}) /* v865 landmark depth at piece base */} /* v701 landmark depth at its real baseline */
for(let p=1;p<=100;p++){const q=plotPos(d,p);
if(q.x<vx0||q.x>vx1||q.y<vy0||q.y>vy1)continue;
if(dist(hero.x,hero.y,q.x,q.y)>760)ents.push({y:q.y+40,x:q.x,f:()=>drawRichPlot(d,p,q)}); /* v892 far plot drawn once, FPS */
else{ents.push({y:q.y+40,x:q.x,f:()=>drawRichPlotBand855(d,p,q,false)});
ents.push({y:q.y+165,x:q.x,f:()=>drawRichPlotBand855(d,p,q,true)})} /* v855 front fence/sign depth over hero behind it */}}
/* sparse detailed props: env-props-v235 */
if(OUT_W/2>vx0-1100&&OUT_W/2<vx1+1100&&OUT_H/2>vy0-1100&&OUT_H/2<vy1+1100){
ents.push({y:OUT_H/2+150,x:OUT_W/2,f:drawPlazaFountain864});
for(let i=0;i<8;i++){const a=i*Math.PI/4,
sx=OUT_W/2+Math.cos(a)*520,sy=OUT_H/2+Math.sin(a)*360;
ents.push({y:sy+74,x:sx,f:()=>drawPlazaStall864(i,sx,sy)})}} /* v864 each stall depth-sorted at own base */
for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)}); /* v674 stall keepers */
if(typeof CATS!=='undefined')for(const c of CATS)if(c.scene==='outside')ents.push({y:c.y,x:c.x,f:()=>drawCat(c)}); /* v893 living outside cats depth-sorted */
for(const rp of remotePlayers.values())if(rp.scene===scene)
ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
if(S.houseBuild&&myPlot()&&!S.houseBuild.complete&&S.houseBuild.type){const cq=plotPos(S.houseBuild.district,S.houseBuild.plot);if(Math.abs(cq.x-hero.x)<1200&&Math.abs(cq.y-hero.y)<1200)ents.push({y:cq.y+40,x:cq.x,f:()=>{if(typeof drawConstruction253==='function')drawConstruction253()}})} /* v891 construction depth entity, hero behind/in front correctly */
ents.push({y:hero.y,x:hero.x,f:()=>{drawHeroRing();drawHero(heroAlpha)}});
ents.push({y:hero.y+16,x:hero.x,f:drawCompanion});
  ents.push(...envDepthEntities(cam)); /* v289 */
ents.push({y:districtRect(2).y+1300,x:districtRect(2).x+2900,f:drawWaterfall866});ents.push({y:districtRect(7).y+1470,x:districtRect(7).x+2000,f:drawBridge866}); /* v892 bridge/waterfall own depth, bridge no longer sorted by waterfall */
try{if(window.__depthExtra852)ents.push(...window.__depthExtra852())}catch(e){} /* v900 one depth piece cannot kill hero/labels */
ents.push({y:OUT_H-420+20,x:OUT_W/2,f:()=>{ /* v859 actual gate piece, depth-sorted */
const gx=OUT_W/2,gy=OUT_H-420;outShadow(gx,gy+14,170);
if(outGatePlate859&&plateReady(outGatePlate859)){
  x.save();if(hero.y<gy-40&&Math.abs(hero.x-gx)<280)x.globalAlpha=.42; /* v902 gate fade exactly city/settlement piece */
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
  x.drawImage(outGatePlate859,575,18,245,222,gx-280,gy-488,560,508);
  x.restore()}
x.strokeStyle='rgba(255,215,94,.9)';x.lineWidth=6;x.beginPath();x.ellipse(gx,gy+28,82,22,0,0,7);x.stroke();
label(gx,gy-540,'🏰 دروازه برگشت به شهر خاکستر','#ffd75e',28,true)}});
ents.sort((a,b)=>a.y-b.y).forEach(e=>{try{e.f()}catch(err){}})}; /* v900 entity isolation: hero/labels survive a bad piece */
function outLandmarkSpot669(d){const r=districtRect(d),cx=r.x+r.w/2;
const spots={1:[r.x+1500,r.y+1500],2:[r.x+1500,r.y+1500],3:[r.x+2000,r.y+1300],
4:[r.x+2000,r.y+1300],5:[r.x+2000,r.y+1300],6:[r.x+1700,r.y+8200],
7:[r.x+2300,r.y+4000],8:[r.x+2000,r.y+1300],9:[r.x+1800,r.y+1500],
10:[cx,r.y+1300]};return spots[d]}
function outLandmarkSolid669(px,py){const d=outDistrictAt(px,py);
const[qx,qy]=outLandmarkSpot669(d),dx=px-qx,dy=py-qy;
const ell=(cx,cy,rx,ry)=>((px-cx)/rx)**2+((py-cy)/ry)**2<1;
if(d===1)return ell(qx+565,qy+105,145,42); /* v866 drawn boat hull; pier deck walkable */
if(d===2)return dist(px,py,qx-430,qy+90)<26||dist(px,py,qx+430,qy+70)<24||(Math.abs(dx)<330&&dy>78&&dy<152); /* v866 blossom garden front band, path around open */
if(d===3)return Math.abs(dx)<270&&dy>52&&dy<142; /* v865 mine piece front band */
if(d===4)return Math.abs(dx)<300&&dy>52&&dy<142; /* v865 ruins piece front band */
if(d===5)return Math.abs(px-(qx+620))<300&&dy>72&&dy<162&&!(Math.abs(px-(qx+620))<52&&dy>110); /* v865 barn front, entrance open, crop rows open */
if(d===6)return ell(qx+180,qy+315,150,44)||ell(qx+560,qy+385,150,44); /* v866 drawn boat hulls; harbour pier walkable */
if(d===7)return Math.abs(dx)<240&&dy>72&&dy<162&&!(Math.abs(dx)<52&&dy>110); /* v865 mill front, door open */
if(d===8)return Math.abs(dx)<110&&dy>72&&dy<162; /* v865 tower base only */
if(d===9)return ell(qx-260,qy+105,190,52)||ell(qx+300,qy+105,150,48); /* v866 crystal bases only, path between open */
return Math.abs(dx)<320&&dy>62&&dy<152&&!(Math.abs(dx)<56&&dy>100)} /* v865 crown front, entrance open */
const _outPrevSolid=solidAt;
solidAt=function(px,py){if(scene!=='outside')return _outPrevSolid(px,py);
if(px<120||px>OUT_W-120||py<120||py>OUT_H-120)return true;
if(outInWater(px,py)&&!outOnBridge(px,py))return true;
{const r7=districtRect(7);if(Math.abs(Math.abs(px-(r7.x+2000))-120)<18&&Math.abs(py-(r7.y+1140))<340)return true} /* v857 drawn bridge rails solid, deck open */
{const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;if(Math.abs(px-wx)<300&&py>wy-90&&py<wy+132)return true} /* v892 waterfall cliff front band only, no huge invisible wall, path around/behind open */
/* v667 central fountain basin ellipse only; plaza ring around it open,
   and each of the eight stall counters is its own footprint. */
if(((px-OUT_W/2)/196)**2+((py-(OUT_H/2+78))/84)**2<1)return true; /* v864 basin of drawn fountain piece only, ring path open */
for(let i=0;i<8;i++){const a=i*Math.PI/4,
sx=OUT_W/2+Math.cos(a)*520,sy=OUT_H/2+Math.sin(a)*360;
if(Math.abs(px-sx)<112&&py>sy+16&&py<sy+80)return true} /* v864 drawn stall counter footprint */
if(outLandmarkSolid669(px,py))return true; /* v669 */
/* v849 return-gate columns are real bodies; hero stood on one */
for(const s of[-154,154])
  if(Math.abs(px-(OUT_W/2+s))<42&&py>OUT_H-420-90&&py<OUT_H-420+20)return true; /* v859 gate pillar base footprint only, centre + behind open */
for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<21)return true; /* v674 keeper body */
const pq=plotAt(px,py);
if(pq&&Math.abs(px-pq.x)<=178&&Math.abs(py-pq.y)<=178){
/* v668 plot fence segments block, bottom gate gap stays open; the lane
   between neighbouring fences is real walking space. */
const fx=Math.abs(px-pq.x),fy=py-pq.y;
/* v855 fence collision follows the drawn rounded rect (r26),
   bottom gate gap open; sign post is a real footprint */
{const cx=Math.max(fx-139,0),cy=Math.max(Math.abs(fy)-139,0);
const rd=Math.hypot(cx,cy);
if(Math.abs(rd-26)<10&&!(fy>140&&fx<48))return true;
if(dist(px,py,pq.x+133,pq.y+150)<16)return true}
const occ=outOcc892(pq.district,pq.plot);
const mine=myPlot()&&myPlot().district===pq.district&&myPlot().plot===pq.plot;
/* house front-wall band only, natural entrance step open, yard and
   behind-house ground stay walkable under the depth-sorted house. */
if((occ||mine)&&(mine?myPlot().type:occ.house_type)>0&&(dist(px,py,pq.x-138,pq.y+112)<15||dist(px,py,pq.x+112,pq.y+132)<14||dist(px,py,pq.x-118,pq.y+58)<30||dist(px,py,pq.x+128,pq.y+64)<22||dist(px,py,pq.x-64,pq.y+158)<15||dist(px,py,pq.x+64,pq.y+158)<15))return true; /* v894 drawn yard lantern/flower/bench/barrel + gate lantern footprints, garden soft, gate/path open */
const building891=mine&&S.houseBuild&&!S.houseBuild.complete&&S.houseBuild.type;
if(((occ||mine)&&(mine?myPlot().type:occ.house_type)>0||building891)&&fx<170&&fy>-34&&fy<38&&!(fx<48&&fy>8))return true} /* v891 construction front band solid, entrance/yard/behind open; empty plot no invisible house */
return false};
