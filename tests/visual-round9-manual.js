'use strict';
if(location.hostname!=='127.0.0.1'||location.port!=='8775')throw Error('Use isolated localhost:8775 only');
const $=id=>document.getElementById(id),base=new URL('../',location.href),key='englishAdventureV11';
let testName='initial';
document.addEventListener('click',event=>{if(event.target.tagName==='BUTTON')testName=event.target.id;},true);
const out=value=>{ $('result').textContent=JSON.stringify(value,null,2);if(!value.running)fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round9'},body:JSON.stringify({test:testName,at:new Date().toISOString(),userAgent:navigator.userAgent,value})}).catch(()=>{}); },pause=ms=>new Promise(r=>setTimeout(r,ms));
const check=(ok,message)=>{if(!ok)throw Error(message);};
const seed=stage=>({coins:137,stars:42,words:14,stage,character:'girl',unlocked:['cat','dog','apple'],mastery:{cat:70,dog:62,apple:54},reviewTotal:10,reviewCorrect:8,monsterWins:9,monsterLosses:3,gateCorrect:2,gateWrong:99,monsterNextWord:'egg',adventure:{version:1,run:2,rewards:['stage1.coin.350']},audioSettings:{mode:'auto',rate:.72,extension:{keep:true}},future:{keep:'round9'}});
function fixture(stage,character="girl"){if(localStorage.getItem(key+'-round9-test-backup')===null)localStorage.setItem(key+'-round9-test-backup',JSON.stringify({raw:localStorage.getItem(key)}));const raw=JSON.stringify({...seed(stage),character});localStorage.setItem(key,raw);$('save').textContent=raw;return raw;}
$('seed4').onclick=()=>{fixture(4);out({fixture:4});};
async function until(predicate){const end=performance.now()+12000;while(!predicate()){if(performance.now()>end)throw Error('wait timeout');await pause(50);}}
async function load(stage,character="girl"){
  const raw=fixture(stage,character),html=await(await fetch(new URL('index.html',base))).text(),main=await(await fetch(new URL('main.js?v=1153-r14',base))).text();
  const instrumented=main.replace(/\}\)\(\);\s*$/,'window.round9Test={get scene(){return scene||stage2Scene},show};})();');
  const blob=URL.createObjectURL(new Blob([instrumented],{type:'text/javascript'}));
  await new Promise(resolve=>{
    $('game').onload=()=>{$('game').onload=null;resolve();};
    $('game').srcdoc=html.replace('<head>','<head><base href="'+base.href+'">').replace('data-src="main.js?v=1153-r14"','data-src="'+blob+'"');
  });
  await until(()=>$('game').contentWindow?.ArcadeGameReady);URL.revokeObjectURL(blob);
  const win=$('game').contentWindow;win.document.getElementById('continueBtn').click();await until(()=>win.round9Test.scene?.hero?.body?.blocked.down);
  return {win,raw,scene:win.round9Test.scene};
}
$('controls').onclick=async()=>{
  const rows=[];try{for(const stage of [1,2,3,4]){
    const {win,raw,scene}=await load(stage),doc=win.document,prefix=stage===1?'':'stage2';
    const el=name=>doc.getElementById(prefix?prefix+name[0].toUpperCase()+name.slice(1):name);
    const event=(name,type,id)=>el(name).dispatchEvent(new win.PointerEvent(type,{bubbles:true,cancelable:true,pointerId:id,pointerType:'touch',button:0}));
    const x=scene.hero.x,y=scene.hero.y;event('right','pointerdown',11);event('jump','pointerdown',12);await until(()=>scene.hero.x>x&&scene.hero.y<y);
    check(scene.hero.x>x&&scene.hero.y<y,'walk+jump motion');event('jump','pointerup',12);check(scene.keys.right,'jump released walk');event('right','pointerup',11);check(!scene.keys.right,'walk key release');await until(()=>scene.hero.body.velocity.x===0);
    event('right','pointerdown',21);event('right','pointerdown',22);event('right','pointerup',21);check(scene.keys.right,'second finger lost');event('right','pointercancel',22);check(!scene.keys.right,'cancel');
    event('right','pointerdown',31);win.dispatchEvent(new win.Event('blur'));check(!scene.keys.right,'blur');event('right','pointerdown',32);event('right','lostpointercapture',31);check(scene.keys.right,'stale release');event('right','pointerup',32);
    check(localStorage.getItem(key)===raw,'raw save changed');rows.push({stage,passed:true,rawSaveUnchanged:true});out({syntheticPointers:true,rows});
  }out({passed:true,syntheticPointers:true,rows});}catch(e){out({passed:false,error:String(e),rows});}
};
let voice,ctx,events=[],network=[],generation=0,ended=[];
function player(offline=false){voice?.cancel();ctx?.close().catch(()=>{});events=[];network=[];
  ended=[];
  const manifest={...ArcadeAudioManifest,clips:Object.fromEntries(Object.entries(ArcadeAudioManifest.clips).map(([id,clip])=>[id,{...clip,file:new URL(clip.file,base).href}]))};
  voice=ArcadeAudio.create({manifest,createContext:()=>{ctx=new AudioContext();const make=ctx.createBufferSource.bind(ctx);ctx.createBufferSource=()=>{const source=make();source.addEventListener('ended',()=>ended.push(performance.now()));return source;};return ctx;},isOnline:()=>!offline,fetch:(...args)=>{network.push(args[0]);if(offline)return Promise.reject(Error('test network unavailable'));return fetch(new URL(args[0],base),args[1]);},onStatus:s=>events.push({...s,at:performance.now()})});voice.unlock();
}
async function all(offline){const token=++generation;player(offline);const raw=localStorage.getItem(key);if(!offline)await voice.prepareOffline();let count=0;
  for(const [id,clip] of Object.entries(ArcadeAudioManifest.clips)){if(token!==generation)break;const ok=id.startsWith('letter-')?await voice.spell(id.slice(-1)):await voice.say(id.replace(/^(word|phrase)-/,'').replaceAll('-',' '));if(!ok){out({passed:false,id,events});return;}count++;out({running:true,played:count,offline});}
  out({passed:count===41,played:count,offlineAudioFetchBlocked:offline,networkRequests:network.length,piper:events.filter(e=>e.engine==='piper').length,system:events.filter(e=>e.engine==='system').length,rawSaveUnchanged:raw===localStorage.getItem(key),events});
}
$('audio').onclick=()=>all(false).catch(e=>out({error:String(e)}));$('offlineAudio').onclick=()=>all(true).catch(e=>out({error:String(e)}));
$('gap').onclick=async()=>{generation++;player();const ok=await voice.spell('APPLE'),starts=events.filter(e=>e.engine==='piper'),gaps=starts.slice(1).map((s,i)=>s.at-ended[i]);out({passed:ok&&starts.map(s=>s.clip).join(',')==='letter-a,letter-p,letter-p,letter-l,letter-e'&&gaps.every(g=>g>=330),clips:starts.map(s=>s.clip),gapsMs:gaps,system:events.filter(e=>e.engine==='system').length,events});};
$('cancel').onclick=async()=>{generation++;player();const first=voice.spell('APPLE');await pause(100);voice.cancel();const cancelled=await first;await pause(700);out({cancelled:!cancelled,primaryStarts:events.filter(e=>e.engine==='piper').length,systemStarts:events.filter(e=>e.engine==='system').length,events});};
$('suspend').onclick=async()=>{generation++;player();const first=voice.spell('AIL');await pause(150);await ctx.suspend();out({cancelled:!await first,context:ctx.state,last:events.at(-1),events});};
$('resume').onclick=async()=>{voice.unlock();out({resumed:await voice.say('cat'),context:ctx.state,events});};
$('inspect').onclick=async()=>{try{const manifest=await(await fetch(new URL('offline-manifest.json',base))).json(),name='englishAdventureArcade-shell:'+encodeURIComponent(base.pathname)+':'+manifest.release,cache=await caches.open(name),rows=[];for(const file of manifest.files){const res=await cache.match(new URL(file.url,base));const digest=res?[...new Uint8Array(await crypto.subtle.digest('SHA-256',await res.arrayBuffer()))].map(b=>b.toString(16).padStart(2,'0')).join(''):null;rows.push({url:file.url,match:digest===file.sha256});}out({release:manifest.release,matching:rows.filter(r=>r.match).length,total:rows.length,rows,rawSave:localStorage.getItem(key)});}catch(e){out({error:String(e)});}};

for(const stage of [1,2,3,4])for(const character of ['boy','girl']){const b=document.createElement('button');b.textContent='ดู Stage '+stage+' '+character;b.id='preview-'+stage+'-'+character;document.body.insertBefore(b,$('result'));b.onclick=async()=>{try{const loaded=await load(stage,character);loaded.scene.hero.anims.stop();loaded.scene.game.renderer.snapshot(image=>fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round9'},body:JSON.stringify({test:'capture-'+stage+'-'+character,stage,character,dataUrl:image.src})}), 'image/jpeg',.9);out({preview:true,stage,character,rawSaveUnchanged:localStorage.getItem(key)===loaded.raw});}catch(e){out({error:String(e)});}};}
