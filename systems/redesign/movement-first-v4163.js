/* V4163-V4171 movement-first logic: walk-in doors, monster bump, NPC talk, zone by walking */
export const WALK_DOORS=['guild','clinic','enchanter','shrine','stable','market'];
export const ZONES=['جنگل سوخته','بیشه خارزار','تپه‌های خاکستر','رود ورداش','دشت جنوبی','ویرانه‌های ریشه‌پوش'];
export function zoneByX(x){return Math.min(5,Math.max(0,Math.floor(x*6)));}
export function auditMovementV4163(){
  const ok=WALK_DOORS.length===6&&ZONES.length===6&&zoneByX(0)===0&&zoneByX(.5)===3&&zoneByX(.99)===5;
  return{ok,doors:WALK_DOORS.length,zones:ZONES.length};
}
if(import.meta.url===`file://${process.argv[1]}`)console.log(auditMovementV4163());
