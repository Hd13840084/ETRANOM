/* ETRANOM V4183 RPG world logic: movement-first, no travel buttons. Original ash-purple. */
export const ZONES=[['جنگل سوخته',1,2],['بیشه خارزار',3,4],['تپه‌های خاکستر',5,6],['رود ورداش',7,8],['دشت جنوبی',9,9],['ویرانه‌های ریشه‌پوش',10,10]];
export function zoneByX(x){const i=Math.max(0,Math.min(5,Math.floor((x-0.08)/0.15)));return{index:i+1,name:ZONES[i][0],min:ZONES[i][1],max:ZONES[i][2]};}
export function objective(p,prog){if(!p||!p.inside)return prog&&prog.wins>=3?'به دروازه شمالی برو و وارد جنگل سوخته شو':'با تورن در تالار انجمن صحبت کن';if(p.inside==='region')return 'به شرق برو: محدوده‌های بعدی، مینی‌باس و باس منطقه';return 'جنوب برو تا از ساختمان خارج شوی';}
export function chestReward(day,idx){return{gold:60+idx*45+(day%7)*10,xp:25+idx*20,materials:2+idx};}
export function audit(){const z1=zoneByX(.1),z6=zoneByX(.95);const ok=z1.index===1&&z6.index===6&&z6.max===10&&chestReward(3,2).gold>0&&objective({inside:null},{wins:0}).length>5;return{ok,z1:z1.name,z6:z6.name};}
