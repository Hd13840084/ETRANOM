export function dungeonWaveV2921(wave){ return {wave, enemies: 2+wave, hp: 300+wave*220, xp: wave*40, gold: wave*30}; }
export function towerFloorV2921(floor){ const boss=floor%4===0; return {floor, boss, hp: Math.round((400+floor*260)*(boss?2.2:1)), xp: floor*(boss?90:35), gold: floor*(boss?70:25)}; }
export function auditAdventureV2921(){
  const ok = dungeonWaveV2921(6).hp>dungeonWaveV2921(1).hp && towerFloorV2921(20).boss && !towerFloorV2921(19).boss && towerFloorV2921(20).hp>towerFloorV2921(4).hp;
  return {ok, dungeonWaves:6, towerFloors:20, ruinsStages:5};
}
