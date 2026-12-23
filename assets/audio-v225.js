/* v225 صدای زنده خاکستر: generated WebAudio ambience per place,
   battle and UI effects, volume control. No heavy audio files. */
const AUDIO_SCENES={
city:{name:'شهر خاکستر',base:196,notes:[0,4,7,11],wave:'triangle',tempo:2400},
outside:{name:'بیرون شهر',base:220,notes:[0,2,7,9],wave:'sine',tempo:2800},
in:{name:'داخل ساختمان',base:174,notes:[0,3,7,10],wave:'triangle',tempo:3200},
region:{name:'منطقه خطر',base:146,notes:[0,1,6,8],wave:'sawtooth',tempo:1700},
battle:{name:'نبرد',base:164,notes:[0,3,6,10],wave:'square',tempo:900}};
function audioState(){if(!S.audio||typeof S.audio!=='object')S.audio={};
if(S.audio.music===undefined)S.audio.music=true;
if(S.audio.sfx===undefined)S.audio.sfx=true;
if(!isFinite(S.audio.volume))S.audio.volume=.6;return S.audio}
let audioCtx=null,audioGain=null,audioTimer=null,audioStep=0,audioSceneKey='';
function audioEnsure(){const a=audioState();
try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
if(!audioGain){audioGain=audioCtx.createGain();
audioGain.gain.value=.16*a.volume;audioGain.connect(audioCtx.destination)}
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
if(scene==='city')return'city';if(scene==='outside')return'outside';
if(scene==='in')return'in';return'region'}
function audioTick(){if(document.hidden)return; /* v317 */
const a=audioState();
if(!a.music||!S.sound)return;
const key=audioSceneKeyNow(),sc=AUDIO_SCENES[key];audioSceneKey=key;
const semis=sc.notes[audioStep%sc.notes.length];
const freq=sc.base*Math.pow(2,semis/12);
audioTone(freq,sc.tempo/1000*.92,sc.wave,.075);
if(audioStep%4===0)audioTone(sc.base/2,sc.tempo/1000*1.8,'sine',.09);
if(audioStep%8===7)audioTone(freq*2,.5,'sine',.035);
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
audioTick()},1400)}
function audioStop(){if(audioTimer)clearInterval(audioTimer);audioTimer=null}
document.addEventListener('pointerdown',()=>{if(audioState().music)audioStart()},
{once:false});
function showAudio(){const a=audioState(),sc=AUDIO_SCENES[audioSceneKeyNow()];
openPanel('<h2>🎵 صدای زنده خاکستر</h2><div class="sub">'+
'موسیقی هر مکان زنده ساخته می‌شود: شهر، بیرون شهر، داخل ساختمان، منطقه خطر و نبرد هرکدام آهنگ خودشان را دارند. الان: <b>'+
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
function setAudioVolume(d){const a=audioState();
a.volume=clamp(a.volume+d,0,1);save();
if(audioGain)audioGain.gain.value=.16*a.volume;showAudio()}
function audioPreview(){audioEnsure();const sc=AUDIO_SCENES[audioSceneKeyNow()];
sc.notes.forEach((n,i)=>audioTone(sc.base*Math.pow(2,n/12),.8,sc.wave,.12,
audioCtx.currentTime+i*.28))}
/* richer effects through the existing beep path */
const _audioPrevBeep=typeof beep==='function'?beep:null;
beep=function(f){const a=audioState();if(!a.sfx||!S.sound)return;
audioTone(f||660,.28,'triangle',.12);
if(f>=880)audioTone((f||660)*1.5,.4,'sine',.07)};
