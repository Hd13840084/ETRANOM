/* ETRANOM V4201-V4230 RPG depth logic: walk-in doors, objective arrow, walk-over spots. Original ash-purple. */
export const DOORS=[[.50,.34,'north-gate'],[.18,.40,'inn'],[.82,.40,'smith'],[.15,.62,'alchemy'],[.85,.68,'guild'],[.50,.72,'clinic'],[.32,.66,'enchanter'],[.68,.66,'shrine'],[.22,.80,'stable'],[.78,.80,'market']];
export function objectiveTarget(p,prog){
 if(!p||!p.inside)return prog&&prog.wins>=3?[.50,.34]:[.85,.68];
 if(p.inside==='region')return[.92,.50];
 return[.50,.92];
}
export function arrowDegrees(p,target){return Math.round(Math.atan2(target[0]-p.x,-(target[1]-p.y))*180/Math.PI);}
export function nearestDoor(p){
 let best=null,bd=1e9;
 for(const d of DOORS){const dist=Math.hypot(p.x-d[0],p.y-d[1]);if(dist<bd){bd=dist;best=d[2];}}
 return{door:best,distance:bd};
}
export function audit(){
 const p={x:.5,y:.58,inside:null};
 const ok=DOORS.length===10&&nearestDoor(p).door==='clinic'&&arrowDegrees(p,[.5,.34])===0&&objectiveTarget(p,{wins:3})[1]===.34;
 return{ok,doors:DOORS.length,nearest:nearestDoor(p).door};
}
