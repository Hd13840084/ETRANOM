// ETRANOM V4071-V4079 tower keys and region dungeon waves.
export function claimTowerKey(prog){
  prog.towerKeys=prog.towerKeys||0;prog.keysClaimed=prog.keysClaimed||0;
  const earned=Math.floor((prog.bossKills||0)/1)+Math.floor((prog.wins||0)/10);
  if(prog.keysClaimed>=earned)return{ok:false,reason:'no_key_earned',earned};
  prog.keysClaimed++;prog.towerKeys++;
  return{ok:true,keys:prog.towerKeys,earned};
}
export function climbTower(prog){
  prog.towerFloor=prog.towerFloor||0;prog.towerKeys=prog.towerKeys||0;
  if(prog.towerFloor>=20)return{ok:false,reason:'tower_complete'};
  const need=20+prog.towerFloor*15;
  if((prog.power||0)<need)return{ok:false,reason:'power',need};
  if(prog.towerFloor%4===0){if(prog.towerKeys<1)return{ok:false,reason:'need_key'};prog.towerKeys--;}
  prog.towerFloor++;
  const boss=prog.towerFloor%4===0;
  const gold=30+prog.towerFloor*10+(boss?150:0),xp=20+prog.towerFloor*8;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
  if(boss)prog.power=(prog.power||0)+2;
  return{ok:true,floor:prog.towerFloor,boss,gold,xp,keys:prog.towerKeys};
}
export function dungeonWave(prog,region){
  const needLevel=(region-1)*10+1;
  if((prog.level||1)<needLevel)return{ok:false,reason:'level',need:needLevel};
  prog.dungeonWaves=prog.dungeonWaves||{};
  const wave=(prog.dungeonWaves[region]||0)%6+1;
  const need=15+(region-1)*40+wave*10;
  if((prog.power||0)<need)return{ok:false,reason:'power',need,wave};
  prog.dungeonWaves[region]=wave;
  const gold=25*region+wave*10,xp=15*region+wave*6,mat=wave===6?3:1;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;prog.materials=(prog.materials||0)+mat;
  if(wave===6){prog.bossKills=(prog.bossKills||0)+1;prog.towerKeys=(prog.towerKeys||0)+1;}
  return{ok:true,region,wave,gold,xp,mat,boss:wave===6};
}
export function auditTowerDungeonV4071(){
  const p={level:11,gold:0,xp:0,power:200,wins:20,bossKills:1,materials:0};
  const k1=claimTowerKey(p),k2=claimTowerKey(p),k3=claimTowerKey(p),k4=claimTowerKey(p);
  const t1=climbTower(p);
  let last=null;for(let i=0;i<6;i++)last=dungeonWave(p,2);
  const locked=dungeonWave(p,3);
  return{ok:k1.ok&&k2.ok&&k3.ok&&!k4.ok&&t1.ok&&t1.floor===1&&last.ok&&last.wave===6&&last.boss&&!locked.ok&&p.bossKills===2,keys:p.towerKeys,floor:p.towerFloor,bossKills:p.bossKills};
}
