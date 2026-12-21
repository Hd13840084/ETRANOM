export const REGIONS_V2891 = ["جنگل سوخته", "کوهستان برفی", "بیابان شن‌خفته", "باتلاق تاریک", "سرزمین نفرین‌شده", "سرزمین باستانی", "جنگل ژرف", "آتشفشان", "سرزمین یخی", "قلعه تاریک نهایی"];
export function regionUnlockedV2891(level, region){ return level >= (region-1)*10+1; }
export function zoneLevelsV2891(region, zone){ const base=(region-1)*10; return zone<=4 ? [base+zone*2-1, base+zone*2] : [base+zone+4, base+zone+4]; }
export function enemyStatsV2891(region, zone, kind){
  const lvl = zoneLevelsV2891(region, zone)[1];
  const mult = kind==='boss'?6 : kind==='mini'?3 : 1;
  return {level:lvl, maxHp: Math.round((120+lvl*45)*mult), attack: Math.round((8+lvl*2.2)*(kind==='boss'?1.8:kind==='mini'?1.4:1)), xp: Math.round(lvl*14*mult), gold: Math.round(lvl*9*mult)};
}
export function auditRegionTravelV2891(){
  const ok = REGIONS_V2891.length===10 && regionUnlockedV2891(1,1) && !regionUnlockedV2891(1,2)
    && zoneLevelsV2891(1,1).join()==='1,2' && zoneLevelsV2891(1,6).join()==='10,10'
    && zoneLevelsV2891(10,6).join()==='100,100'
    && enemyStatsV2891(1,6,'boss').maxHp > enemyStatsV2891(1,6,'mini').maxHp;
  return {ok, regions:REGIONS_V2891.length, zones:60};
}
