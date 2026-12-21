// ETRANOM V3754-V3762 thirteen-slot equipment upgrade and set bonus
export const SLOTS=['سلاح اصلی','سلاح دوم','زره','کلاه','چکمه','دستکش','ساق‌پوش','بازوبند','حلقه ۱','حلقه ۲','گردنبند','شنل','نشان'];
export function totalGearLevel(prog){return (prog.gearLevels||[]).reduce((a,b)=>a+b,0);}
export function setBonus(prog){const t=totalGearLevel(prog);return t>=39?30:t>=26?18:t>=13?8:0;}
export function upgradeSlot(prog,idx){
  prog.gearLevels=prog.gearLevels||Array(13).fill(0);
  const lv=prog.gearLevels[idx]||0;
  if(lv>=10)return {ok:false,reason:'max'};
  const gold=50*(lv+1),ore=lv+1;
  if((prog.gold||0)<gold||(prog.ore||0)<ore)return {ok:false,reason:'cost',gold,ore};
  const before=setBonus(prog);
  prog.gold-=gold;prog.ore-=ore;prog.gearLevels[idx]=lv+1;prog.power=(prog.power||0)+2;
  const bonus=setBonus(prog)-before;prog.power+=bonus;
  return {ok:true,slot:SLOTS[idx],level:lv+1,gold,ore,setBonusGained:bonus,total:totalGearLevel(prog)};
}
export function auditEquipmentSetV3754(){
  const p={gold:100000,ore:1000,power:0,gearLevels:Array(13).fill(0)};
  let last;for(let i=0;i<13;i++)last=upgradeSlot(p,i);
  return {ok:last.ok&&last.total===13&&setBonus(p)===8&&p.power===34,power:p.power,total:last.total};
}
