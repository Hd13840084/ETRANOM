// ETRANOM V3989-V3997 Toren adventurers guild hall
export function upgradeGuildHall(prog){
  prog.guildHallTier=prog.guildHallTier||1;
  if(prog.guildHallTier>=10)return {ok:false,reason:'max'};
  const cost=200*prog.guildHallTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.guildHallTier+=1;prog.power=(prog.power||0)+2;
  return {ok:true,tier:prog.guildHallTier,cost};
}
export function dailyGuildQuest(prog,day){
  prog.guildQuestDone=prog.guildQuestDone||{};
  if(prog.guildQuestDone[day])return {ok:false,reason:'done'};
  if((prog.wins||0)<3)return {ok:false,reason:'wins',need:3};
  prog.guildQuestDone[day]=true;
  const gold=100+20*(prog.guildHallTier||1),xp=30;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
  return {ok:true,gold,xp};
}
export function craftGuildBanner(prog){
  if((typeof prog.materials==='number'?prog.materials:0)<5)return {ok:false,reason:'materials',need:5};
  prog.materials-=5;prog.power=(prog.power||0)+2;prog.guildBanners=(prog.guildBanners||0)+1;
  return {ok:true,banners:prog.guildBanners,power:prog.power};
}
export function auditGuildTorenV3989(){
  const p={gold:500,power:10,wins:5,materials:8,xp:0};
  const a=upgradeGuildHall(p),b=dailyGuildQuest(p,'2026-12-21'),c=dailyGuildQuest(p,'2026-12-21'),d=craftGuildBanner(p);
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.guildHallTier===2&&p.gold===440&&p.power===14&&p.materials===3&&p.xp===30,tier:p.guildHallTier,gold:p.gold,power:p.power};
}
