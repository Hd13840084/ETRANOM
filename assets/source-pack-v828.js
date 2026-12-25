/* v821-v828 source pack: difficulty drops, four missing region recipes are
   in difficulty-craft, and the Region 1 source pack (260 items, 260
   recipes, 42 materials) is connected to live drops, forge and bag.
   Catalog JSON is lazy-loaded only when the forge/bag needs it, so entry
   and map FPS do not pay for it. No extra HUD button. */
const SOURCE_MAT_NAMES828={"burnt_wolf_pelt": "انتقام‌تابان", "ash_crow_feather": "برج‌درخشان", "deadroot_fiber": "مهتاب‌بان", "emberwound_stinger": "سحرگاه‌سرا", "ashen_stalker_essence": "بلبل‌زاد", "ashroot_core": "رود‌نورد", "warden_bark_plate": "تباهی‌ماجراجو", "thorn_hide": "آبشار‌ملکه", "barbed_quill": "عقاب‌دیده‌بان", "briar_sap": "زمرد‌ریز", "thorn_mandible": "شاهین‌تاب", "bramble_heart": "فیروزه‌ملکه", "thorn_matriarch_blood": "سیب‌کاهن", "barbed_crown": "رستگاری‌گرز", "ashstone_shard": "عسل‌خزنده", "cinder_beetle_shell": "مرغزار‌گرز", "grey_rockhide": "پر‌نشان", "coal_moth_dust": "سیاهگوش‌تاب", "slagfang_tooth": "روح‌شکن", "cinder_colossus_core": "تاک‌برج", "basalt_plate": "وال‌تابان", "vardash_scale": "ویرانی‌سپر", "river_reed_fiber": "تاک‌فرمانروا", "mudfin_tooth": "ماه‌سوزان", "silver_gill": "کفتار‌پاش", "current_pearl": "کفتار‌کاهن", "river_hydra_scale": "موج‌بر", "deepwater_essence": "یاس‌پیک", "plainstalker_hide": "دندان‌افروز", "sunhawk_feather": "لاجورد‌دوان", "drygrass_fiber": "شیر‌فرمانروا", "dusthorn": "لاک‌پشت‌خزنده", "yellowfang_claw": "خرس‌شمشیر", "plains_alpha_bone": "خرس‌تاب", "savanna_heart": "سیاهگوش‌گزنده", "rune_dust": "عنکبوت‌گسترا", "rootstone_fragment": "بلور‌پاش", "ancient_thread": "ابر‌بال‌دار", "sealed_wax": "آهو‌چین", "memory_shard": "پروانه‌شکن", "rootbound_relic": "اژدر‌چین", "old_guardian_seal": "گرداب‌پیکار"};
/* area -> normal slots 0..7, miniboss slot 8, boss slot 9 (area 5).
   Every one of the 42 source materials is obtainable in Region 1. */
const SOURCE_MAT_BY_AREA828=[
[['burnt_wolf_pelt'],['ash_crow_feather'],['deadroot_fiber'],['emberwound_stinger'],['ashen_stalker_essence'],['burnt_wolf_pelt'],['ash_crow_feather'],['deadroot_fiber'],['ashroot_core','warden_bark_plate']],
[['thorn_hide'],['barbed_quill'],['briar_sap'],['thorn_mandible'],['bramble_heart'],['thorn_hide'],['barbed_quill'],['briar_sap'],['thorn_matriarch_blood','barbed_crown']],
[['ashstone_shard'],['cinder_beetle_shell'],['grey_rockhide'],['coal_moth_dust'],['slagfang_tooth'],['ashstone_shard'],['cinder_beetle_shell'],['grey_rockhide'],['cinder_colossus_core','basalt_plate']],
[['vardash_scale'],['river_reed_fiber'],['mudfin_tooth'],['silver_gill'],['current_pearl'],['vardash_scale'],['river_reed_fiber'],['mudfin_tooth'],['river_hydra_scale','deepwater_essence']],
[['plainstalker_hide','dusthorn'],['sunhawk_feather','yellowfang_claw'],['drygrass_fiber'],['rune_dust'],['rootstone_fragment'],['ancient_thread'],['sealed_wax'],['memory_shard'],['plains_alpha_bone','savanna_heart'],['rootbound_relic','old_guardian_seal','memory_shard']]];
const SOURCE_SLOTS828=['سلاح اصلی','سلاح دوم','زره','کلاه','چکمه','دستکش','ساق‌پوش','بازوبند','حلقه ۱','حلقه ۲','گردنبند','شنل','نشان'];
function sourcePackState828(){if(!S.sourcePack||typeof S.sourcePack!=='object'||Array.isArray(S.sourcePack))S.sourcePack={mats:{},owned:{},equipped:{},recipes:{},derived:null};
 const p=S.sourcePack;for(const k of['mats','owned','equipped','recipes'])if(!p[k]||typeof p[k]!=='object'||Array.isArray(p[k]))p[k]={};
 /* v832 owned items imply their recipe was learned before locks existed */
 for(const id of Object.keys(p.owned))if(p.owned[id]>0)p.recipes['recipe'+id.slice('item_recipe'.length)]=1;
 return p}
function diffDropMult828(){return S.difficulty==='hell'?2.25:S.difficulty==='hard'?1.5:1}
function sourcePackRoll828(mob,rank){const out=[];if(!mob||mob.region!==1||!mob.zi)return out;
 const p=sourcePackState828(),area=SOURCE_MAT_BY_AREA828[mob.zi-1]||[];
 const defs=[mob.def,...(mob.packMateDefs||[])];
 defs.forEach((d,idx)=>{const slot=d&&Number.isInteger(d.slot)?d.slot:(mob.mi===5?9:mob.mi===4?8:(mob.mi||0)); /* v1249 extra species dropped area-slot-0 material because battle mi is 0 for slots 4-7; body slot is identity */
  const mats=area[Math.min(slot,area.length-1)]||[];
  for(const id of mats){const base=rank==='boss'||rank==='miniboss'?.3:.3;
   const chance=Math.min(1,base*diffDropMult828());
   if(Math.random()<chance&&(p.mats[id]||0)<999999){p.mats[id]=Math.min(999999,(p.mats[id]||0)+1);
    out.push('🧺 '+(SOURCE_MAT_NAMES828[id]||id)+': +۱ — ماده جنگل سوخته')}}});
 return out}
let sourceCatalog828=null,sourceCatalogPromise828=null,sourcePage828=0,sourceShowAll828=false;
function loadSourceCatalog828(){if(sourceCatalog828)return Promise.resolve(sourceCatalog828);
 if(sourceCatalogPromise828)return sourceCatalogPromise828;
 const base='content/packs/region_one_master_v2/';
 sourceCatalogPromise828=Promise.all(['items/items.json','recipes/recipes.json','materials/materials.json']
  .map(f=>fetch(base+f).then(r=>{if(!r.ok)throw new Error(f);return r.json()})))
  .then(([items,recipes,materials])=>{const itemById={};for(const it of items)itemById[it.id]=it;
   sourceCatalog828={items,recipes,materials,itemById};refreshHeroStats();hud();return sourceCatalog828})
  .catch(e=>{sourceCatalogPromise828=null;throw e});
 return sourceCatalogPromise828}
function sourceEquippedItems828(){if(!sourceCatalog828)return[];const p=sourcePackState828(),out=[];
 for(const slot of SOURCE_SLOTS828){const it=sourceCatalog828.itemById[p.equipped[slot]];
  if(it&&it.slot===slot&&(p.owned[it.id]||0)>0)out.push(it)}return out}
function sourceDerivedSnapshot828(){const p=sourcePackState828(),o=p.derived&&typeof p.derived==='object'&&!Array.isArray(p.derived)?p.derived:{};
 const cap=(v,m)=>isFinite(v)?Math.max(0,Math.min(m,+v)):0;
 return{maxHp:cap(o.maxHp,100000),maxMp:cap(o.maxMp,100000),physAtk:cap(o.physAtk,100000),magAtk:cap(o.magAtk,100000),physDef:cap(o.physDef,100000),magDef:cap(o.magDef,100000),crit:cap(o.crit,35),dodge:cap(o.dodge,30),accuracy:cap(o.accuracy,97),speed:cap(o.speed,10000),power:cap(o.power,1000000)}}
function unlockSourceRecipe828(id){if(!/^recipe_\d+_\d+_\d+$/.test(id||''))return false;
 const p=sourcePackState828();if(p.recipes[id])return false;p.recipes[id]=1;return true}
function sourceRecipeKnown828(r){const p=sourcePackState828();return !!(p.recipes[r.id]||p.owned[r.result_item_id]>0)}
function sourcePackDerived828(){if(!sourceCatalog828)return sourceDerivedSnapshot828(); /* v831 equipped stats survive reload before catalog loads */
 const d={maxHp:0,maxMp:0,physAtk:0,magAtk:0,physDef:0,magDef:0,crit:0,dodge:0,accuracy:0,speed:0,power:0};
 for(const it of sourceEquippedItems828()){const s=it.stats||{};
  d.maxHp+=s.hp||0;d.maxMp+=s.mp||0;d.physAtk+=s.power||0;
  d.magAtk+=Math.round((s.intellect||0)*.8+(s.faith||0)*.5);
  d.physDef+=Math.round((s.endurance||0)*.6+(s.vitality||0)*.4);
  d.magDef+=Math.round((s.faith||0)*.4+(s.endurance||0)*.3);
  d.crit+=Math.round(((s.perception||0)*.08+(s.luck||0)*.12)*10)/10;
  d.dodge+=Math.round((s.speed||0)*.12*10)/10;
  d.accuracy+=Math.round((s.perception||0)*.1*10)/10;
  d.speed+=s.speed||0;d.power+=Object.values(s).reduce((a,v)=>a+(+v||0),0)}
 const p=sourcePackState828();if(JSON.stringify(p.derived)!==JSON.stringify(d))p.derived=d;return d}
function sourceStatsText828(it){const s=it.stats||{},names={power:'قدرت',vitality:'بنیه',hp:'جان',mp:'مانا',endurance:'استقامت',intellect:'هوش',faith:'اراده',luck:'شانس',perception:'دقت',speed:'سرعت'};
 return Object.entries(s).filter(([,v])=>v).map(([k,v])=>(names[k]||k)+' +'+fa(v)).join('، ')}
function sourceRecipeReady828(r){const p=sourcePackState828();
 return r.ingredients.every(i=>(p.mats[i.material_id]||0)>=i.quantity)}
function showSourcePack828(page){sourcePage828=Math.max(0,page||0);
 openPanel('<h2>🧺 پک جنگل سوخته — ۲۶۰ آیتم و ۲۶۰ دستور</h2><div class="sub">در حال آوردن کاتالوگ منبع…</div>'+closeBtn);
 loadSourceCatalog828().then(()=>renderSourcePack828())
 .catch(()=>openPanel('<h2>🧺 پک جنگل سوخته</h2><div class="sub">کاتالوگ منبع نیامد؛ اتصال را چک کن و دوباره از کوره بازش کن.</div>'+closeBtn))}
function renderSourcePack828(){const c=sourceCatalog828;if(!c)return showSourcePack828(sourcePage828);
 const p=sourcePackState828(),heroClass=CLASS_STATS[S.cls]?CLASS_STATS[S.cls].name:'';
 let list=c.recipes.map(r=>({r,it:c.itemById[r.result_item_id]})).filter(x=>x.it);
 if(!sourceShowAll828)list=list.filter(x=>x.it.class_name===heroClass);
 list.sort((a,b)=>(sourceRecipeReady828(b.r)-sourceRecipeReady828(a.r))||((p.owned[b.it.id]||0)-(p.owned[a.it.id]||0))||a.it.slot.localeCompare(b.it.slot,'fa'));
 const per=20,pages=Math.max(1,Math.ceil(list.length/per));
 sourcePage828=Math.min(sourcePage828,pages-1);
 const rows=list.slice(sourcePage828*per,sourcePage828*per+per).map(({r,it})=>{
  const owned=p.owned[it.id]||0,eq=p.equipped[it.slot]===it.id,known=sourceRecipeKnown828(r),ready=known&&sourceRecipeReady828(r);
  const ing=r.ingredients.map(i=>fa(p.mats[i.material_id]||0)+' از '+fa(i.quantity)+' '+(SOURCE_MAT_NAMES828[i.material_id]||i.material_id)).join('، ');
  return IT+(eq?'✅ ':'')+'<b>'+escHtml(it.name)+'</b><br>'+escHtml(it.slot)+' — '+escHtml(it.class_name)+' — '+escHtml(it.rarity)+
   '<br>'+sourceStatsText828(it)+(known?'<br>مواد: '+ing:'<br>🔒 دستور قفل است — '+(r.drop_source_label_fa||'از منبع خودش می‌افتد'))+(owned?'<br>داری: '+fa(owned):'')+
   '<div class="row">'+(known?'<button class="btn'+(ready?' gold':'')+'" onclick="craftSourceItem828(\''+r.id+'\')">🔥 ساختن</button>':'<button class="btn" onclick="toast(\'🔒 این دستور هنوز باز نشده است.\')">🔒 قفل</button>')+
   (owned?'<button class="btn" onclick="equipSourceItem828(\''+it.id+'\')">'+(eq?'درآوردن':'پوشیدن')+'</button>':'')+'</div></div>'}).join('');
 const matCount=Object.values(p.mats).reduce((a,v)=>a+v,0),ownedCount=Object.keys(p.owned).length,knownCount=c.recipes.filter(r=>sourceRecipeKnown828(r)).length; /* v841 honest known/locked counts */
 openPanel('<h2>🧺 پک جنگل سوخته — ۲۶۰ آیتم و ۲۶۰ دستور</h2><div class="sub">'+
  (sourceShowAll828?'همه کلاس‌ها':'فقط کلاس تو: '+escHtml(heroClass))+' — دستور باز: '+fa(knownCount)+' — 🔒 قفل: '+fa(c.recipes.length-knownCount)+' — ماده منبع: '+fa(matCount)+' — آیتم ساخته‌شده: '+fa(ownedCount)+' از ۲۶۰ — صفحه '+fa(sourcePage828+1)+' از '+fa(pages)+'</div>'+
  '<div class="row"><button class="btn" onclick="sourceShowAll828=!sourceShowAll828;renderSourcePack828()">'+(sourceShowAll828?'فقط کلاس من':'همه کلاس‌ها')+'</button>'+
  '<button class="btn" onclick="showCraft()">🔥 برگشت به کوره</button></div>'+rows+
  '<div class="row">'+(sourcePage828>0?'<button class="btn" onclick="renderSourcePack828Page828('+(sourcePage828-1)+')">قبلی</button>':'')+
  (sourcePage828<pages-1?'<button class="btn gold" onclick="renderSourcePack828Page828('+(sourcePage828+1)+')">بعدی</button>':'')+'</div>'+closeBtn)}
function renderSourcePack828Page828(page){sourcePage828=Math.max(0,page||0);renderSourcePack828()}
function craftSourceItem828(recipeId){const c=sourceCatalog828;if(!c)return showSourcePack828(0);
 const r=c.recipes.find(x=>x.id===recipeId),it=r&&c.itemById[r.result_item_id];
 if(!r||!it)return toast('این دستور منبع وجود ندارد.');
 if(!sourceRecipeKnown828(r))return toast('🔒 این دستور قفل است؛ اول از منبع خودش بازش کن.');
 const p=sourcePackState828();
 if(!sourceRecipeReady828(r))return toast('مواد این دستور کامل نیست؛ ماده هدر نمی‌رود.');
 for(const i of r.ingredients){p.mats[i.material_id]-=i.quantity;if(p.mats[i.material_id]<=0)delete p.mats[i.material_id]}
 p.owned[it.id]=Math.min(999,(p.owned[it.id]||0)+1);
 if(!p.equipped[it.slot])p.equipped[it.slot]=it.id;
 refreshHeroStats();hud();save();beep(990);
 toast('🧺 '+it.name+' ساخته شد'+(p.equipped[it.slot]===it.id?' و پوشیده شد':''));
 renderSourcePack828()}
function equipSourceItem828(itemId){const c=sourceCatalog828;if(!c)return showSourcePack828(0);
 const it=c.itemById[itemId],p=sourcePackState828();
 if(!it||!(p.owned[it.id]>0))return toast('این آیتم را نداری؛ اول در کوره بسازش.');
 const wasEq=p.equipped[it.slot]===it.id;if(wasEq)delete p.equipped[it.slot];else p.equipped[it.slot]=it.id;refreshHeroStats();hud();save();
 toast(wasEq?'✅ '+it.name+' درآورده شد.':'✅ '+it.name+' پوشیده شد.');
 if(typeof panelKind486!=='undefined'&&panelKind486==='bag'&&typeof showBag==='function')showBag();else renderSourcePack828()} /* v1248 equip from bag stays in bag, toggle works */
function sourceBagHtml828(){const p=sourcePackState828();
 const mats=Object.entries(p.mats).filter(([,q])=>q>0);
 const owned=Object.keys(p.owned).filter(id=>p.owned[id]>0).length;
 if(!mats.length&&!owned)return '';
 return '<br>🧺 مواد جنگل سوخته: '+mats.map(([id,q])=>escHtml(SOURCE_MAT_NAMES828[id]||id)+' '+fa(q)).join('، ')+
  '<br>🎽 آیتم منبع ساخته‌شده: '+fa(owned)+' از ۲۶۰'}
window.__sourcePack828={items:260,recipes:260,materials:42,lazyCatalog:true,extraButton:false,recipeLocks:true,equippedSnapshot:true};
/* v831 verify equipped snapshot against the real catalog shortly after entry */
setTimeout(()=>{try{const p=sourcePackState828();if(Object.keys(p.equipped).length)loadSourceCatalog828().then(()=>{refreshHeroStats();hud()}).catch(()=>{})}catch(e){}},4000);
