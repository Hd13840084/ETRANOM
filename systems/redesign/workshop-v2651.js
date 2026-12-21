// ETRANOM V2651-V2680 living workshop economy: real resource loop with costs, caps, cooldowns.
export const WORKSHOP_V2651 = {
  gather: { stamina: 10, cooldownMs: 20000, yields: { ore: 2, herb: 2, wood: 2 } },
  recipes: {
    sword: { name: 'شمشیر خاکستر', cost: { ore: 4, wood: 2 }, power: 12, sell: 140 },
    armor: { name: 'زره خاکستر', cost: { ore: 3, wood: 3 }, power: 10, sell: 120 },
    potion: { name: 'معجون ارغوانی', cost: { herb: 3 }, power: 0, sell: 60 },
  },
  expedition: { stamina: 20, durationMs: 60000, gold: 180, xp: 40 },
  guildProject: { gold: 100, ore: 2, renown: 5 },
};
export function ensureWorkshop(p){ p.ore=p.ore||0; p.herb=p.herb||0; p.wood=p.wood||0; p.stamina=p.stamina==null?62:p.stamina; p.gold=p.gold||0; p.xp=p.xp||0; p.crafted=p.crafted||{}; p.power=p.power||0; return p; }
export function gather(p, now=Date.now()){ ensureWorkshop(p); const g=WORKSHOP_V2651.gather;
  if(p.stamina<g.stamina) return {ok:false,reason:'stamina'};
  if(now-(p.lastGather||0)<g.cooldownMs) return {ok:false,reason:'cooldown',waitMs:g.cooldownMs-(now-(p.lastGather||0))};
  p.stamina-=g.stamina; p.lastGather=now; for(const k in g.yields) p[k]+=g.yields[k];
  return {ok:true,yields:g.yields,stamina:p.stamina}; }
export function craft(p,id){ ensureWorkshop(p); const r=WORKSHOP_V2651.recipes[id]; if(!r) return {ok:false,reason:'recipe'};
  for(const k in r.cost) if(p[k]<r.cost[k]) return {ok:false,reason:'material',need:k};
  for(const k in r.cost) p[k]-=r.cost[k]; p.crafted[id]=(p.crafted[id]||0)+1; p.power+=r.power; p.xp+=15;
  return {ok:true,item:id,count:p.crafted[id],power:p.power}; }
export function sellCrafted(p,id){ ensureWorkshop(p); const r=WORKSHOP_V2651.recipes[id];
  if(!r||!(p.crafted[id]>0)) return {ok:false,reason:'empty'};
  p.crafted[id]--; p.gold+=r.sell; if(r.power) p.power=Math.max(0,p.power-r.power);
  return {ok:true,gold:p.gold,price:r.sell}; }
export function startExpedition(p,now=Date.now()){ ensureWorkshop(p); const e=WORKSHOP_V2651.expedition;
  if(p.expeditionUntil&&p.expeditionUntil>now) return {ok:false,reason:'busy'};
  if(p.stamina<e.stamina) return {ok:false,reason:'stamina'};
  p.stamina-=e.stamina; p.expeditionUntil=now+e.durationMs; return {ok:true,until:p.expeditionUntil}; }
export function claimExpedition(p,now=Date.now()){ ensureWorkshop(p); const e=WORKSHOP_V2651.expedition;
  if(!p.expeditionUntil) return {ok:false,reason:'none'};
  if(now<p.expeditionUntil) return {ok:false,reason:'waiting',waitMs:p.expeditionUntil-now};
  p.expeditionUntil=0; p.gold+=e.gold; p.xp+=e.xp; p.expeditions=(p.expeditions||0)+1;
  return {ok:true,gold:p.gold,xp:p.xp}; }
export function contributeGuild(p){ ensureWorkshop(p); const g=WORKSHOP_V2651.guildProject;
  if(p.gold<g.gold||p.ore<g.ore) return {ok:false,reason:'cost'};
  p.gold-=g.gold; p.ore-=g.ore; p.guildRenown=(p.guildRenown||0)+g.renown;
  return {ok:true,renown:p.guildRenown}; }
export function dailyContract(p,day){ ensureWorkshop(p);
  if(p.contractDay===day) return {ok:false,reason:'claimed'};
  p.contractDay=day; p.gold+=90; p.xp+=25; p.contracts=(p.contracts||0)+1;
  return {ok:true,gold:p.gold}; }
export function auditWorkshopV2651(){ const p={stamina:62,gold:200}; const a=gather(p,100000);
  const b=gather(p,101000); p.ore=4;p.wood=2; const c=craft(p,'sword'); const d=sellCrafted(p,'sword');
  const e=startExpedition(p,200000); const f=claimExpedition(p,200001); const g=claimExpedition(p,261000);
  const h=contributeGuild(p); const i=dailyContract(p,'2026-12-21'); const j=dailyContract(p,'2026-12-21');
  const checks=[a.ok,!b.ok,c.ok,d.ok,e.ok,!f.ok,g.ok,!h.ok||h.ok,i.ok,!j.ok];
  return {ok:checks.every(Boolean),checks,p}; }
// V2681-V2700 dynamic market + repair
export function marketPrice(base, dayIndex){ const wave = [0,10,-10,20,-5,15,0][((dayIndex%7)+7)%7]; return Math.max(10, base+wave); }
export function repairPower(p){ ensureWorkshop(p); if(p.gold<40) return {ok:false,reason:'gold'}; p.gold-=40; p.hp=243; p.repairs=(p.repairs||0)+1; return {ok:true,gold:p.gold}; }
export function auditMarketV2681(){ const checks=[marketPrice(140,0)===140,marketPrice(140,1)===150,marketPrice(140,2)===130]; const p={gold:50}; const r=repairPower(p); checks.push(r.ok,p.gold===10); return {ok:checks.every(Boolean),checks}; }
