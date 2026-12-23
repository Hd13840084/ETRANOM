/* v526-v533 event amounts and profession rewards stay honest.
   The achievement event wrapper used to drop the amount, so a
   pack victory counted once in the Ash Ledger instead of every
   pack member. Profession level bond/depth, fishing and scribe
   output now report actual capped gains; difficulty and craft
   feedback never claim a change or bonus that did not happen.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron explicit design approval). */
window.__eventProfessionHonest533={
  eventAmountForwarded:true,professionLevelHonest:true,
  fishingScribeHonest:true,difficultyFeedback:true,
  craftActualBonusOnly:true,forgedProfessionSafe:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
