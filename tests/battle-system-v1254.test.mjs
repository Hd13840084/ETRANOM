import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const idx=readFileSync('index.html','utf8');
assert.match(idx,/etranom-build" content="2026-12-25-etranom-v1254"/);
assert.match(idx,/const BUILD='2026-12-25-etranom-v1254'/);
assert.equal((idx.match(/\?v=1254/g)||[]).length,142);
// locked caps/formulas
assert.match(idx,/crit:Math\.round\(clamp\(3\+st\.agi\*\.18\+st\.acc\*\.12\+st\.luk\*\.1,3,35\)/);
assert.match(idx,/dodge:Math\.round\(clamp\(2\+st\.agi\*\.15\+st\.spd\*\.12,2,30\)/);
assert.match(idx,/accuracy:Math\.round\(clamp\(80\+st\.acc\*\.5\+st\.agi\*\.2,80,97\)/);
assert.match(idx,/const hit=clamp\(att\.derived\.accuracy-def\.derived\.dodge,5,97\)/);
assert.match(idx,/\(\.9\+Math\.random\(\)\*\.2\)\*\(crit\?1\.6:1\)/); // variance +-10%, crit x1.6
assert.match(idx,/skill\?1\.9:1/); // base skill x1.9
assert.match(idx,/e\.derived\.crit=Math\.min\(35,e\.derived\.crit\);e\.derived\.dodge=Math\.min\(30,e\.derived\.dodge\);e\.derived\.accuracy=Math\.min\(97/);
assert.match(idx,/forcedLiving1253/); assert.match(idx,/if\(S\.hp<=0\)S\.hp=1/); // speed first strike never kills before player move
// v1254 depth
for(const r of [/stamina:100,cd:\[0,0,0\]/,/battle\.cd\[.a\.slice\(5\)\]=\[2,3,4\]/,/enemy AI skill every 3rd round/,
 /boss phases 66\/33/,/foeStatus/,/heroStatus/,/defend also dodges/,/_rep1254/,/هر ۳ دور کمک می‌کند/,
 /battleSpriteHtml\(battle\.mob\)/,/xpNeed\(\)\*\.03/,/S\.coins\*\.01/])assert.match(idx,r);
// balance simulation levels 1..100, formulas mirrored from deriveStats/monsterStats/statDamage
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let seed=42;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
function derive(st,lv){return{maxHp:Math.round(40+st[4]*4+st[5]*2+lv*6),physAtk:Math.round(5+st[0]*.85+st[6]*.15+lv*.8),
 physDef:Math.round(st[4]*.35+st[5]*.25+st[8]*.15),crit:clamp(3+st[1]*.18+st[6]*.12+st[9]*.1,3,35),
 dodge:clamp(2+st[1]*.15+st[7]*.12,2,30),accuracy:clamp(80+st[6]*.5+st[1]*.2,80,97)}}
function dmg(a,d,skill){const hit=clamp(a.accuracy-d.dodge,5,97);if(rnd()*100>hit)return 0;
 const crit=rnd()*100<a.crit,raw=a.physAtk*(skill?1.9:1)*(.9+rnd()*.2)*(crit?1.6:1);
 return Math.max(1,Math.round(raw*100/(100+d.physDef*2.5)))}
for(const lv of [1,5,10,25,50,75,100]){
 const hero=derive([14,10,8,9,13,12,11,10,11,8].map((b,i)=>b+[1.5,1,.7,.8,1.4,1.2,1,.9,1,.5][i]*(lv-1)),lv);
 const mob=derive([13,11,10,10,13,12,11,11,10,8].map((b,i)=>b+[1.35,1,.95,.9,1.35,1.15,.95,1,.95,.5][i]*(lv-1)),lv);
 let wins=0,rounds=0;const N=400;
 for(let n=0;n<N;n++){let hh=hero.maxHp,mh=mob.maxHp,r=0;
  while(hh>0&&mh>0&&r<60){r++;mh-=dmg(hero,mob,r%4===0);if(mh>0)hh-=dmg(mob,hero,r%3===0)}
  if(mh<=0)wins++;rounds+=r}
 const wr=wins/N,avg=rounds/N;
 console.log('lv'+lv,'win%'+Math.round(wr*100),'rounds'+avg.toFixed(1));
 assert.ok(wr>.55&&wr<=1,'lv'+lv+' win rate sane '+wr);
 assert.ok(avg>=2&&avg<=25,'lv'+lv+' rounds sane '+avg);
}
console.log('battle-system-v1254 ok');
