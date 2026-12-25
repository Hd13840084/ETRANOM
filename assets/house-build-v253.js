/* v253: real five-stage construction flow. Claiming a plot no longer grants
   a finished cabin and upgrading no longer finishes instantly: the carpenter
   records a plan, each stage has its own materials, materials can be
   delivered gradually and saved on the plot, and only a complete stage can
   be built. Server state is mirrored through v253 RPCs when available;
   local save remains the offline fallback. */
function houseBuildState253(){
  const m=myPlot();if(!m)return null;
  if(!S.houseBuild||S.houseBuild.district!==m.district||S.houseBuild.plot!==m.plot){
    S.houseBuild={district:m.district,plot:m.plot,type:0,stage:5,delivered:{},complete:true};
  }
  S.houseBuild.delivered=S.houseBuild.delivered||{};
  return S.houseBuild;
}
async function houseRpc253(fn,args){
  if(!supabase||!currentUser)return null;
  try{const r=await supabase.rpc(fn,args||{});return r.error?null:r.data}catch(e){return null}
}
function houseStageName253(stage){
  return['پی و زمین','اسکلت و ستون‌ها','دیوارها و پنجره‌ها','سقف و ورودی','نما، حیاط و تزئین'][stage-1];
}
function houseMatsText253(type,stage){
  return houseStageMats(type,stage).map(m=>m.name+' '+fa(m.n)).join('، ');
}
showCarpenter=function(d,p){
  const b=houseBuildState253();
  let h='<h2>🪚 نجار بیرون شهر</h2><div class="sub">قطعه '+plotFa959(d,p)+' از ۱۰ در '+DISTRICTS[d-1][0]+
    ' مال توست. یکی از ۲۰ ساختمان را انتخاب کن؛ ساخت در <b>۵ مرحله</b> است و مواد هر مرحله جداست. تحویل تدریجی روی قطعه ذخیره می‌شود و می‌توانی بین مرحله‌ها مکث کنی.</div>';
  const current=myPlot()&&myPlot().type?myPlot().type:0;
  for(let t=1;t<=20;t++){
    const locked=S.lv<houseLevel(t),done=t<=current&&(!b||b.complete);
    h+='<div class="item"><b>'+fa(t)+'. '+HOUSE_TYPES[t-1]+'</b> — سطح '+fa(houseLevel(t))+
      ' — 🪙 '+fa(houseCost(t))+(t>Math.max(current,1)?' (هزینه ارتقا 🪙 '+fa(houseCost(t)-houseCost(Math.max(current,1)))+')':'')+(done?' — ساخته‌شده':'')+
       '<div class="sub">مرحله ۱ '+houseStageName253(1)+': '+houseMatsText253(t,1)+'؛ مواد هر ۵ مرحله بعد از انتخاب جدا نشان داده می‌شود.</div>'+ /* v1048 compact carpenter list: 20 rows, no 100 material lines lagging the tap */
      (done?'':'<button class="btn" onclick="chooseHouseType253('+d+','+p+','+t+')">'+(locked?'انتخاب این نقشه — سطح '+fa(houseLevel(t))+' لازم است':'انتخاب این نقشه')+'</button>') /* v1046 every one of the 20 answers the tap; locked explains level instead of no button */+
      (locked?'<div class="sub">سطح لازم را نداری.</div>':'')+'</div>';
  }
  openPanel(h+closeBtn);
};
async function chooseHouseType253(d,p,t){
  if(S.lv<houseLevel(t))return toast('سطح '+fa(houseLevel(t))+' لازم است.');
  const b=houseBuildState253();
  if(b&&!b.complete&&b.type&&b.type!==t)return toast('اول ساخت فعلی را کامل کن؛ نقشه وسط ساخت عوض نمی‌شود.');
  S.houseBuild={district:d,plot:p,type:t,stage:0,delivered:{},complete:false,startedAt:Date.now()};
  save();
  await houseRpc253('etranom_house_build_choose_v253',{p_type:t});
  showHouseBuild253(d,p);
}
chooseHouseType=chooseHouseType253;
function showHouseBuild253(d,p){
  const b=houseBuildState253();
  if(!b||!b.type||b.complete)return showCarpenter(d,p);
  const stage=b.stage+1,mats=houseStageMats(b.type,stage);
  let h='<h2>🏗️ ساخت '+HOUSE_TYPES[b.type-1]+' — مرحله '+fa(stage)+' از ۵</h2>'+
    '<div class="sub"><b>'+houseStageName253(stage)+'</b><br>مواد همین مرحله را تدریجی به انبار ساخت قطعه تحویل بده؛ پیشرفت ذخیره می‌شود.</div>';
  let complete=true,canDeliver=false;
  for(const m of mats){
    const got=Math.min(m.n,b.delivered[m.key]||0),have=matHave(m.key);
    if(got<m.n)complete=false;
    if(got<m.n&&have>0)canDeliver=true;
    h+='<div class="item">'+m.name+': تحویل‌شده '+fa(got)+' / '+fa(m.n)+' — در کوله '+fa(have)+'</div>';
  }
  h+='<div class="sub">مواد مرحله‌های بعد: '+
    [1,2,3,4,5].filter(s=>s>stage).map(s=>'مرحله '+fa(s)+': '+houseMatsText253(b.type,s)).join('<br>')+'</div>';
  if(canDeliver)h+='<div class="row"><button class="btn" onclick="deliverHouseMats253('+d+','+p+')">📦 تحویل مواد موجود به قطعه</button></div>';
  h+='<div class="row"><button class="btn gold" '+(complete?'':'disabled')+
    ' onclick="buildHouseStage253('+d+','+p+')">🏗️ ساخت مرحله '+fa(stage)+'</button></div>';
  if(!complete)h+='<div class="sub">مواد از نبرد و منطقه‌های خطر جمع می‌شود؛ هر مرحله فهرست جدا دارد.</div>';
  openPanel(h+closeBtn);
}
showHouseBuild=showHouseBuild253;
async function deliverHouseMats253(d,p){
  const b=houseBuildState253();if(!b)return toast('ساخت فعالی روی این قطعه نیست؛ اول پیش نجار نقشه را انتخاب کن.');if(b.complete)return toast('ساخت این خانه تمام شده است.'); /* v456 house feedback */
  const stage=b.stage+1;let moved=0;
  for(const m of houseStageMats(b.type,stage)){
    const need=m.n-(b.delivered[m.key]||0),take=Math.max(0,Math.min(need,matHave(m.key)));
    if(take>0){matTake(m.key,take);b.delivered[m.key]=(b.delivered[m.key]||0)+take;moved+=take;
      await houseRpc253('etranom_house_build_deliver_v253',
        {p_stage:stage,p_material:m.key,p_amount:take});}
  }
  if(!moved)return toast('ماده‌ای برای تحویل نداری.');
  hud();save();toast('📦 مواد به انبار ساخت قطعه تحویل شد.');showHouseBuild253(d,p);
}
async function buildHouseStage253(d,p){
  const b=houseBuildState253();if(!b)return toast('ساخت فعالی روی این قطعه نیست؛ اول پیش نجار نقشه را انتخاب کن.');if(b.complete)return toast('ساخت این خانه تمام شده است.'); /* v456 house feedback */
  const stage=b.stage+1,mats=houseStageMats(b.type,stage);
  if(!mats.every(m=>(b.delivered[m.key]||0)>=m.n))return toast('مواد این مرحله کامل تحویل نشده است.');
  b.stage=stage;b.delivered={};b.builtAt=Date.now();
  if(b.stage>=5){b.complete=true;if(myPlot())myPlot().type=b.type;
    await houseRpc253('etranom_house_build_finish_v253',{p_type:b.type});
  }else await houseRpc253('etranom_house_build_stage_v253',{p_stage:b.stage});
  hud();save();toast('🏗️ مرحله '+fa(b.stage)+' از ۵ ساخته شد!');
  if(b.complete)showPlot(d,p);else showHouseBuild253(d,p);
}
buildHouseStage=buildHouseStage253;
const _showPlot253=showPlot;
showPlot=function(d,p){
  const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
  if(mine){const b=houseBuildState253();
    if(b&&!b.complete)return showHouseBuild253(d,p);
    if(!myPlot().type)return showCarpenter(d,p);
  }
  return _showPlot253(d,p);
};
const _claimPlot253=claimPlot;
claimPlot=async function(d,p){
  if(typeof isCanonicalPlot959==='function'&&
     !isCanonicalPlot959(d,p))
    return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
  if(S.coins<houseCost(1))return toast('سکه کافی نیست.');
  const r=await outsideRpc('etranom_outside_claim_v217',{p_district:d,p_plot:p,p_name:profileName});
  if(!r)return toast('خرید قطعه انجام نشد؛ سکه‌ات کم نشده است.'); /* v461 claim feedback */
  S.coins-=houseCost(1);S.plot={district:d,plot:p,type:0};
  S.houseBuild={district:d,plot:p,type:0,stage:5,delivered:{},complete:true};
  if(!S.ashHome)S.ashHome={lv:1,ember:10};
  hud();save();loadOutsidePlots();
  toast('🏡 قطعه مال تو شد؛ حالا پیش نجار نقشه ساختمان را انتخاب کن.');
  showCarpenter(d,p);
};
upgradeHouse=async function(){
  const m=myPlot();if(!m)return toast('هنوز قطعه‌ای نداری؛ اول در بیرون شهر قطعه بخر.'); /* v456 house feedback */
  const b=houseBuildState253();
  if(b&&!b.complete)return showHouseBuild253(m.district,m.plot);
  if((m.type||0)>=20)return toast('👑 قصر تاج خاکستر؛ بالاتر از این نیست.');
  return showCarpenter(m.district,m.plot);
};
/* Stage-specific construction entity: foundation, posts, walls, roof and
   finished facade rise in order, with scaffold, crane, workers' dust and a
   contact shadow. It replaces the plain brown rectangle from v231. */
function drawConstruction253(){
  if(scene==='outside'&&S.houseBuild&&myPlot()&&!S.houseBuild.complete&&S.houseBuild.type){
    const b=S.houseBuild,q=plotPos(b.district,b.plot);
    if(dist(hero.x,hero.y,q.x,q.y)<=950){
      const st=b.stage,prog=b.builtAt?clamp((Date.now()-b.builtAt)/4000,0,1):1;
      x.save();x.translate(q.x,q.y);
      /* v596-v599 construction screenshot standard: individual tapered
         stones, timber posts, plank walls, arched openings, tiled roof,
         diagonal scaffold and a log on the crane; no flat rectangles. */
      const poly=(pts,fill,stroke)=>{x.beginPath();pts.forEach((pt,i)=>i?x.lineTo(pt[0],pt[1]):x.moveTo(pt[0],pt[1]));x.closePath();x.fillStyle=fill;x.fill();if(stroke){x.strokeStyle=stroke;x.lineWidth=3;x.stroke()}};
      x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(10,12,205,42,0,0,7);x.fill();
      poly([[-172,2],[-158,-20],[158,-20],[176,2],[150,14],[-148,14]],'#6d6d78','#4c4c55');
      for(let i=0;i<8;i++){const sx=-154+i*40;poly([[sx,-4],[sx+7,-17],[sx+34,-17],[sx+38,-4],[sx+30,7],[sx+6,7]],i%2?'#8a8a96':'#7b7b88','#555560')}
      if(st>=1){for(const px of[-145,-72,0,72,145])poly([[px-9,0],[px-6,-190],[px+6,-190],[px+9,0]],'#7a5a38','#543b21');
        poly([[-158,-184],[-148,-200],[148,-200],[158,-184],[146,-176],[-146,-176]],'#8a683f','#543b21');
        x.strokeStyle='rgba(84,59,33,.8)';x.lineWidth=5;
        for(const px of[-145,-72,0,72,145]){x.beginPath();x.moveTo(px,-150);x.lineTo(px+(px<0?34:-34),-184);x.stroke()}}
      if(st>=2){poly([[-154,0],[-146,-150],[146,-150],[154,0]],'#a87c4f','#6d4a2a');
        x.strokeStyle='rgba(93,64,35,.55)';x.lineWidth=3;
        for(let py=-132;py<0;py+=22){x.beginPath();x.moveTo(-150,py);x.lineTo(150,py);x.stroke()}
        for(let px=-116;px<=116;px+=58){x.beginPath();x.moveTo(px,-148);x.lineTo(px+(px<0?-4:4),0);x.stroke()}
        poly([[-30,0],[-30,-78],[-16,-104],[16,-104],[30,-78],[30,0]],'#5d4023','#3d2814');
        x.fillStyle='#ffd75e';x.beginPath();x.arc(17,-48,4,0,7);x.fill();
        for(const wx of[-88,88]){poly([[wx-27,-82],[wx-27,-118],[wx,-136],[wx+27,-118],[wx+27,-82]],'#ffe9a8','#6d4a2a');
          x.strokeStyle='#6d4a2a';x.lineWidth=3;x.beginPath();x.moveTo(wx,-134);x.lineTo(wx,-84);x.moveTo(wx-25,-104);x.lineTo(wx+25,-104);x.stroke()}}
      if(st>=3){poly([[-186,-146],[-168,-164],[0,-272],[168,-164],[186,-146],[150,-136],[0,-232],[-150,-136]],'#5d3a2c','#3a241c');
        x.strokeStyle='rgba(255,214,170,.35)';x.lineWidth=4;
        for(let i=0;i<5;i++){const t=i/5;x.beginPath();x.moveTo(-168+168*t,-160-104*t);x.lineTo(168-168*t,-160-104*t);x.stroke()}
        poly([[-24,-238],[24,-238],[30,-196],[-30,-196]],'#7b4a35','#3a241c')}
      if(st>=4){poly([[-164,-28],[-154,-40],[154,-40],[164,-28],[148,-18],[-148,-18]],'#c9a86a','#8a683f');
        for(const lx of[-118,118]){x.fillStyle='#3a2c1c';x.beginPath();x.ellipse(lx,-104,10,14,0,0,7);x.fill();
          x.fillStyle='#ffd75e';x.beginPath();x.arc(lx,-104,6,0,7);x.fill()}
        for(const fx of[-132,-104,104,132]){x.fillStyle='#5d8a4a';x.beginPath();x.ellipse(fx,-8,17,9,0,0,7);x.fill();
          x.fillStyle='#ffb7d5';for(let i=0;i<4;i++){x.beginPath();x.arc(fx-9+i*6,-13-(i%2)*4,3,0,7);x.fill()}}}
      x.strokeStyle='#5d4023';x.lineWidth=7;x.lineCap='round';
      for(const sx of[-188,188]){x.beginPath();x.moveTo(sx,2);x.lineTo(sx*.96,-310);x.stroke();
        x.lineWidth=4;x.beginPath();x.moveTo(sx,-40);x.lineTo(sx*.82,-170);x.moveTo(sx,-170);x.lineTo(sx*.82,-300);x.stroke();x.lineWidth=7}
      x.beginPath();x.moveTo(-188,-310);x.lineTo(188,-310);x.stroke();
      const cx=Math.sin(T*.8)*120;
      x.strokeStyle='#3a2c1c';x.lineWidth=3;
      x.beginPath();x.moveTo(cx,-310);x.lineTo(cx,-224);x.stroke();
      poly([[cx-42,-212],[cx-34,-226],[cx+34,-226],[cx+42,-212],[cx+32,-202],[cx-32,-202]],'#6b4a2c','#3d2814');
      x.fillStyle='#c9a86a';x.beginPath();x.ellipse(cx-36,-214,6,8,0,0,7);x.fill();
      for(let i=0;i<7;i++){const q2=((T*.7+i/7)%1);
        x.fillStyle='rgba(240,230,210,'+(.28*(1-q2)*prog)+')';x.beginPath();
        x.ellipse(-130+i*43,-q2*52,11+q2*24,5+q2*8,0,0,7);x.fill();}
      x.restore();
      label(q.x,q.y-345,'🏗️ '+HOUSE_TYPES[b.type-1]+' — مرحله '+fa(st)+' از ۵','#ffd75e',21,true);
    }
  }
}
window.__houseBuild253=function(){const b=S.houseBuild;
  return b?{type:b.type,stage:b.stage,complete:!!b.complete,
    delivered:Object.assign({},b.delivered)}:null};
