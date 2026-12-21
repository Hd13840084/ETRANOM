export function houseCost(l){return 300+l*250;}
export function mountCost(l){return 200+l*150;}
export function upgradeCost(l){return 100+l*80;}
export function rentFor(l){return l*40;}
export function auditHomeFarmV2731(){return{ok:houseCost(0)===300&&mountCost(1)===350&&upgradeCost(2)===260&&rentFor(3)===120,features:9};}
