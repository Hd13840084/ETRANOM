// ETRANOM V3917-V3925 Ironhollow deep mine depth ore gems
export function digMine(prog,day){
  prog.mineDigs=prog.mineDigs||{};
  const used=prog.mineDigs[day]||0;
  if(used>=3)return {ok:false,reason:'daily'};
  const depth=prog.mineDepth||1;
  prog.mineDigs[day]=used+1;
  const ore=2+depth, gold=30*depth;
  prog.ore=(prog.ore||0)+ore;prog.gold=(prog.gold||0)+gold;prog.mineTotal=(prog.mineTotal||0)+1;
  let gem=0;
  if((prog.mineTotal%5)===0){gem=1;prog.gems=(prog.gems||0)+1;}
  return {ok:true,ore,gold,gem,left:2-used};
}
export function deepenMine(prog){
  prog.mineDepth=prog.mineDepth||1;
  if(prog.mineDepth>=10)return {ok:false,reason:'max'};
  const cost=150*prog.mineDepth;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.mineDepth+=1;prog.power=(prog.power||0)+2;
  return {ok:true,depth:prog.mineDepth,cost};
}
export function sellOre(prog){
  if((prog.ore||0)<5)return {ok:false,reason:'ore'};
  prog.ore-=5;prog.gold=(prog.gold||0)+100;return {ok:true,gold:100};
}
export function auditDeepMineV3917(){
  const p={gold:0,ore:2,gems:0,power:0,mineDepth:1,mineTotal:4};
  const a=digMine(p,'2026-12-21'),b=sellOre(p);
  p.gold+=500;const c=deepenMine(p),d=digMine(p,'2026-12-21');
  return {ok:a.ok&&a.gem===1&&b.ok&&c.ok&&d.ore===4&&p.gems===1&&p.mineDepth===2,ore:p.ore,gems:p.gems,depth:p.mineDepth};
}
