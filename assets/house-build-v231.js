/* v231 five-stage house building (Eron): buy plot, carpenter chooses one of
   20 house types, bring materials to the plot, build stage by stage 1..5
   with scaffold/crane/dust construction animation on the plot. */
function houseStageMats(type,stage){
  const k=type*stage;
  return[{key:'wood',name:'🪵 چوب',n:6+k*2},{key:'stone',name:'🪨 سنگ',n:4+k},
    {key:'skin',name:'🔥 پوست خاکستر',n:1+Math.floor(k/3)},
    ...(stage>=4?[{key:'iron',name:'⛓️ آهن سرد',n:2+type}]:[]),
    ...(stage===5&&type>=15?[{key:'shard',name:'💎 تکه روح',n:1+Math.floor(type/5)}]:[])]}
function matHave(key){if(key==='skin')return S.skin||0;
  if(key==='shard')return (S.loot&&S.loot.shard)||0;
  return (S.mats&&S.mats[key])||0}
function matTake(key,n){if(key==='skin')S.skin-=n;
  else if(key==='shard')S.loot.shard-=n;
  else{S.mats=S.mats||{};S.mats[key]-=n}}
const _battleVictoryHooks231=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_battleVictoryHooks231)_battleVictoryHooks231(mob,ee);
  S.mats=S.mats||{wood:0,stone:0,iron:0};
  S.mats.wood+=1+Math.floor(Math.random()*3);S.mats.stone+=Math.floor(Math.random()*3);
  if((mob.region||1)>=3&&Math.random()<.5)S.mats.iron+=1;save()};
function showCarpenter(d,p){
  let h='<h2>🪚 نجار بیرون شهر</h2><div class="sub">قطعه '+fa(p)+' در '+DISTRICTS[d-1][0]+
  ' مال توست. کدام‌یک از ۲۰ ساختمان را می‌سازی؟ خانه در <b>۵ مرحله</b> ساخته می‌شود؛ مواد هر مرحله را به قطعه می‌آوری و همان مرحله ساخته می‌شود.</div>';
  for(let t=1;t<=20;t++)h+='<div class="row"><button class="btn" onclick="chooseHouseType('+d+','+p+','+t+')">'+
    fa(t)+'. '+HOUSE_TYPES[t-1]+' — سطح '+fa(houseLevel(t))+' — 🪙 '+fa(houseCost(t))+'</button></div>';
  openPanel(h+closeBtn)}
function chooseHouseType(d,p,t){if(S.lv<houseLevel(t))return toast('سطح '+fa(houseLevel(t))+' لازم است.');
  S.houseBuild={district:d,plot:p,type:t,stage:0};save();showHouseBuild(d,p)}
function showHouseBuild(d,p){const b=S.houseBuild;
  if(!b||b.district!==d||b.plot!==p)return showCarpenter(d,p);
  const stage=b.stage+1;
  if(b.stage>=5){openPanel('<h2>🏰 '+HOUSE_TYPES[b.type-1]+'</h2><div class="sub">خانه‌ات در ۵ مرحله کامل ساخته شد.</div>'+
    '<div class="row"><button class="btn gold" onclick="showAshHome()">🔥 خانه خاکستر من</button></div>'+closeBtn);return}
  const mats=houseStageMats(b.type,stage);
  let h='<h2>🏗️ ساخت '+HOUSE_TYPES[b.type-1]+' — مرحله '+fa(stage)+' از ۵</h2>'+
    '<div class="sub">'+['پی و زمین','اسکلت و ستون‌ها','دیوارها','سقف و پنجره‌ها','نما و حیاط و تزئین'][stage-1]+
    '<br>مواد را به قطعه بیاور؛ با تحویل همه، همین مرحله با انیمیشن ساخت بالا می‌رود.</div>';
  for(const m of mats)h+='<div class="item">'+m.name+': '+fa(matHave(m.key))+' / '+fa(m.n)+'</div>';
  const ok=mats.every(m=>matHave(m.key)>=m.n);
  h+='<div class="row"><button class="btn gold" '+(ok?'':'disabled')+
    ' onclick="buildHouseStage('+d+','+p+')">🏗️ تحویل مواد و ساخت مرحله '+fa(stage)+'</button></div>';
  if(!ok)h+='<div class="sub">مواد از نبرد هیولاها و منطقه‌های خطر جمع می‌شود: چوب، سنگ، آهن سرد، پوست خاکستر و تکه روح.</div>';
  openPanel(h+closeBtn)}
function buildHouseStage(d,p){const b=S.houseBuild;if(!b)return;
  const mats=houseStageMats(b.type,b.stage+1);
  if(!mats.every(m=>matHave(m.key)>=m.n))return toast('مواد کافی نیست.');
  for(const m of mats)matTake(m.key,m.n);
  b.stage++;b.builtAt=Date.now();hud();save();
  toast('🏗️ مرحله '+fa(b.stage)+' از ۵ ساخته شد!');
  if(b.stage>=5&&myPlot()){myPlot().type=b.type;save()}
  closePanel()}
const _showPlot231=showPlot;
showPlot=function(d,p){const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
  if(mine&&(!S.houseBuild||S.houseBuild.stage<5))return showHouseBuild(d,p);
  return _showPlot231(d,p)};
/* construction animation on the plot: scaffold, crane, dust, rising walls */
const _drawHero231=drawHero;
drawHero=function(alpha){_drawHero231(alpha);
  if(scene!=='outside'||!S.houseBuild||!myPlot())return;
  const b=S.houseBuild,q=plotPos(b.district,b.plot);
  if(dist(hero.x,hero.y,q.x,q.y)>900)return;
  const st=b.stage,prog=b.builtAt?clamp((Date.now()-b.builtAt)/4000,0,1):1;
  x.save();x.translate(q.x,q.y);
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(0,8,190,42,0,0,7);x.fill();
  const hgt=(40+st*46)*prog;
  x.fillStyle='#8a6238';x.fillRect(-150,-hgt,300,hgt);
  x.fillStyle='#a87c4f';for(let i=0;i<st;i++)x.fillRect(-150,-40-i*46,300,8);
  x.strokeStyle='#5d4023';x.lineWidth=7;
  for(const sx of[-160,160]){x.beginPath();x.moveTo(sx,0);x.lineTo(sx,-300);x.stroke()}
  x.beginPath();x.moveTo(-160,-300);x.lineTo(160,-300);x.stroke();
  const cx=Math.sin(T*.8)*110;
  x.strokeStyle='#3a2c1c';x.lineWidth=3;x.beginPath();x.moveTo(cx,-300);x.lineTo(cx,-210);x.stroke();
  x.fillStyle='#6b4a2c';x.fillRect(cx-34,-210,68,16);
  for(let i=0;i<7;i++){const q2=((T*.7+i/7)%1);
    x.fillStyle='rgba(240,230,210,'+(.3*(1-q2))+')';x.beginPath();
    x.ellipse(-120+i*40,-q2*46,10+q2*22,5+q2*8,0,0,7);x.fill()}
  x.restore();
  label(q.x,q.y-330,'🏗️ '+HOUSE_TYPES[b.type-1]+' — مرحله '+fa(st)+' از ۵','#ffd75e',21,true)};
