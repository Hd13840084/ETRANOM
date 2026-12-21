export const REGIONS_V3613=[{"name": "جنگل سوخته", "min": 1, "max": 10}, {"name": "کوهستان برفی", "min": 11, "max": 20}, {"name": "بیابان شن‌خفته", "min": 21, "max": 30}, {"name": "باتلاق تاریک", "min": 31, "max": 40}, {"name": "سرزمین نفرین‌شده", "min": 41, "max": 50}, {"name": "سرزمین باستانی", "min": 51, "max": 60}, {"name": "جنگل ژرف", "min": 61, "max": 70}, {"name": "آتشفشان", "min": 71, "max": 80}, {"name": "سرزمین یخی", "min": 81, "max": 90}, {"name": "قلعه تاریک نهایی", "min": 91, "max": 100}];
export function canTravelV3613(level,region){return level>=region.min;}
export function nextObjectiveV3614(p){
 if((p.wins||0)<3)return '۳ نبرد در جنگل سوخته ببر ('+(p.wins||0)+'/۳)';
 if((p.bountiesDone||0)<1)return 'یک شکار جایزه‌دار انجام بده';
 if((p.contractsDone||0)<1)return 'یک قرارداد NPC تمام کن';
 if((p.level||1)<11)return 'به سطح ۱۱ برس تا کوهستان برفی باز شود (سطح '+(p.level||1)+')';
 return 'به منطقه بعدی سفر کن و باس آن را شکست بده';
}
export function auditV3612(){return{ok:REGIONS_V3613.length===10&&canTravelV3613(1,REGIONS_V3613[0])&&!canTravelV3613(1,REGIONS_V3613[1])&&nextObjectiveV3614({wins:0}).length>0,regions:10};}
