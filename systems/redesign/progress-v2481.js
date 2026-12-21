// ETRANOM V2481-V2490 real progress systems (pure logic, unified balance)
export function applyXpV2481(prog){
  prog.level=prog.level||1; prog.xp=prog.xp||0; let ups=0;
  while(prog.xp>=100 && prog.level<100){prog.xp-=100;prog.level++;ups++;}
  if(prog.level>=100) prog.xp=Math.min(prog.xp,99);
  return ups;
}
export function dailyRewardV2482(prog,today){
  if(prog.lastDaily===today) return 0;
  prog.lastDaily=today; prog.dailyStreak=(prog.dailyStreak||0)+1;
  const gold=50+Math.min(prog.dailyStreak,7)*10; prog.gold=(prog.gold||0)+gold; return gold;
}
export function regenV2483(prog){
  prog.maxHp=prog.maxHp||121; prog.hp=Math.min(prog.maxHp,(prog.hp??prog.maxHp)+2);
  prog.maxMana=prog.maxMana||60; prog.mana=Math.min(prog.maxMana,(prog.mana??prog.maxMana)+1);
  return {hp:prog.hp,mana:prog.mana};
}
export function questChainV2484(prog){
  const steps=[
    {id:'hunt10',name:'۱۰ هیولا شکار کن',done:(prog.hunts||0)>=10,cur:Math.min(prog.hunts||0,10),max:10},
    {id:'mini',name:'مینی‌باس را شکست بده',done:(prog.miniWins||0)>=1,cur:Math.min(prog.miniWins||0,1),max:1},
    {id:'boss',name:'باس منطقه را شکست بده',done:(prog.bossWins||0)>=1,cur:Math.min(prog.bossWins||0,1),max:1},
    {id:'tower',name:'به طبقه ۴ برج برس',done:(prog.towerFloor||0)>=4,cur:Math.min(prog.towerFloor||0,4),max:4},
    {id:'secret',name:'ماموریت مخفی سوگند خاکستر',done:!!prog.secretDone,cur:prog.secretDone?1:0,max:1}
  ];
  return {steps,done:steps.filter(s=>s.done).length,total:steps.length};
}
export function achievementsV2485(prog){
  const all=[
    {id:'lvl5',name:'سطح ۵',ok:(prog.level||1)>=5},{id:'lvl10',name:'سطح ۱۰',ok:(prog.level||1)>=10},
    {id:'rich',name:'۱۰۰۰ طلا',ok:(prog.gold||0)>=1000},{id:'hunter',name:'۵۰ شکار',ok:(prog.hunts||0)>=50},
    {id:'boss',name:'باس‌کش',ok:(prog.bossWins||0)>=1},{id:'tower',name:'برج‌نورد',ok:(prog.towerFloor||0)>=10}
  ];
  prog.achievements=prog.achievements||[]; const fresh=[];
  for(const a of all) if(a.ok && !prog.achievements.includes(a.id)){prog.achievements.push(a.id);fresh.push(a.name);}
  return fresh;
}
export function companionV2487(prog){
  prog.companionXp=(prog.companionXp||0)+10;
  prog.companionLevel=Math.min(100,1+Math.floor(prog.companionXp/100));
  return prog.companionLevel;
}
export function guildContributionV2488(prog){
  prog.guildContrib=(prog.wins||0)*10+(prog.bossWins||0)*100+(prog.hunts||0)*2;
  return prog.guildContrib;
}
export function leaderboardScoreV2489(prog){
  return (prog.level||1)*100+(prog.wins||0)*50+(prog.bossWins||0)*300+(prog.gold||0);
}
export function auditProgressV2481(){
  const p={level:1,xp:250,gold:0,hunts:10,miniWins:1,bossWins:1,towerFloor:4,secretDone:1,wins:3};
  const ups=applyXpV2481(p);
  const d1=dailyRewardV2482(p,'2026-12-21'), d2=dailyRewardV2482(p,'2026-12-21');
  const cap={level:100,xp:500}; applyXpV2481(cap);
  const ok=ups===2&&p.level===3&&p.xp===50&&d1>0&&d2===0&&cap.level===100&&cap.xp===99
    &&questChainV2484(p).done===5&&achievementsV2485(p).length>=1
    &&companionV2487(p)>=1&&guildContributionV2488(p)>0&&leaderboardScoreV2489(p)>0;
  return {ok,ups,level:p.level,daily:d1,quest:questChainV2484(p).done,score:leaderboardScoreV2489(p)};
}
