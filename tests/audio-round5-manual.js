/* Test-only UI. Never referenced by index.html. Network/system faults are explicit simulations. */
const $=s=>document.querySelector(s),words=['cat','dog','fish','apple','bee','car','egg','hat','lion','milk'];
let voice,contexts=[],events=[],requests=[],run=0,settings;
function voicesInfo(){$('#voices').textContent=JSON.stringify((window.speechSynthesis?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)).map(v=>({name:v.name,lang:v.lang,local:v.localService})));}
function resetPlayer(){
  run++;voice?.cancel();for(const c of contexts)c.close().catch(()=>{});contexts=[];events=[];requests=[];
  settings={offline:$('#offline').checked,broken:$('#broken').checked,fakeSystem:$('#fakeSystem').checked,htmlAudio:$('#htmlAudio').checked};
  const fake={getVoices:()=>[{name:'Simulated US',lang:'en-US',localService:true}],cancel(){},speak(u){u.onstart?.();setTimeout(()=>u.onend?.(),80);}};
  voice=ArcadeAudio.create({...(settings.fakeSystem?{speech:fake}:{}),...(settings.htmlAudio?{createContext:()=>null}:{}),
    ...(!settings.htmlAudio?{createContext:()=>{const c=new (window.AudioContext||window.webkitAudioContext)();contexts.push(c);return c;}}:{}),
    caches:settings.broken?null:window.caches,isOnline:()=>!settings.offline,
    fetch:(...args)=>{requests.push(args[0]);if(settings.offline||settings.broken)return Promise.reject(Error('Simulated audio fetch failure'));return fetch(...args);},
    onStatus:s=>{if(s.state.startsWith('offline-'))$('#cache').textContent=JSON.stringify(s);else{events.push({...s,at:Math.round(performance.now())});$('#status').textContent=JSON.stringify(s);}}});
  $('#result').textContent='ตัวเล่นใหม่: '+JSON.stringify(settings);voicesInfo();
}
function result(success,label){$('#result').textContent=JSON.stringify({label,success,settings,requests,piper:events.filter(e=>e.state==='playing'&&e.engine==='piper').length,system:events.filter(e=>e.state==='playing'&&e.engine==='system').length,events},null,2);}
async function play(label,action){const token=++run;voice.unlock();const success=await action();if(token===run)result(success,label);}
$('#resetPlayer').onclick=resetPlayer;
$('#prepare').onclick=()=>voice.prepareOffline();
$('#apple').onclick=()=>play('APPLE',()=>voice.say('apple',{mode:'auto'}));
$('#spell').onclick=()=>play('spell APPLE',()=>voice.spell('APPLE',{mode:'auto'}));
$('#alphabet').onclick=()=>play('A–Z',()=>voice.spell('ABCDEFGHIJKLMNOPQRSTUVWXYZ',{mode:'auto'}));
$('#words').onclick=()=>play('10 words',async()=>{const token=run;for(const word of words){if(token!==run||!await voice.say(word,{mode:'auto'}))return false;}return true;});
$('#stop').onclick=()=>{run++;voice.cancel();result(false,'stopped');};
$('#verify').onclick=async()=>{
  const context=new (window.AudioContext||window.webkitAudioContext)();let count=0,minRms=1;
  try{for(const clip of Object.values(ArcadeAudioManifest.clips)){const response=await fetch(clip.file);if(!response.ok)throw Error('asset');const buffer=await context.decodeAudioData(await response.arrayBuffer());let energy=0;const samples=buffer.getChannelData(0);for(const sample of samples)energy+=sample*sample;const rms=Math.sqrt(energy/samples.length);if(!Number.isFinite(rms)||rms<.01)throw Error('silent');minRms=Math.min(minRms,rms);count++;}$('#result').textContent=JSON.stringify({decoded:count,minRms});}catch(e){$('#result').textContent=JSON.stringify({decoded:count,error:e.message});}finally{await context.close();}
};
function fixture(mode){
  if(!['127.0.0.1','localhost'].includes(location.hostname)||location.port!=='8768')throw Error('Fixture only allowed on localhost:8768');
  const key='englishAdventureV11',backup=key+'.round5-manual-original';if(localStorage.getItem(backup)===null)localStorage.setItem(backup,JSON.stringify({raw:localStorage.getItem(key)}));
  localStorage.setItem(key,JSON.stringify({coins:137,stars:42,words:14,stage:3,character:'girl',unlocked:['cat','dog','apple'],mastery:{cat:70,dog:62,apple:54},reviewTotal:10,reviewCorrect:8,monsterWins:9,monsterLosses:3,gateCorrect:2,gateWrong:99,monsterNextWord:'egg',adventure:{version:1,run:2,rewards:['stage1.coin.350','stage1.finish','stage2.finish']},audioSettings:{mode,voiceName:'',rate:.72,extension:{keep:true}},future:{keep:'round5'}}));readSave();
}
function readSave(){$('#save').textContent=localStorage.getItem('englishAdventureV11')||'ไม่มีเซฟ';}
$('#fixtureAuto').onclick=()=>fixture('auto');$('#fixturePiper').onclick=()=>fixture('piper');$('#readSave').onclick=readSave;
document.addEventListener('visibilitychange',()=>{if(document.hidden){run++;voice.cancel();}});
window.speechSynthesis?.addEventListener('voiceschanged',voicesInfo);resetPlayer();
