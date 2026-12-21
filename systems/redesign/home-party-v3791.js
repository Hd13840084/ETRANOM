// ETRANOM V3791-V3799 home furniture party rest
export const FURNITURE=[['تخت خاکستر',300],['میز مهمانی',250],['کتابخانه ارغوانی',400],['شومینه شعله',350],['باغچه خانه',200]];
export function buyFurniture(prog,i){
  prog.furniture=prog.furniture||[];
  if(i<0||i>=FURNITURE.length)return {ok:false,reason:'item'};
  if(prog.furniture.includes(i))return {ok:false,reason:'owned'};
  const price=FURNITURE[i][1];
  if((prog.gold||0)<price)return {ok:false,reason:'gold',price};
  prog.gold-=price;prog.furniture.push(i);prog.comfort=(prog.comfort||0)+20;
  return {ok:true,name:FURNITURE[i][0],comfort:prog.comfort};
}
export function homeRest(prog,today){
  if(prog.homeRestDay===today)return {ok:false,reason:'already'};
  prog.homeRestDay=today;const comfort=prog.comfort||0;
  const heal=50+comfort;prog.hp=Math.min(prog.maxHp||243,(prog.hp||0)+heal);
  prog.xp=(prog.xp||0)+10+Math.floor(comfort/2);
  return {ok:true,heal,hp:prog.hp};
}
export function homeParty(prog,today){
  if((prog.furniture||[]).length<2)return {ok:false,reason:'furniture',need:2};
  if(prog.homePartyDay===today)return {ok:false,reason:'already'};
  const food=2;
  if((prog.fish||0)<food)return {ok:false,reason:'fish',need:food};
  prog.fish-=food;prog.homePartyDay=today;
  const gold=80+(prog.comfort||0);prog.gold=(prog.gold||0)+gold;prog.power=(prog.power||0)+1;
  return {ok:true,gold,power:1};
}
export function auditHomePartyV3791(){
  const p={gold:2000,fish:5,hp:10,maxHp:243,power:0,xp:0};
  const a=buyFurniture(p,0),b=buyFurniture(p,1),c=homeRest(p,'2026-12-21'),d=homeParty(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&c.ok&&d.ok&&p.comfort===40&&p.power===1,gold:p.gold,hp:p.hp};
}
