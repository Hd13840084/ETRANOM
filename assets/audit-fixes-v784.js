/* v780-v784 house server-state read + market expiry sweep.
   SQL database/etranom-house-market-v784.sql must run once in Supabase;
   until then both RPCs fail soft (no local state invented, no spend).
   Rich-city v291 NOT applied; settlement interiors v721 applied. */
(function(){
  /* v780-v781: after plots load, read authoritative house build state
     from the server (plot type, build stage, delivered materials) so a
     stale local/cloud mirror can never resurrect a finished/empty plot. */
  const _load784=loadOutsidePlots;
  let stateFlight784=null,houseSig1250='',houseAt1250=0;
  loadOutsidePlots=function(){
    const p=Promise.resolve(_load784()).catch(()=>{});
    const sig1250=JSON.stringify([typeof outsidePlots!=='undefined'?outsidePlots:null,S.plot,S.houseBuild]);
    if(supabase&&currentUser&&!stateFlight784&&(sig1250!==houseSig1250||Date.now()-houseAt1250>300000)){houseSig1250=sig1250;houseAt1250=Date.now(); /* v1250 house-state only changed/5min */
      const uid502=accountId502();
      stateFlight784=(async()=>{
        try{
          let {data,error}=await supabase.rpc('etranom_house_state_v963');
          if(error){const fb=await supabase.rpc('etranom_house_state_v784');
            data=fb.data;error=fb.error}
          if(error||!data||!accountCurrent502(uid502))return;
          if(!data.plot){S.plot=null;S.houseBuild=null;return}
          S.plot={district:data.plot.district,plot:data.plot.plot,
            type:Math.max(0,Math.min(20,Math.floor(+data.plot.house_type)||0))};
          const local963=S.houseBuild&&S.houseBuild.district===S.plot.district&&
            S.houseBuild.plot===S.plot.plot?S.houseBuild:null;
          const tomb963=local963&&local963.cancelled963;
          if(data.build&&tomb963&&!data.build.complete&&
             tomb963.type===data.build.house_type&&
             tomb963.stage===data.build.stage){
            /* v963: cancelled build never resurrects from a stale
               server row while the cancel SQL is not yet executed */
            S.houseBuild=local963;
          }else if(data.build){
            const same963=local963&&!local963.complete&&
              local963.type===data.build.house_type&&
              local963.stage===data.build.stage;
            const del963=data.delivered&&Object.keys(data.delivered).length?
              data.delivered:(same963?local963.delivered||{}:{});
            S.houseBuild={district:data.build.district,plot:data.build.plot,
              type:data.build.house_type,stage:data.build.stage,
              delivered:del963,complete:!!data.build.complete,
              place:[-1,0,1].includes(data.build.place)?data.build.place:
                (same963&&[-1,0,1].includes(local963.place)?local963.place:0),
              readyAt:isFinite(data.build.readyAt)&&+data.build.readyAt>0?
                +data.build.readyAt:(same963?+local963.readyAt||0:0)};
          }else if(local963&&local963.cancelled963){
            S.houseBuild=local963;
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
