/* v280 movement/FPS root fix: low-FPS catch-up capped in index frame
   loop (dt<=.12, <=7 steps, excess discarded) so joystick/key release
   cannot overshoot to stable/west wall/gate roof. Input cleared on
   pointerup/cancel/lost capture/blur/hidden. Canvas budget 460k,
   start perfScale by cores, env radius capped. */
window.__movementFps280={dtCap:.12,maxSteps:7,walk:262,run:390,
  brake:2800,canvasBudget:460000,inputClear:['pointerup','pointercancel',
  'lostpointercapture','blur','visibilitychange']};
/* labels always RTL readable, never mirrored by sprite scale */
const _label280=label;
label=function(px,py,text,acc,size,noStack){
  x.save();x.direction='rtl';x.textAlign='center';
  _label280(px,py,text,acc,size,noStack);x.restore()};
