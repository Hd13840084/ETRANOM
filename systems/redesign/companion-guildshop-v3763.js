// ETRANOM V3763-V3771 companion evolution, mount training, guild shop
export const COMPANION_FORMS=['گرگ خاکستر','گرگ شعله ارغوانی','گرگ نگهبان دروازه','اژدهای خاکستر کوچک'];
export function evolveCompanion(prog){
  prog.compEvo=prog.compEvo||0;
  if(prog.compEvo>=3)return {ok:false,reason:'max'};
  const need=(prog.compEvo+1)*10;
  if((prog.wins||0)<need)return {ok:false,reason:'wins',need};
  const gold=300*(prog.compEvo+1);
  if((prog.gold||0)<gold)return {ok:false,reason:'gold',gold};
  prog.gold-=gold;prog.compEvo++;prog.power=(prog.power||0)+6;
  return {ok:true,form:COMPANION_FORMS[prog.compEvo],power:6};
}
export function trainMount(prog){
  prog.mountTrain=prog.mountTrain||0;
  if(prog.mountTrain>=10)return {ok:false,reason:'max'};
  const gold=80*(prog.mountTrain+1);
  if((prog.gold||0)<gold)return {ok:false,reason:'gold',gold};
  prog.gold-=gold;prog.mountTrain++;
  return {ok:true,level:prog.mountTrain,speedBonus:prog.mountTrain*3};
}
export function guildShop(prog,item,today){
  prog.guildCoins=prog.guildCoins||0;
  if(item==='earn'){
    if(prog.guildCoinDay===today)return {ok:false,reason:'already'};
    prog.guildCoinDay=today;const n=20+Math.min(80,prog.wins||0);prog.guildCoins+=n;
    return {ok:true,earned:n,coins:prog.guildCoins};
  }
  const prices={potion:30,power:100,ore:40};
  if(!(item in prices))return {ok:false,reason:'item'};
  if(prog.guildCoins<prices[item])return {ok:false,reason:'coins',price:prices[item]};
  prog.guildCoins-=prices[item];
  if(item==='potion')prog.potions=(prog.potions||0)+2;
  if(item==='power')prog.power=(prog.power||0)+3;
  if(item==='ore')prog.ore=(prog.ore||0)+5;
  return {ok:true,item,coins:prog.guildCoins};
}
export function auditCompanionGuildShopV3763(){
  const p={wins:30,gold:5000,power:0};
  const e=evolveCompanion(p),m=trainMount(p),g=guildShop(p,'earn','2026-12-21'),b=guildShop(p,'potion');
  return {ok:e.ok&&m.ok&&g.ok&&b.ok&&p.power===6&&p.potions===2,form:e.form,coins:p.guildCoins};
}
