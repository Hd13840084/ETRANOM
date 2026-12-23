/* v283 root-cause fix: assets/city-ground-r10-v249.js had a missing
   closing brace since v271 (wall-segment loop), so the whole file failed
   to parse. Since then the city fell back to the flat plate + building
   sprites doubled over it, settlement-ground-v250 and the v279 city
   collision/fade died at load on the undefined drawCityEntity, and
   region-ground-v251 threw on cityGroundAtlas in region scenes.
   The brace is restored in that file; this stage adds the remaining
   live-check fixes on top of the now-live tile ground/entities. */
/* gate arch fades whole when the hero passes behind it, so the hero is
   never seen standing on the gate roof; market stall gets its label. */
const _drawCityEntity283=drawCityEntity;
drawCityEntity=function(cell,px,py,w,h,rot){
  if((cell===6||cell===7)&&hero.y<py+18&&Math.abs(hero.x-px)<w*.92){ /* v290 gate/tower sprite fades across full width */
    x.save();x.globalAlpha=.60; /* v303 readable gate, hero visible */_drawCityEntity283(cell,px,py,w,h,rot);
    x.restore();return}
  _drawCityEntity283(cell,px,py,w,h,rot);
  if(cell===9&&scene==='city')label(px,py-h-16,'🏺 غرفه بازار رن','#ffd75e',21)};
window.__cityGroundSyntax283={braceFixed:true,gateFade:true,stallLabel:true,
  keyPulseMs:240,lightStartPerfScale:.62};
