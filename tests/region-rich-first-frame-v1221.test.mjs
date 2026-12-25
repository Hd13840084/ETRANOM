import fs from 'node:fs';import vm from 'node:vm';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const src=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
let ops=0;const texts=[];
const mkCtx=()=>new Proxy({},{get:(t,k)=>
  k==='createRadialGradient'||k==='createLinearGradient'
    ?()=>({addColorStop(){}})
    :(...a)=>{ops++;if(k==='fillText')texts.push(a[0])},
  set:()=>true});
const sb={console,window:{},scene:'z1_1',T:1,perfScale:.2,
 hero:{x:1024,y:1520,moving:false},near:null,compPos:null,
 x:mkCtx(),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),fa:n=>''+n,
 label:(px,py,text)=>{ops++;texts.push(text)},
 sceneInfo:()=>{const m=/^z(\d+)_(\d+)$/.exec(sb.scene);
   return m?{kind:'zone',r:+m[1],zi:+m[2]}:{kind:'hub',r:10,zi:1}},
 REGIONS:Array.from({length:10},(_,r)=>({name:'r'+(r+1),
   zones:['a1','a2','a3','a4','a5']})),
 BOSS_ROOM_POS:{mini:[1024,410]},drawBossGateDoor(){ops++},
 spawnLiving:()=>[{y:1400,x:850,deadUntil:0},{y:1400,x:1200,deadUntil:0}],
 drawLivingMonster(){ops++},placeNpcs:()=>[],drawNpc(){},
 remotePlayers:new Map(),drawRemotePlayer(){},drawHeroRing(){},
 drawHero(){ops++},drawCompanion(){},mobCount:()=>6,
 MOB_POINTS:[[620,900],[1428,900],[620,1320],[1428,1320],[1024,760],[1024,1560]],
 defeatedMobs:{},drawRegionScene(){},solidAt(){return 'prev'},
 document:{createElement:()=>({width:0,height:0,getContext:()=>mkCtx()})},
 S:{pscene:'z1_3'}};
sb.window=sb;sb.window.__dangerDebug1221=true;
let warmed=[];sb.__warmMonsterPainted306=(r,z)=>{warmed.push(r+'-'+z);return false};
vm.createContext(sb);vm.runInContext(src,sb);
ok(sb.__dangerCache1221().builds===1&&
   sb.__dangerCache1221().keys.includes('z1_3'),
 'boot prebuild saved zone z1_3 '+JSON.stringify(sb.__dangerCache1221()));
ok(warmed.includes('1-3')&&warmed.includes('1-4'),
 'boot monster atlas warm current+next '+warmed.join(','));
const cam={x:1024,y:1480,viewW:880,viewH:1900}; /* phone portrait */
let region1Labels={};
for(let r=1;r<=10;r++)for(let z=1;z<=5;z++){
  sb.scene='z'+r+'_'+z;sb.hero.x=1024;sb.hero.y=1520;
  texts.length=0;ops=0;
  const buildsBefore=sb.__dangerCache1221().builds;
  sb.drawRegionScene(cam);
  const firstOps=ops,drawn=sb.__dangerDrawn1221||[];
  const buildsAfter=sb.__dangerCache1221().builds;
  ok(buildsAfter-buildsBefore<=1,'z'+r+'_'+z+' cache builds once');
  ok(firstOps>500,'z'+r+'_'+z+' rich first frame ops '+firstOps);
  ok(drawn.some(p=>p[0]<=560),'z'+r+'_'+z+' west main landmark drawn '+
     drawn.filter(p=>p[0]<=560).length);
  ok(drawn.some(p=>p[0]>=1480),'z'+r+'_'+z+' east main landmark drawn '+
     drawn.filter(p=>p[0]>=1480).length);
  ok(drawn.length>=12, /* regions9-10 areas2-5 still skeleton enrichment queue; shared path must show what exists */'z'+r+'_'+z+' entities visible phone '+drawn.length);
  if(r===1)region1Labels[z]=texts.slice();
  ops=0;sb.drawRegionScene(cam);
  ok(sb.__dangerCache1221().builds===buildsAfter,
     'z'+r+'_'+z+' second frame no rebuild');
  ok(ops<firstOps,'z'+r+'_'+z+' second frame blit cheaper '+ops+'<'+firstOps);
}
ok(region1Labels[1].some(t=>String(t).includes('اردوگاه خاکسترپیمایان')),
 'z1_1 camp name from entrance');
ok(region1Labels[3].some(t=>String(t).includes('اردوگاه کوه‌پیمایان')),
 'z1_3 camp name from entrance');
ok(region1Labels[4].some(t=>String(t).includes('اردوگاه ماهیگیران')),
 'z1_4 camp name from entrance');
ok(region1Labels[5].some(t=>String(t).includes('اردوگاه ریشه‌پیمایان')),
 'z1_5 camp name from entrance');
ok(src.includes('v1221 root: low-perf cull')&&
   src.includes('areaLayer1221')&&src.includes('blitArea1221')&&
   src.includes('saved-in-zone entry'),
 'v1221 root fix markers');
ok((src.match(/<980\)/g)||[]).length>=90,
 'landmark label gates widened '+(src.match(/<980\)/g)||[]).length);
ok(idx.includes('2026-12-25-etranom-v1221'),'meta+BUILD v1221');
ok((idx.match(/\?v=1221/g)||[]).length===142,'all 142 assets v1221');
ok(!idx.includes('کلش')&&!src.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
