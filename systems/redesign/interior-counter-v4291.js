/* ETRANOM V4291-V4320 walk-to-counter interior services. No buttons:
   walk inside a building to the counter/NPC spot and the service happens. */
export const COUNTERS={
 smith:['برام','تعمیر و ارتقای سلاح'],inn:['الا','غذا و استراحت'],alchemy:['لیورا','معجون'],
 guild:['تورن','ماموریت انجمن'],clinic:['نارا','درمان کامل'],enchanter:['آمون','افسون سلاح'],
 shrine:['سنا','برکت آتش'],stable:['میرا','آماده‌سازی مرکب'],market:['رن','فروش معجون'],
 guard:['آردن','گزارش نگهبانی'],pvp:['تالار نبرد','دوئل روزانه']};
export function counterService(prog,inside){
 if(!COUNTERS[inside])return{ok:false};
 prog.hp=prog.hp==null?243:prog.hp;
 switch(inside){
  case 'smith':
   if((prog.gold||0)<50)return{ok:false,need:50};
   prog.gold-=50;prog.power=(prog.power||0)+1;prog.repairs=(prog.repairs||0)+1;break;
  case 'inn':prog.hp=243;prog.staminaFull=1;prog.xp=(prog.xp||0)+15;break;
  case 'alchemy':
   if((prog.gold||0)<40)return{ok:false,need:40};
   prog.gold-=40;prog.potions=(prog.potions||0)+1;break;
  case 'guild':prog.xp=(prog.xp||0)+40;prog.gold=(prog.gold||0)+30;break;
  case 'clinic':prog.hp=243;prog.staminaFull=1;break;
  case 'enchanter':
   if((prog.gold||0)<60)return{ok:false,need:60};
   prog.gold-=60;prog.power=(prog.power||0)+2;prog.enchant=(prog.enchant||0)+1;break;
  case 'shrine':prog.power=(prog.power||0)+1;prog.xp=(prog.xp||0)+25;break;
  case 'stable':prog.staminaFull=1;prog.xp=(prog.xp||0)+20;break;
  case 'market':
   if((prog.potions||0)<1)return{ok:false,needPotion:true};
   prog.potions--;prog.gold=(prog.gold||0)+45;break;
  case 'guard':prog.gold=(prog.gold||0)+35;prog.xp=(prog.xp||0)+20;break;
  case 'pvp':
   if((prog.power||0)<30)return{ok:false,needPower:30};
   prog.gold=(prog.gold||0)+80;prog.xp=(prog.xp||0)+40;prog.pvpRating=(prog.pvpRating||1000)+25;break;
 }
 return{ok:true,npc:COUNTERS[inside][0],service:COUNTERS[inside][1]};
}
export function audit(){
 const p={gold:200,hp:50,power:40,potions:1,xp:0};
 const a=counterService(p,'smith'),b=counterService(p,'inn'),c=counterService(p,'market'),d=counterService(p,'pvp');
 const poor=counterService({gold:0},'enchanter');
 const ok=a.ok&&b.ok&&p.hp===243&&c.ok&&d.ok&&!poor.ok&&Object.keys(COUNTERS).length===11;
 return{ok,counters:Object.keys(COUNTERS).length,gold:p.gold,power:p.power};
}
