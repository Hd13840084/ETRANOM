/* v313 unified distinct-monster definitions.
   Ten region-stage livingMonsterDef wrappers used to run for every
   monster definition, and ten distinct-body atlas objects were created
   up front. This registry keeps all 460 types, exact extra names/drops,
   distinct cells and fallback bodies, but resolves a region directly
   and retains at most current+previous distinct atlases. The articulated
   fallback is retained until live confirmation. Rich-city design v291
   is not applied; no extra button, no new SQL, Eron resources untouched.
   v1506 item8: this table itself held 7 duplicated names (451/460
   distinct live; v1497 fixed the base layer this wrapper overrides,
   and two extras also collided with base MONSTERS_ALL names).
   The 9 extra occurrences renamed region-flavoured; base/source
   names and all drop names untouched, so saved loot keys stay valid
   and monster names (derived, never stored) need no migration. */
(function(){
  const versions={1:239,2:241,3:242,4:243,5:244,6:245,7:246,8:247,9:248,10:249};
  const extraNames={
    1:["گراز خاکستر", "جغد سوخته", "مارمولک اخگر", "غول قارچی", "اسکلت کماندار", "دیو آتش کوچک", "گولم زغالی", "گوزن خارپوش", "شب‌پره خاکستر", "سگ ریشه‌ای", "قورباغه اخگر", "ترول پوستی", "مار دودی", "عقرب خاکستر", "اسب خاکستر", "جادوگر خار", "شاه کلاغ زغالی", "لاک‌پشت مذاب", "اژدهای ریشه", "تایتان خاکستر"],
    2:["قورباغه خال‌دار نیزار", "مار سفید پژواک", "خرچنگ سنگی نیزار", "سنجاقک دم‌سبز", "قورباغه قارچ‌پشت", "مار سبز غرق‌شده", "خرچنگ بنفش اعماق", "سنجاقک بال‌آینه", "قورباغه چشم‌طلایی", "مار بلورین باتلاق", "خرچنگ خارپوش باتلاق", "زنبور پژواک", "وزغ شاخ‌دار آینه", "زالوی گل‌آلود", "خرچنگ صخره‌ای باتلاق", "سنجاقک سایه‌بال", "قورباغه آتشین قلب", "مار پژواک‌خور", "خرچنگ شعله‌چشم", "مگس نورانی باتلاق"],
    3:["گرگ برف‌رو", "بز شاخ‌سیاه", "خفاش بنفش یخی", "روباه آتشین کوهستان", "گرگ رگه‌آهن", "بز ریش‌خاکستری", "خفاش سرخ معدن", "روباه دم‌آتش", "گرگ زنگارپوش", "بز بلورشاخ", "خفاش سایه‌بال", "روباه شعله‌دم", "گرگ شب‌رو کوهستان", "بز شاخ‌خمیده", "خفاش گوش‌دراز", "روباه کوهستان سرد", "گرگ سپید قله", "قوچ سنگی قله", "خفاش بلورقله", "روباه ستاره‌ای"],
    4:["عقرب نمکی ساحل", "مار سپید ساحل", "سوسک صدفی", "مرغ دریایی طوفان", "عقرب کشتی‌شکسته", "مار کبرای ساحل", "سوسک زنگارپوش", "شاهین ساحل", "عقرب آتشین نمک", "مار کبرای برق", "سوسک چراغ‌دار", "شاهین چشم‌تیز", "عقرب آبی خلیج", "مار دریایی خلیج", "سوسک مرجانی", "مرغ طوفان نمک", "عقرب چشم‌برق", "مار اژدهای ساحل", "سوسک صدف‌پوش", "شاهین چشم‌طوفان"],
    5:["گراز شیشه‌ای", "جغد بیابان", "مارمولک آینه‌ای", "غول قارچی بلوری", "اسکلت کوچ‌نشین", "دیو سراب کوچک", "گولم شیشه‌ای", "گوزن شاخ‌دار بیابان", "شب‌پره شن", "سگ کوره", "قورباغه مذاب", "ترول سنگی بیابان", "مار سراب", "عقرب شیشه‌ای", "اسب شن", "جادوگر آینه", "شاه کلاغ بیابان", "لاک‌پشت مذاب بیابان", "اژدهای شیشه‌ای", "تایتان بیابان"],
    6:["دیو هاگ‌پوش", "مار بال‌دار قارچی", "سوسک نورانی هاگ", "خفاش هاگ‌بال", "دیو سایه‌رو", "مارماهی نورانی", "سوسک بلورشاخ", "خفاش چرمی غار", "دیو بلورچشم", "مار شاخ‌دار غار", "سوسک هاگ‌پوش", "خفاش شب‌رو", "دیو تاریک‌نور", "مار بنفش بیشه", "سوسک قارچ‌پشت", "خفاش بال‌بنفش", "دیو شعله‌قلب", "مار اژدهای هاگ", "سوسک زره‌پوش", "خفاش نورچشم"],
    7:["گراز چرخ‌دنده‌ای", "جغد ساعت", "مارمولک زنگ‌زده", "غول قارچی شهر", "اسکلت نگهبان", "دیو ساعت کوچک", "گولم چرخ‌دنده‌ای", "گوزن شاخ‌دار شهر", "شب‌پره زنگوله‌ای", "سگ زنجیری", "قورباغه چرخ‌دنده‌ای", "ترول سنگی شهر", "مار زمان", "عقرب زنجیری", "اسب ساعت", "جادوگر ساعت", "شاه کلاغ شهر", "لاک‌پشت مذاب شهر", "اژدهای چرخ‌دنده‌ای", "تایتان شهر"],
    8:["گراز آتشفشانی", "جغد خاکستر", "مارمولک گدازه‌ای", "غول قارچی آتشفشان", "اسکلت معدنچی آتش", "دیو گدازه کوچک", "گولم ابسیدین", "گوزن شاخ‌دار آتشفشان", "شب‌پره آتشفشان", "سگ گدازه‌ای", "قورباغه آتشفشانی", "ترول سنگی آتشفشان", "مار گدازه‌ای", "عقرب ابسیدین", "اسب گدازه‌ای", "جادوگر آتش", "شاه کلاغ آتشفشان", "لاک‌پشت مذاب آتشفشان", "اژدهای گدازه‌ای", "تایتان آتشفشان"],
    9:["گراز برفی", "جغد یخی", "مارمولک یخبندان", "غول قارچی یخی", "اسکلت نگهبان یخی", "دیو یخ کوچک", "گولم یخی", "گوزن شاخ‌دار یخی", "شب‌پره برفی", "سگ یخی", "قورباغه یخی", "ترول سنگی یخی", "مار کولاک", "عقرب بلوری", "اسب یخ‌زده", "جادوگر یخ", "شاه کلاغ یخی", "لاک‌پشت مذاب یخی", "اژدهای یخی", "تایتان یخی"],
    10:["گراز ستاره‌ای", "جغد ستاره", "مارمولک ستاره‌ای", "غول قارچی بلوری آسمانی", "اسکلت نگهبان تاج", "دیو خاکستر کوچک", "گولم آسمانی", "گوزن شاخ‌دار آسمانی", "شب‌پره شکاف", "سگ شکاف", "قورباغه آسمانی", "ترول سنگی آسمانی", "مار شکاف آسمان", "عقرب ستاره‌ای", "اسب خاکستر آسمانی", "جادوگر تاج خاکستر", "شاه کلاغ آسمانی", "لاک‌پشت مذاب آسمانی", "اژدهای خاکستر", "تایتان تاج"],
  };
  const atlases=new Map();
  function atlas(region){
    let img=atlases.get(region);
    if(img){atlases.delete(region);atlases.set(region,img);return img}
    /* v708 fallback yields bandwidth to the painted sheet and uses the
       immutable filename cache (no ?v=BUILD cold download per release). */
    img=loadPlate(new Image(),'assets/monsters-r'+region+
      '-distinct-v'+versions[region]+'.webp','low');
    atlases.set(region,img);
    while(atlases.size>2)atlases.delete(atlases.keys().next().value);
    return img;
  }
  const base=livingMonsterDef;
  livingMonsterDef=function(r,zi,slot){
    const def=base(r,zi,slot);
    if(!def||!versions[r])return def;
    def.distinctCell=r1DistinctCell(zi,slot);
    /* v708 getter, not a stored reference: cached living defs in
       livingByScene can no longer pin all 10 distinct atlases decoded;
       the bounded 2-entry Map is the only retention. */
    Object.defineProperty(def,'distinctAtlas',
      {enumerable:true,get:()=>atlas(r)});
    Object.defineProperty(def,'atlas',
      {enumerable:true,get:()=>atlas(r)});
    def.variant=0;
    if(slot>=4&&slot<8){
      def.name=extraNames[r][(zi-1)*4+(slot-4)];
      def.drop=EXTRA_DROPS1246[(r-1)*20+(zi-1)*4+(slot-4)];
    }
    return def;
  };
  window.__monsterDistinctUnified313={
    regions:10,types:460,extraNamesPerRegion:20,
    maxRetainedDistinctAtlases:2,articulatedFallbackRetained:true,
    report(){return{regions:10,types:460,
      retainedDistinctAtlases:atlases.size,
      maxRetainedDistinctAtlases:2,
      startedRegions:[...atlases.keys()]}},
    richCityDesignApplied:false,newSql:false,extraButton:false};
  window.__monsterDistinctReport=
    ()=>window.__monsterDistinctUnified313.report();
})();
