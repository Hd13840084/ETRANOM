import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const idx=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const bag=readFileSync(new URL('../assets/bag-detail-v871.js',import.meta.url),'utf8');
const mapRoot=readFileSync(new URL('../assets/map-root-v820.js',import.meta.url),'utf8');
// version sync: meta + BUILD + all 142 assets
assert.equal((idx.match(/\?v=1247/g)||[]).length,142);
assert.equal((idx.match(/2026-12-25-etranom-v1247/g)||[]).length,2);
assert.ok(!idx.includes('?v=1246'));
// badge: no t/u/e dev profile for player
assert.ok(!idx.includes("' t'+Math.round((_ft1231"));
assert.ok(idx.includes("e.textContent='FPS '+f+"));
// minimap toggle persisted, same place, no movement
assert.ok(idx.includes('miniClosed1247'));
assert.ok(idx.includes("miniEl.addEventListener('click'"));
assert.ok(idx.includes('e.stopPropagation()'));
assert.ok(idx.includes('#mini.miniClosed1247{width:42px;height:42px'));
assert.ok(idx.includes('if(!S.miniClosed1247&&now-miniT>700'));
// controls above green mass
assert.ok(idx.includes('#joy{position:fixed;z-index:60;'));
assert.ok(idx.includes('#pot{position:fixed;z-index:60;'));
assert.ok(idx.includes('#act{position:fixed;z-index:60;'));
// NPC panel: no hash class/level/power; cats own names; guard label clamp
assert.ok(!idx.includes('ne.className'));
assert.ok(idx.includes("['پشمک','برفی','زغالی','عسلی','نقره‌ای','دودی']"));
assert.ok(idx.includes('noStack?96:72'));
// menu no HUD duplicate HP/MP, no diagnostic/internal text
const menu=idx.split("if(p==='menu')")[1].split('function drink')[0];
assert.ok(!menu.includes('fa(Math.round(S.mp))'));
assert.ok(!idx.includes('عیب‌یابی بازار و پیمان'));
assert.ok(!idx.includes('از پایگاه داده Supabase حذف'));
// atlas/ledger wrappers off
for(const f of ['bag-atlas-v874','hero-sheet-v875','world-atlas-v876','quest-atlas-v877','skill-atlas-v878','monster-atlas-v879','craft-atlas-v880','economy-atlas-v881','social-atlas-v882','region-seals-v872','region-set-v873']){
  const s=readFileSync(new URL('../assets/'+f+'.js',import.meta.url),'utf8');
  assert.ok(s.includes('if(false)'),f+' wrapper off');
}
const uni=readFileSync(new URL('../assets/unified-physical-v847.js',import.meta.url),'utf8');
assert.ok(uni.includes('if(false)document.addEventListener'));
// bag: filled slots only, no sell/source/raw-id/catalog text, empty cats hidden
assert.ok(!bag.includes('⬜ خالی — چیزی در این اسلات'));
assert.ok(!bag.includes('sellNamedOne('));
assert.ok(!bag.includes('فروش همه'));
assert.ok(!bag.includes('منبع:'));
assert.ok(!bag.includes('کاتالوگ'));
assert.ok(bag.includes('if(src.count)'));
assert.ok(bag.includes('if(mat.types)'));
assert.ok(bag.includes('فروش مواد و غنیمت پیش رن در بازار است'));
// FPS root: front redraw player-only building pieces; south trees gone
assert.ok(mapRoot.includes('if(!e.front1247)continue'));
assert.ok(mapRoot.includes('l.player1247&&e.y>l.y'));
assert.ok(!mapRoot.includes("{k:'tree',x:330,y:1620"));
// login fast mechanisms preserved
for(const k of ['directSignIn1037','directSignUp1038','enterCached1030','etranom-last-account-1097','etranom-signed-out-1098'])
  assert.ok(idx.includes(k),k);
// all-field restore executes shipped restoreExtraState
const start=idx.indexOf('function restoreExtraState');
const end=idx.indexOf('\nfunction restoreHouseState',start);
assert.ok(end>start);
const fn=idx.slice(start,end);
const S={};
const ctx={S,console,Date,Math,JSON,Object,Array,Number,String,Boolean,isFinite,
  tehranDay:()=>20000,ALL_B:[],REGIONS:[],currentUser:null,
  profileHeroStamp1081:{uid:'',stamp:''},validHeroName:()=>false,
  sp0:o=>o,heroStats:()=>({}),CLASS_STATS:{},SPEC_STATS:{},sanitizeFriends:x=>x,sanitizeParty:x=>x,sanitizeGuild:x=>x,restoreQuestState:()=>{}};
vm.createContext(ctx);
vm.runInContext(fn+';restoreExtraState({miniClosed1247:true,mount:Date.now()+60000,regenAt1148:Date.now()-5000,difficulty:"hard",souls:7,skillStones:2,loot:{r1:3,shard:1},sky1233:{scrolls:2,stones:[1,0,0,0]}})',ctx);
assert.equal(S.miniClosed1247,true);
assert.ok(S.mount>Date.now());
assert.ok(S.regenAt1148>0&&S.regenAt1148<=Date.now());
assert.equal(S.difficulty,'hard');
assert.equal(S.souls,7);
assert.equal(S.loot.r1,3);
assert.equal(S.sky1233.scrolls,2);
console.log('v1247 login/save/UI/minimap/FPS ok');
