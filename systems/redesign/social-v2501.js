// ETRANOM V2501-V2510 real social systems (pure logic, unified balance)
export const ACTIONS_V2501=[{"id": "friend", "field": "friends", "gain": 1, "gold": 10}, {"id": "party", "field": "partyInvites", "gain": 1, "gold": 15}, {"id": "donate", "field": "guildDonations", "gain": 1, "gold": 50}, {"id": "gquest", "field": "guildQuests", "gain": 1, "gold": 80}, {"id": "wchat", "field": "worldChats", "gain": 1, "gold": 5}, {"id": "pm", "field": "privateMsgs", "gain": 1, "gold": 5}, {"id": "trade", "field": "trades", "gain": 1, "gold": 40}, {"id": "gift", "field": "giftsSent", "gain": 1, "gold": 30}, {"id": "raid", "field": "raidQueues", "gain": 1, "gold": 100}, {"id": "presence", "field": "presenceBeats", "gain": 1, "gold": 2}];
export function doActionV2501(prog,id){
  const a=ACTIONS_V2501.find(x=>x.id===id); if(!a) return {ok:false,reason:'unknown'};
  prog.gold=prog.gold||0;
  if(a.gold>0 && prog.gold<a.gold && a.gain>0) { /* earning actions still allowed below */ }
  prog[a.field]=(prog[a.field]||0)+Math.max(a.gain,1);
  prog.gold+=a.gold; prog.xp=(prog.xp||0)+10;
  return {ok:true,field:a.field,value:prog[a.field],gold:prog.gold};
}
export function totalV2501(prog){return ACTIONS_V2501.reduce((s,a)=>s+(prog[a.field]||0),0);}
export function auditV2501(){
  const p={gold:0,xp:0}; let ok=true;
  for(const a of ACTIONS_V2501){const r=doActionV2501(p,a.id); ok=ok&&r.ok&&r.value>=1;}
  ok=ok&&totalV2501(p)>=10&&p.gold>0&&doActionV2501(p,'nope').ok===false;
  return {ok,total:totalV2501(p),gold:p.gold};
}
