/* v887 boss-room oaths: at the existing physical mini-boss / region
   boss gate choose one of three distinct risk-and-reward oaths for
   that room only. Stats really enter heroStats inside the room and
   the extra spoil is granted on victory. No extra HUD/menu button,
   no new SQL. */
(function(){
  const CHOICES887={
    ember:{icon:'🔥',name:'سوگند اخگر باس',
      text:'داخل اتاق حمله +۴ و بحرانی +۳٪، دفاع −۲؛ صندوق پیروزی ۵۰٪ سکه بیشتر می‌دهد.'},
    stone:{icon:'🪨',name:'سوگند سنگ باس',
      text:'داخل اتاق دفاع +۵ و جان بیشینه +۴۰، حمله −۲؛ پیروزی ۲۵٪ جان برمی‌گرداند و ماده منطقه +۲ می‌دهد.'},
    echo:{icon:'💠',name:'سوگند پژواک باس',
      text:'داخل اتاق جاخالی و اصابت +۳٪، سرعت +۳ و مانای بیشینه +۳۰؛ پیروزی تکه روح +۱ و ماده منطقه بیشتر می‌دهد.'}
  };
  function valid887(o){
    return o&&CHOICES887[o.id]&&
      typeof bossRoomValid559==='function'&&
      bossRoomValid559(o.r,o.zi,o.kind);
  }
  function sanitize887(){
    if(!valid887(S.bossOath887))S.bossOath887=null;
    else S.bossOath887.active=S.bossOath887.active?1:0;
    return S.bossOath887;
  }
  function same887(o,r,zi,kind){
    return o&&o.r===r&&o.zi===zi&&o.kind===kind;
  }
  window.bossOathsDerived887=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0,speed:0};
    const o=sanitize887();
    if(!o||!o.active||typeof scene==='undefined'||
       scene!=='bossroom')return out;
    if(o.id==='ember'){out.physAtk+=4;out.magAtk+=4;
      out.crit+=3;out.physDef-=2;out.magDef-=2}
    if(o.id==='stone'){out.physDef+=5;out.magDef+=5;
      out.maxHp+=40;out.physAtk-=2;out.magAtk-=2}
    if(o.id==='echo'){out.dodge+=3;out.accuracy+=3;
      out.speed+=3;out.maxMp+=30}
    return out;
  };
  window.chooseBossOath887=function(r,zi,kind,id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد سوگند باس انتخاب نمی‌شود.');
    if(!CHOICES887[id]||!bossRoomValid559(r,zi,kind))
      return toast('این سوگند یا اتاق باس وجود ندارد.');
    if(!bossRoomReady(r,zi,kind))
      return toast('این اتاق هنوز برنگشته است؛ سوگند برای ورود بعدی نیست.');
    S.bossOath887={r,zi,kind,id,active:0};
    save();beep(930);
    toast(CHOICES887[id].icon+' '+CHOICES887[id].name+
      ' برای همین اتاق بسته شد.');
    showBossRoomGate(r,zi,kind);
  };
  function html887(r,zi,kind){
    const o=sanitize887(),chosen=same887(o,r,zi,kind)?o.id:'';
    let h=IT+'⚔️ <b>سوگند اتاق باس</b><br>'+
      'پیش از ورود یک سوگند برای همین اتاق برگزین؛ آمارش فقط داخل اتاق فعال است و غنیمت اضافه فقط با پیروزی داده می‌شود.';
    if(chosen)h+='<br>بسته‌شده: '+CHOICES887[chosen].icon+' '+
      CHOICES887[chosen].name;
    h+='<div class="row">';
    for(const[id,c]of Object.entries(CHOICES887)){
      h+='<button class="btn '+(chosen===id?'gold':'')+
        '" onclick="chooseBossOath887('+r+','+zi+',\''+kind+
        '\',\''+id+'\')">'+c.icon+' '+c.name+'<br><small>'+
        c.text+'</small></button>';
    }
    return h+'</div></div>';
  }
  const prevGate887=showBossRoomGate;
  showBossRoomGate=function(r,zi,kind){
    prevGate887(r,zi,kind);
    if(!bossRoomValid559(r,zi,kind)||!bossRoomReady(r,zi,kind))return;
    const pn=$('panel');if(!pn)return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row"><button class="btn gold" onclick="enterBossRoom(',
      html887(r,zi,kind)+
      '<div class="row"><button class="btn gold" onclick="enterBossRoom(');
  };
  const prevEnter887=enterBossRoom;
  enterBossRoom=function(r,zi,kind){
    const o=sanitize887();
    if(o&&!same887(o,r,zi,kind))S.bossOath887=null;
    const out=prevEnter887(r,zi,kind);
    const now=sanitize887();
    if(now&&same887(now,r,zi,kind)&&
       typeof scene!=='undefined'&&scene==='bossroom'){
      now.active=1;save();
    }
    return out;
  };
  const prevExit887=exitBossRoom;
  exitBossRoom=function(emergency){
    S.bossOath887=null;
    return prevExit887(emergency);
  };
  const prevHooks887=typeof battleVictoryHooks==='function'?
    battleVictoryHooks:null;
  battleVictoryHooks=function(mob,ee){
    const o=sanitize887();
    const br=mob&&mob.bossRoom;
    const won=!!(o&&o.active&&br&&same887(o,br.r,br.zi,br.kind)&&
      bossRoomValid559(br.r,br.zi,br.kind));
    if(prevHooks887)prevHooks887(mob,ee);
    if(!won)return;
    if(!S.loot||typeof S.loot!=='object')S.loot={};
    let extra='';
    if(o.id==='ember'){
      const base=br.kind==='boss'?900+br.r*220:260+br.r*70;
      const got=coinGot(Math.round(base*.5));
      S.coins=Math.min(999999999,(S.coins||0)+got);
      extra='🪙 سکه اضافه +'+fa(got);
    }
    if(o.id==='stone'){
      const got=Math.min(Math.round(maxHp()*.25),
        Math.max(0,maxHp()-S.hp));
      S.hp=clamp(S.hp+got,0,maxHp());
      const mat=Math.min(2,Math.max(0,999999-(S.loot['r'+br.r]||0)));
      S.loot['r'+br.r]=Math.min(999999,(S.loot['r'+br.r]||0)+mat);
      extra='جان +'+fa(got)+' و '+REGION_LOOT[br.r-1][1]+' '+
        REGION_LOOT[br.r-1][0]+' +'+fa(mat);
    }
    if(o.id==='echo'){
      const shard=Math.min(1,Math.max(0,999999-(S.loot.shard||0)));
      S.loot.shard=Math.min(999999,(S.loot.shard||0)+shard);
      const want=2+br.r;
      const mat=Math.min(want,Math.max(0,999999-(S.loot['r'+br.r]||0)));
      S.loot['r'+br.r]=Math.min(999999,(S.loot['r'+br.r]||0)+mat);
      extra='💎 تکه روح +'+fa(shard)+' و '+REGION_LOOT[br.r-1][1]+
        ' '+REGION_LOOT[br.r-1][0]+' +'+fa(mat);
    }
    S.bossOath887=null;
    hud();save();
    setTimeout(()=>toast(CHOICES887[o.id].icon+' '+
      CHOICES887[o.id].name+' کامل شد؛ '+extra+'.'),900);
  };
  sanitize887();
  window.__bossOaths887={choices:3,physicalBossGate:true,
    roomOnlyStats:true,victorySpoil:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
