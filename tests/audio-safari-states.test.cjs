// API-state simulation, not a real Safari/device audio test.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {create,GAP_MS}=require('../audio-controller.js');
const flush=async()=>{for(let i=0;i<100;i++)await Promise.resolve();};
function rig(options={}){
  const timers=new Map(),sources=[],contexts=[],statuses=[],spoken=[];
  let next=0,hidden=false,mediaStarts=0,resolveResume;
  function makeContext(){
    const listeners=[];
    const ctx={state:options.locked?'suspended':'running',destination:{},
      addEventListener(type,fn){if(type==='statechange')listeners.push(fn);},
      change(state){this.state=state;listeners.forEach(fn=>fn());},
      resume(){if(options.rejectResume)return Promise.reject(Error('resume rejected'));
        if(options.deferResume)return new Promise(resolve=>{resolveResume=()=>{ctx.change('running');resolve();};});
        ctx.change('running');return Promise.resolve();},
      decodeAudioData:async()=>({duration:1}),
      createBufferSource(){const source={buffer:null,playbackRate:{value:1},connect(){},disconnect(){},start(){sources.push(source);},stop(){source.stopped=true;}};return source;}
    };contexts.push(ctx);return ctx;
  }
  const player={setAttribute(){},play(){mediaStarts++;return Promise.resolve();},pause(){}};
  const clips=Object.fromEntries(['word-cat','letter-a','letter-i','letter-l'].map(id=>[id,{file:id+'.mp3'}]));
  const audio=create({manifest:{version:'state-test',clips},createContext:makeContext,createMedia:()=>player,caches:null,
    fetch:async()=>new Response(new Uint8Array([1,2,3]),{headers:{'content-type':'audio/mpeg'}}),
    speech:{getVoices:()=>[{lang:'en-US',localService:true}],cancel(){},speak(u){spoken.push(u);}},Utterance:class{},
    isHidden:()=>hidden,onStatus:s=>statuses.push(s),setTimeout(fn,ms){const id=++next;timers.set(id,{fn,ms});return id;},clearTimeout:id=>timers.delete(id)});
  return {audio,contexts,sources,statuses,spoken,player,timers,get mediaStarts(){return mediaStarts;},resume:()=>resolveResume(),hide:()=>{hidden=true;},
    async fire(ms){for(const [id,t] of [...timers])if(t.ms===ms){timers.delete(id);t.fn();}await flush();}};
}
test('gesture resume can finish asynchronously before choosing the primary MP3 decoder',async()=>{
  const h=rig({locked:true,deferResume:true});h.audio.unlock();const p=h.audio.say('cat');await flush();
  assert.equal(h.mediaStarts,0);assert.equal(h.spoken.length,0);h.resume();await flush();assert.equal(h.sources.length,1);
  h.sources[0].onended();assert.equal(await p,true);assert.equal(h.timers.size,0);
});
test('cancel during resume prevents late MP3 and system playback',async()=>{
  const h=rig({locked:true,deferResume:true});h.audio.unlock();const p=h.audio.spell('AIL');await flush();h.audio.cancel();
  assert.equal(await p,false);h.resume();await flush();assert.equal(h.sources.length,0);assert.equal(h.mediaStarts,0);assert.equal(h.spoken.length,0);assert.equal(h.timers.size,0);
});
test('hidden page cannot start primary playback after resume resolves',async()=>{
  const h=rig({locked:true,deferResume:true});h.audio.unlock();const p=h.audio.say('cat');await flush();h.hide();h.resume();
  assert.equal(await p,false);assert.equal(h.sources.length,0);assert.equal(h.mediaStarts,0);assert.equal(h.spoken.length,0);
});
test('resume rejection still permits HTMLAudio to play the same primary MP3',async()=>{
  const h=rig({locked:true,rejectResume:true});h.audio.unlock();const p=h.audio.say('cat');await flush();
  assert.equal(h.mediaStarts,1);assert.equal(h.spoken.length,0);h.player.onended();assert.equal(await p,true);
});
test('a resume promise that never settles has a bounded wait before HTMLAudio',async()=>{
  const h=rig({locked:true,deferResume:true});h.audio.unlock();const p=h.audio.say('cat');await flush();assert.equal(h.mediaStarts,0);
  await h.fire(1500);assert.equal(h.mediaStarts,1);h.player.onended();assert.equal(await p,true);assert.equal(h.timers.size,0);
});
test('a later gesture can retry resume after the previous attempt timed out',async()=>{
  const h=rig({locked:true,deferResume:true});h.audio.unlock();const first=h.audio.say('cat');await flush();
  await h.fire(1500);h.player.onended();assert.equal(await first,true);
  h.audio.unlock();const retry=h.audio.say('cat');await flush();h.resume();await flush();
  assert.equal(h.sources.length,1);h.sources[0].onended();assert.equal(await retry,true);assert.equal(h.timers.size,0);
});
for(const state of ['interrupted','suspended','closed'])test(`${state} during spelling stops the queue without overlapping fallback`,async()=>{
  const h=rig();h.audio.unlock();const p=h.audio.spell('AIL');await flush();const old=h.sources[0],lateEnd=old.onended;
  h.contexts[0].change(state);assert.equal(await p,false);assert.equal(old.stopped,true);lateEnd();await h.fire(GAP_MS);
  assert.equal(h.sources.length,1);assert.equal(h.spoken.length,0);assert.equal(h.statuses.at(-1).state,'needs-tap');assert.equal(h.timers.size,0);
  h.audio.unlock();const retry=h.audio.say('cat');await flush();assert.equal(h.sources.length,2);h.sources[1].onended();assert.equal(await retry,true);
  assert.equal(h.contexts.length,state==='closed'?2:1);
});
test('interruption between letters cancels the gap and requires a fresh request',async()=>{
  const h=rig();h.audio.unlock();const p=h.audio.spell('AIL');await flush();h.sources[0].onended();await flush();
  h.contexts[0].change('interrupted');assert.equal(await p,false);await h.fire(GAP_MS);assert.equal(h.sources.length,1);assert.equal(h.spoken.length,0);
});
