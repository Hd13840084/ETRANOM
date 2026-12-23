/* v780-v784 house server-state read + market expiry sweep.
   SQL database/etranom-house-market-v784.sql must run once in Supabase;
   until then both RPCs fail soft (no local state invented, no spend).
   Rich-city v291 NOT applied; settlement interiors v721 applied. */
(function(){
  /* v780-v781: after plots load, read authoritative house build state
     from the server (plot type, build stage, delivered materials) so a
     stale local/cloud mirror can never resurrect a finished/empty plot. */
  const _load784=loadOutsidePlots;
  let stateFlight784=null;
  loadOutsidePlots=function(){
    const p=Promise.resolve(_load784()).catch(()=>{});
    if(supabase&&currentUser&&!stateFlight784){
      const uid502=accountId502();
      stateFlight784=(async()=>{
        try{
          const {data,error}=await supabase.rpc('etranom_house_state_v784');
          if(error||!data||!accountCurrent502(uid502))return;
          if(!data.plot){S.plot=null;S.houseBuild=null;return}
          S.plot={district:data.plot.district,plot:data.plot.plot,
            type:Math.max(0,Math.min(20,Math.floor(+data.plot.house_type)||0))};
          if(data.build){
            S.houseBuild={district:data.build.district,plot:data.build.plot,
              type:data.build.house_type,stage:data.build.stage,
              delivered:data.delivered||{},complete:!!data.build.complete};
          }else if(!S.plot.type){
            S.houseBuild={district:S.plot.district,plot:S.plot.plot,type:0,
              stage:5,delivered:{},complete:true};
          }
          if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
        }catch(e){/* SQL v784 not run yet: keep mirror, invent nothing */}
        finally{stateFlight784=null}
      })();
    }
    return p;
  };
  /* v782: opening the market sweeps expired listings once per session;
     escrow returns to sellers server-side, per-row isolated. */
  let swept784=false;
  if(typeof showMarket==='function'){
    const _showMarket784=showMarket;
    showMarket=async function(...a){
      if(!swept784&&supabase&&currentUser){
        swept784=true;
        try{await supabase.rpc('etranom_market_expire_v784')}
        catch(e){/* SQL v784 pending: listings still show expired tag */}
      }
      return _showMarket784.apply(this,a);
    };
  }
  window.__auditFixes784={badgeInstantMeta:true,cloudFpsFloor22:true,
    houseStateServerRead:true,marketExpirySweep:true,adjustCaps:true,
    sqlV784:'database/etranom-house-market-v784.sql',
    richCityV291Applied:false,extraButton:false};
})();
