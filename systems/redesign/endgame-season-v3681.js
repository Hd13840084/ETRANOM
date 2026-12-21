// ETRANOM V3681-V3689 season pass, nightmare, legendary forge, rune, dark castle
export function seasonClaim(prog){
  const tier=prog.seasonTier||0;
  if(tier>=10) return {ok:false,reason:'done'};
  const need=(tier+1)*100;
  if((prog.seasonScore||0)<need) return {ok:false,reason:'score',need};
  prog.seasonTier=tier+1; prog.gold=(prog.gold||0)+100+tier*50; prog.power=(prog.power||0)+1;
  return {ok:true,tier:prog.seasonTier,power:prog.power};
}
export function nightmare(prog){
  const power=24+(prog.level||1)*4+(prog.power||0);
  const boss=900+(prog.region||1)*500;
  const win=power*8>=boss;
  if(win){prog.gold=(prog.gold||0)+300;prog.xp=(prog.xp||0)+150;prog.nightmareWins=(prog.nightmareWins||0)+1;prog.seasonScore=(prog.seasonScore||0)+50;}
  return {ok:true,win,power,boss};
}
export function legendaryForge(prog){
  if((prog.materials||0)<10||(prog.gold||0)<500) return {ok:false,reason:'cost'};
  prog.materials-=10; prog.gold-=500; prog.power=(prog.power||0)+10; prog.legendaryForged=(prog.legendaryForged||0)+1;
  return {ok:true,power:prog.power};
}
export function darkCastleGate(prog){
  if((prog.level||1)<91) return {ok:false,reason:'level',need:91};
  prog.region=10;
  return {ok:true,region:10};
}
export function auditEndgameSeasonV3681(){
  const p={level:95,gold:2000,materials:20,power:80,region:2,seasonScore:250};
  const s=seasonClaim(p),n=nightmare(p),f=legendaryForge(p),g=darkCastleGate(p);
  return {ok:s.ok&&n.win&&f.ok&&g.ok&&p.region===10,tier:p.seasonTier,power:p.power,gold:p.gold};
}
