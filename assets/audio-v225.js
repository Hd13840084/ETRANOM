/* v225 صدای زنده خاکستر: generated WebAudio ambience per place,
   battle and UI effects, volume control. No heavy audio files. */
const AUDIO_SCENES={
city:{name:'شهر خاکستر',base:196,notes:[0,4,7,11],wave:'triangle',tempo:2400},
outside:{name:'بیرون شهر',base:220,notes:[0,2,7,9],wave:'sine',tempo:2800},
in:{name:'داخل ساختمان',base:174,notes:[0,3,7,10],wave:'triangle',tempo:3200},
region:{name:'منطقه خطر',base:146,notes:[0,1,6,8],wave:'sawtooth',tempo:1700},
battle:{name:'نبرد',base:164,notes:[0,3,6,10],wave:'square',tempo:900},
grainfield:{name:'گرین‌فیلد',base:233,notes:[0,4,7,9],wave:'triangle',tempo:2600},
rootwood:{name:'روت‌وود',base:185,notes:[0,3,7,10],wave:'sine',tempo:3000},
ironhollow:{name:'آیرون‌هالو',base:155,notes:[0,5,7,12],wave:'triangle',tempo:2200},
boss:{name:'اتاق باس',base:110,notes:[0,1,6,11],wave:'sawtooth',tempo:1200}};
/* v327 every danger region sings in its own identity, not one generic
   region loop: burnt forest ember crackle tempo, echo swamp slow
   resonance, cold-iron mountain sparse peaks, salt-storm coast rolling
   waves, glass desert bright mirror notes, luminous mushroom soft
   glow, ruined clock city ticking steps, earth-heart volcano deep
   pulse, eternal-ice hall frozen high notes, sky rift ash crown. */
const AUDIO_REGION_SCENES=[
{base:146,notes:[0,1,6,8],wave:'sawtooth',tempo:1700},
{base:130,notes:[0,3,8,10],wave:'sine',tempo:2900},
{base:174,notes:[0,7,12,15],wave:'triangle',tempo:2500},
{base:196,notes:[0,4,9,12],wave:'sine',tempo:2100},
{base:261,notes:[0,6,12,18],wave:'triangle',tempo:1900},
{base:220,notes:[0,5,9,14],wave:'sine',tempo:2700},
{base:155,notes:[0,2,2,11],wave:'square',tempo:1500},
{base:98,notes:[0,1,7,8],wave:'sawtooth',tempo:1600},
{base:293,notes:[0,7,14,19],wave:'sine',tempo:2800},
{base:123,notes:[0,6,11,17],wave:'triangle',tempo:2000}];
AUDIO_REGION_SCENES.forEach((sc,i)=>{AUDIO_SCENES['r'+(i+1)]=
{name:REGIONS[i].name,...sc}});
window.__regionAudio327={regions:AUDIO_REGION_SCENES.map((sc,i)=>
({region:i+1,name:REGIONS[i].name,base:sc.base,wave:sc.wave,tempo:sc.tempo})),
settlements:['grainfield','rootwood','ironhollow'],bossRoom:true};
function audioState(){ /* v379 audio caps: edited save cannot set volume 999 or non-boolean toggles */
if(!S.audio||typeof S.audio!=='object'||Array.isArray(S.audio))S.audio={};
S.audio={music:S.audio.music!==false,sfx:S.audio.sfx!==false,
volume:isFinite(S.audio.volume)?clamp(S.audio.volume,S.audio.music!==false?.35:0,1):.6};return S.audio} /* v653 music-on never silent-zero */
let audioCtx=null,audioGain=null,audioTimer=null,audioStep=0,audioSceneKey='';
const AUDIO_MASTER=.85; /* v557 audible master */
function audioEnsure(){const a=audioState();
try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
if(!audioGain){audioGain=audioCtx.createGain();
audioGain.gain.value=AUDIO_MASTER*a.volume;
try{const comp=audioCtx.createDynamicsCompressor();
comp.threshold.value=-18;comp.ratio.value=8;
audioGain.connect(comp);comp.connect(audioCtx.destination)}
catch(e){audioGain.connect(audioCtx.destination)}}
if(audioCtx.state==='suspended')audioCtx.resume()}catch(e){}
return audioCtx}
function audioTone(freq,dur,type,vol,when){const ctx=audioEnsure();if(!ctx)return;
try{const o=ctx.createOscillator(),g=ctx.createGain(),t=when||ctx.currentTime;
o.type=type||'sine';o.frequency.setValueAtTime(freq,t);
g.gain.setValueAtTime(0,t);
g.gain.linearRampToValueAtTime(vol||.12,t+.04);
g.gain.exponentialRampToValueAtTime(.001,t+dur);
o.connect(g);g.connect(audioGain);o.start(t);o.stop(t+dur+.05)}catch(e){}}
function audioSceneKeyNow(){if(typeof battle!=='undefined'&&battle)return'battle';
if(typeof bossRoom!=='undefined'&&bossRoom)return'boss';
if(scene==='city')return'city';if(scene==='outside')return'outside';
if(scene==='in')return'in';
if(AUDIO_SCENES[scene])return scene;
const i=typeof sceneInfo==='function'?sceneInfo():null;
return i?'r'+i.r:'region'}
function audioTick(){if(document.hidden)return; /* v317 */
const a=audioState();
if(!a.music)return; /* v389 legacy S.sound mutes effects only, never the music panel state */
const key=audioSceneKeyNow(),sc=AUDIO_SCENES[key];audioSceneKey=key;
const semis=sc.notes[audioStep%sc.notes.length];
const freq=sc.base*Math.pow(2,semis/12);
audioTone(freq,sc.tempo/1000*.92,sc.wave,.34);audioTone(freq*Math.pow(2,7/12),sc.tempo/1000*.7,'sine',.16); /* v653 melody+harmony audible in every interval */
if(audioStep%4===0)audioTone(sc.base/2,sc.tempo/1000*1.8,'sine',.32);
if(audioStep%8===7)audioTone(freq*2,.5,'sine',.07);
audioStep++}
/* v321 audio lifecycle: every pointerdown used to clear the timer and
   tick immediately, so tapping/joystick spammed overlapping notes and
   reset the tempo; and once the scene changed, the watcher interval
   replaced itself with a bare tempo interval that never noticed the
   next scene change. Now: start once, one watcher keeps the scene
   tempo, pointerdown only resumes a suspended context. */
function audioStart(){audioEnsure();
if(audioTimer)return;
audioTick();
audioTimer=setInterval(()=>{if(document.hidden)return; /* v317 */
const key=audioSceneKeyNow();
if(key!==audioSceneKey){audioSceneKey=key;audioTick();return}
audioTick()},2800)} /* v1238 audio watcher batched */
function audioStop(){if(audioTimer)clearInterval(audioTimer);audioTimer=null}
const audioKick557=()=>{if(!audioState().music)return;const ctx=audioEnsure();if(ctx&&ctx.state==='suspended')ctx.resume().then(()=>audioStart()).catch(()=>audioStart());else audioStart()}; /* v557 resume first, then tick: tones scheduled while suspended were lost */
document.addEventListener('pointerdown',audioKick557,{once:false});
document.addEventListener('keydown',audioKick557,{once:false});
function showAudio(){const a=audioState(),sc=AUDIO_SCENES[audioSceneKeyNow()];
openPanel('<h2>🎵 صدای زنده خاکستر</h2><div class="sub">'+
'موسیقی هر مکان زنده ساخته می‌شود: شهر، هر ۳ آبادی، بیرون شهر، داخل ساختمان، هر ۱۰ منطقه خطر، اتاق باس و نبرد هرکدام آهنگ خودشان را دارند. الان: <b>'+
sc.name+'</b></div>'+
IT+'🎼 موسیقی محیط: <b>'+(a.music?'روشن':'خاموش')+'</b>'+
'<div class="row"><button class="btn gold" onclick="toggleAudioMusic()">'+
(a.music?'خاموش کردن موسیقی':'روشن کردن موسیقی')+'</button></div></div>'+
IT+'🔊 جلوه‌های صدا: <b>'+(a.sfx?'روشن':'خاموش')+'</b>'+
'<div class="row"><button class="btn" onclick="toggleAudioSfx()">'+
(a.sfx?'خاموش کردن جلوه‌ها':'روشن کردن جلوه‌ها')+'</button></div></div>'+
IT+'🎚️ بلندی صدا: <b>'+fa(Math.round(a.volume*100))+'٪</b>'+
'<div class="row"><button class="btn" onclick="setAudioVolume(-.2)">کمتر</button>'+
'<button class="btn" onclick="setAudioVolume(.2)">بیشتر</button></div></div>'+
'<div class="row"><button class="btn gold" onclick="audioPreview()">🎵 شنیدن نمونه</button></div>'+
closeBtn)}
function toggleAudioMusic(){const a=audioState();a.music=!a.music;save();
if(a.music)audioStart();else audioStop();
showAudio()}
function toggleAudioSfx(){const a=audioState();a.sfx=!a.sfx;S.sound=a.sfx;
hud();save();showAudio()}
function setAudioVolume(d){const a=audioState();if(!isFinite(d)||!d)return toast('تغییر بلندی صدا درست نیست.');const before=a.volume;a.volume=clamp(a.volume+Math.max(-1,Math.min(1,d)),0,1); /* v409 volume guard */if(a.volume===before)return toast(a.volume>=1?'بلندی صدا به بیشینه رسیده است.':'بلندی صدا به کمینه رسیده است.'); /* v457 audio feedback */save();
if(audioGain)audioGain.gain.value=AUDIO_MASTER*a.volume;if(a.music)audioKick557();showAudio()}
async function audioPreview(){const ctx=audioEnsure();if(!ctx)return toast('صدا در این مرورگر باز نشد؛ یک بار روی صفحه بزن و دوباره امتحان کن.'); /* v457 audio feedback */
try{await ctx.resume()}catch(e){} /* v389 preview after the context really opens */
const sc=AUDIO_SCENES[audioSceneKeyNow()];
sc.notes.forEach((n,i)=>audioTone(sc.base*Math.pow(2,n/12),.8,sc.wave,.22,
ctx.currentTime+.03+i*.28))}
/* richer effects through the existing beep path */
const _audioPrevBeep=typeof beep==='function'?beep:null;
beep=function(f){f=isFinite(f)?Math.max(40,Math.min(4000,f)):660;const a=audioState();if(!a.sfx||!S.sound)return; /* v409 beep guard */
audioTone(f||660,.28,'triangle',.2);
if(f>=880)audioTone((f||660)*1.5,.4,'sine',.1)};
