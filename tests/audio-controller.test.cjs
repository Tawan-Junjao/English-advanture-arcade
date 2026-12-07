const {test}=require('node:test'),assert=require('node:assert/strict');
const {create,LETTER,GAP_MS}=require('../audio-controller.js');
function rig(opts={}){
 const timers=new Map(),statuses=[],spoken=[],sources=[],requests=[],cacheMap=opts.cacheMap||new Map();let now=0,next=0,offline=!!opts.offline,hidden=false;
 const clock={setTimeout(fn,ms){const id=++next;timers.set(id,{fn,at:now+ms});return id;},clearTimeout(id){timers.delete(id);}};
 const advance=async ms=>{const end=now+ms;for(;;){const next=[...timers].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;now=next[1].at;timers.delete(next[0]);next[1].fn();}now=end;await flush();};
 const speech={getVoices:()=>opts.voices||[{name:'US',lang:'en-US',localService:true}],cancel(){},speak(u){spoken.push(u);if(opts.throwSpeech)throw Error('speech failed');}};
 const cache={async match(file){return cacheMap.get(file)?.clone();},async put(file,response){if(opts.quota)throw Error('QuotaExceededError');cacheMap.set(file,response.clone());}};
 const audioContext={state:opts.locked?'suspended':'running',destination:{},resume(){this.state='running';return Promise.resolve();},async decodeAudioData(){if(opts.decodeError)throw Error('decode');return {duration:.1};},createBufferSource(){
  const source={onended:null,playbackRate:{value:1},connect(){},disconnect(){},start(){source.startAt=now;sources.push(source);if(opts.startError)throw Error('start failed');},stop(){source.stopped=true;}};
  return source;
 }};
 const player={src:'',onended:null,onerror:null,playbackRate:1,paused:true,currentTime:0,setAttribute(){},play(){this.paused=false;return opts.errorMedia?Promise.reject(Error('decode failed')):opts.blockMedia?Promise.reject(Object.assign(Error(),{name:'NotAllowedError'})):Promise.resolve();},pause(){this.paused=true;}};
 const clips=Object.fromEntries([...Object.keys(LETTER).map(c=>['letter-'+c.toLowerCase(),{file:'audio/letter-'+c.toLowerCase()+'.mp3'}]),['word-apple',{file:'audio/word-apple.mp3'}],['word-cat',{file:'audio/word-cat.mp3'}]]);
 const audio=create({manifest:opts.manifest||{version:'test',clips},speech:opts.noSpeech?null:speech,Utterance:class{constructor(text){this.text=text;}},createContext:()=>opts.noContext?null:audioContext,createMedia:()=>opts.noMedia?null:player,fetch:async file=>{requests.push(file);if(offline||opts.missing||opts.failFiles?.includes(file))throw Error('offline');return new Response(new Uint8Array([1,2,3,4]),{status:200,headers:{'content-type':opts.badType?'text/html':'audio/mpeg'}});},caches:opts.noCache?null:{open:async()=>cache},isOnline:()=>!offline,isHidden:()=>hidden,onStatus:x=>statuses.push(x),...clock});
 return {audio,spoken,sources,statuses,timers,requests,cacheMap,player,clock,audioContext,advance,setOffline:v=>offline=v,setHidden:v=>hidden=v,get now(){return now}};
}
const flush=async()=>{for(let i=0;i<100;i++)await Promise.resolve();};
async function endSpeech(h){const u=h.spoken.at(-1);u.onstart?.();u.onend?.();await flush();}
async function endMp3(h){h.sources.at(-1)?.onended?.();await flush();}
test('A–Z names are complete; A/I/L and US Z have fixed letter names',()=>{
 assert.equal(Object.keys(LETTER).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ');assert.deepEqual([LETTER.A,LETTER.I,LETTER.L,LETTER.W,LETTER.Z],['ay','eye','ell','double you','zee']);assert.ok(Object.values(LETTER).every(v=>!v.includes('capital')));
});
test('spelling waits for each onend and then a full gap',async()=>{
 const h=rig({missing:true}),p=h.audio.spell('AIL');await flush();assert.equal(h.spoken[0].text,'ay');await h.advance(900);assert.equal(h.spoken.length,1);
 await endSpeech(h);await h.advance(GAP_MS-1);assert.equal(h.spoken.length,1);await h.advance(1);assert.equal(h.spoken[1].text,'eye');await endSpeech(h);await h.advance(GAP_MS);assert.equal(h.spoken[2].text,'ell');await endSpeech(h);assert.equal(await p,true);assert.equal(h.timers.size,0);
});
test('APPLE preserves duplicate P as separate sequential sounds',async()=>{
 const h=rig({missing:true}),p=h.audio.spell('APPLE');await flush();for(let i=0;i<5;i++){await endSpeech(h);if(i<4)await h.advance(GAP_MS);}
 assert.deepEqual(h.spoken.map(x=>x.text),['ay','pee','pee','ell','ee']);assert.equal(await p,true);
});
test('new request cancels the old utterance and its pending letters',async()=>{
 const h=rig({missing:true}),old=h.audio.spell('AIL');await flush();const staleEnd=h.spoken[0].onend;const current=h.audio.say('cat');staleEnd();await flush();await endSpeech(h);await h.advance(3000);assert.equal(await old,false);assert.equal(await current,true);assert.deepEqual(h.spoken.map(x=>x.text),['ay','cat']);
});
test('cancel during inter-letter gap prevents the next letter',async()=>{const h=rig({missing:true}),p=h.audio.spell('AIL');await flush();await endSpeech(h);h.audio.cancel();await h.advance(1000);assert.equal(await p,false);assert.equal(h.spoken.length,1);assert.equal(h.timers.size,0);});
test('empty voice list does not prevent the primary Piper voice',async()=>{const h=rig({voices:[]});h.audio.unlock();const p=h.audio.say('apple');await flush();assert.equal(h.sources.length,1);assert.equal(h.spoken.length,0);await endMp3(h);assert.equal(await p,true);});
test('missing speech API does not crash and plays Piper',async()=>{const h=rig({noSpeech:true});h.audio.unlock();const p=h.audio.spell('Z');await flush();assert.ok(h.requests.includes('audio/letter-z.mp3'));await endMp3(h);assert.equal(await p,true);});
test('fallback speech onerror terminates without retrying either engine',async()=>{const h=rig({missing:true});const p=h.audio.say('apple');await flush();h.spoken[0].onerror();assert.equal(await p,false);assert.equal(h.spoken.length,1);assert.equal(h.requests.length,1);assert.equal(h.timers.size,0);});
test('fallback speech that never starts ends at its watchdog',async()=>{const h=rig({missing:true}),p=h.audio.say('apple');await flush();await h.advance(1600);assert.equal(await p,false);assert.equal(h.spoken.length,1);assert.equal(h.timers.size,0);});
test('fallback speech missing onend ends at its duration watchdog',async()=>{const h=rig({missing:true}),p=h.audio.say('apple');await flush();h.spoken[0].onstart();await h.advance(10000);assert.equal(await p,false);assert.equal(h.spoken.length,1);assert.equal(h.timers.size,0);});
test('fallback speech throwing synchronously ends cleanly',async()=>{const h=rig({missing:true,throwSpeech:true}),p=h.audio.say('cat');await flush();assert.equal(await p,false);assert.equal(h.timers.size,0);});
test('Piper mode bypasses system voice and supports consecutive MP3 letters',async()=>{const h=rig();h.audio.unlock();const p=h.audio.spell('UZ',{mode:'piper'});await flush();await endMp3(h);await h.advance(GAP_MS);await endMp3(h);assert.equal(await p,true);assert.equal(h.spoken.length,0);assert.deepEqual(h.requests,['audio/letter-u.mp3','audio/letter-z.mp3']);});
test('cancel stops the current MP3 and ignores its stale ended callback',async()=>{const h=rig();h.audio.unlock();const p=h.audio.spell('AIL',{mode:'piper'});await flush();const source=h.sources[0],old=source.onended;h.audio.cancel();old();await h.advance(1000);assert.equal(await p,false);assert.equal(source.stopped,true);assert.equal(h.sources.length,1);});
test('cancelling while a fetch is pending cannot start delayed audio',async()=>{let resolve;const ctx={state:'running',resume(){},decodeAudioData:async()=>({duration:.1}),createBufferSource(){throw Error('must not start');}};const statuses=[];const a=create({manifest:{clips:{'word-cat':{file:'cat.mp3'}}},speech:null,createContext:()=>ctx,caches:null,fetch:()=>new Promise(r=>resolve=r),onStatus:x=>statuses.push(x)});a.unlock();const p=a.say('cat');await flush();a.cancel();resolve(new Response(new Uint8Array([1])));await flush();assert.equal(await p,false);assert.ok(!statuses.some(x=>x.state==='playing'));});
test('offline preparation caches all clips and offline playback makes no fetch',async()=>{const h=rig();const r=await h.audio.prepareOffline();assert.equal(r.ready,true);assert.equal(r.count,28);const n=h.requests.length;h.setOffline(true);h.audio.unlock();const p=h.audio.say('apple');await flush();await endMp3(h);assert.equal(await p,true);assert.equal(h.requests.length,n);assert.equal(h.spoken.length,0);});
test('cache quota reports partial, never falsely offline-ready',async()=>{const h=rig({quota:true}),r=await h.audio.prepareOffline();assert.equal(r.ready,false);assert.equal(r.count,0);assert.equal(h.statuses.at(-1).state,'offline-partial');});
test('no Cache API reports unsupported rather than claiming offline',async()=>{const h=rig({noCache:true});assert.equal((await h.audio.prepareOffline()).ready,false);assert.equal(h.statuses.at(-1).state,'offline-unavailable');});
test('HTML returned for a missing audio asset is rejected',async()=>{const h=rig({badType:true}),r=await h.audio.prepareOffline();assert.equal(r.count,0);assert.equal(r.ready,false);});
test('unlocked context resumes from gesture before playing',async()=>{const h=rig({locked:true});assert.equal(h.audioContext.state,'suspended');h.audio.unlock();assert.equal(h.audioContext.state,'running');const p=h.audio.say('cat',{mode:'piper'});await flush();await endMp3(h);assert.equal(await p,true);});
test('blocked HTML audio reports needs-tap and does not loop',async()=>{const h=rig({noContext:true,blockMedia:true,noSpeech:true});const p=h.audio.say('cat',{mode:'piper'});await flush();assert.equal(await p,false);assert.equal(h.statuses.at(-1).state,'needs-tap');assert.equal(h.timers.size,0);});
test('HTML audio fallback completes if Web Audio is unavailable',async()=>{const h=rig({noContext:true});const p=h.audio.say('cat',{mode:'piper'});await flush();h.player.onended();assert.equal(await p,true);assert.equal(h.player.paused,true);});
test('hidden document does not start speech or MP3',async()=>{const h=rig();h.setHidden(true);assert.equal(await h.audio.say('cat'),false);assert.equal(h.spoken.length,0);assert.equal(h.requests.length,0);});
test('invalid spelling rejects the whole request without partial letters',async()=>{const h=rig();assert.equal(await h.audio.spell('A-1'),false);assert.equal(h.spoken.length,0);});
test('requested voice and rate are used, invalid rate is bounded',async()=>{const h=rig({missing:true,voices:[{name:'UK',lang:'en-GB'},{name:'US',lang:'en-US'}]});const p=h.audio.say('cat',{voiceName:'US',rate:99});await flush();assert.equal(h.spoken[0].lang,'en-US');assert.equal(h.spoken[0].rate,1);await endSpeech(h);assert.equal(await p,true);});
test('late voices are used only when the primary clip fails',async()=>{const list=[],h=rig({voices:list,failFiles:['audio/word-apple.mp3']});h.audio.unlock();let p=h.audio.say('cat');await flush();await endMp3(h);await p;list.push({name:'US',lang:'en-US'});p=h.audio.say('apple');await flush();assert.equal(h.spoken.length,1);await endSpeech(h);assert.equal(await p,true);});

test('prepared HTML audio uses a local blob URL when Web Audio is unavailable',async()=>{
 const h=rig({noContext:true});assert.equal((await h.audio.prepareOffline()).ready,true);h.setOffline(true);
 const before=h.requests.length,p=h.audio.say('cat',{mode:'piper'});await flush();assert.match(h.player.src,/^blob:/);h.player.onended();assert.equal(await p,true);assert.equal(h.requests.length,before);
});
test('concurrent prepare and playback do not consume the same response twice',async()=>{
 const h=rig({voices:[]});h.audio.unlock();const preparing=h.audio.prepareOffline(),playing=h.audio.spell('A');await preparing;await flush();assert.equal(h.sources.length,1);await endMp3(h);assert.equal(await playing,true);
});
test('cancel while fallback watchdog is pending prevents further sound',async()=>{
 const h=rig({missing:true});const p=h.audio.say('cat');await flush();h.audio.cancel();await h.advance(12000);assert.equal(await p,false);assert.equal(h.sources.length,0);assert.equal(h.timers.size,0);
});

// Round 5: MP3 first in every legacy mode, failure only fallback, offline and save integration.
for(const mode of [undefined,'auto','piper','piper-first','unknown'])test('primary MP3 wins over an available system voice: mode '+mode,async()=>{
 const h=rig();h.audio.unlock();const p=h.audio.say('apple',{mode});await flush();
 assert.equal(h.sources.length,1);assert.equal(h.spoken.length,0);assert.equal(h.statuses.at(-1).engine,'piper');
 await endMp3(h);assert.equal(await p,true);assert.equal(h.spoken.length,0);
});
for(const offline of [false,true])test('full A–Z uses 26 sequential MP3s with 350ms gaps, offline='+offline,async()=>{
 const h=rig();if(offline){assert.equal((await h.audio.prepareOffline()).ready,true);h.setOffline(true);}const fetched=h.requests.length;
 h.audio.unlock();const p=h.audio.spell('ABCDEFGHIJKLMNOPQRSTUVWXYZ');await flush();
 for(let i=0;i<26;i++){
  assert.equal(h.sources.length,i+1);assert.equal(h.spoken.length,0);await endMp3(h);
  if(i<25){await h.advance(GAP_MS-1);assert.equal(h.sources.length,i+1);await h.advance(1);}
 }
 assert.equal(await p,true);assert.deepEqual(h.statuses.filter(x=>x.state==='playing').map(x=>x.clip),[...'abcdefghijklmnopqrstuvwxyz'].map(c=>'letter-'+c));
 if(offline)assert.equal(h.requests.length,fetched);assert.equal(h.timers.size,0);
});
test('APPLE primary MP3 preserves both P sounds and separate playback events',async()=>{
 const h=rig();h.audio.unlock();const p=h.audio.spell('APPLE');await flush();
 for(let i=0;i<5;i++){await endMp3(h);if(i<4)await h.advance(GAP_MS);}
 assert.equal(await p,true);assert.deepEqual(h.statuses.filter(x=>x.state==='playing').map(x=>x.clip),['letter-a','letter-p','letter-p','letter-l','letter-e']);assert.equal(h.spoken.length,0);
});
test('all 10 words and 5 activity phrases use their bundled primary clips',async()=>{
 const data=require('../audio/manifest.json'),manifest={version:'test-full',clips:Object.fromEntries(data.clips.map(c=>[c.id,c]))},h=rig({manifest});h.audio.unlock();
 for(const clip of data.clips.filter(c=>c.kind!=='letter')){const text=clip.id.replace(/^(word|phrase)-/,'').replaceAll('-',' '),p=h.audio.say(text);await flush();assert.equal(h.statuses.at(-1).clip,clip.id);await endMp3(h);assert.equal(await p,true);}
 assert.equal(h.sources.length,15);assert.equal(h.spoken.length,0);
});
test('missing MP3 calls system exactly once after the failed resource request',async()=>{
 const h=rig({missing:true}),p=h.audio.say('cat');assert.equal(h.spoken.length,0);await flush();
 assert.deepEqual(h.requests,['audio/word-cat.mp3']);assert.equal(h.spoken.length,1);assert.equal(h.spoken[0].text,'cat');await endSpeech(h);assert.equal(await p,true);assert.equal(h.sources.length,0);
});
test('offline missing MP3 selects installed English voice even if saved voice is remote',async()=>{
 const h=rig({offline:true,voices:[{name:'Remote',lang:'en-US',localService:false},{name:'Local',lang:'en-US',localService:true}]}),p=h.audio.say('cat',{voiceName:'Remote'});await flush();
 assert.equal(h.spoken[0].voice.name,'Local');await endSpeech(h);assert.equal(await p,true);
});
test('offline missing MP3 does not send to remote or unknown-locality voices',async()=>{
 const h=rig({offline:true,voices:[{name:'Remote',lang:'en-US',localService:false},{name:'Unknown',lang:'en-US'}]});assert.equal(await h.audio.say('cat'),false);assert.equal(h.spoken.length,0);assert.equal(h.statuses.at(-1).state,'unavailable');
});
test('missing MP3 and empty voices reports unavailable without inventing success',async()=>{const h=rig({missing:true,voices:[]});assert.equal(await h.audio.say('cat'),false);assert.equal(h.statuses.at(-1).state,'unavailable');assert.equal(h.timers.size,0);});
test('blocked primary media tries system once and can succeed',async()=>{const h=rig({noContext:true,blockMedia:true}),p=h.audio.say('cat');await flush();assert.equal(h.player.paused,true);assert.equal(h.spoken.length,1);await endSpeech(h);assert.equal(await p,true);assert.equal(h.timers.size,0);});
test('media decode error falls back to system',async()=>{const h=rig({noContext:true,errorMedia:true}),p=h.audio.say('cat');await flush();assert.equal(h.spoken.length,1);await endSpeech(h);assert.equal(await p,true);});
test('Web Audio decode failure can still use primary MP3 through HTMLAudio',async()=>{const h=rig({decodeError:true});h.audio.unlock();const p=h.audio.say('cat');await flush();assert.equal(h.spoken.length,0);assert.match(h.player.src,/^blob:/);h.player.onended();assert.equal(await p,true);});
test('both MP3 decoders failing invokes system once',async()=>{const h=rig({decodeError:true,errorMedia:true});h.audio.unlock();const p=h.audio.say('cat');await flush();assert.equal(h.spoken.length,1);await endSpeech(h);assert.equal(await p,true);});
test('Web Audio start failure stops source before system fallback',async()=>{const h=rig({startError:true});h.audio.unlock();const p=h.audio.say('cat');await flush();assert.equal(h.sources[0].stopped,true);assert.equal(h.spoken.length,1);await endSpeech(h);assert.equal(await p,true);});
test('primary source missing onended is stopped before fallback watchdog',async()=>{const h=rig();h.audio.unlock();const p=h.audio.say('cat');await flush();await h.advance(4000);assert.equal(h.sources[0].stopped,true);assert.equal(h.spoken.length,1);await endSpeech(h);assert.equal(await p,true);assert.equal(h.timers.size,0);});
test('only the failed letter uses system, and next letter returns to primary MP3',async()=>{
 const h=rig({failFiles:['audio/letter-i.mp3']});h.audio.unlock();const p=h.audio.spell('AIL');await flush();await endMp3(h);await h.advance(GAP_MS);
 assert.deepEqual(h.spoken.map(u=>u.text),['eye']);await endSpeech(h);await h.advance(GAP_MS);await endMp3(h);assert.equal(await p,true);
 assert.deepEqual(h.statuses.filter(x=>x.state==='playing').map(x=>[x.clip,x.engine]),[['letter-a','piper'],['letter-i','system'],['letter-l','piper']]);
});
test('primary playback rate is bounded and preserves saved speed',async()=>{const h=rig();h.audio.unlock();let p=h.audio.say('cat',{rate:.72});await flush();assert.equal(h.sources[0].playbackRate.value,.72/.78);await endMp3(h);await p;p=h.audio.say('cat',{rate:99});await flush();assert.equal(h.sources[1].playbackRate.value,1/.78);await endMp3(h);await p;});
test('new primary request cancels source and stale completion cannot start old letters',async()=>{
 const h=rig();h.audio.unlock();const old=h.audio.spell('AIL');await flush();const source=h.sources[0],stale=source.onended;
 const current=h.audio.say('cat');await flush();stale();await endMp3(h);await h.advance(5000);assert.equal(await old,false);assert.equal(await current,true);assert.equal(source.stopped,true);assert.equal(h.sources.length,2);assert.equal(h.spoken.length,0);
});
test('cancel during a primary gap prevents the next sound and fallback',async()=>{const h=rig();h.audio.unlock();const p=h.audio.spell('AIL');await flush();await endMp3(h);h.audio.cancel();await h.advance(5000);assert.equal(await p,false);assert.equal(h.sources.length,1);assert.equal(h.spoken.length,0);assert.equal(h.timers.size,0);});
test('cached primary works in a new HTMLAudio controller while offline',async()=>{
 const first=rig();await first.audio.prepareOffline();const h=rig({noContext:true,offline:true,cacheMap:first.cacheMap}),p=h.audio.say('cat');await flush();assert.match(h.player.src,/^blob:/);assert.equal(h.requests.length,0);assert.equal(h.spoken.length,0);h.player.onended();assert.equal(await p,true);
});
test('invalid cached HTML is replaced online and not counted ready offline',async()=>{
 const map=new Map([['audio/word-cat.mp3',new Response('<html>',{headers:{'content-type':'text/html'}})]]),h=rig({cacheMap:map,offline:true});
 const r=await h.audio.prepareOffline();assert.equal(r.count,0);assert.equal(r.ready,false);h.setOffline(false);h.audio.unlock();const p=h.audio.say('cat');await flush();assert.equal(h.sources.length,1);assert.equal(map.get('audio/word-cat.mp3').headers.get('content-type'),'audio/mpeg');await endMp3(h);await p;
});
test('failed pending fetch after cancellation cannot start system fallback',async()=>{
 let reject;const spoken=[];const a=create({manifest:{clips:{'word-cat':{file:'cat.mp3'}}},caches:null,fetch:()=>new Promise((_,r)=>reject=r),speech:{getVoices:()=>[{lang:'en-US'}],cancel(){},speak:u=>spoken.push(u)},Utterance:class{}});
 const p=a.say('cat');await flush();a.cancel();reject(Error('offline'));assert.equal(await p,false);assert.equal(spoken.length,0);
});
test('hidden during a resource failure cannot start fallback speech',async()=>{
 let reject,hidden=false;const spoken=[];const a=create({manifest:{clips:{'word-cat':{file:'cat.mp3'}}},caches:null,fetch:()=>new Promise((_,r)=>reject=r),isHidden:()=>hidden,speech:{getVoices:()=>[{lang:'en-US'}],cancel(){},speak:u=>spoken.push(u)},Utterance:class{}});
 const p=a.say('cat');await flush();hidden=true;reject(Error('offline'));assert.equal(await p,false);assert.equal(spoken.length,0);a.cancel();
});


