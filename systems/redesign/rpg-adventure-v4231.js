/* ETRANOM V4231-V4260 movement adventure logic: walk-in dungeon/tower/ruins/hidden,
   walk-over city stalls and settlement work. No travel buttons. Original ash-purple. */
export const LANDMARKS=[
 ['dungeon',.16,.42,'سیاه‌چال بیشه خارزار'],
 ['tower',.50,.40,'برج باستانی'],
 ['ruins',.88,.50,'ویرانه‌های ریشه‌پوش'],
 ['hidden',.08,.86,'مکان مخفی منطقه ۱']];
export function nearestLandmark(p){
 let best=null,bd=1e9;
 for(const l of LANDMARKS){const d=Math.hypot(p.x-l[1],p.y-l[2]);if(d<bd){bd=d;best=l[0];}}
 return{landmark:best,distance:bd};
}
export function dungeonWave(prog){
 const wave=((prog.dungeonWaveWalk||0)%6)+1;
 const need=15+wave*12;
 if((prog.power||0)<need)return{ok:false,wave,need};
 prog.dungeonWaveWalk=wave;
 const gold=40+wave*25,xp=25+wave*15;
 prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;prog.materials=(prog.materials||0)+(wave===6?3:1);
 if(wave===6){prog.bossKills=(prog.bossKills||0)+1;prog.towerKeys=(prog.towerKeys||0)+1;}
 return{ok:true,wave,gold,xp,key:wave===6};
}
export function towerFloor(prog){
 prog.towerFloor=prog.towerFloor||0;prog.towerKeys=prog.towerKeys||0;
 if(prog.towerFloor>=20)return{ok:false,done:true,floor:20};
 if(prog.towerFloor%4===0&&prog.towerKeys<1)return{ok:false,needKey:true,floor:prog.towerFloor};
 const need=20+prog.towerFloor*15;
 if((prog.power||0)<need)return{ok:false,need,floor:prog.towerFloor};
 if(prog.towerFloor%4===0)prog.towerKeys--;
 prog.towerFloor++;
 const boss=prog.towerFloor%4===0,gold=30+prog.towerFloor*10+(boss?150:0),xp=20+prog.towerFloor*8;
 prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
 if(boss)prog.power=(prog.power||0)+2;
 return{ok:true,floor:prog.towerFloor,boss,gold,xp};
}
export function ruinsStage(prog){
 prog.ruinsStage=prog.ruinsStage||0;
 if(prog.ruinsStage>=5)return{ok:false,done:true,stage:5};
 prog.ruinsStage++;
 prog.materials=(prog.materials||0)+2;
 const extra=prog.ruinsStage===5;
 if(extra){prog.gold=(prog.gold||0)+250;prog.xp=(prog.xp||0)+120;}
 return{ok:true,stage:prog.ruinsStage,treasure:extra};
}
export function audit(){
 const p={power:200,gold:0,xp:0,materials:0,towerKeys:1};
 let d;for(let i=0;i<6;i++)d=dungeonWave(p);
 const t=towerFloor(p);let r;for(let i=0;i<5;i++)r=ruinsStage(p);
 const ok=nearestLandmark({x:.16,y:.42}).landmark==='dungeon'&&d.ok&&d.key&&t.ok&&t.floor===1&&r.treasure&&p.materials===18;
 return{ok,landmarks:LANDMARKS.length,wave:d.wave,floor:t.floor,stage:r.stage,materials:p.materials};
}
