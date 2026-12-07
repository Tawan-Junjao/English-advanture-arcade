const events=document.querySelector('#events'),status=document.querySelector('#status'),cache=document.querySelector('#cache');
const voice=ArcadeAudio.create({speech:null,isOnline:()=>!document.querySelector('#offline').checked,fetch:(...args)=>{if(document.querySelector('#offline').checked)return Promise.reject(Error('Test network blocked'));return fetch(...args);},onStatus:s=>{const text=JSON.stringify(s);if(s.state.startsWith('offline-'))cache.textContent=text;else{status.textContent=text;events.textContent+=text+'\n';}}});
const play=fn=>()=>{voice.unlock();fn();};
document.querySelector('#prepare').onclick=()=>voice.prepareOffline();
document.querySelector('#apple').onclick=play(()=>voice.say('apple',{mode:'piper'}));
document.querySelector('#spell').onclick=play(()=>voice.spell('apple',{mode:'piper'}));
document.querySelector('#alphabet').onclick=play(()=>voice.spell('ABCDEFGHIJKLMNOPQRSTUVWXYZ',{mode:'piper'}));
document.querySelector('#stop').onclick=()=>voice.cancel();
for(const letter of Object.keys(ArcadeAudio.LETTER)){const button=document.createElement('button');button.textContent=letter;button.onclick=play(()=>voice.spell(letter,{mode:'piper'}));document.querySelector('#letters').appendChild(button);}
document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.cancel();});
const verify=document.createElement('button');verify.id='verifyFiles';verify.textContent='ตรวจถอดรหัส MP3 ทั้ง 41 ไฟล์';document.querySelector('#events').before(verify);
verify.onclick=async()=>{
 const context=new (window.AudioContext||window.webkitAudioContext)();let count=0,minRms=1;
 try{for(const clip of Object.values(ArcadeAudioManifest.clips)){const response=await fetch(clip.file);if(!response.ok)throw Error('asset');const buffer=await context.decodeAudioData(await response.arrayBuffer());const samples=buffer.getChannelData(0);let energy=0;for(const value of samples)energy+=value*value;const rms=Math.sqrt(energy/samples.length);if(!Number.isFinite(rms)||rms<.01)throw Error('silent');minRms=Math.min(minRms,rms);count++;}status.textContent=JSON.stringify({state:'decoded',count,minRms});}catch(error){status.textContent=JSON.stringify({state:'decode-failed',count,message:error.message});}finally{await context.close();}
};
