/* v518-v525 battle delayed effects belong to the account and
   moment that earned them. Tower victory advances immediately;
   its panel, reward toasts, wear warnings, companion level and
   spec reminder cannot hijack a later battle, panel or account.
   Companion heal/shield and bread report actual capped amounts,
   equal speed is not called faster, battle names are escaped,
   and the mount follows with real frame time at low FPS.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron explicit design approval). */
window.__battleDelayedOwner525={
  towerImmediate:true,delayedPanelSafe:true,rewardToastOwner:true,
  wearWarningCrossingOnly:true,companionHonestCap:true,
  mountFrameDt:true,equalSpeedHonest:true,battleNamesEscaped:true,
  specToastOnce:true,newSql:false,extraButton:false,
  richCityDesignApplied:false};
