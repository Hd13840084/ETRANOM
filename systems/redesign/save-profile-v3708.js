// ETRANOM V3708-V3716 cloud save stamp, profile score, settings, backup code
export function profileScore(prog){
  return (prog.level||1)*100+(prog.wins||0)*10+(prog.bossKills||0)*100+(prog.gold||0)+(prog.power||0)*20;
}
export function cloudSaveStamp(prog,now){
  prog.cloudSavedAt=now; prog.cloudSaves=(prog.cloudSaves||0)+1;
  return {ok:true,at:now,saves:prog.cloudSaves,score:profileScore(prog)};
}
export function toggleSound(prog){
  prog.sound=prog.sound===false?true:false;
  return {ok:true,sound:prog.sound};
}
export function backupCode(prog){
  const raw=[prog.level||1,prog.gold||0,prog.wins||0,prog.power||0,prog.region||1].join('-');
  let h=0; for(const ch of raw) h=(h*31+ch.charCodeAt(0))>>>0;
  prog.backupCode='ETR-'+h.toString(36).toUpperCase();
  return {ok:true,code:prog.backupCode};
}
export function auditSaveProfileV3708(){
  const p={level:10,gold:500,wins:20,bossKills:2,power:30,region:1};
  const s=cloudSaveStamp(p,123),t=toggleSound(p),b=backupCode(p);
  return {ok:s.ok&&t.sound===false&&b.code.startsWith('ETR-')&&s.score===2600,score:s.score,code:b.code};
}
