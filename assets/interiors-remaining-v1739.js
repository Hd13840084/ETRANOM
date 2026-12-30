/* v1739 remaining interiors designed+applied at Eron's order
   2026-12-29: Ash City enchanter/temple/guard/market + all 16
   settlement buildings (Grainfield 6, Rootwood 5, Ironhollow 5).
   Whole 1408x1760 plates, graphics like outside, own asymmetric
   layout per building, NO painted people. Depth taken like
   outside: Depth Anything V2 Base depth map + SAM2.1
   hiera-base-plus per-object masks, cleaned with OpenCV
   morphology + scikit-image components, feathered occluders.
   Each object drawn only over an entity whose feet are north of
   that object's own base: hero in front never covered, hero
   behind hidden by it (2.5D). Collision = measured visible
   bodies; aisle/carpet/entrance open, no invisible wall, hero
   never stands on furniture. Keeper behind the counter,
   talkable across it from the first day. Fire/candles/crystals
   alive. No new SQL, no extra button. */
(function(){
  const CFG1739={
    ench:{keeper:[1100,660],guest:[900,920],talk:[800,1010,760,1060,340],exitU:0.5,
      obj:[['entrance',431,1258,512,429,1660],['counter',975,727,433,355,1040],['enchant-table',519,289,365,208,480],['shelves-w',35,713,392,472,1160],['shelves-ne',1036,76,372,501,560],['fireplace',46,355,359,321,660],['crystal-cage',904,942,128,153,1080],['low-table',200,1146,194,160,1280],['armchair',458,947,101,139,1075]],
      solids:[[0.685,0.384,1,0.591],[0.369,0.165,0.618,0.273],[0.025,0.409,0.305,0.659],[0.746,0.045,1,0.318],[0.043,0.193,0.27,0.375],[0.142,0.659,0.277,0.727],[0.327,0.54,0.387,0.611],[0.32,0.716,0.398,0.943],[0.604,0.716,0.682,0.943]],
      glow:[[700,370,120,235],[450,640,110,235],[960,1010,80,235],[200,560,90,0],[700,1330,90,235],[90,1300,70,0]]},
    temple:{keeper:[950,1181],guest:[520,1443] /* v1837 temple guest off benches, open south-west floor labelled */,talk:[760,1080,1240,1520,340],exitU:0.5,
      obj:[['altar-crystal',560,240,288,360,760],['element-ring',400,430,610,300,980],['dais-steps',290,640,730,300,940],['counter-east',760,920,430,360,1280],['benches-west',180,790,300,390,1180],['shrines-west',0,520,200,790,1310],['shrines-east',1180,480,228,830,1310]],
      solids:[[0.21,0.36,0.72,0.535],[0.42,0.18,0.58,0.36],[0.07,0.2,0.2,0.38],[0.8,0.18,0.92,0.36],[0.07,0.4,0.2,0.5],[0,0.52,0.13,0.68],[0,0.68,0.11,0.85],[0,0.85,0.13,1],[0.145,0.615,0.265,0.705],[0.13,0.72,0.25,0.81],[0.185,0.79,0.315,0.875],[0.205,0.855,0.335,0.935],[0.545,0.7,0.69,0.815],[0.69,0.775,0.845,0.905],[0.84,0.37,1,0.55],[0.86,0.55,1,0.72],[0.87,0.72,1,1]],
      glow:[[704,470,190,235],[660,760,110,235],[980,1420,90,0],[330,1250,80,0],[1280,900,100,235],[110,950,90,235],[704,1500,80,0]]},
    guard:{keeper:[980,450],guest:[760,620],talk:[700,900,520,760,340],exitU:0.5,
      obj:[['entrance',420,1258,517,401,1660],['counter',812,410,440,355,740],['weapon-racks',35,713,381,552,1240],['armour-stands',172,953,310,339,1240],['bunk-beds',95,280,420,417,700],['map-table',967,1063,395,287,1330],['record-shelves',975,238,239,326,520],['notice-board',1201,273,189,314,560],['spear-rack',1274,832,134,288,1100]],
      solids:[[0.582,0.239,0.881,0.42],[0.025,0.398,0.305,0.705],[0.128,0.597,0.341,0.705],[0.064,0.159,0.355,0.398],[0.717,0.591,0.959,0.756],[0.689,0.136,0.845,0.295],[0.32,0.716,0.398,0.943],[0.604,0.716,0.682,0.943],[0.909,0.466,1,0.625]],
      glow:[[700,300,100,235],[1180,620,70,235],[1050,1160,70,0],[700,1330,90,235],[90,1300,70,0],[1320,1300,70,0]]},
    market:{keeper:[170,730],guest:[640,1150],talk:[560,760,800,1180,540],exitU:0.5,
      obj:[['entrance',403,1258,556,401,1660],['counter',0,603,570,664,1240],['potion-stall',794,523,282,453,960],['cloth-fruit-stalls',964,651,444,476,1120],['gem-stalls',794,172,568,586,720],['stall-nw',394,179,215,353,520],['stall-north',607,142,189,307,430],['potion-shelves',0,591,251,358,920]],
      solids:[[0,0.318,0.398,0.705],[0.568,0.295,0.746,0.545],[0.682,0.364,1,0.636],[0.568,0.102,1,0.409],[0.284,0.102,0.426,0.295],[0.426,0.08,0.568,0.244],[0.32,0.716,0.398,0.943],[0.604,0.716,0.682,0.943],[0,0.318,0.156,0.523]],
      glow:[[280,700,80,0],[700,220,100,235],[930,720,80,235],[1280,1020,70,0],[700,1330,90,235]]},
    'grain-mill':{keeper:[1120,780],guest:[760,980],talk:[680,900,870,1090,380],exitU:0.366,
      obj:[['counter',862,596,546,504,1080],['millstone',172,183,387,575,760],['gear-shaft',486,0,616,580,560],['wheat-west',0,660,460,538,1180],['flour-sacks-se',959,1162,314,325,1500],['barrels-east',1135,915,273,329,1240],['chute',359,502,200,256,760],['entrance',244,1167,546,478,1620]],
      solids:[[0.604,0.318,1,0.614],[0.107,0.102,0.398,0.432],[0.341,0,0.817,0.318],[0,0.295,0.298,0.67],[0.675,0.653,1,0.852],[0.838,0.511,1,0.705],[0,0.653,0.185,0.909]],
      glow:[[1010,430,70,0],[920,790,60,0],[1170,1010,80,235],[240,1450,70,235],[700,1620,80,235]]},
    'grain-bakery':{keeper:[1050,320],guest:[820,520],talk:[690,1030,420,630,340],exitU:0.366,
      obj:[['counter',680,170,567,435,560],['oven',0,0,471,474,520],['bread-shelves',1063,500,345,643,1130],['dough-table',0,740,455,452,1180],['bread-racks',384,35,505,263,300],['flour-sacks',388,266,202,236,500],['side-counter-se',1060,1180,253,300,1450],['entrance',249,1167,541,478,1620]],
      solids:[[0.483,0.085,1,0.318],[0,0,0.334,0.295],[0.767,0.273,1,0.642],[0,0.398,0.32,0.67],[0.27,0.045,0.597,0.17],[0.746,0.67,1,0.824],[0,0.284,0.213,0.511]],
      glow:[[300,320,110,0],[930,100,70,235],[730,270,50,0],[190,650,60,235],[1250,1220,80,235],[240,1450,70,235]]},
    'grain-granary':{keeper:[170,760],guest:[620,820],talk:[480,780,680,980,400],exitU:0.366,
      obj:[['counter',0,520,576,589,1080],['silo-bins',491,0,917,380,400],['sack-rows-east',865,557,431,346,900],['sacks-se',992,1043,332,458,1450],['loft-ladder',14,110,478,488,560],['shelves-west',0,433,145,401,800],['barrels',183,960,199,163,1120],['entrance',244,1162,546,483,1620]],
      solids:[[0,0.295,0.398,0.614],[0.341,0,1,0.227],[0.604,0.273,1,0.511],[0.71,0.511,1,0.824],[0,0.045,0.341,0.318],[0,0.244,0.185,0.455]],
      glow:[[610,60,70,235],[1020,410,60,0],[500,660,50,235],[1260,1220,80,235],[240,1450,70,235]]},
    'grain-farmhouse':{keeper:[1130,790],guest:[760,920],talk:[650,890,800,1050,380],exitU:0.366,
      obj:[['counter',865,591,543,495,1080],['fireplace',189,53,310,497,560],['dining-table',821,1098,431,389,1480],['kitchen-shelves',0,390,207,531,950],['bed-alcove',794,138,315,325,470],['preserves-sw',0,898,455,312,1200],['preserves-east',1081,383,325,421,780],['rocking-chair',431,390,200,252,650],['entrance',251,1167,539,478,1620]],
      solids:[[0.604,0.307,1,0.614],[0.128,0,0.369,0.318],[0.568,0.597,0.909,0.841],[0,0.216,0.213,0.54],[0.554,0.011,0.817,0.267],[0,0.483,0.327,0.682],[0.767,0.216,1,0.443],[0.305,0.216,0.462,0.369]],
      glow:[[330,420,110,0],[930,780,60,0],[1040,1220,70,0],[210,1160,70,235],[240,1450,70,235]]},
    'grain-herbhouse':{keeper:[1290,760],guest:[900,800],talk:[830,1000,620,980,420],exitU:0.327,
      obj:[['counter',948,513,460,617,1080],['entrance',260,1187,426,527,1700],['herb-beds',0,543,420,660,1180],['mortar-table',377,458,280,245,680],['shelves-north',461,172,428,394,530],['drying-racks',315,0,976,297,260],['crystal-alcove',894,287,215,306,560],['seedling-pots',805,1251,603,351,1580],['shelves-east',1256,605,152,367,960],['potting-table',403,714,145,207,908]],
      solids:[[0.717,0.307,0.881,0.523],[0.668,0.5,1,0.614],[0,0.313,0.305,0.67],[0.277,0.244,0.462,0.386],[0.32,0.102,0.639,0.301],[0.625,0.17,0.795,0.318],[0.568,0.693,1,0.898],[0.895,0.352,1,0.545],[0.298,0.398,0.386,0.516]],
      glow:[[1000,400,110,235],[260,620,100,90],[200,920,90,235],[1150,680,60,0],[1170,1430,60,0],[180,1340,70,235]]},
    'grain-barn':{keeper:[1300,700],guest:[880,780],talk:[800,960,600,950,420],exitU:0.327,
      obj:[['counter-rail',937,468,408,620,1040],['entrance',251,1187,435,527,1700],['stalls-nw',135,403,479,465,850],['hay-loft',365,0,436,570,560],['hay-west',46,500,330,602,1080],['hay-north',674,190,210,229,420],['cart-se',997,1160,376,320,1520],['door-north',964,73,232,335,390],['pitchfork-rack',0,839,191,311,1150],['crates-ne',1087,383,308,217,600]],
      solids:[[0.682,0.267,0.909,0.511],[0.668,0.466,1,0.591],[0.128,0.216,0.44,0.483],[0.249,0,0.554,0.318],[0.028,0.284,0.241,0.614],[0.483,0.102,0.675,0.239],[0.703,0.659,0.973,0.864],[0,0.466,0.142,0.653],[0.787,0.216,1,0.341]],
      glow:[[370,320,70,0],[110,760,60,0],[1020,850,60,0],[920,220,80,235],[180,1340,70,235]]},
    'root-hunters':{keeper:[500,520],guest:[700,800],talk:[560,860,650,900,340],exitU:0.327,
      obj:[['counter',288,376,480,417,770],['entrance',266,1187,420,527,1700],['fireplace',900,0,340,518,520],['bow-rack',959,626,391,490,1080],['long-table',970,1100,438,497,1580],['armchair',200,747,183,218,950],['traps-crates',3,1008,435,204,1220],['log-table',761,275,165,153,430],['cabinet-east',1223,967,185,197,1150]],
      solids:[[0.206,0.318,0.398,0.438],[0.398,0.193,0.547,0.318],[0.625,0,0.881,0.295],[0.682,0.318,1,0.614],[0.696,0.636,1,0.898],[0.135,0.42,0.27,0.54],[0,0.58,0.305,0.693],[0.54,0.159,0.653,0.244],[0.874,0.54,1,0.653]],
      glow:[[1060,400,120,0],[300,580,60,0],[1190,1290,60,0],[1290,900,70,235],[180,1340,70,235]]},
    'root-sawmill':{keeper:[1320,1080],guest:[920,1050],talk:[840,1040,880,1250,420],exitU:0.327,
      obj:[['counter',981,846,427,591,1400],['entrance',246,1187,440,527,1700],['saw-bench',299,108,370,540,640],['waterwheel',783,62,313,380,420],['log-stacks',40,637,440,438,1080],['plank-piles',982,481,379,360,840],['workbench-west',191,438,169,169,600],['tool-shelf',1250,633,158,387,980],['barrels-se',1234,1393,161,126,1520],['desk-east',944,740,191,147,860]],
      solids:[[0.739,0.477,0.909,0.705],[0.689,0.67,1,0.795],[0.213,0.068,0.462,0.364],[0.54,0.023,0.795,0.239],[0.028,0.364,0.334,0.614],[0.689,0.216,1,0.477],[0.128,0.244,0.256,0.341],[0.895,0.364,1,0.557],[0.881,0.784,1,0.864],[0.668,0.42,0.795,0.489]],
      glow:[[110,680,90,235],[1240,820,80,235],[1080,1180,60,0],[1030,600,70,0],[930,330,90,120],[180,1340,70,235]]},
    'root-carpenter':{keeper:[200,620],guest:[720,950],talk:[640,860,760,1120,540],exitU:0.39,
      obj:[['counter',4,530,654,558,1060],['workbenches',911,610,497,662,1190],['plank-stacks',464,108,293,410,530],['timber-stack',717,142,286,328,470],['tool-wall',178,149,270,449,630],['table-frame',865,493,248,245,740],['chairs',904,610,354,442,1040],['wood-stove',997,281,178,264,530],['nail-barrels',178,953,222,217,1140],['entrance',288,1148,501,612,1760]],
      solids:[[0.01,0.31,0.47,0.6],[0.65,0.36,1,0.68],[0.33,0.09,0.58,0.3],[0.52,0.1,0.72,0.27],[0.14,0.1,0.33,0.36],[0.61,0.28,0.8,0.42],[0.64,0.35,0.88,0.59],[0.72,0.13,0.84,0.3],[0.13,0.55,0.27,0.65]],
      glow:[[450,300,110,0],[230,430,90,0],[1160,860,100,0],[200,650,110,235],[1090,440,110,0]]},
    'root-apiary':{keeper:[1190,600],guest:[700,900],talk:[760,1100,700,980,420],exitU:0.39,
      obj:[['counter',750,479,658,518,970],['hives-west',0,431,295,469,920],['hives-north',480,46,321,318,370],['drying-rack',238,211,292,469,690],['honey-shelves',1047,135,361,532,700],['honey-press',876,293,144,197,470],['candle-table',931,1084,477,438,1500],['flower-pots',75,1359,363,293,1660],['entrance',304,1222,508,538,1760]],
      solids:[[0.54,0.27,1,0.55],[0,0.25,0.24,0.52],[0.34,0.05,0.58,0.21],[0.17,0.14,0.38,0.39],[0.75,0.08,1,0.4],[0.63,0.17,0.77,0.27],[0.67,0.62,1,0.85],[0.05,0.78,0.28,0.94]],
      glow:[[850,520,120,0],[1250,300,130,0],[1180,1240,140,0],[800,270,100,235],[320,680,100,235]]},
    'root-herbalist':{keeper:[1140,500],guest:[1020,760],talk:[860,1280,680,900,380],exitU:0.39,
      obj:[['counter',860,460,517,285,740],['back-shelf',1070,227,325,302,540],['shelves-north',425,0,437,628,640],['plant-beds',189,630,369,346,970],['cauldron',90,942,178,185,1130],['drying-racks',2,266,458,414,790],['mortar-table',988,905,356,493,1380],['root-basket',900,1235,330,252,1490],['entrance',277,1320,458,440,1760]],
      solids:[[0.62,0.26,0.97,0.42],[0.77,0.13,1,0.31],[0.33,0,0.63,0.36],[0.13,0.35,0.43,0.55],[0.06,0.53,0.19,0.64],[0.01,0.16,0.34,0.45],[0.71,0.51,1,0.78],[0.64,0.7,0.87,0.85]],
      glow:[[180,1010,120,90],[330,760,110,90],[560,260,110,235],[1340,410,110,235],[1260,1090,90,0]]},
    'iron-smelter':{keeper:[1280,950],guest:[800,950],talk:[700,1050,800,1200,420],exitU:0.39,
      obj:[['counter',849,617,559,579,1200],['furnace',200,0,343,619,580],['molten-trough',436,438,265,229,670],['bellows',520,149,199,279,440],['ingot-stacks',827,280,534,332,640],['ore-carts',0,603,326,458,1060],['ore-piles',146,486,340,266,780],['quench-trough',174,892,350,311,1210],['slag-barrels',0,1263,244,215,1480],['entrance',311,1215,534,545,1760]],
      solids:[[0.62,0.37,1,0.68],[0.16,0,0.4,0.33],[0.33,0.24,0.52,0.38],[0.4,0.1,0.53,0.25],[0.61,0.16,1,0.36],[0,0.37,0.21,0.6],[0.11,0.28,0.36,0.44],[0.13,0.51,0.38,0.69],[0.01,0.72,0.17,0.84]],
      glow:[[460,440,170,0],[590,540,140,0],[1140,300,90,0],[1280,680,90,0],[260,300,110,235]]},
    'iron-mine':{keeper:[1080,520],guest:[700,900],talk:[880,1180,760,1020,400],exitU:0.505,
      obj:[['counter',887,523,508,400,925],['entrance',498,1118,512,581,1650],['tunnel-mouth',475,21,480,449,470],['mine-cart',123,750,288,332,1080],['tool-table',46,170,271,387,580],['ore-crate',13,928,216,257,1180],['shelves-east',1137,204,224,415,580],['barrels-se',1224,905,184,252,1150],['crystals',359,183,178,319,500]],
      solids:[[0.636,0.298,1,0.526],[0.327,0.034,0.682,0.267],[0.085,0.432,0.291,0.614],[0.025,0.094,0.227,0.33],[0.011,0.528,0.163,0.67],[0.817,0.097,1,0.33],[0.845,0.5,1,0.653],[0.27,0.102,0.384,0.284]],
      glow:[[625,195,70,0],[1105,260,80,0],[405,330,100,235],[1025,380,90,235],[1350,620,90,235],[85,1160,90,235]]},
    'iron-stonecutter':{keeper:[200,870],guest:[700,950],talk:[380,700,980,1300,480],exitU:0.505,
      obj:[['counter',0,837,554,437,1230],['entrance',447,1100,596,607,1650],['statue',838,156,225,293,460],['cutting-table',882,555,403,410,970],['slab-stacks',172,163,305,238,400],['crane',491,18,386,555,560],['hanging-block',640,493,156,153,640],['shelves-west',0,527,299,456,980],['rubble-se',1173,1132,189,312,1420],['tool-wall',1162,190,200,397,560]],
      solids:[[0,0.415,0.398,0.699],[0.589,0.091,0.753,0.261],[0.643,0.318,1,0.551],[0.121,0.097,0.341,0.227],[0.384,0.011,0.639,0.318],[0.455,0.284,0.561,0.364],[0,0.295,0.213,0.557],[0.817,0.614,1,0.807],[0.838,0.114,1,0.318]],
      glow:[[380,110,70,0],[1120,250,70,0],[300,620,80,0],[340,560,80,235],[1075,390,90,235],[985,1230,90,235]]},
    'iron-hall':{keeper:[1100,330],guest:[700,900],talk:[760,1180,520,820,420],exitU:0.505,
      obj:[['counter',722,238,569,367,640],['entrance',453,1114,567,621,1650],['fireplace',93,232,373,251,470],['trophy-wall',504,0,264,295,300],['shelves-ne',964,0,349,392,380],['ale-barrels',1109,452,237,210,700],['table-west1',0,747,295,278,980],['table-west2',62,905,440,380,1280],['tables-se',1080,1077,328,362,1400]],
      solids:[[0.526,0.136,1,0.364],[0.064,0.102,0.305,0.267],[0.355,0.011,0.554,0.17],[0.696,0,1,0.216],[0.81,0.239,1,0.398],[0,0.432,0.213,0.557],[0.043,0.528,0.355,0.727],[0.774,0.511,1,0.795]],
      glow:[[260,360,120,0],[790,120,70,0],[1285,240,70,0],[1215,720,80,0],[350,150,60,235]]},
    'iron-cartwright':{keeper:[1150,660],guest:[700,950],talk:[820,1080,900,1150,420],exitU:0.53,
      obj:[['counter',871,707,396,310,980],['entrance',502,1118,474,587,1660],['cart',244,248,431,462,690],['wheels',51,720,316,272,960],['plank-stacks',596,69,286,380,450],['shelves-east',1063,108,345,451,560],['workbench-se',1030,1036,378,362,1400],['barrels',801,878,231,252,1100],['rope-coils',146,1183,188,178,1350]],
      solids:[[0.625,0.386,0.909,0.557],[0.178,0.136,0.469,0.392],[0.036,0.409,0.27,0.545],[0.426,0.045,0.696,0.256],[0.781,0.068,1,0.318],[0.732,0.58,1,0.795],[0.582,0.5,0.739,0.625],[0.099,0.67,0.213,0.767]],
      glow:[[315,640,80,0],[960,170,70,0],[1255,575,80,0],[520,260,100,235],[1295,1050,80,235]]},
  };
  const imgs1739={};
  for(const bid in CFG1739){imgs1739[bid]={};
    for(const o of CFG1739[bid].obj){const im=new Image();
      
      imgs1739[bid][o[0]]=im}}
  const ci=window.__cityInteriors862;
  if(ci&&ci.geo11)for(const bid of['ench','temple','guard','market']){
    if(!ci.geo11[bid])continue;
    ci.geo11[bid].keeper=[CFG1739[bid].keeper[0]/1408,CFG1739[bid].keeper[1]/1760];
    ci.geo11[bid].guest=[CFG1739[bid].guest[0]/1408,CFG1739[bid].guest[1]/1760];
    ci.geo11[bid].solids=CFG1739[bid].solids;
  }
  const si=window.__settlementInteriors721;
  if(si&&si.geo16)for(const bid in CFG1739){
    if(!si.geo16[bid])continue;
    si.geo16[bid].keeper=[CFG1739[bid].keeper[0]/1408,CFG1739[bid].keeper[1]/1760];
    si.geo16[bid].guest=[CFG1739[bid].guest[0]/1408,CFG1739[bid].guest[1]/1760];
    si.geo16[bid].solids=CFG1739[bid].solids;
    si.geo16[bid].exitU=CFG1739[bid].exitU;
  }
  if(window.__interiorProps1397)
    for(const bid of['ench','temple','guard','market'])
      window.__interiorProps1397[bid]=[];
  /* v1739 live v1738 faults: landing/exit at each plate's real
     door (inn door west, alchemy east, settlement doors vary),
     never behind a wall or on the gate beam; south walk exits
     only through that door lane. */
  window.__interiorExitX1739={stable:510,smith:530,inn:450,alch:1000,
    clinic:750,guild:704,pvp:704,ench:704,temple:704,guard:704,market:704};
  for(const bid in CFG1739)
    window.__interiorExitX1739[bid]=Math.round(CFG1739[bid].exitU*1408);
  /* keeper lives inside his building: no giant duplicate of the
     same person standing outside the door as well */
  const prevDrawNpc1739=typeof drawNpc==='function'?drawNpc:null;
  if(prevDrawNpc1739)drawNpc=function(n){
    if(n&&n.b&&(CFG1739[n.b.id]||
       ['guild','pvp','stable','smith','inn','alch','clinic']
         .includes(n.b.id)))return;
    return prevDrawNpc1739(n);
  };
  window.__interiorsRemaining1739={cfg:CFG1739,ids:Object.keys(CFG1739),
    depthTaken:false,photoOnly:true,talkAcrossCounter:true,sam21:true,
    noPaintedPeople:true,newSql:false,extraButton:false};
  let glow1739=null;const _glowTint1817={}; /* v1817 FPS: hue-rotate canvas filter per glow per frame forced offscreen pass; tinted sprite cached once per hue, same pixels */
  function glowAt1739(gx,gy,r,alpha,hue){
    if(viewBox&&(gx<viewBox.x0-r||gx>viewBox.x1+r||gy<viewBox.y0-r||gy>viewBox.y1+r))return;
    if(!glow1739){glow1739=document.createElement('canvas');
      glow1739.width=glow1739.height=128;
      const g=glow1739.getContext('2d');
      const gr=g.createRadialGradient(64,64,2,64,64,64);
      gr.addColorStop(0,'rgba(255,220,150,1)');
      gr.addColorStop(.45,'rgba(255,170,80,.45)');
      gr.addColorStop(1,'rgba(255,140,60,0)');
      g.fillStyle=gr;g.fillRect(0,0,128,128)}
    x.save();x.globalCompositeOperation='lighter';
    x.globalAlpha=alpha;
    let _gs1817=glow1739;
    if(hue){_gs1817=_glowTint1817[hue];
      if(!_gs1817){_gs1817=document.createElement('canvas');
        _gs1817.width=_gs1817.height=128;
        const _gg1817=_gs1817.getContext('2d');
        _gg1817.filter='hue-rotate('+hue+'deg)';
        _gg1817.drawImage(glow1739,0,0);
        _glowTint1817[hue]=_gs1817}}
    x.drawImage(_gs1817,gx-r,gy-r,r*2,r*2);x.restore();
  }
  function flame1739(fx,fy,s,seed){
    const f=1+Math.sin(T*13+seed)*.18+Math.sin(T*29+seed*2)*.07;
    x.save();x.translate(fx+Math.sin(T*9+seed)*3,fy);x.scale(s,s*f);
    x.globalCompositeOperation='lighter';
    x.fillStyle='rgba(255,122,40,.75)';x.beginPath();
    x.moveTo(0,-46);x.quadraticCurveTo(24,-8,15,20);
    x.quadraticCurveTo(0,34,-15,20);
    x.quadraticCurveTo(-24,-8,0,-46);x.fill();
    x.fillStyle='rgba(255,224,120,.9)';x.beginPath();
    x.ellipse(0,9,9,18,0,0,7);x.fill();
    x.fillStyle='rgba(255,246,216,.95)';x.beginPath();
    x.ellipse(0,17,4.5,8,0,0,7);x.fill();
    x.restore();
  }
  function living1739(cfg){
    const fl=.10+.035*Math.sin(T*11)+.02*Math.sin(T*23+1.7);
    for(const g of cfg.glow){
      glowAt1739(g[0],g[1]+(g[3]?Math.sin(T*1.6+g[0])*.012*g[2]:0),
        g[2],fl+.02,g[3]);
      /* real animated flame, never a static painted fire */
      if(!g[3]&&g[2]>=80)flame1739(g[0],g[1]+18,g[2]/130,g[0]*.01);
    }
  }
  function cover1739(bid,cfg,ex,ey){return;/* v1748 photo only, no depth */
    let any=false;
    for(const o of cfg.obj){
      if(ey>=o[5]-4||ey<=o[2]-40)continue;
      if(ex<o[1]-46||ex>o[1]+o[3]+46)continue;
      const im=imgs1739[bid][o[0]];
      if(!im.complete||!im.naturalWidth)continue;
      const cx0=Math.max(ex-46,o[1]),cy0=Math.max(ey-132,o[2]);
      const cx1=Math.min(ex+46,o[1]+o[3]),cy1=Math.min(ey+8,o[2]+o[4]);
      if(cx1<=cx0||cy1<=cy0)continue;
      x.drawImage(im,cx0-o[1],cy0-o[2],cx1-cx0,cy1-cy0,cx0,cy0,cx1-cx0,cy1-cy0);
      any=true;
    }
    return any;
  }
  const prevDraw1739=drawInterior;
  drawInterior=function(){
    prevDraw1739();
    if(scene!=='in'||!curB||!CFG1739[curB.id])return;
    const bid=curB.id,cfg=CFG1739[bid];
    living1739(cfg);
    if(curB.settlement&&si){
      /* v1809 keeper/guest visible body, no counter/table label-only */
    }else if(ci){
      const L2=ci.layout(curB);
      /* v1809 keeper/guest visible body */
    }
    const behind=cfg.obj.some(o=>hero.y<o[5]-4&&hero.y>o[2]-40&&
      hero.x>o[1]-46&&hero.x<o[1]+o[3]+46);
    if(behind){
      try{
        if(curB.settlement){x.save();x.translate(hero.x,hero.y);
          x.scale(148/96,148/96);x.translate(-hero.x,-hero.y);
          drawHeroRing();drawHero(heroAlpha);x.restore()}
        else{drawHeroRing();drawHero(1)}
      }catch(e){}
      cover1739(bid,cfg,hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  /* keeper behind the counter talkable across it from the first day */
  const prevFindNear1739=typeof findNear==='function'?findNear:null;
  if(prevFindNear1739)findNear=function(){
    if(scene==='in'&&curB&&CFG1739[curB.id]&&!entranceAnim){
      const cfg=CFG1739[curB.id],t=cfg.talk;
      const d=Math.hypot(hero.x-cfg.keeper[0],hero.y-cfg.keeper[1]);
      if(hero.x>t[0]&&hero.x<t[1]&&hero.y>t[2]&&hero.y<t[3]&&d<t[4])
        return{type:'keeper',tx:cfg.keeper[0],ty:cfg.keeper[1]+40,
          label:'✋ صحبت با '+curB.npc};
    }
    return prevFindNear1739();
  };
})();
