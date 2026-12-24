/* v959 Eron reset order: outside city rebuilt clean.
   - Exactly 10 active player plots per district (2 per quarter,
     district-specific layout); every other empty plot is gone
     from map, minimap, panels, collision and claiming.
   - Outside construction is reset: legacy plot/house state is
     ignored client-side and database/etranom-outside-reset-v959.sql
     deletes only outside plot/build rows + plot/build save refs.
     Account, hero, coins, materials and resources are untouched.
   - The stacked depth/collision/interact chains that caused
     FPS 2-5, mirrored/baked signs and invisible walls on
     stalls/tower/houses/gate are bypassed outside: one clean
     entity set is drawn (district entrance identity, quarter
     hall, ten distinct decorative houses, ten active plots,
     landmark, plaza fountain/stalls, workshop, job tower,
     return gate, living NPCs) and collision is computed only
     from those drawn footprints. Inter-house gaps, street and
     connector crossings, entrances and gate centre stay open;
     districts connect on foot east-west and north-south.
   - Clash-of-Clans-inspired, ETRANOM identity: choose the
     building placement inside the plot, deliver each of the
     five stages' own materials, start the stage timer, watch
     the visual stage + countdown on the plot, then upgrade to
     the next of 20 house types at the carpenter.
   No extra HUD/menu button. Rich-city v291 NOT applied. */
(function(){
  const TX=OUT_W/2-800,TY=OUT_H-1080;
  const WX=OUT_W/2+820,WY=OUT_H-1080;
  const towerImg=typeof loadPlate==='function'?
    loadPlate(new Image(),window.__jobTowerImg844,'high'):null;
  const workshopImg=typeof loadPlate==='function'?
    loadPlate(new Image(),'assets/settlements/rootwood.webp','high'):null;
  const detail=window.__outsideCityDetail946;
  const hallsApi=window.__outsideQuarterHalls917;
  const identity=window.__outsideDistricts911;
  const quartersApi=window.__outsideDistrictQuarters912;

  /* ---- reset: canonical plots only, legacy construction gone ---- */
  function resetLocal959(){
    if(typeof S==='undefined')return;
    if(S.plot&&!isCanonicalPlot959(S.plot.district,S.plot.plot)){
      S.plot=null;S.houseBuild=null;
    }
    if(S.houseBuild&&
       !isCanonicalPlot959(S.houseBuild.district,S.houseBuild.plot))
      S.houseBuild=null;
  }
  resetLocal959();
  const prevLoad959=loadOutsidePlots;
  loadOutsidePlots=async function(){
    await prevLoad959();
    outsidePlots=outsidePlots.filter(v=>
      isCanonicalPlot959(v.district,v.plot));
    const mine=outsidePlots.find(v=>v.mine);
    if(mine)S.plot={district:mine.district,plot:mine.plot,
      type:mine.house_type};
    else if(S.plot&&!outsidePlots.some(v=>v.mine)){
      /* server reset done or legacy row ignored: no stale house */
      if(!isCanonicalPlot959(S.plot.district,S.plot.plot)){
        S.plot=null;S.houseBuild=null;
      }
    }
    resetLocal959();
  };

  /* ---- Clash-inspired timed five-stage build ---- */
  const STAGE_SEC959=[60,120,180,300,420];
  let place959=0;
  window.setHousePlace959=function(v){
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    /* v966 Clash builder-busy: a rising structure cannot be
       rearranged mid-timer; placement unlocks when the stage
       lands or the build is cancelled/completed */
    if(b&&!b.complete&&b.readyAt&&remain959(b)>0){
      toast('🔨 سازنده مشغول است — '+
        clock959(remain959(b))+
        ' مانده؛ جای ساختمان وسط ساخت عوض نمی‌شود.');
      const m0=myPlot();
      if(m0&&typeof showCarpenter==='function')
        showCarpenter(m0.district,m0.plot);
      return;
    }
    place959=Math.max(-1,Math.min(1,Math.floor(+v)||0));
    if(b){b.place=place959;save();syncBuild963(b)} /* v961 rearrange after complete too, like Clash */
    toast('جای ساختمان در زمین: '+
      (place959<0?'غرب زمین':place959>0?'شرق زمین':'وسط زمین'));
    const m=myPlot();
    if(m&&typeof showCarpenter==='function')
      showCarpenter(m.district,m.plot);
  };
  function stageSeconds959(type,stage){
    return Math.round(STAGE_SEC959[stage-1]*
      (1+(Math.max(1,type)-1)*.25));
  }
  function remain959(b){
    if(!b||!b.readyAt)return 0;
    return Math.max(0,Math.ceil((b.readyAt-Date.now())/1000));
  }
  function clock959(sec){
    const m=Math.floor(sec/60),s=sec%60;
    return fa(m)+':'+(s<10?'۰':'')+fa(s);
  }
  /* v970 Clash builder-finished notice: the v964 countdown
     only announced the landed timer while the build panel was
     open, so leaving the plot (or reloading after the timer
     landed) meant the builder finished silently. One cheap
     once-a-second state check (no DOM, no frame work) toasts
     exactly once per stage timer, wherever the hero is; the
     open panel keeps its own live tick and is never doubled. */
  let buildDoneKey970='';
  function checkBuildDone970(){
    const b=typeof S!=='undefined'?S.houseBuild:null;
    if(!b||b.complete||!b.type||!b.readyAt){
      buildDoneKey970='';return;
    }
    const m=typeof myPlot==='function'?myPlot():null;
    if(!m||m.district!==b.district||m.plot!==b.plot)return;
    const key=[b.district,b.plot,b.type,b.stage,b.readyAt].join('/');
    if(remain959(b)>0){
      if(buildDoneKey970===key)buildDoneKey970='';
      return;
    }
    if(buildDoneKey970===key)return;
    buildDoneKey970=key;
    const el=typeof document!=='undefined'?
      document.getElementById('panel'):null;
    if(typeof panelOpen!=='undefined'&&panelOpen&&el&&
       el.querySelector&&el.querySelector('#clashClock964'))
      return; /* v964 panel tick announces + rerenders */
    toast('✅ سازنده مرحله '+fa(b.stage+1)+' از ۵ '+
      HOUSE_TYPES[b.type-1]+
      ' را تمام کرد؛ روی زمینت آماده ثبت است.');
  }
  if(typeof setInterval==='function')
    setInterval(checkBuildDone970,1000);
  /* v963: placement + stage timer are server state too, so a
     reload/new device keeps the Clash build exactly; fail-soft
     until database/etranom-outside-clash-cancel-v963.sql runs */
  function syncBuild963(b){
    if(!b||typeof houseRpc255!=='function')return;
    houseRpc255('etranom_house_build_sync_v963',
      {p_place:[-1,0,1].includes(b.place)?b.place:0,
       p_ready_at_ms:Math.max(0,Math.floor(+b.readyAt||0))})
      .catch(()=>{});
  }
  const prevCarpenter959=showCarpenter;
  showCarpenter=function(d,p){
    prevCarpenter959(d,p);
    const el=document.getElementById('panel');
    if(!el||!el.innerHTML.includes('نجار'))return;
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(b&&[-1,0,1].includes(b.place))place959=b.place;
    const cur=place959;
    const btn=(v,t)=>'<button class="btn'+
      (cur===v?' gold':'')+'" onclick="setHousePlace959('+v+
      ')">'+t+'</button>';
    el.innerHTML=el.innerHTML.replace('</h2>',
      '</h2><div class="item">📐 <b>جایگذاری ساختمان در زمین</b>'+
      ' — مثل ساخت‌وساز کلش، اول جای خانه را در زمینت انتخاب کن؛'+
      ' ساخت هر خانه ۵ مرحلهٔ دیداری دارد، مواد هر مرحله جداست و'+
      ' هر مرحله زمان ساخت خودش را دارد (از '+
      clock959(stageSeconds959(1,1))+' تا '+
      clock959(stageSeconds959(20,5))+
      ' بر حسب ساختمان و مرحله). بعد از کامل شدن، ارتقا به'+
      ' ساختمان بعدی همین‌جا پیش نجار است.<br>'+
      btn(-1,'غرب زمین')+' '+btn(0,'وسط زمین')+' '+
      btn(1,'شرق زمین')+'</div>');
  };
  const prevChoose959=chooseHouseType253;
  chooseHouseType253=async function(d,p,t){
    /* v966 re-choosing the active plan at the carpenter must
       never kill the running stage timer or placement.
       v969 Clash rearrangement survives an upgrade too: the
       chosen west/centre/east place is the plot layout, not a
       per-plan value the next house silently resets. */
    const before966=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    const active966=before966&&!before966.complete&&
      before966.type===t;
    const keepPlace966=before966&&
      [-1,0,1].includes(before966.place)?
      before966.place:place959;
    const keepReady966=active966?before966.readyAt||0:0;
    const beforeStart969=before966?before966.startedAt||0:0;
    const beforeType969=before966?before966.type||0:0;
    await prevChoose959(d,p,t);
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    const started969=b&&(active966||
      (b.startedAt||0)!==beforeStart969||
      (b.type||0)!==beforeType969);
    if(b&&b.type===t&&!b.complete&&started969){
      b.place=keepPlace966;b.readyAt=keepReady966;
      place959=keepPlace966;save();syncBuild963(b);
      if(typeof showHouseBuild253==='function')
        showHouseBuild253(d,p);
    }
  };
  chooseHouseType=chooseHouseType253;
  /* v964 Clash panel countdown is live: only the clock and
     progress nodes update, the panel is never rebuilt per tick;
     when the timer lands it rerenders once so finish is ready */
  let buildTick964=0;
  function armBuildTick964(d,p){
    clearInterval(buildTick964);buildTick964=0;
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(!b||b.complete||!b.readyAt||remain959(b)<=0)return;
    const readyAt=b.readyAt,stage=b.stage;
    buildTick964=setInterval(()=>{
      const el=document.getElementById('panel');
      const cur=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      const clock=el&&el.querySelector('#clashClock964');
      if(!panelOpen||!clock||!cur||cur.complete||
         cur.readyAt!==readyAt||cur.stage!==stage){
        clearInterval(buildTick964);buildTick964=0;return;
      }
      const rem=remain959(cur);
      if(rem<=0){
        clearInterval(buildTick964);buildTick964=0;
        toast('✅ ساخت مرحله '+fa(stage+1)+
          ' تمام شد؛ سازنده آزاد است و مرحله آماده ثبت است.');
        showHouseBuild253(d,p);return;
      }
      const total=stageSeconds959(cur.type,stage+1);
      const pct=Math.max(0,Math.min(100,Math.round(
        (1-rem/total)*100)));
      clock.textContent=clock959(rem);
      const pctEl=el.querySelector('#clashPct964');
      if(pctEl)pctEl.textContent=fa(pct)+'٪';
      const bar=el.querySelector('#clashBar964');
      if(bar)bar.style.width=pct+'%';
    },500);
  }
  const prevShowBuild959=showHouseBuild253;
  showHouseBuild253=function(d,p){
    prevShowBuild959(d,p);
    const el=document.getElementById('panel');
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(!el||!b||!b.type||b.complete)return;
    const stage=b.stage+1,rem=remain959(b);
    const total=stageSeconds959(b.type,stage);
    const pct=b.readyAt?
      Math.max(0,Math.min(100,Math.round(
        (1-rem/total)*100))):0;
    el.innerHTML=el.innerHTML.replace('</h2>',
      '</h2><div class="item">🏗️ مرحله '+fa(stage)+
      ' از ۵ — جای ساختمان: <b>'+
      ((b.place||0)<0?'غرب زمین':(b.place||0)>0?
        'شرق زمین':'وسط زمین')+'</b> — زمان ساخت این مرحله: <b>'+
      clock959(total)+'</b>'+
      (b.readyAt?(rem>0?
        '<br>⏳ در حال ساخت… مانده: <b id="clashClock964">'+
        clock959(rem)+
        '</b> — پیشرفت <span id="clashPct964">'+fa(pct)+'٪</span>'+
        '<div style="height:12px;background:#2a2118;border-radius:6px;overflow:hidden">'+
        '<div id="clashBar964" style="height:100%;width:'+pct+
        '%;background:linear-gradient(90deg,#d4af37,#ffd75e)"></div></div>'+
        'روی زمینت هم مرحله و شمارش معکوس دیده می‌شود؛'+
        ' می‌توانی بروی و برگردی.':
        '<br>✅ زمان ساخت تمام شده؛ دکمهٔ ساخت مرحله را بزن.') :
        '<br>مواد مرحله را کامل تحویل بده؛ سازنده همان لحظه'+
        ' خودکار شروع می‌کند و شمارش معکوس روی زمین دیده می‌شود.')+'</div>');
    armBuildTick964(d,p);
  };
  showHouseBuild=showHouseBuild253;
  const prevBuildStage959=buildHouseStage253;
  buildHouseStage253=async function(d,p){
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(!b||b.complete)return prevBuildStage959(d,p);
    const stage=b.stage+1;
    const mats=houseStageMats(b.type,stage);
    if(!mats.every(m=>(b.delivered[m.key]||0)>=m.n))
      return prevBuildStage959(d,p); /* honest materials toast */
    const rem=remain959(b);
    if(!b.readyAt){
      b.readyAt=Date.now()+stageSeconds959(b.type,stage)*1000;
      save();syncBuild963(b);
      toast('🏗️ ساخت مرحله '+fa(stage)+' شروع شد — '+
        clock959(stageSeconds959(b.type,stage))+' طول می‌کشد.');
      showHouseBuild253(d,p);return;
    }
    if(rem>0){
      toast('⏳ هنوز در حال ساخت است — '+clock959(rem)+' مانده.');
      showHouseBuild253(d,p);return;
    }
    /* v966 timer is only spent once the stage really lands;
       a failed finish keeps the landed timer, never a restart */
    const landed966=b.readyAt,stageBefore966=b.stage;
    await prevBuildStage959(d,p);
    const b2=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(b2){
      if(b2.stage>stageBefore966||b2.complete)b2.readyAt=0;
      else b2.readyAt=landed966;
      save();syncBuild963(b2);
    }
  };
  buildHouseStage=buildHouseStage253;
  /* v969 Clash builder starts the moment the stage is paid
     for: delivering the last material starts the timer and
     puts the living builder on the plot. Before this the
     full stockpile sat idle until a second build tap, so
     the countdown, progress bar and builder never appeared
     on delivery. Partial delivery never starts a timer, and
     an already-running timer is never restarted. */
  const prevDeliver969=typeof deliverHouseMats253==='function'?
    deliverHouseMats253:null;
  if(prevDeliver969){
    deliverHouseMats253=async function(d,p){
      const before969=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      const beforeStage969=before969?before969.stage:-1;
      const beforeType969=before969?before969.type:0;
      await prevDeliver969(d,p);
      const b=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(!b||b.complete||!b.type||b.readyAt||
         b.stage!==beforeStage969||b.type!==beforeType969)return;
      const stage=b.stage+1;
      if(!houseStageMats(b.type,stage)
        .every(m=>(b.delivered[m.key]||0)>=m.n))return;
      b.readyAt=Date.now()+
        stageSeconds959(b.type,stage)*1000;
      save();syncBuild963(b);
      toast('🔨 سازنده شروع کرد — مرحله '+fa(stage)+
        ' در '+clock959(stageSeconds959(b.type,stage))+
        ' ساخته می‌شود.');
      if(typeof showHouseBuild253==='function')
        showHouseBuild253(d,p);
    };
  }
  /* v962 Clash cancel: stop the current construction from the
     existing build panel (no HUD button), two-step confirm in
     the panel, delivered materials of the current stage return
     to the bag in full, timer and builder clear, any finished
     house already on the plot stays untouched */
  let cancelArm962=0;
  function matGive962(key,n){
    if(n<=0)return;
    if(key==='skin')S.skin=(S.skin||0)+n;
    else if(key==='shard'){S.loot=S.loot||{};
      S.loot.shard=(S.loot.shard||0)+n}
    else{S.mats=S.mats||{};S.mats[key]=(S.mats[key]||0)+n}
  }
  window.cancelHouseBuild962=async function(d,p){
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(!b||b.complete||!b.type)
      return toast('ساخت فعالی برای لغو نیست.');
    if(!cancelArm962||Date.now()-cancelArm962>15000){
      cancelArm962=Date.now();
      toast('⚠️ برای لغو ساخت، دوباره دکمهٔ لغو را بزن؛'+
        ' مواد تحویل‌شدهٔ این مرحله کامل به کوله‌ات برمی‌گردد.');
      showHouseBuild253(d,p);return;
    }
    cancelArm962=0;
    const keep=myPlot()?myPlot().type||0:0;
    const tomb963={type:b.type,stage:b.stage,at:Date.now()};
    let refunded=0,server963=false;
    if(typeof houseFlush255==='function'&&
       typeof houseRpc255==='function'){
      await houseFlush255();
      const r=await houseRpc255(
        'etranom_house_build_cancel_v963',{});
      if(r&&r.ok&&r.data&&r.data.cancelled){
        server963=true;
        const ref=r.data.refunded||{};
        for(const k of Object.keys(ref)){
          matGive962(k,Math.max(0,Math.floor(+ref[k])||0));
          refunded+=Math.max(0,Math.floor(+ref[k])||0);
        }
      }else if(r&&!r.ok&&!r.missing&&!r.offline&&!r.stale){
        return toast('سرور لغو ساخت را تأیید نکرد؛ ساخت سر جایش ماند و چیزی کم نشد.');
      }
    }
    if(!server963){
      for(const m of houseStageMats(b.type,b.stage+1)){
        const got=Math.min(m.n,(b.delivered||{})[m.key]||0);
        matGive962(m.key,got);refunded+=got;
      }
    }
    S.houseBuild={district:d,plot:p,type:keep,stage:5,
      delivered:{},complete:true,place:b.place||0,
      cancelled963:tomb963};
    if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
    if(typeof hud==='function')hud();
    save();
    toast('🛑 ساخت لغو شد؛ '+fa(refunded)+
      ' مادهٔ تحویل‌شده به کوله‌ات برگشت و سازنده آزاد شد.');
    if(typeof showCarpenter==='function')showCarpenter(d,p);
  };
  const prevShowBuild962=showHouseBuild253;
  showHouseBuild253=function(d,p){
    prevShowBuild962(d,p);
    const el=document.getElementById('panel');
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(!el||!b||!b.type||b.complete)return;
    el.innerHTML=el.innerHTML.replace('</h2>',
      '</h2><div class="item">🛑 <b>لغو ساخت</b> — مثل کلش،'+
      ' می‌توانی ساخت را متوقف کنی؛ مواد تحویل‌شدهٔ مرحلهٔ'+
      ' جاری کامل به کوله‌ات برمی‌گردد، زمان‌سنج و سازنده'+
      ' آزاد می‌شوند و خانهٔ ساخته‌شدهٔ قبلی سر جایش می‌ماند.'+
      '<br><button class="btn" onclick="cancelHouseBuild962('+
      d+','+p+')">'+(cancelArm962&&Date.now()-cancelArm962<=15000?
        '⚠️ مطمئنم، ساخت را لغو کن':'لغو ساخت')+
      '</button></div>');
  };
  showHouseBuild=showHouseBuild253;

  /* v978 Eron: outside map deleted and redesigned from zero,
     exactly like the city: bright living grass, continuous
     light-stone streets under every plot row, vertical avenues
     connecting all districts, central plaza. The old tiled
     ground/roads are bypassed entirely; this ground is drawn
     once per 1024 chunk (LRU 12) under every entity, so no
     path can ever paint over a roof. */
  const mapChunks978=new Map();let mapRoadsDone978=false;
  function hash978(a,b){let h=Math.sin(a*127.1+b*311.7)*43758.5453;
    return h-Math.floor(h)}
  function stone978(g,x0,y0,x1,y1,vertical){
    g.fillStyle='#cbb489';g.fillRect(x0,y0,x1-x0,y1-y0);
    g.fillStyle='rgba(255,240,200,.35)';
    if(vertical)g.fillRect(x0+8,y0,10,y1-y0);
    else g.fillRect(x0,y0+8,x1-x0,10);
    g.strokeStyle='rgba(122,96,62,.55)';g.lineWidth=4;
    g.strokeRect(x0+2,y0+2,x1-x0-4,y1-y0-4);
    const step=92;
    for(let py=Math.floor(y0/step)*step;py<y1;py+=step)
      for(let px=Math.floor(x0/step)*step;px<x1;px+=step){
        const h=hash978(px,py);
        g.fillStyle=h>.5?'rgba(255,244,205,.30)':
          'rgba(120,92,58,.22)';
        g.beginPath();
        g.ellipse(px+46+(h-.5)*30,py+46+(hash978(py,px)-.5)*30,
          34,19,0,0,7);g.fill();
      }
  }
  function renderMap978(g,vx0,vy0,vx1,vy1){
    g.fillStyle='#7fbc52';g.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    /* living grass patches + sparse flowers, deterministic */
    for(let gy=Math.floor(vy0/256)*256;gy<vy1;gy+=256)
      for(let gx=Math.floor(vx0/256)*256;gx<vx1;gx+=256){
        const h=hash978(gx,gy);
        g.fillStyle=h>.55?'rgba(105,168,72,.55)':
          'rgba(146,205,96,.45)';
        g.beginPath();
        g.ellipse(gx+128+(h-.5)*90,gy+128+(hash978(gy,gx)-.5)*90,
          150,92,h*3,0,7);g.fill();
        for(let i=0;i<5;i++){
          const fx=gx+hash978(gx+i*17,gy)*256;
          const fy=gy+hash978(gx,gy+i*29)*256;
          g.fillStyle=i%2?'rgba(255,215,94,.8)':
            'rgba(255,255,255,.75)';
          g.beginPath();g.arc(fx,fy,4,0,7);g.fill();
        }
      }
    /* district tint wash: identity without grey slabs */
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
      g.fillStyle=(DISTRICTS[d-1][1]||'#3a6d4a')+'22';
      g.fillRect(Math.max(r.x,vx0),Math.max(r.y,vy0),
        Math.min(r.x+r.w,vx1)-Math.max(r.x,vx0),
        Math.min(r.y+r.h,vy1)-Math.max(r.y,vy0));
      /* horizontal stone street under every plot row */
      for(let row=0;row<10;row++){
        const sy=r.y+1140+row*880;
        if(sy+80<vy0||sy-80>vy1)continue;
        stone978(g,Math.max(r.x,vx0),sy-75,
          Math.min(r.x+r.w,vx1),sy+75,false);
      }
      /* vertical avenue through district centre */
      const ax=r.x+r.w/2;
      if(ax+95>vx0&&ax-95<vx1)
        stone978(g,ax-85,Math.max(r.y,vy0),ax+85,
          Math.min(r.y+r.h,vy1),true);
    }
    /* seam avenues connect neighbouring districts */
    for(let c=1;c<5;c++){
      const ax=c*(OUT_W/5);
      if(ax+80>vx0&&ax-80<vx1)
        stone978(g,ax-70,Math.max(0,vy0),ax+70,
          Math.min(OUT_H,vy1),true);
    }
    /* central connector + plaza */
    if(OUT_H/2+95>vy0&&OUT_H/2-95<vy1)
      stone978(g,Math.max(0,vx0),OUT_H/2-85,
        Math.min(OUT_W,vx1),OUT_H/2+85,false);
    g.fillStyle='#d6bd8f';g.beginPath();
    g.ellipse(OUT_W/2,OUT_H/2,640,450,0,0,7);g.fill();
    g.strokeStyle='rgba(122,96,62,.6)';g.lineWidth=6;g.stroke();
    /* v979 live disconnected path + empty land + invisible
       water collision: the redesigned map chunk now carries
       the real water shapes, every active plot yard/garden,
       and one continuous stone path from the house entrance
       through the open gate to the centre of its street
       (gate q.y+172, street centre q.y+440). Legacy plot
       ground stopped at q.y+165 and never reached the street. */
    /* v980 live artificial water + disconnected bridge: water
       is no longer a flat blue band laid over the street. Lakes
       have an irregular sand shore, gradient depth, reeds and
       rocks inside the collision ellipse; the river follows its
       wavy collision points; every street/avenue crossing is a
       stone causeway/bridge deck with approaches joining both
       banks, the avenue and the street. Rails are depth entities. */
    if(typeof outWater==='function')
      for(let d=1;d<=10;d++)for(const w of outWater(d)){
        g.save();
        if(w.t==='e'){
          const shore=(scale,fill)=>{g.fillStyle=fill;
            g.beginPath();
            for(let i=0;i<=40;i++){const a=i/40*Math.PI*2;
              const rr=scale*(1+Math.sin(a*5+d)*.025+
                Math.sin(a*9+d*2)*.018);
              const px=w.x+Math.cos(a)*w.rx*rr;
              const py=w.y+Math.sin(a)*w.ry*rr;
              i?g.lineTo(px,py):g.moveTo(px,py)}
            g.closePath();g.fill()};
          shore(1.10,'#c8b088');shore(1.035,'#e2cf9f');
          const grad=g.createRadialGradient(
            w.x-w.rx*.25,w.y-w.ry*.3,40,w.x,w.y,w.rx);
          grad.addColorStop(0,'#57b6d9');
          grad.addColorStop(.55,'#2e7ab8');
          grad.addColorStop(1,'#1d5f96');
          shore(.985,grad);
          g.strokeStyle='rgba(190,235,255,.45)';g.lineWidth=5;
          for(let i=0;i<9;i++){const yy=w.y-w.ry*.55+i*w.ry*.14;
            g.beginPath();g.moveTo(w.x-w.rx*.55+(i%3)*90,yy);
            g.quadraticCurveTo(w.x,yy+14,
              w.x+w.rx*.55-(i%2)*110,yy);g.stroke()}
          for(let i=0;i<26;i++){const a=i/26*Math.PI*2;
            const px=w.x+Math.cos(a)*w.rx*1.02;
            const py=w.y+Math.sin(a)*w.ry*1.02;
            if(i%3===0){g.fillStyle='#8d8578';g.beginPath();
              g.ellipse(px,py,24,12,a,0,7);g.fill()}
            else{g.strokeStyle='#4d7d45';g.lineWidth=4;
              g.beginPath();g.moveTo(px,py);
              g.lineTo(px-6,py-34);g.moveTo(px+7,py);
              g.lineTo(px+13,py-28);g.stroke()}}
        }else if(w.t==='r'){
          g.fillStyle='#dcc492';g.beginPath();
          g.moveTo(w.x-74,w.y+w.h);
          for(let py=w.y+w.h;py>w.y-74;py-=72)
            g.lineTo(w.x-74+Math.sin(py*.01)*24,py);
          g.lineTo(w.x+w.w,w.y-74);g.lineTo(w.x+w.w,w.y+w.h);
          g.closePath();g.fill();
          const grad=g.createLinearGradient(w.x,0,w.x+w.w,0);
          grad.addColorStop(0,'#57b6d9');grad.addColorStop(1,'#1d5f96');
          g.fillStyle=grad;g.beginPath();
          g.moveTo(w.x,w.y+w.h);
          for(let py=w.y+w.h;py>w.y;py-=72)
            g.lineTo(w.x+Math.sin(py*.01)*20,py);
          g.lineTo(w.x+w.w,w.y);g.lineTo(w.x+w.w,w.y+w.h);
          g.closePath();g.fill();
          g.strokeStyle='rgba(190,235,255,.4)';g.lineWidth=6;
          for(let i=0;i<18;i++){const yy=w.y+i*560+((i*337)%300);
            g.beginPath();g.moveTo(w.x+34,yy);
            g.quadraticCurveTo(w.x+w.w*.55,yy+18,w.x+w.w-24,yy);
            g.stroke()}
        }else{
          g.lineCap='round';g.lineJoin='round';
          g.strokeStyle='#c8b088';g.lineWidth=w.w+54;
          g.beginPath();w.pts.forEach((pt,i)=>
            i?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1]));g.stroke();
          g.strokeStyle='#2e7ab8';g.lineWidth=w.w-10;
          g.beginPath();w.pts.forEach((pt,i)=>
            i?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1]));g.stroke();
          g.strokeStyle='rgba(150,225,255,.42)';
          g.lineWidth=Math.max(24,w.w*.34);
          g.beginPath();w.pts.forEach((pt,i)=>
            i?g.lineTo(pt[0],pt[1]-34):g.moveTo(pt[0],pt[1]-34));
          g.stroke();
          for(let i=0;i<30;i++){const px=w.pts[0][0]+i*140;
            const py=w.pts[0][1]+Math.sin(i*1.7)*118;
            g.strokeStyle='#4d7d45';g.lineWidth=4;
            g.beginPath();g.moveTo(px,py);g.lineTo(px-6,py-32);
            g.moveTo(px+8,py);g.lineTo(px+14,py-26);g.stroke()}
        }
        g.restore();
      }
    /* causeway/bridge decks + approaches: avenue crosses each
       lake and the district-7 river without a grass/water gap */
    for(const [d,cy] of [[1,1140],[2,2020],[7,1140],[9,7300]]){
      const r=districtRect(d),bx=r.x+r.w/2,by=r.y+cy;
      if(bx+170<vx0||bx-170>vx1||by+520<vy0||by-520>vy1)continue;
      stone978(g,bx-132,Math.max(by-470,vy0),bx+132,
        Math.min(by+470,vy1),true);
      g.fillStyle='rgba(122,96,62,.55)';
      for(let yy=by-440;yy<=by+440;yy+=88)
        g.fillRect(bx-132,yy,264,7);
    }
    if(typeof activePlots959==='function'&&
       typeof plotPos==='function')
      for(let d=1;d<=10;d++){
        const r=districtRect(d);
        if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
        for(const p of activePlots959(d)){
          const q=plotPos(d,p);
          if(q.x+260<vx0||q.x-260>vx1||
             q.y+470<vy0||q.y-220>vy1)continue;
          /* lived-in yard inside the fence, never empty land:
             warm soil, garden rows and flower beds either side
             of the entrance path */
          g.fillStyle='rgba(214,178,110,.42)';g.beginPath();
          g.ellipse(q.x,q.y+8,178,168,0,0,7);g.fill();
          for(const side of[-1,1]){
            g.fillStyle='rgba(90,140,70,.55)';
            for(let i=0;i<4;i++)
              g.fillRect(q.x+side*104-34,q.y-118+i*58,68,30);
            for(let i=0;i<8;i++){
              g.fillStyle=i%2?'rgba(255,215,94,.9)':
                'rgba(233,139,176,.9)';
              g.beginPath();
              g.arc(q.x+side*(82+(i%3)*24),
                q.y-104+Math.floor(i/3)*62+(i%2)*18,5,0,7);
              g.fill();
            }
          }
          /* continuous entrance path: house step -> gate ->
             street centre, one stone strip under all entities */
          stone978(g,q.x-36,q.y+30,q.x+36,q.y+440,true);
        }
      }
  }
  function mapChunk978(cx,cy){
    const key=cx+','+cy;let c=mapChunks978.get(key);
    if(c){mapChunks978.delete(key);mapChunks978.set(key,c);return c}
    c=document.createElement('canvas');
    c.width=c.height=1024; /* v980 city ground method: cached 1:1, no per-frame rescale */
    const g=c.getContext('2d');
    g.translate(-cx,-cy);
    g.beginPath();g.rect(cx,cy,1024,1024);g.clip();
    renderMap978(g,cx,cy,cx+1024,cy+1024);
    mapChunks978.set(key,c);
    while(mapChunks978.size>12)
      mapChunks978.delete(mapChunks978.keys().next().value);
    return c;
  }
  if(typeof drawGround==='function'){
    drawGround=function(vx0,vy0,vx1,vy1){
      mapRoadsDone978=true;
      let ex0=vx0,ey0=vy0,ex1=vx1,ey1=vy1;
      if(typeof viewBox!=='undefined'&&viewBox){
        ex0=Math.max(ex0,viewBox.x0);ey0=Math.max(ey0,viewBox.y0);
        ex1=Math.min(ex1,viewBox.x1);ey1=Math.min(ey1,viewBox.y1);
      }
      if(ex1<=ex0||ey1<=ey0)return;
      if(typeof document==='undefined'||!document.createElement){
        renderMap978(x,ex0,ey0,ex1,ey1);return;
      }
      x.save();x.imageSmoothingEnabled=false; /* v980 FPS: 1:1 chunk blit like city ground */
      for(let cx=Math.floor(ex0/1024)*1024;cx<ex1;cx+=1024)
        for(let cy=Math.floor(ey0/1024)*1024;cy<ey1;cy+=1024){
          const ix0=Math.max(cx,ex0),iy0=Math.max(cy,ey0);
          const ix1=Math.min(cx+1024,ex1),iy1=Math.min(cy+1024,ey1);
          if(ix1<=ix0||iy1<=iy0)continue;
          x.drawImage(mapChunk978(cx,cy),ix0-cx,
            iy0-cy,ix1-ix0,iy1-iy0,
            ix0,iy0,ix1-ix0,iy1-iy0);
        }
      x.restore();
    };
    drawRoads=function(){ /* streets are in the map chunk */
      if(mapRoadsDone978){mapRoadsDone978=false;return}
    };
  }
  window.__outsideMap978={mapDeletedRedesigned978:true,
    cityGrass978:true,stoneStreets978:true,
    districtsConnected978:true,chunkCached978:true};

  /* ---- clean drawn entity set ---- */
  function plate959(key){
    if(key==='city')return typeof outGatePlate859!=='undefined'?
      outGatePlate859:null;
    if(key==='grain')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.grain:null;
    if(key==='iron')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.iron:null;
    return typeof outRealPlates866!=='undefined'?
      outRealPlates866.root:null;
  }
  function ring959(rx,ry,rad){
    x.save();x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
    x.beginPath();x.ellipse(rx,ry,rad,rad*.3,0,0,7);x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=3.4;
    x.beginPath();x.ellipse(rx,ry,rad,rad*.3,0,0,7);x.stroke();
    x.restore();
  }
  /* v980 Eron angry: the v977 procedural house was a simple
     painting and is DELETED. Outside buildings now use exactly
     the Ash City / Grainfield / Rootwood / Ironhollow method
     and quality (map-root-v820): the ACTUAL masterpiece plate
     piece, cropped by the measured box, feathered with the same
     soft polygon mask, cached once, one separate depth entity
     at its real base with contact shadow, measured entrance
     fraction driving ring/path/collision/interact. No simple
     painted house, no rectangular pasted edge. The body stays
     opaque (no ghost/path through roof); the hero behind it is
     kept readable by the depth order + foot ring, not by fading
     the building. */
  const PIECES980=[
    ['root',[145,195,545,565],.80],['grain',[395,775,655,995],.65],
    ['grain',[1025,465,1375,745],.31],['root',[825,795,1185,1085],.53],
    ['root',[635,85,985,365],.36],['city',[205,500,405,695],.80],
    ['city',[175,330,390,505],.58],['root',[185,605,545,945],.75],
    ['grain',[945,915,1335,1185],.24],['iron',[165,795,525,1105],.54],
    ['city',[315,175,575,390],.50],['city',[880,170,1135,390],.47],
    ['root',[975,205,1325,505],.39],['iron',[785,675,1325,1165],.16],
    ['city',[740,870,905,1050],.34],['iron',[1005,235,1375,565],.61],
    ['city',[785,405,990,615],.56],['grain',[875,145,1245,475],.57],
    ['city',[1075,500,1225,660],.50],['grain',[105,445,385,765],.54]];
  function houseSpec980(type){
    return PIECES980[(Math.max(1,Math.min(20,type||1))-1)%20];
  }
  function houseGeom980(type){
    const spec=houseSpec980(type),box=spec[1];
    const aspect=(box[3]-box[1])/(box[2]-box[0]);
    const w=Math.min(330,350/aspect);
    return{spec,w,h:w*aspect,entrance:spec[2]};
  }
  const pieceCache980=new Map();
  function pieceCanvas980(spec){
    const img=plate959(spec[0]);
    if(!img||typeof plateReady!=='function'||!plateReady(img))
      return null;
    const box=spec[1],key=spec[0]+'|'+box.join(',');
    if(pieceCache980.has(key))return pieceCache980.get(key);
    if(typeof document==='undefined'||!document.createElement)
      return null;
    const [x0,y0,x1,y1]=box,w=x1-x0,h=y1-y0;
    if(!(w>0&&h>0&&x1<=img.naturalWidth&&y1<=img.naturalHeight))
      return null;
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(img,x0,y0,w,h,0,0,w,h);
    /* same soft polygon mask + feather as city/settlements */
    const inset=Math.min(48,w/5),top=Math.min(62,h/4);
    const m=document.createElement('canvas');m.width=w;m.height=h;
    const mg=m.getContext('2d');mg.fillStyle='#fff';
    mg.beginPath();mg.moveTo(inset,0);mg.lineTo(w-inset,0);
    mg.lineTo(w,top);mg.lineTo(w,h-16);mg.lineTo(w-24,h);
    mg.lineTo(24,h);mg.lineTo(0,h-16);mg.lineTo(0,top);
    mg.closePath();mg.fill();
    mg.globalCompositeOperation='destination-in';
    const grad=mg.createRadialGradient(w/2,h/2,
      Math.min(w,h)*.30,w/2,h/2,Math.max(w,h)*.72);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(.82,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    mg.fillStyle=grad;mg.fillRect(0,0,w,h);
    g.globalCompositeOperation='destination-in';
    g.drawImage(m,0,0);
    pieceCache980.set(key,c);
    while(pieceCache980.size>24)
      pieceCache980.delete(pieceCache980.keys().next().value);
    return c;
  }
  function drawActual980(spec,cx,base,w,opts){
    const o=opts||{},box=spec[1];
    const h=o.h||w*(box[3]-box[1])/(box[2]-box[0]);
    const c=pieceCanvas980(spec);
    x.save();
    if(o.shadow!==false){
      x.fillStyle='rgba(20,26,12,.30)';x.beginPath();
      x.ellipse(cx+14,base+8,w*.46,19,0,0,7);x.fill();
    }
    if(!c){x.restore();return false}
    const topFrac=o.topFrac||0,botFrac=o.botFrac==null?1:o.botFrac;
    const leftFrac=o.leftFrac||0,rightFrac=o.rightFrac==null?1:o.rightFrac;
    if(botFrac<=topFrac||rightFrac<=leftFrac){x.restore();return true}
    x.globalAlpha=o.alpha==null?1:o.alpha;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(c,
      c.width*leftFrac,c.height*topFrac,
      c.width*(rightFrac-leftFrac),c.height*(botFrac-topFrac),
      cx-w/2+w*leftFrac,base-h+h*topFrac,
      w*(rightFrac-leftFrac),h*(botFrac-topFrac));
    x.restore();return true;
  }
  function entrancePath980(ex,base,ringY){
    /* stone path glued to the measured door: door step -> ring,
       drawn before the piece so it never paints over the facade */
    x.save();x.fillStyle='#d8bd8e';
    x.beginPath();
    x.moveTo(ex-38,base+4);x.lineTo(ex+38,base+4);
    x.lineTo(ex+48,ringY+18);x.lineTo(ex-48,ringY+18);
    x.closePath();x.fill();
    x.strokeStyle='rgba(122,96,62,.5)';x.lineWidth=3;x.stroke();
    x.fillStyle='rgba(255,240,200,.4)';
    for(let yy=base+12;yy<ringY+12;yy+=22)
      x.fillRect(ex-34,yy,68,5);
    x.restore();
  }
  function drawPiece959(spec,bx,baseY,w,h){
    const ex=bx+((spec[2]==null?.5:spec[2])-.5)*w;
    entrancePath980(ex,baseY,baseY+47);
    return drawActual980(spec,bx,baseY,w,{h:h||undefined});
  }
  /* Clash stage design from the ACTUAL city/settlement piece:
     at the first moment of a stage only that stage's design is
     shown faint, then the solid part grows. Stage 1 foundation
     band, 2 skeleton/scaffold, 3 walls band, 4 roof band,
     5 facade/yard. Never all five, never a simple painted house. */
  function drawStage980(type,cx,base,stage,frac){
    const geo=houseGeom980(type),spec=geo.spec,w=geo.w,h=geo.h;
    const f=Math.max(0,Math.min(1,frac||0));
    const ex=cx+(geo.entrance-.5)*w;
    entrancePath980(ex,base,base+52);
    if(stage===0){
      drawActual980(spec,cx,base,w,{h,topFrac:.80,alpha:.22});
      drawActual980(spec,cx,base,w,{h,topFrac:.80,
        rightFrac:Math.max(.08,f),shadow:false});
      x.save();x.strokeStyle='#6b4a2a';x.lineWidth=7;
      for(const sx of[-1,1]){
        x.beginPath();x.moveTo(cx+sx*w*.42,base+4);
        x.lineTo(cx+sx*w*.42,base-72);x.stroke();
        x.fillStyle='#ffd75e';x.beginPath();
        x.moveTo(cx+sx*w*.42-10,base-72);
        x.lineTo(cx+sx*w*.42+10,base-72);
        x.lineTo(cx+sx*w*.42,base-92);x.closePath();x.fill();
      }
      if(x.setLineDash)x.setLineDash([9,7]);
      x.strokeStyle='rgba(255,233,168,.9)';x.lineWidth=3;
      x.beginPath();x.moveTo(cx-w*.42,base-64);
      x.lineTo(cx+w*.42,base-64);x.stroke();x.restore();
    }else if(stage===1){
      drawActual980(spec,cx,base,w,{h,topFrac:.38,alpha:.16});
      x.save();x.strokeStyle='#6b4a2a';x.lineCap='round';
      const posts=[-.42,-.16,.16,.42];
      posts.forEach((pf,i)=>{
        if(f<.10+i*.14)return;
        x.lineWidth=13;x.beginPath();
        x.moveTo(cx+pf*w,base);x.lineTo(cx+pf*w,base-h*.62);x.stroke();
      });
      if(f>.42){x.lineWidth=11;x.beginPath();
        x.moveTo(cx-w*.46,base-h*.62);
        x.lineTo(cx+w*.46,base-h*.62);x.stroke()}
      if(f>.56){x.lineWidth=9;x.beginPath();
        x.moveTo(cx-w*.42,base-20);x.lineTo(cx-w*.05,base-h*.58);
        x.moveTo(cx+w*.42,base-20);x.lineTo(cx+w*.05,base-h*.58);
        x.stroke()}
      if(f>.70){x.lineWidth=11;x.beginPath();
        x.moveTo(cx-w*.48,base-h*.62);x.lineTo(cx,base-h*.96);
        x.lineTo(cx+w*.48,base-h*.62);x.stroke()}
      x.restore();
    }else if(stage===2){
      drawActual980(spec,cx,base,w,{h,topFrac:.38,alpha:.20});
      drawActual980(spec,cx,base,w,{h,
        topFrac:.38+(1-Math.max(.06,f))*.62,shadow:false});
    }else if(stage===3){
      drawActual980(spec,cx,base,w,{h,topFrac:.38});
      drawActual980(spec,cx,base,w,{h,botFrac:.38,alpha:.20,
        shadow:false});
      drawActual980(spec,cx,base,w,{h,botFrac:.38,
        rightFrac:Math.max(.06,f),shadow:false});
    }else{
      drawActual980(spec,cx,base,w,{h,alpha:.22});
      drawActual980(spec,cx,base,w,{h,
        topFrac:(1-Math.max(.08,f)),shadow:false});
    }
    return geo;
  }
  window.__drawActualHouse980=function(type,cx,base,stage,frac){
    if(stage==null||stage>=5){
      const geo=houseGeom980(type);
      entrancePath980(cx+(geo.entrance-.5)*geo.w,base,base+52);
      return drawActual980(geo.spec,cx,base,geo.w,{h:geo.h});
    }
    return drawStage980(type,cx,base,stage,frac);
  };
  window.__houseGeom980=houseGeom980;
  function nearDistricts959(px,py){
    const col=Math.min(4,Math.max(0,Math.floor(px/(OUT_W/5))));
    const row=py<OUT_H/2?0:1,cols=[col],rows=[row];
    const lx=px-col*(OUT_W/5);
    if(lx<1300&&col>0)cols.push(col-1);
    if(lx>OUT_W/5-1300&&col<4)cols.push(col+1);
    if(Math.abs(py-OUT_H/2)<1300)rows.push(1-row);
    const out=[];
    for(const rw of rows)for(const c of cols)out.push(rw*5+c+1);
    return out;
  }
  function quartersNear959(d,py){
    const r=districtRect(d);
    const q=Math.min(5,Math.max(1,
      Math.floor((py-r.y-260)/1760)+1));
    const out=[];
    for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
      out.push(qq);
    return out;
  }
  function quarterEntrances976(px,py,rad){
    /* v976 live: the place pill/minimap changed quarter with
       no physical boundary sign. The clean reset replaced the
       depth chain, so the v912 quarter entrances (stone posts,
       lanterns, identity props, banner) were never drawn and
       their panel target was unreachable. They are part of the
       clean drawn set now, centre open like every entrance. */
    const out=[];
    if(!quartersApi||!quartersApi.entrance)return out;
    for(const d of nearDistricts959(px,py))
      for(const q of quartersNear959(d,py)){
        const e=quartersApi.entrance(d,q);
        const dd=dist(px,py,e.x,e.y);
        if(dd<rad)out.push({district:d,quarter:q,x:e.x,y:e.y,d:dd});
      }
    return out.sort((a,b)=>a.d-b.d);
  }
  function drawTower959(){
    /* v980 actual job-tower plate, opaque, city method */
    let drawn=false;
    if(towerImg&&typeof plateReady==='function'&&plateReady(towerImg)){
      const w=430,h=w*towerImg.naturalHeight/towerImg.naturalWidth;
      x.save();x.fillStyle='rgba(20,26,12,.30)';x.beginPath();
      x.ellipse(TX-16,TY+8,w*.44,19,0,0,7);x.fill();
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
      x.drawImage(towerImg,TX-30-w/2,TY-h,w,h);x.restore();
      drawn=true;
    }
    if(drawn&&dist(hero.x,hero.y,TX-34,TY+14)<300&&hero.y>TY-190)
      ring959(TX-34,TY+14,76); /* ring glued to entrance */
    if(drawn&&dist(hero.x,hero.y,TX,TY)<920)
      label(TX-30,TY-760,'🗼 برج تغییر شغل و ارتقا','#ffd75e',30,true);
  }
  function drawWorkshop959(){
    /* v980 actual Rootwood carpenter piece, measured entrance .75 */
    const spec=['root',[185,605,545,945],.75],w=430;
    const h=w*(945-605)/(545-185),ex=WX+(.75-.5)*w;
    const drawn=drawPiece959(spec,WX,WY,w,h);
    if(drawn&&dist(hero.x,hero.y,ex,WY+47)<300&&hero.y>WY-190)
      ring959(ex,WY+47,58); /* ring on measured door + path */
    if(drawn&&dist(hero.x,hero.y,WX,WY)<920)
      label(WX,WY-h-18,'🪚 کارگاه نجار و معمار بیرون شهر',
        '#ffd75e',29,true);
  }
  function builderNpc961(q,b){
    const side=(b.place||0)>0?-1:1;
    const home=q.x+side*104,homeY=q.y+104;
    if(typeof SETTLE_ROW!=='undefined')
      SETTLE_ROW['داران — سازنده خانه تو']=5;
    return{b:{id:'outside-builder-961',name:'زمین تو',
        npc:'داران — سازنده خانه تو',icon:'🔨',
        acc:'#ffd75e',infoOnly:true,desc:'سازنده'},
      scene:'outside',x:home,y:homeY,home,homeY,
      t:2.1,phase:0,px:home,py:homeY,dir:-side,
      seed:.37,tempo:1.15,range:20};
  }
  /* v964 static descriptors are cached once: hall/building/
     court descriptors were rebuilt and court+garden arrays
     re-concatenated every frame and every collision probe */
  const hallCache964={},hallPropsCache964={},
    buildingCache964={},detailCache964={};
  function hall964(d,q){
    const k=d+'-'+q;
    if(!hallCache964[k])hallCache964[k]=hallsApi.hall(d,q);
    return hallCache964[k];
  }
  function hallProps964(d,q){
    const k=d+'-'+q;
    if(!hallPropsCache964[k])
      hallPropsCache964[k]=hallsApi.props(d,q);
    return hallPropsCache964[k];
  }
  function building964(d,q,side){
    const k=d+'-'+q+'-'+side;
    if(!buildingCache964[k])
      buildingCache964[k]=detail.building(d,q,side);
    return buildingCache964[k];
  }
  function detail964(d,q){
    const k=d+'-'+q;
    if(!detailCache964[k]){
      const qq=detail.quarters946[(d-1)*5+q-1];
      detailCache964[k]={qq,soft:qq?qq.courts.concat(qq.garden):[]};
    }
    return detailCache964[k];
  }
  /* v979 complete opaque fence, split only by depth: back and
     side runs behind the house, front run + gate posts + sign
     in front of the yard. No alpha band ever erases it (live
     v978 incomplete fence), the gate gap stays truly open and
     the inter-house lane stays open. Cached once, blitted. */
  const fenceCache979={};
  function fenceRun979(g,x0,y0,x1,y1){
    g.save();g.strokeStyle='rgba(20,26,12,.22)';g.lineWidth=10;
    g.lineCap='round';g.beginPath();
    g.moveTo(x0,y0+5);g.lineTo(x1,y1+5);g.stroke();
    const len=Math.hypot(x1-x0,y1-y0);
    const n=Math.max(1,Math.round(len/56));
    for(const dy of[-36,-18]){
      g.strokeStyle='#7a5632';g.lineWidth=9;g.beginPath();
      g.moveTo(x0,y0+dy);g.lineTo(x1,y1+dy);g.stroke();
      g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=3;
      g.beginPath();g.moveTo(x0,y0+dy-2);
      g.lineTo(x1,y1+dy-2);g.stroke();
    }
    for(let i=0;i<=n;i++){
      const px=x0+(x1-x0)*i/n,py=y0+(y1-y0)*i/n;
      g.fillStyle='#6b4a2a';g.fillRect(px-6,py-48,12,48);
      g.fillStyle='#8a6238';g.fillRect(px-8,py-52,16,8);
    }
    g.restore();
  }
  function fenceCanvas979(front){
    const key=front?'front':'back';
    if(fenceCache979[key])return fenceCache979[key];
    if(typeof document==='undefined'||!document.createElement)
      return null;
    try{
      const c=document.createElement('canvas');
      c.width=450;c.height=525; /* 360x420 at 1.25 clarity */
      const g=c.getContext('2d');g.scale(1.25,1.25);
      g.translate(180,210); /* origin = plot centre */
      if(front){
        fenceRun979(g,-142,172,-64,172);
        fenceRun979(g,64,172,142,172);
        for(const sx of[-64,64]){
          g.fillStyle='#6b4a2a';g.fillRect(sx-7,172-58,14,58);
          g.fillStyle='#8a6238';g.fillRect(sx-9,172-63,18,9);
        }
        /* sign stone + post the number label is glued to */
        g.fillStyle='#8d8578';g.beginPath();
        g.ellipse(116,158,27,16,0,0,7);g.fill();
        g.fillStyle='#6b4a2a';g.fillRect(112,104,8,48);
        g.fillStyle='#8a6238';g.fillRect(94,88,44,24);
      }else{
        fenceRun979(g,-118,-158,118,-158);
        fenceRun979(g,-118,-158,-142,172);
        fenceRun979(g,118,-158,142,172);
      }
      fenceCache979[key]=c;return c;
    }catch(e){return null}
  }
  function drawFence979(q,front){
    const c=fenceCanvas979(front);
    if(c){x.save();x.imageSmoothingEnabled=false; /* v980 FPS: 1:1 chunk blit like city ground */
      x.drawImage(c,q.x-180,q.y-210,360,420);x.restore();return}
    x.save();x.translate(q.x,q.y);
    if(front){fenceRun979(x,-142,172,-64,172);
      fenceRun979(x,64,172,142,172)}
    else{fenceRun979(x,-118,-158,118,-158);
      fenceRun979(x,-118,-158,-142,172);
      fenceRun979(x,118,-158,142,172)}
    x.restore();
  }
  function constructionFrac979(b){
    let delivered=0;
    if(typeof houseStageMats==='function'){
      const mats=houseStageMats(b.type,Math.min(5,b.stage+1));
      const need=mats.reduce((a,m)=>a+m.n,0);
      const got=mats.reduce((a,m)=>a+
        Math.min(m.n,(b.delivered||{})[m.key]||0),0);
      delivered=need?got/need:0;
    }
    if(b.readyAt){
      const total=stageSeconds959(b.type,b.stage+1);
      const timer=Math.max(0,Math.min(1,1-remain959(b)/total));
      return .35+.65*timer;
    }
    return delivered*.35;
  }
  /* v979 one active plot as clean depth entities: back fence,
     natural house or current-stage construction design, yard
     props, then the opaque front fence. Labels are glued to
     the drawn body/sign and only near it, never floating. */
  function drawPlotBack979(d,p,q){
    drawFence979(q,false);
    const occ=outsidePlots.find(v=>
      v.district===d&&v.plot===p);
    const mine=myPlot()&&myPlot().district===d&&
      myPlot().plot===p;
    const building=mine&&S.houseBuild&&
      !S.houseBuild.complete&&S.houseBuild.type;
    const type=building?S.houseBuild.type:
      (mine?myPlot().type:(occ?occ.house_type:0));
    const place=mine&&S.houseBuild?(S.houseBuild.place||0)*28:0;
    if(type>0){
      const geo=houseGeom980(type),w=geo.w,h=geo.h;
      const base=q.y+36,cx=q.x+place;
      const ex=cx+(geo.entrance-.5)*w;
      /* v980 door path: measured entrance -> gate -> street.
         The gate-to-street centre strip is in the map chunk;
         this bent stone path joins the actual door to that gate,
         so ring, path, door and interact are one place. */
      x.save();x.strokeStyle='#d8bd8e';x.lineWidth=64;
      x.lineCap='round';x.lineJoin='round';x.beginPath();
      x.moveTo(ex,base+8);x.lineTo(ex,q.y+118);
      x.lineTo(q.x,q.y+172);x.stroke();
      x.strokeStyle='rgba(255,240,200,.45)';x.lineWidth=10;
      x.beginPath();x.moveTo(ex,base+14);x.lineTo(ex,q.y+118);
      x.lineTo(q.x,q.y+172);x.stroke();x.restore();
      if(building){
        const b=S.houseBuild;
        /* only the current stage design, from its first moment */
        drawStage980(type,cx,base,b.stage,constructionFrac979(b));
        if(dist(hero.x,hero.y,q.x,q.y)<760){
          label(cx,base-h-18,'🏗️ '+HOUSE_TYPES[type-1]+
            ' — مرحله '+fa(Math.min(5,b.stage+1))+' از ۵'+
            (b.readyAt?(remain959(b)>0?
              ' — ⏳ '+clock959(remain959(b)):
              ' — ✅ آماده ساخت'):' — مواد مرحله را تحویل بده'),
            '#ffd75e',20,true);
          if(b.readyAt){ /* Clash progress bar glued to stage body */
            const total=stageSeconds959(type,b.stage+1);
            const pct=Math.max(0,Math.min(1,
              1-remain959(b)/total));
            x.save();x.fillStyle='rgba(20,12,0,.78)';
            x.fillRect(cx-92,base-h+8,184,15);
            x.fillStyle='#ffd75e';
            x.fillRect(cx-89,base-h+11,178*pct,9);
            x.strokeStyle='rgba(255,233,168,.9)';x.lineWidth=2;
            x.strokeRect(cx-92,base-h+8,184,15);x.restore();
          }
        }
      }else{
        const drawn=drawActual980(geo.spec,cx,base,w,{h});
        if(drawn&&dist(hero.x,hero.y,q.x,q.y)<560)
          label(cx,base-h-16,(mine?'🏠 خانهٔ تو — ':
            '🏡 '+(occ&&occ.hero_name?occ.hero_name+' — ':''))+
            HOUSE_TYPES[type-1],'#ffe9a8',20,true);
        if(drawn&&dist(hero.x,hero.y,ex,base+52)<300&&
           hero.y>base-70)ring959(ex,base+52,54);
      }
      /* yard props at the exact collision footprints */
      if(dist(hero.x,hero.y,q.x,q.y)<=760&&
         typeof drawEnvSpriteAt==='function'){
        drawEnvSpriteAt('lantern',q.x-122,q.y+112,88,d*3+p);
        drawEnvSpriteAt('bench',q.x-104,q.y+58,80,d+p);
        drawEnvSpriteAt('barrel',q.x+112,q.y+64,54,d*7+p);
        drawEnvSpriteAt('lantern',q.x-88,q.y+158,84,d*17+p);
        drawEnvSpriteAt('lantern',q.x+88,q.y+158,84,d*19+p);
        if(d%2===0)
          drawEnvSpriteAt('stone',q.x+96,q.y+132,64,d*5+p);
      }
    }
  }
  function drawPlotFront979(d,p,q){
    drawFence979(q,true);
    if(dist(hero.x,hero.y,q.x+116,q.y+120)<460)
      label(q.x+116,q.y+76,'قطعه '+fa(p),'#fff2c4',19,true);
  }
  const LAND_LABEL979={1:'⚓ اسکله دریاچه',2:'🌸 باغ شکوفه',
    3:'⛏️ معدن آهن سرد',4:'🗿 خرابه و غار',5:'🌾 انبار مزرعه',
    6:'⛵ بندر و قایق‌ها',7:'🌾 آسیاب رود',8:'🗼 برج دیده‌بانی',
    9:'🔮 بلورهای آسمانی',10:'👑 تاج خاکستر'};
  const LAND_SPEC980={1:0,2:3,3:9,4:12,5:8,6:10,7:4,8:13,9:18,10:16};
  function drawLandmark979(d){
    if(typeof outLandmarkSpot669!=='function')return;
    const[px,py]=outLandmarkSpot669(d),base=py+150;
    const spec=PIECES980[LAND_SPEC980[d]||0],box=spec[1];
    const w=390,h=w*(box[3]-box[1])/(box[2]-box[0]);
    const drawn=drawPiece959(spec,px,base,w,h);
    if(drawn&&dist(hero.x,hero.y,px,py)<920)
      label(px,base-h-18,LAND_LABEL979[d],'#ffe9a8',24,true);
  }
  function cleanExtra959(){
    if(scene!=='outside')return[];
    const out=[];
    /* v960: clean set was uncapped inside 1300px (hundreds of
       sprites at district seams -> FPS collapse). Tag kinds,
       camera-cull to viewBox, balanced city-frame quotas;
       near-hero solids never dropped (no invisible wall). */
    const push=(ex,ey,f,kind,keep974,bw,bh)=>{
      const dx964=hero.x-ex,dy964=hero.y-ey;
      out.push({y:ey,x:ex,piece:true,f,keep974:!!keep974,
        w975:bw||0,h975:bh||0,
        kind960:kind||'soft',d960:dx964*dx964+dy964*dy964})};
    /* v976 live green empty: one fault while assembling any
       clean section was caught by the rich base as a whole
       depthExtra fault, deleting every hall/tower/workshop.
       Sections are isolated; buildings survive a bad prop. */
    const section976=f=>{try{f()}catch(e){
      window.__outsideCleanFault976=
        (window.__outsideCleanFault976||0)+1}};

    /* district identity entrances/avenues/seam pairs: drawn
       props only, soft except their own footprints */
    section976(()=>{if(identity&&identity.props){
      const idProps=identityPropsNear968(hero.x,hero.y,950) /* v978 FPS: identity detail only where readable */; /* v968 spatial */
      for(const p of idProps)
        if(Math.abs(hero.x-p.x)<950&&
           Math.abs(hero.y-p.y)<950&&
           !(typeof outInWater==='function'&&outInWater(p.x,p.y)))
          push(p.x,p.y,()=>{
            if(typeof drawEnvSpriteAt==='function')
              drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},'prop');
      if(identity.crossings956){
        let cross=null,cd=650; /* v979 label glued to crossing, never floating */
        for(const c of identity.crossings956){
          const dd=dist(hero.x,hero.y,c.x,c.y);
          if(dd<cd){cd=dd;cross=c}
        }
        if(cross)push(cross.x,cross.y+64,()=>{
          label(cross.x,cross.y-176,
            DISTRICTS[cross.left-1][0]+' ⇄ '+
            DISTRICTS[cross.right-1][0],'#ffe9a8',23,true)},'label');
      }
    }});
    /* v976 physical quarter entrances: nearest entrance is
       never quota/camera dropped, so crossing into a quarter
       always passes its drawn posts, lanterns, ring and name */
    section976(()=>quarterEntrances976(hero.x,hero.y,1150) /* v978 FPS */.forEach((e,ei)=>{
      if(quartersApi.props&&(ei===0||e.d<900)) /* v978 FPS */
        for(const p of quartersApi.props(e.district,e.quarter))
          if(!(typeof outInWater==='function'&&
               outInWater(p.x,p.y)))
            push(p.x,p.y,()=>{
              if(typeof drawEnvSpriteAt==='function')
                drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},
              'prop',ei===0&&e.d<950);
      push(e.x,e.y+56,()=>{
        if(dist(hero.x,hero.y,e.x,e.y+56)<300)ring959(e.x,e.y+56,54);
        if(e.d<650)label(e.x,e.y-208,'🏡 محله '+fa(e.quarter)+' — '+
          quartersApi.names[e.district-1][e.quarter-1]+
          ' — ۲ زمین فعال','#ffe9a8',30,true)},
        'label',ei===0&&e.d<1150);
    }));
    section976(()=>{for(const d of nearDistricts959(hero.x,hero.y)){
      if(identity&&identity.entrance){
        const e=identity.entrance(d);
        if(Math.abs(hero.x-e.x)<1400&&
           Math.abs(hero.y-e.y)<1400)
          push(e.x,e.y+56,()=>{
            if(dist(hero.x,hero.y,e.x,e.y)<700)label(e.x,e.y-208,'🏡 '+identity.identity[d-1][2]+
              ' — '+DISTRICTS[d-1][0]+' — ۱۰ زمین فعال',
              '#ffe9a8',30,true)},'label');
      }
      for(const q of quartersNear959(d,hero.y)){
        if(hallsApi&&hallsApi.hall){
          const a=hall964(d,q);
          if(Math.abs(hero.x-a.x)<1700&&
             Math.abs(hero.y-a.baseY)<1700){ /* v975 candidate range beyond keep range */
            /* v974 live: hall ring/button appeared with no hall
               building. The building entity is sorted/quota'd by
               baseY distance, so a hall whose ring is in interact
               range could be camera/quota-dropped while its ring
               target stayed live: an invisible entrance. A hall
               with its ring within 980 is never dropped. */
            push(a.x,a.baseY,()=>{
              const drawn980=drawPiece959(a.spec,a.x,a.baseY,a.w,a.h);
              if(drawn980&&dist(hero.x,hero.y,a.ring.x,a.ring.y)<300&&hero.y>a.ring.y-190)
                ring959(a.ring.x,a.ring.y,54); /* v980 ring only with actual body */
              if(drawn980&&dist(hero.x,hero.y,a.x,a.baseY)<920)
                label(a.x,a.baseY-a.h-16,'🏛️ '+a.name,
                  '#ffe9a8',22,true)},'building',
              dist(hero.x,hero.y,a.ring.x,a.ring.y)<1500,
              a.w,a.h); /* v975 hall visible on approach, bounds-culled */
            if(dist(hero.x,hero.y,a.x,a.baseY)<1100) /* v978 FPS */
            for(const p of hallProps964(d,q))
              push(p.x,p.y,()=>{
                if(typeof drawEnvSpriteAt==='function')
                  drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},'prop');
          }
        }
        if(detail&&detail.building){
          for(const side of[-1,1]){
            const b=building964(d,q,side);
            if(Math.abs(hero.x-b.x)<1500&&
               Math.abs(hero.y-b.baseY)<1500){
              push(b.x,b.baseY,()=>{
                const drawn980=drawPiece959(b.spec,b.x,b.baseY,b.w,b.h);
                if(drawn980&&dist(hero.x,hero.y,b.ring.x,b.ring.y)<300&&hero.y>b.ring.y-190){ /* v980 no empty ring */
                  ring959(b.ring.x,b.ring.y,50);
                  label(b.x,b.baseY-b.h-14,'🏡 '+b.name,
                    '#ffe9a8',22,true);
                }},'building',
                dist(hero.x,hero.y,b.ring.x,b.ring.y)<900,
                b.w,b.h); /* v976 decorative approach never dropped */
            }
          }
          /* v965 court+garden soft detail once per quarter:
             it was pushed inside the two-building side loop, so
             every flower/bush/pebble drew twice (crowd + FPS) */
          for(const p of detail964(d,q).soft)
            if(Math.abs(hero.x-p.x)<850&&
               Math.abs(hero.y-p.y)<850&& /* v978 FPS soft radius */
               !(typeof outInWater==='function'&&
                 outInWater(p.x,p.y)))
              push(p.x,p.y,()=>{
                if(typeof drawEnvSpriteAt==='function')
                  drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},'soft');
          const qq=detail964(d,q).qq;
          if(qq&&typeof drawNpc==='function')
            for(const n of qq.neighbours){
              if(Math.abs(hero.x-n.home)>1450||
                 Math.abs(hero.y-n.homeY)>520)continue;
              const st=npcState968(n);n.x=st.x;n.y=st.y;n.dir=st.dir; /* v968 */
              if(Math.abs(hero.x-n.x)<900&&
                 Math.abs(hero.y-n.y)<900 /* v978 FPS */)
                push(n.x,n.y,()=>drawNpc(n),'npc');
            }
        }
      }
    }});
    section976(()=>{
    /* v975 live tower/workshop invisible from afar: building
       quota sorted by base distance dropped them behind nearer
       decorative houses while approaching. Landmarks are never
       quota-dropped inside their approach range. */
    if(Math.abs(hero.x-TX)<2100&&Math.abs(hero.y-TY)<2100)
      push(TX,TY,drawTower959,'building',true,560,832);
    if(Math.abs(hero.x-WX)<2100&&Math.abs(hero.y-WY)<2100)
      push(WX,WY,drawWorkshop959,'building',true,620,586);
    /* v979 construction body, stage design, countdown and
       progress are one plot entity below; only the living
       builder is separate. No floating construction label. */
    const m=myPlot(),b=S.houseBuild;
    if(m&&b&&!b.complete&&b.type&&b.readyAt&&
       typeof drawNpc==='function'){
      const q=plotPos(m.district,m.plot);
      if(Math.abs(hero.x-q.x)<1300&&Math.abs(hero.y-q.y)<1300){
        const bn=builderNpc961(q,b),st=builderState968At(q,b);
        bn.x=st.x;bn.y=st.y;bn.dir=st.dir;
        push(bn.x,bn.y,()=>drawNpc(bn),'npc');
      }
    }
    /* v979 active plots, landmarks, plaza, return gate,
       bridge rails, waterfall and living place NPCs are part
       of the clean set; the legacy renderer is bypassed. */
    if(typeof activePlots959==='function'&&
       typeof plotPos==='function')
      for(const d of nearDistricts959(hero.x,hero.y))
        for(const p of activePlots959(d)){
          const q=plotPos(d,p);
          if(Math.abs(hero.x-q.x)>1500||
             Math.abs(hero.y-q.y)>1500)continue;
          push(q.x,q.y+40,()=>drawPlotBack979(d,p,q),
            'building',dist(hero.x,hero.y,q.x,q.y)<980,360,560);
          push(q.x,q.y+172,()=>drawPlotFront979(d,p,q),
            'prop',dist(hero.x,hero.y,q.x,q.y+172)<980,360,240);
        }
    for(const d of nearDistricts959(hero.x,hero.y)){
      if(typeof outLandmarkSpot669==='function'){
        const ls=outLandmarkSpot669(d);
        if(Math.abs(hero.x-ls[0])<1500&&
           Math.abs(hero.y-ls[1])<1500)
          push(ls[0],ls[1]+150,()=>drawLandmark979(d),
            'building',dist(hero.x,hero.y,ls[0],ls[1])<980,
            430,360);
      }
    }
    if(Math.abs(hero.x-OUT_W/2)<1500&&
       Math.abs(hero.y-OUT_H/2)<1500){
      if(typeof drawPlazaFountain864==='function')
        push(OUT_W/2,OUT_H/2+178,()=>{
          drawPlazaFountain864();
        },'building',true,420,420);
      if(typeof drawPlazaStall864==='function')
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4;
          const sx=OUT_W/2+Math.cos(a)*520;
          const sy=OUT_H/2+Math.sin(a)*360;
          push(sx,sy+140,()=>drawPlazaStall864(i,sx,sy),
            'building',dist(hero.x,hero.y,sx,sy)<980,260,280);
        }
    }
    if(Math.abs(hero.x-OUT_W/2)<1500&&
       Math.abs(hero.y-(OUT_H-420))<1500)
      push(OUT_W/2,OUT_H-400,()=>{
        /* v980 actual Ash City south-gate piece, city method */
        const spec=['city',[560,1075,830,1310],.50],w=500;
        const h=w*(1310-1075)/(830-560);
        const drawn=drawPiece959(spec,OUT_W/2,OUT_H-400,w,h);
        if(drawn&&dist(hero.x,hero.y,OUT_W/2,OUT_H-420)<920)
          label(OUT_W/2,OUT_H-400-h-18,
            '🏰 دروازه برگشت به شهر خاکستر','#ffd75e',28,true);
        if(drawn&&dist(hero.x,hero.y,OUT_W/2,OUT_H-353)<300)
          ring959(OUT_W/2,OUT_H-353,62);
      },'building',true,520,470);
    /* v980 bridge/causeway rails are one kept depth entity per
       crossing, aligned with the deck in the map chunk and its
       approaches; deck centre open, rails solid where drawn */
    for(const [bd,bcy] of [[1,1140],[2,2020],[7,1140],[9,7300]]){
      const br=districtRect(bd),bx=br.x+br.w/2,by=br.y+bcy;
      if(Math.abs(hero.x-bx)<1500&&Math.abs(hero.y-by)<1500)
        push(bx,by+470,()=>{
          x.save();x.strokeStyle='#7a5632';x.lineWidth=10;
          x.lineCap='round';
          for(const side of[-146,146]){
            x.beginPath();x.moveTo(bx+side,by-470);
            x.lineTo(bx+side,by+470);x.stroke();
            x.strokeStyle='rgba(255,220,170,.4)';x.lineWidth=3;
            x.beginPath();x.moveTo(bx+side,by-474);
            x.lineTo(bx+side,by+466);x.stroke();
            x.strokeStyle='#7a5632';x.lineWidth=10;
            x.fillStyle='#6b4a2a';
            for(let yy=by-440;yy<=by+440;yy+=110)
              x.fillRect(bx+side-7,yy-52,14,52);
          }
          x.restore();
        },'prop',dist(hero.x,hero.y,bx,by)<1150,340,980);
    }
    {const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
     if(Math.abs(hero.x-wx)<1500&&Math.abs(hero.y-wy)<1500)
       push(wx,wy+150,()=>{
         x.save();
         x.fillStyle='#6d6258';x.beginPath();
         x.ellipse(wx,wy+40,300,190,0,0,7);x.fill();
         x.fillStyle='#2e7ab8';
         x.fillRect(wx-92,wy-230,184,330);
         x.fillStyle='rgba(190,235,255,.55)';
         for(let i=0;i<5;i++)
           x.fillRect(wx-72+i*34,wy-220,14,310);
         x.fillStyle='#2e7ab8';x.beginPath();
         x.ellipse(wx,wy+132,270,82,0,0,7);x.fill();
         x.restore();
         if(dist(hero.x,hero.y,wx,wy)<920)
           label(wx,wy-270,'💧 آبشار شکوفه','#bfefff',24,true);
       },'building',dist(hero.x,hero.y,wx,wy)<980,600,560);}
    if(typeof placeNpcs==='function'&&
       typeof drawNpc==='function')
      for(const n of placeNpcs()){
        if(n.scene!=='outside')continue;
        if(Math.abs(hero.x-n.x)<1100&&
           Math.abs(hero.y-n.y)<1100)
          push(n.x,n.y,()=>drawNpc(n),'npc');
      }
    });
    const vb=(typeof viewBox!=='undefined')?viewBox:null;
    const culled=vb?out.filter(e=>{
      /* v972 camera cull ran before the near-solid quota, so a
         solid hall/building/prop/NPC within collision range
         could be culled by a small/zoomed viewBox while its
         footprint stayed solid: an invisible wall. Solids in
         movement range are never camera-culled; soft detail
         and labels still cull for FPS. */
      const solid972=e.kind960==='npc'||
        e.kind960==='building'||e.kind960==='prop';
      if(e.keep974)return true; /* v974 hall entrance visible */
      if(solid972&&e.d960<560*560)return true;
      /* v975 cull by drawn bounds, never centre/base: a tall
         hall/tower whose base is below the frame still covers
         the screen and must not vanish */
      const hw975=(e.w975||340)/2,hh975=e.h975||360;
      return e.x+hw975>vb.x0-60&&e.x-hw975<vb.x1+60&&
        e.y>vb.y0-60&&e.y-hh975<vb.y1+60}):out;
    const low=(typeof perfScale!=='undefined'&&perfScale<.62);
    const quota={npc:10,building:8,prop:6,soft:6,label:4}; /* v980 live FPS5-13: city frame, near solids never dropped */
    if(low)for(const k in quota)
      quota[k]=Math.max(3,Math.round(quota[k]*.55)); /* v978 low-perf frame */
    const used={},kept=[];
    culled.sort((a,b)=>a.d960-b.d960);
    for(const e of culled){
      const k=e.kind960;
      /* v964 a solid entity inside movement/routing range is
         never budget-dropped while its collision stays: that
         was an invisible wall. Soft detail/labels keep quota. */
      const solid964=k==='npc'||k==='building'||k==='prop';
      if(e.keep974||e.d960<(solid964?560*560:300*300)||
         (used[k]||0)<quota[k]){
        used[k]=(used[k]||0)+1;kept.push(e)}
    }
    return kept;
  }
  const prevDraw959=drawOutside;
  let miniScene974='';
  drawOutside=function(cam){
    if(scene!=='outside')return prevDraw959(cam);
    /* v974 live: after leaving a hall the minimap kept the
       interior map for seconds (drawMini is throttled by time
       AND frame count, which at low FPS is a long stale map).
       Scene entry to outside redraws the minimap immediately
       once, outside the throttle. */
    if(miniScene974!=='outside'){
      miniScene974='outside';
      /* v975 exit minimap reset now, not next rAF: at FPS 3-5
         the deferred redraw left the hall map on screen */
      if(typeof drawMini==='function')
        try{drawMini()}catch(e){}
    }
    /* v979 FPS root: v978 redesigned the ground but still
       called the whole legacy drawOutside underneath (water,
       district labels, plot grounds/bands, landmarks, plaza,
       NPCs, construction and gate again), so FPS stayed 3-11
       and legacy ghost/floating-label/incomplete-fence pieces
       painted over the new map. The outside map is deleted:
       direct clean renderer only — map chunk ground, clean
       depth entities, hero/companion/remote/cats. */
    window.__outsideResetDraw973=true;
    window.__depthExtra852=cleanExtra959;
    cam=cam||{};const camX979=cam.x==null?hero.x:cam.x;
    const camY979=cam.y==null?hero.y:cam.y;
    const vx0=camX979-(cam.viewW||1600)/2-260;
    const vx1=camX979+(cam.viewW||1600)/2+260;
    const vy0=camY979-(cam.viewH||1200)/2-320;
    const vy1=camY979+(cam.viewH||1200)/2+320;
    x.save();
    try{drawGround(vx0,vy0,vx1,vy1)}catch(e){
      window.__outsideCleanFault976=
        (window.__outsideCleanFault976||0)+1;
      x.globalAlpha=1;x.fillStyle='#7fbc52';
      x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    }
    x.restore();x.globalAlpha=1;
    /* v980 FPS: assembling the clean set (identity/halls/detail/
       NPC scans) every frame was the remaining frame cost after
       the legacy renderer died. Cache the assembled set for
       100ms per 192px hero cell + build signature; hero, remote
       players and cats are still added fresh every frame. */
    const cleanKey980=Math.floor(hero.x/192)+','+
      Math.floor(hero.y/192)+'|'+Math.floor(Date.now()/100)+'|'+
      solidSig968();
    if(window.__cleanKey980!==cleanKey980){
      window.__cleanKey980=cleanKey980;
      window.__cleanEnts980=cleanExtra959();
    }
    const ents=(window.__cleanEnts980||[]).slice();
    window.__outsideCleanEnts979=ents;
    if(typeof remotePlayers!=='undefined'&&remotePlayers)
      for(const rp of remotePlayers.values())
        if(rp.scene==='outside'&&
           Math.abs(hero.x-rp.x)<1400&&
           Math.abs(hero.y-rp.y)<1400)
          ents.push({y:rp.y,x:rp.x,
            f:()=>drawRemotePlayer(rp)});
    if(typeof CATS!=='undefined'&&CATS&&
       typeof drawCat==='function')
      for(const c of CATS)
        if(c.scene==='outside'&&
           Math.abs(hero.x-c.x)<1100&&
           Math.abs(hero.y-c.y)<1100)
          ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
    ents.push({y:hero.y,x:hero.x,f:()=>{
      if(typeof drawHeroRing==='function')drawHeroRing();
      if(typeof drawHero==='function')
        drawHero(typeof heroAlpha!=='undefined'?heroAlpha:1);
    }});
    ents.push({y:(typeof compPos!=='undefined'&&compPos?
      compPos.y:hero.y+16),x:hero.x,f:()=>{
      if(typeof drawCompanion==='function')drawCompanion();
    }});
    ents.sort((a,b)=>a.y-b.y);
    for(const e of ents){
      x.save();
      try{e.f();x.restore()}catch(err){
        try{x.restore()}catch(_e){}
        window.__outsideCleanFault976=
          (window.__outsideCleanFault976||0)+1;
      }
      x.globalAlpha=1;x.globalCompositeOperation='source-over';
      x.shadowBlur=0;if(x.setLineDash)x.setLineDash([]);
    }
    window.__outsideResetDraw973=false;
  };
  if(typeof drawInterior==='function'){
    const prevDrawInterior974=drawInterior;
    drawInterior=function(){
      if(miniScene974!=='in'){
        miniScene974='in';
        if(typeof drawMini==='function')
          try{drawMini()}catch(e){}
      }
      return prevDrawInterior974();
    };
  }

  /* v960 identity props are static: cache per district set so
     solidAt probes never rebuild arrays (FPS).
     v968: that cached array was still scanned whole on every
     collision probe and every frame (all seam props included),
     while this clean solidAt sits outside the v905 collision
     memo. Index the static props in 512px cells once and only
     visit cells overlapping the query radius. */
  const idCache960={};
  function identityIndex968(px,py){
    const ds=nearDistricts959(px,py),key=ds.join(',');
    if(!idCache960[key]){
      /* v976 a faulting identity table must not throw through
         every collision probe/frame (FPS collapse, hero stuck
         on an invisible wall); cache the empty index once */
      try{
        const arr=[];
        for(const d of ds)arr.push(...identity.props(d));
        if(identity.seamProps)arr.push(...identity.seamProps);
        const cells=new Map();
        for(const p of arr){
          const ck=Math.floor(p.x/512)+','+Math.floor(p.y/512);
          if(!cells.has(ck))cells.set(ck,[]);
          cells.get(ck).push(p);
        }
        idCache960[key]={arr,cells};
      }catch(e){
        window.__outsideCleanFault976=
          (window.__outsideCleanFault976||0)+1;
        idCache960[key]={arr:[],cells:new Map()};
      }
    }
    return idCache960[key];
  }
  function identityPropsNear968(px,py,rad){
    const idx=identityIndex968(px,py),out=[];
    const x0=Math.floor((px-rad)/512),x1=Math.floor((px+rad)/512);
    const y0=Math.floor((py-rad)/512),y1=Math.floor((py+rad)/512);
    for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){
      const cell=idx.cells.get(cx+','+cy);
      if(cell)for(const p of cell)
        if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
    }
    return out;
  }
  /* v968 frame-local caches: NPC state, builder state and the
     drawn construction footprint table are identical for every
     probe inside one frame; rebuilding them per routing/cat/
     depenetration probe was pure FPS cost. Frame change (or a
     build/occupancy signature change below) invalidates. */
  function frame968(){
    return typeof _frame919!=='undefined'?_frame919:
      Math.floor(Date.now()/16);
  }
  const npcStateCache968=new WeakMap();
  function npcState968(n){
    const f=frame968(),hit=npcStateCache968.get(n);
    if(hit&&hit.f===f)return hit.st;
    const st=npcState(n);
    npcStateCache968.set(n,{f,st});
    return st;
  }
  let builderState968={key:'',st:null};
  function builderState968At(q,b){
    const key=frame968()+'|'+q.x+'|'+q.y+'|'+(b.place||0);
    if(builderState968.key!==key)
      builderState968={key,st:npcState(builderNpc961(q,b))};
    return builderState968.st;
  }
  let footprintCache968={key:'',pts:[]};
  function constructionFootprints968(pq){
    const b=S.houseBuild;
    const delivered=Object.keys(b.delivered||{}).sort()
      .map(k=>k+':'+b.delivered[k]).join(',');
    const key=frame968()+'|'+pq.district+'|'+pq.plot+'|'+
      b.type+'|'+b.stage+'|'+(b.place||0)+'|'+(b.readyAt||0)+
      '|'+delivered;
    if(footprintCache968.key!==key)
      footprintCache968={key,pts:
        window.__constructionFootprints907(pq,b.type,b.stage,
          b.delivered,b)};
    return footprintCache968.pts;
  }
  /* ---- collision only from drawn footprints ---- */
  function fenceSolid959(px,py,q){
    /* v975 live walked through fence: the old 18px point band
       was thinner than one low-FPS movement step (17px) plus
       the hero footprint, so the probe jumped the line.
       Distance to the drawn fence segments with a 16px
       footprint radius; gate gap between +-64 stays open. */
    const seg=(x0,y0,x1,y1)=>{
      const ex=x1-x0,ey=y1-y0,L2=ex*ex+ey*ey;
      let t=L2?((px-x0)*ex+(py-y0)*ey)/L2:0;
      t=Math.max(0,Math.min(1,t));
      const dx=px-(x0+ex*t),dy=py-(y0+ey*t);
      return dx*dx+dy*dy<256;
    };
    return seg(q.x-118,q.y-158,q.x+118,q.y-158)||
      seg(q.x-118,q.y-158,q.x-142,q.y+172)||
      seg(q.x+118,q.y-158,q.x+142,q.y+172)||
      seg(q.x-142,q.y+172,q.x-64,q.y+172)||
      seg(q.x+64,q.y+172,q.x+142,q.y+172);
  }
  const prevSolid959=solidAt;
  function solidClean968(px,py){
    if(scene!=='outside')return prevSolid959(px,py);
    if(px<24||py<24||px>OUT_W-24||py>OUT_H-24)return true;
    if(typeof outInWater==='function'&&outInWater(px,py)&&
       !(typeof outOnBridge==='function'&&outOnBridge(px,py)))
      return true;
    /* active plots: fence line + drawn house base, gate open */
    const pq=typeof plotAt==='function'?plotAt(px,py):null;
    if(pq&&pq.d<520){
      if(fenceSolid959(px,py,pq))return true;
      const occ=outsidePlots.find(v=>
        v.district===pq.district&&v.plot===pq.plot);
      const mine=myPlot()&&myPlot().district===pq.district&&
        myPlot().plot===pq.plot;
      const type=mine?myPlot().type:(occ?occ.house_type:0);
      const building=mine&&S.houseBuild&&
        !S.houseBuild.complete&&S.houseBuild.type;
      const hx960=pq.x+(mine&&S.houseBuild?
        (S.houseBuild.place||0)*28:0);
      const geo980=houseGeom980(type||1);
      const ex980=hx960+(geo980.entrance-.5)*geo980.w;
      if((type>0||building)&&
         Math.abs(px-hx960)<geo980.w*.42&&
         py>pq.y+36-Math.min(210,geo980.h*.62)&&py<pq.y+42&&
         !(Math.abs(px-ex980)<44&&py>pq.y-6))
        return true; /* v980 actual body solid, measured door open */
      /* v967 drawn construction footprints (posts, scaffold,
         piles, lantern, bench) are solid exactly where drawn,
         timer-aware; gate, entrance path and lane stay open */
      /* v979 direct renderer draws the natural stage body
         itself; legacy scaffold/pile footprints are not drawn,
         so they must not remain as invisible walls. Body base
         and fence above are the exact solid footprints. */
      /* v972 finished-house yard detail is drawn by the rich
         plot renderer (bench/barrel/lanterns/sign stone) but
         the clean collision ignored it: walk-through drawn
         props. Footprints mirror the drawn positions exactly
         and only while that yard is drawn (hero within 760),
         so far routing never meets an unseen wall. Gate path
         centre and inter-house lane stay open. */
      if(type>0&&dist(hero.x,hero.y,pq.x,pq.y)<=760){
        const yard972=[
          [pq.x-122,pq.y+112,15],[pq.x-104,pq.y+58,30],
          [pq.x+112,pq.y+64,22],[pq.x-88,pq.y+158,15],
          [pq.x+88,pq.y+158,15],[pq.x+116,pq.y+158,22]];
        if(pq.district%2===0)yard972.push([pq.x+96,pq.y+132,22]);
        for(const pt of yard972)
          if(dist(px,py,pt[0],pt[1])<pt[2])return true;
      }
    }
    for(const d of nearDistricts959(px,py)){
      for(const q of quartersNear959(d,py)){
        if(hallsApi&&hallsApi.hall){
          const a=hall964(d,q);
          if(Math.abs(px-a.x)<a.w*.42&&
             py>a.baseY-Math.min(210,a.h*.58)&&py<a.baseY+8&&
             !(Math.abs(px-a.ring.x)<42&&py>a.baseY-76))
            return true; /* v975 hall body solid, entrance corridor open */
          for(const p of hallProps964(d,q))
            if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
        }
        /* v976 drawn quarter-entrance props solid exactly at
           their footprints, only while that entrance is in the
           drawn set; the ring centre stays open */
        if(quartersApi&&quartersApi.props&&quartersApi.entrance){
          const e976=quartersApi.entrance(d,q);
          if(dist(hero.x,hero.y,e976.x,e976.y)<1500&&
             Math.abs(px-e976.x)<340&&Math.abs(py-e976.y)<160)
            for(const p of quartersApi.props(d,q))
              if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
        }
        if(detail&&detail.building)
          for(const side of[-1,1]){
            const b=building964(d,q,side);
            if(Math.abs(px-b.x)<b.w*.42&&
               py>b.baseY-Math.min(180,b.h*.55)&&py<b.baseY+8&&
               !(Math.abs(px-b.ring.x)<38&&py>b.baseY-64))
              return true; /* v975 decorative body solid, entrance open */
          }
      }
      if(typeof outLandmarkSpot669==='function'&&
         typeof outLandmarkSolid669==='function'){
        const ls=outLandmarkSpot669(d);
        if(Math.abs(px-ls[0])<900&&Math.abs(py-ls[1])<700&&
           outLandmarkSolid669(px,py))return true;
      }
    }
    /* v972 plaza collision mirrors the drawn fountain basin
       and stall counters exactly (the clean ellipse/counter
       was offset: invisible edge + walk-through counter) */
    if(Math.abs(px-OUT_W/2)<900&&Math.abs(py-OUT_H/2)<700){
      if(((px-OUT_W/2)/132)**2+((py-(OUT_H/2+54))/58)**2<1)
        return true;
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        const sx=OUT_W/2+Math.cos(a)*520;
        const sy=OUT_H/2+Math.sin(a)*360;
        if(Math.abs(px-sx)<112&&py>sy+16&&py<sy+80)return true;
      }
    }
    /* v972 drawn bridge rails + waterfall cliff: the base
       renderer draws them, the clean collision dropped them
       (walk-through rails/cliff). Deck and path around open. */
    if(typeof districtRect==='function'){
      for(const [bd,bcy] of [[1,1140],[2,2020],[7,1140],[9,7300]]){
        const br=districtRect(bd);
        if(Math.abs(Math.abs(px-(br.x+br.w/2))-146)<18&&
           Math.abs(py-(br.y+bcy))<470)return true;
      }
      const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
      if(Math.abs(px-wx)<275&&py>wy-90&&py<wy+132)return true;
    }
    /* job tower + workshop drawn bases, entrances open */
    if(px>TX-252&&px<TX+196&&py>TY-112&&py<TY+6&&
       !(px>TX-112&&px<TX+42&&py>TY-96))return true;
    if(Math.abs(px-WX)<190&&py>WY-250&&py<WY+6&&
       !(Math.abs(px-(WX+108))<46&&py>WY-76))return true; /* v980 actual workshop body, measured door open */
    /* v972 return-gate pillars are the drawn gate piece's
       pillars at +-99 (clean circles at +-158 were invisible
       walls beside walk-through drawn pillars); centre open */
    for(const s of[-99,99])
      if(Math.abs(px-(OUT_W/2+s))<32&&
         py>OUT_H-420-90&&py<OUT_H-420+20)return true;
    /* identity entrance posts, centre open */
    if(identity&&identity.props){
      for(const p of identityPropsNear968(px,py,90)) /* v968 spatial */
        if(p.r>0&&Math.abs(px-p.x)<90&&Math.abs(py-p.y)<90&&
           dist(px,py,p.x,p.y)<p.r)return true;
    }
    /* v961 drawn builder body is solid, exactly its footprint */
    const bm=myPlot(),bb=S.houseBuild;
    if(bm&&bb&&!bb.complete&&bb.type&&bb.readyAt){
      const bq=plotPos(bm.district,bm.plot);
      if(Math.abs(px-bq.x)<260&&Math.abs(py-bq.y)<260){
        const st=builderState968At(bq,bb); /* v968 */
        if(dist(px,py,st.x,st.y)<21)return true;
      }
    }
    /* living bodies that are drawn (squared, no sqrt/probe) */
    if(typeof placeNpcs==='function')
      for(const n of placeNpcs()){
        if(n.scene!=='outside')continue;
        const dx=px-n.x,dy=py-n.y;
        if(dx*dx+dy*dy<441)return true;
      }
    if(detail&&detail.quarters946)
      for(const d of nearDistricts959(px,py))
        for(const q of quartersNear959(d,py)){
          const qq=detail964(d,q).qq;
          if(!qq)continue;
          for(const n of qq.neighbours){
            if(Math.abs(px-n.home)>380||
               Math.abs(py-n.homeY)>90)continue;
            const st=npcState968(n); /* v968 */
            if(dist(px,py,st.x,st.y)<21)return true;
          }
        }
    return false;
  };

  /* v968 ROOT: this clean solidAt replaced the v905 memoised
     one, so every movement/routing/cat/depenetration probe
     rescanned districts, halls, identity props, NPCs and the
     construction table. Memoise per frame at half-pixel
     resolution; the signature carries build + occupancy state
     so a cancel/claim/placement between frames can never be
     served a stale wall or a stale opening. */
  const solidMemo968=new Map();
  const plotsId968=new WeakMap();let plotsSeq968=0;
  function solidSig968(){
    const b=S.houseBuild,m=myPlot();
    let pid=0;
    if(typeof outsidePlots!=='undefined'&&outsidePlots){
      pid=plotsId968.get(outsidePlots)||0;
      if(!pid){pid=++plotsSeq968;plotsId968.set(outsidePlots,pid)}
    }
    return frame968()+'|'+pid+'|'+
      (typeof outsidePlots!=='undefined'&&outsidePlots?
        outsidePlots.length:0)+'|'+
      (m?m.district+'/'+m.plot+'/'+(m.type||0):'-')+'|'+
      (b?[b.district,b.plot,b.type,b.stage,b.complete?1:0,
        b.place||0,b.readyAt||0,
        Object.keys(b.delivered||{}).sort()
          .map(k=>k+':'+b.delivered[k]).join(',')].join('/'):
        '-');
  }
  let solidSigCache968='';
  solidAt=function(px,py){
    /* v975 FPS inside hall 3-5: every probe walked the whole
       legacy wrapper chain (dozens of outside scans) before
       reaching the hall solid. Inside a hall only the hall
       room + stations/resident are solid, directly. */
    if(scene==='in'&&typeof curB!=='undefined'&&curB&&
       curB.outsideHall919){
      const hi=window.__outsideHallInteriors919;
      const hl=window.__outsideHallLife920;
      if(hi&&hi.solid&&hi.solid(px,py,curB.district,curB.quarter))
        return true;
      if(hl&&hl.solid&&hl.solid(px,py,curB.district,curB.quarter))
        return true;
      if(hi&&hi.solid)return false;
    }
    if(scene!=='outside')return prevSolid959(px,py);
    const sig=solidSig968();
    if(sig!==solidSigCache968){
      solidSigCache968=sig;solidMemo968.clear();
    }
    const key=Math.round(px*2)+','+Math.round(py*2);
    const hit=solidMemo968.get(key);
    if(hit!==undefined)return hit;
    let result=false;
    try{result=solidClean968(px,py)}catch(e){
      window.__outsideCleanFault976=
        (window.__outsideCleanFault976||0)+1;
    }
    if(solidMemo968.size>1600)solidMemo968.clear();
    solidMemo968.set(key,result);
    return result;
  };

  /* v980 live fence passable: at FPS 5-13 a movement step can
     land inside the fence band, then depenetration spiralled the
     hero across it. Swept movement: if the hero segment crosses
     a drawn fence segment (gate gap excluded), the move is
     stopped at the fence side it came from. */
  if(typeof moveHero==='function'){
    const prevMove980=moveHero;
    moveHero=function(dt){
      if(scene!=='outside')return prevMove980(dt);
      const ox=hero.x,oy=hero.y;
      prevMove980(dt);
      const pq=typeof plotAt==='function'?plotAt(ox,oy):null;
      if(!pq||pq.d>620)return;
      const segs=[[pq.x-118,pq.y-158,pq.x+118,pq.y-158],
        [pq.x-118,pq.y-158,pq.x-142,pq.y+172],
        [pq.x+118,pq.y-158,pq.x+142,pq.y+172],
        [pq.x-142,pq.y+172,pq.x-64,pq.y+172],
        [pq.x+64,pq.y+172,pq.x+142,pq.y+172]];
      const cross=(a,b,c,d,e,f,g,h)=>{
        const rx=c-a,ry=d-b,sx=g-e,sy=h-f;
        const den=rx*sy-ry*sx;
        if(!den)return false;
        const qx=e-a,qy=f-b;
        const t=(qx*sy-qy*sx)/den;
        const u=(qx*ry-qy*rx)/den;
        return t>0&&t<1&&u>0&&u<1;
      };
      for(const sg of segs)
        if(cross(ox,oy,hero.x,hero.y,sg[0],sg[1],sg[2],sg[3])){
          hero.x=ox;hero.y=oy;hero.vx*=.18;hero.vy*=.18;
          return;
        }
    };
  }

  /* ---- interact only with drawn, reachable things ---- */
  const prevNear959=findNear,prevInteract959=interact;
  /* v972 ROOT: the clean reset bypassed the stacked depth and
     collision chains, but findNear still called the whole
     legacy interact chain every frame (dozens of wrappers
     scanning halls/hearts/streets/caretakers/hosts/commons),
     and an undrawn legacy target could shadow a drawn clean
     target, leaving the existing interact button dead at a
     visible ring. Outside now searches only the drawn clean
     set directly (hall ring, workshop + carpenter/architect,
     finished own house, job tower, decorative houses +
     neighbours, district entrance, living place NPCs, active
     plot, return gate), cached per frame so the legacy
     interact handlers that each re-ask findNear stay cheap.
     Undrawn legacy targets are never consulted outside. */
  let nearCache972={key:'',val:null};
  function cleanNear972(){
    if(typeof entranceAnim!=='undefined'&&entranceAnim)
      return null;
    let best=null,bs=1e18;
    const consider=(o,dd,range,priority)=>{
      if(dd>=range)return;
      /* v976 every drawn target carries its own expiry range:
         the frame clears a stale interact label the moment the
         hero leaves range, instead of the throttled near scan
         leaving a dead button on empty ground at low FPS */
      if(!o.nearRange976)o.nearRange976=range;
      const score=dd-(priority||0);
      if(score<bs){bs=score;best=o}
    };
    /* hall entrance ring wins inside 240 (v951) */
    if(hallsApi&&hallsApi.hall){
      let hall=null,hd=240;
      for(const d of nearDistricts959(hero.x,hero.y))
        for(const q of quartersNear959(d,hero.y)){
          const a=hall964(d,q);
          const dd=dist(hero.x,hero.y,a.ring.x,a.ring.y);
          if(dd<hd){hd=dd;hall=a}
        }
      if(hall)return{type:'outsideHallEnter919',
        district:hall.district,quarter:hall.quarter,
        x:hall.ring.x,y:hall.ring.y,nearRange976:240,
        label:'⬆️ ورود به '+hall.name};
    }
    /* carpenter/architect bodies, then workshop building */
    if(typeof placeNpcs==='function')
      for(const n of placeNpcs()){
        if(!n.b||!n.b.infoOnly)continue;
        const dd=dist(hero.x,hero.y,n.x,n.y);
        if(n.b.id==='outside-carpenter'||
           n.b.id==='outside-architect')
          consider({type:'npc',b:n.b,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.b.npc},dd,220,20);
        else
          consider({type:'npc',b:n.b,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.b.npc},dd,210,0);
      }
    /* v974 drawn workshop/tower bodies are 620/560px wide;
       a 250/260px ring range left the interact button dead
       while standing beside the visible building */
    consider({type:'outsideWorkshop891',x:WX+108,y:WY+47,
      label:'🪚 کارگاه نجار و معمار بیرون شهر'},
      dist(hero.x,hero.y,WX+108,WY+47),380,0);
    /* finished own house entrance ring */
    const m=typeof myPlot==='function'?myPlot():null;
    if(m&&m.type>0&&!(S.houseBuild&&!S.houseBuild.complete&&
       S.houseBuild.type)){
      const q=plotPos(m.district,m.plot);
      const geo980=houseGeom980(m.type);
      const place980=S.houseBuild?(S.houseBuild.place||0)*28:0;
      const ex980=q.x+place980+(geo980.entrance-.5)*geo980.w;
      if(hero.y>=q.y-20)
        consider({type:'outsideHouse894',x:ex980,y:q.y+88,
          label:'⬆️ ورود به خانه‌ات — '+HOUSE_TYPES[m.type-1]},
          dist(hero.x,hero.y,ex980,q.y+88),175,20);
    }
    consider({type:'jobTower844',x:TX-34,y:TY+14,
      label:'🗼 ورود به برج تغییر شغل'},
      dist(hero.x,hero.y,TX-34,TY+14),380,0);
    /* decorative houses + living neighbours + district gate */
    for(const d of nearDistricts959(hero.x,hero.y)){
      if(identity&&identity.entrance){
        const e=identity.entrance(d);
        consider({type:'outsideEntrance911',district:d,
          x:e.x,y:e.y,label:'✋ '+
            (identity.identity[d-1]?identity.identity[d-1][2]:'')+
            ' — '+DISTRICTS[d-1][0]},
          dist(hero.x,hero.y,e.x,e.y),260,-40);
      }
      if(!detail||!detail.building)continue;
      for(const q of quartersNear959(d,hero.y)){
        for(const side of[-1,1]){
          const b=building964(d,q,side);
          consider({type:'outsideCityDetailBuilding946',
            building:b,x:b.ring.x,y:b.ring.y,
            label:'✋ '+b.name},
            dist(hero.x,hero.y,b.ring.x,b.ring.y),260,0);
        }
        const qq=detail964(d,q).qq;
        if(qq)for(const n of qq.neighbours){
          if(Math.abs(hero.x-n.home)>520||
             Math.abs(hero.y-n.homeY)>320)continue;
          const st=npcState968(n);
          consider({type:'outsideCityDetailNpc946',
            neighbour:n,x:st.x,y:st.y,
            label:'✋ صحبت با '+n.person},
            dist(hero.x,hero.y,st.x,st.y),190,0);
        }
      }
    }
    /* v976 drawn quarter entrance is interactable again */
    for(const e of quarterEntrances976(hero.x,hero.y,250))
      consider({type:'outsideQuarter912',district:e.district,
        quarter:e.quarter,x:e.x,y:e.y,
        label:'✋ محله '+fa(e.quarter)+' — '+
          quartersApi.names[e.district-1][e.quarter-1]},
        e.d,250,10);
    const pq=typeof plotAt==='function'?
      plotAt(hero.x,hero.y):null;
    if(pq)consider({type:'plot',district:pq.district,
      plot:pq.plot,x:pq.x,y:pq.y+172,
      label:'🏡 '+DISTRICTS[pq.district-1][0]+
        ' — قطعه '+fa(pq.plot)},
      dist(hero.x,hero.y,pq.x,pq.y+172),340,-60); /* v980 plot target at gate/path, not empty centre */
    consider({type:'outsideGate',x:OUT_W/2,y:OUT_H-420,
      label:'🏰 برگشت به شهر خاکستر'},
      dist(hero.x,hero.y,OUT_W/2,OUT_H-420),300,-60);
    return best;
  }
  findNear=function(){
    /* v975 hall interior near search direct (keeper, guest,
       stations, resident, exit); legacy chain bypassed */
    if(scene==='in'&&typeof curB!=='undefined'&&curB&&
       curB.outsideHall919&&
       !(typeof entranceAnim!=='undefined'&&entranceAnim)){
      const hi=window.__outsideHallInteriors919;
      const hl=window.__outsideHallLife920;
      if(hi&&hi.layout){
        const d=curB.district,q=curB.quarter,L=hi.layout(d,q);
        if(hero.y>1640)return{type:'exit',tx:L.exit[0],ty:1628,x:L.exit[0],y:1660,
          nearRange976:900,
          label:'⬇️ خروج از '+curB.name+' به خیابان محله'};
        let best=null,bd=1e18;
        const consider975=(o,dd)=>{if(dd<bd){bd=dd;best=o}};
        consider975({type:'outsideHallKeeper919',
          tx:L.keeper[0],ty:L.keeper[1]+64,x:L.keeper[0],
          y:L.keeper[1],nearRange976:300,
          label:'✋ صحبت با '+curB.npc+' — خدمت تالار'},
          dist(hero.x,hero.y,L.keeper[0],L.keeper[1]));
        if(hi.guestPos&&hi.guest){
          const g=hi.guestPos(d,q);
          consider975({type:'outsideHallGuest919',
            tx:g.x,ty:g.y+56,x:g.x,y:g.y,nearRange976:300,
            label:'✋ صحبت با '+hi.guest(d,q).name},
            dist(hero.x,hero.y,g.x,g.y));
        }
        if(hl&&hl.stationsFor)
          for(const st of hl.stationsFor(d,q))
            consider975({type:'outsideHallStation920',
              station:st.id,district:d,quarter:q,
              tx:st.x,ty:st.y+58,x:st.x,y:st.y,nearRange976:300,
              label:'✋ '+st.icon+' '+st.name},
              dist(hero.x,hero.y,st.x,st.y));
        if(hl&&hl.residentPos&&hl.resident){
          const rp=hl.residentPos(d,q);
          consider975({type:'outsideHallResident920',
            district:d,quarter:q,tx:rp.x,ty:rp.y+56,x:rp.x,y:rp.y,nearRange976:300,
            label:'✋ صحبت با '+hl.resident(d,q).name},
            dist(hero.x,hero.y,rp.x,rp.y));
        }
        consider975({type:'exit',tx:L.exit[0],ty:1628,x:L.exit[0],
          y:1660,nearRange976:300,
          label:'⬇️ خروج از '+curB.name},
          dist(hero.x,hero.y,L.exit[0],1660));
        if(best&&bd<300)return best;
        if(best){best.far=true;best.nearRange976=9999;
          best.label='🚶 '+best.label.replace(/^✋ |^⬇️ /,'');
          return best}
      }
    }
    if(scene!=='outside')return prevNear959();
    const key=solidSig968()+'|'+Math.round(hero.x)+'|'+
      Math.round(hero.y)+'|'+
      (typeof entranceAnim!=='undefined'&&entranceAnim?1:0);
    if(nearCache972.key!==key){
      let val976=null;
      try{val976=cleanNear972()}catch(e){
        window.__outsideCleanFault976=
          (window.__outsideCleanFault976||0)+1;
      }
      nearCache972={key,val:val976};
    }
    const v=nearCache972.val;
    return v?{...v}:null;
  };
  interact=function(){
    if(scene!=='outside')return prevInteract959();
    near=findNear();
    if(!near)return;
    return prevInteract959();
  };

  window.__outsideReset980={actualCitySettlementPieces980:true,
    simplePaintedHouseDeleted980:true,sameMaskCache980:true,
    opaqueNoGhost980:true,stageDesignActualPiece980:true,
    naturalWater980:true,bridgeCausewayConnected980:true,
    fenceSwept980:true,ringDoorPathOnePlace980:true,
    chunkBlit1to1_980:true,cleanSetCached980:true,
    tenPlotsPerDistrict980:true,extraButton:false};
  window.__outsideReset979={legacyRendererDeleted979:true,
    directCleanRenderer979:true,plotPathGateToStreet979:true,
    completeOpaqueFence979:true,livedInYard979:true,
    waterInMapChunk979:true,labelsGluedNear979:true,
    constructionGhostDeleted979:true,stageDesignAtStart979:true,
    tenPlotsPerDistrict979:true,extraButton:false};
  window.__outsideReset978={ghostBuildingDeleted978:true,
    pathThroughRoofDeleted978:true,opaqueUnlessOccluded978:true,
    ringEntranceOnly978:true,fenceFrontReadable978:true,
    blueprintCached978:true,leanerFrame978:true,mapRedesigned978:true,extraButton:false};
  window.__outsideReset977={naturalBuildings977:true,
    pastedPictureDeleted977:true,cityMethod977:true,
    groundedParts977:true,sideWall977:true,roofSlopes977:true,
    stageDesignAtStart977:true,onlyCurrentStage977:true,
    ringOnlyNear977:true,heroBehindFade977:true,
    cachedNaturalBody977:true,extraButton:false};
  window.__outsideReset976={quarterEntranceDrawn976:true,
    quarterEntranceInteract976:true,
    quarterEntranceCollision976:true,
    staleInteractExpiry976:true,
    minimapAllDistricts976:true,
    minimapTowerWorkshopGate976:true,
    minimapBoundaries976:true,buildingDrawState976:true,
    cleanSectionIsolation976:true,cropFallback976:true,
    extraButton:false};
  window.__outsideReset975={drawPhaseIsolation975:true,
    noGreenBlank975:true,heroInDepthSetFirst975:true,
    buildingFadeReadable975:true,fountainStallBaseDepth975:true,
    minimapTagInsideClip975:true,hallBodyVisible975:true,
    hallApproachKeep975:true,towerWorkshopKeep975:true,
    boundsCull975:true,fallbackBody975:true,
    fenceSegmentCollision975:true,hallBodyCollision975:true,
    hallInteriorFps975:true,minimapExitReset975:true,
    extraButton:false};
  window.__outsideReset974={hallEntranceVisible974:true,
    hallNeverQuotaDropped974:true,minimapSceneSync974:true,
    buildingInteractRange974:true,extraButton:false};
  window.__outsideReset973={singleTowerWorkshopDraw973:true,
    legacyRingLabelOverlayDeleted973:true,
    singleDistrictEntranceLabel973:true,
    cleanDrawFlagRestored973:true,extraButton:false};
  window.__outsideReset972={cleanInteractSearch972:true,
    legacyInteractChainBypassed972:true,
    drawnTargetNeverShadowed972:true,
    nearCachePerFrame972:true,
    solidNeverCameraCulled972:true,
    gatePillarsExact972:true,yardFootprintsExact972:true,
    plazaFootprintsExact972:true,
    bridgeWaterfallSolid972:true,extraButton:false};
  window.__outsideReset971={drawnTargetsRestored971:true,
    hallEntranceTarget971:true,workshopTarget971:true,
    ownHouseTarget971:true,undrawnLegacyTargetsDeleted971:true,
    extraButton:false};
  window.__outsideReset970={builderDoneNotice970:true,
    doneNoticeOncePerStage970:true,
    doneNoticePanelNotDoubled970:true,extraButton:false};
  window.__outsideReset969={builderStartsOnDelivery969:true,
    partialDeliveryNoTimer969:true,
    runningTimerNeverRestarted969:true,
    placementSurvivesUpgrade969:true,extraButton:false};
  window.__outsideReset968={frameCollisionMemo968:true,
    identitySpatialIndex968:true,footprintsOncePerFrame968:true,
    npcStateOncePerFrame968:true,noStaleWall968:true,
    extraButton:false};
  window.__outsideReset967={placementInsideFence967:true,
    yardPlotRelative967:true,timerFootprints967:true,
    constructionFootprintsSolid967:true,gateLaneOpen967:true,
    extraButton:false};
  window.__outsideReset966={builderBusyLock966:true,
    placementLockedWhileBuilding966:true,
    rechooseKeepsTimer966:true,finishFailureKeepsTimer966:true,
    extraButton:false};
  window.__outsideResetClashLabel965=true;
  window.__outsideReset965={softDetailOnce965:true,
    legacyEnvPropsDeletedOutside965:true,
    placementCacheKey965:true,timerProgressCacheKey965:true,
    singleConstructionLabel965:true,extraButton:false};
  window.__outsideReset964={livePanelCountdown964:true,
    placementKeptOnChoose964:true,staticDescriptorCache964:true,
    solidNeverBudgetDropped964:true,extraButton:false};
  window.__outsideReset963={serverCancel963:true,cancelTombstone963:true,
    timerPlacementServer963:true,stateDeliveredStage963:true,
    sqlFile963:'database/etranom-outside-clash-cancel-v963.sql'};
  window.__outsideReset962={cancelBuild962:true,cancelRefund962:true,cancelTwoStep962:true,builderFreed962:true};
  window.__outsideReset961={timerRisesStructure961:true,builderNpc961:true,progressBar961:true,rearrangeAfterComplete961:true};
  window.__outsideReset960={cleanFrameCap960:true,cameraCull960:true,placementMovesHouse960:true};
  window.__outsideReset959={
    reset:true,plotsPerDistrict:10,totalActivePlots:100,
    districts:10,quartersPerDistrict:5,
    decorativeHousesPerDistrict:10,
    districtsConnectedOnFoot:true,districtDistinct:true,
    likeSettlements:true,interHouseGapsOpen:true,
    invisibleWallsDeleted:true,cleanEntitySet:true,
    clashInspired:true,etranomIdentity:true,
    fiveStageVisualBuild:true,stageMaterialsSeparate:true,
    stageTimer:true,placementChoice:true,upgradeAtCarpenter:true,
    houseTypes:20,accountHeroResourcesUntouched:true,
    extraButton:false,
    sqlFile:'database/etranom-outside-reset-v959.sql',
    richCityV291Applied:false};
})();
