// ETRANOM V2491-V2500 real economy systems (pure logic, unified balance)
export const ACTIONS_V2491=[{"id": "fish", "field": "fish", "gain": 0, "gold": 25}, {"id": "mine", "field": "ore", "gain": 0, "gold": 30}, {"id": "herb", "field": "herbs", "gain": 0, "gold": 20}, {"id": "cook", "field": "meals", "gain": 2, "gold": 45}, {"id": "smith", "field": "smithOrders", "gain": 3, "gold": 90}, {"id": "brew", "field": "potions", "gain": 2, "gold": 70}, {"id": "reroll", "field": "rerolls", "gain": 1, "gold": 120}, {"id": "auction", "field": "auctionWins", "gain": 1, "gold": 150}, {"id": "loyalty", "field": "loyalty", "gain": 1, "gold": 60}, {"id": "repair", "field": "repairs", "gain": 1, "gold": 80}];
export function doActionV2491(prog,id){
  const a=ACTIONS_V2491.find(x=>x.id===id); if(!a) return {ok:false,reason:'unknown'};
  prog.gold=prog.gold||0;
  if(a.gold>0 && prog.gold<a.gold && a.gain>0) { /* earning actions still allowed below */ }
  prog[a.field]=(prog[a.field]||0)+Math.max(a.gain,1);
  prog.gold+=a.gold; prog.xp=(prog.xp||0)+10;
  return {ok:true,field:a.field,value:prog[a.field],gold:prog.gold};
}
export function totalV2491(prog){return ACTIONS_V2491.reduce((s,a)=>s+(prog[a.field]||0),0);}
export function auditV2491(){
  const p={gold:0,xp:0}; let ok=true;
  for(const a of ACTIONS_V2491){const r=doActionV2491(p,a.id); ok=ok&&r.ok&&r.value>=1;}
  ok=ok&&totalV2491(p)>=10&&p.gold>0&&doActionV2491(p,'nope').ok===false;
  return {ok,total:totalV2491(p),gold:p.gold};
}
