/* v1880 Eron: map video combined with photo, remove photo entirely, only video remains; live v1879 horizontal seam/layer boundary + FPS4-5. Photo base/depth/minimap/loading fallback and layer images deleted; visible Ash City map pixels come only from the current living video frame, occluded entities are not drawn and no building layer is redrawn over the video, so no layer boundary/seam or depth-mask FPS cost. Video unavailable keeps loading/retry state, never photo.
   v1879 live v1878: right strip static photo-video mixture, seams,
   FPS4-11 worst2, black flash every ~10s (loop period). Roots:
   approved motion crop ended at plate x~1380, right strip baked
   static with a feather seam; full-frame 1840x1376 frame-cache copy
   at 15fps + fresh depth-mask canvases every video frame cost FPS;
   loop-wrap/seek could present a black/not-ready frame. Fixes:
   day/night videos rebuilt full-frame living (blurred mirrored
   motion delta feathered into the right strip + full-frame living
   light/mist wave; right-strip frame diff day 0.105->1.321, night
   0.054->1.031), base draws the in-DOM video element directly
   (integer crop, snapped dest, no 2.5MP copy), depth masks reuse
   canvases and redraw only on a new video frame from the same
   video element, and a held last frame covers loop wrap/seek so
   no black flash can paint.
   v1864 Ash City hybrid: approved enlarged distinct-building design,
   living day (Raphael) / night (Leonardo) video base lazy-loaded
   current-time only outside unified preload, static fallback,
   separate exact building/fountain depth layers, one authoritative
   SAM2.1/OpenCV impassable model, legacy city collision/depth/
   prompt geometry replaced. Gates exactly N/E/S/W. */
(function(){
'use strict';
const K=3600/1840, PW=1840, PH=1376;
const D={"buildings":[{"id":"guild","name":"\u0627\u0646\u062c\u0645\u0646 \u0645\u0627\u062c\u0631\u0627\u062c\u0648\u06cc\u0627\u0646","bbox":[320,150,590,420],"door":[455,395],"landing":[455,455]},{"id":"pvp","name":"\u062a\u0627\u0644\u0627\u0631 \u0646\u0628\u0631\u062f","bbox":[590,110,830,320],"door":[735,275],"landing":[735,345]},{"id":"ench","name":"\u0627\u0641\u0633\u0648\u0646\u06af\u0631","bbox":[1030,60,1170,360],"door":[1100,340],"landing":[1100,405]},{"id":"temple","name":"\u0645\u0639\u0628\u062f \u0639\u0646\u0627\u0635\u0631","bbox":[1290,140,1470,330],"door":[1385,305],"landing":[1385,365]},{"id":"clinic","name":"\u062f\u0631\u0645\u0627\u0646\u06af\u0627\u0647","bbox":[1430,300,1580,460],"door":[1465,435],"landing":[1465,490]},{"id":"inn","name":"\u0645\u0633\u0627\u0641\u0631\u062e\u0627\u0646\u0647","bbox":[800,470,1020,700],"door":[900,660],"landing":[900,725]},{"id":"smith","name":"\u0622\u0647\u0646\u06af\u0631\u06cc","bbox":[280,540,440,700],"door":[400,665],"landing":[400,725]},{"id":"alch","name":"\u06a9\u06cc\u0645\u06cc\u0627\u06af\u0631\u06cc","bbox":[410,680,570,830],"door":[535,795],"landing":[535,855]},{"id":"stable","name":"\u0627\u0635\u0637\u0628\u0644","bbox":[510,790,800,980],"door":[640,930],"landing":[640,1015]},{"id":"guard","name":"\u0646\u06af\u0647\u0628\u0627\u0646\u06cc","bbox":[1110,670,1210,830],"door":[1135,800],"landing":[1135,860]},{"id":"market","name":"\u0628\u0627\u0632\u0627\u0631 \u0648 \u063a\u0631\u0641\u0647\u200c\u0647\u0627","bbox":[920,910,1230,1130],"door":[1070,1080],"landing":[1070,1160]}],"solid":{"guild":[[[585,238],[578,243],[577,259],[563,259],[561,267],[541,268],[532,274],[531,279],[524,279],[524,285],[519,287],[516,313],[502,310],[500,294],[493,303],[492,315],[484,316],[483,320],[468,320],[466,309],[464,316],[445,318],[444,323],[436,323],[433,317],[429,328],[412,332],[406,344],[376,340],[374,364],[364,363],[364,355],[358,353],[357,345],[337,342],[335,332],[327,328],[327,316],[321,314],[321,303],[322,369],[328,375],[328,387],[336,391],[338,401],[357,406],[359,412],[365,414],[365,422],[371,424],[372,419],[383,418],[389,402],[404,403],[412,390],[425,387],[429,381],[444,381],[445,378],[475,381],[477,388],[480,389],[483,382],[490,382],[493,360],[502,360],[503,369],[512,371],[512,367],[516,366],[518,346],[524,341],[530,341],[531,333],[535,329],[550,326],[552,332],[553,329],[560,329],[561,319],[569,319],[572,324],[573,318],[577,317],[577,302],[585,295]]],"pvp":[[[585,192],[585,249],[596,256],[598,264],[606,266],[606,270],[612,274],[613,283],[625,285],[634,281],[635,277],[644,277],[651,285],[659,285],[660,308],[667,318],[696,321],[698,325],[709,328],[728,322],[729,285],[738,286],[740,300],[756,301],[759,307],[767,305],[768,295],[779,295],[781,305],[771,306],[771,311],[775,306],[783,305],[784,297],[795,298],[799,286],[806,283],[820,284],[821,281],[834,277],[835,202],[835,214],[825,217],[824,222],[810,221],[806,218],[801,233],[787,233],[783,237],[778,237],[781,238],[780,249],[770,249],[767,243],[759,243],[755,239],[740,238],[736,221],[729,223],[729,259],[721,264],[713,264],[710,258],[709,264],[694,263],[693,259],[665,255],[659,246],[659,221],[651,221],[644,214],[640,214],[636,205],[633,220],[612,218],[611,211],[605,207],[605,202],[598,202],[595,193]]],"ench":[[[1024,271],[1025,326],[1039,328],[1046,333],[1050,353],[1061,353],[1064,366],[1070,367],[1074,362],[1096,363],[1097,348],[1119,347],[1132,351],[1134,347],[1149,342],[1159,331],[1159,280],[1149,290],[1133,298],[1123,298],[1114,294],[1101,296],[1098,293],[1096,311],[1078,308],[1071,313],[1062,313],[1061,300],[1048,300],[1045,280],[1039,276],[1029,276]]],"temple":[[[1469,250],[1464,252],[1463,256],[1454,256],[1453,252],[1446,252],[1441,243],[1430,245],[1426,250],[1426,268],[1423,272],[1389,274],[1359,269],[1338,270],[1335,264],[1327,261],[1327,244],[1324,249],[1317,249],[1316,261],[1300,261],[1285,255],[1282,248],[1276,246],[1276,304],[1282,306],[1285,313],[1309,320],[1316,319],[1317,308],[1327,308],[1328,318],[1335,321],[1336,326],[1341,329],[1386,328],[1389,332],[1421,331],[1424,310],[1432,310],[1435,316],[1451,317],[1453,310],[1463,311],[1469,308]]],"clinic":[[[1588,315],[1584,337],[1580,338],[1580,346],[1577,348],[1577,384],[1570,394],[1553,396],[1547,390],[1528,391],[1524,386],[1517,384],[1517,378],[1512,377],[1507,395],[1498,395],[1484,387],[1478,400],[1467,401],[1461,409],[1438,411],[1437,406],[1429,399],[1429,453],[1439,465],[1460,467],[1465,456],[1479,453],[1482,443],[1491,443],[1505,453],[1508,437],[1524,440],[1531,450],[1537,445],[1549,445],[1555,452],[1563,451],[1576,439],[1576,402],[1579,401],[1579,393],[1583,392],[1585,372],[1588,369]]],"inn":[[[800,543],[800,603],[805,604],[806,600],[815,601],[815,637],[819,646],[834,644],[856,655],[864,655],[869,650],[881,650],[885,678],[908,675],[911,685],[931,688],[944,679],[961,678],[962,683],[968,685],[971,682],[972,669],[987,669],[993,675],[1003,674],[1014,659],[1022,656],[1022,596],[1015,599],[1003,614],[992,614],[985,607],[972,609],[970,623],[962,623],[959,615],[944,618],[936,626],[928,626],[927,616],[924,615],[921,625],[910,625],[908,605],[900,615],[893,618],[884,617],[882,591],[878,582],[864,595],[856,595],[853,586],[851,590],[842,590],[833,582],[818,584],[814,576],[814,540],[806,537],[806,542]]],"smith":[[[435,579],[435,586],[430,594],[428,627],[407,626],[405,645],[376,644],[375,641],[370,644],[308,644],[281,631],[277,625],[277,601],[278,682],[288,692],[308,700],[404,700],[403,691],[406,690],[407,683],[419,683],[421,689],[429,679],[430,641],[434,640]]],"alch":[[[584,727],[579,745],[573,750],[573,754],[561,755],[557,769],[553,769],[552,773],[537,775],[532,782],[503,785],[468,784],[434,775],[428,768],[415,761],[415,811],[428,818],[434,825],[469,834],[503,835],[532,832],[534,827],[543,824],[544,819],[549,819],[555,809],[570,809],[572,801],[576,800],[584,777],[584,764],[580,762],[580,754],[584,751]]],"stable":[[[496,904],[497,963],[511,966],[517,976],[524,976],[533,982],[533,928],[524,922],[517,922],[511,912],[499,911]],[[551,923],[551,977],[558,973],[584,976],[609,973],[612,970],[613,944],[632,944],[633,951],[636,951],[642,960],[652,950],[664,946],[678,946],[680,953],[689,954],[689,980],[693,976],[707,975],[711,971],[711,959],[716,956],[716,902],[712,904],[711,914],[704,914],[704,918],[699,922],[689,922],[688,897],[679,897],[678,892],[673,890],[652,896],[646,902],[638,902],[636,897],[632,896],[632,887],[616,885],[613,887],[613,915],[609,919],[584,922],[563,917]],[[717,837],[717,891],[722,893],[722,897],[730,899],[733,906],[749,912],[749,943],[753,946],[778,929],[783,914],[783,860],[778,875],[758,889],[749,889],[748,853],[733,852],[730,845]]],"guard":[[[1210,746],[1201,751],[1200,758],[1189,757],[1174,767],[1172,775],[1140,778],[1132,773],[1120,774],[1116,757],[1109,754],[1109,812],[1117,816],[1121,838],[1128,834],[1138,834],[1142,838],[1163,835],[1167,838],[1170,826],[1174,825],[1178,817],[1199,816],[1200,807],[1209,806]]],"market":[[[1244,940],[1242,1002],[1230,1003],[1230,1021],[1214,1022],[1213,1017],[1209,1017],[1197,1032],[1189,1032],[1184,1027],[1182,1046],[1179,1049],[1165,1049],[1155,1059],[1135,1059],[1132,1051],[1125,1047],[1112,1047],[1109,1040],[1104,1040],[1089,1052],[1089,1067],[1077,1070],[1067,1065],[1065,1057],[1052,1057],[1040,1041],[1036,1041],[1031,1047],[1022,1047],[1016,1038],[1014,992],[1010,992],[1010,998],[992,1012],[992,1039],[989,1042],[978,1042],[972,1038],[972,1001],[969,998],[946,998],[944,1008],[935,1008],[930,994],[913,992],[912,1053],[919,1058],[930,1056],[935,1070],[944,1070],[946,1061],[972,1063],[975,1090],[973,1101],[984,1107],[991,1099],[991,1075],[1008,1062],[1016,1062],[1017,1101],[1022,1109],[1027,1111],[1033,1107],[1044,1107],[1054,1121],[1065,1121],[1068,1128],[1081,1132],[1082,1135],[1088,1130],[1088,1115],[1101,1106],[1109,1106],[1115,1111],[1127,1111],[1135,1117],[1135,1121],[1151,1123],[1165,1112],[1179,1111],[1183,1105],[1183,1096],[1195,1096],[1205,1083],[1227,1086],[1229,1069],[1241,1065]]],"fountain":[[[521,503],[521,508],[533,509],[532,545],[527,549],[519,546],[518,549],[511,549],[511,559],[525,558],[529,555],[539,558],[539,552],[543,548],[557,552],[557,543],[563,542],[564,554],[561,555],[564,558],[565,555],[571,555],[573,559],[581,560],[584,565],[589,566],[600,563],[601,569],[626,569],[629,575],[645,573],[651,580],[662,580],[663,583],[666,583],[665,577],[678,577],[681,582],[685,576],[701,573],[702,587],[695,587],[696,591],[704,587],[703,577],[709,568],[710,557],[718,555],[722,559],[730,558],[730,549],[726,542],[720,541],[720,537],[729,522],[737,522],[736,511],[729,512],[719,500],[709,494],[709,486],[705,486],[704,483],[702,498],[685,501],[685,509],[679,510],[678,514],[671,514],[669,509],[660,505],[647,488],[642,488],[630,497],[616,497],[611,494],[611,490],[616,486],[615,481],[622,475],[618,470],[615,477],[604,478],[583,493],[578,493],[578,497],[569,507],[551,509],[552,500],[535,500],[528,493],[533,503]]],"wall":[[[1084,1215],[1050,1216],[1050,1248],[1070,1253],[1061,1256],[1061,1269],[1093,1244]],[[794,1211],[773,1214],[771,1244],[733,1243],[798,1249]],[[809,1213],[819,1229],[828,1224],[820,1210]],[[1010,1214],[1028,1208],[1038,1215],[1043,1207],[1032,1201],[1048,1200],[1007,1197]],[[793,1191],[814,1204],[815,1188],[825,1192],[823,1183],[838,1181],[833,1200],[822,1201],[836,1202],[836,1237],[808,1241],[808,1254],[834,1253],[835,1238],[844,1255],[870,1260],[880,1252],[881,1261],[905,1264],[911,1256],[920,1265],[933,1255],[945,1260],[947,1241],[954,1251],[960,1241],[972,1248],[997,1225],[997,1207],[988,1205],[997,1202],[993,1195],[949,1197],[889,1185],[899,1192],[876,1194],[872,1183],[809,1176],[813,1188],[802,1182],[803,1191]],[[1285,1165],[1258,1165],[1258,1176],[1252,1165],[1231,1165],[1230,1172],[1224,1165],[1219,1177],[1173,1195],[1162,1187],[1133,1198],[1122,1191],[1089,1197],[1122,1194],[1138,1201],[1130,1218],[1151,1213],[1164,1227],[1189,1227],[1189,1219],[1211,1213],[1222,1231],[1244,1241],[1251,1218],[1258,1227],[1285,1193],[1285,1171],[1278,1170]],[[632,1160],[645,1180],[644,1165]],[[609,1148],[618,1160],[593,1167],[595,1176],[608,1178],[612,1193],[603,1192],[636,1206],[637,1186],[620,1150]],[[582,1106],[582,1131],[612,1139],[605,1133],[613,1118],[628,1118],[630,1130],[644,1134],[652,1200],[667,1183],[648,1145],[668,1148],[682,1172],[690,1166],[690,1173],[727,1186],[716,1205],[725,1216],[753,1215],[742,1210],[749,1189],[738,1177],[740,1187],[726,1183],[734,1173],[751,1173],[753,1163],[754,1179],[757,1167],[782,1173],[643,1108],[602,1105],[599,1114]],[[1583,1062],[1559,1062],[1561,1072],[1535,1072],[1509,1091],[1498,1067],[1518,1061],[1520,1042],[1508,1038],[1499,1047],[1511,1058],[1495,1051],[1487,1059],[1495,1061],[1499,1089],[1510,1100],[1522,1097],[1520,1122],[1546,1105],[1548,1092],[1559,1092],[1546,1077],[1569,1085]],[[421,1008],[413,1021],[427,1029],[429,1009]],[[1578,988],[1552,1023],[1566,1037],[1575,1031],[1576,1039],[1611,1049],[1610,1027],[1592,1032],[1597,1001],[1582,1001],[1585,989]],[[415,981],[413,991],[433,999]],[[333,970],[339,998],[350,1000],[339,1008],[348,1011],[351,1043],[362,1038],[355,1035],[360,1017],[375,1025],[397,1015],[399,1027],[422,1004],[406,999],[400,1008],[379,982],[384,999],[368,1005],[345,995],[346,971]],[[262,948],[254,956],[262,963],[256,992],[286,1007],[285,987],[275,992],[275,985],[295,984],[301,966],[309,995],[298,1009],[318,1011],[303,1022],[296,1011],[290,1018],[321,1038],[311,1027],[316,1016],[320,1025],[342,1028],[332,1012],[320,1013],[329,994],[305,975],[306,962],[332,932],[293,964],[286,960],[289,942]],[[295,896],[289,891],[274,910],[263,885],[254,893],[241,886],[235,898],[248,896],[257,920],[245,920],[246,929],[228,923],[230,937],[250,940],[267,921],[271,931],[286,931],[299,917],[288,915]],[[232,853],[244,869],[252,865],[240,849]],[[114,725],[101,728],[107,737],[90,745],[93,753],[116,737]],[[142,722],[130,752],[120,753],[126,758],[142,740]],[[1775,579],[1756,580],[1765,591],[1755,599],[1737,575],[1733,580],[1743,595],[1735,614],[1735,692],[1728,692],[1700,752],[1708,759],[1694,762],[1700,774],[1679,786],[1689,788],[1686,795],[1672,797],[1679,803],[1666,818],[1650,817],[1625,884],[1627,913],[1634,895],[1634,916],[1645,907],[1661,911],[1662,891],[1650,890],[1656,853],[1668,856],[1671,869],[1684,862],[1708,797],[1732,782],[1732,766],[1760,726],[1768,674],[1759,658],[1768,658],[1775,628],[1772,636],[1767,631],[1775,623]],[[1485,207],[1480,224],[1487,237],[1511,239],[1516,215],[1528,222],[1531,258],[1544,270],[1540,284],[1584,306],[1592,337],[1607,342],[1606,364],[1636,367],[1644,381],[1653,348],[1671,355],[1660,365],[1654,406],[1671,427],[1686,425],[1690,434],[1680,443],[1662,435],[1658,475],[1680,488],[1709,526],[1722,520],[1712,509],[1715,476],[1726,468],[1745,475],[1730,482],[1724,560],[1729,566],[1733,551],[1742,565],[1765,566],[1765,525],[1751,511],[1759,510],[1761,495],[1748,464],[1739,464],[1744,454],[1727,441],[1733,437],[1716,414],[1710,384],[1637,309],[1634,266],[1612,267],[1578,240],[1562,244],[1567,252],[1545,249],[1539,236],[1563,231],[1568,219]],[[445,159],[419,166],[430,177],[409,197],[395,192],[404,178],[369,178],[358,205],[328,224],[282,230],[285,250],[258,275],[247,273],[249,282],[238,279],[239,288],[211,288],[196,299],[202,319],[196,315],[175,353],[160,357],[165,363],[153,385],[142,386],[148,391],[128,402],[131,434],[113,451],[119,458],[101,460],[99,489],[110,489],[95,511],[106,522],[101,535],[132,535],[136,505],[151,496],[159,476],[156,434],[175,432],[180,425],[171,407],[192,395],[192,380],[178,381],[180,362],[191,355],[185,351],[209,356],[202,393],[238,365],[233,347],[243,328],[255,346],[300,305],[296,265],[285,264],[299,257],[319,269],[320,253],[295,237],[328,238],[320,247],[331,250],[334,277],[379,239],[380,213],[399,221],[407,210],[417,212],[424,181],[441,177]],[[590,142],[577,152],[568,145],[567,164],[574,153],[588,154]],[[467,142],[451,152],[464,177],[474,170],[465,164]],[[1115,101],[1127,124],[1155,122],[1165,135],[1164,98]],[[652,104],[641,100],[646,95],[601,107],[583,101],[576,113],[581,96],[560,89],[532,119],[493,131],[487,141],[511,139],[511,155],[499,168],[512,174],[519,169],[516,143],[538,117],[557,115],[546,128],[563,141],[567,118],[604,109],[591,116],[597,141],[612,136],[606,118],[628,118],[621,135],[633,130],[637,137],[649,132]],[[831,81],[806,82],[813,107],[826,101]],[[982,81],[1003,110],[1016,109],[1020,119],[1012,125],[1032,127],[1019,96],[1009,91],[1006,103],[998,95],[1003,74]],[[653,80],[660,100],[698,92],[708,108],[700,125],[726,125],[727,111],[739,113],[745,104],[729,98],[731,87],[765,95],[750,80]],[[847,70],[807,76],[843,77]],[[852,59],[849,77],[866,79],[868,115],[851,105],[838,117],[964,120],[954,92],[978,80],[983,62],[965,52],[938,61],[891,60],[874,49]]],"water":[[[1485,855],[1469,843],[1468,852],[1456,851],[1460,876],[1436,892],[1402,884],[1382,870],[1368,872],[1360,884],[1345,886],[1359,895],[1340,909],[1365,911],[1360,926],[1311,908],[1316,914],[1311,921],[1326,926],[1328,952],[1342,950],[1341,943],[1349,940],[1365,948],[1361,958],[1313,965],[1312,973],[1328,976],[1347,992],[1364,993],[1375,1003],[1387,999],[1385,992],[1370,988],[1380,977],[1391,980],[1395,974],[1408,974],[1420,994],[1434,994],[1484,973],[1491,961],[1481,959],[1479,949],[1495,951],[1501,923],[1468,920],[1466,907],[1471,880],[1488,874],[1480,869]],[[1409,684],[1361,666],[1364,680],[1349,687],[1338,667],[1324,681],[1325,693],[1313,708],[1304,709],[1300,699],[1292,705],[1295,718],[1311,720],[1313,727],[1300,729],[1293,742],[1282,746],[1319,767],[1353,754],[1363,758],[1381,733],[1384,711],[1377,712],[1373,704],[1386,705],[1389,700],[1372,696],[1372,691],[1386,683],[1392,688]],[[1291,483],[1286,506],[1291,511],[1285,523],[1294,529],[1289,541],[1297,569],[1353,565],[1349,548],[1365,544],[1349,538],[1335,513],[1319,507],[1311,480]],[[1176,291],[1194,305],[1188,310],[1195,321],[1190,336],[1204,341],[1210,353],[1228,356],[1218,371],[1257,388],[1257,395],[1244,403],[1249,412],[1270,390],[1284,391],[1292,382],[1299,388],[1303,379],[1292,376],[1272,388],[1273,378],[1261,371],[1257,358],[1232,359],[1236,346],[1219,334],[1213,317],[1220,302],[1191,278]],[[1145,119],[1160,131],[1139,136],[1146,141],[1147,156],[1139,173],[1149,174],[1155,186],[1168,183],[1166,190],[1157,192],[1155,204],[1171,221],[1163,236],[1179,245],[1187,214],[1174,205],[1186,201],[1179,197],[1184,183],[1201,183],[1198,176],[1189,180],[1188,166],[1166,171],[1164,160],[1174,159],[1171,147],[1181,140],[1198,143],[1191,137],[1197,126]],[[1294,0],[1251,0],[1222,44],[1206,47],[1206,56],[1188,67],[1195,71],[1182,84],[1180,99],[1202,107],[1216,63],[1221,66],[1221,82],[1231,84],[1236,93],[1235,80],[1262,55],[1259,43]]],"benches":[[[752,413],[747,419],[747,424],[740,428],[745,437],[741,444],[744,449],[748,447],[749,435],[757,433],[762,437],[767,433],[767,427]]],"tree-trunks":[[[693,1079],[693,1088],[705,1090],[706,1093],[699,1094],[699,1100],[692,1110],[700,1108],[701,1111],[709,1110],[710,1113],[714,1098],[710,1081]]],"closed-gates":[[[1460,1066],[1400,1067],[1400,1153],[1403,1152],[1403,1136],[1423,1123],[1429,1123],[1433,1130],[1448,1124],[1460,1125]],[[450,986],[450,1044],[462,1053],[464,1060],[458,1064],[461,1068],[466,1062],[477,1067],[475,1072],[467,1070],[450,1074],[510,1072],[510,991],[501,986]]]},"openings":{"door-guild":[[[442,362],[439,366],[441,384],[436,390],[448,390],[455,396],[475,398],[475,389],[462,377],[460,371],[459,374],[447,375],[445,362]]],"door-pvp":[[[752,241],[715,241],[715,275],[717,282],[723,284],[722,294],[719,296],[723,295],[727,285],[733,284],[737,290],[737,252],[746,241]]],"door-ench":[[[1080,306],[1080,360],[1098,361],[1096,352],[1112,344],[1119,352],[1120,306]]],"door-temple":[[[1365,271],[1365,326],[1405,326],[1405,308],[1402,307],[1402,302],[1405,301],[1405,289],[1402,287],[1405,273],[1401,275],[1400,271]]],"door-clinic":[[[1445,401],[1445,411],[1451,414],[1451,429],[1445,439],[1445,456],[1472,456],[1481,450],[1485,452],[1485,401]]],"door-inn":[[[880,626],[880,668],[884,670],[884,677],[891,680],[898,679],[897,676],[901,675],[903,680],[920,681],[920,653],[910,648],[910,629],[906,626]]],"door-smith":[[[388,631],[385,651],[380,654],[380,686],[393,686],[399,681],[405,681],[408,686],[420,686],[420,631]]],"door-alch":[[[555,761],[547,761],[545,764],[529,768],[517,782],[515,815],[538,816],[531,808],[531,802],[542,798],[545,805],[555,797]]],"door-stable":[[[660,896],[637,896],[635,906],[628,906],[625,911],[620,911],[620,950],[651,951],[660,948],[660,914],[658,918],[651,915],[654,907],[659,907]]],"door-guard":[[[1122,766],[1122,778],[1115,795],[1117,821],[1155,821],[1155,766]]],"door-market":[[[1050,1046],[1053,1053],[1050,1057],[1050,1098],[1065,1101],[1067,1095],[1076,1089],[1077,1101],[1080,1101],[1080,1085],[1084,1084],[1087,1101],[1090,1080],[1087,1071],[1090,1069],[1084,1071],[1083,1068],[1090,1060],[1090,1046]]],"gate-north":[[[890,66],[890,127],[901,135],[901,152],[931,154],[933,143],[942,134],[950,136],[950,66]]],"gate-west":[[[84,472],[84,588],[156,588],[156,472]]],"gate-south":[[[872,1180],[872,1292],[968,1292],[968,1180]]],"bridge-north":[[[1455,565],[1447,566],[1446,570],[1434,567],[1432,570],[1405,572],[1403,577],[1398,572],[1363,566],[1309,569],[1287,573],[1279,579],[1276,576],[1265,576],[1265,591],[1285,595],[1294,593],[1303,596],[1304,599],[1311,599],[1329,586],[1336,585],[1339,593],[1353,590],[1383,600],[1386,597],[1404,595],[1408,590],[1414,591],[1416,588],[1455,588]]],"bridge-south":[[[1235,801],[1235,834],[1239,828],[1247,829],[1280,816],[1287,819],[1292,811],[1304,812],[1305,816],[1312,816],[1325,825],[1326,818],[1330,814],[1339,813],[1339,809],[1344,805],[1367,801],[1374,803],[1374,809],[1371,810],[1374,816],[1374,810],[1380,809],[1382,805],[1393,806],[1394,809],[1391,810],[1400,813],[1402,818],[1396,819],[1396,826],[1393,827],[1396,833],[1400,827],[1401,832],[1408,832],[1410,837],[1425,838],[1425,826],[1422,826],[1422,831],[1410,829],[1408,810],[1399,809],[1400,805],[1405,805],[1421,794],[1276,794],[1250,797],[1243,802]]],"gate-east":[[[1662,492],[1748,492],[1752,585],[1662,585]]]},"layers":{"guild":[321,238,586,425],"pvp":[585,192,836,329],"ench":[1024,271,1160,368],"temple":[1276,243,1470,334],"clinic":[1429,315,1589,468],"inn":[800,537,1023,689],"smith":[277,579,436,701],"alch":[415,727,585,836],"stable":[496,837,784,983],"guard":[1109,672,1214,839],"market":[912,940,1245,1136],"fountain":[510,470,738,592]}};
WORLD.w=3600; WORLD.h=Math.round(PH*K);
const X=v=>v*K;
const bmap={}; for(const b of D.buildings)bmap[b.id]=b;
/* v1943 GUILD1943 Ash City guild realignment: visible guild body plate x230-580 (west wing x230-400 base y~400, door arch centre x465 base y~365, east wing x500-580 base y~345), but model bbox x320-590, solid/depth x321-586 bottom y420-425 stood east and south on open grass and path, so hero walked through the visible west wing x230-260 (v1940 patch ellipse only covered x260-330), vanished on the south path in front of the building and hit an invisible wall on the south-east grass; bbox, door and landing now sit on the visible body, depth is two visible-base layers (west wing bottom y402, east wing bottom y365) so the south path and south-east grass stay visible, solid is the traced visible silhouette (replacing model polygon + bbox rectangle below), duplicate v1940 guild ellipse deleted, west road, south path, door corridor and landing free. */
Object.assign(bmap.guild,{bbox:[230,165,580,402],door:[465,365],landing:[470,435]});
D.layers.guild=[400,165,580,365]; D.layers.guildwest1943=[275,240,410,402]; D.layers.guildwest1943b=[230,240,285,365];
/* v1944 EAST1944 Ash City temple+clinic realignment: visible temple body plate x1310-1570 (west wing base y~282, door arch centre x1440, steps base y~300, east pillar base y~298) and visible clinic body x1500-1645 (west gable door arch centre x1535 base y~408, east wall base y~392), but model temple bbox x1290-1470 door 1385,305 and clinic bbox x1430-1580 door 1465,435 stood west and south on the open plaza, so hero walked through the visible east wings of both, vanished on the plaza south-west of both (depth layers bottom y334/y468) and hit invisible walls on the plaza; bbox, door and landing now sit on the visible bodies, depth split on the visible wing/wall bases so the plaza stays visible, solid is the traced visible silhouette (replacing model polygons + bbox rectangles below), Sena route south of the temple steps and Nara route south of the clinic door, plaza, door corridors and landings free. */
Object.assign(bmap.temple,{bbox:[1310,45,1570,302],door:[1440,285],landing:[1440,340]});
Object.assign(bmap.clinic,{bbox:[1500,295,1645,412],door:[1535,400],landing:[1535,460]});
D.layers.temple=[1395,45,1570,300]; D.layers.templewest1944=[1310,140,1405,282];
D.layers.clinic=[1500,295,1565,410]; D.layers.cliniceast1944=[1560,300,1645,392];
/* v1945 TOWER1945 Ash City PvP hall + guardhouse realignment: visible PvP hall body plate x575-800 (west tower base y~265, door arch centre x715 base y~255, east tower base y~250) and visible guardhouse body x1145-1255 (west pillar base y~855, door arch centre x1185 base y~850, east wall base y~845), but model pvp bbox x590-830 door 735,275 bottom y320 and guard bbox x1110-1210 door 1135,800 stood south/north-west on open grass and path, so hero walked through the visible east wall of the guardhouse, vanished on the grass south of the PvP hall and north-west of the guardhouse (depth layers bottom y329 and x1214/bottom y839) and hit invisible walls there; bbox, door and landing now sit on the visible bodies, depth split on the visible tower/pillar bases so the surrounding grass and paths stay visible, solid is the traced visible silhouette (replacing model polygons + bbox rectangles below), Arden route south of the visible guardhouse door, grass, paths, door corridors and landings free. */
Object.assign(bmap.pvp,{bbox:[575,95,800,265],door:[715,250],landing:[715,310]});
Object.assign(bmap.guard,{bbox:[1145,720,1255,862],door:[1185,845],landing:[1185,900]});
D.layers.pvp=[660,95,800,255]; D.layers.pvpwest1945=[575,110,665,265];
D.layers.guard=[1165,720,1255,848]; D.layers.guardwest1945=[1145,735,1175,858];
/* v1946 CENTRE1946 Ash City enchanter + inn + market realignment: visible enchanter tower plate x1020-1180 (west crystal cluster x1015-1060 base y~385, door arch centre x1100 base y~358, steps to y~392, east crystals x1145-1185 base y~380), visible inn body x760-980 (west roof tip x~760, south wall base y~688, east annex x940-980 base y~660, door under the red awning centre x905) and visible market x875-1235 (west striped awning x875-1015 base y~1125, hall roof peak 1025,945, east awning x1125-1235, south stall/barrel row base y~1188, centre entrance x1070), but model ench bbox x1030-1170 bottom y360, inn bbox x800-1020 bottom y700 and market bbox x920-1230 y910-1130 stood east/north/south on open grass, cobbles and path, so hero walked through the visible enchanter crystals, inn west roof and market west awning and south stalls, vanished on the grass east of the inn and the path north of the market and hit invisible walls there, and the market landing sat among the south barrels north of the south wall; bbox, door and landing now sit on the visible bodies, depth split on the visible crystal/annex/awning bases, solid is the traced visible silhouette (replacing model polygons + bbox rectangles below), enchanter and market routes south of the visible doors, grass, cobbles, paths, door corridors and landings free. */
Object.assign(bmap.ench,{bbox:[1020,30,1180,392],door:[1100,355],landing:[1065,430]});
Object.assign(bmap.inn,{bbox:[760,445,980,688],door:[905,665],landing:[905,730]});
Object.assign(bmap.market,{bbox:[875,945,1235,1188],door:[1070,1145],landing:[1070,1170]});
D.layers.ench=[1040,30,1165,360]; D.layers.enchwest1946=[1015,300,1050,385]; D.layers.encheast1946=[1145,280,1185,380];
D.layers.inn=[830,445,980,675]; D.layers.innwest1946=[760,500,840,688];
D.layers.market=[1000,945,1235,1155]; D.layers.marketwest1946=[875,1020,1010,1130];
/* v1942 WEST1942 Ash City west-quadrant realignment: visible smith body plate x175-355, alchemist dome x305-470 and stable thatch x470-712, but model bbox/solid/depth stood east to x440/570/800 on open cobbles and grass (west-quadrant offset noted v1933), so hero hit invisible walls east of all three and vanished there, smith/alchemist doors and landings sat on open cobbles east of the buildings and the v1940 patch ellipses were needed west; bbox, solid base, depth layer, door and landing now sit on the visible bodies, duplicate v1940 smith/alchemist ellipses deleted, Bram route moved south of the visible forge clear of the dome, Liora route moved south-west clear of the visible stable west wall, east cobbles and grass free. */
Object.assign(bmap.smith,{bbox:[175,545,355,718],door:[322,690],landing:[295,762]});
Object.assign(bmap.alch,{bbox:[305,695,470,850],door:[438,828],landing:[438,880]});
Object.assign(bmap.stable,{bbox:[470,775,712,983],door:[618,925],landing:[640,1015]});
D.layers.smith=[175,545,355,718]; D.layers.alch=[305,695,470,850]; D.layers.stable=[470,775,712,983];
D.solid.smith=[[[185,650],[240,635],[320,640],[350,665],[345,710],[300,718],[220,715],[185,695]]];
D.solid.alch=[[[315,760],[350,725],[425,725],[462,760],[465,825],[430,848],[355,845],[318,820]]];
D.solid.stable=[[[478,885],[545,850],[655,855],[708,890],[702,955],[625,978],[525,972],[478,940]]];
D.openings['door-smith']=[[[275,660],[340,660],[340,718],[275,718]]];
D.openings['door-alch']=[[[410,775],[465,775],[465,850],[410,850]]];
for(const b of B){const m=bmap[b.id]; if(!m)continue;
 b.x=X(m.door[0]); b.y=X(m.door[1]); b.door1694=[X(m.door[0]),X(m.door[1])];
 b.fp=[X(m.bbox[0]),X(m.bbox[2]),X(m.bbox[1])];
 b.npcAt=[X(m.landing[0]),X(m.landing[1])];}
const gatePos={north:[920,110],west:[110,530],south:[920,1240],east:[1705,545]};
for(const g of GATES){const p=gatePos[g.id]; if(p){g.x=X(p[0]);g.y=X(p[1])}}
FOUNTAIN.x=X(500); FOUNTAIN.y=X(520); FOUNTAIN.r=X(85); /* v1941 FOUNTAIN1941 visible basin centre plate 500,520, not model 624,531 east on open plaza */
const _prevEntranceX=entranceX,_prevEntranceY=entranceY;
entranceX=function(b){const m=b&&bmap[b.id];return m?X(m.door[0]):_prevEntranceX(b)};
entranceY=function(b){const m=b&&bmap[b.id];return m?X(m.door[1]):_prevEntranceY(b)};
/* collision: exact polygons, openings subtracted */

/* v1866 live v1865: wall/water/tree solids incomplete (hero on tree
   north bridge, waterfall edge, south/west wall). Measured wall
   centreline quads (gate openings subtracted below), trunk and
   waterfall-bank polygons added to the one authoritative model. */
(function(){const wallLine=[[110,486],[150,620],[210,760],[300,900],[420,1010],[600,1110],[800,1185],[890,1210],[950,1210],[1150,1180],[1350,1120],[1500,1020],[1620,880],[1700,720],[1740,585],[1740,492],[1680,380],[1560,270],[1470,210],[1200,120],[1000,80],[950,80],[890,80],[700,90],[500,120],[320,200],[200,320],[130,430],[110,486]];
 const quads=[];for(let i=0;i<wallLine.length-1;i++){const a=wallLine[i],b=wallLine[i+1];
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;let nx=-dy/L,ny=dx/L;
  if(((a[0]+b[0])/2-920)*nx+((a[1]+b[1])/2-688)*ny<0){nx=-nx;ny=-ny} /* v1870 live v1869 hero still stood on south/west/east wall walkway: symmetric 26 plate px band sat on the inner face, the visible walkway lies outward of the measured centreline; band now extends 58 outward / 26 inward so inner paths and market landing stay free, gate channels widened below */
  quads.push([[a[0]+nx*58,a[1]+ny*58],[b[0]+nx*58,b[1]+ny*58],[b[0]-nx*26,b[1]-ny*26],[a[0]-nx*26,a[1]-ny*26]])}
 D.openings['gate-south'].push([[872,1170],[968,1170],[968,1310],[872,1310]]);
 D.openings['gate-west'].push([[40,472],[170,472],[170,588],[40,588]]);
 D.openings['gate-east'].push([[1650,492],[1810,492],[1810,585],[1650,585]]);
 D.openings['gate-north'].push([[890,20],[950,20],[950,160],[890,160]]);
 /* v1870 live v1869 lower bridge east-to-west trapped mid-deck and
    east deck end was pond-solid: deck openings were irregular
    polygons leaving the east landing inside the pond ellipse;
    full rectangular deck channels now override water end to end */
 D.openings['bridge-south'].push([[1230,792],[1475,792],[1475,840],[1230,840]]);
 D.openings['bridge-north'].push([[1260,560],[1460,560],[1460,605],[1260,605]]);
 D.solid.wall=(D.solid.wall||[]).concat(quads);
 D.solid['tree-trunks']=(D.solid['tree-trunks']||[]).concat([
  [[1252,520],[1278,520],[1282,575],[1250,575]],
  [[1150,430],[1176,430],[1180,485],[1148,485]],
  [[760,400],[786,400],[790,455],[758,455]]]);
 D.solid.water=(D.solid.water||[]).concat([
  [[1272,455],[1302,455],[1306,575],[1276,575]],
  [[1352,455],[1382,455],[1380,575],[1356,575]]]);
 /* v1868 live v1867 solids: hero on stable/market roofs, stood in
    waterfall/pond. Building solids covered only the lower body
    strip, so feet entering the bbox from behind stood on the roof;
    water polygons left pond/stream gaps. Whole building body
    (bbox inset, door opening subtracted) + measured pond/stream
    ellipses and centreline quads (bridge openings subtracted). */
 for(const b of D.buildings){const bb=b.bbox;
  D.solid[b.id]=(D.solid[b.id]||[]).concat([[[bb[0]+18,bb[1]+8],[bb[2]-18,bb[1]+8],[bb[2]-18,bb[3]-2],[bb[0]+18,bb[3]-2]]]);
  const dk='door-'+b.id;
  const _lb1898=((D.layers[b.id]||[])[3]||bb[3])-2; /* v1898 hero on roof/label-only root: door corridor opened to door-18, feet walked north of the building base into the occluded roof zone; corridor now stops at the base line, feet south of base always visible, entrance prompt/landing unchanged south */
  for(const _op1898 of D.openings[dk]||[])for(const _pt1898 of _op1898)if(_pt1898[1]<_lb1898)_pt1898[1]=_lb1898; /* v1898 original door-leaf openings also reached north of base; clamp every door opening to base line */
  D.openings[dk]=(D.openings[dk]||[]).concat([[[b.door[0]-42,_lb1898],[b.door[0]+42,_lb1898],[b.door[0]+42,bb[3]+34],[b.door[0]-42,bb[3]+34]]])}
 const ell=(cx,cy,rx,ry)=>{const p=[];for(let i=0;i<20;i++){const a=i/20*6.2832;
  p.push([Math.round(cx+Math.cos(a)*rx),Math.round(cy+Math.sin(a)*ry)])}return p};
 const line=(pts,w)=>{const qs=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];
   const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w;
   qs.push([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]])}return qs};
 D.solid.water=D.solid.water.concat([ell(1428,915,130,126),ell(1345,505,72,82) /* v1870 live v1869 joystick entered pond water past the ellipse edge; water now covers the visible pond, bridge deck channel above stays dry */],
  line([[1248,-10],[1240,120],[1262,250],[1275,380],[1295,470]],32),
  line([[1345,600],[1355,700],[1380,810]],36));
 /* v1928 PROP1928 Ash City large props: hero could walk through the visible benches (4 round the fountain, 2 on the ench-clinic plaza lane, east road, pond shore, market south) and tree trunk bases inside the walls because city collision only knew building bases, fountain, wall, water and 4 trunks; footprints traced on the living day video frame (overlay checked), only the visible bench/trunk footprint is solid, roads, gates, all 11 doors/landings, fountain ring and NPC posts stay free, no invisible wall, depth unchanged so hero still goes behind canopies. */
 D.solid.props1928=[[405, 458, 26, 11], [572, 455, 26, 11], [355, 498, 24, 11], [645, 502, 24, 11], [1032, 455, 24, 11], [1002, 485, 24, 11], [1600, 600, 26, 11], [1320, 1045, 26, 11], [1072, 1252, 24, 11], [150, 590, 15, 10], [242, 492, 15, 10], [562, 725, 16, 11], [1095, 597, 16, 11], [1188, 472, 17, 12], [1683, 528, 17, 12], [964, 286, 16, 11]].map(p=>ell(p[0],p[1],p[2],p[3]));
 /* v1929 WALL1929 Ash City low stone plot walls: hero could walk through the visible low stone walls north and west of the inn and west of the guard post because city collision only knew building bases, fountain, perimeter wall, water, benches and trunks; centrelines traced on the living day video frame (overlay checked), only the visible wall band (18 plate px) is solid, inn/guard doors and landings, plaza, roads and gates stay free, no invisible wall. */
 D.solid.walls1929=line([[850,425],[900,435],[950,455],[975,490],[985,530],[1005,560]],9).concat(line([[700,625],[725,660],[760,690]],9),line([[1100,760],[1125,715],[1150,675],[1175,645]],9));
 /* v1930 FENCE1930 Ash City stable paddock fence: hero could walk through the visible wooden paddock fence south-west and south of the stable (into the hay/horses) because city collision only knew building bases, fountain, perimeter/low walls, water, benches and trunks; post-base centrelines traced on the living day video frame (overlay checked, first trace corrected), only the visible fence band (16 plate px) is solid, the one gate bay between the south corner post and the next south post stays open so the stable door/landing route is never blocked, Mira route moved east off the corner post, roads and gates stay free, no invisible wall, depth unchanged. */
 D.solid.fence1930=line([[545,955],[585,985],[610,1005],[650,1038]],8).concat(line([[690,1015],[728,990],[765,965],[805,945]],8),line([[805,945],[785,925],[755,905],[728,890],[695,875],[670,860]],8));
 /* v1931 BARREL1931 Ash City market + inn barrel stacks: hero could walk through the visible barrel/sack row south of the market stalls and the barrel stacks east and west of the inn because city collision only knew building bodies (market/inn bbox), fountain, perimeter/low walls, water, benches, trunks and paddock fence; footprints traced on the living day video frame (overlay checked, first trace corrected south so the market landing stays on open cobbles), only the visible barrel footprint is solid, market door/landing, Ren route west of the row, inn door/landing, plaza, roads and gates stay free, no invisible wall, depth unchanged. */
 D.solid.barrels1931=[[1062, 1180, 18, 11], [1112, 1178, 24, 14], [1158, 1168, 22, 14], [1196, 1152, 20, 13], [1230, 1138, 18, 12], [1028, 665, 26, 16], [812, 645, 18, 13]].map(p=>ell(p[0],p[1],p[2],p[3]));
 /* v1932 TREE1932 Ash City remaining tree trunks + crystal clusters: hero could walk through the visible pine west of the guild, west-gate and fountain-path trees, purple tree east of the PvP hall, trees west/south-west of the enchanter tower, pine east of the clinic, trees south of the stable and west/south-east of the market, pond-east tree and the purple crystal clusters at the enchanter door and west of the clinic because city collision only knew building bodies, fountain, perimeter/low walls, water, benches, 7 earlier trunks, paddock fence and barrels; footprints traced on the living day video frame (overlay checked, two roof-hidden bases dropped), only the visible trunk/crystal footprint is solid, all 11 doors/landings, plaza, roads and gates stay free, no invisible wall, depth unchanged so hero still goes behind canopies. */
 D.solid.trees1932=[[252, 272, 16, 11], [140, 400, 16, 11], [258, 500, 16, 11], [838, 158, 20, 13], [1038, 180, 18, 12], [970, 370, 17, 12], [918, 320, 16, 11], [1695, 405, 17, 12], [642, 1102, 17, 12], [765, 1155, 17, 12], [1335, 1200, 17, 12], [1655, 935, 17, 12], [1048, 362, 20, 13], [1140, 375, 20, 13], [1515, 295, 18, 12]].map(p=>ell(p[0],p[1],p[2],p[3]));
 /* v1933 LAMP1933 Ash City lamp posts: hero could walk through the visible lamp/lantern posts round the fountain plaza, on the guild road, at the temple plaza, both north-bridge ends, south of the stable, north-west and west of the market, inside the east gate, at the south-bridge east end and the red urn west of the guard road because city collision only knew building bodies, fountain, perimeter/low walls, water, benches, trunks, paddock fence, barrels and crystals; footprints traced on the living day video frame (overlay checked), only the visible lamp base footprint is solid, all 11 doors/landings, plaza, roads, bridges and gates stay free, no invisible wall, depth unchanged. */
 D.solid.lamps1933=[[363, 478, 12, 9], [625, 482, 12, 9], [652, 455, 12, 9], [632, 408, 12, 9], [572, 402, 12, 9], [465, 592, 12, 9], [545, 578, 12, 9], [1358, 448, 12, 9], [1292, 552, 12, 9], [1478, 578, 12, 9], [718, 1068, 12, 9], [1162, 945, 12, 9], [1000, 1182, 12, 9], [1492, 1112, 12, 9], [1508, 800, 12, 9], [1048, 888, 12, 9]].map(p=>ell(p[0],p[1],p[2],p[3])); /* v1940 PROP1940 Ash City visible west bodies + remaining outside props: hero could walk through the visible west wall of the guild, the west half of the fountain basin, the visible smith forge and alchemist dome west of their model bodies (west-quadrant offset noted v1933), the clinic east tree trunk, the south-road post and lamp outside the wall and the bench outside the south-east gate because city collision only knew the model building bodies, model fountain, perimeter/low walls, water, benches, trunks, paddock fence, barrels, crystals and lamps; footprints traced on the living day video frame (overlay checked, first trace corrected: empty-plaza candidates dropped), only the visible footprint is solid, all 11 doors/landings, NPC routes, fountain ring, plaza, roads and gates stay free, no invisible wall, depth unchanged. */
 D.solid.props1940=[[1600, 435, 17, 12], [355, 1195, 12, 9], [225, 1255, 12, 9], [1650, 1222, 26, 11]].map(p=>ell(p[0],p[1],p[2],p[3]));
 /* v1941 FOUNTAIN1941 Ash City fountain realignment: visible basin sits plate x415-585 y465-575 (centre 500,520) but model fountain solid x511-737 y470-592 and depth layer x510-738 stood east on open plaza, so hero hit an invisible wall and vanished on the east ring while the west basin needed the v1940 patch ellipse; basin solid is now the one visible footprint ellipse, depth layer is the visible crystal column only, guild route moved west onto the north ring clear of basin and crystal, east/west/north/south ring and plaza free, drink point at the visible south rim. */
 D.solid.fountain=[ell(500,520,85,55)]; D.layers.fountain=[455,400,545,575];
 D.solid.guild=[[[235,285],[275,255],[360,225],[450,190],[540,168],[575,190],[578,270],[575,340],[520,352],[500,340],[495,365],[435,365],[430,345],[400,395],[310,400],[265,385],[240,360]]]; /* v1943 GUILD1943 traced visible silhouette replaces model polygon + bbox rectangle: west wing and east wing solid, south-east grass and south path free, door corridor opening subtracted by the openings pass */
 D.solid.temple=[[[1322,272],[1332,195],[1365,162],[1405,138],[1450,118],[1505,132],[1548,172],[1566,222],[1560,286],[1512,298],[1488,284],[1478,300],[1402,300],[1392,280],[1358,282],[1336,278]]]; /* v1944 EAST1944 traced visible temple silhouette replaces model polygon + bbox rectangle: west wing, steps and east pillar solid, plaza south-west free, door corridor opening subtracted by the openings pass */
 D.solid.pvp=[[[582,260],[588,180],[620,148],[700,135],[765,150],[795,195],[790,250],[745,258],[738,240],[680,240],[668,262],[610,264]]]; /* v1945 TOWER1945 traced visible PvP hall silhouette replaces model polygon + bbox rectangle: west tower, door wall and east tower solid, south grass free, door corridor opening subtracted by the openings pass */
 D.solid.guard=[[[1152,850],[1155,772],[1178,738],[1225,732],[1250,762],[1248,844],[1218,854],[1212,834],[1168,834],[1162,858]]]; /* v1945 TOWER1945 traced visible guardhouse silhouette replaces model polygon + bbox rectangle: west pillar, door wall and east wall solid, north-west grass free, door corridor opening subtracted by the openings pass */
 D.solid.clinic=[[[1508,398],[1512,345],[1540,318],[1585,305],[1628,318],[1642,355],[1632,390],[1595,398],[1565,392],[1558,408],[1518,408]]]; /* v1944 EAST1944 traced visible clinic silhouette replaces model polygon + bbox rectangle: west gable and east wall solid, plaza west/south free, door corridor opening subtracted by the openings pass */
 D.solid.ench=[[[1025,380],[1035,330],[1055,300],[1065,180],[1100,120],[1140,150],[1155,260],[1178,320],[1175,375],[1145,385],[1135,360],[1070,360],[1060,388]]]; /* v1946 CENTRE1946 traced visible enchanter silhouette replaces model polygon + bbox rectangle: west crystals, tower and east crystals solid, west path and south grass free, door corridor opening subtracted by the openings pass */
 D.solid.inn=[[[785,555],[800,500],[880,470],[950,520],[978,575],[972,655],[940,672],[935,650],[875,650],[868,682],[810,685],[795,640]]]; /* v1946 CENTRE1946 traced visible inn silhouette replaces model polygon + bbox rectangle: west roof, south wall and east annex solid, east grass and south cobbles free, door corridor opening subtracted by the openings pass */
 D.solid.market=[[[885,1100],[900,1055],[970,1035],[1015,960],[1080,975],[1170,1010],[1225,1060],[1230,1135],[1190,1155],[1105,1160],[1095,1150],[1045,1150],[1035,1160],[960,1155],[905,1140]]]; /* v1946 CENTRE1946 traced visible market silhouette replaces model polygon + bbox rectangle: west awning, hall and east awning and south stalls solid, north path and south cobbles free, door corridor opening subtracted by the openings pass */
})();
function prep(polys){return polys.map(p=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const q of p){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}
 return{p,x0,y0,x1,y1}})}
const SOLIDS=[]; for(const k in D.solid)for(const s of prep(D.solid[k]))SOLIDS.push(s);
const OPENS=[]; for(const k in D.openings)for(const s of prep(D.openings[k]))OPENS.push(s);
function inPoly(px,py,poly){let ins=false;const p=poly.p;
 for(let i=0,j=p.length-1;i<p.length;j=i++){const xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];
  if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))ins=!ins}return ins}
/* v1872 live v1871 FPS movement 13-21: every probe scanned ~200
   polygons and pathfinding probes thousands; 128px spatial buckets */
const BUCK={};const bkey=(x,y)=>x+','+y;
for(const s of SOLIDS)for(let bx=Math.floor(s.x0/128);bx<=Math.floor(s.x1/128);bx++)
 for(let by=Math.floor(s.y0/128);by<=Math.floor(s.y1/128);by++)(BUCK[bkey(bx,by)]=BUCK[bkey(bx,by)]||[]).push(s);
const OBUCK={};
for(const o of OPENS)for(let bx=Math.floor(o.x0/128);bx<=Math.floor(o.x1/128);bx++)
 for(let by=Math.floor(o.y0/128);by<=Math.floor(o.y1/128);by++)(OBUCK[bkey(bx,by)]=OBUCK[bkey(bx,by)]||[]).push(o);
function citySolid(px,py){
 if(px<30||py<30||px>WORLD.w-30||py>WORLD.h-30)return true;
 const qx=px/K,qy=py/K,k=bkey(Math.floor(qx/128),Math.floor(qy/128));
 for(const o of OBUCK[k]||[])if(qx>=o.x0&&qx<=o.x1&&qy>=o.y0&&qy<=o.y1&&inPoly(qx,qy,o))return false;
 for(const s of BUCK[k]||[])if(qx>=s.x0&&qx<=s.x1&&qy>=s.y0&&qy<=s.y1&&inPoly(qx,qy,s))return true;
 return false}
const _prevSolid=solidAt;
solidAt=function(px,py){
 if(scene!=='city')return _prevSolid(px,py);
 if(citySolid(px,py))return true;
 /* v1868 live v1867 click no-route: NPC body solids were baked
    into the cached city path grid at build time, sealing paths
    where an NPC happened to stand; grid builds probe static
    geometry only, live movement still collides with NPCs. */
 if(window.__gridStatic1817)return false;
 for(const n of placeNpcs())if(Math.hypot(px-n.x,py-n.y)<24)return true;
 return false};
window.__ashHybridSolid1864=citySolid;
/* NPC outside routes remapped to new door fronts (250px walk) */
const OLDOUT={ench:[[2025,806],[2269,806]],stable:[[1200,1900],[1450,1900]],
 inn:[[1650,1660],[1900,1660]],alch:[[650,1960],[900,1960]],
 smith:[[600,1470],[360,1470]],temple:[[2300,760],[2480,760]],
 pvp:[[1260,720],[1510,720]],clinic:[[2960,1010],[3200,1010]],
 guard:[[2220,1800],[2470,1800]],market:[[2150,2400],[2400,2400]],
 guild:[[560,860],[810,860]]};
/* v1867 live v1866 Liora cut/on wall, label elsewhere: placeNpcs
   remapped NPCs to hybrid routes but drawNpc/npcState drew bodies
   at the OLD city routes (DEFS.out), and solidAt re-remapped the
   already-remapped x on every probe. One authority now: rewrite
   DEFS.out itself to measured hybrid door-front routes (foot-free
   segment + talk side, geometry-tested), placeNpcs passes through
   idempotently, body/label/collision/click all read the same x/y. */
const ROUTES1867={guild:[[743,861],[880,861]] /* v1941 Toren route west on the fountain north ring, clear of visible basin and crystal depth column */,pvp:[[1291,626],[1487,626]] /* v1945 PvP route on the path south of the visible door */,
 ench:[[2035,929],[2211,929]] /* v1946 enchanter route on the grass south of the visible steps, clear of the benches */,temple:[[2641,675],[2822,675]] /* v1944 Sena route on the plaza south of the visible temple steps */,
 clinic:[[2837,920],[3013,920]] /* v1944 Nara route on the plaza south of the visible clinic door */,inn:[[1681,1488],[1861,1488]],
 smith:[[470,1458],[626,1458]] /* v1942 Bram route south of the visible forge, west of the alchemist dome, talk from route/north side */,alch:[[773,1742],[910,1742]], /* v1942 Liora route south of the visible alchemist door, west of the visible stable west wall (v1868 route east end lay on the stable thatch once the stable model moved west onto its body) */
 stable:[[1438,2020],[1618,2020]] /* v1933 Mira route east of the stable-south lamp base, south of the solid fence, talk side free (v1930 route talk side crossed the lamp) */,guard:[[2211,1761],[2397,1761]] /* v1945 Arden route on the path south of the visible guardhouse door */,
 market:[[1780,2290],[1960,2290]] /* v1946 market route on the cobbles west of the visible stall/barrel row, north of the south wall */};
try{const defs=window.__npcMotion1809&&window.__npcMotion1809.defs;
 if(defs)for(const id in ROUTES1867)if(defs[id])defs[id].out=ROUTES1867[id]}catch(e){}
window.__cityGeo1867='hybrid1872'; /* v1870 outward wall band + deck channels + pond cover: cached grids rebuild */ /* v1868 solids changed: cached path grids from v1867 geometry must not survive */
try{if(window.__grid1508)for(const k in window.__grid1508)
  if(k.startsWith('city|'))delete window.__grid1508[k];
 for(const b of B)delete b._exitSpot1829}catch(e){} /* v1867 stale city caches: A* grid + door landings built on old geometry never survive the hybrid swap */
const _prevPlace=placeNpcs;
placeNpcs=function(){return _prevPlace()};
/* living video base, lazy current-time only */
const q=new URLSearchParams(location.search);
const _on1886=k=>q.has(k)&&!['0','false','no',''].includes(String(q.get(k)).toLowerCase());
function hour(){if(_on1886('night'))return 22;if(_on1886('day'))return 11;
 return window.__gameHour1681?window.__gameHour1681():(new Date().getHours()+new Date().getMinutes()/60)}
let _dnCache=null,_dnAt=0;function dn(){if(_on1886('night'))return'night';if(_on1886('day'))return'day'; /* v1887 night=1 precedence over day/local clock/cache: explicit night always wins */ /* v1886 explicit day/night values + local clock, plain day link never dark by epoch cycle */const now=Date.now();if(_dnCache&&now-_dnAt<1000)return _dnCache;const h=hour();_dnCache=(h>=19.5||h<5)?'night':'day';_dnAt=now;return _dnCache} /* v1877 day/night no change: explicit param wins, cache 1s */ /* v1872 day-night flicker: clock jitter flipped dn per frame, pausing/starting videos */
const VIDS={}; /* v1880 no city photo object exists in any map path */
function cityHi1894(){return true} /* v1895 root world blur vs sharp map: map always forced hi 2944 canvas drawImage, world adaptive dropped to 2208 after FPS<12 and compositor-scaled huge DOM video; world now always hi, same sharp canvas path as map, no adaptive low */
function videoFor(d,hi){hi=true;const key=d;let r=VIDS[key];if(r)return r; /* v1899 dead 2208-low duplicates deleted (37.9MB, never requested: every caller hi, cityHi1894 always true); one hi source only, no low rendition can ever be chosen */
 const v=document.createElement('video');
 v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.autoplay=true;
 v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
 /* v1877 Eron v1875 video no longer appears: detached blob video +
    Cache-API full download + intermediate frame canvas can stay
    black/paused on Android. Keep the approved video in the DOM
    (invisible 1px, never a visible rectangle), stream it directly
    with range requests, and draw the element itself. */
 v.style.cssText='position:fixed;left:-4px;top:-4px;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:0;display:block'; /* v1895 decoder-only element; visible world is bg canvas drawImage like big map (medium/high resample from 2944 source), never compositor transform/clip of huge DOM video */
 const _cv1892=document.getElementById('cv');if(_cv1892){_cv1892.style.position='fixed';_cv1892.style.zIndex='1'}
 if(_cv1892&&_cv1892.parentNode)_cv1892.parentNode.insertBefore(v,_cv1892);else (document.body||document.documentElement).appendChild(v);
 r=VIDS[key]={v,ready:false,failed:false,retries:0,retryAt:0,hi,key,af:(key==='day'?[1.5,0,0]:[1.6768,-68.2,3.8])} /* v1915 native FreeGen day video 992x736 24fps SIFT-aligned scale2.065 median err1.28 design px, detail-guided to 2760x2064 plate x1.5, af day exact plate; night keeps v1894 affine */;
 const mark=()=>{if(v.videoWidth&&v.readyState>=2){r.ready=true;r.failed=false;v.play().catch(()=>{})}};
 v.addEventListener('loadeddata',mark);v.addEventListener('canplay',mark);v.addEventListener('playing',mark);
 v.addEventListener('error',()=>{r.retries++;r.ready=false;r.failed=true; /* v1880 video unavailable: loading/retry forever, never photo fallback */
   const wait=Math.min(15000,1000*Math.pow(2,Math.min(4,r.retries-1)));r.retryAt=Date.now()+wait;
   setTimeout(()=>{if(VIDS[key]!==r)return;r.failed=false;
    v.src='assets/ash-hybrid-v1864/city-'+key+'.mp4' /* v1920 retry serves stored copy, no lazy network */;v.load();v.play().catch(()=>{})},wait)});
 v.src='assets/ash-hybrid-v1864/city-'+key+'.mp4?v=1950';v.load();v.play().catch(()=>{});
 return r} /* v1887 stale day video can never serve night: SW bypass + versioned src */
window.__ashVideoReady1876=new Promise(res=>{const r=videoFor(dn());const t=setInterval(()=>{if(r.ready){clearInterval(t);res(r)}},50)}); /* v1880 resolves only on real video, failure keeps retrying */
setInterval(()=>{for(const k in VIDS){const v=VIDS[k].v;
 if(scene!=='city'||window.__cityVidKey1894!==k){if(!v.paused)v.pause()}
 else if(VIDS[k].ready&&v.paused)v.play().catch(()=>{})}const _bg1895=document.getElementById('cityBg1895');if(_bg1895)_bg1895.style.display=scene==='city'?'block':'none'},1000); /* v1895 bg canvas city-only, decoder stays alive */
if(window.addEventListener)window.addEventListener('pointerdown',()=>{const r=VIDS[window.__cityVidKey1894];if(r&&scene==='city'&&r.v.paused)r.v.play().catch(()=>{})},{passive:true});
/* v1875 live v1874 seams/soft/FPS15-31: drawing the 1840 H264 element
   with high-quality resample on every rAF re-uploaded/resampled the
   decoded frame and fractional crop edges seamed at max zoom. Cache
   each presented 15fps video frame once on a native canvas, then
   blit the cached frame with crop/dest snapped to backing pixels. */
/* v1892 full-frame presented-frame canvas cache deleted: it copied 1472x1152=1.70MP every presented frame before the full-screen blit; compositor video layer replaces both. */
/* v1882 live v1881 mirrored tile seams + FPS3-13: mirrored edge tiles and full-screen cache rebuild/blit deleted. Camera clamps inside world; one direct video draw per paint, video only, no photo. */

/* v1891 3 flat dark figures bottom-right: the 3 city cats still used old
   2048-world coords and the deleted npcAnim atlas (flat/ghost). Remap to
   hybrid plaza ground and draw a real animated cat body (legs/tail/ears/
   stripes, grounded, occlusion in dyn unchanged). */
try{const _catSpots1891=[[1520,1560],[1980,1580],[1760,1180]];
 CATS.filter(c=>c.scene==='city').forEach((c,i)=>{if(c._hyb1891)return;c._hyb1891=1;
  const sp=_catSpots1891[i%3];c.home=sp;c.box=[sp[0]-260,sp[0]+260,sp[1]-120,sp[1]+120];
  c.x=sp[0];c.y=sp[1];c.tx=sp[0];c.ty=sp[1]})}catch(e){}
const _drawCat1891=function(c){const walking=c.pause<=0,t=performance.now()/1000;
 const cols=[['#e8a34c','#b96f24','#fff1dc'],['#e8e4da','#9a938a','#ffffff'],['#4a4258','#2c2638','#cfc4e8']][c.c%3];
 x.save();x.translate(c.x,c.y);x.scale((c.dir<0?-1:1)*.45,.45); /* v1898 cats hugely oversized vs hero104/NPC108: cat body 72x72 world -> .45 scale, real cat size ~32 long/32 tall incl tail */
 x.fillStyle='rgba(0,0,0,.42)';x.beginPath();x.ellipse(0,2,30,6,0,0,7);x.fill();
 const step=walking?Math.sin(c.phase*Math.PI*2)*7:0,bob=walking?-Math.abs(Math.sin(c.phase*Math.PI*2))*2:Math.sin(t*2+c.a)*.8;
 x.strokeStyle=cols[1];x.lineWidth=7;x.lineCap='round';
 for(const[lx,ph]of[[-18,0],[-8,Math.PI],[14,Math.PI],[24,0]]){
  x.beginPath();x.moveTo(lx,-16+bob);x.quadraticCurveTo(lx+(walking?Math.sin(c.phase*Math.PI*2+ph)*6:0),-8,lx+(walking?Math.sin(c.phase*Math.PI*2+ph)*9:0),0);x.stroke()}
 x.strokeStyle=cols[0];x.lineWidth=6;x.beginPath();x.moveTo(-30,-30+bob);
 x.quadraticCurveTo(-52,-44+bob+Math.sin(t*3+c.a)*4,-46,-62+bob+Math.sin(t*2.2+c.a)*5);x.stroke();
 x.fillStyle=cols[0];x.beginPath();x.ellipse(0,-28+bob,36,19,0,0,7);x.fill();
 x.fillStyle=cols[2];x.beginPath();x.ellipse(6,-22+bob,24,11,0,0,7);x.fill();
 x.strokeStyle=cols[1];x.lineWidth=4;
 for(const sx of[-20,-6,8]){x.beginPath();x.moveTo(sx,-44+bob);x.quadraticCurveTo(sx+3,-32+bob,sx,-22+bob);x.stroke()}
 x.fillStyle=cols[0];x.beginPath();x.arc(36,-42+bob,17,0,7);x.fill();
 for(const ex of[24,44]){x.beginPath();x.moveTo(ex-7,-54+bob);x.lineTo(ex,-72+bob);x.lineTo(ex+8,-54+bob);x.closePath();x.fill();
  x.fillStyle='#f2a7b8';x.beginPath();x.moveTo(ex-3,-56+bob);x.lineTo(ex,-66+bob);x.lineTo(ex+4,-56+bob);x.closePath();x.fill();x.fillStyle=cols[0]}
 x.fillStyle='#20301c';x.beginPath();x.arc(43,-44+bob,2.6,0,7);x.fill();
 x.fillStyle='#d96a7a';x.beginPath();x.arc(52,-38+bob,2.4,0,7);x.fill();
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.4;
 for(const wy of[-40,-35]){x.beginPath();x.moveTo(50,wy+bob);x.lineTo(66,wy-2+bob);x.stroke()}
 x.restore();
 if(dist(c.x,c.y,hero.x,hero.y)<340)label(c.x,c.y-40,(c.name1247||(c.name1247=['پشمک','برفی','زغالی','عسلی','نقره‌ای','دودی'][CATS.indexOf(c)%6])),'#ffd75e',16,true)};try{drawCat=_drawCat1891}catch(e){window.drawCat=_drawCat1891}

drawCity=function(cam){
 /* v1884 saved corner spawn (v1882 joystick corner, v1883 hard-centre+stretch): hero solid in outer margin band rescues to nearest gate landing inside, camera then centres on real world; gate openings themselves are foot-free and untouched */
 try{if(hero.x<120||hero.x>WORLD.w-120||hero.y<80||hero.y>WORLD.h-80||citySolid(hero.x,hero.y)) /* v1886 live v1885 hero cut at left edge + joystick dead: saved edge/solid spawn sat outside exact-video coverage under camera clamp and collision ate movement; any edge-band or solid city spawn rescues to nearest gate landing inside coverage */{hero.x=1800;hero.y=1350;hero.vx=0;hero.vy=0;try{moveTarget=null}catch(e){}cam={...cam,x:hero.x,y:hero.y} /* v1887 live v1886 hero one-third left: edge spawn rescued to central plaza, camera centres hero feet exactly */}}catch(e){}

 /* v1867 live v1866 dark sharp rectangle centre/top over blurred
    world whole session, Liora cut by its edge, label outside:
    v1866 clarity called rs() INSIDE drawCity; canvas realloc
    resets the context transform to identity and rs() kept the
    last frame stretched full-screen, then the city plate drew
    at raw world coords as a sharp rectangle over that kept
    frame. Scale changes belong to perfAdapt+rs BEFORE paint
    (main frame), never mid-draw. Transform reasserted here so
    no resize can ever leave this draw in identity space. */
 /* v1885 exact-frame camera clamp: Raphael frame covers plate x41..1797 day and derived night identical; clamp centre so viewport never leaves the exact video frame */
 try{const _cov1889=[80,0,3515,2684];
  /* v1891 hero42% after zoom return: coverage clamp shifted camera east/west at wide zoom. Zoom anchor is hero centre always: effective view shrinks (zoom floor rises smoothly) only as far as exact-frame coverage around hero allows, no clamp shift, no margin/stretch/mirror. */
  const _fit1891=()=>{const mw2=2*Math.min(hero.x-_cov1889[0],_cov1889[2]-hero.x),mh2=2*Math.min(hero.y-_cov1889[1],_cov1889[3]-hero.y);
   const eff=Math.min(cam.viewW,mw2,mh2*W/Math.max(1,H));
   if(eff>200&&eff<cam.viewW){cam.z*=cam.viewW/eff;cam.viewH*=eff/cam.viewW;cam.viewW=eff}cam.x=hero.x;cam.y=hero.y};
  _fit1891();
  if(!window.__cityInitialCentre1890){window.__cityInitialCentre1890=true;
   if(hero.x<_cov1889[0]+200||hero.x>_cov1889[2]-200||hero.y<_cov1889[1]+160||hero.y>_cov1889[3]-160){hero.x=1800;hero.y=1350;hero.vx=0;hero.vy=0;try{moveTarget=null}catch(e){}_fit1891()}}
  window.__ashView1890={x0:cam.x-cam.viewW/2,x1:cam.x+cam.viewW/2,y0:cam.y-cam.viewH/2,y1:cam.y+cam.viewH/2,z:cam.z};window.__heroScreen1890={x:.5,y:.5};window.__heroScreen1897={x:+(0.5+(hero.x-cam.x)*cam.z/Math.max(1,W)).toFixed(4),y:+(0.5+(hero.y-cam.y)*cam.z/Math.max(1,H)).toFixed(4),zoom:S.zoom,viewW:Math.round(cam.viewW)} /* v1897 actual hero screen fraction diag, fit anchor is hero centre */}catch(e){}
 try{x.setTransform(DPR,0,0,DPR,0,0);x.globalAlpha=1;
  x.globalCompositeOperation='source-over';x.shadowBlur=0;
  x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y)}catch(e){}
 const d=dn(),vx0=cam.x-cam.viewW/2,vy0=cam.y-cam.viewH/2;
 const vx1=cam.x+cam.viewW/2,vy1=cam.y+cam.viewH/2;window.__camMoving1896=!!(hero.moving||Math.abs((window.__zoomCur1896||S.zoom)-S.zoom)>.002);window.__zoomCur1896=S.zoom;window.__srcScreen1896={cropW:Math.round(1.6768*cam.viewW/(3600/1840)),backingW:Math.round(W*DPR),mag:+(W*DPR/(1.6768*cam.viewW/(3600/1840))).toFixed(3),viewW:Math.round(cam.viewW),zoom:S.zoom};
 /* v1881 no dark viewport fill: it was the black west/south strip under camera overscroll */
 const sx=Math.max(0,vx0),sy=Math.max(0,vy0);
 const ex=Math.min(WORLD.w,vx1),ey=Math.min(WORLD.h,vy1);
 /* v1871 Eron: living city read as only a photo. Root: exact plate
    was primary, Raphael day video was alpha .38 and FPS-gated, and
    Leonardo night video was never drawn. Approved videos are now
    the primary opaque city layer day and night, always playing.
    SIFT/OpenCV frame->plate alignment (day scale1.833 off39.7,12.7;
    night scale1.433 off227.2,172.2) keeps visible buildings on the
    exact collision/depth model. Static plate is fallback only
    before video canplay/failure and for plate edges outside the
    approved video crop. One viewport draw replaces plate+overlay. */
 const rec=videoFor(d);window.__ashDn1890=d;
 if(window.__cityVidKey1894!==rec.key){const _old1894=VIDS[window.__cityVidKey1894];window.__cityVidKey1894=rec.key;
  if(_old1894&&_old1894.v.readyState>=2&&rec.v.readyState>=1&&Math.abs(rec.v.currentTime-_old1894.v.currentTime)>.12)try{rec.v.currentTime=_old1894.v.currentTime}catch(e){}
  for(const _k1894 in VIDS)if(_k1894!==rec.key){VIDS[_k1894].v.pause();VIDS[_k1894].v.style.display='none'}}
 if(rec.v.src&&!rec.v.src.includes('/city-'+rec.key+'.mp4')){rec.ready=false;rec.v.src='assets/ash-hybrid-v1864/city-'+rec.key+'.mp4' /* v1920 fallback stored copy */;rec.v.load()} /* v1887 URL state authority: drawn record must match dn() */
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high'; /* v1889 smooth realistic high-quality zoom: high resample, direct video */
 /* v1872 live v1871 floating rectangle/seams/scale mismatch: approved
    video crop covered only part of plate (night x227-1603) over static
    plate. Videos pre-composited feathered onto full 1840x1376 plate
    (OpenCV warp+mask, VP9 1152x862 15fps), one seamless exact layer
    primary opaque; static plate fallback only pre-canplay/failure. */
 const _src1879=(rec.ready&&rec.v.readyState>=2&&rec.v.videoWidth)?rec.v:null; /* v1892 measured root: JS 1.3ms, raster was full-frame 1472x1152 cache copy 1.70MP/presented frame + full-screen medium resample 0.95MP backing/paint. Video element is now the compositor layer; canvas paints entities only. */
 if(_src1879){
  if(rec.v.paused)rec.v.play().catch(()=>{});
  const _af1885=rec.af;
  const _sx1885=_af1885[0]*(vx0/K)+_af1885[1],_sy1885=_af1885[0]*(vy0/K)+_af1885[2];
  const _cw1895=_af1885[0]*cam.viewW/K,_ch1895=_af1885[0]*cam.viewH/K;
  /* v1895 map sharp path for world: direct canvas drawImage from hi 2944 video, high resample, native backing; identical source/crop math to big map */
  let _bg1895=document.getElementById('cityBg1895');
  if(!_bg1895){_bg1895=document.createElement('canvas');_bg1895.id='cityBg1895';
   _bg1895.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;z-index:0;pointer-events:none;background:#141a26;display:block';
   const _cv1895=document.getElementById('cv');_cv1895.style.position='fixed';_cv1895.style.zIndex='1';
   _cv1895.parentNode.insertBefore(_bg1895,_cv1895)}
  const _sx1898=Math.round(_sx1885),_sy1898=Math.round(_sy1885),_cw1898=Math.max(2,Math.round(_cw1895)),_ch1898=Math.max(2,Math.round(_ch1895)); /* v1898 world soft root measured: source crop at zoom1 is 1920px for 1920 backing (1:1) but fractional crop origin resampled every pixel; integer-snapped crop is exact 1:1/downscale, no medium resample, no extra canvas copy. Source hard limit: 2944 video is AI-upscaled from 736 wide, zoom1.6 crop1200 upscales 1.6x and cannot gain detail */
  const _bw1895=Math.max(2,Math.ceil(Math.min(W*DPR,_cw1898)/64)*64),_bh1895=Math.max(2,Math.round(_bw1895*H/Math.max(1,W)));window.__bg1899={cropW:_cw1898,bw:_bw1895,cssW:W,dpr:DPR,mag:+(W/Math.max(1,_bw1895)).toFixed(3)}; /* v1899 blur audit: no low rendition (deleted), no intermediate upscale, smoothing high, crop integer-snapped; only real softening found was 64px backing quantize rounding DOWN up to 32px then CSS-upscaling it, now ceil. Remaining softness is source: 2944 AI-upscaled from 736, lapvar centre628 vs map-downscale1323, mist/waterfall smear baked in frames */ /* v1898 FPS+sharp: bg backing never exceeds source crop px (retina zoom1 3360x1678=5.64MP redraw ->1920x959=1.84MP, zoom1.6 1.84MP->0.72MP); compositor upscale of source-limited pixels adds no blur beyond source, entities/labels stay full DPR. 64px quantize avoids realloc churn while zooming */
  if(_bg1895.width!==_bw1895||_bg1895.height!==_bh1895){_bg1895.width=_bw1895;_bg1895.height=_bh1895;rec._bgKey1895=null}
  if(_bg1895.style.display==='none')_bg1895.style.display='block';
  const _bk1895=[rec.key,_sx1898,_sy1898,_cw1898,_ch1898,Math.floor(rec.v.currentTime*15),_bw1895,_bh1895].join('|'); /* v1897 bg 3px-quantized key left world stale/shifted vs entities while moving (smear + hero off-centre vs world); exact source key */
  if(rec._bgKey1895!==_bk1895){rec._bgKey1895=_bk1895;const _g1895=_bg1895.getContext('2d',{alpha:false});
   _g1895.imageSmoothingEnabled=true;_g1895.imageSmoothingQuality='high'; /* v1897 world blur vs sharp map: medium resample while moving softened world, map always downscale; world high always, bg redraws only on exact key/video frame change */
   _g1895.drawImage(rec.v,_sx1898,_sy1898,_cw1898,_ch1898,0,0,_bw1895,_bh1895); /* v1898 full-screen canvas filter deleted: contrast/saturate filter forced CPU raster on every moving redraw (FPS) and softened edges; exact snapped pixels instead */
   if(d==='night'){_g1895.fillStyle='rgba(2,4,16,.72)';_g1895.fillRect(0,0,_bw1895,_bh1895);window.__night1898={d,grade:.72,at:Date.now()}; /* v1899 live v1898 night still blue dusk: measured night centre lum90.5 RGB71/94/112, .62 blue grade left lum38.5 RGB29/39/58 (blue dominant); .72 near-neutral grade -> lum~29, warm pools below carry the light, day/clock untouched */ /* v1898 night still blue dusk live: .46 grade over lum85.8 night frame left grass/waterfall bright and diffuse glow invisible; .62 grade is genuinely dark, glow pools smaller/brighter below, day untouched, clock cycle unchanged */
    if(!window.__lampGlow1897){const _lc1897=document.createElement('canvas');_lc1897.width=_lc1897.height=256;const _lg1897=_lc1897.getContext('2d');const _gr1897=_lg1897.createRadialGradient(128,128,4,128,128,128);_gr1897.addColorStop(0,'rgba(255,190,90,.85)');_gr1897.addColorStop(.35,'rgba(255,160,60,.32)');_gr1897.addColorStop(1,'rgba(255,140,40,0)');_lg1897.fillStyle=_gr1897;_lg1897.fillRect(0,0,256,256);window.__lampGlow1897=_lc1897}
    _g1895.globalCompositeOperation='screen';_g1895.globalAlpha=.95; /* v1899 live v1898 only guardhouse pool seen, roads dark: pools sat on door leaves (building face) radius .06; now on road landings in front of every door + 4 gates + both bridge decks + fountain, radius .085, so roads carry warm pools */
    const _pool1899=(px,py,r)=>{const gx=(px*K-vx0)/cam.viewW*_bw1895,gy=(py*K-vy0)/cam.viewH*_bh1895,gr=_bw1895*r;if(gx>-gr&&gx<_bw1895+gr&&gy>-gr&&gy<_bh1895+gr)_g1895.drawImage(window.__lampGlow1897,gx-gr,gy-gr,gr*2,gr*2)};
    for(const _bid1897 in bmap)_pool1899(bmap[_bid1897].landing[0],bmap[_bid1897].landing[1],.085);
    for(const _g1899 of[[920,110],[110,530],[920,1240],[1705,545],[1470,560],[1345,832],[500,520]])_pool1899(_g1899[0],_g1899[1],.085);
    _g1895.globalAlpha=1;_g1895.globalCompositeOperation='source-over'}
   if(!window.__cityFirstFrame1895){window.__cityFirstFrame1895=performance.now();
    const _bc1895=document.getElementById('bootCover1569');if(_bc1895&&window.__entered1272)_bc1895.style.display='none'} /* v1895 no white/empty seconds: dark boot cover stays until first sharp city frame actually painted */ }
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
  x.setTransform(DPR,0,0,DPR,0,0);x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);
  window.__perf1892={cityCanvasPx:_bw1895*_bh1895,cityLayer:'map-sharp-canvas1895',canvasPx:cv.width*cv.height,videoPx:rec.v.videoWidth*rec.v.videoHeight,jsMs:window.__frameProfile1231&&window.__frameProfile1231.totalMs||0,gapMs:window.__frameProfile1231&&window.__frameProfile1231.gapMs||0};
 }else{ /* v1880 no photo fallback: explicit video loading/retry state only */
  x.setTransform(DPR,0,0,DPR,0,0);x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);
  const _bgL1895=document.getElementById('cityBg1895');if(_bgL1895)_bgL1895.style.display='block';document.body.style.background='#141a26'; /* v1895 white flash root: transparent canvas over white body before video ready; dark ground + boot cover until first frame */
  x.fillStyle='#141a26';x.fillRect(vx0,vy0,cam.viewW,cam.viewH);
  x.fillStyle='#ffe9a8';x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillText(rec.failed?'ویدیوی شهر در حال تلاش دوباره است…':'در حال آماده‌سازی ویدیوی شهر…',cam.x,cam.y);
  return;
 }
 const npcList=placeNpcs(),dyn=[];
 /* v1873 live v1872 NPC ghost/shadow detached + FPS40-64 worst7:
    depth layer was redrawn once per entity behind it, while the
    entity shadow/footprints/label painted before the layer and
    stayed visible detached after the body was occluded. Compute
    occlusion once, suppress shadow/marks/label for occluded
    entities, draw each needed layer exactly once. */
 const _behind1873=new Set(); /* v1880 no depth layer redraw: occluded entity simply is not drawn over the video building */
 for(const e of [hero,...npcList]){const qx=e.x/K,qy=e.y/K;
  for(const id in D.layers){const L=D.layers[id];
   if(qy>=L[3]-2|| /* v1897 hero vanishes at door fronts leaving label: occlusion extended 36 plate px south of building base, covering door landings; feet south of base line are in front and always drawn */ /* v1877 roof depth: body north of base+36 covered */qy<L[1]-20||qx<L[0]+6||qx>L[2]-6)continue; /* v1875 hero roof depth: base-Y sort, feet north of building base are behind it until the base line */
   _behind1873.add(e===hero?'hero':(e.b&&e.b.id))}}
 for(const e of [...CATS.filter(c=>c.scene==='city'),...remotePlayers.values()].filter(c=>!c.scene||c.scene==='city')){const qx=e.x/K,qy=e.y/K;
  for(const id in D.layers){const L=D.layers[id];
   if(qy<L[3]-2&&qy>=L[1]-20&&qx>=L[0]+6&&qx<=L[2]-6)_behind1873.add(e)}}
 window.__ashOccluded1873=_behind1873;window.__heroOccluded1898=_behind1873.has('hero')&&!(typeof entranceAnim!=='undefined'&&entranceAnim); /* v1898 label/ring never detached on roof: occluded hero gets no plate, entrance fade still draws body */
 for(const n of npcList)dyn.push({depth:n.y,kind:2,n});
 for(const c of CATS)if(c.scene==='city'&&c.x>vx0-120&&c.x<vx1+120&&c.y>vy0-180&&c.y<vy1+120)dyn.push({depth:c.y,kind:3,c});
 for(const rp of remotePlayers.values())if(rp.scene==='city'&&rp.x>vx0-120&&rp.x<vx1+120&&rp.y>vy0-220&&rp.y<vy1+120)dyn.push({depth:rp.y,kind:4,rp});
 dyn.push({depth:hero.y,kind:5});
 try{const _cp1890=compPos||{x:hero.x-hero.dir*64,y:hero.y+16};for(const id in D.layers){const L=D.layers[id],qx=_cp1890.x/K,qy=_cp1890.y/K;if(qy<L[3]-2&&qy>=L[1]-20&&qx>=L[0]+6&&qx<=L[2]-6)_behind1873.add('companion')}}catch(e){} if(!_behind1873.has('companion'))dyn.push({depth:compPos?compPos.y:hero.y+16,kind:6}); /* v1891 purple mass/flat figure over skills: companion occluded by same building depth as hero/NPC, never flat over roof/HUD area */
 dyn.sort((a,b)=>a.depth-b.depth);
 for(const r of dyn){
  if(r.kind===2){if(!_behind1873.has(r.n.b&&r.n.b.id))drawNpc(r.n)}else if(r.kind===3){if(!_behind1873.has(r.c))drawCat(r.c)}
  else if(r.kind===4){if(!_behind1873.has(r.rp))drawRemotePlayer(r.rp)}
  else if(r.kind===5){if(!window.__heroOccluded1898){if(!citySolid(hero.x,hero.y))drawHeroRing();drawHero(1)};window.__heroPainted1332=performance.now() /* v1866 live v1865 sharp transparent rectangle around hero + silhouettes: hybrid hero was unpainted-stamped, main repainted a second hero patch over it; stamp the one painted hero */}
  else drawCompanion()}
 /* v1880 depth layer redraw deleted: base video already contains the building; no seam, no mask canvas, no still image. */
 try{const _nara1889=npcList.find(n=>n.b&&n.b.id==='clinic');window.__naraPresent1890=!!_nara1889;if(_nara1889)window.__naraPos1890=[_nara1889.x,_nara1889.y]; /* v1891 Nara spawned on clinic route, pos known even off initial view */if(_nara1889&&window.__naraBody1889&&!window.__naraLabel1887&&!_behind1873.has('clinic')){const _sx1889=W/2+(_nara1889.x-cam.x)*cam.z,_sy1889=H/2+(_nara1889.y-114-cam.y)*cam.z; /* v1898 Nara label detached root: fallback clamped plate to screen edges while body elsewhere, and motion label() queue return undefined made fallback draw every frame; exact anchor only, hidden off-view/occluded, no label without body */if(_nara1889.x>vx0-40&&_nara1889.x<vx1+40&&_nara1889.y>vy0-40&&_nara1889.y<vy1+40){x.setTransform(DPR,0,0,DPR,0,0);x.font='900 15px Vazirmatn,Tahoma';const _t1889='💚 نارا !',_w1889=x.measureText(_t1889).width+22;x.fillStyle='rgba(18,12,36,.96)';x.strokeStyle='#ffd75e';x.lineWidth=2;x.beginPath();if(x.roundRect)x.roundRect(_sx1889-_w1889/2,_sy1889-16,_w1889,30,10);else x.rect(_sx1889-_w1889/2,_sy1889-16,_w1889,30);x.fill();x.stroke();x.fillStyle='#fff3c4';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillText(_t1889,_sx1889,_sy1889);x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);window.__naraLabel1887=true}}}catch(e){} /* v1889 Nara label screen-space fallback, never absent over visible body */
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)-150,near.b.icon+' '+near.b.name,near.b.acc,20,false); /* v1899 building sign overlapped hero label at door: hero plate anchor landing-118 ~= door-53, sign at door-64 sat on it; sign now on facade at door-150, clear of hero plate */
};
const _prevMini=drawMini;
let _miniAt1889=0;
const _map1889={z:1,tz:1,cx:918,cy:686,tcx:918,tcy:686,last:0,interact:0,pointers:new Map(),pinch:0,dragged:false};const _mapRect1889={x:41,y:0,w:1755,h:1372};
window.__ashMap1889=_map1889;
function _mapClamp1889(){const vw=_mapRect1889.w/_map1889.tz,vh=_mapRect1889.h/_map1889.tz;_map1889.tcx=vw>=_mapRect1889.w?918:Math.max(_mapRect1889.x+vw/2,Math.min(_mapRect1889.x+_mapRect1889.w-vw/2,_map1889.tcx));_map1889.tcy=vh>=_mapRect1889.h?686:Math.max(_mapRect1889.y+vh/2,Math.min(_mapRect1889.y+_mapRect1889.h-vh/2,_map1889.tcy))}
(function(){const el=document.getElementById('mini');if(!el||el._map1889||!el.addEventListener)return;el._map1889=1;
 const big=()=>el.classList.contains('miniBig1583');
 el.addEventListener('wheel',e=>{if(!big())return;e.preventDefault();e.stopPropagation();const r=el.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;const before=[_map1889.tcx+(fx-.5)*_mapRect1889.w/_map1889.tz,_map1889.tcy+(fy-.5)*_mapRect1889.h/_map1889.tz];_map1889.tz=Math.max(1,Math.min(4.5,_map1889.tz*Math.exp(-e.deltaY*.0014)));_map1889.tcx=before[0]-(fx-.5)*_mapRect1889.w/_map1889.tz;_map1889.tcy=before[1]-(fy-.5)*_mapRect1889.h/_map1889.tz;_mapClamp1889();_map1889.interact=performance.now();drawMini()},{passive:false});
 el.addEventListener('pointerdown',e=>{if(!big())return;el.setPointerCapture&&el.setPointerCapture(e.pointerId);_map1889.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});_map1889.dragged=false;if(_map1889.pointers.size===2){const p=[..._map1889.pointers.values()];_map1889.pinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}});
 el.addEventListener('pointermove',e=>{if(!big()||!_map1889.pointers.has(e.pointerId))return;const prev=_map1889.pointers.get(e.pointerId),r=el.getBoundingClientRect();_map1889.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(_map1889.pointers.size===2){const p=[..._map1889.pointers.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(_map1889.pinch>0)_map1889.tz=Math.max(1,Math.min(4.5,_map1889.tz*d/_map1889.pinch));_map1889.pinch=d;_map1889.dragged=true}
  else{const dx=e.clientX-prev.x,dy=e.clientY-prev.y;if(Math.abs(dx)+Math.abs(dy)>2)_map1889.dragged=true;_map1889.tcx-=dx/r.width*_mapRect1889.w/_map1889.tz;_map1889.tcy-=dy/r.height*_mapRect1889.h/_map1889.tz}
  _mapClamp1889();_map1889.interact=performance.now();drawMini()});
 const up=e=>{_map1889.pointers.delete(e.pointerId);_map1889.pinch=0};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('dblclick',e=>{if(!big())return;e.preventDefault();e.stopPropagation();_map1889.tz=_map1889.tz<2?2.4:1;if(_map1889.tz===1){_map1889.tcx=919;_map1889.tcy=688}_mapClamp1889();_map1889.interact=performance.now();drawMini()});
 el.addEventListener('click',e=>{if(big()&&(_map1889.dragged||performance.now()-_map1889.interact<250)){e.preventDefault();e.stopImmediatePropagation();_map1889.dragged=false}},true);
})(); /* v1889 large living map smooth wheel/pinch/drag/double-click zoom, click-close only on clean click */
drawMini=function(){const now=performance.now();const bigEl=document.getElementById('mini'),big=bigEl&&bigEl.classList.contains('miniBig1583');
 const animating=Math.abs(_map1889.tz-_map1889.z)>.001||Math.abs(_map1889.tcx-_map1889.cx)>.5||Math.abs(_map1889.tcy-_map1889.cy)>.5;
 if(now-_miniAt1889<(big?(animating||now-_map1889.interact<400?33:250):1000))return; /* v1889 FPS: small map 1fps, large living map 4fps idle / 30fps only while smooth zoom-pan */
 _miniAt1889=now;
 if(scene!=='city')return _prevMini();
 if(window.__paintMini1247)window.__paintMini1247();
 const el=$('miniCv');
 const cssW=big?Math.min(innerWidth*.96,1280):300,cssH=big?Math.min(innerHeight*.92,cssW*_mapRect1889.h/_mapRect1889.w):232;
 const scale=big?Math.min(1.25,devicePixelRatio||1):1; /* v1894 map canvas native-ish, no DPR2 resample of 2944 video */
 const tw=Math.round(cssW*scale),th=Math.round(cssH*scale);
 if(el.width!==tw||el.height!==th){el.width=tw;el.height=th}
 const m=el.getContext('2d'),d=dn(),rec=videoFor(d,true); /* v1895 minimap/world/map one hi source */
 const dt=Math.min(.05,Math.max(0,(now-(_map1889.last||now))/1000));_map1889.last=now;
 const a=1-Math.exp(-dt*10);_map1889.z+=(_map1889.tz-_map1889.z)*a;_map1889.cx+=(_map1889.tcx-_map1889.cx)*a;_map1889.cy+=(_map1889.tcy-_map1889.cy)*a;
 if(Math.abs(_map1889.tz-_map1889.z)<.001)_map1889.z=_map1889.tz;
 const viewW=big?_mapRect1889.w/_map1889.z:_mapRect1889.w,viewH=big?_mapRect1889.h/_map1889.z:_mapRect1889.h;
 const cx=big?_map1889.cx:919,cy=big?_map1889.cy:688;
 const x0=cx-viewW/2,y0=cy-viewH/2;
 const head=big?54*scale:30,mapH=th-head;
 m.fillStyle='#101826';m.fillRect(0,0,tw,th);m.imageSmoothingEnabled=true;m.imageSmoothingQuality=big?'medium':'low'; /* v1894 minimap low resample, big map medium */
 if(rec.ready&&rec.v.readyState>=2&&rec.v.videoWidth){
  /* exact centre frame; source crop follows smooth map pan/zoom */
  if(!big&&window.createImageBitmap){ /* v1899 FPS worst13-14 every 5s sample: small minimap downscaled the full 2944x2304 (6.8MP) video to 300px on the main thread every 1s; thumbnail bitmap is created async off-thread at 736px and blitted, same living frame/grade, big map direct unchanged */
   if(!rec._miniBusy1899){rec._miniBusy1899=true; /* refresh async each 1s minimap tick, previous bitmap blits meanwhile, never frozen */
    createImageBitmap(rec.v,{resizeWidth:736,resizeHeight:576}).then(b=>{if(rec._miniBmp1899&&rec._miniBmp1899.close)rec._miniBmp1899.close();rec._miniBmp1899=b;rec._miniBusy1899=false}).catch(()=>{rec._miniBusy1899=false})}
   if(rec._miniBmp1899)m.drawImage(rec._miniBmp1899,(x0*rec.af[0]+rec.af[1])*.25,(y0*rec.af[0]+rec.af[2])*.25,viewW*rec.af[0]*.25,viewH*rec.af[0]*.25,0,head,tw,mapH);
   else m.drawImage(rec.v,x0*rec.af[0]+rec.af[1],y0*rec.af[0]+rec.af[2],viewW*rec.af[0],viewH*rec.af[0],0,head,tw,mapH);
   if(d==='night'){m.fillStyle='rgba(2,4,16,.72)';m.fillRect(0,head,tw,mapH)}
  }else{
  m.drawImage(rec.v,x0*rec.af[0]+rec.af[1],y0*rec.af[0]+rec.af[2],viewW*rec.af[0],viewH*rec.af[0],0,head,tw,mapH);if(d==='night'){m.fillStyle='rgba(2,4,16,.72)';m.fillRect(0,head,tw,mapH)}} /* v1897 minimap night same real dark grade as world */ /* v1889 exact frame zero margin */
 }else{m.fillStyle='#ffe9a8';m.font='900 '+(big?30*scale:13)+'px Vazirmatn,Tahoma';m.textAlign='center';m.fillText(rec.failed?'تلاش دوبارهٔ ویدیو…':'آماده‌سازی ویدیو…',tw/2,th/2)}
 const MX=px=>(px-x0)/viewW*tw,MY=py=>head+(py-y0)/viewH*mapH;
 m.fillStyle='#ffd75e';
 for(const id in bmap){const b=bmap[id];m.beginPath();m.arc(MX(b.door[0]),MY(b.door[1]),big?6*scale:3,0,7);m.fill()}
 for(const gid in gatePos){const g=gatePos[gid];m.beginPath();m.arc(MX(g[0]),MY(g[1]),big?7*scale:4,0,7);m.fill()}
 if(big){
  const placed=[],fs=17*scale;m.font='900 '+fs+'px Vazirmatn,Tahoma';m.textAlign='center';m.direction='rtl';m.textBaseline='middle';
  const labels=Object.keys(bmap).map(id=>({id,b:bmap[id],x:MX(bmap[id].door[0]),y:MY(bmap[id].door[1])})).filter(L=>L.x>-40*scale&&L.x<tw+40*scale&&L.y>head-40*scale&&L.y<th+40*scale).sort((a,b)=>a.y-b.y); /* v1891 map labels cut high zoom: off-view anchors never clamped into edge pile */
  for(const L of labels){const w=m.measureText(L.b.name).width+18*scale,h=30*scale;let done=null;
   for(const off of [[0,-30],[0,30],[-70,-18],[70,-18],[-70,24],[70,24],[0,-58],[0,58],[-110,0],[110,0]]){
    const lx=Math.max(w/2+8*scale,Math.min(tw-w/2-8*scale,L.x+off[0]*scale)),ly=Math.max(head+h/2+8*scale,Math.min(th-h/2-8*scale,L.y+off[1]*scale));
    const r={x:lx-w/2,y:ly-h/2,w,h};
    if(!placed.some(q=>r.x<q.x+q.w&&r.x+r.w>q.x&&r.y<q.y+q.h&&r.y+r.h>q.y)){done={lx,ly,r};break}}
   if(!done)continue; /* v1889 map labels collision-free, clamped inside, never overlap/cut */
   placed.push(done.r);m.fillStyle='rgba(13,10,24,.78)';m.beginPath();if(m.roundRect)m.roundRect(done.r.x,done.r.y,w,h,9*scale);else m.rect(done.r.x,done.r.y,w,h);m.fill();
   m.strokeStyle='rgba(255,215,94,.75)';m.lineWidth=scale;m.stroke();m.fillStyle='#ffe9a8';m.fillText(L.b.id==='clinic'?'درمانگاه نارا':L.b.name,done.lx,done.ly) /* v1891 Nara named on map */}
 }
 m.fillStyle='rgba(20,28,38,.96)';m.fillRect(0,0,tw,head);
 m.fillStyle='#ffe9a8';m.font='900 '+(big?24*scale:14)+'px Vazirmatn,Tahoma';m.textAlign='center';m.textBaseline='middle';
 m.fillText(big?'شهر خاکستر — چرخ/انگشت: زوم نرم • کشیدن: جابه‌جایی • کلیک: بستن':'شهر خاکستر ↑',tw/2,head/2);
 /* v1891 Nara absent map: explicit green marker + name at clinic route */m.fillStyle='#37d67a';m.beginPath();m.arc(MX(2925/K),MY(920/K),big?9*scale:6,0,7);m.fill();m.strokeStyle='#fff';m.lineWidth=2*scale;m.stroke();m.fillStyle='#eafff1';m.font='900 '+(big?16*scale:11)+'px Vazirmatn,Tahoma';m.textAlign='center';m.fillText('💚 نارا',MX(2876/K),MY(1029/K)-(big?18*scale:12));m.fillStyle='#ff5a5a';m.beginPath();m.arc(MX(hero.x/K),MY(hero.y/K),big?11*scale:7,0,7);m.fill();m.strokeStyle='#fff';m.lineWidth=2.5*scale;m.stroke();
 if(big&&animating)requestAnimationFrame(drawMini);
};
/* v1889 actual living large map: map button opens exact-video overlay, smooth wheel/pinch/drag/double-click/buttons, labels clamped; node diagram only outside city */
const _prevShowMap1889=(typeof showMap==='function')?showMap:null;
let _bigMap1889=null;
function _closeBigMap1889(){if(_bigMap1889){_bigMap1889.remove();_bigMap1889=null}}
window.__closeBigMap1889=_closeBigMap1889;
window.showMap=function(){if(scene!=='city'){if(_prevShowMap1889)return _prevShowMap1889();return}
 _closeBigMap1889();try{closePanel()}catch(e){}
 const ov=document.createElement('div');ov.id='bigMap1889';ov.style.cssText='position:fixed;inset:0;z-index:400;background:rgba(5,8,16,.88);display:flex;align-items:center;justify-content:center;touch-action:none';
 ov.innerHTML='<div style="position:relative;width:min(97vw,1280px);height:min(94dvh,calc(min(97vw,1280px)*.784));background:#101826;border:2px solid #ffd75e;border-radius:18px;overflow:hidden"><canvas id="bigMapCv1889" style="width:100%;height:100%;display:block;touch-action:none"></canvas><button id="bigMapClose1889" aria-label="بستن نقشه" style="position:absolute;top:8px;left:8px;z-index:2;border:0;border-radius:999px;padding:8px 14px;font:900 16px Vazirmatn,Tahoma;background:#ffd75e;color:#241a05">✕ بستن</button><div style="position:absolute;top:8px;right:8px;z-index:2;display:flex;gap:6px"><button id="bigMapOut1889" aria-label="کوچک کردن نقشه" style="border:0;border-radius:999px;width:42px;height:42px;font:900 24px Vazirmatn,Tahoma;background:#ffd75e;color:#241a05">−</button><button id="bigMapIn1889" aria-label="بزرگ کردن نقشه" style="border:0;border-radius:999px;width:42px;height:42px;font:900 24px Vazirmatn,Tahoma;background:#ffd75e;color:#241a05">+</button></div></div>';
 document.body.appendChild(ov);_bigMap1889=ov;
 _map1889.tz=1;_map1889.z=1;_map1889.tcx=919;_map1889.tcy=688;_map1889.cx=919;_map1889.cy=688;_mapClamp1889();
 const cv2=ov.querySelector('#bigMapCv1889'),pts=new Map();let pinch=0;
 const zoomAt=(fx,fy,f)=>{const before=[_map1889.tcx+(fx-.5)*_mapRect1889.w/_map1889.tz,_map1889.tcy+(fy-.5)*_mapRect1889.h/_map1889.tz];_map1889.tz=Math.max(1,Math.min(4.5,_map1889.tz*f));_map1889.tcx=before[0]-(fx-.5)*_mapRect1889.w/_map1889.tz;_map1889.tcy=before[1]-(fy-.5)*_mapRect1889.h/_map1889.tz;_mapClamp1889();_map1889.interact=performance.now()};
 ov.querySelector('#bigMapClose1889').onclick=e=>{e.stopPropagation();_closeBigMap1889()};
 ov.querySelector('#bigMapIn1889').onclick=e=>{e.stopPropagation();zoomAt(.5,.5,1.25)};
 ov.querySelector('#bigMapOut1889').onclick=e=>{e.stopPropagation();zoomAt(.5,.5,.8)};
 ov.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();const r=cv2.getBoundingClientRect();zoomAt((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,Math.exp(-e.deltaY*.0014))},{passive:false});
 cv2.addEventListener('pointerdown',e=>{try{cv2.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){const p=[...pts.values()];pinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}});
 cv2.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const prev=pts.get(e.pointerId),r=cv2.getBoundingClientRect();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){const p=[...pts.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(pinch>0)zoomAt(.5,.5,d/pinch);pinch=d}
  else{_map1889.tcx-=(e.clientX-prev.x)/r.width*_mapRect1889.w/_map1889.tz;_map1889.tcy-=(e.clientY-prev.y)/r.height*_mapRect1889.h/_map1889.tz;_mapClamp1889();_map1889.interact=performance.now()}});
 const up=e=>{pts.delete(e.pointerId);pinch=0};cv2.addEventListener('pointerup',up);cv2.addEventListener('pointercancel',up);
 cv2.addEventListener('dblclick',e=>{e.preventDefault();const r=cv2.getBoundingClientRect();zoomAt((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,_map1889.tz<2?2.2:.45)});
 const draw=()=>{if(!_bigMap1889)return;const r=cv2.getBoundingClientRect(),scale=Math.min(1.25,devicePixelRatio||1),tw=Math.max(2,Math.round(r.width*scale)),th=Math.max(2,Math.round(r.height*scale));
  if(cv2.width!==tw||cv2.height!==th){cv2.width=tw;cv2.height=th}
  const m=cv2.getContext('2d'),now=performance.now(),dt=Math.min(.05,Math.max(0,(now-(_map1889.last||now))/1000));_map1889.last=now;
  const a=1-Math.exp(-dt*10);_map1889.z+=(_map1889.tz-_map1889.z)*a;_map1889.cx+=(_map1889.tcx-_map1889.cx)*a;_map1889.cy+=(_map1889.tcy-_map1889.cy)*a;
  const viewW=_mapRect1889.w/_map1889.z,viewH=_mapRect1889.h/_map1889.z,x0=_map1889.cx-viewW/2,y0=_map1889.cy-viewH/2,head=54*scale,mapH=th-head;
  m.fillStyle='#101826';m.fillRect(0,0,tw,th);m.imageSmoothingEnabled=true;m.imageSmoothingQuality='medium';
  const rec=videoFor(dn(),true),src=(rec.ready&&rec.v.readyState>=2&&rec.v.videoWidth&&!rec.v.seeking)?rec.v:null; /* v1892 map direct video, no frame copy */
  if(src){m.drawImage(src,x0*rec.af[0]+rec.af[1],y0*rec.af[0]+rec.af[2],viewW*rec.af[0],viewH*rec.af[0],0,head,tw,mapH);if(dn()==='night'){m.fillStyle='rgba(2,4,16,.72)';m.fillRect(0,head,tw,mapH)}} /* v1897 big map night same real dark grade as world */
  else{m.fillStyle='#ffe9a8';m.font='900 '+(28*scale)+'px Vazirmatn,Tahoma';m.textAlign='center';m.fillText('آماده‌سازی ویدیوی نقشه…',tw/2,th/2)}
  const MX=px=>(px-x0)/viewW*tw,MY=py=>head+(py-y0)/viewH*mapH;
  m.fillStyle='#ffd75e';for(const id in bmap){m.beginPath();m.arc(MX(bmap[id].door[0]),MY(bmap[id].door[1]),6*scale,0,7);m.fill()}
  for(const gid in gatePos){m.beginPath();m.arc(MX(gatePos[gid][0]),MY(gatePos[gid][1]),7*scale,0,7);m.fill()}
  const placed=[],fs=17*scale;m.font='900 '+fs+'px Vazirmatn,Tahoma';m.textAlign='center';m.direction='rtl';m.textBaseline='middle';
  for(const L of Object.keys(bmap).map(id=>({b:bmap[id],x:MX(bmap[id].door[0]),y:MY(bmap[id].door[1])})).filter(L=>L.x>-40*scale&&L.x<tw+40*scale&&L.y>head-40*scale&&L.y<th+40*scale).sort((a,b)=>a.y-b.y)){ /* v1891 map label clamp: only near-view labels, padded inside */
   const w=m.measureText(L.b.name).width+18*scale,h=30*scale;let done=null;
   for(const off of [[0,-30],[0,30],[-70,-18],[70,-18],[-70,24],[70,24],[0,-58],[0,58],[-110,0],[110,0]]){
    const lx=Math.max(w/2+8*scale,Math.min(tw-w/2-8*scale,L.x+off[0]*scale)),ly=Math.max(head+h/2+8*scale,Math.min(th-h/2-8*scale,L.y+off[1]*scale)),rr={x:lx-w/2,y:ly-h/2,w,h};
    if(!placed.some(q=>rr.x<q.x+q.w&&rr.x+rr.w>q.x&&rr.y<q.y+q.h&&rr.y+rr.h>q.y)){done={lx,ly,rr};break}}
   if(!done)continue;placed.push(done.rr);m.fillStyle='rgba(13,10,24,.82)';m.beginPath();if(m.roundRect)m.roundRect(done.rr.x,done.rr.y,w,h,9*scale);else m.rect(done.rr.x,done.rr.y,w,h);m.fill();m.strokeStyle='rgba(255,215,94,.8)';m.lineWidth=scale;m.stroke();m.fillStyle='#ffe9a8';m.fillText(L.b.id==='clinic'?'درمانگاه نارا':L.b.name,done.lx,done.ly) /* v1891 Nara named on map */}
  m.fillStyle='rgba(20,28,38,.96)';m.fillRect(0,0,tw,head);m.fillStyle='#ffe9a8';m.font='900 '+(23*scale)+'px Vazirmatn,Tahoma';m.textAlign='center';m.textBaseline='middle';
  m.fillText('شهر خاکستر — چرخ/انگشت: زوم نرم • کشیدن: جابه‌جایی',tw/2,head/2);
  m.fillStyle='#37d67a';m.beginPath();m.arc(MX(2925/K),MY(920/K),9*scale,0,7);m.fill();m.strokeStyle='#fff';m.lineWidth=2*scale;m.stroke();m.fillStyle='#eafff1';m.font='900 '+(16*scale)+'px Vazirmatn,Tahoma';m.textAlign='center';m.fillText('💚 نارا',MX(2876/K),MY(1029/K)-18*scale); /* v1891 Nara map marker overlay */m.fillStyle='#ff5a5a';m.beginPath();m.arc(MX(hero.x/K),MY(hero.y/K),11*scale,0,7);m.fill();m.strokeStyle='#fff';m.lineWidth=2.5*scale;m.stroke();
  setTimeout(()=>requestAnimationFrame(draw),33)}; /* v1891 map overlay capped 30fps, game FPS not starved */
 requestAnimationFrame(draw)};

window.__warmCityCache1826=function(){videoFor(dn())};
try{const _warm1898=()=>{try{if(scene==='city'&&window.__path1508)window.__path1508(hero.x+240,hero.y)}catch(e){}}; /* v1898 first east click delayed root: city A* distance grid (220x164 cells) built lazily inside first click-move frame; warm it idle after entry so first click moves at once */
 if(window.requestIdleCallback)requestIdleCallback(_warm1898,{timeout:4000});else setTimeout(_warm1898,2500)}catch(e){} /* v1880 warm video, never photo */
window.__ashHybrid1864={world:[WORLD.w,WORLD.h],gates:gatePos,
 buildings:Object.keys(bmap),solid:citySolid,dn,videoOnly:true,photoFallback:false,depthRedraw:false};
})();
