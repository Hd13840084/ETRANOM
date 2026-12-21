// ETRANOM V2981-V3070 gems/enchant, mailbox/gift, talents/titles (pure logic, unified balance)
export function socketBonus(sockets){return Math.max(0,sockets|0)*4;}
export function enchantCost(level){level=Math.max(0,level|0);return{materials:2+level,gold:50+level*40};}
export function enchantBonus(level){return Math.max(0,level|0)*3;}
export function talentPoints(level,spent){return Math.max(0,(level|0)-1-(spent|0));}
export function talentBonus(t){t=t||{};return{power:(t.power|0)*2,defense:(t.defense|0)*2,hp:(t.hp|0)*15};}
export function titleFor(wins,bossKills){if((bossKills|0)>=10)return{name:'باس‌کش خاکستر',power:12};if((bossKills|0)>=3)return{name:'شکارچی باس',power:7};if((wins|0)>=50)return{name:'قهرمان شهر خاکستر',power:5};if((wins|0)>=10)return{name:'ماجراجوی خاکستر',power:2};return{name:'تازه‌وارد',power:0};}
export function mailReward(streak){streak=Math.max(1,streak|0);return{gold:50+streak*10,materials:1+(streak%3)};}
export function auditGemsTalentsMailV2981(){
  const checks=[
    socketBonus(3)===12,
    enchantCost(0).gold===50&&enchantCost(2).materials===4,
    enchantBonus(4)===12,
    talentPoints(10,3)===6&&talentPoints(1,5)===0,
    talentBonus({power:2,defense:1,hp:2}).hp===30,
    titleFor(0,10).power===12&&titleFor(10,0).power===2&&titleFor(0,0).power===0,
    mailReward(1).gold===60&&mailReward(3).materials===1,
  ];
  return{ok:checks.every(Boolean),passed:checks.filter(Boolean).length,total:checks.length};
}
