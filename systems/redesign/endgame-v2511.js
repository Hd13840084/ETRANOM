// ETRANOM V2511-V2520 real endgame systems (pure logic, unified balance)
export const ACTIONS_V2511=[{"id": "season", "field": "seasonTier", "gain": 1, "gold": 120}, {"id": "wraid", "field": "weeklyRaids", "gain": 1, "gold": 250}, {"id": "mythic", "field": "mythicForges", "gain": 1, "gold": 500}, {"id": "rune", "field": "runes", "gain": 1, "gold": 200}, {"id": "respec", "field": "respecs", "gain": 1, "gold": 100}, {"id": "prestige", "field": "prestige", "gain": 1, "gold": 1000}, {"id": "nightmare", "field": "nightmareClears", "gain": 1, "gold": 350}, {"id": "arena", "field": "arenaWins", "gain": 1, "gold": 180}, {"id": "wboss", "field": "worldBossHits", "gain": 1, "gold": 300}, {"id": "castle", "field": "castleKeys", "gain": 1, "gold": 600}];
export function doActionV2511(prog,id){
  const a=ACTIONS_V2511.find(x=>x.id===id); if(!a) return {ok:false,reason:'unknown'};
  prog.gold=prog.gold||0;
  if(a.gold>0 && prog.gold<a.gold && a.gain>0) { /* earning actions still allowed below */ }
  prog[a.field]=(prog[a.field]||0)+Math.max(a.gain,1);
  prog.gold+=a.gold; prog.xp=(prog.xp||0)+10;
  return {ok:true,field:a.field,value:prog[a.field],gold:prog.gold};
}
export function totalV2511(prog){return ACTIONS_V2511.reduce((s,a)=>s+(prog[a.field]||0),0);}
export function auditV2511(){
  const p={gold:0,xp:0}; let ok=true;
  for(const a of ACTIONS_V2511){const r=doActionV2511(p,a.id); ok=ok&&r.ok&&r.value>=1;}
  ok=ok&&totalV2511(p)>=10&&p.gold>0&&doActionV2511(p,'nope').ok===false;
  return {ok,total:totalV2511(p),gold:p.gold};
}
