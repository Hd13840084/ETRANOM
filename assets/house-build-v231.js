/* v231 five-stage house building (Eron): buy plot, carpenter chooses one of
   20 house types, bring materials to the plot, build stage by stage 1..5
   with scaffold/crane/dust construction animation on the plot. */
function houseStageMats(type,stage){
  const k=type*stage;
  return[{key:'wood',name:'🪵 چوب',n:6+k*2},{key:'stone',name:'🪨 سنگ',n:4+k},
    {key:'skin',name:'🔥 پوست خاکستر',n:1+Math.floor(k/3)},
    ...(stage>=4?[{key:'iron',name:'⛓️ آهن سرد',n:2+type}]:[]),
    ...(stage===5&&type>=15?[{key:'shard',name:'💎 تکه روح',n:1+Math.floor(type/5)}]:[])]}
function matHave(key){if(key==='skin')return S.skin||0;
  if(key==='shard')return (S.loot&&S.loot.shard)||0;
  return (S.mats&&S.mats[key])||0}
function matTake(key,n){if(key==='skin')S.skin-=n;
  else if(key==='shard')S.loot.shard-=n;
  else{S.mats=S.mats||{};S.mats[key]-=n}}
const _battleVictoryHooks231=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_battleVictoryHooks231)_battleVictoryHooks231(mob,ee);
  S.mats=S.mats||{wood:0,stone:0,iron:0};
  S.mats.wood+=1+Math.floor(Math.random()*3);S.mats.stone+=Math.floor(Math.random()*3);
  if((mob.region||1)>=3&&Math.random()<.5)S.mats.iron+=1;save()};
/* v320: carpenter/choose/show/build panels are the v253 flow only.
   The v231 panels and its brown-rectangle construction drawHero were
   still in the chain under v253, so a house under construction drew
   TWO construction entities (old scaffold + stage entity) and two
   labels. Deleted; only stage materials, mat helpers and the battle
   material hook above remain live. Stubs keep the names declared for
   the v253 assignments that replace them. */
function showCarpenter(){}
function chooseHouseType(){}
function showHouseBuild(){}
function buildHouseStage(){}
