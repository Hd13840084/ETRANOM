/* v1437 sky pill place-cache (no per-second layout thrash) + pace cap.
   Live v1434 west window indoors: pill not seen. It sat fixed
   top:118px right:8px, exactly under the right quick-button
   column / minimap cluster, z-index 60. Fix: anchor the pill
   to the live #mini rect (below minimap, clamped on-screen),
   z-index 999, visibility/opacity forced, re-appended to body
   every tick if detached, 1s tick. Only while appeared, every
   scene except sky, no extra button, no SQL.
   FPS pace in main is adaptive by measured FPS. */
(function(){
  const NAMES=['شمال','شرق','جنوب','غرب'];
  function orbit(now){
    const t=(now||Date.now())-Date.UTC(2026,11,25,0,0,0);
    const cy=Math.floor(t/5400000),ph=t-cy*5400000;
    return{active:ph<900000,side:((cy%4)+4)%4,
      remain:ph<900000?900000-ph:5400000-ph};
  }
  let pill=null,lastText='',lastPlaceKey='';
  function ensure(){
    if(!pill)pill=document.createElement('div');
    pill.id='skyPill1434';
    if(pill.parentNode!==document.body)document.body.appendChild(pill);
    return pill;
  }
  function place(el){
    let top=118,left=null;
    try{
      const mini=document.getElementById('mini');
      if(mini){const r=mini.getBoundingClientRect();
        if(r.width>0){top=Math.round(r.bottom+6);
          left=Math.round(Math.min(Math.max(6,r.left),
            Math.max(6,innerWidth-170)))}}
    }catch(_){}
    el.style.cssText='position:fixed;top:'+top+'px;'+
      (left===null?'right:8px;':'left:'+left+'px;')+
      'z-index:999;visibility:visible;opacity:1;'+
      'background:rgba(44,33,69,.97);color:#efe8ff;'+
      'border:2px solid #c9b8ff;border-radius:12px;'+
      'padding:5px 10px;font:900 13px Vazirmatn,Tahoma;'+
      'pointer-events:none;display:block;direction:rtl;'+
      'text-align:center;white-space:nowrap';
  }
  function tick(){
    try{
      const o=orbit();
      const show=o.active&&(typeof scene==='undefined'||scene!=='sky')&&
        !!window.__entered1272;
      const el=ensure();
      if(!show){if(el.style.display!=='none')el.style.display='none';
        lastText='';lastPlaceKey='';return{active:o.active,shown:false}}
      const mins=Math.max(1,Math.ceil(o.remain/60000));
      const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
      const text='جزیرهٔ '+NAMES[o.side]+' • '+fa(mins)+' دقیقه';
      const pk=text+'|'+innerWidth+'x'+innerHeight;
      if(text!==lastText){el.textContent=text;lastText=text}
      if(pk!==lastPlaceKey){lastPlaceKey=pk;place(el)} /* v1437 getBoundingClientRect+cssText every 1s forced layout/style recalc; only on minute/resize change */
      return{active:true,shown:true,side:o.side,mins,text,
        top:el.style.top,left:el.style.left,z:el.style.zIndex};
    }catch(_){return{active:false,shown:false}}
  }
  tick();
  setInterval(tick,1000);
  window.__skyFpsCombat1437={orbit,tick,skyPill:true,
    anchoredToMinimap:true,adaptivePace:true,
    indoorIndicator:true,extraButton:false,newSql:false};
  window.__skyFpsCombat1436=window.__skyFpsCombat1437;
})();
