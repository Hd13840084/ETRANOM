// ETRANOM V4080-V4088 backpack capacity 50 and city storage.
export function carried(prog){return (prog.materials||0)+(prog.herbs||0)+(prog.ore||0)+(prog.potions||0);}
export function capacity(prog){return 50+(prog.backpackTier||0)*25;}
export function upgradeBackpack(prog){
  prog.backpackTier=prog.backpackTier||0;
  if(prog.backpackTier>=6)return{ok:false,reason:'max'};
  const cost=200+prog.backpackTier*200;
  if((prog.gold||0)<cost)return{ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.backpackTier++;
  return{ok:true,tier:prog.backpackTier,capacity:capacity(prog),cost};
}
export function deposit(prog,field,amount){
  if(!['materials','herbs','ore'].includes(field))return{ok:false,reason:'field'};
  prog.storage=prog.storage||{materials:0,herbs:0,ore:0};
  const move=Math.min(amount,prog[field]||0);
  if(move<=0)return{ok:false,reason:'empty'};
  prog[field]-=move;prog.storage[field]=(prog.storage[field]||0)+move;
  return{ok:true,field,moved:move,carried:carried(prog)};
}
export function withdraw(prog,field,amount){
  if(!['materials','herbs','ore'].includes(field))return{ok:false,reason:'field'};
  prog.storage=prog.storage||{materials:0,herbs:0,ore:0};
  const room=capacity(prog)-carried(prog);
  const move=Math.min(amount,prog.storage[field]||0,Math.max(0,room));
  if(move<=0)return{ok:false,reason:room<=0?'full':'empty'};
  prog.storage[field]-=move;prog[field]=(prog[field]||0)+move;
  return{ok:true,field,moved:move,carried:carried(prog),capacity:capacity(prog)};
}
export function sellExcess(prog){
  const over=carried(prog)-capacity(prog);
  if(over<=0)return{ok:false,reason:'not_over'};
  let left=over,sold=0;
  for(const f of['materials','herbs','ore']){const take=Math.min(left,prog[f]||0);prog[f]-=take;left-=take;sold+=take;if(!left)break;}
  const gold=sold*5;prog.gold=(prog.gold||0)+gold;
  return{ok:true,sold,gold,carried:carried(prog)};
}
export function auditBackpackV4080(){
  const p={gold:1000,materials:40,herbs:20,ore:10,potions:5};
  const over=sellExcess(p); // 75 carried, cap 50 -> sell 25
  const up=upgradeBackpack(p);
  const dep=deposit(p,'materials',10);
  const wd=withdraw(p,'materials',5);
  return{ok:over.ok&&over.sold===25&&up.ok&&up.capacity===75&&dep.ok&&wd.ok&&wd.moved===5,carried:carried(p),gold:p.gold};
}
