/* v959 fallback if core helpers are absent (tests/partial load) */
if(typeof canonicalPlots959!=='function'){
  var canonicalPlots959=function(d){var out=[];
    for(var q=0;q<5;q++){var c1=(d*3+q*7)%10;
      out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
  var activePlots959=function(d){return canonicalPlots959(d)};
  var emptyPlots959=function(d){return canonicalPlots959(d)
    .filter(function(p){return !(typeof outsidePlots!=='undefined'&&
      outsidePlots.some(function(v){
        return v.district===d&&v.plot===p}))})};
  var quarterPlots959=function(d,q){return canonicalPlots959(d)
    .filter(function(p){return p>(q-1)*20&&p<=q*20})};
  var emptyQuarterPlots959=function(d,q){
    return emptyPlots959(d).filter(function(p){
      return p>(q-1)*20&&p<=q*20})};
}
/* v958 connected distinct districts: four decorative
   houses (districts 2 and 9) had their base in the lake, so
   v951 draw-dropped them while collision stayed, and the
   district-1 avenue neighbours homed in the lake. Houses now
   step to the dry shore on the same street (still ten
   visually distinct houses per district) and neighbours
   home on dry ground. Near-solid keeping widened to 480px:
   the depth chain is cached per 160px hero cell, so a solid
   kept only within 240px could enter collision range inside
   one cell while the cached list still dropped it.
   v957 connected distinct districts: the piece table held
   the Rootwood carpenter twice (slots 7 and 19), so districts
   4/6/8 repeated the same visual house despite unique slot
   indexes; slot 19 is now the measured Grainfield granary.
   Court/garden layout also varies by district (ordered, soft,
   lanes/entrances/street centres open), and this first detail
   layer never budget-drops a solid house/NPC near the hero.
   v956 connected distinct districts: each district's ten
   decorative houses are ten different real city/settlement
   pieces in a district-specific order (no repeated house in
   a district, neighbouring districts never share the same
   sequence), like the three settlements each have their own
   buildings. Identity courts/gardens keep the district set.
   v954 connected districts: candidates946 only ever took
   the hero's own district row, so at the horizontal border
   the facing district's ten houses, courts, gardens and
   neighbours vanished (and lost collision) instead of the
   two distinct districts meeting like the settlements.
   Near the border both rows are candidates now; courts and
   promenade inherit this through base946.candidates.
   v946 outside city exactly like Ash City, rich not crowded.
   Eron: outside felt crowded yet simple; add many NPCs,
   decorative buildings and decorative things, full of detail
   exactly like the city. This stage composes the city method
   at quarter scale instead of scattering more simple shapes:
   - every one of the 50 quarters gains two decorative public
     buildings (100 total) fronting its north/south residential
     streets, cut from the actual Ash City / Grainfield /
     Rootwood / Ironhollow masterpiece plates at city scale,
     each a separate depth entity with contact shadow, gold
     entrance ring, label and drawn front-band collision with
     the entrance notch open;
   - each building has a small city court (lantern, flower,
     bench, barrel as separate depth entities, footprint
     collision only, street centre and paths around open);
   - avenue and street verges gain ordered city garden rows
     (flower/bush/grass/pebbles, soft, no collision) between
     the existing avenue/street entities, never on the road
     centre, plot gates or in water;
   - two named living neighbours stroll each quarter avenue
     (100 total) with the same anime NPC family/scale as the
     city, body collision and talk on the EXISTING interact
     button; decorative buildings open a viewing panel on the
     same button. No extra HUD/menu button, no new state/SQL,
     SQL through v784 not rerun, rich-city v291 NOT applied,
     Eron resources untouched.
   FPS: candidates are analytic (hero district/quarter +-1,
   neighbouring district only at a border), entities are
   precomputed once, and the near set is priority-capped
   (buildings/NPCs first, courts next, garden rows last), so
   detail never becomes the v944 crowd. */
(function(){
  const hearts=window.__outsideQuarterHearts913;
  const quarters=window.__outsideDistrictQuarters912;
  const PIECES946=[
    ['root',[145,195,545,565],.80],
    ['grain',[395,775,655,995],.65],
    ['grain',[1025,465,1375,745],.31],
    ['root',[825,795,1185,1085],.53],
    ['root',[635,85,985,365],.36],
    ['grain',[245,25,595,505],.60],
    ['iron',[225,105,595,505],.62],
    ['root',[185,605,545,945],.75],
    ['grain',[945,915,1335,1185],.24],
    ['iron',[165,795,525,1105],.54],
    ['city',[315,175,575,390],.50],
    ['city',[880,170,1135,390],.47],
    ['root',[975,205,1325,505],.39],
    ['iron',[755,85,1025,305],.48],
    ['city',[835,675,1040,900],.50],
    ['iron',[1005,235,1375,565],.61],
    ['city',[205,870,435,1045],.48],
    ['grain',[875,145,1245,475],.57],
    ['iron',[785,675,1325,1165],.16],
    ['grain',[105,445,385,765],.54]]; /* v957 granary, no duplicate carpenter */
  const FIRST946=['مهرآوا','کیانمهر','رها','سامان','ترانه',
    'بهارک','دریا','پارسا','یاسمن','فرهاد','شیرین','کوروش',
    'لیلا','رستم','آناهیتا','بهمن','نیلوفر','آریا','سارا','مهر'];
  const EPITHET946=['بیدرود','شکوفه','آهن‌تپه','خرابه','خرمن',
    'نمک‌ساحل','آسیاب','دیده‌بان','بلور','تاج'];
  const ROLES946=['باغبان خیابان محله','چراغ‌بان خانه‌باغ',
    'همسایه آلاچیق محله','خبررسان بازارچه','نگهبان باغچه‌ها'];
  const LINES946=[
    'خیابان محله را مثل خیابان‌های شهر نگه می‌داریم؛ چراغ و نیمکت و گل، ولی راه همیشه باز است.',
    'خانه‌باغ و آلاچیق برای نشستن همسایه‌هاست؛ تالار محله کارهای ثبت و ساخت را انجام می‌دهد.',
    'هر محله ساختمان تزئینی و باغچه خودش را دارد، همان‌طور که هر ساختمان شهر حیاط خودش را دارد.',
    'اگر قطعه خالی می‌خواهی، از تالار محله بپرس؛ اینجا فقط برای گشت و گفت‌وگوست.'];
  function heart946(d,q){
    return hearts?hearts.heart(d,q):
      {x:districtRect(d).x+(q%2?760:3336),
       y:districtRect(d).y+1140+(q-1)*1760};
  }
  function quarterName946(d,q){
    return quarters?quarters.names[d-1][q-1]:'محله '+fa(q);
  }
  function building946(d,q,side){
    const r=districtRect(d),h=heart946(d,q);
    const north=side<0;
    /* v956 each district distinct like a settlement: slot
       0..9 maps through step 7 modulo 20, so the ten houses
       are ten different pieces and the sequence shifts by
       district; no house repeats inside a district. */
    const slot956=(q-1)*2+(north?0:1);
    const specIndex956=(d*3+slot956*7)%PIECES946.length;
    const spec=PIECES946[specIndex956];
    const box=spec[1],aspect=(box[3]-box[1])/(box[2]-box[0]);
    /* v983 exact scale of the piece's own city/settlement
       plate; fixed 368px width upscaled small city pieces
       into blurry simple paintings */
    const sc983=spec[0]==='city'?[2048/1388,2000/1361]:
      [2048/1440,2027/1424];
    const w=(box[2]-box[0])*sc983[0],hh=w*aspect; /* v988 exact native city/settlement scale, no clamp */
    const x=r.x+(north?Math.min(1670,1840-w/2):Math.max(2390,2256+w/2)); /* v988 native width keeps avenue/lane open */
    let baseY=h.y+side*880+150;
    if(typeof outInWater==='function'&&outInWater(x,baseY))
      for(const dy958 of[110,-110,170,-170,230,-230])
        if(!outInWater(x,baseY+dy958)){baseY+=dy958;break}
    return{district:d,quarter:q,side,north,spec,specIndex956,x,baseY,w,h:hh,
      name:(north?'خانه‌باغ ':'آلاچیق ')+quarterName946(d,q),
      ring:{x:x+(spec[2]-.5)*w,y:baseY+42}};
  }
  /* v953 each district distinct like the three settlements:
     court and garden detail uses that district identity set
     (same sets as v911 entrance avenues), never one identical
     lantern/flower/bench/barrel court in all ten districts. */
  const ID953=[['oak','flower','stone','grass'],
    ['flower','oak','grass','stone'],
    ['stone','log','stump','lantern'],
    ['stone','stump','lantern','bush'],
    ['flower','grass','fence','log'],
    ['stone','barrel','lantern','grass'],
    ['oak','grass','log','flower'],
    ['stone','lantern','pine','fence'],
    ['flower','stone','grass','lantern'],
    ['lantern','flower','stone','bench']];
  const SIZE953={oak:150,pine:145,stone:92,log:104,stump:82,
    bush:84,fence:104,lantern:92,bench:84,barrel:56,
    flower:78,grass:72,pebbles:64};
  function court946(b){
    const id=ID953[b.district-1];
    /* v957 district layout, ordered like a settlement court:
       width/depth pattern differs per district, entrance and
       inter-house lanes stay clear, all detail soft */
    const dx957=b.w/2+72+((b.district-1)%3)*12; /* v983 court clear of exact-scale facade */
    const dy957=46+((b.district-1)%4)*6;
    const defs=[[id[3],-dx957,dy957,SIZE953[id[3]],0],
      [id[0],dx957,dy957,SIZE953[id[0]],0],
      [id[1],-dx957,dy957+50,SIZE953[id[1]],0],
      [id[2],dx957,dy957+50,SIZE953[id[2]],0]]; /* v952 court detail soft: drawn detail never an invisible wall */
    return defs.map((p,i)=>({type:p[0],x:b.x+p[1],
      y:b.baseY+p[2],size:p[3],r:p[4],
      seed:b.district*4109+b.quarter*431+
        (b.north?0:97)+i*41,district:b.district,
      quarter:b.quarter,court:true}));
  }
  function garden946(d,q){
    const r=districtRect(d),h=heart946(d,q),out=[];
    const types=ID953[d-1]; /* v953 district identity garden */
    const dir=h.x<r.x+2030?1:-1;
    [.08,.28,.48,.68,.88].forEach((f,i)=>{
      for(const s of[-1,1]){
        if(f===.48&&s>0)return; /* hall forecourt stays open */
        const px=h.x+dir*1270*f,
          py=h.y+s*(108+((d+q)%3)*12); /* v957 district garden depth */
        if(typeof outInWater==='function'&&outInWater(px,py))
          return;
        const type=types[(i+(s>0?1:0)+q)%4];
        out.push({type,x:px,y:py,
          size:Math.min(96,SIZE953[type]||78),r:0,
          seed:d*5209+q*521+i*43+s,district:d,quarter:q});
      }
    });
    for(const side of[-1,1]){
      const sy=h.y+side*880;
      [890,1650,2410,3170].forEach((off,i)=>{
        const s=(i+q+(side>0?1:0))%2?1:-1;
        for(const ss of[s,-s]){
          if(ss!==s&&i%2)return; /* ordered, not a hedge wall */
          const px=r.x+off,
            py=sy+ss*(92+((d-1)%3)*12); /* v957 verge depth by district */
          if(typeof outInWater==='function'&&outInWater(px,py))
            return;
          const type=types[(i+(ss>0?2:0)+q)%4];
          out.push({type,x:px,y:py,
            size:Math.min(92,SIZE953[type]||76),r:0,
            seed:d*6101+q*613+(side>0?71:0)+i*47+ss,
            district:d,quarter:q});
        }
      });
    }
    return out;
  }
  function neighbour946(d,q,k){
    const r=districtRect(d),h=heart946(d,q);
    const i=(d-1)*5+(q-1),dir=h.x<r.x+2030?1:-1;
    const waterAvenue=(d===1||d===7)&&q===1;
    let home=waterAvenue?r.x+2030:(h.x+r.x+2030)/2;
    let homeY=waterAvenue?h.y-768:h.y+(k?-112:112);
    if(typeof outInWater==='function'&&outInWater(home,homeY)){
      outer958:for(const dy958 of[-260,260,-380,380,-500,500])
        for(const dx958 of[0,220,-220,440,-440])
          if(!outInWater(home+dx958,homeY+dy958)){
            home+=dx958;homeY+=dy958;break outer958;
          }
    }
    const name=FIRST946[(i*2+k)%20]+' '+EPITHET946[d-1];
    const role=ROLES946[(i+k)%ROLES946.length];
    if(typeof SETTLE_ROW!=='undefined')
      SETTLE_ROW[name+' — '+role]=(i*2+k)%10;
    return{b:{id:'outside-city-detail-'+d+'-'+q+'-'+k,
        name:quarterName946(d,q),npc:name+' — '+role,
        icon:'🧑',acc:'#ffe9a8',infoOnly:true,desc:role},
      scene:'outside',district:d,quarter:q,slot:k,
      person:name,role,x:home,y:homeY,home,homeY,
      t:(i*2+k)*1.37,phase:(i+k)%7,px:home,py:homeY,
      dir:dir*(k?-1:1),seed:hash(d*101+q*17+k*31,946),
      tempo:.92+((i+k)%5)*.03,range:330};
  }
  const QUARTERS946=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
    const buildings=[building946(d,q,-1),building946(d,q,1)];
    QUARTERS946.push({district:d,quarter:q,buildings,
      courts:buildings.flatMap(court946),
      garden:garden946(d,q),
      neighbours:[neighbour946(d,q,0),neighbour946(d,q,1)]});
  }
  function candidates946(px,py){
    const col=Math.min(4,Math.max(0,Math.floor(px/(OUT_W/5))));
    const row=py<OUT_H/2?0:1,cols=[col],rows=[row];
    const localX=px-col*(OUT_W/5);
    if(localX<1100&&col>0)cols.push(col-1);
    if(localX>OUT_W/5-1100&&col<4)cols.push(col+1);
    /* v954 districts connected: near the horizontal border
       the facing row's houses/courts/gardens/neighbours are
       candidates too, drawn and solid, never a seam */
    if(Math.abs(py-OUT_H/2)<1100)rows.push(1-row);
    const out=[];
    for(const rw of rows)for(const c of cols){
      const d=rw*5+c+1,r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        out.push(QUARTERS946[(d-1)*5+qq-1]);
    }
    return out;
  }
  function plate946(key){
    if(key==='city')return typeof outGatePlate859!=='undefined'?
      outGatePlate859:null;
    if(key==='grain')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.grain:null;
    if(key==='iron')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.iron:null;
    return typeof outRealPlates866!=='undefined'?
      outRealPlates866.root:null;
  }
  function drawBuilding946(b){
    const img=plate946(b.spec[0]);
    if(img&&typeof plateReady==='function'&&plateReady(img)){
      x.save();x.fillStyle='rgba(20,26,12,.22)';
      x.beginPath();
      x.ellipse(b.x+8,b.baseY+5,b.w*.38,11,0,0,7);x.fill();
      /* v950 tight contact shadow at the real base */
      x.restore();
      if(typeof drawRealPiece866==='function')
        drawRealPiece866(img,b.spec[1],b.x,b.baseY,b.w);
    }else if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt('stone',b.x-62,b.baseY,86,b.district*31);
      drawEnvSpriteAt('lantern',b.x+62,b.baseY,96,b.quarter*37);
    }
    const near950=window.__nearestDecor950&&
      Math.abs(window.__nearestDecor950.x-b.x)<2&&
      Math.abs(window.__nearestDecor950.y-b.baseY)<2;
    if(near950){ /* v950 one focused city building, not every facade */
      x.save();
      x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
      x.beginPath();x.ellipse(b.ring.x,b.ring.y,50,15,0,0,7);
      x.stroke();
      x.strokeStyle='#ffd75e';x.lineWidth=3.4;
      x.beginPath();x.ellipse(b.ring.x,b.ring.y,50,15,0,0,7);
      x.stroke();x.restore();
    }
    if(near950&&typeof label==='function')
      label(b.x,b.baseY-b.h-14,'🏡 '+b.name,'#ffe9a8',22,true);
  }
  function compass946(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function occupancy946(d,q){
    const lo=(q-1)*20+1,hi=q*20;
    const plots=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const occupied=plots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyQuarterPlots959(d,q)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    return{lo,hi,occupied,houses,nearest,district:d,quarter:q,empty959:emptyQuarterPlots959(d,q).length};
  }
  function panelBuilding946(b){
    const o=occupancy946(b.district,b.quarter);
    const h=heart946(b.district,b.quarter);
    const mine=typeof myPlot==='function'?myPlot():null;
    openPanel('<h2>🏡 '+b.name+'</h2>'+
      '<div class="sub">ساختمان تزئینی محله '+fa(b.quarter)+
      ' — '+quarterName946(b.district,b.quarter)+
      ' در منطقه خانه '+fa(b.district)+'، '+
      DISTRICTS[b.district-1][0]+
      '؛ کنار خیابان '+(b.north?'شمالی':'جنوبی')+
      ' محله، با حیاط چراغ و نیمکت و گل مثل ساختمان‌های شهر. '+
      'اینجا فقط برای گشت و نشستن است و چیزی خرج یا ساخته نمی‌شود.</div>'+IT+
      'زمین‌های فعال محله: <b>'+quarterPlots959(o.district,o.quarter).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(o.occupied.length)+
      ' از '+fa(quarterPlots959(o.district,o.quarter).length)+'</b> — خانه: <b>'+fa(o.houses)+'</b> — خالی: <b>'+
      fa(o.empty959)+'</b>'+
      (o.nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(o.nearest)+'</b> ('+
        compass946(plotPos(b.district,o.nearest).x,
          plotPos(b.district,o.nearest).y)+')':'')+
      (mine?'<br>قطعه تو: <b>'+DISTRICTS[mine.district-1][0]+
        ' — قطعه '+fa(mine.plot)+'</b>':
        '<br>هنوز قطعه‌ای نداری.')+
      '<br>قلب محله: '+compass946(h.x,h.y)+
      '<br>تالار محله روی خیابان اصلی همین محله است؛ ثبت قطعه و راهنمای ساخت خانه آنجاست.'+
      '<br>میدان مرکزی و بازارچه: '+compass946(OUT_W/2,OUT_H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass946(OUT_W/2+820,OUT_H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass946(OUT_W/2,OUT_H-420)+'</div>'+closeBtn);
  }
  function panelNeighbour946(n){
    const o=occupancy946(n.district,n.quarter);
    const day=Math.floor((Date.now()+3.5*3600*1000)/86400000);
    const line=LINES946[(day+n.district+n.quarter+n.slot)%
      LINES946.length];
    openPanel('<h2>🧑 '+n.person+' — '+n.role+'</h2>'+
      '<div class="sub">«'+line+'»</div>'+IT+
      'محله '+fa(n.quarter)+' — '+
      quarterName946(n.district,n.quarter)+
      '، منطقه خانه '+fa(n.district)+'، '+
      DISTRICTS[n.district-1][0]+
      '<br>قطعه گرفته‌شده: <b>'+fa(o.occupied.length)+
      ' از '+fa(quarterPlots959(o.district,o.quarter).length)+'</b> — خانه: <b>'+fa(o.houses)+'</b> — خالی: <b>'+
      fa(o.empty959)+'</b>'+
      (o.nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(o.nearest)+'</b>':'')+
      '<br>خانه‌باغ و آلاچیق محله کنار خیابان‌های شمالی و جنوبی‌اند؛ تالار محله روی خیابان اصلی است.</div>'+
      closeBtn);
  }
  const prevDepth946=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth946?prevDepth946():[];
    if(scene!=='outside')return out;
    const cand=[];
    for(const qq of candidates946(hero.x,hero.y)){
      for(const b of qq.buildings)
        if(Math.abs(hero.x-b.x)<1100&&
           Math.abs(hero.y-b.baseY)<1100)
          cand.push({p:0,d:dist(hero.x,hero.y,b.x,b.baseY),
            y:b.baseY,x:b.x,piece:true,f:()=>drawBuilding946(b)});
      if(typeof drawNpc==='function')
        for(const n of qq.neighbours){
          const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
          if(Math.abs(hero.x-n.x)<1100&&
             Math.abs(hero.y-n.y)<1100)
            cand.push({p:-1,d:dist(hero.x,hero.y,n.x,n.y),
              y:n.y,x:n.x,piece:true,f:()=>drawNpc(n)});
        }
      if(typeof drawEnvSpriteAt==='function'){
        for(const p of qq.courts)
          if(Math.abs(hero.x-p.x)<1100&&
             Math.abs(hero.y-p.y)<1100)
            cand.push({p:1,d:dist(hero.x,hero.y,p.x,p.y),
              y:p.y,x:p.x,piece:true,
              f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
        for(const p of qq.garden)
          if(Math.abs(hero.x-p.x)<1100&&
             Math.abs(hero.y-p.y)<1100)
            cand.push({p:2,d:dist(hero.x,hero.y,p.x,p.y),
              y:p.y,x:p.x,piece:true,
              f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
      }
    }
    const cap=(typeof perfScale!=='undefined'&&perfScale<.42)?14:
      (typeof perfScale!=='undefined'&&perfScale<.62)?20:28; /* v949 declutter: three layers share one scene */
    cand.sort((a,b)=>a.p-b.p||a.d-b.d);
    /* v957 invisible-wall root: at low perf the NPC-first cap
       could fill before the nearest solid house, whose
       collision stayed while its body vanished. Solid house/
       NPC within 240px is never dropped by this first layer. */
    const kept957=cand.filter(e=>e.p<=0&&e.d<480); /* v958 cell-cache safe */
    const rest957=cand.filter(e=>!(e.p<=0&&e.d<480));
    for(const e of kept957.concat(
      rest957.slice(0,Math.max(0,cap-kept957.length))))
      out.push({y:e.y,x:e.x,piece:true,prio949:e.p,f:e.f});
    return out;
  };
  const prevSolid946=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      for(const qq of candidates946(px,py)){
        for(const b of qq.buildings){
          if(Math.abs(px-b.x)<b.w*.42&&py>b.baseY-46&&
             py<b.baseY+8&&
             !(Math.abs(px-b.ring.x)<38&&py>b.baseY-18))
            return true;
        }
        for(const p of qq.courts)
          if(p.r>0&&Math.abs(px-p.x)<70&&
             Math.abs(py-p.y)<70&&
             dist(px,py,p.x,p.y)<p.r)return true;
        for(const n of qq.neighbours){
          if(Math.abs(px-n.home)>380||
             Math.abs(py-n.homeY)>90)continue;
          const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
          if(dist(px,py,n.x,n.y)<21)return true;
        }
      }
    }
    return prevSolid946(px,py);
  };
  const prevNear946=findNear,prevInteract946=interact;
  findNear=function(){
    const prev=prevNear946();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&!['plot','outsideQuarter912',
        'outsideQuarterHeart913','outsideEntrance911',
        'outsideQuarterStreet916'].includes(prev.type))
      return prev;
    let best=null,bd=1e18;
    for(const qq of candidates946(hero.x,hero.y)){
      for(const n of qq.neighbours){
        const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
        const dd=dist(hero.x,hero.y,n.x,n.y);
        if(dd<190&&dd<bd){
          bd=dd;best={type:'outsideCityDetailNpc946',
            neighbour:n,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.person};
        }
      }
      for(const b of qq.buildings){
        const dd=dist(hero.x,hero.y,b.ring.x,b.ring.y);
        if(dd<180&&dd<bd){
          bd=dd;best={type:'outsideCityDetailBuilding946',
            building:b,x:b.ring.x,y:b.ring.y,
            label:'✋ '+b.name};
        }
      }
    }
    if(!best)return prev;
    if(prev&&dist(hero.x,hero.y,prev.x,prev.y)<=bd-24)
      return prev;
    return best;
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideCityDetailNpc946'){
      hero.actionT=.45;panelNeighbour946(near.neighbour);return;
    }
    if(near&&near.type==='outsideCityDetailBuilding946'){
      hero.actionT=.45;panelBuilding946(near.building);return;
    }
    return prevInteract946();
  };
  window.__outsideCityDetail946={
    districts:10,quartersPerDistrict:5,quarters:50,
    decorativeBuildingsPerQuarter:2,decorativeBuildings:100,
    actualCitySettlementPieces:true,courtPropsPerBuilding:4,
    courtProps:400,gardenRows:true,
    gardenProps:QUARTERS946.reduce((a,q)=>a+q.garden.length,0),
    neighboursPerQuarter:2,neighbours:100,
    neighbourTalk:true,buildingPanel:true,
    depthEntities:true,footprintCollision:true,
    entranceNotchOpen:true,roadCentreOpen:true,
    plotGatesOpen:true,analyticCandidates:true,districtIdentityCourts:true,
    districtIdentityGardens:true,borderCandidatesBothRows:true,
    decorativeHousesPerDistrict:10,
    uniqueHousesPerDistrict:true,districtHouseSequence:true,
    visuallyUniqueHouses957:true,districtCourtLayout957:true,
    housesDryShore958:true,neighboursDry958:true,
    nearSolid480958:true,
    districtGardenLayout957:true,nearSolidKept957:true,
    pieces946:PIECES946,
    nearPriorityCap:28,extraButton:false,newSql:false,
    richCityV291Applied:false,building:building946,
    neighbour:neighbour946,quarters946:QUARTERS946,
    candidates:candidates946};
})();
