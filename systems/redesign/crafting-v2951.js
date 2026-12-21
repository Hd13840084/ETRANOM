export const RECIPES_V2951=[
 {id:'ash_blade',name:'تیغ خاکستر',materials:3,gold:40,power:6},
 {id:'purple_armor',name:'زره ارغوانی',materials:4,gold:60,defense:5},
 {id:'root_ring',name:'حلقه ریشه',materials:2,gold:30,power:3},
 {id:'fountain_cloak',name:'شنل فواره',materials:3,gold:50,defense:3},
];
export function auditCraftingV2951(){return {ok:RECIPES_V2951.length===4 && RECIPES_V2951.every(r=>r.materials>0),recipes:4};}
