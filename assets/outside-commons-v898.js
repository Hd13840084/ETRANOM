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
/* v898 outside-city superb completion: every housing district gains
   a real neighbourhood common at its central lane crossing, not
   only plots, a warden and a landmark. Ten physical commons use
   approved separate env sprites (identity tree/stone, bench,
   lantern, barrel/log and soft flower/grass) as near-only depth
   entities with exact footprint collision; the crossing centre,
   horizontal lane, vertical lane, plot fences/gates and water stay
   open. Standing in the common and using the EXISTING interact
   button opens its neighbourhood board: Tehran-day note, district
   occupancy/houses/empty plots, nearest empty plot, own plot,
   five-stage house flow and walking directions to landmark,
   warden, plaza, workshop and return gate. Viewing spends and
   changes nothing. Static detail is built once into a spatial
   grid (FPS). No extra HUD/menu button, no new state, no new SQL.
   Rich-city v291 NOT applied. */
(function(){
  const COMMON898=[
    ['🌲 میدان محله جنگل و دریاچه','oak','log',
      'صبح کنار اسکله آرام است؛ ساکن‌ها پیش از بازارچه در میدان محله جمع می‌شوند.'],
    ['🌸 میدان محله آبشار و باغ','oak','bench',
      'بوی شکوفه تا گذر مرکزی می‌رسد؛ باغ و آبشار شمال همین منطقه‌اند.'],
    ['⛏️ میدان محله تپه و معدن','pine','stone',
      'سنگ و ابزار ساخت از معدن همین منطقه و آیرونهالو می‌آید؛ مسیر دور معدن باز است.'],
    ['🗿 میدان محله خرابه و غار','burnt','stone',
      'حیاط خانه‌ها از بیرون قابل بازدید است؛ خرابه و غار نشانه شمالی منطقه‌اند.'],
    ['🌾 میدان محله دشت و مزرعه','oak','barrel',
      'ردیف‌های کشت قابل راه‌رفتن‌اند و انبار مزرعه ورودی باز دارد.'],
    ['⛵ میدان محله ساحل و اسکله','pine','barrel',
      'دریا شرق آخرین حصار است؛ عرشه بندر قابل راه‌رفتن و بدنه قایق‌ها جامد است.'],
    ['🌾 میدان محله رود و آسیاب','oak','log',
      'عرشه پل رود قابل راه‌رفتن و نرده‌هایش جامد است؛ ورودی آسیاب باز می‌ماند.'],
    ['🗼 میدان محله برج دیده‌بانی','pine','stone',
      'پایه برج جامد و مسیر دورش باز است؛ نگهبان و سنگ راهنما در گذر اصلی‌اند.'],
    ['🔮 میدان محله باغ نورانی','burnt','stone',
      'پایه بلورها جامد و مسیر میان آن‌ها باز است؛ حوض آسمانی جنوب منطقه است.'],
    ['👑 میدان محله تاج خاکستر','burnt','lantern',
      'تاج خاکستر نشانه پایانی بیرون شهر است و ورودی جلوی آن همیشه باز می‌ماند.']
  ];
  const DAY898=[
    'امروز ساکن‌ها خبر قطعه‌های خالی و خانه‌های تازه را در میدان محله می‌گویند.',
    'امروز دارا نجار و مهرا معمار در کارگاه شرق دروازه برگشت نقشه خانه می‌دهند.',
    'امروز بازارچه میدان مرکزی برای هر ده منطقه باز است.',
    'امروز حیاط خانه‌های ساخته‌شده چراغ و گل تازه گرفته‌اند.',
    'امروز نگهبان منطقه نزدیک‌ترین قطعه خالی را از سنگ راهنما نشان می‌دهد.'
  ];
  const R898={oak:24,pine:22,burnt:24,bench:30,barrel:22,
    lantern:15,stone:22,log:34,flower:0,grass:0,pebbles:0};
  const SIZE898={oak:150,pine:150,burnt:150,bench:92,barrel:76,
    lantern:86,stone:82,log:96,flower:78,grass:76,pebbles:74};
  const centre898=d=>{
    const r=districtRect(d);
    return{x:r.x+2030,y:r.y+4660};
  };
  let static898=null,grid898=null;
  function add898(out,type,x,y,seed){
    out.push({type,x:Math.round(x),y:Math.round(y),
      size:SIZE898[type]||84,r:R898[type]||0,seed:seed||0});
  }
  function build898(){
    if(static898)return static898;
    const out=[];
    for(let d=1;d<=10;d++){
      const c=centre898(d),info=COMMON898[d-1];
      /* central horizontal lane between plot rows 4 and 5:
         furniture flanks the crossing, centre and both lanes open */
      add898(out,info[1],c.x-360,c.y-90,d*1000+11);
      add898(out,info[2],c.x+360,c.y-90,d*1000+13);
      add898(out,'bench',c.x-180,c.y+110,d*1000+17);
      add898(out,'lantern',c.x+180,c.y+110,d*1000+19);
      add898(out,'grass',c.x-90,c.y-150,d*1000+23);
      add898(out,'pebbles',c.x+90,c.y-150,d*1000+29);
      add898(out,'flower',c.x,c.y+150,d*1000+31);
    }
    static898=out;
    grid898=new Map();
    for(const p of out){
      const k=Math.floor(p.x/1000)+'_'+Math.floor(p.y/1000);
      if(!grid898.has(k))grid898.set(k,[]);
      grid898.get(k).push(p);
    }
    return out;
  }
  function near898(px,py,rad){
    build898();const out=[];
    for(let gx=Math.floor((px-rad)/1000);
        gx<=Math.floor((px+rad)/1000);gx++)
      for(let gy=Math.floor((py-rad)/1000);
          gy<=Math.floor((py+rad)/1000);gy++){
        const cell=grid898.get(gx+'_'+gy);if(!cell)continue;
        for(const p of cell)
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
      }
    return out;
  }
  function compass898(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function landmark898(d){
    if(typeof outLandmarkSpot669==='function'){
      const s=outLandmarkSpot669(d);return{x:s[0],y:s[1]};
    }
    const r=districtRect(d),cx=r.x+r.w/2;
    const spots={1:[r.x+1500,r.y+1500],2:[r.x+1500,r.y+1500],
      3:[r.x+2000,r.y+1300],4:[r.x+2000,r.y+1300],
      5:[r.x+2000,r.y+1300],6:[r.x+1700,r.y+8200],
      7:[r.x+2300,r.y+4000],8:[r.x+2000,r.y+1300],
      9:[r.x+1800,r.y+1500],10:[cx,r.y+1300]};
    return{x:spots[d][0],y:spots[d][1]};
  }
  function board898(d){
    const arr=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const occ=arr.filter(v=>v.district===d);
    const houses=occ.filter(v=>v.house_type>0).length;
    const taken=new Set(occ.map(v=>v.plot));
    let nearest=null,nd=1e18;
    for(const p of emptyPlots959(d)){ /* v959 */
      if(taken.has(p))continue;
      const q=plotPos(d,p),dd=dist(hero.x,hero.y,q.x,q.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const r=districtRect(d),lm=landmark898(d);
    const warden={x:r.x+2030,y:r.y+(d===1?820:d===7?900:1140)};
    const day=typeof tehranDay==='function'?tehranDay():0;
    const m=typeof myPlot==='function'?myPlot():null;
    let h='<h2>'+COMMON898[d-1][0]+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' از ۱۰ — '+
      DISTRICTS[d-1][0]+'، ۱۰ زمین فعال. '+COMMON898[d-1][3]+'</div>';
    h+=IT+'تابلوی امروز محله: '+DAY898[Math.abs(day+d)%DAY898.length]+
      '<br>قطعه گرفته‌شده: <b>'+fa(occ.length)+' از '+fa(activePlots959(d).length)+'</b> — '+
      'خانه ساخته‌شده: <b>'+fa(houses)+'</b> — قطعه خالی: <b>'+
      fa(emptyPlots959(d).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی به تو: <b>قطعه '+
        fa(nearest)+'</b> ('+
        compass898(plotPos(d,nearest).x,plotPos(d,nearest).y)+
        ')؛ با راه رفتن به آن برس و کنار حصارش تعامل کن.':'')+
      '</div>';
    if(m){
      const q=plotPos(m.district,m.plot);
      h+=IT+'قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+
        fa(m.plot)+'</b> ('+compass898(q.x,q.y)+')'+
        (m.type&&typeof HOUSE_TYPES!=='undefined'?
          ' — '+HOUSE_TYPES[m.type-1]:
          ' — زمین خالی، هنوز خانه‌ای ساخته نشده')+'.</div>';
    }else h+=IT+'هنوز قطعه‌ای نداری؛ هر بازیکن فقط یک قطعه در '+
      'هر ۱۰ منطقه می‌گیرد.</div>';
    h+=IT+'روند خانه: قطعه را بخر، پیش <b>دارا نجار و مهرا '+
      'معمار</b> شرق دروازه برگشت برو، یکی از ۲۰ ساختمان را '+
      'انتخاب کن، مواد هر یک از پنج مرحله را جدا به قطعه‌ات ببر '+
      'و همان‌جا تحویل بده و بساز.<br>نشانه منطقه: '+
      compass898(lm.x,lm.y)+'؛ نگهبان منطقه: '+
      compass898(warden.x,warden.y)+'؛ میدان مرکزی و بازارچه: '+
      compass898(OUT_W/2,OUT_H/2)+'؛ کارگاه نجار و معمار: '+
      compass898(OUT_W/2+820,OUT_H-1080)+'؛ دروازه برگشت: '+
      compass898(OUT_W/2,OUT_H-420)+'.</div>';
    openPanel(h+closeBtn);
  }
  function commonAt898(px,py){
    let best=null,bd=1e18;
    for(let d=1;d<=10;d++){
      const c=centre898(d),dd=dist(px,py,c.x,c.y);
      if(dd<bd){bd=dd;best=d}
    }
    return bd<240?{district:best,dist:bd,centre:centre898(best)}:null;
  }
  const prevDepth898=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth898?prevDepth898():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of near898(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid898=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near898(px,py,90))
        if(p.r>0&&Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid898(px,py);
  };
  const prevNear898=findNear,prevInteract898=interact;
  findNear=function(){
    const prev=prevNear898();
    if(scene!=='outside'||entranceAnim)return prev;
    /* person, own house, workshop, gate and landmark guide win;
       a plot only wins when you are actually at that plot */
    if(prev&&prev.type!=='plot')return prev;
    const cm=commonAt898(hero.x,hero.y);
    if(!cm)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<200)return prev;
    return{type:'outsideCommon898',district:cm.district,
      x:cm.centre.x,y:cm.centre.y,
      label:'✋ '+COMMON898[cm.district-1][0]+' — تابلوی محله'};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideCommon898'){
      hero.actionT=.45;board898(near.district);return;
    }
    return prevInteract898();
  };
  if(typeof window!=='undefined')window.__outsideCommons898={
    commons:10,physicalBoard:true,tehranDayNote:true,
    occupancy:true,nearestEmpty:true,directions:true,
    staticCached:true,spatialGrid:true,depthEntities:true,
    footprintCollision:true,softDetailOpen:true,pathsOpen:true,
    extraButton:false,newSql:false,detail:build898,
    near:near898,centre:centre898,commonAt:commonAt898,
    board:board898};
})();
