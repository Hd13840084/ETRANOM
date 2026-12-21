// ETRANOM V3654-V3662 guild/party/raid/chat/trade/gift live logic
export function guildDonate(prog,gold){
  if(!prog.guild) return {ok:false,reason:'guild'};
  if((prog.gold||0)<gold) return {ok:false,reason:'gold'};
  prog.gold-=gold; prog.guildXp=(prog.guildXp||0)+gold;
  prog.guildLevel=1+Math.floor(prog.guildXp/1000);
  return {ok:true,guildLevel:prog.guildLevel,guildXp:prog.guildXp};
}
export function partyRaid(prog){
  const party=Math.min(5,prog.partySize||1);
  const power=(24+(prog.level||1)*4+(prog.power||0))*party;
  const bossHp=600+(prog.region||1)*400;
  const win=power*8>=bossHp;
  if(win){prog.gold=(prog.gold||0)+150*party;prog.xp=(prog.xp||0)+80*party;prog.raidWins=(prog.raidWins||0)+1;}
  return {ok:true,win,party,power,bossHp};
}
export function trade(prog,gold,feePct=5){
  if((prog.gold||0)<gold) return {ok:false,reason:'gold'};
  const fee=Math.round(gold*feePct/100);
  prog.gold-=gold; prog.trades=(prog.trades||0)+1;
  return {ok:true,fee,net:gold-fee};
}
export function gift(prog,gold){
  if((prog.gold||0)<gold) return {ok:false,reason:'gold'};
  prog.gold-=gold; prog.kindness=(prog.kindness||0)+Math.floor(gold/10);
  return {ok:true,kindness:prog.kindness};
}
export function auditGuildSocialV3654(){
  const p={guild:'نگهبانان خاکستر',gold:5000,level:20,power:50,region:2,partySize:5};
  const d=guildDonate(p,1000), r=partyRaid(p), t=trade(p,200), g=gift(p,100);
  return {ok:d.ok&&d.guildLevel===2&&r.win&&t.fee===10&&g.kindness===10,guildLevel:d.guildLevel,raid:r,gold:p.gold};
}
