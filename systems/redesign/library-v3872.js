// ETRANOM V3872-V3880 ancient library books study
export const BOOKS=[
 ['کتاب جنگل سوخته',1,50,80,1],
 ['کتاب کوهستان برفی',11,150,200,2],
 ['کتاب بیابان شن‌خفته',21,300,400,2],
 ['کتاب باتلاق تاریک',31,500,700,3],
 ['کتاب سرزمین نفرین‌شده',41,800,1100,3],
 ['کتاب قلعه تاریک نهایی',91,2500,4000,6]
];
export function readBook(prog,i){
  if(i<0||i>=BOOKS.length)return {ok:false,reason:'kind'};
  prog.booksRead=prog.booksRead||{};
  if(prog.booksRead[i])return {ok:false,reason:'done'};
  const b=BOOKS[i];
  if((prog.level||1)<b[1])return {ok:false,reason:'level',need:b[1]};
  if((prog.gold||0)<b[2])return {ok:false,reason:'gold',need:b[2]};
  prog.gold-=b[2];prog.xp=(prog.xp||0)+b[3];prog.power=(prog.power||0)+b[4];
  prog.booksRead[i]=true;prog.knowledge=(prog.knowledge||0)+1;
  return {ok:true,name:b[0],xp:b[3],power:b[4]};
}
export function study(prog,day){
  prog.studyDone=prog.studyDone||{};
  if(prog.studyDone[day])return {ok:false,reason:'done'};
  const xp=50+(prog.knowledge||0)*25;
  prog.studyDone[day]=true;prog.xp=(prog.xp||0)+xp;prog.studies=(prog.studies||0)+1;
  return {ok:true,xp};
}
export function auditLibraryV3872(){
  const p={gold:1000,xp:0,power:0,level:25};
  const a=readBook(p,0),b=readBook(p,2),c=readBook(p,5),d=study(p,'2026-12-21'),e=study(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&!c.ok&&c.reason==='level'&&d.ok&&d.xp===100&&!e.ok&&p.power===3&&p.knowledge===2,power:p.power,knowledge:p.knowledge};
}
