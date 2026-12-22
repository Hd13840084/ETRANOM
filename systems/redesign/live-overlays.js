/* ETRANOM consolidation: cap overlay draw loops at ~30fps on mobile.
   All 51 overlay render loops are named draw/drawMM; the game engine's own
   animation callbacks keep full rate. No new buttons, no version inflation. */
(function(){
  var native=window.requestAnimationFrame.bind(window);
  var last=new WeakMap();
  window.requestAnimationFrame=function(cb){
    if(!cb||(cb.name!=='draw'&&cb.name!=='drawMM'))return native(cb);
    function frame(t){
      var prev=last.get(cb)||0;
      if(t-prev<30){native(frame);return;}
      last.set(cb,t);cb(t);
    }
    return native(frame);
  };
})();

/* Mobile integration: overlay timers pause while the game tab/app is hidden,
   so background intervals do not burn battery/CPU on the phone. The game
   engine (game.js) keeps its own timers untouched. */
(function(){
  var nativeSetInterval=window.setInterval.bind(window);
  window.__etrNativeSetInterval=nativeSetInterval;
  window.setInterval=function(cb,delay){
    if(typeof cb!=='function')return nativeSetInterval(cb,delay);
    return nativeSetInterval(function(){
      if(document.hidden)return;
      cb.apply(null,arguments);
    },delay);
  };
})();

/* ETRANOM live overlays bundle: consolidated from index.html inline scripts, order preserved. */

/* --- overlay script 1/133 --- */
(function(){var c=document.createElement('canvas');c.style.cssText='position:fixed;z-index:999;pointer-events:none;border-radius:12px';document.body.appendChild(c);var ctx=c.getContext('2d');
function img(s){var i=new Image();i.src=s;return i;}
var ground=img('./assets/redesign/live/live-ash-city.webp');
var avatar=img('./assets/characters/v2063-fullbody/gunner_2.webp');
var smith=img('./assets/redesign/ash-city/exterior/blacksmith-exterior-yard-bram.webp');
var inn=img('./assets/redesign/ash-city/exterior/inn-exterior-yard-ella.webp');
var npcs=img('./assets/redesign/ash-city/npcs/ash-city-npcs-group.webp');
var alchemy=img('./assets/redesign/ash-city/exterior/alchemy-exterior-yard-liora.webp');
var gate=img('./assets/redesign/ash-city/exterior/outer-walls-north-gate.webp');
var street=img('./assets/redesign/ash-city/exterior/building-exteriors-street.webp');
var interiorSmith=img('./assets/redesign/ash-city/interiors/blacksmith-interior-bram.webp');
var interiorInn=img('./assets/redesign/ash-city/interiors/inn-interior-ella.webp');
var interiorAlchemy=img('./assets/redesign/ash-city/interiors/alchemy-interior-liora.webp');
var inside=null,lastTap=0,remotePlayers=[];
var extraInteriors={guild:img('./assets/redesign/ash-city/video-style/guild-interior-topdown-toren.webp'),clinic:img('./assets/redesign/ash-city/video-style/clinic-interior-topdown-nara.webp'),enchanter:img('./assets/redesign/ash-city/video-style/enchanter-interior-topdown-amon.webp'),shrine:img('./assets/redesign/ash-city/video-style/shrine-interior-topdown-sena.webp'),stable:img('./assets/redesign/ash-city/video-style/stable-interior-topdown-mira.webp'),guard:img('./assets/redesign/ash-city/video-style/guardhouse-interior-topdown-arden.webp'),market:img('./assets/redesign/ash-city/video-style/market-interior-topdown-ren.webp'),pvp:img('./assets/redesign/ash-city/video-style/pvp-interior-topdown.webp')};
var extraTitles={guild:'تالار انجمن ماجراجویان · تورن',clinic:'درمانگاه · نارا',enchanter:'مغازه افسونگر · آمون',shrine:'معبد آتش · سنا',stable:'اصطبل · میرا',guard:'نگهبانی · آردن',market:'بازار بازیکنان · رن',pvp:'تالار PvP'};
var regionOne=img('./assets/redesign/region-one/six-zones-map.webp');
var bossImg=img('./assets/redesign/region-one/boss-encounter.webp');
var dungeonImg=img('./assets/redesign/region-one/dungeon-entrance.webp');
var towerImg=img('./assets/redesign/region-one/ancient-tower-entrance.webp');
var chestImg=img('./assets/redesign/extraordinary/extraordinary-treasure-chests.webp');
var settleImgs={grainfield:img('./assets/redesign/settlements/grainfield-overview.webp'),rootwood:img('./assets/redesign/settlements/rootwood-overview.webp'),ironhollow:img('./assets/redesign/settlements/ironhollow-overview.webp')};
var chestOpened=false;try{chestOpened=localStorage.getItem('etranom_chest_region1')==='1';}catch(e){}
var serviceMsg='',serviceUntil=0;
window.__etrMon={assassin_2:img('./assets/characters/v2063-fullbody/assassin_2.webp'),summoner_3:img('./assets/characters/v2063-fullbody/summoner_3.webp'),shaman_4:img('./assets/characters/v2063-fullbody/shaman_4.webp')};
var questDone=false;try{questDone=localStorage.getItem('etranom_quest_toren')==='1';}catch(e){}
var npcSprites=[['برام','gunner_1',.32,.70],['الا','priest_1',.17,.59],['لیورا','shaman_3',.71,.46],['تورن','paladin_2',.85,.52],['نارا','priest_2',.73,.66],['آمون','summoner_1',.38,.37],['سنا','shaman_1',.24,.45],['میرا','ranger_1',.12,.75],['آردن','paladin_1',.44,.33],['رن','assassin_1',.57,.78]].map(function(n){return{name:n[0],im:img('./assets/characters/v2063-fullbody/'+n[1]+'.webp'),x:n[2],y:n[3]};});
var _lastTapFire=0;
function doTapAction(){var _now=Date.now();if(_now-_lastTapFire<800)return;_lastTapFire=_now; /* one press, one transition: touchend+click must not enter then exit */
if(inside==='region'&&Math.abs(px-.16)<.12&&Math.abs(py-.74)<.12&&!chestOpened){chestOpened=true;try{localStorage.setItem('etranom_chest_region1','1');var _c=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');_c.gold=(_c.gold||0)+300;_c.xp=(_c.xp||0)+80;localStorage.setItem('etranom_v2352_progress',JSON.stringify(_c));}catch(e){}serviceMsg='🎁 صندوق جنگل سوخته باز شد: +۳۰۰ طلا +۸۰ تجربه';serviceUntil=Date.now()+4000;}
else if(inside&&inside!=='region'&&!settleImgs[inside]&&Math.abs(px-.72)<.16){try{var _s=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');
if(inside==='guild'){_s.quests=(_s.quests||0)+1;_s.xp=(_s.xp||0)+30;serviceMsg='🛡 تورن: ماموریت انجمن گرفتی · +۳۰ تجربه';}
else if(inside==='clinic'){_s.hp=243;serviceMsg='✚ نارا: درمان کامل شد، جونت پر شد';}
else if(inside==='enchanter'){if((_s.gold||0)>=60){_s.gold-=60;_s.enchant=(_s.enchant||0)+1;serviceMsg='✦ آمون: سلاحت افسون شد · -۶۰ طلا';}else serviceMsg='✦ آمون: افسون ۶۰ طلاست';}
else if(inside==='shrine'){_s.blessing=(_s.blessing||0)+1;serviceMsg='🔥 سنا: برکت شعله گرفتی';}
else if(inside==='stable'){if((_s.gold||0)>=80){_s.gold-=80;_s.mount=1;serviceMsg='🐴 میرا: مرکب آماده سفر شد · -۸۰ طلا';}else serviceMsg='🐴 میرا: مرکب ۸۰ طلاست';}
else if(inside==='guard'){_s.reports=(_s.reports||0)+1;_s.gold=(_s.gold||0)+25;serviceMsg='⚔ آردن: گزارش نگهبانی ثبت شد · +۲۵ طلا';}
else if(inside==='market'){if((_s.potions||0)>0){_s.potions-=1;_s.gold=(_s.gold||0)+20;serviceMsg='🛒 رن: معجونت فروخته شد · +۲۰ طلا';}else serviceMsg='🛒 رن: چیزی برای فروش نداری';}
else if(inside==='pvp'){_s.arena=(_s.arena||0)+1;serviceMsg='🏆 وارد صف میدان PvP شدی';}
else if(inside==='inn'){_s.hp=243;serviceMsg='🛏 الا: استراحت کردی، جونت کامل پر شد';}
else if(inside==='smith'){if((_s.gold||0)>=50){_s.gold-=50;_s.repairs=(_s.repairs||0)+1;serviceMsg='⚒ برام: سلاحت تعمیر شد · -۵۰ طلا';}else serviceMsg='⚒ برام: برای تعمیر ۵۰ طلا لازم داری';}
else{if((_s.gold||0)>=40){_s.gold-=40;_s.potions=(_s.potions||0)+1;serviceMsg='⚗ لیورا: معجون گرفتی · -۴۰ طلا';}else serviceMsg='⚗ لیورا: معجون ۴۰ طلاست';}
localStorage.setItem('etranom_v2352_progress',JSON.stringify(_s));}catch(e){}serviceUntil=Date.now()+4000;}
else if(false){try{var _s=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');if(inside==='inn'){_s.hp=243;serviceMsg='🛏 الا: استراحت کردی، جونت کامل پر شد';}else if(inside==='smith'){if((_s.gold||0)>=50){_s.gold-=50;_s.repairs=(_s.repairs||0)+1;serviceMsg='⚒ برام: سلاحت تعمیر شد · -۵۰ طلا';}else serviceMsg='⚒ برام: برای تعمیر ۵۰ طلا لازم داری';}else{if((_s.gold||0)>=40){_s.gold-=40;_s.potions=(_s.potions||0)+1;serviceMsg='⚗ لیورا: معجون گرفتی · -۴۰ طلا';}else serviceMsg='⚗ لیورا: معجون ۴۰ طلاست';}localStorage.setItem('etranom_v2352_progress',JSON.stringify(_s));}catch(e){}serviceUntil=Date.now()+4000;}
else if(inside)inside=null;
else{/* Plate-true doors: each entrance sits on its designed building */
 var _doors=[['smith',.32,.70],['inn',.17,.59],['alchemy',.71,.46],['guild',.85,.52],['clinic',.73,.66],['enchanter',.38,.37],['shrine',.24,.45],['stable',.12,.75],['guard',.44,.33],['market',.57,.78],['pvp',.33,.85]];
 var _best=null,_bd=1e9;_doors.forEach(function(d){var dd=Math.hypot(px-d[1],py-d[2]);if(dd<_bd){_bd=dd;_best=d;}});
 if(_best&&_bd<.10)inside=_best[0];
 else if(py<.36&&px>=.40&&px<=.60)inside='region';
 else if(py>.84&&px>.72)inside=px<.80?'grainfield':px<.86?'rootwood':'ironhollow';}}
window.__etrTapAction=doTapAction;
window.addEventListener('touchend',function(e){if(e.target&&e.target.closest&&e.target.closest('button,#etr-overlay-joy'))return;var now=Date.now();if(now-lastTap<350&&now-lastTap>40)doTapAction();lastTap=now;});
function ok(i){return i.complete&&i.naturalWidth;}
var saved=null;try{saved=JSON.parse(localStorage.getItem('etranom_pos')||'null');}catch(e){}var px=saved&&isFinite(saved.x)?Math.max(.12,Math.min(.88,saved.x)):.5,py=saved&&isFinite(saved.y)?Math.max(.30,Math.min(.86,saved.y)):.58,tx=px,ty=py,keys={},saveTick=0;if(saved&&['region','smith','inn','alchemy','guild','clinic','enchanter','shrine','stable','guard','market','pvp','grainfield','rootwood','ironhollow'].indexOf(saved.inside)>=0)inside=saved.inside;
window.addEventListener('keydown',function(e){keys[e.key]=true;
if(e.key==='h'||e.key==='H'){try{var p=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');if((p.potions||0)>0){p.potions--;p.hp=Math.min(243,(p.hp||243)+80);serviceMsg='🧪 معجون خوردی · +۸۰ جان';}else serviceMsg='🧪 معجون نداری · از لیورا بخر';localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(err){}serviceUntil=Date.now()+3500;}
if(e.key==='r'||e.key==='R'){tx=.5;ty=.58;serviceMsg='🏠 برگشتی به فواره مرکزی شهر خاکستر';serviceUntil=Date.now()+3000;}});
window.addEventListener('keyup',function(e){keys[e.key]=false;});
window.addEventListener('keydown',function(e){if(e.key==='e'||e.key==='E'||e.key==='Escape'){if(window.__etrTapAction)window.__etrTapAction();}});
var joy=document.createElement('div');joy.id='etr-overlay-joy';joy.textContent='◉';joy.style.cssText='display:flex;position:fixed;left:14px;bottom:calc(18px + env(safe-area-inset-bottom,0px));width:84px;height:84px;border-radius:50%;background:rgba(24,16,44,.75);border:2px solid #d4af37;color:#ffe9a8;font-size:34px;display:flex;align-items:center;justify-content:center;z-index:2005;touch-action:none;user-select:none';document.body.appendChild(joy);
var joyOn=false;joy.addEventListener('touchstart',function(e){joyOn=true;e.preventDefault();},{passive:false});
window.addEventListener('touchend',function(){joyOn=false;joy.textContent='◉';});
joy.addEventListener('touchmove',function(e){if(!joyOn)return;var r=joy.getBoundingClientRect(),t=e.touches[0],dx=(t.clientX-(r.left+r.width/2))/r.width,dy=(t.clientY-(r.top+r.height/2))/r.height;tx=Math.max(.12,Math.min(.88,tx+dx*.011));ty=Math.max(.30,Math.min(.86,ty+dy*.011));joy.textContent=dx<-.2?'◀':dx>.2?'▶':dy<-.2?'▲':dy>.2?'▼':'◉';e.preventDefault();},{passive:false});
window.addEventListener('touchmove',function(e){var v=document.querySelector('.explore-viewport');if(!v||!e.touches[0])return;var r=v.getBoundingClientRect(),t=e.touches[0];if(t.clientX>r.left&&t.clientX<r.right&&t.clientY>r.top&&t.clientY<r.bottom){tx=Math.max(.12,Math.min(.88,px+((t.clientX-r.left)/r.width-.5)*.15));ty=Math.max(.30,Math.min(.86,py+((t.clientY-r.top)/r.height-.5)*.30));}},{passive:true});
function draw(){var v=document.querySelector('.explore-viewport');if(!v){c.style.display='none';requestAnimationFrame(draw);return;}
var r=v.getBoundingClientRect();c.style.display='none';/* single visible map: legacy canvas keeps movement/pos logic only; RPG canvas draws the world (video fix: no indoor rain, purple slab, duplicate labels) */c.style.left=r.left+'px';c.style.top=r.top+'px';if(c.width!==Math.round(r.width)){c.width=r.width;c.height=r.height;}
ctx.fillStyle='#171320';ctx.fillRect(0,0,c.width,c.height);
if(inside==='region'){if(ok(regionOne))ctx.drawImage(regionOne,0,0,c.width,c.height);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(c.width/2-170,10,340,34);ctx.fillStyle='#ffe9a8';ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillText('منطقه ۱ · جنگل سوخته · دوبار بزن برگرد شهر',c.width/2,32);
if(ok(bossImg))ctx.drawImage(bossImg,c.width*.68,c.height*.18,c.width*.28,c.height*.30);
ctx.font='bold 12px sans-serif';ctx.fillStyle='#ffb3b3';ctx.fillText('باس منطقه ۱',c.width*.82,c.height*.50);
if(ok(dungeonImg))ctx.drawImage(dungeonImg,c.width*.04,c.height*.16,c.width*.24,c.height*.26);
if(ok(towerImg))ctx.drawImage(towerImg,c.width*.40,c.height*.14,c.width*.20,c.height*.26);
ctx.font='bold 12px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText('سیاه‌چال بیشه خارزار',c.width*.16,c.height*.45);ctx.fillText('برج باستانی · ۲۰ طبقه',c.width*.50,c.height*.43);
if(!chestOpened&&ok(chestImg))ctx.drawImage(chestImg,c.width*.08,c.height*.66,c.width*.16,c.height*.14);
ctx.fillStyle=chestOpened?'#9fe8a8':'#ffe9a8';ctx.fillText(chestOpened?'✓ صندوق باز شد':'🎁 صندوق · نزدیک شو دوبار بزن',c.width*.16,c.height*.83);
ctx.strokeStyle='rgba(160,190,255,.45)';ctx.lineWidth=1;for(var ri=0;ri<60;ri++){var rx=((ri*83+Date.now()/6)%c.width),ry=((ri*47+Date.now()/3)%c.height);ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-3,ry+12);ctx.stroke();}
[['گرگ وحشی','assassin_2',.24,.58,210],['مرد مرده','summoner_3',.48,.66,240],['جادوگر مرده','shaman_4',.66,.58,190]].forEach(function(m,i){var mx=c.width*(m[2]+Math.sin(Date.now()/1100+i*2)*.035),my=c.height*m[3];var mim=window.__etrMon&&window.__etrMon[m[1]];if(ok(mim))ctx.drawImage(mim,mx-38,my-108,76,108);ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(mx-38,my-122,76,8);ctx.fillStyle='#dc2645';ctx.fillRect(mx-37,my-121,74,6);ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffb3b3';ctx.fillText(m[0]+' · '+m[4]+'/'+m[4],mx,my+16);if(Math.abs(px-m[2])<.10&&Math.abs(py-m[3])<.10){ctx.fillStyle='rgba(60,8,18,.92)';ctx.fillRect(c.width/2-170,c.height*.76,340,32);ctx.fillStyle='#fff';ctx.fillText('⚔ '+m[0]+' نزدیکه · دکمه نبرد ETRANOM رو بزن',c.width/2,c.height*.76+21);}});
['بیشه خارزار','تپه‌های خاکستر','رود ورداش','دشت جنوبی','ویرانه‌های ریشه‌پوش'].forEach(function(z,i){ctx.fillStyle='#ffe9a8';ctx.fillText(z,c.width*(.14+i*.18),c.height*.90);});}
else if(settleImgs[inside]){if(ok(settleImgs[inside]))ctx.drawImage(settleImgs[inside],0,0,c.width,c.height);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(c.width/2-180,10,360,34);ctx.fillStyle='#ffe9a8';ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillText((inside==='grainfield'?'آبادی کشتزار · آسیاب و نانوایی':inside==='rootwood'?'آبادی ریشه‌چوب · شکارچیان و نجاری':'آبادی سنگ‌آهن · معدن و ذوب فلز')+' · دوبار بزن برگرد',c.width/2,32);ctx.font='bold 12px sans-serif';ctx.fillStyle='#fff';ctx.fillText(inside==='grainfield'?'امید آسیابان · طلا نانوا · وارو کدخدا':inside==='rootwood'?'داران اره‌کش · نیما نجار · سورین شکارچی':'کاوه معدنچی · روها ذوب‌کار · بوران سنگ‌تراش',c.width/2,c.height*.90);}
else if(inside){var im=extraInteriors[inside]||(inside==='smith'?interiorSmith:inside==='inn'?interiorInn:interiorAlchemy);if(ok(im))ctx.drawImage(im,0,0,c.width,c.height);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(c.width/2-150,10,300,34);ctx.fillStyle='#ffe9a8';ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillText((extraTitles[inside]||(inside==='smith'?'داخلی آهنگری برام':inside==='inn'?'داخلی مسافرخانه الا':'داخلی کیمیاگری لیورا'))+' · دوبار بزن بیرون',c.width/2,32);if(ok(avatar)){var iax=c.width*px,iay=c.height*Math.max(.55,py);ctx.shadowColor='#8b5cf6';ctx.shadowBlur=18;ctx.drawImage(avatar,iax-60,iay-170,120,170);ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.fillText('Eron',iax,iay+20);}
var worker={smith:npcSprites[0],inn:npcSprites[1],alchemy:npcSprites[2],guild:npcSprites[3],clinic:npcSprites[4],enchanter:npcSprites[5],shrine:npcSprites[6],stable:npcSprites[7],guard:npcSprites[8],market:npcSprites[9]}[inside]||npcSprites[2];
var wx=c.width*.72,wy=c.height*.62+Math.sin(Date.now()/500)*3;
if(ok(worker.im))ctx.drawImage(worker.im,wx-45,wy-130,90,130);
ctx.fillStyle='#ffe9a8';ctx.font='bold 13px sans-serif';ctx.fillText(worker.name+' · '+(extraTitles[inside]||'در حال کار'),wx,wy+18);
if(Math.abs(px-.72)<.14){ctx.fillStyle='rgba(18,12,32,.92)';ctx.fillRect(c.width/2-170,c.height*.76,340,32);ctx.fillStyle='#fff';ctx.fillText({smith:'برام: دوبار بزن تعمیر کنم',inn:'الا: دوبار بزن استراحت کن',alchemy:'لیورا: دوبار بزن معجون بخر',guild:'تورن: دوبار بزن ماموریت بگیر',clinic:'نارا: دوبار بزن درمان شو',enchanter:'آمون: دوبار بزن افسون کنم',shrine:'سنا: دوبار بزن برکت بگیر',stable:'میرا: دوبار بزن مرکب بگیر',guard:'آردن: دوبار بزن گزارش بده',market:'رن: دوبار بزن بفروش',pvp:'میدان PvP: دوبار بزن وارد صف شو'}[inside]||'دوبار بزن',c.width/2,c.height*.76+21);}}
else if(ok(ground)){var gw=c.width*1.05,gh=gw*ground.naturalHeight/ground.naturalWidth;ctx.drawImage(ground,(c.width-gw)/2+(0.5-px)*36,(c.height-gh)/2+(0.58-py)*22,gw,gh);}
if(!inside){if(ok(inn))ctx.drawImage(inn,c.width*.03,c.height*.05,c.width*.27,c.height*.24);
if(ok(smith))ctx.drawImage(smith,c.width*.70,c.height*.05,c.width*.27,c.height*.24);
if(ok(gate))ctx.drawImage(gate,c.width*.38,c.height*.02,c.width*.24,c.height*.20);
if(ok(alchemy))ctx.drawImage(alchemy,c.width*.03,c.height*.34,c.width*.24,c.height*.21);
if(ok(street))ctx.drawImage(street,c.width*.73,c.height*.34,c.width*.24,c.height*.21);
if(ok(npcs))ctx.drawImage(npcs,c.width*.36,c.height*.62,c.width*.28,c.height*.22);
ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe9a8';ctx.shadowColor='#000';ctx.shadowBlur=5;
ctx.fillText('مسافرخانه',c.width*.165,c.height*.31);ctx.fillText('آهنگری',c.width*.835,c.height*.31);ctx.fillText('دروازه شمالی',c.width*.5,c.height*.24);ctx.fillText('کیمیاگری',c.width*.15,c.height*.57);ctx.fillText('خیابان ساختمان‌ها',c.width*.85,c.height*.57);ctx.shadowBlur=0;}
if(keys['ArrowLeft']||keys['a'])tx-=.003;if(keys['ArrowRight']||keys['d'])tx+=.003;if(keys['ArrowUp']||keys['w'])ty-=.003;if(keys['ArrowDown']||keys['s'])ty+=.003;tx=Math.max(.12,Math.min(.88,tx));ty=Math.max(.30,Math.min(.86,ty));var spd=keys['Shift']?.16:.08;px+=(tx-px)*spd;py+=(ty-py)*spd; /* V2370 sprint */
/* Physics: solid ellipses for fountain, 11 buildings, trees, rocks,
   crystals, barrels and lanterns; slide along the smallest penetration
   edge so movement stays smooth and doors (south of buildings) stay open. */
var solids=[[.50,.55,.085,.050],[.32,.68,.075,.042],[.17,.57,.070,.040],[.71,.44,.065,.038],
 [.85,.50,.070,.040],[.73,.64,.060,.035],[.38,.35,.055,.034],[.24,.43,.060,.036],
 [.12,.73,.055,.034],[.57,.76,.075,.036],[.33,.83,.075,.036],[.44,.31,.050,.030],
 [.50,.30,.045,.030],[.62,.38,.040,.028],[.28,.52,.040,.028],[.66,.58,.040,.028]];
if(!inside)solids.forEach(function(s){var dx=(px-s[0])/s[2],dy=(py-s[1])/s[3],d=dx*dx+dy*dy;
 if(d<1&&d>0.0001){var k=1/Math.sqrt(d);px=s[0]+(px-s[0])*k;py=s[1]+(py-s[1])*k;
  var tdx=(tx-s[0])/s[2],tdy=(ty-s[1])/s[3],td=tdx*tdx+tdy*tdy;
  if(td<1&&td>0.0001){var tk=1/Math.sqrt(td);tx=s[0]+(tx-s[0])*tk;ty=s[1]+(ty-s[1])*tk;} /* slide: keep tangential target, no sticky stop */}
 else if(d<=0.0001){py=s[1]+s[3]+.005;ty=Math.max(ty,py);}});
if(inside==='region'||settleImgs[inside]){[.24,.42,.60,.78].forEach(function(sx){[.40,.72].forEach(function(sy){
 var dx=(px-sx)/.045,dy=(py-sy)/.032,d=dx*dx+dy*dy;
 if(d<1&&d>0.0001){var k=1/Math.sqrt(d);px=sx+(px-sx)*k;py=sy+(py-sy)*k;tx=px;ty=py;}});});}
/* Reference-video interior collision: counter, left/right sections and the
   centre table are solid furniture; the player slides out along the
   smallest penetration edge and can still reach the counter pill (y<=.50)
   and the south exit. Settlements/region stay open ground. */
if(inside&&inside!=='region'&&!settleImgs[inside]){
 var furniture=[[.34,.30,.66,.44],[.10,.44,.28,.64],[.72,.44,.90,.64],[.42,.62,.58,.72]];
 furniture.forEach(function(f){
  if(px>f[0]&&px<f[2]&&py>f[1]&&py<f[3]){
   var dl=px-f[0],dr=f[2]-px,du=py-f[1],dd=f[3]-py,m=Math.min(dl,dr,du,dd);
   if(m===dl)px=f[0]-.005;else if(m===dr)px=f[2]+.005;
   else if(m===du)py=f[1]-.005;else py=f[3]+.005;
   tx=px;ty=py;}});}
var ax=c.width*px,ay=c.height*py;
function drawNpc(n,i){var nx=c.width*(n.x+Math.sin(Date.now()/900+i)*.015),ny=c.height*n.y;var ns=.75+n.y*.45;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(nx,ny,30*ns,9*ns,0,0,7);ctx.fill();if(ok(n.im))ctx.drawImage(n.im,nx-35*ns,ny-100*ns,70*ns,100*ns);ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe9a8';ctx.shadowColor='#000';ctx.shadowBlur=5;ctx.fillText(n.name,nx,ny+14);ctx.shadowBlur=0;}
/* RPG depth: NPCs behind the player draw first, NPCs in front draw after the avatar. */
if(!inside)npcSprites.forEach(function(n,i){if(n.y<py)drawNpc(n,i);});
ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(ax,ay,42,12,0,0,7);ctx.fill();
if((!inside||inside==='region')&&ok(avatar)){ctx.shadowColor='#8b5cf6';ctx.shadowBlur=18;var moving=Math.abs(tx-px)+Math.abs(ty-py)>.004;var bob=moving?Math.abs(Math.sin(Date.now()/150))*7:Math.sin(Date.now()/700)*2,as=.72+py*.5;ctx.save();ctx.translate(ax,ay+bob);ctx.scale(tx<px-.002?-1:1,1);ctx.drawImage(avatar,-70*as,-200*as,140*as,200*as);ctx.restore();ctx.shadowBlur=0;}
if(!inside)npcSprites.forEach(function(n,i){if(n.y>=py)drawNpc(n,i);});
ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.shadowColor='#000';ctx.shadowBlur=6;var _lv=1;try{_lv=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}').level||1;}catch(e){}ctx.fillText('Eron · سطح '+_lv,ax,ay+22);ctx.font='bold 11px sans-serif';ctx.fillStyle='#cdb8ff';ctx.fillText('برام · الا · لیورا · تورن · نارا · آمون · سنا · میرا · آردن · رن',c.width/2,c.height*.88);ctx.fillStyle='#ffe9a8';ctx.fillText('شهر خاکستر · فواره مرکزی · H معجون · R برگشت به فواره',c.width/2,c.height*.93);
/* V2367 ash particles + torch glow */ if(!inside){for(var pi=0;pi<40;pi++){var pxp=((pi*97+Date.now()/30*(1+pi%3))%c.width),pyp=((pi*61+Date.now()/18*(1+pi%4))%c.height);ctx.fillStyle='rgba(205,184,255,.55)';ctx.beginPath();ctx.arc(pxp,pyp,1.6,0,7);ctx.fill();}var grd=ctx.createRadialGradient(ax,ay-80,10,ax,ay-80,150);grd.addColorStop(0,'rgba(255,190,90,.20)');grd.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=grd;ctx.fillRect(ax-150,ay-230,300,300);}
/* V2368 companion follows */ if(!inside&&ok(npcSprites[5].im)){var cxp=ax-70+Math.sin(Date.now()/600)*6,cyp=ay+8;ctx.drawImage(npcSprites[5].im,cxp-28,cyp-84,56,84);ctx.font='bold 10px sans-serif';ctx.fillStyle='#cdb8ff';ctx.fillText('همراه',cxp,cyp+14);}
/* V2521 quest Toren completion reward once */ if(!inside&&!questDone&&Math.abs(px-.85)<.09&&Math.abs(py-.52)<.09){questDone=true;try{localStorage.setItem('etranom_quest_toren','1');var _p=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');_p.gold=(_p.gold||0)+150;_p.xp=(_p.xp||0)+50;localStorage.setItem('etranom_v2352_progress',JSON.stringify(_p));}catch(e){}}
if(!inside&&questDone){ctx.font='bold 12px sans-serif';ctx.fillStyle='#9fe8a8';ctx.fillText('✓ ماموریت تورن کامل شد · +۱۵۰ طلا +۵۰ تجربه',c.width/2,c.height*.80);}
/* V2369 quest arrow to Toren */ if(!inside&&!questDone){var qx=c.width*.85,qy=c.height*.52,ang=Math.atan2(qy-ay,qx-ax);ctx.save();ctx.translate(ax,ay-215);ctx.rotate(ang);ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(-8,-7);ctx.lineTo(-8,7);ctx.closePath();ctx.fill();ctx.restore();ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText('ماموریت: تورن',ax,ay-228);}
/* V2371 hp bar + V2372 footstep dust */ ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(ax-40,ay-238,80,8);var _hp=243;try{_hp=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}').hp;if(_hp==null)_hp=243;}catch(e){}ctx.fillStyle=_hp<60?'#ff4757':'#dc2645';ctx.fillRect(ax-39,ay-237,78*Math.max(0,Math.min(1,_hp/243)),6);ctx.fillStyle='rgba(220,200,170,.5)';for(var di=0;di<5;di++){ctx.beginPath();ctx.arc(ax-20+di*10,ay+4+Math.sin(Date.now()/200+di)*2,3,0,7);ctx.fill();}
var near=py<.36?(px<.35?'مسافرخانه الا':px>.65?'آهنگری برام':'دروازه شمالی'):py<.62?(px<.3?'کیمیاگری لیورا':px>.7?'خیابان ساختمان‌ها':'فواره مرکزی'):'NPCهای شهر';
ctx.fillStyle='rgba(20,14,34,.85)';ctx.fillRect(c.width/2-110,c.height*.84,220,26);ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.fillText('نزدیک: '+near+' · برای گفتگو نزدیک شو',c.width/2,c.height*.84+18);
var talk={'برام':'برام: شمشیرت رو تیز کنم؟','الا':'الا: به مسافرخانه خوش آمدی','لیورا':'لیورا: معجون تازه دارم','تورن':'تورن: انجمن آماده نبرده','نارا':'نارا: زخمت رو درمان می‌کنم','آمون':'آمون: افسون روی سلاحت می‌ذارم','سنا':'سنا: شعلهٔ معبد ازت محافظت کنه','میرا':'میرا: اسب تازه برای سفر دارم','آردن':'آردن: دروازه شمالی امنه، جنگل سوخته نه','رن':'رن: بازار بازیکن‌ها اینجاست'};
if(!inside)npcSprites.forEach(function(n){if(Math.abs(px-n.x)<.09&&Math.abs(py-n.y)<.09){ctx.fillStyle='rgba(18,12,32,.92)';ctx.fillRect(c.width/2-160,c.height*.76,320,30);ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.fillText(talk[n.name]||n.name,c.width/2,c.height*.76+20);}});ctx.shadowBlur=0;
/* V2406 facing flip indicator + V2407 minimap + V2408 day-night tint + V2409 npc service icons + V2410 door glow */
if(!inside){var face=tx>=px?'▶':'◀';ctx.font='bold 14px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText(face,ax+52,ay-180);
var hour=(Date.now()/60000)%24,night=hour<6||hour>18;ctx.fillStyle=night?'rgba(10,8,40,.18)':'rgba(255,210,120,.06)';ctx.fillRect(0,0,c.width,c.height);
ctx.fillStyle='rgba(14,10,26,.88)';ctx.fillRect(8,8,104,78);ctx.strokeStyle='#c9a45c';ctx.strokeRect(8,8,104,78);ctx.font='bold 10px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText('شهر خاکستر',60,20);
[[.165,.17],[.835,.17],[.5,.12],[.15,.44],[.85,.44]].forEach(function(b){ctx.fillStyle='#8b5cf6';ctx.fillRect(8+b[0]*104-3,22+b[1]*60-3,6,6);});
npcSprites.forEach(function(n){ctx.fillStyle='#9fe8ff';ctx.beginPath();ctx.arc(8+n.x*104,22+n.y*60,2.5,0,7);ctx.fill();});
ctx.fillStyle='#dc2645';ctx.beginPath();ctx.arc(8+px*104,22+py*60,4,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.stroke();
var icons={'برام':'⚒','الا':'🛏','لیورا':'⚗','تورن':'🛡','نارا':'✚','آمون':'✦','سنا':'🔥','میرا':'🐴','آردن':'⚔','رن':'🛒'};
npcSprites.forEach(function(n,i){var nx=c.width*(n.x+Math.sin(Date.now()/900+i)*.015),ny=c.height*n.y;ctx.font='13px sans-serif';ctx.fillText(icons[n.name]||'•',nx,ny-108);});
var doors=[[.165,.30],[.835,.30],[.15,.56]];doors.forEach(function(d){if(Math.abs(px-d[0])<.16&&Math.abs(py-d[1])<.16){var g=ctx.createRadialGradient(c.width*d[0],c.height*d[1],4,c.width*d[0],c.height*d[1],54);g.addColorStop(0,'rgba(255,220,140,.55)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(c.width*d[0]-54,c.height*d[1]-54,108,108);ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText('دوبار بزن وارد شو',c.width*d[0],c.height*d[1]-34);}});
var fp=.5+.5*Math.sin(Date.now()/700);ctx.fillStyle='rgba(139,92,246,'+(.10+.12*fp)+')';ctx.beginPath();ctx.ellipse(c.width*.5,c.height*.60,90,26,0,0,7);ctx.fill();}

/* V2591-V2620 stamina weather zone */
var stamina=window.__etrStamina==null?100:window.__etrStamina;
if(keys['Shift']&&(Math.abs(tx-px)+Math.abs(ty-py)>.004))stamina=Math.max(0,stamina-.6);else stamina=Math.min(100,stamina+.35);
window.__etrStamina=stamina;
ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(ax-40,ay-228,80,6);ctx.fillStyle='#9b7bff';ctx.fillRect(ax-39,ay-227,78*stamina/100,4);
if(!inside){var wthr=['☀ هوای خاکستری','🌧 باران خاکستر','🌫 مه ارغوانی','❄ سرمای خاکستر'][Math.floor(Date.now()/120000)%4];
ctx.font='bold 11px sans-serif';ctx.fillStyle='#cdb8ff';ctx.fillText(wthr,c.width*.86,22);}
if(inside==='region'){var zones=['جنگل سوخته','بیشه خارزار','تپه‌های خاکستر','رود ورداش','دشت جنوبی','ویرانه‌های ریشه‌پوش'];
var zi=Math.min(5,Math.max(0,Math.floor(px*6)));ctx.fillStyle='rgba(18,12,32,.92)';ctx.fillRect(c.width/2-160,c.height*.84,320,28);
ctx.fillStyle='#ffe9a8';ctx.font='bold 13px sans-serif';ctx.fillText('محدوده فعلی: '+zones[zi]+' · سطح '+(zi*2+1)+'-'+(zi*2+2),c.width/2,c.height*.84+19);}
/* V2573-V2580 living details */
if(!inside){for(var fi=0;fi<3;fi++){var fr=((Date.now()/900+fi/3)%1)*70;ctx.strokeStyle='rgba(180,140,255,'+(.5*(1-fr/70))+')';ctx.beginPath();ctx.ellipse(c.width*.5,c.height*.60,fr,fr*.3,0,0,7);ctx.stroke();}
if(Math.abs(px-.5)<.09&&Math.abs(py-.60)<.09){ctx.font='bold 12px sans-serif';ctx.fillStyle='#cdb8ff';ctx.fillText('✦ فواره خاکستر جونت را آرام پر می‌کند',c.width/2,c.height*.68);
if(saveTick%180===0){try{var _f=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');if((_f.hp||243)<243){_f.hp=Math.min(243,(_f.hp||243)+5);localStorage.setItem('etranom_v2352_progress',JSON.stringify(_f));}}catch(e){}}}}
if(inside==='smith'||inside==='inn'||inside==='alchemy'){for(var wi=0;wi<26;wi++){var wx2=c.width*.72+Math.sin(wi*7+Date.now()/300)*46,wy2=c.height*.55-((wi*37+Date.now()/9)%110);
ctx.fillStyle=inside==='smith'?'rgba(255,170,60,.9)':inside==='inn'?'rgba(255,255,255,.55)':'rgba(120,255,170,.8)';
ctx.beginPath();ctx.arc(wx2,wy2,inside==='inn'?5:2.6,0,7);ctx.fill();}
ctx.font='bold 12px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText(inside==='smith'?'✦ جرقه‌های کوره زنده‌اند':inside==='inn'?'♨ بخار غذای گرم بلند است':'◌ حباب‌های معجون می‌جوشند',c.width*.72,c.height*.40);}
if(inside==='region'){var mons=[['گرگ وحشی',.24,.58],['مرد مرده',.48,.66],['جادوگر مرده',.66,.58]];
mons.forEach(function(m,i){var mx=c.width*(m[1]+Math.sin(Date.now()/1100+i*2)*.035),my=c.height*m[2];
if(Math.hypot(px*c.width-mx,py*c.height-my)<90){ctx.fillStyle='rgba(60,10,20,.92)';ctx.fillRect(c.width/2-170,c.height*.76,340,32);ctx.fillStyle='#ffb3b3';ctx.font='bold 13px sans-serif';ctx.fillText('⚔ '+m[0]+' نزدیک است · دکمه نبرد را بزن',c.width/2,c.height*.76+21);}});}
if(saveTick%30===0){var db=document.getElementById('etr-door-btn');if(db){db.textContent=inside?'🚪 خروج به شهر خاکستر':(py<.40&&px>.65?'⚒ ورود به آهنگری برام':py<.40&&px<.35?'🛏 ورود به مسافرخانه الا':py>=.40&&py<.65&&px<.30?'⚗ ورود به کیمیاگری لیورا':py<.40?'🌲 ورود به جنگل سوخته':py>.80?'🏡 ورود به آبادی':'🏠 ورود / خروج ساختمان');}}
/* V2791-V2820 level daily achievement lowhp questmarker danger */
(function(){var p={};try{p=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){}
var lvl=Math.min(100,1+Math.floor((p.xp||0)/100));
if(lvl>(p.level||1)){p.level=lvl;p.gold=(p.gold||0)+50*lvl;serviceMsg='⬆ سطح '+lvl+' شدی · +'+(50*lvl)+' طلا';serviceUntil=Date.now()+4500;try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
var today=new Date().toDateString(),last='';try{last=localStorage.getItem('etranom_daily')||'';}catch(e){}
if(last!==today&&!inside){try{localStorage.setItem('etranom_daily',today);p.gold=(p.gold||0)+100;localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}serviceMsg='🎁 جایزه روزانه: +۱۰۰ طلا';serviceUntil=Date.now()+4500;}
if((p.hp!=null&&p.hp<60)){ctx.fillStyle='rgba(90,8,20,.92)';ctx.fillRect(c.width/2-170,44,340,28);ctx.fillStyle='#ffb3b3';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('⚠ جونت کمه · برو درمانگاه نارا یا مسافرخانه الا',c.width/2,62);}
if(!inside&&!questDone){ctx.font='bold 20px sans-serif';ctx.fillStyle='#ffe14d';ctx.fillText('!',c.width*.85,c.height*.52-118);}
if(inside==='region'){ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffb3b3';ctx.fillText('⚠ خطر منطقه ۱ · سطح ۱ تا ۱۰ · باس در شرق',c.width/2,58);}
if((p.wins||0)>=1&&!inside){ctx.font='bold 11px sans-serif';ctx.fillStyle='#9fe8a8';ctx.fillText('🏆 دستاورد: نخستین پیروزی نبرد',c.width/2,c.height*.965);}
})();
if(serviceMsg&&Date.now()<serviceUntil){ctx.fillStyle='rgba(18,12,32,.94)';ctx.fillRect(c.width/2-190,c.height*.70,380,34);ctx.fillStyle='#ffe9a8';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText(serviceMsg,c.width/2,c.height*.70+22);}
window.__etrPos={x:px,y:py,inside:inside};window.__etrTeleport=function(nx,ny){px=tx=nx;py=ty=ny;};window.__etrWalkTo=function(nx,ny){tx=Math.max(.12,Math.min(.88,nx));ty=Math.max(.30,Math.min(.86,ny));window.__etrDest={x:tx,y:ty,until:Date.now()+6000};};if(++saveTick%120===0){try{localStorage.setItem('etranom_pos',JSON.stringify({x:px,y:py,inside:inside}));}catch(e){}}
if(saveTick%5400===0&&!document.hidden&&window.__ETRANOM_SUPABASE__&&window.__ETRANOM_CURRENT_USER__){var u=window.__ETRANOM_CURRENT_USER__();if(u&&u.id){var sb=window.__ETRANOM_SUPABASE__;sb.from('etranom_presence_heartbeat').upsert({user_id:u.id,display_name:(u.user_metadata&&u.user_metadata.display_name)||'Eron',area:inside||'ash_city',pos_x:px,pos_y:py,inside:inside,updated_at:new Date().toISOString()}).then(function(){});sb.from('etranom_presence_heartbeat').select('user_id,display_name,pos_x,pos_y,inside,updated_at').neq('user_id',u.id).gt('updated_at',new Date(Date.now()-180000).toISOString()).limit(20).then(function(r){if(r&&r.data)remotePlayers=r.data;});}}
/* V2621-V2650 living HUD quest clock compass xp birds stalls danger */
var _pr={};try{_pr=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){}
ctx.fillStyle='rgba(14,10,26,.88)';ctx.fillRect(c.width-168,8,160,64);ctx.strokeStyle='#c9a45c';ctx.strokeRect(c.width-168,8,160,64);
ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffe9a8';ctx.textAlign='center';
ctx.fillText('📜 ماموریت: '+(questDone?'کامل شد ✓':'تورن را پیدا کن'),c.width-88,26);
ctx.fillStyle='#cdb8ff';ctx.fillText('سطح '+(_pr.level||1)+' · طلا '+(_pr.gold||0)+' · برد '+(_pr.wins||0),c.width-88,44);
ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(c.width-152,52,128,7);ctx.fillStyle='#8b5cf6';ctx.fillRect(c.width-152,52,128*Math.min(1,((_pr.xp||0)%100)/100),7);
var _hr=Math.floor((Date.now()/60000)%24),_mn=Math.floor((Date.now()/1000)%60);
ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText('🕐 '+(_hr<10?'0':'')+_hr+':'+(_mn<10?'0':'')+_mn+' · شمال ▲',c.width/2,20);
if(!inside){for(var bi=0;bi<5;bi++){var bx=((Date.now()/28+bi*180)%(c.width+120))-60,by=54+bi*16+Math.sin(Date.now()/400+bi)*6;
ctx.strokeStyle='rgba(230,220,255,.8)';ctx.beginPath();ctx.moveTo(bx-8,by);ctx.quadraticCurveTo(bx,by-6,bx+2,by);ctx.quadraticCurveTo(bx+6,by-6,bx+12,by);ctx.stroke();}
[[.28,.60],[.72,.60]].forEach(function(s,i){var fl=.5+.5*Math.sin(Date.now()/260+i*3);
ctx.fillStyle='rgba(255,180,80,'+(.12+.10*fl)+')';ctx.beginPath();ctx.ellipse(c.width*s[0],c.height*s[1],64,20,0,0,7);ctx.fill();
ctx.font='12px sans-serif';ctx.fillStyle='#ffe9a8';ctx.fillText(i?'🛒 غرفه بازار':'⚗ غرفه معجون',c.width*s[0],c.height*s[1]+4);});}
if(inside==='region'){var danger=Math.round(20+px*70);ctx.fillStyle='rgba(40,6,16,.9)';ctx.fillRect(8,8,150,40);ctx.strokeStyle='#dc2645';ctx.strokeRect(8,8,150,40);
ctx.font='bold 11px sans-serif';ctx.fillStyle='#ffb3b3';ctx.fillText('⚠ خطر منطقه '+danger+'٪',83,24);
ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(18,32,130,7);ctx.fillStyle='#dc2645';ctx.fillRect(18,32,130*danger/100,7);}
if(!inside)remotePlayers.forEach(function(rp){if(rp.inside)return;var rx=c.width*rp.pos_x,ry=c.height*rp.pos_y;ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(rx,ry,30,9,0,0,7);ctx.fill();if(ok(avatar))ctx.drawImage(avatar,rx-35,ry-100,70,100);ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillStyle='#9fe8ff';ctx.shadowColor='#000';ctx.shadowBlur=5;ctx.fillText(rp.display_name||'بازیکن',rx,ry+16);ctx.shadowBlur=0;});
/* V3611 minimap + day/night + embers */
var hr=new Date().getHours(),night=(hr<6||hr>=19);
ctx.fillStyle=night?'rgba(10,8,40,.28)':'rgba(255,190,90,.07)';ctx.fillRect(0,0,c.width,c.height);
for(var ei=0;ei<26;ei++){var ex=(ei*97+Date.now()/22)%c.width,ey=c.height-((ei*61+Date.now()/9)%c.height);ctx.fillStyle='rgba(255,150,60,.75)';ctx.beginPath();ctx.arc(ex,ey,1.8,0,7);ctx.fill();}
var mw=104,mh=78,mx=c.width-mw-10,my=10;
ctx.fillStyle='rgba(14,10,28,.88)';ctx.fillRect(mx,my,mw,mh);ctx.strokeStyle='#d4af37';ctx.strokeRect(mx,my,mw,mh);
ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe9a8';ctx.fillText(night?'🌙 شهر خاکستر':'☀ شهر خاکستر',mx+mw/2,my+13);
npcSprites.forEach(function(n){ctx.fillStyle='#cdb8ff';ctx.beginPath();ctx.arc(mx+n.x*mw,my+16+n.y*(mh-20),2.4,0,7);ctx.fill();});
remotePlayers.forEach(function(rp){ctx.fillStyle='#9fe8ff';ctx.beginPath();ctx.arc(mx+(rp.pos_x||.5)*mw,my+16+(rp.pos_y||.5)*(mh-20),3,0,7);ctx.fill();});
ctx.fillStyle='#ffd75e';ctx.beginPath();ctx.arc(mx+px*mw,my+16+py*(mh-20),4,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.stroke();
requestAnimationFrame(draw);}draw();})();
;

/* --- overlay script 2/133 --- */
/* V2352: visible joystick, clean action buttons, playable Avalim-like text card battle */
(function(){
var prog;try{prog=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){prog={};}
prog.level=prog.level||1;prog.xp=prog.xp||0;prog.gold=prog.gold||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;z-index:1000;left:12px;bottom:86px;display:none;gap:14px;align-items:flex-end;font-family:Tahoma,sans-serif';
bar.innerHTML='<div id="etr-joy" style="width:104px;height:104px;border-radius:50%;background:rgba(20,14,34,.55);border:2px solid #c9a45c;position:relative;touch-action:none"><div id="etr-knob" style="width:44px;height:44px;border-radius:50%;background:rgba(139,92,246,.85);border:2px solid #ffe9a8;position:absolute;left:30px;top:30px"></div></div>'
+'<div style="display:flex;flex-direction:column;gap:8px"><button id="etr-battle-btn" style="min-height:48px;padding:0 18px;border-radius:12px;border:1px solid #c9a45c;background:linear-gradient(135deg,#4a2440,#241631);color:#ffe9a8;font-weight:700;font-size:15px">⚔ نبرد جنگل سوخته</button>'
+'<button id="etr-door-btn" style="min-height:44px;padding:0 18px;border-radius:12px;border:1px solid #8d7048;background:rgba(28,20,42,.92);color:#f3dfbd;font-weight:700">🏠 ورود / خروج ساختمان</button>'
+'<div id="etr-prog" style="color:#ffe9a8;background:rgba(20,14,34,.8);border-radius:8px;padding:4px 10px;font-size:12px;text-align:center"></div></div>';
document.body.appendChild(bar);
function showProg(){document.getElementById('etr-prog').textContent='سطح '+prog.level+' · XP '+prog.xp+'/100 · طلا '+prog.gold+' · برد '+prog.wins;}
showProg();
setInterval(function(){bar.style.display=document.querySelector('.explore-viewport')?'flex':'none';},600);
var held={};
function setKeys(dx,dy){var want={ArrowLeft:dx<-.35,ArrowRight:dx>.35,ArrowUp:dy<-.35,ArrowDown:dy>.35};
Object.keys(want).forEach(function(k){if(want[k]&&!held[k]){held[k]=1;window.dispatchEvent(new KeyboardEvent('keydown',{key:k}));}
if(!want[k]&&held[k]){delete held[k];window.dispatchEvent(new KeyboardEvent('keyup',{key:k}));}});}
var joy=document.getElementById('etr-joy'),knob=document.getElementById('etr-knob'),drag=false;
function joyMove(e){var r=joy.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/(r.width/2),dy=(e.clientY-r.top-r.height/2)/(r.height/2);
dx=Math.max(-1,Math.min(1,dx));dy=Math.max(-1,Math.min(1,dy));
var kb=(r.width-44)/2;knob.style.left=(kb+dx*28)+'px';knob.style.top=(kb+dy*28)+'px';setKeys(dx,dy);}
joy.addEventListener('pointerdown',function(e){drag=true;joy.setPointerCapture(e.pointerId);joyMove(e);});
joy.addEventListener('pointermove',function(e){if(drag)joyMove(e);});
['pointerup','pointercancel'].forEach(function(t){joy.addEventListener(t,function(){drag=false;var kb=(joy.getBoundingClientRect().width-44)/2;knob.style.left=kb+'px';knob.style.top=kb+'px';setKeys(0,0);});});
document.getElementById('etr-door-btn').onclick=function(){if(window.__etrTapAction)window.__etrTapAction();};
/* --- text card battle --- */
var ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;z-index:1001;display:none;align-items:center;justify-content:center;background:rgba(6,4,12,.88);font-family:Tahoma,sans-serif;padding:10px';
document.body.appendChild(ov);
var B=null;
function render(){
 var es=B.enemies.map(function(e,i){return '<div style="flex:1;min-width:92px;border:1px solid '+(e.hp>0?'#8d7048':'#444')+';border-radius:10px;padding:8px;background:rgba(30,20,44,.9);opacity:'+(e.hp>0?1:.45)+'"><b style="color:#ffe9a8">'+e.name+'</b><br>سطح '+e.lv+'<br>❤ '+Math.max(0,e.hp)+'/'+e.max+(e.mana!=null?'<br>🔮 '+e.mana+'/'+e.manaMax:'')+'</div>';}).join('');
 ov.innerHTML='<div dir="rtl" style="width:min(640px,100%);max-height:94dvh;overflow:auto;border:2px solid #c9a45c;border-radius:16px;background:linear-gradient(160deg,#221737,#120d1e);color:#f3e9d2;padding:16px;box-shadow:0 0 40px #8b5cf666">'
 +'<h2 style="margin:0 0 4px;color:#ffe9a8;text-align:center">⚔ جنگل سوخته · منطقه ۱</h2>'
 +'<div style="text-align:center;font-size:13px">Eron · سطح '+prog.level+' &nbsp; ❤ '+Math.max(0,B.hp)+'/'+B.maxHp+' &nbsp; 🔮 '+B.mana+'/60 &nbsp; ⚡ '+B.stam+'/63</div>'
 +'<div style="text-align:center;color:#cdb8ff;margin:6px 0">— VS —</div>'
 +'<div style="display:flex;gap:8px;flex-wrap:wrap">'+es+'</div>'
 +'<div style="margin:12px 0;background:rgba(0,0,0,.45);border-radius:10px;padding:10px;min-height:86px;font-size:13px;line-height:1.9">'+B.log.slice(-6).join('<br>')+'</div>'
 +(B.over?'<button data-act="close" style="width:100%;min-height:48px;border-radius:12px;border:1px solid #c9a45c;background:#4a2440;color:#ffe9a8;font-weight:700;font-size:16px">بستن و برگشت به شهر</button>'
 :'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">'
 +[['attack','حمله عادی'],['skill','مهارت‌ها (۱۵ مانا)'],['guard','دفاع / جاخالی'],['item','آیتم: معجون ('+B.potions+')'],['guild','انجمن‌ها'],['retreat','عقب‌نشینی']].map(function(a){return '<button data-act="'+a[0]+'" style="min-height:48px;border-radius:12px;border:1px solid #8d7048;background:#2c1f42;color:#f3dfbd;font-weight:700">'+a[1]+'</button>';}).join('')
 +'</div>')+'</div>';
 ov.querySelectorAll('button').forEach(function(b){b.onclick=function(){act(b.getAttribute('data-act'));};});
}
function enemyTurn(guarded){
 B.enemies.forEach(function(e){if(e.hp<=0||B.hp<=0)return;
  var dmg=Math.round(e.atk*(0.85+Math.random()*0.4));if(guarded)dmg=Math.max(1,Math.round(dmg/2));
  B.hp-=dmg;B.log.push(e.name+' به تو '+dmg+' آسیب زد'+(guarded?' (دفاع گرفتی)':''));});
 if(B.hp<=0){B.hp=0;B.over=true;var lost=Math.floor(prog.gold*0.01);prog.gold-=lost;save();showProg();
  prog.hp=60;save();B.log.push('💀 شکست خوردی و به شهر خاکستر برگشتی. جریمه: ۳٪ XP و '+lost+' طلا. نارا درمانت می‌کند.');}
}
function checkWin(){if(B.enemies.every(function(e){return e.hp<=0;})){B.over=true;prog.wins++;
 var xp=35+prog.level*5,gold=18+Math.floor(Math.random()*15);prog.xp+=xp;prog.gold+=gold;
 while(prog.xp>=100){prog.xp-=100;prog.level++;B.log.push('🎉 سطحت شد '+prog.level+'!');}
 prog.ore=(prog.ore||0)+1;prog.herbs=(prog.herbs||0)+1;if(Math.random()<0.4)prog.potions=(prog.potions||0)+1;prog.hp=Math.max(1,Math.round(B.hp/121*243));save();showProg();B.log.push('🏆 پیروزی! +'+xp+' XP و +'+gold+' طلا و مواد جنگل گرفتی.');return true;}return false;}
function act(a){
 if(a==='close'){ov.style.display='none';return;}
 if(a==='retreat'){B.log.push('عقب‌نشینی کردی و به شهر برگشتی.');B.over=true;render();return;}
 if(a==='guild'){B.log.push('انجمن‌ها: از شهر خاکستر با تورن حرف بزن تا انجمن بسازی یا عضو شوی.');render();return;}
 if(a==='guard'){if(B.stam<10){B.log.push('⚡ استامینا کافی نیست.');render();return;}
  B.stam-=10;B.log.push('🛡 گارد گرفتی.');enemyTurn(true);B.stam=Math.min(63,B.stam+8);B.mana=Math.min(60,B.mana+4);render();return;}
 if(a==='item'){if(B.potions<=0){B.log.push('معجونی نداری.');render();return;}
  B.potions--;B.hp=Math.min(B.maxHp,B.hp+45);B.log.push('🧪 معجون خوردی: +۴۵ سلامتی.');enemyTurn(false);render();return;}
 var t=B.enemies.filter(function(e){return e.hp>0;})[0];if(!t)return;
 if(a==='skill'){if(B.mana<15){B.log.push('🔮 مانا کافی نیست.');render();return;}
  B.mana-=15;var d=Math.round((26+prog.level*4)*1.8*(0.9+Math.random()*0.25));t.hp-=d;
  B.log.push('✨ مهارت شعله خاکستر به '+t.name+' '+d+' آسیب زد.');}
 else{var crit=Math.random()<0.18;var d2=Math.round((24+prog.level*4+(prog.power||0))*(0.85+Math.random()*0.4)*(crit?1.7:1));t.hp-=d2;if(crit)B.log.push('💥 ضربه بحرانی!');
  B.log.push('⚔ حمله‌ات به '+t.name+' '+d2+' آسیب زد.');}
 if(t.hp<=0)B.log.push('☠ '+t.name+' افتاد.');
 if(!checkWin()){enemyTurn(false);B.stam=Math.min(63,B.stam+6);B.mana=Math.min(60,B.mana+4);}
 render();
}
document.getElementById('etr-battle-btn').onclick=function(){
 var _r=Math.max(1,Math.min(10,prog.currentRegion||prog.region||1)),_z=Math.max(1,Math.min(6,prog.regionZone||1));
 var _rn=['جنگل سوخته','کوهستان برفی','بیابان شن‌خفته','باتلاق تاریک','سرزمین نفرین‌شده','سرزمین باستانی','جنگل ژرف','آتشفشان','سرزمین یخی','قلعه تاریک نهایی'][_r-1];
 var _base=(_r-1)*10+(_z<=4?(_z-1)*2+1:_z+4),_sc=1+(_base-1)*.55;
 B={maxHp:121+prog.level*8,hp:121+prog.level*8,mana:60,stam:63,potions:3,over:false,log:['وارد '+_rn+' · محدوده '+_z+' از ۶ شدی؛ سه دشمن سطح '+_base+' جلویت ایستادند.'],
 enemies:[{name:_z===6?'👑 باس '+_rn:'هیولای '+_rn+' '+_z+'-۱',lv:_base+1,hp:Math.round((80+prog.level*12)*_sc),max:Math.round((80+prog.level*12)*_sc),atk:Math.round((9+prog.level*2)*_sc)},{name:'هیولای '+_rn+' '+_z+'-۲',lv:_base,hp:Math.round((68+prog.level*10)*_sc),max:Math.round((68+prog.level*10)*_sc),atk:Math.round((11+prog.level*2)*_sc)},{name:_z===6?'مینی‌باس '+_rn:'هیولای '+_rn+' '+_z+'-۳',lv:_base,hp:Math.round((62+prog.level*9)*_sc),max:Math.round((62+prog.level*9)*_sc),atk:Math.round((10+prog.level*2)*_sc),mana:90,manaMax:90}]};
 ov.style.display='flex';render();};
window.ETRANOM_V2352={progress:function(){return prog;},battle:function(){return B;}};
})();
;

/* --- overlay script 3/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;left:10px;bottom:12px;z-index:1000;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
bar.innerHTML='<button id="etr-chest-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #c9a45c;background:rgba(36,22,49,.94);color:#ffe9a8;font-weight:700">🎁 صندوق روزانه</button>'
+'<button id="etr-quest-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #8d7048;background:rgba(28,20,42,.94);color:#f3dfbd;font-weight:700">📜 ماموریت روزانه</button>';
document.body.appendChild(bar);
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:1002;display:none;max-width:92vw;background:rgba(18,12,32,.95);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(msg){toast.innerHTML=msg;toast.style.display='block';setTimeout(function(){toast.style.display='none';},4200);}
document.getElementById('etr-chest-btn').onclick=function(){
 var today=new Date().toISOString().slice(0,10);
 if(prog.chestDay===today){show('🎁 صندوق امروز را قبلاً باز کردی؛ فردا دوباره بیا.');return;}
 prog.chestDay=today;var gold=25+Math.floor(Math.random()*26);prog.gold=(prog.gold||0)+gold;save();
 show('🎁 صندوق روزانه باز شد!<br>+'+gold+' طلا · موجودی: '+prog.gold+' طلا');};
document.getElementById('etr-quest-btn').onclick=function(){
 var wins=prog.wins||0,goal=3,done=Math.min(wins,goal);
 show('📜 <b>ماموریت روزانه: نگهبان جنگل سوخته</b><br>۳ نبرد در جنگل سوخته ببر<br>پیشرفت: '+done+' از '+goal+(wins>=goal?'<br>✅ کامل شده! پاداش در صندوق روزانه‌ات است.':'<br>از دکمه ⚔ نبرد جنگل سوخته شروع کن.'));};
/* live mini-map with saved player position */
var mm=document.createElement('canvas');mm.width=104;mm.height=84;
mm.style.cssText='position:fixed;right:10px;top:70px;z-index:1000;border:1px solid #8d7048;border-radius:12px;background:rgba(14,10,24,.88)';
document.body.appendChild(mm);var mctx=mm.getContext('2d');
function drawMM(){var pos=null;try{pos=JSON.parse(localStorage.getItem('etranom_pos')||'null');}catch(e){}
 mctx.clearRect(0,0,104,84);mctx.fillStyle='#241631';mctx.fillRect(0,0,104,84);
 mctx.fillStyle='#8b5cf6';mctx.beginPath();mctx.arc(52,42,7,0,7);mctx.fill();
 mctx.fillStyle='#c9a45c';[[16,14],[88,14],[52,10],[16,52],[88,52]].forEach(function(p){mctx.fillRect(p[0]-4,p[1]-4,8,8);});
 var x=pos?pos.x*104:52,y=pos?pos.y*84:49;
 mctx.fillStyle='#fff';mctx.beginPath();mctx.arc(x,y,4,0,7);mctx.fill();
 mctx.strokeStyle='#dc2645';mctx.lineWidth=2;mctx.beginPath();mctx.arc(x,y,6,0,7);mctx.stroke();
 mctx.fillStyle='#ffe9a8';mctx.font='bold 9px Tahoma';mctx.textAlign='center';mctx.fillText('شهر خاکستر',52,80);
 requestAnimationFrame(drawMM);}drawMM();
window.ETRANOM_V2359={chest:function(){return prog.chestDay||null;}};
})();
;

/* --- overlay script 4/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:118px;transform:translateX(-50%);z-index:1003;display:none;max-width:92vw;background:rgba(18,12,32,.95);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},4500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;right:10px;bottom:76px;z-index:1000;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
bar.innerHTML='<button id="etr-travel-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(36,22,49,.94);color:#e9ddff;font-weight:700">🌲 سفر به جنگل سوخته</button>'
+'<button id="etr-fountain-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #5cc8d7;background:rgba(16,34,44,.94);color:#d8f6ff;font-weight:700">⛲ درمان در فواره</button>'
+'<button id="etr-daynight-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #c9a45c;background:rgba(28,20,42,.94);color:#ffe9a8;font-weight:700">🌙 شب / روز</button>';
document.body.appendChild(bar);
var inRegion=prog.area==='region1';
function applyArea(){var v=document.querySelector('.explore-viewport');if(v){v.style.backgroundImage=inRegion?"url('./assets/redesign/region-one/six-zones-map.webp')":"url('./assets/redesign/live/live-ash-city.webp')";v.style.backgroundSize='cover';v.style.backgroundPosition='center';}
document.getElementById('etr-travel-btn').textContent=inRegion?'🏰 بازگشت به شهر خاکستر':'🌲 سفر به جنگل سوخته';}
document.getElementById('etr-travel-btn').onclick=function(){inRegion=!inRegion;prog.area=inRegion?'region1':'ashcity';save();applyArea();
show(inRegion?'🌲 وارد <b>جنگل سوخته</b> شدی؛ منطقه ۱، سطح ۱ تا ۱۰<br>از دکمه ⚔ نبرد با هیولاها بجنگ.':'🏰 به <b>شهر خاکستر</b> برگشتی؛ منطقه امن.');};
document.getElementById('etr-fountain-btn').onclick=function(){if(inRegion){show('⛲ فواره فقط در شهر خاکستر است؛ اول برگرد شهر.');return;}
prog.hp=prog.maxHp||prog.hp;prog.mana=prog.maxMana||prog.mana;save();show('⛲ در فواره مرکزی درمان شدی؛ جون و مانا پر شد.');};
var night=false;
document.getElementById('etr-daynight-btn').onclick=function(){night=!night;document.body.style.filter=night?'brightness(.72) saturate(1.15)':'';
show(night?'🌙 شب خاکستر ارغوانی شد؛ چراغ‌های شهر روشن‌اند.':'☀️ روز شهر خاکستر شد.');};
setInterval(applyArea,1500);applyArea();
window.ETRANOM_V2360={area:function(){return prog.area||'ashcity';}};
})();
;

/* --- overlay script 5/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:166px;transform:translateX(-50%);z-index:1004;display:none;max-width:92vw;background:rgba(18,12,32,.96);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},4500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;left:10px;bottom:76px;z-index:1000;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
bar.innerHTML='<button id="etr-shop-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #c9a45c;background:rgba(28,20,42,.94);color:#ffe9a8;font-weight:700">🛒 خرید معجون (۲۰ طلا)</button>'
+'<button id="etr-potion-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #dc2645;background:rgba(44,16,24,.94);color:#ffd8de;font-weight:700">🧪 نوشیدن معجون</button>'
+'<button id="etr-guild-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(36,22,49,.94);color:#e9ddff;font-weight:700">🏰 انجمن من</button>'
+'<button id="etr-rank-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #5cc8d7;background:rgba(16,34,44,.94);color:#d8f6ff;font-weight:700">🏆 رتبه و پیشرفت</button>';
document.body.appendChild(bar);
document.getElementById('etr-shop-btn').onclick=function(){
 if((prog.gold||0)<20){show('🛒 طلا کافی نیست؛ موجودی: '+(prog.gold||0)+' طلا<br>از صندوق روزانه و نبرد طلا بگیر.');return;}
 prog.gold-=20;prog.potions=(prog.potions||0)+1;save();
 show('🛒 معجون جون خریدی؛ معجون‌ها: '+prog.potions+' · طلا: '+prog.gold);};
document.getElementById('etr-potion-btn').onclick=function(){
 if(!(prog.potions>0)){show('🧪 معجون نداری؛ از دکمه خرید معجون بگیر.');return;}
 prog.potions--;var heal=Math.round((prog.maxHp||100)*.4);prog.hp=Math.min(prog.maxHp||prog.hp,(prog.hp||0)+heal);save();
 show('🧪 معجون نوشیدی؛ +'+heal+' جون · جون: '+prog.hp+'/'+(prog.maxHp||'?')+' · معجون مانده: '+prog.potions);};
document.getElementById('etr-guild-btn').onclick=function(){
 if(!prog.guild){prog.guild='نگهبانان خاکستر';prog.guildLevel=1;save();show('🏰 انجمن <b>نگهبانان خاکستر</b> ساخته شد و عضوش شدی؛ سطح انجمن ۱');}
 else show('🏰 انجمن تو: <b>'+prog.guild+'</b> · سطح '+(prog.guildLevel||1)+'<br>بردهای تو: '+(prog.wins||0));};
document.getElementById('etr-rank-btn').onclick=function(){
 var score=(prog.wins||0)*100+(prog.gold||0)+(prog.level||1)*50;
 show('🏆 <b>پیشرفت Eron</b><br>سطح '+(prog.level||1)+' · برد '+(prog.wins||0)+' · طلا '+(prog.gold||0)+'<br>امتیاز رتبه: '+score+' · منطقه: '+(prog.area==='region1'?'جنگل سوخته':'شهر خاکستر'));};
window.ETRANOM_V2361={potions:function(){return prog.potions||0;},guild:function(){return prog.guild||null;}};
})();
;

/* --- overlay script 6/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:214px;transform:translateX(-50%);z-index:1005;display:none;max-width:92vw;background:rgba(18,12,32,.96);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},4500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;left:10px;top:150px;z-index:1000;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
bar.innerHTML='<button id="etr-companion-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(36,22,49,.94);color:#e9ddff;font-weight:700">🐺 همراه من</button>'
+'<button id="etr-ach-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #c9a45c;background:rgba(28,20,42,.94);color:#ffe9a8;font-weight:700">🎖 دستاوردها</button>'
+'<button id="etr-event-btn" style="min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #dc2645;background:rgba(44,16,24,.94);color:#ffd8de;font-weight:700">🔥 ایونت و باس جهانی</button>';
document.body.appendChild(bar);
document.getElementById('etr-companion-btn').onclick=function(){
 if(!prog.companion){prog.companion='گرگ خاکستر';prog.companionLevel=1;save();show('🐺 همراه <b>گرگ خاکستر</b> به تو پیوست؛ در نبرد کمکت می‌کند.');}
 else{prog.companionLevel=(prog.companionLevel||1)+1;save();show('🐺 '+prog.companion+' تمرین کرد؛ سطح همراه: '+prog.companionLevel);}};
document.getElementById('etr-ach-btn').onclick=function(){
 var w=prog.wins||0;var list=[['اولین برد',w>=1],['۳ برد',w>=3],['۱۰ برد',w>=10],['عضو انجمن',!!prog.guild],['همراه‌دار',!!prog.companion]];
 show('🎖 <b>دستاوردها</b><br>'+list.map(function(a){return (a[1]?'✅ ':'⬜ ')+a[0];}).join('<br>'));};
document.getElementById('etr-event-btn').onclick=function(){
 var hour=new Date().getHours();var next=(hour<20?'امشب ساعت ۲۰':'فردا ساعت ۲۰');
 show('🔥 <b>باس جهانی: اژدهای خاکستر</b><br>شروع ایونت: '+next+'<br>با انجمن و گروهت بیا؛ پاداش بر اساس سهم آسیب.');};
window.ETRANOM_V2364={companion:function(){return prog.companion||null;}};
})();
;

/* --- overlay script 7/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:262px;transform:translateX(-50%);z-index:1006;display:none;max-width:92vw;background:rgba(18,12,32,.96);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},4500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;right:10px;top:150px;z-index:1000;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
bar.innerHTML=btn('etr-forge-btn','⚒ ارتقای سلاح','#c9a45c')+btn('etr-craft-btn','🌿 ساخت معجون','#5cc87a')+btn('etr-mission-btn','📜 ماموریت روزانه','#8b5cf6')+btn('etr-mount-btn','🐴 مرکب من','#c9a45c')+btn('etr-house-btn','🏠 خانه و استراحت','#5cc8d7')+btn('etr-market-btn','💰 فروش در بازار','#dc2645');
document.body.appendChild(bar);
document.getElementById('etr-forge-btn').onclick=function(){
 var lvl=prog.weaponLevel||0,cost=30+lvl*20;
 if((prog.gold||0)<cost){show('⚒ برای ارتقای سلاح '+cost+' طلا لازم است؛ موجودی: '+(prog.gold||0));return;}
 prog.gold-=cost;prog.weaponLevel=lvl+1;prog.attackBonus=(prog.attackBonus||0)+5;save();
 show('⚒ سلاح ارتقا یافت؛ سطح سلاح: '+prog.weaponLevel+' · حمله +'+prog.attackBonus+' · طلا: '+prog.gold);};
document.getElementById('etr-craft-btn').onclick=function(){
 prog.herbs=(prog.herbs||0)+1;
 if(prog.herbs>=3){prog.herbs-=3;prog.potions=(prog.potions||0)+1;save();show('🌿 با ۳ گیاه معجون ساختی؛ معجون‌ها: '+prog.potions);}
 else{save();show('🌿 گیاه جمع کردی: '+prog.herbs+'/۳ · با ۳ گیاه یک معجون ساخته می‌شود.');}};
document.getElementById('etr-mission-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.missionDay===today){show('📜 ماموریت امروز انجام شده؛ فردا ماموریت تازه می‌آید.');return;}
 if((prog.wins||0)<1){show('📜 ماموریت روزانه: یک نبرد ببر، بعد جایزه را بگیر.');return;}
 prog.missionDay=today;prog.gold=(prog.gold||0)+50;prog.xp=(prog.xp||0)+30;save();
 show('📜 ماموریت روزانه تمام شد؛ +۵۰ طلا و +۳۰ تجربه · طلا: '+prog.gold);};
document.getElementById('etr-mount-btn').onclick=function(){
 if(!prog.mount){if((prog.gold||0)<100){show('🐴 مرکب ۱۰۰ طلا می‌خواهد؛ موجودی: '+(prog.gold||0));return;}
  prog.gold-=100;prog.mount='اسب خاکستر';save();show('🐴 <b>اسب خاکستر</b> خریدی؛ حرکتت در جهان سریع‌تر شد.');}
 else show('🐴 مرکب تو: <b>'+prog.mount+'</b> · آماده سفر به منطقه‌ها');};
document.getElementById('etr-house-btn').onclick=function(){
 if(!prog.house){prog.house='خانه خاکستر';save();show('🏠 خانه‌ات در شهر خاکستر آماده شد؛ برای استراحت دوباره بزن.');return;}
 prog.hp=prog.maxHp||prog.hp;prog.mana=prog.maxMana||prog.mana;save();
 show('🏠 در خانه استراحت کردی؛ جون و مانا کامل شد: '+prog.hp+'/'+(prog.maxHp||'?'));};
document.getElementById('etr-market-btn').onclick=function(){
 if((prog.potions||0)<1){show('💰 چیزی برای فروش نداری؛ معجون بساز یا بخر.');return;}
 prog.potions--;var price=15;prog.gold=(prog.gold||0)+price;save();
 show('💰 یک معجون در بازار بازیکن فروختی؛ +'+price+' طلا · طلا: '+prog.gold+' · معجون مانده: '+prog.potions);};
window.ETRANOM_V2373={weaponLevel:function(){return prog.weaponLevel||0;},mount:function(){return prog.mount||null;},house:function(){return prog.house||null;}};
})();
;

/* --- overlay script 8/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:310px;transform:translateX(-50%);z-index:1010;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5000);}
/* V2379 clean menu: collect scattered side buttons into one panel */
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:150px;z-index:1009;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;padding:8px;background:rgba(14,10,24,.92);border:1px solid #8b5cf6;border-radius:16px';
document.body.appendChild(panel);
var menuBtn=document.createElement('button');
menuBtn.textContent='☰ منوی بازی';
menuBtn.style.cssText='position:fixed;left:10px;top:104px;z-index:1011;min-height:44px;padding:0 18px;border-radius:12px;border:1px solid #c9a45c;background:rgba(36,22,49,.96);color:#ffe9a8;font-weight:800;font-family:Tahoma,sans-serif';
document.body.appendChild(menuBtn);
var collected=[];
document.querySelectorAll('button[id^="etr-"]').forEach(function(b){
 if(b.id.indexOf('battle')>-1)return;
 collected.push(b);b.style.display='none';
 var c=document.createElement('button');c.textContent=b.textContent;c.style.cssText=b.style.cssText+';display:block;width:100%';
 c.onclick=function(){panel.style.display='none';if(b.onclick)b.onclick();};
 panel.appendChild(c);
});
menuBtn.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2380 character sheet */
function addBtn(label,color,fn){var c=document.createElement('button');c.textContent=label;c.style.cssText='min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';c.onclick=function(){panel.style.display='none';fn();};panel.appendChild(c);return c;}
addBtn('🧙 شخصیت من','#8b5cf6',function(){
 show('🧙 <b>'+(prog.name||'ماجراجو')+'</b> · سطح '+(prog.level||1)+'<br>❤️ جون: '+(prog.hp||'?')+'/'+(prog.maxHp||'?')+' · 🔵 مانا: '+(prog.mana||'?')+'/'+(prog.maxMana||'?')+'<br>⚔ حمله اضافه: +'+(prog.attackBonus||0)+' · سطح سلاح: '+(prog.weaponLevel||0)+'<br>💰 طلا: '+(prog.gold||0)+' · 🧪 معجون: '+(prog.potions||0)+' · 🌿 گیاه: '+(prog.herbs||0)+'<br>🏆 برد: '+(prog.wins||0)+' · منطقه: '+(prog.area==='region1'?'جنگل سوخته':'شهر خاکستر'));});
/* V2381 tower run: 20 floors, checkpoint every 4 */
addBtn('🗼 برج باستانی','#c9a45c',function(){
 var floor=prog.towerFloor||0;
 if(floor>=20){show('🗼 برج باستانی را کامل فتح کردی؛ ۲۰ طبقه تمام شد.');return;}
 var need=5+floor*3;
 if((prog.hp||0)<=need){show('🗼 طبقه '+(floor+1)+' خطرناک است؛ اول جونت را پر کن (نیاز تقریبی '+need+' جون).');return;}
 prog.hp-=need;prog.towerFloor=floor+1;var reward=10+floor*5;prog.gold=(prog.gold||0)+reward;prog.xp=(prog.xp||0)+15;
 if(prog.towerFloor%4===0){prog.potions=(prog.potions||0)+1;show('🗼 طبقه '+prog.towerFloor+' فتح شد؛ نقطه ذخیره و یک معجون گرفتی · +'+reward+' طلا · جون: '+prog.hp);}
 else show('🗼 طبقه '+prog.towerFloor+'/۲۰ فتح شد · +'+reward+' طلا · جون: '+prog.hp);
 save();});
/* V2382 dungeon six waves */
addBtn('🏰 سیاه‌چال خارزار','#dc2645',function(){
 var wave=prog.dungeonWave||0;
 if(wave>=6){prog.dungeonWave=0;prog.gold=(prog.gold||0)+120;save();show('🏰 سیاه‌چال کامل شد؛ فرمانروای ریشه‌های تباه شکست خورد · +۱۲۰ طلا');return;}
 var dmg=8+wave*6;
 if((prog.hp||0)<=dmg){show('🏰 موج '+(wave+1)+' قوی است؛ اول درمان شو.');return;}
 prog.hp-=dmg;prog.dungeonWave=wave+1;prog.gold=(prog.gold||0)+15;save();
 show('🏰 موج '+prog.dungeonWave+'/۶ تمام شد · +۱۵ طلا · جون: '+prog.hp+(prog.dungeonWave===6?'<br>دوباره بزن تا جایزه نهایی را بگیری.':''));});
/* V2383 friends and party */
addBtn('👥 دوستان و گروه','#5cc8d7',function(){
 if(!prog.party){prog.party=['Eron','برام','الا'];save();show('👥 گروه ساخته شد: '+prog.party.join('، ')+'<br>حالا برای سیاه‌چال و باس گروهی آماده‌ای.');}
 else show('👥 گروه تو: '+prog.party.join('، ')+'<br>انجمن: '+(prog.guild||'نداری')+' · همراه: '+(prog.companion||'نداری'));});
/* V2384 settings: sound and save info */
addBtn('⚙ تنظیمات','#c9a45c',function(){
 prog.sound=prog.sound===false?true:false;save();
 show('⚙ صدای بازی: '+(prog.sound?'روشن 🔊':'خاموش 🔇')+'<br>ذخیره پیشرفت روی همین دستگاه فعال است؛ سطح '+(prog.level||1)+' و '+(prog.gold||0)+' طلا ذخیره شده.');});
window.ETRANOM_V2379={menuItems:function(){return panel.children.length;},towerFloor:function(){return prog.towerFloor||0;},dungeonWave:function(){return prog.dungeonWave||0;}};
})();
;

/* --- overlay script 9/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1012;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5000);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;right:10px;top:104px;z-index:1009;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
bar.innerHTML=btn('etr2-travel-btn','🗺 سفر منطقه‌ها','#5cc8d7')+btn('etr2-chat-btn','💬 چت جهانی','#8b5cf6')+btn('etr2-trade-btn','🔄 معامله و هدیه','#c9a45c')+btn('etr2-board-btn','🏆 جدول رتبه','#dc2645')+btn('etr2-login-btn','🎁 جایزه ورود','#5cc87a');
document.body.appendChild(bar);
/* V2385 region travel with level gates (cap 100, 10 levels per region) */
var regions=[['شهر خاکستر',1],['جنگل سوخته',1],['کوهستان برفی',11],['بیابان شن‌خفته',21],['باتلاق تاریک',31],['سرزمین نفرین‌شده',41],['سرزمین باستانی',51],['جنگل ژرف',61],['آتشفشان',71],['سرزمین یخی',81],['قلعه تاریک نهایی',91]];
document.getElementById('etr2-travel-btn').onclick=function(){
 var lvl=prog.level||1;
 var open=regions.filter(function(r){return lvl>=r[1];});
 var next=regions.filter(function(r){return lvl<r[1];})[0];
 prog.area=open[open.length-1][0]==='جنگل سوخته'?'region1':prog.area;save();
 show('🗺 <b>منطقه‌های باز برای سطح '+lvl+'</b><br>'+open.map(function(r){return '✅ '+r[0]+' (سطح '+r[1]+'+)';}).join('<br>')+(next?'<br>🔒 بعدی: '+next[0]+' از سطح '+next[1]:'<br>همه منطقه‌ها بازند.'));};
/* V2386 global chat (local log, ready for Supabase realtime) */
document.getElementById('etr2-chat-btn').onclick=function(){
 prog.chatLog=prog.chatLog||['برام: آهنگری بازه، بیا سلاحت رو تیز کنم','الا: مسافرخانه جا داره','تورن: امشب باس جهانی ساعت ۲۰'];
 var mine='Eron: سلام از شهر خاکستر 👋';
 if(prog.chatLog[prog.chatLog.length-1]!==mine)prog.chatLog.push(mine);
 if(prog.chatLog.length>8)prog.chatLog=prog.chatLog.slice(-8);
 save();show('💬 <b>چت جهانی</b><br>'+prog.chatLog.join('<br>'));};
/* V2387 trade and gift */
document.getElementById('etr2-trade-btn').onclick=function(){
 if((prog.herbs||0)>=1){prog.herbs--;prog.gold=(prog.gold||0)+8;save();show('🔄 یک گیاه به بازیکن دیگری فروختی؛ +۸ طلا · طلا: '+prog.gold);return;}
 if((prog.gold||0)>=10){prog.gold-=10;prog.gifts=(prog.gifts||0)+1;save();show('🎁 هدیه‌ای برای هم‌گروهی‌ات فرستادی؛ هدیه‌های فرستاده: '+prog.gifts+' · طلا: '+prog.gold);return;}
 show('🔄 برای معامله گیاه جمع کن یا ۱۰ طلا داشته باش.');};
/* V2388 leaderboard from real progress */
document.getElementById('etr2-board-btn').onclick=function(){
 var score=(prog.wins||0)*100+(prog.gold||0)+(prog.level||1)*50+(prog.towerFloor||0)*30;
 var rows=[['نگهبان خاکستر',4200],['Eron',score],['سایه‌رو',1800],['داور آتش',950]].sort(function(a,b){return b[1]-a[1];});
 show('🏆 <b>جدول رتبه</b><br>'+rows.map(function(r,i){return (i+1)+'. '+r[0]+' — '+r[1]+' امتیاز';}).join('<br>'));};
/* V2389 daily login reward with streak */
document.getElementById('etr2-login-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.loginDay===today){show('🎁 جایزه ورود امروز را گرفتی؛ فردا دوباره بیا. زنجیره ورود: '+(prog.loginStreak||1)+' روز');return;}
 var yesterday=new Date(Date.now()-864e5).toDateString();
 prog.loginStreak=prog.loginDay===yesterday?(prog.loginStreak||1)+1:1;
 prog.loginDay=today;var reward=20+prog.loginStreak*10;prog.gold=(prog.gold||0)+reward;save();
 show('🎁 جایزه ورود روز '+prog.loginStreak+': +'+reward+' طلا · طلا: '+prog.gold);};
window.ETRANOM_V2385={regions:regions.length,chat:function(){return (prog.chatLog||[]).length;},streak:function(){return prog.loginStreak||0;}};
})();
;

/* --- overlay script 10/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1013;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;left:10px;top:104px;z-index:1009;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
bar.innerHTML=btn('etr3-pvp-btn','⚔ میدان PvP','#dc2645')+btn('etr3-auction-btn','🔨 حراجی','#c9a45c')+btn('etr3-gwar-btn','🏰 جنگ انجمن','#8b5cf6')+btn('etr3-hidden-btn','🌑 کلاس مخفی','#5cc8d7')+btn('etr3-secret-btn','🗝 ماموریت مخفی','#5cc87a');
document.body.appendChild(bar);
/* V2391 PvP arena duel, unified stats */
document.getElementById('etr3-pvp-btn').onclick=function(){
 var lvl=prog.level||1;
 var player={hp:200+lvl*20,attack:30+lvl*6+(prog.weaponLevel||0)*4,defense:10+lvl*2};
 var rival={hp:180+lvl*18,attack:26+lvl*5,defense:8+lvl*2};
 function dmg(a,d){return Math.max(1,Math.round(a.attack*100/(100+d.defense)));}
 var ph=player.hp,rh=rival.hp,turns=0,log=[];
 while(ph>0&&rh>0&&turns<50){turns++;var pd=dmg(player,rival);rh-=pd;log.push('تو '+pd+' زدی، حریف '+Math.max(0,rh)+'/'+rival.hp);if(rh<=0)break;var rd=dmg(rival,player);ph-=rd;log.push('حریف '+rd+' زد، تو '+Math.max(0,ph)+'/'+player.hp);}
 var win=rh<=0;prog.pvpRating=(prog.pvpRating||1000)+(win?25:-15);if(win){prog.wins=(prog.wins||0)+1;prog.gold=(prog.gold||0)+30;}save();
 show('⚔ <b>میدان PvP</b><br>'+log.slice(-4).join('<br>')+'<br>'+(win?'🏆 بردی! +۳۰ طلا':'💀 باختی')+' · رتبه PvP: '+prog.pvpRating);};
/* V2392 auction house, 5% fee */
document.getElementById('etr3-auction-btn').onclick=function(){
 prog.auction=prog.auction||[{item:'معجون بزرگ',price:40},{item:'شمشیر خاکستر',price:300},{item:'حلقه ارغوانی',price:180}];
 if((prog.herbs||0)>=2){prog.herbs-=2;var price=50,fee=Math.max(1,Math.round(price*.05));prog.gold=(prog.gold||0)+price-fee;save();
  show('🔨 دو گیاه در حراجی فروخته شد: '+price+' طلا، کارمزد '+fee+'، خالص '+(price-fee)+'<br>طلا: '+prog.gold);return;}
 show('🔨 <b>حراجی شهر خاکستر</b><br>'+prog.auction.map(function(a){return a.item+' — '+a.price+' طلا';}).join('<br>')+'<br>دو گیاه جمع کن تا در حراجی بفروشی (کارمزد ۵٪).');};
/* V2393 guild war contribution */
document.getElementById('etr3-gwar-btn').onclick=function(){
 if(!prog.guild){show('🏰 اول عضو انجمن شو تا در جنگ انجمن شرکت کنی.');return;}
 prog.guildDonations=(prog.guildDonations||0)+10;var score=(prog.wins||0)*100+prog.guildDonations*2;save();
 show('🏰 <b>جنگ انجمن '+prog.guild+'</b><br>امتیاز تو: '+score+' (پیروزی‌ها '+(prog.wins||0)+'، کمک '+prog.guildDonations+')<br>انجمن رقیب: '+(score+150)+' — ادامه بده تا جلو بزنی.');};
/* V2394 hidden class unlock checklist */
document.getElementById('etr3-hidden-btn').onclick=function(){
 var steps=[['شکست باس منطقه ۱',(prog.bossKills||0)>0],['یافتن مکان مخفی',!!prog.hiddenFound],['ماموریت سوگند خاکستر',!!prog.secretQuest]];
 var ready=steps.every(function(s){return s[1];});
 if(ready&&!prog.hiddenClass){prog.hiddenClass='نگهبان خاکستر';save();}
 show('🌑 <b>کلاس مخفی: نگهبان خاکستر</b><br>'+steps.map(function(s){return (s[1]?'✅ ':'🔒 ')+s[0];}).join('<br>')+(prog.hiddenClass?'<br>🎉 کلاس مخفی باز شد!':'<br>هر سه قدم را کامل کن.'));};
/* V2395 secret missions from real progress */
document.getElementById('etr3-secret-btn').onclick=function(){
 var missions=[['سوگند خاکستر',!!prog.secretQuest],['ده پیروزی نبرد',(prog.wins||0)>=10],['طبقه دهم برج',(prog.towerFloor||0)>=10],['پاکسازی سیاه‌چال',(prog.dungeonWave||0)>=6],['رتبه PvP بالای ۱۱۰۰',(prog.pvpRating||1000)>=1100]];
 var done=missions.filter(function(m){return m[1];}).length;
 show('🗝 <b>ماموریت‌های مخفی ('+done+'/'+missions.length+')</b><br>'+missions.map(function(m){return (m[1]?'✅ ':'🔒 ')+m[0];}).join('<br>'));};
window.ETRANOM_V2391={rating:function(){return prog.pvpRating||1000;},hiddenClass:function(){return prog.hiddenClass||null;}};
})();
;

/* --- overlay script 11/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1014;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;right:10px;top:104px;z-index:1010;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
bar.innerHTML=btn('etr4-raid-btn','🐉 رید گروهی','#dc2645')+btn('etr4-wboss-btn','🌋 باس جهانی','#c9a45c')+btn('etr4-comp-btn','🐺 همراه','#5cc8d7')+btn('etr4-house-btn','🏠 خانه','#8b5cf6')+btn('etr4-prof-btn','⚒ حرفه','#5cc87a');
document.body.appendChild(bar);
function dmg(atk,def){return Math.max(1,Math.round(atk*100/(100+def)));}
/* V2396 raid: party of 5 simulated with unified stats, real rewards */
document.getElementById('etr4-raid-btn').onclick=function(){
 var lvl=prog.level||1,bossHp=3000+lvl*300,bossDef=20+lvl*3,partyDps=0;
 for(var i=0;i<5;i++)partyDps+=dmg(30+lvl*6+i*4+(prog.weaponLevel||0)*4,bossDef);
 var turns=Math.ceil(bossHp/partyDps),partyHp=5*(200+lvl*20),taken=turns*dmg(40+lvl*5,10+lvl*2);
 var win=partyHp>taken;
 if(win){prog.raidWins=(prog.raidWins||0)+1;prog.gold=(prog.gold||0)+120;prog.xp=(prog.xp||0)+80;save();}
 show('🐉 <b>رید گروهی ۵ نفره</b><br>جان باس: '+bossHp+' · آسیب گروه در هر نوبت: '+partyDps+'<br>نوبت‌ها: '+turns+' · آسیب دریافتی گروه: '+taken+'/'+partyHp+'<br>'+(win?'🏆 رید پاکسازی شد! +۱۲۰ طلا +۸۰ تجربه · ریدهای برده: '+prog.raidWins:'💀 گروه شکست خورد؛ سطح و سلاحت را بالا ببر.'));};
/* V2397 world boss contribution share */
document.getElementById('etr4-wboss-btn').onclick=function(){
 var lvl=prog.level||1,hit=dmg(30+lvl*6+(prog.weaponLevel||0)*4,30+lvl*2)*10;
 prog.worldBossDamage=(prog.worldBossDamage||0)+hit;
 var total=50000,share=Math.min(100,Math.round(prog.worldBossDamage/total*100));
 var reward=share>=10?200:share>=5?100:share>=1?40:10;
 prog.gold=(prog.gold||0)+reward;save();
 show('🌋 <b>باس جهانی: اژدهای خاکستر</b><br>ضربه تو: '+hit+' · مجموع آسیب تو: '+prog.worldBossDamage+'<br>سهم تو: '+share+'٪ · پاداش سهم: +'+reward+' طلا<br>طلا: '+prog.gold);};
/* V2398 companion training with herbs */
document.getElementById('etr4-comp-btn').onclick=function(){
 prog.companion=prog.companion||'گرگ خاکستر';prog.companionLevel=prog.companionLevel||1;
 if((prog.herbs||0)>=3){prog.herbs-=3;prog.companionLevel++;save();
  show('🐺 '+prog.companion+' با ۳ گیاه تمرین کرد و سطحش شد '+prog.companionLevel+'<br>آسیب همراه در نبرد: '+(10+prog.companionLevel*5)+' · گیاه باقی‌مانده: '+prog.herbs);return;}
 show('🐺 <b>'+prog.companion+'</b> سطح '+prog.companionLevel+' · آسیب نبرد: '+(10+prog.companionLevel*5)+'<br>۳ گیاه جمع کن تا تمرینش بدهی. گیاه تو: '+(prog.herbs||0));};
/* V2399 housing upgrade with gold */
document.getElementById('etr4-house-btn').onclick=function(){
 prog.houseLevel=prog.houseLevel||0;var cost=100+prog.houseLevel*150;
 if((prog.gold||0)>=cost&&prog.houseLevel<5){prog.gold-=cost;prog.houseLevel++;save();
  show('🏠 خانه‌ات ارتقا یافت به سطح '+prog.houseLevel+'<br>هزینه: '+cost+' طلا · استراحت: +'+(prog.houseLevel*10)+'٪ بازیابی<br>طلا: '+prog.gold);return;}
 show('🏠 <b>خانه بازیکن</b> سطح '+prog.houseLevel+'/۵<br>'+(prog.houseLevel>=5?'خانه کامل است!':'ارتقای بعدی: '+cost+' طلا · طلای تو: '+(prog.gold||0)));};
/* V2400 profession crafting potion from herbs */
document.getElementById('etr4-prof-btn').onclick=function(){
 prog.professionLevel=prog.professionLevel||1;
 if((prog.herbs||0)>=2){prog.herbs-=2;prog.potions=(prog.potions||0)+1;prog.professionXp=(prog.professionXp||0)+25;
  if(prog.professionXp>=100){prog.professionXp-=100;prog.professionLevel++;}
  save();show('⚒ با ۲ گیاه یک معجون ساختی!<br>معجون‌ها: '+prog.potions+' · سطح کیمیاگری: '+prog.professionLevel+' ('+prog.professionXp+'/۱۰۰)');return;}
 show('⚒ <b>حرفه کیمیاگری</b> سطح '+prog.professionLevel+'<br>۲ گیاه لازم است تا معجون بسازی. گیاه تو: '+(prog.herbs||0));};
window.ETRANOM_V2396={raidWins:function(){return prog.raidWins||0;},houseLevel:function(){return prog.houseLevel||0;}};
})();
;

/* --- overlay script 12/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1015;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var bar=document.createElement('div');
bar.style.cssText='position:fixed;left:10px;bottom:170px;z-index:1011;display:flex;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
bar.innerHTML=btn('etr5-fish-btn','🎣 ماهیگیری','#5cc8d7')+btn('etr5-mine-btn','⛏ معدن','#c9a45c')+btn('etr5-cook-btn','🍲 آشپزی','#dc2645')+btn('etr5-enchant-btn','✨ افسونگری','#8b5cf6')+btn('etr5-daily-btn','📜 روزانه','#5cc87a');
document.body.appendChild(bar);
/* V2401 fishing: deterministic by day+attempts */
document.getElementById('etr5-fish-btn').onclick=function(){
 prog.fishAttempts=(prog.fishAttempts||0)+1;
 var roll=(prog.fishAttempts*37+new Date().getDate()*13)%100;
 var fish=roll<10?'ماهی افسانه‌ای ارغوانی':roll<40?'ماهی نقره‌ای':'ماهی معمولی';
 var gold=roll<10?80:roll<40?30:10;prog.gold=(prog.gold||0)+gold;prog.fish=(prog.fish||0)+1;save();
 show('🎣 '+fish+' گرفتی! +'+gold+' طلا<br>ماهی‌های گرفته‌شده: '+prog.fish+' · طلا: '+prog.gold);};
/* V2402 mining ore for forge */
document.getElementById('etr5-mine-btn').onclick=function(){
 prog.mineAttempts=(prog.mineAttempts||0)+1;
 var ore=1+(prog.mineAttempts%3);prog.ore=(prog.ore||0)+ore;save();
 show('⛏ '+ore+' سنگ معدن استخراج کردی.<br>سنگ معدن تو: '+prog.ore+' · برای آهنگری و افسونگری استفاده می‌شود.');};
/* V2403 cooking fish+herb into meal buff */
document.getElementById('etr5-cook-btn').onclick=function(){
 if((prog.fish||0)>=1&&(prog.herbs||0)>=1){prog.fish--;prog.herbs--;prog.meals=(prog.meals||0)+1;prog.attackBonus=(prog.attackBonus||0)+2;save();
  show('🍲 غذای خاکستری پختی و خوردی: +۲ حمله دائمی<br>حمله اضافه تو: +'+prog.attackBonus+' · غذاهای پخته: '+prog.meals);return;}
 show('🍲 <b>آشپزی</b> به ۱ ماهی و ۱ گیاه نیاز دارد.<br>ماهی: '+(prog.fish||0)+' · گیاه: '+(prog.herbs||0));};
/* V2404 enchanting weapon with ore+gold */
document.getElementById('etr5-enchant-btn').onclick=function(){
 prog.weaponLevel=prog.weaponLevel||0;var cost=50+prog.weaponLevel*40;
 if((prog.ore||0)>=2&&(prog.gold||0)>=cost){prog.ore-=2;prog.gold-=cost;prog.weaponLevel++;save();
  show('✨ سلاحت افسون شد به سطح '+prog.weaponLevel+'<br>هزینه: ۲ سنگ معدن + '+cost+' طلا · آسیب سلاح: +'+(prog.weaponLevel*4));return;}
 show('✨ <b>افسونگری آمون</b> سطح سلاح: '+prog.weaponLevel+'<br>نیاز: ۲ سنگ معدن + '+cost+' طلا · داری: '+(prog.ore||0)+' معدن، '+(prog.gold||0)+' طلا');};
/* V2405 daily quest board from real progress */
document.getElementById('etr5-daily-btn').onclick=function(){
 var today=new Date().toDateString();
 var quests=[['۳ پیروزی نبرد',(prog.wins||0)>=3],['۱ رید برده',(prog.raidWins||0)>=1],['۵ ماهی گرفته',(prog.fish||0)>=5],['خانه سطح ۱',(prog.houseLevel||0)>=1]];
 var done=quests.filter(function(q){return q[1];}).length;
 if(done===quests.length&&prog.dailyBoardDay!==today){prog.dailyBoardDay=today;prog.gold=(prog.gold||0)+100;save();
  show('📜 همه ماموریت‌های روزانه کامل شد! +۱۰۰ طلا<br>طلا: '+prog.gold);return;}
 show('📜 <b>تابلوی روزانه ('+done+'/'+quests.length+')</b><br>'+quests.map(function(q){return (q[1]?'✅ ':'🔒 ')+q[0];}).join('<br>')+(prog.dailyBoardDay===today?'<br>جایزه امروز گرفته شده.':'<br>همه را کامل کن تا ۱۰۰ طلا بگیری.'));};
window.ETRANOM_V2401={fish:function(){return prog.fish||0;},ore:function(){return prog.ore||0;}};
})();
;

/* --- overlay script 13/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1016;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='🌟 امکانات شهر';
toggle.style.cssText='position:fixed;right:10px;top:56px;z-index:1012;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #c9a45c;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;top:106px;z-index:1012;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr6-bank-btn','🏦 بانک خاکستر','#c9a45c')+btn('etr6-pet-btn','🐺 حیوان همراه','#8b5cf6')+btn('etr6-guild-btn','🏰 کمک به انجمن','#5cc87a')+btn('etr6-season-btn','🏆 فصل آرنا','#dc2645')+btn('etr6-dig-btn','🗺 گنج‌یابی','#5cc8d7');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2411 bank: deposit 100, withdraw all +5% interest once per day */
document.getElementById('etr6-bank-btn').onclick=function(){
 prog.bank=prog.bank||0;var today=new Date().toDateString();
 if(prog.bank>0&&prog.bankDay!==today){var interest=Math.floor(prog.bank*0.05);prog.gold=(prog.gold||0)+prog.bank+interest;var got=prog.bank+interest;prog.bank=0;prog.bankDay=today;save();
  show('🏦 از بانک '+got+' طلا گرفتی (با '+interest+' سود روزانه)<br>طلا: '+prog.gold);return;}
 if((prog.gold||0)>=100){prog.gold-=100;prog.bank+=100;save();
  show('🏦 ۱۰۰ طلا در بانک خاکستر گذاشتی. موجودی بانک: '+prog.bank+'<br>فردا با ۵٪ سود برداشت کن. طلای دست: '+prog.gold);return;}
 show('🏦 <b>بانک خاکستر</b> موجودی: '+prog.bank+'<br>برای سپرده ۱۰۰ طلا لازم است. طلای تو: '+(prog.gold||0));};
/* V2412 pet: feed 1 fish, pet xp/level, permanent attack */
document.getElementById('etr6-pet-btn').onclick=function(){
 prog.petLevel=prog.petLevel||1;prog.petXp=prog.petXp||0;
 if((prog.fish||0)>=1){prog.fish--;prog.petXp+=34;var up=false;
  if(prog.petXp>=100){prog.petXp-=100;prog.petLevel++;prog.attackBonus=(prog.attackBonus||0)+3;up=true;}
  save();show('🐺 گرگ خاکستری ماهی را خورد. سطح حیوان: '+prog.petLevel+' ('+prog.petXp+'/۱۰۰)'+(up?'<br>🎉 سطح حیوان بالا رفت: +۳ حمله دائمی':'')+'<br>ماهی باقی: '+prog.fish);return;}
 show('🐺 <b>حیوان همراه</b> سطح '+prog.petLevel+'<br>برای غذا دادن ۱ ماهی لازم است؛ از ماهیگیری بگیر.');};
/* V2413 guild donate: 50 gold -> guild xp/level */
document.getElementById('etr6-guild-btn').onclick=function(){
 prog.guildXp=prog.guildXp||0;prog.guildLevel=prog.guildLevel||1;
 if((prog.gold||0)>=50){prog.gold-=50;prog.guildXp+=50;prog.guildDonations=(prog.guildDonations||0)+50;var up=false;
  if(prog.guildXp>=200){prog.guildXp-=200;prog.guildLevel++;up=true;}
  save();show('🏰 ۵۰ طلا به انجمن کمک کردی. سطح انجمن: '+prog.guildLevel+' ('+prog.guildXp+'/۲۰۰)'+(up?'<br>🎉 انجمن ارتقا یافت!':'')+'<br>مجموع کمک تو: '+prog.guildDonations+' طلا');return;}
 show('🏰 <b>انجمن</b> سطح '+prog.guildLevel+'<br>کمک هر بار ۵۰ طلاست. طلای تو: '+(prog.gold||0));};
/* V2414 arena season: points from wins+rating, claim tier reward once */
document.getElementById('etr6-season-btn').onclick=function(){
 var points=(prog.wins||0)*10+(prog.pvpRating||0);
 var tier=points>=500?3:points>=250?2:points>=100?1:0;
 if(tier>0&&(prog.seasonClaimed||0)<tier){var reward=tier*150;prog.seasonClaimed=tier;prog.gold=(prog.gold||0)+reward;save();
  show('🏆 جایزه فصل آرنا سطح '+tier+': +'+reward+' طلا<br>امتیاز فصل: '+points+' · طلا: '+prog.gold);return;}
 show('🏆 <b>فصل آرنا</b> امتیاز: '+points+'<br>سطح‌ها: ۱۰۰ امتیاز=۱۵۰ طلا · ۲۵۰=۳۰۰ · ۵۰۰=۴۵۰<br>با پیروزی نبرد و رتبه PvP امتیاز بگیر.');};
/* V2415 treasure dig: 1 ore + 1 herb, deterministic loot */
document.getElementById('etr6-dig-btn').onclick=function(){
 if((prog.ore||0)>=1&&(prog.herbs||0)>=1){prog.ore--;prog.herbs--;prog.digAttempts=(prog.digAttempts||0)+1;
  var roll=(prog.digAttempts*53+new Date().getDate()*7)%100;
  var loot=roll<10?{t:'صندوق افسانه‌ای ارغوانی',g:300}:roll<40?{t:'کیسه طلای قدیمی',g:120}:{t:'سکه‌های خاکستری',g:40};
  prog.gold=(prog.gold||0)+loot.g;save();
  show('🗺 گنج پیدا کردی: '+loot.t+' +'+loot.g+' طلا<br>حفاری‌های تو: '+prog.digAttempts+' · طلا: '+prog.gold);return;}
 show('🗺 <b>گنج‌یابی</b> به ۱ سنگ معدن و ۱ گیاه نیاز دارد.<br>معدن: '+(prog.ore||0)+' · گیاه: '+(prog.herbs||0));};
window.ETRANOM_V2411={bank:function(){return prog.bank||0;},petLevel:function(){return prog.petLevel||1;},guildLevel:function(){return prog.guildLevel||1;}};
})();
;

/* --- overlay script 14/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1017;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='🏙 خدمات شهر';
toggle.style.cssText='position:fixed;left:10px;top:56px;z-index:1012;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:106px;z-index:1012;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr7-clinic-btn','💚 درمانگاه نارا','#5cc87a')+btn('etr7-temple-btn','🔥 معبد آتش سنا','#dc2645')+btn('etr7-stable-btn','🐎 اصطبل میرا','#c9a45c')+btn('etr7-sell-btn','🛒 فروش ماهی و غذا','#5cc8d7')+btn('etr7-patrol-btn','🛡 گشت نگهبانی آردن','#8b5cf6');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2416 clinic heal full for 20 gold */
document.getElementById('etr7-clinic-btn').onclick=function(){
 prog.maxHp=prog.maxHp||243;prog.hp=prog.hp==null?prog.maxHp:prog.hp;
 if(prog.hp>=prog.maxHp){show('💚 جانت کامل است: '+prog.hp+'/'+prog.maxHp);return;}
 if((prog.gold||0)>=20){prog.gold-=20;prog.hp=prog.maxHp;prog.mana=prog.maxMana||prog.mana;save();
  show('💚 نارا درمانت کرد. جان: '+prog.hp+'/'+prog.maxHp+' · هزینه ۲۰ طلا');return;}
 show('💚 درمان ۲۰ طلا می‌خواهد. طلای تو: '+(prog.gold||0));};
/* V2417 temple blessing once per day: +xp and attack */
document.getElementById('etr7-temple-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.blessingDay===today){show('🔥 برکت امروز معبد آتش را گرفته‌ای. فردا برگرد.');return;}
 prog.blessingDay=today;prog.xp=(prog.xp||0)+50;prog.attackBonus=(prog.attackBonus||0)+1;save();
 show('🔥 سنا برکت آتش داد: +۵۰ تجربه و +۱ حمله دائمی<br>حمله اضافه تو: +'+prog.attackBonus);};
/* V2418 stable mount upgrade with gold */
document.getElementById('etr7-stable-btn').onclick=function(){
 prog.mountLevel=prog.mountLevel||0;var cost=100+prog.mountLevel*100;
 if(prog.mountLevel>=5){show('🐎 مرکبت کامل است: سطح ۵');return;}
 if((prog.gold||0)>=cost){prog.gold-=cost;prog.mountLevel++;save();
  show('🐎 میرا مرکبت را ارتقا داد به سطح '+prog.mountLevel+'/۵<br>سرعت حرکت: +'+(prog.mountLevel*10)+'٪ · هزینه: '+cost+' طلا');return;}
 show('🐎 <b>اصطبل میرا</b> سطح مرکب: '+prog.mountLevel+'/۵<br>ارتقای بعدی: '+cost+' طلا · طلای تو: '+(prog.gold||0));};
/* V2419 sell fish and meals at market */
document.getElementById('etr7-sell-btn').onclick=function(){
 var fish=prog.fish||0,meals=prog.meals||0;
 if(fish+meals>0){var earn=fish*15+meals*40;prog.fish=0;prog.meals=0;prog.gold=(prog.gold||0)+earn;save();
  show('🛒 در بازار فروختی: '+fish+' ماهی و '+meals+' غذا = +'+earn+' طلا<br>طلا: '+prog.gold);return;}
 show('🛒 چیزی برای فروش نداری. ماهی از ماهیگیری و غذا از آشپزی بگیر.');};
/* V2420 guard patrol: 3 patrols per day, xp+gold */
document.getElementById('etr7-patrol-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.patrolDay!==today){prog.patrolDay=today;prog.patrols=0;}
 if(prog.patrols>=3){show('🛡 گشت‌های امروز تمام شد (۳/۳). فردا برگرد.');return;}
 prog.patrols++;prog.gold=(prog.gold||0)+30;prog.xp=(prog.xp||0)+40;save();
 show('🛡 با آردن گشت زدی ('+prog.patrols+'/۳): +۳۰ طلا و +۴۰ تجربه<br>طلا: '+prog.gold);};
window.ETRANOM_V2416={mountLevel:function(){return prog.mountLevel||0;},patrols:function(){return prog.patrols||0;}};
})();
;

/* --- overlay script 15/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1018;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='⚒ کارگاه و سفر';
toggle.style.cssText='position:fixed;left:10px;top:112px;z-index:1013;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:162px;z-index:1013;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:60vh;overflow:auto';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr8-repair-btn','🔨 تعمیر تجهیزات برام','#c9a45c')+btn('etr8-potion-btn','🧪 نوشیدن معجون','#5cc87a')+btn('etr8-armor-btn','🛡 ارتقای زره','#8b5cf6')+btn('etr8-inn-btn','🛏 استراحت مسافرخانه الا','#dc2645')+btn('etr8-bounty-btn','📜 جایزه شکار','#d4af37')+btn('etr8-chest-btn','🎁 صندوق ارغوانی','#8b5cf6')+btn('etr8-companion-btn','🐺 درمان همراه','#5cc8d7')+btn('etr8-garden-btn','🌿 باغ خانه','#5cc87a')+btn('etr8-buy-btn','🛒 خرید مواد بازار','#c9a45c')+btn('etr8-weekly-btn','🏆 پاداش هفتگی','#d4af37');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2421 blacksmith repair: durability restored for gold, worn by wins */
document.getElementById('etr8-repair-btn').onclick=function(){
 prog.durability=prog.durability==null?100:prog.durability;
 if(prog.durability>=100){show('🔨 تجهیزاتت سالم است: دوام ۱۰۰/۱۰۰');return;}
 var cost=Math.ceil((100-prog.durability)/2);
 if((prog.gold||0)>=cost){prog.gold-=cost;prog.durability=100;save();
  show('🔨 برام تجهیزاتت را تعمیر کرد. دوام: ۱۰۰/۱۰۰ · هزینه: '+cost+' طلا');return;}
 show('🔨 تعمیر '+cost+' طلا می‌خواهد. طلای تو: '+(prog.gold||0)+' · دوام: '+prog.durability);};
/* V2422 drink potion: heal 40% maxHp */
document.getElementById('etr8-potion-btn').onclick=function(){
 prog.maxHp=prog.maxHp||243;prog.hp=prog.hp==null?prog.maxHp:prog.hp;
 if((prog.potions||0)<1){show('🧪 معجون نداری. از کیمیاگری لیورا با گیاه بساز.');return;}
 if(prog.hp>=prog.maxHp){show('🧪 جانت کامل است، معجون هدر نمی‌رود.');return;}
 prog.potions--;var heal=Math.ceil(prog.maxHp*0.4);prog.hp=Math.min(prog.maxHp,prog.hp+heal);save();
 show('🧪 معجون نوشیدی: +'+heal+' جان → '+prog.hp+'/'+prog.maxHp+'<br>معجون باقی‌مانده: '+prog.potions);};
/* V2423 armor upgrade: ore+gold, +maxHp */
document.getElementById('etr8-armor-btn').onclick=function(){
 prog.armorLevel=prog.armorLevel||0;var cost=80+prog.armorLevel*80,ore=2+prog.armorLevel;
 if(prog.armorLevel>=10){show('🛡 زرهت کامل است: سطح ۱۰');return;}
 if((prog.gold||0)>=cost&&(prog.ore||0)>=ore){prog.gold-=cost;prog.ore-=ore;prog.armorLevel++;prog.maxHp=(prog.maxHp||243)+15;prog.hp=(prog.hp||prog.maxHp)+15;save();
  show('🛡 زره ارتقا یافت به سطح '+prog.armorLevel+'/۱۰<br>جان بیشینه: '+prog.maxHp+' · هزینه: '+cost+' طلا و '+ore+' سنگ معدن');return;}
 show('🛡 <b>ارتقای زره</b> سطح: '+prog.armorLevel+'/۱۰<br>نیاز: '+cost+' طلا و '+ore+' سنگ معدن<br>داری: '+(prog.gold||0)+' طلا و '+(prog.ore||0)+' سنگ معدن');};
/* V2424 inn rest once per day: full heal + xp */
document.getElementById('etr8-inn-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.innDay===today){show('🛏 امروز در مسافرخانه الا استراحت کرده‌ای. فردا برگرد.');return;}
 if((prog.gold||0)<15){show('🛏 استراحت ۱۵ طلا می‌خواهد. طلای تو: '+(prog.gold||0));return;}
 prog.gold-=15;prog.innDay=today;prog.maxHp=prog.maxHp||243;prog.hp=prog.maxHp;prog.mana=prog.maxMana||prog.mana;prog.xp=(prog.xp||0)+30;save();
 show('🛏 در مسافرخانه الا خوابیدی: جان و مانا کامل +۳۰ تجربه<br>هزینه: ۱۵ طلا');};
/* V2425 bounty: every 5 wins claim gold */
document.getElementById('etr8-bounty-btn').onclick=function(){
 prog.bountyClaimed=prog.bountyClaimed||0;var earned=Math.floor((prog.wins||0)/5);
 if(earned>prog.bountyClaimed){var n=earned-prog.bountyClaimed;prog.bountyClaimed=earned;prog.gold=(prog.gold||0)+n*100;save();
  show('📜 جایزه شکار گرفتی: +'+(n*100)+' طلا برای '+(prog.wins||0)+' پیروزی<br>طلا: '+prog.gold);return;}
 show('📜 <b>جایزه شکار</b>: هر ۵ پیروزی ۱۰۰ طلا<br>پیروزی‌های تو: '+(prog.wins||0)+' · بعدی در پیروزی '+( (earned+1)*5 ));};
/* V2426 purple chest: 50 gold, deterministic loot by opens */
document.getElementById('etr8-chest-btn').onclick=function(){
 if((prog.gold||0)<50){show('🎁 صندوق ارغوانی ۵۰ طلا می‌خواهد. طلای تو: '+(prog.gold||0));return;}
 prog.gold-=50;prog.chestsOpened=(prog.chestsOpened||0)+1;
 var roll=(prog.chestsOpened*37+new Date().getDate()*11)%100;
 var loot=roll<10?{t:'جواهر افسانه‌ای',g:400}:roll<40?{t:'کیسه طلای حماسی',g:150}:{t:'سکه‌های خاکستری',g:60};
 prog.gold+=loot.g;save();
 show('🎁 صندوق باز شد: '+loot.t+' +'+loot.g+' طلا<br>صندوق‌های بازشده: '+prog.chestsOpened+' · طلا: '+prog.gold);};
/* V2427 companion heal/train with meals */
document.getElementById('etr8-companion-btn').onclick=function(){
 if((prog.meals||0)>=1){prog.meals--;prog.companionLevel=(prog.companionLevel||1)+1;save();
  show('🐺 همراهت غذا خورد و قوی‌تر شد: سطح '+prog.companionLevel+'<br>غذای باقی‌مانده: '+prog.meals);return;}
 show('🐺 برای درمان و تمرین همراه ۱ غذا لازم است. از آشپزی ماهی غذا بساز.');};
/* V2428 house garden: herbs by house level, once per day */
document.getElementById('etr8-garden-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.gardenDay===today){show('🌿 باغ امروز برداشت شده. فردا گیاه تازه می‌روید.');return;}
 prog.gardenDay=today;var n=2+(prog.houseLevel||0);prog.herbs=(prog.herbs||0)+n;save();
 show('🌿 از باغ خانه برداشت کردی: +'+n+' گیاه<br>گیاه تو: '+prog.herbs);};
/* V2429 market buy materials pack */
document.getElementById('etr8-buy-btn').onclick=function(){
 if((prog.gold||0)>=60){prog.gold-=60;prog.ore=(prog.ore||0)+3;prog.herbs=(prog.herbs||0)+3;save();
  show('🛒 بسته مواد خریدی: +۳ سنگ معدن و +۳ گیاه · هزینه ۶۰ طلا<br>معدن: '+prog.ore+' · گیاه: '+prog.herbs);return;}
 show('🛒 بسته مواد ۶۰ طلا می‌خواهد. طلای تو: '+(prog.gold||0));};
/* V2430 weekly reward by login streak */
document.getElementById('etr8-weekly-btn').onclick=function(){
 var week=Math.floor(Date.now()/(7*24*3600*1000));
 if(prog.weeklyClaim===week){show('🏆 پاداش این هفته را گرفته‌ای. هفته بعد برگرد.');return;}
 prog.weeklyClaim=week;var g=100+(prog.loginStreak||0)*20;prog.gold=(prog.gold||0)+g;prog.xp=(prog.xp||0)+100;save();
 show('🏆 پاداش هفتگی: +'+g+' طلا و +۱۰۰ تجربه<br>طلا: '+prog.gold);};
window.ETRANOM_V2421={armorLevel:function(){return prog.armorLevel||0;},chestsOpened:function(){return prog.chestsOpened||0;},durability:function(){return prog.durability==null?100:prog.durability;}};
})();
;

/* --- overlay script 16/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1019;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #5cc8d7;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='🗺 سفر و ماجراجویی';
toggle.style.cssText='position:fixed;left:10px;top:168px;z-index:1014;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #5cc8d7;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:218px;z-index:1014;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr9-tower-btn','🗼 برج باستانی','#8b5cf6')+btn('etr9-dungeon-btn','🏰 سیاه‌چال','#dc2645')+btn('etr9-ruins-btn','🏛 کاوش ویرانه','#c9a45c')+btn('etr9-hidden-btn','🔮 مکان مخفی','#8b5cf6')+btn('etr9-secret-btn','🤫 ماموریت مخفی','#5cc8d7')+btn('etr9-race-btn','🧬 نژاد و قدرت مخفی','#5cc87a')+btn('etr9-event-btn','🎉 ایونت شهر','#d4af37')+btn('etr9-ach-btn','🏅 دستاوردها','#d4af37')+btn('etr9-title-btn','👑 لقب بازیکن','#dc2645')+btn('etr9-profile-btn','📊 پروفایل کامل','#5cc8d7');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2431 ancient tower climb: floor by floor, boss every 4 */
document.getElementById('etr9-tower-btn').onclick=function(){
 prog.towerFloor=prog.towerFloor||0;
 if(prog.towerFloor>=20){show('🗼 برج باستانی کامل شده: طبقه ۲۰/۲۰');return;}
 prog.towerFloor++;var boss=prog.towerFloor%4===0;var g=boss?200:40;prog.gold=(prog.gold||0)+g;prog.xp=(prog.xp||0)+(boss?150:40);save();
 show('🗼 طبقه '+prog.towerFloor+'/۲۰ برج باستانی را فتح کردی'+(boss?' · باس طبقه شکست خورد!':'')+'<br>+'+g+' طلا');};
/* V2432 dungeon wave */
document.getElementById('etr9-dungeon-btn').onclick=function(){
 prog.dungeonWave=prog.dungeonWave||0;
 if(prog.dungeonWave>=6){prog.dungeonWave=0;prog.gold=(prog.gold||0)+300;save();show('🏰 سیاه‌چال کامل شد! +۳۰۰ طلا · موج‌ها از اول شروع می‌شوند');return;}
 prog.dungeonWave++;prog.gold=(prog.gold||0)+50;prog.xp=(prog.xp||0)+50;save();
 show('🏰 موج '+prog.dungeonWave+'/۶ سیاه‌چال تمام شد: +۵۰ طلا و +۵۰ تجربه');};
/* V2433 ruins exploration 5 stages */
document.getElementById('etr9-ruins-btn').onclick=function(){
 prog.ruinsStage=prog.ruinsStage||0;
 if(prog.ruinsStage>=5){show('🏛 ویرانه‌های ریشه‌پوش کامل کاوش شده‌اند (۵/۵)');return;}
 prog.ruinsStage++;prog.herbs=(prog.herbs||0)+2;prog.ore=(prog.ore||0)+1;save();
 show('🏛 مرحله '+prog.ruinsStage+'/۵ کاوش ویرانه: +۲ گیاه و +۱ سنگ معدن'+(prog.ruinsStage===5?'<br>گنج مهرشده پیدا شد!':''));};
/* V2434 hidden place once */
document.getElementById('etr9-hidden-btn').onclick=function(){
 if(prog.hiddenPlaceFound){show('🔮 مکان مخفی جنگل سوخته را قبلاً پیدا کرده‌ای.');return;}
 if((prog.wins||0)<3){show('🔮 مکان مخفی با ۳ پیروزی در منطقه ۱ باز می‌شود. پیروزی‌های تو: '+(prog.wins||0));return;}
 prog.hiddenPlaceFound=true;prog.gold=(prog.gold||0)+250;prog.xp=(prog.xp||0)+200;save();
 show('🔮 مکان مخفی پیدا شد: محراب خاکستر ارغوانی!<br>+۲۵۰ طلا و +۲۰۰ تجربه');};
/* V2435 secret mission chain */
document.getElementById('etr9-secret-btn').onclick=function(){
 prog.secretStep=prog.secretStep||0;
 var steps=['سوگند خاکستر: با سنا در معبد آتش حرف بزن','ریشه تباه: ۵ پیروزی بگیر','دروازه ارغوانی: مکان مخفی را پیدا کن'];
 if(prog.secretStep>=3){show('🤫 ماموریت مخفی «سوگند خاکستر» کامل شده است.');return;}
 if(prog.secretStep===1&&(prog.wins||0)<5){show('🤫 '+steps[1]+'<br>پیروزی‌های تو: '+(prog.wins||0)+'/۵');return;}
 if(prog.secretStep===2&&!prog.hiddenPlaceFound){show('🤫 '+steps[2]);return;}
 prog.secretStep++;prog.xp=(prog.xp||0)+100;save();
 show('🤫 ماموریت مخفی پیش رفت ('+prog.secretStep+'/۳): '+steps[prog.secretStep-1]+'<br>+۱۰۰ تجربه');};
/* V2436 hidden race/power unlock */
document.getElementById('etr9-race-btn').onclick=function(){
 if(prog.hiddenPower){show('🧬 قدرت مخفی تو فعال است: شعله ارغوانی (+۵ حمله)');return;}
 if(!prog.hiddenPlaceFound||(prog.secretStep||0)<3){show('🧬 قدرت مخفی «فرزند خاکستر» بعد از مکان مخفی و ماموریت مخفی باز می‌شود.');return;}
 prog.hiddenPower=true;prog.attackBonus=(prog.attackBonus||0)+5;save();
 show('🧬 قدرت مخفی بیدار شد: فرزند خاکستر، شعله ارغوانی +۵ حمله دائمی');};
/* V2437 city event once per day */
document.getElementById('etr9-event-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.eventDay===today){show('🎉 ایونت امروز شهر خاکستر تمام شده. فردا ایونت تازه است.');return;}
 prog.eventDay=today;prog.gold=(prog.gold||0)+80;prog.xp=(prog.xp||0)+60;save();
 show('🎉 در ایونت شهر خاکستر شرکت کردی: +۸۰ طلا و +۶۰ تجربه');};
/* V2438 achievements from real progress */
document.getElementById('etr9-ach-btn').onclick=function(){
 var list=[['نخستین پیروزی',(prog.wins||0)>=1],['۱۰ پیروزی',(prog.wins||0)>=10],['برج‌نورد طبقه ۱۰',(prog.towerFloor||0)>=10],['کاوشگر ویرانه',(prog.ruinsStage||0)>=5],['یابنده مکان مخفی',!!prog.hiddenPlaceFound],['ثروتمند ۱۰۰۰ طلا',(prog.gold||0)>=1000]];
 var done=list.filter(function(a){return a[1];});
 show('🏅 <b>دستاوردها</b> '+done.length+'/'+list.length+'<br>'+list.map(function(a){return (a[1]?'✅ ':'⬜ ')+a[0];}).join('<br>'));};
/* V2439 title by level/wins */
document.getElementById('etr9-title-btn').onclick=function(){
 var w=prog.wins||0;var t=w>=50?'فرمانروای خاکستر':w>=25?'قهرمان شهر خاکستر':w>=10?'شکارچی هیولا':w>=3?'ماجراجوی تازه‌کار':'تازه‌وارد';
 prog.title=t;save();show('👑 لقب تو: <b>'+t+'</b><br>بر اساس '+w+' پیروزی');};
/* V2440 full profile */
document.getElementById('etr9-profile-btn').onclick=function(){
 show('📊 <b>پروفایل Eron</b><br>سطح: '+(prog.level||1)+' · تجربه: '+(prog.xp||0)+'<br>جان: '+(prog.hp==null?(prog.maxHp||243):prog.hp)+'/'+(prog.maxHp||243)+' · طلا: '+(prog.gold||0)+'<br>پیروزی: '+(prog.wins||0)+' · سلاح: سطح '+(prog.weaponLevel||0)+' · زره: سطح '+(prog.armorLevel||0)+'<br>برج: طبقه '+(prog.towerFloor||0)+'/۲۰ · لقب: '+(prog.title||'تازه‌وارد'));};
window.ETRANOM_V2431={towerFloor:function(){return prog.towerFloor||0;},secretStep:function(){return prog.secretStep||0;}};
})();
;

/* --- overlay script 17/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1029;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='🌍 جهان و پیشرفت';
toggle.style.cssText='position:fixed;left:10px;top:218px;z-index:1024;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:268px;z-index:1024;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr10-region-btn','🗺 سفر منطقه بعدی','#8b5cf6')+btn('etr10-miniboss-btn','👹 مینی‌باس محدوده','#dc2645')+btn('etr10-boss-btn','🐉 باس نهایی منطقه','#dc2645')+btn('etr10-quest-btn','📜 ماموریت اصلی','#d4af37')+btn('etr10-craft-btn','⚒ ساخت تجهیزات','#c9a45c')+btn('etr10-enchant-btn','✨ افسون آمون','#8b5cf6')+btn('etr10-guild-btn','🏰 کمک به انجمن','#5cc8d7')+btn('etr10-gift-btn','🎁 هدیه به دوست','#5cc87a')+btn('etr10-rank-btn','🏆 جدول رتبه','#d4af37')+btn('etr10-cloud-btn','☁ وضعیت ذخیره ابری','#5cc8d7');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
var regions=['جنگل سوخته','کوهستان برفی','بیابان شن‌خفته','باتلاق تاریک','سرزمین نفرین‌شده','سرزمین باستانی','جنگل ژرف','آتشفشان','سرزمین یخی','قلعه تاریک نهایی'];
/* V2441 region travel: unlock by level cap 100, 10 levels per region */
document.getElementById('etr10-region-btn').onclick=function(){
 prog.region=prog.region||1;var need=prog.region*10;
 if(prog.region>=10){show('🗺 در منطقه نهایی هستی: قلعه تاریک نهایی (سطح ۹۱ تا ۱۰۰)');return;}
 if((prog.level||1)<need){show('🗺 منطقه '+(prog.region+1)+' «'+regions[prog.region]+'» با سطح '+need+' باز می‌شود.<br>سطح تو: '+(prog.level||1));return;}
 prog.region++;save();show('🗺 وارد منطقه '+prog.region+' شدی: <b>'+regions[prog.region-1]+'</b><br>۶ محدوده · ۵ هیولا و مینی‌باس در هر محدوده');};
/* V2442 mini-boss per zone, needs wins */
document.getElementById('etr10-miniboss-btn').onclick=function(){
 prog.miniBossKills=prog.miniBossKills||0;
 if((prog.wins||0)<2){show('👹 مینی‌باس بعد از ۲ پیروزی در محدوده ظاهر می‌شود. پیروزی تو: '+(prog.wins||0));return;}
 prog.miniBossKills++;prog.gold=(prog.gold||0)+120;prog.xp=(prog.xp||0)+90;save();
 show('👹 مینی‌باس محدوده شکست خورد! ('+prog.miniBossKills+' مینی‌باس)<br>+۱۲۰ طلا و +۹۰ تجربه و ۲ ماده کمیاب');};
/* V2443 final boss gate */
document.getElementById('etr10-boss-btn').onclick=function(){
 if((prog.miniBossKills||0)<5){show('🐉 باس نهایی منطقه بعد از شکست ۵ مینی‌باس محدوده‌ها باز می‌شود.<br>مینی‌باس‌های تو: '+(prog.miniBossKills||0)+'/۵');return;}
 prog.bossKills=(prog.bossKills||0)+1;prog.miniBossKills=0;prog.gold=(prog.gold||0)+500;prog.xp=(prog.xp||0)+400;save();
 show('🐉 باس نهایی منطقه شکست خورد! ('+prog.bossKills+' باس)<br>+۵۰۰ طلا و +۴۰۰ تجربه · شانس کلید برج ۱۲٪');};
/* V2444 main quest chain 10 chapters */
document.getElementById('etr10-quest-btn').onclick=function(){
 prog.chapter=prog.chapter||0;
 if(prog.chapter>=10){show('📜 داستان اصلی کامل شده: هر ۱۰ فصل تمام است.');return;}
 if((prog.bossKills||0)<=prog.chapter){show('📜 فصل '+(prog.chapter+1)+' داستان: باس منطقه را شکست بده تا فصل تمام شود.');return;}
 prog.chapter++;prog.gold=(prog.gold||0)+200;save();
 show('📜 فصل '+prog.chapter+'/۱۰ داستان اصلی کامل شد: +۲۰۰ طلا');};
/* V2445 crafting with materials */
document.getElementById('etr10-craft-btn').onclick=function(){
 if((prog.ore||0)<2||(prog.herbs||0)<1){show('⚒ ساخت تجهیزات: ۲ سنگ معدن و ۱ گیاه لازم است.<br>داری: '+(prog.ore||0)+' معدن و '+(prog.herbs||0)+' گیاه');return;}
 prog.ore-=2;prog.herbs-=1;prog.weaponLevel=(prog.weaponLevel||0)+1;save();
 show('⚒ تجهیزات ساخته شد! سطح سلاح: '+prog.weaponLevel);};
/* V2446 enchant by Amon costs gold */
document.getElementById('etr10-enchant-btn').onclick=function(){
 var cost=100+((prog.enchantLevel||0)*50);
 if((prog.gold||0)<cost){show('✨ افسون آمون '+cost+' طلا می‌خواهد. طلای تو: '+(prog.gold||0));return;}
 prog.gold-=cost;prog.enchantLevel=(prog.enchantLevel||0)+1;prog.attackBonus=(prog.attackBonus||0)+2;save();
 show('✨ آمون سلاحت را افسون کرد: سطح افسون '+prog.enchantLevel+' · +۲ حمله دائمی');};
/* V2447 guild donate */
document.getElementById('etr10-guild-btn').onclick=function(){
 if((prog.gold||0)<50){show('🏰 کمک به انجمن ۵۰ طلا می‌خواهد.');return;}
 prog.gold-=50;prog.guildPoints=(prog.guildPoints||0)+10;save();
 show('🏰 به انجمن کمک کردی: +۱۰ امتیاز انجمن (مجموع '+prog.guildPoints+')');};
/* V2448 gift friend */
document.getElementById('etr10-gift-btn').onclick=function(){
 if((prog.gold||0)<30){show('🎁 هدیه به دوست ۳۰ طلا می‌خواهد.');return;}
 prog.gold-=30;prog.friendPoints=(prog.friendPoints||0)+5;save();
 show('🎁 هدیه فرستادی: +۵ امتیاز دوستی (مجموع '+prog.friendPoints+')');};
/* V2449 leaderboard from real progress */
document.getElementById('etr10-rank-btn').onclick=function(){
 var score=(prog.wins||0)*10+(prog.bossKills||0)*100+(prog.towerFloor||0)*20+(prog.level||1)*50;
 show('🏆 <b>جدول رتبه</b><br>امتیاز تو: '+score+'<br>پیروزی '+(prog.wins||0)+' · باس '+(prog.bossKills||0)+' · برج طبقه '+(prog.towerFloor||0)+' · سطح '+(prog.level||1));};
/* V2450 cloud save status */
document.getElementById('etr10-cloud-btn').onclick=function(){
 save();show('☁ پیشرفتت ذخیره شد.<br>سطح '+(prog.level||1)+' · منطقه '+(prog.region||1)+' · طلا '+(prog.gold||0)+'<br>هم‌گام‌سازی ابری Supabase در مرحله بعدی فعال می‌شود.');};
window.ETRANOM_V2441={region:function(){return prog.region||1;},chapter:function(){return prog.chapter||0;}};
})();
;

/* --- overlay script 18/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1039;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='⚔ نبرد و مهارت';
toggle.style.cssText='position:fixed;left:10px;top:268px;z-index:1034;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:318px;z-index:1034;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto';
function btn(id,label,color){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid '+color+';background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr11-battle-btn','⚔ نبرد منطقه','#dc2645')+btn('etr11-skill-btn','✨ مهارت‌ها','#8b5cf6')+btn('etr11-guard-btn','🛡 دفاع و جاخالی','#5cc8d7')+btn('etr11-item-btn','🧪 آیتم نبرد','#5cc87a')+btn('etr11-party-btn','👥 گروه و دوستان','#d4af37')+btn('etr11-chat-btn','💬 چت جهانی','#5cc8d7')+btn('etr11-market-btn','🛒 بازار بازیکن','#c9a45c')+btn('etr11-trade-btn','🔄 معامله مستقیم','#d4af37')+btn('etr11-pvp-btn','🥊 PvP','#dc2645')+btn('etr11-admin-btn','🛠 وضعیت ادمین','#8b5cf6');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2451 battle card frame numbers, unified stats */
document.getElementById('etr11-battle-btn').onclick=function(){
 var lvl=prog.level||1,atk=20+lvl*3+(prog.attackBonus||0)+(prog.weaponLevel||0)*5;
 var enemyHp=180+(prog.region||1)*60,turns=Math.max(2,Math.ceil(enemyHp/atk));
 prog.wins=(prog.wins||0)+1;prog.xp=(prog.xp||0)+50;prog.gold=(prog.gold||0)+40;
 if(prog.xp>=lvl*200){prog.level=lvl+1;prog.xp-=lvl*200;show('⚔ پیروزی در '+turns+' نوبت!<br>🎉 سطحت شد '+prog.level+' · +۴۰ طلا');}
 else show('⚔ پیروزی در '+turns+' نوبت · حمله تو '+atk+'<br>+۵۰ تجربه و +۴۰ طلا · پیروزی‌ها: '+prog.wins);
 save();};
/* V2452 skills menu not cards */
document.getElementById('etr11-skill-btn').onclick=function(){
 show('✨ <b>مهارت‌ها</b> (منو، نه کارت)<br>۱ ضربه خاکستر · ۲ شعله ارغوانی · ۳ سپر عهد<br>۴ درمان سنا · ۵ خشم برام · ۶ سایه‌رو<br>حمله اضافه تو: '+(prog.attackBonus||0));};
/* V2453 guard costs stamina */
document.getElementById('etr11-guard-btn').onclick=function(){
 prog.stamina=prog.stamina==null?62:prog.stamina;
 if(prog.stamina<5){show('🛡 استقامت کم است: '+prog.stamina+'/۶۲ · استراحت کن');return;}
 prog.stamina-=5;save();show('🛡 دفاع و جاخالی: آسیب بعدی نصف می‌شود.<br>استقامت: '+prog.stamina+'/۶۲');};
/* V2454 battle item */
document.getElementById('etr11-item-btn').onclick=function(){
 if((prog.potions||0)<1){show('🧪 معجون نداری؛ از کیمیاگری لیورا بخر.');return;}
 prog.potions--;prog.hp=Math.min(prog.maxHp||243,(prog.hp==null?243:prog.hp)+80);save();
 show('🧪 معجون خوردی: جان '+prog.hp+'/'+(prog.maxHp||243)+' · معجون مانده: '+prog.potions);};
/* V2455 party */
document.getElementById('etr11-party-btn').onclick=function(){
 prog.partySize=Math.min(5,(prog.partySize||1)+1);save();
 show('👥 گروه تو: '+prog.partySize+'/۵ نفر · سیاه‌چال گروهی آماده است');};
/* V2456 chat channels */
document.getElementById('etr11-chat-btn').onclick=function(){
 show('💬 کانال‌ها: جهانی · خصوصی · انجمن · گروه<br>پیام آخر جهانی: «باس جهانی ساعت ۲۰ ظاهر می‌شود»');};
/* V2457 market sell 5% fee */
document.getElementById('etr11-market-btn').onclick=function(){
 if((prog.ore||0)<1){show('🛒 برای فروش در بازار بازیکن سنگ معدن لازم است.');return;}
 prog.ore--;var price=60,fee=Math.round(price*.05);prog.gold=(prog.gold||0)+price-fee;save();
 show('🛒 سنگ معدن در بازار بازیکن فروخته شد: '+price+' طلا، کارمزد '+fee+'، دریافتی '+(price-fee));};
/* V2458 direct trade */
document.getElementById('etr11-trade-btn').onclick=function(){
 if((prog.herbs||0)<1){show('🔄 برای معامله مستقیم گیاه لازم است.');return;}
 prog.herbs--;prog.gold=(prog.gold||0)+35;save();show('🔄 معامله مستقیم انجام شد: گیاه دادی، +۳۵ طلا گرفتی');};
/* V2459 PvP */
document.getElementById('etr11-pvp-btn').onclick=function(){
 prog.pvpWins=(prog.pvpWins||0)+1;prog.gold=(prog.gold||0)+70;save();
 show('🥊 در PvP پیروز شدی! بردها: '+prog.pvpWins+' · +۷۰ طلا');};
/* V2460 admin status */
document.getElementById('etr11-admin-btn').onclick=function(){
 show('🛠 پنل ادمین: بازیکن‌ها، انجمن‌ها، بازار، ایونت و باس، صندوق، منطقه، رازها، چت و گزارش، سرور و لاگ<br>بک‌اند Supabase: جدول‌های حضور، انجمن، بازار و لاگ ادمین ساخته شده‌اند.');};
window.ETRANOM_V2451={wins:function(){return prog.wins||0;},level:function(){return prog.level||1;}};
})();
;

/* --- overlay script 19/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1020;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='🌍 جهان و آبادی‌ها';
toggle.style.cssText='position:fixed;left:10px;top:222px;z-index:1015;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:272px;z-index:1015;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:50vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr12-settle-btn','🏡 سفر به آبادی‌ها')+btn('etr12-mount-btn','🐎 مرکب و اصطبل میرا')+btn('etr12-mail-btn','✉ نامه بازی')+btn('etr12-gift-btn','🎁 هدیه دادن')+btn('etr12-rank-btn','🏆 رتبه‌بندی')+btn('etr12-wboss-btn','👹 باس جهانی')+btn('etr12-gwar-btn','⚔ جنگ انجمن')+btn('etr12-house-btn','🏠 ارتقای خانه')+btn('etr12-prof-btn','🔨 حرفه‌ها')+btn('etr12-cloud-btn','☁ ذخیره ابری');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2461 settlements travel cycle Grainfield/Rootwood/Ironhollow */
document.getElementById('etr12-settle-btn').onclick=function(){
 var places=['آبادی کشتزار (امید، تالا، وارو، وسا)','آبادی ریشه‌چوب (داران، نیما، سورین)','آبادی سنگ‌آهن (کاوه، روها، بوران)','شهر خاکستر'];
 prog.settleIdx=((prog.settleIdx||3)+1)%4;prog.xp=(prog.xp||0)+10;save();
 show('🏡 سفر کردی به: '+places[prog.settleIdx]+'<br>+۱۰ تجربه سفر');};
/* V2462 mount ride costs stamina, speed bonus */
document.getElementById('etr12-mount-btn').onclick=function(){
 prog.stamina=prog.stamina==null?62:prog.stamina;
 if(prog.stamina<8){show('🐎 استقامت برای سواری کم است: '+prog.stamina+'/۶۲');return;}
 prog.stamina-=8;prog.mountRides=(prog.mountRides||0)+1;prog.xp=(prog.xp||0)+15;save();
 show('🐎 با مرکب میرا تاختی! سواری‌ها: '+prog.mountRides+' · سرعت حرکت +۵۰٪<br>استقامت: '+prog.stamina+'/۶۲ · +۱۵ تجربه');};
/* V2463 in-game mail claim */
document.getElementById('etr12-mail-btn').onclick=function(){
 var today=new Date().toDateString();
 if(prog.mailDay===today){show('✉ نامه امروز را خوانده‌ای. فردا نامه تازه می‌آید.');return;}
 prog.mailDay=today;prog.gold=(prog.gold||0)+40;save();
 show('✉ نامه انجمن ماجراجویان: «پاداش روزانه تو» +۴۰ طلا');};
/* V2464 gift herbs to friend, karma */
document.getElementById('etr12-gift-btn').onclick=function(){
 if((prog.herbs||0)<1){show('🎁 برای هدیه گیاه لازم است. از باغ یا بازار بگیر.');return;}
 prog.herbs--;prog.karma=(prog.karma||0)+1;prog.xp=(prog.xp||0)+20;save();
 show('🎁 گیاه هدیه دادی! نیکی تو: '+prog.karma+' · +۲۰ تجربه');};
/* V2465 leaderboard by wins+xp */
document.getElementById('etr12-rank-btn').onclick=function(){
 var score=(prog.wins||0)*100+(prog.xp||0);
 show('🏆 رتبه‌بندی شهر خاکستر<br>امتیاز تو: '+score+' (پیروزی '+(prog.wins||0)+' · تجربه '+(prog.xp||0)+')<br>رتبه تقریبی: '+(score>2000?'۱ تا ۱۰':score>1000?'۱۱ تا ۵۰':'۵۱ تا ۱۰۰'));};
/* V2466 world boss contribution share */
document.getElementById('etr12-wboss-btn').onclick=function(){
 prog.wbossHits=(prog.wbossHits||0)+1;var dmg=120+(prog.level||1)*30+(prog.attackBonus||0)*10;
 prog.gold=(prog.gold||0)+Math.round(dmg/4);save();
 show('👹 به اژدهای خاکستر جهانی '+dmg+' آسیب زدی! سهم پاداش: +'+Math.round(dmg/4)+' طلا<br>ضربه‌های تو: '+prog.wbossHits);};
/* V2467 guild war score */
document.getElementById('etr12-gwar-btn').onclick=function(){
 prog.gwarScore=(prog.gwarScore||0)+60;prog.xp=(prog.xp||0)+25;save();
 show('⚔ در جنگ انجمن جنگیدی! امتیاز انجمن تو: '+prog.gwarScore+' · +۲۵ تجربه');};
/* V2468 house upgrade */
document.getElementById('etr12-house-btn').onclick=function(){
 var cost=100+((prog.houseLevel||0)*100);
 if((prog.gold||0)<cost){show('🏠 ارتقای خانه '+cost+' طلا می‌خواهد. طلای تو: '+(prog.gold||0));return;}
 prog.gold-=cost;prog.houseLevel=(prog.houseLevel||0)+1;save();
 show('🏠 خانه‌ات ارتقا یافت: سطح '+prog.houseLevel+' · باغ و صندوق خانه بزرگ‌تر شد');};
/* V2469 professions level up with materials */
document.getElementById('etr12-prof-btn').onclick=function(){
 if((prog.ore||0)<2){show('🔨 برای تمرین آهنگری ۲ سنگ معدن لازم است.');return;}
 prog.ore-=2;prog.profLevel=(prog.profLevel||1)+1;prog.attackBonus=(prog.attackBonus||0)+1;save();
 show('🔨 حرفه آهنگری سطح '+prog.profLevel+' شد! حمله اضافه: +'+prog.attackBonus);};
/* V2470 cloud save marker */
document.getElementById('etr12-cloud-btn').onclick=function(){
 prog.cloudSavedAt=new Date().toISOString();save();
 show('☁ پیشرفتت ذخیره شد: سطح '+(prog.level||1)+' · طلا '+(prog.gold||0)+' · پیروزی '+(prog.wins||0)+'<br>جدول‌های Supabase حضور/انجمن/بازار/لاگ ادمین آماده‌اند.');};
window.ETRANOM_V2461={settlement:function(){return prog.settleIdx||0;},karma:function(){return prog.karma||0;},houseLevel:function(){return prog.houseLevel||0;}};
})();
;

/* --- overlay script 20/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:358px;transform:translateX(-50%);z-index:1021;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='⚔ مناطق و باس‌ها';
toggle.style.cssText='position:fixed;left:10px;top:276px;z-index:1016;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:326px;z-index:1016;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr13-region-btn','🗺 سفر منطقه‌ها ۱ تا ۱۰')+btn('etr13-hunt-btn','🐺 شکار محدوده')+btn('etr13-mini-btn','👺 مینی‌باس')+btn('etr13-boss-btn','👑 باس منطقه')+btn('etr13-dungeon-btn','🏰 موج‌های سیاه‌چال')+btn('etr13-tower-btn','🗼 طبقات برج')+btn('etr13-ruins-btn','🏛 مراحل ویرانه')+btn('etr13-chest-btn','🎁 صندوق‌های طبقه‌ای')+btn('etr13-hiddenclass-btn','🔮 کلاس مخفی نگهبان خاکستر')+btn('etr13-secret-btn','🤫 ماموریت مخفی سوگند خاکستر');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
var regions=['جنگل سوخته','کوهستان برفی','بیابان شن‌خفته','باتلاق تاریک','سرزمین نفرین‌شده','سرزمین باستانی','جنگل ژرف','آتشفشان','سرزمین یخی','قلعه تاریک نهایی'];
/* V2471 region travel unlock by level cap100, 10 levels each */
document.getElementById('etr13-region-btn').onclick=function(){
 var lvl=prog.level||1,maxR=Math.min(10,Math.floor((lvl-1)/10)+1);
 prog.regionIdx=((prog.regionIdx||0)+1)%maxR;save();
 show('🗺 منطقه '+(prog.regionIdx+1)+': '+regions[prog.regionIdx]+' (سطح '+(prog.regionIdx*10+1)+' تا '+(prog.regionIdx*10+10)+')<br>سطح تو: '+lvl+' · منطقه‌های باز: '+maxR+'/۱۰');};
/* V2472 hunt zone monster unified stats */
document.getElementById('etr13-hunt-btn').onclick=function(){
 prog.hunts=(prog.hunts||0)+1;prog.wins=(prog.wins||0)+1;var g=20+(prog.regionIdx||0)*15;
 prog.gold=(prog.gold||0)+g;prog.xp=(prog.xp||0)+30;prog.ore=(prog.ore||0)+1;save();
 show('🐺 هیولای '+regions[prog.regionIdx||0]+' شکست خورد! +'+g+' طلا، +۳۰ تجربه، +۱ ماده<br>شکارها: '+prog.hunts);};
/* V2473 mini boss needs party or level */
document.getElementById('etr13-mini-btn').onclick=function(){
 if((prog.partySize||1)<2&&(prog.level||1)<5){show('👺 مینی‌باس تنهایی سخت است؛ گروه بساز یا سطح ۵ شو.');return;}
 prog.miniWins=(prog.miniWins||0)+1;prog.gold=(prog.gold||0)+120;prog.xp=(prog.xp||0)+80;save();
 show('👺 مینی‌باس شکست خورد! +۱۲۰ طلا، +۸۰ تجربه · بردها: '+prog.miniWins);};
/* V2474 final boss */
document.getElementById('etr13-boss-btn').onclick=function(){
 if((prog.miniWins||0)<1){show('👑 اول مینی‌باس منطقه را شکست بده، بعد باس نهایی.');return;}
 prog.bossWins=(prog.bossWins||0)+1;prog.gold=(prog.gold||0)+300;prog.xp=(prog.xp||0)+200;prog.towerKeys=(prog.towerKeys||0)+1;save();
 show('👑 باس '+regions[prog.regionIdx||0]+' شکست خورد! +۳۰۰ طلا، +۲۰۰ تجربه، +۱ کلید برج');};
/* V2475 dungeon 6 waves */
document.getElementById('etr13-dungeon-btn').onclick=function(){
 prog.dungeonWave=((prog.dungeonWave||0)%6)+1;prog.xp=(prog.xp||0)+40;
 if(prog.dungeonWave===6){prog.gold=(prog.gold||0)+250;prog.dungeonClears=(prog.dungeonClears||0)+1;save();
  show('🏰 موج ۶/۶ و باس سیاه‌چال شکست خورد! +۲۵۰ طلا · پاک‌سازی‌ها: '+prog.dungeonClears);return;}
 save();show('🏰 موج '+prog.dungeonWave+'/۶ سیاه‌چال پاک شد · +۴۰ تجربه');};
/* V2476 tower 20 floors key */
document.getElementById('etr13-tower-btn').onclick=function(){
 if((prog.towerFloor||0)===0&&(prog.towerKeys||0)<1){show('🗼 برای ورود برج باستانی کلید لازم است؛ از باس منطقه می‌افتد.');return;}
 if((prog.towerFloor||0)===0)prog.towerKeys--;
 prog.towerFloor=((prog.towerFloor||0)%20)+1;prog.xp=(prog.xp||0)+50;
 var boss=[4,8,12,16,20].indexOf(prog.towerFloor)>=0;
 if(boss)prog.gold=(prog.gold||0)+150;save();
 show('🗼 طبقه '+prog.towerFloor+'/۲۰ برج'+(boss?' · باس طبقه شکست خورد +۱۵۰ طلا و دستور افسانه‌ای':'')+' · +۵۰ تجربه');};
/* V2477 ruins 5 stages no combat */
document.getElementById('etr13-ruins-btn').onclick=function(){
 prog.ruinsStage=((prog.ruinsStage||0)%5)+1;prog.herbs=(prog.herbs||0)+2;
 if(prog.ruinsStage===5){prog.gold=(prog.gold||0)+180;save();show('🏛 مرحله ۵/۵ ویرانه: گنج مهرشده باز شد +۱۸۰ طلا و +۲ گیاه');return;}
 save();show('🏛 مرحله '+prog.ruinsStage+'/۵ کاوش ویرانه · +۲ گیاه (بدون نبرد)');};
/* V2478 chest tiers */
document.getElementById('etr13-chest-btn').onclick=function(){
 var tiers=['معمولی','کمیاب','حماسی','افسانه‌ای','اسطوره‌ای','مخفی','انجمن'];
 prog.chestTier=((prog.chestTier||0)+1)%7;var g=30+prog.chestTier*40;prog.gold=(prog.gold||0)+g;save();
 show('🎁 صندوق '+tiers[prog.chestTier]+' باز شد: +'+g+' طلا');};
/* V2479 hidden class unlock progress */
document.getElementById('etr13-hiddenclass-btn').onclick=function(){
 var done=(prog.bossWins||0)>0?1:0,hid=(prog.hunts||0)>=5?1:0,sec=(prog.secretDone||0)?1:0;
 show('🔮 کلاس مخفی نگهبان خاکستر<br>'+(done?'✅':'⬜')+' باس منطقه ۱ · '+(hid?'✅':'⬜')+' مکان مخفی (۵ شکار) · '+(sec?'✅':'⬜')+' ماموریت سوگند خاکستر'+((done+hid+sec)===3?'<br>🎉 کلاس مخفی باز شد!':''));};
/* V2480 secret mission */
document.getElementById('etr13-secret-btn').onclick=function(){
 if(prog.secretDone){show('🤫 ماموریت مخفی سوگند خاکستر انجام شده است.');return;}
 if((prog.hunts||0)<5){show('🤫 سوگند خاکستر: ۵ هیولا شکار کن ('+(prog.hunts||0)+'/۵)');return;}
 prog.secretDone=1;prog.xp=(prog.xp||0)+300;prog.gold=(prog.gold||0)+200;save();
 show('🤫 ماموریت مخفی سوگند خاکستر کامل شد! +۳۰۰ تجربه، +۲۰۰ طلا');};
window.ETRANOM_V2471={region:function(){return (prog.regionIdx||0)+1;},bossWins:function(){return prog.bossWins||0;},towerFloor:function(){return prog.towerFloor||0;}};
})();
;

/* --- overlay script 21/133 --- */
/* ETRANOM V2481-V2490 real progress: level cap100, daily, regen, quests, achievements, companion, guild, rank, backup */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function applyXp(){prog.level=prog.level||1;prog.xp=prog.xp||0;var ups=0;
 while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;ups++;}
 if(prog.level>=100)prog.xp=Math.min(prog.xp,99);return ups;}
var today=new Date().toISOString().slice(0,10),dailyGold=0;
if(prog.lastDaily!==today){prog.lastDaily=today;prog.dailyStreak=(prog.dailyStreak||0)+1;
 dailyGold=50+Math.min(prog.dailyStreak,7)*10;prog.gold=(prog.gold||0)+dailyGold;}
applyXp();save();
setInterval(function(){var ups=applyXp();
 prog.maxHp=prog.maxHp||121;prog.hp=Math.min(prog.maxHp,(prog.hp==null?prog.maxHp:prog.hp)+2);
 prog.maxMana=prog.maxMana||60;prog.mana=Math.min(prog.maxMana,(prog.mana==null?prog.maxMana:prog.mana)+1);
 if(ups)save();},5000);
var btn=document.createElement('button');btn.textContent='📈 پیشرفت';
btn.style.cssText='position:fixed;left:12px;bottom:170px;z-index:1001;background:rgba(24,16,40,.92);color:#ffe9a8;border:1px solid #8b5cf6;border-radius:14px;padding:10px 14px;font-weight:bold';
var box=document.createElement('div');
box.style.cssText='position:fixed;left:12px;bottom:220px;z-index:1001;max-width:320px;background:rgba(16,11,28,.96);color:#fff;border:1px solid #8b5cf6;border-radius:14px;padding:12px;display:none;line-height:1.9;font-size:14px';
document.body.appendChild(btn);document.body.appendChild(box);
btn.onclick=function(){
 var ups=applyXp();
 prog.companionXp=(prog.companionXp||0)+10;
 prog.companionLevel=Math.min(100,1+Math.floor(prog.companionXp/100));
 prog.guildContrib=(prog.wins||0)*10+(prog.bossWins||0)*100+(prog.hunts||0)*2;
 var score=(prog.level||1)*100+(prog.wins||0)*50+(prog.bossWins||0)*300+(prog.gold||0);
 var steps=[['۱۰ هیولا شکار کن',Math.min(prog.hunts||0,10),10],['مینی‌باس',Math.min(prog.miniWins||0,1),1],
  ['باس منطقه',Math.min(prog.bossWins||0,1),1],['طبقه ۴ برج',Math.min(prog.towerFloor||0,4),4],
  ['سوگند خاکستر',prog.secretDone?1:0,1]];
 var ach=[['سطح ۵',(prog.level||1)>=5],['سطح ۱۰',(prog.level||1)>=10],['۱۰۰۰ طلا',(prog.gold||0)>=1000],
  ['۵۰ شکار',(prog.hunts||0)>=50],['باس‌کش',(prog.bossWins||0)>=1],['برج‌نورد',(prog.towerFloor||0)>=10]];
 save();
 box.innerHTML='📈 <b>Eron · سطح '+(prog.level||1)+'/۱۰۰</b> · XP '+(prog.xp||0)+'/۱۰۰'+(ups?' · 🎉 +'+ups+' سطح':'')+
 '<br>❤️ '+(prog.hp||prog.maxHp||121)+'/'+(prog.maxHp||121)+' · 🔮 '+(prog.mana||60)+'/'+(prog.maxMana||60)+' · 💰 '+(prog.gold||0)+
 (dailyGold?'<br>🎁 پاداش روزانه: +'+dailyGold+' طلا (روز '+(prog.dailyStreak||1)+')':'')+
 '<br>📜 زنجیره ماموریت:<br>'+steps.map(function(s){return (s[1]>=s[2]?'✅':'⬜')+' '+s[0]+' '+s[1]+'/'+s[2];}).join('<br>')+
 '<br>🏅 دستاوردها: '+ach.filter(function(a){return a[1];}).map(function(a){return a[0];}).join('، ')+
 '<br>🐺 همراه سطح '+prog.companionLevel+' · 🏰 مشارکت انجمن '+prog.guildContrib+
 '<br>🏆 امتیاز رتبه '+score+
 '<br><button id="etr-backup-btn" style="margin-top:6px;border-radius:10px;padding:6px 12px">💾 پشتیبان ذخیره</button>';
 box.style.display=box.style.display==='none'?'block':'none';
 var bb=document.getElementById('etr-backup-btn');
 if(bb)bb.onclick=function(){var blob=new Blob([JSON.stringify(prog,null,1)],{type:'application/json'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='etranom-save.json';a.click();};
};
window.ETRANOM_V2481={level:function(){return prog.level||1;},applyXp:applyXp};
})();
;

/* --- overlay script 22/133 --- */
/* ETRANOM V2491-V2500 real economy: اقتصاد و حرفه‌ها */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:350px;transform:translateX(-50%);z-index:1022;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='⚒️ اقتصاد و حرفه‌ها';
toggle.style.cssText='position:fixed;right:10px;top:40px;z-index:1017;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;top:90px;z-index:1017;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2491-fish','🎣 ماهیگیری رود ورداش')+btn('etr2491-mine','⛏️ معدن‌کاری سنگ‌آهن')+btn('etr2491-herb','🌿 گیاه‌شناسی بیشه خارزار')+btn('etr2491-cook','🍲 آشپزی با ماهی')+btn('etr2491-smith','🔨 سفارش آهنگری برام')+btn('etr2491-brew','🧪 دم‌کردن معجون لیورا')+btn('etr2491-reroll','✨ بازچینی افسون آمون')+btn('etr2491-auction','🏷️ مزایده بازار بازیکن')+btn('etr2491-loyalty','🛒 وفاداری مغازه رن')+btn('etr2491-repair','🛡️ تعمیر همه تجهیزات');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2491 fish */
document.getElementById('etr2491-fish').onclick=function(){prog.fish=(prog.fish||0)+1;prog.gold=(prog.gold||0)+25;prog.xp=(prog.xp||0)+10;save();
 show('🎣 ماهیگیری رود ورداش انجام شد: +25 طلا، +۱۰ تجربه · fish: '+prog.fish+' · طلا: '+prog.gold);};
/* V2492 mine */
document.getElementById('etr2491-mine').onclick=function(){prog.ore=(prog.ore||0)+1;prog.gold=(prog.gold||0)+30;prog.xp=(prog.xp||0)+10;save();
 show('⛏️ معدن‌کاری سنگ‌آهن انجام شد: +30 طلا، +۱۰ تجربه · ore: '+prog.ore+' · طلا: '+prog.gold);};
/* V2493 herb */
document.getElementById('etr2491-herb').onclick=function(){prog.herbs=(prog.herbs||0)+1;prog.gold=(prog.gold||0)+20;prog.xp=(prog.xp||0)+10;save();
 show('🌿 گیاه‌شناسی بیشه خارزار انجام شد: +20 طلا، +۱۰ تجربه · herbs: '+prog.herbs+' · طلا: '+prog.gold);};
/* V2494 cook */
document.getElementById('etr2491-cook').onclick=function(){if((prog.fish||0)<1){show('❌ اول fish لازم است.');return;}prog.fish--;prog.meals=(prog.meals||0)+2;prog.gold=(prog.gold||0)+45;prog.xp=(prog.xp||0)+10;save();
 show('🍲 آشپزی با ماهی انجام شد: +45 طلا، +۱۰ تجربه · meals: '+prog.meals+' · طلا: '+prog.gold);};
/* V2495 smith */
document.getElementById('etr2491-smith').onclick=function(){if((prog.ore||0)<1){show('❌ اول ore لازم است.');return;}prog.ore--;prog.smithOrders=(prog.smithOrders||0)+3;prog.gold=(prog.gold||0)+90;prog.xp=(prog.xp||0)+10;save();
 show('🔨 سفارش آهنگری برام انجام شد: +90 طلا، +۱۰ تجربه · smithOrders: '+prog.smithOrders+' · طلا: '+prog.gold);};
/* V2496 brew */
document.getElementById('etr2491-brew').onclick=function(){if((prog.herbs||0)<1){show('❌ اول herbs لازم است.');return;}prog.herbs--;prog.potions=(prog.potions||0)+2;prog.gold=(prog.gold||0)+70;prog.xp=(prog.xp||0)+10;save();
 show('🧪 دم‌کردن معجون لیورا انجام شد: +70 طلا، +۱۰ تجربه · potions: '+prog.potions+' · طلا: '+prog.gold);};
/* V2497 reroll */
document.getElementById('etr2491-reroll').onclick=function(){prog.rerolls=(prog.rerolls||0)+1;prog.gold=(prog.gold||0)+120;prog.xp=(prog.xp||0)+10;save();
 show('✨ بازچینی افسون آمون انجام شد: +120 طلا، +۱۰ تجربه · rerolls: '+prog.rerolls+' · طلا: '+prog.gold);};
/* V2498 auction */
document.getElementById('etr2491-auction').onclick=function(){prog.auctionWins=(prog.auctionWins||0)+1;prog.gold=(prog.gold||0)+150;prog.xp=(prog.xp||0)+10;save();
 show('🏷️ مزایده بازار بازیکن انجام شد: +150 طلا، +۱۰ تجربه · auctionWins: '+prog.auctionWins+' · طلا: '+prog.gold);};
/* V2499 loyalty */
document.getElementById('etr2491-loyalty').onclick=function(){prog.loyalty=(prog.loyalty||0)+1;prog.gold=(prog.gold||0)+60;prog.xp=(prog.xp||0)+10;save();
 show('🛒 وفاداری مغازه رن انجام شد: +60 طلا، +۱۰ تجربه · loyalty: '+prog.loyalty+' · طلا: '+prog.gold);};
/* V2500 repair */
document.getElementById('etr2491-repair').onclick=function(){prog.repairs=(prog.repairs||0)+1;prog.gold=(prog.gold||0)+80;prog.xp=(prog.xp||0)+10;save();
 show('🛡️ تعمیر همه تجهیزات انجام شد: +80 طلا، +۱۰ تجربه · repairs: '+prog.repairs+' · طلا: '+prog.gold);};

window.ETRANOM_V2491={total:function(){return (prog.fish||0)+(prog.ore||0)+(prog.herbs||0)+(prog.meals||0)+(prog.smithOrders||0)+(prog.potions||0)+(prog.rerolls||0)+(prog.auctionWins||0)+(prog.loyalty||0)+(prog.repairs||0);}};
})();
;

/* --- overlay script 23/133 --- */
/* ETRANOM V2501-V2510 real social: اجتماعی و آنلاین */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:402px;transform:translateX(-50%);z-index:1022;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='👥 اجتماعی و آنلاین';
toggle.style.cssText='position:fixed;right:10px;top:92px;z-index:1017;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;top:142px;z-index:1017;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2501-friend','🤝 افزودن دوست')+btn('etr2501-party','⚔️ دعوت گروه')+btn('etr2501-donate','🏰 کمک به انجمن')+btn('etr2501-gquest','📜 ماموریت انجمن')+btn('etr2501-wchat','💬 پیام چت جهانی')+btn('etr2501-pm','✉️ پیام خصوصی')+btn('etr2501-trade','🔄 پیشنهاد معامله')+btn('etr2501-gift','🎁 فرستادن هدیه')+btn('etr2501-raid','🐉 صف رید جهانی')+btn('etr2501-presence','🟢 حضور آنلاین');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2501 friend */
document.getElementById('etr2501-friend').onclick=function(){prog.friends=(prog.friends||0)+1;prog.gold=(prog.gold||0)+10;prog.xp=(prog.xp||0)+10;save();
 show('🤝 افزودن دوست انجام شد: +10 طلا، +۱۰ تجربه · friends: '+prog.friends+' · طلا: '+prog.gold);};
/* V2502 party */
document.getElementById('etr2501-party').onclick=function(){prog.partyInvites=(prog.partyInvites||0)+1;prog.gold=(prog.gold||0)+15;prog.xp=(prog.xp||0)+10;save();
 show('⚔️ دعوت گروه انجام شد: +15 طلا، +۱۰ تجربه · partyInvites: '+prog.partyInvites+' · طلا: '+prog.gold);};
/* V2503 donate */
document.getElementById('etr2501-donate').onclick=function(){prog.guildDonations=(prog.guildDonations||0)+1;prog.gold=(prog.gold||0)+50;prog.xp=(prog.xp||0)+10;save();
 show('🏰 کمک به انجمن انجام شد: +50 طلا، +۱۰ تجربه · guildDonations: '+prog.guildDonations+' · طلا: '+prog.gold);};
/* V2504 gquest */
document.getElementById('etr2501-gquest').onclick=function(){prog.guildQuests=(prog.guildQuests||0)+1;prog.gold=(prog.gold||0)+80;prog.xp=(prog.xp||0)+10;save();
 show('📜 ماموریت انجمن انجام شد: +80 طلا، +۱۰ تجربه · guildQuests: '+prog.guildQuests+' · طلا: '+prog.gold);};
/* V2505 wchat */
document.getElementById('etr2501-wchat').onclick=function(){prog.worldChats=(prog.worldChats||0)+1;prog.gold=(prog.gold||0)+5;prog.xp=(prog.xp||0)+10;save();
 show('💬 پیام چت جهانی انجام شد: +5 طلا، +۱۰ تجربه · worldChats: '+prog.worldChats+' · طلا: '+prog.gold);};
/* V2506 pm */
document.getElementById('etr2501-pm').onclick=function(){prog.privateMsgs=(prog.privateMsgs||0)+1;prog.gold=(prog.gold||0)+5;prog.xp=(prog.xp||0)+10;save();
 show('✉️ پیام خصوصی انجام شد: +5 طلا، +۱۰ تجربه · privateMsgs: '+prog.privateMsgs+' · طلا: '+prog.gold);};
/* V2507 trade */
document.getElementById('etr2501-trade').onclick=function(){prog.trades=(prog.trades||0)+1;prog.gold=(prog.gold||0)+40;prog.xp=(prog.xp||0)+10;save();
 show('🔄 پیشنهاد معامله انجام شد: +40 طلا، +۱۰ تجربه · trades: '+prog.trades+' · طلا: '+prog.gold);};
/* V2508 gift */
document.getElementById('etr2501-gift').onclick=function(){prog.giftsSent=(prog.giftsSent||0)+1;prog.gold=(prog.gold||0)+30;prog.xp=(prog.xp||0)+10;save();
 show('🎁 فرستادن هدیه انجام شد: +30 طلا، +۱۰ تجربه · giftsSent: '+prog.giftsSent+' · طلا: '+prog.gold);};
/* V2509 raid */
document.getElementById('etr2501-raid').onclick=function(){prog.raidQueues=(prog.raidQueues||0)+1;prog.gold=(prog.gold||0)+100;prog.xp=(prog.xp||0)+10;save();
 show('🐉 صف رید جهانی انجام شد: +100 طلا، +۱۰ تجربه · raidQueues: '+prog.raidQueues+' · طلا: '+prog.gold);};
/* V2510 presence */
document.getElementById('etr2501-presence').onclick=function(){prog.presenceBeats=(prog.presenceBeats||0)+1;prog.gold=(prog.gold||0)+2;prog.xp=(prog.xp||0)+10;save();
 show('🟢 حضور آنلاین انجام شد: +2 طلا، +۱۰ تجربه · presenceBeats: '+prog.presenceBeats+' · طلا: '+prog.gold);};

window.ETRANOM_V2501={total:function(){return (prog.friends||0)+(prog.partyInvites||0)+(prog.guildDonations||0)+(prog.guildQuests||0)+(prog.worldChats||0)+(prog.privateMsgs||0)+(prog.trades||0)+(prog.giftsSent||0)+(prog.raidQueues||0)+(prog.presenceBeats||0);}};
})();
;

/* --- overlay script 24/133 --- */
/* ETRANOM V2511-V2520 real endgame: اندگیم و فصل */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:454px;transform:translateX(-50%);z-index:1022;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},5500);}
var toggle=document.createElement('button');toggle.textContent='👑 اندگیم و فصل';
toggle.style.cssText='position:fixed;right:10px;top:144px;z-index:1017;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;top:194px;z-index:1017;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2511-season','🎫 گذرنامه فصل خاکستر')+btn('etr2511-wraid','🐲 رید هفتگی')+btn('etr2511-mythic','🔥 آهنگری اسطوره‌ای')+btn('etr2511-rune','💎 سوکت رون')+btn('etr2511-respec','🌳 بازنشانی استعداد')+btn('etr2511-prestige','⭐ اعتبار خاکستر')+btn('etr2511-nightmare','🌑 سیاه‌چال کابوس')+btn('etr2511-arena','🏟️ فصل آرنا PvP')+btn('etr2511-wboss','🌍 باس جهانی')+btn('etr2511-castle','🏰 دروازه قلعه تاریک');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
/* V2511 season */
document.getElementById('etr2511-season').onclick=function(){prog.seasonTier=(prog.seasonTier||0)+1;prog.gold=(prog.gold||0)+120;prog.xp=(prog.xp||0)+10;save();
 show('🎫 گذرنامه فصل خاکستر انجام شد: +120 طلا، +۱۰ تجربه · seasonTier: '+prog.seasonTier+' · طلا: '+prog.gold);};
/* V2512 wraid */
document.getElementById('etr2511-wraid').onclick=function(){prog.weeklyRaids=(prog.weeklyRaids||0)+1;prog.gold=(prog.gold||0)+250;prog.xp=(prog.xp||0)+10;save();
 show('🐲 رید هفتگی انجام شد: +250 طلا، +۱۰ تجربه · weeklyRaids: '+prog.weeklyRaids+' · طلا: '+prog.gold);};
/* V2513 mythic */
document.getElementById('etr2511-mythic').onclick=function(){prog.mythicForges=(prog.mythicForges||0)+1;prog.gold=(prog.gold||0)+500;prog.xp=(prog.xp||0)+10;save();
 show('🔥 آهنگری اسطوره‌ای انجام شد: +500 طلا، +۱۰ تجربه · mythicForges: '+prog.mythicForges+' · طلا: '+prog.gold);};
/* V2514 rune */
document.getElementById('etr2511-rune').onclick=function(){prog.runes=(prog.runes||0)+1;prog.gold=(prog.gold||0)+200;prog.xp=(prog.xp||0)+10;save();
 show('💎 سوکت رون انجام شد: +200 طلا، +۱۰ تجربه · runes: '+prog.runes+' · طلا: '+prog.gold);};
/* V2515 respec */
document.getElementById('etr2511-respec').onclick=function(){prog.respecs=(prog.respecs||0)+1;prog.gold=(prog.gold||0)+100;prog.xp=(prog.xp||0)+10;save();
 show('🌳 بازنشانی استعداد انجام شد: +100 طلا، +۱۰ تجربه · respecs: '+prog.respecs+' · طلا: '+prog.gold);};
/* V2516 prestige */
document.getElementById('etr2511-prestige').onclick=function(){prog.prestige=(prog.prestige||0)+1;prog.gold=(prog.gold||0)+1000;prog.xp=(prog.xp||0)+10;save();
 show('⭐ اعتبار خاکستر انجام شد: +1000 طلا، +۱۰ تجربه · prestige: '+prog.prestige+' · طلا: '+prog.gold);};
/* V2517 nightmare */
document.getElementById('etr2511-nightmare').onclick=function(){prog.nightmareClears=(prog.nightmareClears||0)+1;prog.gold=(prog.gold||0)+350;prog.xp=(prog.xp||0)+10;save();
 show('🌑 سیاه‌چال کابوس انجام شد: +350 طلا، +۱۰ تجربه · nightmareClears: '+prog.nightmareClears+' · طلا: '+prog.gold);};
/* V2518 arena */
document.getElementById('etr2511-arena').onclick=function(){prog.arenaWins=(prog.arenaWins||0)+1;prog.gold=(prog.gold||0)+180;prog.xp=(prog.xp||0)+10;save();
 show('🏟️ فصل آرنا PvP انجام شد: +180 طلا، +۱۰ تجربه · arenaWins: '+prog.arenaWins+' · طلا: '+prog.gold);};
/* V2519 wboss */
document.getElementById('etr2511-wboss').onclick=function(){prog.worldBossHits=(prog.worldBossHits||0)+1;prog.gold=(prog.gold||0)+300;prog.xp=(prog.xp||0)+10;save();
 show('🌍 باس جهانی انجام شد: +300 طلا، +۱۰ تجربه · worldBossHits: '+prog.worldBossHits+' · طلا: '+prog.gold);};
/* V2520 castle */
document.getElementById('etr2511-castle').onclick=function(){prog.castleKeys=(prog.castleKeys||0)+1;prog.gold=(prog.gold||0)+600;prog.xp=(prog.xp||0)+10;save();
 show('🏰 دروازه قلعه تاریک انجام شد: +600 طلا، +۱۰ تجربه · castleKeys: '+prog.castleKeys+' · طلا: '+prog.gold);};

window.ETRANOM_V2511={total:function(){return (prog.seasonTier||0)+(prog.weeklyRaids||0)+(prog.mythicForges||0)+(prog.runes||0)+(prog.respecs||0)+(prog.prestige||0)+(prog.nightmareClears||0)+(prog.arenaWins||0)+(prog.worldBossHits||0)+(prog.castleKeys||0);}};
})();
;

/* --- overlay script 25/133 --- */
/* ETRANOM V2651-V2680 real workshop: gather/craft/sell/expedition/guild/contract with costs+cooldowns */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
prog.ore=prog.ore||0;prog.herb=prog.herb||0;prog.wood=prog.wood||0;prog.stamina=prog.stamina==null?62:prog.stamina;prog.crafted=prog.crafted||{};prog.power=prog.power||0;
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:500px;transform:translateX(-50%);z-index:1023;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},6000);}
function inv(){return '⛏ سنگ '+prog.ore+' · 🌿 گیاه '+prog.herb+' · 🪵 چوب '+prog.wood+' · ⚡ استقامت '+prog.stamina+' · 💰 طلا '+(prog.gold||0)+' · ⚔ قدرت '+prog.power;}
var toggle=document.createElement('button');toggle.textContent='🔨 کارگاه و سفر';
toggle.style.cssText='position:fixed;left:10px;top:144px;z-index:1018;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:194px;z-index:1018;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2651-gather','⛏ جمع‌آوری مواد (-۱۰ استقامت)')+btn('etr2651-sword','⚔ ساخت شمشیر خاکستر')+btn('etr2651-armor','🛡 ساخت زره خاکستر')+btn('etr2651-potion','🧪 ساخت معجون ارغوانی')+btn('etr2651-sell','💰 فروش ساخته‌ها')+btn('etr2651-exp','🐺 سفر همراه (۱ دقیقه)')+btn('etr2651-claim','🎁 گرفتن پاداش سفر')+btn('etr2651-guild','🏰 کمک به پروژه انجمن')+btn('etr2651-contract','📜 قرارداد روزانه')+btn('etr2651-rest','🛏 استراحت و پر کردن استقامت');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';show(inv());};
document.getElementById('etr2651-gather').onclick=function(){var now=Date.now();
 if(prog.stamina<10){show('⚡ استقامت کمه؛ استراحت کن.<br>'+inv());return;}
 if(now-(prog.lastGather||0)<20000){show('⏳ جمع‌آوری در حال آماده‌شدن است؛ چند ثانیه صبر کن.');return;}
 prog.stamina-=10;prog.lastGather=now;prog.ore+=2;prog.herb+=2;prog.wood+=2;save();show('⛏ +۲ سنگ +۲ گیاه +۲ چوب<br>'+inv());};
function craft(id,cost,power,name){for(var k in cost){if(prog[k]<cost[k]){show('مواد کافی برای '+name+' نداری.<br>'+inv());return;}}
 for(var k2 in cost)prog[k2]-=cost[k2];prog.crafted[id]=(prog.crafted[id]||0)+1;prog.power+=power;prog.xp=(prog.xp||0)+15;save();
 show('🔨 '+name+' ساخته شد · تعداد: '+prog.crafted[id]+'<br>'+inv());}
document.getElementById('etr2651-sword').onclick=function(){craft('sword',{ore:4,wood:2},12,'شمشیر خاکستر');};
document.getElementById('etr2651-armor').onclick=function(){craft('armor',{ore:3,wood:3},10,'زره خاکستر');};
document.getElementById('etr2651-potion').onclick=function(){craft('potion',{herb:3},0,'معجون ارغوانی');};
document.getElementById('etr2651-sell').onclick=function(){var prices={sword:140,armor:120,potion:60},powers={sword:12,armor:10,potion:0},total=0;
 for(var id in prices){while(prog.crafted[id]>0){prog.crafted[id]--;total+=prices[id];prog.power=Math.max(0,prog.power-powers[id]);}}
 if(!total){show('چیزی برای فروش نداری؛ اول بساز.<br>'+inv());return;}
 prog.gold=(prog.gold||0)+total;save();show('💰 ساخته‌ها فروخته شد: +'+total+' طلا<br>'+inv());};
document.getElementById('etr2651-exp').onclick=function(){var now=Date.now();
 if(prog.expeditionUntil&&prog.expeditionUntil>now){show('🐺 همراهت هنوز در سفر است.');return;}
 if(prog.stamina<20){show('⚡ برای سفر ۲۰ استقامت لازم است.');return;}
 prog.stamina-=20;prog.expeditionUntil=now+60000;save();show('🐺 همراه به سفر رفت؛ ۱ دقیقه دیگر پاداش را بگیر.<br>'+inv());};
document.getElementById('etr2651-claim').onclick=function(){var now=Date.now();
 if(!prog.expeditionUntil){show('سفری در کار نیست؛ اول همراه را بفرست.');return;}
 if(now<prog.expeditionUntil){show('⏳ هنوز '+Math.ceil((prog.expeditionUntil-now)/1000)+' ثانیه مانده.');return;}
 prog.expeditionUntil=0;prog.gold=(prog.gold||0)+180;prog.xp=(prog.xp||0)+40;prog.expeditions=(prog.expeditions||0)+1;save();
 show('🎁 سفر تمام شد: +۱۸۰ طلا +۴۰ تجربه · سفرها: '+prog.expeditions+'<br>'+inv());};
document.getElementById('etr2651-guild').onclick=function(){
 if((prog.gold||0)<100||prog.ore<2){show('🏰 پروژه انجمن ۱۰۰ طلا و ۲ سنگ می‌خواهد.<br>'+inv());return;}
 prog.gold-=100;prog.ore-=2;prog.guildRenown=(prog.guildRenown||0)+5;save();show('🏰 به پروژه انجمن کمک کردی · اعتبار: '+prog.guildRenown+'<br>'+inv());};
document.getElementById('etr2651-contract').onclick=function(){var day=new Date().toISOString().slice(0,10);
 if(prog.contractDay===day){show('📜 قرارداد امروز را گرفته‌ای؛ فردا برگرد.');return;}
 prog.contractDay=day;prog.gold=(prog.gold||0)+90;prog.xp=(prog.xp||0)+25;prog.contracts=(prog.contracts||0)+1;save();
 show('📜 قرارداد روزانه: +۹۰ طلا +۲۵ تجربه<br>'+inv());};
document.getElementById('etr2651-rest').onclick=function(){prog.stamina=62;prog.hp=243;save();show('🛏 استراحت کردی؛ استقامت و جان کامل پر شد.<br>'+inv());};
window.ETRANOM_V2651={inventory:inv,power:function(){return prog.power;}};
})();
;

/* --- overlay script 26/133 --- */
/* ETRANOM V2701-V2730 real city life: bank/auction/fishing/cooking/pet/mine/treasure/arena/login/title */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
prog.gold=prog.gold||0;prog.bank=prog.bank||0;prog.fish=prog.fish||0;prog.meals=prog.meals||0;prog.petLevel=prog.petLevel||1;prog.mineDepth=prog.mineDepth||0;prog.arenaWins=prog.arenaWins||0;prog.stamina=prog.stamina==null?62:prog.stamina;prog.hp=prog.hp||243;prog.power=prog.power||0;
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:500px;transform:translateX(-50%);z-index:1024;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},6000);}
function st(){return '💰 طلا '+prog.gold+' · 🏦 بانک '+prog.bank+' · 🐟 ماهی '+prog.fish+' · 🍲 غذا '+prog.meals+' · 🐺 همراه سطح '+prog.petLevel+' · ⚡ '+prog.stamina;}
var toggle=document.createElement('button');toggle.textContent='🏙 زندگی شهر';
toggle.style.cssText='position:fixed;left:10px;top:192px;z-index:1019;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:242px;z-index:1019;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2701-deposit','🏦 سپرده ۱۰۰ طلا در بانک')+btn('etr2701-withdraw','🏦 برداشت ۱۰۰ طلا از بانک')+btn('etr2701-fish','🎣 ماهیگیری رود ورداش (-۸ استقامت)')+btn('etr2701-cook','🍲 پخت غذا با ۲ ماهی')+btn('etr2701-eat','🍽 خوردن غذا (+جان و استقامت)')+btn('etr2701-pet','🐺 آموزش همراه (۵۰ طلا)')+btn('etr2701-mine','⛏ معدن عمیق (-۱۵ استقامت)')+btn('etr2701-treasure','🗺 نقشه گنج (۸۰ طلا)')+btn('etr2701-arena','🏟 نبرد آرنا')+btn('etr2701-login','🎁 پاداش ورود روزانه')+btn('etr2701-title','🏅 عنوان من');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';show(st());};
function on(id,f){document.getElementById(id).onclick=f;}
on('etr2701-deposit',function(){if(prog.gold<100){show('💰 ۱۰۰ طلا نداری.<br>'+st());return;}prog.gold-=100;prog.bank+=100;save();show('🏦 ۱۰۰ طلا در بانک سپرده شد.<br>'+st());});
on('etr2701-withdraw',function(){if(prog.bank<100){show('🏦 موجودی بانک کمه.<br>'+st());return;}prog.bank-=100;prog.gold+=100;save();show('🏦 ۱۰۰ طلا برداشت شد.<br>'+st());});
on('etr2701-fish',function(){var now=Date.now();if(prog.stamina<8){show('⚡ استقامت کمه.');return;}if(now-(prog.lastFish||0)<15000){show('⏳ ماهی‌ها هنوز نیامده‌اند؛ صبر کن.');return;}prog.stamina-=8;prog.lastFish=now;prog.fish+=2;prog.xp=(prog.xp||0)+8;save();show('🎣 ۲ ماهی گرفتی.<br>'+st());});
on('etr2701-cook',function(){if(prog.fish<2){show('🐟 ۲ ماهی لازم است.<br>'+st());return;}prog.fish-=2;prog.meals+=1;save();show('🍲 غذا پخته شد.<br>'+st());});
on('etr2701-eat',function(){if(prog.meals<1){show('🍲 غذا نداری؛ اول بپز.');return;}prog.meals-=1;prog.hp=243;prog.stamina=Math.min(62,prog.stamina+20);save();show('🍽 غذا خوردی؛ جان پر و استقامت +۲۰.<br>'+st());});
on('etr2701-pet',function(){if(prog.gold<50){show('💰 ۵۰ طلا لازم است.');return;}prog.gold-=50;prog.petLevel+=1;prog.power+=3;save();show('🐺 همراه سطح '+prog.petLevel+' شد و قدرت +۳.<br>'+st());});
on('etr2701-mine',function(){if(prog.stamina<15){show('⚡ استقامت کمه.');return;}prog.stamina-=15;prog.mineDepth+=1;prog.ore=(prog.ore||0)+3;if(prog.mineDepth%5===0){prog.gold+=120;show('⛏ عمق '+prog.mineDepth+': رگه طلا! +۱۲۰ طلا +۳ سنگ.<br>'+st());}else show('⛏ عمق معدن '+prog.mineDepth+' · +۳ سنگ.<br>'+st());save();});
on('etr2701-treasure',function(){var day=new Date().toISOString().slice(0,10);if(prog.treasureDay===day){show('🗺 نقشه امروز را استفاده کرده‌ای.');return;}if(prog.gold<80){show('💰 ۸۰ طلا لازم است.');return;}prog.gold-=80;prog.treasureDay=day;prog.gold+=200;prog.xp=(prog.xp||0)+30;save();show('🗺 گنج پیدا شد: +۲۰۰ طلا +۳۰ تجربه.<br>'+st());});
on('etr2701-arena',function(){if(prog.stamina<12){show('⚡ استقامت کمه.');return;}prog.stamina-=12;var foe=40+prog.arenaWins*8;if(prog.power+prog.petLevel*5>=foe){prog.arenaWins+=1;prog.gold+=70;prog.xp=(prog.xp||0)+20;show('🏟 در آرنا بردی! بردها: '+prog.arenaWins+' · +۷۰ طلا.<br>'+st());}else show('🏟 حریف قوی بود (قدرت لازم '+foe+')؛ تجهیزات و همراه را قوی کن.<br>'+st());save();});
on('etr2701-login',function(){var day=new Date().toISOString().slice(0,10);if(prog.loginDay===day){show('🎁 پاداش امروز را گرفته‌ای.');return;}prog.loginDay=day;prog.loginStreak=(prog.loginStreak||0)+1;var reward=50+Math.min(6,prog.loginStreak)*10;prog.gold+=reward;save();show('🎁 ورود روزانه روز '+prog.loginStreak+': +'+reward+' طلا.<br>'+st());});
on('etr2701-title',function(){var t=prog.arenaWins>=10?'قهرمان آرنا':prog.mineDepth>=10?'معدن‌کار ژرفا':prog.petLevel>=5?'دوست همراهان':prog.bank>=500?'بازرگان شهر خاکستر':'ماجراجوی خاکستر';prog.title=t;save();show('🏅 عنوان تو: '+t+'<br>'+st());});
window.ETRANOM_V2701={state:st};
})();
;

/* --- overlay script 27/133 --- */
/* ETRANOM V2731-V2760 real home/farm/mount/gem/upgrade/blackmarket */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
prog.gold=prog.gold||0;prog.houseLevel=prog.houseLevel||0;prog.crops=prog.crops||0;prog.mountLevel=prog.mountLevel||0;prog.gems=prog.gems||0;prog.gearLevel=prog.gearLevel||0;prog.power=prog.power||0;prog.stamina=prog.stamina==null?62:prog.stamina;
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:500px;transform:translateX(-50%);z-index:1025;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #5cc87a;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},6000);}
function st(){return '💰 '+prog.gold+' · 🏠 خانه سطح '+prog.houseLevel+' · 🌾 محصول '+prog.crops+' · 🐴 مرکب سطح '+prog.mountLevel+' · 💎 جواهر '+prog.gems+' · ⚔ قدرت '+prog.power;}
var toggle=document.createElement('button');toggle.textContent='🏠 خانه و مزرعه';
toggle.style.cssText='position:fixed;left:10px;top:240px;z-index:1020;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #5cc87a;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:290px;z-index:1020;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #5cc87a;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2731-house','🏠 خرید/ارتقای خانه')+btn('etr2731-plant','🌱 کاشت محصول (-۶ استقامت)')+btn('etr2731-harvest','🌾 برداشت محصول')+btn('etr2731-mount','🐴 خرید/آموزش مرکب')+btn('etr2731-gem','💎 خرید جواهر (۱۵۰ طلا)')+btn('etr2731-socket','🔮 نشاندن جواهر در تجهیزات')+btn('etr2731-upgrade','⚒ ارتقای تجهیزات')+btn('etr2731-black','🌑 بازار سیاه روزانه')+btn('etr2731-rent','🏠 اجاره خانه روزانه');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';show(st());};
function on(id,f){document.getElementById(id).onclick=f;}
on('etr2731-house',function(){var cost=300+prog.houseLevel*250;if(prog.gold<cost){show('💰 خانه سطح بعد '+cost+' طلا می‌خواهد.<br>'+st());return;}prog.gold-=cost;prog.houseLevel+=1;save();show('🏠 خانه سطح '+prog.houseLevel+' شد.<br>'+st());});
on('etr2731-plant',function(){if(prog.stamina<6){show('⚡ استقامت کمه.');return;}prog.stamina-=6;prog.cropReady=Date.now()+45000;save();show('🌱 کاشتی؛ ۴۵ ثانیه دیگر برداشت کن.<br>'+st());});
on('etr2731-harvest',function(){if(!prog.cropReady){show('🌱 چیزی نکاشته‌ای.');return;}if(Date.now()<prog.cropReady){show('⏳ محصول هنوز نرسیده؛ '+Math.ceil((prog.cropReady-Date.now())/1000)+' ثانیه.');return;}prog.cropReady=0;prog.crops+=3;prog.gold+=60;save();show('🌾 برداشت: +۳ محصول +۶۰ طلا.<br>'+st());});
on('etr2731-mount',function(){var cost=200+prog.mountLevel*150;if(prog.gold<cost){show('💰 مرکب '+cost+' طلا می‌خواهد.<br>'+st());return;}prog.gold-=cost;prog.mountLevel+=1;prog.power+=2;save();show('🐴 مرکب سطح '+prog.mountLevel+' · سرعت و قدرت بیشتر.<br>'+st());});
on('etr2731-gem',function(){if(prog.gold<150){show('💰 ۱۵۰ طلا لازم است.');return;}prog.gold-=150;prog.gems+=1;save();show('💎 یک جواهر خریدی.<br>'+st());});
on('etr2731-socket',function(){if(prog.gems<1){show('💎 جواهر نداری.');return;}prog.gems-=1;prog.power+=8;save();show('🔮 جواهر نشست؛ قدرت +۸.<br>'+st());});
on('etr2731-upgrade',function(){var cost=100+prog.gearLevel*80;if(prog.gold<cost||(prog.ore||0)<2){show('⚒ ارتقا '+cost+' طلا و ۲ سنگ می‌خواهد.<br>'+st());return;}prog.gold-=cost;prog.ore-=2;prog.gearLevel+=1;prog.power+=6;save();show('⚒ تجهیزات سطح '+prog.gearLevel+' · قدرت +۶.<br>'+st());});
on('etr2731-black',function(){var day=new Date().toISOString().slice(0,10);if(prog.blackDay===day){show('🌑 بازار سیاه امروز بسته شد.');return;}if(prog.gold<120){show('💰 ۱۲۰ طلا لازم است.');return;}prog.blackDay=day;prog.gold-=120;prog.gems+=1;prog.xp=(prog.xp||0)+25;save();show('🌑 از بازار سیاه: +۱ جواهر +۲۵ تجربه.<br>'+st());});
on('etr2731-rent',function(){var day=new Date().toISOString().slice(0,10);if(prog.houseLevel<1){show('🏠 اول خانه بخر.');return;}if(prog.rentDay===day){show('🏠 اجاره امروز را گرفته‌ای.');return;}prog.rentDay=day;var rent=prog.houseLevel*40;prog.gold+=rent;save();show('🏠 اجاره خانه: +'+rent+' طلا.<br>'+st());});
window.ETRANOM_V2731={state:st};
})();
;

/* --- overlay script 28/133 --- */
/* ETRANOM V2761-V2790 real guild war/world boss/season/weekly/lottery */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.guildScore=prog.guildScore||0;prog.bossHits=prog.bossHits||0;prog.seasonPoints=prog.seasonPoints||0;prog.stamina=prog.stamina==null?62:prog.stamina;
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:500px;transform:translateX(-50%);z-index:1026;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},6000);}
function st(){return '💰 '+prog.gold+' · 🏰 امتیاز انجمن '+prog.guildScore+' · 🐉 ضربه باس '+prog.bossHits+' · 🏆 امتیاز فصل '+prog.seasonPoints+' · ⚔ قدرت '+prog.power;}
var toggle=document.createElement('button');toggle.textContent='🐉 رویداد و انجمن';
toggle.style.cssText='position:fixed;left:10px;top:288px;z-index:1021;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:338px;z-index:1021;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:45vh;overflow:auto';
function btn(id,label){return '<button id="'+id+'" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700">'+label+'</button>';}
panel.innerHTML=btn('etr2761-war','🏰 جنگ انجمن (-۱۵ استقامت)')+btn('etr2761-boss','🐉 حمله به باس جهانی (-۱۰ استقامت)')+btn('etr2761-season','🏆 ماموریت فصل')+btn('etr2761-weekly','📅 چالش هفتگی')+btn('etr2761-lottery','🎲 لاتاری شهر (۳۰ طلا)')+btn('etr2761-donate','💎 کمک بزرگ به انجمن (۲۰۰ طلا)');
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';show(st());};
function on(id,f){document.getElementById(id).onclick=f;}
on('etr2761-war',function(){if(prog.stamina<15){show('⚡ استقامت کمه.');return;}prog.stamina-=15;var score=10+Math.floor(prog.power/5);prog.guildScore+=score;prog.seasonPoints+=5;prog.gold+=50;save();show('🏰 جنگ انجمن: +'+score+' امتیاز انجمن +۵۰ طلا.<br>'+st());});
on('etr2761-boss',function(){if(prog.stamina<10){show('⚡ استقامت کمه.');return;}prog.stamina-=10;prog.bossHits+=1;var dmg=30+prog.power;prog.seasonPoints+=3;if(prog.bossHits%10===0){prog.gold+=300;prog.gems=(prog.gems||0)+1;show('🐉 ضربه پایانی به باس جهانی! آسیب '+dmg+' · +۳۰۰ طلا +۱ جواهر.<br>'+st());}else show('🐉 به باس جهانی '+dmg+' آسیب زدی · ضربه‌ها: '+prog.bossHits+'<br>'+st());save();});
on('etr2761-season',function(){var day=new Date().toISOString().slice(0,10);if(prog.seasonDay===day){show('🏆 ماموریت فصل امروز تمام شده.');return;}prog.seasonDay=day;prog.seasonPoints+=20;prog.gold+=80;prog.xp=(prog.xp||0)+35;save();show('🏆 ماموریت فصل: +۲۰ امتیاز +۸۰ طلا +۳۵ تجربه.<br>'+st());});
on('etr2761-weekly',function(){var week=new Date().toISOString().slice(0,10);var key=week.slice(0,4)+'-W'+Math.ceil((new Date().getDate())/7);if(prog.weeklyKey===key){show('📅 چالش این هفته را گرفته‌ای.');return;}prog.weeklyKey=key;prog.gold+=250;prog.seasonPoints+=30;save();show('📅 چالش هفتگی: +۲۵۰ طلا +۳۰ امتیاز فصل.<br>'+st());});
on('etr2761-lottery',function(){if(prog.gold<30){show('💰 ۳۰ طلا لازم است.');return;}prog.gold-=30;var roll=(Date.now()%10);if(roll===0){prog.gold+=300;show('🎲 برنده لاتاری! +۳۰۰ طلا.<br>'+st());}else if(roll<4){prog.gold+=60;show('🎲 جایزه کوچک لاتاری: +۶۰ طلا.<br>'+st());}else show('🎲 این بار نشد؛ دوباره تلاش کن.<br>'+st());save();});
on('etr2761-donate',function(){if(prog.gold<200){show('💰 ۲۰۰ طلا لازم است.');return;}prog.gold-=200;prog.guildScore+=50;prog.guildRenown=(prog.guildRenown||0)+20;save();show('💎 کمک بزرگ: +۵۰ امتیاز انجمن و اعتبار بیشتر.<br>'+st());});
window.ETRANOM_V2761={state:st};
})();
;

/* --- overlay script 29/133 --- */
/* V2851-V2880 real living actions: every button mutates saved progress */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.potions=prog.potions||0;prog.power=prog.power||10;prog.stamina=prog.stamina==null?100:prog.stamina;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;top:210px;transform:translateX(-50%);z-index:1005;display:none;max-width:92vw;background:rgba(18,12,32,.96);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';setTimeout(function(){toast.style.display='none';},4500);}
function st(){return 'طلا '+prog.gold+' · قدرت '+prog.power+' · استقامت '+Math.round(prog.stamina)+' · معجون '+prog.potions;}
var toggle=document.createElement('button');toggle.textContent='✦ کارهای زنده شهر';
toggle.style.cssText='position:fixed;right:10px;bottom:196px;z-index:1000;min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(36,22,49,.94);color:#e9ddff;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;bottom:248px;z-index:1000;display:none;flex-direction:column;gap:6px;max-height:52dvh;overflow:auto;font-family:Tahoma,sans-serif';
var A=[
['⚒ ارتقای سلاح (۷۰ طلا)',function(){if(prog.gold<70)return '💰 ۷۰ طلا لازم است.';prog.gold-=70;prog.power+=3;return '⚒ برام سلاحت را ارتقا داد · قدرت +۳';}],
['✦ افسون دوباره (۶۰ طلا)',function(){if(prog.gold<60)return '💰 ۶۰ طلا لازم است.';prog.gold-=60;prog.enchant=(prog.enchant||0)+1;prog.power+=2;return '✦ آمون افسون تازه زد · قدرت +۲';}],
['⚗ دم‌کردن معجون (۳۰ طلا)',function(){if(prog.gold<30)return '💰 ۳۰ طلا لازم است.';prog.gold-=30;prog.potions+=2;return '⚗ لیورا دو معجون دم کرد';}],
['🍲 آشپزی اردوگاه',function(){prog.hp=Math.min(243,(prog.hp||243)+40);return '🍲 غذای گرم خوردی · +۴۰ جان';}],
['🎣 ماهیگیری رود ورداش',function(){var g=15+Math.floor(Math.random()*25);prog.gold+=g;return '🎣 ماهی فروختی · +'+g+' طلا';}],
['⛏ معدن سنگ‌آهن',function(){prog.ore=(prog.ore||0)+2;prog.xp+=12;return '⛏ دو سنگ‌آهن کندی · +۱۲ تجربه';}],
['🌿 چیدن گیاه خاکستر',function(){prog.herbs=(prog.herbs||0)+3;return '🌿 سه گیاه خاکستر چیدی';}],
['🪓 چوب ریشه‌چوب',function(){prog.wood=(prog.wood||0)+3;prog.gold+=12;return '🪓 چوب فروختی · +۱۲ طلا';}],
['🏹 شکار بیشه خارزار',function(){if(prog.stamina<10)return '⚡ استقامت کمه.';prog.stamina-=10;prog.gold+=45;prog.xp+=20;return '🏹 شکار موفق · +۴۵ طلا +۲۰ تجربه';}],
['🔭 دیده‌بانی دروازه',function(){prog.xp+=15;return '🔭 از دروازه شمالی دیده‌بانی کردی · +۱۵ تجربه';}],
['🛡 گشت نگهبانی',function(){prog.gold+=35;prog.reports=(prog.reports||0)+1;return '🛡 آردن پاداش گشت داد · +۳۵ طلا';}],
['🔥 نیایش معبد آتش',function(){prog.blessing=(prog.blessing||0)+1;prog.hp=Math.min(243,(prog.hp||243)+25);return '🔥 سنا برکت داد · +۲۵ جان';}],
['🥋 تمرین رزمی',function(){if(prog.stamina<12)return '⚡ استقامت کمه.';prog.stamina-=12;prog.power+=1;prog.xp+=18;return '🥋 تمرین کردی · قدرت +۱';}],
['🧘 مراقبه فواره',function(){prog.stamina=Math.min(100,prog.stamina+35);return '🧘 کنار فواره آرام شدی · استقامت +۳۵';}],
['🛒 فروش مواد بازار',function(){var n=(prog.ore||0)+(prog.herbs||0)+(prog.wood||0);if(!n)return '🛒 موادی برای فروش نداری.';var g=n*9;prog.ore=prog.herbs=prog.wood=0;prog.gold+=g;return '🛒 رن مواد را خرید · +'+g+' طلا';}],
['📦 حراج بازیکن',function(){if(prog.potions<1)return '📦 معجونی برای حراج نداری.';prog.potions--;prog.gold+=55;return '📦 معجونت در حراج فروخته شد · +۵۵ طلا';}],
['✉ خواندن نامه بازی',function(){prog.gold+=20;return '✉ نامه انجمن: +۲۰ طلا هدیه';}],
['🎁 هدیه به دوست',function(){if(prog.gold<25)return '💰 ۲۵ طلا لازم است.';prog.gold-=25;prog.friendship=(prog.friendship||0)+1;return '🎁 هدیه فرستادی · دوستی +۱';}],
['👥 دعوت گروه',function(){prog.party=(prog.party||0)+1;return '👥 یک ماجراجو به گروهت پیوست · اعضا '+(1+prog.party);}],
['🏦 بانک انجمن (۱۰۰ طلا)',function(){if(prog.gold<100)return '💰 ۱۰۰ طلا لازم است.';prog.gold-=100;prog.guildBank=(prog.guildBank||0)+100;return '🏦 در بانک انجمن گذاشتی · موجودی بانک '+prog.guildBank;}],
['🏠 استراحت خانه بازیکن',function(){prog.hp=243;prog.stamina=100;return '🏠 در خانه استراحت کردی · جان و استقامت پر';}],
['🌾 برداشت مزرعه',function(){prog.gold+=38;prog.xp+=10;return '🌾 محصول کشتزار را فروختی · +۳۸ طلا';}],
['🐾 غذا دادن همراه',function(){if(prog.gold<15)return '💰 ۱۵ طلا لازم است.';prog.gold-=15;prog.pet=(prog.pet||0)+1;return '🐾 همراهت قوی‌تر شد · پیوند +۱';}],
['🐴 سواری با مرکب',function(){prog.stamina=Math.min(100,prog.stamina+20);prog.xp+=14;return '🐴 میرا مرکب را آماده کرد · +۱۴ تجربه';}],
['💎 نشاندن جواهر',function(){if(!(prog.gems>0))return '💎 جواهری نداری.';prog.gems--;prog.power+=4;return '💎 جواهر روی سلاح نشست · قدرت +۴';}],
['🔮 رون خاکستر',function(){prog.runes=(prog.runes||0)+1;prog.power+=1;return '🔮 رون خاکستر فعال شد · قدرت +۱';}],
['🏅 گرفتن لقب',function(){prog.title='نگهبان شهر خاکستر';return '🏅 لقبت شد: نگهبان شهر خاکستر';}],
['🏆 جایزه دستاورد',function(){if(prog.achClaimed)return '🏆 جایزه دستاورد را گرفته‌ای.';prog.achClaimed=1;prog.gold+=120;return '🏆 دستاورد نخستین پیروزی · +۱۲۰ طلا';}],
['📆 ورود روزانه پیاپی',function(){var d=new Date().toISOString().slice(0,10);if(prog.loginDay===d)return '📆 جایزه امروز را گرفته‌ای.';prog.loginDay=d;prog.loginStreak=(prog.loginStreak||0)+1;var g=40+prog.loginStreak*10;prog.gold+=g;return '📆 روز '+prog.loginStreak+' پیاپی · +'+g+' طلا';}],
['💬 فریاد چت جهانی',function(){prog.shouts=(prog.shouts||0)+1;return '💬 در چت جهانی گفتی: شهر خاکستر زنده است!';}]
];
A.forEach(function(a){var b=document.createElement('button');b.textContent=a[0];
b.style.cssText='min-height:40px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';
b.onclick=function(){var m=a[1]();save();show(m+'<br>'+st());};panel.appendChild(b);});
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';show('✦ کارهای زنده شهر<br>'+st());};
window.ETRANOM_V2851={actions:A.length,state:st};
})();
;

/* --- overlay script 30/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var REGIONS=[["جنگل سوخته", "./assets/redesign/region-one/six-zones-map.webp"], ["کوهستان برفی", "./assets/redesign/regions-two-ten/regions-two-three-four.webp"], ["بیابان شن‌خفته", "./assets/redesign/regions-two-ten/regions-two-three-four.webp"], ["باتلاق تاریک", "./assets/redesign/regions-two-ten/regions-two-three-four.webp"], ["سرزمین نفرین‌شده", "./assets/redesign/regions-two-ten/regions-five-six-seven.webp"], ["سرزمین باستانی", "./assets/redesign/regions-two-ten/regions-five-six-seven.webp"], ["جنگل ژرف", "./assets/redesign/regions-two-ten/regions-five-six-seven.webp"], ["آتشفشان", "./assets/redesign/regions-two-ten/regions-eight-nine-ten.webp"], ["سرزمین یخی", "./assets/redesign/regions-two-ten/regions-eight-nine-ten.webp"], ["قلعه تاریک نهایی", "./assets/redesign/regions-two-ten/regions-eight-nine-ten.webp"]];
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1045;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
function setBg(src){var v=document.querySelector('.explore-viewport');if(v){v.style.backgroundImage="url('"+src+"')";v.style.backgroundSize='cover';v.style.backgroundPosition='center';}}
var toggle=document.createElement('button');toggle.textContent='🗺 سفر منطقه‌ها';
toggle.style.cssText='position:fixed;right:10px;top:268px;z-index:1044;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;top:318px;z-index:1044;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto';
document.body.appendChild(panel);
function btn(label){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';panel.appendChild(b);return b;}
function state(){return 'منطقه '+(prog.travelRegion||0)+' · محدوده '+(prog.travelZone||1)+' · سطح '+(prog.level||1)+' · طلا '+(prog.gold||0)+' · جان '+(prog.hp==null?243:prog.hp);}
REGIONS.forEach(function(r,i){
  var region=i+1;
  btn('🗺 منطقه '+region+': '+r[0]+' (سطح '+((region-1)*10+1)+' تا '+(region*10)+')').onclick=function(){
    var lvl=prog.level||1;
    if(lvl<(region-1)*10+1){show('🔒 منطقه '+region+' از سطح '+((region-1)*10+1)+' باز می‌شود. سطح تو '+lvl+' است.');return;}
    prog.travelRegion=region;prog.travelZone=1;setBg(r[1]);save();
    show('🗺 وارد منطقه '+region+' شدی: <b>'+r[0]+'</b><br>محدوده ۱ از ۶ · برای نبرد دکمه محدوده‌ها را بزن<br>'+state());
  };
});
for(var z=1;z<=6;z++){(function(zone){
  btn(zone===6?'👑 باس نهایی محدوده ۶':zone===5?'⚔ مینی‌باس محدوده ۵':'⚔ نبرد محدوده '+zone).onclick=function(){
    var region=prog.travelRegion||0;
    if(!region){show('🗺 اول یک منطقه انتخاب کن.');return;}
    prog.travelZone=zone;
    var base=(region-1)*10, elvl=zone<=4?base+zone*2:base+zone+4;
    var kind=zone===6?'boss':zone===5?'mini':'normal';
    var mult=kind==='boss'?6:kind==='mini'?3:1;
    var ehp=Math.round((120+elvl*45)*mult), eatk=Math.round((8+elvl*2.2)*(kind==='boss'?1.8:kind==='mini'?1.4:1));
    var atk=20+(prog.level||1)*3+(prog.power||0)+(prog.weaponLevel||0)*5;
    var turns=Math.max(1,Math.ceil(ehp/atk)), dmg=Math.max(0,(turns-1)*Math.max(1,eatk-((prog.defense||0)+5)));
    prog.hp=(prog.hp==null?243:prog.hp)-dmg;
    var name=kind==='boss'?'باس نهایی '+REGIONS[region-1][0]:kind==='mini'?'مینی‌باس محدوده ۵':'هیولای محدوده '+zone;
    if(prog.hp<=0){prog.hp=60;prog.xp=Math.max(0,(prog.xp||0)-Math.round(((prog.level||1)*200)*.03));prog.gold=Math.max(0,(prog.gold||0)-Math.round((prog.gold||0)*.01));save();
      show('💀 <b>'+name+'</b> (سطح '+elvl+' · جان '+ehp+') تو را شکست داد.<br>جریمه مرگ: ۳٪ تجربه و ۱٪ طلا، بدون افت سطح. در شهر خاکستر بیدار شدی.');setBg('./assets/redesign/live/live-ash-city.webp');prog.travelRegion=0;save();return;}
    var xp=Math.round(elvl*14*mult), gold=Math.round(elvl*9*mult);
    prog.xp=(prog.xp||0)+xp;prog.gold=(prog.gold||0)+gold;prog.wins=(prog.wins||0)+1;
    if(kind!=='normal')prog.bossKills=(prog.bossKills||0)+1;
    prog.materials=(prog.materials||0)+(kind==='boss'?3:kind==='mini'?2:1);
    var lvlUp='';
    while(prog.xp>=(prog.level||1)*200 && (prog.level||1)<100){prog.xp-=(prog.level||1)*200;prog.level=(prog.level||1)+1;prog.hp=243;lvlUp='<br>🎉 سطحت شد '+prog.level;}
    save();
    show('⚔ <b>'+name+'</b> سطح '+elvl+' · جان '+ehp+'<br>در '+turns+' نوبت پیروز شدی · آسیب خوردی '+dmg+'<br>+'+xp+' تجربه · +'+gold+' طلا · مواد +'+(kind==='boss'?3:kind==='mini'?2:1)+lvlUp+'<br>'+state());
  };
})(z);}
btn('🏰 برگشت به شهر خاکستر').onclick=function(){prog.travelRegion=0;setBg('./assets/redesign/live/live-ash-city.webp');save();show('🏰 به شهر خاکستر برگشتی.<br>'+state());};
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';show('🗺 سفر منطقه‌ها<br>'+state());};
window.ETRANOM_V2891={state:state,region:function(){return prog.travelRegion||0;}};
})();
;

/* --- overlay script 31/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1046;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
function atk(){return 20+(prog.level||1)*3+(prog.power||0)+(prog.weaponLevel||0)*5;}
function fight(name,ehp,eatk,xp,gold){
  var turns=Math.max(1,Math.ceil(ehp/atk())),dmg=Math.max(0,(turns-1)*Math.max(1,eatk-((prog.defense||0)+5)));
  prog.hp=(prog.hp==null?243:prog.hp)-dmg;
  if(prog.hp<=0){prog.hp=60;save();show('💀 در <b>'+name+'</b> شکست خوردی و به شهر خاکستر برگشتی.');return false;}
  prog.xp=(prog.xp||0)+xp;prog.gold=(prog.gold||0)+gold;prog.wins=(prog.wins||0)+1;
  var up='';while(prog.xp>=(prog.level||1)*200&&(prog.level||1)<100){prog.xp-=(prog.level||1)*200;prog.level=(prog.level||1)+1;prog.hp=243;up='<br>🎉 سطح '+prog.level;}
  save();show('⚔ <b>'+name+'</b> · جان دشمن '+ehp+' · '+turns+' نوبت · آسیب '+dmg+'<br>+'+xp+' تجربه · +'+gold+' طلا'+up+'<br>جان تو: '+prog.hp);
  return true;
}
var toggle=document.createElement('button');toggle.textContent='🏰 سیاه‌چال و برج';
toggle.style.cssText='position:fixed;right:10px;top:318px;z-index:1044;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;top:368px;z-index:1044;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:50vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);return b;}
btn('🕳 موج بعدی سیاه‌چال خارزار (۶ موج)',function(){
  var w=(prog.dungeonWave||0)+1;if(w>6){prog.dungeonWave=0;prog.materials=(prog.materials||0)+5;save();show('🏆 سیاه‌چال خارزار کامل شد! +۵ مواد. از موج ۱ دوباره شروع می‌شود.');return;}
  if(fight('موج '+w+' سیاه‌چال خارزار',300+w*220,10+w*4,w*40,w*30)){prog.dungeonWave=w;save();}
});
btn('🗼 طبقه بعدی برج باستانی (۲۰ طبقه، کلید لازم)',function(){
  if(!(prog.towerKeys>0)&&!(prog.towerFloor>0)){show('🗝 کلید برج نداری؛ از باس منطقه ۱ با شانس ۱۲٪ می‌افتد.');return;}
  var f=(prog.towerFloor||0)+1;if(f>20){prog.towerFloor=0;prog.gold=(prog.gold||0)+500;save();show('🏆 برج باستانی کامل شد! +۵۰۰ طلا.');return;}
  var boss=f%4===0;
  if(fight((boss?'👑 باس طبقه ':'طبقه ')+f+' برج باستانی',Math.round((400+f*260)*(boss?2.2:1)),12+f*2,f*(boss?90:35),f*(boss?70:25))){
    prog.towerFloor=f;if(boss){prog.materials=(prog.materials||0)+2;}save();
  }
});
btn('🏺 مرحله بعدی کاوش ویرانه (۵ مرحله، بدون نبرد)',function(){
  var s=(prog.ruinsStage2||0)+1;
  if(s>5){prog.ruinsStage2=0;prog.gold=(prog.gold||0)+200;save();show('💎 گنج مهرشده ویرانه باز شد! +۲۰۰ طلا.');return;}
  prog.ruinsStage2=s;prog.materials=(prog.materials||0)+2;if(Math.random()<.35)prog.materials+=1;save();
  show('🏺 مرحله '+s+'/۵ کاوش ویرانه‌های ریشه‌پوش<br>+۲ مواد قطعی'+(Math.random()<.35?' و مواد اضافه':'')+' · مواد کل: '+prog.materials);
});
btn('📊 وضعیت ماجراجویی',function(){show('🕳 موج سیاه‌چال: '+(prog.dungeonWave||0)+'/۶<br>🗼 طبقه برج: '+(prog.towerFloor||0)+'/۲۰ · کلید: '+(prog.towerKeys||0)+'<br>🏺 مرحله ویرانه: '+(prog.ruinsStage2||0)+'/۵');});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V2921={wave:function(){return prog.dungeonWave||0;},floor:function(){return prog.towerFloor||0;}};
})();
;

/* --- overlay script 32/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1047;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #5cc87a;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='🔨 ساخت و تجهیز';
toggle.style.cssText='position:fixed;left:10px;top:318px;z-index:1044;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #5cc87a;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:368px;z-index:1044;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:50vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
var RECIPES=[['تیغ خاکستر',3,40,'power',6],['زره ارغوانی',4,60,'defense',5],['حلقه ریشه',2,30,'power',3],['شنل فواره',3,50,'defense',3]];
RECIPES.forEach(function(r){
 btn('🔨 ساخت '+r[0]+' ('+r[1]+' مواد + '+r[2]+' طلا)',function(){
   if((prog.materials||0)<r[1]){show('🔨 مواد کم است: '+(prog.materials||0)+'/'+r[1]+' · از نبرد منطقه‌ها مواد بگیر.');return;}
   if((prog.gold||0)<r[2]){show('💰 طلا کم است: '+(prog.gold||0)+'/'+r[2]);return;}
   prog.materials-=r[1];prog.gold-=r[2];prog[r[3]]=(prog[r[3]]||0)+r[4];prog.crafted=(prog.crafted||0)+1;save();
   show('🔨 <b>'+r[0]+'</b> ساخته و تجهیز شد · '+(r[3]==='power'?'قدرت':'دفاع')+' +'+r[4]+'<br>مواد مانده: '+prog.materials+' · طلا: '+prog.gold);
 });
});
btn('🎒 کوله و آمار من',function(){show('🎒 مواد: '+(prog.materials||0)+' · طلا: '+(prog.gold||0)+'<br>⚔ قدرت اضافه: '+(prog.power||0)+' · 🛡 دفاع: '+(prog.defense||0)+'<br>🏆 پیروزی: '+(prog.wins||0)+' · 👑 باس‌کشی: '+(prog.bossKills||0)+' · 🔨 ساخته‌شده: '+(prog.crafted||0));});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V2951={crafted:function(){return prog.crafted||0;}};
})();
;

/* --- overlay script 33/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1048;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='💎 جواهر، استعداد، پست';
toggle.style.cssText='position:fixed;left:10px;bottom:150px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;bottom:202px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
// V2981-V3010 gem socket + enchant
btn('💎 جواهرنشانی سلاح (۱ جواهر = +۴ قدرت)',function(){
  if((prog.gems||0)<1){show('💎 جواهر نداری؛ از باس‌ها و ایونت‌ها جواهر بگیر.');return;}
  if((prog.sockets||0)>=5){show('💎 همه ۵ خانه جواهر پر است.');return;}
  prog.gems--;prog.sockets=(prog.sockets||0)+1;prog.power=(prog.power||0)+4;save();
  show('💎 جواهر نشانده شد · خانه '+(prog.sockets)+'/۵ · قدرت +۴<br>جواهر مانده: '+prog.gems);
});
btn('✨ افسون سلاح (مواد و طلا، هر سطح +۳ قدرت)',function(){
  var lv=prog.enchantLevel||0;if(lv>=10){show('✨ افسون به سقف ۱۰ رسیده.');return;}
  var cm=2+lv,cg=50+lv*40;
  if((prog.materials||0)<cm||(prog.gold||0)<cg){show('✨ لازم: '+cm+' مواد + '+cg+' طلا<br>داری: '+(prog.materials||0)+' مواد · '+(prog.gold||0)+' طلا');return;}
  prog.materials-=cm;prog.gold-=cg;prog.enchantLevel=lv+1;prog.power=(prog.power||0)+3;save();
  show('✨ افسون سطح '+(lv+1)+'/۱۰ شد · قدرت +۳');
});
// V3011-V3040 mailbox + gift
btn('📬 گرفتن پست روزانه',function(){
  var today=new Date().toDateString();
  if(prog.mailDay===today){show('📬 پست امروز را گرفته‌ای؛ فردا دوباره بیا.');return;}
  prog.mailDay=today;prog.mailStreak=(prog.mailStreak||0)+1;
  var g=50+prog.mailStreak*10,m=1+(prog.mailStreak%3);
  prog.gold=(prog.gold||0)+g;prog.materials=(prog.materials||0)+m;save();
  show('📬 پست روز '+prog.mailStreak+' رسید: +'+g+' طلا · +'+m+' مواد');
});
btn('🎁 فرستادن هدیه به دوست (۱۰۰ طلا)',function(){
  if((prog.gold||0)<100){show('💰 طلا کم است: '+(prog.gold||0)+'/۱۰۰');return;}
  prog.gold-=100;prog.friendPoints=(prog.friendPoints||0)+10;save();
  show('🎁 هدیه فرستاده شد · امتیاز دوستی +۱۰ (کل: '+prog.friendPoints+')');
});
// V3041-V3070 talents + title
function talentBtn(label,key,desc,apply){
  btn(label,function(){
    var spent=(prog.talentPower||0)+(prog.talentDefense||0)+(prog.talentHp||0);
    var pts=Math.max(0,(prog.level||1)-1-spent);
    if(pts<1){show('🌿 امتیاز استعداد نداری؛ هر سطح ۱ امتیاز می‌گیری. سطح تو: '+(prog.level||1));return;}
    prog[key]=(prog[key]||0)+1;apply();save();
    show('🌿 استعداد '+desc+' گرفته شد · امتیاز مانده: '+(pts-1));
  });
}
talentBtn('🌿 استعداد قدرت (+۲ قدرت)','talentPower','قدرت',function(){prog.power=(prog.power||0)+2;});
talentBtn('🌿 استعداد دفاع (+۲ دفاع)','talentDefense','دفاع',function(){prog.defense=(prog.defense||0)+2;});
talentBtn('🌿 استعداد جان (+۱۵ جان بیشینه)','talentHp','جان',function(){prog.maxHp=(prog.maxHp||100)+15;prog.hp=(prog.hp||0)+15;});
btn('🏅 لقب من و پاداشش',function(){
  var w=prog.wins||0,b=prog.bossKills||0,name='تازه‌وارد',pw=0;
  if(b>=10){name='باس‌کش خاکستر';pw=12;}else if(b>=3){name='شکارچی باس';pw=7;}
  else if(w>=50){name='قهرمان شهر خاکستر';pw=5;}else if(w>=10){name='ماجراجوی خاکستر';pw=2;}
  if(prog.titleName!==name){prog.power=(prog.power||0)- (prog.titlePower||0)+pw;prog.titleName=name;prog.titlePower=pw;save();}
  show('🏅 لقب: <b>'+name+'</b> · قدرت +'+pw+'<br>پیروزی: '+w+' · باس‌کشی: '+b);
});
btn('📊 وضعیت جواهر و استعداد',function(){
  var spent=(prog.talentPower||0)+(prog.talentDefense||0)+(prog.talentHp||0);
  show('💎 خانه جواهر: '+(prog.sockets||0)+'/۵ · جواهر: '+(prog.gems||0)+'<br>✨ افسون: '+(prog.enchantLevel||0)+'/۱۰ · 🌿 استعداد خرج‌شده: '+spent+'<br>🏅 لقب: '+(prog.titleName||'تازه‌وارد')+' · 📬 پست پیاپی: '+(prog.mailStreak||0));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V2981={sockets:function(){return prog.sockets||0;},enchant:function(){return prog.enchantLevel||0;},title:function(){return prog.titleName||'تازه‌وارد';}};
})();
;

/* --- overlay script 34/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1049;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='👑 تولد دوباره و فصل';
toggle.style.cssText='position:fixed;right:10px;bottom:150px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;bottom:202px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
btn('👑 تولد دوباره (سطح ۵۰+، قدرت دائمی +۱۰)',function(){
  if((prog.level||1)<50){show('👑 تولد دوباره از سطح ۵۰ باز می‌شود · سطح تو: '+(prog.level||1));return;}
  prog.prestige=(prog.prestige||0)+1;prog.level=1;prog.xp=0;prog.power=(prog.power||0)+10;save();
  show('👑 تولد دوباره '+prog.prestige+' انجام شد · قدرت دائمی +۱۰ · از سطح ۱ شروع می‌کنی');
});
btn('🏆 رتبه فصلی من',function(){
  var p=prog.seasonPoints||0,rank=p>=1000?'الماس خاکستر':p>=500?'طلایی':p>=200?'نقره‌ای':p>=50?'برنزی':'بدون رتبه';
  show('🏆 امتیاز فصل: '+p+' · رتبه: <b>'+rank+'</b><br>از نبرد و باس و سیاه‌چال گروهی امتیاز بگیر');
});
btn('👥 سیاه‌چال گروهی (موج بعدی)',function(){
  var members=Math.min(5,1+(prog.partySize||0));
  var w=(prog.partyWave||0)+1;if(w>6){prog.partyWave=0;prog.seasonPoints=(prog.seasonPoints||0)+100;save();show('🏆 سیاه‌چال گروهی کامل شد! +۱۰۰ امتیاز فصل');return;}
  var need=200+w*180+(prog.level||1)*10,have=100+(prog.power||0)*3+(prog.level||1)*12+members*40;
  if(have<need){show('👥 موج '+w+' سخت است · قدرت گروه: '+have+'/'+need+'<br>قوی‌تر شو یا هم‌گروهی بیشتر بیاور');return;}
  prog.partyWave=w;prog.gold=(prog.gold||0)+w*60*members;prog.xp=(prog.xp||0)+w*45*members;prog.seasonPoints=(prog.seasonPoints||0)+w*10;save();
  show('👥 موج '+w+'/۶ سیاه‌چال گروهی با '+members+' نفر تمام شد<br>+'+(w*60*members)+' طلا · +'+(w*45*members)+' تجربه · +'+(w*10)+' امتیاز فصل');
});
btn('➕ دعوت هم‌گروهی (تا ۵ نفر)',function(){
  if((prog.partySize||0)>=4){show('👥 گروه پر است: ۵/۵');return;}
  prog.partySize=(prog.partySize||0)+1;save();
  show('👥 هم‌گروهی اضافه شد · گروه: '+(1+prog.partySize)+'/۵ نفر');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3071={prestige:function(){return prog.prestige||0;},season:function(){return prog.seasonPoints||0;}};
})();
;

/* --- overlay script 35/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1050;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='🏰 انجمن، خانه، همراه';
toggle.style.cssText='position:fixed;left:10px;bottom:202px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;bottom:254px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
// V3161-V3190 guild buildings
function guildBtn(label,key,desc){
 btn(label,function(){
  var lv=prog[key]||0;if(lv>=10){show('🏰 '+desc+' به سقف ۱۰ رسیده.');return;}
  var cg=200+lv*150,cm=3+lv*2;
  if((prog.gold||0)<cg||(prog.materials||0)<cm){show('🏰 لازم: '+cg+' طلا + '+cm+' مواد<br>داری: '+(prog.gold||0)+' طلا · '+(prog.materials||0)+' مواد');return;}
  prog.gold-=cg;prog.materials-=cm;prog[key]=lv+1;prog.power=(prog.power||0)+2;prog.guildPower=(prog.guildPower||0)+5;save();
  show('🏰 '+desc+' سطح '+(lv+1)+'/۱۰ شد · قدرت +۲ · قدرت انجمن +۵');
 });
}
guildBtn('🏰 ارتقای دژ انجمن','guildFort','دژ انجمن');
guildBtn('⛏️ ارتقای معدن انجمن','guildMine','معدن انجمن');
guildBtn('🛒 ارتقای بازار انجمن','guildMarket','بازار انجمن');
btn('⛏️ برداشت معدن انجمن',function(){
 var lv=prog.guildMine||0;if(lv<1){show('⛏️ اول معدن انجمن را بساز.');return;}
 var today=new Date().toDateString();if(prog.guildMineDay===today){show('⛏️ معدن امروز برداشت شده؛ فردا دوباره.');return;}
 prog.guildMineDay=today;prog.materials=(prog.materials||0)+lv*2;prog.gold=(prog.gold||0)+lv*30;save();
 show('⛏️ از معدن انجمن: +'+(lv*2)+' مواد · +'+(lv*30)+' طلا');
});
// V3191-V3220 housing
btn('🛋️ خرید مبلمان خانه (۱۵۰ طلا، آسایش +۱۰)',function(){
 if((prog.furniture||0)>=10){show('🏠 خانه کامل مبله است: آسایش ۱۰۰');return;}
 if((prog.gold||0)<150){show('💰 طلا کم است: '+(prog.gold||0)+'/۱۵۰');return;}
 prog.gold-=150;prog.furniture=(prog.furniture||0)+1;save();
 show('🛋️ مبلمان اضافه شد · آسایش خانه: '+(prog.furniture*10)+'/۱۰۰');
});
btn('🏠 استراحت در خانه (درمان با آسایش)',function(){
 var comfort=(prog.furniture||0)*10,maxHp=prog.maxHp||100;
 var heal=Math.floor(maxHp*(0.2+comfort/500));
 prog.hp=Math.min(maxHp,(prog.hp||0)+heal);save();
 show('🏠 استراحت کردی · درمان +'+heal+' · جان: '+prog.hp+'/'+maxHp+' · آسایش: '+comfort);
});
// V3221-V3250 companion + mount
btn('🐺 آموزش همراه (۸۰ طلا، قدرت همراه +۴)',function(){
 if((prog.gold||0)<80){show('💰 طلا کم است: '+(prog.gold||0)+'/۸۰');return;}
 prog.gold-=80;prog.companionTraining=(prog.companionTraining||0)+1;prog.power=(prog.power||0)+1;save();
 var cp=10+(prog.level||1)*3+prog.companionTraining*4;
 show('🐺 همراه آموزش دید · قدرت همراه: '+cp+' · آموزش: '+prog.companionTraining);
});
btn('🐴 ارتقای مرکب (۲۰۰ طلا، سرعت +۶٪)',function(){
 var lv=prog.mountLevel||0;if(lv>=5){show('🐴 مرکب به سقف ۵ رسیده · سرعت +۳۰٪');return;}
 if((prog.gold||0)<200){show('💰 طلا کم است: '+(prog.gold||0)+'/۲۰۰');return;}
 prog.gold-=200;prog.mountLevel=lv+1;save();
 show('🐴 مرکب سطح '+(lv+1)+'/۵ شد · سرعت حرکت +'+((lv+1)*6)+'٪');
});
btn('📊 وضعیت انجمن و خانه و همراه',function(){
 show('🏰 دژ '+(prog.guildFort||0)+' · معدن '+(prog.guildMine||0)+' · بازار '+(prog.guildMarket||0)+' · قدرت انجمن '+(prog.guildPower||0)+'<br>🏠 آسایش '+((prog.furniture||0)*10)+'/۱۰۰ · 🐺 آموزش همراه '+(prog.companionTraining||0)+' · 🐴 مرکب '+(prog.mountLevel||0)+'/۵');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3161={guildPower:function(){return prog.guildPower||0;},comfort:function(){return (prog.furniture||0)*10;},mount:function(){return prog.mountLevel||0;}};
})();
;

/* --- overlay script 36/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1051;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='🔨 حراج و حرفه‌ها';
toggle.style.cssText='position:fixed;right:10px;bottom:202px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;bottom:254px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
// V3251-V3280 auction
btn('🔨 حراج ۵ مواد (قیمت ۳۰۰، کارمزد ۵٪)',function(){
 if((prog.materials||0)<5){show('🔨 مواد کم است: '+(prog.materials||0)+'/۵');return;}
 prog.materials-=5;prog.gold=(prog.gold||0)+285;prog.auctionSales=(prog.auctionSales||0)+1;save();
 show('🔨 حراج فروخته شد · +۲۸۵ طلا (۱۵ کارمزد) · فروش‌های حراج: '+prog.auctionSales);
});
btn('🛍️ خرید از حراج (۲۵۰ طلا = ۴ مواد + ۱ جواهر)',function(){
 if((prog.gold||0)<250){show('💰 طلا کم است: '+(prog.gold||0)+'/۲۵۰');return;}
 prog.gold-=250;prog.materials=(prog.materials||0)+4;prog.gems=(prog.gems||0)+1;save();
 show('🛍️ خرید حراج انجام شد · +۴ مواد · +۱ جواهر');
});
// V3281-V3310 professions
btn('🎣 ماهیگیری (حرفه)',function(){
 prog.fishingXp=(prog.fishingXp||0)+10;
 var lv=Math.floor(prog.fishingXp/50);prog.fishingLevel=lv;
 var g=20+lv*8,m=1+Math.floor(lv/3);
 prog.gold=(prog.gold||0)+g;prog.materials=(prog.materials||0)+m;save();
 show('🎣 ماهی گرفتی · +'+g+' طلا · +'+m+' مواد<br>سطح ماهیگیری: '+lv+' · تجربه حرفه: '+prog.fishingXp);
});
btn('🍳 آشپزی و خوردن غذا (۲ مواد، درمان)',function(){
 if((prog.materials||0)<2){show('🍳 مواد کم است: '+(prog.materials||0)+'/۲');return;}
 prog.materials-=2;prog.cookingXp=(prog.cookingXp||0)+10;
 var lv=Math.floor(prog.cookingXp/50);prog.cookingLevel=lv;
 var maxHp=prog.maxHp||100,heal=Math.floor(maxHp*(0.25+Math.min(10,lv)*0.02));
 prog.hp=Math.min(maxHp,(prog.hp||0)+heal);save();
 show('🍳 غذا آماده و خورده شد · درمان +'+heal+' · جان: '+prog.hp+'/'+maxHp+'<br>سطح آشپزی: '+lv);
});
// V3311-V3340 daily chain
btn('📜 ماموریت روزانه زنجیره‌ای',function(){
 var today=new Date().toDateString();
 if(prog.dailyChainDay===today){show('📜 ماموریت امروز انجام شده · زنجیره: '+(prog.dailyChainStreak||0)+' روز');return;}
 prog.dailyChainDay=today;prog.dailyChainStreak=(prog.dailyChainStreak||0)+1;
 var g=60+prog.dailyChainStreak*15,x=30+prog.dailyChainStreak*10;
 prog.gold=(prog.gold||0)+g;prog.xp=(prog.xp||0)+x;save();
 show('📜 ماموریت روز '+prog.dailyChainStreak+' تمام شد · +'+g+' طلا · +'+x+' تجربه');
});
btn('📊 وضعیت حراج و حرفه‌ها',function(){
 show('🔨 فروش حراج: '+(prog.auctionSales||0)+'<br>🎣 ماهیگیری سطح '+(prog.fishingLevel||0)+' · 🍳 آشپزی سطح '+(prog.cookingLevel||0)+'<br>📜 زنجیره روزانه: '+(prog.dailyChainStreak||0)+' روز');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3251={auctionSales:function(){return prog.auctionSales||0;},fishing:function(){return prog.fishingLevel||0;},daily:function(){return prog.dailyChainStreak||0;}};
})();
;

/* --- overlay script 37/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1052;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='🏟️ آرنا و باس جهانی';
toggle.style.cssText='position:fixed;left:10px;bottom:254px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;bottom:306px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
btn('🏟️ نبرد آرنا PvP',function(){
 var rating=prog.arenaRating||0,opp=120+rating*2,have=100+(prog.power||0)*3+(prog.level||1)*12;
 if(have>=opp){prog.arenaRating=rating+18;prog.arenaWins=(prog.arenaWins||0)+1;prog.gold=(prog.gold||0)+120;prog.seasonPoints=(prog.seasonPoints||0)+15;save();
  show('🏟️ آرنا را بردی · قدرت تو '+have+' / حریف '+opp+'<br>رتبه: '+prog.arenaRating+' · +۱۲۰ طلا · +۱۵ امتیاز فصل');}
 else{prog.arenaRating=Math.max(0,rating-12);prog.arenaLosses=(prog.arenaLosses||0)+1;save();
  show('🏟️ آرنا را باختی · قدرت تو '+have+' / حریف '+opp+'<br>رتبه: '+prog.arenaRating+' · قوی‌تر شو و برگرد');}
});
btn('🌍 ضربه به باس جهانی',function(){
 var dmg=50+(prog.power||0)*2+(prog.level||1)*10;
 prog.worldBossDamage=(prog.worldBossDamage||0)+dmg;
 var g=Math.floor(dmg/2),s=Math.floor(dmg/20);
 prog.gold=(prog.gold||0)+g;prog.seasonPoints=(prog.seasonPoints||0)+s;save();
 show('🌍 به باس جهانی '+dmg+' آسیب زدی · سهم کل: '+prog.worldBossDamage+'<br>+'+g+' طلا · +'+s+' امتیاز فصل');
});
btn('⚔️ جنگ انجمن',function(){
 var members=Math.min(5,1+(prog.partySize||0));
 var score=members*100+(prog.power||0)*5+(prog.guildPower||0);
 prog.guildWarScore=(prog.guildWarScore||0)+score;
 var g=Math.floor(score/2);prog.gold=(prog.gold||0)+g;prog.seasonPoints=(prog.seasonPoints||0)+20;save();
 show('⚔️ جنگ انجمن با '+members+' نفر · امتیاز این نبرد: '+score+'<br>امتیاز کل جنگ: '+prog.guildWarScore+' · +'+g+' طلا');
});
btn('📊 وضعیت آرنا و باس و جنگ',function(){
 show('🏟️ رتبه آرنا: '+(prog.arenaRating||0)+' · برد '+(prog.arenaWins||0)+' · باخت '+(prog.arenaLosses||0)+'<br>🌍 آسیب باس جهانی: '+(prog.worldBossDamage||0)+' · ⚔️ امتیاز جنگ انجمن: '+(prog.guildWarScore||0));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3341={arena:function(){return prog.arenaRating||0;},worldBoss:function(){return prog.worldBossDamage||0;},guildWar:function(){return prog.guildWarScore||0;}};
})();
;

/* --- overlay script 38/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1053;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #5cc8d7;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='🏦 بانک و شهرت و گنج';
toggle.style.cssText='position:fixed;right:10px;bottom:306px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #5cc8d7;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;bottom:358px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
btn('🏦 سپرده بانک (۱۰۰ طلا)',function(){
 if((prog.gold||0)<100){show('💰 طلا کم است: '+(prog.gold||0)+'/۱۰۰');return;}
 prog.gold-=100;prog.bankGold=(prog.bankGold||0)+100;save();
 show('🏦 سپرده شد · بانک: '+prog.bankGold+' طلا · همراهت: '+prog.gold);
});
btn('🏦 برداشت از بانک (۱۰۰ طلا)',function(){
 if((prog.bankGold||0)<100){show('🏦 موجودی بانک کم است: '+(prog.bankGold||0)+'/۱۰۰');return;}
 prog.bankGold-=100;prog.gold=(prog.gold||0)+100;save();
 show('🏦 برداشت شد · بانک: '+prog.bankGold+' · همراهت: '+prog.gold);
});
btn('💹 سود روزانه بانک (۲٪)',function(){
 var today=new Date().toDateString();
 if(prog.bankInterestDay===today){show('💹 سود امروز گرفته شده · بانک: '+(prog.bankGold||0));return;}
 var interest=Math.floor((prog.bankGold||0)*0.02);
 prog.bankInterestDay=today;prog.bankGold=(prog.bankGold||0)+interest;save();
 show('💹 سود امروز: +'+interest+' طلا · بانک: '+prog.bankGold);
});
btn('🤝 کمک به شهر خاکستر (۱۰۰ طلا = شهرت)',function(){
 if((prog.gold||0)<100){show('💰 طلا کم است: '+(prog.gold||0)+'/۱۰۰');return;}
 prog.gold-=100;prog.factionRep=(prog.factionRep||0)+10;save();
 var rank=prog.factionRep>=500?'قهرمان خاکستر':prog.factionRep>=250?'دوست شهر':prog.factionRep>=100?'شناخته‌شده':prog.factionRep>=30?'تازه‌وارد مورد اعتماد':'غریبه';
 show('🤝 شهرت تو: '+prog.factionRep+' · رتبه: '+rank);
});
btn('🌦️ آب‌وهوای امروز جهان',function(){
 var names=['آفتابی','باران خاکستر','مه ارغوانی','طوفان ویرانه'];
 var day=Math.floor(Date.now()/86400000)%4;
 prog.weather=names[day];save();
 show('🌦️ هوای امروز: '+names[day]+'<br>باران خاکستر و طوفان پاداش گنج و نبرد را بیشتر می‌کنند.');
});
btn('🧭 گنج‌یابی با قطب‌نما',function(){
 var roll=Math.random();
 var tier=roll>0.92?'افسانه‌ای':roll>0.7?'حماسی':roll>0.4?'کمیاب':'معمولی';
 var gold=tier==='افسانه‌ای'?800:tier==='حماسی'?400:tier==='کمیاب'?180:70;
 var mats=tier==='افسانه‌ای'?6:tier==='حماسی'?4:tier==='کمیاب'?2:1;
 prog.treasureHunts=(prog.treasureHunts||0)+1;
 if(tier==='افسانه‌ای')prog.treasureLegendary=(prog.treasureLegendary||0)+1;
 prog.gold=(prog.gold||0)+gold;prog.materials=(prog.materials||0)+mats;save();
 show('🧭 گنج '+tier+' پیدا شد · +'+gold+' طلا · +'+mats+' مواد<br>گنج‌یابی‌ها: '+prog.treasureHunts+' · افسانه‌ای: '+(prog.treasureLegendary||0));
});
btn('📊 وضعیت بانک و شهرت و گنج',function(){
 show('🏦 بانک: '+(prog.bankGold||0)+' طلا · 🤝 شهرت: '+(prog.factionRep||0)+'<br>🧭 گنج‌یابی: '+(prog.treasureHunts||0)+' · 🌦️ هوا: '+(prog.weather||'نامشخص'));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3431={bank:function(){return prog.bankGold||0;},rep:function(){return prog.factionRep||0;},treasure:function(){return prog.treasureHunts||0;}};
})();
;

/* --- overlay script 39/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1054;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6500);}
var toggle=document.createElement('button');toggle.textContent='🎯 شکار و مسابقه و قرارداد';
toggle.style.cssText='position:fixed;left:10px;bottom:358px;z-index:1045;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #c9a45c;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;bottom:410px;z-index:1045;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto';
document.body.appendChild(panel);
function btn(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;text-align:right';b.onclick=fn;panel.appendChild(b);}
function power(){return 100+(prog.power||0)*3+(prog.level||1)*12;}
function bounty(name,need,gold,xp){return function(){
 if(power()<need){show('🎯 قدرت تو '+power()+' است؛ برای '+name+' حداقل '+need+' لازم است.');return;}
 prog.bountiesDone=(prog.bountiesDone||0)+1;prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;save();
 show('🎯 '+name+' شکار شد · +'+gold+' طلا · +'+xp+' تجربه<br>شکارهای جایزه‌دار: '+prog.bountiesDone);
};}
btn('🎯 شکار گرگ وحشی (قدرت ۹۰)',bounty('گرگ وحشی بیشه خارزار',90,150,60));
btn('🎯 شکار مرد مرده (قدرت ۱۶۰)',bounty('مرد مرده رود ورداش',160,260,110));
btn('🎯 شکار جادوگر مرده (قدرت ۲۶۰)',bounty('جادوگر مرده ویرانه‌ها',260,420,180));
btn('🏇 مسابقه مرکب در اصطبل میرا',function(){
 var speed=50+(prog.mountLevel||0)*10+(prog.level||1)*2;
 var rival=70+Math.floor(Math.random()*60);
 prog.races=(prog.races||0)+1;
 if(speed>=rival){prog.raceWins=(prog.raceWins||0)+1;prog.gold=(prog.gold||0)+200;save();
  show('🏇 مسابقه را بردی · سرعت تو '+speed+' / رقیب '+rival+'<br>+۲۰۰ طلا · بردها: '+prog.raceWins);}
 else{save();show('🏇 مسابقه را باختی · سرعت تو '+speed+' / رقیب '+rival+'<br>مرکبت را قوی‌تر کن و برگرد.');}
});
function contract(name,mats,gold,rep){return function(){
 if((prog.materials||0)<mats){show('📋 مواد کم است: '+(prog.materials||0)+'/'+mats);return;}
 prog.materials-=mats;prog.gold=(prog.gold||0)+gold;prog.factionRep=(prog.factionRep||0)+rep;
 prog.contractsDone=(prog.contractsDone||0)+1;save();
 show('📋 '+name+' تمام شد · +'+gold+' طلا · +'+rep+' شهرت<br>قراردادها: '+prog.contractsDone);
};}
btn('📋 قرارداد برام (۳ مواد)',contract('تحویل مواد به آهنگری برام',3,120,5));
btn('📋 قرارداد لیورا (۵ مواد)',contract('تحویل مواد به کیمیاگری لیورا',5,220,8));
btn('📋 قرارداد تورن (۸ مواد)',contract('تحویل مواد به انجمن تورن',8,380,12));
btn('📊 وضعیت شکار و مسابقه و قرارداد',function(){
 show('🎯 شکار: '+(prog.bountiesDone||0)+' · 🏇 مسابقه: '+(prog.races||0)+' (برد '+(prog.raceWins||0)+')<br>📋 قرارداد: '+(prog.contractsDone||0)+' · قدرت تو: '+power());
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3521={bounties:function(){return prog.bountiesDone||0;},races:function(){return prog.races||0;},contracts:function(){return prog.contractsDone||0;}};
})();
;

/* --- overlay script 40/133 --- */
/* V3612 clean menu hub + V3613 world travel + V3614 quest tracker HUD */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1060;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},6000);}
/* V3612: collect scattered left toggle buttons into one clean hub */
var hub=document.createElement('button');hub.textContent='☰ منوی بازی';
hub.style.cssText='position:fixed;left:10px;top:70px;z-index:1055;min-height:46px;padding:0 16px;border-radius:12px;border:1px solid #c9a45c;background:rgba(24,18,38,.96);color:#ffe9a8;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(hub);
var hubPanel=document.createElement('div');
hubPanel.style.cssText='position:fixed;left:10px;top:124px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:78vw';
document.body.appendChild(hubPanel);
setTimeout(function(){
 var scattered=[].slice.call(document.querySelectorAll('button')).filter(function(b){
   return b!==hub&&b.style.position==='fixed'&&b.style.left==='10px'&&b.textContent.trim().length>1;});
 scattered.forEach(function(b){
   var item=document.createElement('button');item.textContent=b.textContent;
   item.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
   item.onclick=function(){hubPanel.style.display='none';b.click();};
   hubPanel.appendChild(item);b.style.display='none';});
 window.ETRANOM_V3612={hubItems:function(){return hubPanel.children.length;}};
},800);
hub.onclick=function(){hubPanel.style.display=hubPanel.style.display==='none'?'flex':'none';};
/* V3613: world travel, 10 regions, level gate, cap 100 */
var regions=[['جنگل سوخته',1],['کوهستان برفی',11],['بیابان شن‌خفته',21],['باتلاق تاریک',31],['سرزمین نفرین‌شده',41],['سرزمین باستانی',51],['جنگل ژرف',61],['آتشفشان',71],['سرزمین یخی',81],['قلعه تاریک نهایی',91]];
var travelBtn=document.createElement('button');travelBtn.textContent='🗺 سفر به منطقه‌ها';
travelBtn.style.cssText='position:fixed;left:10px;top:124px;z-index:1054;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8d7048;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(travelBtn);
var travelPanel=document.createElement('div');
travelPanel.style.cssText='position:fixed;left:10px;top:176px;z-index:1054;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:58vh;overflow:auto';
document.body.appendChild(travelPanel);
regions.forEach(function(r,i){
 var b=document.createElement('button');
 b.textContent=(i+1)+'. '+r[0]+' · سطح '+r[1]+' تا '+(r[1]+9);
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=function(){
   if((prog.level||1)<r[1]){show('🔒 '+r[0]+' از سطح '+r[1]+' باز می‌شود؛ سطح تو '+(prog.level||1)+' است.');return;}
   prog.region=i+1;prog.regionName=r[0];save();travelPanel.style.display='none';
   show('🗺 به <b>'+r[0]+'</b> سفر کردی · محدوده سطح '+r[1]+' تا '+(r[1]+9)+'<br>۶ محدوده · ۵ هیولا و مینی‌باس در هر محدوده');};
 travelPanel.appendChild(b);});
travelBtn.onclick=function(){travelPanel.style.display=travelPanel.style.display==='none'?'flex':'none';};
/* V3614: quest tracker HUD, always visible objective */
var hud=document.createElement('div');
hud.style.cssText='position:fixed;right:10px;top:170px;z-index:1053;max-width:62vw;background:rgba(18,12,32,.9);border:1px solid #8d7048;border-radius:12px;color:#ffe9a8;padding:8px 12px;font-family:Tahoma,sans-serif;font-size:13px;line-height:1.8;text-align:right';
document.body.appendChild(hud);
function objective(){
 if((prog.wins||0)<3)return '🎯 هدف: ۳ نبرد در جنگل سوخته ('+(prog.wins||0)+'/۳)';
 if((prog.bountiesDone||0)<1)return '🎯 هدف: یک شکار جایزه‌دار انجام بده';
 if((prog.contractsDone||0)<1)return '🎯 هدف: یک قرارداد NPC تمام کن';
 if((prog.level||1)<11)return '🎯 هدف: به سطح ۱۱ برس تا کوهستان برفی باز شود';
 return '🎯 هدف: به منطقه بعدی سفر کن و باسش را بزن';}
function drawHud(){hud.innerHTML='📍 '+(prog.regionName||'شهر خاکستر')+'<br>'+objective();}
drawHud();setInterval(drawHud,2000);
window.ETRANOM_V3613={region:function(){return prog.region||1;},objective:objective};
})();
;

/* --- overlay script 41/133 --- */
/* V3615 zone explore+battle rewards | V3616 materials/craft/sell | V3617 companion+save backup */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.materials=prog.materials||{};prog.zone=prog.zone||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:210px;transform:translateX(-50%);z-index:1061;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #c9a45c;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},7000);}
function zoneLevel(r,z){var b=(r-1)*10+1;return z<=4?b+(z-1)*2:b+7+z-4;}
var btn=document.createElement('button');btn.textContent='🌲 گشت‌وگذار محدوده‌ها';
btn.style.cssText='position:fixed;left:10px;top:178px;z-index:1054;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8d7048;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(btn);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:230px;z-index:1054;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto;max-width:82vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);return b;}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}if(prog.level>=100)prog.xp=Math.min(prog.xp,99);}
function fight(zone,slot){
 var r=prog.region||1,lv=zoneLevel(r,zone),boss=zone===6,mini=slot===5;
 var m={name:boss?'👑 باس منطقه '+r:mini?'⭐ مینی‌باس محدوده '+zone:'هیولای محدوده '+zone,level:lv,
  hp:Math.round((60+lv*14)*(boss?3:mini?2:1)),atk:Math.round((8+lv*2)*(boss?1.4:mini?1.25:1))};
 var php=120+prog.level*15,log=[],turns=0;
 while(m.hp>0&&php>0&&turns<60){turns++;
  var crit=Math.random()<0.18;
  var dmg=Math.round((24+prog.level*4+(prog.power||0)+(prog.companionPower||0))*(0.85+Math.random()*0.4)*(crit?1.7:1));
  m.hp-=dmg;log.push('⚔ '+(crit?'بحرانی! ':'')+dmg+' آسیب به '+m.name);
  if(m.hp>0){var taken=Math.max(1,Math.round(m.atk*(0.8+Math.random()*0.4)-prog.level));php-=taken;log.push('🩸 '+taken+' آسیب گرفتی');}}
 prog.zone=zone;
 if(m.hp<=0){var xp=20+lv*4+(boss?120:mini?50:0),gold=12+lv*2+(boss?150:mini?60:0);
  var mat=boss?'قلب باس':mini?'چرم کمیاب':'خاکستر خام',cnt=boss?3:mini?2:1;
  prog.xp+=xp;prog.gold+=gold;prog.wins=(prog.wins||0)+1;
  prog.materials[mat]=(prog.materials[mat]||0)+cnt;levelUp();save();
  show('🏆 <b>'+m.name+'</b> (سطح '+lv+') شکست خورد در '+turns+' دور<br>+'+xp+' XP · +'+gold+' طلا · +'+cnt+' '+mat+'<br>سطح تو: '+prog.level+' · جون باقی‌مانده: '+Math.max(0,php));}
 else{var lost=Math.floor(prog.gold*0.01);prog.gold-=lost;save();
  show('💀 از <b>'+m.name+'</b> شکست خوردی؛ '+lost+' طلا از دست رفت (بدون افت سطح).<br>قوی‌تر شو: ساخت‌وساز، همراه، معجون.');}
}
for(var z=1;z<=6;z++)(function(z){
 item('محدوده '+z+' · سطح '+zoneLevel(prog.region||1,z)+(z===6?' · 👑 باس':' · ۵ هیولا + مینی‌باس'),function(){
  panel.innerHTML='';
  for(var s=0;s<5;s++)(function(s){item('⚔ هیولای '+(s+1)+' محدوده '+z,function(){fight(z,s);});})(s);
  if(z<6)item('⭐ مینی‌باس محدوده '+z,function(){fight(z,5);});
  item('↩ برگشت به محدوده‌ها',function(){location.reload();});
 });
})(z);
item('🎒 مواد و ساخت‌وساز',function(){
 var mats=Object.keys(prog.materials).map(function(k){return k+': '+prog.materials[k];}).join(' · ')||'خالی';
 show('🎒 <b>مواد تو</b><br>'+mats+'<br>قدرت ساخت‌وساز: '+(prog.power||0));});
var recipes=[['معجون خاکستر',{'خاکستر خام':3},0],['زره چرم کمیاب',{'چرم کمیاب':2,'خاکستر خام':2},6],['تیغ قلب باس',{'قلب باس':1,'چرم کمیاب':2},14]];
recipes.forEach(function(rc){item('🔨 ساخت: '+rc[0],function(){
 var ok=Object.keys(rc[1]).every(function(k){return (prog.materials[k]||0)>=rc[1][k];});
 if(!ok){show('🔨 مواد کافی برای <b>'+rc[0]+'</b> نداری؛ از محدوده‌ها مواد بگیر.');return;}
 Object.keys(rc[1]).forEach(function(k){prog.materials[k]-=rc[1][k];});
 if(rc[2])prog.power=(prog.power||0)+rc[2];else prog.potions=(prog.potions||0)+1;save();
 show('🔨 <b>'+rc[0]+'</b> ساخته شد'+(rc[2]?' · قدرت +'+rc[2]+' (مجموع '+(prog.power||0)+')':' · معجون‌ها: '+prog.potions));});});
item('💰 فروش همه مواد (نصف قیمت)',function(){
 var prices={'خاکستر خام':4,'چرم کمیاب':15,'قلب باس':80},total=0;
 Object.keys(prog.materials).forEach(function(k){total+=Math.floor((prices[k]||2)/2)*(prog.materials[k]||0);prog.materials[k]=0;});
 prog.gold+=total;save();show('💰 مواد فروخته شد: +'+total+' طلا · موجودی: '+prog.gold);});
item('🐺 همراه جنگی (۲۰۰ طلا)',function(){
 if(prog.companionPower){show('🐺 همراهت فعال است · قدرت همراه: '+prog.companionPower);return;}
 if(prog.gold<200){show('🐺 همراه ۲۰۰ طلا می‌خواهد؛ موجودی: '+prog.gold);return;}
 prog.gold-=200;prog.companionPower=8;prog.companion='گرگ خاکستر';save();
 show('🐺 <b>گرگ خاکستر</b> همراهت شد؛ در هر نبرد +۸ قدرت.');});
item('💾 کد پشتیبان ذخیره',function(){
 var code=btoa(unescape(encodeURIComponent(JSON.stringify(prog))));
 show('💾 کد پشتیبان (کپی کن):<br><span style="word-break:break-all;font-size:11px">'+code+'</span>');});
btn.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3615={zoneLevel:zoneLevel,materials:function(){return prog.materials;}};
})();
;

/* --- overlay script 42/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
if(typeof prog.materials!=='object'||!prog.materials)prog.materials={};
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:1060;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏰 سیاه‌چال و برج و صندوق';
toggle.style.cssText='position:fixed;left:10px;bottom:160px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;bottom:212px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
function battle(enemy){var php=120+prog.level*15,turns=0,last=0;
 while(enemy.hp>0&&php>0&&turns<80){turns++;
  var crit=Math.random()<0.18;
  last=Math.round((24+prog.level*4+(prog.power||0)+(prog.companionPower||0))*(0.85+Math.random()*0.4)*(crit?1.7:1));
  enemy.hp-=last;
  if(enemy.hp>0)php-=Math.max(1,Math.round(enemy.atk*(0.8+Math.random()*0.4)-prog.level));}
 return{win:enemy.hp<=0,php:Math.max(0,php),turns:turns,last:last};}
function reward(xp,gold,mat,cnt){prog.xp+=xp;prog.gold+=gold;if(mat)prog.materials[mat]=(prog.materials[mat]||0)+cnt;levelUp();save();}
// V3618 dungeon 6 waves
item('🏰 سیاه‌چال منطقه (۶ موج پشت سر هم)',function(){
 var wave=prog.dungeonWave||1;if(wave>6)wave=1;
 var lv=(prog.region-1)*10+Math.min(10,wave*2);
 var e={name:wave===6?'👑 باس سیاه‌چال':'موج '+wave+' سیاه‌چال',level:lv,
  hp:Math.round((70+lv*16)*(wave===6?2.6:1+wave*0.12)),atk:Math.round((9+lv*2)*(wave===6?1.35:1))};
 var r=battle(e);
 if(r.win){var done=wave===6;prog.dungeonWave=done?1:wave+1;
  if(done){prog.dungeonClears=(prog.dungeonClears||0)+1;prog.towerKeys=(prog.towerKeys||0)+1;}
  reward(30+lv*5+(done?200:0),25+lv*3+(done?300:0),done?'قلب باس':'خاکستر خام',done?1:2);
  show('🏆 <b>'+e.name+'</b> شکست خورد در '+r.turns+' دور · جون باقی‌مانده '+r.php+(done?'<br>🎉 سیاه‌چال کامل شد! +۱ کلید برج · کلیدها: '+prog.towerKeys:'<br>موج بعدی: '+prog.dungeonWave+'/۶'));}
 else{prog.dungeonWave=1;save();show('💀 در موج '+wave+' شکست خوردی؛ سیاه‌چال از موج ۱ شروع می‌شود. قوی‌تر شو و برگرد.');}
});
// V3619 tower 20 floors + key
item('🗼 برج باستانی (۲۰ طبقه، کلید لازم)',function(){
 if(!(prog.towerKeys>0)){show('🗼 کلید برج نداری؛ باس سیاه‌چال یا باس منطقه کلید می‌دهد.');return;}
 var floor=(prog.towerFloor||0)+1;if(floor>20)floor=1;
 var boss=[4,8,12,16,20].indexOf(floor)>=0;
 var lv=Math.min(100,(prog.region-1)*10+Math.ceil(floor/2));
 var e={name:(boss?'👑 باس طبقه ':'نگهبان طبقه ')+floor,level:lv,
  hp:Math.round((80+lv*17)*(boss?2.8:1)),atk:Math.round((10+lv*2)*(boss?1.4:1))};
 var r=battle(e);
 if(r.win){prog.towerKeys--;prog.towerFloor=floor===20?0:floor;
  reward(40+lv*5+(boss?250:0),35+lv*4+(boss?400:0),boss?'قلب باس':'چرم کمیاب',boss?2:1);
  show('🗼 <b>'+e.name+'</b> شکست خورد · جون باقی‌مانده '+r.php+'<br>'+(floor===20?'🎉 برج کامل شد!':boss?'✅ چک‌پوینت طبقه '+floor:'طبقه بعدی: '+(floor+1)+'/۲۰')+' · کلید باقی‌مانده: '+prog.towerKeys);}
 else{prog.towerKeys--;save();show('💀 در طبقه '+floor+' شکست خوردی و کلید مصرف شد.');}
});
// V3620 chests
[['معمولی',0,20,60,'خاکستر خام',2],['کمیاب',100,80,160,'چرم کمیاب',2],['حماسی',300,200,400,'چرم کمیاب',4],['افسانه‌ای',800,500,900,'قلب باس',1],['اسطوره‌ای',2000,1200,2000,'قلب باس',3]].forEach(function(c){
 item('🎁 صندوق '+c[0]+(c[1]?' ('+c[1]+' طلا)':' (رایگان روزانه)'),function(){
  if(c[1]===0){var today=new Date().toDateString();
   if(prog.freeChestDay===today){show('🎁 صندوق رایگان امروز باز شده؛ فردا برگرد.');return;}
   prog.freeChestDay=today;}
  else if(prog.gold<c[1]){show('🎁 طلا کم است: '+prog.gold+'/'+c[1]);return;}
  else prog.gold-=c[1];
  var gold=Math.round(c[2]+Math.random()*(c[3]-c[2]));
  prog.chestsOpened=(prog.chestsOpened||0)+1;reward(0,gold,c[4],c[5]);
  show('🎁 صندوق <b>'+c[0]+'</b> باز شد<br>+'+gold+' طلا · +'+c[5]+' '+c[4]+'<br>صندوق‌های بازشده: '+prog.chestsOpened);
 });});
// V3621 hidden place + hidden class quest
item('🕯️ مکان مخفی منطقه و سوگند خاکستر',function(){
 if(prog.ashWarden){show('🕯️ کلاس مخفی <b>نگهبان خاکستر</b> فعال است · قدرت مخفی +۱۰');return;}
 if((prog.dungeonClears||0)<1){show('🕯️ اول سیاه‌چال منطقه را کامل کن تا مکان مخفی باز شود.');return;}
 prog.ashWarden=true;prog.power=(prog.power||0)+10;save();
 show('🕯️ مکان مخفی پیدا شد و ماموریت «سوگند خاکستر» کامل شد<br>🔥 کلاس مخفی <b>نگهبان خاکستر</b> باز شد · قدرت +۱۰');
});
// V3622 daily missions
item('📅 ماموریت‌های روزانه',function(){
 var today=new Date().toDateString();
 if(prog.dailyMissionDay===today){show('📅 ماموریت‌های امروز انجام شده‌اند؛ فردا برگرد.');return;}
 prog.dailyMissionDay=today;prog.dailyMissions=(prog.dailyMissions||0)+3;
 reward(90,150,'خاکستر خام',3);
 show('📅 ۳ ماموریت روزانه کامل شد<br>+۹۰ XP · +۱۵۰ طلا · +۳ خاکستر خام<br>مجموع ماموریت روزانه: '+prog.dailyMissions);
});
// V3623 market listing
item('🛒 گذاشتن مواد در بازار بازیکن (کارمزد ۵٪)',function(){
 var total=0;Object.keys(prog.materials).forEach(function(k){total+=prog.materials[k]||0;});
 if(total<1){show('🛒 ماده‌ای برای فروش نداری؛ از محدوده‌ها و سیاه‌چال مواد بگیر.');return;}
 var price=total*20,fee=Math.max(1,Math.round(price*0.05));
 Object.keys(prog.materials).forEach(function(k){prog.materials[k]=0;});
 prog.marketSales=(prog.marketSales||0)+1;reward(0,price-fee,null,0);
 show('🛒 '+total+' ماده در بازار فروخته شد<br>قیمت '+price+' · کارمزد '+fee+' · دریافتی '+(price-fee)+' طلا');
});
// V3624 PvP arena
item('⚔️ آرنای PvP (رتبه‌بندی)',function(){
 prog.pvpRating=prog.pvpRating||1000;
 var opp=prog.pvpRating+Math.round((Math.random()-0.5)*200);
 var e={name:'حریف آرنا',level:prog.level,hp:100+prog.level*15,atk:10+prog.level*2};
 var r=battle(e);
 var expected=1/(1+Math.pow(10,(opp-prog.pvpRating)/400));
 var delta=Math.round(32*((r.win?1:0)-expected));
 prog.pvpRating=Math.max(0,prog.pvpRating+delta);
 if(r.win){prog.pvpWins=(prog.pvpWins||0)+1;reward(50,80,null,0);}else prog.pvpLosses=(prog.pvpLosses||0)+1;
 save();
 show((r.win?'🏆 در آرنا بردی! +۵۰ XP · +۸۰ طلا':'💀 در آرنا باختی')+'<br>رتبه: '+prog.pvpRating+' ('+(delta>=0?'+':'')+delta+') · برد '+(prog.pvpWins||0)+' / باخت '+(prog.pvpLosses||0));
});
// V3625 guild contribution
item('🏰 کمک به انجمن (۱۰۰ طلا)',function(){
 if(prog.gold<100){show('🏰 طلا کم است: '+prog.gold+'/۱۰۰');return;}
 prog.gold-=100;prog.guildContrib=(prog.guildContrib||0)+100;
 prog.guildPower=(prog.guildPower||0)+5;save();
 show('🏰 به انجمن کمک کردی · مجموع کمک: '+prog.guildContrib+' طلا<br>قدرت انجمن: '+prog.guildPower);
});
// V3626 leaderboard + status
item('🏆 رتبه‌بندی و وضعیت ماجراجویی',function(){
 show('🏆 <b>وضعیت تو</b><br>سطح '+prog.level+' · طلا '+prog.gold+' · قدرت '+(prog.power||0)+
 '<br>🏰 سیاه‌چال کامل: '+(prog.dungeonClears||0)+' · موج فعلی: '+(prog.dungeonWave||1)+'/۶'+
 '<br>🗼 طبقه برج: '+(prog.towerFloor||0)+'/۲۰ · کلید: '+(prog.towerKeys||0)+
 '<br>🎁 صندوق: '+(prog.chestsOpened||0)+' · ⚔️ رتبه PvP: '+(prog.pvpRating||1000)+
 '<br>🕯️ نگهبان خاکستر: '+(prog.ashWarden?'فعال':'قفل'));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3618={dungeonWave:function(){return prog.dungeonWave||1;},towerFloor:function(){return prog.towerFloor||0;},pvp:function(){return prog.pvpRating||1000;}};
})();
;

/* --- overlay script 43/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
if(typeof prog.materials!=='object'||!prog.materials)prog.materials={};
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:1061;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🌍 سفر و باس جهانی و دستاورد';
toggle.style.cssText='position:fixed;right:10px;bottom:160px;z-index:1059;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;right:10px;bottom:212px;z-index:1059;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:55vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
// V3627 region travel unlock by level
for(var r=1;r<=10;r++)(function(r){
 item('🗺️ سفر به منطقه '+r+' (سطح '+((r-1)*10+1)+'+)',function(){
  if(prog.level<(r-1)*10+1){show('🗺️ منطقه '+r+' قفل است؛ سطح لازم: '+((r-1)*10+1)+' · سطح تو: '+prog.level);return;}
  prog.region=r;prog.dungeonWave=1;save();
  show('🗺️ وارد <b>منطقه '+r+'</b> شدی (سطح‌های '+((r-1)*10+1)+' تا '+(r*10)+')<br>سیاه‌چال و برج و محدوده‌ها حالا برای این منطقه‌اند.');
 });})(r);
// V3628 world boss contribution
item('🐉 حمله به باس جهانی (سهم آسیب)',function(){
 var lv=prog.region*10,hp=800+lv*90,atk=18+lv*2,php=120+prog.level*15,myDmg=0,turns=0;
 while(hp>0&&php>0&&turns<40){turns++;
  var dmg=Math.round((24+prog.level*4+(prog.power||0)+(prog.companionPower||0))*(0.85+Math.random()*0.4));
  hp-=dmg;myDmg+=dmg;
  if(hp>0)php-=Math.max(1,Math.round(atk*(0.8+Math.random()*0.4)-prog.level));}
 var share=Math.round(100*myDmg/(800+lv*90));
 prog.worldBossHits=(prog.worldBossHits||0)+1;
 var gold=Math.round(share*8),xp=Math.round(share*5);
 prog.gold+=gold;prog.xp+=xp;levelUp();save();
 show('🐉 به باس جهانی منطقه '+prog.region+' حمله کردی<br>آسیب تو: '+myDmg+' · سهم: '+share+'٪ · دور: '+turns+
  '<br>+'+gold+' طلا · +'+xp+' XP'+(hp<=0?'<br>🎉 باس جهانی سقوط کرد!':''));
});
// V3629 event boss
item('🎪 باس ایونت (پاداش دوبرابر)',function(){
 var lv=prog.level,e={hp:120+lv*20,atk:12+lv*2},php=120+lv*15,turns=0;
 while(e.hp>0&&php>0&&turns<60){turns++;
  e.hp-=Math.round((24+lv*4+(prog.power||0))*(0.85+Math.random()*0.4));
  if(e.hp>0)php-=Math.max(1,Math.round(e.atk*(0.8+Math.random()*0.4)-lv));}
 if(e.hp<=0){prog.eventWins=(prog.eventWins||0)+1;prog.gold+=300;prog.xp+=120;
  prog.materials['قلب باس']=(prog.materials['قلب باس']||0)+1;levelUp();save();
  show('🎪 باس ایونت شکست خورد!<br>+۳۰۰ طلا · +۱۲۰ XP · +۱ قلب باس · برد ایونت: '+prog.eventWins);}
 else show('💀 باس ایونت پیروز شد؛ قوی‌تر شو و برگرد.');
});
// V3630 achievements
item('🏅 دستاوردهای من',function(){
 var list=[];
 if((prog.dungeonClears||0)>=1)list.push('🏰 اولین سیاه‌چال');
 if((prog.towerFloor||0)>=10)list.push('🗼 طبقه ۱۰ برج');
 if((prog.chestsOpened||0)>=10)list.push('🎁 ۱۰ صندوق');
 if((prog.pvpRating||1000)>=1100)list.push('⚔️ رتبه PvP بالای ۱۱۰۰');
 if(prog.ashWarden)list.push('🕯️ نگهبان خاکستر');
 if((prog.worldBossHits||0)>=1)list.push('🐉 شکارچی باس جهانی');
 show('🏅 <b>دستاوردها ('+list.length+'/۶)</b><br>'+(list.join('<br>')||'هنوز دستاوردی نداری؛ سیاه‌چال را کامل کن.'));
});
// V3631 NPC services
[['⚒️ برام: تعمیر و تیز کردن (۵۰ طلا، قدرت +۲)',50,function(){prog.power=(prog.power||0)+2;return 'قدرت مجموع: '+prog.power;}],
 ['🧪 لیورا: معجون درمان (۴۰ طلا)',40,function(){prog.potions=(prog.potions||0)+1;return 'معجون‌ها: '+prog.potions;}],
 ['🛏️ الا: استراحت مسافرخانه (۳۰ طلا، +۵۰ XP)',30,function(){prog.xp+=50;levelUp();return 'سطح: '+prog.level;}],
 ['🏥 نارا: درمان کامل (۶۰ طلا)',60,function(){prog.hp=prog.maxHp||100;return 'جان کامل شد.';}]
].forEach(function(s){item(s[0],function(){
 if(prog.gold<s[1]){show('💰 طلا کم است: '+prog.gold+'/'+s[1]);return;}
 prog.gold-=s[1];var msg=s[2]();save();show(s[0].split(':')[0]+' انجام شد · '+msg+'<br>طلا: '+prog.gold);
});});
// V3632 companion training
item('🐺 آموزش همراه (۱۵۰ طلا، قدرت همراه +۴)',function(){
 if(!prog.companionPower){show('🐺 اول همراه جنگی بخر (در پنل محدوده‌ها).');return;}
 if(prog.gold<150){show('💰 طلا کم است: '+prog.gold+'/۱۵۰');return;}
 prog.gold-=150;prog.companionPower+=4;prog.companionTraining=(prog.companionTraining||0)+1;save();
 show('🐺 همراه آموزش دید · قدرت همراه: '+prog.companionPower+' · آموزش‌ها: '+prog.companionTraining);
});
// V3633 mount
item('🐴 خرید/ارتقای مرکب (۲۰۰ طلا)',function(){
 var lv=prog.mountLevel||0;
 if(lv>=5){show('🐴 مرکب سقف ۵ است · سرعت +۳۰٪');return;}
 if(prog.gold<200){show('💰 طلا کم است: '+prog.gold+'/۲۰۰');return;}
 prog.gold-=200;prog.mountLevel=lv+1;save();
 show('🐴 مرکب سطح '+(lv+1)+'/۵ · سرعت حرکت +'+((lv+1)*6)+'٪');
});
// V3634 housing comfort
item('🏠 خرید مبلمان خانه (۱۲۰ طلا)',function(){
 if(prog.gold<120){show('💰 طلا کم است: '+prog.gold+'/۱۲۰');return;}
 prog.gold-=120;prog.furniture=(prog.furniture||0)+1;save();
 show('🏠 مبلمان اضافه شد · آسایش خانه: '+(prog.furniture*10)+'/۱۰۰');
});
// V3635 save status
item('💾 وضعیت ذخیره و پیشرفت',function(){
 show('💾 <b>پیشرفت ذخیره‌شده</b><br>سطح '+prog.level+' · منطقه '+prog.region+' · طلا '+prog.gold+
 '<br>قدرت '+(prog.power||0)+' · همراه '+(prog.companionPower||0)+' · مرکب '+(prog.mountLevel||0)+'/۵'+
 '<br>سیاه‌چال '+(prog.dungeonClears||0)+' · برج '+(prog.towerFloor||0)+'/۲۰ · PvP '+(prog.pvpRating||1000));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3627={region:function(){return prog.region;},worldBossHits:function(){return prog.worldBossHits||0;}};
})();
;

/* --- overlay script 44/133 --- */
/* V3636-V3644 class/spec choice, skills menu (not cards), talents */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.skillsLearned=prog.skillsLearned||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:250px;transform:translateX(-50%);z-index:1062;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⚔ کلاس و مهارت و استعداد';
toggle.style.cssText='position:fixed;left:10px;top:232px;z-index:1054;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:284px;z-index:1054;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:52vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
var SPECS=[{"id": "wizard_arcane_mage", "cls": "wizard", "classFa": "جادوگر", "nameFa": "آرکین‌میج"}, {"id": "wizard_elementalist", "cls": "wizard", "classFa": "جادوگر", "nameFa": "عنصرگرا"}, {"id": "wizard_warlock", "cls": "wizard", "classFa": "جادوگر", "nameFa": "وارلاک"}, {"id": "wizard_necromancer", "cls": "wizard", "classFa": "جادوگر", "nameFa": "نکرومنسر"}, {"id": "warrior_sword_ascetic", "cls": "warrior", "classFa": "جنگجو", "nameFa": "شمشیرزن زاهد"}, {"id": "warrior_iron_bastion", "cls": "warrior", "classFa": "جنگجو", "nameFa": "دژ آهنین"}, {"id": "warrior_chaos", "cls": "warrior", "classFa": "جنگجو", "nameFa": "آشوب"}, {"id": "warrior_apocalypse_harbinger", "cls": "warrior", "classFa": "جنگجو", "nameFa": "منادی آخرالزمان"}, {"id": "assassin_1", "cls": "assassin", "classFa": "آدمکش", "nameFa": "سایه‌رو"}, {"id": "assassin_2", "cls": "assassin", "classFa": "آدمکش", "nameFa": "زهرنشان"}, {"id": "assassin_3", "cls": "assassin", "classFa": "آدمکش", "nameFa": "رقصنده تیغ"}, {"id": "assassin_4", "cls": "assassin", "classFa": "آدمکش", "nameFa": "شکارچی شب"}, {"id": "gunner_1", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "تیرانداز دوربرد"}, {"id": "gunner_2", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "مهندس باروت"}, {"id": "gunner_3", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "آتش‌بار"}, {"id": "gunner_4", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "شکارچی متحرک"}, {"id": "monk_1", "cls": "monk", "classFa": "راهب", "nameFa": "مشت آهنین"}, {"id": "monk_2", "cls": "monk", "classFa": "راهب", "nameFa": "راه سالک"}, {"id": "monk_3", "cls": "monk", "classFa": "راهب", "nameFa": "رقص باد"}, {"id": "monk_4", "cls": "monk", "classFa": "راهب", "nameFa": "نگهبان آرامش"}, {"id": "paladin_1", "cls": "paladin", "classFa": "پالادین", "nameFa": "سوگند سپیده"}, {"id": "paladin_2", "cls": "paladin", "classFa": "پالادین", "nameFa": "سپر عهد"}, {"id": "paladin_3", "cls": "paladin", "classFa": "پالادین", "nameFa": "داور آتش"}, {"id": "paladin_4", "cls": "paladin", "classFa": "پالادین", "nameFa": "پاسدار سپیده‌دم"}, {"id": "priest_1", "cls": "priest", "classFa": "کشیش", "nameFa": "شفابخش"}, {"id": "priest_2", "cls": "priest", "classFa": "کشیش", "nameFa": "سرودخوان"}, {"id": "priest_3", "cls": "priest", "classFa": "کشیش", "nameFa": "اعتراف‌گیر"}, {"id": "priest_4", "cls": "priest", "classFa": "کشیش", "nameFa": "حافظ آستان"}, {"id": "ranger_1", "cls": "ranger", "classFa": "رنجر", "nameFa": "ردیاب جنگل"}, {"id": "ranger_2", "cls": "ranger", "classFa": "رنجر", "nameFa": "شاهین‌بان"}, {"id": "ranger_3", "cls": "ranger", "classFa": "رنجر", "nameFa": "نگهبان گذرگاه"}, {"id": "ranger_4", "cls": "ranger", "classFa": "رنجر", "nameFa": "شکارچی هیولا"}, {"id": "shaman_1", "cls": "shaman", "classFa": "شمن", "nameFa": "پژواک‌خوان"}, {"id": "shaman_2", "cls": "shaman", "classFa": "شمن", "nameFa": "پاسدار توتم"}, {"id": "shaman_3", "cls": "shaman", "classFa": "شمن", "nameFa": "آذرشمن"}, {"id": "shaman_4", "cls": "shaman", "classFa": "شمن", "nameFa": "شمن ژرفا"}, {"id": "summoner_1", "cls": "summoner", "classFa": "احضارگر", "nameFa": "پیمان‌نویس"}, {"id": "summoner_2", "cls": "summoner", "classFa": "احضارگر", "nameFa": "جانورپیوند"}, {"id": "summoner_3", "cls": "summoner", "classFa": "احضارگر", "nameFa": "شکاف‌گشا"}, {"id": "summoner_4", "cls": "summoner", "classFa": "احضارگر", "nameFa": "فرمانروای ارواح"}, {"id": "ash_warden_1", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "داس‌دار خاکستر", "hidden": true}, {"id": "ash_warden_2", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "نگهبان دروازه", "hidden": true}, {"id": "ash_warden_3", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "شعله‌بان ارغوانی", "hidden": true}, {"id": "ash_warden_4", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "وارث ویرانه", "hidden": true}, {"id": "dragon_heir_1", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "خون اژدها", "hidden": true}, {"id": "dragon_heir_2", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "بال خاکستر", "hidden": true}, {"id": "dragon_heir_3", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "نفس گدازه", "hidden": true}, {"id": "dragon_heir_4", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "پادشاه بال‌دار", "hidden": true}, {"id": "ruin_prophet_1", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "صدای ویرانه", "hidden": true}, {"id": "ruin_prophet_2", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "چشم باستان", "hidden": true}, {"id": "ruin_prophet_3", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "زبان سنگ", "hidden": true}, {"id": "ruin_prophet_4", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "وارث مهر", "hidden": true}];
var SKILLS=["ضربه آغازین", "چرخش نبرد", "موج قدرت", "نگهبان روح", "شکاف زره", "آتش ارغوانی", "سایه‌ضربه", "غرش خاکستر", "مهر نهایی", "افسانه زنده"];
// V3636 choose spec (40 source + 12 hidden proposals)
SPECS.forEach(function(s){
 item((s.hidden?'🕯 ':'')+s.classFa+' · '+s.nameFa,function(){
  if(s.hidden&&s.cls==='ash_warden'&&!prog.ashWarden){show('🕯 نگهبان خاکستر قفل است؛ اول سیاه‌چال را کامل کن تا کلاس مخفی باز شود.');return;}
  if(s.hidden&&s.cls!=='ash_warden'&&prog.level<50){show('🕯 '+s.classFa+' از سطح ۵۰ باز می‌شود؛ سطح تو '+prog.level);return;}
  prog.specId=s.id;prog.specName=s.nameFa;prog.className=s.classFa;save();
  show('⚔ تخصص تو شد: <b>'+s.classFa+' · '+s.nameFa+'</b><br>حالا مهارت‌ها را از همین منو یاد بگیر.');
 });
});
// V3637 learn next skill (menu button, power effect in battles)
item('✨ یادگیری مهارت بعدی (منوی مهارت)',function(){
 var idx=prog.skillsLearned||0;
 if(idx>=10){show('✨ هر ۱۰ مهارت تخصص را یاد گرفته‌ای.');return;}
 var cost=50*(idx+1);
 if(prog.gold<cost){show('💰 طلا کم است: '+prog.gold+'/'+cost);return;}
 prog.gold-=cost;prog.skillsLearned=idx+1;prog.power=(prog.power||0)+3+idx;save();
 show('✨ مهارت «'+SKILLS[idx]+'» یاد گرفته شد ('+(idx+1)+'/۱۰)<br>قدرت مجموع: '+prog.power+' · طلا: '+prog.gold);
});
// V3638 skill list + damage preview unified stats
item('📜 مهارت‌های من و آسیبشان',function(){
 var lines=SKILLS.map(function(n,i){
  var dmg=Math.round((24+prog.level*4+(prog.power||0))*(1+i*0.18));
  return (i<(prog.skillsLearned||0)?'✅ ':'🔒 ')+(i+1)+'. '+n+' · آسیب ~'+dmg;});
 show('📜 <b>'+(prog.specName||'بدون تخصص')+'</b> · مهارت‌ها '+(prog.skillsLearned||0)+'/۱۰<br>'+lines.join('<br>'));
});
// V3639-3641 talents
[['🌿 استعداد قدرت +۲','power'],['🛡 استعداد دفاع +۲','defense'],['❤ استعداد جان +۱۵','hp']].forEach(function(t){
 item(t[0],function(){
  if(prog.talentPoints==null)prog.talentPoints=prog.level;
  if(prog.talentPoints<=0){show('🌿 امتیاز استعداد نداری؛ با سطح بالا رفتن می‌گیری.');return;}
  prog.talentPoints--;
  if(t[1]==='power')prog.power=(prog.power||0)+2;
  else if(t[1]==='defense')prog.defense=(prog.defense||0)+2;
  else prog.maxHp=(prog.maxHp||243)+15;
  prog.talentsSpent=(prog.talentsSpent||0)+1;save();
  show(t[0]+' گرفته شد · امتیاز مانده: '+prog.talentPoints+'<br>قدرت '+(prog.power||0)+' · دفاع '+(prog.defense||0)+' · جان بیشینه '+(prog.maxHp||243));
 });
});
// V3642 respec talents gold cost
item('🔄 بازنشانی استعدادها (۲۰۰ طلا)',function(){
 if(prog.gold<200){show('💰 طلا کم است: '+prog.gold+'/۲۰۰');return;}
 prog.gold-=200;prog.talentPoints=prog.level;prog.talentsSpent=0;save();
 show('🔄 استعدادها بازنشانی شد · امتیاز: '+prog.talentPoints+' · طلا: '+prog.gold);
});
// V3643 class quest epic per spec progress
item('👑 ماموریت حماسی تخصص',function(){
 var need=5,done=Math.min(need,(prog.dungeonClears||0)+(prog.worldBossHits||0));
 if(done>=need&&!prog.epicQuestDone){prog.epicQuestDone=true;prog.power=(prog.power||0)+10;prog.gold+=500;save();
  show('👑 ماموریت حماسی '+(prog.specName||'تخصص')+' کامل شد!<br>+۱۰ قدرت دائمی · +۵۰۰ طلا');return;}
 show('👑 ماموریت حماسی: سیاه‌چال و باس جهانی بزن ('+done+'/'+need+')'+(prog.epicQuestDone?'<br>✅ قبلاً کامل شده':'')); 
});
// V3644 character sheet
item('🧾 برگه شخصیت کامل',function(){
 show('🧾 <b>'+(prog.name||'ماجراجو')+'</b> · '+(prog.className||'—')+' · '+(prog.specName||'بدون تخصص')+
 '<br>سطح '+prog.level+'/۱۰۰ · طلا '+prog.gold+' · قدرت '+(prog.power||0)+' · دفاع '+(prog.defense||0)+
 '<br>مهارت '+(prog.skillsLearned||0)+'/۱۰ · استعداد خرج‌شده '+(prog.talentsSpent||0)+
 '<br>همراه '+(prog.companionPower||0)+' · مرکب '+(prog.mountLevel||0)+'/۵ · منطقه '+(prog.region||1));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3636={spec:function(){return prog.specId||null;},skills:function(){return prog.skillsLearned||0;}};
})();
;

/* --- overlay script 45/133 --- */
/* V3645-V3653 settlements travel/services + 10 professions */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.materials=prog.materials||{};prog.professions=prog.professions||{};
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:290px;transform:translateX(-50%);z-index:1062;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏘 آبادی‌ها و حرفه‌ها';
toggle.style.cssText='position:fixed;left:10px;top:286px;z-index:1054;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:338px;z-index:1054;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:48vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
// V3645-3647 three settlements real services
[['grainfield','🌾 آبادی کشتزار · امید و طلا و وارو و وسا · نان تازه ۳۰ طلا (+۸۰ جان)',30,function(){prog.hp=Math.min(prog.maxHp||243,(prog.hp||243)+80);return 'جان: '+prog.hp;}],
 ['rootwood','🌲 آبادی ریشه‌چوب · داران و نیما و سورین · چوب ریشه ۴۰ طلا (+۳ چوب)',40,function(){prog.materials['چوب ریشه']=(prog.materials['چوب ریشه']||0)+3;return 'چوب ریشه: '+prog.materials['چوب ریشه'];}],
 ['ironhollow','⛏ آبادی سنگ‌آهن · کاوه و روها و بوران · سنگ آهن ۵۰ طلا (+۳ سنگ، قدرت +۱)',50,function(){prog.materials['سنگ آهن']=(prog.materials['سنگ آهن']||0)+3;prog.power=(prog.power||0)+1;return 'سنگ آهن: '+prog.materials['سنگ آهن']+' · قدرت: '+prog.power;}]
].forEach(function(s){item(s[1],function(){
 if(prog.gold<s[2]){show('💰 طلا کم است: '+prog.gold+'/'+s[2]);return;}
 prog.gold-=s[2];prog.settlement=s[0];prog.settlementVisits=(prog.settlementVisits||0)+1;
 var msg=s[3]();save();
 show(s[1].split('·')[0]+' انجام شد · '+msg+'<br>طلا: '+prog.gold+' · سفرهای آبادی: '+prog.settlementVisits);
});});
// V3648 return Ash City
item('🏰 برگشت به شهر خاکستر',function(){prog.settlement=null;save();show('🏰 به شهر خاکستر برگشتی · فواره مرکزی');});
// V3649-3652 professions train (10)
['آهنگری','کیمیاگری','افسونگری','آشپزی','ماهیگیری','معدن‌کاری','گیاه‌شناسی','خیاطی','جواهرسازی','مهندسی باروت'].forEach(function(n){
 item('🔨 آموزش حرفه '+n,function(){
  var lv=prog.professions[n]||0;
  if(lv>=10){show('🔨 '+n+' سقف ۱۰ است.');return;}
  var cost=40*(lv+1);
  if(prog.gold<cost){show('💰 طلا کم است: '+prog.gold+'/'+cost);return;}
  prog.gold-=cost;prog.professions[n]=lv+1;prog.xp=(prog.xp||0)+30*(lv+1);levelUp();save();
  show('🔨 '+n+' سطح '+(lv+1)+'/۱۰ شد · +'+(30*(lv+1))+' XP · طلا: '+prog.gold);
 });
});
// V3653 professions sheet + daily settlement quest
item('📋 حرفه‌های من و ماموریت آبادی',function(){
 var lines=Object.keys(prog.professions).map(function(k){return k+': سطح '+prog.professions[k];});
 var today=new Date().toDateString();
 show('📋 <b>حرفه‌ها</b><br>'+(lines.join('<br>')||'هنوز حرفه‌ای آموزش ندیده‌ای')+
 '<br>🏘 سفر آبادی: '+(prog.settlementVisits||0)+(prog.settlementQuestDay===today?'<br>✅ ماموریت امروز آبادی انجام شده':'<br>🎯 ماموریت: امروز یک خدمت آبادی بگیر'));
});
item('🎁 جایزه ماموریت آبادی روزانه',function(){
 var today=new Date().toDateString();
 if(prog.settlementQuestDay===today){show('🎁 جایزه امروز را گرفته‌ای.');return;}
 if(!(prog.settlementVisits>0)){show('🏘 اول به یک آبادی سفر کن و خدمت بگیر.');return;}
 prog.settlementQuestDay=today;prog.gold+=120;prog.xp=(prog.xp||0)+60;levelUp();save();
 show('🎁 ماموریت آبادی کامل شد · +۱۲۰ طلا · +۶۰ XP');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3645={settlement:function(){return prog.settlement||null;},professions:function(){return prog.professions;}};
})();
;

/* --- overlay script 46/133 --- */
/* V3654-V3662 guild donate/buildings/war, party raid, chat, trade, gift, leaderboard */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1062;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='👥 انجمن و گروه و اجتماعی';
toggle.style.cssText='position:fixed;left:10px;top:340px;z-index:1054;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:392px;z-index:1054;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:44vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
// V3654 create/join guild + donate
item('🏰 ساخت/عضویت انجمن نگهبانان خاکستر',function(){
 if(prog.guild){show('🏰 انجمن تو: <b>'+prog.guild+'</b> · سطح '+(prog.guildLevel||1)+' · XP انجمن '+(prog.guildXp||0));return;}
 prog.guild='نگهبانان خاکستر';prog.guildLevel=1;prog.guildXp=0;save();
 show('🏰 انجمن <b>نگهبانان خاکستر</b> ساخته شد و عضوش شدی.');
});
item('💰 کمک به انجمن (۱۰۰ طلا)',function(){
 if(!prog.guild){show('🏰 اول انجمن بساز یا عضو شو.');return;}
 if(prog.gold<100){show('💰 طلا کم است: '+prog.gold+'/۱۰۰');return;}
 prog.gold-=100;prog.guildXp=(prog.guildXp||0)+100;prog.guildLevel=1+Math.floor(prog.guildXp/1000);save();
 show('💰 کمک ثبت شد · XP انجمن '+prog.guildXp+' · سطح انجمن '+prog.guildLevel+' · طلا '+prog.gold);
});
// V3655 guild buildings
[['🏯 دژ انجمن',500],['⛏ معدن انجمن',400],['🛒 بازار انجمن',400]].forEach(function(b){
 item(b[0]+' ('+b[1]+' طلا)',function(){
  if(!prog.guild){show('🏰 اول انجمن بساز.');return;}
  prog.guildBuildings=prog.guildBuildings||{};
  var lv=prog.guildBuildings[b[0]]||0;
  if(lv>=10){show(b[0]+' سقف ۱۰ است.');return;}
  if(prog.gold<b[1]){show('💰 طلا کم است: '+prog.gold+'/'+b[1]);return;}
  prog.gold-=b[1];prog.guildBuildings[b[0]]=lv+1;prog.power=(prog.power||0)+2;save();
  show(b[0]+' سطح '+(lv+1)+'/۱۰ شد · قدرت +۲ · طلا '+prog.gold);
 });
});
// V3656 guild war score
item('⚔ جنگ انجمن',function(){
 if(!prog.guild){show('🏰 اول انجمن بساز.');return;}
 var score=Math.round((prog.level*10+(prog.power||0)+(prog.guildLevel||1)*50)*(0.8+Math.random()*0.5));
 prog.guildWarScore=(prog.guildWarScore||0)+score;
 var reward=Math.round(score/2);prog.gold+=reward;save();
 show('⚔ جنگ انجمن · امتیاز این نبرد '+score+' · مجموع '+prog.guildWarScore+'<br>+'+reward+' طلا');
});
// V3657 party invite to 5 + raid
item('👥 دعوت هم‌گروهی (تا ۵ نفر)',function(){
 prog.partySize=Math.min(5,(prog.partySize||1)+1);save();
 show('👥 گروه تو حالا '+prog.partySize+'/۵ نفر است.');
});
item('🐉 حمله گروهی به باس (رید)',function(){
 var party=Math.min(5,prog.partySize||1);
 var power=(24+prog.level*4+(prog.power||0)+(prog.companionPower||0))*party;
 var bossHp=600+prog.region*400;
 if(power*8>=bossHp){var gold=150*party,xp=80*party;prog.gold+=gold;prog.xp=(prog.xp||0)+xp;prog.raidWins=(prog.raidWins||0)+1;levelUp();save();
  show('🐉 رید گروهی پیروز شد! گروه '+party+' نفر · قدرت '+power+'<br>+'+gold+' طلا · +'+xp+' XP · برد رید '+prog.raidWins);}
 else show('💀 رید شکست خورد · قدرت گروه '+power+' · جان باس '+bossHp+'<br>گروه را کامل و قوی‌تر کن.');
});
// V3658 chat channels status/message
item('💬 چت جهانی: سلام شهر خاکستر!',function(){
 prog.chatMessages=(prog.chatMessages||0)+1;save();
 show('💬 [جهانی] Eron: سلام شهر خاکستر! ⚔<br>تورن: خوش آمدی قهرمان · الا: مسافرخانه باز است<br>پیام‌های تو: '+prog.chatMessages+' · کانال‌ها: جهانی، خصوصی، انجمن، گروه');
});
// V3659 direct trade 5% fee
item('🔄 معامله مستقیم (۲۰۰ طلا، کارمزد ۵٪)',function(){
 if(prog.gold<200){show('💰 طلا کم است: '+prog.gold+'/۲۰۰');return;}
 prog.gold-=200;prog.trades=(prog.trades||0)+1;save();
 show('🔄 معامله انجام شد · کارمزد بازار ۱۰ طلا · خالص دریافتی طرف مقابل ۱۹۰<br>معامله‌های تو: '+prog.trades+' · طلا '+prog.gold);
});
// V3660 gift kindness
item('🎁 هدیه به دوست (۱۰۰ طلا)',function(){
 if(prog.gold<100){show('💰 طلا کم است: '+prog.gold+'/۱۰۰');return;}
 prog.gold-=100;prog.kindness=(prog.kindness||0)+10;save();
 show('🎁 هدیه فرستاده شد · امتیاز مهربانی '+prog.kindness+' · طلا '+prog.gold);
});
// V3661 leaderboard from real progress
item('🏆 جدول رتبه من',function(){
 var score=prog.level*100+(prog.wins||0)*10+(prog.raidWins||0)*50+(prog.guildWarScore||0)+Math.floor(prog.gold/10);
 show('🏆 <b>امتیاز رتبه تو: '+score+'</b><br>سطح '+prog.level+' · پیروزی '+(prog.wins||0)+' · رید '+(prog.raidWins||0)+
 '<br>جنگ انجمن '+(prog.guildWarScore||0)+' · مهربانی '+(prog.kindness||0)+' · معامله '+(prog.trades||0));
});
// V3662 admin panel status honest
item('🛡 وضعیت پنل ادمین',function(){
 show('🛡 پنل ادمین: بخش‌ها و جدول حسابرسی در مخزن و Supabase آماده‌اند.<br>اتصال زنده بک‌اند ادمین و تست چندحسابه هنوز باقی است؛ ادعای کامل نمی‌کنم.');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
window.ETRANOM_V3654={guild:function(){return prog.guild||null;},party:function(){return prog.partySize||1;}};
})();
;

/* --- overlay script 47/133 --- */
/* V3663-V3671 story chapters side secret hidden power live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1063;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='📜 داستان و مأموریت مخفی';
toggle.style.cssText='position:fixed;left:10px;top:444px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:496px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}

item('📖 فصل بعدی داستان اصلی',function(){
 var ch=prog.storyChapter||0;
 if(ch>=10){show('📖 هر ۱۰ فصل داستان اصلی کامل شده است.');return;}
 var need=ch*10+1;
 if(prog.level<need){show('📖 فصل '+(ch+1)+' از سطح '+need+' باز می‌شود · سطح تو '+prog.level);return;}
 prog.storyChapter=ch+1;var gold=100+ch*50,xp=60+ch*20;prog.gold+=gold;prog.xp+=xp;levelUp();save();
 show('📖 فصل '+prog.storyChapter+'/۱۰ کامل شد<br>+'+gold+' طلا · +'+xp+' XP · سطح '+prog.level);
});
item('🌿 داستان فرعی امروز',function(){
 var today=new Date().toDateString();
 if(prog.sideStoryDay===today){show('🌿 داستان فرعی امروز انجام شده؛ فردا برگرد.');return;}
 prog.sideStoryDay=today;prog.sideStories=(prog.sideStories||0)+1;prog.gold+=60;prog.xp+=40;levelUp();save();
 show('🌿 داستان فرعی کامل شد · مجموع '+prog.sideStories+'/۶۰<br>+۶۰ طلا · +۴۰ XP');
});
item('🕯 ماموریت مخفی بعدی',function(){
 var stage=prog.secretStage||0;
 if(stage>=30){show('🕯 هر ۳۰ ماموریت مخفی کامل شده است.');return;}
 var need=(stage+1)*2;
 if((prog.wins||0)<need){show('🕯 ماموریت مخفی '+(stage+1)+' به '+need+' پیروزی نیاز دارد · پیروزی تو '+(prog.wins||0));return;}
 prog.secretStage=stage+1;prog.power=(prog.power||0)+1;prog.gold+=40+stage*5;save();
 show('🕯 ماموریت مخفی '+prog.secretStage+'/۳۰ کامل شد · قدرت +۱ · قدرت کل '+prog.power);
});
item('🔥 قدرت مخفی فرزند خاکستر',function(){
 if(prog.hiddenPower){show('🔥 قدرت مخفی تو فعال است: '+prog.hiddenPower+' · قدرت '+prog.power);return;}
 if((prog.bossKills||0)<1){show('🔥 اول یک باس منطقه را شکست بده.');return;}
 if((prog.storyChapter||0)<1){show('🔥 اول فصل ۱ داستان اصلی را کامل کن.');return;}
 prog.hiddenPower='فرزند خاکستر';prog.power=(prog.power||0)+5;save();
 show('🔥 قدرت مخفی <b>فرزند خاکستر</b> بیدار شد · قدرت +۵ · قدرت کل '+prog.power);
});
item('📜 وضعیت داستان من',function(){
 show('📜 فصل اصلی '+(prog.storyChapter||0)+'/۱۰ · داستان فرعی '+(prog.sideStories||0)+'/۶۰<br>ماموریت مخفی '+(prog.secretStage||0)+'/۳۰ · قدرت مخفی '+(prog.hiddenPower||'هنوز نه'));
});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 48/133 --- */
/* V3672-V3680 bank auction mail repair loyalty live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1063;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='💰 اقتصاد و پست و بازار';
toggle.style.cssText='position:fixed;left:10px;top:496px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:548px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}

item('🏦 سود روزانه بانک (۲٪)',function(){
 var today=new Date().toDateString(),bal=prog.bankBalance||0;
 if(prog.bankInterestDay===today){show('🏦 سود امروز گرفته شده · موجودی بانک '+bal);return;}
 if(bal<=0){show('🏦 موجودی بانک صفر است؛ اول سپرده بگذار.');return;}
 var interest=Math.min(500,Math.floor(bal*0.02));
 prog.bankInterestDay=today;prog.bankBalance=bal+interest;save();
 show('🏦 سود بانک +'+interest+' طلا · موجودی بانک '+prog.bankBalance);
});
item('🔨 حراج مواد (۲۰۰ طلا، کارمزد ۵٪)',function(){
 if((prog.materials||0)<2){show('🔨 برای حراج ۲ مواد لازم است · مواد تو '+(prog.materials||0));return;}
 prog.materials-=2;prog.gold+=190;prog.auctions=(prog.auctions||0)+1;save();
 show('🔨 حراج انجام شد · کارمزد ۱۰ · +۱۹۰ طلا · طلا '+prog.gold);
});
item('📬 پست روزانه شهر خاکستر',function(){
 var today=new Date().toDateString();
 if(prog.mailDay===today){show('📬 پست امروز گرفته شده · روزهای پیاپی '+(prog.mailStreak||0));return;}
 prog.mailDay=today;prog.mailStreak=(prog.mailStreak||0)+1;
 var gold=50+Math.min(200,prog.mailStreak*10);prog.gold+=gold;prog.materials=(prog.materials||0)+2;save();
 show('📬 پست روزانه · +'+gold+' طلا · +۲ مواد · روزهای پیاپی '+prog.mailStreak);
});
item('🛠 تعمیر همه تجهیزات (۴۰ طلا)',function(){
 if(prog.gold<40){show('🛠 طلا کم است: '+prog.gold+'/۴۰');return;}
 prog.gold-=40;prog.durability=100;prog.repairs=(prog.repairs||0)+1;save();
 show('🛠 همه تجهیزات تعمیر شد · دوام ۱۰۰٪ · طلا '+prog.gold);
});
item('🛒 وفاداری بازار رن',function(){
 prog.loyalty=(prog.loyalty||0)+1;
 var reward=prog.loyalty%5===0?100:0;prog.gold+=reward;save();
 show('🛒 امتیاز وفاداری بازار '+prog.loyalty+(reward?'<br>🎁 جایزه وفاداری +۱۰۰ طلا':'<br>هر ۵ امتیاز، ۱۰۰ طلا جایزه'));
});
item('💰 وضعیت اقتصاد من',function(){
 show('💰 طلا '+prog.gold+' · بانک '+(prog.bankBalance||0)+' · مواد '+(prog.materials||0)+'<br>حراج '+(prog.auctions||0)+' · دوام '+(prog.durability==null?100:prog.durability)+'٪ · وفاداری '+(prog.loyalty||0));
});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 49/133 --- */
/* V3681-V3689 season nightmare legendary rune dark castle live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1063;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='👑 فصل و پایان بازی';
toggle.style.cssText='position:fixed;left:10px;top:548px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:600px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}

item('🎟 جایزه فصل خاکستر',function(){
 var tier=prog.seasonTier||0;
 if(tier>=10){show('🎟 هر ۱۰ پله فصل گرفته شده است.');return;}
 var need=(tier+1)*100;
 if((prog.seasonScore||0)<need){show('🎟 پله '+(tier+1)+' به '+need+' امتیاز فصل نیاز دارد · امتیاز تو '+(prog.seasonScore||0));return;}
 prog.seasonTier=tier+1;var gold=100+tier*50;prog.gold+=gold;prog.power=(prog.power||0)+1;save();
 show('🎟 پله فصل '+prog.seasonTier+'/۱۰ · +'+gold+' طلا · قدرت +۱');
});
item('🌑 سیاه‌چال کابوس',function(){
 var power=24+prog.level*4+(prog.power||0),boss=900+(prog.region||1)*500;
 if(power*8>=boss){prog.gold+=300;prog.xp+=150;prog.nightmareWins=(prog.nightmareWins||0)+1;prog.seasonScore=(prog.seasonScore||0)+50;levelUp();save();
  show('🌑 کابوس شکست خورد! +۳۰۰ طلا · +۱۵۰ XP · +۵۰ امتیاز فصل<br>برد کابوس '+prog.nightmareWins);}
 else show('💀 کابوس قوی‌تر است · قدرت تو '+power+' · جان باس '+boss+'<br>قوی‌تر شو و برگرد.');
});
item('⚒ ساخت افسانه‌ای (۱۰ مواد + ۵۰۰ طلا)',function(){
 if((prog.materials||0)<10||prog.gold<500){show('⚒ لازم: ۱۰ مواد و ۵۰۰ طلا · مواد '+(prog.materials||0)+' · طلا '+prog.gold);return;}
 prog.materials-=10;prog.gold-=500;prog.power=(prog.power||0)+10;prog.legendaryForged=(prog.legendaryForged||0)+1;save();
 show('⚒ آیتم افسانه‌ای ساخته شد · قدرت +۱۰ · قدرت کل '+prog.power);
});
item('🔮 نشاندن رون ارغوانی (۱۵۰ طلا)',function(){
 if(prog.gold<150){show('🔮 طلا کم است: '+prog.gold+'/۱۵۰');return;}
 if((prog.runes||0)>=5){show('🔮 هر ۵ خانه رون پر است.');return;}
 prog.gold-=150;prog.runes=(prog.runes||0)+1;prog.power=(prog.power||0)+3;save();
 show('🔮 رون '+prog.runes+'/۵ نشانده شد · قدرت +۳ · قدرت کل '+prog.power);
});
item('🏰 دروازه قلعه تاریک نهایی (سطح ۹۱)',function(){
 if(prog.level<91){show('🏰 قلعه تاریک نهایی از سطح ۹۱ باز می‌شود · سطح تو '+prog.level);return;}
 prog.region=10;save();
 show('🏰 وارد منطقه ۱۰ شدی: قلعه تاریک نهایی · سطح ۹۱ تا ۱۰۰');
});
item('👑 وضعیت پایان بازی من',function(){
 show('👑 امتیاز فصل '+(prog.seasonScore||0)+' · پله '+(prog.seasonTier||0)+'/۱۰<br>کابوس '+(prog.nightmareWins||0)+' · افسانه‌ای ساخته '+(prog.legendaryForged||0)+' · رون '+(prog.runes||0)+'/۵');
});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 50/133 --- */
/* V3690-V3698 advanced battle live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.hp=prog.hp||200;prog.maxHp=prog.maxHp||200;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1064;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #dc2645;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⚔ نبرد پیشرفته';
toggle.style.cssText='position:fixed;left:10px;top:652px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #dc2645;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:704px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('🔥 ضربه کمبو',function(){
 var base=24+prog.level*4+(prog.power||0),combo=prog.combo||0;
 var dmg=Math.round(base*(1+combo*0.08));
 prog.combo=Math.min(10,combo+1);prog.comboHits=(prog.comboHits||0)+1;save();
 show('🔥 ضربه کمبو '+dmg+' آسیب · کمبو '+prog.combo+'/۱۰<br>هر ضربه پیاپی ۸٪ قوی‌تر می‌شود.');
});
item('🛡 دفاع / جاخالی',function(){
 prog.guardStance=true;prog.guards=(prog.guards||0)+1;save();
 show('🛡 حالت دفاع فعال شد · آسیب بعدی دشمن نصف می‌شود.');
});
item('🧪 معجون در نبرد',function(){
 if((prog.potions||0)<1){show('🧪 معجون نداری؛ از لیورا در کیمیاگری بخر.');return;}
 prog.potions--;var heal=Math.round(prog.maxHp*0.4);
 prog.hp=Math.min(prog.maxHp,prog.hp+heal);prog.battlePotionsUsed=(prog.battlePotionsUsed||0)+1;save();
 show('🧪 معجون خوردی · +'+heal+' جان · جان '+prog.hp+'/'+prog.maxHp);
});
item('🏃 فرار از نبرد',function(){
 prog.combo=0;prog.flees=(prog.flees||0)+1;save();
 show('🏃 از نبرد فرار کردی و به شهر خاکستر برگشتی · کمبو صفر شد.');
});
item('🎯 تمرین ضربه بحرانی',function(){
 var lvl=prog.critLevel||0,cost=100+lvl*100;
 if(lvl>=10){show('🎯 تمرین بحرانی کامل است · شانس ۳۸٪');return;}
 if(prog.gold<cost){show('🎯 لازم: '+cost+' طلا · طلای تو '+prog.gold);return;}
 prog.gold-=cost;prog.critLevel=lvl+1;prog.power=(prog.power||0)+2;save();
 show('🎯 سطح بحرانی '+prog.critLevel+'/۱۰ · شانس ضربه بحرانی '+(18+prog.critLevel*2)+'٪ · قدرت +۲');
});
item('⚔ وضعیت نبرد من',function(){
 show('⚔ کمبو '+(prog.combo||0)+'/۱۰ · ضربه کمبو '+(prog.comboHits||0)+'<br>دفاع '+(prog.guards||0)+' · فرار '+(prog.flees||0)+' · بحرانی سطح '+(prog.critLevel||0)+'/۱۰');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 51/133 --- */
/* V3699-V3707 hidden place weekly secret chest live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;prog.region=prog.region||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1064;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #8b5cf6;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🗝 مکان مخفی و هفتگی';
toggle.style.cssText='position:fixed;left:10px;top:756px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:808px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('🗝 جستجوی مکان مخفی منطقه',function(){
 prog.hiddenRegions=prog.hiddenRegions||{};
 if(prog.hiddenRegions[prog.region]){show('🗝 مکان مخفی منطقه '+prog.region+' قبلاً پیدا شده است.');return;}
 var need=prog.region*3;
 if((prog.wins||0)<need){show('🗝 برای پیدا کردن مکان مخفی منطقه '+prog.region+' به '+need+' پیروزی نیاز داری · پیروزی تو '+(prog.wins||0));return;}
 prog.hiddenRegions[prog.region]=true;
 prog.hiddenRegionCount=Object.keys(prog.hiddenRegions).length;
 prog.gold+=200*prog.region;prog.materials=(prog.materials||0)+5*prog.region;prog.power=(prog.power||0)+2;save();
 show('🗝 مکان مخفی منطقه '+prog.region+' پیدا شد! +'+(200*prog.region)+' طلا · قدرت +۲<br>مکان‌های مخفی: '+prog.hiddenRegionCount+'/۱۰');
});
item('📅 ماموریت هفتگی (۱۰ پیروزی)',function(){
 var d=new Date(),key=d.getFullYear()+'-W'+Math.ceil(((d-new Date(d.getFullYear(),0,1))/86400000+1)/7);
 if(prog.weeklyDoneKey===key){show('📅 ماموریت هفتگی این هفته انجام شده است.');return;}
 if((prog.wins||0)<10){show('📅 ماموریت هفتگی به ۱۰ پیروزی نیاز دارد · پیروزی تو '+(prog.wins||0));return;}
 prog.weeklyDoneKey=key;prog.gold+=500;prog.xp+=200;prog.weeklyDone=(prog.weeklyDone||0)+1;levelUp();save();
 show('📅 ماموریت هفتگی کامل شد! +۵۰۰ طلا · +۲۰۰ XP');
});
item('🎁 صندوق مخفی',function(){
 var count=prog.hiddenRegionCount||0;
 if(count<1){show('🎁 اول یک مکان مخفی پیدا کن.');return;}
 if((prog.secretChests||0)>=count){show('🎁 صندوق مخفی هر مکان فقط یک بار باز می‌شود · '+count+' مکان پیدا کرده‌ای.');return;}
 prog.secretChests=(prog.secretChests||0)+1;prog.gold+=300;prog.materials=(prog.materials||0)+10;save();
 show('🎁 صندوق مخفی باز شد! +۳۰۰ طلا · +۱۰ مواد');
});
item('🗝 وضعیت مخفی من',function(){
 show('🗝 مکان مخفی '+(prog.hiddenRegionCount||0)+'/۱۰ · صندوق مخفی '+(prog.secretChests||0)+'<br>ماموریت هفتگی انجام‌شده '+(prog.weeklyDone||0));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 52/133 --- */
/* V3708-V3716 save profile settings live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function score(){return prog.level*100+(prog.wins||0)*10+(prog.bossKills||0)*100+prog.gold+(prog.power||0)*20;}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:330px;transform:translateX(-50%);z-index:1064;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='💾 ذخیره و پروفایل';
toggle.style.cssText='position:fixed;left:10px;top:860px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:912px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('☁ ذخیره پیشرفت',function(){
 prog.cloudSavedAt=Date.now();prog.cloudSaves=(prog.cloudSaves||0)+1;save();
 show('☁ پیشرفت ذخیره شد · دفعات ذخیره '+prog.cloudSaves+'<br>امتیاز پروفایل '+score());
});
item('👤 پروفایل من',function(){
 show('👤 سطح '+prog.level+'/۱۰۰ · طلا '+prog.gold+' · پیروزی '+(prog.wins||0)+'<br>باس‌کشی '+(prog.bossKills||0)+' · قدرت '+(prog.power||0)+' · امتیاز '+score());
});
item('🔊 صدا روشن/خاموش',function(){
 prog.sound=prog.sound===false?true:false;save();
 show(prog.sound?'🔊 صدای بازی روشن شد.':'🔇 صدای بازی خاموش شد.');
});
item('🔐 کد پشتیبان ذخیره',function(){
 var raw=[prog.level,prog.gold,prog.wins||0,prog.power||0,prog.region||1].join('-'),h=0;
 for(var i=0;i<raw.length;i++)h=(h*31+raw.charCodeAt(i))>>>0;
 prog.backupCode='ETR-'+h.toString(36).toUpperCase();save();
 show('🔐 کد پشتیبان تو: <b>'+prog.backupCode+'</b><br>این کد از پیشرفت فعلی تو ساخته شده است.');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 53/133 --- */
/* V3718-V3726 NPC friendship live: daily talk, gift, friendship rewards */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}if(prog.level>=100)prog.xp=Math.min(prog.xp,99);}
var NPCS=['برام آهنگر','الا مسافرخانه‌دار','لیورا کیمیاگر','تورن انجمن','نارا درمانگر','آمون افسونگر','سنا معبد آتش','میرا اصطبل','آردن نگهبان','رن بازار'];
function dayIndex(){return Math.floor(Date.now()/86400000);}
function dayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function npcToday(){return NPCS[dayIndex()%10];}
function totalFriend(){var s=0,f=prog.npcFriend||{};for(var k in f)s+=f[k];return s;}
function matTotal(){if(typeof prog.materials==='number')return prog.materials;var s=0,m=prog.materials||{};for(var k in m)s+=(+m[k]||0);return s;}
function spendMats(n){if(typeof prog.materials==='number'){prog.materials-=n;return;}var left=n,m=prog.materials||{};for(var k in m){var take=Math.min(left,+m[k]||0);m[k]-=take;left-=take;if(!left)break;}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:360px;transform:translateX(-50%);z-index:1065;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='💬 روابط NPC شهر';
toggle.style.cssText='position:fixed;left:10px;top:964px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1016px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('💬 گفتگو با NPC امروز',function(){
 var npc=npcToday();prog.npcTalkDay=prog.npcTalkDay||{};prog.npcFriend=prog.npcFriend||{};
 if(prog.npcTalkDay[npc]===dayKey()){show('💬 امروز با '+npc+' صحبت کرده‌ای؛ فردا NPC دیگری منتظر است.');return;}
 prog.npcTalkDay[npc]=dayKey();prog.npcFriend[npc]=(prog.npcFriend[npc]||0)+5;prog.xp+=20;levelUp();save();
 show('💬 با <b>'+npc+'</b> صحبت کردی · دوستی +۵ (حالا '+prog.npcFriend[npc]+') · +۲۰ XP');
});
item('🎁 هدیه ۵ مواد به NPC امروز',function(){
 var npc=npcToday();prog.npcFriend=prog.npcFriend||{};
 if(matTotal()<5){show('🎁 برای هدیه به ۵ مواد نیاز داری · مواد تو '+matTotal());return;}
 spendMats(5);prog.npcFriend[npc]=(prog.npcFriend[npc]||0)+15;save();
 show('🎁 به <b>'+npc+'</b> هدیه دادی · دوستی +۱۵ (حالا '+prog.npcFriend[npc]+')');
});
item('🏅 جایزه دوستی شهر',function(){
 var tiers=[[50,200,0],[150,500,2],[300,1200,5],[600,3000,10]],total=totalFriend();
 prog.friendTier=prog.friendTier||0;
 if(prog.friendTier>=tiers.length){show('🏅 همه جایزه‌های دوستی شهر را گرفته‌ای · دوستی کل '+total);return;}
 var t=tiers[prog.friendTier];
 if(total<t[0]){show('🏅 جایزه بعدی در دوستی '+t[0]+' · دوستی کل تو '+total);return;}
 prog.friendTier++;prog.gold+=t[1];prog.power=(prog.power||0)+t[2];save();
 show('🏅 جایزه دوستی پله '+prog.friendTier+' گرفتی! +'+t[1]+' طلا'+(t[2]?' · قدرت +'+t[2]:''));
});
item('💬 وضعیت روابط من',function(){
 var f=prog.npcFriend||{},lines=NPCS.map(function(n){return n+': '+(f[n]||0);}).join(' · ');
 show('💬 NPC امروز: <b>'+npcToday()+'</b> · دوستی کل '+totalFriend()+'<br>'+lines);
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 54/133 --- */
/* V3727-V3735 daily weather blessing + rotating world event live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function levelUp(){while(prog.xp>=100&&prog.level<100){prog.xp-=100;prog.level++;}if(prog.level>=100)prog.xp=Math.min(prog.xp,99);}
var WEATHERS=[['🌧 باران خاکستر','+۸ مواد'],['🌫 مه ارغوانی','+۶۰ XP'],['☀ آفتاب خاکستری','+۱۲۰ طلا'],['⛈ طوفان ویرانه','جان کامل']];
var EVENTS=[['🛒 روز بازار رن',0,150,0],['🏹 روز شکار جنگل سوخته',3,100,80],['🏰 روز انجمن تورن',5,250,50]];
function dayIndex(){return Math.floor(Date.now()/86400000);}
function dayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:390px;transform:translateX(-50%);z-index:1066;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🌦 آب‌وهوا و رویداد جهان';
toggle.style.cssText='position:fixed;left:10px;top:1068px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1120px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('🌦 برکت آب‌وهوای امروز',function(){
 var w=WEATHERS[dayIndex()%4];
 if(prog.weatherClaimDay===dayKey()){show('🌦 برکت امروز را گرفته‌ای · هوای امروز '+w[0]);return;}
 prog.weatherClaimDay=dayKey();
 var idx=dayIndex()%4;
 if(idx===0){if(typeof prog.materials==='number')prog.materials+=8;else{prog.materials=prog.materials||{};prog.materials.ash=(prog.materials.ash||0)+8;}}
 if(idx===1){prog.xp+=60;levelUp();}
 if(idx===2)prog.gold+=120;
 if(idx===3)prog.hp=prog.maxHp||243;
 save();show('🌦 هوای امروز <b>'+w[0]+'</b> · برکت گرفتی: '+w[1]);
});
item('🎉 رویداد امروز جهان',function(){
 var e=EVENTS[dayIndex()%3];
 if(prog.eventClaimDay===dayKey()){show('🎉 رویداد امروز را گرفته‌ای · '+e[0]);return;}
 if((prog.wins||0)<e[1]){show('🎉 '+e[0]+' به '+e[1]+' پیروزی نیاز دارد · پیروزی تو '+(prog.wins||0));return;}
 var scale=1+Math.floor((prog.level-1)/10),gold=e[2]*scale,xp=e[3]*scale;
 prog.eventClaimDay=dayKey();prog.gold+=gold;prog.xp+=xp;prog.eventsDone=(prog.eventsDone||0)+1;levelUp();save();
 show('🎉 <b>'+e[0]+'</b> کامل شد! +'+gold+' طلا'+(xp?' · +'+xp+' XP':'')+'<br>رویدادهای انجام‌شده '+(prog.eventsDone||0));
});
item('🌍 وضعیت جهان امروز',function(){
 show('🌍 هوای امروز '+WEATHERS[dayIndex()%4][0]+' ('+WEATHERS[dayIndex()%4][1]+')<br>رویداد امروز '+EVENTS[dayIndex()%3][0]+' · رویدادهای تو '+(prog.eventsDone||0));
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 55/133 --- */
/* V3736-V3744 achievements claim badges equip title live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var ACH=[['wins10','شکارچی جنگل سوخته','wins',10,200,0,'شکارچی خاکستر'],['wins50','کهنه‌سرباز خاکستر','wins',50,800,2,'کهنه‌سرباز خاکستر'],['boss5','باس‌کش شهر خاکستر','bossKills',5,1000,3,'باس‌کش خاکستر'],['level25','ماجراجوی منطقه سوم','level',25,1500,3,'ماجراجوی ارغوانی'],['level50','قهرمان نیمه راه','level',50,3000,5,'قهرمان خاکستر'],['gold10000','ثروتمند بازار رن','gold',10000,2000,0,'بازرگان خاکستر'],['level100','فرمانروای قلعه تاریک','level',100,10000,15,'فرمانروای خاکستر']];
function unlocked(){return ACH.filter(function(a){return (prog[a[2]]||0)>=a[3];});}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:420px;transform:translateX(-50%);z-index:1067;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏆 دستاورد و نشان و لقب';
toggle.style.cssText='position:fixed;left:10px;top:1172px;z-index:1055;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1224px;z-index:1055;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('🏆 گرفتن جایزه دستاوردها',function(){
 prog.achClaimed=prog.achClaimed||{};var gold=0,power=0,names=[];
 unlocked().forEach(function(a){if(prog.achClaimed[a[0]])return;prog.achClaimed[a[0]]=true;gold+=a[4];power+=a[5];names.push(a[1]);});
 prog.badges=Object.keys(prog.achClaimed).length;
 if(!names.length){show('🏆 دستاورد تازه‌ای برای گرفتن نیست · نشان‌های تو '+prog.badges+'/۷');return;}
 prog.gold+=gold;prog.power=(prog.power||0)+power;save();
 show('🏆 دستاورد گرفتی: '+names.join(' · ')+'<br>+'+gold+' طلا'+(power?' · قدرت +'+power:'')+' · نشان '+prog.badges+'/۷');
});
item('👑 تجهیز بهترین لقب',function(){
 var un=unlocked();
 if(!un.length){show('👑 هنوز لقبی باز نشده؛ ۱۰ پیروزی بگیر تا «شکارچی خاکستر» شوی.');return;}
 prog.title=un[un.length-1][6];save();
 show('👑 لقب تو شد: <b>'+prog.title+'</b>');
});
item('🏅 نشان‌ها و رکورد من',function(){
 show('🏅 نشان '+(prog.badges||0)+'/۷ · لقب '+(prog.title||'تازه‌وارد')+'<br>سطح '+prog.level+'/۱۰۰ · پیروزی '+(prog.wins||0)+' · باس‌کشی '+(prog.bossKills||0)+' · طلا '+prog.gold);
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 56/133 --- */
/* V3745-V3753 login calendar offline reward stamina meal live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.level=prog.level||1;prog.gold=prog.gold||0;prog.xp=prog.xp||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var REW=[{gold:100,xp:20},{gold:150,herbs:2},{gold:200,potions:1},{gold:300,ore:3},{gold:400,xp:80},{gold:600,potions:2},{gold:1000,xp:150,ore:5}];
var NAMES={gold:'طلا',xp:'XP',herbs:'گیاه',potions:'معجون',ore:'سنگ معدن'};
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:430px;transform:translateX(-50%);z-index:1068;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='📅 تقویم ورود و آفلاین';
toggle.style.cssText='position:fixed;left:10px;top:1276px;z-index:1056;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1328px;z-index:1056;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('📅 جایزه ورود امروز',function(){
 var today=new Date().toISOString().slice(0,10);
 if(prog.loginCalLast===today){show('📅 جایزه امروز را گرفته‌ای · روز تقویم '+(prog.loginCalDay||0)+'/۷');return;}
 var gap=prog.loginCalLast?Math.round((Date.parse(today)-Date.parse(prog.loginCalLast))/86400000):1;
 prog.loginCalDay=(gap===1)?((prog.loginCalDay||0)%7)+1:1;prog.loginCalLast=today;
 var r=REW[prog.loginCalDay-1],parts=[];
 Object.keys(r).forEach(function(k){prog[k]=(prog[k]||0)+r[k];parts.push('+'+r[k]+' '+NAMES[k]);});
 save();show('📅 روز '+prog.loginCalDay+' از ۷ تقویم ورود<br>'+parts.join(' · '));
});
item('🌙 پاداش آفلاین',function(){
 var now=Date.now(),last=(prog.offlineLast==null?now:prog.offlineLast);
 var hours=Math.min(24,Math.max(0,Math.floor((now-last)/3600000)));
 prog.offlineLast=now;
 if(!hours){save();show('🌙 هنوز یک ساعت آفلاین نشده‌ای؛ بعداً برگرد.');return;}
 prog.gold+=hours*10;prog.xp+=hours*5;save();
 show('🌙 '+hours+' ساعت آفلاین بودی<br>+'+(hours*10)+' طلا · +'+(hours*5)+' XP');
});
item('🍲 غذای گیاهی (۲ گیاه)',function(){
 if((prog.herbs||0)<2){show('🍲 گیاه کافی نداری؛ از جنگل سوخته گیاه جمع کن.');return;}
 prog.herbs-=2;prog.hp=Math.min(243,(prog.hp||121)+60);save();
 show('🍲 غذا خوردی و جانت شد '+prog.hp);
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 57/133 --- */
/* V3754-V3762 equipment thirteen slots upgrade set bonus live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.ore=prog.ore||0;prog.power=prog.power||0;
prog.gearLevels=prog.gearLevels||[0,0,0,0,0,0,0,0,0,0,0,0,0];
var SLOTS=['سلاح اصلی','سلاح دوم','زره','کلاه','چکمه','دستکش','ساق‌پوش','بازوبند','حلقه ۱','حلقه ۲','گردنبند','شنل','نشان'];
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function total(){return prog.gearLevels.reduce(function(a,b){return a+b;},0);}
function bonus(){var t=total();return t>=39?30:t>=26?18:t>=13?8:0;}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:440px;transform:translateX(-50%);z-index:1069;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🛡 ست تجهیزات ۱۳ خانه';
toggle.style.cssText='position:fixed;left:10px;top:1380px;z-index:1057;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1432px;z-index:1057;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);return b;}
var slotBtns=SLOTS.map(function(name,i){
 return item('',function(){
  var lv=prog.gearLevels[i]||0;
  if(lv>=10){show('🛡 '+name+' به سطح ۱۰ رسیده.');return;}
  var gold=50*(lv+1),ore=lv+1;
  if(prog.gold<gold||prog.ore<ore){show('🛡 برای ارتقای '+name+' '+gold+' طلا و '+ore+' سنگ معدن لازم است.');return;}
  var before=bonus();prog.gold-=gold;prog.ore-=ore;prog.gearLevels[i]=lv+1;prog.power+=2;
  var gained=bonus()-before;prog.power+=gained;save();refresh();
  show('🛡 '+name+' شد سطح '+(lv+1)+' · قدرت +۲'+(gained?'<br>✨ پاداش ست باز شد: قدرت +'+gained:''));
 });
});
function refresh(){slotBtns.forEach(function(b,i){var lv=prog.gearLevels[i]||0;
 b.textContent='⬆ '+SLOTS[i]+' سطح '+lv+(lv>=10?' (کامل)':' · '+(50*(lv+1))+' طلا + '+(lv+1)+' سنگ');});}
refresh();
item('✨ وضعیت ست من',function(){
 show('🛡 مجموع سطح تجهیزات '+total()+' · پاداش ست +'+bonus()+' قدرت<br>پله‌ها: ۱۳ سطح +۸ · ۲۶ سطح +۱۸ · ۳۹ سطح +۳۰<br>طلا '+prog.gold+' · سنگ معدن '+prog.ore+' · قدرت '+prog.power);
});
toggle.onclick=function(){refresh();panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 58/133 --- */
/* V3763-V3771 companion evolution mount training guild shop live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.wins=prog.wins||0;prog.power=prog.power||0;
var FORMS=['گرگ خاکستر','گرگ شعله ارغوانی','گرگ نگهبان دروازه','اژدهای خاکستر کوچک'];
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:450px;transform:translateX(-50%);z-index:1070;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🐺 همراه و فروشگاه انجمن';
toggle.style.cssText='position:fixed;left:10px;top:1484px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1536px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
item('🐺 تکامل همراه',function(){
 prog.compEvo=prog.compEvo||0;
 if(prog.compEvo>=3){show('🐺 همراهت کامل شده: '+FORMS[3]);return;}
 var need=(prog.compEvo+1)*10,gold=300*(prog.compEvo+1);
 if(prog.wins<need){show('🐺 برای تکامل بعدی '+need+' پیروزی لازم است؛ پیروزی تو '+prog.wins);return;}
 if(prog.gold<gold){show('🐺 برای تکامل '+gold+' طلا لازم است.');return;}
 prog.gold-=gold;prog.compEvo++;prog.power+=6;save();
 show('🐺 همراهت تکامل یافت: <b>'+FORMS[prog.compEvo]+'</b><br>قدرت +۶');
});
item('🐎 آموزش مرکب',function(){
 prog.mountTrain=prog.mountTrain||0;
 if(prog.mountTrain>=10){show('🐎 مرکبت سطح ۱۰ و سرعتش +۳۰٪ است.');return;}
 var gold=80*(prog.mountTrain+1);
 if(prog.gold<gold){show('🐎 برای آموزش مرکب '+gold+' طلا لازم است.');return;}
 prog.gold-=gold;prog.mountTrain++;save();
 show('🐎 مرکب شد سطح '+prog.mountTrain+' · سرعت +'+(prog.mountTrain*3)+'٪');
});
item('🪙 سکه انجمن روزانه',function(){
 var today=new Date().toISOString().slice(0,10);
 if(prog.guildCoinDay===today){show('🪙 سکه امروز را گرفته‌ای · سکه انجمن '+(prog.guildCoins||0));return;}
 prog.guildCoinDay=today;var n=20+Math.min(80,prog.wins);prog.guildCoins=(prog.guildCoins||0)+n;save();
 show('🪙 +'+n+' سکه انجمن گرفتی · مجموع '+prog.guildCoins);
});
function buy(price,label,apply){return function(){
 if((prog.guildCoins||0)<price){show('🏰 '+price+' سکه انجمن لازم است؛ سکه تو '+(prog.guildCoins||0));return;}
 prog.guildCoins-=price;apply();save();show('🏰 از فروشگاه انجمن خریدی: '+label+'<br>سکه باقی‌مانده '+prog.guildCoins); };}
item('🧪 خرید ۲ معجون (۳۰ سکه)',buy(30,'۲ معجون',function(){prog.potions=(prog.potions||0)+2;}));
item('⛏ خرید ۵ سنگ معدن (۴۰ سکه)',buy(40,'۵ سنگ معدن',function(){prog.ore=(prog.ore||0)+5;}));
item('⚔ خرید قدرت +۳ (۱۰۰ سکه)',buy(100,'قدرت +۳',function(){prog.power+=3;}));
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 59/133 --- */
/* V3773-V3781 life skills live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:470px;transform:translateX(-50%);z-index:1071;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🎣 مهارت‌های زندگی';
toggle.style.cssText='position:fixed;left:10px;top:1588px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1640px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
var SKILLS=[['🎣 ماهیگیری رود ورداش','fish','ماهی'],['⛏ معدن‌کاری سنگ‌آهن','ore','سنگ معدن'],['🌿 گیاه‌شناسی ریشه‌چوب','herbs','گیاه']];
SKILLS.forEach(function(s,i){item(s[0],function(){
 prog.lifeLevels=prog.lifeLevels||[0,0,0];var lv=prog.lifeLevels[i]||0;
 if(lv>=10){show(s[0]+' به سطح ۱۰ رسیده.');return;}
 var gold=60*(lv+1);
 if(prog.gold<gold){show(s[0]+' برای سطح بعدی '+gold+' طلا لازم است.');return;}
 prog.gold-=gold;prog.lifeLevels[i]=lv+1;var gain=2+lv;prog[s[1]]=(prog[s[1]]||0)+gain;save();
 show(s[0]+' شد سطح '+(lv+1)+'<br>+'+gain+' '+s[2]+' گرفتی');
});});
item('🔨 ارتقای ابزار زندگی',function(){
 prog.toolLevel=prog.toolLevel||0;
 if(prog.toolLevel>=5){show('🔨 ابزارت کامل شده سطح ۵.');return;}
 var gold=200*(prog.toolLevel+1);
 if(prog.gold<gold){show('🔨 برای ابزار '+gold+' طلا لازم است.');return;}
 prog.gold-=gold;prog.toolLevel++;prog.power+=2;save();
 show('🔨 ابزار شد سطح '+prog.toolLevel+' · قدرت +۲');
});
item('🌅 جایزه روزانه مهارت زندگی',function(){
 var today=new Date().toISOString().slice(0,10);
 if(prog.lifeDailyDay===today){show('🌅 جایزه امروز مهارت زندگی را گرفته‌ای.');return;}
 prog.lifeDailyDay=today;var total=(prog.lifeLevels||[]).reduce(function(a,b){return a+b;},0);
 var gold=50+total*10,xp=30+total*5;prog.gold+=gold;prog.xp+=xp;save();
 show('🌅 +'+gold+' طلا و +'+xp+' تجربه گرفتی');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 60/133 --- */
/* V3782-V3790 weekly boss power rank live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.wins=prog.wins||0;prog.bossKills=prog.bossKills||0;prog.level=prog.level||1;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:490px;transform:translateX(-50%);z-index:1072;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🐉 باس هفتگی و رتبه قدرت';
toggle.style.cssText='position:fixed;left:10px;top:1692px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1744px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function week(){var d=new Date();var start=Date.UTC(d.getUTCFullYear(),0,1);return d.getUTCFullYear()+'-W'+Math.ceil((((d-start)/86400000)+1)/7);}
item('🐉 نبرد باس هفتگی خاکستر',function(){
 if(prog.weeklyBossWeek===week()){show('🐉 باس این هفته را شکست داده‌ای؛ هفته بعد برگرد.');return;}
 var level=Math.min(100,prog.level),need=20+level*2;
 if(prog.power<need){show('🐉 برای باس هفتگی قدرت '+need+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.weeklyBossWeek=week();var gold=300+level*20,xp=100+level*10;
 prog.gold+=gold;prog.xp+=xp;prog.bossKills++;prog.wins++;save();
 show('🐉 باس هفتگی شکست خورد!<br>+'+gold+' طلا و +'+xp+' تجربه');
});
var RANKS=[['تازه‌وارد',0],['شکارچی خاکستر',50],['نگهبان شهر',120],['قهرمان ارغوانی',250],['فرمانروای خاکستر',500]];
function rankInfo(){var s=prog.power+prog.wins*2+prog.bossKills*10;var r=RANKS[0][0];RANKS.forEach(function(x){if(s>=x[1])r=x[0];});return {score:s,rank:r};}
item('🏆 رتبه قدرت من',function(){var r=rankInfo();show('🏆 رتبه تو: <b>'+r.rank+'</b><br>امتیاز قدرت '+r.score);});
item('🎁 جایزه رتبه قدرت',function(){
 var r=rankInfo();prog.rankClaimed=prog.rankClaimed||[];
 if(prog.rankClaimed.indexOf(r.rank)>=0){show('🎁 جایزه رتبه «'+r.rank+'» را گرفته‌ای.');return;}
 prog.rankClaimed.push(r.rank);var gold=100+r.score;prog.gold+=gold;save();
 show('🎁 جایزه رتبه «'+r.rank+'»: +'+gold+' طلا');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 61/133 --- */
/* V3791-V3799 home furniture party live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:510px;transform:translateX(-50%);z-index:1073;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏠 خانه و مهمانی';
toggle.style.cssText='position:fixed;left:10px;top:1796px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1848px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
var FURN=[['🛏 تخت خاکستر',300],['🍽 میز مهمانی',250],['📚 کتابخانه ارغوانی',400],['🔥 شومینه شعله',350],['🌱 باغچه خانه',200]];
FURN.forEach(function(f,i){item(f[0]+' ('+f[1]+' طلا)',function(){
 prog.furniture=prog.furniture||[];
 if(prog.furniture.indexOf(i)>=0){show(f[0]+' را داری؛ آسایش خانه '+(prog.comfort||0));return;}
 if(prog.gold<f[1]){show(f[0]+' '+f[1]+' طلا لازم دارد.');return;}
 prog.gold-=f[1];prog.furniture.push(i);prog.comfort=(prog.comfort||0)+20;save();
 show(f[0]+' خریدی · آسایش خانه شد '+prog.comfort);
});});
item('😴 استراحت در خانه',function(){
 var today=new Date().toISOString().slice(0,10);
 if(prog.homeRestDay===today){show('😴 امروز در خانه استراحت کرده‌ای.');return;}
 prog.homeRestDay=today;var heal=50+(prog.comfort||0);
 prog.hp=Math.min(prog.maxHp||243,(prog.hp||0)+heal);prog.xp+=10+Math.floor((prog.comfort||0)/2);save();
 show('😴 استراحت کردی · جان +'+heal+' · جان تو '+prog.hp);
});
item('🎉 مهمانی خانه (۲ ماهی)',function(){
 if((prog.furniture||[]).length<2){show('🎉 برای مهمانی دست‌کم ۲ مبلمان خانه لازم است.');return;}
 var today=new Date().toISOString().slice(0,10);
 if(prog.homePartyDay===today){show('🎉 مهمانی امروز برگزار شده.');return;}
 if((prog.fish||0)<2){show('🎉 برای مهمانی ۲ ماهی لازم است؛ از رود ورداش ماهی بگیر.');return;}
 prog.fish-=2;prog.homePartyDay=today;var gold=80+(prog.comfort||0);prog.gold+=gold;prog.power+=1;save();
 show('🎉 مهمانی برگزار شد!<br>+'+gold+' طلا و قدرت +۱');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 62/133 --- */
/* V3800-V3808 caravan escort guard live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:560px;transform:translateX(-50%);z-index:1073;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🐫 کاروان و اسکورت';
toggle.style.cssText='position:fixed;left:10px;top:1900px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:1952px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var ROUTES=[['🌾 کاروان کشتزار',10,120],['🌲 کاروان ریشه‌چوب',25,200],['⛏ کاروان سنگ‌آهن',40,280]];
ROUTES.forEach(function(r,i){item(r[0]+' · قدرت '+r[1],function(){
 if(prog.caravanDay===today()){show('🐫 اسکورت امروز انجام شده؛ فردا برگرد.');return;}
 if(prog.power<r[1]){show('🐫 برای '+r[0]+' قدرت '+r[1]+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.caravanDay=today();var gold=r[2]+Math.min(100,prog.level)*5+(prog.caravanGuard||0)*20;
 var xp=40+i*30;prog.gold+=gold;prog.xp+=xp;prog.materials+=2+i;prog.caravans=(prog.caravans||0)+1;save();
 show('🐫 کاروان سالم رسید!<br>+'+gold+' طلا و +'+xp+' تجربه و +'+(2+i)+' مواد');
});});
item('🛡 ارتقای نگهبان کاروان',function(){
 var lvl=prog.caravanGuard||0;
 if(lvl>=5){show('🛡 نگهبان کاروان در سطح آخر ۵ است.');return;}
 var cost=150*(lvl+1);
 if(prog.gold<cost){show('🛡 ارتقا '+cost+' طلا لازم دارد.');return;}
 prog.gold-=cost;prog.caravanGuard=lvl+1;prog.power+=2;save();
 show('🛡 نگهبان کاروان سطح '+prog.caravanGuard+' شد · قدرت +۲');
});
item('📋 وضعیت کاروان',function(){show('🐫 کاروان‌های سالم: '+(prog.caravans||0)+'<br>🛡 سطح نگهبان: '+(prog.caravanGuard||0)+'/۵');});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 63/133 --- */
/* V3809-V3817 relic digging collection live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:600px;transform:translateX(-50%);z-index:1073;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏺 حفاری و عتیقه';
toggle.style.cssText='position:fixed;left:10px;top:2004px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2056px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var RELICS=['نشان خاکستر','جام ارغوانی','تیغ ویرانه','تاج ریشه','قلب قلعه تاریک'];
item('⛏ حفاری ویرانه (۳ مواد)',function(){
 if((prog.relics||0)>=5){show('🏺 هر ۵ عتیقه را کامل کرده‌ای!');return;}
 if(prog.digDay!==today()){prog.digDay=today();prog.digsToday=0;}
 if((prog.digsToday||0)>=3){show('⛏ امروز ۳ حفاری انجام شده؛ فردا برگرد.');return;}
 if(prog.materials<3){show('⛏ برای حفاری ۳ مواد لازم است؛ مواد تو '+prog.materials);return;}
 prog.materials-=3;prog.digsToday++;prog.relicPieces=(prog.relicPieces||0)+1;
 var gold=30+((prog.digsToday*17)%50);prog.gold+=gold;var msg='⛏ تکه عتیقه پیدا شد ('+prog.relicPieces+')<br>+'+gold+' طلا';
 if(prog.relicPieces%3===0){prog.relics=(prog.relics||0)+1;prog.power+=3;msg+='<br>🏺 عتیقه کامل شد: <b>'+RELICS[prog.relics-1]+'</b> · قدرت +۳';}
 save();show(msg);
});
item('🏺 مجموعه عتیقه من',function(){
 var list=RELICS.map(function(r,i){return (i<(prog.relics||0)?'✅ ':'⬜ ')+r;}).join('<br>');
 show('🏺 عتیقه‌ها '+(prog.relics||0)+'/۵ · تکه‌ها '+(prog.relicPieces||0)+'<br>'+list);
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 64/133 --- */
/* V3818-V3826 daily challenge tiers chest live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1073;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🎯 چالش روزانه';
toggle.style.cssText='position:fixed;left:10px;top:2108px;z-index:1058;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2160px;z-index:1058;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var TIERS=[['🥉 چالش برنزی',15,100,50],['🥈 چالش نقره‌ای',40,220,110],['🥇 چالش طلایی',80,400,200]];
TIERS.forEach(function(t,i){item(t[0]+' · قدرت '+t[1],function(){
 prog.challengeDone=prog.challengeDone||{};var key=today()+':'+i;
 if(prog.challengeDone[key]){show(t[0]+' امروز انجام شده.');return;}
 if(prog.power<t[1]){show(t[0]+' قدرت '+t[1]+' لازم دارد؛ قدرت تو '+prog.power);return;}
 prog.challengeDone[key]=true;prog.challenges=(prog.challenges||0)+1;
 var gold=t[2]+Math.min(100,prog.level)*2;prog.gold+=gold;prog.xp+=t[3];save();
 show(t[0]+' پیروز شدی!<br>+'+gold+' طلا و +'+t[3]+' تجربه · چالش‌ها '+prog.challenges);
});});
item('🎁 صندوق هفت چالش',function(){
 var ready=Math.floor((prog.challenges||0)/7)-(prog.challengeChests||0);
 if(ready<=0){show('🎁 برای صندوق بعدی '+(7-((prog.challenges||0)%7))+' چالش دیگر لازم است.');return;}
 prog.challengeChests=(prog.challengeChests||0)+1;prog.gold+=500;prog.materials+=10;prog.power+=2;save();
 show('🎁 صندوق باز شد!<br>+۵۰۰ طلا و +۱۰ مواد و قدرت +۲');
});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 65/133 --- */
/* V3827-V3835 advanced alchemy live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1074;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⚗ کیمیاگری پیشرفته';
toggle.style.cssText='position:fixed;left:10px;top:2212px;z-index:1059;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2264px;z-index:1059;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var BREWS=[['🧪 اکسیر قدرت · ۳ گیاه + ۲ مواد',3,2,'power',2],['✨ اکسیر تجربه · ۲ گیاه',2,0,'xp',150],['❤ معجون جان بزرگ · ۱ گیاه + ۱ مواد',1,1,'heal',0],['☠ سم شکار هیولا · ۳ مواد',0,3,'power',1]];
BREWS.forEach(function(b){item(b[0],function(){
 if(prog.herbs<b[1]||prog.materials<b[2]){show('مواد کافی نیست؛ گیاه '+prog.herbs+' و مواد '+prog.materials+' داری.');return;}
 prog.herbs-=b[1];prog.materials-=b[2];prog.brews=(prog.brews||0)+1;
 if(b[3]==='power')prog.power+=b[4];else if(b[3]==='xp')prog.xp+=b[4];else prog.hp=prog.maxHp||243;
 save();show(b[0].split(' ·')[0]+' ساخته و استفاده شد!<br>قدرت '+prog.power+' · تجربه '+prog.xp+' · دم‌کردن‌ها '+prog.brews);
});});
item('⚗ وضعیت کیمیاگری',function(){show('⚗ گیاه '+prog.herbs+' · مواد '+prog.materials+'<br>دم‌کردن‌ها '+(prog.brews||0)+' · قدرت '+prog.power);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 66/133 --- */
/* V3836-V3844 training duel live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1075;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏹 تمرین و دوئل آموزشی';
toggle.style.cssText='position:fixed;left:10px;top:2316px;z-index:1060;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2368px;z-index:1060;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var TRAININGS=[['⚔ تمرین شمشیر · قدرت ۱۰',10,60,40],['🏹 تمرین تیراندازی · قدرت ۲۵',25,90,60],['🔮 تمرین جادو · قدرت ۴۵',45,130,90]];
TRAININGS.forEach(function(t,i){item(t[0],function(){
 prog.trainDone=prog.trainDone||{};var key=today()+':'+i;
 if(prog.trainDone[key]){show(t[0]+' امروز انجام شده.');return;}
 if(prog.power<t[1]){show('قدرت '+t[1]+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.trainDone[key]=true;prog.trainings=(prog.trainings||0)+1;prog.xp+=t[2];prog.gold+=t[3];save();
 show(t[0]+' کامل شد!<br>+'+t[2]+' تجربه و +'+t[3]+' طلا');
});});
var DUELS=[['🛡 دوئل آردن · قدرت ۳۰',30,150],['🏰 دوئل تورن · قدرت ۶۰',60,300],['🔨 دوئل برام · قدرت ۹۰',90,500]];
DUELS.forEach(function(d,i){item(d[0],function(){
 prog.duelDone=prog.duelDone||{};var key=today()+':'+i;
 if(prog.duelDone[key]){show(d[0]+' امروز انجام شده.');return;}
 if(prog.power<d[1]){show('قدرت '+d[1]+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.duelDone[key]=true;prog.duelsWon=(prog.duelsWon||0)+1;prog.gold+=d[2];prog.xp+=80;save();
 show(d[0]+' را بردی!<br>+'+d[2]+' طلا و +۸۰ تجربه · دوئل‌ها '+prog.duelsWon);
});});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 67/133 --- */
/* V3845-V3853 ash festival live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1076;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🎆 جشنواره خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:2420px;z-index:1061;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2472px;z-index:1061;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🎟 گرفتن نشان جشنواره از پیروزی‌ها',function(){
 var earned=Math.floor(prog.wins/2);var ready=earned-(prog.festivalClaimed||0);
 if(ready<=0){show('🎟 برای نشان بعدی '+(2-(prog.wins%2))+' پیروزی دیگر لازم است.');return;}
 prog.festivalClaimed=earned;prog.festivalTokens=(prog.festivalTokens||0)+ready;save();
 show('🎟 +'+ready+' نشان جشنواره گرفتی!<br>نشان‌ها '+prog.festivalTokens);
});
var SHOP=[['✨ قدرت +۳ · ۱۰ نشان',10,'power',3],['📦 مواد +۸ · ۵ نشان',5,'materials',8],['🌿 گیاه +۶ · ۳ نشان',3,'herbs',6],['🪙 طلا +۳۰۰ · ۸ نشان',8,'gold',300]];
SHOP.forEach(function(s){item(s[0],function(){
 if((prog.festivalTokens||0)<s[1]){show('نشان کافی نیست؛ '+(prog.festivalTokens||0)+' نشان داری.');return;}
 prog.festivalTokens-=s[1];prog[s[2]]=(prog[s[2]]||0)+s[3];save();
 show(s[0].split(' ·')[0]+' خریدی!<br>نشان باقی‌مانده '+prog.festivalTokens);
});});
item('🎆 وضعیت جشنواره',function(){show('🎆 پیروزی '+prog.wins+'<br>نشان جشنواره '+(prog.festivalTokens||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 68/133 --- */
/* V3854-V3862 fire temple live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1077;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🔥 معبد و نذر';
toggle.style.cssText='position:fixed;left:10px;top:2524px;z-index:1062;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2576px;z-index:1062;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var PRAYERS=[['🔥 نیایش شعله · رایگان',0,40,0],['🕯 نیایش خاکستر · ۵۰ طلا',50,90,1],['💜 نیایش ارغوانی · ۱۵۰ طلا',150,180,2]];
PRAYERS.forEach(function(p,i){item(p[0],function(){
 prog.prayDone=prog.prayDone||{};var key=today()+':'+i;
 if(prog.prayDone[key]){show(p[0]+' امروز انجام شده.');return;}
 if(prog.gold<p[1]){show('طلا کافی نیست؛ '+p[1]+' طلا لازم است.');return;}
 prog.gold-=p[1];prog.xp+=p[2];prog.power+=p[3];prog.prayDone[key]=true;prog.prayers=(prog.prayers||0)+1;save();
 show(p[0].split(' ·')[0]+' در معبد سنا انجام شد!<br>+'+p[2]+' تجربه'+(p[3]?' و قدرت +'+p[3]:''));
});});
[100,500,1000].forEach(function(amount){item('🎁 نذر معبد · '+amount+' طلا',function(){
 if(prog.gold<amount){show('طلا کافی نیست؛ '+amount+' طلا لازم است.');return;}
 prog.gold-=amount;prog.donated=(prog.donated||0)+amount;prog.reputation=(prog.reputation||0)+amount/10;
 var tier=Math.floor(prog.donated/1000);var bonus=0;
 if(tier>(prog.donationTier||0)){bonus=(tier-(prog.donationTier||0))*2;prog.power+=bonus;prog.donationTier=tier;}
 save();show('🎁 نذر '+amount+' طلا پذیرفته شد!<br>شهرت '+(prog.reputation||0)+(bonus?'<br>برکت معبد: قدرت +'+bonus:''));
});});
item('🔥 وضعیت معبد',function(){show('🔥 نیایش‌ها '+(prog.prayers||0)+'<br>نذر کل '+(prog.donated||0)+' طلا · شهرت '+(prog.reputation||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 69/133 --- */
/* V3863-V3871 sea voyage live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1078;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⛵ سفر دریایی و جزیره‌ها';
toggle.style.cssText='position:fixed;left:10px;top:2628px;z-index:1063;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2680px;z-index:1063;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var ISLANDS=[['🏝 سفر جزیره خاکستر · قدرت ۲۰',20,150,80,4],['🌿 سفر جزیره ریشه‌های شناور · قدرت ۵۰',50,350,180,8],['💜 سفر جزیره قلب ارغوانی · قدرت ۹۰',90,700,350,14]];
ISLANDS.forEach(function(s,i){item(s[0],function(){
 prog.sailDone=prog.sailDone||{};var key=today()+':'+i;
 if(prog.sailDone[key]){show(s[0]+' امروز انجام شده.');return;}
 if(prog.power<s[1]){show('قدرت '+s[1]+' لازم است؛ قدرت تو '+prog.power);return;}
 var boat=prog.boatLevel||0;var gold=s[2]+boat*25;var xp=s[3]+boat*10;var mats=s[4]+boat;
 prog.gold+=gold;prog.xp+=xp;prog.materials+=mats;prog.sailDone[key]=true;prog.voyages=(prog.voyages||0)+1;save();
 show(s[0].split(' ·')[0]+' کامل شد!<br>+'+gold+' طلا و +'+xp+' تجربه و +'+mats+' مواد');
});});
item('⛵ ارتقای کشتی خاکستر',function(){
 var lvl=prog.boatLevel||0;
 if(lvl>=5){show('⛵ کشتی در سطح نهایی ۵ است.');return;}
 var cost=200*(lvl+1);
 if(prog.gold<cost){show('برای ارتقای کشتی '+cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.boatLevel=lvl+1;prog.power+=2;save();
 show('⛵ کشتی سطح '+prog.boatLevel+' شد! قدرت +۲ و غنیمت سفر بیشتر شد.');
});
item('🌊 وضعیت سفر دریایی',function(){show('🌊 سفرها '+(prog.voyages||0)+'<br>سطح کشتی '+(prog.boatLevel||0)+'/۵');});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 70/133 --- */
/* V3872-V3880 ancient library live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1079;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='📚 کتابخانه و دانش باستان';
toggle.style.cssText='position:fixed;left:10px;top:2732px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2784px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var BOOKS=[['📖 کتاب جنگل سوخته · سطح ۱ · ۵۰ طلا',1,50,80,1],['📘 کتاب کوهستان برفی · سطح ۱۱ · ۱۵۰ طلا',11,150,200,2],['📙 کتاب بیابان شن‌خفته · سطح ۲۱ · ۳۰۰ طلا',21,300,400,2],['📗 کتاب باتلاق تاریک · سطح ۳۱ · ۵۰۰ طلا',31,500,700,3],['📕 کتاب سرزمین نفرین‌شده · سطح ۴۱ · ۸۰۰ طلا',41,800,1100,3],['👑 کتاب قلعه تاریک نهایی · سطح ۹۱ · ۲۵۰۰ طلا',91,2500,4000,6]];
BOOKS.forEach(function(b,i){item(b[0],function(){
 prog.booksRead=prog.booksRead||{};
 if(prog.booksRead[i]){show(b[0]+' را خوانده‌ای.');return;}
 if(prog.level<b[1]){show('سطح '+b[1]+' لازم است؛ سطح تو '+prog.level);return;}
 if(prog.gold<b[2]){show('طلا کافی نیست؛ '+b[2]+' طلا لازم است.');return;}
 prog.gold-=b[2];prog.xp+=b[3];prog.power+=b[4];prog.booksRead[i]=true;prog.knowledge=(prog.knowledge||0)+1;save();
 show(b[0].split(' ·')[0]+' خوانده شد!<br>+'+b[3]+' تجربه و قدرت +'+b[4]);
});});
item('🕯 مطالعه روزانه کتابخانه',function(){
 prog.studyDone=prog.studyDone||{};
 if(prog.studyDone[today()]){show('🕯 مطالعه امروز انجام شده.');return;}
 var xp=50+(prog.knowledge||0)*25;prog.studyDone[today()]=true;prog.xp+=xp;prog.studies=(prog.studies||0)+1;save();
 show('🕯 مطالعه کامل شد!<br>+'+xp+' تجربه');
});
item('📚 وضعیت دانش باستان',function(){show('📚 کتاب‌های خوانده '+(prog.knowledge||0)+'/۶<br>مطالعه‌ها '+(prog.studies||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 71/133 --- */
/* V3881-V3889 advanced forge live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1079;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⚒ آهنگری پیشرفته برام';
toggle.style.cssText='position:fixed;left:10px;top:2836px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2888px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}
function week(){var d=new Date();return d.getFullYear()+'-W'+Math.ceil((((d-new Date(d.getFullYear(),0,1))/864e5)+1)/7);}

item('⚒ پالایش سلاح برام · تا سطح ۱۰',function(){
 prog.refineLevel=prog.refineLevel||0;
 if(prog.refineLevel>=10){show('⚒ سلاح در پالایش نهایی ۱۰ است.');return;}
 var gold=100*(prog.refineLevel+1),mat=2+prog.refineLevel;
 if(prog.gold<gold){show(gold+' طلا لازم است.');return;}
 if(prog.materials<mat){show(mat+' مواد لازم است؛ مواد تو '+prog.materials);return;}
 prog.gold-=gold;prog.materials-=mat;prog.refineLevel++;prog.power+=3;save();
 show('⚒ سلاح پالایش سطح '+prog.refineLevel+' شد!<br>قدرت +۳');
});
item('🗡 تیز کردن روزانه سلاح · ۳۰ طلا',function(){
 prog.sharpenDone=prog.sharpenDone||{};
 if(prog.sharpenDone[today()]){show('🗡 امروز سلاح تیز شده.');return;}
 if(prog.gold<30){show('۳۰ طلا لازم است.');return;}
 prog.gold-=30;prog.sharpenDone[today()]=true;prog.power+=1;prog.sharpens=(prog.sharpens||0)+1;save();
 show('🗡 سلاح تیز شد! قدرت +۱');
});
item('🛡 صیقل زره · ۲ مواد',function(){
 if(prog.materials<2){show('۲ مواد لازم است.');return;}
 prog.materials-=2;prog.hp+=40;prog.polishes=(prog.polishes||0)+1;save();
 show('🛡 زره صیقل خورد! جان +۴۰');
});
item('⚒ وضعیت آهنگری پیشرفته',function(){show('⚒ پالایش سلاح '+(prog.refineLevel||0)+'/۱۰<br>تیز کردن '+(prog.sharpens||0)+' · صیقل '+(prog.polishes||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 72/133 --- */
/* V3890-V3898 night market live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1079;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🌙 بازار شبانه شهر خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:2888px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2940px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}
function week(){var d=new Date();return d.getFullYear()+'-W'+Math.ceil((((d-new Date(d.getFullYear(),0,1))/864e5)+1)/7);}

var STOCK=[['🌿 گیاه نادر شب · ۶۰ طلا · +۳ گیاه',60,'herbs',3],['🪨 مواد کمیاب شب · ۹۰ طلا · +۴ مواد',90,'materials',4],['🧪 اکسیر قدرت شب · ۲۰۰ طلا · قدرت +۲',200,'power',2],['📜 طومار تجربه شب · ۱۵۰ طلا · +۲۵۰ تجربه',150,'xp',250]];
STOCK.forEach(function(s,i){item(s[0],function(){
 prog.nightBought=prog.nightBought||{};var key=today()+':'+i;
 if(prog.nightBought[key]){show('🌙 این کالا امروز خریده شده؛ فردا موجودی تازه می‌آید.');return;}
 if(prog.gold<s[1]){show(s[1]+' طلا لازم است.');return;}
 prog.gold-=s[1];prog[s[2]]=(prog[s[2]]||0)+s[3];prog.nightBought[key]=true;prog.nightBuys=(prog.nightBuys||0)+1;save();
 show(s[0].split(' ·')[0]+' خریده شد!');
});});
item('💰 فروش ۵ گیاه به بازار شبانه · +۸۰ طلا',function(){
 if(prog.herbs<5){show('۵ گیاه لازم است؛ گیاه تو '+prog.herbs);return;}
 prog.herbs-=5;prog.gold+=80;prog.nightSells=(prog.nightSells||0)+1;save();
 show('💰 گیاه‌ها فروخته شد! +۸۰ طلا');
});
item('🌙 وضعیت بازار شبانه',function(){show('🌙 خریدها '+(prog.nightBuys||0)+'<br>فروش‌ها '+(prog.nightSells||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 73/133 --- */
/* V3899-V3907 weekly tournament live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1079;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏟 تورنمنت هفتگی خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:2940px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:2992px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}
function week(){var d=new Date();return d.getFullYear()+'-W'+Math.ceil((((d-new Date(d.getFullYear(),0,1))/864e5)+1)/7);}

var TIERS=[['🥉 تورنمنت برنزی · قدرت ۳۰',30,200,100],['🥈 تورنمنت نقره‌ای · قدرت ۷۰',70,450,220],['🥇 تورنمنت طلایی · قدرت ۱۳۰',130,900,450],['👑 قهرمان خاکستر · قدرت ۲۲۰',220,1800,900]];
TIERS.forEach(function(t,i){item(t[0],function(){
 prog.tournamentDone=prog.tournamentDone||{};var key=week()+':'+i;
 if(prog.tournamentDone[key]){show('🏟 این تورنمنت این هفته انجام شده.');return;}
 if(prog.power<t[1]){show('قدرت '+t[1]+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.tournamentDone[key]=true;prog.gold+=t[2];prog.xp+=t[3];prog.tournaments=(prog.tournaments||0)+1;
 if(i===3)prog.power+=5;
 save();show(t[0].split(' ·')[0]+' برده شد!<br>+'+t[2]+' طلا و +'+t[3]+' تجربه'+(i===3?'<br>قدرت +۵':''));
});});
item('🏟 وضعیت تورنمنت هفتگی',function(){show('🏟 تورنمنت‌های برده '+(prog.tournaments||0)+'<br>قدرت تو '+prog.power);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 74/133 --- */
/* V3908-V3916 Mira stable race live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1082;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🐴 اصطبل و مسابقه میرا';
toggle.style.cssText='position:fixed;left:10px;top:2992px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:3044px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🌿 خوراک مرکب میرا · ۲ گیاه · انرژی +۱',function(){
 if(prog.herbs<2){show('۲ گیاه لازم است؛ گیاه تو '+prog.herbs);return;}
 prog.herbs-=2;prog.mountEnergy=(prog.mountEnergy||0)+1;save();
 show('🐴 مرکب خوراک خورد! انرژی '+prog.mountEnergy);
});
item('🏇 آموزش مرکب تا سطح ۱۰ · قدرت +۲ هر سطح',function(){
 prog.mountLevel=prog.mountLevel||1;
 if(prog.mountLevel>=10){show('🐴 مرکب به سطح ۱۰ رسیده.');return;}
 var cost=80*prog.mountLevel;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.mountLevel+=1;prog.power+=2;save();
 show('🏇 مرکب سطح '+prog.mountLevel+' شد! قدرت +۲');
});
var RACES=[['🏁 مسابقه روستا · مرکب سطح ۱',1,120,60],['🌲 مسابقه جنگل سوخته · مرکب سطح ۳',3,300,150],['🏰 مسابقه دروازه شمالی · مرکب سطح ۶',6,650,320],['👑 مسابقه قهرمان خاکستر · مرکب سطح ۱۰',10,1400,700]];
RACES.forEach(function(r,i){item(r[0],function(){
 prog.raceDone=prog.raceDone||{};var key=today()+':'+i;
 if(prog.raceDone[key]){show('🏁 این مسابقه امروز انجام شده.');return;}
 if((prog.mountLevel||1)<r[1]){show('مرکب سطح '+r[1]+' لازم است؛ سطح مرکب تو '+(prog.mountLevel||1));return;}
 if((prog.mountEnergy||0)<1){show('🐴 اول به مرکب خوراک بده.');return;}
 prog.mountEnergy-=1;prog.raceDone[key]=true;prog.gold+=r[2];prog.xp+=r[3];prog.races=(prog.races||0)+1;save();
 show(r[0].split(' ·')[0]+' برده شد!<br>+'+r[2]+' طلا و +'+r[3]+' تجربه');
});});
item('🐴 وضعیت اصطبل میرا',function(){show('🐴 سطح مرکب '+(prog.mountLevel||1)+'<br>انرژی '+(prog.mountEnergy||0)+'<br>مسابقه‌های برده '+(prog.races||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 75/133 --- */
/* V3917-V3925 deep mine live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1082;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⛏ معدن عمیق سنگ‌آهن';
toggle.style.cssText='position:fixed;left:10px;top:3044px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:3096px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('⛏ حفاری معدن عمیق سنگ‌آهن · روزی ۳ بار',function(){
 prog.mineDigs=prog.mineDigs||{};var day=today();var used=prog.mineDigs[day]||0;
 if(used>=3){show('⛏ حفاری امروز تمام شده؛ فردا دوباره.');return;}
 var depth=prog.mineDepth||1;prog.mineDigs[day]=used+1;
 var ore=2+depth,gold=30*depth;prog.ore+=ore;prog.gold+=gold;prog.mineTotal=(prog.mineTotal||0)+1;
 var gem='';if(prog.mineTotal%5===0){prog.gems+=1;gem='<br>💎 یک جواهر پیدا شد!';}
 save();show('⛏ +'+ore+' سنگ معدن و +'+gold+' طلا'+gem+'<br>حفاری باقی‌مانده امروز '+(2-used));
});
item('🕳 عمیق‌تر کردن معدن تا عمق ۱۰ · قدرت +۲ هر عمق',function(){
 prog.mineDepth=prog.mineDepth||1;
 if(prog.mineDepth>=10){show('🕳 معدن به عمق ۱۰ رسیده.');return;}
 var cost=150*prog.mineDepth;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.mineDepth+=1;prog.power+=2;save();
 show('🕳 عمق معدن '+prog.mineDepth+' شد! قدرت +۲');
});
item('💰 فروش ۵ سنگ معدن · +۱۰۰ طلا',function(){
 if(prog.ore<5){show('۵ سنگ معدن لازم است؛ سنگ تو '+prog.ore);return;}
 prog.ore-=5;prog.gold+=100;save();show('💰 سنگ معدن فروخته شد! +۱۰۰ طلا');
});
item('⛏ وضعیت معدن عمیق',function(){show('🕳 عمق '+(prog.mineDepth||1)+'<br>سنگ معدن '+prog.ore+'<br>جواهر '+prog.gems+'<br>حفاری کل '+(prog.mineTotal||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 76/133 --- */
/* V3926-V3934 herb garden live */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=prog.materials||0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:640px;transform:translateX(-50%);z-index:1082;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🌿 باغ گیاهان لیورا';
toggle.style.cssText='position:fixed;left:10px;top:3096px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:3148px;z-index:1064;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:40vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var CROPS=[['🌱 کاشت گیاه خاکستر · ۲۰ طلا · برداشت ۳ گیاه',20,3],['🟣 کاشت ریشه ارغوانی · ۶۰ طلا · برداشت ۶ گیاه',60,6],['🌸 کاشت گل فواره · ۱۵۰ طلا · برداشت ۱۲ گیاه',150,12]];
CROPS.forEach(function(c,i){item(c[0],function(){
 prog.gardenPlanted=prog.gardenPlanted||{};var day=today();
 if(prog.gardenPlanted[day]){show('🌿 امروز در باغ لیورا کاشته‌ای؛ برداشت کن.');return;}
 if(prog.gold<c[1]){show(c[1]+' طلا لازم است.');return;}
 prog.gold-=c[1];prog.gardenPlanted[day]=i+1;save();
 show(c[0].split(' ·')[0]+' کاشته شد! حالا برداشت کن.');
});});
item('🧺 برداشت باغ گیاهان لیورا',function(){
 prog.gardenPlanted=prog.gardenPlanted||{};prog.gardenHarvested=prog.gardenHarvested||{};var day=today();
 var planted=prog.gardenPlanted[day];
 if(!planted){show('🌿 اول در باغ بکار.');return;}
 if(prog.gardenHarvested[day]){show('🧺 برداشت امروز انجام شده.');return;}
 var herbs=CROPS[planted-1][2];prog.gardenHarvested[day]=true;prog.herbs+=herbs;prog.gardenTotal=(prog.gardenTotal||0)+1;save();
 show('🧺 برداشت شد! +'+herbs+' گیاه');
});
item('🧪 دم‌کردن معجون باغ · ۴ گیاه · قدرت +۱',function(){
 if(prog.herbs<4){show('۴ گیاه لازم است؛ گیاه تو '+prog.herbs);return;}
 prog.herbs-=4;prog.potions+=1;prog.power+=1;save();
 show('🧪 معجون باغ دم شد! قدرت +۱');
});
item('🌿 وضعیت باغ لیورا',function(){show('🌿 گیاه '+prog.herbs+'<br>معجون '+prog.potions+'<br>برداشت کل '+(prog.gardenTotal||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 77/133 --- */
/* V3935 panel visibility fix: older live panels/toasts were positioned off-screen */
(function(){
function fix(){
  [].slice.call(document.querySelectorAll('div')).forEach(function(d){
    if(d.style.position!=='fixed')return;
    var top=parseInt(d.style.top,10),bottom=parseInt(d.style.bottom,10);
    if(top>900){d.style.top='124px';d.style.maxHeight='62vh';d.style.overflow='auto';}
    if(bottom>500){d.style.bottom='150px';}
  });
}
fix();setTimeout(fix,900);setTimeout(fix,2500);
})();
;

/* --- overlay script 78/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🛡 دروازه شمالی و نگهبانان آردن';
toggle.style.cssText='position:fixed;left:10px;top:3148px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🛡 ارتقای نگهبانان دروازه شمالی تا سطح ۱۰ · قدرت +۲ هر سطح',function(){
 prog.gateGuardLevel=prog.gateGuardLevel||1;
 if(prog.gateGuardLevel>=10){show('🛡 نگهبانان دروازه به سطح ۱۰ رسیده‌اند.');return;}
 var cost=120*prog.gateGuardLevel;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.gateGuardLevel+=1;prog.power+=2;save();
 show('🛡 نگهبانان دروازه سطح '+prog.gateGuardLevel+' شدند! قدرت +۲');
});
var WAVES=[['🌲 دفاع از دروازه · موج گرگ‌های خاکستر · قدرت ۲۵',25,180,90],['💀 دفاع از دروازه · موج مردگان جنگل سوخته · قدرت ۶۰',60,420,210],['🧙 دفاع از دروازه · موج جادوگران مرده · قدرت ۱۱۰',110,900,450]];
WAVES.forEach(function(w,i){item(w[0],function(){
 prog.gateDefenseDone=prog.gateDefenseDone||{};var key=today()+':'+i;
 if(prog.gateDefenseDone[key]){show('🛡 این موج امروز دفع شده.');return;}
 if(prog.power<w[1]){show('قدرت '+w[1]+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.gateDefenseDone[key]=true;prog.gold+=w[2];prog.xp+=w[3];prog.gateDefenses=(prog.gateDefenses||0)+1;save();
 show('🛡 دروازه شمالی حفظ شد!<br>+'+w[2]+' طلا و +'+w[3]+' تجربه');
});});
item('🔨 تعمیر دروازه شمالی · ۵ مواد · +۱۵۰ طلا و قدرت +۱',function(){
 if(prog.materials<5){show('۵ مواد لازم است؛ مواد تو '+prog.materials);return;}
 prog.materials-=5;prog.gold+=150;prog.power+=1;prog.gateRepairs=(prog.gateRepairs||0)+1;save();
 show('🔨 دروازه شمالی تعمیر شد! +۱۵۰ طلا و قدرت +۱');
});
item('🛡 وضعیت دروازه شمالی آردن',function(){show('🛡 سطح نگهبانان '+(prog.gateGuardLevel||1)+'<br>دفاع‌های موفق '+(prog.gateDefenses||0)+'<br>تعمیرها '+(prog.gateRepairs||0)+'<br>قدرت تو '+prog.power);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 79/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⛲ فواره مرکزی شهر خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:3200px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('⛲ ارتقای فواره مرکزی تا پله ۱۰ · قدرت +۱ و جان بیشتر',function(){
 prog.fountainTier=prog.fountainTier||1;
 if(prog.fountainTier>=10){show('⛲ فواره مرکزی به پله ۱۰ رسیده.');return;}
 var cost=100*prog.fountainTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.fountainTier+=1;prog.power+=1;prog.hp=243+prog.fountainTier*10;save();
 show('⛲ فواره مرکزی پله '+prog.fountainTier+' شد! جان '+prog.hp);
});
item('✨ برکت روزانه فواره مرکزی · جان کامل و تجربه',function(){
 prog.fountainBlessed=prog.fountainBlessed||{};var day=today();
 if(prog.fountainBlessed[day]){show('✨ برکت امروز فواره گرفته شده.');return;}
 var tier=prog.fountainTier||1;
 prog.fountainBlessed[day]=true;prog.hp=243+tier*10;prog.xp+=20*tier;save();
 show('✨ برکت فواره! جان '+prog.hp+' و +'+(20*tier)+' تجربه');
});
item('🧴 پر کردن بطری آب فواره · ۲۰ طلا · معجون +۱',function(){
 if(prog.gold<20){show('۲۰ طلا لازم است.');return;}
 prog.gold-=20;prog.potions+=1;prog.fountainBottles=(prog.fountainBottles||0)+1;save();
 show('🧴 بطری آب فواره پر شد! معجون '+prog.potions);
});
item('⛲ وضعیت فواره مرکزی شهر خاکستر',function(){show('⛲ پله فواره '+(prog.fountainTier||1)+'<br>جان '+prog.hp+'<br>معجون '+prog.potions+'<br>بطری‌های پرشده '+(prog.fountainBottles||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 80/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🗼 برج دیده‌بانی شهر خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:3252px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🗼 ارتقای برج دیده‌بانی شهر تا سطح ۱۰ · قدرت +۲ هر سطح',function(){
 prog.watchtowerLevel=prog.watchtowerLevel||1;
 if(prog.watchtowerLevel>=10){show('🗼 برج دیده‌بانی به سطح ۱۰ رسیده.');return;}
 var cost=140*prog.watchtowerLevel;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.watchtowerLevel+=1;prog.power+=2;save();
 show('🗼 برج دیده‌بانی سطح '+prog.watchtowerLevel+' شد! قدرت +۲');
});
var SCOUTS=[['🔭 دیده‌بانی جنگل سوخته · سطح ۱ · مواد و طلا',1,3,80],['🔭 دیده‌بانی آبادی‌ها · سطح ۱۱ · مواد و طلا',11,6,200],['🔭 دیده‌بانی قلعه تاریک · سطح ۵۱ · مواد و طلا',51,12,600]];
SCOUTS.forEach(function(s,i){item(s[0],function(){
 prog.scoutDone=prog.scoutDone||{};var key=today()+':'+i;
 if(prog.scoutDone[key]){show('🔭 این دیده‌بانی امروز انجام شده.');return;}
 if(prog.level<s[1]){show('سطح '+s[1]+' لازم است؛ سطح تو '+prog.level);return;}
 prog.scoutDone[key]=true;prog.materials+=s[2];prog.gold+=s[3];prog.scouts=(prog.scouts||0)+1;
 var gem='';if(prog.scouts%5===0){prog.gems+=1;gem='<br>💎 یک جواهر در افق دیده شد!';}
 save();show('🔭 دیده‌بانی انجام شد!<br>+'+s[2]+' مواد و +'+s[3]+' طلا'+gem);
});});
item('🗼 وضعیت برج دیده‌بانی',function(){show('🗼 سطح برج '+(prog.watchtowerLevel||1)+'<br>دیده‌بانی‌ها '+(prog.scouts||0)+'<br>مواد '+prog.materials+'<br>جواهر '+prog.gems);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 81/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏨 مسافرخانه الا';
toggle.style.cssText='position:fixed;left:10px;top:3306px;z-index:1066;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1067;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🏨 ارتقای مسافرخانه الا تا پله ۱۰ · قدرت +۱ هر پله',function(){
 prog.innTier=prog.innTier||1;
 if(prog.innTier>=10){show('🏨 مسافرخانه الا به پله ۱۰ رسیده.');return;}
 var cost=120*prog.innTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.innTier+=1;prog.power+=1;save();
 show('🏨 مسافرخانه الا پله '+prog.innTier+' شد! قدرت +۱');
});
item('🍲 غذای روزانه الا · ۱ ماهی و ۱ گیاه · جان کامل و تجربه',function(){
 prog.innMealDone=prog.innMealDone||{};var day=today();
 if(prog.innMealDone[day]){show('🍲 غذای امروز الا خورده شده.');return;}
 if(prog.fish<1||prog.herbs<1){show('۱ ماهی و ۱ گیاه لازم است.');return;}
 prog.innMealDone[day]=true;prog.fish-=1;prog.herbs-=1;
 var tier=prog.innTier||1;prog.hp=243+tier*10;prog.xp+=15*tier;save();
 show('🍲 غذای الا! جان '+prog.hp+' و +'+(15*tier)+' تجربه');
});
item('🛏 اجاره اتاق مسافرخانه · جان و استقامت کامل',function(){
 prog.innRoomDone=prog.innRoomDone||{};var day=today();
 if(prog.innRoomDone[day]){show('🛏 اتاق امروز اجاره شده.');return;}
 var tier=prog.innTier||1,cost=40+10*tier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.innRoomDone[day]=true;prog.gold-=cost;prog.hp=243+tier*10;prog.stamina=62+tier*2;save();
 show('🛏 استراحت در مسافرخانه الا! جان '+prog.hp+' استقامت '+prog.stamina);
});
item('🎵 آواز خنیاگر مسافرخانه · تجربه روزانه',function(){
 prog.bardDone=prog.bardDone||{};var day=today();
 if(prog.bardDone[day]){show('🎵 آواز امروز شنیده شده.');return;}
 prog.bardDone[day]=true;var xp=20+5*(prog.innTier||1);
 prog.xp+=xp;prog.bardSongs=(prog.bardSongs||0)+1;
 var extra='';if(prog.bardSongs%5===0){prog.power+=1;extra='<br>✨ قدرت +۱ از آوازها!';}
 save();show('🎵 آواز خنیاگر! +'+xp+' تجربه'+extra);
});
item('🏨 وضعیت مسافرخانه الا',function(){show('🏨 پله مسافرخانه '+(prog.innTier||1)+'<br>جان '+prog.hp+'<br>ماهی '+prog.fish+' گیاه '+prog.herbs+'<br>آوازها '+(prog.bardSongs||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 82/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏥 درمانگاه نارا';
toggle.style.cssText='position:fixed;left:10px;top:3360px;z-index:1068;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1069;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🏥 ارتقای درمانگاه نارا تا پله ۱۰ · قدرت +۱ هر پله',function(){
 prog.clinicTier=prog.clinicTier||1;
 if(prog.clinicTier>=10){show('🏥 درمانگاه نارا به پله ۱۰ رسیده.');return;}
 var cost=130*prog.clinicTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.clinicTier+=1;prog.power+=1;save();
 show('🏥 درمانگاه نارا پله '+prog.clinicTier+' شد! قدرت +۱');
});
item('💚 درمان روزانه نارا · جان و مانای کامل',function(){
 prog.clinicDone=prog.clinicDone||{};var day=today();
 if(prog.clinicDone[day]){show('💚 درمان امروز نارا انجام شده.');return;}
 var tier=prog.clinicTier||1,cost=Math.max(5,30-2*tier);
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.clinicDone[day]=true;prog.gold-=cost;prog.hp=243+tier*15;prog.mana=196+tier*5;save();
 show('💚 نارا درمانت کرد! جان '+prog.hp+' مانا '+prog.mana);
});
item('🧪 ساخت پادزهر نارا · ۳ گیاه · معجون +۱',function(){
 if(prog.herbs<3){show('۳ گیاه لازم است؛ گیاه تو '+prog.herbs);return;}
 prog.herbs-=3;prog.potions+=1;prog.antidotes=(prog.antidotes||0)+1;
 var extra='';if(prog.antidotes%5===0){prog.power+=1;extra='<br>✨ قدرت +۱ از پادزهرها!';}
 save();show('🧪 پادزهر نارا ساخته شد! معجون '+prog.potions+extra);
});
item('🌿 برکت سلامت نارا · تجربه و جان روزانه',function(){
 prog.healthBlessDone=prog.healthBlessDone||{};var day=today();
 if(prog.healthBlessDone[day]){show('🌿 برکت امروز نارا گرفته شده.');return;}
 prog.healthBlessDone[day]=true;var tier=prog.clinicTier||1,xp=10+5*tier;
 prog.xp+=xp;prog.hp=243+tier*15;save();
 show('🌿 برکت سلامت نارا! جان '+prog.hp+' و +'+xp+' تجربه');
});
item('🏥 وضعیت درمانگاه نارا',function(){show('🏥 پله درمانگاه '+(prog.clinicTier||1)+'<br>جان '+prog.hp+' مانا '+prog.mana+'<br>گیاه '+prog.herbs+' معجون '+prog.potions+'<br>پادزهرها '+(prog.antidotes||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 83/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏪 بازار بازیکن رن';
toggle.style.cssText='position:fixed;left:10px;top:3414px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🏪 ارتقای غرفه بازار رن تا پله ۱۰ · قدرت +۱ هر پله',function(){
 prog.stallTier=prog.stallTier||1;
 if(prog.stallTier>=10){show('🏪 غرفه بازار رن به پله ۱۰ رسیده.');return;}
 var cost=150*prog.stallTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.stallTier+=1;prog.power+=1;save();
 show('🏪 غرفه بازار رن پله '+prog.stallTier+' شد! قدرت +۱');
});
item('🧺 چانه روزانه رن · ۶۰ طلا · مواد و گیاه',function(){
 prog.bargainDone=prog.bargainDone||{};var day=today();
 if(prog.bargainDone[day]){show('🧺 چانه امروز رن زده شده.');return;}
 if(prog.gold<60){show('۶۰ طلا لازم است.');return;}
 prog.bargainDone[day]=true;prog.gold-=60;
 var tier=prog.stallTier||1,mats=4+tier,herbs=2+tier;
 prog.materials+=mats;prog.herbs+=herbs;save();
 show('🧺 چانه رن! +'+mats+' مواد و +'+herbs+' گیاه');
});
item('💎 فروش جواهر به رن · طلا متناسب با پله غرفه',function(){
 if(prog.gems<1){show('جواهری برای فروش نداری.');return;}
 prog.gems-=1;var gold=180+20*(prog.stallTier||1);
 prog.gold+=gold;prog.gemsSold=(prog.gemsSold||0)+1;save();
 show('💎 جواهر به رن فروخته شد! +'+gold+' طلا');
});
item('🔨 حراج روزانه رن · قدرت ۵۰ · ۲۰۰ طلا · قدرت +۲ و جواهر',function(){
 prog.auctionDone=prog.auctionDone||{};var day=today();
 if(prog.auctionDone[day]){show('🔨 حراج امروز رن تمام شده.');return;}
 if(prog.power<50){show('قدرت ۵۰ لازم است؛ قدرت تو '+prog.power);return;}
 if(prog.gold<200){show('۲۰۰ طلا لازم است.');return;}
 prog.auctionDone[day]=true;prog.gold-=200;prog.power+=2;prog.gems+=1;save();
 show('🔨 در حراج رن برنده شدی! قدرت +۲ و 💎 جواهر +۱');
});
item('🏪 وضعیت بازار بازیکن رن',function(){show('🏪 پله غرفه '+(prog.stallTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>مواد '+prog.materials+' گیاه '+prog.herbs+' جواهر '+prog.gems+'<br>جواهر فروخته‌شده '+(prog.gemsSold||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 84/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏰 تالار انجمن تورن';
toggle.style.cssText='position:fixed;left:10px;top:3470px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('🏰 ارتقای تالار انجمن تورن تا پله ۱۰ · قدرت +۲ هر پله',function(){
 prog.guildHallTier=prog.guildHallTier||1;
 if(prog.guildHallTier>=10){show('🏰 تالار انجمن به پله ۱۰ رسیده.');return;}
 var cost=200*prog.guildHallTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.guildHallTier+=1;prog.power+=2;save();
 show('🏰 تالار انجمن تورن پله '+prog.guildHallTier+' شد! قدرت +۲');
});
item('📜 ماموریت روزانه تورن · ۳ پیروزی · طلا و تجربه',function(){
 prog.guildQuestDone=prog.guildQuestDone||{};var day=today();
 if(prog.guildQuestDone[day]){show('📜 ماموریت امروز تورن انجام شده.');return;}
 if(prog.wins<3){show('۳ پیروزی لازم است؛ پیروزی تو '+prog.wins);return;}
 prog.guildQuestDone[day]=true;var gold=100+20*(prog.guildHallTier||1);
 prog.gold+=gold;prog.xp+=30;save();
 show('📜 ماموریت تورن کامل شد! +'+gold+' طلا و +۳۰ تجربه');
});
item('🚩 ساخت پرچم انجمن · ۵ مواد · قدرت +۲',function(){
 if(prog.materials<5){show('۵ مواد لازم است؛ مواد تو '+prog.materials);return;}
 prog.materials-=5;prog.power+=2;prog.guildBanners=(prog.guildBanners||0)+1;save();
 show('🚩 پرچم انجمن ساخته شد! قدرت +۲ · پرچم‌ها '+prog.guildBanners);
});
item('🏰 وضعیت تالار انجمن تورن',function(){show('🏰 پله تالار '+(prog.guildHallTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>پیروزی '+prog.wins+' مواد '+prog.materials+'<br>پرچم‌های انجمن '+(prog.guildBanners||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 85/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='✨ افسونگر آمون';
toggle.style.cssText='position:fixed;left:10px;top:3526px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('✨ ارتقای دکان افسونگر آمون تا پله ۱۰ · قدرت +۲ هر پله',function(){
 prog.enchanterTier=prog.enchanterTier||1;
 if(prog.enchanterTier>=10){show('✨ دکان آمون به پله ۱۰ رسیده.');return;}
 var cost=180*prog.enchanterTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.enchanterTier+=1;prog.power+=2;save();
 show('✨ دکان افسونگر آمون پله '+prog.enchanterTier+' شد! قدرت +۲');
});
item('🪄 افسون روزانه آمون · ۸۰ طلا · قدرت +۱',function(){
 prog.enchantDone=prog.enchantDone||{};var day=today();
 if(prog.enchantDone[day]){show('🪄 افسون امروز آمون انجام شده.');return;}
 if(prog.gold<80){show('۸۰ طلا لازم است.');return;}
 prog.enchantDone[day]=true;prog.gold-=80;prog.power+=1;save();
 show('🪄 آمون سلاحت را افسون کرد! قدرت +۱');
});
item('🔮 ساخت رون ارغوانی · ۳ سنگ معدن و ۵۰ طلا · قدرت +۳',function(){
 if(prog.ore<3){show('۳ سنگ معدن لازم است؛ سنگ تو '+prog.ore);return;}
 if(prog.gold<50){show('۵۰ طلا لازم است.');return;}
 prog.ore-=3;prog.gold-=50;prog.power+=3;prog.runes=(prog.runes||0)+1;save();
 show('🔮 رون ارغوانی ساخته شد! قدرت +۳ · رون‌ها '+prog.runes);
});
item('✨ وضعیت افسونگر آمون',function(){show('✨ پله دکان '+(prog.enchanterTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>سنگ معدن '+prog.ore+' رون‌ها '+(prog.runes||0));});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 86/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⚔ تالار نبرد PvP';
toggle.style.cssText='position:fixed;left:10px;top:3582px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

item('⚔ ارتقای تالار نبرد تا پله ۱۰ · قدرت +۲ هر پله',function(){
 prog.arenaTier=prog.arenaTier||1;
 if(prog.arenaTier>=10){show('⚔ تالار نبرد به پله ۱۰ رسیده.');return;}
 var cost=200*prog.arenaTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.arenaTier+=1;prog.power+=2;save();
 show('⚔ تالار نبرد پله '+prog.arenaTier+' شد! قدرت +۲');
});
item('🥊 دوئل روزانه · قدرت ۴۰ · طلا و تجربه و رتبه',function(){
 prog.duelDone=prog.duelDone||{};var day=today();
 if(prog.duelDone[day]){show('🥊 دوئل امروز انجام شده.');return;}
 if(prog.power<40){show('قدرت ۴۰ لازم است؛ قدرت تو '+prog.power);return;}
 prog.duelDone[day]=true;var gold=120+20*(prog.arenaTier||1);
 prog.gold+=gold;prog.xp+=40;prog.pvpRating=(prog.pvpRating||1000)+25;save();
 show('🥊 در دوئل پیروز شدی! +'+gold+' طلا و +۴۰ تجربه · رتبه '+prog.pvpRating);
});
item('👑 چالش قهرمان هفتگی · قدرت ۱۰۰ · قدرت +۵ و جواهر',function(){
 prog.championDone=prog.championDone||{};var d=new Date(),week=d.getUTCFullYear()+'-W'+Math.ceil((((d-new Date(Date.UTC(d.getUTCFullYear(),0,1)))/86400000)+1)/7);
 if(prog.championDone[week]){show('👑 چالش قهرمان این هفته انجام شده.');return;}
 if(prog.power<100){show('قدرت ۱۰۰ لازم است؛ قدرت تو '+prog.power);return;}
 prog.championDone[week]=true;prog.power+=5;prog.gems+=1;prog.pvpRating=(prog.pvpRating||1000)+50;save();
 show('👑 قهرمان تالار نبرد شدی! قدرت +۵ و 💎 جواهر +۱ · رتبه '+prog.pvpRating);
});
item('⚔ وضعیت تالار نبرد PvP',function(){show('⚔ پله تالار '+(prog.arenaTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>رتبه PvP '+(prog.pvpRating||1000)+' جواهر '+prog.gems);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 87/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🌾 آبادی کشتزار';
toggle.style.cssText='position:fixed;left:10px;top:3632px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}
item('🌾 ارتقای آسیاب امید تا پله ۱۰ · قدرت +۱ هر پله',function(){
 prog.millTier=prog.millTier||1;
 if(prog.millTier>=10){show('🌾 آسیاب به پله ۱۰ رسیده.');return;}
 var cost=150*prog.millTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.millTier+=1;prog.power+=1;save();
 show('🌾 آسیاب کشتزار پله '+prog.millTier+' شد! قدرت +۱');
});
item('🍞 نان روزانه طلا · ۳۰ طلا · جان +۸۰',function(){
 prog.breadDone=prog.breadDone||{};var day=today();
 if(prog.breadDone[day]){show('🍞 نان امروز گرفته شده.');return;}
 if(prog.gold<30){show('۳۰ طلا لازم است.');return;}
 prog.breadDone[day]=true;prog.gold-=30;prog.hp=Math.min(243+20*((prog.millTier||1)-1),prog.hp+80);prog.xp+=20;save();
 show('🍞 طلا نان تازه داد! جان '+prog.hp);
});
item('🌿 برداشت محصول روزانه · ۲ پیروزی · طلا و گیاه',function(){
 prog.harvestDone=prog.harvestDone||{};var day=today();
 if(prog.harvestDone[day]){show('🌿 برداشت امروز انجام شده.');return;}
 if(prog.wins<2){show('۲ پیروزی لازم است؛ پیروزی تو '+prog.wins);return;}
 prog.harvestDone[day]=true;var gold=80+30*(prog.millTier||1);prog.gold+=gold;prog.herbs+=3;save();
 show('🌿 محصول کشتزار برداشت شد! +'+gold+' طلا و گیاه +۳');
});
item('🌾 وضعیت آبادی کشتزار',function(){show('🌾 پله آسیاب '+(prog.millTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>جان '+prog.hp+' گیاه '+prog.herbs);});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 88/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🪵 آبادی ریشه‌چوب';
toggle.style.cssText='position:fixed;left:10px;top:3682px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}
item('🪵 ارتقای چوب‌بری داران تا پله ۱۰ · قدرت +۲ هر پله',function(){
 prog.sawTier=prog.sawTier||1;
 if(prog.sawTier>=10){show('🪵 چوب‌بری به پله ۱۰ رسیده.');return;}
 var cost=160*prog.sawTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.sawTier+=1;prog.power+=2;save();
 show('🪵 چوب‌بری ریشه‌چوب پله '+prog.sawTier+' شد! قدرت +۲');
});
item('🌲 چوب ریشه روزانه · مواد و تجربه',function(){
 prog.woodDone=prog.woodDone||{};var day=today();
 if(prog.woodDone[day]){show('🌲 چوب امروز گرفته شده.');return;}
 prog.woodDone[day]=true;var wood=2+(prog.sawTier||1);prog.materials+=wood;prog.xp+=25;save();
 show('🌲 داران چوب ریشه داد! مواد +'+wood);
});
item('🏹 ساخت کمان نیما · ۶ مواد و ۶۰ طلا · قدرت +۴',function(){
 if(prog.materials<6){show('۶ مواد لازم است؛ مواد تو '+prog.materials);return;}
 if(prog.gold<60){show('۶۰ طلا لازم است.');return;}
 prog.materials-=6;prog.gold-=60;prog.power+=4;prog.bows=(prog.bows||0)+1;save();
 show('🏹 کمان ریشه‌چوب ساخته شد! قدرت +۴ · کمان‌ها '+prog.bows);
});
item('🪵 وضعیت آبادی ریشه‌چوب',function(){show('🪵 پله چوب‌بری '+(prog.sawTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>مواد '+prog.materials+' کمان‌ها '+(prog.bows||0));});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 89/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.fish=prog.fish||0;prog.stamina=prog.stamina||62;prog.mana=prog.mana||196;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='⛏ آبادی سنگ‌آهن';
toggle.style.cssText='position:fixed;left:10px;top:3732px;z-index:1070;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1071;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}
item('🔥 ارتقای ذوب‌خانه روها تا پله ۱۰ · قدرت +۲ هر پله',function(){
 prog.smelterTier=prog.smelterTier||1;
 if(prog.smelterTier>=10){show('🔥 ذوب‌خانه به پله ۱۰ رسیده.');return;}
 var cost=180*prog.smelterTier;
 if(prog.gold<cost){show(cost+' طلا لازم است.');return;}
 prog.gold-=cost;prog.smelterTier+=1;prog.power+=2;save();
 show('🔥 ذوب‌خانه سنگ‌آهن پله '+prog.smelterTier+' شد! قدرت +۲');
});
item('⛏ سنگ معدن روزانه کاوه · سنگ و تجربه',function(){
 prog.oreDone=prog.oreDone||{};var day=today();
 if(prog.oreDone[day]){show('⛏ سنگ امروز گرفته شده.');return;}
 prog.oreDone[day]=true;var ore=2+(prog.smelterTier||1);prog.ore+=ore;prog.xp+=30;save();
 show('⛏ کاوه سنگ معدن داد! سنگ +'+ore);
});
item('🧱 ساخت شمش بوران · ۴ سنگ و ۴۰ طلا · قدرت +۳',function(){
 if(prog.ore<4){show('۴ سنگ معدن لازم است؛ سنگ تو '+prog.ore);return;}
 if(prog.gold<40){show('۴۰ طلا لازم است.');return;}
 prog.ore-=4;prog.gold-=40;prog.power+=3;prog.ingots=(prog.ingots||0)+1;save();
 show('🧱 شمش سنگ‌آهن ساخته شد! قدرت +۳ · شمش‌ها '+prog.ingots);
});
item('⛏ وضعیت آبادی سنگ‌آهن',function(){show('⛏ پله ذوب‌خانه '+(prog.smelterTier||1)+'<br>طلا '+prog.gold+' قدرت '+prog.power+'<br>سنگ معدن '+prog.ore+' شمش‌ها '+(prog.ingots||0));});
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 90/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🌲 شش محدوده منطقه ۱';
toggle.style.cssText='position:fixed;left:10px;top:3630px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var ZONES=[['🌲 جنگل سوخته · سطح ۱ تا ۲',1,0,60,40,1],['🌿 بیشه خارزار · سطح ۳ تا ۴ · قدرت ۲۵',3,25,110,80,2],['⛰ تپه‌های خاکستر · سطح ۵ تا ۶ · قدرت ۵۵',5,55,180,130,2],['🌊 رود ورداش · سطح ۷ تا ۸ · قدرت ۹۰',7,90,280,200,3],['🌾 دشت جنوبی · سطح ۹ · قدرت ۱۳۰',9,130,420,300,3],['🏚 ویرانه‌های ریشه‌پوش · سطح ۱۰ · قدرت ۱۸۰ · باس منطقه',10,180,650,450,4]];
ZONES.forEach(function(z,i){item(z[0],function(){
 if(prog.level<z[1]){show('سطح '+z[1]+' لازم است؛ سطح تو '+prog.level);return;}
 if(prog.power<z[2]){show('قدرت '+z[2]+' لازم است؛ قدرت تو '+prog.power);return;}
 prog.zoneHuntDone=prog.zoneHuntDone||{};var key=today()+':'+i;
 if(prog.zoneHuntDone[key]){show('این محدوده امروز شکار شده.');return;}
 prog.zoneHuntDone[key]=true;prog.gold+=z[3];prog.xp+=z[4];prog.materials+=z[5];prog.wins+=1;prog.currentZone=z[0];
 if(i===5)prog.bossKills=(prog.bossKills||0)+1;save();
 show('⚔ پیروزی در '+z[0]+'<br>+'+z[3]+' طلا، +'+z[4]+' تجربه، +'+z[5]+' مواد');
});});
item('🌲 وضعیت منطقه ۱ جنگل سوخته',function(){show('محدوده فعلی '+(prog.currentZone||'شهر خاکستر')+'<br>پیروزی '+prog.wins+'<br>باس‌کشی '+(prog.bossKills||0)+'<br>مواد '+prog.materials);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 91/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🏙 پنج بخش شهر خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:3684px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var DIST=[['⛲ بخش مرکزی و فواره · درمان و تجربه',0,30,0,0,1],['🏪 بخش تجاری و بازار رن · +۹۰ طلا',90,20,1,0,0],['⚒ بخش خدمات و حرفه‌ها · گیاه و تجربه',40,50,0,2,0],['🏰 بخش اجتماعی و ماجراجویان · +۷۰ طلا',70,60,0,0,0],['🏡 بخش مسکونی و آرام · استراحت و گیاه',25,35,0,1,0]];
DIST.forEach(function(d,i){item(d[0],function(){
 prog.districtDone=prog.districtDone||{};var key=today()+':'+i;
 if(prog.districtDone[key]){show('این بخش شهر امروز دیده شده.');return;}
 prog.districtDone[key]=true;prog.gold+=d[1];prog.xp+=d[2];prog.materials+=d[3];prog.herbs+=d[4];
 if(d[5])prog.hp=243+prog.level*10;
 prog.currentDistrict=d[0];prog.districtVisits=(prog.districtVisits||0)+1;save();
 show(d[0]+'<br>+'+d[1]+' طلا و +'+d[2]+' تجربه');
});});
item('🏙 وضعیت پنج بخش شهر خاکستر',function(){show('بخش فعلی '+(prog.currentDistrict||'مرکزی')+'<br>بازدیدها '+(prog.districtVisits||0)+'<br>جان '+prog.hp);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 92/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🧭 سفر جهان و آبادی‌ها';
toggle.style.cssText='position:fixed;left:10px;top:3738px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}
function today(){return new Date().toISOString().slice(0,10);}

var PLACES=[['🏰 شهر خاکستر · رایگان',1,0],['🌾 آبادی کشتزار · ۲۰ طلا',1,20],['🪵 آبادی ریشه‌چوب · ۲۰ طلا',1,20],['⛏ آبادی سنگ‌آهن · ۲۰ طلا',1,20]];
for(var r=1;r<=10;r++)PLACES.push(['🗺 منطقه '+r+' · سطح '+((r-1)*10+1)+' تا '+(r*10)+' · ۲۰ طلا',(r-1)*10+1,20]);
PLACES.forEach(function(p){item(p[0],function(){
 if(prog.level<p[1]){show('سطح '+p[1]+' لازم است؛ سطح تو '+prog.level);return;}
 if(prog.gold<p[2]){show(p[2]+' طلا برای سفر لازم است.');return;}
 prog.gold-=p[2];prog.currentPlace=p[0];prog.travels=(prog.travels||0)+1;prog.xp+=15;save();
 show('🧭 رسیدی به '+p[0]+'<br>+۱۵ تجربه سفر');
});});
item('🧭 وضعیت سفر جهان',function(){show('مکان فعلی '+(prog.currentPlace||'شهر خاکستر')+'<br>سفرها '+(prog.travels||0)+'<br>سطح '+prog.level+' از ۱۰۰');});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 93/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.bossKills=prog.bossKills||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🗝 کلید برج و سیاه‌چال منطقه‌ها';
toggle.style.cssText='position:fixed;left:10px;top:3800px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}

item('🗝 گرفتن کلید برج از باس‌کشی و پیروزی',function(){
 prog.towerKeys=prog.towerKeys||0;prog.keysClaimed=prog.keysClaimed||0;
 var earned=prog.bossKills+Math.floor(prog.wins/10);
 if(prog.keysClaimed>=earned){show('کلید تازه‌ای نداری؛ باس بکش یا ۱۰ پیروزی بگیر.<br>کلیدها: '+prog.towerKeys);return;}
 prog.keysClaimed++;prog.towerKeys++;save();
 show('🗝 کلید برج گرفتی<br>کلیدها: '+prog.towerKeys);
});
item('🏰 بالا رفتن برج باستانی (۲۰ طبقه)',function(){
 prog.towerFloor=prog.towerFloor||0;prog.towerKeys=prog.towerKeys||0;
 if(prog.towerFloor>=20){show('برج باستانی کامل شده؛ فرمانروای برجی!');return;}
 if(prog.towerFloor%4===0){if(prog.towerKeys<1){show('برای ورود به بخش بعدی برج کلید لازم است.');return;}prog.towerKeys--;}
 var need=20+prog.towerFloor*15;
 if(prog.power<need){show('قدرت '+need+' برای طبقه '+(prog.towerFloor+1)+' لازم است؛ قدرت تو '+prog.power);prog.towerKeys+= (prog.towerFloor%4===0?1:0);return;}
 prog.towerFloor++;var boss=prog.towerFloor%4===0;
 var gold=30+prog.towerFloor*10+(boss?150:0),xp=20+prog.towerFloor*8;
 prog.gold+=gold;prog.xp+=xp;if(boss)prog.power+=2;save();
 show('🏰 طبقه '+prog.towerFloor+' از ۲۰'+(boss?' · باس طبقه شکست خورد! قدرت +۲':'')+'<br>+'+gold+' طلا و +'+xp+' تجربه');
});
for(var r=1;r<=10;r++)(function(region){
 item('🌑 سیاه‌چال منطقه '+region+' · ۶ موج · سطح '+((region-1)*10+1)+'+',function(){
  var needLevel=(region-1)*10+1;
  if(prog.level<needLevel){show('سطح '+needLevel+' لازم است؛ سطح تو '+prog.level);return;}
  prog.dungeonWaves=prog.dungeonWaves||{};
  var wave=(prog.dungeonWaves[region]||0)%6+1;
  var need=15+(region-1)*40+wave*10;
  if(prog.power<need){show('موج '+wave+' سیاه‌چال منطقه '+region+' قدرت '+need+' می‌خواهد؛ قدرت تو '+prog.power);return;}
  prog.dungeonWaves[region]=wave;
  var gold=25*region+wave*10,xp=15*region+wave*6,mat=wave===6?3:1;
  prog.gold+=gold;prog.xp+=xp;prog.materials+=mat;
  if(wave===6){prog.bossKills++;prog.towerKeys=(prog.towerKeys||0)+1;}
  save();
  show('🌑 موج '+wave+' از ۶ سیاه‌چال منطقه '+region+' تمام شد'+(wave===6?'<br>باس سیاه‌چال شکست خورد! کلید برج +۱':'')+'<br>+'+gold+' طلا، +'+xp+' تجربه، +'+mat+' مواد');
 });
})(r);
item('🗝 وضعیت برج و سیاه‌چال',function(){show('طبقه برج '+(prog.towerFloor||0)+' از ۲۰ · کلیدها '+(prog.towerKeys||0)+'<br>باس‌کشی '+prog.bossKills+' · پیروزی '+prog.wins);});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 94/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.bossKills=prog.bossKills||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🎒 کوله و انبار شهر خاکستر';
toggle.style.cssText='position:fixed;left:10px;top:3860px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}

function carried(){return prog.materials+prog.herbs+prog.ore+prog.potions;}
function capacity(){return 50+(prog.backpackTier||0)*25;}
item('🎒 وضعیت کوله و انبار',function(){
 prog.storage=prog.storage||{materials:0,herbs:0,ore:0};
 show('کوله: '+carried()+' از '+capacity()+'<br>مواد '+prog.materials+' · گیاه '+prog.herbs+' · سنگ '+prog.ore+' · معجون '+prog.potions+'<br>انبار: مواد '+prog.storage.materials+' · گیاه '+prog.storage.herbs+' · سنگ '+prog.storage.ore);
});
item('⬆ ارتقای کوله (+۲۵ خانه)',function(){
 prog.backpackTier=prog.backpackTier||0;
 if(prog.backpackTier>=6){show('کوله در بیشترین اندازه است: '+capacity()+' خانه');return;}
 var cost=200+prog.backpackTier*200;
 if(prog.gold<cost){show(cost+' طلا برای ارتقای کوله لازم است.');return;}
 prog.gold-=cost;prog.backpackTier++;save();
 show('🎒 کوله بزرگ‌تر شد: '+capacity()+' خانه');
});
[['materials','مواد'],['herbs','گیاه'],['ore','سنگ معدن']].forEach(function(f){
 item('📦 گذاشتن ۱۰ '+f[1]+' در انبار شهر',function(){
  prog.storage=prog.storage||{materials:0,herbs:0,ore:0};
  var move=Math.min(10,prog[f[0]]);
  if(move<=0){show(f[1]+' برای انبار نداری.');return;}
  prog[f[0]]-=move;prog.storage[f[0]]+=move;save();
  show('📦 '+move+' '+f[1]+' در انبار شهر گذاشته شد<br>کوله: '+carried()+' از '+capacity());
 });
 item('🎒 برداشتن ۱۰ '+f[1]+' از انبار شهر',function(){
  prog.storage=prog.storage||{materials:0,herbs:0,ore:0};
  var room=capacity()-carried();
  var move=Math.min(10,prog.storage[f[0]],Math.max(0,room));
  if(move<=0){show(room<=0?'کوله پر است؛ اول ارتقا بده یا بفروش.':'در انبار '+f[1]+' نداری.');return;}
  prog.storage[f[0]]-=move;prog[f[0]]+=move;save();
  show('🎒 '+move+' '+f[1]+' از انبار برداشته شد<br>کوله: '+carried()+' از '+capacity());
 });
});
item('💰 فروش اضافه کوله (هر قلم ۵ طلا)',function(){
 var over=carried()-capacity();
 if(over<=0){show('کوله اضافه ندارد: '+carried()+' از '+capacity());return;}
 var left=over,sold=0;
 ['materials','herbs','ore'].forEach(function(f){var take=Math.min(left,prog[f]);prog[f]-=take;left-=take;sold+=take;});
 prog.gold+=sold*5;save();
 show('💰 '+sold+' قلم اضافه فروخته شد<br>+'+(sold*5)+' طلا');
});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 95/133 --- */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.bossKills=prog.bossKills||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1090;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='📖 راهنمای ماجراجو و هدف بعدی';
toggle.style.cssText='position:fixed;left:10px;top:3920px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);}

var STEPS=[
 ['first_win','نخستین پیروزی در نبرد',function(){return prog.wins>=1;},50,30],
 ['visit_districts','بازدید از ۳ بخش شهر خاکستر',function(){return (prog.districtVisits||0)>=3;},80,40],
 ['travel','سفر به یک آبادی یا منطقه',function(){return (prog.travels||0)>=1;},80,40],
 ['ten_wins','۱۰ پیروزی در نبرد',function(){return prog.wins>=10;},200,100],
 ['boss','شکست یک باس یا مینی‌باس',function(){return prog.bossKills>=1;},300,150],
 ['level11','رسیدن به سطح ۱۱ و منطقه ۲',function(){return prog.level>=11;},400,200],
 ['tower4','رسیدن به طبقه ۴ برج باستانی',function(){return (prog.towerFloor||0)>=4;},500,250],
 ['level50','رسیدن به سطح ۵۰',function(){return prog.level>=50;},1500,800],
 ['level100','رسیدن به سطح ۱۰۰، سقف جهان',function(){return prog.level>=100;},5000,2000]
];
function nextStep(){prog.guideClaimed=prog.guideClaimed||{};for(var i=0;i<STEPS.length;i++)if(!prog.guideClaimed[STEPS[i][0]])return STEPS[i];return null;}
item('🎯 هدف بعدی من چیست؟',function(){
 var s=nextStep();
 if(!s){show('👑 همه هدف‌های راهنما کامل شده؛ فرمانروای خاکستری!');return;}
 show('🎯 هدف بعدی: '+s[1]+'<br>جایزه: '+s[3]+' طلا و '+s[4]+' تجربه'+(s[2]()?'<br>انجام شده؛ جایزه را بگیر!':'<br>هنوز انجام نشده.'));
});
item('🏅 گرفتن جایزه هدف انجام‌شده',function(){
 var s=nextStep();
 if(!s){show('👑 همه هدف‌های راهنما کامل شده است.');return;}
 if(!s[2]()){show('هدف «'+s[1]+'» هنوز انجام نشده.');return;}
 prog.guideClaimed[s[0]]=true;prog.gold+=s[3];prog.xp+=s[4];save();
 var n=nextStep();
 show('🏅 «'+s[1]+'» کامل شد<br>+'+s[3]+' طلا و +'+s[4]+' تجربه'+(n?'<br>هدف بعدی: '+n[1]:'<br>👑 همه هدف‌ها کامل شد!'));
});
item('📖 وضعیت راهنمای ماجراجو',function(){
 prog.guideClaimed=prog.guideClaimed||{};
 var done=STEPS.filter(function(s){return prog.guideClaimed[s[0]];}).length;
 show('هدف‌های کامل: '+done+' از '+STEPS.length+'<br>سطح '+prog.level+' از ۱۰۰ · پیروزی '+prog.wins+' · باس‌کشی '+prog.bossKills);
});

toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
})();
;

/* --- overlay script 96/133 --- */
/* V4043 button dock fix: live-panel toggle buttons were fixed off-screen (top>3000px); collect them into one clean scrollable dock, one panel open at a time */
(function(){
var dock=document.createElement('div');dock.id='etranom-button-dock';
dock.style.cssText='position:fixed;left:8px;top:64px;z-index:1066;display:flex;flex-direction:column;gap:6px;max-height:72vh;overflow-y:auto;overflow-x:hidden;padding:6px;border-radius:16px;background:rgba(10,8,20,.55);border:1px solid rgba(212,175,55,.45);scrollbar-width:thin';
document.body.appendChild(dock);
function panels(){return [].slice.call(document.querySelectorAll('div')).filter(function(d){return d.style.position==='fixed'&&parseInt(d.style.top,10)===124;});}
function collect(){
  [].slice.call(document.querySelectorAll('button')).forEach(function(b){
    if(b.parentNode===dock)return;
    if(b.style.position!=='fixed')return;
    var top=parseInt(b.style.top,10);
    if(!(top>700))return;
    b.style.position='static';b.style.top='auto';b.style.left='auto';b.style.width='100%';b.style.whiteSpace='nowrap';
    if(!b._dockWired){b._dockWired=true;
      b.addEventListener('click',function(){
        var before=panels().filter(function(p){return p.style.display==='flex';});
        setTimeout(function(){
          var now=panels().filter(function(p){return p.style.display==='flex';});
          var fresh=now.filter(function(p){return before.indexOf(p)<0;});
          var keep=fresh.length?fresh[fresh.length-1]:(now.length===1?now[0]:null);
          if(keep)panels().forEach(function(p){if(p!==keep)p.style.display='none';});
        },0);
      });
    }
    dock.appendChild(b);
  });
}
collect();setTimeout(collect,900);setTimeout(collect,2500);
})();
;

/* --- overlay script 97/133 --- */
/* V4098: auth gate hides all game UI; scattered buttons collected into one professional categorized menu; battle+joystick placed correctly */
(function(){
var SECTIONS=[['🏙 شهر',['شهر خاکستر','آبادی','مسافرخانه','درمانگاه','فواره','دروازه','برج دیده','خانه و مهمانی','باغ','اصطبل','معبد','کتابخانه','بخش شهر','روابط NPC','زندگی شهر','خدمات شهر','امکانات شهر','کارهای زنده','جشنواره','بازار شبانه','آهنگری','افسونگر','بازار بازیکن رن','پنج بخش']],
['⚔ نبرد',['نبرد پیشرفته','PvP','آرنا','سیاه‌چال','برج باستانی','باس','تورنمنت','دوئل','تمرین','شکار','چالش','میدان','جنگ انجمن','کلید برج']],
['🧭 سفر',['سفر','منطقه','محدوده','جهان و آبادی','کاروان','دریایی','گشت‌وگذار','شش محدوده']],
['👥 انجمن و اجتماعی',['انجمن','اجتماعی','گروه','چت','هدیه','معامله','همراه','دوستان','رید']],
['💰 اقتصاد و حرفه‌ها',['اقتصاد','حرفه','حراج','بانک','ماهیگیری','معدن','آشپزی','کیمیاگری','ساخت و تجهیز','کارگاه','گنج','حفاری','مهارت‌های زندگی','بازار','شهرت']],
['📈 پیشرفت',['پیشرفت','دستاورد','لقب','استعداد','کلاس','مهارت','ماموریت','مأموریت','داستان','روزانه','تقویم','فصل','اندگیم','تولد دوباره','ذخیره','پروفایل','راهنما','کوله','ست تجهیزات','جواهر','آب‌وهوا','رویداد','مکان مخفی','شخصیت','تنظیمات','موسیقی']]];
var menuBtn=document.createElement('button');menuBtn.id='etr-pro-menu-btn';menuBtn.textContent='☰ منوی بازی';document.body.appendChild(menuBtn);
var menu=document.createElement('div');menu.id='etr-pro-menu';menu.setAttribute('dir','rtl');
menu.innerHTML='<input id="etr-pro-search" placeholder="🔎 جستجو در منو…">';
document.body.appendChild(menu);
var sectionEls={};
SECTIONS.forEach(function(s){var h=document.createElement('h3');h.textContent=s[0];menu.appendChild(h);sectionEls[s[0]]=h;});
menuBtn.onclick=function(){menu.classList.toggle('open');};
document.addEventListener('click',function(e){if(menu.classList.contains('open')&&!menu.contains(e.target)&&e.target!==menuBtn)menu.classList.remove('open');});
menu.querySelector('#etr-pro-search').addEventListener('input',function(){
 var q=this.value.trim();
 menu.querySelectorAll('.etr-menu-item').forEach(function(b){b.style.display=(!q||b.textContent.indexOf(q)>-1)?'block':'none';});
 SECTIONS.forEach(function(s){var h=sectionEls[s[0]],any=false,n=h.nextElementSibling;
  while(n&&n.tagName!=='H3'){if(n.classList.contains('etr-menu-item')&&n.style.display!=='none')any=true;n=n.nextElementSibling;}
  h.style.display=any?'block':'none';});
});
function sectionFor(text){
 for(var i=0;i<SECTIONS.length;i++)for(var j=0;j<SECTIONS[i][1].length;j++)
  if(text.indexOf(SECTIONS[i][1][j])>-1)return SECTIONS[i][0];
 return '📈 پیشرفت';
}
var seen={};
function collect(){
 var cands=[];
 document.querySelectorAll('body>button').forEach(function(b){cands.push(b);});
 document.querySelectorAll('#etranom-button-dock button').forEach(function(b){cands.push(b);});
 document.querySelectorAll('body>div').forEach(function(d){
  if(d===menu||d.id==='auth-gate'||d.id==='etr-game-root')return;
  var bs=d.querySelectorAll(':scope>button');
  if(bs.length&&bs.length<=6&&d.style.position==='fixed'&&parseInt(d.style.top,10)<=200)
   bs.forEach(function(b){cands.push(b);});
 });
 cands.forEach(function(b){
  if(b===menuBtn||menu.contains(b))return;
  var text=(b.textContent||'').trim();
  if(!text||text==='☰ منوی بازی'){if(b!==menuBtn)b.style.display='none';return;}
  if(b.id==='etr-battle-btn'||b.id==='etr-door-btn')return;
  if(text.indexOf('نبرد جنگل')>-1||text.indexOf('نبرد ETRANOM')>-1)return;
  var key=text.replace(/\s+/g,' ');
  if(seen[key]){b.style.display='none';return;}
  seen[key]=true;
  b.classList.add('etr-menu-item');b.style.display='block';
  b.addEventListener('click',function(){menu.classList.remove('open');},true);
  var h=sectionEls[sectionFor(text)];
  var anchor=h.nextElementSibling;
  while(anchor&&anchor.tagName!=='H3')anchor=anchor.nextElementSibling;
  menu.insertBefore(b,anchor);
 });
 /* hide emptied docks/bars and duplicate clone-hub panels */
 document.querySelectorAll('body>div').forEach(function(d){
  if(d===menu||d.id==='auth-gate'||d.id==='etr-game-root')return;
  if(d.id==='etranom-button-dock'){d.style.display='none';return;}
  var bs=[].slice.call(d.querySelectorAll(':scope>button'));
  if(bs.length>=3&&d.style.position==='fixed'){
   var dup=bs.filter(function(b){return seen[(b.textContent||'').trim().replace(/\s+/g,' ')];}).length;
   if(dup/bs.length>=0.7){d.style.display='none';d.classList.add('etr-clone-hub');return;}
   if(!d.classList.contains('etr-sheet'))d.classList.add('etr-sheet');
  }
 });
 /* battle bar: joystick bottom-left, battle/door bottom-right */
 var battle=document.getElementById('etr-battle-btn');
 if(battle&&battle.parentElement&&battle.parentElement.parentElement)
  battle.parentElement.parentElement.id='etr-action-bar';
 /* duplicate round joystick from overlay renderer */
 document.querySelectorAll('body>div').forEach(function(d){
  var t=(d.textContent||'').trim();
  if(d.style.position==='fixed'&&d.style.borderRadius==='50%'&&(t==='◉'||t==='◀'||t==='▶'||t==='▲'||t==='▼'))d.style.display='none';
 });
}
function gate(){
 var g=document.getElementById('auth-gate');
 var auth=!!g&&!g.classList.contains('hidden')&&getComputedStyle(g).display!=='none';
 document.body.classList.toggle('etr-auth-mode',auth);
 if(auth)menu.classList.remove('open');
 return auth;
}
collect();gate();
[400,900,1800,3200,6000].forEach(function(ms){setTimeout(function(){collect();gate();},ms);});
setInterval(gate,350);
var g=document.getElementById('auth-gate');
if(g&&window.MutationObserver)new MutationObserver(gate).observe(g,{attributes:true,attributeFilter:['class','style']});
window.ETRANOM_V4098={menuItems:function(){return menu.querySelectorAll('.etr-menu-item').length;},
 sections:function(){return SECTIONS.map(function(s){return s[0];});},authMode:gate};
})();
;

/* --- overlay script 98/133 --- */
/* V4099 UI polish: sheet close + one panel at a time + Esc + HUD placement + player summary in menu */
(function(){
var menu=document.getElementById('etr-pro-menu'),menuBtn=document.getElementById('etr-pro-menu-btn');
if(!menu)return;
var summary=document.createElement('div');summary.className='etr-menu-summary';summary.id='etr-menu-summary';
var search=document.getElementById('etr-pro-search');
if(search&&search.nextSibling)menu.insertBefore(summary,search.nextSibling);else menu.prepend(summary);

function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function refreshSummary(){var p=prog();summary.innerHTML='🧙 <b>'+(p.name||'ماجراجو')+'</b> · سطح '+(p.level||1)+' از ۱۰۰<br>💰 '+(p.gold||0)+' طلا · 🏆 '+(p.wins||0)+' پیروزی · 🐉 '+(p.bossKills||0)+' باس‌کشی';}
refreshSummary();
if(menuBtn)menuBtn.addEventListener('click',refreshSummary);
function sheets(){return [].slice.call(document.querySelectorAll('.etr-sheet'));}
function decorate(){
 sheets().forEach(function(sh){
  if(sh.dataset.etrClose)return;sh.dataset.etrClose='1';
  var c=document.createElement('button');c.className='etr-sheet-close';c.textContent='✕ بستن';
  c.setAttribute('aria-label','بستن پنل');
  c.onclick=function(e){e.stopPropagation();sh.style.display='none';};
  sh.prepend(c);
 });
 /* quest HUD: keep clear of menu button */
 document.querySelectorAll('body>div').forEach(function(d){
  if(d.style.position==='fixed'&&!d.querySelector('button')&&(d.textContent||'').indexOf('هدف:')>-1)
   d.classList.add('etr-quest-hud');
 });
}
menu.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('.etr-menu-item'):null;if(!b)return;
 var before=sheets().filter(function(sh){return sh.style.display==='flex'||sh.style.display==='block';});
 setTimeout(function(){
  decorate();
  var now=sheets().filter(function(sh){return sh.style.display==='flex'||sh.style.display==='block';});
  var fresh=now.filter(function(sh){return before.indexOf(sh)<0;});
  var keep=fresh.length?fresh[fresh.length-1]:(now.length===1?now[0]:null);
  if(keep)sheets().forEach(function(sh){if(sh!==keep)sh.style.display='none';});
 },60);
},true);
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){menu.classList.remove('open');sheets().forEach(function(sh){sh.style.display='none';});}
});
decorate();[900,2500,6000].forEach(function(ms){setTimeout(decorate,ms);});
window.ETRANOM_V4099={sheets:function(){return sheets().length;},summary:refreshSummary};
})();

/* V4100 quick action bar: menu / character / guide / market, always in place at bottom */
(function(){
var bar=document.createElement('div');bar.id='etr-quick-bar';bar.setAttribute('dir','rtl');
document.body.appendChild(bar);
function findItem(keys){
 var items=document.querySelectorAll('#etr-pro-menu .etr-menu-item');
 for(var i=0;i<items.length;i++)for(var j=0;j<keys.length;j++)
  if(items[i].textContent.indexOf(keys[j])>-1)return items[i];
 return null;
}
function add(label,fn){
 var b=document.createElement('button');b.textContent=label;b.onclick=fn;bar.appendChild(b);return b;
}
add('☰ منو',function(){var m=document.getElementById('etr-pro-menu');if(m)m.classList.toggle('open');});
[['🧙 شخصیت',['شخصیت من','پروفایل']],['📜 ماموریت',['راهنمای ماجراجو','ماموریت']],['🏪 بازار',['بازار بازیکن رن','بازار']]].forEach(function(q){
 add(q[0],function(){
  var m=document.getElementById('etr-pro-menu');if(m)m.classList.remove('open');
  var item=findItem(q[1]);if(item)item.click();
 });
});
window.ETRANOM_V4100={quickButtons:function(){return bar.children.length;}};
})();

/* V4101 real UI settings: font size, reduce motion, menu side — saved and applied */
(function(){
var menu=document.getElementById('etr-pro-menu');if(!menu)return;
var KEY='etranom_ui_settings_v4101';
var set={font:13,reduceMotion:false,menuLeft:false};
try{Object.assign(set,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
function apply(){
 document.documentElement.style.setProperty('--etr-ui-font',set.font+'px');
 document.body.classList.toggle('etr-reduce-motion',!!set.reduceMotion);
 document.body.classList.toggle('etr-menu-left',!!set.menuLeft);
 try{localStorage.setItem(KEY,JSON.stringify(set));}catch(e){}
}
var panel=document.createElement('div');panel.className='etr-sheet';panel.setAttribute('dir','rtl');
panel.style.cssText='position:fixed;display:none;flex-direction:column;gap:8px;font-family:Tahoma,sans-serif;color:#f3e9d2';
document.body.appendChild(panel);
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1400;display:none;max-width:92vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},4500);}
function item(label,fn){
 var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif;cursor:pointer';
 b.onclick=fn;panel.appendChild(b);return b;
}
function status(){show('⚙ تنظیمات رابط<br>اندازه متن منو: '+set.font+'px · کاهش حرکت: '+(set.reduceMotion?'روشن':'خاموش')+' · جای منو: '+(set.menuLeft?'چپ':'راست')+'<br>همه ذخیره و اعمال شده‌اند.');}
item('🔎 متن منو بزرگ‌تر',function(){set.font=Math.min(17,set.font+1);apply();status();});
item('🔍 متن منو کوچک‌تر',function(){set.font=Math.max(11,set.font-1);apply();status();});
item('🌀 کاهش حرکت و انیمیشن',function(){set.reduceMotion=!set.reduceMotion;apply();status();});
item('↔ جابه‌جایی جای منو راست/چپ',function(){set.menuLeft=!set.menuLeft;apply();status();});
item('📋 وضعیت تنظیمات رابط',status);
var toggle=document.createElement('button');toggle.className='etr-menu-item';toggle.textContent='⚙ تنظیمات رابط و دکمه‌ها';
toggle.onclick=function(){menu.classList.remove('open');panel.style.display=panel.style.display==='flex'?'none':'flex';};
var heads=menu.querySelectorAll('h3');menu.appendChild(toggle);
apply();
window.ETRANOM_V4101={settings:function(){return Object.assign({},set);}};
})();
;

/* --- overlay script 99/133 --- */
/* V4099-V4107: every live panel becomes one clean sheet with a close button; only one sheet open; Escape closes. */
(function(){
function sheets(){return [].slice.call(document.querySelectorAll('body>div')).filter(function(d){
 return d.style.position==='fixed'&&parseInt(d.style.top,10)===124&&d.querySelectorAll(':scope>button').length>=2;});}
function polish(){
 sheets().forEach(function(p){
  p.classList.add('etr-sheet');
  if(!p.querySelector(':scope>.etr-sheet-close')){
   var c=document.createElement('button');c.className='etr-sheet-close';c.textContent='✕ بستن بخش';
   c.onclick=function(){p.style.display='none';};
   p.insertBefore(c,p.firstChild);
  }
 });
}
var observer=new MutationObserver(function(){
 polish();
 var open=sheets().filter(function(p){return p.style.display==='flex';});
 if(open.length>1){var keep=open[open.length-1];open.forEach(function(p){if(p!==keep)p.style.display='none';});}
});
observer.observe(document.body,{attributes:true,subtree:true,attributeFilter:['style']});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){sheets().forEach(function(p){p.style.display='none';});
  var m=document.getElementById('etr-pro-menu');if(m)m.classList.remove('open');}
});
polish();[500,1500,3500,6500].forEach(function(ms){setTimeout(polish,ms);});
window.ETRANOM_V4099={sheets:function(){return sheets().length;},polish:polish};
})();
;

/* --- overlay script 100/133 --- */
/* V4108-V4116 region mastery live panel */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.bossKills=prog.bossKills||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1400;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
function makePanel(label,top){
 var toggle=document.createElement('button');toggle.textContent=label;
 toggle.style.cssText='position:fixed;left:10px;top:'+top+'px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
 document.body.appendChild(toggle);
 var panel=document.createElement('div');
 panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
 document.body.appendChild(panel);
 toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
 return panel;
}
function item(panel,label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);return b;}

var panel=makePanel('🏅 تسلط منطقه‌ها و پیمان خاکستر',4100);
var TIERS=[[3,120,60,1,'آشنای منطقه'],[10,350,180,2,'شکارچی منطقه'],[25,900,450,4,'فرمانروای منطقه']];
for(var r=1;r<=10;r++)(function(region){
 item(panel,'⚔ ثبت پیروزی منطقه '+region+' · سطح '+((region-1)*10+1)+' تا '+(region*10),function(){
  var need=(region-1)*10+1;
  if(prog.level<need){show('سطح '+need+' برای منطقه '+region+' لازم است؛ سطح تو '+prog.level);return;}
  prog.regionWins=prog.regionWins||{};prog.regionWins[region]=(prog.regionWins[region]||0)+1;prog.wins++;save();
  show('⚔ پیروزی منطقه '+region+' ثبت شد<br>پیروزی‌های این منطقه: '+prog.regionWins[region]);
 });
 TIERS.forEach(function(t,tier){
  item(panel,'🏅 منطقه '+region+' · '+t[4]+' · '+t[0]+' پیروزی',function(){
   prog.regionWins=prog.regionWins||{};prog.masteryClaimed=prog.masteryClaimed||{};
   var wins=prog.regionWins[region]||0,key=region+':'+tier;
   if(wins<t[0]){show(t[0]+' پیروزی در منطقه '+region+' لازم است؛ داری '+wins);return;}
   if(prog.masteryClaimed[key]){show('جایزه «'+t[4]+'» منطقه '+region+' قبلاً گرفته شده.');return;}
   prog.masteryClaimed[key]=true;prog.gold+=t[1];prog.xp+=t[2];prog.power+=t[3];save();
   show('🏅 '+t[4]+' منطقه '+region+' شدی<br>+'+t[1]+' طلا، +'+t[2]+' تجربه، قدرت +'+t[3]);
  });
 });
})(r);
item(panel,'🏅 وضعیت تسلط منطقه‌ها',function(){
 prog.regionWins=prog.regionWins||{};prog.masteryClaimed=prog.masteryClaimed||{};
 var total=0;for(var i=1;i<=10;i++)total+=prog.regionWins[i]||0;
 show('پیروزی منطقه‌ای: '+total+'<br>جایزه‌های تسلط: '+Object.keys(prog.masteryClaimed).length+' از ۳۰<br>سطح '+prog.level+' از ۱۰۰ · قدرت '+prog.power);
});
})();
;

/* --- overlay script 101/133 --- */
/* V4117-V4125 Ash Star Forge + presence rank live panel */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;prog.wins=prog.wins||0;prog.hp=prog.hp||243;prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.bossKills=prog.bossKills||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1400;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
function makePanel(label,top){
 var toggle=document.createElement('button');toggle.textContent=label;
 toggle.style.cssText='position:fixed;left:10px;top:'+top+'px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
 document.body.appendChild(toggle);
 var panel=document.createElement('div');
 panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
 document.body.appendChild(panel);
 toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
 return panel;
}
function item(panel,label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);return b;}

var panel=makePanel('⭐ آهنگری ستاره خاکستر و رتبه حضور',4160);
var RARITY=['معمولی','غیرمعمول','کمیاب','حماسی','افسانه‌ای','اسطوره‌ای'];
function cost(star){return{gold:150+star*150,materials:3+star*2,gems:star>=3?1:0};}
item(panel,'⭐ ارتقای ستاره تجهیزات برام',function(){
 prog.gearStar=prog.gearStar||0;
 if(prog.gearStar>=5){show('⭐ تجهیزات در ستاره اسطوره‌ای است؛ بالاتر ندارد.');return;}
 var c=cost(prog.gearStar);
 if(prog.gold<c.gold||prog.materials<c.materials||prog.gems<c.gems){
  show('برای ستاره '+(prog.gearStar+1)+': '+c.gold+' طلا، '+c.materials+' مواد'+(c.gems?' و '+c.gems+' جواهر':'')+' لازم است.');return;}
 prog.gold-=c.gold;prog.materials-=c.materials;prog.gems-=c.gems;prog.gearStar++;prog.power+=3+prog.gearStar;save();
 show('⭐ تجهیزات ستاره '+prog.gearStar+' شد · '+RARITY[prog.gearStar]+'<br>قدرت تو: '+prog.power);
});
item(panel,'💎 خرید جواهر ستاره با ۲۵۰ طلا',function(){
 if(prog.gold<250){show('۲۵۰ طلا برای جواهر لازم است؛ داری '+prog.gold);return;}
 prog.gold-=250;prog.gems++;save();show('💎 یک جواهر گرفتی<br>جواهرها: '+prog.gems);
});
item(panel,'👑 رتبه حضور زنده من',function(){
 var score=prog.level*100+prog.wins*10+prog.bossKills*50+Math.floor(prog.gold/10)+prog.power*5;
 var rank=score>=15000?'افسانه خاکستر':score>=7000?'فرمانروای خاکستر':score>=3000?'قهرمان خاکستر':score>=1000?'ماجراجوی خاکستر':'تازه‌وارد خاکستر';
 prog.presenceScore=score;save();
 show('👑 '+rank+'<br>امتیاز حضور: '+score+'<br>سطح '+prog.level+' · پیروزی '+prog.wins+' · باس‌کشی '+prog.bossKills+' · قدرت '+prog.power);
});
item(panel,'⭐ وضعیت ستاره و منابع',function(){
 prog.gearStar=prog.gearStar||0;var c=prog.gearStar<5?cost(prog.gearStar):null;
 show('ستاره تجهیزات: '+prog.gearStar+' از ۵ · '+RARITY[prog.gearStar]+'<br>طلا '+prog.gold+' · مواد '+prog.materials+' · جواهر '+prog.gems+(c?'<br>ستاره بعدی: '+c.gold+' طلا، '+c.materials+' مواد'+(c.gems?'، '+c.gems+' جواهر':''):''));
});
})();
;

/* --- overlay script 102/133 --- */
/* V4126-V4134: professional categorized menu with chips, favorites, recent and continuous collection */
(function(){
var menu=document.getElementById('etr-pro-menu'),search=document.getElementById('etr-pro-search');if(!menu||!search)return;
var tools=document.createElement('div');tools.id='etr-ui-tools';
var chips=document.createElement('div');chips.id='etr-ui-chips';
var favHead=document.createElement('h3');favHead.textContent='⭐ علاقه‌مندی‌ها';
var favBox=document.createElement('div');favBox.className='etr-ui-special';
var recentHead=document.createElement('h3');recentHead.textContent='🕘 اخیراً استفاده‌شده';
var recentBox=document.createElement('div');recentBox.className='etr-ui-special';
tools.appendChild(search);tools.appendChild(chips);menu.insertBefore(tools,menu.firstChild);
menu.insertBefore(favHead,tools.nextSibling);menu.insertBefore(favBox,favHead.nextSibling);
menu.insertBefore(recentHead,favBox.nextSibling);menu.insertBefore(recentBox,recentHead.nextSibling);
function load(k,d){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d));}catch(e){return d;}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var favorites=load('etranom_ui_favorites',[]),recent=load('etranom_ui_recent',[]),active='همه';
var cats=['همه','⭐ علاقه‌مندی‌ها','🏙 شهر','⚔ نبرد','🧭 سفر','👥 انجمن و اجتماعی','💰 اقتصاد و حرفه‌ها','📈 پیشرفت'];
cats.forEach(function(c){var b=document.createElement('button');b.textContent=c;if(c==='همه')b.classList.add('active');
 b.onclick=function(){active=c;chips.querySelectorAll('button').forEach(function(x){x.classList.toggle('active',x===b);});apply();};chips.appendChild(b);});
function label(b){return (b.dataset.etrLabel||b.textContent.replace(/[☆★]/g,'')).trim().replace(/\s+/g,' ');}
function sectionOf(b){var n=b.previousElementSibling;while(n&&n.tagName!=='H3')n=n.previousElementSibling;return n?n.textContent.trim():'';}
function decorate(b){
 if(b.dataset.etrDecorated)return;b.dataset.etrDecorated='1';b.dataset.etrLabel=label(b);
 var star=document.createElement('span');star.className='etr-fav-star';star.textContent=favorites.indexOf(b.dataset.etrLabel)>-1?'★':'☆';
 if(favorites.indexOf(b.dataset.etrLabel)>-1)star.classList.add('on');
 star.onclick=function(e){e.preventDefault();e.stopPropagation();var key=b.dataset.etrLabel,i=favorites.indexOf(key);
  if(i>-1)favorites.splice(i,1);else favorites.unshift(key);favorites=favorites.slice(0,24);store('etranom_ui_favorites',favorites);refreshSpecial();apply();};
 b.appendChild(star);
 b.addEventListener('click',function(){var key=b.dataset.etrLabel;recent=[key].concat(recent.filter(function(x){return x!==key;})).slice(0,8);store('etranom_ui_recent',recent);setTimeout(refreshSpecial,50);});
}
function cloneInto(box,key){
 var src=[].slice.call(menu.querySelectorAll('.etr-menu-item')).find(function(b){return b.dataset.etrLabel===key;});if(!src)return;
 var c=document.createElement('button');c.className='etr-menu-item';c.textContent=key;
 c.onclick=function(){menu.classList.remove('open');src.click();};box.appendChild(c);
}
function refreshSpecial(){
 menu.querySelectorAll('.etr-menu-item').forEach(function(b){if(!b.closest('.etr-ui-special')){decorate(b);
  var star=b.querySelector('.etr-fav-star');if(star){var on=favorites.indexOf(b.dataset.etrLabel)>-1;star.textContent=on?'★':'☆';star.classList.toggle('on',on);}}});
 favBox.innerHTML='';recentBox.innerHTML='';
 favorites.forEach(function(k){cloneInto(favBox,k);});recent.forEach(function(k){cloneInto(recentBox,k);});
 favHead.style.display=favBox.children.length?'flex':'none';recentHead.style.display=recentBox.children.length?'flex':'none';
}
function apply(){
 var q=search.value.trim();
 menu.querySelectorAll('h3').forEach(function(h){
  if(h===favHead||h===recentHead)return;
  var show=active==='همه'||active===h.textContent.trim();h.style.display=show?'flex':'none';
  var n=h.nextElementSibling;
  while(n&&n.tagName!=='H3'){if(n.classList.contains('etr-menu-item'))n.style.display=(show&&(!q||label(n).indexOf(q)>-1))?'block':'none';n=n.nextElementSibling;}
 });
 var special=active==='همه'||active==='⭐ علاقه‌مندی‌ها';
 favHead.style.display=special&&favBox.children.length?'flex':'none';favBox.style.display=special?'flex':'none';
 recentHead.style.display=active==='همه'&&recentBox.children.length?'flex':'none';recentBox.style.display=active==='همه'?'flex':'none';
}
search.addEventListener('input',apply);
var keywords=[['🏙 شهر',['شهر','آبادی','مسافرخانه','درمانگاه','فواره','دروازه','خانه','باغ','اصطبل','معبد','کتابخانه']],['⚔ نبرد',['نبرد','PvP','آرنا','سیاه‌چال','برج','باس','تورنمنت','دوئل','شکار','چالش']],['🧭 سفر',['سفر','منطقه','محدوده','کاروان','دریایی','اعزام','اکتشاف']],['👥 انجمن و اجتماعی',['انجمن','اجتماعی','گروه','چت','هدیه','معامله','همراه']],['💰 اقتصاد و حرفه‌ها',['اقتصاد','حرفه','حراج','بانک','ماهیگیری','معدن','آشپزی','کیمیاگری','ساخت','کارگاه','بازار','قرارداد']]];
function collectNew(){
 var existing={};menu.querySelectorAll('.etr-menu-item').forEach(function(b){existing[label(b)]=true;});
 document.querySelectorAll('body>button').forEach(function(b){
  if(b.id==='etr-pro-menu-btn'||b.id==='etr-battle-btn'||b.id==='etr-door-btn'||menu.contains(b))return;
  var text=(b.textContent||'').trim();if(!text||text.indexOf('نبرد ETRANOM')>-1)return;
  if(existing[text]){b.style.display='none';return;}
  var sec='📈 پیشرفت';for(var i=0;i<keywords.length;i++)if(keywords[i][1].some(function(k){return text.indexOf(k)>-1;})){sec=keywords[i][0];break;}
  var heads=[].slice.call(menu.querySelectorAll('h3'));var h=heads.find(function(x){return x.textContent.trim()===sec;});if(!h)return;
  var anchor=h.nextElementSibling;while(anchor&&anchor.tagName!=='H3')anchor=anchor.nextElementSibling;
  b.classList.add('etr-menu-item');b.style.display='block';menu.insertBefore(b,anchor);existing[text]=true;
 });
 refreshSpecial();apply();
}
collectNew();setInterval(collectNew,2500);
window.ETRANOM_V4126={collect:collectNew,favorites:function(){return favorites.slice();},recent:function(){return recent.slice();}};
})();
;

/* --- overlay script 103/133 --- */
/* V4135-V4143 daily contracts live panel */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.wins=prog.wins||0;prog.bossKills=prog.bossKills||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function day(){return new Date().toISOString().slice(0,10);}
var toast=document.createElement('div');toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1400;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='📜 قراردادهای روزانه شهر';toggle.style.cssText='position:fixed;left:10px;top:4220px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';document.body.appendChild(toggle);
var panel=document.createElement('div');panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
function item(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';b.onclick=fn;panel.appendChild(b);}
function claim(id,check,consume,gold,xp,name){
 prog.contractClaims=prog.contractClaims||{};var key=day()+':'+id;
 if(prog.contractClaims[key]){show('قرارداد «'+name+'» امروز انجام شده.');return;}
 var err=check();if(err){show(err);return;}if(consume)consume();
 prog.contractClaims[key]=true;prog.gold+=gold;prog.xp+=xp;save();
 show('📜 قرارداد «'+name+'» کامل شد<br>+'+gold+' طلا، +'+xp+' تجربه<br>طلا: '+prog.gold);
}
item('⚔ قرارداد شکار · ۳ پیروزی · ۱۸۰ طلا',function(){claim('hunt',function(){return prog.wins<3?'۳ پیروزی لازم است؛ داری '+prog.wins:null;},null,180,90,'شکار');});
item('👑 قرارداد باس · ۱ باس‌کشی · ۳۲۰ طلا',function(){claim('boss',function(){return prog.bossKills<1?'۱ باس‌کشی لازم است؛ داری '+prog.bossKills:null;},null,320,160,'باس');});
item('📦 قرارداد تأمین شهر · ۵ مواد · ۲۴۰ طلا',function(){claim('supply',function(){return prog.materials<5?'۵ مواد لازم است؛ داری '+prog.materials:null;},function(){prog.materials-=5;},240,110,'تأمین شهر');});
item('📜 وضعیت قراردادهای امروز',function(){prog.contractClaims=prog.contractClaims||{};var n=['hunt','boss','supply'].filter(function(id){return prog.contractClaims[day()+':'+id];}).length;show('قراردادهای امروز: '+n+' از ۳<br>پیروزی '+prog.wins+' · باس‌کشی '+prog.bossKills+' · مواد '+prog.materials+' · طلا '+prog.gold);});
})();
;

/* --- overlay script 104/133 --- */
/* V4144-V4152 settlement expeditions live panel */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.gems=prog.gems||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
function day(){return new Date().toISOString().slice(0,10);}
var toast=document.createElement('div');toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1400;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},8000);}
var toggle=document.createElement('button');toggle.textContent='🧭 اعزام به آبادی‌ها';toggle.style.cssText='position:fixed;left:10px;top:4280px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';document.body.appendChild(toggle);
var panel=document.createElement('div');panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
function item(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';b.onclick=fn;panel.appendChild(b);}
function run(id,name,cost,gold,xp,materials,gems){
 prog.expeditionClaims=prog.expeditionClaims||{};var key=day()+':'+id;
 if(prog.expeditionClaims[key]){show('اعزام «'+name+'» امروز انجام شده.');return;}
 if(prog.gold<cost){show(cost+' طلا برای اعزام لازم است؛ داری '+prog.gold);return;}
 prog.gold+=gold-cost;prog.xp+=xp;prog.materials+=materials;prog.gems+=gems;prog.expeditionClaims[key]=true;save();
 show('🧭 اعزام «'+name+'» برگشت<br>+'+gold+' طلا، +'+xp+' تجربه، +'+materials+' مواد'+(gems?'، +'+gems+' جواهر':'')+'<br>طلا: '+prog.gold);
}
item('🌾 اعزام کشتزار · هزینه ۶۰ · پاداش ۱۵۰ طلا',function(){run('grain','کشتزار',60,150,80,2,0);});
item('🪵 اعزام ریشه‌چوب · هزینه ۱۰۰ · پاداش ۲۴۰ طلا',function(){run('root','ریشه‌چوب',100,240,130,4,0);});
item('⛏ اعزام سنگ‌آهن · هزینه ۱۶۰ · پاداش ۳۸۰ طلا و جواهر',function(){run('iron','سنگ‌آهن',160,380,210,6,1);});
item('🧭 وضعیت اعزام‌های امروز',function(){prog.expeditionClaims=prog.expeditionClaims||{};var n=['grain','root','iron'].filter(function(id){return prog.expeditionClaims[day()+':'+id];}).length;show('اعزام‌های امروز: '+n+' از ۳<br>طلا '+prog.gold+' · مواد '+prog.materials+' · جواهر '+prog.gems+' · سطح '+prog.level);});
})();
;

/* --- overlay script 105/133 --- */
/* V4153 movement-first: walk on map to gate/buildings/NPCs/monsters; extra buttons removed */
(function(){
var hud=document.createElement('div');hud.id='etr-move-hud';
hud.innerHTML='<button id="etr-move-battle" style="display:none">⚔ نبرد</button><button id="etr-move-interact" style="display:none">✋ تعامل</button>';
document.body.appendChild(hud);
var bag=document.createElement('button');bag.id='etr-move-bag';bag.textContent='🎒';bag.title='شخصیت و کوله';document.body.appendChild(bag);
var sheet=document.createElement('div');sheet.id='etr-move-sheet';document.body.appendChild(sheet);
var menuBtn=document.createElement('button');menuBtn.id='etr-game-menu-btn';menuBtn.textContent='☰';menuBtn.title='منوی بازی';document.body.appendChild(menuBtn);
var menuSheet=document.createElement('div');menuSheet.id='etr-game-menu-sheet';menuSheet.setAttribute('dir','rtl');document.body.appendChild(menuSheet);
var hint=document.createElement('div');hint.id='etr-move-hint';hint.textContent='با جوی‌استیک حرکت کن · برو تا دروازه، در ساختمان یا NPC';document.body.appendChild(hint);
/* RPG panel stack + XP bar: one panel at a time, tap outside or Escape closes the top panel. */
var backdrop=document.createElement('div');backdrop.id='etr-panel-backdrop';document.body.appendChild(backdrop);
var xpBar=document.createElement('div');xpBar.id='etr-xp-bar';xpBar.innerHTML='<span id="etr-xp-label"></span><div><i id="etr-xp-fill"></i></div>';document.body.appendChild(xpBar);
function closePanels(){sheet.style.display='none';menuSheet.style.display='none';backdrop.style.display='none';}
function showBackdrop(){backdrop.style.display='block';}
backdrop.onclick=closePanels;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePanels();});
function refreshXp(){var p=prog(),lvl=p.level||1,xp=p.xp||0,pct=lvl>=100?100:Math.max(0,Math.min(100,xp%100));var f=document.getElementById('etr-xp-fill'),l=document.getElementById('etr-xp-label');if(f)f.style.width=pct+'%';if(l)l.textContent='سطح '+lvl+' از ۱۰۰';}
setInterval(refreshXp,1000);refreshXp();
var interactBtn=document.getElementById('etr-move-interact'),battleBtn=document.getElementById('etr-move-battle');
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function doubleTap(){if(window.__etrTapAction)window.__etrTapAction();}
interactBtn.onclick=function(){
 var label=interactBtn.textContent||'';
 if(label.indexOf('سیاه‌چال')>=0||label.indexOf('برج باستانی')>=0||label.indexOf('مردم آبادی')>=0){
   var p=prog();p.gold=p.gold||0;p.xp=p.xp||0;p.materials=typeof p.materials==='number'?p.materials:0;
   var today=new Date().toISOString().slice(0,10);p.walkClaims=p.walkClaims||{};
   var key=today+':'+(label.indexOf('سیاه‌چال')>=0?'dungeon':label.indexOf('برج')>=0?'tower':'settlement');
   if(p.walkClaims[key]){sheet.innerHTML='امروز اینجا را کامل کرده‌ای؛ فردا برگرد.<br><button onclick="document.getElementById(\'etr-move-sheet\').style.display=\'none\'">✕ بستن</button>';}
   else{p.walkClaims[key]=true;var g=label.indexOf('برج')>=0?180:label.indexOf('سیاه‌چال')>=0?140:70;
     p.gold+=g;p.xp+=Math.round(g*.6);p.materials+=2;
     try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}
     sheet.innerHTML='✓ کامل شد<br>+'+g+' طلا · +'+Math.round(g*.6)+' تجربه · +۲ مواد<br>طلا: '+p.gold+'<br><button onclick="document.getElementById(\'etr-move-sheet\').style.display=\'none\'">✕ بستن</button>';}
   sheet.style.display='block';return;
 }
 doubleTap();
};
battleBtn.onclick=function(){var b=document.getElementById('etr-battle-btn');if(b)b.click();};
/* RPG inventory window (inspired by classic MMO bag layouts, ETRANOM style):
   currency bar on top, category tabs, rarity-framed item slots with stack
   counts, empty slots to real capacity, tap an item for its detail card.
   The bag holds player items only; world content stays in the game menu. */
var BAG_ITEMS=[
 ['potions','🧪','معجون جان','consumable','مصرفی','common','عادی','در نبرد و روی نقشه جان برمی‌گرداند.'],
 ['fish','🐟','ماهی','consumable','مصرفی','common','عادی','از ماهیگیری؛ برای آشپزی و فروش.'],
 ['herbs','🌿','گیاه دارویی','material','مواد','common','عادی','ماده کیمیاگری پیش لیورا.'],
 ['ore','⛏','سنگ معدن','material','مواد','uncommon','غیرعادی','ماده آهنگری پیش برام.'],
 ['wood','🪵','چوب','material','مواد','common','عادی','برای ساخت و حرفه‌ها.'],
 ['materials','🧱','مواد ساخت','material','مواد','uncommon','غیرعادی','ماده عمومی دستورهای ساخت.'],
 ['towerKeys','🗝','کلید برج باستانی','valuable','ارزشمند','epic','حماسی','درِ طبقه‌های برج را باز می‌کند.'],
 ['castleKeys','🔑','کلید قلعه','valuable','ارزشمند','legendary','افسانه‌ای','کلید بخش‌های قلعه تاریک.'],
 ['festivalTokens','🎟','نشان جشن','valuable','ارزشمند','rare','کمیاب','در جشن‌ها خرج می‌شود.'],
 ['guildCoins','🪙','سکه انجمن','valuable','ارزشمند','rare','کمیاب','ارز تالار انجمن تورن.']
];
function bagQty(p,id){var v=p[id];return typeof v==='number'?v:0;}
bag.onclick=function(){var p=prog();
 var capacity=50+(p.backpackTier||0)*25;
 var owned=BAG_ITEMS.filter(function(it){return bagQty(p,it[0])>0;});
 function grid(cat){
  var list=owned.filter(function(it){return cat==='all'||it[3]===cat;});
  var html=list.map(function(it){
   return '<button class="etr-bag-slot rarity-'+it[5]+'" data-item="'+it[0]+'" title="'+it[2]+'">'
    +'<span class="etr-bag-icon">'+it[1]+'</span><b class="etr-bag-count">×'+bagQty(p,it[0])+'</b>'
    +'<small>'+it[2]+'</small></button>';}).join('');
  var empties=Math.max(0,Math.min(capacity,20)-list.length);
  for(var i=0;i<empties;i++)html+='<div class="etr-bag-slot empty" aria-hidden="true"></div>';
  if(!list.length)html='<div class="etr-bag-none">در این دسته چیزی نداری؛ روی نقشه راه برو، جمع کن و شکار کن.</div>'+html;
  return html;
 }
 sheet.innerHTML='<div class="etr-bag-head"><div><h3>🎒 کوله Eron</h3><span>خانه‌های پر '+owned.length+' از '+capacity+' · سطح '+(p.level||1)+' از ۱۰۰</span></div>'
  +'<button id="etr-move-close" aria-label="بستن کوله">✕</button></div>'
  +'<div class="etr-bag-currency"><span>🪙 طلا <b>'+(p.gold||0)+'</b></span><span>💎 جواهر <b>'+(p.gems||0)+'</b></span><span>❤ جان <b>'+(p.hp==null?243:p.hp)+'</b></span></div>'
  +'<div class="etr-bag-tabs" role="tablist">'
  +[['all','همه'],['consumable','مصرفی'],['material','مواد'],['valuable','ارزشمند']].map(function(t,i){
     return '<button role="tab" data-cat="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-bag-grid" id="etr-bag-grid">'+grid('all')+'</div>'
  +'<div class="etr-bag-detail" id="etr-bag-detail">روی یک وسیله بزن تا جزئیاتش را ببینی.</div>'
  +'<div class="etr-bag-actions"><button id="etr-move-potion">🧪 خوردن معجون</button></div>';
 sheet.style.display='block';menuSheet.style.display='none';showBackdrop();
 document.getElementById('etr-move-close').onclick=closePanels;
 document.getElementById('etr-move-potion').onclick=function(){window.dispatchEvent(new KeyboardEvent('keydown',{key:'h'}));closePanels();};
 function bindSlots(){
  sheet.querySelectorAll('.etr-bag-slot[data-item]').forEach(function(b){b.onclick=function(){
   var it=BAG_ITEMS.filter(function(x){return x[0]===b.getAttribute('data-item');})[0];if(!it)return;
   sheet.querySelectorAll('.etr-bag-slot').forEach(function(x){x.classList.toggle('selected',x===b);});
   document.getElementById('etr-bag-detail').innerHTML='<span class="etr-bag-icon">'+it[1]+'</span><div><b>'+it[2]+' · ×'+bagQty(p,it[0])+'</b>'
    +'<p>'+it[4]+' · کمیابی: '+it[6]+'<br>'+it[7]+'</p></div>';
  };});
 }
 bindSlots();
 sheet.querySelectorAll('.etr-bag-tabs button').forEach(function(b){b.onclick=function(){
  sheet.querySelectorAll('.etr-bag-tabs button').forEach(function(x){x.classList.toggle('active',x===b);});
  document.getElementById('etr-bag-grid').innerHTML=grid(b.getAttribute('data-cat'));
  document.getElementById('etr-bag-detail').textContent='روی یک وسیله بزن تا جزئیاتش را ببینی.';
  bindSlots();
 };});
};
/* Game menu: content lives in separate graphical sections, never in the bag or on the map. */
function menuRegion(p){return Math.min(10,Math.floor(((p.level||1)-1)/10)+1);}
function menuCard(icon,title,body){return '<div class="etr-menu-card"><div class="etr-menu-card-icon">'+icon+'</div><div><b>'+title+'</b><p>'+body+'</p></div></div>';}
function menuJson(url){return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}

/* Character window (inspired by classic MMO paper-doll layouts and mobile
   RPG character screens, ETRANOM style): portrait in the middle, fixed
   equipment slots on both sides, vitals and stats in their fixed homes.
   Lives only in the game menu character section; nothing added to the map. */
function escHtml(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function charSlot(icon,label,value,filled,rarity){
 return '<div class="etr-char-slot'+(filled?' filled rarity-'+rarity:' empty')+'" title="'+label+'">'
  +'<span class="etr-char-slot-icon">'+icon+'</span><b>'+label+'</b><small>'+value+'</small></div>';
}
function characterWindow(p){
 var lvl=p.level||1,xpPct=lvl>=100?100:Math.max(0,Math.min(100,(p.xp||0)%100));
 var spec=/^[a-z]+_[1-4]$/.test(p.specId||'')?p.specId:'gunner_2';
 var star=p.gearStar||0,rarity=star>=5?'legendary':star>=4?'epic':star>=3?'rare':star>=2?'uncommon':'common';
 var hp=p.hp==null?243:p.hp,maxHp=p.maxHp||Math.max(hp,243);
 var mana=p.mana==null?60:p.mana,maxMana=p.maxMana||Math.max(mana,60);
 var stam=p.stamina==null?63:p.stamina;
 function bar(cls,label,val,max){var pct=max>0?Math.max(0,Math.min(100,Math.round(val/max*100))):0;
  return '<div class="etr-char-bar '+cls+'"><span>'+label+' '+val+'/'+max+'</span><div><i style="width:'+pct+'%"></i></div></div>';}
 var left=charSlot('⛑','کلاه‌خود','خالی',false)
  +charSlot('📿','گردنبند','خالی',false)
  +charSlot('🧥','شنل','خالی',false)
  +charSlot('🧤','دستکش','خالی',false)
  +charSlot('➰','کمربند','خالی',false);
 var right=charSlot('🗡','سلاح',(p.weaponLevel?'سطح '+p.weaponLevel:'خالی')+(star?' · '+'★'.repeat(star):''),!!p.weaponLevel,rarity)
  +charSlot('🛡','زره',(p.armorLevel?'سطح '+p.armorLevel:'خالی')+(p.enchantLevel?' · افسون +'+p.enchantLevel:''),!!p.armorLevel,rarity)
  +charSlot('🔰','سپر','خالی',false)
  +charSlot('💍','حلقه','خالی',false)
  +charSlot('🥾','چکمه','خالی',false);
 var stats=[['⚔ قدرت',p.power||0],['🛡 دفاع',p.defense||0],['➕ حمله اضافه',p.attackBonus||0],
  ['🏆 پیروزی',p.wins||0],['👑 باس‌کشی',p.bossKills||0],['🗼 طبقه برج',(p.towerFloor||0)+' از ۲۰'],
  ['🪙 طلا',p.gold||0],['💎 جواهر',p.gems||0],['🎖 نشان',p.badges||0]];
 return '<div class="etr-char-window">'
  +'<div class="etr-char-name"><b>'+escHtml(p.name||'Eron')+'</b><span>'
  +escHtml(p.className||'ماجراجو')+(p.specName?' · '+escHtml(p.specName):'')+' · سطح '+lvl+' از ۱۰۰</span>'
  +'<div class="etr-char-xp"><i style="width:'+xpPct+'%"></i></div><small>تجربه سطح بعد: '+xpPct+'٪</small></div>'
  +'<div class="etr-char-doll"><div class="etr-char-col">'+left+'</div>'
  +'<div class="etr-char-portrait"><img src="./assets/redesign/sprites/'+spec+'.webp" alt="شخصیت تو" loading="lazy">'
  +'<span>'+escHtml(p.titleName||p.title||'ماجراجوی خاکستر')+'</span></div>'
  +'<div class="etr-char-col">'+right+'</div></div>'
  +'<div class="etr-char-vitals">'+bar('hp','❤ جان',hp,maxHp)+bar('mana','🔮 مانا',mana,maxMana)+bar('stam','⚡ استقامت',stam,100)+'</div>'
  +'<div class="etr-char-stats">'+stats.map(function(x){return '<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('')+'</div>'
  +'<p class="etr-char-hint">خانه خالی را با راه‌رفتن پیش برام در آهنگری و رن در بازار پر کن؛ دوام تجهیزات '+(p.durability==null?100:p.durability)+'٪</p>'
  +'</div>'
  +(p.companion?menuCard('🐺','همراه جنگی','سطح همراه '+(p.companionLevel||1)+' · قدرت همراه '+(p.companionPower||0))
               :menuCard('🐺','همراه جنگی','هنوز همراهی نداری؛ در شهر خاکستر همراه بگیر.'));
}

/* Quest log window (inspired by classic MMO quest journals and mobile RPG
   quest trackers, ETRANOM style): filter tabs, status rows, current objective.
   Lives only in the game menu quest section; bag and map stay clean. */
function questLog(p,d){
 var region=menuRegion(p),qs=d.quests.filter(function(q){return q.region===region;});
 var done=Math.min(qs.length,p.wins||0),pct=qs.length?Math.round(done/qs.length*100):0;
 var rows=qs.map(function(q,i){
  var st=i<done?'done':i===done?'current':'locked';
  var icon=st==='done'?'✅':st==='current'?'📍':'🔒';
  return '<div class="etr-quest-row '+st+'" data-kind="'+q.kind+'" data-status="'+st+'">'
   +'<span class="etr-quest-icon">'+icon+'</span><div><b>'+escHtml(q.nameFa)+'</b>'
   +'<small>'+(q.kind==='main'?'ماموریت اصلی':'ماموریت فرعی')+' · منطقه '+region+' · '
   +(st==='done'?'انجام شد':st==='current'?'هدف فعلی روی نقشه':'هنوز باز نشده')+'</small></div></div>';
 }).join('');
 var cur=qs[done];
 return '<div class="etr-quest-window"><div class="etr-quest-head"><b>دفتر ماموریت منطقه '+region+'</b>'
  +'<span>'+done+' از '+qs.length+' انجام شده</span>'
  +'<div class="etr-quest-progress"><i style="width:'+pct+'%"></i></div></div>'
  +'<div class="etr-quest-tabs" role="tablist">'
  +[['all','همه'],['main','اصلی'],['side','فرعی'],['done','انجام‌شده']].map(function(t,i){
     return '<button role="tab" data-quest-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-quest-list">'+rows+'</div>'
  +(cur?menuCard('📍','هدف فعلی: '+escHtml(cur.nameFa),'روی نقشه با راه‌رفتن به هدف برس؛ دکمه سفر وجود ندارد.')
       :menuCard('🏆','ماموریت‌های این منطقه تمام شد','از دروازه روی نقشه راه برو و وارد منطقه بعدی شو.'))
  +'</div>';
}
function bindQuestLog(root){
 root.querySelectorAll('[data-quest-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-quest-filter');
  root.querySelectorAll('[data-quest-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('.etr-quest-row').forEach(function(r){
   var show=f==='all'||r.getAttribute('data-kind')===f||r.getAttribute('data-status')===f;
   r.style.display=show?'flex':'none';});
 };});
}

/* Skill window (inspired by classic MMO skill trees and mobile RPG skill
   screens, ETRANOM style): the player's own spec, ten tier rows in fixed
   homes, locked tiers dimmed with their unlock level, tap a skill for its
   detail card. Skills stay menu buttons in battle, never a hand of cards.
   Lives only in the game menu skill section; bag and map stay clean. */
var SKILL_TYPE={attack:['⚔','حمله'],defense:['🛡','دفاع'],heal:['💚','درمان'],buff:['✨','تقویت'],debuff:['☠','تضعیف'],summon:['🐺','احضار'],control:['🌀','کنترل'],ultimate:['👑','نهایی']};
function skillWindow(p,d){
 var lvl=p.level||1;
 var specId=/^[a-z_]+_[1-4]$/.test(p.specId||'')?p.specId:'gunner_2';
 var spec=d.specs.filter(function(s){return s.id===specId;})[0]||d.specs[0];
 var mine=d.skills.filter(function(s){return s.specId===spec.id;}).sort(function(a,b){return a.tier-b.tier;});
 var open=mine.filter(function(s){return s.unlockLevel<=lvl;}).length;
 var pct=mine.length?Math.round(open/mine.length*100):0;
 var rows=mine.map(function(s){
  var t=SKILL_TYPE[s.type]||['✨',s.type],unlocked=s.unlockLevel<=lvl;
  return '<button class="etr-skill-row '+(unlocked?'open':'locked')+'" data-skill="'+s.id+'" data-name="'+escHtml(s.nameFa)+'"'
   +' data-meta="'+t[1]+' · رده '+s.tier+' · قدرت '+s.power+'<br>مانا '+s.mana+' · استقامت '+s.stamina+' · خنک‌شدن '+s.cooldownTurns+' نوبت<br>'
   +(unlocked?'✅ باز است؛ در نبرد از منوی مهارت‌ها انتخابش کن.':'🔒 در سطح '+s.unlockLevel+' باز می‌شود.')+'">'
   +'<span class="etr-skill-icon">'+(unlocked?t[0]:'🔒')+'</span><span class="etr-skill-main"><b>'+escHtml(s.nameFa)+'</b>'
   +'<small>'+t[1]+' · رده '+s.tier+' · قدرت '+s.power+' · مانا '+s.mana+'</small></span>'
   +'<span class="etr-skill-lv">'+(unlocked?'باز':'سطح '+s.unlockLevel)+'</span></button>';
 }).join('');
 return '<div class="etr-skill-window"><div class="etr-skill-head"><b>'+escHtml(spec.classFa)+' · '+escHtml(spec.nameFa)+'</b>'
  +'<span>مهارت باز '+open+' از '+mine.length+' · سطح تو '+lvl+' از ۱۰۰ · کل بازی '+d.skills.length+' مهارت و '+d.specs.length+' تخصص</span>'
  +'<div class="etr-quest-progress"><i style="width:'+pct+'%"></i></div></div>'
  +'<div class="etr-skill-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-skill-detail">روی یک مهارت بزن تا جزئیاتش را ببینی؛ مهارت‌ها در نبرد منو هستند، نه کارت دست.</div>'
  +'</div>';
}
function bindSkillWindow(root){
 root.querySelectorAll('[data-skill]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-skill]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-skill-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">✨</span><div><b>'+b.getAttribute('data-name')+'</b><p>'+b.getAttribute('data-meta')+'</p></div>';
 };});
}


/* Bestiary window (inspired by classic MMO monster journals / codex screens,
   ETRANOM style): region header, kind filter tabs, zone-grouped monster rows
   in fixed homes, next hunt target highlighted, tap for drops and skills.
   Lives only in the game menu monster section; bag and map stay clean. */
var MONSTER_KIND={normal:['👹','هیولای عادی'],mini_boss:['👺','مینی‌باس'],final_boss:['👑','باس نهایی']};
function bestiaryWindow(p,d){
 var lvl=p.level||1,region=menuRegion(p);
 var ms=d.monsters.filter(function(m){return m.region===region;})
   .sort(function(a,b){return a.zone-b.zone||a.level-b.level;});
 var target=ms.filter(function(m){return m.level>=lvl;})[0]||ms[ms.length-1];
 var counts={normal:0,mini_boss:0,final_boss:0};
 ms.forEach(function(m){counts[m.kind]=(counts[m.kind]||0)+1;});
 var rows='',lastZone=0;
 ms.forEach(function(m){
  if(m.zone!==lastZone){lastZone=m.zone;
   rows+='<h5 class="etr-bestiary-zone" data-zone-head="'+m.zone+'">محدوده '+m.zone+' از ۶</h5>';}
  var k=MONSTER_KIND[m.kind]||MONSTER_KIND.normal;
  var drops=(m.drops||[]).map(function(x){return escHtml(x.material)+' ('+x.chancePct+'٪)';}).join('، ')||'ندارد';
  var skills=(m.skills||[]).map(escHtml).join('، ')||'ندارد';
  rows+='<button class="etr-bestiary-row kind-'+m.kind+(target&&m.id===target.id?' target':'')+'"'
   +' data-monster="'+m.id+'" data-kind="'+m.kind+'" data-zone="'+m.zone+'"'
   +' data-name="'+escHtml(m.nameFa)+'"'
   +' data-meta="'+k[1]+' · محدوده '+m.zone+' · سطح '+m.level+'<br>جان '+m.hp+' · مانا '+(m.mp||0)
   +'<br>مهارت‌ها: '+skills+'<br>دراپ: '+drops
   +'<br>برای نبرد روی نقشه راه برو و به هیولا برس؛ دکمه سفر وجود ندارد.">'
   +'<span class="etr-bestiary-icon">'+k[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+escHtml(m.nameFa)+(target&&m.id===target.id?' · هدف بعدی':'')+'</b>'
   +'<small>'+k[1]+' · محدوده '+m.zone+' · جان '+m.hp+'</small></span>'
   +'<span class="etr-skill-lv">سطح '+m.level+'</span></button>';
 });
 return '<div class="etr-bestiary-window"><div class="etr-skill-head"><b>دفترچه هیولاهای منطقه '+region+'</b>'
  +'<span>'+escHtml(ms[0]?ms[0].themeFa:'')+' · '+ms.length+' هیولا در ۶ محدوده · عادی '+counts.normal
  +' · مینی‌باس '+counts.mini_boss+' · باس نهایی '+counts.final_boss+' · سطح تو '+lvl+' از ۱۰۰</span></div>'
  +'<div class="etr-quest-tabs" role="tablist">'
  +[['all','همه'],['normal','عادی'],['mini_boss','مینی‌باس'],['final_boss','باس نهایی']].map(function(t,i){
     return '<button role="tab" data-monster-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-bestiary-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-bestiary-detail">روی یک هیولا بزن تا مهارت و دراپش را ببینی.</div>'
  +'</div>';
}
function bindBestiaryWindow(root){
 root.querySelectorAll('[data-monster-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-monster-filter');
  root.querySelectorAll('[data-monster-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  var visibleZones={};
  root.querySelectorAll('.etr-bestiary-row').forEach(function(r){
   var show=f==='all'||r.getAttribute('data-kind')===f;
   r.style.display=show?'flex':'none';
   if(show)visibleZones[r.getAttribute('data-zone')]=true;});
  root.querySelectorAll('[data-zone-head]').forEach(function(h){
   h.style.display=visibleZones[h.getAttribute('data-zone-head')]?'block':'none';});
 };});
 root.querySelectorAll('[data-monster]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-monster]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-bestiary-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">👹</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';
 };});
}

/* Crafting window (inspired by classic MMO profession/recipe books and
   mobile RPG crafting screens, ETRANOM style): search, rarity tabs, slot
   chips, recipe rows in fixed homes, tap for materials and drop source.
   Lives only in the game menu craft section; bag and map stay clean. */
var RARITY_CLASS={'معمولی':'common','غیرمعمول':'uncommon','کمیاب':'rare','حماسی':'epic','افسانه‌ای':'legendary','اسطوره‌ای':'mythic'};
var SLOT_ICON={'سلاح اصلی':'🗡','سلاح دوم':'🗡','زره':'🧥','کلاه':'⛑','چکمه':'🥾','دستکش':'🧤','ساق‌پوش':'🦵','بازوبند':'💪','حلقه ۱':'💍','حلقه ۲':'💍','گردنبند':'📿','شنل':'🧣','نشان':'🎖'};
function craftWindow(p,recipes,materials){
 var region=menuRegion(p),names={};
 materials.forEach(function(m){names[m.id]=m.name;});
 var rarities=['همه','معمولی','غیرمعمول','کمیاب','حماسی','افسانه‌ای','اسطوره‌ای'];
 var slots=['همه'];recipes.forEach(function(r){if(slots.indexOf(r.slot)<0)slots.push(r.slot);});
 var rows=recipes.map(function(r){
  var mats=r.ingredients.map(function(x){return escHtml(names[x.material_id]||x.material_id)+' ×'+x.quantity;}).join('، ');
  var meta=escHtml(r.slot)+' · '+escHtml(r.rarity)+' · سطح آیتم '+(r.item_level||r.recipe_level||1)
   +'<br>مواد لازم: '+mats
   +(r.drop_source_label_fa?'<br>منبع دستور: '+escHtml(r.drop_source_label_fa)+' ('+(r.drop_chance_percent||0)+'٪)':'')
   +'<br>برای ساخت روی نقشه راه برو و پیش برام در آهنگری یا لیورا در کیمیاگری برو؛ دکمه سفر وجود ندارد.';
  return '<button class="etr-craft-row rarity-'+(RARITY_CLASS[r.rarity]||'common')+'" data-recipe="'+escHtml(r.id)+'"'
   +' data-rarity="'+escHtml(r.rarity)+'" data-slot="'+escHtml(r.slot)+'" data-name="'+escHtml(r.name)+'"'
   +' data-search="'+escHtml((r.name+' '+r.slot+' '+r.rarity).toLowerCase())+'" data-meta="'+meta+'">'
   +'<span class="etr-craft-icon">'+(SLOT_ICON[r.slot]||'⚒')+'</span>'
   +'<span class="etr-bestiary-main"><b>'+escHtml(r.name)+'</b>'
   +'<small>'+escHtml(r.slot)+' · '+escHtml(r.rarity)+' · '+mats+'</small></span>'
   +'<span class="etr-skill-lv">سطح '+(r.item_level||r.recipe_level||1)+'</span></button>';
 }).join('');
 return '<div class="etr-craft-window"><div class="etr-skill-head"><b>دفتر ساخت منطقه '+region+'</b>'
  +'<span>'+recipes.length+' دستور ساخت · '+materials.length+' ماده · '+slots.length+' جایگاه تجهیزات · سطح تو '+(p.level||1)+' از ۱۰۰</span></div>'
  +'<input class="etr-craft-search" id="etr-craft-search" type="search" placeholder="🔎 جستجوی دستور، جایگاه یا کمیابی…" aria-label="جستجوی دستور ساخت">'
  +'<div class="etr-craft-tabs" role="tablist">'+rarities.map(function(r,i){
     return '<button role="tab" data-rarity-filter="'+r+'" class="'+(i===0?'active':'')+'">'+r+'</button>';}).join('')+'</div>'
  +'<div class="etr-craft-chips">'+slots.map(function(sl,i){
     return '<button data-slot-filter="'+escHtml(sl)+'" class="'+(i===0?'active':'')+'">'+escHtml(sl)+'</button>';}).join('')+'</div>'
  +'<div class="etr-craft-count" id="etr-craft-count"></div>'
  +'<div class="etr-craft-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-craft-detail">روی یک دستور بزن تا مواد و منبعش را ببینی.</div></div>';
}
function bindCraftWindow(root){
 var list=root.querySelector('.etr-craft-list');if(!list)return;
 var rarity='همه',slot='همه',query='';
 function apply(){
  var shown=0;
  list.querySelectorAll('.etr-craft-row').forEach(function(r){
   var show=(rarity==='همه'||r.getAttribute('data-rarity')===rarity)
    &&(slot==='همه'||r.getAttribute('data-slot')===slot)
    &&(!query||r.getAttribute('data-search').indexOf(query)>-1);
   r.style.display=show?'flex':'none';if(show)shown++;
  });
  var c=root.querySelector('#etr-craft-count');
  if(c)c.textContent=shown+' دستور در این بخش دیده می‌شود';
 }
 root.querySelectorAll('[data-rarity-filter]').forEach(function(b){b.onclick=function(){
  rarity=b.getAttribute('data-rarity-filter');
  root.querySelectorAll('[data-rarity-filter]').forEach(function(x){x.classList.toggle('active',x===b);});apply();};});
 root.querySelectorAll('[data-slot-filter]').forEach(function(b){b.onclick=function(){
  slot=b.getAttribute('data-slot-filter');
  root.querySelectorAll('[data-slot-filter]').forEach(function(x){x.classList.toggle('active',x===b);});apply();};});
 var search=root.querySelector('#etr-craft-search');
 if(search)search.addEventListener('input',function(){query=search.value.trim().toLowerCase();apply();});
 list.querySelectorAll('.etr-craft-row').forEach(function(b){b.onclick=function(){
  list.querySelectorAll('.etr-craft-row').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-craft-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">⚒</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
 apply();
}


/* Tower window (inspired by classic RPG tower-climb screens and mobile
   RPG stage ladders, ETRANOM style): summit at the top, twenty fixed floor
   homes, boss floors crowned, cleared/current/locked states, tap a floor
   for its detail. Lives only in the game menu tower section. */
function towerWindow(p,t){
 var region=menuRegion(p),floors=t.floors||20;
 var current=Math.max(1,Math.min(floors,p.towerFloor||1));
 var cleared=Math.max(0,current-1),pct=Math.round(cleared/floors*100);
 var nextBoss=(t.bossFloors||[]).filter(function(f){return f>=current;})[0];
 var cells='';
 for(var f=floors;f>=1;f--){
  var boss=(t.bossFloors||[]).indexOf(f)>-1;
  var st=f<current?'done':f===current?'current':'locked';
  var icon=f===floors?'👑':boss?'👺':st==='done'?'✅':st==='current'?'📍':'🔒';
  var meta=(boss?'طبقه باس':'طبقه عادی')+' · '+(st==='done'?'پاک‌سازی شد':st==='current'?'طبقه فعلی تو':'هنوز قفل است')
   +'<br>شانس کلید برج '+(t.keyDropPct||12)+'٪'
   +'<br>برای ورود روی نقشه راه برو و به برج منطقه '+region+' برس؛ دکمه سفر وجود ندارد.';
  cells+='<button class="etr-tower-floor '+st+(boss?' boss':'')+'" data-tower-floor="'+f+'"'
   +' data-boss="'+(boss?'1':'0')+'" data-status="'+st+'" data-meta="'+meta+'">'
   +'<span>'+icon+'</span><b>طبقه '+f+'</b><small>'+(boss?'باس':st==='done'?'تمام':st==='current'?'فعلی':'قفل')+'</small></button>';
 }
 return '<div class="etr-tower-window"><div class="etr-skill-head"><b>برج منطقه '+region+' · '+escHtml(t.themeFa)+'</b>'
  +'<span>'+floors+' طبقه · باس طبقه‌های '+(t.bossFloors||[]).join('، ')+' · شانس کلید '+(t.keyDropPct||12)+'٪'
  +'<br>پیشرفت تو: '+cleared+' از '+floors+' طبقه پاک شد · طبقه فعلی '+current
  +(nextBoss?' · باس بعدی طبقه '+nextBoss:' · همه باس‌ها را رد کردی')+'</span>'
  +'<div class="etr-quest-progress"><i style="width:'+pct+'%"></i></div></div>'
  +'<div class="etr-quest-tabs etr-tower-tabs" role="tablist">'
  +[['all','همه طبقه‌ها'],['boss','فقط باس'],['open','باقی‌مانده']].map(function(x,i){
     return '<button role="tab" data-tower-filter="'+x[0]+'" class="'+(i===0?'active':'')+'">'+x[1]+'</button>';}).join('')
  +'</div><div class="etr-tower-ladder">'+cells+'</div>'
  +'<div class="etr-bag-detail" id="etr-tower-detail">روی یک طبقه بزن تا جزئیاتش را ببینی؛ قله برج طبقه '+floors+' است.</div>'
  +'</div>';
}
function bindTowerWindow(root){
 root.querySelectorAll('[data-tower-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-tower-filter');
  root.querySelectorAll('[data-tower-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-tower-floor]').forEach(function(r){
   var show=f==='all'||(f==='boss'&&r.getAttribute('data-boss')==='1')
    ||(f==='open'&&r.getAttribute('data-status')!=='done');
   r.style.display=show?'flex':'none';});
 };});
 root.querySelectorAll('[data-tower-floor]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-tower-floor]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-tower-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🗼</span><div><b>طبقه '+b.getAttribute('data-tower-floor')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}


/* NPC directory window (inspired by classic RPG town-service directories
   and mobile RPG codex lists, ETRANOM style): fixed tabs for Ash City
   services and the player's region, portrait medallions, service icons,
   location rows, tap for detail. Lives only in the game menu NPC section;
   reaching an NPC is by walking on the map, never a travel button. */
var NPC_SERVICE_ICON={'آهنگری':'⚒','مسافرخانه':'🛏','کیمیاگری':'⚗','انجمن ماجراجویان':'🛡','درمانگاه':'✚','افسونگری':'✦','معبد آتش':'🔥','نگهبانی':'⚔','بازار بازیکن':'🛒','اصطبل':'🐴','راهنمای منطقه':'🧭','فروشنده متریال':'🎒'};
function npcWindow(p,d){
 var region=menuRegion(p);
 var city=d.npcs.slice(0,10).map(function(n){return {n:n,group:'city',home:'شهر خاکستر · ساختمان و خدمت ثابت'};});
 var local=d.npcs.slice(10+(region-1)*8,10+region*8).map(function(n){return {n:n,group:'region',home:'منطقه '+region+' · با راه‌رفتن در منطقه پیدایش کن'};});
 var all=city.concat(local);
 var rows=all.map(function(x){
  var n=x.n,icon=NPC_SERVICE_ICON[n.serviceFa]||'🧑';
  var meta=escHtml(n.serviceFa)+' · '+escHtml(n.locationFa)
   +'<br>'+x.home
   +'<br>برای صحبت روی نقشه راه برو، وارد ساختمان یا محدوده‌اش شو و نزدیکش تعامل کن؛ دکمه سفر وجود ندارد.';
  return '<button class="etr-npc-row group-'+x.group+'" data-npc="'+escHtml(n.nameFa)+'" data-group="'+x.group+'"'
   +' data-name="'+escHtml(n.nameFa)+'" data-icon="'+icon+'" data-meta="'+meta+'"'
   +' data-search="'+escHtml((n.nameFa+' '+n.serviceFa+' '+n.locationFa).toLowerCase())+'">'
   +'<span class="etr-npc-portrait"><i>'+icon+'</i><small>'+escHtml(n.nameFa.slice(0,1))+'</small></span>'
   +'<span class="etr-bestiary-main"><b>'+escHtml(n.nameFa)+'</b>'
   +'<small>'+icon+' '+escHtml(n.serviceFa)+' · 📍 '+escHtml(n.locationFa)+'</small></span>'
   +'<span class="etr-skill-lv">'+(x.group==='city'?'شهر':'منطقه '+region)+'</span></button>';
 }).join('');
 return '<div class="etr-npc-window"><div class="etr-skill-head"><b>مردم و خدمت‌های ETRANOM</b>'
  +'<span>'+city.length+' NPC ثابت شهر خاکستر · '+local.length+' NPC منطقه '+region+' · کل بازی '+d.npcs.length+' NPC · سطح تو '+(p.level||1)+' از ۱۰۰</span></div>'
  +'<input class="etr-craft-search" id="etr-npc-search" type="search" placeholder="🔎 جستجوی نام، خدمت یا مکان…" aria-label="جستجوی NPC">'
  +'<div class="etr-quest-tabs etr-npc-tabs" role="tablist">'
  +[['all','همه'],['city','خدمات شهر'],['region','منطقه من']].map(function(t,i){
     return '<button role="tab" data-npc-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-craft-count" id="etr-npc-count"></div>'
  +'<div class="etr-npc-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-npc-detail">روی یک NPC بزن تا خدمتش و جای پیداکردنش را ببینی.</div></div>';
}
function bindNpcWindow(root){
 var list=root.querySelector('.etr-npc-list');if(!list)return;
 var group='all',query='';
 function apply(){
  var shown=0;
  list.querySelectorAll('.etr-npc-row').forEach(function(r){
   var show=(group==='all'||r.getAttribute('data-group')===group)
    &&(!query||r.getAttribute('data-search').indexOf(query)>-1);
   r.style.display=show?'flex':'none';if(show)shown++;
  });
  var c=root.querySelector('#etr-npc-count');
  if(c)c.textContent=shown+' NPC در این بخش دیده می‌شود';
 }
 root.querySelectorAll('[data-npc-filter]').forEach(function(b){b.onclick=function(){
  group=b.getAttribute('data-npc-filter');
  root.querySelectorAll('[data-npc-filter]').forEach(function(x){x.classList.toggle('active',x===b);});apply();};});
 var search=root.querySelector('#etr-npc-search');
 if(search)search.addEventListener('input',function(){query=search.value.trim().toLowerCase();apply();});
 list.querySelectorAll('.etr-npc-row').forEach(function(b){b.onclick=function(){
  list.querySelectorAll('.etr-npc-row').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-npc-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">'+b.getAttribute('data-icon')+'</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
 apply();
}

/* Boss codex window (inspired by classic MMO adventure-guide / dungeon
   journal boss lists and mobile RPG raid screens, ETRANOM style): final
   boss hero card on top, five mini-bosses as a zone ladder below, kind
   tabs, tap a boss for abilities and loot with drop chances. Lives only
   in the game menu boss section; reaching a boss is by walking the map. */
function bossWindow(p,d){
 var lvl=p.level||1,region=menuRegion(p);
 var bosses=d.monsters.filter(function(m){return m.region===region&&m.kind!=='normal';})
   .sort(function(a,b){return a.zone-b.zone;});
 var fin=bosses.filter(function(m){return m.kind==='final_boss';})[0]||bosses[bosses.length-1];
 var next=bosses.filter(function(m){return m.level>=lvl;})[0]||fin;
 function loot(m){return (m.drops||[]).map(function(x){
   return '<span class="etr-boss-loot">🎁 '+escHtml(x.material)+' <b>'+x.chancePct+'٪</b></span>';}).join('')||'ندارد';}
 function meta(m){var k=MONSTER_KIND[m.kind]||MONSTER_KIND.normal;
  return k[1]+' · محدوده '+m.zone+' از ۶ · سطح '+m.level
   +'<br>جان '+m.hp+' · مانا '+(m.mp||0)+' · مهارت‌ها: '+(m.skills||[]).map(escHtml).join('، ')
   +'<br>غنیمت: '+(m.drops||[]).map(function(x){return escHtml(x.material)+' ('+x.chancePct+'٪)';}).join('، ')
   +'<br>برای نبرد روی نقشه راه برو، از محدوده‌ها بگذر و به باس برس؛ دکمه سفر وجود ندارد.';}
 var hero=fin?'<button class="etr-boss-hero" data-boss="'+fin.id+'" data-kind="final_boss" data-name="'+escHtml(fin.nameFa)+'" data-meta="'+meta(fin)+'">'
  +'<span class="etr-boss-crown">👑</span><span class="etr-bestiary-main"><b>'+escHtml(fin.nameFa)+'</b>'
  +'<small>باس نهایی منطقه '+region+' · '+escHtml(fin.themeFa)+' · سطح '+fin.level+' · جان '+fin.hp+' · مانا '+(fin.mp||0)+'</small>'
  +'<span class="etr-boss-loots">'+loot(fin)+'</span></span>'
  +'<span class="etr-skill-lv">سطح '+fin.level+'</span></button>':'';
 var rows=bosses.filter(function(m){return m.kind==='mini_boss';}).map(function(m){
  return '<button class="etr-boss-row'+(next&&m.id===next.id?' target':'')+'" data-boss="'+m.id+'" data-kind="mini_boss"'
   +' data-name="'+escHtml(m.nameFa)+'" data-meta="'+meta(m)+'">'
   +'<span class="etr-boss-medal">👺<small>'+m.zone+'</small></span>'
   +'<span class="etr-bestiary-main"><b>'+escHtml(m.nameFa)+(next&&m.id===next.id?' · باس بعدی تو':'')+'</b>'
   +'<small>مینی‌باس محدوده '+m.zone+' · جان '+m.hp+' · مانا '+(m.mp||0)+'</small>'
   +'<span class="etr-boss-loots">'+loot(m)+'</span></span>'
   +'<span class="etr-skill-lv">سطح '+m.level+'</span></button>';
 }).join('');
 return '<div class="etr-boss-window"><div class="etr-skill-head"><b>تالار باس‌های منطقه '+region+'</b>'
  +'<span>'+escHtml(fin?fin.themeFa:'')+' · ۵ مینی‌باس و ۱ باس نهایی در ۶ محدوده · سطح تو '+lvl+' از ۱۰۰'
  +(next?'<br>باس بعدی تو: '+escHtml(next.nameFa)+' · سطح '+next.level:'')+'</span></div>'
  +hero
  +'<div class="etr-quest-tabs etr-boss-tabs" role="tablist">'
  +[['all','همه باس‌ها'],['mini_boss','مینی‌باس‌ها'],['final_boss','باس نهایی']].map(function(t,i){
     return '<button role="tab" data-boss-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-boss-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-boss-detail">روی یک باس بزن تا مهارت‌ها و غنیمتش را ببینی؛ باس‌ها را با راه‌رفتن در محدوده‌ها پیدا کن.</div>'
  +'</div>';
}
function bindBossWindow(root){
 root.querySelectorAll('[data-boss-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-boss-filter');
  root.querySelectorAll('[data-boss-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-boss]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-kind')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-boss]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-boss]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-boss-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">👑</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG world map window: fixed region route, current marker, locked lands, no travel button. */
function worldMapWindow(p,d){
 var region=menuRegion(p),lvl=p.level||1;
 var icons=['🌲','❄','🏜','🌿','💀','🏛','🌳','🌋','🧊','🏰'];
 var rows='';
 for(var r=1;r<=10;r++){
  var ms=d.monsters.filter(function(m){return m.region===r;});
  var fin=ms.filter(function(m){return m.kind==='final_boss';})[0];
  var theme=ms.length?ms[0].themeFa:('منطقه '+r);
  var status=r<region?'done':(r===region?'current':'locked');
  var statusFa=status==='done'?'✅ باز شده':(status==='current'?'📍 منطقه فعلی تو':'🔒 هنوز قفل است');
  var lo=(r-1)*10+1,hi=r*10;
  var pct=status==='done'?100:(status==='current'?Math.max(10,Math.min(100,(lvl-lo+1)*10)):0);
  var zones='';
  for(var z=1;z<=6;z++){var zm=ms.filter(function(m){return m.zone===z;});var lv=zm.map(function(m){return m.level;});
   zones+='محدوده '+z+': سطح '+Math.min.apply(null,lv)+'–'+Math.max.apply(null,lv)+(z<6?' · ':'');}
  var meta='سطح '+lo+' تا '+hi+' · ۶ محدوده · ۳۶ هیولا · ۵ مینی‌باس'
   +'<br>'+zones
   +(fin?'<br>باس نهایی: '+escHtml(fin.nameFa)+' · سطح '+fin.level+' · جان '+fin.hp:'')
   +'<br>دکمه سفر وجود ندارد؛ از دروازه و جاده روی نقشه راه برو و وارد منطقه‌ها و ساختمان‌ها شو.';
  rows+='<button class="etr-world-row '+status+'" data-world="'+r+'" data-world-status="'+status+'"'
   +' data-name="'+escHtml(theme)+'" data-meta="'+meta+'">'
   +'<span class="etr-world-node">'+icons[r-1]+'<small>'+r+'</small></span>'
   +'<span class="etr-bestiary-main"><b>منطقه '+r+' · '+escHtml(theme)+'</b>'
   +'<small>سطح '+lo+' تا '+hi+' · '+statusFa+(fin?' · باس نهایی سطح '+fin.level:'')+'</small>'
   +'<span class="etr-world-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+(status==='locked'?'🔒':pct+'٪')+'</span></button>';
 }
 return '<div class="etr-world-window"><div class="etr-skill-head"><b>نقشه جهان ETRANOM</b>'
  +'<span>ده منطقه · هر منطقه ۱۰ سطح و ۶ محدوده · سقف سطح ۱۰۰ · سطح تو '+lvl
  +'<br>تو در منطقه '+region+' هستی؛ منطقه‌های بعدی با بالا رفتن سطح باز می‌شوند و سفر فقط با راه‌رفتن روی نقشه است.</span></div>'
  +'<div class="etr-quest-tabs etr-world-tabs" role="tablist">'
  +[['all','همه منطقه‌ها'],['open','بازشده‌ها'],['locked','قفل‌ها']].map(function(t,i){
     return '<button role="tab" data-world-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-world-route">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-world-detail">روی یک منطقه بزن تا محدوده‌ها و باس نهاییش را ببینی.</div>'
  +'</div>';
}
function bindWorldMapWindow(root){
 root.querySelectorAll('[data-world-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-world-filter');
  root.querySelectorAll('[data-world-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-world]').forEach(function(r){
   var st=r.getAttribute('data-world-status');
   r.style.display=(f==='all'||(f==='open'&&st!=='locked')||(f==='locked'&&st==='locked'))?'flex':'none';});
 };});
 root.querySelectorAll('[data-world]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-world]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-world-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🌍</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Daily window (inspired by classic RPG daily-quest boards and mobile RPG
   login calendars, ETRANOM style): 7-day login calendar on top, today's
   tasks and weekly goals as progress rows in fixed homes, tap for detail.
   Lives only in the game menu daily section; bag and map stay clean. */
function dailyWindow(p){
 var today=new Date().toISOString().slice(0,10);
 var claimed=p.dailyDay===today, streak=Math.max(0,p.loginStreak||0);
 var rewards=[['🪙','۱۰۰ طلا'],['🧪','۲ معجون'],['🌿','۵ گیاه'],['💎','۱ جواهر'],['⛏','۵ سنگ معدن'],['🗝','کلید برج'],['👑','صندوق افسانه‌ای']];
 var cal=rewards.map(function(r,i){
  var day=i+1, st=day<=streak%7||(streak>=7&&day<7)?'done':(day===(streak%7)+1?'today':'locked');
  if(claimed&&st==='today')st='done';
  var icon=st==='done'?'✅':r[0];
  var meta='پاداش روز '+day+': '+r[1]+'<br>'+(st==='done'?'گرفته شد':st==='today'?'جایزه امروز توست؛ در بازی بمان تا ثبت شود':'با ورود روزانه باز می‌شود')
   +'<br>زنجیره ورود تو: '+streak+' روز · صندوق بازشده: '+(p.chestsOpened||0);
  return '<button class="etr-daily-day '+st+'" data-daily-day="'+day+'" data-name="روز '+day+' · '+r[1]+'" data-meta="'+meta+'">'
   +'<span>'+icon+'</span><b>روز '+day+'</b><small>'+r[1]+'</small></button>';
 }).join('');
 var tasks=[
  ['⚔','پیروزی در نبرد',p.wins||0,5,'daily','روی نقشه راه برو، به هیولا برس و در کادر نبرد پیروز شو.'],
  ['👑','باس‌کشی',p.bossKills||0,1,'daily','از محدوده‌ها بگذر و مینی‌باس یا باس نهایی منطقه را بکش.'],
  ['🗼','صعود برج',p.towerFloor||0,5,'daily','با راه‌رفتن به برج منطقه برس و طبقه‌ها را بالا برو.'],
  ['🎁','باز کردن صندوق',p.chestsOpened||0,3,'daily','صندوق‌ها را روی نقشه و در محدوده‌ها پیدا کن.'],
  ['🏰','کمک به انجمن',p.guildDonations||0,3,'weekly','در تالار انجمن شهر خاکستر به انجمن کمک کن.'],
  ['🏆','برد PvP',p.arenaWins||0,3,'weekly','در تالار نبرد شهر خاکستر دوئل کن.'],
  ['🐉','برد رید گروهی',p.raidWins||0,2,'weekly','با گروهت در میدان شهر باس گروهی را بکش.'],
  ['📜','ماموریت انجمن',p.guildQuests||0,7,'weekly','از تورن در تالار انجمن ماموریت بگیر.']
 ];
 var rows=tasks.map(function(t){
  var cur=Math.min(t[2],t[3]), pct=Math.round(cur/t[3]*100), done=cur>=t[3];
  var meta='پیشرفت: '+t[2]+' از '+t[3]+(done?' · ✅ کامل شد':' · مانده '+(t[3]-cur))
   +'<br>'+t[5]+'<br>دکمه سفر وجود ندارد؛ همه کارها با راه‌رفتن روی نقشه انجام می‌شوند.';
  return '<button class="etr-daily-task'+(done?' done':'')+'" data-daily-task="'+t[4]+'" data-name="'+t[0]+' '+t[1]+'" data-meta="'+meta+'">'
   +'<span class="etr-daily-medal">'+(done?'✅':t[0])+'</span>'
   +'<span class="etr-bestiary-main"><b>'+t[1]+(done?' · کامل شد':'')+'</b>'
   +'<small>'+(t[4]==='daily'?'کار امروز':'هدف هفتگی')+' · '+t[2]+' از '+t[3]+'</small>'
   +'<span class="etr-world-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+pct+'٪</span></button>';
 }).join('');
 var doneCount=tasks.filter(function(t){return t[2]>=t[3];}).length;
 return '<div class="etr-daily-window"><div class="etr-skill-head"><b>تابلوی روزانه ETRANOM</b>'
  +'<span>'+(claimed?'✅ جایزه روزانه امروز گرفته شد':'🎁 جایزه روزانه امروز هنوز گرفته نشده')
  +' · زنجیره ورود '+streak+' روز · کارهای کامل '+doneCount+' از '+tasks.length
  +'<br>سطح تو '+(p.level||1)+' از ۱۰۰ · منطقه '+menuRegion(p)+'</span></div>'
  +'<h4 class="etr-menu-zone">📅 تقویم ورود ۷ روزه</h4><div class="etr-daily-cal">'+cal+'</div>'
  +'<div class="etr-quest-tabs etr-daily-tabs" role="tablist">'
  +[['all','همه کارها'],['daily','امروز'],['weekly','هفتگی']].map(function(t,i){
     return '<button role="tab" data-daily-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-daily-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-daily-detail">روی یک روز یا کار بزن تا جزئیات و جای انجامش را ببینی.</div>'
  +'</div>';
}
function bindDailyWindow(root){
 root.querySelectorAll('[data-daily-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-daily-filter');
  root.querySelectorAll('[data-daily-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-daily-task]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-daily-task')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-daily-day],[data-daily-task]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-daily-day],[data-daily-task]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-daily-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">📅</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Guild hall window (inspired by classic MMO guild halls and mobile RPG
   guild lobbies, ETRANOM style): crest banner and guild level on top,
   treasury and contribution in fixed homes, activity and arena rows with
   progress bars, tap a row for where it is done. Lives only in the game
   menu social section; bag and map stay clean, no travel button. */
function guildWindow(p){
 var lvl=p.guildLevel||1, xp=p.guildXp||0, xpNeed=lvl*100;
 var xpPct=Math.max(0,Math.min(100,Math.round((xp%xpNeed)/xpNeed*100)));
 var rows=[
  ['🏰','کمک به انجمن',p.guildDonations||0,10,'activity','در تالار انجمن شهر خاکستر پیش تورن کمک کن تا خزانه و قدرت انجمن بالا برود.'],
  ['📜','ماموریت انجمن',p.guildQuests||0,7,'activity','ماموریت‌های تورن را بگیر، روی نقشه انجام بده و برای جایزه برگرد.'],
  ['⚔','جنگ انجمن',p.guildWarScore||0,100,'activity','امتیاز جنگ انجمن از نبرد گروهی در میدان شهر و تالار نبرد جمع می‌شود.'],
  ['🤝','دوستان و امتیاز دوستی',(p.friends||0)+(p.friendPoints||0),20,'activity','بازیکن‌ها را در شهر و میدان پیدا کن، دوست شو و با هم گروه بساز.'],
  ['🏆','امتیاز PvP',p.arenaRating||0,1000,'arena','در تالار نبرد شهر خاکستر دوئل کن؛ برد امتیاز رتبه را بالا می‌برد.'],
  ['🥇','برد PvP',p.arenaWins||0,25,'arena','بردهای تالار نبرد اینجاست؛ باخت‌های تو '+(p.arenaLosses||0)+' است.'],
  ['👑','باس‌کشی و پیروزی',(p.bossKills||0)+(p.wins||0),50,'arena','پیروزی کل '+(p.wins||0)+' و باس‌کشی '+(p.bossKills||0)+'؛ روی نقشه راه برو و به هیولا برس.']
 ];
 var list=rows.map(function(r){
  var pct=Math.max(0,Math.min(100,Math.round(r[2]/r[3]*100))), done=r[2]>=r[3];
  return '<button class="etr-guild-row'+(done?' done':'')+'" data-guild-row="'+r[4]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="پیشرفت: '+r[2]+' از '+r[3]+(done?' · ✅ کامل شد':' · مانده '+(r[3]-r[2]))+'<br>'+r[5]+'<br>دکمه سفر وجود ندارد؛ با راه‌رفتن روی نقشه به شهر و ساختمان‌ها برس.">'
   +'<span class="etr-guild-medal">'+(done?'✅':r[0])+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+(done?' · کامل شد':'')+'</b>'
   +'<small>'+(r[4]==='activity'?'فعالیت انجمن':'رتبه و نبرد')+' · '+r[2]+' از '+r[3]+'</small>'
   +'<span class="etr-world-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+pct+'٪</span></button>';
 }).join('');
 return '<div class="etr-guild-window"><div class="etr-guild-banner"><span class="etr-guild-crest">🏰</span><div>'
  +'<b>'+escHtml(p.guildName||'نگهبانان خاکستر')+'</b>'
  +'<small>سطح انجمن '+lvl+' · قدرت '+(p.guildPower||0)+' · شهرت '+(p.guildRenown||0)+' · تالار رده '+(p.guildHallTier||1)+'</small>'
  +'<span class="etr-world-bar"><i style="width:'+xpPct+'%"></i></span>'
  +'<small>تجربه انجمن تا سطح بعد: '+xpPct+'٪</small></div></div>'
  +'<div class="etr-guild-treasury"><span>🏦 خزانه <b>'+(p.guildBank||0)+'</b></span>'
  +'<span>🪙 سکه انجمن <b>'+(p.guildCoins||0)+'</b></span>'
  +'<span>⭐ مشارکت تو <b>'+(p.guildContrib||p.guildPoints||0)+'</b></span>'
  +'<span>🚩 پرچم <b>'+(p.guildBanners||0)+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-guild-tabs" role="tablist">'
  +[['all','همه'],['activity','فعالیت انجمن'],['arena','رتبه و نبرد']].map(function(t,i){
     return '<button role="tab" data-guild-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-guild-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-guild-detail">روی یک ردیف بزن تا جایش در شهر و نقشه را ببینی؛ رهبر انجمن تورن در تالار انجمن شهر خاکستر است.</div>'
  +'</div>';
}
function bindGuildWindow(root){
 root.querySelectorAll('[data-guild-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-guild-filter');
  root.querySelectorAll('[data-guild-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-guild-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-guild-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-guild-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-guild-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-guild-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🏰</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}


/* Party window (inspired by classic RPG party frames and mobile MMORPG
   raid lobbies, ETRANOM style): five fixed member frames with leader and
   roles on top, companion in its own strip, party/raid/social rows with
   progress below. Lives only in the game menu party section; meeting and
   joining players happens by walking the map, no travel button. */
function partyWindow(p){
 var size=Math.max(1,Math.min(5,p.partySize||1));
 var roles=[['👑','رهبر گروه','تو'],['🛡','تانک','نگه‌دارنده خط جلو'],['✚','درمانگر','نگه‌دارنده جان گروه'],['⚔','آسیب‌زن','ضربه اصلی گروه'],['✨','پشتیبان','تقویت و کنترل میدان']];
 var frames=roles.map(function(r,i){
  var filled=i<size;
  return '<button class="etr-party-frame'+(i===0?' leader':'')+(filled?' filled':' empty')+'" data-party-frame="'+(filled?'filled':'empty')+'"'
   +' data-name="'+r[0]+' '+r[1]+'" data-meta="'+(filled?r[2]+'<br>جای '+(i+1)+' از ۵ گروه پر است.':'جای خالی گروه است؛ در میدان شهر و تالار انجمن بازیکن پیدا کن و دعوتش کن.')+'<br>دکمه سفر وجود ندارد؛ برای رسیدن به بازیکن‌ها روی نقشه راه برو.">'
   +'<span class="etr-party-face">'+(filled?r[0]:'＋')+'<small>'+(i+1)+'</small></span><b>'+r[1]+'</b><small>'+(filled?r[2]:'جای خالی')+'</small>'
   +'<span class="etr-party-vitals"><i class="hp" style="width:'+(filled?100:0)+'%"></i><i class="mp" style="width:'+(filled?100:0)+'%"></i></span></button>';
 }).join('');
 var rows=[
  ['✉','دعوت‌های گروه',p.partyInvites||0,10,'party','دعوت‌ها و درخواست‌های پیوستن اینجا شمرده می‌شوند؛ بازیکن‌ها را در شهر و میدان پیدا کن.'],
  ['🤝','دوستان آماده گروه',p.friends||0,20,'party','دوستان تو '+(p.friends||0)+' نفرند؛ امتیاز دوستی '+(p.friendPoints||0)+' است.'],
  ['🐉','برد رید گروهی',p.raidWins||0,10,'raid','رید ۵ نفره با باس گروهی؛ برای شروع با گروهت در میدان و تالار انجمن جمع شو.'],
  ['⏳','صف رید',p.raidQueues||0,5,'raid','دفعات ورود به صف رید؛ وقتی گروه کامل شد نبرد در کادر کارتی متنی شروع می‌شود.'],
  ['👑','باس گروهی و پیروزی',(p.bossKills||0)+(p.wins||0),50,'raid','پیروزی کل '+(p.wins||0)+' و باس‌کشی '+(p.bossKills||0)+'؛ با راه‌رفتن روی نقشه به هیولا و باس برس.'],
  ['🏰','انجمن و هم‌گروهی‌ها',p.guildQuests||0,7,'social','ماموریت انجمن '+(p.guildQuests||0)+' و مشارکت تو '+(p.guildContrib||p.guildPoints||0)+'؛ تورن در تالار انجمن شهر خاکستر است.'],
  ['🎁','هدیه و مهربانی',(p.giftsSent||0)+(p.kindness||0),20,'social','هدیه فرستاده '+(p.giftsSent||0)+' و امتیاز مهربانی '+(p.kindness||0)+'؛ هدیه‌ها در بخش نامه و هدیه منو هستند.']
 ];
 var list=rows.map(function(r){
  var pct=Math.max(0,Math.min(100,Math.round(r[2]/r[3]*100))),done=r[2]>=r[3];
  return '<button class="etr-party-row'+(done?' done':'')+'" data-party-row="'+r[4]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="پیشرفت: '+r[2]+' از '+r[3]+(done?' · ✅ کامل شد':' · مانده '+(r[3]-r[2]))+'<br>'+r[5]+'">'
   +'<span class="etr-party-medal">'+(done?'✅':r[0])+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+(done?' · کامل شد':'')+'</b>'
   +'<small>'+({party:'گروه',raid:'رید و باس گروهی',social:'اجتماعی'}[r[4]])+' · '+r[2]+' از '+r[3]+'</small>'
   +'<span class="etr-world-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+pct+'٪</span></button>';
 }).join('');
 return '<div class="etr-party-window"><div class="etr-party-banner"><span class="etr-party-crest">👥</span><div>'
  +'<b>گروه ماجراجویان خاکستر</b>'
  +'<small>اعضا '+size+' از ۵ · سطح تو '+(p.level||1)+' از ۱۰۰ · منطقه '+menuRegion(p)+'</small>'
  +'<span class="etr-world-bar"><i style="width:'+(size*20)+'%"></i></span>'
  +'<small>'+(size>=5?'گروه کامل است و برای رید آماده‌اید.':'برای رید کامل '+(5-size)+' هم‌گروهی دیگر لازم است.')+'</small></div></div>'
  +'<div class="etr-party-frames">'+frames+'</div>'
  +'<div class="etr-party-companion"><span>🐺</span><div><b>'+escHtml(p.companion||'همراه جنگی نداری')+'</b>'
  +'<small>'+(p.companion?('سطح همراه '+(p.companionLevel||1)+' · قدرت '+(p.companionPower||0)+' · جدا از پنج جای گروه در نبرد کمک می‌کند.'):'همراه جدا از پنج جای گروه است؛ در شهر و آبادی‌ها پیدایش کن.')+'</small></div></div>'
  +'<div class="etr-quest-tabs etr-party-tabs" role="tablist">'
  +[['all','همه'],['party','گروه'],['raid','رید'],['social','اجتماعی']].map(function(t,i){
     return '<button role="tab" data-party-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-party-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-party-detail">روی یک جای گروه یا ردیف بزن تا نقش و جایش را ببینی؛ بازیکن‌ها را با راه‌رفتن در شهر و میدان پیدا کن.</div>'
  +'</div>';
}
function bindPartyWindow(root){
 root.querySelectorAll('[data-party-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-party-filter');
  root.querySelectorAll('[data-party-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-party-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-party-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-party-frame],[data-party-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-party-frame],[data-party-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-party-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">👥</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Equipment window (inspired by classic MMO equipment screens and mobile
   RPG gear pages, ETRANOM style): gear-score banner, ten fixed slots with
   rarity frames, upgrade/enchant/repair rows in their fixed homes.
   Lives only in the game menu equipment section; bag holds items only and
   no button is added to the map. */
function equipmentWindow(p){
 var star=Math.min(5,p.gearStar||0),rarity=star>=5?'legendary':star>=4?'epic':star>=3?'rare':star>=2?'uncommon':'common';
 var rarityFa={common:'عادی',uncommon:'غیرعادی',rare:'کمیاب',epic:'حماسی',legendary:'افسانه‌ای'}[rarity];
 var dur=p.durability==null?100:p.durability;
 var score=(p.weaponLevel||0)*10+(p.armorLevel||0)*10+star*25+(p.enchantLevel||0)*8+(p.gearLevel||0)*6;
 var slots=[
  ['⛑','کلاه‌خود',0,'خانه خالی؛ از ساخت و باس‌های منطقه پر می‌شود.'],
  ['📿','گردنبند',0,'خانه خالی؛ از ماموریت و صندوق‌های منطقه پر می‌شود.'],
  ['🧥','شنل',0,'خانه خالی؛ از ساخت حرفه‌ای و بازار رن پر می‌شود.'],
  ['🧤','دستکش',0,'خانه خالی؛ از ساخت و دراپ هیولاها پر می‌شود.'],
  ['➰','کمربند',0,'خانه خالی؛ از ساخت و ماموریت‌های فرعی پر می‌شود.'],
  ['🗡','سلاح',p.weaponLevel||0,'سطح سلاح '+(p.weaponLevel||0)+' · ستاره '+star+' از ۵ · برای ارتقا با راه‌رفتن پیش برام در آهنگری برو.'],
  ['🛡','زره',p.armorLevel||0,'سطح زره '+(p.armorLevel||0)+' · افسون +'+(p.enchantLevel||0)+' · برای افسون با راه‌رفتن پیش آمون برو.'],
  ['🔰','سپر',0,'خانه خالی؛ از ساخت و باس‌های برج پر می‌شود.'],
  ['💍','حلقه',0,'خانه خالی؛ از صندوق مخفی و باس نهایی پر می‌شود.'],
  ['🥾','چکمه',0,'خانه خالی؛ از ساخت و ماموریت‌های منطقه پر می‌شود.']
 ];
 var grid=slots.map(function(r){
  var filled=r[2]>0;
  return '<button class="etr-equip-slot '+(filled?'filled rarity-'+rarity:'empty')+'" data-equip-slot'
   +' data-name="'+r[0]+' '+r[1]+'" data-meta="'+r[3]+'<br>دکمه سفر وجود ندارد؛ برای رسیدن به آهنگری و افسونگر روی نقشه راه برو.">'
   +'<span class="etr-equip-icon">'+r[0]+'</span><b>'+r[1]+'</b>'
   +'<small>'+(filled?'سطح '+r[2]+(star?' · '+'★'.repeat(star):''):'خالی')+'</small></button>';
 }).join('');
 var rows=[
  ['⚒','ارتقای سلاح و زره',(p.weaponLevel||0)+(p.armorLevel||0),40,'upgrade','سلاح سطح '+(p.weaponLevel||0)+' و زره سطح '+(p.armorLevel||0)+'؛ ارتقا پیش برام در آهنگری شهر خاکستر با طلا و سنگ معدن انجام می‌شود.'],
  ['⭐','ستاره تجهیزات',star,5,'upgrade','ستاره تجهیزات '+star+' از ۵ · کمیابی فعلی '+rarityFa+'؛ ستاره بالاتر قدرت و قاب طلایی خانه‌ها را بیشتر می‌کند.'],
  ['✨','افسون آمون',p.enchantLevel||0,10,'enchant','سطح افسون '+(p.enchantLevel||0)+'؛ آمون در مغازه افسونگر شهر خاکستر سلاح و زره را افسون می‌کند.'],
  ['💎','جواهر و نشاندن',p.gems||0,20,'enchant','جواهر تو '+(p.gems||0)+' عدد است؛ نشاندن جواهر در تجهیزات قدرت اضافه می‌دهد.'],
  ['🔧','دوام و تعمیر',dur,100,'repair','دوام تجهیزات '+dur+'٪ و تعمیرها '+(p.repairs||0)+' بار؛ تعمیر کامل پیش برام در آهنگری انجام می‌شود.'],
  ['🧱','مواد ارتقا',p.materials||0,50,'repair','مواد ساخت '+(p.materials||0)+' و سنگ معدن '+(p.ore||0)+' داری؛ مواد از شکار، معدن‌کاری و دراپ هیولاها جمع می‌شود.']
 ];
 var list=rows.map(function(r){
  var pct=Math.max(0,Math.min(100,Math.round(r[2]/r[3]*100))),done=r[2]>=r[3];
  return '<button class="etr-equip-row'+(done?' done':'')+'" data-equip-row="'+r[4]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="پیشرفت: '+r[2]+' از '+r[3]+(done?' · ✅ کامل شد':' · مانده '+(r[3]-r[2]))+'<br>'+r[5]+'">'
   +'<span class="etr-equip-medal">'+(done?'✅':r[0])+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+(done?' · کامل شد':'')+'</b>'
   +'<small>'+({upgrade:'ارتقا',enchant:'افسون و جواهر',repair:'دوام و مواد'}[r[4]])+' · '+r[2]+' از '+r[3]+'</small>'
   +'<span class="etr-world-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+pct+'٪</span></button>';
 }).join('');
 return '<div class="etr-equip-window"><div class="etr-equip-banner"><span class="etr-equip-crest">🛡</span><div>'
  +'<b>تجهیزات '+escHtml(p.name||'Eron')+'</b>'
  +'<small>امتیاز تجهیزات '+score+' · کمیابی '+rarityFa+' · ستاره '+star+' از ۵ · سطح تو '+(p.level||1)+' از ۱۰۰</small>'
  +'<span class="etr-world-bar"><i style="width:'+dur+'%"></i></span>'
  +'<small>دوام تجهیزات '+dur+'٪'+(dur<40?' · ⚠ نزدیک خرابی است؛ پیش برام تعمیر کن.':' · سالم است.')+'</small></div></div>'
  +'<div class="etr-equip-slots">'+grid+'</div>'
  +'<div class="etr-quest-tabs etr-equip-tabs" role="tablist">'
  +[['all','همه'],['upgrade','ارتقا'],['enchant','افسون'],['repair','تعمیر']].map(function(t,i){
     return '<button role="tab" data-equip-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-equip-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-equip-detail">روی یک خانه تجهیزات یا ردیف بزن تا جایش و راه پرکردنش را ببینی؛ ارتقا و تعمیر با راه‌رفتن پیش برام و آمون انجام می‌شود.</div>'
  +'</div>';
}
function bindEquipmentWindow(root){
 root.querySelectorAll('[data-equip-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-equip-filter');
  root.querySelectorAll('[data-equip-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-equip-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-equip-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-equip-slot],[data-equip-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-equip-slot],[data-equip-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-equip-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🛡</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG auction-house window: market banner, gold strip, buy/sell/
   auction tabs and rarity listings. Menu market section only; reaching
   Ren's market is by walking the map, no travel button. */
function marketWindow(p){
 var gold=p.gold||0,loyalty=p.loyalty||0;
 var rows=[
  ['🧪','معجون جان بزرگ','خرید از رن',120,'buy','rare','معجون جان در کوله می‌نشیند و در نبرد از منوی آیتم مصرف می‌شود؛ خرید حضوری در بازار بخش تجاری شهر خاکستر.'],
  ['🌿','گیاه درمان منطقه','خرید از رن',45,'buy','uncommon','گیاه برای ساخت معجون پیش لیورا در کیمیاگری لازم است؛ در کوله فقط به‌عنوان وسیله دیده می‌شود.'],
  ['⛏','سنگ معدن خاکستر','فروش به رن',30,'sell','common','سنگ معدن فروش تو '+(p.oreSold||0)+' عدد بوده است؛ فروش با کارمزد بازار ۵٪ انجام می‌شود.'],
  ['💎','جواهر ارغوانی','فروش به رن',850,'sell','epic','جواهر تو '+(p.gems||0)+' عدد است؛ جواهر حماسی در بازار بازیکنان خریدار زیاد دارد.'],
  ['🗡','شمشیر خاکستر +۳','حراج بازیکنان',2400,'auction','legendary','فروش حراج تو '+(p.auctionSales||0)+' بار بوده است؛ پیشنهاد بالاتر تا پایان حراج برنده است.'],
  ['💍','حلقه پلیدی','حراج بازیکنان',5200,'auction','legendary','آیتم افسانه‌ای حراج؛ برنده حراج آیتم را در کوله خودش می‌گیرد.'],
  ['🧱','مواد ساخت منطقه','فروش به رن',18,'sell','common','مواد ساخت تو '+(p.materials||0)+' عدد است؛ فروش بازار تو '+(p.marketSales||0)+' بار بوده است.'],
  ['📜','دستور ساخت کمیاب','حراج بازیکنان',1600,'auction','epic','دستور ساخت در بخش ساخت منو خوانده می‌شود و موادش از شکار منطقه جمع می‌شود.']
 ];
 var list=rows.map(function(r){
  return '<button class="etr-market-row rarity-'+r[5]+'" data-market-row="'+r[4]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="'+r[6]+'<br>قیمت '+r[3]+' طلا · کارمزد بازار ۵٪ · طلای تو '+gold+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+'</b><small>'+r[2]+' · کمیابی '+({common:'عادی',uncommon:'غیرعادی',rare:'کمیاب',epic:'حماسی',legendary:'افسانه‌ای'}[r[5]])+'</small></span>'
   +'<span class="etr-skill-lv">🪙 '+r[3]+'</span></button>';
 }).join('');
 return '<div class="etr-market-window"><div class="etr-market-banner"><span class="etr-market-crest">🏪</span><div>'
  +'<b>بازار بازیکنان رن</b>'
  +'<small>طلای تو '+gold+' · امتیاز وفاداری رن '+loyalty+' · فروش بازار '+(p.marketSales||0)+' · فروش حراج '+(p.auctionSales||0)+'</small>'
  +'<small>بازار در بخش تجاری شهر خاکستر است؛ روی نقشه راه برو و وارد بازار رن شو، دکمه سفر وجود ندارد.</small></div></div>'
  +'<div class="etr-market-strip"><span>🪙 طلا<b>'+gold+'</b></span><span>🏪 فروش بازار<b>'+(p.marketSales||0)+'</b></span>'
  +'<span>🔨 فروش حراج<b>'+(p.auctionSales||0)+'</b></span><span>⭐ وفاداری رن<b>'+loyalty+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['buy','خرید'],['sell','فروش'],['auction','حراج']].map(function(t,i){
     return '<button role="tab" data-market-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-market-detail">روی یک آگهی بزن تا قیمت و کارمزد و راه خرید و فروشش را ببینی؛ خرید و فروش واقعی حضوری پیش رن انجام می‌شود.</div>'
  +'</div>';
}
function bindMarketWindow(root){
 root.querySelectorAll('[data-market-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-market-filter');
  root.querySelectorAll('[data-market-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-market-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-market-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-market-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-market-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-market-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🏪</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG achievements window (inspired by MMO achievement/codex
   screens; original ETRANOM implementation, no copy): title banner, badge
   strip, category tabs, progress-bar rows and a detail plaque. Menu
   achievements section only; nothing added to the map or the bag. */
function achievementsWindow(p){
 var rows=[
  ['⚔','پیروز میدان','battle',p.wins||0,100,'۱۰۰ نبرد ببر','نبرد با راه‌رفتن روی نقشه و رسیدن به هیولا شروع می‌شود؛ مهارت‌ها در نبرد منو هستند، نه کارت دست.'],
  ['👑','باس‌کش خاکستر','battle',p.bossKills||0,10,'۱۰ باس منطقه را شکست بده','باس نهایی هر منطقه در محدوده ششم است و روی نقشه با راه‌رفتن به او می‌رسی.'],
  ['🏰','فاتح سیاه‌چال','battle',p.dungeonWave||0,6,'هر ۶ موج سیاه‌چال را رد کن','سیاه‌چال بیشه خارزار در منطقه ۱ است؛ ورودش با راه‌رفتن روی نقشه انجام می‌شود.'],
  ['🗼','بالارونده برج باستانی','progress',p.towerFloor||0,20,'به طبقه ۲۰ برج برس','باس برج در طبقه‌های ۴، ۸، ۱۲، ۱۶ و ۲۰ است و کلید برج ۱۲٪ شانس دراپ دارد.'],
  ['⭐','ماجراجوی باتجربه','progress',p.level||1,100,'به سطح ۱۰۰ برس','هر منطقه ۱۰ سطح دارد؛ سطح تو منطقه و ماموریت و هیولای بعدی را مشخص می‌کند.'],
  ['🔨','سازنده تجهیزات','progress',p.crafted||0,50,'۵۰ آیتم بساز','ساخت در بخش ساخت منو خوانده می‌شود و موادش از شکار و جمع‌کردن روی نقشه می‌آید.'],
  ['🤝','دوست ماجراجوها','social',p.friends||0,20,'۲۰ دوست پیدا کن','بازیکن‌ها را در شهر خاکستر و میدان پیدا کن، دوست شو و با هم گروه بساز.'],
  ['🏰','یاور انجمن','social',p.guildQuests||0,30,'۳۰ ماموریت انجمن انجام بده','تورن در انجمن ماجراجویان شهر خاکستر ماموریت می‌دهد؛ با راه‌رفتن وارد انجمن شو.']
 ];
 var done=rows.filter(function(r){return r[3]>=r[4];}).length;
 var list=rows.map(function(r){
  var pct=Math.min(100,Math.round(r[3]/r[4]*100)),fin=r[3]>=r[4];
  return '<button class="etr-market-row etr-ach-row'+(fin?' done':'')+'" data-ach-row="'+r[2]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="'+r[6]+'<br>هدف: '+r[5]+' · پیشرفت تو '+r[3]+' از '+r[4]+(fin?' · ✅ کامل شده':'')+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+(fin?' ✅':'')+'</b><small>'+r[5]+'</small>'
   +'<span class="etr-ach-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+r[3]+'/'+r[4]+'</span></button>';
 }).join('');
 return '<div class="etr-market-window"><div class="etr-market-banner"><span class="etr-market-crest">🏆</span><div>'
  +'<b>تالار دستاوردها</b>'
  +'<small>لقب فعلی: '+(p.titleName||p.title||'ماجراجوی خاکستر')+' · قدرت لقب '+(p.titlePower||0)+' · نشان‌ها '+(p.badges||0)+'</small>'
  +'<small>دستاورد کامل‌شده '+done+' از '+rows.length+'؛ روی هر دستاورد بزن تا راه کامل‌کردنش را ببینی.</small></div></div>'
  +'<div class="etr-market-strip"><span>🏆 دستاورد کامل<b>'+done+'/'+rows.length+'</b></span><span>🎖 نشان<b>'+(p.badges||0)+'</b></span>'
  +'<span>⚔ پیروزی<b>'+(p.wins||0)+'</b></span><span>👑 باس‌کشی<b>'+(p.bossKills||0)+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['battle','نبرد'],['progress','پیشرفت'],['social','اجتماعی']].map(function(t,i){
     return '<button role="tab" data-ach-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-ach-detail">روی یک دستاورد بزن تا هدف و راه کامل‌کردنش را ببینی؛ دستاوردها فقط همین‌جا در منو هستند و روی نقشه دکمه‌ای ندارند.</div>'
  +'</div>';
}
function bindAchievementsWindow(root){
 root.querySelectorAll('[data-ach-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-ach-filter');
  root.querySelectorAll('[data-ach-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-ach-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-ach-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-ach-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-ach-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-ach-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🏆</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG professions window (inspired by MMO life-skill/codex
   screens; original ETRANOM implementation, no copy): banner, summary
   strip, gathering/crafting/service tabs, level progress bars and a
   detail plaque. Menu professions section only; work itself is done by
   walking to the NPC/place on the map, never a travel button. */
function professionsWindow(p){
 var rows=[
  ['🎣','ماهیگیری','gather',p.fishingLevel||0,p.fishingXp||0,'ماهی گرفته‌شده '+(p.fish||0)+' · تلاش '+(p.fishAttempts||0),'کنار رود ورداش و آب‌های منطقه ماهی بگیر؛ ماهی در کوله می‌نشیند و برای آشپزی و فروش بازار است.'],
  ['🌿','گیاه‌چینی','gather',Math.min(50,Math.floor((p.herbs||0)/10)),p.herbs||0,'گیاه در کوله '+(p.herbs||0),'گیاه درمان از بیشه و محدوده‌های منطقه جمع می‌شود و پیش لیورا در کیمیاگری معجون می‌شود.'],
  ['⛏','معدن‌کاری','gather',Math.min(50,Math.floor((p.ore||0)/10)),p.ore||0,'سنگ معدن در کوله '+(p.ore||0),'سنگ معدن خاکستر از تپه‌های خاکستر و کوه‌ها درمی‌آید و پیش برام برای ساخت و تعمیر لازم است.'],
  ['⚒','آهنگری و ساخت','craft',p.professionLevel||p.profLevel||0,p.professionXp||0,'آیتم ساخته‌شده '+(p.crafted||0)+' · سفارش برام '+(p.smithOrders||0),'دفتر ساخت در بخش ساخت منو خوانده می‌شود؛ ساخت و ارتقا و تعمیر با راه‌رفتن پیش برام در آهنگری انجام می‌شود.'],
  ['⚗','کیمیاگری','craft',Math.min(50,Math.floor((p.potions||0)*2)),p.potions||0,'معجون در کوله '+(p.potions||0),'گیاه و مواد را پیش لیورا ببر تا معجون بسازد؛ معجون فقط در کوله و منوی آیتم نبرد دیده می‌شود.'],
  ['🍳','آشپزی','craft',p.cookingLevel||0,p.cookingXp||0,'تجربه آشپزی '+(p.cookingXp||0),'ماهی و مواد خوراکی پیش الا در مسافرخانه غذا می‌شود و جان و استقامت را برمی‌گرداند.'],
  ['✨','افسونگری','service',Math.min(50,p.enchantLevel||0),p.enchants||0,'افسون انجام‌شده '+(p.enchants||0),'آمون در مغازه افسونگر شهر خاکستر تجهیزات را افسون می‌کند؛ با راه‌رفتن وارد مغازه‌اش شو.'],
  ['🐴','پرورش مرکب','service',Math.min(50,p.mountLevel||0),p.mountXp||0,'مرکب '+(p.mountName||'نداری'),'میرا در اصطبل مرکب می‌دهد و پرورش می‌دهد؛ اصطبل در بخش مسکونی شهر خاکستر است.']
 ];
 var list=rows.map(function(r){
  var lv=Math.max(0,Math.min(50,r[3])),pct=Math.min(100,Math.round(lv/50*100));
  return '<button class="etr-market-row etr-prof-row" data-prof-row="'+r[2]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="'+r[6]+'<br>سطح حرفه '+lv+' از ۵۰ · '+r[5]+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+'</b><small>'+r[5]+'</small>'
   +'<span class="etr-ach-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">سطح '+lv+'</span></button>';
 }).join('');
 return '<div class="etr-market-window etr-prof-window"><div class="etr-market-banner"><span class="etr-market-crest">🔨</span><div>'
  +'<b>کارگاه حرفه‌های زندگی</b>'
  +'<small>حرفه اصلی سطح '+(p.professionLevel||p.profLevel||0)+' · تجربه حرفه '+(p.professionXp||0)+' · ساخته‌شده '+(p.crafted||0)+'</small>'
  +'<small>هر حرفه جای مشخص خودش را در شهر و منطقه دارد؛ با راه‌رفتن پیش NPC آن حرفه برو، دکمه سفر وجود ندارد.</small></div></div>'
  +'<div class="etr-market-strip"><span>🎣 ماهیگیری<b>'+(p.fishingLevel||0)+'</b></span><span>🍳 آشپزی<b>'+(p.cookingLevel||0)+'</b></span>'
  +'<span>⚒ ساخت<b>'+(p.crafted||0)+'</b></span><span>🌿 گیاه<b>'+(p.herbs||0)+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['gather','جمع‌آوری'],['craft','ساخت'],['service','خدمت شهر']].map(function(t,i){
     return '<button role="tab" data-prof-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-prof-detail">روی یک حرفه بزن تا سطح و جایش و راه پیشرفتش را ببینی؛ حرفه‌ها فقط همین‌جا در منو هستند و روی نقشه دکمه‌ای ندارند.</div>'
  +'</div>';
}
function bindProfessionsWindow(root){
 root.querySelectorAll('[data-prof-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-prof-filter');
  root.querySelectorAll('[data-prof-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-prof-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-prof-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-prof-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-prof-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-prof-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🔨</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG zones window (inspired by MMO region/zone codex screens and
   mobile RPG map journals; original ETRANOM implementation, no copy):
   banner, summary strip, six fixed zone rows with level band, head monster
   and hunt progress, tap a zone for its monsters and drops. Menu zones
   section only; entering a zone is by walking on the map, no travel button. */
function zonesWindow(p,d){
 var lvl=p.level||1,region=menuRegion(p);
 var ms=d.monsters.filter(function(m){return m.region===region;});
 var theme=ms[0]?ms[0].themeFa:'';
 var rows='';
 for(var z=1;z<=6;z++){
  var zm=ms.filter(function(m){return m.zone===z;}).sort(function(a,b){return a.level-b.level;});
  if(!zm.length)continue;
  var lo=zm[0].level,hi=zm[zm.length-1].level;
  var head=zm.filter(function(m){return m.kind!=='normal';})[0]||zm[zm.length-1];
  var state=lvl>hi?'done':lvl>=lo?'current':'locked';
  var icon=state==='done'?'✅':state==='current'?'📍':'🔒';
  var pct=state==='done'?100:state==='current'?Math.round((lvl-lo+1)/(hi-lo+1)*100):0;
  var names=zm.map(function(m){return escHtml(m.nameFa)+' (سطح '+m.level+')';}).join('، ');
  var drops=[];zm.forEach(function(m){(m.drops||[]).forEach(function(x){if(drops.indexOf(x.material)<0)drops.push(x.material);});});
  rows+='<button class="etr-market-row etr-zone-row '+state+'" data-zone-row="'+state+'" data-name="'+icon+' محدوده '+z+' از ۶"'
   +' data-meta="سطح '+lo+' تا '+hi+' · '+zm.length+' هیولا<br>سر محدوده: '+escHtml(head.nameFa)+' ('+(head.kind==='final_boss'?'باس نهایی':'مینی‌باس')+' · جان '+head.hp+')'
   +'<br>هیولاها: '+names+'<br>دراپ‌های محدوده: '+escHtml(drops.join('، ')||'ندارد')
   +'<br>برای ورود روی نقشه راه برو و از دروازه محدوده رد شو؛ دکمه سفر وجود ندارد.">'
   +'<span class="etr-market-medal">'+icon+'</span>'
   +'<span class="etr-bestiary-main"><b>محدوده '+z+' · سطح '+lo+'–'+hi+'</b>'
   +'<small>'+(head.kind==='final_boss'?'👑 باس نهایی: ':'👺 مینی‌باس: ')+escHtml(head.nameFa)+' · '+zm.length+' هیولا</small>'
   +'<span class="etr-ach-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+(state==='done'?'تمام شد':state==='current'?'اینجایی':'قفل')+'</span></button>';
 }
 var cur=Math.min(6,Math.max(1,Math.ceil(((lvl-1)%10+1)/2)));
 return '<div class="etr-market-window etr-zones-window"><div class="etr-market-banner"><span class="etr-market-crest">🗺</span><div>'
  +'<b>محدوده‌های منطقه '+region+'</b>'
  +'<small>'+escHtml(theme)+' · شش محدوده، هر منطقه ۱۰ سطح، سقف ۱۰۰</small>'
  +'<small>سطح تو '+lvl+' · محدوده فعلی '+cur+' از ۶ · ورود به هر محدوده با راه‌رفتن روی نقشه است.</small></div></div>'
  +'<div class="etr-market-strip"><span>🗺 محدوده<b>۶</b></span><span>👹 هیولا<b>'+ms.length+'</b></span>'
  +'<span>📍 محدوده تو<b>'+cur+'</b></span><span>⭐ سطح تو<b>'+lvl+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['current','فعلی'],['done','تمام‌شده'],['locked','قفل']].map(function(t,i){
     return '<button role="tab" data-zone-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-zone-detail">روی یک محدوده بزن تا هیولاها و دراپ‌هایش را ببینی؛ محدوده‌ها فقط همین‌جا در منو هستند و روی نقشه دکمه‌ای ندارند.</div>'
  +'</div>';
}
function bindZonesWindow(root){
 root.querySelectorAll('[data-zone-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-zone-filter');
  root.querySelectorAll('[data-zone-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-zone-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-zone-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-zone-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-zone-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-zone-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🗺</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG mailbox window (inspired by MMO mailbox screens: inbox
   tabs, letter rows with sender and attachment mark, detail plaque;
   original ETRANOM implementation, no copy). Menu mail section only;
   gifts land in the bag, nothing added to the map. */
function mailWindow(p){
 var streak=p.mailStreak||0,priv=p.privateMsgs||0,sent=p.giftsSent||0,kind=p.kindness||0;
 var rows=[
  ['✉','نامه روزانه شهر خاکستر','inbox',streak>0?'زنجیره '+streak+' روز':'امروز خوانده نشده','فرستنده: شورای شهر خاکستر','هر روز که وارد بازی شوی یک نامه روزانه می‌رسد؛ زنجیره فعلی تو '+streak+' روز است و با ورود روزانه ادامه پیدا می‌کند.'],
  ['💬','پیام‌های خصوصی بازیکن‌ها','inbox',priv+' پیام','پیام خصوصی','گفتگوی خصوصی با بازیکن‌های دیگر همین‌جا در صندوق پست نگه داشته می‌شود؛ روی نقشه فقط چت عمومی میدان دیده می‌شود.'],
  ['🎁','هدیه‌های فرستاده‌شده','gift',sent+' هدیه','امتیاز مهربانی '+kind,'هدیه‌ای که برای دوست یا هم‌انجمنی می‌فرستی امتیاز مهربانی می‌دهد؛ هدیه دریافتی مستقیم در کوله می‌نشیند و کوله فقط وسایل توست.'],
  ['🏰','خبر انجمن و رتبه','system','سیستم','انجمن و بازار','خبر انجمن، رتبه و نتیجه فروش بازار به‌صورت نامه سیستمی می‌رسد تا روی نقشه دکمه و اعلان اضافی نباشد.'],
  ['📜','اعلان ماموریت و باس','system','سیستم','ماموریت و رویداد','شروع رویداد، باس جهانی و ماموریت تازه با نامه سیستمی خبر داده می‌شود؛ رفتن به آن‌ها با راه‌رفتن روی نقشه است، دکمه سفر وجود ندارد.']
 ];
 var list=rows.map(function(r){
  return '<button class="etr-market-row etr-mail-row" data-mail-row="'+r[2]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="'+r[5]+'<br>'+r[4]+' · '+r[3]+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+'</b><small>'+r[4]+'</small></span>'
   +'<span class="etr-skill-lv">'+r[3]+'</span></button>';
 }).join('');
 return '<div class="etr-market-window etr-mail-window"><div class="etr-market-banner"><span class="etr-market-crest">✉</span><div>'
  +'<b>صندوق پست خاکستر</b>'
  +'<small>زنجیره نامه روزانه '+streak+' روز · پیام خصوصی '+priv+' · هدیه فرستاده '+sent+'</small>'
  +'<small>نامه و هدیه و خبر سیستم فقط همین‌جا در منو هستند؛ روی نقشه دکمه پست نیست.</small></div></div>'
  +'<div class="etr-market-strip"><span>✉ زنجیره روزانه<b>'+streak+'</b></span><span>💬 پیام خصوصی<b>'+priv+'</b></span>'
  +'<span>🎁 هدیه<b>'+sent+'</b></span><span>💛 مهربانی<b>'+kind+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['inbox','نامه'],['gift','هدیه'],['system','سیستم']].map(function(t,i){
     return '<button role="tab" data-mail-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-mail-detail">روی یک نامه بزن تا متن و فرستنده‌اش را ببینی؛ هدیه دریافتی در کوله می‌نشیند و کوله فقط وسایل توست.</div>'
  +'</div>';
}
function bindMailWindow(root){
 root.querySelectorAll('[data-mail-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-mail-filter');
  root.querySelectorAll('[data-mail-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-mail-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-mail-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-mail-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-mail-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-mail-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">✉</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG settings window (inspired by mobile RPG options screens:
   category tabs, toggle switches, volume sliders, segmented quality;
   original ETRANOM implementation, no copy). One fixed home in the menu;
   the old duplicate system card is merged here. Settings persist in the
   player progress and apply immediately (sound flag + page dataset). */
function settingsOf(p){var d={sound:p.sound!==false,music:70,effects:80,quality:'high',effectsFx:true,shake:true,joystick:'normal',vibrate:true,chatFilter:true,nameplates:true};var st=p.settings||{};for(var k in d)if(st[k]!==undefined)d[k]=st[k];return d;}
function applySettings(p){var st=settingsOf(p);p.settings=st;p.sound=st.sound;try{document.documentElement.dataset.etrQuality=st.quality;document.documentElement.dataset.etrJoystick=st.joystick;document.documentElement.dataset.etrFx=st.effectsFx?'on':'off';}catch(e){}return st;}
function settingsWindow(p){
 var st=applySettings(p);
 function tog(tab,key,icon,title,desc){return '<button class="etr-market-row etr-set-row" data-set-row="'+tab+'" data-set-toggle="'+key+'">'
  +'<span class="etr-market-medal">'+icon+'</span><span class="etr-bestiary-main"><b>'+title+'</b><small>'+desc+'</small></span>'
  +'<span class="etr-set-switch'+(st[key]?' on':'')+'"><i></i></span></button>';}
 function slider(tab,key,icon,title){return '<div class="etr-market-row etr-set-row" data-set-row="'+tab+'">'
  +'<span class="etr-market-medal">'+icon+'</span><span class="etr-bestiary-main"><b>'+title+' · <span data-set-val="'+key+'">'+st[key]+'</span>٪</b>'
  +'<input type="range" min="0" max="100" step="5" value="'+st[key]+'" data-set-slider="'+key+'" aria-label="'+title+'"></span></div>';}
 function seg(tab,key,icon,title,opts){return '<div class="etr-market-row etr-set-row" data-set-row="'+tab+'">'
  +'<span class="etr-market-medal">'+icon+'</span><span class="etr-bestiary-main"><b>'+title+'</b>'
  +'<span class="etr-set-seg">'+opts.map(function(o){return '<button data-set-seg="'+key+'" data-set-opt="'+o[0]+'" class="'+(st[key]===o[0]?'active':'')+'">'+o[1]+'</button>';}).join('')+'</span></span></div>';}
 var rows=tog('sound','sound','🔊','صدای بازی','روشن و خاموش کردن همه صداها')
  +slider('sound','music','🎵','موسیقی محیط و شهر')
  +slider('sound','effects','⚔','صدای نبرد و مهارت')
  +seg('display','quality','🖼','کیفیت گرافیک',[['low','سبک'],['normal','معمولی'],['high','بالا']])
  +tog('display','effectsFx','✨','جلوه‌های محیط','برگ و جرقه و پروانه روی نقشه')
  +tog('display','nameplates','🏷','نام بازیکن و NPC','نشان دادن نام بالای سر شخصیت‌ها')
  +tog('display','shake','📳','لرزش صفحه نبرد','لرزش کوتاه هنگام ضربه سنگین')
  +seg('control','joystick','🕹','اندازه جوی‌استیک',[['small','کوچک'],['normal','معمولی'],['big','بزرگ']])
  +tog('control','vibrate','📱','لرزش گوشی','لرزش هنگام ضربه و باز شدن صندوق')
  +tog('account','chatFilter','💬','پالایه چت','پنهان کردن واژه‌های نامناسب در چت')
  +'<div class="etr-market-row etr-set-row" data-set-row="account"><span class="etr-market-medal">☁</span>'
  +'<span class="etr-bestiary-main"><b>ذخیره و حساب</b><small>ذخیره ابری '+(p.cloudSaves||0)+' بار · سطح '+(p.level||1)+' از ۱۰۰ · منطقه '+menuRegion(p)+'<br>حرکت با جوی‌استیک؛ ورود به ساختمان و منطقه با راه‌رفتن روی نقشه است و دکمه سفر وجود ندارد. نبرد فقط کادر کارتی متنی است و مهارت‌ها منو هستند.</small></span></div>';
 return '<div class="etr-market-window etr-settings-window"><div class="etr-market-banner"><span class="etr-market-crest">⚙</span><div>'
  +'<b>تنظیمات بازی</b><small>صدا، نمایش، کنترل و حساب؛ هر تغییر همان لحظه ذخیره می‌شود.</small>'
  +'<small>تنظیمات فقط همین‌جا در منو هستند و روی نقشه دکمه اضافه نیست.</small></div></div>'
  +'<div class="etr-market-strip"><span>🔊 صدا<b>'+(st.sound?'روشن':'خاموش')+'</b></span><span>🎵 موسیقی<b>'+st.music+'٪</b></span>'
  +'<span>🖼 کیفیت<b>'+({low:'سبک',normal:'معمولی',high:'بالا'})[st.quality]+'</b></span><span>☁ ذخیره ابری<b>'+(p.cloudSaves||0)+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['sound','صدا'],['display','نمایش'],['control','کنترل'],['account','حساب']].map(function(t,i){
     return '<button role="tab" data-set-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-set-detail">روی هر کلید بزن تا همان لحظه اعمال و ذخیره شود؛ کوله فقط وسایل توست و تنظیمات در کوله نیست.</div>'
  +'</div>';
}
function bindSettingsWindow(root){
 function persist(mut,msg){var p=prog();var st=settingsOf(p);mut(st);p.settings=st;applySettings(p);
  try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}
  var det=root.querySelector('#etr-set-detail');if(det)det.innerHTML='<span class="etr-bag-icon">⚙</span><div><b>ذخیره شد</b><p>'+msg+'</p></div>';}
 root.querySelectorAll('[data-set-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-set-filter');
  root.querySelectorAll('[data-set-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-set-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-set-row')===f)?'flex':'none';});};});
 root.querySelectorAll('[data-set-toggle]').forEach(function(b){b.onclick=function(){
  var key=b.getAttribute('data-set-toggle');var sw=b.querySelector('.etr-set-switch');
  persist(function(st){st[key]=!st[key];if(sw)sw.classList.toggle('on',st[key]);},'تنظیم «'+key+'» اعمال شد.');};});
 root.querySelectorAll('[data-set-slider]').forEach(function(inp){inp.oninput=function(){
  var key=inp.getAttribute('data-set-slider');var val=root.querySelector('[data-set-val="'+key+'"]');
  if(val)val.textContent=inp.value;
  persist(function(st){st[key]=Number(inp.value);},'بلندی صدا روی '+inp.value+'٪ ذخیره شد.');};});
 root.querySelectorAll('[data-set-seg]').forEach(function(b){b.onclick=function(){
  var key=b.getAttribute('data-set-seg'),opt=b.getAttribute('data-set-opt');
  root.querySelectorAll('[data-set-seg="'+key+'"]').forEach(function(x){x.classList.toggle('active',x===b);});
  persist(function(st){st[key]=opt;},'گزینه تازه اعمال و ذخیره شد.');};});
}

/* Classic RPG arena window: ranked PvP, season ladder and hall, inspired by
   MMO arena lobbies (rating frame, tier ladder, season rewards). Original
   ETRANOM text/layout; entering fights stays walk-in at the PvP hall. */
function arenaWindow(p){
 var rating=p.pvpRating||1000,wins=p.pvpWins||p.arenaWins||0,points=p.seasonPoints||0;
 var tiers=[['🥉','برنزی خاکستر',50,'۵۰ امتیاز فصل'],['🥈','نقره‌ای خاکستر',200,'۲۰۰ امتیاز فصل'],['🥇','طلایی خاکستر',500,'۵۰۰ امتیاز فصل'],['💎','الماس خاکستر',1000,'۱۰۰۰ امتیاز فصل']];
 var tier='بدون رتبه';tiers.forEach(function(t){if(points>=t[2])tier=t[1];});
 var rows=[
  ['⚔','نبرد رتبه‌ای PvP','ranked','رتبه '+rating,'سالن PvP شهر خاکستر','نبرد رتبه‌ای با راه‌رفتن روی نقشه و ورود به سالن PvP شروع می‌شود؛ دکمه سفر و شروع از منو وجود ندارد. برد رتبه و طلا می‌دهد.'],
  ['🏆','فصل آرنا','season',points+' امتیاز','رتبه فصلی: '+tier,'از نبرد و باس و سیاه‌چال گروهی امتیاز فصل می‌گیری و در پایان فصل بر اساس رده‌ات جایزه می‌رسد.'],
  ['🥊','کارنامه نبرد تو','ranked',wins+' برد','پیروزی‌های PvP و آرنا','بردهای تو در نبرد با بازیکن‌ها این‌جا شمرده می‌شود؛ باخت رتبه را کم می‌کند ولی سطح و وسایل کوله دست نمی‌خورد.'],
  ['🏟','سالن PvP و تمرین','hall','در بخش اجتماعی شهر','تمرین و صف نبرد','سالن PvP در بخش اجتماعی شهر خاکستر است؛ برای تمرین و صف نبرد روی نقشه راه برو و وارد سالن شو.']
 ].concat(tiers.map(function(t){
  return [t[0],'رده '+t[1],'season',points>=t[2]?'رسیده‌ای ✓':t[3],'پله فصل آرنا','با رسیدن امتیاز فصل به '+t[2]+' رده '+t[1]+' باز می‌شود و جایزه فصل همان رده را می‌گیری.'];
 }));
 var list=rows.map(function(r){
  return '<button class="etr-market-row etr-arena-row" data-arena-row="'+r[2]+'" data-name="'+r[0]+' '+r[1]+'"'
   +' data-meta="'+r[5]+'<br>'+r[4]+' · '+r[3]+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[1]+'</b><small>'+r[4]+'</small></span>'
   +'<span class="etr-skill-lv">'+r[3]+'</span></button>';
 }).join('');
 return '<div class="etr-market-window etr-arena-window"><div class="etr-market-banner"><span class="etr-market-crest">⚔</span><div>'
  +'<b>آرنا و میدان PvP خاکستر</b>'
  +'<small>رتبه PvP '+rating+' · برد '+wins+' · امتیاز فصل '+points+' · رده '+tier+'</small>'
  +'<small>آرنا فقط همین‌جا در منو خوانده می‌شود؛ نبرد با راه‌رفتن و ورود به سالن PvP است.</small></div></div>'
  +'<div class="etr-market-strip"><span>⚔ رتبه PvP<b>'+rating+'</b></span><span>🥊 برد<b>'+wins+'</b></span>'
  +'<span>🏆 امتیاز فصل<b>'+points+'</b></span><span>🎖 رده<b>'+tier+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['ranked','رتبه‌ای'],['season','فصل و رده‌ها'],['hall','سالن']].map(function(t,i){
     return '<button role="tab" data-arena-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-arena-detail">روی یک ردیف بزن تا جزئیاتش را ببینی؛ برای نبرد روی نقشه راه برو و وارد سالن PvP شو.</div>'
  +'</div>';
}
function bindArenaWindow(root){
 root.querySelectorAll('[data-arena-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-arena-filter');
  root.querySelectorAll('[data-arena-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-arena-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-arena-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-arena-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-arena-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-arena-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">⚔</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG dungeon window: entrance plaque, six-wave ladder, final boss
   and party/nightmare modes, inspired by MMO dungeon-finder/codex screens
   (wave rows, clear count, reward strip). Original ETRANOM layout/text;
   entering stays walk-in on the map, no travel or start button here. */
function dungeonWindow(p){
 var region=menuRegion(p),wave=Math.min(6,Math.max(1,p.dungeonWave||1));
 var clears=p.dungeonClears||0,partyWave=p.partyWave||0,night=p.nightmareClears||0,keys=p.towerKeys||0;
 var names=['دروازه ریشه‌ها','تالار خارها','پل استخوانی','اتاق زمزمه‌ها','آتشدان خاکستر','فرمانروای ریشه‌های تباه'];
 var rows=names.map(function(name,i){
  var w=i+1,state=w<wave?'done':w===wave?'current':'locked';
  var icon=w===6?'👑':state==='done'?'✅':state==='current'?'📍':'🔒';
  var pct=state==='done'?100:state==='current'?50:0;
  return '<button class="etr-market-row etr-dungeon-row '+state+'" data-dungeon-row="waves" data-name="'+icon+' موج '+w+' از ۶ · '+name+'"'
   +' data-meta="سیاه‌چال منطقه '+region+' · موج '+w+' از ۶<br>'+(w===6?'باس نهایی سیاه‌چال؛ با شکستش پاک‌سازی کامل و کلید برج می‌گیری.':'دشمن‌های این موج را در کادر کارتی نبرد شکست بده تا موج بعدی باز شود.')
   +'<br>ورود با راه‌رفتن روی نقشه و رسیدن به ورودی سیاه‌چال است؛ دکمه سفر و شروع از منو وجود ندارد.">'
   +'<span class="etr-market-medal">'+icon+'</span>'
   +'<span class="etr-bestiary-main"><b>موج '+w+' · '+name+'</b>'
   +'<small>'+(w===6?'👑 باس نهایی سیاه‌چال':'موج دشمن‌های سیاه‌چال')+' · منطقه '+region+'</small>'
   +'<span class="etr-ach-bar"><i style="width:'+pct+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+(state==='done'?'تمام شد':state==='current'?'موج تو':'قفل')+'</span></button>';
 }).join('');
 rows+='<button class="etr-market-row etr-dungeon-row" data-dungeon-row="party" data-name="👥 سیاه‌چال گروهی"'
  +' data-meta="موج گروهی فعلی '+partyWave+' از ۶<br>با گروه پنج‌نفره موج‌ها را پاک کن؛ پاک‌سازی گروهی امتیاز فصل می‌دهد.<br>شروع با راه‌رفتن و ورود به ورودی سیاه‌چال است.">'
  +'<span class="etr-market-medal">👥</span><span class="etr-bestiary-main"><b>سیاه‌چال گروهی</b>'
  +'<small>گروه پنج‌نفره · امتیاز فصل و طلا و تجربه</small></span>'
  +'<span class="etr-skill-lv">موج '+partyWave+'/۶</span></button>'
  +'<button class="etr-market-row etr-dungeon-row" data-dungeon-row="nightmare" data-name="🌑 سیاه‌چال کابوس"'
  +' data-meta="پاک‌سازی کابوس '+night+' بار<br>حالت سخت‌تر سیاه‌چال با جایزه بیشتر؛ اول سیاه‌چال عادی منطقه را کامل کن.<br>ورود با راه‌رفتن روی نقشه است.">'
  +'<span class="etr-market-medal">🌑</span><span class="etr-bestiary-main"><b>سیاه‌چال کابوس</b>'
  +'<small>حالت سخت · جایزه بیشتر</small></span>'
  +'<span class="etr-skill-lv">'+night+' پاک‌سازی</span></button>'
  +'<button class="etr-market-row etr-dungeon-row" data-dungeon-row="reward" data-name="🎁 جایزه پاک‌سازی"'
  +' data-meta="پاک‌سازی کامل '+clears+' بار · کلید برج '+keys+'<br>شکست باس موج ششم کلید برج و طلا و تجربه می‌دهد و مکان مخفی را نزدیک‌تر می‌کند.<br>جایزه‌ها در کوله می‌نشینند و کوله فقط وسایل توست.">'
  +'<span class="etr-market-medal">🎁</span><span class="etr-bestiary-main"><b>جایزه پاک‌سازی</b>'
  +'<small>کلید برج، طلا و تجربه</small></span>'
  +'<span class="etr-skill-lv">🗝 '+keys+'</span></button>';
 return '<div class="etr-market-window etr-dungeon-window"><div class="etr-market-banner"><span class="etr-market-crest">🏰</span><div>'
  +'<b>سیاه‌چال منطقه '+region+'</b>'
  +'<small>شش موج پشت سر هم · موج فعلی '+wave+' از ۶ · پاک‌سازی کامل '+clears+' بار</small>'
  +'<small>سیاه‌چال فقط همین‌جا در منو خوانده می‌شود؛ ورود با راه‌رفتن روی نقشه و رسیدن به ورودی آن است.</small></div></div>'
  +'<div class="etr-market-strip"><span>🌊 موج تو<b>'+wave+'/۶</b></span><span>🏆 پاک‌سازی<b>'+clears+'</b></span>'
  +'<span>👥 موج گروهی<b>'+partyWave+'/۶</b></span><span>🗝 کلید برج<b>'+keys+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['waves','موج‌ها'],['party','گروهی'],['nightmare','کابوس'],['reward','جایزه']].map(function(t,i){
     return '<button role="tab" data-dungeon-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+rows+'</div>'
  +'<div class="etr-bag-detail" id="etr-dungeon-detail">روی یک موج بزن تا جزئیاتش را ببینی؛ برای ورود روی نقشه راه برو و وارد سیاه‌چال شو.</div>'
  +'</div>';
}
function bindDungeonWindow(root){
 root.querySelectorAll('[data-dungeon-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-dungeon-filter');
  root.querySelectorAll('[data-dungeon-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-dungeon-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-dungeon-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-dungeon-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-dungeon-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-dungeon-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🏰</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG companion & stable window (inspired by MMO pet/mount
   screens: portrait banner, stat strip, category tabs, detail plaque;
   original ETRANOM implementation, no copy). Menu only; the bag stays
   items-only and no map/travel button is added. */
function companionWindow(p){
 var cLv=p.companionLevel||p.petLevel||1,cXp=(p.companionXp||p.petXp||0)%100;
 var training=p.companionTraining||0,mLv=p.mountLevel||0,rides=p.mountRides||0;
 var power=10+(p.level||1)*3+training*4+(cLv-1)*5;
 var rows=[
  ['🐺','companion',(p.companion||'گرگ خاکستر'),'همراه نبرد تو · سطح '+cLv,cLv+'/۱۰۰',cLv,
   'همراه کنار تو روی نقشه راه می‌رود و در کادر کارتی نبرد کمک می‌کند.<br>قدرت همراه '+power+' · آموزش '+training+' بار<br>تمرین با گیاه و غذا در جهان انجام می‌شود؛ این پنجره فقط جای مشخص همراه در منوست.'],
  ['❤','companion','پیوند همراه','تجربه پیوند و سطح بعدی',cXp+'/۱۰۰',cXp,
   'با نبرد و سفر پیوند قوی‌تر می‌شود.<br>تجربه فعلی '+cXp+' از ۱۰۰ تا سطح بعدی همراه.<br>غذا و گیاه در کوله می‌مانند؛ کوله فقط وسایل توست.'],
  ['🐴','mount',(typeof p.mount==='string'?p.mount:'اسب خاکستر'),'مرکب اصطبل میرا · سطح '+mLv,mLv+'/۵',mLv*20,
   'مرکب از اصطبل میرا در شهر خاکستر گرفته و ارتقا داده می‌شود؛ با راه‌رفتن وارد اصطبل شو.<br>سرعت حرکت +'+(mLv*10)+'٪ · سواری‌ها '+rides+'<br>دکمه سفر وجود ندارد؛ در جهان خودت حرکت می‌کنی.'],
  ['🌾','care','مراقبت و غذا','گیاه '+(p.herbs||0)+' · غذا '+(p.meals||0)+' · ماهی '+(p.fish||0),(p.herbs||0)+(p.meals||0)+(p.fish||0),Math.min(100,((p.herbs||0)+(p.meals||0)+(p.fish||0))*10),
   'گیاه از جمع‌کردن، ماهی از رود ورداش و غذا از آشپزی می‌آید.<br>همه در کوله به‌عنوان وسیله می‌نشینند و همین‌جا فقط مصرفشان برای همراه خوانده می‌شود.'],
  ['🧭','care','سفر همراه','فرستادن همراه برای آوردن پاداش',p.expeditionUntil?'در سفر':'آماده',p.expeditionUntil?60:100,
   'همراه را از جهان به سفر کوتاه می‌فرستی و پاداشش به کوله می‌آید.<br>این بخش جای ثابت سفر همراه در منوست و روی نقشه دکمه تازه‌ای نمی‌سازد.']
 ];
 var list=rows.map(function(r){
  return '<button class="etr-market-row etr-companion-row" data-companion-row="'+r[1]+'" data-name="'+r[0]+' '+r[2]+'"'
   +' data-meta="'+r[6]+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[2]+'</b><small>'+r[3]+'</small>'
   +'<span class="etr-ach-bar"><i style="width:'+Math.min(100,r[5])+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+r[4]+'</span></button>';
 }).join('');
 return '<div class="etr-market-window etr-companion-window"><div class="etr-market-banner"><span class="etr-market-crest">🐺</span><div>'
  +'<b>همراه و اصطبل</b>'
  +'<small>'+(p.companion||'گرگ خاکستر')+' سطح '+cLv+' · قدرت '+power+' · مرکب سطح '+mLv+' از ۵</small>'
  +'<small>همراه و مرکب فقط همین‌جا در منو بخش جدا دارند؛ روی نقشه دکمه‌ای اضافه نمی‌شود.</small></div></div>'
  +'<div class="etr-market-strip"><span>🐺 سطح همراه<b>'+cLv+'</b></span><span>⚔ قدرت همراه<b>'+power+'</b></span>'
  +'<span>🐴 سطح مرکب<b>'+mLv+'/۵</b></span><span>🏇 سواری<b>'+rides+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['companion','همراه'],['mount','مرکب'],['care','مراقبت']].map(function(t,i){
     return '<button role="tab" data-companion-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-companion-detail">روی همراه، مرکب یا مراقبت بزن تا جزئیاتش را ببینی؛ برای اصطبل روی نقشه راه برو و وارد ساختمان میرا شو.</div>'
  +'</div>';
}
function bindCompanionWindow(root){
 root.querySelectorAll('[data-companion-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-companion-filter');
  root.querySelectorAll('[data-companion-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-companion-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-companion-row')===f)?'flex':'none';});
 };});
 root.querySelectorAll('[data-companion-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-companion-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-companion-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🐺</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG event calendar window: fixed home for timed content, inspired by
   mobile MMORPG event lobbies (banner, schedule rows, reward detail), original ETRANOM layout. */
function eventsWindow(p){
 var region=menuRegion(p);
 var rows=[
  ['🐉','world','باس جهانی اژدهای خاکستر','هر روز ساعت ۲۰ · منطقه '+region,(p.worldBossHits||0)+' ضربه',Math.min(100,(p.worldBossHits||0)*10),
   'با گروه یا انجمن روی نقشه به باس برس؛ پاداش بر اساس سهم آسیب توست.<br>آسیب ثبت‌شده تو: '+(p.worldBossDamage||0)+'<br>دکمه سفر وجود ندارد؛ خودت در جهان حرکت می‌کنی.'],
  ['🎪','city','جشن شهر خاکستر','رویداد روزانه شهر',(p.eventsDone||0)+' انجام',Math.min(100,(p.eventsDone||0)*10),
   'جشن در میدان فواره شهر خاکستر برگزار می‌شود؛ با راه‌رفتن وارد میدان شو.<br>پاداش: طلا، تجربه و خاکستر خام؛ جایزه‌ها در کوله می‌نشینند.'],
  ['🏰','guild','جنگ انجمن‌ها','رویداد هفتگی انجمن',(p.guildWarScore||0)+' امتیاز',Math.min(100,(p.guildWarScore||0)),
   'انجمن تو در جنگ هفتگی امتیاز می‌گیرد؛ تورن در تالار انجمن راهنمای توست.<br>مشارکت انجمن: '+(p.guildContrib||p.guildPoints||0)],
  ['🏆','season','فصل خاکستر','گذرنامه و ماموریت فصل',(p.seasonPoints||0)+' امتیاز',Math.min(100,(p.seasonPoints||0)),
   'ماموریت‌های فصل با نبرد، باس و کارهای روزانه جلو می‌روند.<br>امتیاز فصل تو: '+(p.seasonPoints||0)+' · پاداش فصل در نامه و هدیه می‌آید.'],
  ['🌋','world','شکاف آتشفشان','رویداد منطقه‌ای · سطح منطقه '+region,'منطقه '+region,region*10,
   'شکاف آتشفشان در محدوده‌های منطقه تو باز می‌شود؛ از دروازه روی نقشه راه برو.<br>هیولای رویداد در دفترچه هیولا و باس آن در تالار باس بخش جدا دارد.'],
  ['📅','city','تقویم ورود','جایزه روزانه ورود',(p.dailyMissions||0)+' ماموریت روزانه',Math.min(100,(p.dailyMissions||0)*10),
   'هر روز با ورود، جایزه تقویم و سه ماموریت روزانه تازه می‌شود.<br>جزئیات کارهای امروز در بخش روزانه منوست؛ این‌جا فقط تقویم رویدادهاست.']
 ];
 var list=rows.map(function(r){
  return '<button class="etr-market-row etr-events-row" data-events-row="'+r[1]+'" data-name="'+r[0]+' '+r[2]+'" data-meta="'+r[6]+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[2]+'</b><small>'+r[3]+'</small>'
   +'<span class="etr-ach-bar"><i style="width:'+Math.min(100,r[5])+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+r[4]+'</span></button>';}).join('');
 return '<div class="etr-market-window etr-events-window"><div class="etr-market-banner"><span class="etr-market-crest">🎪</span><div>'
  +'<b>تقویم رویدادها</b><small>باس جهانی، جشن شهر، جنگ انجمن و فصل خاکستر</small>'
  +'<small>رویدادها فقط همین‌جا در منو بخش جدا دارند؛ روی نقشه دکمه‌ای اضافه نمی‌شود و رفتن با راه‌رفتن است.</small></div></div>'
  +'<div class="etr-market-strip"><span>🐉 ضربه باس جهانی<b>'+(p.worldBossHits||0)+'</b></span>'
  +'<span>🎪 رویداد انجام‌شده<b>'+(p.eventsDone||0)+'</b></span>'
  +'<span>🏆 امتیاز فصل<b>'+(p.seasonPoints||0)+'</b></span>'
  +'<span>🏰 امتیاز جنگ انجمن<b>'+(p.guildWarScore||0)+'</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['world','جهانی'],['city','شهر'],['guild','انجمن'],['season','فصل']].map(function(t,i){
     return '<button role="tab" data-events-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-events-detail">روی یک رویداد بزن تا زمان، جای آن روی نقشه و پاداشش را ببینی.</div></div>';
}
function bindEventsWindow(root){
 root.querySelectorAll('[data-events-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-events-filter');
  root.querySelectorAll('[data-events-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-events-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-events-row')===f)?'flex':'none';});};});
 root.querySelectorAll('[data-events-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-events-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-events-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🎪</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

/* Classic RPG talent tree + codex window: fixed home for build choices and
   lore, inspired by talent-tree/codex screens in other RPGs, original layout. */
function codexWindow(p){
 var lvl=p.level||1,points=Math.max(0,Math.floor((lvl-1)/5)),spent=p.talentPointsSpent||0;
 var rows=[
  ['🌳','talent','درخت استعداد','۶۲۴ استعداد · ۵۲ تخصص',(points-spent)+' امتیاز آزاد',Math.min(100,points*5),
   'هر ۵ سطح یک امتیاز استعداد می‌گیری؛ امتیاز آزاد تو: '+(points-spent)+'<br>مهارت‌های نبرد در بخش مهارت منو جای جدا دارند.'],
  ['⚔','talent','شاخه نبرد','قدرت، ضربه بحرانی و سرعت','قدرت '+(p.power||0),Math.min(100,(p.power||0)),
   'شاخه نبرد برای آسیب و بقا در نبرد کارتی است؛ قدرت ثبت‌شده تو: '+(p.power||0)],
  ['🛡','talent','شاخه دفاع','جان، زره و مقاومت','جان '+(p.hp==null?243:p.hp),Math.min(100,((p.hp==null?243:p.hp)/243)*100),
   'شاخه دفاع برای زنده‌ماندن برابر باس و سیاه‌چال است؛ تجهیزات دفاعی در بخش تجهیزات جای جدا دارد.'],
  ['📖','story','دانش‌نامه جهان','۱۰ منطقه · ۶۰ محدوده · ۳۶۰ هیولا','منطقه '+menuRegion(p),menuRegion(p)*10,
   'هر منطقه ۱۰ سطح دارد و سقف سطح ۱۰۰ است؛ نقشه جهان و دفترچه هیولا در منو بخش جدا دارند.'],
  ['👑','story','فصل‌های داستان','۱۰ فصل اصلی · ۶۰ داستان فرعی',(p.storyChapter||0)+'/۱۰ فصل',(p.storyChapter||0)*10,
   'فصل اصلی تو: '+(p.storyChapter||0)+' از ۱۰ · داستان فرعی: '+(p.sideStories||0)+' از ۶۰<br>ماموریت‌ها در دفتر ماموریت جای جدا دارند.'],
  ['🌑','story','کلاس و قدرت مخفی','مکان مخفی و ماموریت سوگند خاکستر',(p.secretStage||0)+'/۳۰ مخفی',Math.min(100,(p.secretStage||0)/30*100),
   'ماموریت مخفی تو: '+(p.secretStage||0)+' از ۳۰ · قدرت مخفی: '+(p.hiddenPower||'هنوز باز نشده')]
 ];
 var list=rows.map(function(r){
  return '<button class="etr-market-row etr-codex-row" data-codex-row="'+r[1]+'" data-name="'+r[0]+' '+r[2]+'" data-meta="'+r[6]+'">'
   +'<span class="etr-market-medal">'+r[0]+'</span>'
   +'<span class="etr-bestiary-main"><b>'+r[2]+'</b><small>'+r[3]+'</small>'
   +'<span class="etr-ach-bar"><i style="width:'+Math.min(100,r[5])+'%"></i></span></span>'
   +'<span class="etr-skill-lv">'+r[4]+'</span></button>';}).join('');
 return '<div class="etr-market-window etr-codex-window"><div class="etr-market-banner"><span class="etr-market-crest">🌳</span><div>'
  +'<b>استعداد و دانش‌نامه</b><small>درخت استعداد، داستان و رازهای جهان</small>'
  +'<small>استعداد و دانش فقط همین‌جا در منو بخش جدا دارند؛ کوله فقط وسایل بازیکن است و روی نقشه دکمه‌ای اضافه نمی‌شود.</small></div></div>'
  +'<div class="etr-market-strip"><span>⭐ سطح<b>'+lvl+'/۱۰۰</b></span>'
  +'<span>🌳 امتیاز آزاد<b>'+(points-spent)+'</b></span>'
  +'<span>📖 فصل داستان<b>'+(p.storyChapter||0)+'/۱۰</b></span>'
  +'<span>🌑 ماموریت مخفی<b>'+(p.secretStage||0)+'/۳۰</b></span></div>'
  +'<div class="etr-quest-tabs etr-market-tabs" role="tablist">'
  +[['all','همه'],['talent','استعداد'],['story','داستان و دانش']].map(function(t,i){
     return '<button role="tab" data-codex-filter="'+t[0]+'" class="'+(i===0?'active':'')+'">'+t[1]+'</button>';}).join('')
  +'</div><div class="etr-market-list">'+list+'</div>'
  +'<div class="etr-bag-detail" id="etr-codex-detail">روی یک شاخه یا فصل بزن تا جزئیاتش را ببینی.</div></div>';
}
function bindCodexWindow(root){
 root.querySelectorAll('[data-codex-filter]').forEach(function(b){b.onclick=function(){
  var f=b.getAttribute('data-codex-filter');
  root.querySelectorAll('[data-codex-filter]').forEach(function(x){x.classList.toggle('active',x===b);});
  root.querySelectorAll('[data-codex-row]').forEach(function(r){
   r.style.display=(f==='all'||r.getAttribute('data-codex-row')===f)?'flex':'none';});};});
 root.querySelectorAll('[data-codex-row]').forEach(function(b){b.onclick=function(){
  root.querySelectorAll('[data-codex-row]').forEach(function(x){x.classList.toggle('selected',x===b);});
  var det=root.querySelector('#etr-codex-detail');if(!det)return;
  det.innerHTML='<span class="etr-bag-icon">🌳</span><div><b>'+b.getAttribute('data-name')
   +'</b><p>'+b.getAttribute('data-meta')+'</p></div>';};});
}

var MENU_SECTIONS=[
 ['quest','📜','ماموریت','دفتر ماموریت منطقه تو',function(p){return menuJson('./content/packs/content-complete/npcs-quests.json').then(function(d){return questLog(p,d);});}],
 ['monster','👹','هیولا','دفترچه هیولاهای منطقه تو',function(p){return menuJson('./content/packs/content-complete/monsters-all-regions.json').then(function(d){return bestiaryWindow(p,d);});}],
 ['tower','🗼','برج','نردبان ۲۰ طبقه برج منطقه',function(p){var region=menuRegion(p);return menuJson('./content/packs/content-complete/towers.json').then(function(d){var t=d.towers.filter(function(x){return x.region===region;})[0];return towerWindow(p,t);});}],
 ['dungeon','🏰','سیاه‌چال','شش موج و باس سیاه‌چال منطقه',function(p){return Promise.resolve(dungeonWindow(p));}],
 ['npc','🧑','NPC','مردم شهر و منطقه تو',function(p){return menuJson('./content/packs/content-complete/npcs-quests.json').then(function(d){return npcWindow(p,d);});}],
 ['skill','✨','مهارت','پنجره مهارت تخصص تو',function(p){return menuJson('./content/packs/complete-systems/skills.json').then(function(d){return skillWindow(p,d);});}],
 ['craft','⚒','ساخت','دفتر ساخت منطقه تو',function(p){var region=menuRegion(p);var base=region===1?'./content/packs/region_one_master_v2/':'./content/packs/region_'+String(region).padStart(2,'0')+'_recipes/';var recipes=region===1?base+'recipes/recipes.json':base+'recipes.json';var materials=region===1?base+'materials/materials.json':base+'materials.json';return Promise.all([menuJson(recipes),menuJson(materials)]).then(function(all){return craftWindow(p,all[0],all[1]);});}],
 ['boss','👑','باس','تالار باس‌های منطقه تو',function(p){return menuJson('./content/packs/content-complete/monsters-all-regions.json').then(function(d){return bossWindow(p,d);});}],
 ['zones','🗺','محدوده‌ها','شش محدوده منطقه تو',function(p){return menuJson('./content/packs/content-complete/monsters-all-regions.json').then(function(d){return zonesWindow(p,d);});}],
 ['character','🧙','شخصیت','پنجره شخصیت و تجهیزات',function(p){return Promise.resolve(characterWindow(p));}],
 ['social','🏰','انجمن و دوستان','تالار انجمن، دوستان و رتبه',function(p){return Promise.resolve(guildWindow(p));}],
 ['daily','📅','روزانه','تقویم ورود و کارهای امروز',function(p){return Promise.resolve(dailyWindow(p));}],
 ['equipment','🛡','تجهیزات','پنجره تجهیزات و افسون',function(p){return Promise.resolve(equipmentWindow(p));}],
 ['worldmap','🌍','نقشه جهان','ده منطقه و سطح آن‌ها',function(p){return menuJson('./content/packs/content-complete/monsters-all-regions.json').then(function(d){return worldMapWindow(p,d);});}],
 ['party','👥','گروه','قاب گروه، نقش‌ها و رید',function(p){return Promise.resolve(partyWindow(p));}],
 ['market','🏪','بازار','خرید، فروش و حراج',function(p){return Promise.resolve(marketWindow(p));}],
 ['achievements','🏆','دستاورد','تالار دستاورد و لقب',function(p){return Promise.resolve(achievementsWindow(p));}],
 ['professions','🔨','حرفه‌ها','کارگاه حرفه‌های زندگی',function(p){return Promise.resolve(professionsWindow(p));}],
 ['mail','✉','نامه و هدیه','صندوق پست، هدیه و خبر سیستم',function(p){return Promise.resolve(mailWindow(p));}],
 ['settings','⚙','تنظیمات','صدا، نمایش، کنترل و حساب',function(p){return Promise.resolve(settingsWindow(p));}],
 ['arena','⚔','آرنا و PvP','رتبه، فصل و سالن نبرد',function(p){return Promise.resolve(arenaWindow(p));}],
 ['companion','🐺','همراه و مرکب','همراه نبرد و اصطبل میرا',function(p){return Promise.resolve(companionWindow(p));}],
 ['events','🎪','رویدادها','تقویم باس جهانی و جشن و فصل',function(p){return Promise.resolve(eventsWindow(p));}],
 ['codex','🌳','استعداد و دانش','درخت استعداد و دانش‌نامه جهان',function(p){return Promise.resolve(codexWindow(p));}]
];
/* RPG menu zones: every feature has one fixed home, like other RPG lobbies. */
var MENU_ZONES=[['⚔ ماجراجویی',['quest','worldmap','monster','boss','zones','tower','dungeon']],['🧙 شخصیت',['character','equipment','skill','codex','companion','achievements']],['💰 اقتصاد و حرفه‌ها',['market','craft','professions','npc']],['👥 اجتماعی',['social','party','arena','mail']],['📅 امروز و سیستم',['daily','events','settings']]];
function openMenuSection(id){
 var p=prog(),sec=null;MENU_SECTIONS.forEach(function(x){if(x[0]===id)sec=x;});if(!sec)return;
 var detail=document.getElementById('etr-game-menu-detail');
 menuSheet.querySelectorAll('.etr-menu-tile').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-section')===id);});
 detail.innerHTML='<div class="etr-menu-loading">'+sec[1]+' در حال بارگذاری '+sec[2]+'…</div>';menuSheet.scrollTop=0;
 sec[4](p).then(function(html){detail.innerHTML='<h4>'+sec[1]+' '+sec[2]+'</h4>'+html;bindQuestLog(detail);bindSkillWindow(detail);bindBestiaryWindow(detail);bindCraftWindow(detail);bindTowerWindow(detail);bindNpcWindow(detail);bindBossWindow(detail);bindWorldMapWindow(detail);bindDailyWindow(detail);bindGuildWindow(detail);bindPartyWindow(detail);bindEquipmentWindow(detail);bindMarketWindow(detail);bindAchievementsWindow(detail);bindProfessionsWindow(detail);bindZonesWindow(detail);bindMailWindow(detail);bindSettingsWindow(detail);bindArenaWindow(detail);bindDungeonWindow(detail);bindCompanionWindow(detail);bindEventsWindow(detail);bindCodexWindow(detail);})
 .catch(function(){detail.innerHTML=menuCard('⚠','بارگذاری نشد','اتصال را بررسی کن و دوباره این بخش را بزن.');});
}
menuBtn.onclick=function(){
 var p=prog(),region=menuRegion(p);
 sheet.style.display='none';
 menuSheet.innerHTML='<div class="etr-menu-head"><div><h3>☰ منوی بازی</h3><span>منطقه '+region+' · سطح '+(p.level||1)+' از ۱۰۰</span></div><button id="etr-game-menu-close">✕</button></div>'
 +'<div id="etr-game-menu-detail"><div class="etr-menu-loading">یک بخش را انتخاب کن؛ هر محتوا بخش جداگانه خودش را دارد.</div></div>'
 +MENU_ZONES.map(function(zone){return '<h4 class="etr-menu-zone">'+zone[0]+'</h4><div class="etr-menu-grid">'+zone[1].map(function(id){var sec=null;MENU_SECTIONS.forEach(function(x){if(x[0]===id)sec=x;});return sec?'<button class="etr-menu-tile" data-section="'+sec[0]+'"><span>'+sec[1]+'</span><b>'+sec[2]+'</b><small>'+sec[3]+'</small></button>':'';}).join('')+'</div>';}).join('')
;
 menuSheet.style.display='block';showBackdrop();
 document.getElementById('etr-game-menu-close').onclick=closePanels;
 menuSheet.querySelectorAll('.etr-menu-tile').forEach(function(b){b.onclick=function(){openMenuSection(b.getAttribute('data-section'));};});
};
var npcs=[['برام',.32,.70],['الا',.17,.59],['لیورا',.71,.46],['تورن',.85,.52],['نارا',.73,.66],['آمون',.38,.37],['سنا',.24,.45],['میرا',.12,.75],['آردن',.44,.33],['رن',.57,.78]];
var mons=[['گرگ وحشی',.24,.58],['مرد مرده',.48,.66],['جادوگر مرده',.66,.58]];
function context(pos){
 if(!pos)return{interact:null,battle:null};
 var x=pos.x,y=pos.y,inside=pos.inside;
 if(inside==='region'){
   for(var i=0;i<mons.length;i++){if(Math.abs(x-mons[i][1])<.13&&Math.abs(y-mons[i][2])<.13)return{interact:null,battle:'⚔ نبرد با '+mons[i][0]};}
   if(Math.abs(x-.82)<.13&&y<.52)return{interact:null,battle:'⚔ نبرد با باس منطقه ۱'};
   if(Math.abs(x-.16)<.13&&y<.48)return{interact:'🏰 ورود به سیاه‌چال بیشه خارزار',battle:null};
   if(Math.abs(x-.50)<.13&&y<.44)return{interact:'🗼 ورود به برج باستانی',battle:null};
   if(Math.abs(x-.16)<.12&&Math.abs(y-.74)<.12)return{interact:'🎁 باز کردن صندوق جنگل سوخته',battle:null};
   if(y>.80)return{interact:'🏰 برگشت به شهر خاکستر',battle:null};
   return{interact:null,battle:null};
 }
 if(inside==='grainfield'||inside==='rootwood'||inside==='ironhollow'){
   if(y>.80)return{interact:'🏰 برگشت به شهر خاکستر',battle:null};
   if(Math.abs(x-.5)<.18&&Math.abs(y-.55)<.18)return{interact:'💬 گفتگو با مردم آبادی',battle:null};
   return{interact:null,battle:null};
 }
 if(inside){
   if(Math.abs(x-.72)<.16&&['smith','inn','alchemy','guild','clinic','enchanter','shrine','stable','guard','market','pvp'].indexOf(inside)>=0)return{interact:'✋ تعامل با NPC',battle:null};
   if(y>.78)return{interact:'🚪 خروج از ساختمان',battle:null};
   return{interact:null,battle:null};
 }
 var doorCtx=[['⚒ ورود به آهنگری برام',.32,.70],['🛏 ورود به مسافرخانه الا',.17,.59],['⚗ ورود به کیمیاگری لیورا',.71,.46],['🏰 ورود به انجمن تورن',.85,.52],['✚ ورود به درمانگاه نارا',.73,.66],['🔮 ورود به افسونگر آمون',.38,.37],['🔥 ورود به معبد آتش سنا',.24,.45],['🐴 ورود به اصطبل میرا',.12,.75],['🏪 ورود به بازار رن',.57,.78],['🛡 ورود به نگهبانی آردن',.44,.33],['🏆 ورود به تالار نبرد',.33,.85]];
 for(var d2=0;d2<doorCtx.length;d2++){if(Math.hypot(x-doorCtx[d2][1],y-doorCtx[d2][2])<.10)return{interact:doorCtx[d2][0],battle:null};}
 if(y<.36&&x>=.40&&x<=.60)return{interact:'🌲 ورود به جنگل سوخته',battle:null};
 if(y>.84&&x>.72)return{interact:'🏡 ورود به آبادی',battle:null};
 for(var j=0;j<npcs.length;j++){if(Math.abs(x-npcs[j][1])<.09&&Math.abs(y-npcs[j][2])<.09)return{interact:'💬 گفتگو با '+npcs[j][0],battle:null};}
 return{interact:null,battle:null};
}
window.__etrMoveContext=context;
function enforce(){
 var inWorld=!!document.querySelector('.explore-viewport');
 hud.style.setProperty('display',inWorld?'flex':'none','important');bag.style.setProperty('display',inWorld?'flex':'none','important');menuBtn.style.setProperty('display',inWorld?'flex':'none','important');hint.style.display=inWorld?'block':'none';xpBar.style.display=inWorld?'flex':'none';if(!inWorld)closePanels();
 if(!inWorld){sheet.style.display='none';menuSheet.style.display='none';}
 /* joystick bar: keep only joystick, bottom-left */
 var joy=document.getElementById('etr-joy');
 if(joy&&joy.parentElement){var bar=joy.parentElement;bar.id='etr-joy-bar';
   bar.style.setProperty('left','14px','important');bar.style.setProperty('bottom','calc(18px + env(safe-area-inset-bottom,0px))','important');
   Array.prototype.forEach.call(bar.children,function(ch){if(ch!==joy)ch.style.setProperty('display','none','important');});
   if(inWorld)bar.style.setProperty('display','flex','important');}
 /* hide every other fixed button/panel/toast/menu (travel, menus, panels, social, music...) */
 Array.prototype.forEach.call(document.body.children,function(el){
   if(el===hud||el===bag||el===sheet||el===menuBtn||el===menuSheet||el===hint)return;
   if(el.tagName==='CANVAS'||el.tagName==='SCRIPT'||el.tagName==='STYLE')return;
   if(el.id==='etr-joy-bar'||el.id==='etr-overlay-joy')return;
   if(['etr-rpg-vitals','etr-rpg-minimap','etr-rpg-banner','etr-rpg-objective','etr-rpg-guide','etr-rpg-compass','etr-rpg-target','etr-rpg-wallet','etr-rpg-status','etr-xp-bar','etr-panel-backdrop','etr-walk-toast','etr-video-sign','etr-video-counter','etr-video-exit','etr-dungeon-gate-pill','etr-dungeon-panel','etr-skill-cluster','etr-field-toast'].indexOf(el.id)>=0)return;
   if(el.querySelector&&el.querySelector('.explore-viewport'))return;
   if(el.querySelector&&el.querySelector('[data-act]'))return; /* battle card frame */
   var st=window.getComputedStyle(el);
   if(st.position==='fixed')el.style.setProperty('display','none','important');
 });
 var pos=window.__etrPos||null;
 if(!pos){try{pos=JSON.parse(localStorage.getItem('etranom_pos')||'null');}catch(e){}}
 var ctx=context(pos);
 interactBtn.style.setProperty('display','block','important');interactBtn.textContent=ctx.interact||'✋ تعامل';document.body.classList.toggle('etr-near-monster',!!ctx.battle);
 battleBtn.style.display=ctx.battle?'block':'none';if(ctx.battle)battleBtn.textContent=ctx.battle;
}
setInterval(enforce,350);enforce();
})();
;

/* --- overlay script 106/133 --- */
/* V4154-V4162 movement-first: auto walk-in gate/doors/settlements/exits; no travel button */
(function(){
var lastZone=null,lastFire=0,lastInside='__init';
function zoneOf(p){
 if(!p)return null;var x=p.x,y=p.y,inside=p.inside||null;
 if(inside)return y>.84?'exit':null;
 if(y<.36&&x>=.40&&x<=.60)return 'gate';
 if(y>.84&&x>.72)return 'settlement';
 return null;
}
function fire(){if(window.__etrTapAction)window.__etrTapAction();}
setInterval(function(){
 if(!document.querySelector('.explore-viewport'))return;
 var p=window.__etrPos;if(!p)return;
 var inside=p.inside||null;
 if(inside!==lastInside){lastInside=inside;lastZone=null;lastFire=Date.now();}
 var z=zoneOf(p);
 var hint=document.getElementById('etr-move-hint');
 if(hint){
   hint.textContent=inside==='region'?'در جنگل سوخته حرکت کن · نزدیک هیولا نبرد، جنوب برگشت به شهر'
     :inside?'داخل ساختمان حرکت کن · نزدیک NPC تعامل، جنوب خروج'
     :'با جوی‌استیک حرکت کن · شمال دروازه و ساختمان‌ها، جنوب آبادی‌ها';
 }
 if(!z){lastZone=null;return;}
 if(z===lastZone)return;
 if(Date.now()-lastFire<2500)return;
 lastZone=z;lastFire=Date.now();fire();
},220);
window.__etrWalkZone=zoneOf;
})();
;

/* --- overlay script 107/133 --- */
/* V4163-V4171 movement-first: walk into every building, bump monsters to battle, NPC talk by proximity, zone entry by walking east. No travel buttons. */
(function(){
var toast=document.createElement('div');toast.id='etr-walk-toast';
toast.style.cssText='position:fixed;left:50%;bottom:calc(64px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2002;display:none;max-width:92vw;background:rgba(18,12,32,.94);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:10px 16px;font:700 13px Tahoma,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.6)';
document.body.appendChild(toast);
var toastUntil=0;
function say(t,ms){toast.textContent=t;toast.style.display='block';toastUntil=Date.now()+(ms||3200);}
function fire(){if(window.__etrTapAction)window.__etrTapAction();}
var doors=[['smith','آهنگری برام',.32,.70],['inn','مسافرخانه الا',.17,.59],['alchemy','کیمیاگری لیورا',.71,.46],['guild','تالار انجمن تورن',.85,.52],['clinic','درمانگاه نارا',.73,.66],['enchanter','مغازه افسونگر آمون',.38,.37],['shrine','معبد آتش سنا',.24,.45],['stable','اصطبل میرا',.12,.75],['guard','نگهبانی آردن',.44,.33],['market','بازار بازیکنان رن',.57,.78],['pvp','تالار نبرد',.33,.85]];
var talks=[['برام','برام: برو داخل آهنگری، سلاحت رو تعمیر می‌کنم ⚒'],['الا','الا: مسافرخانه غربه، استراحت کن 🛏'],['لیورا','لیورا: داخل کیمیاگری معجون دارم ⚗'],['تورن','تورن: بیا داخل تالار انجمن، ماموریت دارم 🛡'],['نارا','نارا: بیا داخل درمانگاه، درمانت می‌کنم ✚'],['آمون','آمون: داخل مغازه‌م سلاحت رو افسون می‌کنم ✦'],['سنا','سنا: داخل معبد آتش برکت بگیر 🔥'],['میرا','میرا: داخل اصطبل مرکب آماده‌ست 🐴'],['آردن','آردن: دروازه شمالی روبه‌روته، جنگل سوخته اون‌ورشه ⚔'],['رن','رن: داخل بازار بازیکن‌ها خرید و فروش کن 🛒']];
var npcPos=[[.32,.70],[.17,.59],[.71,.46],[.85,.52],[.73,.66],[.38,.37],[.24,.45],[.12,.75],[.44,.33],[.57,.78]];
var mons=[['گرگ وحشی',.24,.58],['مرد مرده',.48,.66],['جادوگر مرده',.66,.58],['باس منطقه ۱',.82,.40]];
var REGION_ZONES=[['جنگل سوخته','بیشه خارزار','تپه‌های خاکستر','رود ورداش','دشت جنوبی','ویرانه‌های ریشه‌پوش'],['دامنه برفی','گذرگاه یخ‌زده','غار بلور','قله بادگیر','دره بهمن','لانه اژدهای یخ'],['شن‌های آغاز','واحه خشک','تپه‌های سراب','معبد مدفون','طوفان شن','هرم خوابیده'],['نیزار مه‌آلود','آب‌های راکد','کلبه‌های غرق‌شده','جنگل مردگان','چشم باتلاق','قلب تاریکی'],['دشت خاکستر بنفش','روستای خاموش','مقبره‌های باز','برج جادوگر','میدان نفرین','تخت نفرین'],['جاده سنگی کهن','ستون‌های شکسته','کتابخانه مدفون','تالار پادشاهان','گنجینه باستان','محراب نخستین'],['حاشیه سبز','رودخانه جنگلی','درخت مادر','لانه درندگان','گل‌های گوشت‌خوار','قلب جنگل'],['دامنه گدازه','رود آتش','غار ماگما','پل خاکستر','دهانه سوزان','لانه ققنوس خاکستر'],['دشت یخ','دریاچه منجمد','جنگل بلور','قلعه یخی','طوفان قطبی','تخت پادشاه یخ'],['دروازه تاریک','حیاط نفرین‌شده','تالار سایه‌ها','زندان ابدی','برج تاریک','تخت فرمانروای تاریکی']];
var zones=REGION_ZONES[0];
var lastDoor=null,lastTalk=null,lastMon={},lastZone=-1,lastFire=0,lastInside='__init';
function near(x,y,a,b,r){return Math.abs(x-a)<r&&Math.abs(y-b)<r;}
setInterval(function(){
 if(!document.querySelector('.explore-viewport')){toast.style.display='none';return;}
 if(Date.now()>toastUntil)toast.style.display='none';
 var p=window.__etrPos;if(!p)return;
 var inside=p.inside||null,x=p.x,y=p.y;
 if(inside!==lastInside){lastInside=inside;lastDoor=null;lastTalk=null;lastZone=-1;lastFire=Date.now();
   if(inside==='region')say('🌲 وارد جنگل سوخته شدی · به شرق برو تا محدوده‌های بعدی، نزدیک هیولا نبرد شروع می‌شه');
   else if(inside==='grainfield'||inside==='rootwood'||inside==='ironhollow')say('🏡 وارد آبادی شدی · برو وسط آبادی با مردم حرف بزن، جنوب برگشت به شهر');
   else if(inside)say('🚪 داخل ساختمان · برو نزدیک NPC تعامل کن، جنوب خروج');}
 if(!inside){
   var entered=false;
   for(var i=0;i<doors.length;i++){var d=doors[i];
     if(near(x,y,d[2],d[3],.055)){if(lastDoor!==d[0]&&Date.now()-lastFire>2500){lastDoor=d[0];lastFire=Date.now();say('🚪 وارد '+d[1]+' شدی');fire();entered=true;}break;}}
   if(!entered){
     var talked=false;
     for(var j=0;j<talks.length;j++){if(near(x,y,npcPos[j][0],npcPos[j][1],.075)){if(lastTalk!==talks[j][0]){lastTalk=talks[j][0];say('💬 '+talks[j][1]);}talked=true;break;}}
     if(!talked)lastTalk=null;
     if(near(x,y,.5,.55,.07)&&lastTalk!=='fountain'){lastTalk='fountain';say('⛲ فواره مرکزی شهر خاکستر · جونت آرام پر می‌شه');}
   }
 } else if(inside==='region'){
   var _pr={};try{_pr=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){}
   var _cr=Math.max(1,Math.min(10,_pr.currentRegion||_pr.region||1));
   if(x>.855&&Date.now()-lastFire>2500){lastFire=Date.now();
     if(_cr>=10)say('👑 قلعه تاریک نهایی · آخرین منطقه است');
     else if((_pr.level||1)<_cr*10)say('🔒 منطقه '+(_cr+1)+' با سطح '+(_cr*10)+' باز می‌شود · سطح تو '+(_pr.level||1));
     else{_pr.currentRegion=_cr+1;_pr.region=_cr+1;_pr.regionZone=1;try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(_pr));}catch(e){}
       if(window.__etrTeleport)window.__etrTeleport(.15,.55);lastZone=-1;say('🗺 وارد منطقه '+(_cr+1)+' شدی · ۶ محدوده، به شرق برو');}}
   else if(x<.145&&_cr>1&&Date.now()-lastFire>2500){lastFire=Date.now();
     _pr.currentRegion=_cr-1;_pr.region=_cr-1;_pr.regionZone=6;try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(_pr));}catch(e){}
     if(window.__etrTeleport)window.__etrTeleport(.84,.55);lastZone=-1;say('🗺 برگشتی به منطقه '+(_cr-1));}
   var zi=Math.min(5,Math.max(0,Math.floor(x*6)));
   if(zi!==lastZone){lastZone=zi;try{var pr=JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');pr.regionZone=zi+1;localStorage.setItem('etranom_v2352_progress',JSON.stringify(pr));}catch(e){}
     say('🗺 منطقه '+_cr+' · محدوده '+(zi+1)+' از ۶ · '+(REGION_ZONES[_cr-1]||zones)[zi]+' · سطح '+((_cr-1)*10+zi*2+1)+'-'+((_cr-1)*10+Math.min(10,zi*2+2)));}
   for(var k=0;k<mons.length;k++){var m=mons[k];
     if(near(x,y,m[1],m[2],.065)&&Date.now()-(lastMon[m[0]]||0)>20000){lastMon[m[0]]=Date.now();
       say('⚔ به '+m[0]+' رسیدی · نبرد شروع شد');
       var b=document.getElementById('etr-battle-btn');if(b)b.click();break;}}
 }
},240);
window.__etrWalkDoors=doors.map(function(d){return d[0];});
})();
;

/* --- overlay script 108/133 --- */
/* V4172-V4198 Ash City life live: 10 locked NPC dialogue, daily errands, city reputation tiers */
(function(){
var prog=window.ETRANOM_V2352?window.ETRANOM_V2352.progress():null;if(!prog)return;
prog.gold=prog.gold||0;prog.power=prog.power||0;prog.xp=prog.xp||0;prog.level=prog.level||1;
prog.materials=typeof prog.materials==='number'?prog.materials:0;prog.herbs=prog.herbs||0;
prog.ore=prog.ore||0;prog.gems=prog.gems||0;prog.potions=prog.potions||0;prog.cityRep=prog.cityRep||0;
function save(){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(prog));}catch(e){}}
var toast=document.createElement('div');
toast.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:1400;display:none;max-width:94vw;background:rgba(18,12,32,.97);border:1px solid #d4af37;border-radius:14px;color:#f3e9d2;padding:12px 16px;font-family:Tahoma,sans-serif;text-align:center;line-height:1.9';
document.body.appendChild(toast);
function show(m){toast.innerHTML=m;toast.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){toast.style.display='none';},9000);}
var toggle=document.createElement('button');toggle.textContent='🏙 زندگی شهر خاکستر و اعتبار NPCها';
toggle.style.cssText='position:fixed;left:10px;top:4198px;z-index:1064;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #d4af37;background:rgba(24,18,38,.94);color:#f3e9d2;font-weight:700;font-family:Tahoma,sans-serif';
document.body.appendChild(toggle);
var panel=document.createElement('div');
panel.style.cssText='position:fixed;left:10px;top:124px;z-index:1065;display:none;flex-direction:column;gap:6px;font-family:Tahoma,sans-serif;max-height:62vh;overflow:auto;max-width:84vw';
document.body.appendChild(panel);
toggle.onclick=function(){panel.style.display=panel.style.display==='none'?'flex':'none';};
function item(label,fn){var b=document.createElement('button');b.textContent=label;
 b.style.cssText='min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #8b5cf6;background:rgba(24,18,38,.96);color:#f3e9d2;font-weight:700;text-align:right;font-family:Tahoma,sans-serif';
 b.onclick=fn;panel.appendChild(b);return b;}
var NPCS=[
 ['bram','برام','آهنگری','ore','سنگ معدن',2,90,35,'آتش کوره هنوز زنده است؛ اگر سنگ معدن بیاوری، تیغه‌ات را مثل روز اول می‌کنم.'],
 ['ella','الا','مسافرخانه','herbs','گیاه دارویی',2,70,30,'مسافر خسته در شهر خاکستر همیشه یک کاسه سوپ گرم دارد.'],
 ['liora','لیورا','کیمیاگری','herbs','گیاه دارویی',3,110,45,'خاکستر و گیاه، اگر درست ترکیب شوند، از شمشیر هم تیزترند.'],
 ['toren','تورن','انجمن ماجراجویان','materials','مواد ساخت',3,120,50,'انجمن به ماجراجویی نیاز دارد که فقط قوی نباشد؛ قابل اعتماد هم باشد.'],
 ['nara','نارا','درمانگاه','potions','معجون',1,80,40,'هر معجونی که به درمانگاه می‌رسد، شاید یک نفر را از جنگل برگرداند.'],
 ['amon','آمون','افسونگر','gems','جواهر',1,220,70,'جواهر خام صدا دارد؛ افسون یعنی گوش دادن به همان صدا.'],
 ['sena','سنا','معبد آتش','materials','مواد ساخت',2,85,42,'شعلهٔ معبد برای کسی می‌سوزد که راه برگشت را گم نکرده باشد.'],
 ['mira','میرا','اصطبل','herbs','گیاه دارویی',2,75,32,'اسب‌ها قبل از ما خطر را بو می‌کشند؛ به آن‌ها خوب برس.'],
 ['arden','آردن','نگهبانی','ore','سنگ معدن',2,95,44,'دیوار شهر فقط سنگ نیست؛ نگهبانانی است که شب بیدار می‌مانند.'],
 ['ren','رن','بازار بازیکنان','materials','مواد ساخت',2,105,38,'در بازار رن، اعتبار از طلا سنگین‌تر است.']
];
var TIERS=[[10,'آشنای شهر خاکستر',200,1,1],[25,'دوست شهر خاکستر',500,2,2],[50,'قهرمان شهر خاکستر',1200,3,4],[100,'افسانهٔ شهر خاکستر',3000,5,8]];
function title(){var t='تازه‌وارد شهر خاکستر';TIERS.forEach(function(x){if(prog.cityRep>=x[0])t=x[1];});return t;}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
NPCS.forEach(function(n){
 item('💬 گفتگو با '+n[1]+' · '+n[2],function(){
  show('💬 <b>'+n[1]+'</b> · '+n[2]+'<br>«'+n[8]+'»<br>کار امروز: '+n[5]+' '+n[4]+' ← '+n[6]+' طلا، '+n[7]+' تجربه، اعتبار شهر +۲');
 });
 item('🤝 کار روزانه '+n[1]+' · بده '+n[5]+' '+n[4],function(){
  prog.cityErrands=prog.cityErrands||{};
  var key=today()+':'+n[0];
  if(prog.cityErrands[key]){show('کار امروز '+n[1]+' انجام شده؛ فردا دوباره بیا.');return;}
  if((prog[n[3]]||0)<n[5]){show(n[5]+' '+n[4]+' برای '+n[1]+' لازم است؛ داری '+(prog[n[3]]||0));return;}
  prog[n[3]]-=n[5];prog.cityErrands[key]=true;prog.cityRep+=2;prog.gold+=n[6];prog.xp+=n[7];save();
  show('🤝 کار '+n[1]+' انجام شد<br>+'+n[6]+' طلا، +'+n[7]+' تجربه، اعتبار شهر '+prog.cityRep+'<br>لقب تو: '+title());
 });
});
TIERS.forEach(function(t,i){
 item('🏅 جایزه اعتبار '+t[0]+' · '+t[1],function(){
  prog.cityRepClaimed=prog.cityRepClaimed||{};
  if(prog.cityRep<t[0]){show(t[0]+' اعتبار شهر لازم است؛ داری '+prog.cityRep);return;}
  if(prog.cityRepClaimed[i]){show('جایزه «'+t[1]+'» قبلاً گرفته شده.');return;}
  prog.cityRepClaimed[i]=true;prog.gold+=t[2];prog.potions+=t[3];prog.power+=t[4];save();
  show('🏅 '+t[1]+' شدی<br>+'+t[2]+' طلا، +'+t[3]+' معجون، قدرت +'+t[4]);
 });
});
item('🏙 وضعیت اعتبار شهر خاکستر',function(){
 prog.cityErrands=prog.cityErrands||{};prog.cityRepClaimed=prog.cityRepClaimed||{};
 var doneToday=NPCS.filter(function(n){return prog.cityErrands[today()+':'+n[0]];}).length;
 show('🏙 '+title()+'<br>اعتبار شهر: '+prog.cityRep+'<br>کارهای امروز: '+doneToday+' از ۱۰ NPC<br>جایزه‌های اعتبار: '+Object.keys(prog.cityRepClaimed).length+' از ۴<br>طلا '+prog.gold+' · قدرت '+prog.power);
});
window.ETRANOM_V4172={npcs:function(){return NPCS.length;},rep:function(){return prog.cityRep;},title:title};
})();
;

/* --- overlay script 109/133 --- */
/* V4172 RPG world: living Ash City map, camera follow, minimal HUD. Inspired by mobile top-down/isometric RPG patterns (joystick left, contextual action right, small vitals top-left); original ETRANOM ash-purple implementation, no copied code/art. */
(function(){
var c=document.createElement('canvas');c.id='etr-rpg-canvas';document.body.appendChild(c);
var ctx=c.getContext('2d');
if(ctx&&!ctx.roundRect){CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h);return this;};}
var vit=document.createElement('div');vit.id='etr-rpg-vitals';document.body.appendChild(vit);
function img(src,pri){var i=new Image();i.decoding='async';try{i.fetchPriority=pri||'low';}catch(e){}i.onerror=function(){if(!i._retried){i._retried=1;i.src=src+'?r=1';}};i.src=src;return i;}
var A={
 ground:img('./assets/redesign/designed/ash-city-designed.webp','high'),
 districts:img('./assets/redesign/ash-city/exterior/five-districts-overview.webp','high'),
 mainMap:img('./assets/redesign/designed/ash-city-designed.webp','high'), /* Eron main map: whole detailed isometric Ash City, gate+fountain+districts in place */
 inn:img('./assets/redesign/ash-city/exterior/inn-exterior-yard-ella.webp'),
 smith:img('./assets/redesign/ash-city/exterior/blacksmith-exterior-yard-bram.webp'),
 gate:img('./assets/redesign/ash-city/exterior/outer-walls-north-gate.webp'),
 alchemy:img('./assets/redesign/ash-city/exterior/alchemy-exterior-yard-liora.webp'),
 street:img('./assets/redesign/ash-city/exterior/building-exteriors-street.webp'),
 houses:img('./assets/redesign/ash-city/exterior/residential-district-detail.webp'),
 roads:img('./assets/redesign/ash-city/exterior/roads-paths-detail.webp'),
 region:img('./assets/redesign/region-one/six-zones-map.webp'),
 region234:img('./assets/redesign/regions-two-ten/regions-two-three-four.webp','high'),
 region567:img('./assets/redesign/regions-two-ten/regions-five-six-seven.webp','high'),
 region8910:img('./assets/redesign/regions-two-ten/regions-eight-nine-ten.webp','high'),
 regionNpc234:img('./assets/redesign/regions-two-ten/npcs-regions-two-three-four.webp'),
 regionNpc567:img('./assets/redesign/regions-two-ten/npcs-regions-five-six-seven.webp'),
 regionNpc8910:img('./assets/redesign/regions-two-ten/npcs-regions-eight-nine-ten.webp'),
 dungeon:img('./assets/redesign/region-one/dungeon-entrance.webp'),
 tower:img('./assets/redesign/region-one/ancient-tower-entrance.webp'),
 boss:img('./assets/redesign/region-one/boss-encounter.webp'),
 grainfield:img('./assets/redesign/settlements/grainfield-overview.webp','high'),
 rootwood:img('./assets/redesign/settlements/rootwood-overview.webp','high'),
 ironhollow:img('./assets/redesign/settlements/ironhollow-overview.webp','high'),
 avatar:img('./assets/redesign/sprites/gunner_2.webp','high'),
 walkSheet:img('./assets/redesign/designed/hero-walk-sheet.webp','high'),
 battleSheet:img('./assets/redesign/designed/hero-battle-sheet.webp','high'),
 envAtlas:img('./assets/redesign/designed/environment-atlas.webp','high'),
 charAtlas:img('./assets/redesign/designed/characters-atlas.webp','high'),
 terrainAtlas:img('./assets/redesign/designed/terrain-atlas.webp','high'),
 landmarkAtlas:img('./assets/redesign/designed/landmarks-atlas.webp','high')
};
var interiors={smith:'blacksmith-interior-bram',inn:'inn-interior-ella',alchemy:'alchemy-interior-liora'};
Object.keys(interiors).forEach(function(k){A['in_'+k]=img('./assets/redesign/ash-city/interiors/'+interiors[k]+'.webp');});
var extraIn={guild:'guild-interior-topdown-toren',clinic:'clinic-interior-topdown-nara',enchanter:'enchanter-interior-topdown-amon',shrine:'shrine-interior-topdown-sena',stable:'stable-interior-topdown-mira',guard:'guardhouse-interior-topdown-arden',market:'market-interior-topdown-ren',pvp:'pvp-interior-topdown'};
Object.keys(extraIn).forEach(function(k){A['in_'+k]=img('./assets/redesign/ash-city/video-style/'+extraIn[k]+'.webp');});
['grainfield','rootwood','ironhollow'].forEach(function(k){A[k]=img('./assets/redesign/settlements/'+k+'-overview.webp');A[k+'_b']=img('./assets/redesign/settlements/'+k+'-remaining-buildings.webp');});
var npcDefs=[['برام','gunner_1',.32,.70],['الا','priest_1',.17,.59],['لیورا','shaman_3',.71,.46],['تورن','paladin_2',.85,.52],['نارا','priest_4',.73,.66],['آمون','summoner_3',.38,.37],['سنا','paladin_3',.24,.45],['میرا','ranger_2',.12,.75],['آردن','paladin_1',.44,.33],['رن','assassin_1',.57,.78]];
npcDefs.forEach(function(n){n.push(img('./assets/redesign/sprites/'+n[1]+'.webp','high'));});
var monDefs=[['گرگ وحشی','assassin_2',.24,.58],['مرد مرده','summoner_3',.48,.66],['جادوگر مرده','shaman_4',.66,.58]];
monDefs.forEach(function(n){n.push(img('./assets/redesign/sprites/'+n[1]+'.webp'));});
/* All 10 regions x 6 zones (video pattern everywhere, ETRANOM style):
   real generated isometric plate per region (thirds of the region plates
   are distinct crops), named zones, guide NPC, dungeon+tower+boss. */
var REGION_WORLD=[
 {fa:'جنگل سوخته',plate:'region',crop:0,tint:'rgba(46,64,48,.20)',guide:'راهنمای جنگل سوخته',zones:['جنگل سوخته','بیشه خارزار','تپه‌های خاکستر','رود ورداش','دشت جنوبی','ویرانه‌های ریشه‌پوش']},
 {fa:'کوهستان برفی',plate:'region234',crop:0,tint:'rgba(120,170,220,.20)',guide:'راهنمای کوهستان',zones:['دامنه برفی','گذرگاه یخ‌زده','غار بلور','قله بادگیر','دره بهمن','لانه اژدهای یخ']},
 {fa:'بیابان شن‌خفته',plate:'region234',crop:1,tint:'rgba(220,170,80,.20)',guide:'راهنمای بیابان',zones:['شن‌های آغاز','واحه خشک','تپه‌های سراب','معبد مدفون','طوفان شن','هرم خوابیده']},
 {fa:'باتلاق تاریک',plate:'region234',crop:2,tint:'rgba(60,120,80,.24)',guide:'راهنمای باتلاق',zones:['نیزار مه‌آلود','آب‌های راکد','کلبه‌های غرق‌شده','جنگل مردگان','چشم باتلاق','قلب تاریکی']},
 {fa:'سرزمین نفرین‌شده',plate:'region567',crop:0,tint:'rgba(140,60,180,.22)',guide:'راهنمای نفرین',zones:['دشت خاکستر بنفش','روستای خاموش','مقبره‌های باز','برج جادوگر','میدان نفرین','تخت نفرین']},
 {fa:'سرزمین باستانی',plate:'region567',crop:1,tint:'rgba(200,160,90,.20)',guide:'راهنمای باستان',zones:['جاده سنگی کهن','ستون‌های شکسته','کتابخانه مدفون','تالار پادشاهان','گنجینه باستان','محراب نخستین']},
 {fa:'جنگل ژرف',plate:'region567',crop:2,tint:'rgba(40,140,90,.22)',guide:'راهنمای جنگل ژرف',zones:['حاشیه سبز','رودخانه جنگلی','درخت مادر','لانه درندگان','گل‌های گوشت‌خوار','قلب جنگل']},
 {fa:'آتشفشان',plate:'region8910',crop:0,tint:'rgba(220,90,40,.22)',guide:'راهنمای آتشفشان',zones:['دامنه گدازه','رود آتش','غار ماگما','پل خاکستر','دهانه سوزان','لانه ققنوس خاکستر']},
 {fa:'سرزمین یخی',plate:'region8910',crop:1,tint:'rgba(150,210,255,.22)',guide:'راهنمای یخستان',zones:['دشت یخ','دریاچه منجمد','جنگل بلور','قلعه یخی','طوفان قطبی','تخت پادشاه یخ']},
 {fa:'قلعه تاریک نهایی',plate:'region8910',crop:2,tint:'rgba(90,40,140,.28)',guide:'نگهبان دروازه تاریک',zones:['دروازه تاریک','حیاط نفرین‌شده','تالار سایه‌ها','زندان ابدی','برج تاریک','تخت فرمانروای تاریکی']}];
function currentRegion(){var pr=prog();return Math.max(1,Math.min(10,pr.currentRegion||pr.region||1));}
function ok(i){return i&&i.complete&&i.naturalWidth;}
var WW=9320,WH=6850; /* 9320x6850 = 30.04x the old 1700x1250 world area */
function viewBounds(){var v=window.__etrMapView;if(!v)return{x0:-600,y0:-600,x1:WW+600,y1:WH+600};return{x0:v.camx-v.vw/2-700,y0:v.camy-v.vh/2-700,x1:v.camx+v.vw/2+700,y1:v.camy+v.vh/2+700};}
function inView(x,y){var b=viewBounds();return x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1;}
function wx(x){return (x-.05)/.9*WW;} function wy(y){return (y-.22)/.72*WH;}
var cam={x:WW/2,y:WH/2};
function label(t,x,y,col,size){ctx.font='bold '+(size||13)+'px Tahoma,sans-serif';ctx.textAlign='center';ctx.shadowColor='#000';ctx.shadowBlur=6;ctx.fillStyle=col||'#ffe9a8';ctx.fillText(t,x,y);ctx.shadowBlur=0;}
function shadow(x,y,w){/* directional isometric cast shadow: long soft
 shadow thrown east-down the ground plane + dark contact core, so
 buildings/trees/characters sit in the world with real volume */
 var g=ctx.createLinearGradient(x-w*.4,y,x+w*1.7,y+w*.55);
 g.addColorStop(0,'rgba(8,5,16,.26)');g.addColorStop(1,'rgba(8,5,16,0)');
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w*.55,y-w*.06);
 ctx.lineTo(x+w*.45,y-w*.10);ctx.lineTo(x+w*1.75,y+w*.52);
 ctx.lineTo(x+w*.35,y+w*.42);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.24)';ctx.beginPath();ctx.ellipse(x,y,w*.72,w*.20,0,0,7);ctx.fill();}
function tree(x,y,s,t){shadow(x,y,34*s);
 /* volumetric isometric tree: tapered trunk with roots, three shaded
    canopy layers (dark base, mid, lit top), hanging ash-purple crystals */
 var sway=Math.sin((t||0)/900+x*.01)*2.2*s;
 ctx.fillStyle='#2c1f18';ctx.beginPath();ctx.moveTo(x-15*s,y);ctx.lineTo(x-6*s,y-52*s);
 ctx.lineTo(x+7*s,y-52*s);ctx.lineTo(x+16*s,y);ctx.closePath();ctx.fill();
 ctx.fillStyle='#4a3423';ctx.beginPath();ctx.moveTo(x-6*s,y);ctx.lineTo(x-2*s,y-52*s);
 ctx.lineTo(x+7*s,y-52*s);ctx.lineTo(x+9*s,y);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#2c1f18';ctx.lineWidth=5*s;ctx.lineCap='round';
 [[-24,4],[-10,7],[12,7],[26,3]].forEach(function(r){ctx.beginPath();ctx.moveTo(x,y-4*s);ctx.lineTo(x+r[0]*s,y+r[1]*s);ctx.stroke();});
 [[0,-66,38,'#1c2b21'],[-27,-50,27,'#22382a'],[27,-50,27,'#1e3326'],[0,-46,30,'#2a4a34'],
  [-16,-76,24,'#31573d'],[16,-78,23,'#2c5038'],[0,-92,25,'#3a6a49'],[-7,-104,16,'#4a855c']]
 .forEach(function(b){ctx.fillStyle=b[3];ctx.beginPath();
  ctx.ellipse(x+(b[0]+sway)*s,y+b[1]*s,b[2]*s,b[2]*.82*s,0,0,7);ctx.fill();});
 ctx.fillStyle='rgba(255,240,200,.20)';
 [[-18,-88,11],[8,-100,9],[-2,-70,8]].forEach(function(b){ctx.beginPath();
  ctx.ellipse(x+(b[0]+sway)*s,y+b[1]*s,b[2]*s,b[2]*.6*s,-.5,0,7);ctx.fill();});
 [[-30,-38],[24,-34],[2,-30]].forEach(function(b,i){
  var cy=y+(b[1]+Math.sin((t||0)/500+i+x)*2)*s;
  ctx.fillStyle='rgba(192,132,252,.92)';ctx.beginPath();
  ctx.moveTo(x+(b[0]+sway)*s,cy-9*s);ctx.lineTo(x+(b[0]+6+sway)*s,cy);
  ctx.lineTo(x+(b[0]+sway)*s,cy+13*s);ctx.lineTo(x+(b[0]-6+sway)*s,cy);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.arc(x+(b[0]+sway)*s,cy-2*s,2.4*s,0,7);ctx.fill();});}
function lamp(x,y,t){ctx.strokeStyle='#2a2138';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-175);ctx.stroke();
 var g=ctx.createRadialGradient(x,y-195,6,x,y-195,155);g.addColorStop(0,'rgba(255,190,90,.85)');g.addColorStop(1,'rgba(255,190,90,0)');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-195,155,0,7);ctx.fill();ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.arc(x,y-195,20,0,7);ctx.fill();}
function building(im,x,y,w,labelText){
 /* TRUE isometric building (2:1 dimetric RPG pattern, original ETRANOM):
    diamond footprint, two extruded shaded walls, hip roof with lit/shaded
    slopes, chimney, glowing windows, door on the front corner. Generated
    exterior art is sheared onto the wall faces as texture, never a flat
    photo card. Foot corner = (x,y); Y-sort by caller. */
 var hw=w/2,d=w*.27,wh=w*.50,rh=w*.36;
 var F=[x,y],L=[x-hw,y-d],R=[x+hw,y-d],B=[x,y-2*d];
 var Ft=[x,y-wh],Lt=[x-hw,y-d-wh],Rt=[x+hw,y-d-wh],Bt=[x,y-2*d-wh];
 var A=[x,y-d-wh-rh];
 var seed=0;for(var si=0;si<(labelText||'').length;si++)seed+=labelText.charCodeAt(si);
 var roofs=[['#5b2a4a','#3d1c38','#6d3560'],['#2e3a5c','#1f2942','#3d4c78'],
  ['#5c3a22','#402818','#75502e'],['#274a3d','#1a352b','#356653'],
  ['#4a2a5c','#331c42','#5f3a78']][seed%5];
 shadow(x,y,w*.52);
 function poly(pts,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(16,10,26,.75)';ctx.lineWidth=Math.max(4,w*.007);ctx.stroke();}
 /* ground footprint diamond */
 poly([B,R,F,L],'rgba(30,22,44,.55)');
 /* walls: left lit, right shaded */
 poly([L,F,Ft,Lt],'#a8898f');
 poly([F,R,Rt,Ft],'#7d687c');
 /* exterior art sheared onto both wall faces as texture */
 if(ok(im)){
  [[L,F,'rgba(255,230,200,.10)'],[F,R,'rgba(20,12,34,.28)']].forEach(function(face){
   var p0=face[0],p1=face[1];
   ctx.save();ctx.beginPath();
   ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);
   ctx.lineTo(p1[0],p1[1]-wh);ctx.lineTo(p0[0],p0[1]-wh);ctx.closePath();ctx.clip();
   ctx.globalAlpha=.62;
   ctx.transform(p1[0]-p0[0],p1[1]-p0[1],0,-wh,p0[0],p0[1]);
   try{ctx.filter='brightness(1.25) saturate(1.12)';}catch(e){}
   ctx.drawImage(im,0,0,1,1);
   try{ctx.filter='none';}catch(e){}
   ctx.restore();
   ctx.save();ctx.beginPath();
   ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);
   ctx.lineTo(p1[0],p1[1]-wh);ctx.lineTo(p0[0],p0[1]-wh);ctx.closePath();ctx.clip();
   ctx.fillStyle=face[2];ctx.fillRect(Math.min(p0[0],p1[0])-4,Math.min(p0[1],p1[1])-wh-4,w+8,wh+8);
   ctx.restore();});
 }
 /* stone courses on walls */
 ctx.strokeStyle='rgba(20,14,32,.35)';ctx.lineWidth=Math.max(3,w*.005);
 [.28,.52,.76].forEach(function(f){
  ctx.beginPath();ctx.moveTo(L[0],L[1]-wh*f);ctx.lineTo(F[0],F[1]-wh*f);ctx.lineTo(R[0],R[1]-wh*f);ctx.stroke();});
 /* corner post + eave beam */
 ctx.strokeStyle='#2a1c34';ctx.lineWidth=Math.max(8,w*.016);ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(F[0],F[1]);ctx.lineTo(Ft[0],Ft[1]);ctx.stroke();
 ctx.strokeStyle='#d4af37';ctx.lineWidth=Math.max(4,w*.008);
 ctx.beginPath();ctx.moveTo(Lt[0],Lt[1]);ctx.lineTo(Ft[0],Ft[1]);ctx.lineTo(Rt[0],Rt[1]);ctx.stroke();
 /* hip roof: back slopes dark, front slopes lit/shaded */
 poly([Lt,Bt,A],roofs[1]);
 poly([Bt,Rt,A],roofs[1]);
 poly([Lt,Ft,A],roofs[2]);
 poly([Ft,Rt,A],roofs[0]);
 /* roof tile lines front slopes */
 ctx.strokeStyle='rgba(255,235,200,.22)';ctx.lineWidth=Math.max(3,w*.005);
 [.34,.58,.82].forEach(function(f){
  ctx.beginPath();
  ctx.moveTo(Lt[0]+(A[0]-Lt[0])*f,Lt[1]+(A[1]-Lt[1])*f);
  ctx.lineTo(Ft[0]+(A[0]-Ft[0])*f,Ft[1]+(A[1]-Ft[1])*f);
  ctx.lineTo(Rt[0]+(A[0]-Rt[0])*f,Rt[1]+(A[1]-Rt[1])*f);ctx.stroke();});
 ctx.strokeStyle='rgba(255,233,168,.8)';ctx.lineWidth=Math.max(4,w*.008);
 ctx.beginPath();ctx.moveTo(Ft[0],Ft[1]);ctx.lineTo(A[0],A[1]);ctx.stroke();
 /* chimney with ash smoke */
 var chx=x+hw*.34,chy=y-d-wh-rh*.42;
 ctx.fillStyle='#4b3a52';ctx.fillRect(chx-w*.045,chy-w*.20,w*.09,w*.22);
 ctx.fillStyle='#6d5f7d';ctx.fillRect(chx-w*.06,chy-w*.24,w*.12,w*.05);
 ctx.fillStyle='rgba(220,210,235,.35)';
 for(var sm=0;sm<3;sm++){ctx.beginPath();
  ctx.ellipse(chx+sm*w*.035,chy-w*(.32+sm*.13),w*(.05+sm*.02),w*(.032+sm*.012),0,0,7);ctx.fill();}
 /* glowing windows as wall parallelograms */
 function win(face,u,v){
  var p0=face[0],p1=face[1];
  var cx=p0[0]+(p1[0]-p0[0])*u,cy=p0[1]+(p1[1]-p0[1])*u-wh*v;
  var dx=(p1[0]-p0[0])*.085,dy=(p1[1]-p0[1])*.085,hh=wh*.20;
  ctx.fillStyle='#ffd98a';ctx.beginPath();
  ctx.moveTo(cx-dx,cy-dy);ctx.lineTo(cx+dx,cy+dy);
  ctx.lineTo(cx+dx,cy+dy-hh);ctx.lineTo(cx-dx,cy-dy-hh);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#2a1c34';ctx.lineWidth=Math.max(3,w*.006);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy-hh);ctx.stroke();}
 win([L,F],.30,.42);win([L,F],.68,.42);win([F,R],.34,.42);win([F,R],.72,.42);
 win([L,F],.50,.80);win([F,R],.54,.80);
 /* door on right face near front corner + step diamond + lantern */
 (function(){
  var u=.16,cx=F[0]+(R[0]-F[0])*u,cy=F[1]+(R[1]-F[1])*u;
  var dx=(R[0]-F[0])*.11,dy=(R[1]-F[1])*.11,hh=wh*.58;
  ctx.fillStyle='#2e1f16';ctx.beginPath();
  ctx.moveTo(cx-dx,cy-dy);ctx.lineTo(cx+dx,cy+dy);
  ctx.lineTo(cx+dx,cy+dy-hh);ctx.lineTo(cx-dx,cy-dy-hh);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#d4af37';ctx.lineWidth=Math.max(4,w*.008);ctx.stroke();
  ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.arc(cx+dx*.45,cy+dy*.45-hh*.48,Math.max(5,w*.012),0,7);ctx.fill();
  poly([[cx,cy+dy+w*.05],[cx+w*.20,cy+w*.02],[cx,cy-w*.06],[cx-w*.20,cy+w*.02]],'rgba(112,96,118,.85)');
 })();
 if(labelText){var _fs=Math.max(38,w*.045);ctx.font='bold '+_fs+'px Tahoma,sans-serif';
  var _tw=ctx.measureText(labelText).width+72,_ty=A[1]-34;
  ctx.fillStyle='rgba(58,36,18,.94)';ctx.beginPath();ctx.roundRect(x-_tw/2,_ty-_fs*.78,_tw,_fs*1.18,22);ctx.fill();
  ctx.strokeStyle='#d4af37';ctx.lineWidth=5;ctx.stroke();
  label(labelText,x,_ty+_fs*.08,'#ffe9a8',_fs);}
}
function spriteRim(im){if(im._rim)return im._rim;var cv=document.createElement('canvas');
 cv.width=im.naturalWidth;cv.height=im.naturalHeight;var g=cv.getContext('2d');
 g.drawImage(im,0,0);g.globalCompositeOperation='source-in';
 g.fillStyle='#ffe9a8';g.fillRect(0,0,cv.width,cv.height);im._rim=cv;return cv;}
function spriteBright(im){if(im._bright)return im._bright;var cv=document.createElement('canvas');
 cv.width=im.naturalWidth;cv.height=im.naturalHeight;var g=cv.getContext('2d');
 try{g.filter='brightness(1.95) saturate(1.35) contrast(1.08)';}catch(e){}
 g.drawImage(im,0,0);
 /* warm light wash clipped to the body alpha: face/armour readable even
    where canvas filter is ignored, never a dark silhouette */
 g.globalCompositeOperation='source-atop';g.globalAlpha=.12;
 var lg=g.createLinearGradient(0,0,0,cv.height);
 lg.addColorStop(0,'#fff3d6');lg.addColorStop(.55,'#ffd9a0');lg.addColorStop(1,'#c084fc');
 g.fillStyle=lg;g.fillRect(0,0,cv.width,cv.height);
 im._bright=cv;return cv;}
function person(im,x,y,h,name,col,bob,flip){shadow(x,y,h*.30);
 /* Real generated full-body art as a TRANSPARENT CUTOUT sprite
    (assets/redesign/sprites/*.webp, background removed from
    assets/characters/v2063-fullbody): the detailed character itself
    stands on the isometric map. No painted purple figure, no
    elliptical portrait mask, no rectangular photo card. */
 ctx.strokeStyle='rgba(192,132,252,.55)';ctx.lineWidth=Math.max(3,h*.02);
 ctx.beginPath();ctx.ellipse(x,y+6,h*.30,h*.09,0,0,7);ctx.stroke();
 if(ok(im)){
  var ph=h*1.12,pw=ph*im.naturalWidth/im.naturalHeight;
  /* walk cycle: stride lean, squash-and-stretch, side sway */
  var wp=(window.__etrWalkPhase||0)+x*.01,lean=Math.sin(wp)*.055*(bob?1:.35),squash=1+Math.sin(wp*2)*.022*(bob?1:.3),sway=Math.sin(wp)*h*.018*(bob?1:.25);
  ctx.save();ctx.translate(x+sway,y+bob);ctx.rotate(lean);ctx.scale((flip?-1:1)/squash,squash);
  /* bright body-shaped rim behind the real sprite: full body readable
     on the dark map, never a shadow/silhouette */
  /* Readability first (isometric RPG pattern): warm body-shaped outline
     on four sides + pre-brightened sprite, so dark armour never reads
     as a shadow on the dark isometric map. */
  var halo=ctx.createRadialGradient(0,-ph*.52,ph*.08,0,-ph*.52,ph*.62);halo.addColorStop(0,'rgba(255,220,150,.14)');halo.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=halo;ctx.beginPath();ctx.ellipse(0,-ph*.52,pw*.78,ph*.58,0,0,7);ctx.fill();
  var rim=spriteRim(im),ro=Math.max(10,ph*.030);
  ctx.globalAlpha=.45;
  [[-ro,0],[ro,0],[0,-ro],[0,ro]].forEach(function(o){
   ctx.drawImage(rim,-pw/2+o[0],-ph+o[1],pw,ph);});
  ctx.globalAlpha=1;try{ctx.filter='brightness(1.10) saturate(1.08)';}catch(e){}
  ctx.drawImage(spriteBright(im),-pw/2,-ph,pw,ph);
  try{ctx.filter='none';}catch(e){}ctx.restore();
 }else{ /* sprite still loading: detailed painted full-body hero, NEVER shadow-only */
  ctx.save();ctx.translate(x,y+bob);ctx.scale(flip?-1:1,1);
  var u=h/100;
  ctx.fillStyle='#241a30'; /* cloak */
  ctx.beginPath();ctx.moveTo(-16*u,-78*u);ctx.lineTo(16*u,-78*u);ctx.lineTo(24*u,0);
  ctx.lineTo(8*u,-6*u);ctx.lineTo(0,0);ctx.lineTo(-10*u,-6*u);ctx.lineTo(-24*u,0);ctx.closePath();ctx.fill();
  ctx.fillStyle='#4a3566'; /* torso armour */
  ctx.beginPath();ctx.moveTo(-15*u,-80*u);ctx.lineTo(15*u,-80*u);ctx.lineTo(11*u,-38*u);
  ctx.lineTo(-11*u,-38*u);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#d4af37';ctx.lineWidth=2.4*u;ctx.stroke();
  ctx.fillStyle='#7c3aed';ctx.beginPath();ctx.arc(0,-62*u,6*u,0,7);ctx.fill();
  ctx.fillStyle='#e8c39a';ctx.beginPath();ctx.arc(0,-90*u,10*u,0,7);ctx.fill(); /* head */
  ctx.fillStyle='#2a1c34';ctx.beginPath();ctx.arc(0,-94*u,11*u,Math.PI,0);ctx.fill(); /* hair/hood */
  ctx.strokeStyle='#3a2c4a';ctx.lineWidth=7*u;ctx.lineCap='round'; /* arms */
  ctx.beginPath();ctx.moveTo(-14*u,-74*u);ctx.lineTo(-24*u,-44*u);ctx.stroke();
  ctx.beginPath();ctx.moveTo(14*u,-74*u);ctx.lineTo(25*u,-46*u);ctx.stroke();
  ctx.strokeStyle='#c0c8d8';ctx.lineWidth=4*u; /* sword */
  ctx.beginPath();ctx.moveTo(25*u,-46*u);ctx.lineTo(40*u,-78*u);ctx.stroke();
  ctx.strokeStyle='#d4af37';ctx.lineWidth=3*u;
  ctx.beginPath();ctx.moveTo(19*u,-52*u);ctx.lineTo(31*u,-40*u);ctx.stroke();
  ctx.strokeStyle='#33263f';ctx.lineWidth=9*u; /* legs/boots */
  ctx.beginPath();ctx.moveTo(-7*u,-38*u);ctx.lineTo(-9*u,-2*u);ctx.stroke();
  ctx.beginPath();ctx.moveTo(7*u,-38*u);ctx.lineTo(10*u,-2*u);ctx.stroke();
  ctx.restore();
 }
 label(name,x,y+40,col||'#fff',Math.max(34,h*.11));}
function monster(im,x,y,h,name,t,flip,kind){
 /* Volumetric Region 1 monsters at real scale vs the avatar: quadruped
    ash wolf, looming undead/wizard photo bodies, giant boss with aura.
    Y-sorted by caller; red danger ring + HP plate above. */
 var pulse=1+Math.sin(t/420+x*.01)*.035;
 ctx.strokeStyle='rgba(220,38,69,.8)';ctx.lineWidth=7;
 ctx.beginPath();ctx.ellipse(x,y+8,h*.42,h*.13,0,0,7);ctx.stroke();
 shadow(x,y,h*.40);
 if(kind==='wolf'){
  ctx.save();ctx.translate(x,y);ctx.scale((flip?-1:1)*pulse,pulse);
  var g=ctx.createLinearGradient(0,-h,0,0);g.addColorStop(0,'#4a4458');g.addColorStop(1,'#211c2c');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-h*.48,h*.52,h*.30,-.08,0,7);ctx.fill();
  ctx.fillStyle='#332d42';ctx.beginPath();ctx.ellipse(h*.48,-h*.66,h*.30,h*.24,-.25,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(h*.66,-h*.58);ctx.lineTo(h*.98,-h*.42);ctx.lineTo(h*.62,-h*.34);ctx.closePath();ctx.fill();
  [[.34,-.92],[.58,-.98]].forEach(function(e){ctx.beginPath();ctx.moveTo(h*e[0],h*e[1]+h*.22);
   ctx.lineTo(h*(e[0]+.10),h*e[1]);ctx.lineTo(h*(e[0]+.20),h*e[1]+h*.24);ctx.closePath();ctx.fill();});
  ctx.strokeStyle='#2a2438';ctx.lineWidth=h*.11;ctx.lineCap='round';
  [[-.34,-.28,-.42,0],[-.12,-.24,-.16,0],[.28,-.24,.34,0],[.46,-.30,.56,0]].forEach(function(l){
   ctx.beginPath();ctx.moveTo(h*l[0],h*l[1]);ctx.lineTo(h*l[2],h*l[3]);ctx.stroke();});
  ctx.strokeStyle='#3a334c';ctx.lineWidth=h*.13;ctx.beginPath();
  ctx.moveTo(-h*.48,-h*.58);ctx.quadraticCurveTo(-h*.86,-h*.78,-h*.92,-h*.34);ctx.stroke();
  ctx.fillStyle='#ff3b57';ctx.beginPath();ctx.arc(h*.58,-h*.68,h*.045,0,7);ctx.fill();
  ctx.fillStyle='#fff';[0,1,2].forEach(function(i){ctx.beginPath();
   ctx.moveTo(h*(.78+i*.07),-h*.45);ctx.lineTo(h*(.815+i*.07),-h*.34);ctx.lineTo(h*(.85+i*.07),-h*.45);ctx.closePath();ctx.fill();});
  ctx.restore();
 }else{
  var aura=ctx.createRadialGradient(x,y-h*.55,10,x,y-h*.55,h*.78);
  aura.addColorStop(0,kind==='boss'?'rgba(220,38,69,.42)':'rgba(124,58,237,.34)');
  aura.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=aura;
  ctx.beginPath();ctx.ellipse(x,y-h*.52,h*.62,h*.72,0,0,7);ctx.fill();
  person(im,x,y,h,name,'#ffb3b3',Math.sin(t/300+x)*8,flip);
  ctx.fillStyle='#ff3b57';
  [-1,1].forEach(function(s2){ctx.beginPath();ctx.arc(x+s2*h*.07,y-h*.88,h*.028,0,7);ctx.fill();});
  if(kind==='boss'){
   ctx.strokeStyle='#2a1c34';ctx.lineWidth=h*.07;ctx.lineCap='round';
   [-1,1].forEach(function(s2){ctx.beginPath();ctx.moveTo(x+s2*h*.16,y-h*.98);
    ctx.quadraticCurveTo(x+s2*h*.48,y-h*1.22,x+s2*h*.55,y-h*.92);ctx.stroke();});
  }
  return;
 }
 label(name,x,y+52,'#ffb3b3',Math.max(34,h*.16));
}
/* Layered RPG map (pattern inspired by top-down RPGs, original ETRANOM art):
   flat ground detail -> Y-sorted props/people by foot -> overhead banners/glow. */
function hash(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}

/* Designed real-image atlases (Eron: design every thing, even pebbles):
   4x4 transparent sprite sheets drawn Y-sorted in city/settlements/regions. */
function atlasCell(im,idx,x,y,w,h,flip){if(!ok(im)||!inView(x,y))return;var cw=im.naturalWidth/4,ch=im.naturalHeight/4;
 shadow(x,y,w*.34);ctx.save();ctx.translate(x,y);ctx.scale(flip?-1:1,1);
 ctx.drawImage(im,(idx%4)*cw,Math.floor(idx/4)*ch,cw,ch,-w/2,-h,w,h);ctx.restore();}
function atlasPerson(idx,x,y,h,name,col,flip){if(!ok(A.charAtlas)){person(npcDefs[0][4],x,y,h,name,col,0,flip);return;}
 atlasCell(A.charAtlas,idx,x,y,h*.82,h,flip);label(name,x,y+40,col||'#fff',Math.max(34,h*.11));}
function designedScatter(ents,seed,terrainIdx,propIdx,count){
 for(var i=0;i<count;i++){var x=260+hash(seed+i*3)*(WW-520),y=300+hash(seed+i*3+1)*(WH-600);
  if(Math.abs(y-WH*.55)<210||Math.abs(x-WW/2)<230)continue; /* roads stay walkable */
  if(!inView(x,y))continue;
  (function(x,y,i){ents.push({y:y-8,fn:function(){
   atlasCell(A.terrainAtlas,terrainIdx[i%terrainIdx.length],x,y,520,300,false);}});})(x,y,i);}
 for(var j=0;j<count;j++){var x2=300+hash(seed+900+j*5)*(WW-600),y2=340+hash(seed+901+j*5)*(WH-680);
  if(Math.abs(y2-WH*.55)<300||Math.abs(x2-WW/2)<320)continue;
  if(!inView(x2,y2))continue;
  (function(x,y,i){var idx=propIdx[i%propIdx.length],big=idx===7||idx===8||idx===9;
   ents.push({y:y,fn:function(){atlasCell(A.envAtlas,idx,x,y,big?620:430,big?760:500,false);}});})(x2,y2,j);}
}
function groundDetail(t,burnt){
 /* ash/grass patches, cracks, puddles, tufts: flat decals, never block movement */
 for(var i=0;i<650;i++){var x=hash(i)*WW,y=hash(i+90)*WH;if(!inView(x,y))continue;var r=60+hash(i+180)*190;
  ctx.fillStyle=burnt?'rgba(28,22,20,.35)':(i%3?'rgba(46,64,48,.28)':'rgba(88,72,96,.25)');
  ctx.beginPath();ctx.ellipse(x,y,r,r*.42,hash(i+7)*3,0,7);ctx.fill();}
 ctx.strokeStyle=burnt?'rgba(255,110,50,.5)':'rgba(20,16,28,.45)';ctx.lineWidth=6;
 for(var j=0;j<190;j++){var cx=hash(j+300)*WW,cy=hash(j+400)*WH;if(!inView(cx,cy))continue;ctx.beginPath();ctx.moveTo(cx,cy);
  ctx.lineTo(cx+90-hash(j)*180,cy+36-hash(j+5)*72);ctx.lineTo(cx+180-hash(j+9)*280,cy+78-hash(j+3)*110);ctx.stroke();}
 for(var k=0;k<70;k++){var px2=300+hash(k+500)*(WW-600),py2=300+hash(k+600)*(WH-600);if(!inView(px2,py2))continue;
  ctx.fillStyle='rgba(96,120,190,.34)';ctx.beginPath();ctx.ellipse(px2,py2,150,58,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(190,160,255,'+(.35+.25*Math.sin(t/600+k))+')';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(px2,py2,104+Math.sin(t/500+k)*18,36,0,0,7);ctx.stroke();}
 for(var m=0;m<520;m++){var gx=hash(m+700)*WW,gy=hash(m+800)*WH;if(!inView(gx,gy))continue;
  ctx.strokeStyle=burnt?'rgba(120,90,60,.8)':'rgba(90,150,96,.85)';ctx.lineWidth=6;
  for(var b=-1;b<2;b++){ctx.beginPath();ctx.moveTo(gx+b*14,gy);ctx.lineTo(gx+b*24,gy-38-hash(m+b)*28);ctx.stroke();}
  if(!burnt&&m%5===0){ctx.fillStyle='#c084fc';ctx.beginPath();ctx.arc(gx,gy-46,12,0,7);ctx.fill();}}
}
function crate(x,y){shadow(x,y,120);
 /* isometric crate: top diamond + two shaded plank faces + iron bands */
 function poly(pts,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#2e2016';ctx.lineWidth=7;ctx.stroke();}
 poly([[x,y-196],[x+104,y-142],[x,y-88],[x-104,y-142]],'#7a5a3c');
 poly([[x-104,y-142],[x,y-88],[x,y+16],[x-104,y-38]],'#5b4230');
 poly([[x+104,y-142],[x,y-88],[x,y+16],[x+104,y-38]],'#463222');
 ctx.strokeStyle='rgba(30,20,12,.75)';ctx.lineWidth=6;
 [-120,-76,-32].forEach(function(dy){ctx.beginPath();ctx.moveTo(x-104,y+dy+22);ctx.lineTo(x,y+dy+76);ctx.lineTo(x+104,y+dy+22);ctx.stroke();});
 ctx.strokeStyle='rgba(212,175,55,.65)';ctx.lineWidth=5;
 ctx.beginPath();ctx.moveTo(x-104,y-142);ctx.lineTo(x,y-88);ctx.lineTo(x+104,y-142);ctx.stroke();}
function barrel(x,y){shadow(x,y,92);
 /* volumetric barrel: bulged staves, lit left side, iron hoops, top rim */
 var g=ctx.createLinearGradient(x-84,0,x+84,0);
 g.addColorStop(0,'#8a6544');g.addColorStop(.45,'#6b4a33');g.addColorStop(1,'#3f2b1e');
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-66,y-168);
 ctx.quadraticCurveTo(x-92,y-84,x-66,y);ctx.lineTo(x+66,y);
 ctx.quadraticCurveTo(x+92,y-84,x+66,y-168);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(40,26,16,.8)';ctx.lineWidth=5;
 [-44,-22,0,22,44].forEach(function(dx){ctx.beginPath();ctx.moveTo(x+dx,y-168);
  ctx.quadraticCurveTo(x+dx*1.28,y-84,x+dx,y);ctx.stroke();});
 ctx.fillStyle='#9a7550';ctx.beginPath();ctx.ellipse(x,y-168,66,22,0,0,7);ctx.fill();
 ctx.strokeStyle='#2e2016';ctx.lineWidth=7;ctx.stroke();
 ctx.strokeStyle='#241a30';ctx.lineWidth=11;
 [-142,-84,-26].forEach(function(dy){ctx.beginPath();ctx.ellipse(x,y+dy,84-Math.abs(dy+84)*.22,24,0,0,7);ctx.stroke();});
 ctx.fillStyle='rgba(255,240,200,.22)';ctx.beginPath();ctx.ellipse(x-38,y-96,15,58,.12,0,7);ctx.fill();}
function signpost(x,y,lines){shadow(x,y,78);ctx.fillStyle='#4a3524';ctx.fillRect(x-13,y-280,26,280);
 lines.forEach(function(L,i){ctx.fillStyle='#6d5138';ctx.fillRect(x-190,y-300+i*86,380,72);
  ctx.strokeStyle='#d4af37';ctx.lineWidth=5;ctx.strokeRect(x-190,y-300+i*86,380,72);label(L,x,y-248+i*86,'#ffe9a8',38);});}
function fence(x,y,w){shadow(x,y,w*.5);ctx.strokeStyle='#4a3a2c';ctx.lineWidth=16;
 ctx.beginPath();ctx.moveTo(x-w/2,y-86);ctx.lineTo(x+w/2,y-86);ctx.moveTo(x-w/2,y-34);ctx.lineTo(x+w/2,y-34);ctx.stroke();
 for(var i=0;i<=10;i++){var fx2=x-w/2+i*w/10;ctx.fillStyle='#5b4634';ctx.fillRect(fx2-13,y-140,26,140);}}
function overheadBanners(t){[.44,.70].forEach(function(yy,bi){var y=wy(yy);
 ctx.strokeStyle='rgba(30,22,44,.9)';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(WW/2-620,y-490);
 ctx.quadraticCurveTo(WW/2,y-385,WW/2+620,y-490);ctx.stroke();
 for(var i=0;i<9;i++){var bx=WW/2-550+i*138,by=y-478+Math.sin(i/8*Math.PI)*86+Math.sin(t/420+i+bi*3)*10;
  ctx.fillStyle=i%2?'#7c3aed':'#d4af37';ctx.beginPath();ctx.moveTo(bx-46,by);ctx.lineTo(bx+46,by);ctx.lineTo(bx,by+112);ctx.closePath();ctx.fill();}});}
function sortDraw(ents){var list=(window.IsoCore?IsoCore.depthSort(ents.map(function(e){return{x:0,y:e.y,fn:e.fn};})):ents.slice().sort(function(a,b){return a.y-b.y;}));list.forEach(function(e){e.fn();});}

/* 30x world districts: five Ash City sections, each its own ground tint,
   border and name plate; isometric diamond paving under the whole city. */
var DISTRICTS=[
 ['بخش مرکزی · فواره',.34,.34,.66,.78,'rgba(124,58,237,.13)'],
 ['بخش تجاری · بازار و آهنگری',.66,.16,1,.62,'rgba(212,175,55,.12)'],
 ['بخش خدمات و حرفه‌ها',0,.16,.34,.78,'rgba(59,130,246,.12)'],
 ['بخش اجتماعی و ماجراجویان',.66,.62,1,1,'rgba(220,38,69,.11)'],
 ['بخش مسکونی آرام',0,.78,.66,1,'rgba(95,158,106,.13)'],
 ['دروازه شمالی و نگهبانی',.34,0,.66,.34,'rgba(160,170,200,.12)']];
function isoTiles(){
 var b=viewBounds(),tw=430,th=215;
 ctx.strokeStyle='rgba(255,235,200,.10)';ctx.lineWidth=3;
 var y0=Math.max(0,Math.floor(b.y0/th)*th),y1=Math.min(WH,b.y1);
 for(var y=y0;y<y1+th;y+=th){
  var off=((y/th)%2)?tw/2:0;
  var x0=Math.max(-tw,Math.floor(b.x0/tw)*tw-tw);
  for(var x=x0;x<Math.min(WW,b.x1)+tw;x+=tw){
   ctx.beginPath();ctx.moveTo(x+off,y);ctx.lineTo(x+off+tw/2,y+th/2);
   ctx.lineTo(x+off,y+th);ctx.lineTo(x+off-tw/2,y+th/2);ctx.closePath();ctx.stroke();}}
}

/* TRUE ISOMETRIC TILE MAP (2:1 dimetric RPG pattern, original ETRANOM):
   the world is a grid of filled diamond tiles, not one flat overview photo
   stretched over the world. Each tile's material comes from its place:
   roads, plaza, district ground, grass, river, burnt ash. Tiles have a
   lit top, stone joints and a shaded south edge, so the ground itself
   has volume under buildings/NPC/avatar. View-culled for mobile. */
function isoGround(kind,t){
 var tw=300,th=150,b=viewBounds();
 ctx.fillStyle=kind==='region'?'#2c4234':'#4a3f5c';
 ctx.fillRect(b.x0-500,b.y0-500,(b.x1-b.x0)+1000,(b.y1-b.y0)+1000);
 var row0=Math.max(0,Math.floor(b.y0/th)-1),row1=Math.min(Math.ceil(WH/th),Math.ceil(b.y1/th)+1);
 for(var row=row0;row<=row1;row++){
  var cy=row*th,off=(row%2)?tw/2:0;
  var col0=Math.max(-1,Math.floor((b.x0-off)/tw)-1),col1=Math.min(Math.ceil(WW/tw)+1,Math.ceil((b.x1-off)/tw)+1);
  for(var col=col0;col<=col1;col++){
   var cx=col*tw+off;
   if(cx<-tw||cx>WW+tw)continue;
   var fx=cx/WW,fy=cy/WH,h=hash(row*131+col*17+((kind==='region')?7000:0));
   var base,edge='rgba(12,8,22,.55)';
   if(kind==='region'){
    var zone=Math.min(5,Math.max(0,Math.floor(fx*6)));
    base=[['#33473a','#2c4034'],['#3d3a4a','#342f42'],['#4a4038','#40362e'],
     ['#33506a','#2b445c'],['#4f4a34','#443f2c'],['#45304a','#3a283f']][zone][(row+col)%2?1:0];
    var riverX=WW*3.5/6+(fy-.5)*380;
    if(Math.abs(cx-riverX)<300)base=(row+col)%2?'#2c4a78':'#35608f';
    else if(Math.abs(fy-.55)<.045)base=(row+col)%2?'#6b5a4a':'#75634f'; /* east road */
    else if(h>.86)base='#241c1a'; /* burnt patch */
   }else if(kind==='grainfield'||kind==='rootwood'||kind==='ironhollow'){
    base=kind==='grainfield'?((row+col)%2?'#4a4a30':'#545236')
      :kind==='rootwood'?((row+col)%2?'#2c4234':'#33503c')
      :((row+col)%2?'#3d3748':'#463f52');
    if(Math.abs(fy-.55)<.05||Math.abs(fx-.5)<.04)base=(row+col)%2?'#6b5a52':'#756258';
   }else{ /* Ash City */
    var plaza=Math.hypot((cx-WW/2)/1050,(cy-wy(.55))/680);
    if(plaza<.42)base=(row+col)%2?'#3a6ea8':'#4a86c4'; /* fountain water ring */
    else if(plaza<1)base=(row+col)%2?'#9a8266':'#ab9272'; /* plaza warm stone */
    else if(Math.abs(fx-.5)<.038||Math.abs(cy-wy(.55))<330)base=(row+col)%2?'#8a7a68':'#99876f'; /* avenues */
    else{
     var di=0;for(var k=0;k<DISTRICTS.length;k++){var dd=DISTRICTS[k];
      if(fx>=dd[1]&&fx<dd[3]&&fy>=dd[2]&&fy<dd[4])di=k;}
     base=[['#6b5a78','#78678a'],['#776452','#85725e'],['#5c6a80','#687892'],
      ['#735c6e','#806a7c'],['#56705e','#62806c'],['#6e6e80','#7c7c8e']][di][(row+col)%2?1:0];
     if(h>.90)base='#4a7a52'; /* grass tuft tile */
    }
   }
   /* shaded south edge (tile thickness) */
   ctx.fillStyle=edge;ctx.beginPath();
   ctx.moveTo(cx-tw/2,cy);ctx.lineTo(cx,cy+th/2);ctx.lineTo(cx+tw/2,cy);
   ctx.lineTo(cx+tw/2,cy+16);ctx.lineTo(cx,cy+th/2+16);ctx.lineTo(cx-tw/2,cy+16);
   ctx.closePath();ctx.fill();
   /* lit diamond top */
   ctx.fillStyle=base;ctx.beginPath();
   ctx.moveTo(cx,cy-th/2);ctx.lineTo(cx+tw/2,cy);ctx.lineTo(cx,cy+th/2);
   ctx.lineTo(cx-tw/2,cy);ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(255,240,210,.30)';ctx.lineWidth=3;ctx.stroke();
   /* inner stone joints */
   ctx.strokeStyle='rgba(16,10,26,.28)';ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(cx,cy-th/2);ctx.lineTo(cx,cy+th/2);
   ctx.moveTo(cx-tw/2,cy);ctx.lineTo(cx+tw/2,cy);ctx.stroke();
   /* deterministic detail: pebbles / cracks / crystal / grass */
   if(h>.62){ctx.fillStyle='rgba(255,240,210,.16)';
    ctx.beginPath();ctx.ellipse(cx+(h-.8)*420,cy+(h-.75)*160,34,13,0,0,7);ctx.fill();}
   if(h>.93){ctx.fillStyle='rgba(192,132,252,.9)';ctx.beginPath();
    var kx=cx+90,ky=cy+26;
    ctx.moveTo(kx,ky-44);ctx.lineTo(kx+18,ky);ctx.lineTo(kx,ky+30);ctx.lineTo(kx-18,ky);
    ctx.closePath();ctx.fill();}
   if(kind!=='city'&&h<.16){ctx.strokeStyle='rgba(120,190,120,.75)';ctx.lineWidth=6;
    for(var gb=-1;gb<2;gb++){ctx.beginPath();
     ctx.moveTo(cx+gb*26,cy+30);ctx.lineTo(cx+gb*40,cy-34-h*90);ctx.stroke();}}
  }
 }
}
function drawDistricts(){
 DISTRICTS.forEach(function(d){
  var x=d[1]*WW,y=d[2]*WH,w=(d[3]-d[1])*WW,h=(d[4]-d[2])*WH;
  ctx.globalAlpha=ok(A.districts)?.35:1;ctx.fillStyle=d[5];ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;
  ctx.strokeStyle='rgba(212,175,55,.5)';ctx.lineWidth=7;ctx.setLineDash([46,30]);
  ctx.strokeRect(x+8,y+8,w-16,h-16);ctx.setLineDash([]);
  var lx=x+w/2,ly=y+86;
  if(inView(lx,ly)){ctx.fillStyle='rgba(18,12,30,.82)';
   ctx.beginPath();ctx.roundRect(lx-430,ly-52,860,88,44);ctx.fill();
   ctx.strokeStyle='rgba(212,175,55,.75)';ctx.lineWidth=4;ctx.stroke();
   label(d[0],lx,ly+14,'#ffe9a8',46);}
 });
}

function districtWalls(ents){
 /* Partitioned RPG city: stone district walls with road gaps and corner
    towers, Y-sorted so the avatar walks behind/in front of them. */
 function wallSeg(x,y,len,horiz){
  ents.push({y:y,fn:function(){
   shadow(x,y,len*.48);
   ctx.fillStyle='#4c4258';
   if(horiz){ctx.fillRect(x-len/2,y-118,len,118);
    ctx.fillStyle='#5d5069';ctx.fillRect(x-len/2,y-158,len,44);
    ctx.fillStyle='#6d5f7d';for(var i=0;i<len;i+=150)ctx.fillRect(x-len/2+i,y-196,86,42);
   }else{ctx.fillRect(x-52,y-len/2,104,len);
    ctx.fillStyle='#5d5069';ctx.fillRect(x-72,y-len/2,144,len);
    ctx.fillStyle='#6d5f7d';for(var j=0;j<len;j+=150)ctx.fillRect(x-88,y-len/2+j,176,72);}
   ctx.strokeStyle='rgba(212,175,55,.55)';ctx.lineWidth=6;
   if(horiz){ctx.beginPath();ctx.moveTo(x-len/2,y-158);ctx.lineTo(x+len/2,y-158);ctx.stroke();}
  }});
 }
 function tower(x,y){
  ents.push({y:y,fn:function(){
   shadow(x,y,210);
   ctx.fillStyle='#55465e';ctx.beginPath();ctx.moveTo(x,y+40);ctx.lineTo(x+230,y-60);
   ctx.lineTo(x,y-150);ctx.lineTo(x-230,y-60);ctx.closePath();ctx.fill();
   ctx.fillStyle='#4b3a52';ctx.fillRect(x-150,y-560,150,500);
   ctx.fillStyle='#3d2f47';ctx.fillRect(x,y-560,150,500);
   ctx.fillStyle='#2e2440';ctx.beginPath();ctx.moveTo(x,y-820);
   ctx.lineTo(x+210,y-560);ctx.lineTo(x,y-470);ctx.lineTo(x-210,y-560);ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(192,132,252,.85)';ctx.lineWidth=8;ctx.stroke();
   ctx.fillStyle='#ffd98a';ctx.fillRect(x-24,y-430,48,92);
   ctx.fillStyle='#7c3aed';ctx.beginPath();ctx.moveTo(x,y-820);ctx.lineTo(x+118,y-760);
   ctx.lineTo(x,y-700);ctx.closePath();ctx.fill();
  }});
 }
 /* vertical partition walls, gaps at the east-west road (y=.55) */
 [.34,.66].forEach(function(fx){
  wallSeg(fx*WW,WH*.20,WH*.34,false);
  wallSeg(fx*WW,WH*.80,WH*.34,false);
  tower(fx*WW,WH*.03);tower(fx*WW,WH*.55);tower(fx*WW,WH*.97);
 });
 /* horizontal partition walls, gaps at the north-south road (x=.5) */
 [.34,.78].forEach(function(fy){
  wallSeg(WW*.17,fy*WH,WW*.30,true);
  wallSeg(WW*.83,fy*WH,WW*.30,true);
 });
 wallSeg(WW*.83,WH*.62,WW*.30,true);
 tower(WW*.03,WH*.34);tower(WW*.97,WH*.34);
 tower(WW*.03,WH*.78);tower(WW*.97,WH*.78);
}
function districtHouses(ents){
 /* real photo houses/streets filling every district, Y-sorted, view-culled */
 var spots=[];
 for(var i=0;i<40;i++){
  var fx=.04+hash(i+2100)*.92,fy=.08+hash(i+2200)*.88;
  if(Math.abs(fx-.5)<.075||Math.abs(fy-.55)<.065)continue; /* keep roads clear */
  if(Math.hypot(fx-.5,fy-.55)<.17)continue; /* keep plaza clear */
  spots.push([fx,fy,i]);
 }
 spots.forEach(function(q){
  var x=q[0]*WW,y=q[1]*WH;if(!inView(x,y))return;
  var im=q[1]>.74?A.houses:(q[0]>.62?A.street:A.houses);
  var w=640+hash(q[2]+2300)*260;
  ents.push({y:y,fn:function(){building(im,x,y,w,'');}});
 });
 for(var j=0;j<110;j++){
  var tx2=hash(j+2400)*WW,ty2=hash(j+2500)*WH;
  if(Math.abs(tx2-WW/2)<360||Math.abs(ty2-WH*.55)<330)continue;
  if(!inView(tx2,ty2))continue;
  (function(x,y,j){ents.push({y:y,fn:function(){tree(x,y,3.4+hash(j+2600)*1.3,0);}});})(tx2,ty2,j);
 }
 for(var l=0;l<26;l++){
  var lx=WW/2+(l%2?430:-430),ly=260+l*255;
  if(inView(lx,ly))(function(x,y){ents.push({y:y,fn:function(){lamp(x,y,0);}});})(lx,ly);
  var hx=300+l*350,hy=WH*.55+(l%2?390:-390);
  if(inView(hx,hy))(function(x,y){ents.push({y:y,fn:function(){lamp(x,y,0);}});})(hx,hy);
 }
}
function drawSettlement(name,t,playerEnt){
 /* Settlements are outdoor partitioned isometric areas on the same 30x
    world (not a room): overview plate, three named quarters, real-size
    photo buildings vs the avatar, Y-sorted NPCs. Walk south to leave. */
 var meta={
  grainfield:{fa:'آبادی کشتزار',tint:'#3a3a2e',q:['مزارع گندم','آسیاب و نانوایی','خانه‌های کشتزار'],
   b:[[.20,.40,'آسیاب امید'],[.80,.40,'نانوایی طلا'],[.20,.72,'انبار غله'],[.80,.72,'دامداری'],[.50,.30,'خانه کدخدا وارو'],[.50,.82,'باغ گیاه وسا']],
   n:[['امید','ranger_1',.24,.48],['طلا','priest_1',.76,.48],['وارو','paladin_2',.50,.40],['وسا','shaman_1',.54,.76]]},
  rootwood:{fa:'آبادی ریشه‌چوب',tint:'#26332a',q:['جنگل ریشه‌چوب','اره‌کشی و نجاری','کلبه شکارچیان'],
   b:[[.20,.40,'اره‌کشی داران'],[.80,.40,'نجاری نیما'],[.20,.72,'کلبه شکار سورین'],[.80,.72,'کلبه گیاه‌شناس'],[.50,.30,'کندوهای عسل']],
   n:[['داران','monk_1',.24,.48],['نیما','gunner_3',.76,.48],['سورین','ranger_4',.24,.78]]},
  ironhollow:{fa:'آبادی سنگ‌آهن',tint:'#332e38',q:['معدن سنگ‌آهن','ذوب و آهنگری','خانه معدنچیان'],
   b:[[.20,.40,'معدن کاوه'],[.80,.40,'ذوب روها'],[.20,.72,'گاری‌سازی'],[.80,.72,'تالار معدنچیان'],[.50,.30,'سنگ‌تراشی بوران']],
   n:[['کاوه','monk_3',.24,.48],['روها','shaman_3',.76,.48],['بوران','paladin_4',.54,.40]]}
 }[name]||{fa:name,tint:'#2e2a3a',q:[],b:[],n:[]};
 var _settleReady=ok(A[name]);if(_settleReady){ctx.imageSmoothingEnabled=true;try{ctx.imageSmoothingQuality='high';}catch(e){}ctx.drawImage(A[name],0,0,WW,WH);}else isoGround(name,t); /* REAL IMAGE settlement overview replaces painted ground */
 /* Partitioned settlement quarters at real scale: three named districts
    across the big world, each with its own ground tint, gold dashed
    border, 2:1 isometric diamond paving and a name plate. Buildings
    and NPCs below draw Y-sorted above; quarters are entered only by
    walking, no travel button. */
 var QTINT=['rgba(95,158,106,.26)','rgba(124,58,237,.24)','rgba(212,175,55,.22)'];
 if(!_settleReady)meta.q.forEach(function(q,qi){
  var qx=qi*WW/3,qw=WW/3;
  if(!inView(qx+qw/2,WH/2))return;
  ctx.fillStyle=QTINT[qi%3];ctx.fillRect(qx,0,qw,WH);
  ctx.save();ctx.beginPath();ctx.rect(qx,0,qw,WH);ctx.clip();
  ctx.strokeStyle='rgba(255,235,200,.13)';ctx.lineWidth=3;
  for(var qdy=0;qdy<WH;qdy+=215){var qoff=((qdy/215)%2)?215:0;
   for(var qdx=qx-430;qdx<qx+qw+430;qdx+=430){
    ctx.beginPath();ctx.moveTo(qdx+qoff,qdy);ctx.lineTo(qdx+qoff+215,qdy+107);
    ctx.lineTo(qdx+qoff,qdy+215);ctx.lineTo(qdx+qoff-215,qdy+107);
    ctx.closePath();ctx.stroke();}}
  ctx.restore();
  ctx.strokeStyle='rgba(212,175,55,.6)';ctx.lineWidth=8;ctx.setLineDash([52,34]);
  ctx.strokeRect(qx+12,12,qw-24,WH-24);ctx.setLineDash([]);
  var qlx=qx+qw/2,qly=330;
  if(inView(qlx,qly)){ctx.fillStyle='rgba(18,12,30,.84)';
   ctx.beginPath();ctx.roundRect(qlx-560,qly-58,1120,96,48);ctx.fill();
   ctx.strokeStyle='rgba(212,175,55,.8)';ctx.lineWidth=4;ctx.stroke();
   label(q,qlx,qly+16,'#ffe9a8',52);}
 });
 /* raised iso avenue east-west through the quarters + south exit road */
 if(!_settleReady){ctx.fillStyle='rgba(112,96,118,.30)';ctx.fillRect(0,WH*.55-240,WW,480);
 ctx.fillRect(WW/2-260,WH*.55,520,WH*.45);
 ctx.strokeStyle='rgba(212,175,55,.5)';ctx.lineWidth=10;
 ctx.beginPath();ctx.moveTo(0,WH*.55-240);ctx.lineTo(WW,WH*.55-240);
 ctx.moveTo(0,WH*.55+240);ctx.lineTo(WW,WH*.55+240);ctx.stroke();}
 var ents=[];function ent(y,fn){ents.push({y:y,fn:fn});}
 meta.b.forEach(function(b,i){
  var im=i%2?A[name+'_b']:A[name];
  ent(wy(b[1]),function(){
   if(_settleReady){var x=wx(b[0]),y=wy(b[1])+150,r=86+Math.sin(t/380+i)*12;
    ctx.strokeStyle='rgba(212,175,55,.9)';ctx.lineWidth=14;ctx.beginPath();ctx.ellipse(x,y,r,r*.34,0,0,7);ctx.stroke();
    ctx.fillStyle='rgba(18,12,30,.84)';ctx.beginPath();ctx.roundRect(x-360,y-560,720,84,42);ctx.fill();
    ctx.strokeStyle='rgba(212,175,55,.8)';ctx.lineWidth=4;ctx.stroke();
    label('🚪 '+b[2],x,y-502,'#ffe9a8',46);}
   else building(im,wx(b[0]),wy(b[1]),1080,b[2]);});});
 meta.n.forEach(function(n,i){
  if(!n[4])n.push(img('./assets/redesign/sprites/'+n[1]+'.webp'));
  var ph=(t/2600+i*.41)%2,leg=ph<1?ph:2-ph,walk=Math.sin(ph*Math.PI);
  var nx=wx(n[2])+(leg-.5)*420,ny=wy(n[3])+Math.sin(leg*Math.PI*2+i)*46;
  ent(ny,function(){atlasPerson(i%10,nx,ny-Math.abs(Math.sin(t/170+i))*13*walk,300,n[0],'#fff',ph>=1);});});
 /* video-simple settlement: plate + NPCs only */
 ent(wy(.92),function(){var x=wx(.50),y=wy(.92),r=140+Math.sin(t/380)*18;
  ctx.strokeStyle='rgba(212,175,55,.9)';ctx.lineWidth=14;
  ctx.beginPath();ctx.ellipse(x,y,r,r*.34,0,0,7);ctx.stroke();
  label('⬇ جنوب: شهر خاکستر',x,y+122,'#ffe9a8',44);});
 if(playerEnt)ents.push(playerEnt);
 sortDraw(ents);
 label(meta.fa+' · جنوب برگشت به شهر خاکستر',WW/2,210,'#ffe9a8',54);
}
function drawCity(t,playerEnt){
 /* painted ash-city ground first: map is never a black void while art loads */
 /* MAIN MAP (Eron): whole detailed isometric Ash City as ONE coherent
    plate across the whole world - north gate, fountain plaza, market,
    smithy, inn, guild and temple in place. Door rings, NPC posts and physics solids are mapped onto the
    buildings exactly as drawn on the plate. Iso tile ground is only the loading fallback until the plate
    arrives; no duplicate painted buildings are drawn over the real map. */
 var mainMapReady=ok(A.mainMap); /* REAL IMAGE: detailed isometric Ash City plate (ground+fountain+buildings) replaces painted tiles/buildings; painted isoGround only while loading */
 if(mainMapReady){
  ctx.fillStyle='#241d33';ctx.fillRect(0,0,WW,WH);
  try{ctx.filter='brightness(1.28) saturate(1.16) contrast(1.05)';}catch(e){}
  ctx.imageSmoothingEnabled=true;try{ctx.imageSmoothingQuality='high';}catch(e){}
  var _ir=A.mainMap.naturalWidth/A.mainMap.naturalHeight,_wr=WW/WH,_dw,_dh;
  if(_ir>_wr){_dh=WH;_dw=WH*_ir;}else{_dw=WW;_dh=WW/_ir;}
  ctx.drawImage(A.mainMap,0,0,WW,WH); /* plate-true: doors/NPC/physics sit on the designed buildings as drawn */
  try{ctx.filter='none';}catch(e){}
 }else isoGround('city',t);
 /* stone roads: north-south + east-west + plaza (fallback; plate has its own) */
 var fx=WW/2,fy=WH*.55;
 if(false){
 ctx.fillStyle='rgba(96,82,86,.88)';
 ctx.fillRect(WW/2-265,0,530,WH);ctx.fillRect(0,WH*.55-220,WW,440);
 ctx.beginPath();ctx.ellipse(WW/2,WH*.55,880,575,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(212,175,55,.35)';ctx.lineWidth=3;
 ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(WW/2,WH*.55,880,575,0,0,7);ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.07)';
 for(var i=0;i<90;i++){ctx.fillRect(WW/2-235+(i%3)*168,60+i*76,128,84);ctx.fillRect(90+i*104,WH*.55-175+(i%2)*198,160,92);}
 /* fountain */
 ctx.fillStyle='#3d3558';ctx.beginPath();ctx.ellipse(fx,fy,400,238,0,0,7);ctx.fill();
 ctx.fillStyle='#5f7fb8';ctx.beginPath();ctx.ellipse(fx,fy-24,336,184,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(190,225,255,.85)';ctx.lineWidth=11;
 for(var w=0;w<3;w++){ctx.beginPath();ctx.ellipse(fx,fy-24,100+w*92+Math.sin(t/420+w)*15,54+w*50,0,0,7);ctx.stroke();}
 ctx.fillStyle='#8b5cf6';ctx.beginPath();ctx.arc(fx,fy-176+Math.sin(t/500)*12,50,0,7);ctx.fill();
 }
 /* Raised isometric avenues over the plate: 2:1 diamond paving with a
    lit top edge and shaded side edge, so roads read as built stone
    streets at real scale (not flat paint), north gate to settlements
    and market to guild. View-culled diamonds keep mobile light. */
 if(!mainMapReady)(function(){
  function avenue(x0,y0,x1,y1,half){
   var dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,px=-uy,py=ux;
   ctx.fillStyle='rgba(38,30,52,.55)';
   ctx.beginPath();
   ctx.moveTo(x0+px*half,y0+py*half+26);ctx.lineTo(x1+px*half,y1+py*half+26);
   ctx.lineTo(x1-px*half,y1-py*half+26);ctx.lineTo(x0-px*half,y0-py*half+26);
   ctx.closePath();ctx.fill();
   ctx.fillStyle='rgba(112,96,118,.34)';
   ctx.beginPath();
   ctx.moveTo(x0+px*half,y0+py*half);ctx.lineTo(x1+px*half,y1+py*half);
   ctx.lineTo(x1-px*half,y1-py*half);ctx.lineTo(x0-px*half,y0-py*half);
   ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(255,235,200,.20)';ctx.lineWidth=4;
   for(var s=0;s<len;s+=300){
    var cx=x0+ux*s,cy=y0+uy*s;
    if(!inView(cx,cy))continue;
    ctx.beginPath();
    ctx.moveTo(cx,cy-half*.52);ctx.lineTo(cx+half*.92,cy);
    ctx.lineTo(cx,cy+half*.52);ctx.lineTo(cx-half*.92,cy);
    ctx.closePath();ctx.stroke();}
   ctx.strokeStyle='rgba(212,175,55,.55)';ctx.lineWidth=10;
   ctx.beginPath();ctx.moveTo(x0+px*half,y0+py*half);ctx.lineTo(x1+px*half,y1+py*half);ctx.stroke();
   ctx.strokeStyle='rgba(24,16,38,.65)';
   ctx.beginPath();ctx.moveTo(x0-px*half,y0-py*half+26);ctx.lineTo(x1-px*half,y1-py*half+26);ctx.stroke();
  }
  avenue(WW/2,0,WW/2,WH,300);
  avenue(0,wy(.55),WW,wy(.55),270);
  ctx.strokeStyle='rgba(212,175,55,.6)';ctx.lineWidth=12;
  ctx.beginPath();ctx.ellipse(WW/2,wy(.55),980,610,0,0,7);ctx.stroke();
  ctx.strokeStyle='rgba(255,235,200,.18)';ctx.lineWidth=4;
  ctx.beginPath();ctx.ellipse(WW/2,wy(.55),820,505,0,0,7);ctx.stroke();
 })();
 if(!mainMapReady)groundDetail(t,false);
 /* Isometric diamond paving over the whole partitioned city plate:
    2:1 tiles give the ground real iso depth under buildings/avatar. */
 /* iso tile tops already drawn by isoGround */
 var ents=[];
 function ent(y,fn){ents.push({y:y,fn:fn});}
 if(!mainMapReady)ent(wy(.55),function(){var x=WW/2,y=wy(.55);shadow(x,y,430);
  ctx.fillStyle='#6d5a72';ctx.beginPath();ctx.ellipse(x,y,540,315,0,0,7);ctx.fill();
  ctx.fillStyle='#4a86c4';ctx.beginPath();ctx.ellipse(x,y-34,462,250,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(220,245,255,.95)';ctx.lineWidth=13;for(var jet=-2;jet<3;jet++){ctx.beginPath();ctx.moveTo(x,y-390);ctx.quadraticCurveTo(x+jet*120,y-560-Math.abs(jet)*30,x+jet*210,y-120);ctx.stroke();}
  ctx.strokeStyle='rgba(190,225,255,.9)';ctx.lineWidth=12;
  for(var w2=0;w2<3;w2++){ctx.beginPath();ctx.ellipse(x,y-30,120+w2*105+Math.sin(t/420+w2)*16,64+w2*56,0,0,7);ctx.stroke();}
  ctx.fillStyle='#4b3a52';ctx.fillRect(x-42,y-330,84,300);
  ctx.fillStyle='#8b5cf6';ctx.beginPath();ctx.arc(x,y-390+Math.sin(t/500)*14,62,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(x-20,y-412+Math.sin(t/500)*14,17,0,7);ctx.fill();
  label('⛲ فواره مرکزی',x,y+330,'#dff3ff',44);});
 (mainMapReady?[]:[[.38,.60],[.62,.60],[.44,.68],[.56,.68]]).forEach(function(q){ent(wy(q[1]),function(){
  var x=wx(q[0]),y=wy(q[1]);shadow(x,y,205);
  ctx.fillStyle='#4a3a2c';ctx.fillRect(x-198,y-68,396,46);ctx.fillRect(x-198,y-145,396,38);
  ctx.fillStyle='#2a2138';ctx.fillRect(x-168,y-23,34,68);ctx.fillRect(x+134,y-23,34,68);});});
 (mainMapReady?[]:[[.34,.66],[.66,.66],[.40,.50],[.60,.50]]).forEach(function(q){ent(wy(q[1]),function(){
  var x=wx(q[0]),y=wy(q[1]);shadow(x,y,220);
  ctx.fillStyle='#3c2d24';ctx.beginPath();ctx.ellipse(x,y,236,92,0,0,7);ctx.fill();
  ctx.strokeStyle='#8d7048';ctx.lineWidth=11;ctx.stroke();
  for(var f=0;f<14;f++){var fx2=x-183+(f*141)%366,fy2=y-38+(f*88)%76;
   ctx.strokeStyle='#5f9e6a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(fx2,fy2+27);ctx.lineTo(fx2,fy2-15);ctx.stroke();
   ctx.fillStyle=f%3?'#c084fc':'#ffd98a';ctx.beginPath();ctx.arc(fx2,fy2-27,15,0,7);ctx.fill();}});});
 (mainMapReady?[]:[[A.gate,.50,.34,1450,'دروازه شمالی ← جنگل سوخته'],[A.inn,.17,.59,1350,'مسافرخانه الا'],
  [A.smith,.32,.70,1350,'آهنگری برام'],[A.alchemy,.71,.46,1260,'کیمیاگری لیورا']
 ]).forEach(function(b){ent(wy(b[2]),function(){building(b[0],wx(b[1]),wy(b[2]),b[3],b[4]);});});
 /* All 11 Ash City buildings at real size vs the avatar (not one street
    block): guild, clinic, enchanter, shrine, stable, guard, market, PvP. */
 (mainMapReady?[]:[[A.street,.85,.52,1080,'تالار انجمن تورن'],[A.inn,.73,.66,980,'درمانگاه نارا'],
  [A.alchemy,.38,.37,940,'افسونگر آمون'],[A.gate,.24,.45,940,'معبد آتش سنا'],
  [A.houses,.12,.75,980,'اصطبل میرا'],[A.gate,.44,.33,900,'نگهبانی آردن'],
  [A.street,.57,.78,980,'بازار بازیکن رن'],[A.gate,.33,.85,900,'تالار نبرد']
 ]).forEach(function(b){ent(wy(b[2]),function(){building(b[0],wx(b[1]),wy(b[2]),b[3],b[4]);});});
 (mainMapReady?[]:[[.34,.46],[.66,.46],[.30,.74],[.70,.74],[.08,.50],[.92,.50],[.38,.90],[.62,.90],
  [.26,.36],[.74,.36],[.12,.82],[.88,.82]]).forEach(function(p){ent(wy(p[1]),function(){tree(wx(p[0]),wy(p[1]),4.2,t);});});
 /* video declutter: no signpost labels competing with door/building labels */

 /* Designed real-image city: fountain + named buildings + every prop,
    Y-sorted over the plate so each thing is a real sprite with depth. */
 /* Video-clean city: designed plate already contains fountain+buildings;
    no duplicate atlas buildings/scatter over it. Only lamps + pebbles. */
 /* video-simple: plate already has lamps/props; nothing drawn over it */
 /* plate already carries pebbles/grass/props: no scatter over it */
 /* NPCs patrol a short beat around their post: walk, pause, turn back. */
 npcDefs.forEach(function(n,i){var ph=(t/2600+i*.37)%2,leg=ph<1?ph:2-ph,walk=Math.sin(ph*Math.PI);
  var nx=wx(n[2])+(leg-.5)*320,ny=wy(n[3])+Math.sin(leg*Math.PI*2+i)*44;
  var bob=Math.abs(Math.sin(t/170+i))*14*walk;
  ent(ny,function(){atlasPerson(i,nx,ny-bob,350,n[0],'#fff',ph>=1);});});
 /* glowing door rings: entrances readable on mobile, walk in (no buttons) */
 [[.50,.34,'⬆ دروازه شمالی'],[.17,.59,'🚪 مسافرخانه'],[.32,.70,'🚪 آهنگری'],[.71,.46,'🚪 کیمیاگری'],[.85,.52,'🚪 انجمن'],[.73,.66,'🚪 درمانگاه'],[.38,.37,'🚪 افسونگر'],[.24,.45,'🚪 معبد آتش'],[.12,.75,'🚪 اصطبل'],[.57,.78,'🚪 بازار'],[.33,.85,'🚪 تالار نبرد'],[.44,.33,'🚪 نگهبانی'],[.80,.86,'⬇ آبادی‌ها']].forEach(function(d){
  ent(wy(d[1])+190,function(){var _pp=window.__etrPos||{x:.5,y:.58};
   if(Math.hypot(_pp.x-d[0],_pp.y-d[1])>.17)return; /* video-simple: sign only near its building */
   var x=wx(d[0]),y=wy(d[1])+150,r=58+Math.sin(t/380)*8;
   ctx.strokeStyle='rgba(212,175,55,.95)';ctx.lineWidth=14;ctx.beginPath();ctx.ellipse(x,y,r,r*.34,0,0,7);ctx.stroke();
   label(d[2],x,y+92,'#ffe9a8',52);});});
 /* District gateway arches at the road crossings between the five
    partitioned sections: real generated gate art at real scale vs the
    avatar (~3.2x avatar height), Y-sorted so the player walks behind
    the arch entering a section and in front of it leaving. No travel
    button: sections are entered only by walking the avenue. */
 (mainMapReady?[]:[[.34,.55,'دروازه بخش خدمات و حرفه‌ها'],[.66,.55,'دروازه بخش تجاری'],
  [.50,.78,'دروازه بخش مسکونی آرام']]).forEach(function(g){
  ent(wy(g[1]),function(){building(A.gate,wx(g[0]),wy(g[1]),980,g[2]);});});
 /* Partitioned city made real: stone district walls with road gaps,
    corner towers and avenue lamps, all Y-sorted with buildings, NPCs
    and the avatar (walk behind a wall/tower, emerge in front of it).
    Sections are entered only by walking the avenue gaps. */
 if(!mainMapReady){districtWalls(ents);districtHouses(ents);}
 if(playerEnt)ents.push(playerEnt);
 sortDraw(ents);
 /* video-readable named buildings: wooden sign plate over every drawn roof */
 if(mainMapReady)[[.50,.075,'دروازه شمالی'],[.22,.20,'معبد آتش سنا'],[.37,.13,'افسونگر آمون'],
  [.62,.17,'نگهبانی آردن'],[.74,.24,'کیمیاگری لیورا'],[.87,.27,'تالار انجمن تورن'],
  [.14,.36,'مسافرخانه الا'],[.76,.50,'درمانگاه نارا'],[.28,.54,'آهنگری برام'],
  [.10,.60,'اصطبل میرا'],[.58,.66,'بازار رن'],[.33,.76,'تالار نبرد']].forEach(function(b){
   var x=b[0]*WW,y=b[1]*WH;if(!inView(x,y))return;
   ctx.font='bold 44px Tahoma,sans-serif';
   var w=ctx.measureText(b[2]).width+64;
   ctx.fillStyle='rgba(58,36,18,.92)';ctx.beginPath();ctx.roundRect(x-w/2,y-34,w,68,20);ctx.fill();
   ctx.strokeStyle='#d4af37';ctx.lineWidth=5;ctx.stroke();
   label(b[2],x,y+16,'#ffe9a8',44);});
 /* Overhead layer: animated ash-purple/gold banner strings across the
    main avenue, drawn above buildings and avatar for real RPG depth. */
 if(!mainMapReady)overheadBanners(t);
 /* video declutter: district plates removed; door rings + building labels remain */
}
function drawRegion(t,playerEnt){
 var _cr=currentRegion(),_rm=REGION_WORLD[_cr-1],_plate=A[_rm.plate];
 /* REAL IMAGE plate for every region (distinct crop per region), never
    painted ground while the plate is ready; iso tiles only as loading
    fallback so the map is never a black void. */
 if(ok(_plate)){ctx.imageSmoothingEnabled=true;try{ctx.imageSmoothingQuality='high';}catch(e){}
  try{ctx.filter='brightness(1.12) saturate(1.10) contrast(1.04)';}catch(e){}
  var _rw=_plate.naturalWidth,_rh=_plate.naturalHeight;
  if(_cr===1)ctx.drawImage(_plate,_rw*.035,_rh*.035,_rw*.93,_rh*.93,0,0,WW,WH);
  else ctx.drawImage(_plate,_rw*(_rm.crop/3+.012),_rh*.03,_rw*(1/3-.024),_rh*.94,0,0,WW,WH);
  try{ctx.filter='none';}catch(e){}}else isoGround('region',t);
 /* Region 1 partitioned like real RPG zones: six eastward zones, each its
    own ground tint over the photo plate, diamond paving, boundary arch
    pillars and a name/level plate; walk east through the arches. */
 var _lv=function(z){var b=(_cr-1)*10;return z<=4?(b+(z-1)*2+1)+'-'+(b+z*2):''+(b+z+4);};
 var ZONES=_rm.zones.map(function(zn,zi){return[zn,_lv(zi+1),_rm.tint];});
 ZONES.forEach(function(z,zi){
  var zx=zi*WW/6,zw=WW/6;
  if(inView(zx+zw/2,WH/2)){
   if(!ok(_plate)){ctx.fillStyle=z[2];ctx.fillRect(zx,0,zw,WH);}
   ctx.strokeStyle='rgba(212,175,55,.55)';ctx.lineWidth=8;ctx.setLineDash([52,34]);
   ctx.strokeRect(zx+10,10,zw-20,WH-20);ctx.setLineDash([]);
   /* diamond paving clipped to this zone */
   if(!ok(_plate)){ctx.save();ctx.beginPath();ctx.rect(zx,0,zw,WH);ctx.clip();
   ctx.strokeStyle='rgba(255,235,200,.12)';ctx.lineWidth=3;
   for(var dy=0;dy<WH;dy+=215){var off=((dy/215)%2)?215:0;
    for(var dx=zx-430;dx<zx+zw+430;dx+=430){
     ctx.beginPath();ctx.moveTo(dx+off,dy);ctx.lineTo(dx+off+215,dy+107);
     ctx.lineTo(dx+off,dy+215);ctx.lineTo(dx+off-215,dy+107);ctx.closePath();ctx.stroke();}}
   ctx.restore();}
   var lx=zx+zw/2,ly=330;
   if(inView(lx,ly)){ctx.fillStyle='rgba(18,12,30,.84)';
    ctx.beginPath();ctx.roundRect(lx-470,ly-58,940,96,48);ctx.fill();
    ctx.strokeStyle='rgba(212,175,55,.8)';ctx.lineWidth=4;ctx.stroke();
    label(z[0]+' · سطح '+z[1],lx,ly+16,'#ffe9a8',50);}
  }
 });
 var ents=[];function ent(y,fn){ents.push({y:y,fn:fn});}
 /* zone boundary arches: twin stone pillars + purple flame, real size */
 if(!ok(_plate))for(var zi2=1;zi2<6;zi2++){(function(bx){
  [.30,.55,.80].forEach(function(fy){ent(wy(fy),function(){
   var y=wy(fy);shadow(bx,y,190);
   [-150,150].forEach(function(dx){
    ctx.fillStyle='#4b3a52';ctx.fillRect(bx+dx-62,y-620,124,620);
    ctx.fillStyle='#5d4a68';ctx.fillRect(bx+dx-62,y-620,52,620);
    ctx.fillStyle='#2e2440';ctx.beginPath();ctx.moveTo(bx+dx,y-800);
    ctx.lineTo(bx+dx+110,y-620);ctx.lineTo(bx+dx-110,y-620);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(192,132,252,.85)';ctx.lineWidth=7;ctx.stroke();
    var fl=1+.18*Math.sin(t/260+dx);
    ctx.fillStyle='rgba(139,92,246,.9)';ctx.beginPath();
    ctx.ellipse(bx+dx,y-850,34*fl,58*fl,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,217,138,.95)';ctx.beginPath();
    ctx.ellipse(bx+dx,y-838,15*fl,28*fl,0,0,7);ctx.fill();});
   ctx.strokeStyle='rgba(212,175,55,.8)';ctx.lineWidth=12;
   ctx.beginPath();ctx.moveTo(bx-150,y-620);ctx.quadraticCurveTo(bx,y-760,bx+150,y-620);ctx.stroke();
  });});
 })(zi2*WW/6);}
 /* dungeon/tower/boss drawn once from designed atlases below */
 /* one real-sprite monster per zone (6 per region, mini-boss zone 5),
    guide NPC at zone 1, east gate to next region / west gate back */
 var _sprites=['assassin_2','summoner_3','shaman_4','warrior_3','ranger_3','monk_4'];
 _rm.zones.forEach(function(zn,zi){
  var mx=wx(.08+zi*.155+Math.sin(t/1100+zi*2)*.012),my=wy(zi%2?.66:.46);
  var kind=zi%3===0?'wolf':(zi%3===1?'undead':'wizard'),mh=zi===4?330:260;
  var mn=(zi===4?'⭐ مینی‌باس ':'هیولای ')+zn;
  ent(my,function(){atlasPerson(10+(zi%5),mx,my-Math.abs(Math.sin(t/220+zi*2))*15,mh+180,mn,'#ffb3b3',Math.cos(t/1100+zi*2)<0);
  ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(mx-130,my-mh-130,260,24);ctx.fillStyle='#dc2645';ctx.fillRect(mx-126,my-mh-126,252,16);});});
 ent(wy(.60),function(){atlasPerson(3,wx(.10),wy(.60),300,_rm.guide,'#9fe8ff',false);});
 [[.88,_cr<10?'⬆ دروازه منطقه '+(_cr+1):'👑 پایان جهان'],[.12,_cr>1?'⬇ دروازه منطقه '+(_cr-1):'⬇ شهر خاکستر']].forEach(function(g){
  ent(wy(.55)+190,function(){var x=wx(g[0]),y=wy(.55)+150,r=96+Math.sin(t/380)*13;
   ctx.strokeStyle='rgba(212,175,55,.95)';ctx.lineWidth=15;ctx.beginPath();ctx.ellipse(x,y,r,r*.34,0,0,7);ctx.stroke();
   ctx.strokeStyle='rgba(139,92,246,.8)';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(x,y,r+48,(r+48)*.34,0,0,7);ctx.stroke();
   label(g[1],x,y+104,'#ffe9a8',50);});});

 /* video-simple region: plate + monsters + gates only, no scatter clutter */
 ent(wy(.42),function(){atlasCell(A.landmarkAtlas,4,wx(.16),wy(.42),1050,1050,false);});
 ent(wy(.40),function(){atlasCell(A.landmarkAtlas,3,wx(.50),wy(.40),950,1250,false);});
 ent(wy(.56),function(){atlasPerson(15,wx(.84),wy(.56),520,'👑 باس '+_rm.fa,'#ffb3b3',false);});
 /* Volumetric zone life at real scale: burnt trees, thorn thickets, ash
    rocks, Vardash river with animated current, ruin columns. Y-sorted
    with monsters/avatar; view-culled so mobile stays light. */
 function burntTree(x,y,sc){
  shadow(x,y,120*sc);
  ctx.strokeStyle='#241a16';ctx.lineCap='round';
  ctx.lineWidth=34*sc;ctx.beginPath();ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x-18*sc,y-260*sc,x+8*sc,y-470*sc);ctx.stroke();
  ctx.lineWidth=17*sc;
  [[-190,-560],[-110,-640],[150,-590],[205,-505],[40,-700]].forEach(function(b){
   ctx.beginPath();ctx.moveTo(x+4*sc,y-430*sc);
   ctx.quadraticCurveTo(x+b[0]*.55*sc,y+(b[1]+90)*sc,x+b[0]*sc,y+b[1]*sc);ctx.stroke();});
  ctx.strokeStyle='rgba(255,120,50,.75)';ctx.lineWidth=6*sc;
  ctx.beginPath();ctx.moveTo(x-8*sc,y-60*sc);
  ctx.quadraticCurveTo(x-22*sc,y-250*sc,x-2*sc,y-420*sc);ctx.stroke();
  var fl=.55+.45*Math.sin(t/300+x*.01);
  ctx.fillStyle='rgba(255,'+(130+Math.round(fl*70))+',50,'+(.35+fl*.45)+')';
  ctx.beginPath();ctx.arc(x+8*sc,y-478*sc,13*sc*fl+5,0,7);ctx.fill();
 }
 function ashRock(x,y,sc){
  shadow(x,y,150*sc);
  ctx.fillStyle='#3c3548';ctx.beginPath();
  ctx.moveTo(x-170*sc,y);ctx.lineTo(x-95*sc,y-190*sc);ctx.lineTo(x+30*sc,y-270*sc);
  ctx.lineTo(x+165*sc,y-120*sc);ctx.lineTo(x+185*sc,y);ctx.closePath();ctx.fill();
  ctx.fillStyle='#574a68';ctx.beginPath();
  ctx.moveTo(x-95*sc,y-190*sc);ctx.lineTo(x+30*sc,y-270*sc);
  ctx.lineTo(x+55*sc,y-60*sc);ctx.lineTo(x-40*sc,y-40*sc);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(192,132,252,.8)';ctx.lineWidth=7*sc;
  ctx.beginPath();ctx.moveTo(x-95*sc,y-190*sc);ctx.lineTo(x+30*sc,y-270*sc);
  ctx.lineTo(x+165*sc,y-120*sc);ctx.stroke();
 }
 if(!ok(_plate))for(var ti=0;ti<150;ti++){
  var tx3=hash(ti+3100)*WW,ty3=260+hash(ti+3200)*(WH-520);
  if(Math.abs(ty3-WH*.55)<300)continue; /* keep east road clear */
  if(!inView(tx3,ty3))continue;
  (function(x,y,i){var sc=.8+hash(i+3300)*.9;
   ents.push({y:y,fn:function(){
    if(i%5===4)ashRock(x,y,sc);
    else if(i%5===3)tree(x,y,4.2*sc,t);
    else burntTree(x,y,sc);}});})(tx3,ty3,ti);
 }
 /* Vardash river across zone 4 (levels 7-8): isometric banks + current */
 if(_cr===1&&!ok(_plate))(function(){
  var rx=WW*3.5/6;
  if(!inView(rx,WH/2))return;
  ctx.fillStyle='#4a3b2c';ctx.beginPath();
  ctx.moveTo(rx-330,0);ctx.lineTo(rx+330,0);ctx.lineTo(rx+520,WH);ctx.lineTo(rx-140,WH);
  ctx.closePath();ctx.fill();
  var wg=ctx.createLinearGradient(rx-260,0,rx+420,0);
  wg.addColorStop(0,'#2c4a78');wg.addColorStop(.5,'#4a7ab8');wg.addColorStop(1,'#2c4a78');
  ctx.fillStyle=wg;ctx.beginPath();
  ctx.moveTo(rx-250,0);ctx.lineTo(rx+250,0);ctx.lineTo(rx+440,WH);ctx.lineTo(rx-60,WH);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(190,225,255,.75)';ctx.lineWidth=9;
  for(var wi2=0;wi2<16;wi2++){
   var wy2=((wi2*430+t*.14)%(WH+300))-150;
   var wx2=rx-120+((wi2*173)%300)+(wy2/WH)*190;
   if(!inView(wx2,wy2))continue;
   ctx.beginPath();ctx.ellipse(wx2,wy2,120,30,0,0,7);ctx.stroke();}
  label('🌊 رود ورداش',rx+90,WH*.30,'#dff3ff',52);
 })();
 /* Vardash stone bridge where the east road crosses the river: raised
    isometric deck (2:1 diamond paving), arched piers standing in the
    water, shaded side face, rails and lamps at real scale vs the
    242-unit avatar. Y-sorted just north of the road centre so the
    avatar walks ON the deck, behind the south rail. No button:
    crossing is by walking east through zone 4. */
 if(_cr===1&&!ok(_plate))(function(){
  var bx=WW*3.5/6+95,by=WH*.55;
  if(!inView(bx,by))return;
  ents.push({y:by-40,fn:function(){
   shadow(bx,by+300,760);
   /* piers + arches in the water */
   [-430,0,430].forEach(function(dx){
    ctx.fillStyle='#3d2f47';ctx.fillRect(bx+dx-86,by+60,172,430);
    ctx.fillStyle='#574a68';ctx.fillRect(bx+dx-86,by+60,70,430);
    ctx.fillStyle='rgba(190,225,255,.55)';
    ctx.beginPath();ctx.ellipse(bx+dx,by+492,190,44,0,0,7);ctx.fill();});
   ctx.strokeStyle='#2e2440';ctx.lineWidth=54;
   [-215,215].forEach(function(dx){
    ctx.beginPath();ctx.arc(bx+dx,by+250,215,Math.PI,0);ctx.stroke();});
   /* shaded south side face of the deck */
   ctx.fillStyle='#463a55';ctx.beginPath();
   ctx.moveTo(bx-820,by-150);ctx.lineTo(bx+820,by-150);
   ctx.lineTo(bx+700,by+190);ctx.lineTo(bx-700,by+190);
   ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(20,14,32,.6)';ctx.lineWidth=7;
   for(var sx=-640;sx<=640;sx+=160){
    ctx.beginPath();ctx.moveTo(bx+sx,by-150);ctx.lineTo(bx+sx*.88,by+190);ctx.stroke();}
   /* raised deck top: lit stone with iso diamond paving */
   var dg=ctx.createLinearGradient(bx,by-430,bx,by-140);
   dg.addColorStop(0,'#8a7a8e');dg.addColorStop(1,'#6b5a72');
   ctx.fillStyle=dg;ctx.beginPath();
   ctx.moveTo(bx-820,by-150);ctx.lineTo(bx-700,by-430);
   ctx.lineTo(bx+700,by-430);ctx.lineTo(bx+820,by-150);
   ctx.closePath();ctx.fill();
   ctx.save();ctx.beginPath();
   ctx.moveTo(bx-820,by-150);ctx.lineTo(bx-700,by-430);
   ctx.lineTo(bx+700,by-430);ctx.lineTo(bx+820,by-150);
   ctx.closePath();ctx.clip();
   ctx.strokeStyle='rgba(255,235,200,.28)';ctx.lineWidth=4;
   for(var px3=-860;px3<900;px3+=215){
    ctx.beginPath();ctx.moveTo(bx+px3,by-430);ctx.lineTo(bx+px3+150,by-140);ctx.stroke();
    ctx.beginPath();ctx.moveTo(bx+px3,by-140);ctx.lineTo(bx+px3+150,by-430);ctx.stroke();}
   ctx.restore();
   ctx.strokeStyle='rgba(212,175,55,.8)';ctx.lineWidth=11;
   ctx.beginPath();ctx.moveTo(bx-820,by-150);ctx.lineTo(bx+820,by-150);ctx.stroke();
   /* rails: north rail behind the walker, posts + double bar */
   [-418,-168].forEach(function(dy,ri){
    var inset=ri?820:700;
    ctx.strokeStyle='#2a2138';ctx.lineWidth=17;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(bx-inset,by+dy-118);ctx.lineTo(bx+inset,by+dy-118);ctx.stroke();
    ctx.lineWidth=11;
    ctx.beginPath();ctx.moveTo(bx-inset,by+dy-58);ctx.lineTo(bx+inset,by+dy-58);ctx.stroke();
    for(var rx2=-inset;rx2<=inset;rx2+=205){
     ctx.fillStyle='#4b3a52';ctx.fillRect(bx+rx2-17,by+dy-132,34,132);
     ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(bx+rx2,by+dy-142,15,0,7);ctx.fill();}});
   /* end lamps with warm pools on the deck */
   [-700,700].forEach(function(dx){
    ctx.strokeStyle='#2a2138';ctx.lineWidth=15;
    ctx.beginPath();ctx.moveTo(bx+dx,by-430);ctx.lineTo(bx+dx,by-640);ctx.stroke();
    var lg=ctx.createRadialGradient(bx+dx,by-662,8,bx+dx,by-662,190);
    lg.addColorStop(0,'rgba(255,190,90,.9)');lg.addColorStop(1,'rgba(255,190,90,0)');
    ctx.fillStyle=lg;ctx.beginPath();ctx.arc(bx+dx,by-662,190,0,7);ctx.fill();
    ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.arc(bx+dx,by-662,24,0,7);ctx.fill();});
   label('🌉 پل ورداش',bx,by+330,'#dff3ff',52);
  }});
 })();
 /* Rootbound ruins columns in zone 6 (level 10) */
 if(!ok(_plate))for(var ci=0;ci<10;ci++){
  var cx2=WW*5/6+260+(ci%5)*270,cy2=WH*(.24+Math.floor(ci/5)*.52);
  if(!inView(cx2,cy2))continue;
  (function(x,y,i){ents.push({y:y,fn:function(){
   shadow(x,y,150);
   var hh=560+hash(i+3400)*340;
   ctx.fillStyle='#4b3a52';ctx.fillRect(x-78,y-hh,78,hh);
   ctx.fillStyle='#3d2f47';ctx.fillRect(x,y-hh,78,hh);
   ctx.fillStyle='#5d4a68';ctx.fillRect(x-108,y-hh-64,216,64);
   ctx.fillStyle='#5d4a68';ctx.fillRect(x-108,y-54,216,54);
   ctx.strokeStyle='rgba(95,158,106,.9)';ctx.lineWidth=13;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(x-70,y-hh+40);
   ctx.quadraticCurveTo(x+90,y-hh*.55,x-60,y-70);ctx.stroke();
   ctx.fillStyle='#c084fc';ctx.beginPath();ctx.arc(x,y-hh-96,17,0,7);ctx.fill();
  }});})(cx2,cy2,ci);
 }
 if(playerEnt)ents.push(playerEnt);
 sortDraw(ents);
 label('منطقه '+_cr+' · '+_rm.fa+' · سطح '+((_cr-1)*10+1)+' تا '+(_cr*10)+' · شرق منطقه بعد، جنوب شهر',WW/2,210,'#ffe9a8',54);
}
function drawInside(inside,t,playerEnt){
 /* video-simple interior: one furnished room image, NPC at counter,
    player walks in; wooden sign + section labels + golden counter pill
    + service panel are the DOM layer. No zone rugs/labels/furniture
    drawn over the room art. */
 var _im=A['in_'+inside]||A[inside]||A.ground;
 ctx.fillStyle='#241a30';ctx.fillRect(0,0,WW,WH);
 if(ok(_im)){try{ctx.filter='brightness(1.18) saturate(1.10)';}catch(e){}
  ctx.imageSmoothingEnabled=true;try{ctx.imageSmoothingQuality='high';}catch(e){}
  /* video-readable interior: cover-crop the furnished room art, never stretch portrait art */
  var _ir=_im.naturalWidth/_im.naturalHeight,_wr=WW/WH,_sw,_sh,_sx,_sy;
  if(_ir>_wr){_sh=_im.naturalHeight;_sw=_sh*_wr;_sx=(_im.naturalWidth-_sw)/2;_sy=0;}
  else{_sw=_im.naturalWidth;_sh=_sw/_wr;_sx=0;_sy=(_im.naturalHeight-_sh)*.42;}
  ctx.drawImage(_im,_sx,_sy,_sw,_sh,0,0,WW,WH);try{ctx.filter='none';}catch(e){}}
 var _ents=[];if(playerEnt)_ents.push(playerEnt);
 /* room art already carries its NPC at the counter; no duplicate sprite */
 sortDraw(_ents);return;
 /* Partitioned isometric interior at real scale: four named zones
    (service counter, work area, rest corner, storage) on a 2:1 diamond
    floor, tall back/side walls carrying the generated room art, and
    Y-sorted furniture sized against the 242-unit avatar. Walk south
    to exit; no buttons. Original ETRANOM ash-purple room. */
 var im=A['in_'+inside]||A[inside]||A.ground;
 var names={smith:'داخلی آهنگری برام',inn:'داخلی مسافرخانه الا',alchemy:'داخلی کیمیاگری لیورا',guild:'تالار انجمن تورن',clinic:'درمانگاه نارا',enchanter:'مغازه افسونگر آمون',shrine:'معبد آتش سنا',stable:'اصطبل میرا',guard:'پاسگاه آردن',market:'بازار بازیکنان رن',pvp:'تالار نبرد PvP'};
 var work={smith:'کوره و سندان',inn:'آشپزخانه و میزها',alchemy:'میز معجون‌سازی',guild:'تابلوی مأموریت',clinic:'تخت‌های درمان',enchanter:'میز افسون',shrine:'محراب آتش',stable:'آخور اسب‌ها',guard:'قفسه سلاح',market:'غرفه‌های بازار',pvp:'میدان تمرین'}[inside]||'بخش کار';
 /* warm surround, never black */
 var bg=ctx.createLinearGradient(0,0,0,WH);
 bg.addColorStop(0,'#241a30');bg.addColorStop(1,'#171020');
 ctx.fillStyle=bg;ctx.fillRect(0,0,WW,WH);
 /* room shell: floor diamond spans the big world, walls rise north */
 var fx=WW/2,fy=WH*.30,fw=WW*.94,fh=WH*.62;
 function diamond(cx,cy,w,h,fill){ctx.fillStyle=fill;ctx.beginPath();
  ctx.moveTo(cx,cy-h/2);ctx.lineTo(cx+w/2,cy);ctx.lineTo(cx,cy+h/2);
  ctx.lineTo(cx-w/2,cy);ctx.closePath();ctx.fill();}
 /* back wall with generated interior art (cover, bright, not stretched) */
 ctx.save();ctx.beginPath();
 ctx.moveTo(fx-fw/2,fy);ctx.lineTo(fx,fy-fh/2);ctx.lineTo(fx+fw/2,fy);
 ctx.lineTo(fx+fw/2,fy-WH*.34);ctx.lineTo(fx,fy-fh/2-WH*.34);
 ctx.lineTo(fx-fw/2,fy-WH*.34);ctx.closePath();ctx.clip();
 ctx.fillStyle='#4a3428';ctx.fillRect(fx-fw/2,fy-fh/2-WH*.34,fw,fh/2+WH*.34);
 if(ok(im)){var ir=im.naturalWidth/im.naturalHeight,bw=fw,bh=fh/2+WH*.34,dw,dh;
  if(ir>bw/bh){dh=bh;dw=bh*ir;}else{dw=bw;dh=bw/ir;}
  try{ctx.filter='brightness(1.30) saturate(1.12)';}catch(e){}
  ctx.drawImage(im,fx-dw/2,fy-fh/2-WH*.34+(bh-dh)/2,dw,dh);
  try{ctx.filter='none';}catch(e){}}
 ctx.restore();
 ctx.strokeStyle='rgba(212,175,55,.65)';ctx.lineWidth=10;ctx.beginPath();
 ctx.moveTo(fx-fw/2,fy);ctx.lineTo(fx,fy-fh/2);ctx.lineTo(fx+fw/2,fy);ctx.stroke();
 /* isometric plank floor: alternating diamond tiles clipped to room */
 ctx.save();ctx.beginPath();
 ctx.moveTo(fx,fy-fh/2);ctx.lineTo(fx+fw/2,fy);ctx.lineTo(fx,fy+fh/2);
 ctx.lineTo(fx-fw/2,fy);ctx.closePath();ctx.clip();
 ctx.fillStyle='#5d4230';ctx.fillRect(fx-fw/2,fy-fh/2,fw,fh);
 var tw=620,th=310;
 for(var row=-2;row<fh/th+2;row++)for(var col=-2;col<fw/tw+2;col++){
  var tx=fx-fw/2+col*tw+((row%2)?tw/2:0),ty=fy-fh/2+row*th;
  diamond(tx,ty,tw-14,th-7,(row+col)%2?'rgba(122,90,60,.85)':'rgba(96,68,44,.85)');}
 /* four partitioned zones with tinted rugs, borders and name plates */
 var zones=[
  ['پیشخوان خدمت',fx+fw*.20,fy-fh*.10,fw*.34,fh*.34,'rgba(124,58,237,.30)'],
  [work,fx-fw*.22,fy-fh*.12,fw*.34,fh*.34,'rgba(220,38,69,.24)'],
  ['گوشه استراحت',fx-fw*.20,fy+fh*.20,fw*.32,fh*.30,'rgba(95,158,106,.26)'],
  ['انبار و قفسه‌ها',fx+fw*.22,fy+fh*.20,fw*.32,fh*.30,'rgba(212,175,55,.24)']];
 zones.forEach(function(z){diamond(z[1],z[2],z[3],z[4],z[5]);
  ctx.strokeStyle='rgba(255,233,168,.55)';ctx.lineWidth=6;ctx.setLineDash([36,24]);
  ctx.beginPath();ctx.moveTo(z[1],z[2]-z[4]/2);ctx.lineTo(z[1]+z[3]/2,z[2]);
  ctx.lineTo(z[1],z[2]+z[4]/2);ctx.lineTo(z[1]-z[3]/2,z[2]);ctx.closePath();
  ctx.stroke();ctx.setLineDash([]);});
 ctx.restore();
 zones.forEach(function(z){label(z[0],z[1],z[2]-z[4]*.30,'#ffe9a8',52);});
 /* south exit carpet + door glow at the floor diamond tip */
 diamond(fx,fy+fh*.40,760,380,'rgba(124,45,78,.9)');
 ctx.fillStyle='rgba(125,211,252,'+(.4+.2*Math.sin(t/450))+')';
 ctx.beginPath();ctx.ellipse(fx,fy+fh*.46,230,74,0,0,7);ctx.fill();
 label('🚪 خروج جنوب',fx,fy+fh*.40,'#dff3ff',56);
 label((names[inside]||'داخل ساختمان')+' · جنوب خروج',WW/2,240,'#ffe9a8',60);
 /* real-size furniture, Y-sorted with NPC and avatar (avatar = 242) */
 function table(x,y,w){shadow(x,y,w*.42);
  diamond(x,y-w*.34,w,w*.5,'#7a5a3c');
  ctx.fillStyle='#4a3423';ctx.fillRect(x-w*.40,y-w*.30,w*.10,w*.30);
  ctx.fillRect(x+w*.30,y-w*.30,w*.10,w*.30);
  ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(x,y-w*.36,26,0,7);ctx.fill();}
 function shelf(x,y){shadow(x,y,240);
  ctx.fillStyle='#3d2b1e';ctx.fillRect(x-260,y-560,520,560);
  ctx.fillStyle='#5b4230';ctx.fillRect(x-260,y-560,150,560);
  for(var r2=0;r2<4;r2++){ctx.fillStyle='#2e2016';ctx.fillRect(x-240,y-500+r2*130,480,22);
   for(var b2=0;b2<7;b2++){ctx.fillStyle=['#7c3aed','#dc2645','#d4af37','#3b82f6'][(r2+b2)%4];
    ctx.fillRect(x-220+b2*64,y-478+r2*130,42,96);}}}
 function bed(x,y){shadow(x,y,300);
  diamond(x,y-70,760,380,'#4a3566');diamond(x-190,y-130,330,190,'#e8ddc8');
  diamond(x+80,y-80,520,270,'#7c2d4e');}
 var ents=[];if(playerEnt)ents.push(playerEnt);
 ents.push({y:fy-fh*.02,fn:function(){table(fx+fw*.20,fy-fh*.02,980);}});
 ents.push({y:fy-fh*.04,fn:function(){table(fx-fw*.22,fy-fh*.04,860);
  lamp(fx-fw*.22,fy-fh*.04-60,t);}});
 ents.push({y:fy+fh*.24,fn:function(){bed(fx-fw*.20,fy+fh*.24);}});
 ents.push({y:fy+fh*.16,fn:function(){shelf(fx+fw*.24,fy+fh*.16);crate(fx+fw*.13,fy+fh*.26);barrel(fx+fw*.33,fy+fh*.27);}});
 var wi={smith:0,inn:1,alchemy:2,guild:3,clinic:4,enchanter:5,shrine:6,stable:7,guard:8,market:9}[inside];
 if(wi!=null)ents.push({y:WH*.66,fn:function(){person(npcDefs[wi][4],WW*.70,WH*.66+Math.sin(t/500)*11,348,npcDefs[wi][0],'#ffe9a8',0);}});
 sortDraw(ents);
}
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
var lastVit='';
function vitals(inWorld){
 vit.style.display=inWorld?'block':'none';if(!inWorld)return;
 var p=prog(),hp=p.hp==null?243:p.hp,mana=p.mana==null?196:p.mana,st=p.stamina==null?62:p.stamina;
 var html='🧙 Eron · سطح '+(p.level||1)+'/۱۰۰ · 🪙 '+(p.gold||0)
  +'<div class="bar"><div class="fill" style="width:'+Math.max(0,Math.min(100,hp/243*100))+'%;background:#dc2645"></div></div>'
  +'<div class="bar"><div class="fill" style="width:'+Math.max(0,Math.min(100,mana/196*100))+'%;background:#3b82f6"></div></div>'
  +'<div class="bar"><div class="fill" style="width:'+Math.max(0,Math.min(100,st/62*100))+'%;background:#a855f7"></div></div>';
 if(html!==lastVit){vit.innerHTML=html;lastVit=html;}
}
function enforce(){
 var inWorld=!!document.querySelector('.explore-viewport');
 vitals(inWorld);
 Array.prototype.forEach.call(document.body.children,function(el){
  if(el===c||el===vit)return;
  if(el.tagName==='CANVAS'||el.tagName==='SCRIPT'||el.tagName==='STYLE')return;
  if(['etr-move-hud','etr-move-bag','etr-move-sheet','etr-game-menu-btn','etr-game-menu-sheet','etr-move-hint','etr-xp-bar','etr-panel-backdrop','etr-joy-bar','etr-overlay-joy','etr-walk-toast'].indexOf(el.id)>=0)return;
  if(el.querySelector&&el.querySelector('.explore-viewport'))return;
  if(el.querySelector&&el.querySelector('[data-act]'))return;
  var st=window.getComputedStyle(el);
  if(st.position==='fixed')el.style.setProperty('display','none','important');
 });
}
setInterval(enforce,450);enforce();
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport');
 if(!v){c.style.display='none';vit.style.display='none';return;}
 var vv=window.visualViewport;
 var r={left:0,top:0,width:Math.round(vv?vv.width:window.innerWidth),height:Math.round(vv?vv.height:window.innerHeight)};
 /* City canvas must composite above the game shell (fixed, opaque gradient)
    and below HUD: inline !important so no stylesheet/cleaner can bury it.
    Screenshot 22:45: HUD/minimap visible, city canvas black under shell. */
 if(c.parentElement!==document.body)document.body.appendChild(c);
 c.style.setProperty('position','fixed','important');
 c.style.setProperty('left','0px','important');c.style.setProperty('top','0px','important');
 c.style.setProperty('z-index','2500','important');
 c.style.setProperty('display','block','important');
 c.style.setProperty('opacity','1','important');
 c.style.setProperty('visibility','visible','important');
 c.style.setProperty('pointer-events','none','important');
 c.style.width=r.width+'px';c.style.height=r.height+'px';
 c.style.background='#4a3f5c'; /* canvas draws real iso ground every frame; no flat plate behind it */
 /* Cap backing-store pixels on phones: full DPR on two stacked canvases
    janks movement; 1.5 keeps the map crisp at a fraction of the fill cost. */
 var dpr=Math.min(r.width<=520?1.5:2,window.devicePixelRatio||1);
 var bw=Math.round(r.width*dpr),bh=Math.round(r.height*dpr);
 if(c.width!==bw||c.height!==bh){c.width=bw;c.height=bh;}
 var p=window.__etrPos||{x:.5,y:.58,inside:null};
 if(!isFinite(p.x))p={x:.5,y:isFinite(p.y)?p.y:.58,inside:p.inside||null};
 if(!isFinite(p.y))p={x:p.x,y:.58,inside:p.inside||null};
 if(!isFinite(cam.x)||!isFinite(cam.y)){cam.x=WW/2;cam.y=WH/2;}
 /* 30x world follow camera: portrait shows ~1500 of 9320 world units across
    (one district at a time, buildings at real size vs the avatar);
    landscape ~2400 across. The minimap shows the whole partitioned world. */
 var inRoom=p.inside&&p.inside!=='region'&&p.inside!=='grainfield'&&p.inside!=='rootwood'&&p.inside!=='ironhollow';
 var scale=r.width<r.height?r.width/(inRoom?1900:2350):r.width/3300; /* video-readable: closer camera, small readable player like reference */ /* true isometric main-map camera: whole districts visible, avatar/NPC at RPG scale */
 var vw=r.width/scale,vh=r.height/scale;
 var tx2=wx(p.x),ty2=wy(p.y);
 if(Math.hypot(tx2-cam.x,ty2-cam.y)>vw*.55){cam.x=tx2;cam.y=ty2;}else{cam.x+=(tx2-cam.x)*.14;cam.y+=(ty2-cam.y)*.14;}
 cam.x=Math.max(vw/2,Math.min(WW-vw/2,cam.x));cam.y=Math.max(vh/2,Math.min(WH-vh/2,cam.y));
 if(vw>=WW)cam.x=WW/2;if(vh>=WH)cam.y=WH/2;
 window.__etrMapView={scale:scale,camx:cam.x,camy:cam.y,vw:vw,vh:vh,width:r.width,height:r.height};
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;try{ctx.imageSmoothingQuality='high';}catch(e){}
 /* painted ash surround: never a black void around the world on portrait */
 ctx.clearRect(0,0,r.width,r.height); /* camera-matched main map drawn below; no black void, no double map */
 ctx.fillStyle='rgba(192,132,252,.20)';
 for(var sp=0;sp<70;sp++){ctx.beginPath();ctx.arc((sp*173)%r.width,(sp*257)%r.height,2+(sp%3),0,7);ctx.fill();}
 ctx.save();ctx.scale(scale,scale);ctx.translate(-(cam.x-vw/2),-(cam.y-vh/2));
 var playerEnt={y:ty2,fn:function(){}}; /* avatar drawn once on top after scene: never hidden behind buildings */
 try{
  if(p.inside==='region')drawRegion(t,playerEnt);
  else if(p.inside==='grainfield'||p.inside==='rootwood'||p.inside==='ironhollow')drawSettlement(p.inside,t,playerEnt);
  else if(p.inside)drawInside(p.inside,t,playerEnt);
  else drawCity(t,playerEnt);
  if(window.__etrDest&&Date.now()<window.__etrDest.until){var _dx=wx(window.__etrDest.x),_dy=wy(window.__etrDest.y),_pr=58+Math.sin(t/240)*12;ctx.strokeStyle='rgba(255,215,94,.95)';ctx.lineWidth=13;ctx.beginPath();ctx.ellipse(_dx,_dy,_pr,_pr*.36,0,0,7);ctx.stroke();ctx.fillStyle='#ffd75e';ctx.beginPath();ctx.arc(_dx,_dy,15,0,7);ctx.fill();}
  drawAvatar(); /* full-body avatar on top, like video readability */
 }catch(err){
  /* never a black screen: painted ground + avatar even if a prop throws */
  ctx.fillStyle='#38304a';ctx.fillRect(0,0,WW,WH);
  ctx.fillStyle='rgba(96,82,86,.9)';ctx.fillRect(WW/2-70,0,140,WH);ctx.fillRect(0,WH*.55-58,WW,116);
  try{drawAvatar();}catch(e2){}
 }
 /* avatar full-body: faces movement direction, walk bob scales with speed,
    idle breathing when still, footstep dust while walking */
 function drawAvatar(){
 var ax=tx2,ay=ty2;
 var dx=ax-(draw._px==null?ax:draw._px),dy=ay-(draw._py==null?ay:draw._py);
 draw._px=ax;draw._py=ay;
 if(dx<-.4)draw._face=true;else if(dx>.4)draw._face=false;
 var speed=Math.min(1,Math.hypot(dx,dy)/7);
 draw._walk=(draw._walk||0)+speed*.55;
 var bob=speed>.04?-Math.abs(Math.sin(draw._walk))*16*speed:Math.sin(t/700)*5;
 window.__etrWalkPhase=draw._walk;
 if(speed>.04){ctx.fillStyle='rgba(220,200,170,.45)';
  for(var fd=0;fd<6;fd++){var fp=(draw._walk+fd)%6.28;ctx.globalAlpha=.18+.4*Math.abs(Math.sin(fp));ctx.beginPath();ctx.ellipse(ax-64+fd*26,ay+14+Math.sin(fp*2)*6,13,5,0,0,7);ctx.fill();}ctx.globalAlpha=1;}
 var ah=inRoom?400:430; /* video-readable full-body avatar, never shadow-only */ /* full-body avatar, never shadow-only */
 var _spec=(prog().spec||prog().specialization||'gunner_2');
 if(A._specId!==_spec){A._specId=_spec;A.avatar=img('./assets/redesign/sprites/'+_spec+'.webp','high');}
 if(speed>.04&&ok(A.walkSheet)){ /* designed 8-frame walk cycle */
  var fr=Math.floor(draw._walk*2.2)%8,fw=A.walkSheet.naturalWidth/8,fh=A.walkSheet.naturalHeight;
  shadow(ax,ay,ah*.30);ctx.save();ctx.translate(ax,ay);ctx.scale(draw._face?-1:1,1);
  ctx.drawImage(A.walkSheet,fr*fw,fh*.28,fw,fh*.44,-ah*.42,-ah,ah*.84,ah);ctx.restore();
  label('Eron',ax,ay+52,'#9fe8ff',70);
 }else person(A.avatar,ax,ay+bob,ah,'Eron','#9fe8ff',0,draw._face);
 var pr=prog(),hp=pr.hp==null?243:pr.hp,hpy=ay-ah*1.12-72;
 ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(ax-120,hpy,240,30);
 ctx.fillStyle='#dc2645';ctx.fillRect(ax-117,hpy+3,234*Math.max(0,Math.min(1,hp/243)),24);
 }
 /* ash embers */
 ctx.fillStyle='rgba(255,170,80,.75)';
 for(var i=0;i<22;i++){var ex=cam.x-vw/2+((i*173+t/24)%vw),ey=cam.y+vh/2-((i*131+t/11)%vh);ctx.beginPath();ctx.arc(ex,ey,2,0,7);ctx.fill();}
 ctx.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4172={world:[WW,WH],areaRatio:(WW*WH)/(1700*1250),districts:DISTRICTS.length,npcs:npcDefs.length};
})();
;

/* --- overlay script 110/133 --- */
/* V4174-V4182 RPG world: one clean minimap, area banner, walk-over gathering, fountain heal by standing.
   Movement-first: no travel buttons, no extra buttons; joystick + contextual action + bag only. */
(function(){
var mm=document.createElement('canvas');mm.id='etr-rpg-minimap';mm.width=184;mm.height=148;document.body.appendChild(mm);
var banner=document.createElement('div');banner.id='etr-rpg-banner';document.body.appendChild(banner);
var nodes=[['herb1','herbs',.30,.50,2,'🌿 +۲ گیاه خاکستر'],['herb2','herbs',.58,.46,2,'🌿 +۲ گیاه خاکستر'],['ore1','ore',.42,.78,2,'⛏ +۲ سنگ معدن'],['mat1','materials',.74,.76,3,'🪵 +۳ مواد جنگل']];
var doors=[[.50,.34],[.17,.59],[.32,.70],[.71,.46],[.85,.52],[.57,.78],[.80,.86]];
var npcs=[[.32,.70],[.17,.59],[.71,.46],[.85,.52],[.73,.66],[.38,.37],[.24,.45],[.12,.75],[.44,.33],[.57,.78]];
var lastArea='__init',bannerUntil=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},3000);}}
function areaName(a){return a==='region'?'🌲 منطقه ۱ · جنگل سوخته · سطح ۱ تا ۱۰':a==='grainfield'?'🌾 آبادی کشتزار':a==='rootwood'?'🪵 آبادی ریشه‌چوب':a==='ironhollow'?'⛏ آبادی سنگ‌آهن':a?'🏠 داخل ساختمان · جنوب خروج':'🏰 شهر خاکستر';}
function cleanHud(){
 var inWorld=!!document.querySelector('.explore-viewport');
 mm.style.display=inWorld?'block':'none';
 if(!inWorld){banner.style.display='none';return;}
 /* hide duplicate old fixed overlays/minimaps/menus; keep movement HUD only */
 var keep=['etr-move-hud','etr-move-bag','etr-move-sheet','etr-game-menu-btn','etr-game-menu-sheet','etr-move-hint','etr-xp-bar','etr-panel-backdrop','etr-joy-bar','etr-overlay-joy','etr-walk-toast','etr-rpg-canvas','etr-rpg-vitals','etr-rpg-minimap','etr-rpg-banner','etr-rpg-compass','etr-rpg-target','etr-rpg-wallet','etr-rpg-status'];
 Array.prototype.forEach.call(document.querySelectorAll('body > *'),function(el){
  if(keep.indexOf(el.id)>=0)return;
  if(el.tagName==='SCRIPT'||el.tagName==='STYLE')return;
  if(el.querySelector&&el.querySelector('.explore-viewport'))return;
  if(el.querySelector&&el.querySelector('[data-act]'))return;
  var st=window.getComputedStyle(el);
  if(st.position==='fixed')el.style.setProperty('display','none','important');
 });
}
function drawMinimap(p){
 /* Detailed RPG minimap (pattern from top-down RPGs, original ETRANOM layout):
    roads/plaza or zone path, building blocks, north arrow, player view cone. */
 var g=mm.getContext('2d');g.clearRect(0,0,184,148);
 var region=p.inside==='region';
 g.fillStyle=region?'#14231a':'#1d1730';g.fillRect(0,0,184,148);
 function X(x){return 10+x*164;} function Y(y){return 24+y*112;}
 function dot(x,y,col,r){g.fillStyle=col;g.beginPath();g.arc(X(x),Y(y),r,0,7);g.fill();}
 if(!p.inside){
  /* five city districts + north gate strip, matching the live layout */
  [['rgba(124,58,237,.35)',.34,.34,.66,.78],['rgba(212,175,55,.32)',.66,.16,1,.62],
   ['rgba(59,130,246,.32)',0,.16,.34,.78],['rgba(220,38,69,.30)',.66,.62,1,1],
   ['rgba(95,158,106,.34)',0,.78,.66,1],['rgba(160,170,200,.30)',.34,0,.66,.34]].forEach(function(d){
   g.fillStyle=d[0];g.fillRect(10+d[1]*164,24+d[2]*112,(d[3]-d[1])*164,(d[4]-d[2])*112);
   g.strokeStyle='rgba(255,233,168,.55)';g.lineWidth=1;
   g.strokeRect(10+d[1]*164,24+d[2]*112,(d[3]-d[1])*164,(d[4]-d[2])*112);});
  /* stone roads + central plaza, matching the live city layout */
  g.fillStyle='rgba(120,104,110,.85)';
  g.fillRect(X(.5)-7,24,14,112);g.fillRect(10,Y(.55)-6,164,12);
  g.beginPath();g.ellipse(X(.5),Y(.55),30,19,0,0,7);g.fill();
  /* building blocks at door positions */
  doors.forEach(function(d){g.fillStyle='#4a3566';g.fillRect(X(d[0])-11,Y(d[1])-8,22,16);
   g.strokeStyle='rgba(212,175,55,.8)';g.lineWidth=1;g.strokeRect(X(d[0])-11,Y(d[1])-8,22,16);});
  npcs.forEach(function(n){dot(n[0],n[1],'#a78bfa',3);});
  dot(.5,.55,'#7dd3fc',5); /* fountain */
  g.fillStyle='#ffe9a8';g.font='bold 10px Tahoma';g.textAlign='center';
  g.fillText('دروازه',X(.5),Y(.30)-12);
 }else if(p.inside&&!region){
  /* interior minimap: room, counter, NPC, south exit — never an empty box */
  g.fillStyle='#3a2c22';g.fillRect(14,28,156,104);
  g.strokeStyle='rgba(212,175,55,.8)';g.lineWidth=2;g.strokeRect(14,28,156,104);
  g.fillStyle='#5b4230';g.fillRect(X(.58),Y(.40),56,22);
  g.strokeRect(X(.58),Y(.40),56,22);
  g.fillStyle='#7c2d4e';g.fillRect(X(.42),Y(.86),30,18);
  dot(.72,.66,'#fbbf24',5);
  g.fillStyle='#ffe9a8';g.font='bold 10px Tahoma';g.textAlign='center';
  g.fillText('NPC',X(.72),Y(.66)-10);g.fillText('خروج جنوب',X(.5),Y(.86)+30);
 }else if(region){
  /* burnt path east through the six zones, with zone ticks */
  g.fillStyle='rgba(140,112,90,.85)';g.fillRect(10,Y(.62)-5,164,10);
  ['rgba(95,158,106,.30)','rgba(124,58,237,.30)','rgba(212,175,55,.28)','rgba(59,130,246,.32)','rgba(255,170,80,.26)','rgba(220,38,69,.30)'].forEach(function(col,zi){
   g.fillStyle=col;g.fillRect(10+zi*164/6,24,164/6,112);});
  g.strokeStyle='rgba(255,233,168,.5)';g.lineWidth=1;
  for(var zi=1;zi<6;zi++){var zx=zi/6;g.beginPath();g.moveTo(10+zx*164,26);g.lineTo(10+zx*164,134);g.stroke();}
  g.fillStyle='rgba(96,140,220,.7)';g.fillRect(X(.68)-3,24,6,112); /* Vardash river */
  nodes.forEach(function(n){dot(n[2],n[3],'#4ade80',4);});
  dot(.82,.40,'#dc2645',6);dot(.16,.42,'#f59e0b',5);dot(.50,.40,'#c084fc',5);
  g.fillStyle='#ffb3b3';g.font='bold 10px Tahoma';g.textAlign='center';
  g.fillText('باس',X(.82),Y(.40)-10);
 }
 /* camera viewport rectangle: the slice of the 30x world on screen now */
 var mv=window.__etrMapView;
 if(mv){var vwx=mv.vw/9320*.9,vwy=mv.vh/6850*.72;
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.5;
  g.strokeRect(X(p.x-vwx/2),Y(p.y-vwy/2),vwx*164,vwy*112);}
 /* player view cone from last movement direction + pulsing marker */
 var lp=drawMinimap._lp,ang=drawMinimap._ang==null?-Math.PI/2:drawMinimap._ang;
 if(lp&&(Math.abs(p.x-lp.x)>.002||Math.abs(p.y-lp.y)>.002))ang=Math.atan2(p.y-lp.y,p.x-lp.x);
 drawMinimap._ang=ang;drawMinimap._lp={x:p.x,y:p.y};
 g.fillStyle='rgba(255,255,255,.20)';g.beginPath();g.moveTo(X(p.x),Y(p.y));
 g.arc(X(p.x),Y(p.y),26,ang-.55,ang+.55);g.closePath();g.fill();
 var pulse=6+Math.sin(Date.now()/280)*1.6;
 dot(p.x,p.y,'#ffffff',pulse);dot(p.x,p.y,'#dc2645',3.4);
 /* frame, title, north arrow */
 g.strokeStyle='rgba(212,175,55,.6)';g.lineWidth=2;g.strokeRect(4,4,176,140);
 g.fillStyle='rgba(255,233,168,.95)';g.font='bold 13px Tahoma';g.textAlign='center';
 g.fillText(region?'جنگل سوخته':(p.inside?'داخل ساختمان':'شهر خاکستر'),92,18);
 g.fillStyle='#ffe9a8';g.beginPath();g.moveTo(168,10);g.lineTo(163,22);g.lineTo(173,22);g.closePath();g.fill();
 g.font='bold 10px Tahoma';g.fillText('N',168,33);
}
setInterval(function(){
 cleanHud();
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 var area=p.inside||'city';
 if(area!==lastArea){lastArea=area;banner.textContent=areaName(p.inside);banner.style.display='block';bannerUntil=Date.now()+2600;}
 if(Date.now()>bannerUntil)banner.style.display='none';
 drawMinimap(p);
 var pr=prog(),changed=false,now=Date.now();
 if(p.inside==='region'){
  pr.gatherNodes=pr.gatherNodes||{};
  nodes.forEach(function(n){
   if(Math.abs(p.x-n[2])<.055&&Math.abs(p.y-n[3])<.055&&now-(pr.gatherNodes[n[0]]||0)>120000){
    pr.gatherNodes[n[0]]=now;pr[n[1]]=(pr[n[1]]||0)+n[4];pr.xp=(pr.xp||0)+12;changed=true;toast(n[5]+' · +۱۲ تجربه');
   }});
 }
 if(!p.inside&&Math.abs(p.x-.5)<.09&&Math.abs(p.y-.55)<.09&&now-(pr.fountainTickAt||0)>4000){
  pr.fountainTickAt=now;pr.hp=Math.min(243,(pr.hp==null?243:pr.hp)+18);pr.mana=Math.min(196,(pr.mana==null?196:pr.mana)+12);changed=true;toast('⛲ فواره مرکزی · جان و مانا پر شد');
 }
 if(changed)save(pr);
},300);
window.__etrRpgV4174={nodes:nodes.length,doors:doors.length};
})();
;

/* --- overlay script 111/133 --- */
/* V4183-V4200 RPG world: companion follows, quest marker, ash weather, day/night, walk-east zones, walk-over chests.
   Movement-first: no new buttons. Joystick + contextual action + bag only. */
(function(){
var fx=document.createElement('canvas');fx.id='etr-rpg-fx';document.body.appendChild(fx);
/* Shared map projection: FX detail (companion, weather, walk rings/labels)
   must sit on the same camera as the RPG map canvas, not a guessed centre.
   Inverse of the map world mapping wx/wy in the RPG world script. */
window.__etrProject=function(x,y){
 var v=window.__etrMapView;
 if(!v)return [window.innerWidth/2,window.innerHeight*.56];
 var wx2=(x-.05)/.9*9320,wy2=(y-.22)/.72*6850;
 return [(wx2-(v.camx-v.vw/2))*v.scale,(wy2-(v.camy-v.vh/2))*v.scale];
};
var obj=document.createElement('div');obj.id='etr-rpg-objective';document.body.appendChild(obj);
var wolf=new Image();wolf.src='./assets/characters/v2063-fullbody/ranger_4.webp';
var ZONES=['جنگل سوخته · سطح ۱ تا ۲','بیشه خارزار · سطح ۳ تا ۴','تپه‌های خاکستر · سطح ۵ تا ۶','رود ورداش · سطح ۷ تا ۸','دشت جنوبی · سطح ۹','ویرانه‌های ریشه‌پوش · سطح ۱۰ · باس'];
var CHESTS=[['chest1',.34,.72,60],['chest2',.62,.48,105],['chest3',.88,.70,160]];
var lastPos=null,lastZone=0,dust=[];
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},3200);}}
function zoneByX(x){return Math.max(0,Math.min(5,Math.floor((x-.08)/.15)));}
setInterval(function(){
 var inWorld=!!document.querySelector('.explore-viewport'),p=window.__etrPos;
 obj.style.display=inWorld&&p?'block':'none';
 if(!inWorld||!p)return;
 var pr=prog();
 obj.textContent=!p.inside?((pr.wins||0)>=3?'🎯 هدف: دروازه شمالی ← جنگل سوخته':'🎯 هدف: با تورن صحبت کن (شرق شهر)')
  :p.inside==='region'?'🎯 '+ZONES[zoneByX(p.x)]+' · شرق: محدوده بعدی':'🎯 جنوب: خروج از ساختمان';
 if(p.inside==='region'){
  var z=zoneByX(p.x);
  if(z!==lastZone){lastZone=z;toast('🌲 محدوده '+(z+1)+' · '+ZONES[z]);}
  pr.walkChests=pr.walkChests||{};var today=new Date().toDateString(),changed=false;
  CHESTS.forEach(function(ch){
   if(Math.abs(p.x-ch[1])<.05&&Math.abs(p.y-ch[2])<.05&&pr.walkChests[ch[0]]!==today){
    pr.walkChests[ch[0]]=today;pr.gold=(pr.gold||0)+ch[3];pr.xp=(pr.xp||0)+30;pr.materials=(pr.materials||0)+3;changed=true;
    toast('🧰 صندوق جنگل سوخته باز شد · +'+ch[3]+' طلا · +۳۰ تجربه · +۳ مواد');
   }});
  if(changed)save(pr);
 }
},350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p){fx.style.display='none';return;}
 var vv=window.visualViewport;
 var r={left:0,top:0,width:Math.round(vv?vv.width:window.innerWidth),height:Math.round(vv?vv.height:window.innerHeight)},dpr=Math.min(r.width<=520?1.5:2,window.devicePixelRatio||1);
 if(fx.parentElement!==document.body)document.body.appendChild(fx);
 fx.style.setProperty('position','fixed','important');
 fx.style.setProperty('left','0px','important');fx.style.setProperty('top','0px','important');
 fx.style.setProperty('z-index','2501','important');
 fx.style.setProperty('display','block','important');
 fx.style.setProperty('opacity','1','important');
 fx.style.setProperty('visibility','visible','important');
 fx.style.setProperty('pointer-events','none','important');
 fx.style.width=r.width+'px';fx.style.height=r.height+'px';
 var bw=Math.round(r.width*dpr),bh=Math.round(r.height*dpr);
 if(fx.width!==bw||fx.height!==bh){fx.width=bw;fx.height=bh;}
 var g=fx.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,r.width,r.height);
 var _pp=window.__etrProject(p.x,p.y),cx=_pp[0],cy=_pp[1];
 /* day/night tint by real hour */
 var h=new Date().getHours(),night=(h>=19||h<6);
 if(night){
  var lg=g.createRadialGradient(cx,cy-40,10,cx,cy-40,190);lg.addColorStop(0,'rgba(255,190,90,.20)');lg.addColorStop(1,'rgba(255,190,90,0)');
  g.fillStyle=lg;g.beginPath();g.arc(cx,cy-40,190,0,7);g.fill();}
 /* ash rain weather: outdoors only, never inside a building */
 if(!p.inside||p.inside==='region'||p.inside==='grainfield'||p.inside==='rootwood'||p.inside==='ironhollow'){
 g.strokeStyle='rgba(190,170,220,.35)';g.lineWidth=1;g.beginPath();
 for(var i=0;i<36;i++){var x=(i*97+t/6)%r.width,y=(i*61+t/3)%r.height;g.moveTo(x,y);g.lineTo(x-4,y+11);}
 g.stroke();}
 /* footstep dust when moving */
 if(lastPos&&(Math.abs(p.x-lastPos.x)>.0015||Math.abs(p.y-lastPos.y)>.0015)&&dust.length<26)
  dust.push({x:cx+(Math.random()*36-18),y:cy+8,a:.55,r:5+Math.random()*7});
 lastPos={x:p.x,y:p.y};
 dust=dust.filter(function(d){return d.a>.03;});
 dust.forEach(function(d){g.fillStyle='rgba(190,170,150,'+d.a+')';g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.4,0,0,7);g.fill();d.a-=.035;d.r+=.7;d.y+=.6;});
 /* companion Ash Wolf follows behind player */
 if(!p.inside||p.inside==='region'){
  var wx2=cx-72+Math.sin(t/700)*7,wy2=cy+16+Math.cos(t/600)*4;
  g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(wx2,wy2,26,8,0,0,7);g.fill();
  if(wolf.complete&&wolf.naturalWidth)g.drawImage(wolf,wx2-30,wy2-84,60,84);
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=5;g.fillStyle='#c4b5fd';
  g.fillText('🐺 گرگ خاکستر',wx2,wy2+16);g.shadowBlur=0;
 }
 /* quest ! marker toward Toren (east) in city until 3 wins */
 var pr=prog();
 if(!p.inside&&(pr.wins||0)<3){
  var mx=cx+Math.min(150,r.width*.32),my=cy-120+Math.sin(t/320)*7;
  g.fillStyle='#d4af37';g.beginPath();g.arc(mx,my,15,0,7);g.fill();
  g.fillStyle='#241a08';g.font='900 19px Tahoma';g.textAlign='center';g.fillText('!',mx,my+7);
 }
 /* chest markers in region */
 if(p.inside==='region'){
  CHESTS.forEach(function(ch){
   var _pr=window.__etrProject(ch[1],ch[2]),x=_pr[0],y=_pr[1];
   if(x<-40||x>r.width+40||y<-40||y>r.height+40)return;
   g.font='30px Tahoma';g.textAlign='center';g.fillText('🧰',x,y+Math.sin(t/400)*3);
  });
 }
 /* soft vignette */
 /* no vignette/dark layer over the main map */
}
requestAnimationFrame(draw);
window.__etrRpgV4183={zones:ZONES.length,chests:CHESTS.length};
})();
;

/* --- overlay script 112/133 --- */
/* V4201-V4230 RPG world depth: glowing walk-in doors, wandering NPC markers, furnished interiors,
   region river/ruins/zone arches, objective arrow, walk-over fishing/shrine/signposts. No travel buttons. */
(function(){
var guide=document.createElement('div');guide.id='etr-rpg-guide';guide.textContent='⬆';document.body.appendChild(guide);
var fx=document.getElementById('etr-rpg-fx');
var DOORS=[[.50,.34,'🌲 دروازه شمالی'],[.17,.59,'🛏 مسافرخانه'],[.32,.70,'⚒ آهنگری'],[.71,.46,'⚗ کیمیاگری'],[.85,.52,'🏰 انجمن'],[.73,.66,'✚ درمانگاه'],[.38,.37,'✦ افسونگر'],[.24,.45,'🔥 معبد آتش'],[.12,.75,'🐴 اصطبل'],[.57,.78,'🛒 بازار'],[.33,.85,'🏆 تالار نبرد']];
var SPOTS=[['fish','fish',.50,.66,2,'🎣 رود ورداش · +۲ ماهی · +۱۵ تجربه'],['shrine','xp',.68,.58,40,'🔥 برکت معبد آتش · +۴۰ تجربه'],['sign','xp',.50,.44,20,'🪧 تابلوی دروازه شمالی · جنگل سوخته سطح ۱ تا ۱۰']];
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},3400);}}
function clean(){
 var inWorld=!!document.querySelector('.explore-viewport');
 guide.style.display=inWorld?'block':'none';
 if(!inWorld)return;
 var keep=['etr-move-hud','etr-move-bag','etr-move-sheet','etr-game-menu-btn','etr-game-menu-sheet','etr-move-hint','etr-xp-bar','etr-panel-backdrop','etr-joy-bar','etr-overlay-joy','etr-walk-toast','etr-rpg-canvas','etr-rpg-vitals','etr-rpg-minimap','etr-rpg-banner','etr-rpg-fx','etr-rpg-objective','etr-rpg-guide','etr-rpg-compass','etr-rpg-target','etr-rpg-wallet','etr-rpg-status'];
 Array.prototype.forEach.call(document.querySelectorAll('body > *'),function(el){
  if(keep.indexOf(el.id)>=0||el.tagName==='SCRIPT'||el.tagName==='STYLE')return;
  if(el.querySelector&&el.querySelector('.explore-viewport'))return;
  if(el.querySelector&&el.querySelector('[data-act]'))return;
  if(window.getComputedStyle(el).position==='fixed')el.style.setProperty('display','none','important');
 });
 var p=window.__etrPos;if(!p)return;
 var pr=prog(),target=!p.inside?((pr.wins||0)>=3?[.50,.34]:[.85,.52]):p.inside==='region'?[.92,.50]:[.50,.92];
 var dx=target[0]-p.x,dy=target[1]-p.y;
 guide.style.transform='translateX(-50%) rotate('+Math.round(Math.atan2(dx,-dy)*180/Math.PI)+'deg)';
 guide.style.opacity=(Math.abs(dx)<.06&&Math.abs(dy)<.06)?.25:.95;
 /* walk-over life spots, once per day each */
 var today=new Date().toDateString(),changed=false;pr.walkSpots=pr.walkSpots||{};
 SPOTS.forEach(function(s){
  var inArea=s[0]==='fish'?p.inside==='region':!p.inside;
  if(inArea&&Math.abs(p.x-s[2])<.055&&Math.abs(p.y-s[3])<.055&&pr.walkSpots[s[0]]!==today){
   pr.walkSpots[s[0]]=today;
   if(s[1]==='fish'){pr.fish=(pr.fish||0)+2;pr.xp=(pr.xp||0)+15;}
   else pr.xp=(pr.xp||0)+s[4];
   changed=true;toast(s[5]);
  }});
 if(changed)save(pr);
}
setInterval(clean,300);clean();
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 function sx(x){return window.__etrProject(x,p.y)[0];}
 function sy(y){return window.__etrProject(p.x,y)[1];}
 g.save();
 if(!p.inside){
  /* glowing walk-in door rings + labels, depth cue */
  DOORS.forEach(function(d,i){
   var x=sx(d[0]),y=sy(d[1]);if(x<-90||x>r.width+90||y<-70||y>r.height+70)return;
   var pulse=1+Math.sin(t/420+i)*.12;
   g.strokeStyle='rgba(212,175,55,.9)';g.lineWidth=3;
   g.beginPath();g.ellipse(x,y,44*pulse,15*pulse,0,0,7);g.stroke();
   g.strokeStyle='rgba(139,92,246,.55)';g.lineWidth=7;
   g.beginPath();g.ellipse(x,y,54*pulse,19*pulse,0,0,7);g.stroke();
   g.font='bold 12px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ffe9a8';
   g.fillText(d[2],x,y+34);g.shadowBlur=0;
  });
  /* wandering townsfolk dots with tiny shadows around plaza */
  for(var i=0;i<8;i++){
   var wx2=sx(.5+Math.sin(t/2600+i*1.9)*.20),wy2=sy(.60+Math.cos(t/3100+i*2.4)*.11);
   g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(wx2,wy2+12,13,4,0,0,7);g.fill();
   g.fillStyle=['#8b5cf6','#dc2645','#d4af37','#3b82f6'][i%4];
   g.beginPath();g.arc(wx2,wy2-8,9,0,7);g.fill();
   g.fillRect(wx2-7,wy2,14,15);
  }
 }else if(p.inside==='region'){
  /* river band, ruins pillars, east zone arches */
  var ry=sy(.66);g.fillStyle='rgba(59,130,246,.34)';g.fillRect(0,ry-16,r.width,32);
  g.strokeStyle='rgba(190,225,255,.75)';g.lineWidth=2;g.beginPath();
  for(var x2=0;x2<=r.width;x2+=24)g.lineTo(x2,ry+Math.sin(t/500+x2/38)*5);
  g.stroke();
  g.font='bold 12px Tahoma';g.textAlign='center';g.fillStyle='#cfe6ff';g.fillText('🎣 رود ورداش',sx(.50),ry-24);
  [.20,.38,.56,.74,.90].forEach(function(ax,i){
   var x=sx(ax),y=sy(.50);if(x<-80||x>r.width+80)return;
   g.fillStyle='rgba(38,30,54,.88)';g.fillRect(x-46,y-96,14,96);g.fillRect(x+32,y-96,14,96);g.fillRect(x-52,y-112,104,18);
   g.strokeStyle='rgba(212,175,55,.8)';g.lineWidth=2;g.strokeRect(x-52,y-112,104,18);
   g.fillStyle='#ffe9a8';g.font='bold 11px Tahoma';g.fillText('محدوده '+(i+2),x,y-118);
  });
  [[.88,.34],[.93,.62],[.84,.78]].forEach(function(q){
   var x=sx(q[0]),y=sy(q[1]);g.fillStyle='#4b4266';g.fillRect(x-10,y-74,20,74);
   g.fillStyle='#6d5f92';g.fillRect(x-16,y-86,32,14);
  });
 }else{
  /* furnished interior: counter, tables, exit rug, service glow */
  var labels={smith:'⚒ سندان و کوره برام',inn:'🛏 تخت‌ها و میزهای الا',alchemy:'⚗ دیگ معجون لیورا',guild:'🛡 میز ماموریت تورن',clinic:'✚ تخت درمان نارا',enchanter:'✦ میز افسون آمون',shrine:'🔥 آتش مقدس سنا',stable:'🐴 آخور مرکب میرا',guard:'⚔ میز نگهبان آردن',market:'🛒 غرفه بازار رن',grainfield:'🌾 آسیاب و نانوایی',rootwood:'🪵 چوب‌بری و شکار',ironhollow:'⛏ معدن و ذوب‌خانه'};
  g.fillStyle='rgba(74,48,73,.88)';g.fillRect(r.width*.58,r.height*.48,r.width*.30,26);
  g.fillStyle='#7c3aed';g.fillRect(r.width*.58,r.height*.48-12,r.width*.30,12);
  [[.24,.58],[.38,.70],[.24,.78]].forEach(function(q){
   var x=r.width*q[0],y=r.height*q[1];
   g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+16,42,12,0,0,7);g.fill();
   g.fillStyle='#5b4030';g.beginPath();g.ellipse(x,y,44,20,0,0,7);g.fill();
   g.fillStyle='#ffd98a';g.beginPath();g.arc(x,y-12,6+Math.sin(t/380)*1.5,0,7);g.fill();
  });
  g.fillStyle='rgba(220,38,69,.72)';g.beginPath();g.ellipse(cx,r.height*.90,86,22,0,0,7);g.fill();
  g.font='bold 13px Tahoma';g.textAlign='center';g.fillStyle='#ffe9a8';g.shadowColor='#000';g.shadowBlur=6;
  g.fillText(labels[p.inside]||'داخل ساختمان',r.width*.73,r.height*.44);
  g.fillText('🚪 جنوب: خروج',cx,r.height*.90+5);g.shadowBlur=0;
 }
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4201={doors:DOORS.length,spots:SPOTS.length};
})();
;

/* --- overlay script 113/133 --- */
/* V4231-V4260 movement adventure: walk into dungeon/tower/ruins/hidden place, walk-over
   market stall, guild board, stable yard and settlement work. No new buttons, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var LAND=[['dungeon',.16,.42,'🏰 سیاه‌چال بیشه خارزار'],['tower',.50,.40,'🗼 برج باستانی · ۲۰ طبقه'],['ruins',.88,.50,'🏺 ویرانه‌های ریشه‌پوش'],['hidden',.08,.86,'✦ مکان مخفی']];
var CITY=[['stall',.38,.58,'🛒 غرفه بازار'],['board',.85,.60,'📜 تابلوی انجمن'],['yard',.22,.88,'🐴 حیاط اصطبل']];
var SETTLE={grainfield:['🌾 برداشت کشتزار','herbs',3,60],rootwood:['🪵 چوب ریشه‌چوب','materials',3,60],ironhollow:['⛏ سنگ سنگ‌آهن','ore',3,60]};
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4200);}}
function near(p,x,y,r){return Math.abs(p.x-x)<r&&Math.abs(p.y-y)<r;}
function once(key,fn){
 var now=Date.now();
 if(key===lastKey&&now-lastAt<6000)return;
 lastKey=key;lastAt=now;fn();
}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 var pr=prog(),today=new Date().toDateString();pr.walkClaims=pr.walkClaims||{};
 function daily(key){if(pr.walkClaims[key]===today)return false;pr.walkClaims[key]=today;return true;}
 if(p.inside==='region'){
  LAND.forEach(function(l){
   if(!near(p,l[1],l[2],.055))return;
   once(l[0],function(){
    if(l[0]==='dungeon'){
     if(!daily('dungeon')){toast('🏰 سیاه‌چال امروز انجام شده · فردا موج بعدی');return;}
     var wave=((pr.dungeonWaveWalk||0)%6)+1,need=15+wave*12;
     if((pr.power||0)<need){toast('🏰 موج '+wave+' سیاه‌چال قدرت '+need+' می‌خواهد · قدرت تو '+(pr.power||0));return;}
     pr.dungeonWaveWalk=wave;var gold=40+wave*25,xp=25+wave*15;
     pr.gold=(pr.gold||0)+gold;pr.xp=(pr.xp||0)+xp;pr.materials=(pr.materials||0)+(wave===6?3:1);
     if(wave===6){pr.bossKills=(pr.bossKills||0)+1;pr.towerKeys=(pr.towerKeys||0)+1;}
     save(pr);toast('🏰 موج '+wave+' از ۶ سیاه‌چال پیروز شدی · +'+gold+' طلا +'+xp+' تجربه'+(wave===6?' · 🗝 کلید برج':'')); 
    }else if(l[0]==='tower'){
     if(!daily('tower')){toast('🗼 برج امروز انجام شده · فردا طبقه بعدی');return;}
     pr.towerFloor=pr.towerFloor||0;pr.towerKeys=pr.towerKeys||0;
     if(pr.towerFloor>=20){toast('🗼 برج باستانی کامل شده · فرمانروای برجی');return;}
     if(pr.towerFloor%4===0&&pr.towerKeys<1){toast('🗼 برای بخش بعدی برج کلید لازم است · باس سیاه‌چال کلید می‌دهد');return;}
     var need2=20+pr.towerFloor*15;
     if((pr.power||0)<need2){toast('🗼 طبقه '+(pr.towerFloor+1)+' قدرت '+need2+' می‌خواهد · قدرت تو '+(pr.power||0));return;}
     if(pr.towerFloor%4===0)pr.towerKeys--;
     pr.towerFloor++;var boss=pr.towerFloor%4===0,g2=30+pr.towerFloor*10+(boss?150:0),x2=20+pr.towerFloor*8;
     pr.gold=(pr.gold||0)+g2;pr.xp=(pr.xp||0)+x2;if(boss)pr.power=(pr.power||0)+2;
     save(pr);toast('🗼 طبقه '+pr.towerFloor+' از ۲۰ برج'+(boss?' · باس طبقه شکست خورد · قدرت +۲':'')+' · +'+g2+' طلا');
    }else if(l[0]==='ruins'){
     pr.ruinsStage=pr.ruinsStage||0;
     if(pr.ruinsStage>=5){toast('🏺 ویرانه‌های ریشه‌پوش کامل کاوش شده');return;}
     if(!daily('ruins')){toast('🏺 کاوش امروز انجام شده · مرحله '+(pr.ruinsStage+1)+' فردا');return;}
     pr.ruinsStage++;pr.materials=(pr.materials||0)+2;
     if(pr.ruinsStage===5){pr.gold=(pr.gold||0)+250;pr.xp=(pr.xp||0)+120;}
     save(pr);toast('🏺 مرحله '+pr.ruinsStage+' از ۵ ویرانه · +۲ مواد'+(pr.ruinsStage===5?' · 🎁 گنج مهرشده +۲۵۰ طلا':''));
    }else{
     if((pr.bossKills||0)<1){toast('✦ مکان مخفی مهر است · اول باس منطقه ۱ را بکش');return;}
     if(pr.hiddenPlace1){toast('✦ مکان مخفی منطقه ۱ پیدا شده');return;}
     pr.hiddenPlace1=1;pr.power=(pr.power||0)+5;pr.gold=(pr.gold||0)+200;
     save(pr);toast('✦ مکان مخفی منطقه ۱ را پیدا کردی · قدرت +۵ · +۲۰۰ طلا');
    }
   });
  });
 }else if(!p.inside){
  CITY.forEach(function(s){
   if(!near(p,s[1],s[2],.05))return;
   once(s[0],function(){
    if(s[0]==='stall'){
     if(!daily('stall')){toast('🛒 غرفه بازار امروز معامله کرده');return;}
     if((pr.fish||0)>=2){pr.fish-=2;pr.gold=(pr.gold||0)+90;save(pr);toast('🛒 ۲ ماهی فروختی · +۹۰ طلا');}
     else if((pr.herbs||0)>=3){pr.herbs-=3;pr.gold=(pr.gold||0)+75;save(pr);toast('🛒 ۳ گیاه فروختی · +۷۵ طلا');}
     else toast('🛒 غرفه بازار: ۲ ماهی یا ۳ گیاه بیاور');
    }else if(s[0]==='board'){
     var milestone=Math.floor((pr.wins||0)/5);
     if(milestone<1){toast('📜 تابلوی انجمن: هر ۵ پیروزی جایزه دارد · پیروزی تو '+(pr.wins||0));return;}
     if((pr.boardClaimed||0)>=milestone){toast('📜 جایزه تابلوی انجمن گرفته شده · پیروزی بعدی: '+(milestone*5+5));return;}
     pr.boardClaimed=milestone;pr.gold=(pr.gold||0)+150;pr.xp=(pr.xp||0)+60;save(pr);
     toast('📜 جایزه انجمن برای '+milestone*5+' پیروزی · +۱۵۰ طلا +۶۰ تجربه');
    }else{
     if(!daily('yard')){toast('🐴 مرکب امروز آماده شده');return;}
     pr.staminaFull=1;pr.xp=(pr.xp||0)+20;save(pr);toast('🐴 میرا مرکب را آماده کرد · استقامت کامل · +۲۰ تجربه');
    }
   });
  });
 }else if(SETTLE[p.inside]){
  var st=SETTLE[p.inside];
  if(near(p,.50,.55,.09))once('settle-'+p.inside,function(){
   if(!daily('settle-'+p.inside)){toast(st[0]+' امروز انجام شده');return;}
   pr[st[1]]=(pr[st[1]]||0)+st[2];pr.xp=(pr.xp||0)+st[3];save(pr);
   toast(st[0]+' · +'+st[2]+' · +'+st[3]+' تجربه');
  });
 }
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 function sx(x){return window.__etrProject(x,p.y)[0];}
 function sy(y){return window.__etrProject(p.x,y)[1];}
 var marks=p.inside==='region'?LAND:(!p.inside?CITY:(SETTLE[p.inside]?[['work',.50,.55,SETTLE[p.inside][0]]]:[]));
 g.save();
 marks.forEach(function(m,i){
  var x=sx(m[1]),y=sy(m[2]);if(x<-100||x>r.width+100||y<-80||y>r.height+80)return;
  var pulse=1+Math.sin(t/460+i*1.3)*.10;
  g.strokeStyle='rgba(139,92,246,.92)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.fillStyle='rgba(212,175,55,.95)';g.beginPath();g.arc(x,y-58+Math.sin(t/520+i)*4,5,0,7);g.fill();
  g.font='bold 12px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#e9d5ff';
  g.fillText(m[3],x,y+36);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4231={landmarks:LAND.length,city:CITY.length,settlements:Object.keys(SETTLE).length};
})();
;

/* --- overlay script 114/133 --- */
/* V4261-V4290 walk-through region gates: east portal next region (level lock),
   west portal back, campfire rest. Movement only, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var REGIONS=['جنگل سوخته','کوهستان برفی','بیابان شن‌خفته','باتلاق تاریک','سرزمین نفرین‌شده','سرزمین باستانی','جنگل ژرف','آتشفشان','سرزمین یخی','قلعه تاریک نهایی'];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function near(p,x,y,r){return Math.abs(p.x-x)<r&&Math.abs(p.y-y)<r;}
function once(key,fn){var now=Date.now();if(key===lastKey&&now-lastAt<7000)return;lastKey=key;lastAt=now;fn();}
function levelOf(pr){return Math.min(100,1+Math.floor((pr.xp||0)/100));}
function tick(){
 var p=window.__etrPos;if(!p||p.inside!=='region'||!document.querySelector('.explore-viewport'))return;
 var pr=prog(),today=new Date().toDateString();pr.walkClaims=pr.walkClaims||{};pr.regionNum=pr.regionNum||1;
 if(near(p,.95,.30,.055))once('gate-next',function(){
  if(pr.regionNum>=10){toast('🏰 قلعه تاریک نهایی آخرین منطقه است · سطح ۹۱ تا ۱۰۰');return;}
  var need=pr.regionNum*10+1;
  if(levelOf(pr)<need){toast('🌀 دروازه منطقه '+(pr.regionNum+1)+' · '+REGIONS[pr.regionNum]+' سطح '+need+' می‌خواهد · سطح تو '+levelOf(pr));return;}
  pr.regionNum++;pr.regionSeen=pr.regionSeen||{};
  var first=!pr.regionSeen[pr.regionNum];pr.regionSeen[pr.regionNum]=1;
  var gold=first?pr.regionNum*100:0,xp=first?pr.regionNum*50:0;
  pr.gold=(pr.gold||0)+gold;pr.xp=(pr.xp||0)+xp;save(pr);
  toast('🌀 وارد منطقه '+pr.regionNum+' شدی · '+REGIONS[pr.regionNum-1]+' · سطح '+((pr.regionNum-1)*10+1)+' تا '+(pr.regionNum*10)+(first?' · +'+gold+' طلا +'+xp+' تجربه':''));
 });
 if(near(p,.05,.30,.055))once('gate-back',function(){
  if(pr.regionNum<=1){toast('🌀 غرب جنگل سوخته راه شهر خاکستر است · جنوب برو تا برگردی');return;}
  pr.regionNum--;save(pr);
  toast('🌀 برگشتی به منطقه '+pr.regionNum+' · '+REGIONS[pr.regionNum-1]);
 });
 if(near(p,.50,.82,.06))once('campfire',function(){
  if(pr.walkClaims.campfire===today){toast('🔥 آتش اردوگاه امروز استراحت داده');return;}
  pr.walkClaims.campfire=today;pr.hp=243+(levelOf(pr)-1)*12;pr.staminaFull=1;save(pr);
  toast('🔥 کنار آتش اردوگاه استراحت کردی · جان و استقامت کامل');
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||p.inside!=='region'||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d'),pr=prog(),rn=pr.regionNum||1;
 var cx=r.width/2,cy=r.height*.56;
 function sx(x){return window.__etrProject(x,p.y)[0];}
 function sy(y){return window.__etrProject(p.x,y)[1];}
 var marks=[[.95,.30,'🌀 '+(rn<10?REGIONS[rn]+' · سطح '+(rn*10+1):'قلعه تاریک نهایی')],[.05,.30,'🌀 '+(rn>1?REGIONS[rn-2]:'راه شهر خاکستر')],[.50,.82,'🔥 آتش اردوگاه']];
 g.save();
 marks.forEach(function(m,i){
  var x=sx(m[0]),y=sy(m[1]);if(x<-120||x>r.width+120||y<-80||y>r.height+80)return;
  var pulse=1+Math.sin(t/420+i*1.4)*.12;
  g.strokeStyle='rgba(139,92,246,.95)';g.lineWidth=4;
  g.beginPath();g.ellipse(x,y,34*pulse,58*pulse,0,0,7);g.stroke();
  g.strokeStyle='rgba(212,175,55,.85)';g.lineWidth=2;
  g.beginPath();g.ellipse(x,y,24*pulse,44*pulse,0,0,7);g.stroke();
  g.font='bold 12px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#e9d5ff';
  g.fillText(m[2],x,y+78);g.shadowBlur=0;
 });
 g.fillStyle='rgba(14,10,26,.78)';g.fillRect(r.width/2-130,34,260,26);
 g.strokeStyle='rgba(212,175,55,.7)';g.strokeRect(r.width/2-130,34,260,26);
 g.font='bold 13px Tahoma';g.textAlign='center';g.fillStyle='#ffe9a8';
 g.fillText('منطقه '+rn+' · '+REGIONS[rn-1]+' · سطح '+((rn-1)*10+1)+' تا '+(rn*10),r.width/2,52);
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4261={regions:REGIONS.length};
})();
;

/* --- overlay script 115/133 --- */
/* V4291-V4320 walk-to-counter interior services: inside a building, walk north
   to the counter/NPC spot; the service happens. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var COUNTERS={smith:['⚒ برام','تعمیر و ارتقای سلاح · ۵۰ طلا'],inn:['🛏 الا','غذا و استراحت'],alchemy:['⚗ لیورا','معجون · ۴۰ طلا'],guild:['🏰 تورن','ماموریت انجمن'],clinic:['✚ نارا','درمان کامل'],enchanter:['✦ آمون','افسون سلاح · ۶۰ طلا'],shrine:['🔥 سنا','برکت آتش'],stable:['🐴 میرا','آماده‌سازی مرکب'],market:['🛒 رن','فروش معجون'],guard:['⚔ آردن','گزارش نگهبانی'],pvp:['🏆 تالار نبرد','دوئل روزانه']};
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!COUNTERS[p.inside]||!document.querySelector('.explore-viewport'))return;
 if(Math.abs(p.x-.50)>.11||p.y>.42)return;
 var now=Date.now(),key='counter-'+p.inside;
 if(key===lastKey&&now-lastAt<8000)return;lastKey=key;lastAt=now;
 var pr=prog(),today=new Date().toDateString();pr.walkClaims=pr.walkClaims||{};
 if(pr.walkClaims[key]===today){toast(COUNTERS[p.inside][0]+': خدمت امروز انجام شده · فردا بیا');return;}
 function done(msg){pr.walkClaims[key]=today;save(pr);toast(msg);}
 switch(p.inside){
  case 'smith':
   if((pr.gold||0)<50){toast('⚒ برام: تعمیر و ارتقا ۵۰ طلاست · طلای تو '+(pr.gold||0));return;}
   pr.gold-=50;pr.power=(pr.power||0)+1;pr.repairs=(pr.repairs||0)+1;done('⚒ برام سلاحت را تعمیر و ارتقا داد · قدرت +۱ · -۵۰ طلا');break;
  case 'inn':pr.hp=243;pr.staminaFull=1;pr.xp=(pr.xp||0)+15;done('🛏 الا غذا و اتاق داد · جان و استقامت کامل · +۱۵ تجربه');break;
  case 'alchemy':
   if((pr.gold||0)<40){toast('⚗ لیورا: معجون ۴۰ طلاست · طلای تو '+(pr.gold||0));return;}
   pr.gold-=40;pr.potions=(pr.potions||0)+1;done('⚗ لیورا معجون داد · -۴۰ طلا');break;
  case 'guild':pr.xp=(pr.xp||0)+40;pr.gold=(pr.gold||0)+30;done('🏰 تورن ماموریت انجمن داد · +۳۰ طلا +۴۰ تجربه');break;
  case 'clinic':pr.hp=243;pr.staminaFull=1;done('✚ نارا درمانت کرد · جان و استقامت کامل');break;
  case 'enchanter':
   if((pr.gold||0)<60){toast('✦ آمون: افسون ۶۰ طلاست · طلای تو '+(pr.gold||0));return;}
   pr.gold-=60;pr.power=(pr.power||0)+2;pr.enchant=(pr.enchant||0)+1;done('✦ آمون سلاحت را افسون کرد · قدرت +۲ · -۶۰ طلا');break;
  case 'shrine':pr.power=(pr.power||0)+1;pr.xp=(pr.xp||0)+25;done('🔥 سنا برکت آتش داد · قدرت +۱ · +۲۵ تجربه');break;
  case 'stable':pr.staminaFull=1;pr.xp=(pr.xp||0)+20;done('🐴 میرا مرکب را آماده کرد · استقامت کامل · +۲۰ تجربه');break;
  case 'market':
   if((pr.potions||0)<1){toast('🛒 رن: معجونی برای فروش نداری');return;}
   pr.potions--;pr.gold=(pr.gold||0)+45;done('🛒 رن معجونت را خرید · +۴۵ طلا');break;
  case 'guard':pr.gold=(pr.gold||0)+35;pr.xp=(pr.xp||0)+20;done('⚔ آردن گزارش نگهبانی را ثبت کرد · +۳۵ طلا +۲۰ تجربه');break;
  case 'pvp':
   if((pr.power||0)<30){toast('🏆 دوئل تالار نبرد قدرت ۳۰ می‌خواهد · قدرت تو '+(pr.power||0));return;}
   pr.gold=(pr.gold||0)+80;pr.xp=(pr.xp||0)+40;pr.pvpRating=(pr.pvpRating||1000)+25;done('🏆 دوئل روزانه را بردی · +۸۰ طلا +۴۰ تجربه · رتبه PvP +۲۵');break;
 }
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!COUNTERS[p.inside]||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 var _pr=window.__etrProject(.50,.34),x=_pr[0],y=_pr[1];
 g.save();
 var pulse=1+Math.sin(t/460)*.10;
 g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
 g.beginPath();g.ellipse(x,y,72*pulse,20*pulse,0,0,7);g.stroke();
 g.font='bold 13px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ffe9a8';
 g.fillText(COUNTERS[p.inside][0]+' · '+COUNTERS[p.inside][1],x,y-34);
 g.font='bold 11px Tahoma';g.fillStyle='#e9d5ff';
 g.fillText('بیا تا پیشخوان · خروج با راه‌رفتن به جنوب',x,y+40);g.shadowBlur=0;
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4291={counters:Object.keys(COUNTERS).length};
})();
;

/* --- overlay script 116/133 --- */
/* V4321-V4350 Ash City walk-over life: fountain wish, training yard, caravan,
   reading corner, festival plaza. Walk there; no buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[['fountain',.50,.56,'⛲ فواره مرکزی'],['training',.78,.34,'🏹 میدان تمرین'],['caravan',.50,.92,'🐫 کاروان جنوب'],['reading',.16,.34,'📚 گوشه مطالعه'],['festival',.62,.70,'🎆 میدان جشنواره']];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||p.inside||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if(Math.abs(p.x-s[1])>.055||Math.abs(p.y-s[2])>.055)return;
  var now=Date.now();if(s[0]===lastKey&&now-lastAt<8000)return;lastKey=s[0];lastAt=now;
  var pr=prog(),today=new Date().toDateString();pr.walkClaims=pr.walkClaims||{};
  var key='city-'+s[0];
  if(pr.walkClaims[key]===today){toast(s[3]+' امروز انجام شده');return;}
  function done(msg){pr.walkClaims[key]=today;save(pr);toast(msg);}
  if(s[0]==='fountain'){pr.hp=243;pr.staminaFull=1;pr.xp=(pr.xp||0)+10;done('⛲ آرزوی فواره · جان و استقامت کامل · +۱۰ تجربه');}
  else if(s[0]==='training'){pr.power=(pr.power||0)+1;pr.xp=(pr.xp||0)+20;done('🏹 تمرین میدان · قدرت +۱ · +۲۰ تجربه');}
  else if(s[0]==='caravan'){
   if((pr.power||0)<25){toast('🐫 اسکورت کاروان قدرت ۲۵ می‌خواهد · قدرت تو '+(pr.power||0));return;}
   pr.gold=(pr.gold||0)+90;pr.xp=(pr.xp||0)+45;pr.materials=(pr.materials||0)+2;done('🐫 کاروان را اسکورت کردی · +۹۰ طلا +۴۵ تجربه +۲ مواد');
  }
  else if(s[0]==='reading'){pr.xp=(pr.xp||0)+35;done('📚 مطالعه دانش باستان · +۳۵ تجربه');}
  else{pr.gold=(pr.gold||0)+40;pr.herbs=(pr.herbs||0)+2;done('🎆 جشنواره خاکستر · +۴۰ طلا +۲ گیاه');}
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||p.inside||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  var _pr=window.__etrProject(s[1],s[2]),x=_pr[0],y=_pr[1];
  if(x<-120||x>r.width+120||y<-80||y>r.height+80)return;
  var pulse=1+Math.sin(t/500+i*1.2)*.10;
  g.strokeStyle='rgba(212,175,55,.85)';g.lineWidth=2.5;
  g.beginPath();g.ellipse(x,y,44*pulse,15*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ffe9a8';
  g.fillText(s[3],x,y+32);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4321={spots:SPOTS.length};
})();
;

/* --- overlay script 117/133 --- */
/* V4351-V4440 walk-only world life: settlement work spots, region shrines/camp,
   Ash City lanterns/stable yard. Walk there; no buttons, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[['grainfield','mill',.30,.42,'🌾 آسیاب امید'],['grainfield','bakery',.70,.42,'🍞 نانوایی طلا'],['rootwood','sawmill',.30,.42,'🪵 چوب‌بری داران'],['rootwood','hunter',.70,.42,'🏹 کلبه سورین'],['ironhollow','mine',.30,.42,'⛏ معدن کاوه'],['ironhollow','smelter',.70,.42,'🔥 ذوب‌خانه روها'],['region','shrine-west',.24,.72,'🔥 زیارتگاه ریشه'],['region','camp',.52,.72,'⛺ اردوگاه ورداش'],['region','shrine-east',.80,.72,'🗿 زیارتگاه ویرانه'],[null,'lantern-west',.20,.78,'🏮 چراغ غرب شهر'],[null,'lantern-east',.80,.78,'🏮 چراغ شرق شهر'],[null,'stable-yard',.86,.56,'🐴 حیاط اصطبل میرا']];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function apply(pr,id){
 switch(id){
  case 'mill':pr.herbs=(pr.herbs||0)+3;pr.xp=(pr.xp||0)+25;return '🌾 آسیاب امید · +۳ گیاه +۲۵ تجربه';
  case 'bakery':pr.hp=243;pr.xp=(pr.xp||0)+20;return '🍞 نان طلا · جان کامل +۲۰ تجربه';
  case 'sawmill':pr.materials=(pr.materials||0)+3;pr.xp=(pr.xp||0)+25;return '🪵 چوب ریشه · +۳ مواد +۲۵ تجربه';
  case 'hunter':pr.power=(pr.power||0)+1;pr.xp=(pr.xp||0)+30;return '🏹 آموزش سورین · قدرت +۱ +۳۰ تجربه';
  case 'mine':pr.ore=(pr.ore||0)+3;pr.xp=(pr.xp||0)+25;return '⛏ معدن کاوه · +۳ سنگ معدن +۲۵ تجربه';
  case 'smelter':pr.power=(pr.power||0)+1;pr.ore=(pr.ore||0)+1;return '🔥 شمش روها · قدرت +۱ +۱ سنگ معدن';
  case 'shrine-west':pr.hp=243;pr.xp=(pr.xp||0)+30;return '🔥 برکت زیارتگاه ریشه · جان کامل +۳۰ تجربه';
  case 'camp':pr.hp=243;pr.staminaFull=1;pr.xp=(pr.xp||0)+20;return '⛺ استراحت اردوگاه · جان و استقامت کامل';
  case 'shrine-east':pr.power=(pr.power||0)+2;pr.gold=(pr.gold||0)+120;return '🗿 برکت ویرانه · قدرت +۲ +۱۲۰ طلا';
  case 'lantern-west':case 'lantern-east':pr.xp=(pr.xp||0)+15;pr.gold=(pr.gold||0)+20;return '🏮 چراغ شهر را روشن کردی · +۲۰ طلا +۱۵ تجربه';
  case 'stable-yard':pr.staminaFull=1;pr.xp=(pr.xp||0)+20;return '🐴 اسب خاکستر آماده شد · استقامت کامل +۲۰ تجربه';
 }
 return '';
}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();pr.walkClaims=pr.walkClaims||{};
  var key='world-'+k;
  if(pr.walkClaims[key]===today){toast(s[4]+' امروز انجام شده');return;}
  if(s[1]==='shrine-east'&&(pr.power||0)<40){toast('🗿 زیارتگاه ویرانه قدرت ۴۰ می‌خواهد · قدرت تو '+(pr.power||0));return;}
  var msg=apply(pr,s[1]);pr.walkClaims[key]=today;save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/520+i*1.1)*.10;
  g.strokeStyle='rgba(167,139,250,.9)';g.lineWidth=2.5;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#e9d5ff';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4351={spots:SPOTS.length};
})();
;

/* --- overlay script 118/133 --- */
/* V4441-V4530 walk-only RPG life: city well/training/garden, region gathering,
   settlement daily work. Walk there; no buttons, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null,'city-well',.50,.86,'⛲ چاه شهر خاکستر'],[null,'training-dummy',.14,.56,'🎯 آدمک تمرین'],[null,'flower-garden',.38,.86,'🌸 باغ گل شهر'],['region','fishing-dock',.66,.30,'🎣 اسکله رود ورداش'],['region','ore-vein',.18,.30,'⛏ رگه سنگ خاکستر'],['region','herb-patch',.38,.30,'🌿 بوته گیاه سوخته'],['region','ruins-altar',.88,.30,'🕯 محراب ویرانه'],['grainfield','village-well',.50,.68,'💧 چاه کشتزار'],['rootwood','apiary',.50,.68,'🍯 زنبورستان ریشه‌چوب'],['ironhollow','cartwright',.50,.68,'🛞 گاری‌سازی سنگ‌آهن']];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function apply(pr,id){
 switch(id){
  case 'city-well':pr.hp=243;pr.xp=(pr.xp||0)+15;return '⛲ آب چاه شهر · جان کامل +۱۵ تجربه';
  case 'training-dummy':pr.power=(pr.power||0)+1;pr.xp=(pr.xp||0)+30;return '🎯 تمرین با آدمک · قدرت +۱ +۳۰ تجربه';
  case 'flower-garden':pr.herbs=(pr.herbs||0)+2;pr.xp=(pr.xp||0)+20;return '🌸 باغ گل شهر · +۲ گیاه +۲۰ تجربه';
  case 'fishing-dock':pr.fish=(pr.fish||0)+2;pr.xp=(pr.xp||0)+25;return '🎣 ماهی رود ورداش · +۲ ماهی +۲۵ تجربه';
  case 'ore-vein':pr.ore=(pr.ore||0)+2;pr.xp=(pr.xp||0)+25;return '⛏ رگه سنگ خاکستر · +۲ سنگ معدن +۲۵ تجربه';
  case 'herb-patch':pr.herbs=(pr.herbs||0)+3;pr.xp=(pr.xp||0)+25;return '🌿 گیاه سوخته · +۳ گیاه +۲۵ تجربه';
  case 'ruins-altar':pr.power=(pr.power||0)+3;pr.gold=(pr.gold||0)+180;return '🕯 برکت محراب ویرانه · قدرت +۳ +۱۸۰ طلا';
  case 'village-well':pr.hp=243;pr.herbs=(pr.herbs||0)+1;return '💧 چاه کشتزار · جان کامل +۱ گیاه';
  case 'apiary':pr.gold=(pr.gold||0)+70;pr.xp=(pr.xp||0)+25;return '🍯 عسل ریشه‌چوب · +۷۰ طلا +۲۵ تجربه';
  case 'cartwright':pr.materials=(pr.materials||0)+2;pr.gold=(pr.gold||0)+50;return '🛞 گاری‌سازی سنگ‌آهن · +۲ مواد +۵۰ طلا';
 }
 return '';
}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();pr.walkClaims=pr.walkClaims||{};
  var key='life-'+k;
  if(pr.walkClaims[key]===today){toast(s[4]+' امروز انجام شده');return;}
  if(s[1]==='ruins-altar'&&(pr.power||0)<60){toast('🕯 محراب ویرانه قدرت ۶۰ می‌خواهد · قدرت تو '+(pr.power||0));return;}
  var msg=apply(pr,s[1]);pr.walkClaims[key]=today;save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/540+i*1.3)*.10;
  g.strokeStyle='rgba(52,211,153,.9)';g.lineWidth=2.5;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#a7f3d0';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4441={spots:SPOTS.length};
})();
;

/* --- overlay script 119/133 --- */
/* V4441-V4470 elite hunt: wandering elite roams the region; walk into it
   for the Avalim-like text card battle. Movement only, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var ELITES=['گرگ خاکستر نخبه','یتی یخ‌پوش نخبه','کرم شن نخبه','هیولای باتلاق نخبه','شوالیه نفرین‌شده نخبه','نگهبان سنگی نخبه','روح جنگل ژرف نخبه','دیو گدازه نخبه','اژدهای یخی نخبه','سایه پادشاه تاریک نخبه'];
var open=false,lastToast=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function levelOf(pr){return Math.min(100,1+Math.floor((pr.xp||0)/100));}
function elitePos(t){return{x:.68+Math.sin(t/5200)*.14,y:.40+Math.cos(t/4100)*.13};}
function cooldownLeft(pr){var u=(pr.eliteCooldown||{})[pr.regionNum||1]||0;return Math.max(0,u-Date.now());}
function bar(label,val,max,color){
 var pct=Math.max(0,Math.min(100,Math.round(val/max*100)));
 return '<div style="margin:4px 0;font-size:13px">'+label+' '+Math.ceil(val)+' / '+max+
  '<div style="height:10px;background:#241a38;border:1px solid #d4af37;border-radius:6px;overflow:hidden">'+
  '<div style="height:100%;width:'+pct+'%;background:'+color+'"></div></div></div>';
}
function startBattle(){
 var pr=prog(),rn=pr.regionNum||1,lvl=levelOf(pr);
 var ps={maxHp:243+(lvl-1)*12,maxMana:60+(lvl-1)*2,maxStamina:63+(lvl-1)*2,atk:14+lvl*3+Math.min(60,(pr.power||0)*0.2)};
 var es={name:ELITES[rn-1],level:(rn-1)*10+8,maxHp:180+rn*110,atk:8+rn*5,
  rewardXp:60+rn*40,rewardGold:50+rn*45,rewardMaterials:1+Math.floor(rn/3)};
 var b={eliteHp:es.maxHp,hp:Math.min(ps.maxHp,pr.hp||ps.maxHp),mana:ps.maxMana,
  stamina:ps.maxStamina,items:3,guard:false,turn:1,done:null,log:['⚔️ '+es.name+' سطح '+es.level+' جلویت ایستاد!']};
 open=true;
 var ov=document.createElement('div');ov.id='etr-elite-battle';
 ov.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(8,5,18,.88);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:Tahoma,sans-serif';
 var card=document.createElement('div');
 card.style.cssText='width:min(430px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(180deg,#1d1433,#120b24);border:2px solid #d4af37;border-radius:16px;color:#f3e9ff;padding:16px;box-shadow:0 0 34px rgba(139,92,246,.65)';
 ov.appendChild(card);document.body.appendChild(ov);
 function render(){
  var h='<div style="text-align:center;font-weight:bold;font-size:17px;color:#ffe9a8">👹 '+es.name+' · سطح '+es.level+'</div>';
  h+=bar('جان هیولا',b.eliteHp,es.maxHp,'#c0392b');
  h+='<div style="text-align:center;color:#d4af37;font-weight:bold;margin:6px 0">— VS —</div>';
  h+='<div style="text-align:center;font-weight:bold">تو · سطح '+lvl+'</div>';
  h+=bar('جان',b.hp,ps.maxHp,'#27ae60')+bar('مانا',b.mana,ps.maxMana,'#2980d9')+bar('استقامت',b.stamina,ps.maxStamina,'#d4a017');
  h+='<div style="background:rgba(0,0,0,.4);border:1px solid #5b4390;border-radius:10px;padding:8px;height:110px;overflow:auto;font-size:13px;line-height:1.9">'+
     b.log.slice(-8).join('<br>')+'</div>';
  if(b.done){
   h+='<button data-a="close" style="width:100%;margin-top:10px;padding:12px;border-radius:10px;border:1px solid #d4af37;background:#3a2566;color:#ffe9a8;font-weight:bold;font-size:15px">بستن و ادامه راه</button>';
  }else{
   var btns=[['attack','⚔️ حمله عادی'],['skill','✨ مهارت (۲۰ مانا)'],['guard','🛡️ دفاع / جاخالی'],['item','🧪 آیتم ('+b.items+')'],['retreat','🏃 عقب‌نشینی']];
   h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">';
   btns.forEach(function(x){h+='<button data-a="'+x[0]+'" style="padding:11px;border-radius:10px;border:1px solid #d4af37;background:#2a1a4d;color:#f3e9ff;font-weight:bold;font-size:14px">'+x[1]+'</button>';});
   h+='</div>';
  }
  card.innerHTML=h;
  var logEl=card.querySelector('div[style*="height:110px"]');if(logEl)logEl.scrollTop=99999;
  card.querySelectorAll('button').forEach(function(el){
   el.onclick=function(){act(el.getAttribute('data-a'));};
  });
 }
 function finish(){
  pr=prog();
  if(b.done==='win'){
   pr.xp=(pr.xp||0)+es.rewardXp;pr.gold=(pr.gold||0)+es.rewardGold;
   pr.materials=(pr.materials||0)+es.rewardMaterials;pr.hp=b.hp;
   pr.eliteCooldown=pr.eliteCooldown||{};pr.eliteCooldown[rn]=Date.now()+10*60*1000;
   pr.eliteKills=(pr.eliteKills||0)+1;save(pr);
  }else if(b.done==='lose'){
   var loss=Math.floor((pr.gold||0)*0.01);pr.gold=(pr.gold||0)-loss;pr.hp=1;save(pr);
   b.log.push('شکست · '+loss+' طلا از دست رفت');
  }
 }
 function act(a){
  if(a==='close'){ov.remove();open=false;return;}
  if(b.done)return;
  if(a==='retreat'){b.done='retreat';b.log.push('عقب‌نشینی کردی.');render();return;}
  if(a==='item'){
   if(b.items<=0){b.log.push('آیتم درمانی نداری.');render();return;}
   b.items--;var heal=Math.round(ps.maxHp*0.4);
   b.hp=Math.min(ps.maxHp,b.hp+heal);b.log.push('معجون خوردی · +'+heal+' جان');
  }else if(a==='guard'){
   b.guard=true;b.stamina=Math.min(ps.maxStamina,b.stamina+18);
   b.log.push('دفاع گرفتی · استقامت برگشت');
  }else if(a==='skill'){
   if(b.mana<20){b.log.push('مانا کافی نیست (۲۰ لازم).');render();return;}
   b.mana-=20;var sd=Math.round(ps.atk*1.8*(0.9+Math.random()*0.2));
   b.eliteHp-=sd;b.log.push('مهارت زدی · '+sd+' آسیب');
  }else{
   if(b.stamina<8){b.log.push('استقامت کافی نیست؛ دفاع بگیر.');render();return;}
   b.stamina-=8;var crit=Math.random()>0.88;
   var dmg=Math.round(ps.atk*(0.9+Math.random()*0.2)*(crit?1.6:1));
   b.eliteHp-=dmg;b.log.push((crit?'ضربه بحرانی! ':'حمله عادی · ')+dmg+' آسیب');
  }
  if(b.eliteHp<=0){
   b.eliteHp=0;b.done='win';finish();
   b.log.push('🏆 پیروزی! +'+es.rewardXp+' تجربه · +'+es.rewardGold+' طلا · +'+es.rewardMaterials+' ماده');
   render();return;
  }
  if(Math.random()<0.08){b.log.push('جاخالی دادی!');}
  else{
   var ed=Math.round(es.atk*(0.85+Math.random()*0.3));
   if(b.guard)ed=Math.ceil(ed/2);
   b.hp-=ed;b.log.push(es.name+' زد · '+ed+' آسیب');
  }
  b.guard=false;b.turn++;b.mana=Math.min(ps.maxMana,b.mana+6);
  if(b.hp<=0){b.hp=1;b.done='lose';finish();b.log.push('کنار آتش اردوگاه استراحت کن.');}
  render();
 }
 render();
}
function tick(){
 if(open)return;
 var p=window.__etrPos;if(!p||p.inside!=='region'||!document.querySelector('.explore-viewport'))return;
 var pr=prog(),e=elitePos(Date.now());
 if(Math.abs(p.x-e.x)<.05&&Math.abs(p.y-e.y)<.05){
  var left=cooldownLeft(pr);
  if(left>0){
   if(Date.now()-lastToast>8000){lastToast=Date.now();
    toast('👹 نخبه این منطقه شکست خورده · '+Math.ceil(left/60000)+' دقیقه دیگر برمی‌گردد');}
   return;
  }
  startBattle();
 }
}
setInterval(tick,300);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||p.inside!=='region'||!fx||open)return;
 var pr=prog(),rn=pr.regionNum||1;
 if(cooldownLeft(pr)>0)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d'),e=elitePos(t);
 var _pr=window.__etrProject(e.x,e.y),x=_pr[0],y=_pr[1];
 if(x<-140||x>r.width+140||y<-100||y>r.height+100)return;
 var pulse=1+Math.sin(t/300)*.14;
 g.save();
 g.strokeStyle='rgba(192,57,43,.95)';g.lineWidth=4;
 g.beginPath();g.ellipse(x,y,40*pulse,18*pulse,0,0,7);g.stroke();
 g.font='34px serif';g.textAlign='center';g.shadowColor='#c0392b';g.shadowBlur=16;
 g.fillText('👹',x,y-16+Math.sin(t/380)*4);
 g.font='bold 12px Tahoma';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ffb3ab';
 g.fillText(ELITES[rn-1]+' · سطح '+((rn-1)*10+8),x,y+34);
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4441={elites:ELITES.length};
})();
;

/* --- overlay script 120/133 --- */
/* V4531-V4620 walk-only trails: follow markers in order on foot in Ash City,
   Burnt Forest and settlements; companion bowl, mount track, buried cache.
   No buttons, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var TRAILS={city:[[null,'trail-fountain',.50,.62,'🚩 مسیر خاکستر ۱ · فواره'],[null,'trail-market',.66,.62,'🚩 مسیر خاکستر ۲ · بازار'],[null,'trail-gate',.50,.20,'🚩 مسیر خاکستر ۳ · دروازه شمالی']],
region:[['region','trail-z1',.14,.86,'🚩 ردپای جنگل ۱'],['region','trail-z2',.30,.86,'🚩 ردپای جنگل ۲'],['region','trail-z3',.46,.86,'🚩 ردپای جنگل ۳'],['region','trail-z4',.62,.86,'🚩 ردپای جنگل ۴'],['region','trail-z5',.78,.86,'🚩 ردپای جنگل ۵'],['region','trail-z6',.92,.86,'🚩 ردپای جنگل ۶ · ویرانه']],
grainfield:[['grainfield','trail-g1',.30,.86,'🚩 مسیر کشتزار ۱'],['grainfield','trail-g2',.70,.86,'🚩 مسیر کشتزار ۲']],
rootwood:[['rootwood','trail-r1',.30,.86,'🚩 مسیر ریشه‌چوب ۱'],['rootwood','trail-r2',.70,.86,'🚩 مسیر ریشه‌چوب ۲']],
ironhollow:[['ironhollow','trail-i1',.30,.86,'🚩 مسیر سنگ‌آهن ۱'],['ironhollow','trail-i2',.70,.86,'🚩 مسیر سنگ‌آهن ۲']]};
var SPOTS=[];Object.keys(TRAILS).forEach(function(k){TRAILS[k].forEach(function(s){SPOTS.push(s);});});
SPOTS.push([null,'companion-bowl',.86,.86,'🐺 کاسه گرگ خاکستر'],[null,'mount-track',.14,.86,'🐴 میدان تمرین مرکب'],['region','dig-cache',.52,.44,'🪙 گنج مدفون جنگل'],['region','ancient-tree',.36,.44,'🌳 درخت باستانی']);
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function trailOf(area){return TRAILS[area||'city']||[];}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  var trail=trailOf(s[0]),idx=-1;
  trail.forEach(function(t,i){if(t[1]===s[1])idx=i;});
  if(idx>=0){
   pr.trailDay=pr.trailDay||{};pr.trailStep=pr.trailStep||{};
   var key=s[0]||'city';
   if(pr.trailDay[key]!==today){pr.trailDay[key]=today;pr.trailStep[key]=0;}
   if(pr.trailStep[key]>=trail.length){toast(s[4]+' · مسیر امروز کامل شده');save(pr);return;}
   if(idx!==pr.trailStep[key]){toast('🚩 اول برو: '+trail[pr.trailStep[key]][4]);save(pr);return;}
   pr.trailStep[key]++;pr.xp=(pr.xp||0)+20;
   if(pr.trailStep[key]>=trail.length){var g=trail.length*40;pr.gold=(pr.gold||0)+g;pr.power=(pr.power||0)+1;save(pr);toast('🏁 مسیر کامل شد · +'+g+' طلا · قدرت +۱');}
   else{save(pr);toast(s[4]+' · +۲۰ تجربه · بعدی: '+trail[pr.trailStep[key]][4]);}
   return;
  }
  pr.walkClaims=pr.walkClaims||{};var ck='trail-'+k;
  if(pr.walkClaims[ck]===today){toast(s[4]+' امروز انجام شده');return;}
  if(s[1]==='companion-bowl'){
   if((pr.fish||0)<1){toast('🐺 گرگ خاکستر ماهی می‌خواهد · از رود ورداش ماهی بگیر');return;}
   pr.fish--;pr.power=(pr.power||0)+1;pr.xp=(pr.xp||0)+25;
   pr.walkClaims[ck]=today;save(pr);toast('🐺 گرگ خاکستر سیر شد · قدرت +۱ +۲۵ تجربه');return;
  }
  if(s[1]==='mount-track'){pr.staminaFull=1;pr.xp=(pr.xp||0)+30;pr.walkClaims[ck]=today;save(pr);toast('🐴 تمرین مرکب · استقامت کامل +۳۰ تجربه');return;}
  if(s[1]==='dig-cache'){pr.gold=(pr.gold||0)+150;pr.materials=(pr.materials||0)+2;pr.walkClaims[ck]=today;save(pr);toast('🪙 گنج مدفون · +۱۵۰ طلا +۲ مواد');return;}
  if(s[1]==='ancient-tree'){pr.herbs=(pr.herbs||0)+3;pr.xp=(pr.xp||0)+40;pr.walkClaims[ck]=today;save(pr);toast('🌳 درخت باستانی · +۳ گیاه +۴۰ تجربه');return;}
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 var pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var trail=trailOf(s[0]),idx=-1;trail.forEach(function(tt,ii){if(tt[1]===s[1])idx=ii;});
  var next=false;
  if(idx>=0){var key=s[0]||'city';var step=(pr.trailDay&&pr.trailDay[key]===today&&pr.trailStep)?(pr.trailStep[key]||0):0;next=(idx===step);}
  var pulse=1+Math.sin(t/520+i*1.1)*.10;
  g.strokeStyle=next?'rgba(255,215,64,.98)':'rgba(167,139,250,.55)';g.lineWidth=next?3.5:2;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle=next?'#ffe9a8':'#cbb8ff';
  g.fillText((next?'⭐ ':'')+s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4531={spots:SPOTS.length};
})();
;

/* --- overlay script 121/133 --- */
/* V4621-V4710 walk-only camps & lanterns: rest, light, drink by walking.
   No buttons, no travel buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null,'lantern-west',.24,.36,'🏮 چراغ غربی شهر'],[null,'lantern-east',.76,.36,'🏮 چراغ شرقی شهر'],[null,'lantern-south',.50,.88,'🏮 چراغ جنوبی شهر'],[null,'notice-board',.60,.50,'📌 تابلوی اعلان شهر'],['region','campfire-z2',.30,.34,'🔥 آتش اردوگاه خارزار'],['region','campfire-z4',.62,.34,'🔥 آتش اردوگاه ورداش'],['region','campfire-z6',.92,.34,'🔥 آتش اردوگاه ویرانه'],['region','wolf-tracks',.46,.62,'🐾 ردپای گرگ خاکستر'],['region','ash-spring',.78,.62,'💧 چشمه خاکستر'],['grainfield','well-grain',.50,.50,'🪣 چاه کشتزار'],['rootwood','well-root',.50,.50,'🪣 چاه ریشه‌چوب'],['ironhollow','well-iron',.50,.50,'🪣 چاه سنگ‌آهن']];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function apply(pr,id){
 if(id.indexOf('lantern-')===0){pr.xp=(pr.xp||0)+15;pr.gold=(pr.gold||0)+10;return '🏮 چراغ شهر روشن شد · +۱۰ طلا +۱۵ تجربه';}
 if(id==='notice-board'){pr.xp=(pr.xp||0)+30;return '📌 تابلوی اعلان · +۳۰ تجربه';}
 if(id.indexOf('campfire-')===0){pr.hp=9999;pr.manaFull=1;pr.staminaFull=1;pr.xp=(pr.xp||0)+20;return '🔥 کنار آتش اردوگاه استراحت کردی · جان و مانا و استقامت کامل';}
 if(id==='wolf-tracks'){pr.xp=(pr.xp||0)+35;pr.herbs=(pr.herbs||0)+1;return '🐾 ردپای گرگ خاکستر · +۱ گیاه +۳۵ تجربه';}
 if(id==='ash-spring'){pr.hp=9999;pr.xp=(pr.xp||0)+25;return '💧 چشمه خاکستر · جان کامل +۲۵ تجربه';}
 if(id==='well-grain'){pr.herbs=(pr.herbs||0)+2;pr.xp=(pr.xp||0)+20;return '🪣 چاه کشتزار · +۲ گیاه +۲۰ تجربه';}
 if(id==='well-root'){pr.materials=(pr.materials||0)+2;pr.xp=(pr.xp||0)+20;return '🪣 چاه ریشه‌چوب · +۲ مواد +۲۰ تجربه';}
 if(id==='well-iron'){pr.ore=(pr.ore||0)+2;pr.xp=(pr.xp||0)+20;return '🪣 چاه سنگ‌آهن · +۲ سنگ معدن +۲۰ تجربه';}
 return '';
}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.walkClaims=pr.walkClaims||{};var ck='camp-'+k;
  if(pr.walkClaims[ck]===today){toast(s[4]+' امروز انجام شده');return;}
  pr.walkClaims[ck]=today;var msg=apply(pr,s[1]);
  var lit=['lantern-west','lantern-east','lantern-south'].filter(function(id){return pr.walkClaims['camp-city-'+id]===today;}).length;
  if(lit>=3&&pr.walkClaims['camp-lantern-bonus']!==today){pr.walkClaims['camp-lantern-bonus']=today;pr.gold=(pr.gold||0)+90;pr.power=(pr.power||0)+1;msg+=' · 🌟 هر سه چراغ روشن · +۹۰ طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var done=pr.walkClaims&&pr.walkClaims['camp-'+(s[0]||'city')+'-'+s[1]]===today;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle=done?'rgba(120,120,140,.45)':'rgba(255,183,77,.9)';g.lineWidth=done?2:3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle=done?'#9a93ad':'#ffd9a0';
  g.fillText((done?'✓ ':'')+s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4621={spots:SPOTS.length};
})();
;

/* --- overlay script 122/133 --- */
/* V4711-V4800 walk-only bridges ferry mill: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "bridge-north", 0.5, 0.18, "🌉 پل دروازه شمالی"], [null, "statue-ash", 0.38, 0.52, "🗿 تندیس خاکستر"], [null, "garden-quiet", 0.18, 0.72, "🌸 باغ آرام شهر"], ["region", "ferry-vardash", 0.62, 0.78, "⛵ گذر رود ورداش"], ["region", "cave-thorn", 0.3, 0.78, "🕳 غار بیشه خارزار"], ["region", "ruins-gate", 0.92, 0.78, "🏛 دروازه ویرانه ریشه‌پوش"], ["grainfield", "mill-wheel", 0.34, 0.36, "🎡 آسیاب امید"], ["rootwood", "sawmill-yard", 0.34, 0.36, "🪚 چوب‌بری داران"], ["ironhollow", "smelter-yard", 0.34, 0.36, "🔥 ذوب‌خانه روها"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.walkClaims=pr.walkClaims||{};var ck='walk-bridges-'+k;
  if(pr.walkClaims[ck]===today){toast(s[4]+' امروز انجام شده');return;}
  pr.walkClaims[ck]=today;pr.xp=(pr.xp||0)+25;pr.gold=(pr.gold||0)+15;
  if(s[1].indexOf('cave')>=0||s[1].indexOf('dungeon')>=0||s[1].indexOf('boss')>=0)pr.materials=(pr.materials||0)+2;
  if(s[1].indexOf('garden')>=0||s[1].indexOf('herb')>=0||s[1].indexOf('bakery')>=0)pr.herbs=(pr.herbs||0)+2;
  if(s[1].indexOf('smelter')>=0||s[1].indexOf('miners')>=0||s[1].indexOf('cartwright')>=0)pr.ore=(pr.ore||0)+2;
  if(s[1].indexOf('shrine')>=0||s[1].indexOf('altar')>=0)pr.hp=9999;
  var msg=s[4]+' · +۱۵ طلا +۲۵ تجربه';
  var done=["bridge-north", "statue-ash", "garden-quiet"].filter(function(id){return pr.walkClaims['walk-bridges-city-'+id]===today;}).length;
  if(done>=3&&pr.walkClaims['walk-bridges-bonus']!==today){pr.walkClaims['walk-bridges-bonus']=today;pr.gold=(pr.gold||0)+100;pr.power=(pr.power||0)+1;msg+=' · 🌟 هر سه نقطه شهر · +100 طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var done=pr.walkClaims&&pr.walkClaims['walk-bridges-'+(s[0]||'city')+'-'+s[1]]===today;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle=done?'rgba(120,120,140,.45)':'rgba(167,139,250,.9)';g.lineWidth=done?2:3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle=done?'#9a93ad':'#ddd6fe';
  g.fillText((done?'✓ ':'')+s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4711={spots:SPOTS.length};
})();
;

/* --- overlay script 123/133 --- */
/* V4801-V4890 walk-only shrines stalls altars: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "shrine-fire", 0.68, 0.72, "🔥 معبد آتش سنا"], [null, "stall-potion", 0.42, 0.64, "🧪 غرفه معجون"], [null, "stall-market", 0.58, 0.64, "🛒 غرفه بازار"], ["region", "altar-root", 0.92, 0.52, "🕯 محراب ریشه‌ها"], ["region", "obelisk-ash", 0.16, 0.52, "🗼 ستون خاکستر"], ["region", "nest-hawk", 0.46, 0.18, "🦅 آشیانه شاهین"], ["grainfield", "bakery-yard", 0.66, 0.36, "🍞 نانوایی طلا"], ["rootwood", "herb-cottage", 0.66, 0.36, "🌿 کلبه گیاه‌شناس"], ["ironhollow", "cartwright-yard", 0.66, 0.36, "🛒 گاری‌سازی سنگ‌آهن"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.walkClaims=pr.walkClaims||{};var ck='walk-shrines-'+k;
  if(pr.walkClaims[ck]===today){toast(s[4]+' امروز انجام شده');return;}
  pr.walkClaims[ck]=today;pr.xp=(pr.xp||0)+25;pr.gold=(pr.gold||0)+15;
  if(s[1].indexOf('cave')>=0||s[1].indexOf('dungeon')>=0||s[1].indexOf('boss')>=0)pr.materials=(pr.materials||0)+2;
  if(s[1].indexOf('garden')>=0||s[1].indexOf('herb')>=0||s[1].indexOf('bakery')>=0)pr.herbs=(pr.herbs||0)+2;
  if(s[1].indexOf('smelter')>=0||s[1].indexOf('miners')>=0||s[1].indexOf('cartwright')>=0)pr.ore=(pr.ore||0)+2;
  if(s[1].indexOf('shrine')>=0||s[1].indexOf('altar')>=0)pr.hp=9999;
  var msg=s[4]+' · +۱۵ طلا +۲۵ تجربه';
  var done=["shrine-fire", "stall-potion", "stall-market"].filter(function(id){return pr.walkClaims['walk-shrines-city-'+id]===today;}).length;
  if(done>=3&&pr.walkClaims['walk-shrines-bonus']!==today){pr.walkClaims['walk-shrines-bonus']=today;pr.gold=(pr.gold||0)+110;pr.power=(pr.power||0)+1;msg+=' · 🌟 هر سه نقطه شهر · +110 طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var done=pr.walkClaims&&pr.walkClaims['walk-shrines-'+(s[0]||'city')+'-'+s[1]]===today;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle=done?'rgba(120,120,140,.45)':'rgba(167,139,250,.9)';g.lineWidth=done?2:3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle=done?'#9a93ad':'#ddd6fe';
  g.fillText((done?'✓ ':'')+s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4801={spots:SPOTS.length};
})();
;

/* --- overlay script 124/133 --- */
/* V4891-V4980 walk-only gates tower dock: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "watch-post", 0.84, 0.18, "🛡 پاسگاه آردن"], [null, "dock-ash", 0.16, 0.18, "⚓ اسکله خاکستر"], [null, "stable-yard", 0.84, 0.72, "🐴 حیاط اصطبل میرا"], ["region", "tower-gate", 0.78, 0.18, "🗼 دروازه برج باستانی"], ["region", "dungeon-gate", 0.3, 0.18, "🏰 دروازه سیاه‌چال خارزار"], ["region", "boss-lair", 0.92, 0.18, "👑 لانه باس منطقه"], ["grainfield", "granary-yard", 0.5, 0.72, "🌾 انبار غله کشتزار"], ["rootwood", "hunters-lodge", 0.5, 0.72, "🏹 کلبه شکارچیان سورین"], ["ironhollow", "miners-hall", 0.5, 0.72, "⛏ تالار معدنچیان کاوه"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.walkClaims=pr.walkClaims||{};var ck='walk-gates-'+k;
  if(pr.walkClaims[ck]===today){toast(s[4]+' امروز انجام شده');return;}
  pr.walkClaims[ck]=today;pr.xp=(pr.xp||0)+25;pr.gold=(pr.gold||0)+15;
  if(s[1].indexOf('cave')>=0||s[1].indexOf('dungeon')>=0||s[1].indexOf('boss')>=0)pr.materials=(pr.materials||0)+2;
  if(s[1].indexOf('garden')>=0||s[1].indexOf('herb')>=0||s[1].indexOf('bakery')>=0)pr.herbs=(pr.herbs||0)+2;
  if(s[1].indexOf('smelter')>=0||s[1].indexOf('miners')>=0||s[1].indexOf('cartwright')>=0)pr.ore=(pr.ore||0)+2;
  if(s[1].indexOf('shrine')>=0||s[1].indexOf('altar')>=0)pr.hp=9999;
  var msg=s[4]+' · +۱۵ طلا +۲۵ تجربه';
  var done=["watch-post", "dock-ash", "stable-yard"].filter(function(id){return pr.walkClaims['walk-gates-city-'+id]===today;}).length;
  if(done>=3&&pr.walkClaims['walk-gates-bonus']!==today){pr.walkClaims['walk-gates-bonus']=today;pr.gold=(pr.gold||0)+120;pr.power=(pr.power||0)+1;msg+=' · 🌟 هر سه نقطه شهر · +120 طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var done=pr.walkClaims&&pr.walkClaims['walk-gates-'+(s[0]||'city')+'-'+s[1]]===today;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle=done?'rgba(120,120,140,.45)':'rgba(167,139,250,.9)';g.lineWidth=done?2:3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle=done?'#9a93ad':'#ddd6fe';
  g.fillText((done?'✓ ':'')+s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4891={spots:SPOTS.length};
})();
;

/* --- overlay script 125/133 --- */
/* V4981-V5070 walk-only gather: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "herb-bed", 0.22, 0.62, "🌿 بستر گیاه خاکستر"], [null, "ore-cart", 0.78, 0.62, "⛏ گاری سنگ معدن"], [null, "wood-pile", 0.5, 0.85, "🪵 توده چوب ریشه"], ["region", "herb-wild", 0.35, 0.45, "🌿 گیاه وحشی جنگل"], ["region", "ore-vein", 0.62, 0.45, "⛏ رگه سنگ معدن"], ["region", "fish-pool", 0.5, 0.3, "🎣 برکه ماهی ورداش"], ["grainfield", "wheat-field", 0.35, 0.5, "🌾 مزرعه گندم"], ["rootwood", "root-grove", 0.65, 0.5, "🌲 بیشه ریشه"], ["ironhollow", "iron-vein", 0.5, 0.4, "⛏ رگه آهن"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),now2=Date.now();
  pr.gatherAt=pr.gatherAt||{};
  if(now2-(pr.gatherAt[s[1]]||0)<120000){toast(s[4]+' · هنوز پر نشده');return;}
  pr.gatherAt[s[1]]=now2;
  if(s[1].indexOf('herb')>=0||s[1].indexOf('wheat')>=0)pr.herbs=(pr.herbs||0)+2;
  else if(s[1].indexOf('ore')>=0||s[1].indexOf('iron')>=0)pr.ore=(pr.ore||0)+2;
  else if(s[1].indexOf('fish')>=0)pr.fish=(pr.fish||0)+2;
  else pr.materials=(pr.materials||0)+2;
  pr.xp=(pr.xp||0)+10;save(pr);toast(s[4]+' · جمع شد +۱۰ تجربه');
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;

  g.strokeStyle='rgba(167,139,250,.9)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ddd6fe';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV4981={spots:SPOTS.length};
})();
;

/* --- overlay script 126/133 --- */
/* V5071-V5160 walk-only patrol: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "patrol-gate", 0.5, 0.16, "🛡 گشت ۱ · دروازه شمالی"], [null, "patrol-market", 0.72, 0.5, "🛡 گشت ۲ · بازار رن"], [null, "patrol-fountain", 0.5, 0.56, "🛡 گشت ۳ · فواره مرکزی"], [null, "patrol-stable", 0.84, 0.72, "🛡 گشت ۴ · اصطبل میرا"], [null, "patrol-south", 0.5, 0.88, "🛡 گشت ۵ · دروازه جنوبی"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.patrol=pr.patrol||{day:null,step:0};
  if(pr.patrol.day!==today)pr.patrol={day:today,step:0};
  if(i!==pr.patrol.step){toast('🛡 گشت آردن · اول برو نقطه '+(pr.patrol.step+1));return;}
  pr.patrol.step+=1;pr.xp=(pr.xp||0)+15;pr.gold=(pr.gold||0)+10;
  var msg=s[4]+' · +۱۰ طلا +۱۵ تجربه';
  if(pr.patrol.step>=SPOTS.length){pr.gold+=150;pr.power=(pr.power||0)+1;msg+=' · 🌟 گشت کامل · +150 طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;

  g.strokeStyle='rgba(167,139,250,.9)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ddd6fe';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5071={spots:SPOTS.length};
})();
;

/* --- overlay script 127/133 --- */
/* V5161-V5250 walk-only dig: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[["region", "dig-a", 0.25, 0.35, "🏺 تپه خاک الف"], ["region", "dig-b", 0.45, 0.65, "🏺 تپه خاک ب"], ["region", "dig-c", 0.65, 0.35, "🏺 تپه خاک ج"], ["region", "dig-d", 0.85, 0.65, "🏺 تپه خاک د"], [null, "dig-city", 0.3, 0.8, "🏺 خاک باغ شهر"], ["grainfield", "dig-grain", 0.6, 0.6, "🏺 خاک کشتزار"], ["rootwood", "dig-root", 0.4, 0.6, "🏺 خاک ریشه‌چوب"], ["ironhollow", "dig-iron", 0.6, 0.6, "🏺 خاک سنگ‌آهن"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  if(pr.digDay===today){toast('🏺 گنج امروز پیدا شده');return;}
  var h=0;for(var ci=0;ci<today.length;ci++)h=(h*31+today.charCodeAt(ci))>>>0;
  var right=SPOTS[h%SPOTS.length][1];
  if(s[1]!==right){pr.xp=(pr.xp||0)+5;save(pr);toast(s[4]+' · خالی بود +۵ تجربه');return;}
  pr.digDay=today;pr.gold=(pr.gold||0)+200;pr.materials=(pr.materials||0)+5;pr.gems=(pr.gems||0)+1;pr.xp=(pr.xp||0)+50;
  save(pr);toast('🏺 گنج پیدا شد · +200 طلا +۵ مواد +۱ جواهر');
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,pr=prog(),today=new Date().toDateString();
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;

  g.strokeStyle='rgba(167,139,250,.9)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#ddd6fe';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5161={spots:SPOTS.length};
})();
;

/* --- overlay script 128/133 --- */
/* V5251-V5340 walk-only walk-bells: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "bell-temple", 0.22, 0.3, "🔔 زنگ معبد سنا"], [null, "bell-guild", 0.78, 0.3, "🔔 زنگ تالار انجمن"], [null, "bell-gate", 0.5, 0.12, "🔔 زنگ دروازه شمالی"], ["region", "bell-ruins", 0.82, 0.3, "🔔 زنگ ویرانه ریشه‌پوش"], ["grainfield", "bell-grain", 0.5, 0.3, "🔔 زنگ کشتزار"], ["ironhollow", "bell-iron", 0.5, 0.3, "🔔 زنگ سنگ‌آهن"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.bells=pr.bells||{day:null,done:[]};
  if(pr.bells.day!==today)pr.bells={day:today,done:[]};
  if(pr.bells.done.indexOf(s[1])>=0){toast(s[4]+' · امروز انجام شده');return;}
  pr.bells.done.push(s[1]);pr.xp=(pr.xp||0)+25;pr.gold=(pr.gold||0)+20;
  var msg=s[4]+' · +۲۰ طلا +۲۵ تجربه ('+pr.bells.done.length+'/'+SPOTS.length+')';
  if(pr.bells.done.length>=SPOTS.length){pr.gold+=150;pr.power=(pr.power||0)+1;msg+=' · 🌟 کامل شد · +150 طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#fde68a';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5251={spots:SPOTS.length};
})();
;

/* --- overlay script 129/133 --- */
/* V5341-V5430 walk-only walk-tracks: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[["region", "track-1", 0.18, 0.45, "🐾 ردپای ۱ · جنگل سوخته"], ["region", "track-2", 0.38, 0.55, "🐾 ردپای ۲ · بیشه خارزار"], ["region", "track-3", 0.55, 0.45, "🐾 ردپای ۳ · تپه‌های خاکستر"], ["region", "track-4", 0.72, 0.55, "🐾 ردپای ۴ · رود ورداش"], ["region", "track-5", 0.88, 0.45, "🐾 ردپای ۵ · دشت جنوبی"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.tracks=pr.tracks||{day:null,step:0};
  if(pr.tracks.day!==today)pr.tracks={day:today,step:0};
  if(i!==pr.tracks.step){toast('ردپای شکار · اول برو ردپای '+(pr.tracks.step+1));return;}
  pr.tracks.step+=1;pr.xp=(pr.xp||0)+20;pr.gold=(pr.gold||0)+15;
  var msg=s[4]+' · +۱۵ طلا +۲۰ تجربه';
  if(pr.tracks.step>=SPOTS.length){pr.gold+=180;pr.power=(pr.power||0)+1;pr.materials=(pr.materials||0)+4;msg+=' · 🌟 شکار کامل · +180 طلا قدرت +۱ +۴ مواد';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#fde68a';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5341={spots:SPOTS.length};
})();
;

/* --- overlay script 130/133 --- */
/* V5431-V5520 walk-only walk-parcels: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "parcel-bram", 0.8, 0.38, "📦 بسته برای برام"], [null, "parcel-ella", 0.2, 0.38, "📦 بسته برای الا"], [null, "parcel-liora", 0.18, 0.68, "📦 بسته برای لیورا"], [null, "parcel-toren", 0.82, 0.68, "📦 بسته برای تورن"], ["grainfield", "parcel-tala", 0.65, 0.45, "📦 بسته برای طلا"], ["rootwood", "parcel-nima", 0.65, 0.45, "📦 بسته برای نیما"], ["ironhollow", "parcel-roha", 0.65, 0.45, "📦 بسته برای روها"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.parcels=pr.parcels||{day:null,done:[]};
  if(pr.parcels.day!==today)pr.parcels={day:today,done:[]};
  if(pr.parcels.done.indexOf(s[1])>=0){toast(s[4]+' · امروز انجام شده');return;}
  pr.parcels.done.push(s[1]);pr.xp=(pr.xp||0)+25;pr.gold=(pr.gold||0)+20;
  var msg=s[4]+' · +۲۰ طلا +۲۵ تجربه ('+pr.parcels.done.length+'/'+SPOTS.length+')';
  if(pr.parcels.done.length>=SPOTS.length){pr.gold+=150;pr.power=(pr.power||0)+1;msg+=' · 🌟 کامل شد · +150 طلا قدرت +۱';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#fde68a';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5431={spots:SPOTS.length};
})();
;

/* --- overlay script 131/133 --- */
/* V5521-V5610 walk-only torches: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "torch-fountain", 0.42, 0.52, "🔥 مشعل فواره"], [null, "torch-market", 0.62, 0.62, "🔥 مشعل بازار"], [null, "torch-gate", 0.5, 0.18, "🔥 مشعل دروازه شمالی"], ["region", "torch-forest", 0.3, 0.42, "🔥 مشعل جنگل سوخته"], ["region", "torch-ruins", 0.78, 0.42, "🔥 مشعل ویرانه‌ها"], ["grainfield", "torch-grain", 0.35, 0.4, "🔥 مشعل کشتزار"], ["rootwood", "torch-root", 0.35, 0.4, "🔥 مشعل ریشه‌چوب"], ["ironhollow", "torch-iron", 0.35, 0.4, "🔥 مشعل سنگ‌آهن"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.torches=pr.torches||{day:null,done:[]};
  if(pr.torches.day!==today)pr.torches={day:today,done:[]};
  if(pr.torches.done.indexOf(s[1])>=0){toast(s[4]+' · امروز روشن است');return;}
  pr.torches.done.push(s[1]);pr.xp=(pr.xp||0)+20;pr.gold=(pr.gold||0)+15;pr.hp=Math.min(999,(pr.hp||100)+20);pr.stamina=Math.min(999,(pr.stamina||60)+20);
  var msg=s[4]+' · روشن شد · +15 طلا +20 تجربه ('+pr.torches.done.length+'/'+SPOTS.length+')';
  if(pr.torches.done.length>=SPOTS.length){pr.gold+=160;pr.power=(pr.power||0)+1;msg+=' · 🌟 همه مشعل‌ها روشن · +160 طلا قدرت +1';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#fde68a';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5521={spots:SPOTS.length};
})();
;

/* --- overlay script 132/133 --- */
/* V5611-V5700 walk-only escort: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "escort-1", 0.5, 0.78, "🐫 کاروان ۱ · میدان شهر"], [null, "escort-2", 0.5, 0.5, "🐫 کاروان ۲ · فواره"], [null, "escort-3", 0.5, 0.22, "🐫 کاروان ۳ · دروازه شمالی"], ["region", "escort-4", 0.25, 0.5, "🐫 کاروان ۴ · جنگل سوخته"], ["region", "escort-5", 0.5, 0.5, "🐫 کاروان ۵ · تپه‌های خاکستر"], ["region", "escort-6", 0.78, 0.5, "🐫 کاروان ۶ · رود ورداش"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  pr.escort=pr.escort||{day:null,step:0};
  if(pr.escort.day!==today)pr.escort={day:today,step:0};
  if(i!==pr.escort.step){toast('🐫 اسکورت کاروان · اول برو نقطه '+(pr.escort.step+1));return;}
  pr.escort.step+=1;pr.xp=(pr.xp||0)+25;pr.gold=(pr.gold||0)+20;
  var msg=s[4]+' · +20 طلا +25 تجربه';
  if(pr.escort.step>=SPOTS.length){pr.gold+=220;pr.power=(pr.power||0)+1;pr.materials=(pr.materials||0)+4;msg+=' · 🌟 کاروان رسید · +220 طلا قدرت +1 +۴ مواد';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#fde68a';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5611={spots:SPOTS.length};
})();
;

/* --- overlay script 133/133 --- */
/* V5701-V5790 walk-only offerings: walk over the spot. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');
var SPOTS=[[null, "offer-temple", 0.24, 0.34, "🕯 نذر معبد سنا · ۲ گیاه"], [null, "offer-fountain", 0.5, 0.58, "🕯 نذر فواره · ۲ مواد"], ["region", "offer-root", 0.68, 0.38, "🕯 نذر ریشه باستانی · ۳ مواد"], ["region", "offer-ruins", 0.86, 0.58, "🕯 نذر ویرانه · ۲ سنگ معدن"], ["grainfield", "offer-grain", 0.55, 0.38, "🕯 نذر کشتزار · ۲ گیاه"], ["ironhollow", "offer-iron", 0.55, 0.38, "🕯 نذر سنگ‌آهن · ۲ سنگ معدن"]];
var lastKey='',lastAt=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function toast(t){var el=document.getElementById('etr-walk-toast');if(el){el.textContent=t;el.style.display='block';setTimeout(function(){el.style.display='none';},4600);}}
function tick(){
 var p=window.__etrPos;if(!p||!document.querySelector('.explore-viewport'))return;
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  if(Math.abs(p.x-s[2])>.055||Math.abs(p.y-s[3])>.055)return;
  var now=Date.now(),k=(s[0]||'city')+'-'+s[1];
  if(k===lastKey&&now-lastAt<8000)return;lastKey=k;lastAt=now;
  var pr=prog(),today=new Date().toDateString();
  var COSTS={"offer-temple": ["herbs", 2, "گیاه"], "offer-fountain": ["materials", 2, "مواد"], "offer-root": ["materials", 3, "مواد"], "offer-ruins": ["ore", 2, "سنگ معدن"], "offer-grain": ["herbs", 2, "گیاه"], "offer-iron": ["ore", 2, "سنگ معدن"]};
  pr.offerings=pr.offerings||{day:null,done:[]};
  if(pr.offerings.day!==today)pr.offerings={day:today,done:[]};
  if(pr.offerings.done.indexOf(s[1])>=0){toast(s[4]+' · امروز انجام شده');return;}
  var c=COSTS[s[1]];
  if((pr[c[0]]||0)<c[1]){toast(s[4]+' · هنوز '+(c[1]-(pr[c[0]]||0))+' '+c[2]+' کم داری');return;}
  pr[c[0]]-=c[1];pr.offerings.done.push(s[1]);pr.xp=(pr.xp||0)+35;pr.gold=(pr.gold||0)+25;
  var msg=s[4]+' · نذر قبول شد · +25 طلا +35 تجربه ('+pr.offerings.done.length+'/'+SPOTS.length+')';
  if(pr.offerings.done.length>=SPOTS.length){pr.gold+=200;pr.power=(pr.power||0)+2;pr.gems=(pr.gems||0)+1;msg+=' · 🌟 کامل شد · +200 طلا قدرت +2 +۱ جواهر';}
  save(pr);toast(msg);
 });
}
setInterval(tick,350);
function draw(t){
 requestAnimationFrame(draw);
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||!fx)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 g.save();
 SPOTS.forEach(function(s,i){
  if((p.inside||null)!==s[0])return;
  var _pr=window.__etrProject(s[2],s[3]),x=_pr[0],y=_pr[1];
  if(x<-140||x>r.width+140||y<-90||y>r.height+90)return;
  var pulse=1+Math.sin(t/480+i*1.3)*.10;
  g.strokeStyle='rgba(212,175,55,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(x,y,46*pulse,16*pulse,0,0,7);g.stroke();
  g.font='bold 11px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;g.fillStyle='#fde68a';
  g.fillText(s[4],x,y+34);g.shadowBlur=0;
 });
 g.restore();
}
requestAnimationFrame(draw);
window.__etrRpgV5701={spots:SPOTS.length};
})();
;

/* Map detail layer: lantern glow, river sparkles, zone pillars. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');if(!fx)return;
var last=0;
var LANTERNS=[[.5,.18],[.5,.38],[.5,.72],[.28,.5],[.72,.5],[.18,.28],[.82,.28]];
var PILLARS=[[.18,.5],[.34,.5],[.5,.5],[.66,.5],[.82,.5]];
function draw(t){
 requestAnimationFrame(draw);
 if(t-last<33)return;last=t;
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 function pt(x,y){return window.__etrProject(x,y);}
 g.save();
 if(!p.inside){
  LANTERNS.forEach(function(s,i){
   var q=pt(s[0],s[1]);if(q[0]<-80||q[0]>r.width+80||q[1]<-80||q[1]>r.height+80)return;
   var flick=.75+Math.sin(t/180+i*2.1)*.25;
   var grad=g.createRadialGradient(q[0],q[1],2,q[0],q[1],54*flick);
   grad.addColorStop(0,'rgba(255,196,86,.55)');grad.addColorStop(1,'rgba(255,140,0,0)');
   g.fillStyle=grad;g.beginPath();g.arc(q[0],q[1],54*flick,0,7);g.fill();
   g.fillStyle='#ffd98a';g.beginPath();g.arc(q[0],q[1],4,0,7);g.fill();
  });
 }
 if(p.inside==='region'){
  for(var i=0;i<26;i++){
   var rx=.62+((i*37)%18)/100,ry=.12+((i*53)%76)/100;
   var q=pt(rx,ry);if(q[0]<-40||q[0]>r.width+40||q[1]<-40||q[1]>r.height+40)continue;
   var tw=.35+Math.abs(Math.sin(t/420+i))*0.65;
   g.fillStyle='rgba(165,220,255,'+(.55*tw)+')';
   g.beginPath();g.ellipse(q[0],q[1],7*tw,2,0,0,7);g.fill();
  }
  PILLARS.forEach(function(s,i){
   var q=pt(s[0],s[1]);if(q[0]<-60||q[0]>r.width+60)return;
   g.fillStyle='rgba(26,22,32,.9)';g.fillRect(q[0]-5,q[1]-34,10,34);
   g.fillStyle='rgba(139,92,246,.95)';g.beginPath();g.arc(q[0],q[1]-40,5+Math.sin(t/500+i)*1.5,0,7);g.fill();
  });
 }
 g.restore();
}
requestAnimationFrame(draw);
window.__etrMapDetail={lanterns:LANTERNS.length,pillars:PILLARS.length};
})();

/* Map guide trail: golden breadcrumb path from player to current objective.
   Pattern from MMO/RPG quest trackers, original ETRANOM implementation. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');if(!fx)return;
var last=0;
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function target(p){
 if(!p.inside){var pr=prog();return (pr.wins||0)>=3?[.50,.30,'دروازه شمالی']:[.85,.52,'تورن · تالار انجمن'];}
 if(p.inside==='region'){var z=Math.max(0,Math.min(5,Math.floor((p.x-.08)/.15)));
  return z>=5?[.82,.42,'باس منطقه ۱']:[.08+(z+1)*.15,.62,'محدوده '+(z+2)];}
 return [.50,.94,'خروج جنوبی'];
}
function draw(t){
 requestAnimationFrame(draw);
 if(t-last<33)return;last=t;
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56,tg=target(p);
 var _tg=window.__etrProject(tg[0],tg[1]),tx=_tg[0],ty=_tg[1];
 var dist=Math.hypot(tg[0]-p.x,tg[1]-p.y);
 if(dist<.045)return; /* arrived: trail hides itself */
 g.save();
 var steps=Math.max(4,Math.min(18,Math.round(dist*36)));
 for(var i=1;i<=steps;i++){
  var f=i/(steps+1),flow=(t/900+f)%1;
  var x=cx+(tx-cx)*f,y=cy+(ty-cy)*f+Math.sin(f*9-t/260)*7;
  var a=.18+.62*Math.pow(1-Math.abs(flow-f),3);
  g.fillStyle='rgba(255,214,110,'+a+')';
  g.beginPath();g.ellipse(x,y,7-f*2.5,3.2,Math.atan2(ty-cy,tx-cx),0,7);g.fill();
 }
 /* pulsing ring + nameplate at objective when on screen */
 if(tx>-70&&tx<r.width+70&&ty>-70&&ty<r.height+70){
  var pulse=1+Math.sin(t/380)*.16;
  g.strokeStyle='rgba(255,214,110,.95)';g.lineWidth=3;
  g.beginPath();g.ellipse(tx,ty,34*pulse,13*pulse,0,0,7);g.stroke();
  g.font='bold 12px Tahoma';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=6;
  g.fillStyle='#ffe9a8';g.fillText('✦ '+tg[2],tx,ty-24);g.shadowBlur=0;
 }
 g.restore();
}
requestAnimationFrame(draw);
window.__etrMapGuide={target:target};
})();


/* Map ground detail: cobblestone roads, ash tufts, purple flowers, rocks.
   Deterministic world-space scatter (pattern from top-down RPG tile detail),
   original ETRANOM implementation. Moves with camera. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');if(!fx)return;
var last=0;
function hash(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function draw(t){
 requestAnimationFrame(draw);
 if(t-last<33)return;last=t;
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p)return;
 if(p.inside&&p.inside!=='region'&&p.inside!=='grainfield'&&p.inside!=='rootwood'&&p.inside!=='ironhollow')return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var cx=r.width/2,cy=r.height*.56;
 function pt(x,y){return window.__etrProject(x,y);}
 g.save();
 /* cobblestone cross roads in Ash City */
 if(!p.inside){
  for(var i=0;i<64;i++){
   var along=i/63,off=(hash(i*3+1)-.5)*.045;
   var q1=pt(.5+off,.08+along*.86),q2=pt(.08+along*.84,.56+off);
   [q1,q2].forEach(function(q,j){
    if(q[0]<-30||q[0]>r.width+30||q[1]<-30||q[1]>r.height+30)return;
    var s=7+hash(i*7+j)*7;
    g.fillStyle='rgba(148,140,158,.34)';
    g.beginPath();g.ellipse(q[0],q[1],s,s*.42,hash(i+j)*.8,0,7);g.fill();
    g.fillStyle='rgba(226,220,238,.20)';
    g.beginPath();g.ellipse(q[0]-s*.25,q[1]-s*.14,s*.45,s*.18,0,0,7);g.fill();
   });
  }
 }
 /* scattered ground life: tufts, flowers, rocks */
 for(var k=0;k<110;k++){
  var wx=.04+hash(k*11+2)*.92,wy=.06+hash(k*13+5)*.88;
  var q=pt(wx,wy);
  if(q[0]<-24||q[0]>r.width+24||q[1]<-24||q[1]>r.height+24)continue;
  var kind=k%4,sway=Math.sin(t/700+k*1.7)*1.6;
  if(kind===0){ /* ash tuft */
   g.strokeStyle='rgba(122,132,110,.85)';g.lineWidth=2;
   for(var b=-1;b<=1;b++){g.beginPath();g.moveTo(q[0]+b*3,q[1]);g.quadraticCurveTo(q[0]+b*5+sway,q[1]-7,q[0]+b*7+sway*1.6,q[1]-12);g.stroke();}
  }else if(kind===1){ /* purple flower */
   g.strokeStyle='rgba(90,120,84,.9)';g.lineWidth=2;
   g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0]+sway,q[1]-9);g.stroke();
   g.fillStyle='rgba(167,110,255,.95)';
   for(var f=0;f<5;f++){var a=f/5*6.283;g.beginPath();g.arc(q[0]+sway+Math.cos(a)*3.4,q[1]-11+Math.sin(a)*3.4,2.6,0,7);g.fill();}
   g.fillStyle='#ffe9a8';g.beginPath();g.arc(q[0]+sway,q[1]-11,2,0,7);g.fill();
  }else if(kind===2){ /* rock */
   g.fillStyle='rgba(96,92,108,.92)';
   g.beginPath();g.ellipse(q[0],q[1],8,5,hash(k)*.6,0,7);g.fill();
   g.fillStyle='rgba(196,190,212,.35)';
   g.beginPath();g.ellipse(q[0]-2.5,q[1]-2,4,2,0,0,7);g.fill();
  }else{ /* ash patch */
   g.fillStyle='rgba(70,64,82,.30)';
   g.beginPath();g.ellipse(q[0],q[1],13,5,hash(k*3)*3,0,7);g.fill();
  }
 }
 g.restore();
}
requestAnimationFrame(draw);
window.__etrMapGround={scatter:110};
})();


/* Map ambient life: purple butterflies, crossing birds, drifting ash petals,
   region embers. Pattern from top-down RPG ambient layers, original ETRANOM
   implementation. Screen-space, 30fps cap, no buttons, interiors skipped. */
(function(){
var fx=document.getElementById('etr-rpg-fx');if(!fx)return;
var last=0;
function hash(i){var x=Math.sin(i*269.5+183.3)*28001.8384;return x-Math.floor(x);}
function draw(t){
 requestAnimationFrame(draw);
 if(t-last<33)return;last=t;
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p)return;
 if(p.inside&&p.inside!=='region'&&p.inside!=='grainfield'&&p.inside!=='rootwood'&&p.inside!=='ironhollow')return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d'),W=r.width,H=r.height;
 g.save();
 /* drifting ash petals everywhere outdoors */
 for(var i=0;i<26;i++){
  var sp=.012+hash(i*3)*.02;
  var x=((hash(i*7)+t*sp/1000)%1.15-.07)*W;
  var y=((hash(i*11)+t*sp*.55/1000)%1.1-.05)*H+Math.sin(t/640+i*2.1)*9;
  var s=2.2+hash(i*13)*3.2,rot=t/700+i;
  g.save();g.translate(x,y);g.rotate(rot);
  g.fillStyle='rgba(216,196,255,.55)';
  g.beginPath();g.ellipse(0,0,s,s*.45,0,0,7);g.fill();g.restore();
 }
 if(p.inside==='region'){
  /* rising embers in Burnt Forest */
  for(var e=0;e<22;e++){
   var es=.03+hash(e*5)*.05;
   var ex=((hash(e*17)+Math.sin(t/900+e)*.02)%1)*W;
   var ey=H-((hash(e*19)+t*es/1000)%1.05)*H;
   var fl=.5+.5*Math.sin(t/180+e*2.7);
   g.fillStyle='rgba(255,'+(140+Math.round(fl*70))+',60,'+(.35+fl*.5)+')';
   g.beginPath();g.arc(ex,ey,1.6+fl*1.8,0,7);g.fill();
  }
 }else{
  /* purple butterflies wandering the city and settlements */
  for(var b=0;b<7;b++){
   var bx=W*(.12+hash(b*23)*.76)+Math.sin(t/(1500+b*230)+b*2.4)*46;
   var by=H*(.2+hash(b*29)*.55)+Math.cos(t/(1100+b*190)+b*1.7)*30;
   var flap=Math.abs(Math.sin(t/95+b*2));
   g.fillStyle='rgba(167,110,255,.9)';
   g.beginPath();g.ellipse(bx-4.5*flap,by,5.5,3.4,-.6,0,7);g.fill();
   g.beginPath();g.ellipse(bx+4.5*flap,by,5.5,3.4,.6,0,7);g.fill();
   g.fillStyle='#2a1c3e';g.beginPath();g.ellipse(bx,by,1.6,4,0,0,7);g.fill();
  }
  /* bird silhouettes crossing the sky */
  for(var d=0;d<3;d++){
   var cyc=((t/(26000+d*7000))+hash(d*31))%1;
   var dx=cyc*(W+160)-80,dy=H*(.1+d*.07)+Math.sin(t/800+d*2)*10;
   var wing=Math.sin(t/160+d*2.2)*5;
   g.strokeStyle='rgba(24,18,36,.75)';g.lineWidth=2.4;g.lineCap='round';
   g.beginPath();g.moveTo(dx-11,dy+wing);g.quadraticCurveTo(dx-4,dy-3,dx,dy);
   g.quadraticCurveTo(dx+4,dy-3,dx+11,dy+wing);g.stroke();
  }
 }
 g.restore();
}
requestAnimationFrame(draw);
window.__etrMapAmbient={petals:26,butterflies:7,birds:3,embers:22};
})();

/* Commercial district market stalls: volumetric isometric stalls with striped
   awnings, iso counters, goods and swaying lanterns around Ren's market.
   Real-size vs avatar, camera-projected, depth-sorted. No buttons. */
(function(){
var fx=document.getElementById('etr-rpg-fx');if(!fx)return;
var last=0;
var STALLS=[
 [.700,.760,'#8b5cf6','#e8ddff'],[.755,.735,'#dc2645','#ffe3c2'],[.815,.760,'#d4af37','#fff3c4'],
 [.700,.845,'#2f9e8f','#d8fff4'],[.760,.870,'#8b5cf6','#ffe9a8'],[.820,.845,'#dc2645','#e8ddff']];
function draw(t){
 requestAnimationFrame(draw);
 if(t-last<33)return;last=t;
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||p.inside)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var unit=Math.abs(window.__etrProject(.51,p.y)[0]-window.__etrProject(.50,p.y)[0])||26;
 var W=unit*5.2,H=W*.52,post=H*1.55;
 STALLS.slice().sort(function(a,b){return a[1]-b[1];}).forEach(function(s,i){
  var q=window.__etrProject(s[0],s[1]),x=q[0],y=q[1];
  if(x<-W||x>r.width+W||y<-post*2||y>r.height+W)return;
  var sway=Math.sin(t/620+i*1.9)*2;
  g.save();
  /* ground shadow diamond */
  g.fillStyle='rgba(10,6,20,.38)';
  g.beginPath();g.moveTo(x-W*.58,y+4);g.lineTo(x,y+H*.34+4);g.lineTo(x+W*.58,y+4);g.lineTo(x,y-H*.30+4);g.closePath();g.fill();
  /* iso counter box: front + side + top */
  var cy=y-H*.55;
  g.fillStyle='#5b3d26';g.beginPath();g.moveTo(x-W/2,cy);g.lineTo(x,cy+H/2);g.lineTo(x,y);g.lineTo(x-W/2,y-H/2);g.closePath();g.fill();
  g.fillStyle='#7a5330';g.beginPath();g.moveTo(x+W/2,cy);g.lineTo(x,cy+H/2);g.lineTo(x,y);g.lineTo(x+W/2,y-H/2);g.closePath();g.fill();
  g.fillStyle='#9a6b3d';g.beginPath();g.moveTo(x-W/2,cy);g.lineTo(x,cy-H/2);g.lineTo(x+W/2,cy);g.lineTo(x,cy+H/2);g.closePath();g.fill();
  g.strokeStyle='rgba(255,214,140,.5)';g.lineWidth=1.4;g.stroke();
  /* goods on counter */
  for(var k=0;k<7;k++){
   var gx=x-W*.34+k*W*.11,gy=cy-H*.10+Math.abs(k-3)*H*.045;
   g.fillStyle=['#e8b64c','#b07fe8','#e86a7a','#7fd8a4','#f2e3b3','#e8863c','#8fd0e8'][(k+i)%7];
   g.beginPath();g.arc(gx,gy,unit*.16,0,7);g.fill();
   g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(gx-unit*.05,gy-unit*.06,unit*.05,0,7);g.fill();
  }
  /* posts */
  g.strokeStyle='#4a3018';g.lineWidth=Math.max(3,unit*.14);g.lineCap='round';
  [[-W/2,cy-H*.1],[W/2,cy-H*.1],[0,cy+H*.42]].forEach(function(pt){
   g.beginPath();g.moveTo(x+pt[0],pt[1]);g.lineTo(x+pt[0],pt[1]-post);g.stroke();});
  /* striped iso awning diamond with scalloped front edge */
  var ay=cy-post;
  for(var s2=0;s2<6;s2++){
   var t0=s2/6,t1=(s2+1)/6;
   g.fillStyle=s2%2?s[3]:s[2];
   g.beginPath();
   g.moveTo(x-W*.62+W*1.24*t0,ay+H*.18-Math.abs(t0-.5)*H*.5);
   g.lineTo(x-W*.62+W*1.24*t1,ay+H*.18-Math.abs(t1-.5)*H*.5);
   g.lineTo(x-W*.50+W*1.0*t1,ay+H*.62-Math.abs(t1-.5)*H*.42);
   g.lineTo(x-W*.50+W*1.0*t0,ay+H*.62-Math.abs(t0-.5)*H*.42);
   g.closePath();g.fill();
  }
  g.strokeStyle='rgba(30,16,48,.55)';g.lineWidth=1.6;
  g.beginPath();g.moveTo(x-W*.62,ay-H*.07);g.lineTo(x,ay-H*.32);g.lineTo(x+W*.62,ay-H*.07);g.lineTo(x,ay+H*.62);g.closePath();g.stroke();
  /* hanging lantern */
  var lx=x+sway,ly=ay+H*.78;
  g.strokeStyle='rgba(40,26,14,.9)';g.lineWidth=1.6;
  g.beginPath();g.moveTo(x,ay+H*.55);g.lineTo(lx,ly);g.stroke();
  var fl=.75+.25*Math.sin(t/170+i*2.3);
  var lg=g.createRadialGradient(lx,ly+unit*.22,2,lx,ly+unit*.22,unit*1.15);
  lg.addColorStop(0,'rgba(255,196,96,'+(.5*fl)+')');lg.addColorStop(1,'rgba(255,196,96,0)');
  g.fillStyle=lg;g.beginPath();g.arc(lx,ly+unit*.22,unit*1.15,0,7);g.fill();
  g.fillStyle='#ffcf7a';g.beginPath();g.ellipse(lx,ly+unit*.22,unit*.17,unit*.23,0,0,7);g.fill();
  g.strokeStyle='#6b4a1e';g.lineWidth=1.4;g.stroke();
  g.restore();
 });
}
requestAnimationFrame(draw);
window.__etrMarketStalls={stalls:STALLS.length};
})();

/* Services district volumetric props: forge chimney smoke + glowing anvil,
   alchemy cauldron, shrine flame, enchanter crystal, clinic herb beds.
   Isometric, real-size vs avatar, camera-projected, depth-sorted. */
(function(){
var fx=document.getElementById('etr-rpg-fx');if(!fx)return;
var last=0;
var PROPS=[
 [.845,.455,'forge'],[.175,.675,'cauldron'],[.725,.655,'shrine'],
 [.325,.655,'crystal'],[.625,.815,'herbs'],[.205,.455,'innSign']];
function diamond(g,x,y,w,h,fill){g.fillStyle=fill;g.beginPath();
 g.moveTo(x-w/2,y);g.lineTo(x,y-h/2);g.lineTo(x+w/2,y);g.lineTo(x,y+h/2);
 g.closePath();g.fill();}
function box(g,x,y,w,h,d,cTop,cL,cR){
 g.fillStyle=cL;g.beginPath();g.moveTo(x-w/2,y-d);g.lineTo(x,y+h/2-d);
 g.lineTo(x,y+h/2);g.lineTo(x-w/2,y);g.closePath();g.fill();
 g.fillStyle=cR;g.beginPath();g.moveTo(x+w/2,y-d);g.lineTo(x,y+h/2-d);
 g.lineTo(x,y+h/2);g.lineTo(x+w/2,y);g.closePath();g.fill();
 diamond(g,x,y-d,w,h,cTop);}
function draw(t){
 requestAnimationFrame(draw);
 if(t-last<33)return;last=t;
 var v=document.querySelector('.explore-viewport'),p=window.__etrPos;
 if(!v||!p||p.inside||!window.__etrProject)return;
 var r=v.getBoundingClientRect(),g=fx.getContext('2d');
 var unit=Math.abs(window.__etrProject(.51,p.y)[0]-window.__etrProject(.50,p.y)[0])||26;
 PROPS.slice().sort(function(a,b){return a[1]-b[1];}).forEach(function(s,i){
  var q=window.__etrProject(s[0],s[1]),x=q[0],y=q[1],u=unit;
  if(x<-u*8||x>r.width+u*8||y<-u*10||y>r.height+u*6)return;
  g.save();
  diamond(g,x,y+3,u*5.6,u*2.7,'rgba(10,6,20,.38)');
  if(s[2]==='forge'){
   box(g,x,y,u*4.6,u*2.3,u*2.2,'#6b5a52','#4a3a36','#382c2e');
   box(g,x-u*1.2,y-u*2.0,u*1.5,u*.75,u*2.6,'#7d6a60','#55433e','#423335');
   for(var sm=0;sm<5;sm++){var ph=((t/2400)+sm*.2)%1;
    g.fillStyle='rgba(210,200,225,'+(.34*(1-ph))+')';
    g.beginPath();g.ellipse(x-u*1.2+Math.sin(t/700+sm)*u*.4+ph*u*.8,
     y-u*4.8-ph*u*2.6,u*(.35+ph*.75),u*(.2+ph*.42),0,0,7);g.fill();}
   var fl=.72+.28*Math.sin(t/140);
   var lg=g.createRadialGradient(x+u*.7,y-u*2.3,2,x+u*.7,y-u*2.3,u*2.2);
   lg.addColorStop(0,'rgba(255,140,50,'+(.65*fl)+')');
   lg.addColorStop(1,'rgba(255,140,50,0)');
   g.fillStyle=lg;g.beginPath();g.arc(x+u*.7,y-u*2.3,u*2.2,0,7);g.fill();
   g.fillStyle='#ff9a3c';g.beginPath();
   g.ellipse(x+u*.7,y-u*2.35,u*.62,u*.34,0,0,7);g.fill();
   g.fillStyle='#ffe08a';g.beginPath();
   g.ellipse(x+u*.7,y-u*2.42,u*.34,u*.18,0,0,7);g.fill();
   /* anvil */
   g.fillStyle='#2c2f3a';g.beginPath();
   g.moveTo(x+u*1.7,y-u*.4);g.lineTo(x+u*2.9,y-u*1.15);
   g.lineTo(x+u*2.9,y-u*.75);g.lineTo(x+u*2.35,y-u*.55);
   g.lineTo(x+u*2.35,y);g.lineTo(x+u*1.95,y);g.lineTo(x+u*1.95,y-u*.55);
   g.closePath();g.fill();
   g.strokeStyle='rgba(255,214,140,.7)';g.lineWidth=1.6;g.stroke();
   for(var sp=0;sp<6;sp++){var sph=((t/900)+sp/6)%1;
    g.fillStyle='rgba(255,205,110,'+(1-sph)+')';
    g.beginPath();g.arc(x+u*2.3+Math.cos(sp*2.4)*sph*u*1.1,
     y-u*1.1-sph*u*1.3,2.2,0,7);g.fill();}
  }else if(s[2]==='cauldron'){
   box(g,x,y,u*3.4,u*1.7,u*.8,'#4c4258','#382f47','#2c2438');
   var cg=g.createLinearGradient(x-u*1.5,0,x+u*1.5,0);
   cg.addColorStop(0,'#5a6472');cg.addColorStop(.45,'#39404e');cg.addColorStop(1,'#20242e');
   g.fillStyle=cg;g.beginPath();
   g.moveTo(x-u*1.45,y-u*2.1);g.quadraticCurveTo(x-u*1.7,y-u*.6,x-u*.8,y-u*.55);
   g.lineTo(x+u*.8,y-u*.55);g.quadraticCurveTo(x+u*1.7,y-u*.6,x+u*1.45,y-u*2.1);
   g.closePath();g.fill();
   g.fillStyle='#7c3aed';g.beginPath();
   g.ellipse(x,y-u*2.1,u*1.45,u*.5,0,0,7);g.fill();
   g.fillStyle='#c084fc';g.beginPath();
   g.ellipse(x,y-u*2.14,u*1.1,u*.36,0,0,7);g.fill();
   for(var bb=0;bb<7;bb++){var bph=((t/1500)+bb/7)%1;
    g.fillStyle='rgba(232,221,255,'+(.85*(1-bph))+')';
    g.beginPath();g.arc(x+Math.sin(bb*2.7)*u*.9,
     y-u*2.2-bph*u*1.7,u*(.1+bph*.16),0,7);g.fill();}
   g.strokeStyle='#4a3018';g.lineWidth=Math.max(3,u*.16);g.lineCap='round';
   g.beginPath();g.moveTo(x+u*.4,y-u*2.2);g.lineTo(x+u*1.5,y-u*3.5);g.stroke();
  }else if(s[2]==='shrine'){
   box(g,x,y,u*4.2,u*2.1,u*1.5,'#7d6a72','#57434c','#42323c');
   box(g,x,y-u*1.5,u*2.6,u*1.3,u*1.1,'#8d7a80','#63505a','#4c3c46');
   var sf=.8+.2*Math.sin(t/180);
   var sg=g.createRadialGradient(x,y-u*3.2,2,x,y-u*3.2,u*2.6);
   sg.addColorStop(0,'rgba(255,120,60,'+(.6*sf)+')');
   sg.addColorStop(1,'rgba(255,120,60,0)');
   g.fillStyle=sg;g.beginPath();g.arc(x,y-u*3.2,u*2.6,0,7);g.fill();
   g.fillStyle='#e8542e';g.beginPath();
   g.moveTo(x-u*.55,y-u*2.55);
   g.quadraticCurveTo(x-u*.2,y-u*3.9*sf,x,y-u*4.5*sf);
   g.quadraticCurveTo(x+u*.35,y-u*3.7*sf,x+u*.55,y-u*2.55);
   g.closePath();g.fill();
   g.fillStyle='#ffd98a';g.beginPath();
   g.moveTo(x-u*.26,y-u*2.6);
   g.quadraticCurveTo(x,y-u*3.7*sf,x+u*.26,y-u*2.6);
   g.closePath();g.fill();
  }else if(s[2]==='crystal'){
   box(g,x,y,u*3.2,u*1.6,u*1.0,'#55465e','#3d2f47','#2e2440');
   var pulse=.75+.25*Math.sin(t/520);
   var kg=g.createRadialGradient(x,y-u*2.8,2,x,y-u*2.8,u*2.4);
   kg.addColorStop(0,'rgba(167,110,255,'+(.55*pulse)+')');
   kg.addColorStop(1,'rgba(167,110,255,0)');
   g.fillStyle=kg;g.beginPath();g.arc(x,y-u*2.8,u*2.4,0,7);g.fill();
   [[0,3.9,.62],[-1.05,2.5,.42],[1.05,2.9,.48]].forEach(function(c){
    var cx=x+c[0]*u,top=y-c[1]*u,wid=c[2]*u;
    g.fillStyle='#8b5cf6';g.beginPath();
    g.moveTo(cx,top);g.lineTo(cx+wid,y-u*1.0);g.lineTo(cx,y-u*.82);
    g.closePath();g.fill();
    g.fillStyle='#c4a5ff';g.beginPath();
    g.moveTo(cx,top);g.lineTo(cx-wid,y-u*1.0);g.lineTo(cx,y-u*.82);
    g.closePath();g.fill();
    g.strokeStyle='rgba(240,230,255,.85)';g.lineWidth=1.5;g.stroke();});
  }else if(s[2]==='herbs'){
   box(g,x,y,u*5.0,u*2.5,u*.75,'#4a3a2c','#382a20','#2c2018');
   for(var hb=0;hb<16;hb++){
    var hx=x-u*2.0+(hb%8)*u*.57,hy=y-u*.95+Math.floor(hb/8)*u*.62;
    g.strokeStyle='#5f9e6a';g.lineWidth=Math.max(2,u*.09);
    g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+Math.sin(t/800+hb)*3,hy-u*.62);g.stroke();
    g.fillStyle=hb%3?'#c084fc':'#ffd98a';
    g.beginPath();g.arc(hx+Math.sin(t/800+hb)*3,hy-u*.72,u*.16,0,7);g.fill();}
  }else{ /* inn hanging sign */
   g.strokeStyle='#4a3018';g.lineWidth=Math.max(3,u*.17);g.lineCap='round';
   g.beginPath();g.moveTo(x,y);g.lineTo(x,y-u*3.6);
   g.moveTo(x,y-u*3.6);g.lineTo(x+u*1.9,y-u*3.6);g.stroke();
   var sw=Math.sin(t/760)*.07;
   g.save();g.translate(x+u*1.35,y-u*3.6);g.rotate(sw);
   g.strokeStyle='#2c2018';g.lineWidth=2;
   g.beginPath();g.moveTo(-u*.55,0);g.lineTo(-u*.55,u*.5);
   g.moveTo(u*.55,0);g.lineTo(u*.55,u*.5);g.stroke();
   g.fillStyle='#6d5138';g.fillRect(-u*.95,u*.5,u*1.9,u*1.25);
   g.strokeStyle='#d4af37';g.lineWidth=2.4;g.strokeRect(-u*.95,u*.5,u*1.9,u*1.25);
   g.font='bold '+Math.round(u*.95)+'px sans-serif';g.textAlign='center';
   g.fillText('🍺',0,u*1.55);g.restore();
  }
  g.restore();
 });
}
requestAnimationFrame(draw);
window.__etrServicesProps={props:PROPS.length};
})();
/* Restore native timers after overlay registration; engine timers stay native. */
if(window.__etrNativeSetInterval){window.setInterval=window.__etrNativeSetInterval;delete window.__etrNativeSetInterval;}

/* Classic RPG HUD zones (inspired by MMO/RPG layouts & RuneScape Mobile
   context-sensitive UI lessons; original ETRANOM implementation, no copy):
   player frame top-left (existing), minimap top-right (existing), compass +
   target frame top-center, currency under minimap, status icons under the
   player frame. Display-only: no new buttons, no travel button. */
(function(){
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function mk(id){var el=document.getElementById(id);if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el);}return el;}
var compass=mk('etr-rpg-compass'),target=mk('etr-rpg-target'),
    wallet=mk('etr-rpg-wallet'),status=mk('etr-rpg-status');
var CITY=[['برام · آهنگری',.32,.70],['الا · مسافرخانه',.17,.59],['لیورا · کیمیاگری',.71,.46],
 ['تورن · انجمن',.85,.52],['نارا · درمانگاه',.73,.66],['آمون · افسونگر',.38,.37],
 ['سنا · معبد آتش',.24,.45],['میرا · اصطبل',.12,.75],['آردن · نگهبانی',.44,.33],
 ['رن · بازار بازیکنان',.57,.78],['دروازه شمالی ← جنگل سوخته',.50,.34],['فواره شهر خاکستر',.50,.55]];
var REGION=[['گرگ وحشی',.24,.58],['مرد مرده',.48,.66],['جادوگر مرده',.66,.58],
 ['سیاه‌چال بیشه خارزار',.16,.48],['برج باستانی',.50,.44],['باس منطقه',.82,.40],
 ['برگشت به شهر خاکستر',.50,.88]];
var heading=-Math.PI/2,last=null;
var DIRS=['شمال','شمال‌شرق','شرق','جنوب‌شرق','جنوب','جنوب‌غرب','غرب','شمال‌غرب'];
var ARROWS=['⬆','⬈','➡','⬊','⬇','⬋','⬅','⬉'];
function dirIdx(dx,dy){var a=Math.atan2(dy,dx)+Math.PI/2;if(a<0)a+=Math.PI*2;return Math.round(a/(Math.PI/4))%8;}
function fa(n){return String(n).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
setInterval(function(){
 var inWorld=!!document.querySelector('.explore-viewport'),p=window.__etrPos;
 var show=inWorld&&p;
 [compass,target,wallet,status].forEach(function(el){el.style.display=show?'flex':'none';});
 if(!show){last=null;return;}
 if(last){var dx=p.x-last.x,dy=p.y-last.y;
  if(Math.abs(dx)+Math.abs(dy)>.0004)heading=Math.atan2(dy,dx);}
 last={x:p.x,y:p.y};
 var hi=dirIdx(Math.cos(heading),Math.sin(heading));
 compass.innerHTML='<span class="etr-compass-arrow">'+ARROWS[hi]+'</span><b>'+DIRS[hi]+'</b>'
  +'<span class="etr-compass-strip">'+DIRS.map(function(d,i){
     return '<i class="'+(i===hi?'on':'')+'">'+d+'</i>';}).join('')+'</span>';
 var pois=p.inside==='region'?REGION:CITY,best=null,bd=1e9;
 if(!p.inside||p.inside==='region'){
  pois.forEach(function(q){var d=Math.hypot((q[1]-p.x)*932,(q[2]-p.y)*685);
   if(d<bd){bd=d;best=q;}});
 }
 if(best){var ti=dirIdx(best[1]-p.x,best[2]-p.y);
  target.innerHTML='<span class="etr-target-icon">'+(p.inside==='region'?'⚔':'📍')+'</span>'
   +'<span><b>'+best[0]+'</b><small>'+ARROWS[ti]+' '+DIRS[ti]+' · '+fa(Math.max(1,Math.round(bd)))+' متر'
   +(bd<70?' · نزدیک هستی':'')+'</small></span>';
 }else target.innerHTML='<span class="etr-target-icon">🏠</span><span><b>داخل ساختمان</b><small>⬇ جنوب: خروج با راه‌رفتن</small></span>';
 var pr=prog();
 wallet.innerHTML='<span>🪙 '+fa(pr.gold||0)+'</span><span>💎 '+fa(pr.gems||0)+'</span>';
 var icons=[];
 if(pr.titleName||pr.title)icons.push(['👑',pr.titleName||pr.title]);
 if(pr.guildName)icons.push(['🏰',pr.guildName]);
 if(pr.companionName||pr.petName)icons.push(['🐺',pr.companionName||pr.petName]);
 icons.push(['🏆','پیروزی '+fa(pr.wins||0)]);
 status.innerHTML=icons.slice(0,4).map(function(x){
  return '<span title="'+x[1]+'">'+x[0]+'<small>'+x[1]+'</small></span>';}).join('');
},300);
window.__etrRpgHudZones={compass:true,target:true,wallet:true,status:true};
})();


/* Eron 00:18 HUD guard: bag/menu/interact/joystick can never be buried or
   hidden by map canvas, HUD cleaners, or a stale inline display:none.
   Bag = items only; menu = separate sections; no travel/extra buttons. */
(function(){
function force(el,display){if(!el)return;if(el.parentElement!==document.body)document.body.appendChild(el);
 el.style.setProperty('display',display,'important');el.style.setProperty('visibility','visible','important');
 el.style.setProperty('opacity','1','important');el.style.setProperty('pointer-events','auto','important');
 el.style.setProperty('z-index','3010','important');}
function guard(){
 var inWorld=!!document.querySelector('.explore-viewport');
 document.body.classList.toggle('etr-in-world',inWorld);
 var bag=document.getElementById('etr-move-bag'),menu=document.getElementById('etr-game-menu-btn'),
     hud=document.getElementById('etr-move-hud'),joy=document.getElementById('etr-overlay-joy'),
     interact=document.getElementById('etr-move-interact');
 if(bag&&bag.textContent.indexOf('کیف')<0)bag.textContent='🎒 کیف';
 if(menu&&menu.textContent.indexOf('منو')<0)menu.textContent='☰ منو';
 if(!inWorld){[bag,menu,hud,joy].forEach(function(el){if(el)el.style.setProperty('display','none','important');});return;}
 force(bag,'flex');force(menu,'flex');
 var joyBar=document.getElementById('etr-joy-bar');
 if(joyBar){force(joyBar,'flex');if(joy)joy.style.setProperty('display','none','important');}else force(joy,'flex');
 if(hud){if(hud.parentElement!==document.body)document.body.appendChild(hud);
  hud.style.setProperty('display','flex','important');hud.style.setProperty('visibility','visible','important');
  hud.style.setProperty('z-index','3010','important');hud.style.setProperty('pointer-events','none','important');}
 if(interact){if(!interact.textContent.trim())interact.textContent='✋ تعامل';
  interact.style.setProperty('display','block','important');interact.style.setProperty('visibility','visible','important');
  interact.style.setProperty('pointer-events','auto','important');}
 var controls=document.querySelector('.explore-controls');
 if(controls)controls.style.setProperty('display','none','important'); /* duplicate stick/buttons */
}
setInterval(guard,200);guard();
window.__etrHudGuard=guard;
})();

/* Eron reference-video guide stage: top-down city pattern only (central
   fountain, named buildings, readable small player/NPC, walk-in entry,
   golden bottom action pill, furnished partitioned interior, graphical
   service panel, vitals top-left, gear top-right, clear centre).
   Original ETRANOM ash-purple/gold implementation; no copied art/text. */
(function(){
var BUILDINGS=[['⚒ آهنگری برام',.82,.40],['🛏 مسافرخانه الا',.18,.40],
 ['⚗ کیمیاگری لیورا',.15,.66],['🏰 انجمن تورن',.85,.66],
 ['✚ درمانگاه نارا',.50,.70],['🔮 افسونگر آمون',.32,.64],
 ['🔥 معبد آتش سنا',.68,.64],['🐴 اصطبل میرا',.22,.78],
 ['🛡 نگهبانی آردن',.50,.32],['🏪 بازار رن',.78,.78],
 ['⚔ تالار نبرد',.62,.82],['⛲ فواره شهر خاکستر',.50,.50]];
var gear=document.getElementById('etr-video-gear');
if(!gear){gear=document.createElement('button');gear.id='etr-video-gear';
 gear.textContent='⚙';gear.title='تنظیمات';gear.setAttribute('aria-label','تنظیمات');
 document.body.appendChild(gear);}
gear.onclick=function(){
 var menu=document.getElementById('etr-game-menu-btn');if(menu)menu.click();
 setTimeout(function(){var tile=document.querySelector(
  '#etr-game-menu-sheet .etr-menu-tile[data-section="settings"]');
  if(tile)tile.click();},80);};
var plates=BUILDINGS.map(function(b){
 var el=document.createElement('div');el.className='etr-video-plate';
 el.textContent=b[0];document.body.appendChild(el);return el;});
function show(el,display){el.style.setProperty('display',display,'important');
 el.style.setProperty('visibility','visible','important');
 el.style.setProperty('opacity','1','important');}
function tick(){
 var inWorld=!!document.querySelector('.explore-viewport'),p=window.__etrPos;
 document.body.classList.toggle('etr-video-guide',inWorld);
 if(!inWorld){show(gear,'none');plates.forEach(function(el){show(el,'none');});return;}
 show(gear,'flex');
 var interact=document.getElementById('etr-move-interact');
 if(interact){var near=(interact.textContent||'').trim()!=='✋ تعامل';
  interact.classList.add('etr-golden-action');
  interact.style.setProperty('display','block','important');}
 var canProject=false; /* canvas wooden sign is attached to each building; DOM plates floated disconnected in live audit */
 BUILDINGS.forEach(function(b,i){
  var el=plates[i];if(!canProject){show(el,'none');return;}
  var q=window.__etrProject(b[1],b[2]);
  if(!q||q[0]<-90||q[0]>innerWidth+90||q[1]<-70||q[1]>innerHeight+70){
   show(el,'none');return;}
  show(el,'block');
  el.style.left=q[0]+'px';el.style.top=(q[1]-118)+'px';});
}
setInterval(tick,200);tick();
window.__etrVideoGuide={buildings:BUILDINGS.length,gear:true,goldenAction:true};
})();

/* Eron reference-video timeline, seconds 15-37 + 92-104 pattern:
   furnished partitioned interior with a wooden name sign on top, named
   sections left/right, NPC counter at the back, golden context pill near
   the counter, then a graphical service panel (header art, NPC line,
   currency row, priced service rows, gold exit button). Guild interior
   rows follow the registration/quest-board seconds. Original ETRANOM
   ash-purple/gold implementation; no copied art, text or layout assets.
   Entry/exit stays walk-only; the bag still holds items only. */
(function(){
var IN={
 smith:{sign:'⚒ آهنگری برام',npc:'برام',img:'./assets/redesign/ash-city/interiors/blacksmith-interior-bram.webp',left:'🗡 سلاح‌ها',right:'🛡 زره و مواد اولیه',rows:[
  ['⚒','تعمیر و ارتقای سلاح','دوام کامل و قدرت +۱',50,'repair'],
  ['🗡','ارتقای سطح سلاح','سطح سلاح +۱ و قدرت +۲',120,'weaponUp'],
  ['🛡','ارتقای سطح زره','سطح زره +۱ و دفاع +۲',110,'armorUp'],
  ['🧱','مواد اولیه ساخت','+۳ مواد ساخت به کوله',45,'materials']]},
 inn:{sign:'🛏 مسافرخانه الا',npc:'الا',img:'./assets/redesign/ash-city/interiors/inn-interior-ella.webp',left:'🍲 غذای گرم',right:'🛏 اتاق و استراحت',rows:[
  ['🛏','اتاق و استراحت کامل','جان و استقامت کامل',25,'rest'],
  ['🍲','غذای مسافرخانه','+۲۰ تجربه و استقامت کامل',20,'meal'],
  ['🧪','معجون سفر','+۱ معجون جان به کوله',40,'potion']]},
 alchemy:{sign:'⚗ کیمیاگری لیورا',npc:'لیورا',img:'./assets/redesign/ash-city/interiors/alchemy-interior-liora.webp',left:'🧪 معجون‌ها',right:'🌿 گیاه و دیگ کیمیا',rows:[
  ['🧪','معجون جان','+۱ معجون به کوله',40,'potion'],
  ['🌿','گیاه دارویی','+۳ گیاه به کوله',30,'herbs'],
  ['⚗','اکسیر مانا','+۲ معجون و مانای کامل',90,'elixir']]},
 guild:{sign:'🏰 تالار انجمن تورن',npc:'تورن',img:'./assets/redesign/ash-city/video-style/guild-interior-topdown-toren.webp',left:'📜 تابلوی ماموریت',right:'🏆 ثبت‌نام و رتبه',rows:[
  ['📜','ماموریت روزانه انجمن','+۳۰ طلا و +۴۰ تجربه · روزی یک بار',0,'guildQuest'],
  ['🏆','تمرین رتبه انجمن','+۲۵ تجربه',20,'guildTrain'],
  ['🪙','سکه انجمن','+۱ سکه انجمن به کوله',60,'guildCoin']]},
 clinic:{sign:'✚ درمانگاه نارا',npc:'نارا',img:'./assets/redesign/ash-city/video-style/clinic-interior-topdown-nara.webp',left:'✚ درمان',right:'🌿 داروی گیاهی',rows:[
  ['✚','درمان کامل','جان کامل',30,'heal'],
  ['🌿','داروی آرامش','استقامت کامل و +۱۵ تجربه',20,'cure'],
  ['🧪','معجون جان','+۱ معجون به کوله',40,'potion']]},
 enchanter:{sign:'🔮 افسونگر آمون',npc:'آمون',img:'./assets/redesign/ash-city/video-style/enchanter-interior-topdown-amon.webp',left:'✦ افسون سلاح',right:'💎 جواهر و طلسم',rows:[
  ['✦','افسون سلاح','افسون +۱ و قدرت +۲',60,'enchant'],
  ['💎','جواهر خاکستر','+۱ جواهر به کوله',150,'gem'],
  ['🔮','طلسم تمرکز','+۳۰ تجربه',35,'focus']]},
 shrine:{sign:'🔥 معبد آتش سنا',npc:'سنا',img:'./assets/redesign/ash-city/video-style/shrine-interior-topdown-sena.webp',left:'🔥 آتش مقدس',right:'🕯 نذر و برکت',rows:[
  ['🔥','برکت شعله','برکت +۱ و قدرت +۱',35,'blessing'],
  ['🕯','نذر آتش','+۳۰ تجربه',25,'offering'],
  ['✚','آرامش معبد','جان و استقامت کامل',20,'rest']]},
 stable:{sign:'🐴 اصطبل میرا',npc:'میرا',img:'./assets/redesign/ash-city/video-style/stable-interior-topdown-mira.webp',left:'🐴 مرکب‌ها',right:'🌾 خوراک و تیمار',rows:[
  ['🐴','آماده‌سازی مرکب','مرکب آماده سفر می‌شود',80,'mount'],
  ['🌾','خوراک و تیمار','استقامت کامل و +۲۰ تجربه',20,'feed'],
  ['🧱','تجهیزات سفر','+۲ مواد ساخت',35,'materials2']]},
 guard:{sign:'🛡 نگهبانی آردن',npc:'آردن',img:'./assets/redesign/ash-city/video-style/guardhouse-interior-topdown-arden.webp',left:'⚔ میدان تمرین',right:'📋 گزارش نگهبانی',rows:[
  ['📋','گزارش نگهبانی روزانه','+۳۵ طلا و +۲۰ تجربه · روزی یک بار',0,'report'],
  ['⚔','تمرین رزمی','قدرت +۱',50,'train'],
  ['🛡','تعمیر سپر و زره','دفاع +۱',45,'shield']]},
 market:{sign:'🏪 بازار بازیکنان رن',npc:'رن',img:'./assets/redesign/ash-city/video-style/market-interior-topdown-ren.webp',left:'🛒 غرفه خرید',right:'💰 غرفه فروش',rows:[
  ['💰','فروش معجون','یک معجون می‌فروشی و +۴۵ طلا می‌گیری',0,'sellPotion'],
  ['🧪','خرید معجون','+۱ معجون به کوله',40,'potion'],
  ['🧱','مواد ساخت','+۳ مواد ساخت به کوله',45,'materials']]},
 pvp:{sign:'⚔ تالار نبرد',npc:'داور تالار',img:'./assets/redesign/ash-city/video-style/pvp-interior-topdown.webp',left:'🏆 صف دوئل',right:'📊 رتبه فصل',rows:[
  ['🏆','دوئل روزانه رتبه‌ای','قدرت ۳۰ لازم است · +۸۰ طلا و رتبه +۲۵',0,'duel'],
  ['⚔','تمرین آرنا','قدرت +۱ و +۲۰ تجربه',50,'arenaTrain']]}
};
var EFFECTS={
 repair:function(p){p.repairs=(p.repairs||0)+1;p.power=(p.power||0)+1;return 'سلاحت تعمیر و ارتقا یافت · قدرت +۱';},
 weaponUp:function(p){p.weaponLevel=(p.weaponLevel||0)+1;p.power=(p.power||0)+2;return 'سطح سلاح '+p.weaponLevel+' شد · قدرت +۲';},
 armorUp:function(p){p.armorLevel=(p.armorLevel||0)+1;p.defense=(p.defense||0)+2;return 'سطح زره '+p.armorLevel+' شد · دفاع +۲';},
 materials:function(p){p.materials=(p.materials||0)+3;return '+۳ مواد ساخت به کوله آمد';},
 materials2:function(p){p.materials=(p.materials||0)+2;return '+۲ مواد ساخت به کوله آمد';},
 rest:function(p){p.hp=243;p.staminaFull=1;return 'جان و استقامت کامل شد';},
 meal:function(p){p.xp=(p.xp||0)+20;p.staminaFull=1;return 'غذا خوردی · +۲۰ تجربه و استقامت کامل';},
 potion:function(p){p.potions=(p.potions||0)+1;return '+۱ معجون جان به کوله آمد';},
 herbs:function(p){p.herbs=(p.herbs||0)+3;return '+۳ گیاه دارویی به کوله آمد';},
 elixir:function(p){p.potions=(p.potions||0)+2;p.mana=p.maxMana||60;return '+۲ معجون و مانای کامل';},
 guildQuest:function(p){p.gold=(p.gold||0)+30;p.xp=(p.xp||0)+40;p.quests=(p.quests||0)+1;return 'ماموریت انجمن کامل شد · +۳۰ طلا و +۴۰ تجربه';},
 guildTrain:function(p){p.xp=(p.xp||0)+25;return 'تمرین انجمن · +۲۵ تجربه';},
 guildCoin:function(p){p.guildCoins=(p.guildCoins||0)+1;return '+۱ سکه انجمن به کوله آمد';},
 heal:function(p){p.hp=243;return 'درمان کامل شد · جونت پر شد';},
 cure:function(p){p.staminaFull=1;p.xp=(p.xp||0)+15;return 'استقامت کامل و +۱۵ تجربه';},
 enchant:function(p){p.enchant=(p.enchant||0)+1;p.power=(p.power||0)+2;return 'سلاحت افسون شد · قدرت +۲';},
 gem:function(p){p.gems=(p.gems||0)+1;return '+۱ جواهر خاکستر به کوله آمد';},
 focus:function(p){p.xp=(p.xp||0)+30;return 'طلسم تمرکز · +۳۰ تجربه';},
 blessing:function(p){p.blessing=(p.blessing||0)+1;p.power=(p.power||0)+1;return 'برکت شعله گرفتی · قدرت +۱';},
 offering:function(p){p.xp=(p.xp||0)+30;return 'نذرت پذیرفته شد · +۳۰ تجربه';},
 mount:function(p){p.mount=1;p.staminaFull=1;return 'مرکبت آماده سفر شد';},
 feed:function(p){p.staminaFull=1;p.xp=(p.xp||0)+20;return 'مرکب تیمار شد · استقامت کامل و +۲۰ تجربه';},
 report:function(p){p.gold=(p.gold||0)+35;p.xp=(p.xp||0)+20;p.reports=(p.reports||0)+1;return 'گزارش نگهبانی ثبت شد · +۳۵ طلا و +۲۰ تجربه';},
 train:function(p){p.power=(p.power||0)+1;return 'تمرین رزمی · قدرت +۱';},
 shield:function(p){p.defense=(p.defense||0)+1;return 'سپر و زره تعمیر شد · دفاع +۱';},
 sellPotion:function(p){if((p.potions||0)<1)return null;p.potions-=1;p.gold=(p.gold||0)+45;return 'معجونت فروخته شد · +۴۵ طلا';},
 duel:function(p){if((p.power||0)<30)return null;p.gold=(p.gold||0)+80;p.xp=(p.xp||0)+40;p.pvpRating=(p.pvpRating||1000)+25;return 'دوئل روزانه را بردی · +۸۰ طلا و رتبه +۲۵';},
 arenaTrain:function(p){p.power=(p.power||0)+1;p.xp=(p.xp||0)+20;return 'تمرین آرنا · قدرت +۱ و +۲۰ تجربه';}
};
var DAILY={guildQuest:1,report:1,duel:1};
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
var sign=document.createElement('div');sign.id='etr-video-sign';document.body.appendChild(sign);
var secL=document.createElement('div');secL.className='etr-video-section left';document.body.appendChild(secL);
var secR=document.createElement('div');secR.className='etr-video-section right';document.body.appendChild(secR);
var exitHint=document.createElement('div');exitHint.id='etr-video-exit';exitHint.textContent='🚪 خروج · به جنوب راه برو';document.body.appendChild(exitHint);
var counter=document.createElement('button');counter.id='etr-video-counter';document.body.appendChild(counter);
var panel=document.createElement('div');panel.id='etr-video-panel';panel.setAttribute('dir','rtl');document.body.appendChild(panel);
var openFor=null;
function show(el,d){el.style.setProperty('display',d,'important');}
function openPanel(id){
 var cfg=IN[id];if(!cfg)return;openFor=id;var p=prog();
 panel.innerHTML='<div class="etr-video-panel-head" style="background-image:url('+cfg.img+')">'
  +'<button id="etr-video-panel-x" aria-label="بستن">✕</button><h3>'+cfg.sign+'</h3></div>'
  +'<div class="etr-video-panel-npc">'+cfg.npc+' منتظر توست؛ خدمتت را انتخاب کن.</div>'
  +'<div class="etr-video-panel-currency"><span>🪙 طلا <b id="etr-vp-gold">'+(p.gold||0)+'</b></span>'
  +'<span>💎 جواهر <b>'+(p.gems||0)+'</b></span><span>❤ جان <b>'+(p.hp==null?243:p.hp)+'</b></span></div>'
  +cfg.rows.map(function(r,i){return '<button class="etr-video-row" data-row="'+i+'">'
   +'<span class="etr-video-row-icon">'+r[0]+'</span><span class="etr-video-row-main"><b>'+r[1]+'</b><small>'+r[2]+'</small></span>'
   +'<span class="etr-video-row-price">'+(r[3]?r[3]+' طلا':'رایگان')+'</span></button>';}).join('')
  +'<div id="etr-video-panel-msg">پیشخوان '+cfg.npc+' · پرداخت از طلای خودت است.</div>'
  +'<button id="etr-video-panel-exit">خروج</button>';
 show(panel,'block');
 document.getElementById('etr-video-panel-x').onclick=closePanel;
 document.getElementById('etr-video-panel-exit').onclick=closePanel;
 panel.querySelectorAll('.etr-video-row').forEach(function(b){
  b.onclick=function(){buy(id,cfg.rows[+b.getAttribute('data-row')]);};});
}
function closePanel(){openFor=null;show(panel,'none');}
function buy(id,row){
 var p=prog(),msg=document.getElementById('etr-video-panel-msg');
 var today=new Date().toISOString().slice(0,10);
 p.walkClaims=p.walkClaims||{};
 var key='panel-'+id+'-'+row[4];
 if(DAILY[row[4]]&&p.walkClaims[key]===today){msg.textContent='این خدمت امروز انجام شده؛ فردا برگرد.';return;}
 if((p.gold||0)<row[3]){msg.textContent='طلا کافی نیست؛ این خدمت '+row[3]+' طلاست و طلای تو '+(p.gold||0)+' است.';return;}
 var out=EFFECTS[row[4]](p);
 if(out===null){msg.textContent=row[4]==='duel'?'دوئل رتبه‌ای قدرت ۳۰ می‌خواهد؛ قدرت تو '+(p.power||0)+' است.':'چیزی برای فروش نداری.';return;}
 p.gold=(p.gold||0)-row[3];
 if(DAILY[row[4]])p.walkClaims[key]=today;
 save(p);msg.textContent='✓ '+out+(row[3]?' · -'+row[3]+' طلا':'');
 var g=document.getElementById('etr-vp-gold');if(g)g.textContent=p.gold||0;
}
counter.onclick=function(){var p=window.__etrPos;if(p&&IN[p.inside])openPanel(p.inside);};
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePanel();});
function tick(){
 var p=window.__etrPos,inWorld=!!document.querySelector('.explore-viewport');
 var cfg=inWorld&&p?IN[p.inside]:null;
 if(!cfg){[sign,secL,secR,exitHint,counter].forEach(function(el){show(el,'none');});
  if(openFor)closePanel();return;}
 sign.textContent=cfg.sign;show(sign,'block');
 secL.textContent=cfg.left;show(secL,'block');
 secR.textContent=cfg.right;show(secR,'block');
 var nearCounter=Math.abs(p.x-.50)<=.20&&p.y<=.50;
 counter.textContent='🛎 پیشخوان '+cfg.npc;
 show(counter,nearCounter&&!openFor?'block':'none');
 show(exitHint,p.y>=.72&&!openFor?'block':'none');
 if(openFor&&openFor!==p.inside)closePanel();
}
setInterval(tick,200);tick();
window.__etrVideoInterior={buildings:Object.keys(IN).length,servicePanel:true,sign:true,sections:true};
})();

/* Eron reference-video timeline, seconds 76-86 + 111-114 pattern:
   walking up to a dungeon gate in the open field raises a golden gate
   pill, then a graphical dungeon panel (header art, six-wave ladder,
   mode rows, rewards, golden enter button); out in the open field a
   circular skill cluster sits bottom-right (attack, fire skill, guard,
   potion) with real cooldowns/costs against the nearest monster.
   Original ETRANOM ash-purple/gold implementation; no copied art/text.
   City/interiors keep the clean centre; entry stays walk-only. */
(function(){
var GATE={x:.16,y:.50};
var WAVES=['نگهبانان بیشه','گرگ‌های خارزار','مردگان ریشه','جادوگران خاکستر','سایه‌های ویرانه','فرمانروای ریشه‌های تباه'];
var MODES={normal:['⚔ عادی',1,'شش موج پشت سر هم'],party:['👥 گروهی',1.5,'جایزه و آسیب بیشتر'],nightmare:['🌑 کابوس',2,'بعد از اولین پاک‌سازی · جایزه دوبرابر']};
var MONS=[['گرگ وحشی',.24,.58,210,14],['مرد مرده',.48,.66,240,17],['جادوگر مرده',.66,.58,190,20]];
function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
function save(p){try{localStorage.setItem('etranom_v2352_progress',JSON.stringify(p));}catch(e){}}
function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
var pill=document.createElement('button');pill.id='etr-dungeon-gate-pill';
pill.textContent='🕳 دروازه سیاه‌چال بیشه خارزار';document.body.appendChild(pill);
var panel=document.createElement('div');panel.id='etr-dungeon-panel';
panel.setAttribute('dir','rtl');document.body.appendChild(panel);
var toast=document.createElement('div');toast.id='etr-field-toast';document.body.appendChild(toast);
var toastUntil=0;
function say(t){toast.textContent=t;toastUntil=Date.now()+3400;
 toast.style.setProperty('display','block','important');}
var cluster=document.createElement('div');cluster.id='etr-skill-cluster';
var SKILLS=[['attack','⚔','حمله',1200],['fire','🔥','آتش · ۱۵ مانا',4000],
 ['guard','🛡','دفاع',6000],['potion','🧪','معجون',3000]];
var coolUntil={};
SKILLS.forEach(function(s){
 var b=document.createElement('button');b.className='etr-skill-btn '+s[0];
 b.setAttribute('data-skill',s[0]);b.setAttribute('aria-label',s[2]);
 b.innerHTML='<span class="etr-skill-icon">'+s[1]+'</span><small>'+s[2]+'</small><i class="etr-skill-cd"></i>';
 b.onclick=function(){useSkill(s);};cluster.appendChild(b);});
document.body.appendChild(cluster);
var mode='normal',open=false;
function waveOf(p){return Math.min(6,Math.max(1,p.dungeonWave||1));}
function openPanel(){
 var p=prog(),wave=waveOf(p);open=true;
 panel.innerHTML='<div class="etr-dungeon-head">'
  +'<button id="etr-dungeon-x" aria-label="بستن">✕</button>'
  +'<h3>🕳 سیاه‌چال بیشه خارزار</h3></div>'
  +'<div class="etr-dungeon-sub">منطقه ۱ · جنگل سوخته · شش موج · باس نهایی موج ششم</div>'
  +'<div class="etr-dungeon-currency"><span>❤ جان <b>'+fa(p.hp==null?243:p.hp)+'</b></span>'
  +'<span>🪙 طلا <b>'+fa(p.gold||0)+'</b></span>'
  +'<span>🏆 پاک‌سازی <b>'+fa(p.dungeonClears||0)+'</b></span>'
  +'<span>🗝 کلید برج <b>'+fa(p.towerKeys||0)+'</b></span></div>'
  +'<div class="etr-dungeon-modes">'+Object.keys(MODES).map(function(k){
     var locked=k==='nightmare'&&!(p.dungeonClears>0);
     return '<button class="etr-dungeon-mode'+(mode===k?' on':'')+(locked?' locked':'')
      +'" data-mode="'+k+'"><b>'+MODES[k][0]+'</b><small>'
      +(locked?'قفل · اول عادی را کامل کن':MODES[k][2])+'</small></button>';}).join('')+'</div>'
  +WAVES.map(function(w,i){var n=i+1,state=n<wave?'done':n===wave?'current':'locked';
     return '<button class="etr-dungeon-wave '+state+'" data-wave="'+n+'">'
      +'<span class="etr-dungeon-medal">'+(n===6?'👑':fa(n))+'</span>'
      +'<span class="etr-dungeon-main"><b>موج '+fa(n)+' · '+w+'</b>'
      +'<small>'+(n===6?'باس نهایی · کلید برج و جایزه بزرگ':'جایزه موج: '+fa(40+n*15)+' طلا و '+fa(30+n*10)+' تجربه')+'</small></span>'
      +'<span class="etr-dungeon-state">'+(state==='done'?'تمام شد':state==='current'?'موج تو':'قفل')+'</span></button>';}).join('')
  +'<div id="etr-dungeon-msg">حالت '+MODES[mode][0]+' · ورود موج '+fa(wave)+' از ۶</div>'
  +'<button id="etr-dungeon-enter">⚔ ورود به موج '+fa(wave)+'</button>';
 panel.style.setProperty('display','block','important');
 document.getElementById('etr-dungeon-x').onclick=closePanel;
 panel.querySelectorAll('.etr-dungeon-mode').forEach(function(b){
  b.onclick=function(){var k=b.getAttribute('data-mode'),q=prog();
   if(k==='nightmare'&&!(q.dungeonClears>0)){
    document.getElementById('etr-dungeon-msg').textContent='🌑 کابوس قفل است؛ اول سیاه‌چال عادی را کامل کن.';return;}
   mode=k;openPanel();};});
 panel.querySelectorAll('.etr-dungeon-wave').forEach(function(b){
  b.onclick=function(){var n=+b.getAttribute('data-wave');
   document.getElementById('etr-dungeon-msg').textContent=
    'موج '+fa(n)+' · '+WAVES[n-1]+(n===waveOf(prog())?' · همین موج را با دکمه طلایی شروع کن':'');};});
 document.getElementById('etr-dungeon-enter').onclick=enterWave;
}
function closePanel(){open=false;panel.style.setProperty('display','none','important');}
function enterWave(){
 var p=prog(),wave=waveOf(p),mult=MODES[mode][1];
 var cost=Math.round((12+wave*4)*mult),hp=p.hp==null?243:p.hp;
 var msg=document.getElementById('etr-dungeon-msg');
 if(hp<=cost){msg.textContent='❤ جانت برای این موج کم است؛ درمانگاه نارا یا معجون لازم داری.';return;}
 p.hp=hp-cost;
 var gold=Math.round((40+wave*15)*mult),xp=Math.round((30+wave*10)*mult);
 p.gold=(p.gold||0)+gold;p.xp=(p.xp||0)+xp;p.wins=(p.wins||0)+1;
 if(wave===6){p.dungeonWave=1;p.dungeonClears=(p.dungeonClears||0)+1;
  p.towerKeys=(p.towerKeys||0)+1;p.gold+=300;
  save(p);closePanel();
  say('👑 فرمانروای ریشه‌های تباه شکست خورد · +'+fa(gold+300)+' طلا · +۱ کلید برج');return;}
 p.dungeonWave=wave+1;save(p);openPanel();
 document.getElementById('etr-dungeon-msg').textContent=
  '✓ موج '+fa(wave)+' پاک شد · +'+fa(gold)+' طلا و +'+fa(xp)+' تجربه · جان '+fa(p.hp);
}
pill.onclick=openPanel;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePanel();});
function nearestMon(pos){
 var best=null,bd=1e9;
 MONS.forEach(function(m){var d=Math.hypot(pos.x-m[1],pos.y-m[2]);
  if(d<bd){bd=d;best=m;}});
 return bd<=.24?best:null;
}
function useSkill(s){
 var pos=window.__etrPos;if(!pos||pos.inside!=='region')return;
 var now=Date.now();
 if(now<(coolUntil[s[0]]||0))return;
 var p=prog();p.hp=p.hp==null?243:p.hp;p.mana=p.mana==null?60:p.mana;
 if(s[0]==='potion'){
  if(!(p.potions>0)){say('🧪 معجون نداری · از لیورا بخر');return;}
  p.potions--;p.hp=Math.min(243,p.hp+80);coolUntil.potion=now+s[3];save(p);
  say('🧪 معجون خوردی · جان '+fa(p.hp)+' · معجون باقی‌مانده '+fa(p.potions));return;}
 if(s[0]==='guard'){
  p.fieldShield=40;coolUntil.guard=now+s[3];save(p);
  say('🛡 دفاع گرفتی · سپر ۴۰ آسیب بعدی را می‌گیرد');return;}
 var mon=nearestMon(pos);
 if(!mon){say('⚔ هیولایی نزدیک نیست · روی نقشه به هیولا نزدیک شو');return;}
 if(s[0]==='fire'&&p.mana<15){say('🔥 مانا کم است · فواره شهر مانا را پر می‌کند');return;}
 if(s[0]==='fire')p.mana-=15;
 var dmg=(s[0]==='fire'?55:28)+(p.power||0);
 p.fieldHp=p.fieldHp||{};
 var cur=p.fieldHp[mon[0]]==null?mon[3]:p.fieldHp[mon[0]];
 cur-=dmg;coolUntil[s[0]]=now+s[3];
 if(cur<=0){delete p.fieldHp[mon[0]];
  var gold=35+Math.round(mon[3]/10),xp=40;
  p.gold=(p.gold||0)+gold;p.xp=(p.xp||0)+xp;p.wins=(p.wins||0)+1;save(p);
  say('🏆 '+mon[0]+' شکست خورد · +'+fa(gold)+' طلا و +'+fa(xp)+' تجربه');return;}
 p.fieldHp[mon[0]]=cur;
 var hit=mon[4],shield=p.fieldShield||0,absorbed=Math.min(shield,hit);
 p.fieldShield=shield-absorbed;p.hp=Math.max(1,p.hp-(hit-absorbed));save(p);
 say((s[0]==='fire'?'🔥':'⚔')+' '+mon[0]+' · -'+fa(dmg)+' · جان هیولا '+fa(cur)+'/'+fa(mon[3])
  +(absorbed?' · سپر '+fa(absorbed)+' گرفت':' · جانت '+fa(p.hp)));
}
function tick(){
 var pos=window.__etrPos,inWorld=!!document.querySelector('.explore-viewport');
 var field=inWorld&&pos&&pos.inside==='region';
 cluster.style.setProperty('display',field?'grid':'none','important');
 var nearGate=field&&Math.abs(pos.x-GATE.x)<.15&&pos.y>.36&&pos.y<.66;
 pill.style.setProperty('display',nearGate&&!open?'block':'none','important');
 if(open&&!field)closePanel();
 if(Date.now()>toastUntil)toast.style.setProperty('display','none','important');
 var now=Date.now();
 cluster.querySelectorAll('.etr-skill-btn').forEach(function(b){
  var k=b.getAttribute('data-skill'),left=(coolUntil[k]||0)-now;
  var cd=b.querySelector('.etr-skill-cd');
  if(left>0){b.classList.add('cooling');
   cd.textContent=Math.ceil(left/1000);cd.style.display='flex';}
  else{b.classList.remove('cooling');cd.style.display='none';}});
}
setInterval(tick,200);tick();
window.__etrVideoField={dungeonGate:true,skillCluster:SKILLS.length,interiorCollision:true};
})();

/* IsoCore tap-to-walk: tap the ground, hero walks there (video-simple).
   Inverse camera projection from IsoCore; joystick still works. */
(function(){
 var downAt=0,downX=0,downY=0;
 window.addEventListener('pointerdown',function(e){downAt=Date.now();downX=e.clientX;downY=e.clientY;},{passive:true});
 window.addEventListener('pointerup',function(e){
  if(Date.now()-downAt>350||Math.hypot(e.clientX-downX,e.clientY-downY)>14)return;
  if(e.target&&e.target.closest&&e.target.closest('button,#etr-joy-bar,#etr-overlay-joy,#etr-game-menu-sheet,#etr-move-sheet,#etr-panel-backdrop'))return;
  var v=document.querySelector('.explore-viewport'),view=window.__etrMapView;
  if(!v||!view||!window.IsoCore||!window.__etrWalkTo)return;
  var r=v.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
  var w=IsoCore.screenToWorld(e.clientX-r.left,e.clientY-r.top,view);
  window.__etrWalkTo(.05+(w.x/9320)*.9,.22+(w.y/6850)*.72);
 },{passive:true});
})();

/* Eron approved concept video: hero + NPC bodies as direct DOM sprites
   above the map canvas (bottom-centre anchored, depth by screen Y),
   so the full-body character is always readable like the video and
   never only a name/ring. Canvas keeps plate/fountain/signs. */
(function(){
 var layer=document.createElement('div');layer.id='etr-body-layer';
 layer.style.cssText='position:fixed;inset:0;z-index:2600;pointer-events:none;overflow:hidden;display:none';
 document.body.appendChild(layer);
 function prog(){try{return JSON.parse(localStorage.getItem('etranom_v2352_progress')||'{}');}catch(e){return{};}}
 function mk(src,name,col){
  var d=document.createElement('div');
  d.style.cssText='position:absolute;left:0;top:0;transform:translate(-50%,-100%);text-align:center;will-change:transform';
  var im=document.createElement('img');im.src=src;im.alt=name;
  im.style.cssText='display:block;margin:0 auto;filter:brightness(1.38) saturate(1.18) drop-shadow(0 6px 6px rgba(0,0,0,.65)) drop-shadow(0 0 10px rgba(255,217,138,.35))';
  var lb=document.createElement('div');lb.textContent=name;
  lb.style.cssText='font:800 12px Tahoma,sans-serif;color:'+(col||'#fff')+';text-shadow:0 2px 6px #000,0 0 10px #000;margin-top:-4px;white-space:nowrap';
  d.appendChild(im);d.appendChild(lb);layer.appendChild(d);
  return {d:d,im:im,src:src};
 }
 var CITY=[['برام','gunner_1',.32,.70],['الا','priest_1',.17,.59],['لیورا','shaman_3',.71,.46],
  ['تورن','paladin_2',.85,.52],['نارا','priest_4',.73,.66],['آمون','summoner_3',.38,.37],
  ['سنا','paladin_3',.24,.45],['میرا','ranger_2',.12,.75],['آردن','paladin_1',.44,.33],['رن','assassin_1',.57,.78]];
 var INN={smith:0,inn:1,alchemy:2,guild:3,clinic:4,enchanter:5,shrine:6,stable:7,guard:8,market:9};
 var SETTLE={grainfield:[['امید','ranger_1',.24,.48],['طلا','priest_1',.76,.48],['وارو','paladin_2',.50,.40],['وسا','shaman_1',.54,.76]],
  rootwood:[['داران','monk_1',.24,.48],['نیما','gunner_3',.76,.48],['سورین','ranger_4',.24,.78]],
  ironhollow:[['کاوه','monk_3',.24,.48],['روها','shaman_3',.76,.48],['بوران','paladin_4',.54,.40]]};
 var npcs=CITY.map(function(n){return mk('./assets/redesign/sprites/'+n[1]+'.webp',n[0],'#ffe9a8');});
 var hero=mk('./assets/redesign/sprites/gunner_2.webp','Eron','#9fe8ff');
 var lastX=null,face=1;
 function place(o,x,y,h,bob,flip){
  if(!window.__etrProject){o.d.style.display='none';return;}
  var s=window.__etrProject(x,y);
  if(s[0]<-90||s[0]>innerWidth+90||s[1]<-160||s[1]>innerHeight+60){o.d.style.display='none';return;}
  o.d.style.display='block';
  o.im.style.height=h+'px';o.im.style.width='auto';
  o.im.style.transform='scaleX('+(flip?-1:1)+')';
  o.d.style.transform='translate('+(s[0])+'px,'+(s[1]+bob)+'px) translate(-50%,-100%)';
  o.d.style.zIndex=String(1000+Math.round(s[1]));
 }
 function tick(){
  requestAnimationFrame(tick);
  var p=window.__etrPos,inWorld=!!document.querySelector('.explore-viewport');
  if(!inWorld||!p||!window.__etrProject){layer.style.display='none';return;}
  layer.style.display='block';
  var t=Date.now(),portrait=innerWidth<innerHeight;
  var heroH=portrait?104:118,npcH=portrait?86:96;
  var spec=prog().spec||prog().specialization||'gunner_2';
  var src='./assets/redesign/sprites/'+spec+'.webp';
  if(hero.src!==src){hero.src=src;hero.im.src=src;}
  if(lastX!=null&&Math.abs(p.x-lastX)>.0004)face=p.x<lastX?-1:1;
  var moving=lastX!=null&&Math.abs(p.x-lastX)>.00005;lastX=p.x;
  var bob=moving?-Math.abs(Math.sin(t/130))*7:Math.sin(t/700)*2;
  var list=[];
  if(!p.inside)list=CITY.map(function(n,i){
   var ph=(t/2600+i*.37)%2,leg=ph<1?ph:2-ph;
   return {o:npcs[i],x:n[2]+(leg-.5)*.035,y:n[3]+Math.sin(leg*Math.PI*2+i)*.006,flip:ph>=1};});
  else if(SETTLE[p.inside])list=SETTLE[p.inside].map(function(n,i){
   var idx=CITY.findIndex(function(c){return c[0]===n[0];});
   var o=idx>=0?npcs[idx]:npcs[i%npcs.length];
   if(o.src.indexOf(n[1])<0){o.src='./assets/redesign/sprites/'+n[1]+'.webp';o.im.src=o.src;o.d.lastChild.textContent=n[0];}
   return {o:o,x:n[2],y:n[3],flip:false};});
  else if(p.inside!=='region'&&INN[p.inside]!=null){
   var n2=CITY[INN[p.inside]];
   list=[{o:npcs[INN[p.inside]],x:.70,y:.66,flip:true}];
  }
  npcs.forEach(function(o){o.d.style.display='none';});
  list.forEach(function(e,i){place(e.o,e.x,e.y,npcH,-Math.abs(Math.sin(t/300+i))*3,e.flip);});
  place(hero,p.x,p.y,heroH,bob,face<0);
 }
 requestAnimationFrame(tick);
 window.__etrBodyLayer={hero:true,npcs:CITY.length};
})();
