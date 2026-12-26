/* v302 realtime + boss-room write drain.
   v299-v301 drain cloud saves, mirror syncs, server actions and
   mail/admin/create/profile writes, but three paths were still
   outside that net: the boss-room victory RPC was fire-and-forget
   inside living-monsters, and presence tracking, global chat and
   party/guild broadcasts could still fire while a fresh-start
   delete or sign-out was running. A late boss victory could
   resurrect a boss-room row for a deleted hero; a late presence
   track could re-announce a deleted hero as online; chat/group
   sends could go out after the session was dropped. This outer
   guard tracks those writes, drains them before the transition
   runs, and blocks new ones while it is in progress.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron approval). */
let accountTransition302=false;
const activeWrites302=new Set();
function trackWrite302(p){
  if(p&&typeof p.then==='function'){
    activeWrites302.add(p);
    p.then(()=>activeWrites302.delete(p),
      ()=>activeWrites302.delete(p));
  }
  return p;
}
async function drainWrites302(){
  while(activeWrites302.size)
    await Promise.allSettled([...activeWrites302]);
}
/* Boss-room victory: living-monsters calls this when present so
   the RPC promise is tracked instead of fire-and-forget. */
window.__recordBossVictory302=function(mob){
  if(accountTransition302)return Promise.resolve(null);
  try{
    if(typeof supabase!=='undefined'&&supabase&&
        typeof currentUser!=='undefined'&&currentUser)
      return trackWrite302(supabase.rpc(
        'etranom_boss_room_victory_v227',
        {p_region:mob.bossRoom.r,p_zone:mob.bossRoom.zi,
         p_kind:mob.bossRoom.kind}));
  }catch(e){}
  return Promise.resolve(null);
};
for(const name of ['trackPresence','sendChat','grpSend']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(accountTransition302){
        if(name==='sendChat'&&typeof toast==='function')
          toast('⏳ انتقال حساب در حال انجام است؛ کمی صبر کن.');
        return Promise.resolve(null);
      }
      return trackWrite302(orig(...args));
    };
  }
}
if(typeof doResetSave==='function'){
  const _doResetSave302=doResetSave;
  doResetSave=async function(){
    if(accountTransition302)return;
    accountTransition302=true;
    try{
      await Promise.race([drainWrites302(),new Promise(r=>setTimeout(r,300))]); /* v1428 fresh1428 bounded drain, delete/signout never hang */
      await _doResetSave302();
    }finally{accountTransition302=false}
  };
}
if(typeof signOutAccount==='function'){
  const _signOutAccount302=signOutAccount;
  signOutAccount=async function(){
    if(accountTransition302)return;
    accountTransition302=true;
    try{
      await Promise.race([drainWrites302(),new Promise(r=>setTimeout(r,300))]); /* v1428 fresh1428 bounded drain, delete/signout never hang */
      await _signOutAccount302();
    }finally{accountTransition302=false}
  };
}
window.__realtimeBossDrain302={
  drainsBossVictoryPresenceChatGroup:true,
  blocksDuringTransition:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
