/* v1434 sky indicator indoors + sustained FPS + combat audit.
   Live v1433 west window: checker inside Ren market saw no sky
   indicator although base drawMini paints the plate — minimap is
   small/circular-clipped and repaint-gated, so the sign is easy to
   miss indoors. Fix: a small DOM pill under the minimap, only
   while the island is appeared, every scene except sky itself,
   updated on minute change (write-on-change, no per-frame DOM).
   FPS: paint pace raised 15Hz->20Hz in main (smoother living
   animation, still bounded composite). No extra button, no SQL. */
(function(){
  const NAMES=['شمال','شرق','جنوب','غرب'];
  function orbit(now){
    const t=(now||Date.now())-Date.UTC(2026,11,25,0,0,0);
    const cy=Math.floor(t/5400000),ph=t-cy*5400000;
    return{active:ph<900000,side:((cy%4)+4)%4,
      remain:ph<900000?900000-ph:5400000-ph};
  }
  let pill=null,lastText='';
  function ensure(){
    if(pill&&pill.isConnected)return pill;
    pill=document.createElement('div');
    pill.id='skyPill1434';
    pill.style.cssText='position:fixed;top:118px;right:8px;z-index:60;'+
      'background:rgba(44,33,69,.94);color:#e6dcff;border:2px solid #c9b8ff;'+
      'border-radius:12px;padding:5px 10px;font:900 13px Vazirmatn,Tahoma;'+
      'pointer-events:none;display:none;direction:rtl;text-align:center';
    document.body.appendChild(pill);
    return pill;
  }
  function tick(){
    try{
      const o=orbit();
      const show=o.active&&(typeof scene==='undefined'||scene!=='sky')&&
        !!window.__entered1272;
      const el=ensure();
      if(!show){if(el.style.display!=='none')el.style.display='none';
        lastText='';return{active:o.active,shown:false}}
      const mins=Math.max(1,Math.ceil(o.remain/60000));
      const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
      const text='جزیرهٔ '+NAMES[o.side]+' • '+fa(mins)+' دقیقه';
      if(text!==lastText){el.textContent=text;lastText=text}
      if(el.style.display!=='block')el.style.display='block';
      return{active:true,shown:true,side:o.side,mins,text};
    }catch(_){return{active:false,shown:false}}
  }
  tick();
  setInterval(tick,5000);
  window.__skyFpsCombat1434={orbit,tick,skyPill:true,
    paceHz:20,indoorIndicator:true,extraButton:false,newSql:false};
})();
