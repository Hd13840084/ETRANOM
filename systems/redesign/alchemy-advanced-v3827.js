// ETRANOM V3827-V3835 advanced alchemy brews
export const BREWS=[
 ['اکسیر قدرت',3,2,'power',2],
 ['اکسیر تجربه',2,0,'xp',150],
 ['معجون جان بزرگ',1,1,'heal',0],
 ['سم شکار هیولا',0,3,'power',1]
];
export function brew(prog,kind){
  if(kind<0||kind>=BREWS.length)return {ok:false,reason:'kind'};
  const b=BREWS[kind];
  if((prog.herbs||0)<b[1]||(prog.materials||0)<b[2])return {ok:false,reason:'ingredients',herbs:b[1],materials:b[2]};
  prog.herbs-=b[1];prog.materials-=b[2];prog.brews=(prog.brews||0)+1;
  if(b[3]==='power')prog.power=(prog.power||0)+b[4];
  else if(b[3]==='xp')prog.xp=(prog.xp||0)+b[4];
  else prog.hp=prog.maxHp||243;
  return {ok:true,name:b[0],effect:b[3],amount:b[4],brews:prog.brews};
}
export function auditAlchemyV3827(){
  const p={herbs:6,materials:6,power:0,xp:0,hp:10,maxHp:243};
  const a=brew(p,0),b=brew(p,1),c=brew(p,2),d=brew(p,3),e=brew(p,0);
  return {ok:a.ok&&b.ok&&c.ok&&d.ok&&!e.ok&&p.power===3&&p.xp===150&&p.hp===243&&p.brews===4,power:p.power};
}
