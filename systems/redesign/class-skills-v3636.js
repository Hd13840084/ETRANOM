// ETRANOM V3636-V3644 class/spec/skills/talents live logic (unified stats)
export const SPECS_V3636=[{"id": "wizard_arcane_mage", "cls": "wizard", "classFa": "جادوگر", "nameFa": "آرکین‌میج"}, {"id": "wizard_elementalist", "cls": "wizard", "classFa": "جادوگر", "nameFa": "عنصرگرا"}, {"id": "wizard_warlock", "cls": "wizard", "classFa": "جادوگر", "nameFa": "وارلاک"}, {"id": "wizard_necromancer", "cls": "wizard", "classFa": "جادوگر", "nameFa": "نکرومنسر"}, {"id": "warrior_sword_ascetic", "cls": "warrior", "classFa": "جنگجو", "nameFa": "شمشیرزن زاهد"}, {"id": "warrior_iron_bastion", "cls": "warrior", "classFa": "جنگجو", "nameFa": "دژ آهنین"}, {"id": "warrior_chaos", "cls": "warrior", "classFa": "جنگجو", "nameFa": "آشوب"}, {"id": "warrior_apocalypse_harbinger", "cls": "warrior", "classFa": "جنگجو", "nameFa": "منادی آخرالزمان"}, {"id": "assassin_1", "cls": "assassin", "classFa": "آدمکش", "nameFa": "سایه‌رو"}, {"id": "assassin_2", "cls": "assassin", "classFa": "آدمکش", "nameFa": "زهرنشان"}, {"id": "assassin_3", "cls": "assassin", "classFa": "آدمکش", "nameFa": "رقصنده تیغ"}, {"id": "assassin_4", "cls": "assassin", "classFa": "آدمکش", "nameFa": "شکارچی شب"}, {"id": "gunner_1", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "تیرانداز دوربرد"}, {"id": "gunner_2", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "مهندس باروت"}, {"id": "gunner_3", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "آتش‌بار"}, {"id": "gunner_4", "cls": "gunner", "classFa": "تفنگدار", "nameFa": "شکارچی متحرک"}, {"id": "monk_1", "cls": "monk", "classFa": "راهب", "nameFa": "مشت آهنین"}, {"id": "monk_2", "cls": "monk", "classFa": "راهب", "nameFa": "راه سالک"}, {"id": "monk_3", "cls": "monk", "classFa": "راهب", "nameFa": "رقص باد"}, {"id": "monk_4", "cls": "monk", "classFa": "راهب", "nameFa": "نگهبان آرامش"}, {"id": "paladin_1", "cls": "paladin", "classFa": "پالادین", "nameFa": "سوگند سپیده"}, {"id": "paladin_2", "cls": "paladin", "classFa": "پالادین", "nameFa": "سپر عهد"}, {"id": "paladin_3", "cls": "paladin", "classFa": "پالادین", "nameFa": "داور آتش"}, {"id": "paladin_4", "cls": "paladin", "classFa": "پالادین", "nameFa": "پاسدار سپیده‌دم"}, {"id": "priest_1", "cls": "priest", "classFa": "کشیش", "nameFa": "شفابخش"}, {"id": "priest_2", "cls": "priest", "classFa": "کشیش", "nameFa": "سرودخوان"}, {"id": "priest_3", "cls": "priest", "classFa": "کشیش", "nameFa": "اعتراف‌گیر"}, {"id": "priest_4", "cls": "priest", "classFa": "کشیش", "nameFa": "حافظ آستان"}, {"id": "ranger_1", "cls": "ranger", "classFa": "رنجر", "nameFa": "ردیاب جنگل"}, {"id": "ranger_2", "cls": "ranger", "classFa": "رنجر", "nameFa": "شاهین‌بان"}, {"id": "ranger_3", "cls": "ranger", "classFa": "رنجر", "nameFa": "نگهبان گذرگاه"}, {"id": "ranger_4", "cls": "ranger", "classFa": "رنجر", "nameFa": "شکارچی هیولا"}, {"id": "shaman_1", "cls": "shaman", "classFa": "شمن", "nameFa": "پژواک‌خوان"}, {"id": "shaman_2", "cls": "shaman", "classFa": "شمن", "nameFa": "پاسدار توتم"}, {"id": "shaman_3", "cls": "shaman", "classFa": "شمن", "nameFa": "آذرشمن"}, {"id": "shaman_4", "cls": "shaman", "classFa": "شمن", "nameFa": "شمن ژرفا"}, {"id": "summoner_1", "cls": "summoner", "classFa": "احضارگر", "nameFa": "پیمان‌نویس"}, {"id": "summoner_2", "cls": "summoner", "classFa": "احضارگر", "nameFa": "جانورپیوند"}, {"id": "summoner_3", "cls": "summoner", "classFa": "احضارگر", "nameFa": "شکاف‌گشا"}, {"id": "summoner_4", "cls": "summoner", "classFa": "احضارگر", "nameFa": "فرمانروای ارواح"}, {"id": "ash_warden_1", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "داس‌دار خاکستر", "hidden": true}, {"id": "ash_warden_2", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "نگهبان دروازه", "hidden": true}, {"id": "ash_warden_3", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "شعله‌بان ارغوانی", "hidden": true}, {"id": "ash_warden_4", "cls": "ash_warden", "classFa": "نگهبان خاکستر", "nameFa": "وارث ویرانه", "hidden": true}, {"id": "dragon_heir_1", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "خون اژدها", "hidden": true}, {"id": "dragon_heir_2", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "بال خاکستر", "hidden": true}, {"id": "dragon_heir_3", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "نفس گدازه", "hidden": true}, {"id": "dragon_heir_4", "cls": "dragon_heir", "classFa": "وارث اژدها", "nameFa": "پادشاه بال‌دار", "hidden": true}, {"id": "ruin_prophet_1", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "صدای ویرانه", "hidden": true}, {"id": "ruin_prophet_2", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "چشم باستان", "hidden": true}, {"id": "ruin_prophet_3", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "زبان سنگ", "hidden": true}, {"id": "ruin_prophet_4", "cls": "ruin_prophet", "classFa": "پیامبر ویرانه", "nameFa": "وارث مهر", "hidden": true}];
export const SKILL_NAMES_V3636=["ضربه آغازین", "چرخش نبرد", "موج قدرت", "نگهبان روح", "شکاف زره", "آتش ارغوانی", "سایه‌ضربه", "غرش خاکستر", "مهر نهایی", "افسانه زنده"];
export function skillDamage(level,power,skillIdx){return Math.round((24+level*4+power)*(1+skillIdx*0.18));}
export function learnSkill(prog,idx){
  prog.skillsLearned=prog.skillsLearned||0;
  if(idx!==prog.skillsLearned) return {ok:false,reason:'order'};
  if(idx>=10) return {ok:false,reason:'max'};
  const cost=50*(idx+1);
  if((prog.gold||0)<cost) return {ok:false,reason:'gold',cost};
  prog.gold-=cost; prog.skillsLearned++; prog.power=(prog.power||0)+3+idx;
  return {ok:true,cost,power:prog.power};
}
export function chooseSpec(prog,specId){
  const s=SPECS_V3636.find(x=>x.id===specId);
  if(!s) return {ok:false,reason:'unknown'};
  if(s.hidden && !prog.ashWarden && s.cls==='ash_warden') return {ok:false,reason:'locked'};
  if(s.hidden && s.cls!=='ash_warden' && (prog.level||1)<50) return {ok:false,reason:'level50'};
  prog.specId=s.id; prog.specName=s.nameFa; prog.className=s.classFa;
  return {ok:true,spec:s};
}
export function spendTalent(prog,kind){
  prog.talentPoints=prog.talentPoints??(prog.level||1);
  if(prog.talentPoints<=0) return {ok:false,reason:'points'};
  prog.talentPoints--;
  if(kind==='power') prog.power=(prog.power||0)+2;
  else if(kind==='defense') prog.defense=(prog.defense||0)+2;
  else prog.maxHp=(prog.maxHp||243)+15;
  prog.talentsSpent=(prog.talentsSpent||0)+1;
  return {ok:true,left:prog.talentPoints};
}
export function auditClassV3636(){
  const p={level:50,gold:10000,xp:0,power:0,ashWarden:true};
  const c1=chooseSpec(p,'gunner_2'); const c2=chooseSpec(p,'ash_warden_1');
  let learned=0; for(let i=0;i<10;i++) if(learnSkill(p,i).ok) learned++;
  const t=spendTalent(p,'power');
  const dmg=[0,9].map(i=>skillDamage(50,p.power,i));
  const ok=SPECS_V3636.length===52&&c1.ok&&c2.ok&&learned===10&&t.ok&&dmg[1]>dmg[0];
  return {ok,specs:SPECS_V3636.length,learned,power:p.power,dmg};
}
