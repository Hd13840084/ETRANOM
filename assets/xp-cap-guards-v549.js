/* v542-v549 remaining xp-cap guards and near-cap feedback.
   Daily guild/guard, mill/hunt, quest turn-in, scribe and deep
   hidden rewards no longer stop at level 100 while xp can still
   be accepted; they stop only at the xp cap. Mill/hunt and
   fountain report actual gains, deep key and boss skill-stone
   toasts fire only when the item fits, and mirror/break-stone/
   fuse report actual attack/defense near caps. No extra button;
   no new SQL; rich-city design v291 not applied (pending Eron
   explicit design approval). */
window.__xpCapGuards549={
  dailySettlementQuestScribeDeepXpCap:true,
  millHuntFountainActual:true,keyStoneToastOnlyWhenFits:true,
  mirrorBreakFuseActual:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
