// ETRANOM V3521-V3610 bounty board, mount race, notice contracts
export const BOUNTIES=[
 {name:'گرگ وحشی بیشه خارزار',power:90,gold:150,xp:60},
 {name:'مرد مرده رود ورداش',power:160,gold:260,xp:110},
 {name:'جادوگر مرده ویرانه‌ها',power:260,gold:420,xp:180}
];
export function playerPower(prog){return 100+(prog.power||0)*3+(prog.level||1)*12;}
export function huntBounty(prog,index){
  var b=BOUNTIES[Math.max(0,Math.min(BOUNTIES.length-1,index||0))];
  var have=playerPower(prog);
  if(have<b.power)return{ok:false,bounty:b.name,have:have,need:b.power};
  prog.bountiesDone=(prog.bountiesDone||0)+1;
  prog.gold=(prog.gold||0)+b.gold;prog.xp=(prog.xp||0)+b.xp;
  return{ok:true,bounty:b.name,gold:b.gold,xp:b.xp,done:prog.bountiesDone};
}
export function mountRace(prog,roll){
  roll=(roll===undefined?Math.random():roll);
  var speed=50+(prog.mountLevel||0)*10+(prog.level||1)*2;
  var rival=70+Math.floor(roll*60);
  prog.races=(prog.races||0)+1;
  if(speed>=rival){
    prog.raceWins=(prog.raceWins||0)+1;prog.gold=(prog.gold||0)+200;
    return{ok:true,win:true,speed:speed,rival:rival,gold:200,wins:prog.raceWins};
  }
  return{ok:true,win:false,speed:speed,rival:rival,gold:0,wins:prog.raceWins||0};
}
export const CONTRACTS=[
 {name:'تحویل ۳ مواد به آهنگری برام',materials:3,gold:120,rep:5},
 {name:'تحویل ۵ مواد به کیمیاگری لیورا',materials:5,gold:220,rep:8},
 {name:'تحویل ۸ مواد به انجمن تورن',materials:8,gold:380,rep:12}
];
export function noticeContract(prog,index){
  var c=CONTRACTS[Math.max(0,Math.min(CONTRACTS.length-1,index||0))];
  if((prog.materials||0)<c.materials)return{ok:false,contract:c.name,have:prog.materials||0,need:c.materials};
  prog.materials-=c.materials;prog.gold=(prog.gold||0)+c.gold;
  prog.factionRep=(prog.factionRep||0)+c.rep;prog.contractsDone=(prog.contractsDone||0)+1;
  return{ok:true,contract:c.name,gold:c.gold,rep:c.rep,done:prog.contractsDone};
}
export function auditBountyRaceNoticeV3521(){
  var p={level:10,power:20,gold:0,xp:0,materials:10,mountLevel:3};
  var b=huntBounty(p,1),r=mountRace(p,0.1),c=noticeContract(p,0);
  var weak=huntBounty({level:1,power:0},2);
  return{ok:b.ok&&r.win&&c.ok&&!weak.ok&&p.gold===580&&p.materials===7,
    gold:p.gold,xp:p.xp,rep:p.factionRep};
}
