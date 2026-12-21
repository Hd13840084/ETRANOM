// ETRANOM V2391-V2395 arena, auction, guild war, hidden class, secret missions
export function duelV2391(player, rival){
  const dmg=(a,d)=>Math.max(1, Math.round(a.attack*100/(100+d.defense)));
  let ph=player.hp, rh=rival.hp, turns=0;
  while(ph>0 && rh>0 && turns<50){ turns++; rh-=dmg(player,rival); if(rh<=0)break; ph-=dmg(rival,player); }
  return {win: rh<=0, turns, playerHp: Math.max(0,ph), rivalHp: Math.max(0,rh)};
}
export function auctionFeeV2392(price){ return Math.max(1, Math.round(price*0.05)); }
export function guildWarScoreV2393(wins, donations){ return wins*100 + donations*2; }
export function hiddenClassReadyV2394(p){ return !!(p.bossKills>0 && p.hiddenFound && p.secretQuest); }
export function secretMissionsV2395(p){
  return [
    {name:'سوگند خاکستر', done: !!p.secretQuest},
    {name:'ده پیروزی نبرد', done: (p.wins||0)>=10},
    {name:'طبقه دهم برج', done: (p.towerFloor||0)>=10},
    {name:'پاکسازی سیاه‌چال', done: (p.dungeonWave||0)>=6},
  ];
}
export function auditArenaAuctionV2391(){
  const d=duelV2391({hp:300,attack:60,defense:20},{hp:240,attack:45,defense:15});
  const checks=[d.win===true, auctionFeeV2392(1000)===50, guildWarScoreV2393(3,50)===400,
    hiddenClassReadyV2394({bossKills:1,hiddenFound:true,secretQuest:true})===true,
    secretMissionsV2395({wins:12}).filter(m=>m.done).length===1];
  return {ok: checks.every(Boolean), checks: checks.length, duel:d};
}
