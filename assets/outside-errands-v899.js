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
/* v899 outside-city superb completion: the 10 housing districts
   are not only inhabited, they ask for real daily help. Each
   district resident offers one Tehran-day neighbourhood errand:
   walk to that district's landmark guide, its neighbourhood
   common board, or its warden, then return to the resident for
   an honest capped coin/XP reward. A physical errand post beside
   every common (approved fence sprite + soft flower/pebbles) is a
   near-only depth entity with exact footprint collision; the
   common centre and both lanes stay open. Accepting is possible
   at the post or the resident, turn-in only at the resident.
   State is sanitized on both restore paths and a fresh hero
   inherits nothing. Static detail is built once into a spatial
   grid (FPS). No extra HUD/menu button, no new SQL.
   Rich-city v291 NOT applied. */
(function(){
  const OBJ899=[
    ['نشانه منطقه','به نشانه همین منطقه برو و کنارش تعامل کن؛ راهنمای نشانه باید دیده شود.'],
    ['میدان محله','به میدان محله همین منطقه برو و تابلوی محله را باز کن.'],
    ['نگهبان منطقه','پیش نگهبان همین منطقه در گذر اصلی برو و با او صحبت کن.']
  ];
  const day899=()=>typeof tehranDay==='function'?tehranDay():0;
  const obj899=d=>Math.abs(day899()+d)%3;
  const reward899=d=>({coins:45+(S.lv||1)*5+d*3,
    xp:35+(S.lv||1)*3+d*2});
  function state899(d){
    const q=S.outsideErrands899&&S.outsideErrands899[d];
    return q&&q.day===day899()?q.state:null;
  }
  function centre899(d){
    if(typeof window!=='undefined'&&window.__outsideCommons898)
      return window.__outsideCommons898.centre(d);
    const r=districtRect(d);return{x:r.x+2030,y:r.y+4660};
  }
  function compass899(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function residentSpot899(d){
    const r=districtRect(d);
    return{x:r.x+2030+330,
      y:r.y+(d===1?820:d===7?900:1140)+150};
  }
  function errandHtml899(d,atPost){
    const st=state899(d),o=OBJ899[obj899(d)],rw=reward899(d);
    const rs=residentSpot899(d);
    let h=IT+'📜 <b>کار امروز محله:</b> '+o[1]+
      '<br>جایزه تحویل پیش ساکن منطقه: 🪙 '+fa(rw.coins)+
      ' و ⭐ '+fa(rw.xp)+' تجربه.</div>';
    if(!st)h+='<div class="row"><button class="btn gold" '+
      'onclick="acceptOutsideErrand899('+d+')">قبول کار محله</button></div>';
    else if(st==='active')h+=IT+'کار فعال است؛ مقصد: <b>'+o[0]+
      '</b> همین منطقه. بعد از انجام، پیش ساکن منطقه برگرد ('+
      compass899(rs.x,rs.y)+').</div>';
    else if(st==='ready')h+=atPost?
      IT+'✅ کار انجام شد؛ برای تحویل پیش ساکن منطقه برگرد ('+
        compass899(rs.x,rs.y)+').</div>':
      '<div class="row"><button class="btn gold" '+
        'onclick="turnOutsideErrand899('+d+')">تحویل کار و گرفتن 🪙 '+
        fa(rw.coins)+'</button></div>';
    else h+=IT+'✔️ کار امروز این محله انجام شده؛ فردا کار تازه‌ای دارد.</div>';
    return h;
  }
  function residentPanel899(b){
    const d=b.district893;
    const occ=outsidePlots.filter(v=>v.district===d);
    const houses=occ.filter(v=>v.house_type>0).length;
    const m=typeof myPlot==='function'?myPlot():null;
    openPanel('<h2>🏡 '+b.npc+'</h2><div class="sub">«'+b.desc+
      '<br>در '+DISTRICTS[d-1][0]+' <b>'+fa(occ.length)+
      ' از '+fa(activePlots959(d).length)+'</b> قطعه گرفته شده، <b>'+fa(houses)+
      '</b> خانه ساخته شده و <b>'+fa(emptyPlots959(d).length)+
      '</b> قطعه خالی است.»</div>'+
      errandHtml899(d,false)+
      IT+(m?'قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+
        fa(m.plot)+'</b> ('+
        compass899(plotPos(m.district,m.plot).x,
          plotPos(m.district,m.plot).y)+').':
        'هنوز قطعه‌ای نداری؛ هر بازیکن فقط یک قطعه در هر ۱۰ منطقه می‌گیرد.')+
      '<br>روند خانه: قطعه را بخر، پیش <b>دارا نجار و مهرا معمار</b> '+
      'شرق دروازه برگشت یکی از ۲۰ ساختمان را انتخاب کن، مواد هر پنج '+
      'مرحله را جدا به قطعه‌ات ببر و همان‌جا بساز.</div>'+
      IT+'میدان محله: '+compass899(centre899(d).x,centre899(d).y)+
      '؛ میدان مرکزی و بازارچه: '+compass899(OUT_W/2,OUT_H/2)+
      '؛ کارگاه: '+compass899(OUT_W/2+820,OUT_H-1080)+
      '؛ دروازه برگشت: '+compass899(OUT_W/2,OUT_H-420)+'.</div>'+
      closeBtn);
  }
  function postPanel899(d){
    const rs=residentSpot899(d);
    openPanel('<h2>📜 تابلوی کار محله — '+DISTRICTS[d-1][0]+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' از ۱۰؛ کار روزانه ساکن '+
      'همین منطقه اینجاست و تحویل فقط پیش خود ساکن انجام می‌شود.</div>'+
      errandHtml899(d,true)+
      IT+'ساکن منطقه: '+compass899(rs.x,rs.y)+
      '؛ میدان مرکزی و بازارچه: '+compass899(OUT_W/2,OUT_H/2)+
      '؛ کارگاه دارا و مهرا: '+compass899(OUT_W/2+820,OUT_H-1080)+
      '؛ دروازه برگشت: '+compass899(OUT_W/2,OUT_H-420)+'.</div>'+
      closeBtn);
  }
  function mark899(d,kind){
    if(state899(d)!=='active'||obj899(d)!==kind)return false;
    S.outsideErrands899[d]={day:day899(),state:'ready'};
    toast('✅ کار محله '+DISTRICTS[d-1][0]+
      ' انجام شد؛ پیش ساکن منطقه برگرد.');
    if(typeof beep==='function')beep(990);
    hud();save();return true;
  }
  if(typeof window!=='undefined'){
    window.acceptOutsideErrand899=function(d){
      if(!(d>=1&&d<=10))return toast('این کار وجود ندارد.');
      if(state899(d))return toast('کار امروز این محله از قبل گرفته شده است.');
      S.outsideErrands899=S.outsideErrands899||{};
      S.outsideErrands899[d]={day:day899(),state:'active'};
      toast('📜 کار محله قبول شد: '+OBJ899[obj899(d)][1]);
      hud();save();postPanel899(d);
    };
    window.turnOutsideErrand899=function(d){
      if(!(d>=1&&d<=10)||state899(d)!=='ready')
        return toast('این کار آماده تحویل نیست.');
      if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)
        return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه کار محله هدر نمی‌رود.');
      const rw=reward899(d);
      S.outsideErrands899[d]={day:day899(),state:'done'};
      const coins=typeof coinGot==='function'?coinGot(rw.coins):rw.coins;
      const xp=typeof gainXp==='function'?gainXp(rw.xp):rw.xp;
      S.coins=Math.min(999999999,(S.coins||0)+coins);
      toast('🎉 ساکن محله تشکر کرد: 🪙 '+fa(coins)+' و ⭐ '+fa(xp));
      hud();save();
      const b={district893:d,npc:'ساکن '+DISTRICTS[d-1][0],
        desc:'ممنون که به محله کمک کردی.'};
      residentPanel899(b);
    };
  }
  /* physical errand posts: fence post footprint solid, soft detail
     open, common centre and both lanes stay walkable */
  let static899=null,grid899=null;
  function build899(){
    if(static899)return static899;
    const out=[];
    for(let d=1;d<=10;d++){
      const c=centre899(d);
      out.push({type:'fence',x:c.x+105,y:c.y-35,size:92,r:20,
        seed:d*1000+41,district:d});
      out.push({type:'flower',x:c.x+55,y:c.y+35,size:70,r:0,
        seed:d*1000+43,district:d});
      out.push({type:'pebbles',x:c.x-55,y:c.y-35,size:68,r:0,
        seed:d*1000+47,district:d});
    }
    static899=out;grid899=new Map();
    for(const p of out){
      const k=Math.floor(p.x/1000)+'_'+Math.floor(p.y/1000);
      if(!grid899.has(k))grid899.set(k,[]);
      grid899.get(k).push(p);
    }
    return out;
  }
  function near899(px,py,rad){
    build899();const out=[];
    for(let gx=Math.floor((px-rad)/1000);
        gx<=Math.floor((px+rad)/1000);gx++)
      for(let gy=Math.floor((py-rad)/1000);
          gy<=Math.floor((py+rad)/1000);gy++){
        const cell=grid899.get(gx+'_'+gy);if(!cell)continue;
        for(const p of cell)
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
      }
    return out;
  }
  const prevDepth899=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth899?prevDepth899():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of near899(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid899=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near899(px,py,90))
        if(p.r>0&&Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid899(px,py);
  };
  const prevNpc899=npcPanel;
  npcPanel=function(b){
    const w=b&&/^outside-warden-(\d+)$/.exec(b.id||'');
    if(w)mark899(+w[1],2);
    if(b&&b.district893&&/^outside-resident-district-/.test(b.id||''))
      return residentPanel899(b);
    return prevNpc899(b);
  };
  const prevNear899=findNear,prevInteract899=interact;
  findNear=function(){
    const prev=prevNear899();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&prev.type!=='outsideCommon898'&&prev.type!=='plot')
      return prev;
    let best=null,bd=1e18;
    for(const p of near899(hero.x,hero.y,220)){
      if(p.type!=='fence')continue;
      const dd=dist(hero.x,hero.y,p.x,p.y);
      if(dd<bd){bd=dd;best=p}
    }
    if(!best||bd>=150)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<200)return prev;
    const st=state899(best.district);
    return{type:'outsideErrandPost899',district:best.district,
      x:best.x,y:best.y,
      label:(st==='ready'?'✅ ':st==='active'?'📜 ':'✋ ')+
        'تابلوی کار محله — '+DISTRICTS[best.district-1][0]};
  };
  interact=function(){
    const n=findNear();
    if(n&&n.type==='outsideErrandPost899'){
      hero.actionT=.45;mark899(n.district,1);postPanel899(n.district);
      return;
    }
    const out=prevInteract899();
    if(n&&n.type==='outsideLandmark897')mark899(n.district,0);
    if(n&&n.type==='outsideCommon898')mark899(n.district,1);
    return out;
  };
  if(typeof questTrack==='function'){
    const prevTrack899=questTrack;
    questTrack=function(){
      prevTrack899();
      const el=typeof $==='function'?$('questTrack'):null;
      if(!el)return;
      let ready=0,active=0;
      for(let d=1;d<=10;d++){
        if(state899(d)==='ready')ready=ready||d;
        if(state899(d)==='active')active=active||d;
      }
      if(ready){
        el.style.display='block';
        el.textContent='✅ کار محله '+DISTRICTS[ready-1][0]+
          ' آماده تحویل پیش ساکن منطقه است.';
      }else if(active&&el.style.display==='none'){
        el.style.display='block';
        el.textContent='📜 کار محله '+DISTRICTS[active-1][0]+': '+
          OBJ899[obj899(active)][1];
      }
    };
  }
  if(typeof window!=='undefined')window.__outsideErrands899={
    districts:10,dailyErrands:10,objectiveKinds:3,
    physicalPosts:10,acceptAtPostOrResident:true,
    turnInResidentOnly:true,tehranDay:true,rewardCaps:true,
    staticCached:true,spatialGrid:true,depthEntities:true,
    footprintCollision:true,softDetailOpen:true,pathsOpen:true,
    extraButton:false,newSql:false,detail:build899,
    near:near899,objective:obj899,state:state899,
    reward:reward899,mark:mark899,postPanel:postPanel899};
})();
