// ETRANOM V3718-V3726 NPC friendship: daily talk, material gift, friendship rewards
export const ASH_NPCS=['برام آهنگر','الا مسافرخانه‌دار','لیورا کیمیاگر','تورن انجمن','نارا درمانگر','آمون افسونگر','سنا معبد آتش','میرا اصطبل','آردن نگهبان','رن بازار'];
export function npcOfDay(dayIndex){return ASH_NPCS[((dayIndex%10)+10)%10];}
export function totalFriendship(prog){return Object.values(prog.npcFriend||{}).reduce((a,b)=>a+b,0);}
export function talkNpc(prog,dayIndex,dayKey){
  const npc=npcOfDay(dayIndex);
  prog.npcTalkDay=prog.npcTalkDay||{};
  if(prog.npcTalkDay[npc]===dayKey)return {ok:false,reason:'talked',npc};
  prog.npcTalkDay[npc]=dayKey;
  prog.npcFriend=prog.npcFriend||{};prog.npcFriend[npc]=(prog.npcFriend[npc]||0)+5;
  prog.xp=(prog.xp||0)+20;
  return {ok:true,npc,friendship:prog.npcFriend[npc],xp:20};
}
export function giftNpc(prog,dayIndex){
  const npc=npcOfDay(dayIndex);
  let mats=0;
  if(typeof prog.materials==='number')mats=prog.materials;
  else if(prog.materials&&typeof prog.materials==='object')mats=Object.values(prog.materials).reduce((a,b)=>a+(+b||0),0);
  if(mats<5)return {ok:false,reason:'materials',npc,have:mats};
  if(typeof prog.materials==='number')prog.materials=mats-5;
  else{let left=5;for(const k of Object.keys(prog.materials)){const take=Math.min(left,+prog.materials[k]||0);prog.materials[k]-=take;left-=take;if(!left)break;}}
  prog.npcFriend=prog.npcFriend||{};prog.npcFriend[npc]=(prog.npcFriend[npc]||0)+15;
  return {ok:true,npc,friendship:prog.npcFriend[npc]};
}
const TIERS=[[50,200,0],[150,500,2],[300,1200,5],[600,3000,10]];
export function claimFriendshipReward(prog){
  const total=totalFriendship(prog);prog.friendTier=prog.friendTier||0;
  if(prog.friendTier>=TIERS.length)return {ok:false,reason:'done',total};
  const [need,gold,power]=TIERS[prog.friendTier];
  if(total<need)return {ok:false,reason:'need',total,need};
  prog.friendTier++;prog.gold=(prog.gold||0)+gold;prog.power=(prog.power||0)+power;
  return {ok:true,total,tier:prog.friendTier,gold,power};
}
export function auditNpcFriendshipV3718(){
  const p={gold:0,xp:0,materials:20,power:0};
  const t=talkNpc(p,0,'d1'),t2=talkNpc(p,0,'d1'),g=giftNpc(p,0);
  p.npcFriend[ASH_NPCS[0]]=60;
  const r=claimFriendshipReward(p);
  return {ok:t.ok&&!t2.ok&&g.ok&&r.ok&&p.gold===200&&p.materials===15,total:totalFriendship(p),gold:p.gold};
}
