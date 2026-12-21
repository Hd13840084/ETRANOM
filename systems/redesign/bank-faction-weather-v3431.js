// ETRANOM V3431-V3520 bank vault, faction reputation, weather, treasure hunt
export function bankDeposit(prog,amount){
  amount=Math.max(0,Math.floor(amount||0));
  if((prog.gold||0)<amount||amount===0)return{ok:false,reason:'gold'};
  prog.gold-=amount;prog.bankGold=(prog.bankGold||0)+amount;
  return{ok:true,bankGold:prog.bankGold,gold:prog.gold};
}
export function bankWithdraw(prog,amount){
  amount=Math.max(0,Math.floor(amount||0));
  if((prog.bankGold||0)<amount||amount===0)return{ok:false,reason:'bank'};
  prog.bankGold-=amount;prog.gold=(prog.gold||0)+amount;
  return{ok:true,bankGold:prog.bankGold,gold:prog.gold};
}
export function bankInterest(prog,day){
  if(prog.bankInterestDay===day)return{ok:false,reason:'today',interest:0};
  var interest=Math.floor((prog.bankGold||0)*0.02);
  prog.bankInterestDay=day;prog.bankGold=(prog.bankGold||0)+interest;
  return{ok:true,interest:interest,bankGold:prog.bankGold};
}
export function factionRank(rep){
  rep=rep||0;
  if(rep>=500)return'قهرمان خاکستر';
  if(rep>=250)return'دوست شهر';
  if(rep>=100)return'شناخته‌شده';
  if(rep>=30)return'تازه‌وارد مورد اعتماد';
  return'غریبه';
}
export function factionDonate(prog,amount){
  amount=Math.max(0,Math.floor(amount||0));
  if((prog.gold||0)<amount||amount===0)return{ok:false,reason:'gold'};
  prog.gold-=amount;prog.factionRep=(prog.factionRep||0)+Math.floor(amount/10);
  return{ok:true,rep:prog.factionRep,rank:factionRank(prog.factionRep)};
}
export const WEATHERS=[
 {id:'clear',name:'آفتابی',goldMul:1,xpMul:1},
 {id:'ashrain',name:'باران خاکستر',goldMul:1.2,xpMul:1.1},
 {id:'purplefog',name:'مه ارغوانی',goldMul:1.1,xpMul:1.3},
 {id:'storm',name:'طوفان ویرانه',goldMul:1.5,xpMul:1.2}
];
export function weatherForDay(dayIndex){
  var i=Math.abs(Math.floor(dayIndex||0))%WEATHERS.length;
  return WEATHERS[i];
}
export function treasureHunt(prog,roll){
  roll=(roll===undefined?Math.random():roll);
  prog.treasureHunts=(prog.treasureHunts||0)+1;
  var tier=roll>0.92?'افسانه‌ای':roll>0.7?'حماسی':roll>0.4?'کمیاب':'معمولی';
  var gold=tier==='افسانه‌ای'?800:tier==='حماسی'?400:tier==='کمیاب'?180:70;
  var mats=tier==='افسانه‌ای'?6:tier==='حماسی'?4:tier==='کمیاب'?2:1;
  prog.gold=(prog.gold||0)+gold;prog.materials=(prog.materials||0)+mats;
  if(tier==='افسانه‌ای')prog.treasureLegendary=(prog.treasureLegendary||0)+1;
  return{ok:true,tier:tier,gold:gold,materials:mats,hunts:prog.treasureHunts};
}
export function auditBankFactionWeatherV3431(){
  var p={gold:1000,bankGold:0};
  var d=bankDeposit(p,400),w=bankWithdraw(p,100),i=bankInterest(p,'d1'),i2=bankInterest(p,'d1');
  var f=factionDonate(p,200),t=treasureHunt(p,0.95),wx=weatherForDay(5);
  return{ok:d.ok&&w.ok&&i.ok&&i.interest===6&&!i2.ok&&f.ok&&f.rep===20&&t.tier==='افسانه‌ای'&&wx.id==='ashrain',
    bank:p.bankGold,gold:p.gold,rep:p.factionRep,weather:wx.name};
}
