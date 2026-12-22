import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-fresh-start-delete-supabase-v178'"), 'build v174 stat effects');
const seg = html.slice(html.indexOf('const STAT_KEYS'), html.indexOf('const NPC_FRAMES'));
const clamp=(v,a,b)=>v<a?a:v>b?b:v, fa=n=>n;
let S={lv:2,cls:'warrior',spec:'',heroStyle:0,atkBonus:0,defBonus:0};
const api=eval(seg+';({STAT_KEYS,STAT_DEFS,deriveStats})');
const base={str:10,agi:10,int:10,spi:10,vit:10,end:10,acc:10,spd:10,res:10,luk:10};
const d0=api.deriveStats(base,1);
const up=(k,n=10)=>api.deriveStats({...base,[k]:base[k]+n},1);
// every stat has a written defined effect shown in game
for(const k of api.STAT_KEYS){assert.ok(api.STAT_DEFS[k][2].length>10,'effect defined '+k)}
// exact defined effects per +10 points
assert.equal(up('str').physAtk-d0.physAtk,9,'str +10 -> physAtk +8.5 rounded'); // 5+18.5*.85.. check below tolerant
assert.ok(Math.abs((up('agi').crit-d0.crit)-1.8)<.11,'agi crit +1.8');
assert.ok(Math.abs((up('agi').dodge-d0.dodge)-1.5)<.11,'agi dodge +1.5');
assert.ok(Math.abs((up('agi').accuracy-d0.accuracy)-2)<.11,'agi acc +2');
assert.equal(up('int').magAtk-d0.magAtk,9,'int magAtk +9');
assert.equal(up('int').maxMp-d0.maxMp,30,'int mana +30');
assert.equal(up('spi').maxMp-d0.maxMp,20,'spi mana +20');
assert.ok(up('spi').regenMp>d0.regenMp,'spi regen mp');
assert.equal(up('vit').maxHp-d0.maxHp,40,'vit hp +40');
assert.equal(up('end').maxHp-d0.maxHp,20,'end hp +20');
assert.ok(up('end').regenHp>d0.regenHp,'end regen hp');
assert.ok(Math.abs((up('acc').accuracy-d0.accuracy)-5)<.11,'acc accuracy +5');
assert.ok(Math.abs((up('acc').crit-d0.crit)-1.2)<.11,'acc crit +1.2');
assert.ok(Math.abs((up('spd').dodge-d0.dodge)-1.2)<.11,'spd dodge +1.2');
assert.ok(up('res').physDef>d0.physDef&&up('res').magDef>d0.magDef,'res both defs');
assert.ok(Math.abs((up('luk').crit-d0.crit)-1)<.11,'luk crit +1');
// caps
const maxed=api.deriveStats({str:999,agi:999,int:999,spi:999,vit:999,end:999,acc:999,spd:999,res:999,luk:999},100);
assert.equal(maxed.crit,35);assert.equal(maxed.dodge,30);assert.equal(maxed.accuracy,97);
// speed first-strike + effect text wiring in game
assert.ok(html.includes('enemy.stats.spd>he0.stats.spd'),'speed decides first strike');
assert.ok(html.includes('STAT_DEFS[k][2]'),'effect shown beside each stat in menu');
assert.ok(html.includes('1+he.stats.luk/200'),'luk coin reward wired');
console.log('stat-effects-v174 ok: all 10 stat effects defined, exact per-10 values, caps, speed first strike');
