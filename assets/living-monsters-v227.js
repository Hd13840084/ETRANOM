/* v227 living monsters + boss rooms (Eron approved design 2026-12-23).
   8 normal types + miniboss per zone, region boss in zone 5: 46/region, 460 total.
   18-24 living individuals per zone roam/sleep/eat, notice, warn, chase around
   obstacles, return to territory; reaching attack range starts card battle.
   60 boss rooms: 50 miniboss + 10 region-boss halls, themed, warned entry,
   emergency exit, chest, long respawn saved per player. Static MOB_POINTS removed. */
const EXTRA_CREATURES=[['خفاش','عنکبوت','موش','کلاغ'],['قورباغه','مار','خرچنگ','سنجاقک'],['گرگ','بز','خفاش','روباه'],['عقرب','مار','سوسک','شاهین'],['عنکبوت','خفاش','کرم','موش'],['دیو','مار','سوسک','خفاش'],['اسکلت','روح','کلاغ','موش'],['خرچنگ','ماهی','مرغ','مار'],['اژدها','پرنده','روح','اسب'],['گرگ','شوالیه','روح','کرکس']];
const EXTRA_DROPS1246=["شکوفایی‌پادشاه", "طاووس‌خزنده", "دریا‌بال‌دار", "خورشید‌زار", "شفق‌جوشان", "زنبور‌پیکار", "دندان‌درخشان", "عقیق‌نیش‌دار", "چنار‌چکش", "سنگ‌رو", "پیمان‌گسترا", "زیتون‌دوان", "سحرگاه‌شهر", "هاگ‌خور", "زغال‌گرز", "عقیق‌سوز", "شاخه‌ریز", "رز‌راهب", "دشت‌رو", "اختاپوس‌کده", "ابر‌برج", "زمین‌شهر", "زمین‌دژ", "سیمرغ‌چین", "شیر‌نیش‌دار", "ویرانی‌شهر", "مهر‌فرمانروا", "آبنوس‌سپر", "ابر‌گشا", "گرگ‌نیزه", "کلاغ‌پیما", "خرچنگ‌ملکه", "آب‌خور", "آسمان‌زائر", "شاخه‌نشان", "سمندر‌پیک", "برنج‌گزنده", "مروارید‌تبر", "کاج‌شهر", "برج‌نگهبان", "انتقام‌چشم‌دار", "دندان‌ماجراجو", "خاکستر‌نیزه", "غار‌پیما", "شن‌تبر", "شغال‌شهر", "روباه‌تبر", "برج‌بال‌دار", "یاقوت‌پیما", "گدازه‌دیده‌بان", "موج‌گرد", "خون‌مرزبان", "چنار‌کمان", "سایه‌ریز", "زمین‌دوان", "خرچنگ‌پاش", "طوفان‌شکن", "انتقام‌گرز", "موم‌سار", "قو‌کمان", "پر‌دوان", "چمن‌سرا", "مرغزار‌پنجه‌دار", "غول‌چرنده", "کویر‌پیما", "خون‌دوان", "آتش‌پیک", "آبشار‌کاهن", "خاکستر‌پرور", "بلور‌دار", "جغد‌ماجراجو", "عاج‌دم‌دار", "هدهد‌فرمانروا", "اژدها‌سار", "عسل‌روان", "سوگند‌چکش", "زمین‌چرنده", "آب‌نگهبان", "مروارید‌خروشان", "موج‌شهر", "جنگل‌تاب", "آبشار‌زار", "شهاب‌پیما", "عسل‌بر", "تاک‌دوان", "دیو‌شهر", "شیشه‌زاد", "پوست‌نیش‌دار", "پل‌سوزان", "آب‌جوشان", "شراب‌شمشیر", "اختاپوس‌سوز", "چشمه‌پادشاه", "سیب‌بر", "قلعه‌خور", "عهد‌پنجه‌دار", "لاک‌پشت‌درنده", "لاجورد‌نشان", "عقرب‌ریز", "خفاش‌گزنده", "شعله‌گشا", "چکاوک‌خروشان", "سحرگاه‌کاهن", "آتش‌گاه", "زنبور‌بال‌دار", "گل‌خور", "گلزار‌نیزه", "وزغ‌پرنده", "عاج‌نیزه", "زمین‌چکش", "دشت‌جوشان", "افسون‌زائر", "زیتون‌چرنده", "قناری‌نگهبان", "سیاره‌نگهبان", "شیشه‌رو", "چکاوک‌برج", "چکاوک‌فشان", "ستاره‌برج", "چشمه‌پیما", "جغد‌زار", "لاک‌پشت‌شهر", "مه‌تبر", "یشم‌سوزان", "خار‌چکش", "شغال‌نشان", "مرجان‌سوز", "کرم‌دژ", "مریم‌خروشان", "خون‌دم‌دار", "بنفشه‌پیکار", "میوه‌پیما", "کهکشان‌چشم‌دار", "رعد‌سفیر", "جغد‌فرمانروا", "جوانه‌نشان", "خرس‌چرنده", "جنگل‌پرور", "چکاوک‌سالار", "شغال‌ریز", "مه‌زار", "شیر‌شهر", "ماه‌تابان", "دشت‌سار", "پیمان‌چرنده", "رعد‌درنده", "بلبل‌شکن", "شعله‌سالار", "سنگ‌پیما", "موج‌گاه", "باد‌بر", "سنبل‌پادشاه", "فلس‌پیشوا", "یوز‌سوز", "قله‌گاه", "سحرگاه‌گزنده", "جوانه‌خزنده", "آبنوس‌رو", "شکوفایی‌مرشد", "ستاره‌تاب", "سرو‌گسترا", "عقیق‌خروشان", "گرگ‌سوزان", "گلزار‌بان", "روباه‌افروز", "دریا‌بان", "سمور‌راهب", "آبشار‌کده", "اژدر‌پادشاه", "کهربا‌کمان", "سوگند‌نشان", "چکاوک‌ریز", "خفاش‌گرز", "دروازه‌بال‌دار", "عاج‌نشان", "ستاره‌سار", "مه‌دم‌دار", "خون‌درخشان", "خاک‌کاهن", "دیو‌تابان", "نقره‌ملکه", "نور‌روان", "بنفشه‌تابان", "سمندر‌دوان", "رعد‌پرور", "اژدر‌رو", "دود‌کاهن", "حلزون‌شهر", "جن‌سرا", "سنجاب‌چکش", "خرس‌فشان", "جوانه‌دار", "قلع‌رزم", "بازالت‌سوزان", "قلع‌تابان", "رز‌گاه", "روباه‌فشان", "بازار‌زاد", "عقیق‌پیکار", "طاووس‌ماجراجو"];
const EXTRA_EPITHET=['خاکسترگرد','سایه‌رو','اخگرچشم','مه‌خور','سنگ‌پوست','بادپا','شب‌گرد','رون‌خورده','خارپوش','زنگارپوش'];
function livingMonsterDef(r,zi,slot){ /* slot 0-7 normal, 8 miniboss, 9 boss */
  const z=MONSTERS_ALL[r]&&MONSTERS_ALL[r][zi-1];if(!z)return null;
  if(slot<4){const d=z[slot];return{name:d[0],drop:d[1],region:r,zi,slot,rank:'normal',rankName:'معمولی',atlas:monsterAtlas(r),cell:(zi-1)*6+slot}}
  if(slot<8){const c=EXTRA_CREATURES[r-1][slot-4],e=EXTRA_EPITHET[(r*3+zi*2+slot)%10];
    return{name:c+' '+e+' '+['سوخته','پژواکی','آهن‌سرد','نمکی','شیشه‌ای','قارچی','ساعتی','گدازه‌ای','یخی','خاکستری'][r-1]+' '+fa(zi), /* v1497 item8: 15 duplicate extra names across regions; region word makes all 460 names distinct */drop:EXTRA_DROPS1246[(r-1)*20+(zi-1)*4+(slot-4)],region:r,zi,slot,rank:'normal',rankName:'معمولی',atlas:monsterAtlas(r),cell:(zi-1)*6+(slot-4),variant:slot-3}}
  const mi=slot===8?4:5,d=z[mi];if(!d)return null;
  return{name:d[0],drop:d[1],region:r,zi,slot,rank:slot===9?'boss':'miniboss',rankName:slot===9?'باس منطقه':'مینی‌باس',atlas:monsterAtlas(r),cell:(zi-1)*6+mi}}
function livingTypeCount(){let n=0;for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)for(let s=0;s<(zi===5?10:9);s++)if(livingMonsterDef(r,zi,s))n++;return n}
const livingByScene={};let livingCooldownUntil=0,bossRoom=null;
function seededRand(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function spawnLiving(r,zi){const key=r+'-'+zi;if(livingByScene[key])return livingByScene[key];
  const rnd=seededRand(r*1000+zi*77+13),count=8 /* v1267 Eron: far fewer monsters, one of each normal type on its own spaced home, no stacked duplicates */,list=[];
  for(let i=0;i<count;i++){const pack=i<9?Math.floor(i/3):-1;
    let cx=pack>=0?420+pack*560+rnd()*160:300+rnd()*1448,cy=pack>=0?760+pack*330+rnd()*120:560+rnd()*1050;
    /* v666 lair homes never sit in the centre landmark, boss doors or
       travel gates; the whole pack territory stays on open ground. */
    if(dist(cx,cy,1024,1048)<360)cx+=cx<1024?-380:380;
    for(const gp of[[1024,470],[420,470],[1024,300],[1024,1780]])
      if(dist(cx,cy,gp[0],gp[1])<300)cy+=cy<gp[1]?-260:260;
    cx=Math.max(300,Math.min(1748,cx));cy=Math.max(560,Math.min(1610,cy));
    const slot=i%8,def=livingMonsterDef(r,zi,slot);
    if(r===1&&zi===1){/* v1185 Burnt Forest homes on open ground:
        entrance/camp/ruins/shrine/root-gate/plateau, never ravine
        or inside landmarks (generic homes put ~half in solids,
        stuck and hidden behind landmark depth entities) */
      const homes1185b=[[700,1620],[1290,1620],[620,1400],[1280,1400],
        [720,800],[1330,800],[620,620],[1400,820],[1024,760]]; /* v1193 spread: entrance was 13 crowded bodies */
      const home1185b=homes1185b[i%homes1185b.length];
      cx=home1185b[0];cy=home1185b[1]}
    if(r===1&&zi===2){/* v1222 Thorn Grove homes on open ground:
        entrance/hedge gaps/arch/summit, never hedges/pools/landmarks */
      const homes1222b=[[850,1620],[1200,1620],[1024,1420],[1024,1040],
        [1024,660],[760,1760],[1290,1760],[700,360],[1450,360]];
      const home1222b=homes1222b[i%homes1222b.length];
      cx=home1222b[0];cy=home1222b[1]}
    if(r===1&&zi===3){/* v1222 Ash Hills homes on open ground:
        south apron/climb foot/summit sides, never massif/landmarks;
        generic homes put bodies inside the mountain, none visible */
      const homes1222c=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [1024,1120],[760,1760],[1290,1760],[800,380],[1250,380]];
      const home1222c=homes1222c[i%homes1222c.length];
      cx=home1222c[0];cy=home1222c[1]}
    if(r===1&&zi===4){/* v1183 fish/eel/crab live in Vardash water,
        reed bird on the bank, the rest on plain/north ground */
      if(slot<3){cx=360+((i*337)%1250);cy=950+((i*173)%210);
        if(Math.abs(cx-740)<190)cx+=300;if(Math.abs(cx-1360)<190)cx-=320}
      else if(slot===3){cx=420+((i*281)%1100);cy=i%2?820:1280}
      else if(cy>830&&cy<1270)cy=cy<1050?700:1400}
    if(r===1&&zi===5){/* v1184 Rootbound homes on open ground,
        entrance pack visible, never inside walls/landmarks/arena */
      const homes1184=[[850,1620],[1200,1620],[700,1420],[1350,1420],
        [760,1040],[1350,1040],[700,600],[1024,1040],[1600,900]];
      const home1184=homes1184[i%homes1184.length];
      cx=home1184[0];cy=home1184[1]}
    if(r===2&&zi===1){/* v1185 Reedbed homes on boardwalk/open banks,
        entrance pack visible, never inside pools/landmarks */
      const homes1185=[[1024,1620],[960,1300],[1080,1220],[1024,820],
        [1080,720],[760,1760],[1280,1780],[1024,430],[1160,400]];
      const home1185=homes1185[i%homes1185.length];
      cx=home1185[0];cy=home1185[1]}
    if(r===2&&zi===2){/* v1186 Sunken Ruins homes on open ground:
        entrance/bridge banks/wall gaps, never canal, walls,
        bells or landmark footprints */
      const homes1186=[[1024,1620],[900,1500],[1160,1500],[1024,1260],
        [1024,820],[880,660],[1170,660],[700,1760],[1360,1760]];
      const home1186=homes1186[i%homes1186.length];
      cx=home1186[0];cy=home1186[1]}
    if(r===2&&zi===3){/* v1187 Floating Roots homes on open shores:
        entrance/lake banks/exit, never lake, pads, roots or
        landmark footprints */
      const homes1187=[[1024,1620],[850,1500],[1200,1500],[700,1760],
        [1360,1760],[1024,430],[850,540],[1200,540],[700,360]];
      const home1187=homes1187[i%homes1187.length];
      cx=home1187[0];cy=home1187[1]}
    if(r===2&&zi===4){/* v1188 Black Mirror homes on open shores:
        entrance/pool banks/summit sides, never slope beside climb,
        pools, slide channels or landmark footprints */
      const homes1188=[[1024,1620],[850,1500],[1200,1500],[700,1760],
        [1360,1760],[700,360],[1360,360],[300,1460],[1780,1460]];
      const home1188=homes1188[i%homes1188.length];
      cx=home1188[0];cy=home1188[1]}
    if(r===2&&zi===5){/* v1189 Swamp Heart homes on open ground:
        entrance/wall gaps/bell banks, never arena, walls, bells,
        pools or landmark footprints */
      const homes1189=[[850,1620],[1200,1620],[760,1180],[1290,1180],
        [1024,1120],[700,640],[1280,660],[700,1420],[1350,1420]];
      const home1189=homes1189[i%homes1189.length];
      cx=home1189[0];cy=home1189[1]}
    if(r===3&&zi===1){/* v1190 Frozen Gorge homes on open snow:
        entrance/bridge banks/exit, never gorge, bridge towers,
        crystals or landmark footprints */
      const homes1190=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,820],[1290,820],[700,620],[1350,620],[1024,700]];
      const home1190=homes1190[i%homes1190.length];
      cx=home1190[0];cy=home1190[1]}
    if(r===3&&zi===2){/* v1191 Abandoned Iron Mine homes on open
        snow: entrance/side banks/west-east paths, never slope beside
        climb, summit, crystals or landmark footprints */
      const homes1191=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [340,1180],[1710,1180],[220,760],[1830,760],[1024,1240]];
      const home1191=homes1191[i%homes1191.length];
      cx=home1191[0];cy=home1191[1]}
    if(r===3&&zi===3){/* v1192 Crystal Cave homes on open snow:
        entrance/south bank/north bank/mouth sides, never shaft
        beside cage, counterweight, carts, crystals or landmarks */
      const homes1192=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [1024,1320],[760,820],[1300,760],[700,620],[1024,760]];
      const home1192=homes1192[i%homes1192.length];
      cx=home1192[0];cy=home1192[1]}
    if(r===3&&zi===4){/* v1193 Windward Fortress homes on open
        snow: entrance/slide aprons/side banks, never slide banks,
        towers, crystals or landmark footprints */
      const homes1193=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [1024,1320],[340,620],[1680,560],[430,1320],[1620,1320]];
      const home1193=homes1193[i%homes1193.length];
      cx=home1193[0];cy=home1193[1]}
    if(r===3&&zi===5){/* v1194 Iron Peak homes on open snow:
        entrance/wall gaps/arena south, never arena, walls,
        pillars, throne, boss, crystals or landmark footprints */
      const homes1194=[[850,1620],[1200,1620],[760,1180],[1290,1180],
        [1024,1120],[700,640],[1280,660],[760,1420],[1290,1420]];
      const home1194=homes1194[i%homes1194.length];
      cx=home1194[0];cy=home1194[1]}
    if(r===4&&zi===1){/* v1195 Salt Shore homes: shore snake
        lives in the sea away from pier and boat, the rest on
        open south/north banks, never sea, pier, boat, palms,
        salt crystals or landmark footprints */
      if(slot===2){const sea1195=[[420,1040],[1620,1040],[620,980],[1450,1120]];
        const homeSea1195=sea1195[i%sea1195.length];
        cx=homeSea1195[0];cy=homeSea1195[1]}
      else{const homes1195=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [700,760],[1350,760],[760,620],[1290,620]];
        const home1195=homes1195[i%homes1195.length];
        cx=home1195[0];cy=home1195[1]}}
    if(r===4&&zi===2){/* v1196 Shipwreck homes on open ground:
        entrance/climb apron/west-east banks/summit sides, never
        cliff beside climb, ship, palms, salt crystals or
        landmark footprints */
      const homes1196=[[850,1620],[1200,1620],[760,1420],[1240,1560],
        [340,1120],[1720,1120],[820,460],[1220,460]];
      const home1196=homes1196[i%homes1196.length];
      cx=home1196[0];cy=home1196[1]}
    if(r===4&&zi===3){/* v1197 Lightning Rocks homes: electric
        eel lives in the brine away from stones and rods, the
        rest on open south/north banks, never brine, stones,
        rods, palms, salt crystals or landmark footprints */
      if(slot===0){const brine1197=[[420,820],[1620,820],[620,1160],[1450,760]];
        const homeBrine1197=brine1197[i%brine1197.length];
        cx=homeBrine1197[0];cy=homeBrine1197[1]}
      else{const homes1197=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [700,560],[1350,560],[760,460],[1290,460]];
        const home1197=homes1197[i%homes1197.length];
        cx=home1197[0];cy=home1197[1]}}
    if(r===4&&zi===5){/* v1199 Eye of Storm homes on open
        shore: entrance/wall gaps/arena south, never arena,
        walls, pillars, rods, throne, boss, palms, salt
        crystals or landmark footprints */
      const homes1199=[[850,1620],[1200,1620],[760,1180],[1290,1180],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1199=homes1199[i%homes1199.length];
      cx=home1199[0];cy=home1199[1]}
    if(r===5&&zi===1){/* v1200 Glass Canyon homes on open
        banks: entrance/bridge aprons/north shore, never canyon,
        bridge, glass trees, rocks, crystals or landmarks */
      const homes1200=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1280],[1290,1280],[760,800],[1290,800],[760,620],[1290,620]];
      const home1200=homes1200[i%homes1200.length];
      cx=home1200[0];cy=home1200[1]}
    if(r===5&&zi===2){/* v1201 Mirror Maze homes on open
        corridors: entrance/east gap/middle/west gap/north,
        never mirror walls, kiln, glass trees, rocks, crystals
        or landmark footprints */
      const homes1201=[[850,1620],[1200,1620],[1024,1500],
        [1620,1180],[1200,1240],[850,1240],[420,900],
        [850,860],[1200,860],[700,560],[1350,560]];
      const home1201=homes1201[i%homes1201.length];
      cx=home1201[0];cy=home1201[1]}
    if(r===5&&zi===3){/* v1202 Molten Oasis homes: molten toad
        lives in the molten lake away from glass stones, the
        rest on open south/north banks, never lake, stones,
        springs, pillars, glass trees, crystals or landmarks */
      if(slot===0){const molten1202=[[420,820],[1620,820],[620,1160],[1450,760]];
        const homeMolten1202=molten1202[i%molten1202.length];
        cx=homeMolten1202[0];cy=homeMolten1202[1]}
      else{const homes1202=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[700,460],[1350,460]];
        const home1202=homes1202[i%homes1202.length];
        cx=home1202[0];cy=home1202[1]}}
    if(r===5&&zi===4){/* v1203 Mirage Dune homes on open
        ground: entrance/side aprons/summit/north shore, never
        dune body beside climb, glass trees, rocks, crystals
        or landmark footprints */
      const homes1203=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [420,1240],[1630,1240],[360,900],[1690,900],[850,500],
        [680,400],[1370,400]];
      const home1203=homes1203[i%homes1203.length];
      cx=home1203[0];cy=home1203[1]}
    if(r===5&&zi===5){/* v1204 Burnt Mirror homes on open
        ground: entrance/wall gaps/arena south, never arena,
        walls, pillars, throne, boss, glass trees, crystals
        or landmark footprints */
      const homes1204=[[850,1620],[1200,1620],[700,1180],[1350,1180],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1204=homes1204[i%homes1204.length];
      cx=home1204[0];cy=home1204[1]}
    if(r===6&&zi===1){/* v1205 Cap Bridge homes on open
        banks: entrance/bridge aprons/north shore, never chasm,
        bridge, mushrooms, willows, rocks, crystals, vents or
        landmark footprints */
      const homes1205=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1280],[1290,1280],[760,800],[1290,800],[760,620],[1290,620]];
      const home1205=homes1205[i%homes1205.length];
      cx=home1205[0];cy=home1205[1]}
    if(r===6&&zi===2){/* v1206 Crystal Pool homes: crystal-back
        toad lives in the pool away from the floating caps, the
        rest on open south/north banks, never pool, caps,
        mushrooms, willows, rocks, crystals, vents or landmarks */
      if(slot===1){const pool1206=[[420,820],[1620,820],[620,1160],[1450,760]];
        const homePool1206=pool1206[i%pool1206.length];
        cx=homePool1206[0];cy=homePool1206[1]}
      else{const homes1206=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[700,460],[1350,460]];
        const home1206=homes1206[i%homes1206.length];
        cx=home1206[0];cy=home1206[1]}}
    if(r===6&&zi===3){/* v1207 Root Climb homes: lantern-eye
        fish and spore-electric eel live in the black river
        away from the root bridge, the rest on open south
        bank, climb apron and summit, never river, bridge,
        cliff beside climb, mushrooms, willows, rocks,
        crystals, vents or landmarks */
      if(slot===0||slot===2){const river1207=[[420,1195],[760,1195],[1024,1195],[1680,1195]];
        const homeRiver1207=river1207[i%river1207.length];
        cx=homeRiver1207[0];cy=homeRiver1207[1]}
      else{const homes1207=[[850,1620],[1200,1620],[760,1420],[1100,1420],
        [760,1090],[1640,1090],[850,500],[1200,500],[700,400],[1350,400]];
        const home1207=homes1207[i%homes1207.length];
        cx=home1207[0];cy=home1207[1]}}
    if(r===6&&zi===4){/* v1208 Glowing Cave homes: spore snake
        lives in the glowing pools away from the maze gaps, the
        rest on open maze corridors, cave-mouth sides and
        entrance, never walls, pools, mouth sides, mushrooms,
        willows, rocks, crystals, vents or landmarks */
      if(slot===5){const pool1208=[[520,960],[1540,620]];
        const homePool1208=pool1208[Math.floor(i/8)%pool1208.length];
        cx=homePool1208[0];cy=homePool1208[1]}
      else{const homes1208=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [1600,1180],[850,1180],[300,900],[850,900],[1600,880],
        [700,620],[1400,620]];
        const home1208=homes1208[i%homes1208.length];
        cx=home1208[0];cy=home1208[1]}}
    if(r===6&&zi===5){/* v1209 Dark-Light Mother homes on open
        ground: entrance/wall gaps/arena south, never arena,
        walls, pillars, throne, boss, mushrooms, willows,
        rocks, crystals, vents or landmark footprints */
      const homes1209=[[850,1620],[1200,1620],[700,1180],[1350,1180],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1209=homes1209[i%homes1209.length];
      cx=home1209[0];cy=home1209[1]}
    if(r===7&&zi===1){/* v1210 Gear Bridge homes on open
        banks: entrance/bridge aprons/north shore, never chasm,
        bridge, clock trees, gear rocks, time crystals,
        lanterns, houses or landmark footprints */
      const homes1210=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1280],[1290,1280],[760,800],[1290,800],[760,620],[1290,620]];
      const home1210=homes1210[i%homes1210.length];
      cx=home1210[0];cy=home1210[1]}
    if(r===7&&zi===2){/* v1211 Rooftop Planks homes on open
        south/north banks: entrance/plank aprons/north shore,
        never alley, planks, clock trees, gear rocks, time
        crystals, lanterns, houses or landmark footprints */
      const homes1211=[[850,1620],[1200,1620],[760,1320],[1290,1320],
        [700,1620],[1350,1560],[850,560],[1200,560],[760,300],[1290,300]];
      const home1211=homes1211[i%homes1211.length];
      cx=home1211[0];cy=home1211[1]}
    if(r===7&&zi===3){/* v1212 Pendulum Market homes on open
        south/north banks: entrance/pendulum aprons/north shore,
        never pit, pendulums, clock trees, gear rocks, time
        crystals, lanterns, stalls or landmark footprints */
      const homes1212=[[850,1620],[1200,1620],[760,1320],[1290,1320],
        [700,1620],[1350,1560],[850,560],[1200,560],[760,300],[1290,300]];
      const home1212=homes1212[i%homes1212.length];
      cx=home1212[0];cy=home1212[1]}
    if(r===7&&zi===4){/* v1213 Inverted Clocktower homes on open
        south apron, climb foot and north shore, never tower body,
        climb, clock trees, gear rocks, time crystals, lanterns,
        houses or landmark footprints */
      const homes1213=[[850,1620],[1200,1620],[850,1320],[1200,1320],
        [700,1620],[1350,1560],[800,300],[1250,300],[760,1180],[1290,1180]];
      const home1213=homes1213[i%homes1213.length];
      cx=home1213[0];cy=home1213[1]}
    if(r===7&&zi===5){/* v1214 Clock Heart homes on open
        ground: entrance/wall gaps/arena south, never arena,
        walls, pillars, throne, boss, clock trees, gear rocks,
        time crystals, lanterns, houses or landmark footprints */
      const homes1214=[[850,1620],[1200,1620],[700,1180],[1350,1180],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1214=homes1214[i%homes1214.length];
      cx=home1214[0];cy=home1214[1]}
    if(r===8&&zi===1){/* v1215 Lava Bridge homes on open
        banks: entrance/bridge aprons/north shore, never lava,
        bridge, ash trees, obsidian rocks, fire crystals,
        lanterns, vents or landmark footprints */
      const homes1215=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1280],[1290,1280],[760,800],[1290,800],[760,620],[1290,620]];
      const home1215=homes1215[i%homes1215.length];
      cx=home1215[0];cy=home1215[1]}
    if(r===8&&zi===2){/* v1216 Obsidian Stones homes: molten
        fish and fire-river snake live in the black lava away
        from the stepping stones, the rest on open south/north
        banks, never lava, stones, ash trees, obsidian rocks,
        fire crystals, lanterns, vents or landmark footprints */
      if(slot<2){const lava1216=[[420,820],[1620,820],[620,1160],[1450,760]];
        const homeLava1216=lava1216[i%lava1216.length];
        cx=homeLava1216[0];cy=homeLava1216[1]}
      else{const homes1216=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[700,460],[1350,460]];
        const home1216=homes1216[i%homes1216.length];
        cx=home1216[0];cy=home1216[1]}}
    if(r===8&&zi===3){/* v1217 Volcano Climb homes on open
        south apron, climb foot and summit sides, never volcano
        body, climb, cave mouth, ash trees, obsidian rocks,
        fire crystals, lanterns, vents or landmark footprints */
      const homes1217=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1180],[1290,1180],[800,300],[1250,300]];
      const home1217=homes1217[i%homes1217.length];
      cx=home1217[0];cy=home1217[1]}
    if(r===8&&zi===4){/* v1218 Ash Slide homes on open south
        apron, slide foot and north shore, never crater body,
        slide, ash trees, obsidian rocks, fire crystals,
        lanterns, vents or landmark footprints */
      const homes1218=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[800,300],[1250,300]];
      const home1218=homes1218[i%homes1218.length];
      cx=home1218[0];cy=home1218[1]}
    if(r===8&&zi===5){/* v1219 Molten Heart homes on open
        ground: entrance/wall gaps/arena south, never arena,
        walls, pillars, throne, boss, ash trees, obsidian rocks,
        fire crystals, lanterns, vents or landmark footprints */
      const homes1219=[[850,1620],[1200,1620],[680,1240],[1368,1240],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1219=homes1219[i%homes1219.length];
      cx=home1219[0];cy=home1219[1]}
    if(r===9&&zi===1){/* v1220 Ice Bridge homes on open south
        and north banks, never storm chasm, bridge, towers, snow
        pines, shard rocks, ice crystals, lanterns, frost vents
        or landmark footprints */
      const homes1220=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[800,300],[1250,300]];
      const home1220=homes1220[i%homes1220.length];
      cx=home1220[0];cy=home1220[1]}
    if(r===9&&zi===2){/* v1223 Glacier Climb homes on open south
        apron, climb foot and summit sides, never glacier body,
        climb, silent tomb, snow pines, shard rocks, ice
        crystals, lanterns, frost vents or landmark footprints */
      const homes1223=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1180],[1290,1180],[800,300],[1250,300]];
      const home1223=homes1223[i%homes1223.length];
      cx=home1223[0];cy=home1223[1]}
    if(r===9&&zi===3){/* v1224 Mirror Lake homes: lake dragon
        and ice-spear fish live in the mirror lake away from
        the floes, the rest on open south/north banks, never
        lake, floes, snow pines, shard rocks, ice crystals,
        lanterns, frost vents or landmark footprints */
      if(slot===0||slot===2){const lake1224=[[420,820],[1620,820],[620,1160],[1450,760]];
        const homeLake1224=lake1224[i%lake1224.length];
        cx=homeLake1224[0];cy=homeLake1224[1]}
      else{const homes1224=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[800,300],[1250,300]];
        const home1224=homes1224[i%homes1224.length];
        cx=home1224[0];cy=home1224[1]}}
    if(r===9&&zi===4){/* v1225 Dead Kings Hall homes on open
        south/north banks, never hall body beside slide, slide,
        snow pines, shard rocks, ice crystals, lanterns, frost
        vents or landmark footprints */
      const homes1225=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[800,300],[1250,300]];
      const home1225=homes1225[i%homes1225.length];
      cx=home1225[0];cy=home1225[1]}
    if(r===9&&zi===5){/* v1226 Eternal Ice homes on open
        ground: entrance/wall gaps/arena south, never arena,
        walls, pillars, throne, boss, snow pines, shard rocks,
        ice crystals, lanterns, frost vents or landmarks */
      const homes1226=[[850,1620],[1200,1620],[680,1240],[1368,1240],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1226=homes1226[i%homes1226.length];
      cx=home1226[0];cy=home1226[1]}
    if(r===10&&zi===1){/* v1227 Sky Rift homes on open south
        and north banks, never rift, bridge, towers, sky pines,
        shard rocks, crown crystals, lanterns, vents or landmarks */
      const homes1227=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[800,300],[1250,300]];
      const home1227=homes1227[i%homes1227.length];
      cx=home1227[0];cy=home1227[1]}
    if(r===10&&zi===2){/* v1228 floating-island homes on open
        south and north shores, never rift, islands, sky pines,
        shard rocks, crown crystals, lanterns, vents or landmarks */
      const homes1228=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,560],[1290,560],[800,300],[1250,300]];
      const home1228=homes1228[i%homes1228.length];
      cx=home1228[0];cy=home1228[1]}
    if(r===10&&zi===3){/* v1229 crown-climb homes on open south
        apron, climb foot and summit sides, never crown massif,
        climb, dead-light river, gate, sky pines, shard rocks,
        crown crystals, lanterns, vents or landmarks */
      const homes1229=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,1180],[1290,1180],[800,300],[1250,300]];
      const home1229=homes1229[i%homes1229.length];
      cx=home1229[0];cy=home1229[1]}
    if(r===10&&zi===4){/* v1230 broken-crown-hall homes on open
        south apron, slide foot and north shore, never hall body,
        ash slide, sky pines, shard rocks, crown crystals,
        lanterns, vents or landmarks */
      const homes1230=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [760,520],[1290,520],[800,300],[1250,300]];
      const home1230=homes1230[i%homes1230.length];
      cx=home1230[0];cy=home1230[1]}
    if(r===10&&zi===5){/* v1231 Sky Rift Heart homes on open
        ground: entrance/wall gaps/arena south, never arena,
        walls, pillars, throne, boss, sky pines, shard rocks,
        crown crystals, lanterns, vents or landmarks */
      const homes1231=[[850,1620],[1200,1620],[680,1240],[1368,1240],
        [1024,1120],[700,980],[1350,980],[760,1420],[1290,1420]];
      const home1231=homes1231[i%homes1231.length];
      cx=home1231[0];cy=home1231[1]}
    if(r===4&&zi===4){/* v1198 Lighthouse stairs homes: open
        south shore and west/east banks beside the rock, never
        rock, stairs, lighthouse, palms, salt crystals or
        landmark footprints */
      const homes1198=[[850,1620],[1200,1620],[760,1420],[1290,1420],
        [360,900],[1690,900],[360,1240],[1690,1240]];
      const home1198=homes1198[i%homes1198.length];
      cx=home1198[0];cy=home1198[1]}
    list.push({id:key+'-'+i,def,slot,x:cx+(rnd()-.5)*90,y:cy+(rnd()-.5)*70 /* v1193 spawn spacing */,homeX:cx,homeY:cy,dir:rnd()<.5?-1:1,
      state:['roam','roam','idle','sleep','eat'][Math.floor(rnd()*5)],t:rnd()*4,phase:rnd()*6,alert:0,speed:52+((r+zi+slot)%5)*13,
      pack,deadUntil:0,hpFrac:1,atkT:0})}
  livingByScene[key]=list;return list}
function livingSolid(px,py){return px<150||px>1898||py<430||py>1720||((px-1024)/95)**2+((py-940)/48)**2<1||dist(px,py,1024,300)<120||dist(px,py,1024,1780)<120||dist(px,py,1024,470)<104||dist(px,py,420,470)<104} /* v829 monster pathing: real centre fire + doors only, no undrawn props */
function moveLiving(e,tx,ty,sp,dt){
  const aquatic1183=(scene==='z1_4'&&e.slot<3)||
    (scene==='z4_1'&&e.slot===2)||
    (scene==='z4_3'&&e.slot===0)||
    (scene==='z5_3'&&e.slot===0)||
    (scene==='z6_2'&&e.slot===1)||
    (scene==='z6_3'&&(e.slot===0||e.slot===2))||
    (scene==='z6_4'&&e.slot===5)||
    (scene==='z8_2'&&e.slot<2)||
    (scene==='z9_3'&&(e.slot===0||e.slot===2)); /* v1224 lake dragon/ice-spear fish in mirror lake */
  if(aquatic1183){ty=scene==='z6_3'?Math.max(1150,Math.min(1240,ty)):(scene==='z4_3'||scene==='z6_2'||scene==='z8_2'||scene==='z9_3')?Math.max(720,Math.min(1180,ty))
      :Math.max(925,Math.min(1175,ty));
    tx=Math.max(240,Math.min(1808,tx));
    if(scene==='z4_1')tx=e.homeX<1024?Math.min(tx,900):Math.max(tx,1150);
    if(scene==='z5_3'||scene==='z6_2'||scene==='z8_2'||scene==='z9_3')tx=e.homeX<1024?Math.min(tx,760):Math.max(tx,1290); /* v1224 mirror-lake aquatic stays away from floes */
    if(scene==='z6_3')tx=e.homeX<1360?Math.min(tx,1240):Math.max(tx,1480);
    if(scene==='z6_4'){tx=Math.max(e.homeX-58,Math.min(e.homeX+58,tx));
      ty=Math.max(e.homeY-30,Math.min(e.homeY+30,ty))}} /* v1208 pool snake stays in its own pool */
  const d=dist(e.x,e.y,tx,ty);if(d<8)return true;
  let dx=(tx-e.x)/d,dy=(ty-e.y)/d;
  /* v1180 live eel/fish on grass, monsters in river/fire/gate:
     movement ignored the danger area solids. Block entering an
     area solid; a monster already inside one may walk out. */
  const area1180=window.__dangerSeparate1161&&
    window.__dangerSeparate1161.areas[scene];
  const inSolid1180=area1180&&area1180.solids(e.x,e.y);
  for(const a of[0,.7,-.7,1.3,-1.3]){const c=Math.cos(a),s=Math.sin(a),rx=dx*c-dy*s,ry=dx*s+dy*c;
    const nx=e.x+rx*54,ny=e.y+ry*54;
    if(!livingSolid(nx,ny)&&(!area1180||inSolid1180||
       (aquatic1183&&((ny>640&&ny<1260)||scene==='z6_4'))||!area1180.solids(nx,ny))){
      e.x+=rx*sp*dt;e.y+=ry*sp*dt;e.dir=rx>=0?1:-1;
      e.phase+=sp*dt/96;return false /* v1193 stride-matched cadence, no sliding */}}
  return false}
/* v1242 item11 forced battles never interrupt without cause:
   living module activates mid lazy-load (module ~17/142), so aggro
   could start behind the loading screen; panels/map/auth/hidden
   tab/entrance animation/interact points are all calm, entry and
   loading-done grant grace, warning is longer, leash shorter. */
let _modulesDone1242=false;
function clearAggro1242(){for(const key in livingByScene)
  for(const e of livingByScene[key]){e.alert=0;
    if(e.state==='chase')e.state='return'}
  if(typeof bossRoom!=='undefined'&&bossRoom)bossRoom.alert=0}
function forcedCalm1242(ms,reason){
  livingCooldownUntil=Math.max(livingCooldownUntil,Date.now()+ms);
  clearAggro1242();
  if(typeof window!=='undefined')window.__forcedBattle1242={item11:true,calmMs:ms,reason:reason||'',
    sight:145,sleepSight:95,warnSeconds:[4.5,7.1],contact:40,
    leash:260,chaseSpeed:.82,entryGraceMs:12000,
    loadingGraceMs:10000,panelCalmMs:90000,closeCalmMs:20000,
    fleeCalmMs:90000,victoryCalmMs:45000,noBattleWhileLoading:true,
    noBattleWhilePanel:true,safeInteract:true,extraButton:false,
    newSql:false}}
function forcedBlocked1242(){
  if(typeof battle!=='undefined'&&battle)return true;
  if(typeof panelOpen!=='undefined'&&panelOpen)return true;
  if(typeof authOpen!=='undefined'&&authOpen)return true;
  if(typeof entranceAnim!=='undefined'&&entranceAnim)return true;
  if(typeof document!=='undefined'&&document.hidden)return true;
  if(typeof document!=='undefined'&&document.body&&
     document.body.classList&&
     document.body.classList.contains('panel-open'))return true;
  if(typeof window!=='undefined'&&window.__modules1241total>0&&
     !window.__modules1241done)return true; /* still loading */
  return false}
function startLivingBattle(e,pack){
  if(!(e.__drawnAt1268&&Date.now()-e.__drawnAt1268<1800))return; /* v1268 no invisible attacker */
  if(forcedBlocked1242()||Date.now()<livingCooldownUntil)return;
  if(dist(e.x,e.y,hero.x,hero.y)>64)return; /* real contact only,
    hero who fled during the frame is never teleported into battle */
  if(typeof near!=='undefined'&&near&&near.type!=='mob')return;
  const i=sceneInfo(),z=zoneObj(i.r,i.zi);
  const mates=pack.filter(m=>m!==e&&m.pack===e.pack&&e.pack>=0&&!m.deadUntil).slice(0,2);
  const mob={...z,mi:e.slot<4?e.slot:0,mob:e.def.name,def:e.def,livingId:e.id,forcedLiving1253:true,packMates:mates.map(m=>m.def.name),packMateIds:mates.map(m=>m.id),packMateDefs:mates.map(m=>m.def)};
  livingCooldownUntil=Date.now()+60000;startBattle(mob); /* v1199 traversal cooldown 60s */
  if(mates.length&&battle)battle.log.push(fa(mates.length+1)+' هیولای هم‌گله وارد نبرد شدند: '+e.def.name+' و '+mates.map(m=>m.def.name).join('، ')+' — جان و حمله گله بیشتر است.')}
function updateLiving(dt){const i=sceneInfo();if(!i||i.kind!=='zone')return;
  if(typeof window!=='undefined'&&window.__modules1241total>0&&
     window.__modules1241done&&!_modulesDone1242){
    _modulesDone1242=true;forcedCalm1242(10000,'loading-done');return}
  if(forcedBlocked1242()){clearAggro1242();return}
  const idle1253=Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000;if(idle1253){clearAggro1242();return} /* v1253 idle standing hero: no alert, no chase, no forced damage (live HP132->54 idle area3) */
  const safeNear1242=typeof near!=='undefined'&&near&&
    near.type!=='mob'; /* safe interact/gate/NPC bubble, roam lives */
  /* v1209 live FPS3-7 final6 avg7 worst5 root: moveHero wrapper
     calls updateLiving once per sim substep, so at FPS6 the whole
     monster loop (separation scan, zoneObj per monster, roam solid
     probes) ran 4x per rendered frame for the same elapsed time.
     Coalesce substeps inside one frame into a single update with
     the accumulated dt; monsters keep real-time speed. */
  const nowMs1209=performance.now();
  updateLiving._acc1209=(updateLiving._acc1209||0)+dt;
  if(nowMs1209-(updateLiving._last1209||0)<12&&updateLiving._acc1209<.2)return;
  dt=Math.min(updateLiving._acc1209,.25);updateLiving._acc1209=0;
  updateLiving._last1209=nowMs1209;
  const list=spawnLiving(i.r,i.zi),now=Date.now(),zoneMax1209=zoneObj(i.r,i.zi).lvMax;
  const sep1208=typeof perfScale==='undefined'||perfScale>=.62||
    now-(updateLiving._sep1208||0)>=90; /* v1208 live FPS7-8: O(n^2) separation ran every sim substep */
  if(sep1208)updateLiving._sep1208=now;
  for(let pass1193=0;sep1208&&pass1193<((typeof perfScale!=='undefined'&&perfScale<.62)?1:2);pass1193++) /* v1199 FPS: separation O(n^2) passes adapt to perf */
  for(let a1189=0;a1189<list.length;a1189++)for(let b1189=a1189+1;b1189<list.length;b1189++){
    const ea=list[a1189],eb=list[b1189];if(ea.deadUntil||eb.deadUntil)continue;
    let dd=dist(ea.x,ea.y,eb.x,eb.y);
    if(dd<124){const ang1193=(a1189*2.4+b1189)*1.7;
      const ux=dd>1?(eb.x-ea.x)/dd:Math.cos(ang1193),
        uy=dd>1?(eb.y-ea.y)/dd:Math.sin(ang1193),push=(124-Math.max(dd,1))/2;
      const area1193=window.__dangerSeparate1161&&window.__dangerSeparate1161.areas[scene];
      const free1193=(px,py)=>!area1193||!area1193.solids(px,py);
      if(free1193(ea.x-ux*push,ea.y-uy*push)){ea.x-=ux*push;ea.y-=uy*push}
      if(free1193(eb.x+ux*push,eb.y+uy*push)){eb.x+=ux*push;eb.y+=uy*push}}} /* v1193 6-pass separation: bodies keep 124px spacing, never pushed into solids */
  for(const e of list){if(e.deadUntil){if(now>e.deadUntil&&dist(e.x,e.y,hero.x,hero.y)>620){e.deadUntil=0;e.x=e.homeX;e.y=e.homeY;e.state='roam';e.hpFrac=1}continue}
    const d=dist(e.x,e.y,hero.x,hero.y);e.t-=dt;e.atkT=Math.max(0,e.atkT-dt);
    const sleeping=e.state==='sleep'||e.state==='eat',sight=sleeping?95:145; /* v1242 item11 smaller sight, warning before chase */
    const over1199=typeof S!=='undefined'&&S.lv>zoneMax1209+2; /* v1209 zoneObj hoisted out of monster loop */ /* overlevel hero is never ambushed; interact still battles */
    if(!safeNear1242&&!over1199&&d<sight&&now>=livingCooldownUntil){e.alert=Math.min(1,e.alert+dt*(d<100?.22:.14)); /* v1242 4.5-7.1s visible warning */
      if(e.alert>=1){e.state='chase';
        if(d<40){e.atkT=.45;startLivingBattle(e,list);return} /* v1242 battle only on real contact */
        moveLiving(e,hero.x,hero.y,e.speed*.82,dt);continue}}
    else e.alert=Math.max(0,e.alert-dt*1.1); /* v1242 warning fades fast once clear */
    if(e.state==='chase'){if(safeNear1242||d>260||now<livingCooldownUntil) /* v1242 short leash, fleeing works */{e.state='return'}else{moveLiving(e,hero.x,hero.y,e.speed*.82,dt);continue}} /* v1199 short leash, hero can outrun */
    if(e.state==='return'){if(moveLiving(e,e.homeX,e.homeY,e.speed*1.25,dt)){e.state='roam';e.hpFrac=Math.min(1,e.hpFrac+.25)}continue}
    if(e.t<=0){e.t=2+Math.random()*4;e.state=['roam','idle','sleep','eat','roam'][Math.floor(Math.random()*5)];
      const area1185=window.__dangerSeparate1161&&
        window.__dangerSeparate1161.areas[scene];
      const bad1185=(px,py)=>livingSolid(px,py)||
        (area1185&&area1185.solids(px,py)&&
         !(scene==='z1_4'&&e.slot<3&&py>880&&py<1220)&&
         !(scene==='z4_3'&&e.slot===0&&py>656&&py<1244)&&
         !(scene==='z6_2'&&e.slot===1&&py>650&&py<1230)&&
         !(scene==='z6_3'&&(e.slot===0||e.slot===2)&&py>1132&&py<1258)&&
         !(scene==='z6_4'&&e.slot===5&&
           ((px-520)**2+(py-960)**2<85**2||(px-1540)**2+(py-620)**2<79**2))); /* v1208 pool snake roams its pool */
      e.tx=e.homeX+(Math.random()-.5)*520;e.ty=e.homeY+(Math.random()-.5)*380;for(let k=0;k<12&&bad1185(e.tx,e.ty);k++){e.tx=e.homeX+(Math.random()-.5)*360;e.ty=e.homeY+(Math.random()-.5)*260}if(bad1185(e.tx,e.ty)){e.tx=e.homeX;e.ty=e.homeY}} /* v1185 roam target open vs area solids too: ravine/pools/landmarks never swallow monsters */
    if(e.state==='roam'&&e.tx!==undefined)moveLiving(e,e.tx,e.ty,e.speed,dt)}}
/* v1201 live forced battle while opening the map (HP 65->54):
   alert/chase kept running behind the panel click. Opening any
   panel/atlas clears alert+chase and grants 90s calm; closing
   grants 20s so the hero is never ambushed out of a panel. */
function panelCalm1201(ms){forcedCalm1242(ms,'panel')} /* v1242 map/panel calm clears boss alert too */
const _travel1242=typeof travelTo==='function'?travelTo:null;
if(_travel1242)travelTo=function(next,px,py,face){
  const r=_travel1242(next,px,py,face);
  const i=typeof sceneInfo==='function'?sceneInfo():null;
  if(i&&i.kind==='zone')forcedCalm1242(12000,'entry');
  return r}; /* v1242 entering an area never ambushes at the gate */
const _openPanel1201=typeof openPanel==='function'?openPanel:null;
if(_openPanel1201)openPanel=function(html,kind){
  panelCalm1201(90000);return _openPanel1201(html,kind)};
const _closePanel1201=typeof closePanel==='function'?closePanel:null;
if(_closePanel1201)closePanel=function(){
  const r=_closePanel1201();panelCalm1201(20000);return r};
/* Boss rooms */
const BOSS_ROOM_POS={mini:[1024,410],boss:[420,470]}; /* v859 mini door ring on the plate north arch, boss hall on NW structure */
function bossRoomDef(r,zi,kind){return livingMonsterDef(r,zi,kind==='boss'?9:8)}
function bossRoomKey(r,zi,kind){return 'bossroom-'+r+'-'+zi+'-'+kind}
function bossRoomReady(r,zi,kind){if(!S.bossRooms)S.bossRooms={};return (S.bossRooms[bossRoomKey(r,zi,kind)]||0)<=Date.now()}
function bossRoomValid559(r,zi,kind){return Number.isInteger(r)&&r>=1&&r<=10&&Number.isInteger(zi)&&zi>=1&&zi<=5&&(kind==='boss'||kind==='mini')&&!!bossRoomDef(r,zi,kind)} /* v559 boss room identity guard */
function showBossRoomGate(r,zi,kind){if(!bossRoomValid559(r,zi,kind))return toast('این اتاق باس وجود ندارد.');const def=bossRoomDef(r,zi,kind),z=zoneObj(r,zi); /* v560 gate identity guard */
  const final1251=kind==='boss'&&zi===5&&r<10,open1251=final1251&&typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(r+1);
  if(!bossRoomReady(r,zi,kind)&&!open1251){const mins=Math.ceil((S.bossRooms[bossRoomKey(r,zi,kind)]-Date.now())/60000);
    openPanel('<h2>🚪 اتاق '+(kind==='boss'?'باس منطقه':'مینی‌باس')+'</h2><div class="sub">'+def.name+' شکست خورده و '+fa(mins)+' دقیقه دیگر برمی‌گردد.</div>'+closeBtn);return}
  openPanel('<h2>⚠️ '+(kind==='boss'?'تالار باس منطقه':'اتاق مینی‌باس')+' — '+def.name+'</h2>'+
  '<div class="sub">'+REGIONS[r-1].icon+' منطقه '+fa(r)+' — '+z.name+'<br>سطح پیشنهادی: '+fa(z.lv+1)+' تا '+fa(z.lvMax+1)+'<br>'+(final1251?(open1251?'🔓 دروازه منطقه '+fa(r+1)+' — '+REGIONS[r].name+' داخل تالار برای تو باز است و همیشه باز می‌ماند.':'🔒 دروازه منطقه '+fa(r+1)+' — '+REGIONS[r].name+' داخل همین تالار است؛ پس از شکست '+def.name+' برای همیشه برای تو باز می‌شود.')+'<br>':'')+(open1251&&!bossRoomReady(r,zi,kind)?'باس هنوز برنگشته؛ می‌توانی آزادانه از دروازه بگذری یا برگردی.':'در اتاق بسته می‌شود؛ خروج اضطراری هنگام زنده بودن باس ۱۰٪ سکه‌هایت را می‌گیرد.')+'</div>'+
  '<div class="row"><button class="btn gold" onclick="enterBossRoom('+r+','+zi+',\''+kind+'\')">🚪 ورود به تالار</button></div>'+closeBtn)} /* v1251 final-boss room gate explained at its own door */
function enterBossRoom(r,zi,kind){if(!bossRoomValid559(r,zi,kind))return toast('این اتاق باس وجود ندارد.');if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی؛ وسط نبرد نمی‌توانی وارد اتاق باس شوی.');if(scene==='bossroom'&&bossRoom)return toast('همین حالا داخل اتاق باس هستی.');const gateOpen1251=kind==='boss'&&zi===5&&r<10&&typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(r+1);if(!bossRoomReady(r,zi,kind)&&!gateOpen1251){const mins=Math.ceil(((S.bossRooms||{})[bossRoomKey(r,zi,kind)]-Date.now())/60000);return toast('🚪 این اتاق هنوز برنگشته است؛ '+fa(Math.max(1,mins))+' دقیقه دیگر بیا.')}bossRoom={r,zi,kind,def:bossRoomDef(r,zi,kind),x:1024,y:620,phase:0,state:'roam',t:0,alert:0,defeated1251:gateOpen1251&&!bossRoomReady(r,zi,kind)}; /* v1251 open gate stays reachable during boss respawn, boss absent until ready */ /* v559 enter validates identity, battle, already-inside and cooldown (stale gate panel cannot bypass respawn) */
  travelTo('bossroom',1024,1560,'n');toast(bossRoom.defeated1251?'🔓 دروازه منطقه '+fa(r+1)+' شمال تالار باز است.':'🚪 در اتاق بسته شد؛ '+(kind==='boss'?'باس منطقه':'مینی‌باس')+' روبه‌رویت است!')}
function exitBossRoom(emergency){if(!bossRoom)return;const{r,zi,kind}=bossRoom,defeated1523=!!bossRoom.defeated1251;bossRoom=null; /* v1523 capture defeated before nulling */if(!bossRoomValid559(r,zi,kind)){travelTo('city',1024,1270,'n');hud();save();return} /* v561 corrupt boss-room state exits to Ash City, never crashes travel */
  if(emergency&&!defeated1523){const fee=Math.round(Math.max(0,S.coins||0)*.1); /* v1251 leaving through an opened gate room is free */S.coins=Math.max(0,(S.coins||0)-fee);toast('🏃 خروج اضطراری؛ 🪙 '+fa(fee)+' جریمه داده شد.')}
  travelTo('z'+r+'_'+zi,1024,1520,'n');hud();save()}
function updateBossRoom(dt){if(scene!=='bossroom'||!bossRoom||bossRoom.defeated1251||forcedBlocked1242()||Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000) /* v1251 defeated final boss never re-attacks beside its open gate */{if(bossRoom)bossRoom.alert=0;return} /* v1242 no boss battle while panel/loading */if(!bossRoomValid559(bossRoom.r,bossRoom.zi,bossRoom.kind)||!bossRoom.def){bossRoom=null;travelTo('city',1024,1270,'n');return} /* v563 corrupt boss room never crashes update */const b=bossRoom;
  const d=dist(b.x,b.y,hero.x,hero.y);b.moving1180=false; /* v1180 phase from real displacement, never time-slide */
  if(d<460){b.alert=Math.min(1,b.alert+dt*.55); /* v1242 boss warning time */
    if(d<140){const z=zoneObj(b.r,b.zi); /* v1503 item8: boss solid (r74) + hero radius keep centres ~90 apart, so the old d<84 contact could never fire and no boss fight ever started; 140 matches zone aggro ring */
      startBattle({...z,mi:b.kind==='boss'?5:4,mob:b.def.name,mobIcon:'👑',def:b.def,bossRoom:{r:b.r,zi:b.zi,kind:b.kind}});return}
    const sp=b.kind==='boss'?92:112,dx=(hero.x-b.x)/(d||1),dy=(hero.y-b.y)/(d||1);
    const bossFree=(px,py)=>{const lay=typeof areaLayout==='function'?
      areaLayout(b.r,b.zi,b.kind):null;
      const inside=lay?(((px-1024)/(lay.arenaRx-90))**2+
        ((py-1050)/(lay.arenaRy-80))**2<1):
        (px>240&&px<1808&&py>430&&py<1660);
      return inside&&dist(px,py,760,1640)>64}; /* v829 boss arena, no undrawn props */
    const ox1180=b.x,oy1180=b.y;
    if(bossFree(b.x+dx*sp*dt,b.y))b.x+=dx*sp*dt;
    if(bossFree(b.x,b.y+dy*sp*dt))b.y+=dy*sp*dt;
    const moved1180=dist(ox1180,oy1180,b.x,b.y);
    b.moving1180=moved1180>.01;b.phase+=moved1180/96;
    b.dir=dx>=0?1:-1}}
/* Victory hook: mark living individual / boss room respawn, chest reward. */
const _battleVictoryHooks227=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_battleVictoryHooks227)_battleVictoryHooks227(mob,ee); /* v1503 item8: was a function declaration, hoisted over the captured prev hook so _battleVictoryHooks227 was ITSELF: first line recursed to stack overflow, swallowed by a later wrapper, and chest/respawn/region-gate code below never ran */forcedCalm1242(45000,'victory'); /* v1242 no chain ambush after a long battle */
  if(mob&&mob.livingId){const i=sceneInfo();if(i){for(const id of[mob.livingId,...(mob.packMateIds||[])]){const e=spawnLiving(i.r,i.zi).find(v=>v.id===id);
    if(e)e.deadUntil=Date.now()+(45000+Math.random()*45000)} /* v347 whole pack respawns */}}
  if(mob&&mob.bossRoom&&bossRoomValid559(mob.bossRoom.r,mob.bossRoom.zi,mob.bossRoom.kind)){if(!S.bossRooms)S.bossRooms={}; /* v562 forged boss-room victory writes no junk key/chest */
    S.bossRooms[bossRoomKey(mob.bossRoom.r,mob.bossRoom.zi,mob.bossRoom.kind)]=Date.now()+(mob.bossRoom.kind==='boss'?12:4)*3600000;
    const chest=coinGot(mob.bossRoom.kind==='boss'?900+mob.bossRoom.r*220:260+mob.bossRoom.r*70); /* v562 chest from validated region, not forged mob.region */S.coins=Math.min(999999999,(S.coins||0)+chest); /* v395/v469 honest chest */
    if(!S.loot)S.loot={};const shardGot=Math.min(mob.bossRoom.kind==='boss'?3:1,Math.max(0,999999-(S.loot.shard||0)));S.loot.shard=Math.min(999999,(S.loot.shard||0)+shardGot);
    const final1251=mob.bossRoom.kind==='boss'&&mob.bossRoom.zi===5&&mob.bossRoom.r<10;let newly1251=false;if(final1251&&typeof regionGateDefeat1251==='function')newly1251=regionGateDefeat1251(mob.bossRoom.r);bossRoom=final1251?{r:mob.bossRoom.r,zi:5,kind:'boss',def:bossRoomDef(mob.bossRoom.r,5,'boss'),x:1024,y:620,phase:0,state:'roam',t:0,alert:0,defeated1251:true}:null; /* v1251 stay in the final-boss room beside the now-open gate */try{if(window.__recordBossVictory302)window.__recordBossVictory302(mob);
      else if(supabase&&currentUser)supabase.rpc('etranom_boss_room_victory_v227',
      {p_region:mob.bossRoom.r,p_zone:mob.bossRoom.zi,p_kind:mob.bossRoom.kind})}catch(e){}
    const uid513=typeof accountId502==='function'?accountId502():null;
    setTimeout(()=>{if(uid513&&!(typeof accountCurrent502==='function'&&accountCurrent502(uid513)))return;
      if(scene!=='bossroom'||battle)return; /* v513 delayed boss exit never yanks another account/scene/battle */
      if(final1251){toast('🎁 صندوق باز شد: 🪙 '+fa(chest)+' و 💎 تکه روح +'+fa(shardGot)+'! '+(newly1251?'🔓 دروازه منطقه '+fa(mob.bossRoom.r+1)+' — '+REGIONS[mob.bossRoom.r].name+' شمال تالار برای همیشه باز شد؛ از آن وارد محدوده ۱ شو.':'🔓 دروازه منطقه '+fa(mob.bossRoom.r+1)+' شمال تالار باز است.'));save();return}
      travelTo('z'+mob.bossRoom.r+'_'+mob.bossRoom.zi,1024,1520,'n');
      toast('🎁 صندوق اتاق باس باز شد: 🪙 '+fa(chest)+' و 💎 تکه روح +'+fa(shardGot)+'!')},600);save()}};
/* Scene integration */
const _sceneSize227=sceneSize,_sceneName227=sceneName,_solidAt227=solidAt,_findNear227=findNear,_interact227=interact,_moveHero227=moveHero,_drawSettlement227=drawSettlement;
sceneSize=function(){return scene==='bossroom'?{w:2048,h:2027}:_sceneSize227()};
sceneName=function(sc){return (sc||scene)==='bossroom'&&bossRoom&&bossRoom.def?'🚪 اتاق '+(bossRoom.kind==='boss'?'باس منطقه':'مینی‌باس')+' — '+bossRoom.def.name:_sceneName227(sc)}; /* v564 */
solidAt=function(px,py){if(scene==='bossroom'){
  const lay=bossRoom&&typeof areaLayout==='function'?
    areaLayout(bossRoom.r,bossRoom.zi,bossRoom.kind):null;
  const outside=lay?(((px-1024)/lay.arenaRx)**2+
    ((py-1050)/lay.arenaRy)**2>=1):(px<180||px>1868||py<360||py>1760);
  return outside||(bossRoom&&!bossRoom.defeated1251&&dist(px,py,bossRoom.x,bossRoom.y)<74)||(bossRoom&&bossRoom.kind==='boss'&&bossRoom.zi===5&&bossRoom.r<10&&(dist(px,py,900,470)<34||dist(px,py,1148,470)<34))|| /* v1251 gate pillars solid, opening centre open */
    placeNpcs().some(n=>dist(px,py,n.x,n.y)<21)} /* v829 arena ring only, undrawn props not solid */
  return _solidAt227(px,py)}; /* v675 guard body */
let _livAcc1241=0;moveHero=function(dt){_moveHero227(dt);_livAcc1241+=dt;if(_livAcc1241>=1/60){updateLiving(_livAcc1241);updateBossRoom(_livAcc1241);_livAcc1241=0}}; /* v1241 item10/FPS: collision substeps ran whole monster loop 2-4x per sim step; coalesce to 60Hz accumulated dt, real-time speed kept */
findNear=function(){const i=sceneInfo();
  if(scene==='bossroom'&&bossRoom){const d=dist(hero.x,hero.y,1024,1740) /* v851 trigger on drawn exit door */;
    if(bossRoom.kind==='boss'&&bossRoom.zi===5&&bossRoom.r<10){const gd1251=dist(hero.x,hero.y,1024,470),open1251=typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(bossRoom.r+1);if(gd1251<260)return{type:'regionBossGate1251',r:bossRoom.r,x:1024,y:470,label:open1251?'🔓 ورود به منطقه '+fa(bossRoom.r+1)+' — '+REGIONS[bossRoom.r].name+' — محدوده ۱':'🔒 دروازه منطقه '+fa(bossRoom.r+1)+' — اول '+bossRoom.def.name+' را شکست بده'}}
    const g=placeNpcs()[0],gd=g?dist(hero.x,hero.y,g.x,g.y):1e9;
    if(g&&gd<190&&gd<d)return{type:'npc',b:g.b,x:g.x,y:g.y,label:'✋ صحبت با '+g.b.npc};
    return d<230?{type:'bossExit',x:1024,y:1740,label:bossRoom.defeated1251?'⬇️ برگشت به محدوده ۵ منطقه '+fa(bossRoom.r):'🏃 خروج اضطراری — جریمه ۱۰٪ سکه'}:null}
  if(i&&i.kind==='zone'){const base=_findNear227();
    const gates=[{type:'bossGate',kind:'mini',r:i.r,zi:i.zi,x:BOSS_ROOM_POS.mini[0],y:BOSS_ROOM_POS.mini[1],
      label:'🚪 اتاق مینی‌باس — '+bossRoomDef(i.r,i.zi,'mini').name}];
    if(i.zi===5)gates.push({type:'bossGate',kind:'boss',r:i.r,zi:i.zi,x:420,y:470,label:'👑 تالار باس منطقه — '+bossRoomDef(i.r,i.zi,'boss').name});
    let best=base&&base.type!=='mob'?base:null,bd=best?dist(hero.x,hero.y,best.x||1024,best.y||1780):1e9;
    for(const g of gates){const d=dist(hero.x,hero.y,g.x,g.y);if(d<bd){bd=d;best=g}}
    /* living monsters are fought by their attack, not a static interact point */
    return bd<230?best:null}
  return _findNear227()};
interact=function(){near=findNear();
  if(near&&near.type==='bossGate'){beep(700);showBossRoomGate(near.r,near.zi,near.kind);return}
  if(near&&near.type==='regionBossGate1251'){beep(700);if(typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(near.r+1)){bossRoom=null;travelTo('z'+(near.r+1)+'_1',1024,1520,'n');toast(REGIONS[near.r].icon+' از دروازه تالار باس وارد محدوده ۱ منطقه '+fa(near.r+1)+' — '+REGIONS[near.r].name+' شدی.')}else toast('🔒 دروازه بسته است؛ '+bossRoomDef(near.r,5,'boss').name+' را شکست بده تا برای همیشه باز شود.');return}
  if(near&&near.type==='bossExit'){beep(700);exitBossRoom(true);return}
  _interact227()};
function drawLivingMonster(e){const def=e.def,size=118+(e.slot%4)*10,moving=e.state==='roam'||e.state==='chase'||e.state==='return';
  const bob=moving?Math.abs(Math.sin(e.phase*Math.PI))*7:e.state==='sleep'?Math.sin(T*1.6+e.phase)*2:Math.sin(T*2.2+e.phase)*3;
  const lunge=e.atkT>0?Math.sin((.45-e.atkT)/.45*Math.PI)*22:0;
  x.save();x.translate(e.x+(e.dir||1)*lunge,e.y-bob);x.scale(e.dir||1,1);
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.ellipse(0,bob+4,size*.36,size*.11,0,0,7);x.fill();
  if(def.atlas&&plateReady(def.atlas)){const col=def.cell%6,row=Math.floor(def.cell/6);
    x.save();x.beginPath();x.ellipse(0,-size*.42,size*.46,size*.52,0,0,7);x.clip();
    if(def.variant)x.filter='hue-rotate('+(def.variant*38)+'deg) saturate(1.15)';
    x.drawImage(def.atlas,col*200,row*200,200,200,-size*.46,-size*.94,size*.92,size*1.04);x.restore();
    x.strokeStyle=e.alert>=1?'#ff2d2d':'rgba(255,90,90,.75)';x.lineWidth=3;
    x.beginPath();x.ellipse(0,-size*.42,size*.46,size*.52,0,0,7);x.stroke()}
  x.restore();
  if(e.alert>0&&e.alert<1)label(e.x,e.y-size-18,'❗','#ffd75e',26,true);
  else if(e.alert>=1)label(e.x,e.y-size-18,'⚔️','#ff5a5a',24,true);
  else if(e.state==='sleep')label(e.x,e.y-size-14,'💤','#cbb8ff',20,true);
  else if(e.state==='eat')label(e.x,e.y-size-14,'🌿','#9fe8a8',18,true);
  /* v1267 no monster name plate */}
function drawBossGateDoor(px,py,title,color){
  /* v1232 live v1231 stray purple dashed filled ellipse on empty
     road persisting reload: this boss-gate ring drew always, far
     from the hero and detached from any drawn arch. Ring+label
     only inside interact approach range, like the lair ring. */
  if(typeof hero!=='undefined'&&dist(hero.x,hero.y,px,py)>=430)return;
  /* v579 integrated stone arch entrance + golden ring only;
     no separate rectangular door shape (Eron locked rule). */
  /* v829 duplicate procedural arch deleted; plate gate + ring only */
  x.save();x.translate(px,py);
  x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
  x.ellipse(6,10,118,24,0,0,7);x.fill();
  x.strokeStyle=color;x.lineWidth=5;x.setLineDash([12,8]);
  x.beginPath();x.ellipse(0,8,82+Math.sin(T*3)*4,24,0,0,7);x.stroke();
  x.setLineDash([]);
  x.fillStyle=color;x.globalAlpha=.30+Math.sin(T*3)*.08;
  x.beginPath();x.ellipse(0,8,68,19,0,0,7);x.fill();x.globalAlpha=1;
  x.restore();
  label(px,py-250,title,color,21,true)}
/* v606 dead v227 flat-photo region renderer deleted; region-ground separate entities are the only region renderer. */
/* v580 dead boss-room rectangle/photo layer deleted; region-ground oval arena is the only boss-room renderer */
/* v602 dead v228 emoji lair layer deleted; region-ground drawn nest is the only lair entity. Night behaviour kept below. */
const _updateLiving228=updateLiving;
updateLiving=function(dt){_updateLiving228(dt);const i=sceneInfo();if(!i||i.kind!=='zone')return;
  const hour=new Date(Date.now()+126e5).getUTCHours(),night=hour>=20||hour<6; /* v389 Tehran night */if(!night)return;
  for(const e of spawnLiving(i.r,i.zi))if(!e.deadUntil&&e.state==='sleep'&&e.slot%3===0){e.state='roam';e.t=3}};

/* v607 world completeness counts v626 from live registries, not a claim of live proof */
window.__worldComplete607={cityBuildings:typeof B!=='undefined'?B.length:0,
  settlements:typeof SETTLEMENTS!=='undefined'?Object.keys(SETTLEMENTS).length:0,
  settlementBuildings:typeof SETTLEMENT_BUILDINGS!=='undefined'?SETTLEMENT_BUILDINGS.length:0,
  regions:typeof REGIONS!=='undefined'?REGIONS.length:0,
  dangerAreas:typeof REGIONS!=='undefined'?REGIONS.length*5:0,
  bossRooms:60,outsideDistricts:10,outsidePlots:100,houseTypes:20,
  interiors:typeof ALL_B!=='undefined'?ALL_B.length:0,bossRooms:60,outsideDistricts:10,fallbackDeleted:false};window.__worldComplete639={...window.__worldComplete607,strictSceneIdentity:true,placeLabelPersian:true,outsideMinimapDistricts:10,ownPlotMarker:true,worldMapIndoorBossMarker:true};window.__worldComplete631=window.__worldComplete639;window.__worldComplete647={...window.__worldComplete639,minimapFreshPlot:true,hubAreaNames:true,zoneLairs:true,worldMapExactPlace:true,currentDistrictNamed:true,interiorGuestMapped:true};window.__worldComplete663={...window.__worldComplete647,outsidePlacePillDistrict:true,gateDestinationsNamed:true,bossroomMinimapExact:true}; /* v656-v663 place identity, live proof owed */ /* v640-v647 map identity completeness, live proof still owed */
window.__worldComplete671={...window.__worldComplete663,
  settlementOutdoorKeepers:typeof OUTDOOR_NPCS!=='undefined'?OUTDOOR_NPCS.length:0,
  regionCentreLandmarks:60,monsterLairsOffGates:true,
  outsidePlazaStallCollision:8,plotFenceGate:true,
  houseEntranceNotch:true,outsideLandmarkCollision:10,
  richCityDesignApplied:false,fallbackDeleted:false}; /* v664-v671 completeness, live proof owed */
window.__worldComplete679={...window.__worldComplete671,settlementCats:3,regionHubGuards:10,outsideStallKeepers:8,bossRoomGuard:1}; /* v672-v679 living places, live proof owed */
window.__worldComplete703={...window.__worldComplete695,hubPropsFinite:true,stallKeeperTalkable:true,hubGuardTalkable:true,npcBodyCurrent:true,allPlotsDry:true,landmarkDepthReal:true,worldPathOrder:true,bossMinimapMoving:true,outsidePlotsRefresh:true}; /* v696-v703 audit truth pass 2, live proof owed */
window.__worldComplete695={...window.__worldComplete687,interiorCounterGaps:true,interiorPropsSolid:true,drawnPropsCoverCollision:true,buildingSpriteCollision:true,settlementInvisibleSolidsDeleted:true,entranceFrontOnly:true}; /* v688-v695 audit truth pass, live proof owed */
window.__worldComplete687={...window.__worldComplete679,settlementCatsMove:true,cityCatsOnly:true,remoteSceneOnly:true,companionSceneReset:true,mountSceneReset:true,npcSafeStroll:true,monsterPropPathing:true,bossArenaPathing:true}; /* v680-v687 living paths, live proof owed */
