/* v287: scene-only atlas starts + bounded ground caches.
   The settlement building atlas used to start in Ash City, NPC atlas
   checks could start settlement sheets before the scene check, and
   region/settlement grounds kept up to six/three full-map canvases.
   Now atlases start only in their scene and ground caches keep the
   current plus previous map. Fallback bodies are not deleted. */
window.__sceneAtlasCache287={
  settlementAtlasSceneOnly:true,npcSceneCheckFirst:true,
  regionGroundCacheMax:2,settlementGroundCacheMax:2,
  fallbackDeleted:false,
  report(){return{
    scene,
    settlementAtlasStarted:!!settlementBuildingsAtlas._started,
    cityAtlasStarted:!!cityBuildingsAtlas._started,
    regionGrounds:Object.keys(regionGroundCache).length,
    settlementGrounds:Object.keys(settleGroundCache).length}}};
window.__sceneAtlasReport=()=>window.__sceneAtlasCache287.report();
