// ETRANOM V3809-V3817 relic digging collection
export const RELICS=['نشان خاکستر','جام ارغوانی','تیغ ویرانه','تاج ریشه','قلب قلعه تاریک'];
export function dig(prog,today){
  if((prog.relics||0)>=RELICS.length)return {ok:false,reason:'complete'};
  if(prog.digDay!==today){prog.digDay=today;prog.digsToday=0;}
  if((prog.digsToday||0)>=3)return {ok:false,reason:'limit'};
  if((prog.materials||0)<3)return {ok:false,reason:'materials',need:3};
  prog.materials-=3;prog.digsToday++;prog.relicPieces=(prog.relicPieces||0)+1;
  let relic=null;
  if(prog.relicPieces%3===0){prog.relics=(prog.relics||0)+1;prog.power=(prog.power||0)+3;relic=RELICS[prog.relics-1];}
  const gold=30+((prog.digsToday*17)%50);prog.gold=(prog.gold||0)+gold;
  return {ok:true,gold,pieces:prog.relicPieces,relic};
}
export function auditRelicDigV3809(){
  const p={gold:0,power:0,materials:20};
  const a=dig(p,'2026-12-21'),b=dig(p,'2026-12-21'),c=dig(p,'2026-12-21'),d=dig(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&c.ok&&!d.ok&&p.relics===1&&p.power===3,gold:p.gold};
}
