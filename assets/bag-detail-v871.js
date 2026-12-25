/* v871 complete categorized bag + live-fault fixes.
   Eron asked for much more bag detail: every slot and what is
   equipped, categories for materials, recipes, items, weapons,
   every other slot, potions and consumables, with per-item detail,
   equipped comparison, stat comparison, quantity and source.
   This replaces the old one-line bag (potion/skin/coal/coins only,
   region elixirs invisible) inside the EXISTING bag panel: no extra
   HUD button, no new SQL, nothing spent or changed by viewing.
   Also fixes live faults: elixirs now listed, dialogue never opens
   by itself right after entering a building. */
(function(){
  const SLOT_ICON871={'سلاح اصلی':'⚔️','سلاح دوم':'🗡️','زره':'🛡️',
    'کلاه':'⛑️','چکمه':'🥾','دستکش':'🧤','ساق‌پوش':'🦵',
    'بازوبند':'💪','حلقه ۱':'💍','حلقه ۲':'💍','گردنبند':'📿',
    'شنل':'🧥','نشان':'🔮'};
  const STAT_FA871={power:'قدرت',vitality:'بنیه',hp:'جان',mp:'مانا',
    endurance:'استقامت',intellect:'هوش',faith:'اراده',luck:'شانس',
    perception:'دقت',speed:'سرعت',atk:'حمله',def:'دفاع',
    str:'قدرت',agi:'چابکی',int:'هوش',spi:'اراده',vit:'بنیه',
    end:'استقامت',acc:'دقت',spd:'سرعت',res:'مقاومت',luk:'شانس',
    agility:'چابکی',will:'اراده',resistance:'مقاومت',
    crit:'شانس ضربه بحرانی',dodge:'جاخالی'};
  const esc871=v=>escHtml(v==null?'':v);
  const q871=v=>Math.max(0,Math.floor(+v)||0);
  function cat871(icon,title,sub,body,open){
    return '<details'+(open?' open':'')+' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+(body||IT+'خالی است.</div>')+'</details>';
  }
  function stats871(s){
    const out=Object.entries(s||{}).filter(([,v])=>v)
      .map(([k,v])=>(STAT_FA871[k]||k)+' '+(v>0?'+':'')+fa(v)+
        (k==='crit'||k==='dodge'?'٪':''));
    return out.length?out.join(' — '):'بدون آمار مستقیم';
  }
  function compare871(mine,equipped){
    if(!equipped)return 'اسلات خالی است؛ پوشیدنش همه آمار بالا را اضافه می‌کند.';
    const keys=new Set([...Object.keys(mine||{}),
      ...Object.keys(equipped||{})]),parts=[];
    for(const k of keys){
      const d=(mine&&mine[k]||0)-(equipped&&equipped[k]||0);
      if(d)parts.push((STAT_FA871[k]||k)+' '+(d>0?'▲ +':'▼ ')+fa(d)+
        (k==='crit'||k==='dodge'?'٪':''));
    }
    return parts.length?'مقایسه با پوشیده: '+parts.join(' — ')
      :'مقایسه با پوشیده: آمار برابر است.';
  }
  const NAMES871G={"1-weapon": "آتش‌پیشوا فیروزه‌دار", "1-armor": "آتش‌پیشوا پیمان‌افروز", "1-charm": "آتش‌پیشوا مرمر‌تبر", "2-weapon": "دود‌فروزان شقایق‌بال‌دار", "2-armor": "دود‌فروزان روح‌نشان", "2-charm": "دود‌فروزان سحابی‌بان", "3-weapon": "نخ‌شهر دیو‌بال‌دار", "3-armor": "نخ‌شهر نیزار‌دیده‌بان", "3-charm": "نخ‌شهر جوانه‌ملکه", "4-weapon": "زیتون‌زاد گل‌پرنده", "4-armor": "زیتون‌زاد اسب‌پیک", "4-charm": "زیتون‌زاد شکوفایی‌گزنده", "5-weapon": "آهن‌سپر گدازه‌گشا", "5-armor": "آهن‌سپر ماهی‌سرا", "5-charm": "آهن‌سپر دروازه‌سوزان", "6-weapon": "چنگال‌افروز کلاغ‌شاخ‌دار", "6-armor": "چنگال‌افروز کرم‌رزم", "6-charm": "چنگال‌افروز زیتون‌بر", "7-weapon": "یاس‌پاش میوه‌زاد", "7-armor": "یاس‌پاش کرکس‌دژ", "7-charm": "یاس‌پاش غول‌گرز", "8-weapon": "پر‌سفیر جوجه‌تیغی‌دوان", "8-armor": "پر‌سفیر انتقام‌رو", "8-charm": "پر‌سفیر دم‌خزنده", "9-weapon": "قنات‌دوان مهر‌تاب", "9-armor": "قنات‌دوان ققنوس‌تبر", "9-charm": "قنات‌دوان کرکس‌سردار", "10-weapon": "خاک‌گاه شیر‌چین", "10-armor": "خاک‌گاه برف‌چین", "10-charm": "خاک‌گاه زغال‌نیش‌دار"};
  const NAMES871E=["قلب‌گسترا", "ماهی‌پرور", "نرگس‌دیده‌بان", "آهن‌گسترا", "سنگ‌پرنده", "گلزار‌زاد", "غبار‌تبر", "ابسیدین‌دار", "ساحل‌پیشوا", "جغد‌گشا"];
  const NAMES871B=["ساعت‌برج", "جن‌بان", "سنجاب‌دژ", "زغال‌سپر", "درنا‌خور", "خرگوش‌پنجه‌دار", "پری‌چرنده", "آسمان‌دوان", "تباهی‌پیکار", "صدف‌گسترا"];
  function regionGear871(r,slot){
    const mat=REGION_LOOT[r-1],reg=REGIONS[r-1];
    const base={id:'rg'+r+'-'+slot,r,slot,
      icon:{weapon:'⚔️',armor:'🛡️',charm:'🔮'}[slot],
      slotFa:{weapon:'سلاح منطقه',armor:'زره منطقه',
        charm:'نشان منطقه'}[slot],
      matQty:slot==='charm'?4+r*2:6+r*3,
      bossDrop:slot==='charm'&&typeof livingMonsterDef==='function'?
        ((livingMonsterDef(r,5,9)||{}).drop||''):''};
    if(slot==='weapon')return{...base,name:NAMES871G[r+'-weapon'],
      stats:{atk:2+r*2,def:Math.floor(r/2),hp:r*4,mp:r*2,
        crit:r>=6?1:0}};
    if(slot==='armor')return{...base,name:NAMES871G[r+'-armor'],
      stats:{atk:Math.floor(r/3),def:2+r*2,hp:r*10,mp:r*2,
        dodge:r>=7?1:0}};
    return{...base,name:NAMES871G[r+'-charm'],
      stats:{atk:r,def:r,hp:r*6,mp:r*5,crit:r>=5?1:0,
        dodge:r>=8?1:0}};
  }
  function elixir871(r){
    const mat=REGION_LOOT[r-1];
    return{id:'re'+r,r,name:NAMES871E[r-1],icon:mat[1],
      matQty:2+r,hpPct:25+r*3,mpPct:20+r*3};
  }
  function banner871(r){
    const mat=REGION_LOOT[r-1];
    return{id:'rb'+r,r,name:NAMES871B[r-1],icon:mat[1],
      matQty:8+r*2,stats:{hp:r*3,mp:r*2,atk:Math.floor(r/2),
        def:Math.floor(r/3)}};
  }
  function namedSource871(name){
    if(typeof livingMonsterDef!=='function')
      return 'غنیمت نام‌دار هیولا';
    for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)
      for(let sl=0;sl<(zi===5?10:9);sl++){
        const d=livingMonsterDef(r,zi,sl);
        if(d&&d.drop===name)return 'از '+d.name+' — '+
          REGIONS[r-1].name+'، محدوده '+fa(zi)+
          (sl===9?'، باس منطقه':sl===8?'، مینی‌باس':'');
      }
    return 'غنیمت نام‌دار هیولا';
  }
  function sourceMatSource871(id){
    if(typeof SOURCE_MAT_BY_AREA828==='undefined')
      return 'جنگل سوخته';
    const areas=[];
    SOURCE_MAT_BY_AREA828.forEach((rows,zi)=>{
      if(rows.some(mats=>mats.includes(id)))areas.push(zi+1)});
    return 'جنگل سوخته'+(areas.length?'، محدوده '+
      areas.map(fa).join(' و '):'');
  }
  function equippedHtml871(){
    const p=typeof sourcePackState828==='function'?
      sourcePackState828():{owned:{},equipped:{},mats:{},recipes:{}};
    const c=typeof sourceCatalog828!=='undefined'?sourceCatalog828:null;
    const slots=typeof SOURCE_SLOTS828!=='undefined'?
      SOURCE_SLOTS828:Object.keys(SLOT_ICON871);
    let rows='',filled=0;
    for(const slot of slots){
      const id=p.equipped[slot],it=c&&c.itemById[id];
      if(id&&q871(p.owned[id])>0)filled++;
      rows+=IT+(SLOT_ICON871[slot]||'🎽')+' <b>'+esc871(slot)+
        '</b>: '+(id&&q871(p.owned[id])>0
          ?'✅ '+(it?'<b>'+esc871(it.name)+'</b> — '+
            esc871(it.class_name)+' — '+esc871(it.rarity)+
            '<br>'+stats871(it.stats)+
            '<br>منبع: دستور ساخت جنگل سوخته در کوره خاکستر'
            :'<b>'+esc871(id)+'</b><br>جزئیاتش با آمدن کاتالوگ منبع کامل می‌شود.')
          :'⬜ خالی — چیزی در این اسلات پوشیده نیست.')+'</div>';
    }
    const g=S.regionGear||{owned:{},equipped:{}};
    for(const slot of['weapon','armor','charm']){
      const id=g.equipped&&g.equipped[slot];
      const it=id?regionGear871(+id.slice(2,id.indexOf('-')),slot):null;
      if(it&&g.owned[id])filled++;
      rows+=IT+(it?it.icon:'🎽')+' <b>'+
        {weapon:'سلاح منطقه',armor:'زره منطقه',
          charm:'نشان منطقه'}[slot]+'</b>: '+
        (it&&g.owned[id]?'✅ <b>'+esc871(it.name)+'</b> — '+
          esc871(REGIONS[it.r-1].name)+'<br>'+stats871(it.stats)+
          '<br>منبع: کوره خاکستر، ماده همان منطقه'+
          (it.bossDrop?' + دراپ نام‌دار باس':'')
          :'⬜ خالی — چیزی در این اسلات پوشیده نیست.')+'</div>';
    }
    const w=typeof wearState==='function'?wearState():null;
    if(w)rows+=IT+'🔨 <b>دوام تجهیزات</b>: سلاح '+fa(w.weapon)+
      ' از ۱۰۰ — زره '+fa(w.armor)+' از ۱۰۰ — آب‌دادن خاکستر '+
      fa(w.temper)+' دور'+(w.weapon<50||w.armor<50
        ?'<br>⚠️ زیر ۵۰٪ قدرت کم می‌شود؛ پیش برام تعمیرش کن.':'')+
      '</div>';
    return{html:rows,filled,total:slots.length+3};
  }
  function sourceItemsHtml871(){
    const p=typeof sourcePackState828==='function'?
      sourcePackState828():{owned:{},equipped:{},mats:{},recipes:{}};
    const c=typeof sourceCatalog828!=='undefined'?sourceCatalog828:null;
    const ownedIds=Object.keys(p.owned).filter(id=>q871(p.owned[id])>0);
    if(!ownedIds.length)
      return{html:'',count:0,types:0};
    if(!c)return{html:IT+'🧺 <b>'+fa(ownedIds.length)+
      ' نوع آیتم منبع</b> داری؛ کاتالوگ منبع در حال آمدن است و '+
      'جزئیات هر آیتم همین‌جا کامل می‌شود.</div>',
      count:ownedIds.reduce((a,id)=>a+q871(p.owned[id]),0),
      types:ownedIds.length};
    const bySlot={};
    for(const id of ownedIds){
      const it=c.itemById[id];if(!it)continue;
      (bySlot[it.slot]=bySlot[it.slot]||[]).push(it);
    }
    let html='',count=0;
    for(const id of ownedIds)if(!c.itemById[id]){
      const qty=q871(p.owned[id]);count+=qty;
      html+=IT+'🧺 <b>'+esc871(id)+'</b> ×'+fa(qty)+
        '<br>آیتم منبع جنگل سوخته — کاتالوگش هنوز این شناسه را '+
        'نمی‌شناسد؛ تعدادش دقیق شمرده شد و چیزی از کیف حذف نشد.</div>';
    }
    const slots=typeof SOURCE_SLOTS828!=='undefined'?
      SOURCE_SLOTS828:Object.keys(bySlot);
    for(const slot of slots){
      const items=(bySlot[slot]||[]).sort((a,b)=>
        String(a.name).localeCompare(String(b.name),'fa'));
      if(!items.length)continue;
      const eqId=p.equipped[slot],eq=c.itemById[eqId];
      html+=IT+(SLOT_ICON871[slot]||'🎽')+' <b>'+esc871(slot)+
        '</b> — '+fa(items.length)+' نوع</div>';
      for(const it of items){
        const qty=q871(p.owned[it.id]);count+=qty;
        const isEq=eqId===it.id;
        const recipe=c.recipes.find(r=>r.result_item_id===it.id);
        const ing=recipe?recipe.ingredients.map(i=>
          esc871(SOURCE_MAT_NAMES828[i.material_id]||i.material_id)+
          ' '+fa(q871(p.mats[i.material_id]))+' از '+fa(i.quantity))
          .join('، '):'';
        html+=IT+(isEq?'✅ ':'')+'<b>'+esc871(it.name)+'</b> ×'+
          fa(qty)+'<br>'+esc871(slot)+' — '+esc871(it.class_name)+
          ' — '+esc871(it.rarity)+'<br>'+stats871(it.stats)+
          '<br>'+(isEq?'همین حالا پوشیده است.'
            :compare871(it.stats,eq&&eq.stats))+
          '<br>منبع: دستور ساخت جنگل سوخته در کوره خاکستر'+
          (ing?'<br>مواد دستور: '+ing:'')+
          '<div class="row"><button class="btn'+(isEq?'':' gold')+
          '" onclick="equipSourceItem828(\''+it.id+'\')">'+
          (isEq?'پوشیده است':'پوشیدن')+'</button></div></div>';
      }
    }
    return{html,count,types:ownedIds.length};
  }
  function regionGearHtml871(){
    const g=S.regionGear||{owned:{},equipped:{}};
    let html='',count=0;
    for(const slot of['weapon','armor','charm']){
      const eqId=g.equipped&&g.equipped[slot];
      const eq=eqId?regionGear871(+eqId.slice(2,eqId.indexOf('-')),slot)
        :null;
      for(let r=1;r<=10;r++){
        const it=regionGear871(r,slot);
        if(!g.owned||!g.owned[it.id])continue;
        count++;
        const isEq=eqId===it.id,mat=REGION_LOOT[r-1];
        html+=IT+(isEq?'✅ ':'')+it.icon+' <b>'+esc871(it.name)+
          '</b> ×۱<br>'+esc871(it.slotFa)+' — '+
          esc871(REGIONS[r-1].name)+'<br>'+stats871(it.stats)+
          '<br>'+(isEq?'همین حالا پوشیده است.'
            :compare871(it.stats,eq&&eq.stats))+
          '<br>منبع: کوره خاکستر — '+mat[1]+' '+esc871(mat[0])+
          ' ×'+fa(it.matQty)+
          (it.bossDrop?' + 🎁 '+esc871(it.bossDrop)+
            ' (دراپ نام‌دار باس منطقه)':'')+
          '<div class="row"><button class="btn gold" '+
          'onclick="equipRegionGear868(\''+it.id+'\')">'+
          (isEq?'درآوردن':'پوشیدن')+'</button></div></div>';
      }
    }
    return{html,count};
  }
  function materialsHtml871(){
    let html='',types=0,totalQty=0,totalValue=0;
    REGION_LOOT.forEach((m,i)=>{
      const qty=q871(S.loot&&S.loot['r'+(i+1)]);
      if(!qty)return;types++;totalQty+=qty;totalValue+=qty*m[2];
      html+=IT+m[1]+' <b>'+esc871(m[0])+'</b> ×'+fa(qty)+
        '<br>ماده '+esc871(REGIONS[i].name)+
        ' — هرکدام 🪙 '+fa(m[2])+' نزد رن — مجموع 🪙 '+
        fa(qty*m[2])+'<br>منبع: دراپ هیولاهای '+
        esc871(REGIONS[i].name)+
        '<br>کاربرد: تجهیزات و اکسیر و پرچم همان منطقه، '+
        'خوراک هم‌روح، فروش به رن</div>';
    });
    const p=typeof sourcePackState828==='function'?
      sourcePackState828():{mats:{}};
    const c=typeof sourceCatalog828!=='undefined'?sourceCatalog828:null;
    for(const[id,qty0]of Object.entries(p.mats||{})){
      const qty=q871(qty0);if(!qty)continue;
      types++;totalQty+=qty;
      let uses=0;
      if(c)for(const r of c.recipes)
        if(r.ingredients.some(i=>i.material_id===id))uses++;
      html+=IT+'🧺 <b>'+
        esc871((typeof SOURCE_MAT_NAMES828!=='undefined'&&
          SOURCE_MAT_NAMES828[id])||id)+'</b> ×'+fa(qty)+
        '<br>ماده جنگل سوخته — منبع: '+esc871(sourceMatSource871(id))+
        '<br>کاربرد: '+(c?fa(uses)+' دستور ساخت منبع'
          :'دستورهای ساخت منبع جنگل سوخته')+'</div>';
    }
    if(q871(S.skin)){types++;totalQty+=q871(S.skin);
      html+=IT+'🦴 <b>ماه‌سرا</b> ×'+fa(q871(S.skin))+
        '<br>منبع: فواره کریستال و دراپ‌ها'+
        '<br>کاربرد: ساخت و افسون در کوره، آب‌دادن خاکستر، '+
        'فروش به رن (هرکدام 🪙 ۳۵)</div>';}
    if(q871(S.loot&&S.loot.shard)){types++;
      totalQty+=q871(S.loot.shard);
      html+=IT+'💎 <b>تکه روح</b> ×'+fa(q871(S.loot.shard))+
        '<br>منبع: مینی‌باس و باس‌ها — به روح قهرمان بسته است و '+
        'فروختنی و معامله‌کردنی نیست'+
        '<br>کاربرد: سلاح روح‌دار در برج تغییر شغل</div>';}
    const buildMats=[['wood','🪵','چوب ساخت'],['stone','🪨','سنگ ساخت'],
      ['iron','⛏️','آهن ساخت']];
    for(const[key,icon,name]of buildMats){
      const qty=q871(S.mats&&S.mats[key]);if(!qty)continue;
      types++;totalQty+=qty;
      html+=IT+icon+' <b>'+name+'</b> ×'+fa(qty)+
        '<br>مصالح ساخت خانه بیرون شهر — منبع: جمع‌آوری و '+
        'ساخت‌وساز بیرون شهر<br>کاربرد: هر ۵ مرحله ساخت خانه '+
        'پیش دارا و مهرا در کارگاه</div>';
    }
    const named=Object.entries((S.loot&&S.loot.named)||{})
      .filter(([,qty])=>q871(qty)>0);
    window.__namedKeys=named.map(([n])=>n);
    named.forEach(([name,qty0],ki)=>{
      const qty=q871(qty0),value=typeof namedLootValue==='function'?
        namedLootValue(name):16;
      types++;totalQty+=qty;totalValue+=qty*value;
      html+=IT+'🎁 <b>'+esc871(name)+'</b> ×'+fa(qty)+
        '<br>غنیمت نام‌دار — هرکدام 🪙 '+fa(value)+
        ' نزد رن — مجموع 🪙 '+fa(qty*value)+
        '<br>منبع: '+esc871(namedSource871(name))+
        '<br>کاربرد: نشان منطقه، آب‌دادن، خوراک هم‌روح، '+
        'تالار غنیمت خانه خاکستر، بازار و فروش به رن'+
        '<div class="row"><button class="btn" '+
        'onclick="sellNamedOne('+ki+')">فروش یکی به رن</button>'+
        '</div></div>';
    });
    return{html,types,totalQty,totalValue,
      namedTotal:named.reduce((a,[n,q])=>a+q871(q)*
        (typeof namedLootValue==='function'?namedLootValue(n):16),0)};
  }
  function consumablesHtml871(){
    let html='',types=0,totalQty=0;
    if(q871(S.pot)){types++;totalQty+=q871(S.pot);
      html+=IT+'🧪 <b>غبار‌ملکه</b> ×'+fa(q871(S.pot))+
        '<br>مصرفی — جان را برمی‌گرداند؛ در نبرد هم از دکمه معجون '+
        'روی صفحه خورده می‌شود.'+
        '<br>منبع: دراپ هیولا و خرید از درمانگاه نارا'+
        '<div class="row"><button class="btn gold" '+
        'onclick="drink()">🧪 خوردن معجون</button></div></div>';}
    const skyScrolls=(S.sky1233&&Math.floor(S.sky1233.scrolls))||0;
    if(skyScrolls>0){types++;totalQty+=skyScrolls;
      html+=IT+'📜 <b>هاگ‌درنده</b> ×'+fa(skyScrolls)+
        '<br>مصرفی — هنگام پیداشدن جزیرهٔ آسمانی، از هرجا به جزیره صعود می‌کنی؛ هر بار استفاده دقیقاً یکی مصرف می‌شود. بیرون از زمان پیداشدن مصرف نمی‌شود.'+
        '<br>منبع: هم‌نوا شدن با حلقه‌های سنگی و گرفتن از حلقهٔ بیدار در هر پیداشدن'+
        '<div class="row"><button class="btn gold" '+
        'onclick="useSkyScroll1237()">📜 استفاده از طومار</button></div></div>';}
    const e=S.regionElixirs||{};
    for(let r=1;r<=10;r++){
      const qty=q871(e['re'+r]);if(!qty)continue;
      const it=elixir871(r),mat=REGION_LOOT[r-1];
      types++;totalQty+=qty;
      html+=IT+it.icon+' <b>'+esc871(it.name)+'</b> ×'+fa(qty)+
        '<br>اکسیر '+esc871(REGIONS[r-1].name)+' — جان +'+
        fa(it.hpPct)+'٪ و مانا +'+fa(it.mpPct)+'٪ بیشینه'+
        '<br>منبع: کوره خاکستر — '+mat[1]+' '+esc871(mat[0])+
        ' ×'+fa(it.matQty)+
        '<div class="row"><button class="btn gold" '+
        'onclick="drinkRegionElixir870('+r+')">نوشیدن اکسیر'+
        '</button></div></div>';
    }
    const b=S.regionBanners||{owned:{},raised:{}};
    for(let r=1;r<=10;r++){
      if(!b.owned||!b.owned['rb'+r])continue;
      const it=banner871(r),mat=REGION_LOOT[r-1],
        raised=!!(b.raised&&b.raised[it.id]);
      types++;totalQty++;
      html+=IT+'🚩 <b>'+esc871(it.name)+'</b> '+it.icon+' ×۱'+
        '<br>'+(raised?'✅ برافراشته است.':'در کیف است و پایین است.')+
        ' '+stats871(it.stats)+
        '<br>منبع: کوره خاکستر — '+mat[1]+' '+esc871(mat[0])+
        ' ×'+fa(it.matQty)+
        '<div class="row"><button class="btn gold" '+
        'onclick="raiseRegionBanner871('+r+')">'+
        (raised?'پایین آوردن پرچم':'برافراشتن پرچم')+
        '</button></div></div>';
    }
    const special=[
      ['👻','روح جمع‌شده',S.souls,'سلاح روح‌دار هر ۵۰۰ روح در برج تغییر شغل ارتقا می‌گیرد'],
      ['🪨','سنگ مهارت باس',S.skillStones,'از باس‌ها می‌افتد؛ در برج تغییر شغل مهارت باسی می‌سازد'],
      ['✨','مهارت باسی',S.bossSkills,'دو مهارت باسی در برج تغییر شغل ترکیب می‌شوند'],
      ['🌟','مهارت ترکیب‌شده',S.fusedSkills,'از ترکیب مهارت‌های باسی ساخته شده است']];
    for(const[icon,name,qty0,use]of special){
      const qty=q871(qty0);if(!qty)continue;
      types++;totalQty+=qty;
      html+=IT+icon+' <b>'+name+'</b> ×'+fa(qty)+
        '<br>'+use+'</div>';
    }
    if(S.cursed){types++;totalQty++;
      html+=IT+'☠️ <b>تجهیزات نفرین‌شده</b> ×۱ — '+
        fa(q871(S.cursed.left))+' نبرد مانده، حمله +'+
        fa(q871(S.cursed.bonus))+
        '<br>منبع: باس‌ها — شکستنش ۱۰٪ یک آمار را برای همیشه '+
        'می‌سوزاند و تعمیر نمی‌شود.</div>';}
    if(S.heritage){types++;totalQty++;
      html+=IT+'👑 <b>میراث پنهان</b> ×۱ — حمله +۲۵ برای همیشه'+
        '<br>منبع: باس اصلی منطقه با شانس بسیار کم</div>';}
    return{html,types,totalQty};
  }
  function recipesHtml871(){
    const p=typeof sourcePackState828==='function'?
      sourcePackState828():{owned:{},equipped:{},mats:{},recipes:{}};
    const c=typeof sourceCatalog828!=='undefined'?sourceCatalog828:null;
    let html='',known=0,ready=0,locked=0;
    if(c){
      const rows=c.recipes.map(r=>({r,it:c.itemById[r.result_item_id]}))
        .filter(x=>x.it);
      for(const{r,it}of rows){
        const isKnown=typeof sourceRecipeKnown828==='function'?
          sourceRecipeKnown828(r):!!p.recipes[r.id];
        if(!isKnown){locked++;continue}
        known++;
        const isReady=typeof sourceRecipeReady828==='function'&&
          sourceRecipeReady828(r);
        if(isReady)ready++;
        const ing=r.ingredients.map(i=>
          esc871(SOURCE_MAT_NAMES828[i.material_id]||i.material_id)+
          ' '+fa(q871(p.mats[i.material_id]))+' از '+fa(i.quantity))
          .join('، ');
        html+=IT+(isReady?'✅ ':'')+'<b>دستور '+esc871(it.name)+
          '</b><br>'+esc871(it.slot)+' — '+esc871(it.class_name)+
          ' — '+esc871(it.rarity)+'<br>'+stats871(it.stats)+
          '<br>مواد: '+ing+'<br>'+
          (q871(p.owned[it.id])?'داری: '+fa(q871(p.owned[it.id]))+' — ':'')+
          (isReady?'مواد کامل است؛ در کوره خاکستر ساخته می‌شود.'
            :'مواد کامل نیست.')+
          '<br>منبع دستور: '+
          esc871(r.drop_source_label_fa||'جنگل سوخته')+'</div>';
      }
      html=IT+'📜 <b>دستورهای منبع جنگل سوخته</b>: باز '+
        fa(known)+' — آماده ساخت '+fa(ready)+' — 🔒 قفل '+
        fa(locked)+' از '+fa(rows.length)+
        '<br>دستور قفل از منبع خودش باز می‌شود؛ ساخت همه در '+
        'کوره خاکستر فیزیکی است.</div>'+html;
    }else{
      html+=IT+'📜 <b>دستورهای منبع جنگل سوخته</b>: کاتالوگ در '+
        'حال آمدن است؛ باز و قفل و آماده ساخت همین‌جا کامل '+
        'می‌شود.</div>';
    }
    let regionRows='';
    for(let r=1;r<=10;r++){
      const mat=REGION_LOOT[r-1],have=q871(S.loot&&S.loot['r'+r]);
      const gear=['weapon','armor','charm'].map(slot=>{
        const it=regionGear871(r,slot);
        const owned=!!(S.regionGear&&S.regionGear.owned&&
          S.regionGear.owned[it.id]);
        return it.icon+' '+esc871(it.name)+' ('+fa(Math.min(have,
          it.matQty))+' از '+fa(it.matQty)+' '+esc871(mat[0])+
          (it.bossDrop?' + دراپ باس':'')+')'+(owned?' ✅':'');
      }).join('<br>');
      const el=elixir871(r),bn=banner871(r);
      regionRows+=IT+mat[1]+' <b>دستورهای '+esc871(REGIONS[r-1].name)+
        '</b> — داری '+fa(have)+' '+esc871(mat[0])+'<br>'+gear+
        '<br>🧪 '+esc871(el.name)+' ('+fa(Math.min(have,el.matQty))+
        ' از '+fa(el.matQty)+' '+esc871(mat[0])+')'+
        '<br>🚩 '+esc871(bn.name)+' ('+fa(Math.min(have,bn.matQty))+
        ' از '+fa(bn.matQty)+' '+esc871(mat[0])+')'+
        '<br>ساخت همه در کوره خاکستر فیزیکی است.</div>';
    }
    return{html:html+regionRows,known,ready,locked};
  }
  function bagHtml871(){
    const eq=equippedHtml871(),src=sourceItemsHtml871(),
      gear=regionGearHtml871(),mat=materialsHtml871(),
      cons=consumablesHtml871(),rec=recipesHtml871();
    const hero=typeof heroStats==='function'?heroStats():null;
    const d=hero&&hero.derived||{};
    let h='<h2>🎒 کیف</h2><div class="sub">🪙 سکه: '+fa(q871(S.coins))+
      ' — 🔥 پیوند خاکستر: '+fa(q871(S.ashBond))+
      ' — سطح '+fa(q871(S.lv))+' از ۱۰۰'+
      '<br>❤️ جان '+fa(Math.round(S.hp))+' از '+fa(d.maxHp||0)+
      ' — 🔷 مانا '+fa(Math.round(S.mp))+' از '+fa(d.maxMp||0)+
      ' — ⚔️ حمله '+fa(d.physAtk||0)+' — 🔮 حمله جادویی '+
      fa(d.magAtk||0)+' — 🛡️ دفاع '+fa(d.physDef||0)+
      ' — 💥 ضربه بحرانی '+fa(d.crit||0)+'٪ — 🌀 جاخالی '+
      fa(d.dodge||0)+'٪</div>';
    h+=cat871('🎽','اسلات‌ها و پوشیده‌شده',
      fa(eq.filled)+' از '+fa(eq.total)+' اسلات پر',eq.html,true);
    h+=cat871('⚔️','سلاح و تجهیزات منبع جنگل سوخته',
      fa(src.types)+' نوع، '+fa(src.count)+' عدد',src.html,true);
    h+=cat871('🧰','تجهیزات منطقه‌ها',
      fa(gear.count)+' آیتم',gear.html,true);
    h+=cat871('🧪','معجون و مصرفی و ویژه',
      fa(cons.types)+' نوع، '+fa(cons.totalQty)+' عدد',cons.html,true);
    h+=cat871('🧺','مواد و غنیمت',
      fa(mat.types)+' نوع، '+fa(mat.totalQty)+' عدد، ارزش فروش 🪙 '+
      fa(mat.totalValue),mat.html,true);
    h+=cat871('📜','دستورهای ساخت',
      'باز '+fa(rec.known)+' — آماده '+fa(rec.ready)+
      ' — قفل '+fa(rec.locked),rec.html,false);
    h+='<div class="row">'+
      (mat.totalValue>0?'<button class="btn" onclick="sellLoot()">'+
        '💰 فروش همه مواد منطقه</button>':'')+
      (mat.namedTotal>0?'<button class="btn" '+
        'onclick="sellNamedLoot()">🎁 فروش همه غنیمت نام‌دار</button>'
        :'')+'</div>';
    return h+closeBtn;
  }
  showBag=function(){
    openPanel(bagHtml871(),'bag');
    if(typeof sourceCatalog828!=='undefined'&&!sourceCatalog828&&
       typeof loadSourceCatalog828==='function')
      loadSourceCatalog828().then(()=>{
        if(typeof panelKind486!=='undefined'&&panelKind486==='bag')
          openPanel(bagHtml871(),'bag');
      }).catch(()=>{});
  };
  /* Live fault: dialogue opened by itself right after entering.
     The entrance click must never carry into a keeper/guest talk:
     clear the walk target and ignore interact briefly after entry. */
  let enteredAt871=0,wasIn871=false;
  const prevInteract871=interact;
  interact=function(){
    if(typeof scene!=='undefined'&&scene==='in'&&
       Date.now()-enteredAt871<900)return;
    return prevInteract871();
  };
  setInterval(()=>{
    const isIn=typeof scene!=='undefined'&&scene==='in';
    if(isIn&&!wasIn871){
      enteredAt871=Date.now();
      if(typeof moveTarget!=='undefined')moveTarget=null;
      if(typeof near!=='undefined')near=null;
    }
    wasIn871=isIn;
  },600); /* v1238 interior-entry poll batched */
  window.__bagDetail871={categories:['equipped-slots','source-items',
    'region-gear','consumables','materials','recipes'],
    allSlots:true,equippedComparison:true,statComparison:true,
    quantityAndSource:true,elixirsVisible:true,
    autoDialogueGuard:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
