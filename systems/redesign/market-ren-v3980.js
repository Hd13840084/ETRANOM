// ETRANOM V3980-V3988 Ren player market advanced
export function upgradeStall(prog){
  prog.stallTier=prog.stallTier||1;
  if(prog.stallTier>=10)return {ok:false,reason:'max'};
  const cost=150*prog.stallTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.stallTier+=1;prog.power=(prog.power||0)+1;
  return {ok:true,tier:prog.stallTier,cost};
}
export function dailyBargain(prog,day){
  prog.bargainDone=prog.bargainDone||{};
  if(prog.bargainDone[day])return {ok:false,reason:'done'};
  const tier=prog.stallTier||1,cost=60;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.bargainDone[day]=true;prog.gold-=cost;
  const mats=4+tier,herbs=2+tier;
  prog.materials=(typeof prog.materials==='number'?prog.materials:0)+mats;
  prog.herbs=(prog.herbs||0)+herbs;
  return {ok:true,cost,materials:mats,herbs};
}
export function sellGem(prog){
  if((prog.gems||0)<1)return {ok:false,reason:'gems'};
  prog.gems-=1;
  const gold=180+20*(prog.stallTier||1);
  prog.gold=(prog.gold||0)+gold;prog.gemsSold=(prog.gemsSold||0)+1;
  return {ok:true,gold,gems:prog.gems};
}
export function auctionLot(prog,day){
  prog.auctionDone=prog.auctionDone||{};
  if(prog.auctionDone[day])return {ok:false,reason:'done'};
  if((prog.power||0)<50)return {ok:false,reason:'power',need:50};
  const cost=200;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.auctionDone[day]=true;prog.gold-=cost;
  prog.power+=2;prog.gems=(prog.gems||0)+1;
  return {ok:true,cost,power:prog.power,gems:prog.gems};
}
export function auditMarketV3980(){
  const p={gold:800,power:60,materials:0,herbs:0,gems:2};
  const a=upgradeStall(p),b=dailyBargain(p,'2026-12-21'),c=dailyBargain(p,'2026-12-21'),d=sellGem(p),e=auctionLot(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&e.ok&&p.stallTier===2&&p.materials===6&&p.herbs===4&&p.gems===2&&p.power===63&&p.gold===610,tier:p.stallTier,gold:p.gold,power:p.power};
}
