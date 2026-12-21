// ETRANOM V3962-V3970 Ella inn advanced
export function upgradeInn(prog){
  prog.innTier=prog.innTier||1;
  if(prog.innTier>=10)return {ok:false,reason:'max'};
  const cost=120*prog.innTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.innTier+=1;prog.power=(prog.power||0)+1;
  return {ok:true,tier:prog.innTier,cost};
}
export function innMeal(prog,day){
  prog.innMealDone=prog.innMealDone||{};
  if(prog.innMealDone[day])return {ok:false,reason:'done'};
  if((prog.fish||0)<1||(prog.herbs||0)<1)return {ok:false,reason:'items'};
  prog.innMealDone[day]=true;prog.fish-=1;prog.herbs-=1;
  const tier=prog.innTier||1;
  prog.hp=243+tier*10;prog.xp=(prog.xp||0)+15*tier;
  return {ok:true,hp:prog.hp,xp:15*tier};
}
export function rentRoom(prog,day){
  prog.innRoomDone=prog.innRoomDone||{};
  if(prog.innRoomDone[day])return {ok:false,reason:'done'};
  const tier=prog.innTier||1,cost=40+10*tier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.innRoomDone[day]=true;prog.gold-=cost;
  prog.hp=243+tier*10;prog.stamina=62+tier*2;
  return {ok:true,cost,hp:prog.hp,stamina:prog.stamina};
}
export function bardSong(prog,day){
  prog.bardDone=prog.bardDone||{};
  if(prog.bardDone[day])return {ok:false,reason:'done'};
  prog.bardDone[day]=true;
  const xp=20+5*(prog.innTier||1);
  prog.xp=(prog.xp||0)+xp;prog.bardSongs=(prog.bardSongs||0)+1;
  let power=false;
  if(prog.bardSongs%5===0){prog.power=(prog.power||0)+1;power=true;}
  return {ok:true,xp,power,songs:prog.bardSongs};
}
export function auditInnV3962(){
  const p={gold:500,power:0,fish:2,herbs:2,xp:0,hp:10};
  const a=upgradeInn(p),b=innMeal(p,'2026-12-21'),c=innMeal(p,'2026-12-21'),d=rentRoom(p,'2026-12-21'),e=bardSong(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&e.ok&&p.innTier===2&&p.fish===1&&p.gold===320&&p.hp===263,tier:p.innTier,gold:p.gold,hp:p.hp};
}
