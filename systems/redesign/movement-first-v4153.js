// V4153 movement-first rules: no travel buttons; walk to gate/door/NPC/monster, interact only when near.
export const NPC_POINTS=[['برام',.82,.42],['الا',.18,.42],['لیورا',.15,.68],['تورن',.85,.68],['نارا',.50,.72],['آمون',.32,.66],['سنا',.68,.66],['میرا',.22,.80],['آردن',.50,.34],['رن',.78,.80]];
export const MONSTER_POINTS=[['گرگ وحشی',.24,.58],['مرد مرده',.48,.66],['جادوگر مرده',.66,.58]];
export function moveContext(pos){
  if(!pos) return {interact:null,battle:null};
  const {x,y,inside}=pos;
  if(inside==='region'){
    const m=MONSTER_POINTS.find(m=>Math.abs(x-m[1])<.13&&Math.abs(y-m[2])<.13);
    if(m) return {interact:null,battle:'نبرد با '+m[0]};
    if(y>.78) return {interact:'برگشت به شهر خاکستر',battle:null};
    return {interact:null,battle:null};
  }
  if(inside){
    if(Math.abs(x-.72)<.16) return {interact:'تعامل با NPC',battle:null};
    if(y>.78) return {interact:'خروج از ساختمان',battle:null};
    return {interact:null,battle:null};
  }
  if(y<.42&&x>=.38&&x<=.62) return {interact:'ورود به جنگل سوخته',battle:null};
  if(y<.42&&x<.35) return {interact:'ورود به مسافرخانه الا',battle:null};
  if(y<.42&&x>.65) return {interact:'ورود به آهنگری برام',battle:null};
  if(y>=.42&&y<.65&&x<.30) return {interact:'ورود به کیمیاگری لیورا',battle:null};
  if(y>.80) return {interact:'ورود به آبادی',battle:null};
  const n=NPC_POINTS.find(n=>Math.abs(x-n[1])<.09&&Math.abs(y-n[2])<.09);
  if(n) return {interact:'گفتگو با '+n[0],battle:null};
  return {interact:null,battle:null};
}
export function auditMovementFirst(){
  const checks=[
    moveContext({x:.5,y:.35,inside:null}).interact==='ورود به جنگل سوخته',
    moveContext({x:.5,y:.58,inside:null}).interact===null,
    moveContext({x:.85,y:.68,inside:null}).interact==='گفتگو با تورن',
    moveContext({x:.24,y:.58,inside:'region'}).battle==='نبرد با گرگ وحشی',
    moveContext({x:.5,y:.85,inside:'smith'}).interact==='خروج از ساختمان',
    moveContext({x:.5,y:.40,inside:'region'}).battle===null,
  ];
  return {ok:checks.every(Boolean),checks:checks.length,passed:checks.filter(Boolean).length};
}
