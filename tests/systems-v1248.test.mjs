import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const idx=read('index.html');
const phys=read('assets/physical-systems-v842.js');
const mail=read('assets/mail-mount-story-v222.js');
const mountTrain=read('assets/mount-training-v889.js');
const tower=read('assets/job-tower-v219.js');
const balance=read('assets/balance-security-v226.js');
const sourcePack=read('assets/source-pack-v828.js');
const regionGear=read('assets/region-gear-v868.js');
const craft=read('assets/difficulty-craft-v218.js');
const deep=read('assets/deep-content-v220.js');
const ach=read('assets/ach-prof-v221.js');
// version sync meta + BUILD + 142 assets
assert.equal((idx.match(/\?v=1248/g)||[]).length,142);
assert.equal((idx.match(/2026-12-25-etranom-v1248/g)||[]).length,2);
assert.ok(!idx.includes('?v=1247'));
// physical places: no duplicate market/echo, one system per NPC, no internal balance
assert.ok(!phys.includes("['showMarket()'"));
assert.ok(!phys.includes("['showEcho()'"));
assert.ok(phys.includes("showMailMountStory(\\'mail\\')"));
assert.ok(phys.includes("showMailMountStory(\\'mount\\')"));
assert.ok(phys.includes("showMailMountStory(\\'story\\')"));
assert.ok(!phys.includes('showBalance()'));
assert.ok(mail.includes("ctx==='mail'")&&mail.includes("ctx==='mount'"));
assert.ok(mail.includes('فصل‌های کامل‌شده'));
assert.ok(!mail.includes('روایت تاج خاکستر</h3>'));
assert.ok(mountTrain.includes("context!=='mount'"));
// classes/specs/skills/battle caps, hidden class sealed
assert.ok(idx.includes('const classes=CLASS_ORDER; /* v1248 hidden sky class'));
assert.ok(idx.includes('const classes=CLASS_ORDER, /* v1248 training'));
assert.ok(balance.includes('CLASS_ORDER.map'));
assert.ok(idx.includes('1,100) /* v1248 level cap 100'));
assert.ok(!idx.includes('lv>100'));
assert.ok(idx.includes('accuracy-def.derived.dodge,5,97'));
assert.ok(idx.includes('v1248 final caps after every system bonus'));
assert.ok(idx.includes('S.spec?specs.filter(sp=>sp.id===S.spec):specs'));
assert.ok(!tower.includes('CLASS_STATS[cls].desc'));
assert.ok(tower.includes("S.spec='';"));
// bag equip stays in bag and toggles
assert.ok(sourcePack.includes("panelKind486==='bag'"));
assert.ok(sourcePack.includes('wasEq'));
assert.ok(regionGear.includes("panelKind486==='bag'"));
// clean useful panels
assert.ok(idx.includes("socialTab1248='online'"));
assert.ok(idx.includes("socialTab1248==='rank'"));
assert.ok(idx.includes('v1248 map useful only'));
assert.ok(!idx.split('function statsHtml')[1].split('const CLASS_ORDER')[0].includes('STAT_DEFS[k][2]'));
assert.ok(craft.includes('if(!have)continue'));
assert.ok(deep.includes('this region only'));
assert.ok(ach.includes('claimable + nearest only'));
assert.ok(!idx.includes("String(k||'کالا')"));
// restoreExtraState sanitizes every system field (executed shipped code)
const start=idx.indexOf('function restoreExtraState');
const end=idx.indexOf('\nfunction restoreHouseState',start);
assert.ok(end>start);
const S={};
const ctx={S,console,Date,Math,JSON,Object,Array,Number,String,Boolean,isFinite,
  tehranDay:()=>20000,ALL_B:[],currentUser:null,
  profileHeroStamp1081:{uid:'',stamp:''},sp0:o=>o};
vm.createContext(ctx);
vm.runInContext(idx.slice(start,end)+`;restoreExtraState({
 deep:{depth:9e9,keys:9e9,towerFloor:99,towerBest:99,clears:{1:3,99:5},best:{1:9},hidden:{d1:1,x:1},run:{r:2,wave:5,blessings:['flame','bad','stone']},towerRelics:['sun','bad']},
 ach:{first_blood:123,'bad-key!':5},prof:{herb:{lv:999,xp:99999},bad:{lv:9}},
 mounts:{owned:{ash_horse:1,bad:1},equipped:'bad',training889:'swift'},
 story:{choices:{0:1,1:9,9:0}},audio:{music:false,sfx:true,volume:9},
 counters:{wins:9e9,bosses:2,events:3},
 missions:{day:20000,week:2857,tz:1,streak:99999,prog:{battle:99,bad:1},claimed:{battle:1},wprog:{battle:99},wclaimed:{}},
 mail:{secret:1},souls:600,cursed:{left:99,bonus:99},heritage:1,
 tower:{floor:99,stats:{str:999,bad:1},lockUntil:999,choices:[['x','y','str',99]]},
 sourceDeep:{run:{id:'dungeon_thorn',wave:3},ruinsStage:9,ruinsClears:9e9,ruinBoonDay:20000,ruinBoonEarned:9,ruinBoons:['ember','bad']}
})`,ctx);
assert.equal(S.deep.depth,1000000);
assert.equal(S.deep.towerFloor,20);
assert.deepEqual({...S.deep.clears},{1:3});
assert.deepEqual([...S.deep.run.blessings],['flame','stone']);
assert.deepEqual({...S.ach},{first_blood:123});
assert.equal(S.prof.herb.lv,100);
assert.equal(S.prof.bad,undefined);
assert.equal(S.mounts.equipped,null);
assert.equal(S.mounts.training889,'swift');
assert.deepEqual({...S.story.choices},{0:1,9:0});
assert.equal(S.audio.volume,1);
assert.equal(S.counters.wins,1000000);
assert.equal(S.missions.prog.battle,9);
assert.equal(S.missions.bad,undefined);
assert.equal(S.mail,null);
assert.equal(S.cursed.left,50);
assert.equal(S.tower.floor,10);
assert.equal(S.tower.lockUntil,100);
assert.deepEqual([...S.sourceDeep.ruinBoons],['ember']);
console.log('v1248 systems end-to-end audit ok');
