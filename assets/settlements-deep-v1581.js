/* v1582 settlements: night lights are Eron's own photo lights exactly
   (assets/photo-lights-v1582.js, extracted core/colour/halo/pool/
   reflection/crystal/window/lamp/torch/fire). This layer only darkens
   the scene to the photo's complete dark and keeps physical lamp posts
   visible by day. No fabricated blurry glow, no invented moon/stars/
   fireflies. Same 10-minute clock. No extra button, no SQL. */
(function(){
 if(typeof drawSettlement!=='function')return;
 const prev=drawSettlement;
 function hour(){return window.__gameHour1580!==undefined?window.__gameHour1580:((Date.now()/1000)%1800)/1800*24}
 function dark(h){if(h>=19.5||h<5)return 1;if(h>=18)return (h-18)/1.5;if(h<6.5)return 1-(h-5)/1.5;return 0}
 function lampPost(x,y){x.fillStyle='rgba(24,20,28,0.92)';x.fillRect(x-2.5,y-58,5,58);
   x.fillRect(x-9,y-72,18,16);x.fillStyle='rgba(190,200,215,0.75)';x.fillRect(x-6,y-69,12,10)}
 drawSettlement=function(cam){
  prev(cam);
  if(!SETTLEMENTS[scene])return;
  const st=SETTLEMENTS[scene],h=hour(),d=dark(h);
  const vw=(cam&&cam.viewW)||1600,vh=(cam&&cam.viewH)||1200;
  const camX=cam&&cam.x!=null?cam.x:hero.x,camY=cam&&cam.y!=null?cam.y:hero.y;
  if(d>0.02){x.fillStyle='rgba(5,7,28,'+((d<1?0.44*d:0.14))+')';
    x.fillRect(camX-vw/2-80,camY-vh/2-80,vw+160,vh+160)}
  if(d<=0.03){for(const b of st.buildings){lampPost(b.x-150,b.y+30);lampPost(b.x+150,b.y+30)}
    if(st.center){lampPost(st.center[0]-170,st.center[1]+40);lampPost(st.center[0]+170,st.center[1]+40)}
    if(st.gate){lampPost(st.gate[0]-90,st.gate[1]+60);lampPost(st.gate[0]+90,st.gate[1]+60)}}
  window.__settlementsDeep1581={scene,buildings:st.buildings.length,lamps:0,windows:0,
   dark:d,hour:h,photoLights:true,extraButton:false,newSql:false};
 };
})();
