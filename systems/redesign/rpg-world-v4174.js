// ETRANOM V4174-V4182 RPG world: movement-first gathering, fountain, markers. Original ash-purple logic.
export const GATHER_NODES=[
 {id:'herb1',kind:'herbs',x:.30,y:.50,amount:2,label:'🌿 گیاه خاکستر'},
 {id:'herb2',kind:'herbs',x:.58,y:.46,amount:2,label:'🌿 گیاه خاکستر'},
 {id:'ore1',kind:'ore',x:.42,y:.78,amount:2,label:'⛏ سنگ معدن'},
 {id:'mat1',kind:'materials',x:.74,y:.76,amount:3,label:'🪵 مواد جنگل'}
];
export const DOOR_MARKERS=[
 {id:'gate',x:.50,y:.30,label:'دروازه شمالی'},
 {id:'inn',x:.18,y:.36,label:'مسافرخانه'},
 {id:'smith',x:.82,y:.36,label:'آهنگری'},
 {id:'alchemy',x:.15,y:.60,label:'کیمیاگری'}
];
export function nearNode(pos,node,r=0.055){return !!pos&&pos.inside==='region'&&Math.abs(pos.x-node.x)<r&&Math.abs(pos.y-node.y)<r;}
export function collectNode(progress,node,now=Date.now()){
 progress.gatherNodes=progress.gatherNodes||{};
 if(now-(progress.gatherNodes[node.id]||0)<120000)return{ok:false,reason:'respawn'};
 progress.gatherNodes[node.id]=now;
 progress[node.kind]=(progress[node.kind]||0)+node.amount;
 progress.xp=(progress.xp||0)+12;
 return{ok:true,kind:node.kind,amount:node.amount};
}
export function fountainTick(progress,pos,now=Date.now()){
 if(!pos||pos.inside)return{ok:false};
 if(Math.abs(pos.x-.5)>.09||Math.abs(pos.y-.60)>.09)return{ok:false};
 if(now-(progress.fountainTickAt||0)<4000)return{ok:false,reason:'cooldown'};
 progress.fountainTickAt=now;
 progress.hp=Math.min(243,(progress.hp==null?243:progress.hp)+18);
 progress.mana=Math.min(196,(progress.mana==null?196:progress.mana)+12);
 return{ok:true,hp:progress.hp,mana:progress.mana};
}
export function auditRpgWorldV4174(){
 const p={hp:100,mana:50,herbs:0};
 const c=collectNode(p,GATHER_NODES[0],1000000);
 const again=collectNode(p,GATHER_NODES[0],1001000);
 const f=fountainTick(p,{x:.5,y:.60,inside:null},1010000);
 return{ok:c.ok&&!again.ok&&f.ok&&p.herbs===2&&p.hp===118,nodes:GATHER_NODES.length,doors:DOOR_MARKERS.length};
}
if(import.meta.url===`file://${process.argv[1]}`)console.log(auditRpgWorldV4174());
