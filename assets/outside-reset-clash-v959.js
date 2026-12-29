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
  /* v989 polished transparent sprite atlas: exact silhouettes
     of the actual city/settlement houses, job tower, gate and
     bridge; yard/mountain/NPC/path picture background removed. */
  const spriteMeta989=window.__outsideSprites989||null;
  const spriteImg989=spriteMeta989&&typeof loadPlate==='function'?
    loadPlate(new Image(),spriteMeta989.src,'high'):null;
  function spriteReady989(){return !!(spriteImg989&&
    typeof plateReady==='function'&&plateReady(spriteImg989))}
  function spriteRect989(name){return spriteMeta989&&
    spriteMeta989.rects[name]}
  const workshopImg=typeof loadPlate==='function'?
    loadPlate(new Image(),'assets/settlements/rootwood.webp','high'):null;
  const detail=window.__outsideCityDetail946;
  const hallsApi=window.__outsideQuarterHalls917;
  const identity=window.__outsideDistricts911;
  const quartersApi=window.__outsideDistrictQuarters912;
  /* v988 map from zero at exact city/settlement scale: legacy
     plot columns were 380px apart while actual city/settlement
     houses are 300-768px wide and fences 640px, so houses,
     fences and lanes overlapped (live scale mismatch). Ten
     plots/district now sit two per quarter at x620/3380, rows
     880 apart, with an 860px fence and open lanes to avenue,
     hall and decorative houses. IDs/state unchanged. */
  if(typeof plotPos==='function'&&typeof canonicalPlots959==='function'){
    const legacyPlotPos988=plotPos;
    plotPos=function(d,p){
      const idx=canonicalPlots959(d).indexOf(p);
      if(idx<0)return legacyPlotPos988(d,p);
      const r=districtRect(d),q=Math.floor(idx/2),side=idx%2;
      return{x:r.x+(side?3380:620),y:r.y+700+q*1760+side*880};
    };
  }
  /* v988 water no longer cuts plot paths: lakes sit on the
     avenue with a real bridge, river crossings include both
     plot paths and the avenue. */
  if(typeof outWater==='function'){
    outWater=function(d){const r=districtRect(d);
      if(d===1)return[{t:'e',x:r.x+2048,y:r.y+1140,rx:760,ry:240}];
      if(d===2)return[{t:'e',x:r.x+2048,y:r.y+2020,rx:760,ry:240}];
      if(d===6)return[{t:'r',x:r.x+3950,y:r.y,w:r.w-3950,h:r.h}];
      if(d===7)return[{t:'p',pts:[[r.x,r.y+1080],[r.x+700,r.y+1190],[r.x+1400,r.y+1070],[r.x+2048,r.y+1140],[r.x+2800,r.y+1200],[r.x+3500,r.y+1080],[r.x+r.w,r.y+1150]],w:300}];
      if(d===9)return[{t:'e',x:r.x+2048,y:r.y+7300,rx:700,ry:240}];
      return[]};
    outOnBridge=function(px,py){
      for(const [d,cy] of [[1,1140],[2,2020],[7,1140],[9,7300]]){
        const r=districtRect(d);
        if(Math.abs(px-(r.x+r.w/2))<132&&py>r.y+cy-470&&py<r.y+cy+470)return true;
        if(d===7)for(const bx of [620,3380])
          if(Math.abs(px-(r.x+bx))<92&&py>r.y+cy-470&&py<r.y+cy+470)return true;
      }
      return false};
  }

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
    if(b){b.place=place959;save()} /* v1245 move confirm is journaled+retried in outside-city layer; fire-and-forget sync here lost the move offline and double-tap sent it twice */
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
       el.querySelector&&el.querySelector('#buildClock964'))
      return; /* v964 panel tick announces + rerenders */
    toast('✅ سازنده مرحله '+fa(b.stage+1)+' از ۵ '+
      HOUSE_TYPES[b.type-1]+
      ' را تمام کرد؛ روی زمینت آماده ثبت است.');
  }
  if(typeof setInterval==='function')
    setInterval(()=>{if(!document.hidden)checkBuildDone970()},5000); /* v1238 construction poll batched */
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
      ' — اول جای خانه را در زمینت انتخاب کن؛'+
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
      const clock=el&&el.querySelector('#buildClock964');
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
      const pctEl=el.querySelector('#buildPct964');
      if(pctEl)pctEl.textContent=fa(pct)+'٪';
      const bar=el.querySelector('#buildBar964');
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
        '<br>⏳ در حال ساخت… مانده: <b id="buildClock964">'+
        clock959(rem)+
        '</b> — پیشرفت <span id="buildPct964">'+fa(pct)+'٪</span>'+
        '<div style="height:12px;background:#2a2118;border-radius:6px;overflow:hidden">'+
        '<div id="buildBar964" style="height:100%;width:'+pct+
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
      '</h2><div class="item">🛑 <b>لغو ساخت</b> —'+
      ' می‌توانی ساخت را متوقف کنی؛ مواد تحویل‌شدهٔ مرحلهٔ'+
      ' جاری کامل به کوله‌ات برمی‌گردد، زمان‌سنج و سازنده'+
      ' آزاد می‌شوند و خانهٔ ساخته‌شدهٔ قبلی سر جایش می‌ماند.'+
      '<br><button class="btn" onclick="cancelHouseBuild962('+
      d+','+p+')">'+((typeof window!=='undefined'&&
        window.__cancelArm1093&&
        window.__cancelArmKey1094===[d,p,b.type,b.stage,
          JSON.stringify(Object.entries(b.delivered||{})
            .sort())].join(':')&&
        Date.now()-window.__cancelArm1093<=15000)?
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
  /* v981 Eron: simple painted map/buildings deleted. Ground,
     streets, yards, water and paths are ACTUAL Ash City /
     Grainfield / Rootwood / Ironhollow plate textures (clean
     audited crops, seamless-blended once, cached in the map
     chunk), exactly the city/settlement method. No procedural
     grass ellipses, stone rectangles or blue water bands. */
  /* v990 live v989 fault root: the four district ground files
     were referenced but never committed (live 404, flat green
     fallback), and their local copies were tree-canopy/rail
     pictures baked flat. Ground is now clean walkable texture
     synthesised only from grass/cobble-classified detail of the
     actual Ash City + 3 settlement plates: city balanced,
     Grainfield warm, Rootwood deep, Ironhollow rocky dirt;
     stone avenue cobble with the baked fountain statues
     removed; pond water kept. 512px seamless, ~90KB each
     (was 1024px/~580KB), so outside entry loads far lighter.
     No tree/rail/statue picture is ever walked over. */
  const TEX988={
    cityGrass:'assets/outside-ground-city-v990.webp',
    rootGrass:'assets/outside-ground-root-v990.webp',
    grainGrass:'assets/outside-ground-grain-v990.webp',
    ironGround:'assets/outside-ground-iron-v990.webp',
    stone:'assets/outside-ground-stone-v991.webp',
    water:'assets/outside-ground-water-v990.webp'};
  const TEXIMG988={};
  for(const k in TEX988)
    TEXIMG988[k]=typeof loadPlate==='function'?
      loadPlate(new Image(),TEX988[k],'high'):null;
  const DISTRICT_TEX981=['rootGrass','grainGrass','ironGround',
    'ironGround','grainGrass','cityGrass','rootGrass','rootGrass',
    'ironGround','cityGrass'];
  function texture981(name){
    const img=TEXIMG988[name];
    return img&&typeof plateReady==='function'&&plateReady(img)?img:null;
  }
  const patternCache984=new WeakMap();
  function fillTex981(g,tile,x0,y0,x1,y1,tw,th){
    if(!tile)return false;
    tw=tile.width||tw;th=tile.height||th; /* v983 exact tile scale */
    /* v984 FPS: one pattern fill instead of hundreds of tile
       blits per map chunk; pattern space is world space, so
       chunks join seamlessly at the exact city texture scale. */
    if(g.createPattern){
      let pat=patternCache984.get(tile);
      if(!pat){pat=g.createPattern(tile,'repeat');
        if(pat)patternCache984.set(tile,pat)}
      if(pat){g.save();g.fillStyle=pat;
        g.fillRect(x0,y0,x1-x0,y1-y0);g.restore();return true}
    }
    g.save();g.imageSmoothingEnabled=true;
    g.imageSmoothingQuality='high';
    for(let py=Math.floor(y0/th)*th;py<y1;py+=th)
      for(let px=Math.floor(x0/tw)*tw;px<x1;px+=tw)
        g.drawImage(tile,px,py,tw,th);
    g.restore();return true;
  }
  function texReadySig981(){
    return Object.keys(TEXIMG988).map(k=>{
      const o=TEXIMG988[k];
      return o&&typeof plateReady==='function'&&plateReady(o)?'1':'0'
    }).join(''); /* v985 actual plate only, no empty-blob rebuild */
  }
  /* v991 live roads were disjoint wavy-edged rectangles with
     grass gaps at chunk joins and green lines/dark seams baked
     in the cobble. Roads are now one continuous network: clean
     straight edges, every segment extended past its joins
     (street<->avenue<->door path overlap, never butt-jointed),
     L-paths drawn by segment/chunk intersection (the old
     ring-proximity cull cut the horizontal leg at chunk
     borders), and the cobble texture is a clean seamless
     city-cobble tile with no green line or seam. A road never
     crosses a drawn house/hall/tower/workshop footprint: the
     segment is clipped at the footprint wall. */
  function stone978(g,x0,y0,x1,y1,vertical){
    const tile=texture981('stone',60,90);
    const ax0=Math.min(x0,x1),ax1=Math.max(x0,x1);
    const ay0=Math.min(y0,y1),ay1=Math.max(y0,y1);
    /* v993 square segment ends: rounded corners scalloped
       every join into a grass notch (live disjoint roads) */
    g.save();g.beginPath();g.rect(ax0,ay0,ax1-ax0,ay1-ay0);
    g.clip();
    fillTex981(g,tile,ax0-60,ay0-90,ax1+60,ay1+90,60,90);
    g.restore();
    /* v993 long-side edge strokes deleted: they crossed every
       junction as straight join seams on the live road */
  }
  function splitSeg991(a0,a1,cuts){
    let segs=[[Math.min(a0,a1),Math.max(a0,a1)]];
    for(const c of cuts){
      const out=[];
      for(const sg of segs){
        if(c[1]<=sg[0]||c[0]>=sg[1]){out.push(sg);continue}
        if(c[0]>sg[0])out.push([sg[0],c[0]]);
        if(c[1]<sg[1])out.push([c[1],sg[1]]);
      }
      segs=out;
    }
    return segs.filter(sg=>sg[1]-sg[0]>10);
  }
  function roadBlockers991(vx0,vy0,vx1,vy1){
    const out=[];
    /* v993 ROOT disjoint roads: blockers were the whole body
       projection (base-h*.82), so every hall/decorative house
       north of a street cut a grass gap across that street
       even though its ground footprint sits south of it.
       A road is clipped only at the ground footprint band;
       the sprite itself covers the road behind it, exactly
       like city/settlement ground under a piece. */
    const add=(cx,base,w,h)=>{
      const b={x0:cx-w*.44,x1:cx+w*.44,
        y0:base-36,y1:base+8};
      if(b.x1>vx0-200&&b.x0<vx1+200&&
         b.y1>vy0-200&&b.y0<vy1+200)out.push(b)};
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      if(r.x+r.w<vx0-400||r.x>vx1+400||
         r.y+r.h<vy0-400||r.y>vy1+400)continue;
      for(let q=1;q<=5;q++){
        if(hallsApi&&hallsApi.hall){
          const a=hall964(d,q);add(a.x,a.baseY,a.w,a.h)}
        if(detail&&detail.building)
          for(const side of[-1,1]){
            const b=building964(d,q,side);
            add(b.x,b.baseY,b.w,b.h)}
      }
      if(typeof activePlots959==='function'&&
         typeof plotPos==='function')
        for(const pp of activePlots959(d)){
          const occ=(typeof outsidePlots!=='undefined'?
            outsidePlots:[]).find(v=>
            v.district===d&&v.plot===pp);
          const mine=myPlot()&&myPlot().district===d&&
            myPlot().plot===pp;
          const type=mine?(S.houseBuild&&
            !S.houseBuild.complete&&S.houseBuild.type?
            S.houseBuild.type:myPlot().type):
            (occ?occ.house_type:0);
          if(!type)continue;
          const qq=plotPos(d,pp),geo=houseGeom980(type);
          const place=mine&&S.houseBuild?
            (S.houseBuild.place||0)*28:0;
          add(qq.x+place,qq.y+36,geo.w,geo.h);
        }
    }
    add(TX-30,TY,400,640);
    {const wg=pieceGeom983(['root',[185,605,545,945],.75]);
     add(WX,WY,wg.w,wg.h)}
    /* v993 gate was absent from road blockers: the last street
       ran through/over the gate building and the vertical road
       reached its roof. Clip both gate sides by the drawn
       projection, keep only the arch corridor stone open. */
    for(const sgn993 of[-1,1]){
      const b={x0:OUT_W/2+(sgn993<0?-208:64),
        x1:OUT_W/2+(sgn993<0?-64:208),
        y0:OUT_H-560,y1:OUT_H-392};
      if(b.x1>vx0-200&&b.x0<vx1+200&&
         b.y1>vy0-200&&b.y0<vy1+200)out.push(b)}
    /* plaza fountain basin footprint, path around open */
    {const b={x0:OUT_W/2-132,x1:OUT_W/2+132,
       y0:OUT_H/2-4,y1:OUT_H/2+112};
     if(b.x1>vx0-200&&b.x0<vx1+200&&
        b.y1>vy0-200&&b.y0<vy1+200)out.push(b)}
    return out;
  }
  function stoneSeg991(g,x0,y0,x1,y1,vertical,blockers){
    const cuts=[];
    for(const b of blockers||[]){
      if(vertical){
        if(b.x1>x0&&b.x0<x1&&b.y1>y0&&b.y0<y1)
          cuts.push([b.y0,b.y1]);
      }else if(b.y1>y0&&b.y0<y1&&b.x1>x0&&b.x0<x1)
        cuts.push([b.x0,b.x1]);
    }
    for(const sg of splitSeg991(vertical?y0:x0,
        vertical?y1:x1,cuts)){
      if(vertical)stone978(g,x0,sg[0],x1,sg[1],true);
      else stone978(g,sg[0],y0,sg[1],y1,false);
    }
  }
  function renderMap978(g,vx0,vy0,vx1,vy1){
    g.fillStyle='#79b84a';g.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    const blockers991=roadBlockers991(vx0,vy0,vx1,vy1);
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      const ix0=Math.max(r.x,vx0),iy0=Math.max(r.y,vy0);
      const ix1=Math.min(r.x+r.w,vx1),iy1=Math.min(r.y+r.h,vy1);
      if(ix1<=ix0||iy1<=iy0)continue;
      const tile=texture981(DISTRICT_TEX981[d-1],64,64); /* v982 native scale, was 40px crop stretched 128 = blurry simple */
      g.save();g.beginPath();g.rect(ix0,iy0,ix1-ix0,iy1-iy0);
      g.clip();
      fillTex981(g,tile,ix0,iy0,ix1,iy1,64,64);
      /* v983 flat district tint rectangle deleted: district
         identity is its own city/settlement ground texture */
      g.restore();
      for(let row=0;row<10;row++){
        const sy=r.y+1140+row*880;
        if(sy+80<vy0||sy-80>vy1)continue;
        /* v991 street runs past both district seams into the
           neighbouring street and across the avenue: one
           continuous network, clipped only at house walls */
        stoneSeg991(g,r.x-60,sy-75,r.x+r.w+60,sy+75,
          false,blockers991);
      }
      const ax=r.x+r.w/2;
      if(ax+95>vx0&&ax-95<vx1)
        stoneSeg991(g,ax-85,r.y-60,ax+85,r.y+r.h+60,
          true,blockers991);
    }
    for(let c=1;c<5;c++){
      const ax=c*(OUT_W/5);
      if(ax+80>vx0&&ax-80<vx1)
        stoneSeg991(g,ax-70,-60,ax+70,OUT_H+60,
          true,blockers991);
    }
    if(OUT_H/2+95>vy0&&OUT_H/2-95<vy1)
      stoneSeg991(g,-60,OUT_H/2-85,OUT_W+60,OUT_H/2+85,
        false,blockers991);
    g.save();g.beginPath();
    g.ellipse(OUT_W/2,OUT_H/2,640,450,0,0,7);g.clip();
    fillTex981(g,texture981('stone',60,90),
      OUT_W/2-640,OUT_H/2-450,OUT_W/2+640,OUT_H/2+450,60,90);
    g.restore();
    /* v982 hard plaza ellipse outline deleted */
    /* v981 water/bridge/yard from actual plate textures.
       Lakes/river/sea are clipped to their exact collision
       shapes and filled with the real Ash City pond texture;
       shore is a feathered sand/stone band. Every avenue
       crossing is a raised stone bridge deck with approaches
       joining both banks (rails are depth entities below);
       deck centre open, water beside it solid. Plot yards are
       real grass/garden texture, never painted ellipses/rows,
       and the gate-to-street path is actual city stone. */
    const waterTile981=texture981('water',64,56);
    const shoreTile982=texture981('stone',60,50);
    const shore981=(pathFn,bbox)=>{
      /* v987 live olive strip: Ironhollow ground as every
         shore made a brown/olive band around all water.
         Bank is narrow actual Ash City stone, water inside. */
      g.save();pathFn(1.035);g.clip();
      fillTex981(g,shoreTile982,bbox[0]-90,bbox[1]-90,
        bbox[2]+90,bbox[3]+90,60,50);
      g.restore();
      g.save();pathFn(.985);g.clip();
      fillTex981(g,waterTile981,bbox[0],bbox[1],bbox[2],
        bbox[3],64,56);
      g.restore();
    };
    if(typeof outWater==='function')
      for(let d=1;d<=10;d++)for(const w of outWater(d)){
        if(w.t==='e'){
          if(w.x+w.rx<vx0||w.x-w.rx>vx1||
             w.y+w.ry<vy0||w.y-w.ry>vy1)continue;
          shore981(scale=>{g.beginPath();
            for(let i=0;i<=44;i++){const a=i/44*Math.PI*2;
              const rr=scale*(1+Math.sin(a*5+d)*.025+
                Math.sin(a*9+d*2)*.018);
              const px=w.x+Math.cos(a)*w.rx*rr;
              const py=w.y+Math.sin(a)*w.ry*rr;
              i?g.lineTo(px,py):g.moveTo(px,py)}
            g.closePath()},
            [w.x-w.rx,w.y-w.ry,w.x+w.rx,w.y+w.ry]);
        }else if(w.t==='r'){
          if(w.x>vx1||w.x+w.w<vx0)continue;
          shore981(scale=>{const off=(scale-1)*260;
            g.beginPath();g.moveTo(w.x-off,w.y+w.h);
            for(let py=w.y+w.h;py>w.y-74;py-=72)
              g.lineTo(w.x-off+Math.sin(py*.01)*22,py);
            g.lineTo(w.x+w.w,w.y-74);
            g.lineTo(w.x+w.w,w.y+w.h);g.closePath()},
            [w.x,Math.max(w.y,vy0),w.x+w.w,Math.min(w.y+w.h,vy1)]);
        }else{
          const minY=Math.min(...w.pts.map(pt=>pt[1]))-220;
          const maxY=Math.max(...w.pts.map(pt=>pt[1]))+220;
          if(maxY<vy0||minY>vy1)continue;
          g.save();g.lineCap='round';g.lineJoin='round';
          g.strokeStyle=(shoreTile982&&g.createPattern)?g.createPattern(shoreTile982,'repeat'):'rgba(0,0,0,0)';g.lineWidth=w.w+58; /* v982 textured bank */
          g.beginPath();w.pts.forEach((pt,i)=>
            i?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1]));
          g.stroke();g.restore();
          g.save();g.lineCap='round';g.lineJoin='round';
          g.strokeStyle=(waterTile981&&g.createPattern)?g.createPattern(waterTile981,'repeat'):'rgba(0,0,0,0)';g.lineWidth=w.w-8;
          g.beginPath();w.pts.forEach((pt,i)=>
            i?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1]));
          g.stroke();
          g.globalCompositeOperation='source-atop';
          fillTex981(g,waterTile981,vx0,minY,vx1,maxY,64,56);
          g.restore();
        }
      }
    /* raised bridge decks + approaches, both banks joined */
    for(const [d,cy] of [[1,1140],[2,2020],[7,1140],[9,7300]]){
      const r=districtRect(d),bx=r.x+r.w/2,by=r.y+cy;
      if(bx+190<vx0||bx-190>vx1||by+660<vy0||by-660>vy1)continue;
      /* v987 giant dark ellipse under the deck deleted: it
         read as an olive strip and hid the water/bridge join.
         v982 deck is actual city stone texture only; brown slab,
         painted stripes and highlight rectangles deleted.
         v984 live bridge invisible: deck was the same width and
         texture as the avenue, so no bridge read at the water.
         Raised parapet bases flank the open deck centre and the
         approaches join both banks; rails are depth entities. */
      stone978(g,bx-132,Math.max(by-620,vy0),bx+132,
        Math.min(by+620,vy1),true);
      stone978(g,bx-168,Math.max(by-560,vy0),bx-128,
        Math.min(by+560,vy1),true);
      stone978(g,bx+128,Math.max(by-560,vy0),bx+168,
        Math.min(by+560,vy1),true);
    }
    {const r=districtRect(7);
     for(const bx of [620,3380])
       stone978(g,r.x+bx-92,Math.max(r.y+620,vy0),
         r.x+bx+92,Math.min(r.y+1660,vy1),true);}
    if(typeof activePlots959==='function'&&
       typeof plotPos==='function')
      for(let d=1;d<=10;d++){
        const r=districtRect(d);
        if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
        for(const p of activePlots959(d)){
          const q=plotPos(d,p);
          if(q.x+260<vx0||q.x-260>vx1||
             q.y+505<vy0||q.y+30>vy1)continue; /* v993 segment bounds, not ring proximity */
          /* v982 hard yard ellipse + tint rectangle deleted:
             the house apron is the scene's own empty ground and
             yard props are separate depth entities, like city */
          stoneSeg991(g,q.x-55,q.y+30,q.x+55,q.y+505,
            true,blockers991); /* v991 door->gate->street overlapped join */
        }
      }
    /* v986 FPS/path: hall/decorative entrance L-paths are baked
       once into the map chunk (door -> avenue -> street), never
       pattern-filled every frame and never covered by an apron */
    const stoneL986=(doorX,doorY,avenueX,pathY)=>{
      /* v991 drawn by segment/chunk intersection: the old
         ring-proximity cull cut this leg at chunk borders,
         leaving disjoint road pieces and grass gaps. Legs
         overlap each other and the avenue. */
      const hx0=Math.min(doorX,avenueX)-55,
        hx1=Math.max(doorX,avenueX)+55;
      const ex0=doorX<avenueX?hx0:avenueX-140,
        ex1=doorX<avenueX?avenueX+140:hx1;
      if(ex1<vx0||ex0>vx1||pathY+55<vy0||pathY-55>vy1){}
      else stoneSeg991(g,ex0,pathY-55,ex1,pathY+55,
        false,blockers991);
      if(doorX+55<vx0||doorX-55>vx1||
         Math.max(doorY,pathY)+55<vy0||
         Math.min(doorY,pathY)>vy1){}
      else stoneSeg991(g,doorX-55,Math.min(doorY,pathY),
        doorX+55,Math.max(doorY,pathY)+55,true,blockers991);};
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
      for(let q=1;q<=5;q++){
        if(hallsApi&&hallsApi.hall){
          const a=hall964(d,q);
          /* v993 ring-proximity cull cut the leg at chunk
             borders (east branches ended in grass) */
          stoneL986(a.ring.x,a.baseY,r.x+r.w/2,a.ring.y+120);
        }
        if(detail&&detail.building)for(const side of[-1,1]){
          const b=building964(d,q,side);
          stoneL986(b.ring.x,b.baseY,r.x+r.w/2,b.ring.y+110);
        }
      }
    }
  }
  function chunkOccSig994(){
    const f994=frame968();
    if(window.__chunkOccFrame994===f994)
      return window.__chunkOccSig994||'';
    const sig994=(typeof outsidePlots!=='undefined'&&
      outsidePlots?outsidePlots.map(v=>v.district+'/'+
      v.plot+'/'+(v.house_type||0)).join(','):'')+
      '|'+(myPlot()?myPlot().type||0:0);
    window.__chunkOccFrame994=f994;
    window.__chunkOccSig994=sig994;
    return sig994;
  }
  function mapChunkKey994(cx,cy){
    return cx+','+cy+'|'+texReadySig981()+'|'+chunkOccSig994();
  }
  function mapChunk978(cx,cy){
    const key=mapChunkKey994(cx,cy);
    let c=mapChunks978.get(key);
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
      /* v992 FPS dips: a 1024 map chunk built synchronously on
         first entry was the severe 3-18 dip while walking.
         Prefetch the ring of neighbour chunks one per idle
         slice (never in the draw frame), LRU keeps 12. */
      const preCx0994=Math.floor(ex0/1024)*1024-1024;
      const preCy0994=Math.floor(ey0/1024)*1024-1024;
      const preCx1994=Math.floor((ex1-1)/1024)*1024+1024;
      const preCy1994=Math.floor((ey1-1)/1024)*1024+1024;
      const prefetchKey994=[preCx0994,preCy0994,preCx1994,
        preCy1994,texReadySig981(),chunkOccSig994()].join('|');
      if(typeof setTimeout==='function'&&
         !window.__chunkPrefetch992&&
         window.__chunkPrefetchKey994!==prefetchKey994){
        window.__chunkPrefetchKey994=prefetchKey994;
        const jobs992=[];
        for(let cx=preCx0994;cx<=preCx1994;cx+=1024)
          for(let cy=preCy0994;cy<=preCy1994;cy+=1024)
            if(cx>=0&&cy>=0&&cx<OUT_W&&cy<OUT_H&&
               !mapChunks978.has(mapChunkKey994(cx,cy)))
              jobs992.push([cx,cy]);
        if(jobs992.length){
          window.__chunkPrefetch992=true;
          const step992=()=>{
            const j=jobs992.shift();
            if(j){try{mapChunk978(j[0],j[1])}catch(e){}}
            if(jobs992.length)setTimeout(step992,90);
            else window.__chunkPrefetch992=false;
          };
          setTimeout(step992,90);
        }
      }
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
    if(key==='sky')return typeof outRealPlates866!=='undefined'?
      outRealPlates866.sky:null;
    if(key==='swamp')return typeof outRealPlates866!=='undefined'?
      outRealPlates866.swamp:null;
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
    ['root',[635,85,985,365],.36],['grain',[245,25,595,505],.60],
    ['iron',[225,105,595,505],.62],['root',[185,605,545,945],.75],
    ['grain',[945,915,1335,1185],.24],['iron',[165,795,525,1105],.54],
    ['city',[315,175,575,390],.50],['city',[880,170,1135,390],.47],
    ['root',[975,205,1325,505],.39],['iron',[755,85,1025,305],.48],
    ['city',[835,675,1040,900],.50],['iron',[1005,235,1375,565],.61],
    ['city',[205,870,435,1045],.48],['grain',[875,145,1245,475],.57],
    ['iron',[785,675,1325,1165],.16],['grain',[105,445,385,765],.54]];
  function houseSpec980(type){
    return PIECES980[(Math.max(1,Math.min(20,type||1))-1)%20];
  }
  function pieceScale983(spec){
    /* v983 EXACTLY the city/settlement world scale of the
       piece's own plate. Fixed-width drawing upscaled small
       city pieces until they blurred and shrank large
       settlement pieces until they read simple. */
    return spec[0]==='city'?[2048/1388,2000/1361]:
      [2048/1440,2027/1424];
  }
  function pieceGeom983(spec){
    /* v988 exact city/settlement scale, no clamp: v987 forced
       every house into 360-460px, shrinking settlement houses
       and upscaling city houses beside each other. A piece now
       draws at its own plate's world scale exactly as in Ash
       City / Grainfield / Rootwood / Ironhollow. */
    const box=spec[1],sc=pieceScale983(spec);
    return{w:(box[2]-box[0])*sc[0],h:(box[3]-box[1])*sc[1]};
  }
  function pieceReady984(spec){
    if(spriteName989(spec)&&spriteReady989())return true;
    const img=plate959(spec[0]);
    return !!(img&&typeof plateReady==='function'&&plateReady(img));
  }
  function spriteName989(spec){
    if(spec[0]==='city'&&spec[1].join(',')==='560,1075,830,1310')
      return 'gate';
    const i=PIECES980.findIndex(v=>v[0]===spec[0]&&
      v[1].join(',')===spec[1].join(','));
    return i>=0?'house'+(i+1):null;
  } /* v985 drawn actual piece only; empty blob plate not loaded,
       undrawn body is never an invisible wall */
  function houseGeom980(type){
    const spec=houseSpec980(type),g=pieceGeom983(spec);
    /* v998 tight body: the v989 sprite rect carried transparent
       margins (tower base floated ~88px, houses tens of px), so
       the drawn body never touched its shadow/ground and read as
       a pasted picture. Geometry now uses the actual alpha body;
       the measured entrance fraction is moved onto that body. */
    const name=spriteName989(spec);
    const trim=name&&spriteMeta989&&spriteMeta989.trims?
      spriteMeta989.trims[name]:null;
    const rect=name?spriteRect989(name):null;
    if(trim&&rect){
      const sc=pieceScale983(spec);
      const entrance=Math.max(.04,Math.min(.96,
        (spec[2]*trim[2]-trim[0])/rect[2]));
      return{spec,w:rect[2]*sc[0],h:rect[3]*sc[1],entrance,
        tightBody998:true};
    }
    return{spec,w:g.w,h:g.h,entrance:spec[2]};
  }
  /* v981 composite exactly like Ash City/settlements: the
     building piece sits in its own real surroundings. The
     expanded source patch (grass/path/yard around the measured
     box) is feathered into the outside ground and the same
     soft-masked piece is composited aligned on top, cached
     once per spec. The polygon edge dissolves into identical
     texture -- no matte pasted-picture edge, no simple house. */
  const pieceCache980=new Map();
  function pieceCanvas980(spec){
    const sname989=spriteName989(spec);
    if(sname989&&spriteReady989()){
      const r=spriteRect989(sname989);
      if(r)return{piece:spriteImg989,box:spec[1],rect989:r};
    }
    const img=plate959(spec[0]);
    if(!img||typeof plateReady!=='function'||!plateReady(img))
      return null;
    /* v988 rectangular painting deleted: v987 surroundings
       donut feathered a rectangle of foreign yard around every
       house. Exactly map-root-v820: only the actual measured
       piece, same soft polygon mask, cached once, one depth
       entity over the district ground. */
    const box=spec[1],key=spec[0]+'|'+box.join(',')+'|piece988';
    if(pieceCache980.has(key))return pieceCache980.get(key);
    if(typeof document==='undefined'||!document.createElement)
      return null;
    const [x0,y0,x1,y1]=box,w=x1-x0,h=y1-y0;
    if(!(w>0&&h>0&&x1<=img.naturalWidth&&y1<=img.naturalHeight))
      return null;
    const pc=document.createElement('canvas');pc.width=w;pc.height=h;
    const pg=pc.getContext('2d');
    pg.imageSmoothingEnabled=true;pg.imageSmoothingQuality='high';
    pg.drawImage(img,x0,y0,w,h,0,0,w,h);
    const inset=Math.min(48,w/5),top=Math.min(62,h/4);
    const pm=document.createElement('canvas');pm.width=w;pm.height=h;
    const pmg=pm.getContext('2d');pmg.fillStyle='#fff';
    pmg.beginPath();pmg.moveTo(inset,0);pmg.lineTo(w-inset,0);
    pmg.lineTo(w,top);pmg.lineTo(w,h-16);pmg.lineTo(w-24,h);
    pmg.lineTo(24,h);pmg.lineTo(0,h-16);pmg.lineTo(0,top);
    pmg.closePath();pmg.fill();
    pmg.globalCompositeOperation='destination-in';
    const pgrad=pmg.createRadialGradient(w/2,h/2,
      Math.min(w,h)*.30,w/2,h/2,Math.max(w,h)*.72);
    pgrad.addColorStop(0,'rgba(0,0,0,1)');
    pgrad.addColorStop(.82,'rgba(0,0,0,1)');
    pgrad.addColorStop(1,'rgba(0,0,0,0)');
    pmg.fillStyle=pgrad;pmg.fillRect(0,0,w,h);
    pg.globalCompositeOperation='destination-in';
    pg.drawImage(pm,0,0);
    const out={piece:pc,box};
    pieceCache980.set(key,out);
    while(pieceCache980.size>28)
      pieceCache980.delete(pieceCache980.keys().next().value);
    return out;
  }
  function drawActual980(spec,cx,base,w,opts){
    const o=opts||{},box=spec[1];
    const h=o.h||w*(box[3]-box[1])/(box[2]-box[0]);
    const comp=pieceCanvas980(spec);
    if(!comp)return false;
    const topFrac=o.topFrac||0,botFrac=o.botFrac==null?1:o.botFrac;
    const leftFrac=o.leftFrac||0,rightFrac=o.rightFrac==null?1:o.rightFrac;
    if(botFrac<=topFrac||rightFrac<=leftFrac)return true;
    x.save();
    /* hero behind the actual piece: exactly Ash City /
       settlements, piece fades .42 and hero stays readable;
       from front/side the house is opaque and natural. */
    const behind988=typeof hero!=='undefined'&&
      Math.abs(hero.x-cx)<w*.34&&
      hero.y>base-h*.58&&hero.y<base-90;
    /* v991 fade only when genuinely occluded behind the body;
       at the facade/entrance the house stays opaque */
    x.globalAlpha=(o.alpha==null?1:o.alpha)*(behind988?.68:1);
    x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&
      perfScale<.82)?'medium':'high';
    const bw=box[2]-box[0],bh=box[3]-box[1];
    const sr989=comp.rect989||[0,0,bw,bh];
    x.drawImage(comp.piece,
      sr989[0]+sr989[2]*leftFrac,sr989[1]+sr989[3]*topFrac,
      sr989[2]*(rightFrac-leftFrac),sr989[3]*(botFrac-topFrac),
      cx-w/2+w*leftFrac,base-h+h*topFrac,
      w*(rightFrac-leftFrac),h*(botFrac-topFrac));
    x.restore();return true;
  }
  /* v981 entrance paths live ONLY in the ground phase (drawn
     after the map chunk, before every depth entity), built
     from actual city stone texture and cached per door offset.
     A path can never paint over a roof or facade again. */
  const pathCache981=new Map();
  function pathCanvas981(dx,len){
    const key=Math.round(dx/4)+'|'+len;
    if(pathCache981.has(key))return pathCache981.get(key);
    const tile=texture981('stone',60,90);
    if(!tile||typeof document==='undefined')return null;
    const W981=Math.abs(dx)+150,H981=len+60;
    const c=document.createElement('canvas');
    c.width=W981;c.height=H981;
    const g=c.getContext('2d');
    const gx=W981/2-dx/2,ex=W981/2+dx/2;
    g.save();g.beginPath();
    g.moveTo(ex-55,0);g.lineTo(ex+55,0);
    g.lineTo(ex+55,len*.55);g.lineTo(gx+58,len);
    g.lineTo(gx-58,len);g.lineTo(ex-55,len*.55);
    g.closePath();g.clip();
    fillTex981(g,tile,0,0,W981,H981,60,90);
    g.restore();
    g.save();g.strokeStyle='rgba(104,78,46,.5)';g.lineWidth=3;
    g.beginPath();g.moveTo(ex-55,0);g.lineTo(ex-55,len*.55);
    g.lineTo(gx-58,len);g.moveTo(ex+55,0);
    g.lineTo(ex+55,len*.55);g.lineTo(gx+58,len);g.stroke();
    g.restore();
    const out={canvas:c,gx,ex};
    pathCache981.set(key,out);
    while(pathCache981.size>24)
      pathCache981.delete(pathCache981.keys().next().value);
    return out;
  }
  function groundPath981(doorX,doorY,gateX,gateY){
    const dx=doorX-gateX,len=Math.max(40,gateY-doorY);
    const pc=pathCanvas981(dx,Math.round(len));
    if(!pc)return;
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality='high';
    x.drawImage(pc.canvas,gateX-pc.gx,doorY);
    x.restore();
  }
  function drawPiece959(spec,bx,baseY,w,h){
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
    if(stage===0){
      drawActual980(spec,cx,base,w,{h,topFrac:.80,alpha:.22});
      drawActual980(spec,cx,base,w,{h,topFrac:.80,
        rightFrac:Math.max(.08,f),shadow:false});
      if(typeof drawEnvSpriteAt==='function'){
        drawEnvSpriteAt('stone',cx-w*.42,base+4,64,9811);
        drawEnvSpriteAt('stone',cx+w*.42,base+4,64,9812);
        drawEnvSpriteAt('lantern',cx-w*.42,base-64,72,9813);
        drawEnvSpriteAt('lantern',cx+w*.42,base-64,72,9814);
      }
    }else if(stage===1){
      /* v983 stage-2 design is this stage only: faint wall
         design at stage start, then the actual piece's own
         timber/post strips rise solid. Simple log/fence
         painting deleted. */
      drawActual980(spec,cx,base,w,{h,topFrac:.38,alpha:.18});
      const strips983=[[.03,.13],[.31,.41],[.59,.69],[.87,.97]];
      strips983.forEach((st,i)=>{
        if(f<.08+i*.16)return;
        const rise983=Math.max(.12,Math.min(1,
          (f-.08-i*.16)/.30));
        drawActual980(spec,cx,base,w,{h,apron:false,
          topFrac:.38+(1-rise983)*.62,
          leftFrac:st[0],rightFrac:st[1]});
      });
      if(f>.72)drawActual980(spec,cx,base,w,{h,apron:false,
        topFrac:.38,botFrac:.46});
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
      return drawActual980(geo.spec,cx,base,geo.w,{h:geo.h});
    }
    return drawStage980(type,cx,base,stage,frac);
  };
  window.__houseGeom980=houseGeom980;
  function groundPathL984(doorX,doorY,avenueX,pathY){
    /* v984 live disconnected path: hall/decorative entrance path
       stopped in grass south of the street. Stone path runs from
       the measured door to the district avenue, which joins every
       street; ground phase only, never over a roof. */
    stone978(x,doorX-55,doorY,doorX+55,pathY,true);
    stone978(x,Math.min(doorX,avenueX)-55,pathY-55,
      Math.max(doorX,avenueX)+55,pathY+55,false);
  }
  function drawGroundPaths981(vx0,vy0,vx1,vy1){
    /* v987 FPS: gate-to-street and hall/decorative paths are
       baked in the map chunk. Only the hero's own door-to-gate
       path (placement/entrance can move) draws live, one
       cached blit; every other plot path is already in ground. */
    const inView=(px,py)=>px>vx0-260&&px<vx1+260&&
      py>vy0-260&&py<vy1+260;
    const mine=myPlot();
    if(mine&&typeof plotPos==='function'){
      const q=plotPos(mine.district,mine.plot);
      if(inView(q.x,q.y)){
        const building=S.houseBuild&&!S.houseBuild.complete&&
          S.houseBuild.type;
        const type=building?S.houseBuild.type:mine.type;
        if(type>0){
          const geo=houseGeom980(type);
          const place=S.houseBuild?(S.houseBuild.place||0)*28:0;
          const ex=q.x+place+(geo.entrance-.5)*geo.w;
          groundPath981(ex,q.y+36,q.x,q.y+210);
        }
      }
    }
    if(inView(TX,TY))groundPath981(TX-34,TY,TX-34,TY+150);
    if(inView(WX,WY)){
      const wg984=pieceGeom983(['root',[185,605,545,945],.75]);
      const ex=WX+(.75-.5)*wg984.w;
      groundPath981(ex,WY,ex,WY+150);
    }
    if(inView(OUT_W/2,OUT_H-420))
      groundPath981(OUT_W/2,OUT_H-400,OUT_W/2,OUT_H-240);
  }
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
    if(spriteReady989()&&spriteRect989('tower')){
      /* v989 polished tower sprite: building silhouette only,
         mountain/NPC/path picture background deleted, exact
         entrance at TX-34, hero readable behind like city */
      const r=spriteRect989('tower'),w=400,h=w*r[3]/r[2];
      const behind989=Math.abs(hero.x-(TX-30))<w*.46&&
        hero.y>TY-h*.86&&hero.y<TY-26; /* v991 genuine occlusion only */
      x.save();x.fillStyle='rgba(20,26,12,.30)';x.beginPath();
      x.ellipse(TX-16,TY+8,w*.40,18,0,0,7);x.fill();
      x.globalAlpha=behind989?.42:1;
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
      x.drawImage(spriteImg989,r[0],r[1],r[2],r[3],
        TX-30-w/2,TY-h,w,h);x.restore();
      drawn=true;
    }
    if(drawn&&dist(hero.x,hero.y,TX-34,TY+14)<190&&hero.y>TY-190)
      ring959(TX-34,TY+14,76); /* ring glued to entrance */
    if(drawn&&dist(hero.x,hero.y,TX,TY)<620)
      label(TX-30,TY-600,'🗼 برج تغییر شغل و ارتقا','#ffd75e',30,true);
  }
  function drawWorkshop959(){
    /* v980 actual Rootwood carpenter piece, measured entrance .75 */
    const spec=['root',[185,605,545,945],.75];
    const g983=pieceGeom983(spec),w=g983.w,h=g983.h;
    const ex=WX+(.75-.5)*w; /* v983 exact Rootwood scale */
    const drawn=drawPiece959(spec,WX,WY,w,h);
    if(drawn&&dist(hero.x,hero.y,ex,WY+47)<190&&hero.y>WY-190)
      ring959(ex,WY+47,58); /* ring on measured door + path */
    if(drawn&&dist(hero.x,hero.y,WX,WY)<620)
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
  function fenceReady984(){
    return typeof envAtlas!=='undefined'&&
      typeof plateReady==='function'&&plateReady(envAtlas);
  }
  let fenceSprite988=null;
  function fenceSpriteCanvas988(){
    if(fenceSprite988)return fenceSprite988;
    if(!fenceReady984()||typeof document==='undefined')return null;
    const c=document.createElement('canvas');c.width=232;c.height=199;
    const g=c.getContext('2d');
    g.drawImage(envAtlas,780,299,232,199,0,0,232,199);
    /* v988 grey shadow slab deleted from the actual fence
       sprite: low-saturation dark shadow pixels become clear,
       posts and rails stay exactly the env fence piece. */
    try{
      const id=g.getImageData(0,0,232,199),d=id.data;
      for(let i=0;i<d.length;i+=4){
        const r=d[i],gr=d[i+1],b=d[i+2];
        const mx=Math.max(r,gr,b),mn=Math.min(r,gr,b);
        if(mx<165&&mx-mn<34)d[i+3]=0;
      }
      g.putImageData(id,0,0);
    }catch(e){}
    fenceSprite988=c;return c;
  }
  function fenceRun979(g,x0,y0,x1,y1){
    /* v991 live fence was broken: 118px oversized posts, one
       rail strip stretched over the whole 800px run (smeared,
       misaligned) and side runs rotated sideways. Now every
       bay is drawn on the collision line: upright posts at
       hero scale joined by two rail strips cut per bay, so
       front/back/side runs all read as one joined fence and
       the gate gap stays truly open. */
    if(!fenceReady984())return;
    const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);
    if(len<4)return;
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
    const n=Math.max(1,Math.round(len/108));
    const px=i=>x0+dx*i/n,py=i=>y0+dy*i/n;
    for(const lift991 of[56,32]){
      for(let i=0;i<n;i++){
        const ax=px(i),ay=py(i)-lift991;
        const bx=px(i+1),by=py(i+1)-lift991;
        const bl=Math.hypot(bx-ax,by-ay);
        g.save();g.translate(ax,ay);
        g.rotate(Math.atan2(by-ay,bx-ax));
        g.drawImage(envAtlas,830,335,140,22,-4,-6,bl+8,12);
        g.restore();
      }
    }
    for(let i=0;i<=n;i++)
      g.drawImage(envAtlas,792,290,44,150,
        px(i)-13,py(i)-80,26,80);
  }
  function fenceCanvas979(front){
    const ready=fenceReady984();
    const key=(front?'front':'back')+(ready?'|env991':'|wait');
    if(fenceCache979[key])return fenceCache979[key];
    if(!ready||typeof document==='undefined')return null;
    try{
      const c=document.createElement('canvas');
      c.width=920;c.height=760;
      const g=c.getContext('2d');g.translate(460,430);
      if(front){
        fenceRun979(g,-430,250,-80,250);
        fenceRun979(g,80,250,430,250);
      }else{
        fenceRun979(g,-400,-360,400,-360);
        fenceRun979(g,-400,-360,-430,250);
        fenceRun979(g,400,-360,430,250);
      }
      fenceCache979[key]=c;return c;
    }catch(e){return null}
  }
  function drawFence979(q,front){
    const c=fenceCanvas979(front);
    if(c){x.save();x.imageSmoothingEnabled=true;
      x.imageSmoothingQuality='medium'; /* v991 FPS */
      x.drawImage(c,q.x-460,q.y-430,920,760);x.restore();return}
    if(typeof drawEnvSpriteAt==='function'&&front){
      drawEnvSpriteAt('lantern',q.x-80,q.y+250,84,9815);
      drawEnvSpriteAt('lantern',q.x+80,q.y+250,84,9816);
    }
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
      /* v981 door path is ground-phase only (drawGroundPaths981):
         measured door -> ring -> gate -> street, never roof */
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
        if(drawn&&dist(hero.x,hero.y,q.x,q.y)<460)
          label(cx,base-h-16,(mine?'🏠 خانهٔ تو — ':
            '🏡 '+(occ&&occ.hero_name?occ.hero_name+' — ':''))+
            HOUSE_TYPES[type-1],'#ffe9a8',20,true);
        if(drawn&&dist(hero.x,hero.y,ex,base+52)<190&&
           hero.y>base-70)ring959(ex,base+52,54);
      }
      /* yard props at the exact collision footprints */
      if(dist(hero.x,hero.y,q.x,q.y)<=760&&
         typeof drawEnvSpriteAt==='function'){
        drawEnvSpriteAt('lantern',q.x-340,q.y+150,88,d*3+p);
        drawEnvSpriteAt('bench',q.x-320,q.y+80,80,d+p);
        drawEnvSpriteAt('barrel',q.x+330,q.y+86,54,d*7+p);
        drawEnvSpriteAt('lantern',q.x-110,q.y+232,84,d*17+p);
        drawEnvSpriteAt('lantern',q.x+110,q.y+232,84,d*19+p);
        if(d%2===0)
          drawEnvSpriteAt('stone',q.x+310,q.y+170,64,d*5+p);
      }
    }
  }
  function drawPlotFront979(d,p,q){
    drawFence979(q,true);
    if(dist(hero.x,hero.y,q.x+360,q.y+190)<460)
      label(q.x+360,q.y+140,'قطعه '+fa(p),'#fff2c4',19,true);
  }
  const LAND_LABEL979={1:'⚓ اسکله دریاچه',2:'🌸 باغ شکوفه',
    3:'⛏️ معدن آهن سرد',4:'🗿 خرابه و غار',5:'🌾 انبار مزرعه',
    6:'⛵ بندر و قایق‌ها',7:'🌾 آسیاب رود',8:'🗼 برج دیده‌بانی',
    9:'🔮 بلورهای آسمانی',10:'👑 تاج خاکستر'};
  const LAND_SPEC980={1:0,2:3,3:9,4:12,5:8,6:10,7:4,8:13,9:18,10:16};
  function drawLandmark979(d){
    if(typeof outLandmarkSpot669!=='function')return;
    const[px,py]=outLandmarkSpot669(d),base=py+150;
    const spec=PIECES980[LAND_SPEC980[d]||0];
    const g983=pieceGeom983(spec),w=g983.w,h=g983.h;
    const drawn=drawPiece959(spec,px,base,w,h);
    if(drawn&&dist(hero.x,hero.y,px,py)<920)
      label(px,base-h-18,LAND_LABEL979[d],'#ffe9a8',24,true);
  }
  function drawBridge989(bx,by,w994){
    /* v989 visible polished bridge sprite: actual Rootwood
       bridge silhouette, deck axis rotated onto the avenue,
       rails solid where drawn, centre open. v994: the sprite
       was drawn 660x612 from a 270x250 rect (blurry, rails far
       outside their collision); avenue bridge is 500x463 and
       the narrow plot-path bridge 340 wide, so the drawn deck,
       rails, shadow, label and collision are one body. */
    if(!spriteReady989()||!spriteRect989('bridge'))return false;
    const r=spriteRect989('bridge');
    const bw994=w994||500,bh994=Math.round(bw994*463/500);
    x.save();x.fillStyle='rgba(20,40,30,.28)';x.beginPath();
    x.ellipse(bx,by+bh994*.42,bw994*.30,34,0,0,7);x.fill();
    x.restore();
    x.save();x.translate(bx,by);x.rotate(-Math.PI/2.72);
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(spriteImg989,r[0],r[1],r[2],r[3],
      -bw994/2,-bh994/2,bw994,bh994);x.restore();
    if(dist(hero.x,hero.y,bx,by)<760)
      label(bx,by-bh994*.58,'🌉 پل سنگی','#bfefff',22,true);
    return true;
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
      const idProps=identityPropsNear968(hero.x,hero.y,720); /* v994 cache-cell solid cover */
      for(const p of idProps)
        if(Math.abs(hero.x-p.x)<720&&
           Math.abs(hero.y-p.y)<720&&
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
    section976(()=>quarterEntrances976(hero.x,hero.y,950) /* v978 FPS */.forEach((e,ei)=>{
      if(quartersApi.props&&(ei===0||e.d<900)) /* v978 FPS */
        for(const p of quartersApi.props(e.district,e.quarter))
          if(!(typeof outInWater==='function'&&
               outInWater(p.x,p.y)))
            push(p.x,p.y,()=>{
              if(typeof drawEnvSpriteAt==='function')
                drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},
              'prop',ei===0&&e.d<950);
      push(e.x,e.y+56,()=>{
        if(dist(hero.x,hero.y,e.x,e.y+56)<190)ring959(e.x,e.y+56,54);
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
          if(Math.abs(hero.x-a.x)<1500&&
             Math.abs(hero.y-a.baseY)<1500){ /* v975 candidate range beyond keep range */
            /* v974 live: hall ring/button appeared with no hall
               building. The building entity is sorted/quota'd by
               baseY distance, so a hall whose ring is in interact
               range could be camera/quota-dropped while its ring
               target stayed live: an invisible entrance. A hall
               with its ring within 980 is never dropped. */
            push(a.x,a.baseY,()=>{
              const drawn980=drawPiece959(a.spec,a.x,a.baseY,a.w,a.h);
              if(drawn980&&dist(hero.x,hero.y,a.ring.x,a.ring.y)<190&&hero.y>a.ring.y-190)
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
                if(drawn980&&dist(hero.x,hero.y,b.ring.x,b.ring.y)<190&&hero.y>b.ring.y-190){ /* v980 no empty ring */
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
            if(Math.abs(hero.x-p.x)<480&&
               Math.abs(hero.y-p.y)<480&& /* v989 FPS soft radius */
               !(typeof outInWater==='function'&&
                 outInWater(p.x,p.y)))
              push(p.x,p.y,()=>{
                if(typeof drawEnvSpriteAt==='function')
                  drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},'soft');
          const qq=detail964(d,q).qq;
          if(qq&&typeof drawNpc==='function')
            for(const n of qq.neighbours){
              if(Math.abs(hero.x-n.home)>1450||
                 Math.abs(hero.y-n.homeY)>680)continue;
              const st=npcState968(n);n.x=st.x;n.y=st.y;n.dir=st.dir; /* v968 */
              if(Math.abs(hero.x-n.x)<720&&
                 Math.abs(hero.y-n.y)<720 /* v994 cache-cell solid cover */)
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
    if(Math.abs(hero.x-TX)<1500&&Math.abs(hero.y-TY)<1500)
      push(TX,TY,drawTower959,'building',true,560,832);
    if(Math.abs(hero.x-WX)<1500&&Math.abs(hero.y-WY)<1500)
      push(WX,WY,drawWorkshop959,'building',true,460,434);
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
          if(Math.abs(hero.x-q.x)>1200||
             Math.abs(hero.y-q.y)>1200)continue;
          push(q.x,q.y+40,()=>drawPlotBack979(d,p,q),
            'building',true,940,760); /* v991 tighter bounds, FPS */
          push(q.x,q.y+250,()=>drawPlotFront979(d,p,q),
            'prop',true,940,200); /* v991 front fence bounds */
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
        const spec=['city',[560,1075,830,1310],.50];
        const g983=pieceGeom983(spec),w=g983.w,h=g983.h;
        const drawn=drawPiece959(spec,OUT_W/2,OUT_H-400,w,h);
        if(drawn&&dist(hero.x,hero.y,OUT_W/2,OUT_H-420)<620)
          label(OUT_W/2,OUT_H-400-h-18,
            '🏰 دروازه برگشت به شهر خاکستر','#ffd75e',28,true);
        if(drawn&&dist(hero.x,hero.y,OUT_W/2,OUT_H-353)<200)
          ring959(OUT_W/2,OUT_H-353,62);
      },'building',true,520,470);
    /* v980 bridge/causeway rails are one kept depth entity per
       crossing, aligned with the deck in the map chunk and its
       approaches; deck centre open, rails solid where drawn */
    for(const [bd,bcy] of [[1,1140],[2,2020],[7,1140],[9,7300]]){
      const br=districtRect(bd),by=br.y+bcy;
      const crossings988=bd===7?[620,2048,3380]:[2048];
      for(const off988 of crossings988){
        const bx=br.x+off988;
        if(Math.abs(hero.x-bx)<1900&&Math.abs(hero.y-by)<1900){
          const bw994=off988===2048?500:340;
          push(bx,by+(off988===2048?250:170),
            ()=>drawBridge989(bx,by,bw994),
            'prop',true,bw994+40,Math.round(bw994*.93)+80);
        } /* v994 bridge body/depth/bounds one scale */
      }
    }
    {const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
     if(Math.abs(hero.x-wx)<1500&&Math.abs(hero.y-wy)<1500)
       push(wx,wy+150,()=>{
         const drawn=drawActual980(
           ['sky',[1170,880,1440,1190],.5],wx,wy+150,560,{});
         if(drawn&&dist(hero.x,hero.y,wx,wy)<620)
           label(wx,wy-330,'💧 آبشار شکوفه','#bfefff',24,true);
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
      if(solid972&&e.d960<720*720)return true; /* v994 solid cover for one cache cell */
      /* v987 FPS root: keep974 bypassed camera culling, so
         halls/plots/bridge/tower far off-screen blitted every
         frame. Keep means never quota-dropped IN VIEW; drawn
         bounds still cull outside the camera. */
      /* v975 cull by drawn bounds, never centre/base: a tall
         hall/tower whose base is below the frame still covers
         the screen and must not vanish */
      const hw975=(e.w975||340)/2,hh975=e.h975||360;
      return e.x+hw975>vb.x0-260&&e.x-hw975<vb.x1+260&&
        e.y>vb.y0-260&&e.y-hh975<vb.y1+260}):out;
    const low=(typeof perfScale!=='undefined'&&perfScale<.62);
    const quota={npc:4,building:10,prop:4,soft:2,label:2}; /* v989 FPS city frame: near solids kept, soft/npc capped */
    if(low)for(const k in quota)
      quota[k]=Math.max(2,Math.round(quota[k]*.45)); /* v981 low-perf frame */
    const used={},kept=[];
    culled.sort((a,b)=>a.d960-b.d960);
    for(const e of culled){
      const k=e.kind960;
      /* v964 a solid entity inside movement/routing range is
         never budget-dropped while its collision stays: that
         was an invisible wall. Soft detail/labels keep quota. */
      const solid964=k==='npc'||k==='building'||k==='prop';
      if(e.keep974||e.d960<(solid964?720*720:300*300)||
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
    const vx0=camX979-(cam.viewW||1600)/2-96; /* v984 FPS margin */
    const vx1=camX979+(cam.viewW||1600)/2+96;
    const vy0=camY979-(cam.viewH||1200)/2-128;
    const vy1=camY979+(cam.viewH||1200)/2+128;
    x.save();
    try{drawGround(vx0,vy0,vx1,vy1)}catch(e){
      window.__outsideCleanFault976=
        (window.__outsideCleanFault976||0)+1;
      x.globalAlpha=1;x.fillStyle='#7fbc52';
      x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    }
    x.restore();x.globalAlpha=1;
    if(typeof moveTarget!=='undefined'&&moveTarget&&
       !(typeof joyVec!=='undefined'&&joyVec&&(joyVec.x||joyVec.y))){
      let dest991=moveTarget;
      while(dest991.final)dest991=dest991.final;
      ring959(dest991.x,dest991.y,30); /* v991 destination
        ring lives exactly as long as the click target */
    }
    try{drawGroundPaths981(vx0,vy0,vx1,vy1)}catch(e){
      window.__outsideCleanFault976=
        (window.__outsideCleanFault976||0)+1;
    }
    x.globalAlpha=1;
    /* v980 FPS: assembling the clean set (identity/halls/detail/
       NPC scans) every frame was the remaining frame cost after
       the legacy renderer died. Cache the assembled set for
       160ms per 256px hero cell (v981) + build signature; hero, remote
       players and cats are still added fresh every frame. */
    /* v984 FPS: time bucket rebuilt the whole clean set 6x/sec
       even standing still. Rebuild only on hero cell, build state,
       perf bucket or view size; closures draw live NPC/label state. */
    /* v994 FPS ROOT: solidSig968 starts with the frame number,
       so this cache key changed every frame and the whole clean
       set was rebuilt every frame despite the v980/v984 cache.
       Key on a 160px hero cell + build/occupancy signature with
       the frame stripped; solid keep radius above covers the
       cell so no drawn solid can become an invisible wall. */
    const cleanKey980=Math.floor(hero.x/160)+','+
      Math.floor(hero.y/160)+'|'+buildSig994()+'|'+
      (typeof perfScale!=='undefined'&&perfScale<.62?'low':'hi')+'|'+
      Math.round((cam.viewW||1600)/256)+'x'+
      Math.round((cam.viewH||1200)/256);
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
      /* v1025 hero rides the bridge camber: feet, ring, name
         and dust lift with the deck and settle at thresholds;
         hero.y itself (collision/save) never changes */
      const lift1025=(typeof window!=='undefined'&&
        window.__outsideCity996&&
        window.__outsideCity996.bridgeLift)?
        window.__outsideCity996.bridgeLift(hero.x,hero.y):0;
      if(lift1025){
        hero.y-=lift1025;
        if(hero.dust)for(const d1025 of hero.dust)d1025.y-=lift1025;
        try{
          if(typeof drawHeroRing==='function')drawHeroRing();
          if(typeof drawHero==='function')
            drawHero(typeof heroAlpha!=='undefined'?heroAlpha:1);
        }finally{
          hero.y+=lift1025;
          if(hero.dust)for(const d1025 of hero.dust)d1025.y+=lift1025;
        }
      }else{
        if(typeof drawHeroRing==='function')drawHeroRing();
        if(typeof drawHero==='function')
          drawHero(typeof heroAlpha!=='undefined'?heroAlpha:1);
      }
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
    return seg(q.x-400,q.y-360,q.x+400,q.y-360)||
      seg(q.x-400,q.y-360,q.x-430,q.y+250)||
      seg(q.x+400,q.y-360,q.x+430,q.y+250)||
      seg(q.x-430,q.y+250,q.x-80,q.y+250)||
      seg(q.x+80,q.y+250,q.x+430,q.y+250);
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
    if(pq&&pq.d<640){ /* v991 fence corners solid too */
      if(fenceReady984()&&fenceSolid959(px,py,pq))return true;
      /* v984 fence not decoded = not drawn = not solid */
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
      if((type>0||building)&&pieceReady984(geo980.spec)&&
         Math.abs(px-hx960)<geo980.w*.44&&
         py>pq.y+36-geo980.h*.80&&py<pq.y+44&&
         !(Math.abs(px-ex980)<42&&py>pq.y-8))
        return true; /* v991 whole drawn body solid (was a
           210px band: hero walked semi-transparent through
           the roof), only the measured entrance notch open */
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
          [pq.x-340,pq.y+150,15],[pq.x-320,pq.y+80,30],
          [pq.x+330,pq.y+86,22],[pq.x-110,pq.y+232,15],
          [pq.x+110,pq.y+232,15],[pq.x+360,pq.y+190,22]];
        if(pq.district%2===0)yard972.push([pq.x+310,pq.y+170,22]);
        for(const pt of yard972)
          if(dist(px,py,pt[0],pt[1])<pt[2])return true;
      }
    }
    for(const d of nearDistricts959(px,py)){
      for(const q of quartersNear959(d,py)){
        if(hallsApi&&hallsApi.hall){
          const a=hall964(d,q);
          if(dist(hero.x,hero.y,a.ring.x,a.ring.y)<1700&&pieceReady984(a.spec)&&Math.abs(px-a.x)<a.w*.44&&
             py>a.baseY-a.h*.78&&py<a.baseY+8&&
             !(Math.abs(px-a.ring.x)<42&&py>a.baseY-44))
            return true; /* v991 hall whole body solid, entrance notch open */
          if(dist(hero.x,hero.y,a.x,a.baseY)<1100)
          for(const p of hallProps964(d,q))
            if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
        }
        /* v976 drawn quarter-entrance props solid exactly at
           their footprints, only while that entrance is in the
           drawn set; the ring centre stays open */
        if(quartersApi&&quartersApi.props&&quartersApi.entrance){
          const e976=quartersApi.entrance(d,q);
          if(dist(hero.x,hero.y,e976.x,e976.y)<950&&
             Math.abs(px-e976.x)<340&&Math.abs(py-e976.y)<160)
            for(const p of quartersApi.props(d,q))
              if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
        }
        if(detail&&detail.building)
          for(const side of[-1,1]){
            const b=building964(d,q,side);
            if(dist(hero.x,hero.y,b.ring.x,b.ring.y)<1100&&pieceReady984(b.spec)&&Math.abs(px-b.x)<b.w*.44&&
               py>b.baseY-b.h*.78&&py<b.baseY+8&&
               !(Math.abs(px-b.ring.x)<38&&py>b.baseY-44))
              return true; /* v991 decorative whole body solid, entrance notch open */
          }
      }
      if(typeof outLandmarkSpot669==='function'&&
         typeof outLandmarkSolid669==='function'){
        const ls=outLandmarkSpot669(d);
        if(dist(hero.x,hero.y,ls[0],ls[1])<1100&&
           Math.abs(px-ls[0])<190&&py>ls[1]-190&&py<ls[1]+156)
          return true; /* v991 landmark body solid, not just base */
      }
    }
    /* v972 plaza collision mirrors the drawn fountain basin
       and stall counters exactly (the clean ellipse/counter
       was offset: invisible edge + walk-through counter) */
    if(dist(hero.x,hero.y,OUT_W/2,OUT_H/2)<1500&&Math.abs(px-OUT_W/2)<900&&Math.abs(py-OUT_H/2)<700){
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
        const offs988=bd===7?[620,2048,3380]:[2048];
        for(const off988 of offs988)
          if(Math.abs(Math.abs(px-(br.x+off988))-(off988===2048?140:96))<18&&
             Math.abs(py-(br.y+bcy))<
               (off988===2048?260:175))return true;
      } /* v988 drawn bridge rails only, deck open */
      const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
      if(dist(hero.x,hero.y,wx,wy)<980&&Math.abs(px-wx)<275&&py>wy-90&&py<wy+132)return true;
    }
    /* job tower + workshop drawn bases, entrances open */
    if(spriteReady989()&&Math.abs(px-(TX-30))<196&&
       py>TY-520&&py<TY+6&&
       !(Math.abs(px-(TX-34))<42&&py>TY-46))return true;
    /* v991 tower whole body solid (was 112px band + 154px
       notch: hero walked inside/behind the tower) */
    if(pieceReady984(['root',[185,605,545,945],.75])&&
       Math.abs(px-WX)<225&&py>WY-376&&py<WY+6&&
       !(Math.abs(px-(WX+128))<42&&py>WY-44))return true;
    /* v984 exact workshop body only while drawn, door open */
    /* v972 return-gate pillars are the drawn gate piece's
       pillars at +-99 (clean circles at +-158 were invisible
       walls beside walk-through drawn pillars); centre open */
    if(pieceReady984(['city',[560,1075,830,1310],.50])&&
       Math.abs(px-OUT_W/2)>=64&&Math.abs(px-OUT_W/2)<208&&
       py>OUT_H-560&&py<OUT_H-396)return true;
    /* v991 gate building solid except the arch corridor;
       walking the corridor transfers (below), never stuck
       semi-transparent inside the gate */
    /* identity entrance posts, centre open */
    if(identity&&identity.props){
      for(const p of identityPropsNear968(px,py,90)) /* v968 spatial */
        if(p.r>0&&dist(hero.x,hero.y,p.x,p.y)<560&&Math.abs(px-p.x)<90&&Math.abs(py-p.y)<90&&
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
        if(dist(hero.x,hero.y,n.x,n.y)<560&&dx*dx+dy*dy<441)return true;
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
            if(dist(hero.x,hero.y,st.x,st.y)<560&&dist(px,py,st.x,st.y)<21)return true;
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
  function buildSig994(){
    return solidSig968().split('|').slice(1).join('|');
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

  /* v981 live fence/water passable at FPS4-11: swept movement
     against EVERY near active plot fence (gate gap open) and
     sampled water entry (bridge deck open). A low-FPS step or
     depenetration can no longer land across a fence or in a
     lake/river; the move stops on the side it came from. */
  /* v991 body/fence/gate truth shared by collision, swept
     movement and click routing */
  function fenceSegs991(q){
    return [[q.x-400,q.y-360,q.x+400,q.y-360],
      [q.x-400,q.y-360,q.x-430,q.y+250],
      [q.x+400,q.y-360,q.x+430,q.y+250],
      [q.x-430,q.y+250,q.x-80,q.y+250],
      [q.x+80,q.y+250,q.x+430,q.y+250]];
  }
  function segCross991(a,b,c,d,e,f,g,h){
    const rx=c-a,ry=d-b,sx=g-e,sy=h-f;
    const den=rx*sy-ry*sx;
    if(!den)return false;
    const qx=e-a,qy=f-b;
    const t=(qx*sy-qy*sx)/den;
    const u=(qx*ry-qy*rx)/den;
    return t>0&&t<1&&u>0&&u<1;
  }
  function bodySolid991(px,py){
    /* drawn building bodies + fence lines + gate sides only
       (no NPC/prop circles): the swept-movement truth */
    if(fenceReady984()&&typeof activePlots959==='function'&&
       typeof plotPos==='function')
      for(const d of nearDistricts959(px,py))
        for(const pp of activePlots959(d)){
          const q=plotPos(d,pp);
          if(Math.abs(px-q.x)>560||Math.abs(py-q.y)>560)
            continue;
          if(fenceSolid959(px,py,q))return true;
          const occ=(typeof outsidePlots!=='undefined'?
            outsidePlots:[]).find(v=>
            v.district===d&&v.plot===pp);
          const mine=myPlot()&&myPlot().district===d&&
            myPlot().plot===pp;
          const type=mine?(S.houseBuild&&
            !S.houseBuild.complete&&S.houseBuild.type?
            S.houseBuild.type:myPlot().type):
            (occ?occ.house_type:0);
          if(type>0){
            const geo=houseGeom980(type);
            const cx=q.x+(mine&&S.houseBuild?
              (S.houseBuild.place||0)*28:0);
            const ex=cx+(geo.entrance-.5)*geo.w;
            if(Math.abs(px-cx)<geo.w*.44&&
               py>q.y+36-geo.h*.80&&py<q.y+44&&
               !(Math.abs(px-ex)<42&&py>q.y-8))return true;
          }
        }
    for(const d of nearDistricts959(px,py))
      for(const q of quartersNear959(d,py)){
        if(hallsApi&&hallsApi.hall){
          const a=hall964(d,q);
          if(Math.abs(px-a.x)<a.w*.44&&
             py>a.baseY-a.h*.78&&py<a.baseY+8&&
             !(Math.abs(px-a.ring.x)<42&&py>a.baseY-44))
            return true;
        }
        if(detail&&detail.building)
          for(const side of[-1,1]){
            const b=building964(d,q,side);
            if(Math.abs(px-b.x)<b.w*.44&&
               py>b.baseY-b.h*.78&&py<b.baseY+8&&
               !(Math.abs(px-b.ring.x)<38&&py>b.baseY-44))
              return true;
          }
      }
    if(Math.abs(px-(TX-30))<196&&py>TY-520&&py<TY+6&&
       !(Math.abs(px-(TX-34))<42&&py>TY-46))return true;
    if(Math.abs(px-WX)<225&&py>WY-376&&py<WY+6&&
       !(Math.abs(px-(WX+128))<42&&py>WY-44))return true;
    if(Math.abs(px-OUT_W/2)>=64&&
       Math.abs(px-OUT_W/2)<208&&
       py>OUT_H-560&&py<OUT_H-396)return true;
    return false;
  }
  let returnGateArmed995=false,gatePrevY1011=null;
  function gateWalk991(px,py){
    /* v995 root: enterOutside spawned at OUT_H-600, inside this
       old position-only band, so the first outside frame sent
       Eron straight back to Ash City. The return gate is on the
       south edge: only a hero who has first stood on the open
       avenue north of the gate and then deliberately walks south
       through the arch centre returns. Standing/restoring inside
       the corridor, or walking north into outside, never does. */
    /* v1011 narrow deliberate crossing only: previous point
       north of the arch, this point south through its centre.
       Wide proximity, side approach and walking north from the
       south front never auto-return. */
    if(Math.abs(px-OUT_W/2)<180&&py<OUT_H-620)
      returnGateArmed995=true;
    const crossed1011=returnGateArmed995&&
      gatePrevY1011!==null&&gatePrevY1011<OUT_H-500&&
      py>=OUT_H-430&&Math.abs(px-OUT_W/2)<48;
    gatePrevY1011=py;
    if(py>OUT_H-300)returnGateArmed995=false;
    return crossed1011;
  }
  function routeFence991(){
    /* v991 click-move stuck behind a fence forever: when the
       straight line to the final destination crosses a plot
       fence, route through that plot's open gate instead */
    if(typeof moveTarget==='undefined'||!moveTarget||
       moveTarget.gate991)return false;
    if(typeof activePlots959!=='function'||
       typeof plotPos!=='function')return false;
    let dest=moveTarget;
    while(dest.final)dest=dest.final;
    for(const d of nearDistricts959(hero.x,hero.y))
      for(const pp of activePlots959(d)){
        const q=plotPos(d,pp);
        if(Math.abs(hero.x-q.x)>1500||
           Math.abs(hero.y-q.y)>1500)continue;
        const crosses=fenceSegs991(q).some(sg=>
          segCross991(hero.x,hero.y,dest.x,dest.y,
            sg[0],sg[1],sg[2],sg[3]));
        if(!crosses)continue;
        if(Math.abs(hero.x-q.x)<76&&
           Math.abs(hero.y-(q.y+250))<130)continue;
        const inside=(px,py)=>px>q.x-415&&px<q.x+415&&
          py>q.y-360&&py<q.y+250;
        const heroY=inside(hero.x,hero.y)?
          q.y+155:q.y+345;
        const destY=inside(dest.x,dest.y)?
          q.y+155:q.y+345;
        moveTarget={x:q.x,y:heroY,gate991:d+'/'+pp,
          final:{x:q.x,y:destY,gate991:d+'/'+pp,
            final:{x:dest.x,y:dest.y}}};
        return true;
      }
    return false;
  }
  let stuck991={x:0,y:0,at:0,key:''};
  function targetKey991(){
    if(typeof moveTarget==='undefined'||!moveTarget)
      return '';
    let dest=moveTarget;
    while(dest.final)dest=dest.final;
    return Math.round(dest.x)+','+Math.round(dest.y);
  }
  /* v993 hero on city roof/gate wall: city collision was the
     whole body, but click routing sidesteps and the index
     depenetration spiral could land the hero north of the
     body, semi-transparent on the roof. Same exact work as
     outside: ground a hero found inside a drawn body at its
     measured entrance front, and sweep the movement segment
     so no step jumps a body/wall. */
  function cityBody993(px,py){
    if(scene!=='city'&&!(typeof SETTLEMENTS!=='undefined'&&
       SETTLEMENTS[scene]))return null;
    const tab=window.__physicalTable847;
    if(!tab||typeof placeBuildings!=='function')return null;
    for(const b of placeBuildings()){
      const t=tab.table(b);if(!t)continue;
      if(px>t.body.x0&&px<t.body.x1&&py>t.body.top&&
         py<t.body.base+2&&
         !(Math.abs(px-t.entranceX)<42&&py>t.body.base-64))
        return t;
    }
    return null;
  }
  window.__cityBody993=cityBody993; /* v1510 click routing must see the same building-body truth as the swept movement: A* routed through the guard body west strip (solidAt entrance corridor said free, sweep said solid) and click-to-market wedged at 1124,1544 in disposable proof */
  let northGateLatch994=false;
  if(typeof moveHero==='function'){
    const prevMove980=moveHero;
    moveHero=function(dt){
      /* v993 destination ring lived on after joystick took
         over: any real joystick vector cancels click-move
         before movement and before the ring is drawn */
      if(typeof joyVec!=='undefined'&&joyVec&&(joyVec.x||joyVec.y)&&
         typeof moveTarget!=='undefined'&&moveTarget){
        moveTarget=null;stuck991.key='';
      }
      if(scene!=='outside'){
        returnGateArmed995=false;gatePrevY1011=null;
        if(scene==='city'&&hero.y>396)northGateLatch994=false;
        /* v1732 Eron video: hero jumped between places in Ash City.
           Root: this legacy grounding teleported him to a building
           entrance front (or up to 288u south-first) whenever he
           walked BEHIND a building, which the photo-city method
           makes passable. In the city the native visible-body
           collision owns movement; no teleport grounding here.
           Settlements keep the old grounding. */
        const t993=scene==='city'?null:cityBody993(hero.x,hero.y);
        if(t993){hero.vx=0;hero.vy=0;
          let grounded994=false;
          for(const dy994 of[54,96,140,196,260]){
            for(const dx994 of[0,-72,72,-132,132]){
              const px994=t993.entranceX+dx994;
              const py994=t993.body.base+dy994;
              if(typeof solidAt!=='function'||!solidAt(px994,py994)){
                hero.x=px994;hero.y=py994;grounded994=true;break;
              }
            }
            if(grounded994)break;
          }
          if(!grounded994){
            hero.x=t993.entranceX;hero.y=t993.body.base+54;
          }
        }else if(scene!=='city'&&typeof solidAt==='function'&&solidAt(hero.x,hero.y)){
          /* v994 forced-return root: a hero starting inside any
             solid (gate pillar/wall, fountain, NPC feet) fell
             into the index depenetration spiral, which could
             throw him up to 300px away or back to the fountain.
             Ground him on the nearest open floor south-first,
             exactly like the entrance-front rule; if none is
             open, stand still instead of being returned. */
          let freed994=false;
          for(const r994 of[54,84,120,168,224,288]){
            const offs994=[[0,r994],[r994*.7,r994*.7],
              [-r994*.7,r994*.7],[r994,0],[-r994,0],
              [r994*.7,-r994*.7],[-r994*.7,-r994*.7],[0,-r994]];
            for(const [dx994,dy994] of offs994){
              const px994=hero.x+dx994,py994=hero.y+dy994;
              if(!solidAt(px994,py994)&&!cityBody993(px994,py994)){
                hero.x=px994;hero.y=py994;freed994=true;break;
              }
            }
            if(freed994)break;
          }
          hero.vx=0;hero.vy=0;
          if(!freed994)return;
        }
        const ox993=hero.x,oy993=hero.y;
        const startFree993=typeof solidAt!=='function'||
          !solidAt(ox993,oy993);
        prevMove980(dt);
        if(scene!=='city'&&startFree993&&(hero.x!==ox993||hero.y!==oy993)){ /* v1732 city: axis collision + native wall guard own the step; segment revert read as jump-back */
          const steps993=Math.max(1,Math.ceil(
            Math.hypot(hero.x-ox993,hero.y-oy993)/12));
          let lx993=ox993,ly993=oy993;
          for(let i993=1;i993<=steps993;i993++){
            const px993=ox993+(hero.x-ox993)*i993/steps993;
            const py993=oy993+(hero.y-oy993)*i993/steps993;
            if(cityBody993(px993,py993)||
               (typeof solidAt==='function'&&solidAt(px993,py993))){
              hero.x=lx993;hero.y=ly993;
              hero.vx*=.18;hero.vy*=.18;break;
            }
            lx993=px993;ly993=py993;
          }
        }
        /* v994 north gate by walking: crossing the arch corridor
           opens the same existing gate choice as the interact
           button (no extra button); the hero waits on the open
           floor south of the gate, never forced back, and the
           latch stops the panel reopening until he steps south. */
        if(scene==='city'&&!northGateLatch994&&
           Math.abs(hero.x-1024)<58&&hero.y<318&&
           (oy993>=330||hero.y<306)&&
           typeof showGateChoice==='function'&&
           !(typeof panelOpen!=='undefined'&&panelOpen)&&
           !(typeof authOpen!=='undefined'&&authOpen)&&
           !(typeof battle!=='undefined'&&battle)&&
           !(typeof entranceAnim!=='undefined'&&entranceAnim)){
          northGateLatch994=true;
          hero.vx=0;hero.vy=0; /* v1732 no position jump at north gate */
          if(typeof moveTarget!=='undefined')moveTarget=null;
          stuck991.key='';
          showGateChoice();
        }
        return;
      }
      /* v1028 live click-on-deck made no move, plot-66 gate
         stuck on a fence post, plaza unreachable: this legacy
         layer still swept old fence/water/body geometry over
         the v996 map. The v996 solid/route truth alone rules
         outside now; legacy sweeps stay only if v996 is absent. */
      if(!window.__outsideCity996)routeFence991();
      const ox=hero.x,oy=hero.y;
      prevMove980(dt);
      if(hero.x===ox&&hero.y===oy){
        /* still check gate/stuck below */
      }else if(!window.__outsideCity996){
        /* v991 swept body check: a low-FPS step can no longer
           jump a house/gate/tower/fence body and land inside
           it (depenetration then teleported through roofs) */
        if(!bodySolid991(ox,oy)){
          const steps=Math.max(1,Math.ceil(
            Math.hypot(hero.x-ox,hero.y-oy)/16));
          let lx=ox,ly=oy;
          for(let i=1;i<=steps;i++){
            const px=ox+(hero.x-ox)*i/steps;
            const py=oy+(hero.y-oy)*i/steps;
            if(bodySolid991(px,py)){
              hero.x=lx;hero.y=ly;
              hero.vx*=.18;hero.vy*=.18;
              break;
            }
            lx=px;ly=py;
          }
        }
        if(fenceReady984()&&typeof activePlots959==='function'&&
           typeof plotPos==='function')
          for(const d of nearDistricts959(ox,oy))
            for(const pp of activePlots959(d)){
              const q=plotPos(d,pp);
              if(Math.abs(ox-q.x)>640||Math.abs(oy-q.y)>640)
                continue;
              for(const sg of fenceSegs991(q))
                if(segCross991(ox,oy,hero.x,hero.y,
                  sg[0],sg[1],sg[2],sg[3])){
                  hero.x=ox;hero.y=oy;
                  hero.vx*=.18;hero.vy*=.18;
                  break;
                }
            }
        if(typeof outInWater==='function'){
          const steps=Math.max(1,Math.ceil(
            Math.hypot(hero.x-ox,hero.y-oy)/20));
          for(let i=1;i<=steps;i++){
            const px=ox+(hero.x-ox)*i/steps;
            const py=oy+(hero.y-oy)*i/steps;
            const onBridge984=typeof outOnBridge==='function'&&
              outOnBridge(px,py);
            if(!onBridge984&&outInWater(px,py)&&
               !outInWater(ox,oy)){
              hero.x=ox;hero.y=oy;
              hero.vx*=.18;hero.vy*=.18;
              break;
            }
          }
        }
      }
      /* v991 destination ring clears on arrival, and a click
         target that cannot be reached stops cleanly instead
         of pushing a fence forever with a leftover ring */
      if(typeof moveTarget!=='undefined'&&moveTarget){
        if(!moveTarget.final&&
           Math.hypot(hero.x-moveTarget.x,
             hero.y-moveTarget.y)<22){
          moveTarget=null;stuck991.key='';
        }else{
          const key=targetKey991(),now=Date.now();
          if(stuck991.key!==key||
             Math.hypot(hero.x-stuck991.x,
               hero.y-stuck991.y)>24){
            stuck991={x:hero.x,y:hero.y,at:now,key};
          }else if(now-stuck991.at>2800&&
             !(typeof holdTarget!=='undefined'&&holdTarget)){
            moveTarget=null;stuck991.key='';
            hero.vx*=.2;hero.vy*=.2;
          }
        }
      }else stuck991.key='';
      /* v995 deliberate southward walk through the return-gate
         arch = transfer, exactly the interact destination;
         arrival/restore inside the corridor never transfers */
      if(gateWalk991(hero.x,hero.y)&&
         typeof travelTo==='function'&&
         !(typeof panelOpen!=='undefined'&&panelOpen)&&
         !(typeof authOpen!=='undefined'&&authOpen)&&
         !(typeof battle!=='undefined'&&battle)&&
         !(typeof entranceAnim!=='undefined'&&entranceAnim)){
        if(typeof moveTarget!=='undefined')moveTarget=null;
        travelTo('city',1024,560,'s');
        if(typeof toast==='function')
          toast('🏰 به شهر خاکستر برگشتی.');
      }
    };
  }
  /* v993 click on a drawn body/roof goes to its measured
     entrance front, never inside/behind it (live: click path
     to tower stopped early on grass, city click climbed the
     purple house roof). Same rule city, settlements, outside. */
  if(typeof freeTarget552==='function'&&!window.__freeTarget993){
    window.__freeTarget993=true;
    const prevFree993=freeTarget552;
    freeTarget552=function(px,py){
      const front993=(ex,ey)=>{
        for(const dy993 of[0,42,86,142,206])
          if(typeof solidAt!=='function'||!solidAt(ex,ey+dy993))
            return{x:ex,y:ey+dy993};
        return{x:ex,y:ey}};
      const t993=cityBody993(px,py);
      if(t993)return front993(t993.entranceX,t993.body.base+54);
      if(scene==='outside'&&window.__outsideCity996)
        return prevFree993(px,py); /* v1028 no legacy hall/plot rect steals a deck click */
      if(scene==='outside'){
        if(Math.abs(px-(TX-30))<196&&py>TY-520&&py<TY+6)
          return front993(TX-34,TY+54);
        if(Math.abs(px-WX)<225&&py>WY-376&&py<WY+6)
          return front993(WX+128,WY+54);
        if(Math.abs(px-OUT_W/2)<208&&
           py>OUT_H-560&&py<OUT_H-392)
          return front993(OUT_W/2,OUT_H-353);
        for(const d of nearDistricts959(px,py))
          for(const q of quartersNear959(d,py)){
            if(hallsApi&&hallsApi.hall){
              const a=hall964(d,q);
              if(Math.abs(px-a.x)<a.w*.44&&
                 py>a.baseY-a.h*.78&&py<a.baseY+8)
                return front993(a.ring.x,a.ring.y+54);
            }
            if(detail&&detail.building)
              for(const side of[-1,1]){
                const b=building964(d,q,side);
                if(Math.abs(px-b.x)<b.w*.44&&
                   py>b.baseY-b.h*.78&&py<b.baseY+8)
                  return front993(b.ring.x,b.ring.y+54);
              }
          }
        const pq993=typeof plotAt==='function'?plotAt(px,py):null;
        if(pq993&&pq993.d<640){
          const occ993=(typeof outsidePlots!=='undefined'?
            outsidePlots:[]).find(v=>
            v.district===pq993.district&&v.plot===pq993.plot);
          const mine993=myPlot()&&
            myPlot().district===pq993.district&&
            myPlot().plot===pq993.plot;
          const type993=mine993?myPlot().type:
            (occ993?occ993.house_type:0);
          if(type993>0){
            const geo993=houseGeom980(type993);
            const cx993=pq993.x+(mine993&&S.houseBuild?
              (S.houseBuild.place||0)*28:0);
            if(Math.abs(px-cx993)<geo993.w*.44&&
               py>pq993.y+36-geo993.h*.80&&py<pq993.y+44)
              return front993(
                cx993+(geo993.entrance-.5)*geo993.w,pq993.y+96);
          }
        }
      }
      return prevFree993(px,py);
    };
  }
  window.__outside991={splitSeg991,bodySolid991,gateWalk991,
    routeFence991,fenceSegs991,roadBlockers991,
    continuousRoadNetwork991:true,cleanCobble991:true,
    roadClippedAtHouse991:true,uprightJoinedFence991:true,
    gateLaneOpen991:true,clickRoutesViaGate991:true,
    wholeBodySolid991:true,entranceNotchOnly991:true,
    fadeOnlyOccluded991:true,gateWalkTransfer991:true,
    destinationRingClears991:true,extraButton:false};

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
      if(!o.nearRange976)o.nearRange976=Math.max(60,range-24); /* v981 expiry exactly at ring range, never sticky */
      const score=dd-(priority||0);
      if(score<bs){bs=score;best=o}
    };
    /* hall entrance ring wins inside 240 (v951) */
    if(hallsApi&&hallsApi.hall){
      let hall=null,hd=190;
      for(const d of nearDistricts959(hero.x,hero.y))
        for(const q of quartersNear959(d,hero.y)){
          const a=hall964(d,q);
          const dd=dist(hero.x,hero.y,a.ring.x,a.ring.y);
          if(dd<hd){hd=dd;hall=a}
        }
      if(hall)return{type:'outsideHallEnter919',
        district:hall.district,quarter:hall.quarter,
        x:hall.ring.x,y:hall.ring.y,nearRange976:166,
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
            label:'✋ صحبت با '+n.b.npc},dd,180,20);
        else
          consider({type:'npc',b:n.b,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.b.npc},dd,175,0);
      }
    /* v974 drawn workshop/tower bodies are 620/560px wide;
       a 250/260px ring range left the interact button dead
       while standing beside the visible building */
    consider({type:'outsideWorkshop891',x:WX+115,y:WY+47,
      label:'🪚 کارگاه نجار و معمار بیرون شهر'},
      dist(hero.x,hero.y,WX+115,WY+47),200,0);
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
      dist(hero.x,hero.y,TX-34,TY+14),200,0);
    /* decorative houses + living neighbours + district gate */
    for(const d of nearDistricts959(hero.x,hero.y)){
      if(identity&&identity.entrance){
        const e=identity.entrance(d);
        consider({type:'outsideEntrance911',district:d,
          x:e.x,y:e.y+56,label:'✋ '+
            (identity.identity[d-1]?identity.identity[d-1][2]:'')+
            ' — '+DISTRICTS[d-1][0]},
          dist(hero.x,hero.y,e.x,e.y+56),190,-40);
      }
      if(!detail||!detail.building)continue;
      for(const q of quartersNear959(d,hero.y)){
        for(const side of[-1,1]){
          const b=building964(d,q,side);
          consider({type:'outsideCityDetailBuilding946',
            building:b,x:b.ring.x,y:b.ring.y,
            label:'✋ '+b.name},
            dist(hero.x,hero.y,b.ring.x,b.ring.y),190,0);
        }
        const qq=detail964(d,q).qq;
        if(qq)for(const n of qq.neighbours){
          if(Math.abs(hero.x-n.home)>520||
             Math.abs(hero.y-n.homeY)>320)continue;
          const st=npcState968(n);
          consider({type:'outsideCityDetailNpc946',
            neighbour:n,x:st.x,y:st.y,
            label:'✋ صحبت با '+n.person},
            dist(hero.x,hero.y,st.x,st.y),170,0);
        }
      }
    }
    /* v976 drawn quarter entrance is interactable again */
    for(const e of quarterEntrances976(hero.x,hero.y,190))
      consider({type:'outsideQuarter912',district:e.district,
        quarter:e.quarter,x:e.x,y:e.y,
        label:'✋ محله '+fa(e.quarter)+' — '+
          quartersApi.names[e.district-1][e.quarter-1]},
        e.d,190,10);
    const pq=typeof plotAt==='function'?
      plotAt(hero.x,hero.y):null;
    if(pq)consider({type:'plot',district:pq.district,
      plot:pq.plot,x:pq.x,y:pq.y+210,
      label:'🏡 '+DISTRICTS[pq.district-1][0]+
        ' — قطعه '+fa(pq.plot)},
      dist(hero.x,hero.y,pq.x,pq.y+210),210,-60); /* v981 plot target at gate/path only */
    consider({type:'outsideGate',x:OUT_W/2,y:OUT_H-353,
      label:'🏰 برگشت به شهر خاکستر'},
      dist(hero.x,hero.y,OUT_W/2,OUT_H-353),200,-60);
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

  /* v994 destination ring only existed outside; in the city and
     settlements a click target had no ground ring, and a stale
     ring could outlive the target. Same rule everywhere: ring
     drawn exactly while the click target lives, joystick cancels
     it (v993), arrival clears it in the index movement. */
  if(typeof drawHeroRing==='function'&&!window.__destRing994){
    window.__destRing994=true;
    const prevRing994=drawHeroRing;
    drawHeroRing=function(){
      if(scene!=='outside'&&scene!=='in'&&
         typeof moveTarget!=='undefined'&&moveTarget&&
         !(typeof joyVec!=='undefined'&&joyVec&&
           (joyVec.x||joyVec.y))){
        let dest994=moveTarget;
        while(dest994.final)dest994=dest994.final;
        /* v1106 same marker as outside: small ring + centre
           dot, hides once hero is essentially there, never a
           bare detached oval on the road */
        if(dist(hero.x,hero.y,dest994.x,dest994.y)>96){
          ring959(dest994.x,dest994.y,22);
          x.save();x.fillStyle='#ffd75e';x.beginPath();
          x.arc(dest994.x,dest994.y,4.5,0,7);x.fill();
          x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=2;
          x.stroke();x.restore();
        }
      }
      return prevRing994();
    };
  }
  /* v992 NPC on roof / semi-transparent in wall (live city):
     the safe-stroll clamp only moved x at the authored homeY,
     so a keeper whose baseline sits inside the drawn building
     body stayed on the roof/wall. Ground every outdoor keeper
     on open floor: search south from homeY for a baseline
     whose whole stroll segment is free at the feet, cached
     once per NPC/scene. Same city/settlement ground rule. */
  /* v994 NPC root, same exact work as the city buildings: the
     v992 search only moved the baseline south at the authored
     home/range, so a keeper whose whole stroll segment never
     cleared the drawn body fell back to the authored roof/wall
     baseline. Anchor the keeper beside the measured entrance
     front of his own building (physical table), shrink the
     stroll range until the whole segment is open floor, cache
     once per NPC/scene. City and settlements, one rule. */
  if(typeof npcState==='function'&&!window.__npcGround994){
    window.__npcGround994=true;
    const prevNpc994=npcState;
    const groundCache994=new Map();
    npcState=function(n){
      const st=prevNpc994(n);
      if(!n||n.scene!==scene||scene==='in'||scene==='outside')
        return st;
      const key=scene+'|'+(n.b&&n.b.id)+'|'+n.home+'|'+
        n.homeY+'|'+(n.range||0);
      let g994=groundCache994.get(key);
      if(!g994){
        const tab994=window.__physicalTable847;
        const t994=tab994&&n.b?tab994.table(n.b):null;
        const anchorX994=t994?t994.entranceX:n.home;
        const baseY994=t994?t994.body.base:n.homeY;
        const xOffs994=t994?[78,-78,132,-132,0]:
          [0,-72,72,-132,132];
        const yOffs994=t994?[58,96,140,196,260]:
          [0,48,96,144,208,280];
        const range994=n.range||0;
        const ranges994=[range994,56,40,24,0]
          .filter((v,i,a)=>v<=range994&&a.indexOf(v)===i);
        g994={cx:anchorX994+(t994?78:0),
          cy:baseY994+(t994?140:280),range:0};
        const prevProbe994=window.__npcProbe681;
        window.__npcProbe681=true;
        let bodies994=[],saved994=[];
        try{
          bodies994=typeof placeNpcs==='function'?placeNpcs():[];
          saved994=bodies994.map(v=>[v,v.x,v.y]);
          for(const v of bodies994){v.x=-99999;v.y=-99999}
          const free994=(px,py)=>
            typeof solidAt!=='function'||
            (!solidAt(px,py)&&!solidAt(px-20,py)&&
             !solidAt(px+20,py)&&!solidAt(px,py+8));
          const segFree994=(cx,cy,rg)=>{
            for(let px=cx-rg;px<=cx+rg;px+=16)
              if(!free994(px,cy))return false;
            return free994(cx+rg,cy);
          };
          let found994=false;
          for(const dy994 of yOffs994){
            for(const dx994 of xOffs994){
              for(const rg994 of ranges994){
                const cx994=anchorX994+dx994;
                const cy994=baseY994+dy994;
                if(segFree994(cx994,cy994,rg994)){
                  g994={cx:cx994,cy:cy994,range:rg994};
                  found994=true;break;
                }
              }
              if(found994)break;
            }
            if(found994)break;
          }
        }finally{
          for(const [v,vx,vy] of saved994){v.x=vx;v.y=vy}
          window.__npcProbe681=prevProbe994;
        }
        if(groundCache994.size>80)groundCache994.clear();
        groundCache994.set(key,g994);
      }
      const off994=st.x-n.home;
      st.x=g994.cx+(g994.range&&n.range?
        Math.max(-g994.range,Math.min(g994.range,
          off994*g994.range/n.range)):0);
      st.y=g994.cy+Math.max(0,Math.min(4,st.y-n.homeY));
      return st;
    };
  }
  window.__outsideReset995={
    outsideSpawnNorthOfReturnGate995:true,
    returnGateSouthwardArmed995:true,
    corridorRestoreNoReturn995:true,
    northwardIntoOutsideNoReturn995:true,
    polishedSpriteHousesTower995:true,
    mapRedesignedCitySettlementWork995:true,
    stageDesignAtStageStart995:true,
    tenPlotsPerDistrict995:true,districtsConnectedDistinct995:true,
    gapsOpen995:true,invisibleWallsDeleted995:true,
    extraButton:false};
  window.__outsideReset994={
    northGateWalkChoice994:true,noForcedSpiralReturn994:true,
    heroNearestOpenFloor994:true,
    npcEntranceFrontGrounded994:true,npcRangeShrink994:true,
    destinationRingCitySettlement994:true,
    cleanCacheFrameRoot994:true,cleanCell160994:true,
    solidKeep720994:true,chunkPrefetchOnce994:true,
    chunkOccFrameCache994:true,bridgeScaleRails994:true,
    polishedSpriteHousesTower994:true,
    mapRedesignedCitySettlementWork994:true,
    stageDesignAtStageStart994:true,
    tenPlotsPerDistrict994:true,districtsConnectedDistinct994:true,
    gapsOpen994:true,invisibleWallsDeleted994:true,
    extraButton:false};
  window.__outsideReset993={
    roadFootprintClip993:true,gateRoadSidesClipped993:true,
    archCorridorStone993:true,squareRoadJoins993:true,
    roadSeamStrokesDeleted993:true,chunkBorderPaths993:true,
    cityHeroGrounded993:true,citySweptBody993:true,
    clickBodyToEntrance993:true,joystickCancelsDestination993:true,
    polishedSpriteHousesTower993:true,
    mapRedesignedCitySettlementWork993:true,
    stageDesignAtStageStart993:true,
    tenPlotsPerDistrict993:true,districtsConnectedDistinct993:true,
    gapsOpen993:true,invisibleWallsDeleted993:true,
    extraButton:false};
  window.__outsideReset992={bridgeAxisOnAvenue992:true,
    bridgeContactShadow992:true,npcGroundedOpenFloor992:true,
    chunkPrefetchIdle992:true,fpsDipRoot992:true,
    stageDesignAtStageStart992:true,
    tenPlotsPerDistrict992:true,districtsConnectedDistinct992:true,
    gapsOpen992:true,invisibleWallsDeleted992:true,
    extraButton:false};
  window.__outsideReset990={groundFilesCommitted990:true,
    cleanWalkableGround990:true,noCanopyRailStatueGround990:true,
    districtGroundIdentity990:true,lightGround990:true,
    extraButton:false};
  window.__outsideReset989={polishedTransparentSprites989:true,
    towerSpriteExact989:true,houseSpritesExact989:true,
    mapRedesignedCitySettlementWork989:true,
    kaleidoscopeRectangularDeleted989:true,
    completePostRailFence989:true,gateLaneOpen989:true,
    visibleBridgeSprite989:true,stageDesignAtStageStart989:true,
    tenPlotsPerDistrict989:true,districtsConnectedDistinct989:true,
    gapsOpen989:true,invisibleWallsDeleted989:true,
    fpsLeaner989:true,extraButton:false};
  window.__outsideReset988={exactNativeCitySettlementScale988:true,
    kaleidoscopeMirrorDeleted988:true,rectangularDonutDeleted988:true,
    pieceOnlyCityMethod988:true,plotLayoutFromZero988:true,
    completeActualFence988:true,gateLaneOpen988:true,
    visibleActualBridge988:true,pathsConnectedDry988:true,
    heroReadableBehind988:true,stageDesignAtStageStart988:true,
    tenPlotsPerDistrict988:true,districtsConnectedDistinct988:true,
    gapsOpen988:true,invisibleWallsDeleted988:true,
    fpsCityFrame988:true,extraButton:false};
  window.__outsideReset987={exactCitySettlementSurroundings987:true,
    rectangularPaintingDeleted987:true,oliveStripDeleted987:true,
    oneCityHouseScaleBand987:true,smallSimplePiecesDeleted987:true,
    mirrorGroundNoSeam987:true,cleanGroundCrops987:true,
    continuousJoinedFence987:true,gateLaneOpen987:true,
    tightActualBridge987:true,waterVisible987:true,
    heroReadableBehind987:true,keepInViewCameraCull987:true,
    ownPathOnlyLive987:true,stageDesignAtStageStart987:true,
    tenPlotsPerDistrict987:true,districtsConnectedDistinct987:true,
    gapsOpen987:true,invisibleWallsDeleted987:true,
    fpsLeaner987:true,extraButton:false};
  window.__outsideReset986={rectangularApronDeleted986:true,
    pieceOnlyExactCitySettlement986:true,flatPatchDeleted986:true,
    largeActualGroundCrop986:true,edgeSeamlessOnly986:true,
    tightJoinedFence986:true,pathsBakedConnected986:true,
    actualBridgePiece986:true,waterVisible986:true,
    drawnOnlyCollision986:true,invisibleWallsDeleted986:true,
    stageDesignAtStageStart986:true,tenPlotsPerDistrict986:true,
    districtsConnectedDistinct986:true,gapsOpen986:true,
    fpsLeaner986:true,extraButton:false};
  window.__outsideReset985={flatEmptyBlobDeleted985:true,
    realSurroundingsDonut985:true,stageHouseLeakDeleted985:true,
    actualPlateTextureOnly985:true,emptyPlateNotLoaded985:true,
    exactCitySettlementHouses985:true,
    stageDesignAtStageStart985:true,tenPlotsPerDistrict985:true,
    districtsConnectedDistinct985:true,gapsOpen985:true,
    invisibleWallsDeleted985:true,extraButton:false};
  window.__outsideReset983={exactCitySettlementScale983:true,
    fixedWidthUpscaleDeleted983:true,citySizePlotFence983:true,
    apronEdgeFeather984:true,textureOrigUntilEmpty984:true,
    bridgeParapetRails984:true,continuousFence984:true,
    drawnOnlyCollision984:true,patternFill984:true,
    cleanSetCellCache984:true,connectedEntrancePaths984:true,
    exactGroundTextureScale983:true,flatDistrictTintDeleted983:true,
    polygonApronMask983:true,stage2ActualPieceSkeleton983:true,
    stageDesignAtStageStart983:true,tenPlotsPerDistrict983:true,
    districtsConnectedDistinct983:true,gapsOpen983:true,
    invisibleWallsDeleted983:true,extraButton:false};
  window.__outsideReset982={emptyGroundApron982:true,
    stageHouseLeakDeleted982:true,cityScaleHouses982:true,
    nativeTextureScale982:true,simpleBridgeShoreYardDeleted982:true,
    completeHouseOneBlit982:true,stageDesignAtStageStart982:true,
    tenPlotsPerDistrict982:true,districtsConnectedDistinct982:true,
    gapsOpen982:true,invisibleWallsDeleted982:true,extraButton:false};
  window.__outsideReset981={exactCitySettlementComposite981:true,
    sameSourceGroundApron981:true,matteEdgeDeleted981:true,
    actualTextureMap981:true,simplePaintingDeleted981:true,
    groundPhasePaths981:true,ringDoorPathInteractOne981:true,
    visibleRaisedBridge981:true,waterFenceSwept981:true,
    realEnvFence981:true,interactNotSticky981:true,
    stageDesignAtStageStart981:true,tenPlotsPerDistrict981:true,
    districtsConnectedDistinct981:true,extraButton:false};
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
