// ETRANOM V3663-V3671 main story chapters, side stories, secret missions, hidden powers
export const CHAPTERS=['سوگند خاکستر','ریشه‌های تباه','برف و سکوت','شن‌خفته','باتلاق تاریک','نفرین کهن','ویرانه باستان','جنگل ژرف','گدازه و خاکستر','قلعه تاریک نهایی'];
export function advanceChapter(prog){
  const ch=prog.storyChapter||0;
  if(ch>=10) return {ok:false,reason:'done'};
  const need=ch*10+1;
  if((prog.level||1)<need) return {ok:false,reason:'level',need};
  prog.storyChapter=ch+1;
  const gold=100+ch*50, xp=60+ch*20;
  prog.gold=(prog.gold||0)+gold; prog.xp=(prog.xp||0)+xp;
  return {ok:true,chapter:prog.storyChapter,name:CHAPTERS[ch],gold,xp};
}
export function secretMission(prog){
  const stage=prog.secretStage||0;
  if(stage>=30) return {ok:false,reason:'done'};
  const need=(stage+1)*2;
  if((prog.wins||0)<need) return {ok:false,reason:'wins',need};
  prog.secretStage=stage+1; prog.power=(prog.power||0)+1;
  prog.gold=(prog.gold||0)+40+stage*5;
  return {ok:true,stage:prog.secretStage,power:prog.power};
}
export function hiddenPower(prog){
  if(prog.hiddenPower) return {ok:false,reason:'owned'};
  if((prog.bossKills||0)<1) return {ok:false,reason:'boss'};
  if((prog.storyChapter||0)<1) return {ok:false,reason:'story'};
  prog.hiddenPower='فرزند خاکستر'; prog.power=(prog.power||0)+5;
  return {ok:true,power:prog.power};
}
export function auditStorySecretV3663(){
  const p={level:25,gold:0,xp:0,wins:10,bossKills:1};
  const a=advanceChapter(p),b=advanceChapter(p),c=advanceChapter(p);
  const s=secretMission(p),h=hiddenPower(p);
  return {ok:a.ok&&b.ok&&c.ok&&p.storyChapter===3&&s.ok&&h.ok&&p.power===6,chapter:p.storyChapter,gold:p.gold,power:p.power};
}
