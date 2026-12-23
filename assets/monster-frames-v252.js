/* v252 (trimmed v310): distinct-body registry + monsterCategory, still
   used by the articulated fallback v260. The v252 sheet renderer and
   its drawMonsterFull override were dead layers (overwritten by v254
   then v260 before any frame drew) and were removed in v310 together
   with dead v233/v254. _drawMonsterFull252 keeps the v239 distinct-body
   renderer that v260 falls back to when its sheet is not ready. The
   articulated fallback itself is NOT deleted before live confirmation. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger','assassin',
  'gunner','monk','paladin','priest','shaman','summoner'],npcSheets:26,
  monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46,10:46},
  monsterUnambiguous:460,monsterTarget:460,
  buildings:{city:11,settlements:16},
  grounds:{city:'tile entities',settlements:'tile entities',
    regions:'tile entities',plates:'loading fallback only'},
  monsterFrames:{normal:18,boss:22,rows:['walk','attack','hurt','idle-death'],
    categories:['quadruped','winged','reptile','humanoid','giant']}};
function monsterCategory(def){
  const n=(def&&def.name)||'';
  if(def&&(def.slot>=8||def.rank==='boss'||def.rank==='miniboss'))return'giant';
  if(/جغد|کلاغ|شاهین|خفاش|شب‌پره|اژدها|پرنده|کرکس|مرغ|عقاب/.test(n))return'winged';
  if(/مار|مارمولک|لاک‌پشت|قورباغه|خرچنگ|عقرب|عنکبوت|کرم/.test(n))return'reptile';
  if(/گرگ|گراز|اسب|گوزن|سگ|روباه|بز|موش|خرگوش/.test(n))return'quadruped';
  if(/غول|گولم|تایتان|ترول|دیو/.test(n))return'giant';
  return'humanoid'}
const _drawMonsterFull252=drawMonsterFull;
