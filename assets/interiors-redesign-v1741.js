/* v1741 Eron 2026-12-29: redesign ALL interiors from scratch.
   Old plates rejected: objects illogically huge/tiny, invisible
   things cutting paths, counter/NPC hard to reach. New plates:
   human-scale furniture, wide empty central aisle, counter on
   east side always reachable with clear talk floor in front and
   keeper behind it, furniture west/north walls, no painted
   people. Depth Anything V2 Base + SAM2.1 occluders (counter/
   west/north/entrance) cleaned OpenCV + scikit-image, feathered;
   hero in front never covered, behind hidden (2.5D). Collision
   only small visible ground bases; aisle/talk/exit fully open,
   nothing invisible cuts a path (shapely/networkx/SciPy BFS).
   Fire/crystal glow living. No new SQL, no extra button. */
(function(){
  const CFG1741={"guild": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 724, 743, 600, 763, 1280], ["west", 0, 204, 317, 1088, 1120], ["north", 706, 0, 702, 449, 520], ["entrance", 403, 1345, 605, 415, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "pvp": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 755, 967, 512, 500, 1280], ["west", 0, 488, 532, 600, 1120], ["north", 293, 0, 1025, 628, 520], ["entrance", 321, 1238, 700, 522, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "stable": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 868, 892, 511, 396, 1280], ["west", 0, 227, 545, 930, 1120], ["north", 299, 0, 1109, 584, 520], ["entrance", 398, 1194, 633, 548, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "smith": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 856, 919, 552, 504, 1280], ["west", 0, 287, 433, 1019, 1120], ["north", 300, 28, 1033, 531, 520], ["entrance", 365, 1306, 665, 454, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "inn": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 805, 921, 603, 330, 1280], ["west", 0, 234, 327, 751, 1120], ["north", 295, 0, 743, 435, 520], ["entrance", 295, 1251, 785, 509, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "alch": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 772, 843, 636, 630, 1280], ["west", 0, 310, 598, 996, 1120], ["north", 409, 0, 999, 529, 520], ["entrance", 409, 1332, 579, 428, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "clinic": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 953, 853, 342, 373, 1280], ["west", 0, 417, 504, 697, 1120], ["north", 321, 0, 1087, 490, 520], ["entrance", 351, 1194, 720, 566, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "ench": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 750, 885, 658, 620, 1280], ["west", 0, 198, 519, 1090, 1120], ["north", 241, 0, 1167, 559, 520], ["entrance", 343, 1320, 638, 387, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "temple": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 783, 837, 561, 609, 1280], ["west", 0, 493, 328, 703, 1120], ["north", 288, 0, 1120, 550, 520], ["entrance", 332, 1228, 682, 493, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "guard": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 832, 846, 486, 600, 1280], ["west", 20, 337, 396, 882, 1120], ["north", 299, 0, 1109, 545, 520], ["entrance", 409, 1201, 626, 559, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "market": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 788, 871, 620, 504, 1280], ["west", 0, 403, 426, 848, 1120], ["north", 267, 0, 1141, 593, 520], ["entrance", 403, 1231, 606, 529, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "grain-mill": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 806, 846, 602, 611, 1280], ["west", 0, 378, 383, 818, 1120], ["north", 493, 0, 578, 415, 520], ["entrance", 399, 1263, 637, 497, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "grain-bakery": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 854, 830, 554, 595, 1280], ["west", 0, 165, 416, 1061, 1120], ["north", 277, 0, 1131, 628, 520], ["entrance", 383, 1190, 611, 570, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "grain-granary": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 816, 846, 423, 570, 1280], ["west", 0, 362, 416, 678, 1120], ["north", 251, 0, 1157, 607, 520], ["entrance", 376, 1222, 656, 538, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "grain-farmhouse": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 784, 886, 624, 587, 1280], ["west", 0, 555, 345, 650, 1120], ["north", 233, 0, 590, 497, 520], ["entrance", 400, 1231, 653, 529, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "grain-herbhouse": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 788, 823, 620, 607, 1280], ["west", 0, 211, 284, 1102, 1120], ["north", 229, 0, 1179, 537, 520], ["entrance", 387, 1183, 666, 577, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "grain-barn": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 887, 1008, 521, 383, 1280], ["west", 0, 280, 581, 1019, 1120], ["north", 285, 0, 1123, 467, 520], ["entrance", 376, 1228, 659, 532, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "root-hunters": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 894, 940, 514, 403, 1280], ["west", 0, 527, 255, 669, 1120], ["north", 263, 0, 1145, 584, 520], ["entrance", 425, 1210, 558, 550, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "root-sawmill": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 882, 898, 526, 397, 1280], ["west", 0, 177, 578, 1021, 1120], ["north", 249, 0, 1159, 557, 520], ["entrance", 398, 1190, 632, 570, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "root-carpenter": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 876, 892, 514, 355, 1280], ["west", 35, 431, 374, 664, 1120], ["north", 288, 0, 1120, 529, 520], ["entrance", 372, 1235, 615, 472, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "root-apiary": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 794, 926, 578, 499, 1280], ["west", 0, 213, 371, 736, 1120], ["north", 321, 0, 1087, 612, 520], ["entrance", 359, 1235, 651, 525, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "root-herbalist": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 755, 837, 653, 623, 1280], ["west", 0, 213, 350, 869, 1120], ["north", 293, 0, 1079, 614, 520], ["entrance", 388, 1256, 628, 504, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "iron-smelter": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 944, 843, 451, 477, 1280], ["west", 0, 179, 497, 735, 1120], ["north", 513, 0, 895, 614, 520], ["entrance", 359, 1222, 673, 538, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "iron-mine": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 834, 857, 574, 548, 1280], ["west", 0, 252, 411, 944, 1120], ["north", 288, 0, 1120, 504, 520], ["entrance", 387, 1194, 643, 566, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "iron-stonecutter": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 762, 846, 646, 545, 1280], ["west", 0, 211, 475, 1022, 1120], ["north", 179, 0, 1229, 463, 520], ["entrance", 372, 1242, 653, 518, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "iron-hall": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 785, 907, 623, 543, 1280], ["west", 0, 438, 348, 754, 1120], ["north", 354, 0, 765, 442, 520], ["entrance", 403, 1311, 607, 449, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}, "iron-cartwright": {"keeper": [1240, 1120], "guest": [500, 980], "talk": [760, 1010, 980, 1400, 460], "obj": [["counter", 799, 898, 563, 312, 1280], ["west", 0, 273, 481, 1074, 1120], ["north", 350, 0, 908, 408, 520], ["entrance", 464, 1421, 501, 339, 1700]], "solids": [[0.72, 0.66, 0.94, 0.72], [0, 0.55, 0.25, 0.62], [0.25, 0.18, 0.75, 0.24]], "glow": [[300, 500, 110, 0], [700, 300, 100, 235], [1150, 1050, 80, 0], [704, 1500, 90, 235]]}};
  const imgs1741={};
  for(const bid in CFG1741){imgs1741[bid]={};
    for(const o of CFG1741[bid].obj){const im=new Image();
      im.src='assets/interiors/'+bid+'-depth-v1741-'+o[0]+'.webp?v=1741';
      imgs1741[bid][o[0]]=im}}
  const ci=window.__cityInteriors862,si=window.__settlementInteriors721;
  function apply1741(geo){if(!geo)return;
    for(const bid in CFG1741){if(!geo[bid])continue;
      geo[bid].keeper=[CFG1741[bid].keeper[0]/1408,CFG1741[bid].keeper[1]/1760];
      geo[bid].guest=[CFG1741[bid].guest[0]/1408,CFG1741[bid].guest[1]/1760];
      geo[bid].solids=CFG1741[bid].solids;
      if('exitU' in geo[bid])geo[bid].exitU=0.5;}}
  if(ci)apply1741(ci.geo11);
  if(si)apply1741(si.geo16);
  if(window.__interiorProps1397)
    for(const bid in CFG1741)window.__interiorProps1397[bid]=[];
  window.__interiorExitX1739=window.__interiorExitX1739||{};
  for(const bid in CFG1741)window.__interiorExitX1739[bid]=704;
  const prevDrawNpc1741=typeof drawNpc==='function'?drawNpc:null;
  if(prevDrawNpc1741)drawNpc=function(n){
    if(n&&n.b&&CFG1741[n.b.id])return;
    return prevDrawNpc1741(n);};
  let glow1741=null;
  function living1741(cfg){
    if(!glow1741){glow1741=document.createElement('canvas');
      glow1741.width=glow1741.height=128;
      const g=glow1741.getContext('2d');
      const gr=g.createRadialGradient(64,64,2,64,64,64);
      gr.addColorStop(0,'rgba(255,220,150,1)');
      gr.addColorStop(.45,'rgba(255,170,80,.45)');
      gr.addColorStop(1,'rgba(255,140,60,0)');
      g.fillStyle=gr;g.fillRect(0,0,128,128)}
    for(const gl of cfg.glow){
      const gx=gl[0],gy=gl[1]+(gl[3]?Math.sin(T*1.6+gx)*4:0),r=gl[2];
      if(viewBox&&(gx<viewBox.x0-r||gx>viewBox.x1+r||gy<viewBox.y0-r||gy>viewBox.y1+r))continue;
      x.save();x.globalCompositeOperation='lighter';
      x.globalAlpha=.10+.035*Math.sin(T*11+gx)+.02*Math.sin(T*23+1.7);
      if(gl[3])x.filter='hue-rotate('+gl[3]+'deg)';
      x.drawImage(glow1741,gx-r,gy-r,r*2,r*2);x.restore();
      if(!gl[3]&&r>=100){ /* animated flame */
        const f=1+Math.sin(T*13+gx)*.18+Math.sin(T*29+gx*2)*.07;
        x.save();x.translate(gx+Math.sin(T*9+gx)*3,gy+18);
        x.scale(r/130,r/130*f);x.globalCompositeOperation='lighter';
        x.fillStyle='rgba(255,122,40,.7)';x.beginPath();
        x.moveTo(0,-46);x.quadraticCurveTo(24,-8,15,20);
        x.quadraticCurveTo(0,34,-15,20);
        x.quadraticCurveTo(-24,-8,0,-46);x.fill();
        x.fillStyle='rgba(255,224,120,.9)';x.beginPath();
        x.ellipse(0,9,9,18,0,0,7);x.fill();x.restore();}
    }
  }
  function cover1741(bid,cfg,ex,ey){
    for(const o of cfg.obj){
      if(ey>=o[5]-4||ey<=o[2]-40)continue;
      if(ex<o[1]-46||ex>o[1]+o[3]+46)continue;
      const im=imgs1741[bid][o[0]];
      if(!im.complete||!im.naturalWidth)continue;
      const cx0=Math.max(ex-46,o[1]),cy0=Math.max(ey-132,o[2]);
      const cx1=Math.min(ex+46,o[1]+o[3]),cy1=Math.min(ey+8,o[2]+o[4]);
      if(cx1<=cx0||cy1<=cy0)continue;
      x.drawImage(im,cx0-o[1],cy0-o[2],cx1-cx0,cy1-cy0,cx0,cy0,cx1-cx0,cy1-cy0);
    }
  }
  const prevDraw1741=drawInterior;
  drawInterior=function(){
    prevDraw1741();
    if(scene!=='in'||!curB||!CFG1741[curB.id])return;
    const bid=curB.id,cfg=CFG1741[bid];
    living1741(cfg);
    if(curB.settlement&&si){
      const kp=si.keeperPos(curB);cover1741(bid,cfg,kp.x,kp.y);
      const gp=si.guestPos(curB);cover1741(bid,cfg,gp.x,gp.y);
    }else if(ci){
      const L2=ci.layout(curB);
      if(L2)cover1741(bid,cfg,L2.keeper[0],L2.keeper[1]);
      const g=ci.guestPos(curB);cover1741(bid,cfg,g.x,g.y);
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
      cover1741(bid,cfg,hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  const prevFindNear1741=typeof findNear==='function'?findNear:null;
  if(prevFindNear1741)findNear=function(){
    if(scene==='in'&&curB&&CFG1741[curB.id]&&!entranceAnim){
      const cfg=CFG1741[curB.id],t=cfg.talk;
      const d=Math.hypot(hero.x-cfg.keeper[0],hero.y-cfg.keeper[1]);
      if(hero.x>t[0]&&hero.x<t[1]&&hero.y>t[2]&&hero.y<t[3]&&d<t[4])
        return{type:'keeper',tx:cfg.keeper[0],ty:cfg.keeper[1]+40,
          label:'✋ صحبت با '+curB.npc};
    }
    return prevFindNear1741();
  };
  window.__interiorsRedesign1741={cfg:CFG1741,ids:Object.keys(CFG1741),
    humanScale:true,counterAccessible:true,aisleOpen:true,
    depthTaken:true,sam21:true,noPaintedPeople:true,
    newSql:false,extraButton:false};
})();
