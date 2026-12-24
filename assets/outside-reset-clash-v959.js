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
  function fallbackBody975(bx,baseY,w,h){
    /* v975 live invisible hall: while its plate was still
       decoding the whole building was two tiny props beside a
       live ring/button. A real separate timber/stone body at
       the same base, width and height stands until the actual
       masterpiece piece arrives: foundation stones, corner
       posts, wall planks, roof beam, entrance gap, lanterns.
       It is never a flat photo and never invisible. */
    const hh=h||w*.92;
    x.save();
    x.fillStyle='rgba(20,26,12,.30)';
    x.beginPath();x.ellipse(bx+8,baseY+8,w*.44,14,0,0,7);
    x.fill();
    x.fillStyle='#8a6a48';
    x.beginPath();
    x.moveTo(bx-w*.42,baseY);x.lineTo(bx-w*.36,baseY-hh*.62);
    x.lineTo(bx,baseY-hh);x.lineTo(bx+w*.36,baseY-hh*.62);
    x.lineTo(bx+w*.42,baseY);x.closePath();x.fill();
    x.fillStyle='#a87f52';
    x.fillRect(bx-w*.34,baseY-hh*.58,w*.68,hh*.58);
    x.strokeStyle='rgba(70,45,24,.55)';x.lineWidth=3;
    for(let i=1;i<6;i++){
      x.beginPath();
      x.moveTo(bx-w*.34,baseY-hh*.58*i/6);
      x.lineTo(bx+w*.34,baseY-hh*.58*i/6);x.stroke();
    }
    x.fillStyle='#5d3d22';
    x.fillRect(bx-w*.38,baseY-hh*.66,w*.76,14);
    x.fillRect(bx-w*.36,baseY-hh*.62,14,hh*.62);
    x.fillRect(bx+w*.36-14,baseY-hh*.62,14,hh*.62);
    x.fillStyle='#2c1c10';
    x.fillRect(bx-30,baseY-96,60,96); /* entrance */
    x.restore();
    if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt('stone',bx-w*.34,baseY,72,bx);
      drawEnvSpriteAt('stone',bx+w*.34,baseY,72,baseY);
      drawEnvSpriteAt('lantern',bx-w*.44,baseY+8,92,bx+7);
      drawEnvSpriteAt('lantern',bx+w*.44,baseY+8,92,baseY+7);
    }
  }
  function cropValid976(img,box){
    return !!(img&&box&&img.naturalWidth>0&&
      img.naturalHeight>0&&box[0]>=0&&box[1]>=0&&
      box[2]>box[0]&&box[3]>box[1]&&
      box[2]<=img.naturalWidth&&box[3]<=img.naturalHeight);
  }
  function drawPiece959(spec,bx,baseY,w,h){
    const img=plate959(spec[0]);
    x.save();x.globalAlpha=1;
    x.fillStyle='rgba(20,26,12,.26)';
    x.beginPath();x.ellipse(bx+8,baseY+6,w*.4,12,0,0,7);
    x.fill();x.restore();
    /* v976 live hall invisible: plateReady alone was trusted
       and drawRealPiece's false/invalid crop was ignored, so
       no fallback body ever stood. A building is drawn from
       its real piece, or the real fallback body, never ring
       only. */
    let drawn976=false;
    try{
      if(img&&plateReady(img)&&cropValid976(img,spec[1])&&
         typeof drawRealPiece866==='function')
        drawn976=drawRealPiece866(img,spec[1],bx,baseY,w);
    }catch(e){drawn976=false}
    x.globalAlpha=1;
    if(!drawn976)fallbackBody975(bx,baseY,w,h);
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
    let towerDrawn976=false;
    try{
    if(towerImg&&plateReady(towerImg)&&
       cropValid976(towerImg,[55,0,405,520])){
      x.save();x.fillStyle='rgba(0,0,0,.30)';
      x.beginPath();x.ellipse(TX-30,TY+10,240,34,0,0,7);
      x.fill();
      if(hero.y<TY&&Math.abs(hero.x-TX)<280)x.globalAlpha=.88;
      x.imageSmoothingEnabled=true;
      x.imageSmoothingQuality='high';
      x.drawImage(towerImg,55,0,350,520,TX-280,TY-832,560,832);
      x.restore();towerDrawn976=true;
    }}catch(e){try{x.restore()}catch(_e){}}
    x.globalAlpha=1;
    if(!towerDrawn976)fallbackBody975(TX-30,TY,500,760);
    ring959(TX-34,TY+14,76);
    label(TX-30,TY-858,'🗼 برج تغییر شغل و ارتقا','#ffd75e',30,true);
  }
  function drawWorkshop959(){
    let workshopDrawn976=false;
    try{
    if(workshopImg&&plateReady(workshopImg)&&
       cropValid976(workshopImg,[185,605,545,945])){
      x.save();x.fillStyle='rgba(0,0,0,.32)';
      x.beginPath();x.ellipse(WX,WY+14,260,34,0,0,7);x.fill();
      x.beginPath();
      x.moveTo(WX-238,WY-586);x.lineTo(WX+238,WY-586);
      x.lineTo(WX+310,WY-494);x.lineTo(WX+310,WY-24);
      x.lineTo(WX+274,WY);x.lineTo(WX-274,WY);
      x.lineTo(WX-310,WY-24);x.lineTo(WX-310,WY-494);
      x.closePath();x.clip();
      if(hero.y<WY-40&&Math.abs(hero.x-WX)<310)x.globalAlpha=.72;
      x.imageSmoothingEnabled=true;
      x.imageSmoothingQuality='high';
      x.drawImage(workshopImg,185,605,360,340,
        WX-310,WY-586,620,586);
      x.restore();workshopDrawn976=true;
    }}catch(e){try{x.restore()}catch(_e){}}
    x.globalAlpha=1;
    if(!workshopDrawn976)fallbackBody975(WX,WY,560,540);
    ring959(WX,WY+34,82);
    label(WX,WY-616,'🪚 کارگاه نجار و معمار بیرون شهر',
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
      const idProps=identityPropsNear968(hero.x,hero.y,1300); /* v968 spatial */
      for(const p of idProps)
        if(Math.abs(hero.x-p.x)<1300&&
           Math.abs(hero.y-p.y)<1300&&
           !(typeof outInWater==='function'&&outInWater(p.x,p.y)))
          push(p.x,p.y,()=>{
            if(typeof drawEnvSpriteAt==='function')
              drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},'prop');
      if(identity.crossings956){
        let cross=null,cd=980;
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
    section976(()=>quarterEntrances976(hero.x,hero.y,1500).forEach((e,ei)=>{
      if(quartersApi.props)
        for(const p of quartersApi.props(e.district,e.quarter))
          if(!(typeof outInWater==='function'&&
               outInWater(p.x,p.y)))
            push(p.x,p.y,()=>{
              if(typeof drawEnvSpriteAt==='function')
                drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)},
              'prop',ei===0&&e.d<950);
      push(e.x,e.y+56,()=>{
        ring959(e.x,e.y+56,54);
        label(e.x,e.y-208,'🏡 محله '+fa(e.quarter)+' — '+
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
            label(e.x,e.y-208,'🏡 '+identity.identity[d-1][2]+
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
              drawPiece959(a.spec,a.x,a.baseY,a.w,a.h);
              ring959(a.ring.x,a.ring.y,54);
              label(a.x,a.baseY-a.h-16,'🏛️ '+a.name,
                '#ffe9a8',22,true)},'building',
              dist(hero.x,hero.y,a.ring.x,a.ring.y)<1500,
              a.w,a.h); /* v975 hall visible on approach, bounds-culled */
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
                drawPiece959(b.spec,b.x,b.baseY,b.w,b.h);
                if(dist(hero.x,hero.y,b.ring.x,b.ring.y)<520){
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
            if(Math.abs(hero.x-p.x)<1100&&
               Math.abs(hero.y-p.y)<1100&&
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
              if(Math.abs(hero.x-n.x)<1100&&
                 Math.abs(hero.y-n.y)<1100)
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
    /* own construction countdown on the plot itself */
    const m=myPlot(),b=S.houseBuild;
    if(m&&b&&!b.complete&&b.type){
      const q=plotPos(m.district,m.plot);
      if(Math.abs(hero.x-q.x)<1300&&Math.abs(hero.y-q.y)<1300){
        push(q.x,q.y+190,()=>{
          const rem=remain959(b);
          ring959(q.x+(b.place||0)*28,q.y+120,58); /* v967 inside fence */
          label(q.x,q.y-330,'🏗️ '+HOUSE_TYPES[b.type-1]+
            ' — مرحله '+fa(b.stage+1)+' از ۵'+
            (b.readyAt?(rem>0?' — ⏳ '+clock959(rem):
              ' — ✅ آماده ساخت'):' — مواد مرحله را تحویل بده'),
            '#ffd75e',22,true);
          /* v961 Clash progress bar over the rising stage */
          if(b.readyAt){
            const total=stageSeconds959(b.type,b.stage+1);
            const pct=Math.max(0,Math.min(1,1-rem/total));
            x.save();
            x.fillStyle='rgba(20,12,0,.78)';
            x.fillRect(q.x-92,q.y-306,184,15);
            x.fillStyle='#ffd75e';
            x.fillRect(q.x-89,q.y-303,178*pct,9);
            x.strokeStyle='rgba(255,233,168,.9)';x.lineWidth=2;
            x.strokeRect(q.x-92,q.y-306,184,15);
            x.restore();
          }},'label');
        /* v961 a living builder works the plot while the timer
           runs (and waits by it when ready), same anime NPC
           family/scale as the city, inside the fence opposite
           the placed house so gate, lane and entrance stay open */
        if(b.readyAt&&typeof drawNpc==='function'){
          const bn=builderNpc961(q,b),st=builderState968At(q,b); /* v968 */
          bn.x=st.x;bn.y=st.y;bn.dir=st.dir;
          push(bn.x,bn.y,()=>drawNpc(bn),'npc');
        }
      }
    }});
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
    const quota={npc:14,building:10,prop:14,soft:20,label:6};
    if(low)for(const k in quota)
      quota[k]=Math.max(4,Math.round(quota[k]*.6));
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
    const prevExtra=window.__depthExtra852;
    const prevCleanDraw973=window.__outsideResetDraw973;
    /* v973 the clean set already draws the job tower and the
       workshop once, depth-sorted with their ring + label. The
       legacy v844/v891 drawOutside wrappers underneath then
       drew the exact same ring + label again after the scene
       (bold/blurred double text over the hero, extra frame
       work), and the rich base drew a second district label
       on top of the clean entrance label for districts 6-10.
       Mark the clean pass so those legacy overlays stand down;
       bodies, entrances and labels stay exactly once. */
    window.__outsideResetDraw973=true;
    window.__depthExtra852=cleanExtra959;
    /* v965 the base renderer still pushed legacy envDepthEntities
       outside the clean set: drawn trees/benches/barrels with no
       clean collision (walk-through), landing in gaps/entrances
       and stealing FPS. The clean set already carries identity,
       hall, court and garden props with exact footprints. */
    const prevEnv965=typeof envDepthEntities==='function'?
      envDepthEntities:null;
    if(prevEnv965)envDepthEntities=function(){return[]};
    try{prevDraw959(cam)}
    finally{window.__depthExtra852=prevExtra;
      window.__outsideResetDraw973=prevCleanDraw973;
      if(prevEnv965)envDepthEntities=prevEnv965}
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
      if((type>0||building)&&
         Math.abs(px-hx960)<118&&py>pq.y-52&&py<pq.y+42&&
         !(Math.abs(px-pq.x)<44&&py>pq.y-6))
        return true;
      /* v967 drawn construction footprints (posts, scaffold,
         piles, lantern, bench) are solid exactly where drawn,
         timer-aware; gate, entrance path and lane stay open */
      if(building&&typeof window.__constructionFootprints907==='function'&&
         constructionFootprints968(pq) /* v968 once per frame */
           .some(pt=>dist(px,py,pt.x,pt.y)<pt.r))
        return true;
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
      const r7=districtRect(7);
      if(Math.abs(Math.abs(px-(r7.x+2030))-146)<18&&
         Math.abs(py-(r7.y+1140))<360)return true;
      const r2=districtRect(2),wx=r2.x+2900,wy=r2.y+1150;
      if(Math.abs(px-wx)<275&&py>wy-90&&py<wy+132)return true;
    }
    /* job tower + workshop drawn bases, entrances open */
    if(px>TX-252&&px<TX+196&&py>TY-112&&py<TY+6&&
       !(px>TX-112&&px<TX+42&&py>TY-96))return true;
    if(Math.abs(px-WX)<274&&py>WY-120&&py<WY+6&&
       !(Math.abs(px-WX)<52&&py>WY-70))return true;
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
    consider({type:'outsideWorkshop891',x:WX,y:WY+34,
      label:'🪚 کارگاه نجار و معمار بیرون شهر'},
      dist(hero.x,hero.y,WX,WY+34),380,0);
    /* finished own house entrance ring */
    const m=typeof myPlot==='function'?myPlot():null;
    if(m&&m.type>0&&!(S.houseBuild&&!S.houseBuild.complete&&
       S.houseBuild.type)){
      const q=plotPos(m.district,m.plot);
      if(hero.y>=q.y-20)
        consider({type:'outsideHouse894',x:q.x,y:q.y+42,
          label:'⬆️ ورود به خانه‌ات — '+HOUSE_TYPES[m.type-1]},
          dist(hero.x,hero.y,q.x,q.y+42),175,20);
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
      plot:pq.plot,x:pq.x,y:pq.y,
      label:'🏡 '+DISTRICTS[pq.district-1][0]+
        ' — قطعه '+fa(pq.plot)},pq.d,340,-60);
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
