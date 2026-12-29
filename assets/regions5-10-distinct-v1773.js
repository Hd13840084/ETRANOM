/* v1773 Eron: design and add ALL remaining regions to the end (5-10),
   each completely distinct identity/names, no shared word among
   their 78 names. Main field + 5 areas + 5 mini-boss rooms + boss
   hall each (72 whole photos) on large 3600x2025 worlds. Depth only
   exact SAM2.1 alpha body of tall objects; never rectangular layer,
   hero never under a layer. Collision only visible real bases; path
   completely free except real collision, no invisible wall. Exact
   entrance/exit directions; next-region gate NE in boss hall opens
   after boss defeat (Region 10 final, no next gate). */
(function(){
  const W=3600,H=2025,K=W/2048;
  const REG={"10": {"name": "قلمروِ اختران", "icon": "✨", "main": "گسترهٔ فلکی", "boss": "تختگاهِ کیهانی", "SC": {"main": {"name": "گسترهٔ فلکی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-main-v1773.webp", "layers": [], "gates": [{"zi": 1, "x": 220, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900]}, "z1": {"name": "جزیرهٔ آویخته", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-z1-v1773.webp", "layers": [{"f": "assets/regions/r10-z1-depth1-v1773.webp", "b": [0, 0, 2002, 1482], "iou": 0.828}, {"f": "assets/regions/r10-z1-depth2-v1773.webp", "b": [9, 0, 3600, 2002], "iou": 0.606}], "zi": 1, "ret": [1720, 260], "retDir": "↗ شمال‌شرق", "spawn": [1540, 450], "mini": [220, 980], "miniDir": "↙ جنوب‌غرب", "miniFront": [400, 900]}, "mini1": {"name": "برزخِ تابان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-mini1-v1773.webp", "layers": [{"f": "assets/regions/r10-mini1-depth1-v1773.webp", "b": [0, 0, 1721, 2016], "iou": 0.826}, {"f": "assets/regions/r10-mini1-depth2-v1773.webp", "b": [1949, 0, 3600, 2025], "iou": 0.686}], "zi": 1, "kind": "mini", "exit": [1720, 260], "exitDir": "↗ شمال‌شرق", "spawn": [1540, 450], "bossPos": [1024, 600]}, "z2": {"name": "ویرانهٔ ستاره‌باران", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-z2-v1773.webp", "layers": [{"f": "assets/regions/r10-z2-depth1-v1773.webp", "b": [0, 51, 2452, 1988], "iou": 0.754}, {"f": "assets/regions/r10-z2-depth2-v1773.webp", "b": [1851, 65, 3577, 2002], "iou": 0.681}], "zi": 2, "ret": [1950, 620], "retDir": "➡️ شرق", "spawn": [1740, 620], "mini": [90, 560], "miniDir": "⬅️ غرب", "miniFront": [300, 560]}, "mini2": {"name": "حریمِ ماه‌رخ", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-mini2-v1773.webp", "layers": [{"f": "assets/regions/r10-mini2-depth1-v1773.webp", "b": [0, 0, 3577, 2025], "iou": 0.827}, {"f": "assets/regions/r10-mini2-depth2-v1773.webp", "b": [1935, 0, 3600, 1397], "iou": 0.815}], "zi": 2, "kind": "mini", "exit": [1950, 620], "exitDir": "➡️ شرق", "spawn": [1740, 620], "bossPos": [1024, 600]}, "z3": {"name": "کمانِ کهکشانی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-z3-v1773.webp", "layers": [{"f": "assets/regions/r10-z3-depth1-v1773.webp", "b": [0, 0, 1622, 1819], "iou": 0.732}, {"f": "assets/regions/r10-z3-depth2-v1773.webp", "b": [1921, 0, 3600, 1355], "iou": 0.831}], "zi": 3, "ret": [1850, 1000], "retDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini3": {"name": "قصرِ گسسته", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-mini3-v1773.webp", "layers": [{"f": "assets/regions/r10-mini3-depth1-v1773.webp", "b": [23, 0, 1763, 1426], "iou": 0.663}, {"f": "assets/regions/r10-mini3-depth2-v1773.webp", "b": [2006, 0, 3600, 1707], "iou": 0.731}], "zi": 3, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z4": {"name": "گلزارِ سحابی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-z4-v1773.webp", "layers": [{"f": "assets/regions/r10-z4-depth1-v1773.webp", "b": [0, 0, 1622, 1482], "iou": 0.586}, {"f": "assets/regions/r10-z4-depth2-v1773.webp", "b": [1963, 0, 3600, 1454], "iou": 0.658}], "zi": 4, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini4": {"name": "نشیمنِ عقاب‌نشان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-mini4-v1773.webp", "layers": [{"f": "assets/regions/r10-mini4-depth1-v1773.webp", "b": [0, 0, 2452, 2002], "iou": 0.556}, {"f": "assets/regions/r10-mini4-depth2-v1773.webp", "b": [1106, 0, 3600, 2002], "iou": 0.486}], "zi": 4, "kind": "mini", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 900], "bossPos": [1024, 600]}, "z5": {"name": "صومعهٔ خورشیدی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-z5-v1773.webp", "layers": [{"f": "assets/regions/r10-z5-depth1-v1773.webp", "b": [0, 0, 1608, 1847], "iou": 0.783}, {"f": "assets/regions/r10-z5-depth2-v1773.webp", "b": [1921, 23, 3600, 1440], "iou": 0.528}], "zi": 5, "ret": [220, 980], "retDir": "↙ جنوب‌غرب", "spawn": [400, 900], "mini": [1720, 260], "miniDir": "↗ شمال‌شرق", "miniFront": [1540, 450], "boss": [1720, 260], "bossDir": "↗ شمال‌شرق", "bossFront": [1540, 450]}, "mini5": {"name": "مغاکِ اختری", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-mini5-v1773.webp", "layers": [{"f": "assets/regions/r10-mini5-depth1-v1773.webp", "b": [0, 0, 1693, 1805], "iou": 0.646}, {"f": "assets/regions/r10-mini5-depth2-v1773.webp", "b": [1078, 0, 3600, 1454], "iou": 0.541}], "zi": 5, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "boss": {"name": "تختگاهِ کیهانی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r10-boss-v1773.webp", "layers": [{"f": "assets/regions/r10-boss-depth1-v1773.webp", "b": [0, 0, 1637, 1397], "iou": 0.574}, {"f": "assets/regions/r10-boss-depth2-v1773.webp", "b": [1907, 0, 3600, 1397], "iou": 0.64}], "zi": 5, "kind": "boss", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 900], "bossPos": [1024, 650]}}}, "5": {"name": "بیابانِ منشورین", "icon": "🔮", "main": "ساحتِ منشورهای مذاب", "boss": "مسندِ خورشیدخوار", "SC": {"main": {"name": "ساحتِ منشورهای مذاب", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-main-v1773.webp", "layers": [{"f": "assets/regions/r5-main-depth1-v1773.webp", "b": [0, 0, 2227, 1412], "iou": 0.748}, {"f": "assets/regions/r5-main-depth2-v1773.webp", "b": [1106, 0, 3600, 1412], "iou": 0.544}], "gates": [{"zi": 1, "x": 220, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900]}, "z1": {"name": "تپه‌های زجاجی زعفرانی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-z1-v1773.webp", "layers": [{"f": "assets/regions/r5-z1-depth1-v1773.webp", "b": [0, 0, 3577, 2025], "iou": 0.965}, {"f": "assets/regions/r5-z1-depth2-v1773.webp", "b": [1134, 0, 3600, 2025], "iou": 0.962}], "zi": 1, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini1": {"name": "عدسی‌سرای کبودرنگ", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-mini1-v1773.webp", "layers": [{"f": "assets/regions/r5-mini1-depth1-v1773.webp", "b": [0, 0, 1735, 1341], "iou": 0.538}, {"f": "assets/regions/r5-mini1-depth2-v1773.webp", "b": [1303, 0, 3600, 2025], "iou": 0.673}], "zi": 1, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z2": {"name": "ناودانِ آذرخش‌خوردهٔ عنبرین", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-z2-v1773.webp", "layers": [{"f": "assets/regions/r5-z2-depth1-v1773.webp", "b": [0, 0, 3577, 2025], "iou": 0.945}, {"f": "assets/regions/r5-z2-depth2-v1773.webp", "b": [1963, 0, 3600, 2025], "iou": 0.873}], "zi": 2, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini2": {"name": "خلوتکدهٔ دمنده‌های گمشده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-mini2-v1773.webp", "layers": [{"f": "assets/regions/r5-mini2-depth1-v1773.webp", "b": [0, 0, 1651, 1383], "iou": 0.782}, {"f": "assets/regions/r5-mini2-depth2-v1773.webp", "b": [1963, 0, 3600, 1383], "iou": 0.726}], "zi": 2, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z3": {"name": "وادیِ ستون‌های نیلگون", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-z3-v1773.webp", "layers": [{"f": "assets/regions/r5-z3-depth1-v1773.webp", "b": [0, 0, 1608, 1412], "iou": 0.484}, {"f": "assets/regions/r5-z3-depth2-v1773.webp", "b": [1949, 0, 3600, 1369], "iou": 0.518}], "zi": 3, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini3": {"name": "نیایشکدهٔ تابش‌سوزان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-mini3-v1773.webp", "layers": [{"f": "assets/regions/r5-mini3-depth1-v1773.webp", "b": [0, 0, 1608, 1369], "iou": 0.774}, {"f": "assets/regions/r5-mini3-depth2-v1773.webp", "b": [1963, 0, 3600, 1397], "iou": 0.453}], "zi": 3, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z4": {"name": "شنزارِ ارغوانی پیچان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-z4-v1773.webp", "layers": [{"f": "assets/regions/r5-z4-depth1-v1773.webp", "b": [0, 0, 1721, 1890], "iou": 0.837}, {"f": "assets/regions/r5-z4-depth2-v1773.webp", "b": [1935, 0, 3600, 2016], "iou": 0.657}], "zi": 4, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini4": {"name": "نهانخانهٔ کوره‌های جاویدان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-mini4-v1773.webp", "layers": [{"f": "assets/regions/r5-mini4-depth1-v1773.webp", "b": [0, 0, 1777, 1721], "iou": 0.846}, {"f": "assets/regions/r5-mini4-depth2-v1773.webp", "b": [1865, 0, 3600, 1426], "iou": 0.685}], "zi": 4, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z5": {"name": "بلندی‌های سیلیسِ رخشان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-z5-v1773.webp", "layers": [{"f": "assets/regions/r5-z5-depth1-v1773.webp", "b": [0, 0, 1552, 1468], "iou": 0.745}, {"f": "assets/regions/r5-z5-depth2-v1773.webp", "b": [1907, 0, 3600, 2016], "iou": 0.613}], "zi": 5, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320], "boss": [1720, 260], "bossDir": "↗ شمال‌شرق", "bossFront": [1540, 450]}, "mini5": {"name": "منارهٔ سراب‌ساز فیروزه‌ای", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-mini5-v1773.webp", "layers": [{"f": "assets/regions/r5-mini5-depth1-v1773.webp", "b": [0, 0, 1721, 1440], "iou": 0.737}, {"f": "assets/regions/r5-mini5-depth2-v1773.webp", "b": [1935, 0, 3600, 1440], "iou": 0.752}], "zi": 5, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "boss": {"name": "مسندِ خورشیدخوار", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r5-boss-v1773.webp", "layers": [{"f": "assets/regions/r5-boss-depth1-v1773.webp", "b": [0, 0, 1637, 1383], "iou": 0.727}, {"f": "assets/regions/r5-boss-depth2-v1773.webp", "b": [1949, 0, 3600, 1412], "iou": 0.77}], "zi": 5, "kind": "boss", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 650], "gateNext": [1720, 260]}}}, "6": {"name": "بومِ هاگستان", "icon": "🍄", "main": "جنگلکِ هاگ‌های شب‌تاب", "boss": "بارگاهِ قارچ‌سالار", "SC": {"main": {"name": "جنگلکِ هاگ‌های شب‌تاب", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-main-v1773.webp", "layers": [{"f": "assets/regions/r6-main-depth1-v1773.webp", "b": [0, 0, 1637, 1412], "iou": 0.527}, {"f": "assets/regions/r6-main-depth2-v1773.webp", "b": [1907, 0, 3600, 2025], "iou": 0.454}], "gates": [{"zi": 1, "x": 220, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900]}, "z1": {"name": "سایه‌سارِ کلاهک‌های لاجوردی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-z1-v1773.webp", "layers": [{"f": "assets/regions/r6-z1-depth1-v1773.webp", "b": [0, 23, 1552, 1805], "iou": 0.766}, {"f": "assets/regions/r6-z1-depth2-v1773.webp", "b": [993, 0, 3600, 1341], "iou": 0.609}], "zi": 1, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini1": {"name": "پناهکدهٔ تارهای فسفری", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-mini1-v1773.webp", "layers": [{"f": "assets/regions/r6-mini1-depth1-v1773.webp", "b": [0, 0, 1580, 1397], "iou": 0.57}, {"f": "assets/regions/r6-mini1-depth2-v1773.webp", "b": [1978, 0, 3600, 2025], "iou": 0.575}], "zi": 1, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z2": {"name": "برکهٔ ژله‌ای سبزفام", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-z2-v1773.webp", "layers": [{"f": "assets/regions/r6-z2-depth1-v1773.webp", "b": [0, 0, 1637, 1369], "iou": 0.548}, {"f": "assets/regions/r6-z2-depth2-v1773.webp", "b": [1963, 0, 3600, 1355], "iou": 0.631}], "zi": 2, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini2": {"name": "نهانکدهٔ میسلیومِ خفته", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-mini2-v1773.webp", "layers": [{"f": "assets/regions/r6-mini2-depth1-v1773.webp", "b": [0, 0, 1622, 1397], "iou": 0.702}, {"f": "assets/regions/r6-mini2-depth2-v1773.webp", "b": [1963, 0, 3600, 1369], "iou": 0.728}], "zi": 2, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z3": {"name": "راهِ ساقه‌های میان‌تهی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-z3-v1773.webp", "layers": [{"f": "assets/regions/r6-z3-depth1-v1773.webp", "b": [0, 0, 1538, 1510], "iou": 0.541}, {"f": "assets/regions/r6-z3-depth2-v1773.webp", "b": [1303, 0, 3600, 1383], "iou": 0.767}], "zi": 3, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini3": {"name": "پرستشگاهِ اسپورافشان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-mini3-v1773.webp", "layers": [{"f": "assets/regions/r6-mini3-depth2-v1773.webp", "b": [1963, 0, 3600, 1397], "iou": 0.601}], "zi": 3, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z4": {"name": "چمنزارِ شبنم‌های زمردین", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-z4-v1773.webp", "layers": [{"f": "assets/regions/r6-z4-depth1-v1773.webp", "b": [0, 0, 1665, 1397], "iou": 0.464}, {"f": "assets/regions/r6-z4-depth2-v1773.webp", "b": [1921, 0, 3600, 1397], "iou": 0.602}], "zi": 4, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini4": {"name": "کتابخانهٔ پوست‌های کهن", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-mini4-v1773.webp", "layers": [{"f": "assets/regions/r6-mini4-depth1-v1773.webp", "b": [0, 0, 1622, 1524], "iou": 0.598}, {"f": "assets/regions/r6-mini4-depth2-v1773.webp", "b": [1963, 0, 3600, 1440], "iou": 0.705}], "zi": 4, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "z5": {"name": "ارتفاعاتِ چترهای یاقوتی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-z5-v1773.webp", "layers": [{"f": "assets/regions/r6-z5-depth1-v1773.webp", "b": [0, 0, 1721, 1229], "iou": 0.812}], "zi": 5, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320], "boss": [1720, 260], "bossDir": "↗ شمال‌شرق", "bossFront": [1540, 450]}, "mini5": {"name": "دژکدهٔ پایه‌های تنومند", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-mini5-v1773.webp", "layers": [{"f": "assets/regions/r6-mini5-depth1-v1773.webp", "b": [0, 0, 1637, 1426], "iou": 0.597}, {"f": "assets/regions/r6-mini5-depth2-v1773.webp", "b": [1963, 0, 3600, 1454], "iou": 0.658}], "zi": 5, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "boss": {"name": "بارگاهِ قارچ‌سالار", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r6-boss-v1773.webp", "layers": [{"f": "assets/regions/r6-boss-depth1-v1773.webp", "b": [0, 0, 1608, 1468], "iou": 0.631}, {"f": "assets/regions/r6-boss-depth2-v1773.webp", "b": [1949, 0, 3600, 1876], "iou": 0.619}], "zi": 5, "kind": "boss", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 650], "gateNext": [1720, 260]}}}, "7": {"name": "شهرِ دیرینه‌زمان", "icon": "🕰️", "main": "چهارراهِ آونگ‌های خمیده", "boss": "هستهٔ زمان‌بندِ فراموش‌شده", "SC": {"main": {"name": "چهارراهِ آونگ‌های خمیده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-main-v1773.webp", "layers": [{"f": "assets/regions/r7-main-depth1-v1773.webp", "b": [0, 0, 1637, 1341], "iou": 0.68}, {"f": "assets/regions/r7-main-depth2-v1773.webp", "b": [1992, 0, 3600, 1538], "iou": 0.597}], "gates": [{"zi": 1, "x": 220, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900]}, "z1": {"name": "کوچهٔ عقربه‌های شکسته", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-z1-v1773.webp", "layers": [{"f": "assets/regions/r7-z1-depth1-v1773.webp", "b": [0, 0, 1707, 1721], "iou": 0.561}, {"f": "assets/regions/r7-z1-depth2-v1773.webp", "b": [2048, 37, 3600, 1355], "iou": 0.791}], "zi": 1, "ret": [1720, 260], "retDir": "↗ شمال‌شرق", "spawn": [1540, 450], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini1": {"name": "اتاقکِ وزنه‌های معلق", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-mini1-v1773.webp", "layers": [{"f": "assets/regions/r7-mini1-depth1-v1773.webp", "b": [0, 0, 1693, 1496], "iou": 0.866}, {"f": "assets/regions/r7-mini1-depth2-v1773.webp", "b": [1724, 0, 3600, 1369], "iou": 0.573}], "zi": 1, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z2": {"name": "بازارِ چرخ‌دنده‌های زنگاری", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-z2-v1773.webp", "layers": [{"f": "assets/regions/r7-z2-depth1-v1773.webp", "b": [0, 0, 1679, 1271], "iou": 0.727}, {"f": "assets/regions/r7-z2-depth2-v1773.webp", "b": [1978, 0, 3600, 1341], "iou": 0.739}], "zi": 2, "ret": [1950, 620], "retDir": "➡️ شرق", "spawn": [1740, 620], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini2": {"name": "سردابِ میل‌لنگ‌های ایستاده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-mini2-v1773.webp", "layers": [{"f": "assets/regions/r7-mini2-depth1-v1773.webp", "b": [0, 0, 1679, 1454], "iou": 0.598}, {"f": "assets/regions/r7-mini2-depth2-v1773.webp", "b": [1907, 0, 3600, 1426], "iou": 0.598}], "zi": 2, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z3": {"name": "بام‌های کج‌نشینِ مسی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-z3-v1773.webp", "layers": [{"f": "assets/regions/r7-z3-depth1-v1773.webp", "b": [0, 0, 1651, 1538], "iou": 0.86}, {"f": "assets/regions/r7-z3-depth2-v1773.webp", "b": [1963, 0, 3600, 1426], "iou": 0.64}], "zi": 3, "ret": [1850, 1000], "retDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini3": {"name": "شبستانِ قاب‌های فروریخته", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-mini3-v1773.webp", "layers": [{"f": "assets/regions/r7-mini3-depth1-v1773.webp", "b": [0, 0, 1594, 1355], "iou": 0.721}, {"f": "assets/regions/r7-mini3-depth2-v1773.webp", "b": [1724, 0, 3600, 1412], "iou": 0.809}], "zi": 3, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z4": {"name": "پلِ ساعت‌شن‌های تهی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-z4-v1773.webp", "layers": [{"f": "assets/regions/r7-z4-depth1-v1773.webp", "b": [0, 0, 1608, 1397], "iou": 0.885}, {"f": "assets/regions/r7-z4-depth2-v1773.webp", "b": [1921, 0, 3600, 1482], "iou": 0.778}], "zi": 4, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini4": {"name": "زیرزمینِ میله‌های تاب‌خورده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-mini4-v1773.webp", "layers": [{"f": "assets/regions/r7-mini4-depth1-v1773.webp", "b": [0, 0, 1637, 1369], "iou": 0.535}, {"f": "assets/regions/r7-mini4-depth2-v1773.webp", "b": [1893, 0, 3600, 1608], "iou": 0.567}], "zi": 4, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z5": {"name": "حیاطِ فنرهای پیچ‌خورده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-z5-v1773.webp", "layers": [{"f": "assets/regions/r7-z5-depth1-v1773.webp", "b": [0, 9, 1693, 1412], "iou": 0.597}, {"f": "assets/regions/r7-z5-depth2-v1773.webp", "b": [1921, 0, 3600, 1454], "iou": 0.523}], "zi": 5, "ret": [220, 980], "retDir": "↙ جنوب‌غرب", "spawn": [400, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340], "boss": [1720, 260], "bossDir": "↗ شمال‌شرق", "bossFront": [1540, 450]}, "mini5": {"name": "دالانِ زنگوله‌های بی‌زبان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-mini5-v1773.webp", "layers": [{"f": "assets/regions/r7-mini5-depth1-v1773.webp", "b": [0, 0, 1679, 1355], "iou": 0.861}, {"f": "assets/regions/r7-mini5-depth2-v1773.webp", "b": [1963, 0, 3600, 1833], "iou": 0.815}], "zi": 5, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "boss": {"name": "هستهٔ زمان‌بندِ فراموش‌شده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r7-boss-v1773.webp", "layers": [{"f": "assets/regions/r7-boss-depth1-v1773.webp", "b": [0, 0, 1665, 1327], "iou": 0.551}, {"f": "assets/regions/r7-boss-depth2-v1773.webp", "b": [1963, 0, 3600, 1355], "iou": 0.834}], "zi": 5, "kind": "boss", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 650], "gateNext": [1720, 260]}}}, "8": {"name": "سرزمینِ آتشفشان", "icon": "🌋", "main": "کاسهٔ گدازه‌های جوشان", "boss": "دلِ ماگمای باستانی", "SC": {"main": {"name": "کاسهٔ گدازه‌های جوشان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-main-v1773.webp", "layers": [{"f": "assets/regions/r8-main-depth1-v1773.webp", "b": [0, 0, 1665, 1397], "iou": 0.775}, {"f": "assets/regions/r8-main-depth2-v1773.webp", "b": [1935, 0, 3600, 1426], "iou": 0.735}], "gates": [{"zi": 1, "x": 220, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900]}, "z1": {"name": "شیبِ سنگ‌های داغ", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-z1-v1773.webp", "layers": [{"f": "assets/regions/r8-z1-depth1-v1773.webp", "b": [0, 0, 1637, 1369], "iou": 0.748}, {"f": "assets/regions/r8-z1-depth2-v1773.webp", "b": [1963, 0, 3600, 1412], "iou": 0.719}], "zi": 1, "ret": [1720, 260], "retDir": "↗ شمال‌شرق", "spawn": [1540, 450], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini1": {"name": "تونلِ لایه‌های گداخته", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-mini1-v1773.webp", "layers": [{"f": "assets/regions/r8-mini1-depth1-v1773.webp", "b": [0, 0, 2396, 1341], "iou": 0.874}, {"f": "assets/regions/r8-mini1-depth2-v1773.webp", "b": [1992, 0, 3600, 1355], "iou": 0.85}], "zi": 1, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z2": {"name": "درهٔ رودهای آتشین", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-z2-v1773.webp", "layers": [{"f": "assets/regions/r8-z2-depth1-v1773.webp", "b": [0, 0, 1721, 1355], "iou": 0.764}, {"f": "assets/regions/r8-z2-depth2-v1773.webp", "b": [1907, 0, 3600, 1482], "iou": 0.717}], "zi": 2, "ret": [1950, 620], "retDir": "➡️ شرق", "spawn": [1740, 620], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini2": {"name": "مغارهٔ کریستال‌های زرد", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-mini2-v1773.webp", "layers": [{"f": "assets/regions/r8-mini2-depth1-v1773.webp", "b": [0, 0, 2283, 1355], "iou": 0.741}, {"f": "assets/regions/r8-mini2-depth2-v1773.webp", "b": [1949, 0, 3600, 1538], "iou": 0.808}], "zi": 2, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z3": {"name": "دیوارهٔ بازالت‌های ستونی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-z3-v1773.webp", "layers": [{"f": "assets/regions/r8-z3-depth1-v1773.webp", "b": [0, 0, 2565, 1524], "iou": 0.885}, {"f": "assets/regions/r8-z3-depth2-v1773.webp", "b": [1963, 0, 3600, 1426], "iou": 0.767}], "zi": 3, "ret": [1850, 1000], "retDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini3": {"name": "گودالِ شعله‌های رقصان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-mini3-v1773.webp", "layers": [{"f": "assets/regions/r8-mini3-depth1-v1773.webp", "b": [0, 0, 2410, 1397], "iou": 0.851}, {"f": "assets/regions/r8-mini3-depth2-v1773.webp", "b": [1921, 0, 3600, 1876], "iou": 0.685}], "zi": 3, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z4": {"name": "غارِ بخارهای سوزان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-z4-v1773.webp", "layers": [{"f": "assets/regions/r8-z4-depth1-v1773.webp", "b": [0, 0, 1707, 1819], "iou": 0.599}, {"f": "assets/regions/r8-z4-depth2-v1773.webp", "b": [1907, 0, 3600, 2002], "iou": 0.591}], "zi": 4, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini4": {"name": "دژِ ابسیدین‌های تیز", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-mini4-v1773.webp", "layers": [{"f": "assets/regions/r8-mini4-depth1-v1773.webp", "b": [0, 9, 1777, 1412], "iou": 0.687}, {"f": "assets/regions/r8-mini4-depth2-v1773.webp", "b": [1935, 0, 3600, 1426], "iou": 0.699}], "zi": 4, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z5": {"name": "قلهٔ دهانه‌های غران", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-z5-v1773.webp", "layers": [{"f": "assets/regions/r8-z5-depth1-v1773.webp", "b": [0, 0, 1608, 1426], "iou": 0.813}, {"f": "assets/regions/r8-z5-depth2-v1773.webp", "b": [1190, 0, 3600, 2025], "iou": 0.72}], "zi": 5, "ret": [220, 980], "retDir": "↙ جنوب‌غرب", "spawn": [400, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340], "boss": [1720, 260], "bossDir": "↗ شمال‌شرق", "bossFront": [1540, 450]}, "mini5": {"name": "محفظهٔ فشارهای زیرین", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-mini5-v1773.webp", "layers": [{"f": "assets/regions/r8-mini5-depth1-v1773.webp", "b": [0, 0, 1665, 1412], "iou": 0.842}, {"f": "assets/regions/r8-mini5-depth2-v1773.webp", "b": [1921, 0, 3600, 1608], "iou": 0.78}], "zi": 5, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "boss": {"name": "دلِ ماگمای باستانی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r8-boss-v1773.webp", "layers": [{"f": "assets/regions/r8-boss-depth1-v1773.webp", "b": [0, 0, 2227, 1412], "iou": 0.835}, {"f": "assets/regions/r8-boss-depth2-v1773.webp", "b": [1907, 0, 3600, 1468], "iou": 0.778}], "zi": 5, "kind": "boss", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 650], "gateNext": [1720, 260]}}}, "9": {"name": "دیارِ سرمازدگان", "icon": "❄️", "main": "پهنهٔ سپیدپوش", "boss": "عرشِ انجماد", "SC": {"main": {"name": "پهنهٔ سپیدپوش", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-main-v1773.webp", "layers": [{"f": "assets/regions/r9-main-depth1-v1773.webp", "b": [0, 0, 2508, 1412], "iou": 0.719}, {"f": "assets/regions/r9-main-depth2-v1773.webp", "b": [1134, 0, 3600, 1468], "iou": 0.642}], "gates": [{"zi": 1, "x": 220, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900]}, "z1": {"name": "تنگهٔ سرمازده", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-z1-v1773.webp", "layers": [{"f": "assets/regions/r9-z1-depth1-v1773.webp", "b": [0, 0, 1707, 1496], "iou": 0.84}, {"f": "assets/regions/r9-z1-depth2-v1773.webp", "b": [1978, 0, 3600, 2025], "iou": 0.583}], "zi": 1, "ret": [1720, 260], "retDir": "↗ شمال‌شرق", "spawn": [1540, 450], "mini": [220, 980], "miniDir": "↙ جنوب‌غرب", "miniFront": [400, 900]}, "mini1": {"name": "خلوتگاهِ گرگینه", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-mini1-v1773.webp", "layers": [{"f": "assets/regions/r9-mini1-depth1-v1773.webp", "b": [0, 0, 1665, 1397], "iou": 0.557}, {"f": "assets/regions/r9-mini1-depth2-v1773.webp", "b": [2118, 0, 3600, 1524], "iou": 0.628}], "zi": 1, "kind": "mini", "exit": [1720, 260], "exitDir": "↗ شمال‌شرق", "spawn": [1540, 450], "bossPos": [1024, 600]}, "z2": {"name": "بیشهٔ کاجستان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-z2-v1773.webp", "layers": [{"f": "assets/regions/r9-z2-depth1-v1773.webp", "b": [0, 0, 1608, 1355], "iou": 0.787}], "zi": 2, "ret": [1950, 620], "retDir": "➡️ شرق", "spawn": [1740, 620], "mini": [90, 560], "miniDir": "⬅️ غرب", "miniFront": [300, 560]}, "mini2": {"name": "مقبرهٔ زمستان", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-mini2-v1773.webp", "layers": [{"f": "assets/regions/r9-mini2-depth1-v1773.webp", "b": [0, 0, 1721, 1482], "iou": 0.856}, {"f": "assets/regions/r9-mini2-depth2-v1773.webp", "b": [1893, 0, 3600, 1355], "iou": 0.81}], "zi": 2, "kind": "mini", "exit": [1950, 620], "exitDir": "➡️ شرق", "spawn": [1740, 620], "bossPos": [1024, 600]}, "z3": {"name": "آبگیرِ منجمد", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-z3-v1773.webp", "layers": [{"f": "assets/regions/r9-z3-depth1-v1773.webp", "b": [0, 0, 1622, 1426], "iou": 0.633}, {"f": "assets/regions/r9-z3-depth2-v1773.webp", "b": [1907, 0, 3600, 1426], "iou": 0.832}], "zi": 3, "ret": [1850, 1000], "retDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "mini": [420, 170], "miniDir": "↖ شمال‌غرب", "miniFront": [560, 340]}, "mini3": {"name": "محوطهٔ قندیل‌زار", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-mini3-v1773.webp", "layers": [{"f": "assets/regions/r9-mini3-depth1-v1773.webp", "b": [0, 0, 1665, 1412], "iou": 0.6}, {"f": "assets/regions/r9-mini3-depth2-v1773.webp", "b": [1893, 0, 3600, 1412], "iou": 0.473}], "zi": 3, "kind": "mini", "exit": [1850, 1000], "exitDir": "↘ جنوب‌شرق", "spawn": [1660, 900], "bossPos": [1024, 600]}, "z4": {"name": "پرتگاهِ بورانی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-z4-v1773.webp", "layers": [{"f": "assets/regions/r9-z4-depth1-v1773.webp", "b": [0, 0, 2508, 1440], "iou": 0.785}, {"f": "assets/regions/r9-z4-depth2-v1773.webp", "b": [1078, 0, 3600, 1496], "iou": 0.747}], "zi": 4, "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 900], "mini": [1024, 110], "miniDir": "⬆️ شمال", "miniFront": [1024, 320]}, "mini4": {"name": "بامِ کولاکی", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-mini4-v1773.webp", "layers": [{"f": "assets/regions/r9-mini4-depth1-v1773.webp", "b": [0, 0, 1707, 2025], "iou": 0.867}, {"f": "assets/regions/r9-mini4-depth2-v1773.webp", "b": [1963, 0, 3600, 2016], "iou": 0.68}], "zi": 4, "kind": "mini", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 900], "bossPos": [1024, 600]}, "z5": {"name": "سرایِ الماسین", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-z5-v1773.webp", "layers": [{"f": "assets/regions/r9-z5-depth1-v1773.webp", "b": [0, 0, 1608, 1412], "iou": 0.782}, {"f": "assets/regions/r9-z5-depth2-v1773.webp", "b": [2006, 0, 3600, 1440], "iou": 0.787}], "zi": 5, "ret": [220, 980], "retDir": "↙ جنوب‌غرب", "spawn": [400, 900], "mini": [1720, 260], "miniDir": "↗ شمال‌شرق", "miniFront": [1540, 450], "boss": [1720, 260], "bossDir": "↗ شمال‌شرق", "bossFront": [1540, 450]}, "mini5": {"name": "چالهٔ یخین", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-mini5-v1773.webp", "layers": [{"f": "assets/regions/r9-mini5-depth1-v1773.webp", "b": [0, 0, 1637, 1440], "iou": 0.832}, {"f": "assets/regions/r9-mini5-depth2-v1773.webp", "b": [1963, 0, 3600, 1369], "iou": 0.675}], "zi": 5, "kind": "mini", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600]}, "boss": {"name": "عرشِ انجماد", "solids": [[650, 430, 70, 30], [1450, 430, 70, 30], [650, 800, 70, 30]], "plate": "assets/regions/r9-boss-v1773.webp", "layers": [{"f": "assets/regions/r9-boss-depth1-v1773.webp", "b": [0, 0, 1735, 1805], "iou": 0.553}, {"f": "assets/regions/r9-boss-depth2-v1773.webp", "b": [1978, 0, 3600, 1412], "iou": 0.613}], "zi": 5, "kind": "boss", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 900], "bossPos": [1024, 650], "gateNext": [1720, 260]}}}};
  const PREVS={"5": "ساحلِ شورابهٔ گردباد", "6": "بیابانِ منشورین", "7": "بومِ هاگستان", "8": "شهرِ دیرینه‌زمان", "9": "سرزمینِ آتشفشان", "10": "دیارِ سرمازدگان"};
  const NEXTS={"5": "بومِ هاگستان", "6": "شهرِ دیرینه‌زمان", "7": "سرزمینِ آتشفشان", "8": "دیارِ سرمازدگان", "9": "قلمروِ اختران", "10": ""};
  function makeRegion(R){
  const SC=REG[R].SC,REGNAME=REG[R].name,ICON=REG[R].icon,MAINNAME=REG[R].main,BOSSNAME=REG[R].boss,PREV=PREVS[R],NEXT=NEXTS[R];
  const HOMES=[[700,620],[1400,520],[2200,680],[2950,560],[900,1280],[1850,1180],[2650,1350],[3250,1150]];
  const MAIN_GATE={};for(const g of SC.main.gates)MAIN_GATE[g.zi]=[Math.round(g.x*K),Math.round(g.y*K)];
  let lastRoom=null;
  const imgs={};
  function img(src){if(!imgs[src])imgs[src]=loadPlate(new Image(),src,'high');return imgs[src]}
  const P=a=>[Math.round(a[0]*K),Math.round(a[1]*K)];
  function cur(){
    if(scene==='r'+R)return{key:'main',main:true};
    const i=typeof sceneInfo==='function'?sceneInfo():null;
    if(i&&i.kind==='zone'&&i.r===R)return{key:'z'+i.zi,zi:i.zi,room:false};
    if(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===R){
      lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return{key:bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi,zi:bossRoom.zi,room:true,kind:bossRoom.kind};
    }
    return null;
  }
  if(window.__dangerSeparate1161&&window.__dangerSeparate1161.areas)
    for(let zi=1;zi<=5;zi++)delete window.__dangerSeparate1161.areas['z'+R+'_'+zi];
  const prevSize=sceneSize;
  sceneSize=function(){return cur()?{w:W,h:H}:prevSize()};
  const prevSolid=solidAt;
  solidAt=function(px,py){
    const c=cur();if(!c)return prevSolid(px,py);
    if(px<24||px>W-24||py<24||py>H-24)return true;
    for(const s of SC[c.key].solids){
      const dx=(px-s[0]*K)/(s[2]*K),dy=(py-s[1]*K)/(s[3]*K);
      if(dx*dx+dy*dy<1)return true;
    }
    if(c.room&&typeof bossRoom!=='undefined'&&bossRoom&&!bossRoom.defeated1251&&
       dist(px,py,bossRoom.x,bossRoom.y)<74)return true;
    if(c.room)for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<21)return true;
    return false;
  };
  const prevFind=findNear;
  findNear=function(){
    const c=cur();if(!c)return prevFind();
    if(entranceAnim)return null;
    const d=SC[c.key];let best=null,bd=1e9;
    const consider=(o)=>{const dd=dist(hero.x,hero.y,o.x,o.y);
      if(dd<bd){bd=dd;best=o}};
    if(c.main){
      for(const g of d.gates){const p=P([g.x,g.y]);
        consider({type:'zoneGate',r:R,zi:g.zi,x:p[0],y:p[1],
          label:g.dir+' ورود به محدوده '+fa(g.zi)+' — '+SC['z'+g.zi].name+' ('+g.fa+')'});}
      const r=P(d.ret);
      consider({type:'regionGate',dest:'z'+(R-1)+'_5',x:r[0],y:r[1],
        label:d.retDir+' برگشت به منطقه '+fa(R-1)+' — '+PREV});
    }else if(!c.room){
      const r=P(d.ret),m=P(d.mini);
      consider({type:'regionGate',dest:'r'+R,x:r[0],y:r[1],
        label:d.retDir+' برگشت به '+MAINNAME});
      consider({type:'bossGate',kind:'mini',r:R,zi:c.zi,x:m[0],y:m[1],
        label:'🚪 '+SC['mini'+c.zi].name+' '+d.miniDir});
      if(d.boss){const b=P(d.boss);
        consider({type:'bossGate',kind:'boss',r:R,zi:5,x:b[0],y:b[1],
          label:'👑 '+BOSSNAME+' '+d.bossDir});}
    }else{
      const e=P(d.exit);
      if(c.kind==='boss'&&d.gateNext){const g=P(d.gateNext);
        const open=typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(R+1);
        consider({type:'regionBossGate1251',r:R,x:g[0],y:g[1],
          label:open?'🔓 ورود به منطقه '+fa(R+1)+' — '+NEXT+' (شمال‌شرق)'
             :'🔒 دروازه منطقه '+fa(R+1)+' شمال‌شرق — اول '+BOSSNAME+' را شکست بده'});}
      for(const n of placeNpcs())
        consider({type:'npc',b:n.b,x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc});
      consider({type:'bossExit',x:e[0],y:e[1],
        label:(bossRoom.defeated1251?'⬇️ برگشت به محدوده ۵':'🏃 خروج اضطراری — جریمه ۱۰٪ سکه')+' ('+d.exitDir+')'});
    }
    if(best&&bd<520&&typeof warmNear==='function')warmNear(best);
    return bd<235?best:null;
  };
  const prevTravel=travelTo;
  travelTo=function(next,px,py,face){
    const from=scene;
    if(next==='r'+R&&new RegExp('^z'+R+'_[1-5]$').test(from)&&px===1024&&py===1520){
      const g=MAIN_GATE[+from.slice(3)];px=g[0];py=g[1]+90;face='s';
    }else if(next==='r'+R&&px===1024&&py===1520){
      const s=P(SC.main.spawn);px=s[0];py=s[1];face='n';
    }else if(new RegExp('^z'+R+'_[1-5]$').test(next)&&px===1024&&py===1520){
      const zi=+next.slice(3);
      if(from==='bossroom'&&lastRoom&&lastRoom.zi===zi){
        const d=SC['z'+zi],f=P(lastRoom.kind==='boss'?d.bossFront:d.miniFront);
        px=f[0];py=f[1];
      }else{const s=P(SC['z'+zi].spawn);px=s[0];py=s[1]}
      face='n';
    }else if(next==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===R){
      const key=bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi;
      const s=P(SC[key].spawn),b=P(SC[key].bossPos);
      px=s[0];py=s[1];face='n';bossRoom.x=b[0];bossRoom.y=b[1];
    }
    return prevTravel(next,px,py,face);
  };
  if(typeof exitBossRoom==='function'){
    const prevExit=exitBossRoom;
    exitBossRoom=function(em){
      if(typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===R)
        lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return prevExit(em);
    };
  }
  if(typeof spawnLiving==='function'){
    const prevSpawn=spawnLiving;
    spawnLiving=function(r,zi){
      const list=prevSpawn(r,zi);
      if(r===R&&list&&!list.__rHomes1773){
        list.__rHomes1773=true;
        list.forEach((e,i)=>{const h=HOMES[i%HOMES.length];
          e.homeX=h[0];e.homeY=h[1];e.x=h[0];e.y=h[1];e.tx=h[0];e.ty=h[1]});
      }
      return list;
    };
  }
  if(typeof livingSolid==='function'){
    const prevLS=livingSolid;
    livingSolid=function(px,py){
      if(new RegExp('^z'+R+'_[1-5]$').test(scene))return solidAt(px,py);
      return prevLS(px,py);
    };
  }
  if(typeof moveLiving==='function'){
    const prevML=moveLiving;
    moveLiving=function(e,tx,ty,sp,dt){
      if(!new RegExp('^z'+R+'_[1-5]$').test(scene))return prevML(e,tx,ty,sp,dt);
      const d=dist(e.x,e.y,tx,ty);if(d<8)return true;
      const vx=(tx-e.x)/d*sp*dt,vy=(ty-e.y)/d*sp*dt;
      e.dir=vx>=0?1:-1;e.phase=(e.phase||0)+Math.min(d,sp*dt)/96;
      if(!livingSolid(e.x+vx,e.y))e.x+=vx;
      if(!livingSolid(e.x,e.y+vy))e.y+=vy;
      return dist(e.x,e.y,tx,ty)<14;
    };
  }
  if(typeof updateBossRoom==='function'){
    const prevUB=updateBossRoom;
    updateBossRoom=function(dt){
      if(!(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===R))
        return prevUB(dt);
      const b=bossRoom;
      if(b.defeated1251||(typeof forcedBlocked1242==='function'&&forcedBlocked1242())||
         Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000){
        b.alert=0;return;
      }
      const d=dist(b.x,b.y,hero.x,hero.y);b.moving1180=false;
      if(d<520){b.alert=Math.min(1,(b.alert||0)+dt*.55);
        if(d<150){const z=zoneObj(R,b.zi);
          startBattle({...z,mi:b.kind==='boss'?5:4,mob:b.kind==='boss'?BOSSNAME:b.def.name,mobIcon:'👑',
            def:b.def,bossRoom:{r:R,zi:b.zi,kind:b.kind}});return}
        const sp=b.kind==='boss'?92:112,dx=(hero.x-b.x)/(d||1),dy=(hero.y-b.y)/(d||1);
        const ox=b.x,oy=b.y;
        const key=b.kind==='boss'?'boss':'mini'+b.zi;
        const free=(px,py)=>px>90&&px<W-90&&py>90&&py<H-90&&
          !SC[key].solids.some(q=>{const ex=(px-q[0]*K)/(q[2]*K),
            ey=(py-q[1]*K)/(q[3]*K);return ex*ex+ey*ey<1});
        if(free(b.x+dx*sp*dt,b.y))b.x+=dx*sp*dt;
        if(free(b.x,b.y+dy*sp*dt))b.y+=dy*sp*dt;
        const moved=dist(ox,oy,b.x,b.y);
        b.moving1180=moved>.01;b.phase=(b.phase||0)+moved/96;b.dir=dx>=0?1:-1;
      }else b.alert=Math.max(0,(b.alert||0)-dt*1.1);
    };
  }
  function drawScene(cam,c){
    const d=SC[c.key],p=img(d.plate);
    if(plateReady(p))drawPlateView(p,cam,W,H,'#101820');
    else{x.fillStyle='#16202c';
      x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
    const ents=[],bodies=[hero];
    for(const rp of remotePlayers.values())if(rp.scene===scene)bodies.push(rp);
    for(const L of d.layers){
      const b=L.b,im=img(L.f);if(!plateReady(im))continue;
      if(!bodies.some(e=>e.y<b[3]&&e.y>b[1]-160&&e.x>b[0]-60&&e.x<b[2]+60))continue;
      ents.push({y:b[3],x:(b[0]+b[2])/2,w:b[2]-b[0],h:b[3]-b[1],
        f:()=>{x.drawImage(im,b[0],b[1],b[2]-b[0],b[3]-b[1])}});
    }
    if(!c.room&&!c.main&&typeof spawnLiving==='function')
      for(const e of spawnLiving(R,c.zi))
        if(!e.deadUntil)ents.push({y:e.y,x:e.x,f:()=>drawLivingMonster(e)});
    if(c.room&&typeof bossRoom!=='undefined'&&bossRoom&&!bossRoom.defeated1251)
      ents.push({y:bossRoom.y,x:bossRoom.x,f:()=>drawLivingMonster(
        {def:bossRoom.def,slot:c.kind==='boss'?9:8,x:bossRoom.x,y:bossRoom.y,
         dir:bossRoom.dir||1,state:bossRoom.moving1180?'chase':'idle',
         phase:bossRoom.phase,alert:bossRoom.alert,atkT:0})});
    for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const rp of remotePlayers.values())
      if(rp.scene===scene)ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,hero:1,f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    if(typeof companionInfo==='function'&&companionInfo())
      ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
    ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0)));
    const vy0=cam.y-cam.viewH/2-420,vy1=cam.y+cam.viewH/2+260;
    const vx0=cam.x-cam.viewW/2-420,vx1=cam.x+cam.viewW/2+420;
    for(const e of ents)
      if(e.y>vy0&&e.y-(e.h||0)<vy1&&e.x+(e.w||0)/2>vx0&&e.x-(e.w||0)/2<vx1)
        (window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    const marks=[];
    if(c.main){
      for(const g of d.gates)marks.push({p:P([g.x,g.y]),t:g.dir+' '+fa(g.zi)+'. '+SC['z'+g.zi].name});
      marks.push({p:P(d.ret),t:d.retDir+' منطقه '+fa(R-1)});
    }else if(!c.room){
      marks.push({p:P(d.ret),t:d.retDir+' '+MAINNAME});
      marks.push({p:P(d.mini),t:'🚪 '+SC['mini'+c.zi].name+' '+d.miniDir});
      if(d.boss)marks.push({p:P(d.boss),t:'👑 '+BOSSNAME+' '+d.bossDir});
    }else{
      marks.push({p:P(d.exit),t:d.exitDir+' خروج'});
      if(d.gateNext)marks.push({p:P(d.gateNext),t:'↗ دروازه منطقه '+fa(R+1)});
    }
    const ds=marks.map(m=>dist(hero.x,hero.y,m.p[0],m.p[1]));
    const mn=Math.min(...ds);
    marks.forEach((m,i)=>{
      if(ds[i]>820)return;
      x.save();x.strokeStyle='rgba(8,16,24,.8)';x.lineWidth=5;
      x.beginPath();x.ellipse(m.p[0],m.p[1]+30,26,9,0,0,7);x.stroke();
      x.strokeStyle=ds[i]===mn?'#bfe3ff':'rgba(191,227,255,.55)';
      x.lineWidth=3;x.beginPath();
      x.ellipse(m.p[0],m.p[1]+30,26,9,0,0,7);x.stroke();x.restore();
      if(ds[i]<560)label(m.p[0],m.p[1]-120,m.t,'#e3f2ff',20,true);
    });
    const title=c.main?ICON+' '+REGNAME+' — '+MAINNAME
      :!c.room?'⚔️ محدوده '+fa(c.zi)+' — '+d.name
      :(c.kind==='boss'?'👑 '+BOSSNAME:'🚪 '+d.name);
    label(W/2,1200,title,'#eaf6ff',21,true);
  }
  const prevDraw=drawRegionScene;
  drawRegionScene=function(cam){
    const c=cur();
    if(c&&!c.room){drawScene(cam,c);return}
    prevDraw(cam);
  };
  const prevDrawSettle=drawSettlement;
  drawSettlement=function(cam){
    const c=cur();
    if(c&&c.room){drawScene(cam,c);return}
    prevDrawSettle(cam);
  };
  }
  for(let R=5;R<=10;R++)makeRegion(R);
  window.__regions5to10Distinct1773={regions:6,scenes:72,mainFields:6,areas:30,miniRooms:30,bossHalls:6,depthLayers:139,exactAlphaDepth:true,rectangularLayer:false,pathFreeExceptRealCollision:true,noInvisibleWall:true,entrancesExact:true,distinctIdentity:true,finalBossNoNextGate:true,newSql:false,extraButton:false};
})();
