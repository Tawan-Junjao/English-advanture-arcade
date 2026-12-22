'use strict';
if(location.hostname!=='127.0.0.1'||!['8788'].includes(location.port))throw Error('Use isolated localhost:8788 only');
const $=id=>document.getElementById(id),base=new URL('../',location.href),key='englishAdventureV11';
let testName='initial';
document.addEventListener('click',event=>{if(event.target.tagName==='BUTTON')testName=event.target.id;},true);
const out=value=>{ $('result').textContent=JSON.stringify(value,null,2);if(!value.running)fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:testName,at:new Date().toISOString(),userAgent:navigator.userAgent,value})}).catch(()=>{}); },pause=ms=>new Promise(r=>setTimeout(r,ms));
const check=(ok,message)=>{if(!ok)throw Error(message);};
const seed=stage=>({coins:137,stars:42,words:14,stage,character:'girl',unlocked:['cat','dog','apple'],mastery:{cat:70,dog:62,apple:54},reviewTotal:10,reviewCorrect:8,monsterWins:9,monsterLosses:3,gateCorrect:2,gateWrong:99,monsterNextWord:'egg',adventure:{version:1,run:2,rewards:['stage1.coin.350']},audioSettings:{mode:'auto',rate:.72,extension:{keep:true}},future:{keep:'round21'}});
function fixture(stage,character="girl"){if(localStorage.getItem(key+'-round21-test-backup')===null)localStorage.setItem(key+'-round21-test-backup',JSON.stringify({raw:localStorage.getItem(key)}));const raw=JSON.stringify({...seed(stage),character});localStorage.setItem(key,raw);$('save').textContent=raw;return raw;}
$('seed4').onclick=()=>{
 const data=JSON.parse(fixture(4));
 data.adventure.rewards.push('stage4.coin.300','stage4.coin.560','stage4.coin.840');
 const raw=JSON.stringify(data);localStorage.setItem(key,raw);$('save').textContent=raw;
 out({fixture:4,hatched:4,coins:data.coins,stars:data.stars,words:data.words,recordedCoins:data.adventure.rewards});
};
async function until(predicate){const end=performance.now()+30000;while(!predicate()){if(performance.now()>end)throw Error('wait timeout');await pause(50);}}
async function load(stage,character="girl",waitForGround=true,keep=false){
  const raw=keep?localStorage.getItem(key):fixture(stage,character),html=await(await fetch(new URL('index.html',base))).text(),main=await(await fetch(new URL('main.js?v=1153-r21',base))).text();
  const manifest=await(await fetch(new URL('offline-manifest.json',base))).json();
  const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(main)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  check(digest===manifest.files.find(f=>f.url.startsWith('main.js?')).sha256,'Old worker: close all test tabs and reopen before testing current build');
  const instrumented=main.replace(/\}\)\(\);\s*$/,'window.round21Test={get dino(){return dino},get orbit(){return orbit},ORBIT_PATHS,get kite(){return kiteChoice},get draft(){return kiteDraft},positionFriendLabel,updateFriend,get reef(){return reef},get skyFlight(){return skyFlight},get wingSession(){return wingSession},get scene(){return scene||stage2Scene},get state(){return state},get discoverySession(){return discoverySession},get reviewWord(){return reviewWord},get reviewSession(){return reviewSession},get trainSession(){return trainSession},show,stageCoinCount,flowerCount,gardenFlowerCount,playgroundGrounded};})();');
  const blob=URL.createObjectURL(new Blob([instrumented],{type:'text/javascript'}));
  await new Promise(resolve=>{
    $('game').onload=()=>{$('game').onload=null;resolve();};
    $('game').srcdoc=html.replace('<head>','<head><base href="'+base.href+'">').replace('data-src="main.js?v=1153-r21"','data-src="'+blob+'"');
  });
  await until(()=>$('game').contentWindow?.ArcadeGameReady);URL.revokeObjectURL(blob);
  $('game').scrollIntoView({block:'start'});
  const win=$('game').contentWindow;win.focus();win.document.getElementById('continueBtn').click();await until(()=>waitForGround?win.round21Test.scene?.hero?.body?.blocked.down:win.round21Test.scene?.hero?.body);
  return {win,raw,scene:win.round21Test.scene};
}
$('controls').onclick=async()=>{
  const rows=[];try{for(const stage of [1,2,3,4]){
    const loaded=await load(stage,'girl',false),{win,raw,scene}=loaded;scene.game.loop.stop();pump(loaded,60);const doc=win.document,prefix=stage===1?'':'stage2';
    const el=name=>doc.getElementById(prefix?prefix+name[0].toUpperCase()+name.slice(1):name);
    const event=(name,type,id)=>el(name).dispatchEvent(new win.PointerEvent(type,{bubbles:true,cancelable:true,pointerId:id,pointerType:'touch',button:0}));
    const x=scene.hero.x,y=scene.hero.y;event('right','pointerdown',11);event('jump','pointerdown',12);pump(loaded,3);
    check(scene.hero.x>x&&scene.hero.y<y,'walk+jump motion');event('jump','pointerup',12);check(scene.keys.right,'jump released walk');event('right','pointerup',11);check(!scene.keys.right,'walk key release');pump(loaded,2);check(scene.hero.body.velocity.x===0,'stop');
    event('right','pointerdown',21);event('right','pointerdown',22);event('right','pointerup',21);check(scene.keys.right,'second finger lost');event('right','pointercancel',22);check(!scene.keys.right,'cancel');
    event('right','pointerdown',31);win.dispatchEvent(new win.Event('blur'));check(!scene.keys.right,'blur');event('right','pointerdown',32);event('right','lostpointercapture',31);check(scene.keys.right,'stale release');event('right','pointerup',32);
    check(localStorage.getItem(key)===raw,'raw save changed');rows.push({stage,passed:true,rawSaveUnchanged:true});out({syntheticPointers:true,rows});
  }out({passed:true,syntheticPointers:true,realPhaserWithFixed60HzTestSteps:true,rows});}catch(e){out({passed:false,error:String(e),rows});}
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

for(const stage of [1,2,3,4])for(const character of ['boy','girl']){const b=document.createElement('button');b.textContent='ดู Stage '+stage+' '+character;b.id='preview-'+stage+'-'+character;document.body.insertBefore(b,$('result'));b.onclick=async()=>{try{const loaded=await load(stage,character);loaded.scene.hero.anims.stop();loaded.scene.game.renderer.snapshot(image=>fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:'capture-'+stage+'-'+character,stage,character,dataUrl:image.src})}), 'image/jpeg',.9);out({preview:true,stage,character,rawSaveUnchanged:localStorage.getItem(key)===loaded.raw});}catch(e){out({error:String(e)});}};}
$('fun').onclick=async()=>{
 const rows=[];try{for(const stage of [1,2,3,4]){
  const {win,scene}=await load(stage),api=win.round21Test,doc=win.document;
  const before=api.state.coins,initial=api.stageCoinCount(stage),stars=api.state.stars;
  const coins=scene.coins.getChildren().filter(c=>c.active).slice(0,3-initial);
  for(const coin of coins){scene.hero.body.reset(coin.x,coin.y);scene.hero.setVelocity(0,0);await until(()=>!coin.active);}
  check(api.stageCoinCount(stage)===3,'goal did not finish');check(api.state.coins===before+3-initial,'unexpected bonus');check(api.state.stars===stars,'unexpected stars');
  const stored=JSON.parse(localStorage.getItem(key));check(stored.future.keep==='round21'&&stored.audioSettings.extension.keep,'unknown fields lost');
  check(doc.querySelectorAll((stage===1?'#adventureGoal':'#extraStageSubtitle')+' .mission-coin.earned').length===3,'goal not rendered');
  const raw=localStorage.getItem(key);api.show('menuScreen');check(localStorage.getItem(key)===raw,'menu changed save');
  check(doc.querySelectorAll('.trail-stop[aria-current="step"]').length===2,'current trail missing');
  rows.push({stage,goal:3,coins:stored.coins,extraBonus:false,unknownFieldsPreserved:true});
 }out({passed:true,realPhaserOverlapWithPositionedHero:true,rows});}catch(e){out({passed:false,error:String(e),rows});}
};
$('review').onclick=async()=>{try{
 const {win}=await load(1,'girl',false),api=win.round21Test,doc=win.document;api.show('bookScreen');doc.getElementById('reviewBookBtn').click();
 const words=[];for(let i=0;i<3;i++){
  await until(()=>api.reviewWord&&api.reviewSession.done===i);const word=api.reviewWord.word;words.push(word);
  const button=doc.querySelector('#reviewChoices button[data-word="'+word+'"]');button.click();button.click();
  await pause(1000);
 }
 check(new Set(words).size===3,'repeated question');check(!api.reviewWord,'did not stop');check(api.state.reviewTotal===13&&api.state.reviewCorrect===11,'stats incorrect');
 check(!doc.getElementById('reviewAgain').hidden&&!doc.getElementById('reviewRest').hidden,'summary choices missing');
 const raw=localStorage.getItem(key);await pause(1500);check(raw===localStorage.getItem(key),'summary wrote later');
 out({passed:true,words,reviewTotal:13,reviewCorrect:11,endedWithoutAutoplay:true,rawSaveStableOnSummary:true,summary:doc.getElementById('reviewMessage').textContent});
 }catch(e){out({passed:false,error:String(e)});}
};
$('layout').onclick=async()=>{const rows=[];try{
 for(const [width,height]of [[375,667],[667,375],[768,1024]]){
  $('game').style.width=width+'px';$('game').style.height=height+'px';
  for(const stage of [1,2,3,4]){const loaded=await load(stage,'girl',false),{win}=loaded,doc=win.document;loaded.scene.game.loop.stop();pump(loaded,2);await pause(150);
   const host=doc.getElementById(stage===1?'game':'stage2Game').getBoundingClientRect(),controls=doc.querySelector(stage===1?'#gameScreen .controls':'#stage2Screen .controls').getBoundingClientRect();
   const buttons=[...doc.querySelectorAll(stage===1?'#gameScreen .controls button':'#stage2Screen .controls button')].map(el=>{const r=el.getBoundingClientRect();return {w:r.width,h:r.height,right:r.right,bottom:r.bottom};});
   check(host.bottom<=controls.top+1,'canvas covers controls');check(host.height>60,'canvas too short');check(buttons.every(b=>b.h>=60&&b.w>=60&&b.bottom<=height+1&&b.right<=width+1),'controls clipped');
   check(doc.documentElement.scrollWidth<=width,'horizontal overflow');
   rows.push({width,height,stage,canvasHeight:host.height,buttonHeight:buttons[0].h,passed:true});
  }
 }
 $('game').style.width='960px';$('game').style.height='900px';out({passed:true,desktopIframeViewportsOnly:true,rows});
 }catch(e){out({passed:false,error:String(e),rows});}};

// Test-only hooks are injected into an in-memory copy; the shipped game has no audit API.
const originalCoins=[[350,530,740,980,1210,1490,1780,2100,2420,2660],[300,520,710,920,1180,1380,1660,1930,2280,2500,2800,3120,3400],[300,520,780,990,1260,1510,1850,2160,2490,2760,3050,3370],[300,560,840,1080,1390,1660,1990,2300,2640,2940,3260,3500]];
async function secretLoad(stage){
 fixture(stage);const data=JSON.parse(localStorage.getItem(key));
 data.adventure.rewards=originalCoins.flatMap((row,i)=>row.map(x=>'stage'+(i+1)+'.coin.'+x)).concat(['stage1.checkpoint','stage1.chest','stage3.chest']);
 localStorage.setItem(key,JSON.stringify(data));const v=await load(stage,'girl',false,true);await until(()=>v.scene?.discovery);v.scene.game.loop.stop();pump(v,60);
 check(v.scene.discovery.steps.every(p=>!p.visible&&!p.body.enable),'locked path bodies active');
 v.scene.hero.body.reset(v.scene.discovery.config.padX,420);v.scene.hero.setVelocity(0,0);pump(v,60);
 return v;
}
function tap(win,button){button.dispatchEvent(new win.PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:99,pointerType:'touch',button:0}));}
function exploreButton(v){return v.win.document.getElementById(v.scene.discovery.config.stage===1?'explore1':'exploreExtra');}
function pump(v,count=1){for(let i=0;i<count;i++){v.tick=(v.tick||performance.now())+1000/60;v.scene.game.step(v.tick,1000/60);}}
async function solve(v){
 const {win,scene}=v,api=win.round21Test,doc=win.document,initial=JSON.parse(localStorage.getItem(key));exploreButton(v).click();
 check(scene.modal&&scene.physics.world.isPaused,'modal did not pause');
 for(let i=0;i<scene.discovery.config.words.length;i++){
  const s=api.discoverySession;check(s?.phase==='question'&&s.index===i,'missing question');
  check(!doc.getElementById('discoveryModal').textContent.toLowerCase().includes(s.word.word),'answer exposed');
  const before=localStorage.getItem(key),buttons=[...doc.querySelectorAll('#discoveryOptions button')];
  tap(win,buttons[s.options.findIndex(w=>w.word!==s.word.word)]);check(before===localStorage.getItem(key),'wrong answer wrote save');
  doc.getElementById('discoveryHint').click();check(before===localStorage.getItem(key),'hint wrote save');
  tap(win,buttons[s.options.findIndex(w=>w.word===s.word.word)]);check(s.phase==='correct','correct failed');
  await pause(100);check(api.discoverySession===s&&s.phase==='correct','question advanced automatically');
  doc.getElementById('discoveryNext').click();
 }
 check(!api.discoverySession&&!scene.modal&&!scene.physics.world.isPaused,'did not resume');
 check(scene.discovery.steps.every(p=>p.visible&&p.body.enable&&p.body.checkCollision.up&&!p.body.checkCollision.down),'steps not one way');
 const stored=JSON.parse(localStorage.getItem(key));for(const name of ['coins','stars','words','mastery','reviewTotal','reviewCorrect','monsterWins','monsterLosses','gateCorrect','gateWrong','audioSettings','future'])check(JSON.stringify(stored[name])===JSON.stringify(initial[name]),'puzzle changed '+name);
}
async function climb(v){
 const {win,scene}=v,stage=scene.discovery.config.stage,doc=win.document,prefix=stage===1?'':'stage2';
 const control=n=>doc.getElementById(prefix?prefix+n[0].toUpperCase()+n.slice(1):n);
 const event=(n,type,id)=>control(n).dispatchEvent(new win.PointerEvent(type,{bubbles:true,cancelable:true,pointerId:id,pointerType:'touch',button:0}));
 const landings=[];pump(v,60);check(scene.hero.body.blocked.down,'initial ground');
 for(const [x,y]of scene.discovery.config.steps){
  let success=false;for(let attempt=0;attempt<4&&!success;attempt++){
   const right=scene.hero.x<x,n=right?'right':'left',startY=scene.hero.y;
   event(n,'pointerdown',61);event('jump','pointerdown',62);pump(v,2);event('jump','pointerup',62);check(scene.keys[n],'releasing jump released walking');
   let frames=0;while((right?scene.hero.x<x-8:scene.hero.x>x+8)&&frames++<180)pump(v);
   event(n,'pointerup',61);frames=0;while(!scene.hero.body.blocked.down&&frames++<180)pump(v);
   check(scene.hero.body.blocked.down,'did not land');
   success=Math.abs(scene.hero.body.bottom-(y-10))<5;
   if(!success)landings.push({attempt,target:[x,y],x:scene.hero.x,bottom:scene.hero.body.bottom,startY});
  }
  check(success,'cannot reach step '+JSON.stringify([x,y])+' '+JSON.stringify(landings));landings.push({step:[x,y],landedBottom:scene.hero.body.bottom});
 }
 check(scene.discovery.claimed,'did not collect stamp');return landings;
}
$('discover').onclick=async()=>{const rows=[];try{
 for(const stage of [1,2,3,4]){
  out({running:true,stage,phase:'puzzle',rows});const v=await secretLoad(stage);await solve(v);
  out({running:true,stage,phase:'jumping',rows});const landings=await climb(v),raw=localStorage.getItem(key),stored=JSON.parse(raw);
  check(stored.adventure.rewards.filter(id=>id==='stage'+stage+'.discovery.stamp').length===1,'stamp ledger');
  check(stored.coins===137&&stored.stars===42&&stored.reviewTotal===10,'stamp/collision changed counters');
  const resumed=await load(stage,'girl',false,true);await until(()=>resumed.scene?.discovery);resumed.scene.game.loop.stop();pump(resumed,60);check(resumed.scene.discovery.open&&resumed.scene.discovery.claimed,'reload lost discovery');
  check(raw===localStorage.getItem(key),'reload changed raw save');
  rows.push({stage,padX:v.scene.discovery.config.padX,questions:v.scene.discovery.config.words.length,landings,realPhaserWithFixed60HzTestSteps:true,syntheticPointers:true,stampPersisted:true,rawSaveUnchangedOnReload:true,countersUnchanged:true});
 }out({passed:true,rows});}catch(e){out({passed:false,error:String(e),rows});}};
$('secretLayout').onclick=async()=>{const rows=[];try{
 for(const [width,height]of [[375,667],[667,375],[768,1024]]){
  $('game').style.width=width+'px';$('game').style.height=height+'px';
  for(const stage of [1,2,3,4]){const v=await secretLoad(stage),doc=v.win.document;exploreButton(v).click();await pause(120);
   const controls=[...doc.querySelectorAll('#discoveryModal button')].filter(b=>!b.hidden&&b.getBoundingClientRect().height);
   const bounds=controls.map(b=>{const r=b.getBoundingClientRect();return {id:b.id||b.textContent,x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};});
   check(bounds.every(b=>b.x>=0&&b.y>=0&&b.right<=width+1&&b.bottom<=height+1&&b.h>=44),'modal controls clipped '+JSON.stringify(bounds));
   check(doc.documentElement.scrollWidth<=width,'horizontal overflow');rows.push({stage,width,height,controls:bounds,passed:true});
  }
 }out({passed:true,desktopIframeViewportsOnly:true,rows});}catch(e){out({passed:false,error:String(e),rows});}};
$('previewSecret').onclick=async()=>{try{$('game').style.width='960px';$('game').style.height='800px';const v=await secretLoad(4);await solve(v);await climb(v);v.scene.hero.anims.stop();v.scene.game.renderer.snapshot(image=>fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:'path-canvas',dataUrl:image.src})}),'image/jpeg',.92);pump(v,1);out({preview:'Stage 4 discovered',passed:true});}catch(e){out({error:String(e)});}};
$('previewPuzzle').onclick=async()=>{try{$('game').style.width='375px';$('game').style.height='667px';const v=await secretLoad(4);exploreButton(v).click();out({preview:'Stage 4 puzzle',passed:true});}catch(e){out({error:String(e)});}};
const debug=document.createElement('button');debug.textContent='ตรวจ body bounds';debug.id='debugBodies';document.body.insertBefore(debug,$('result'));debug.onclick=()=>{const s=$('game').contentWindow.round21Test.scene;out({hero:{x:s.hero.x,y:s.hero.y,keys:s.keys,velocity:s.hero.body.velocity},staticBodies:s.physics.world.staticBodies.entries.map(b=>({x:b.x,y:b.y,w:b.width,h:b.height,enabled:b.enable,collision:b.checkCollision})),steps:s.discovery.steps.map(p=>({x:p.x,y:p.y,w:p.width,h:p.height,origin:[p.displayOriginX,p.displayOriginY]}))});};

async function friendLoad(stage){const v=await secretLoad(stage);v.scene.hero.body.reset(v.scene.friend.config.x,410);v.scene.hero.setVelocity(0,0);pump(v,60);return v;}
function friendButton(v){return v.win.document.getElementById('friendAction'+(v.scene.friend.config.stage===1?'1':'Extra'));}
function jumpToPicture(v){
 const {scene,win}=v,f=scene.friend,prefix=f.config.stage===1?'':'stage2',target=f.tokens.find(t=>t.word.word===f.target.word),initial=f.progress;
 const button=n=>win.document.getElementById(prefix?prefix+n[0].toUpperCase()+n.slice(1):n),event=(n,t,id)=>button(n).dispatchEvent(new win.PointerEvent(t,{bubbles:true,cancelable:true,pointerId:id,pointerType:'touch',button:0}));
 let direction=null,jumps=0;
 for(let frame=0;frame<600&&f.progress===initial;frame++){
  const wanted=scene.hero.x<target.orb.x-8?'right':scene.hero.x>target.orb.x+8?'left':null;
  if(wanted!==direction){if(direction)event(direction,'pointerup',71);direction=wanted;if(direction)event(direction,'pointerdown',71);}
  if(scene.hero.body.blocked.down&&frame%8===0){event('jump','pointerdown',72);pump(v,2);event('jump','pointerup',72);jumps++;if(direction)check(scene.keys[direction],'jump released walking');}
  pump(v);
 }
 if(direction)event(direction,'pointerup',71);pump(v,2);
 check(f.progress===initial+1,'cannot collect '+f.target.word+' at '+target.orb.x+'; hero '+scene.hero.x+','+scene.hero.y);
 check(jumps>0,'picture collected without jumping');return {word:f.target.word,jumps,target:[target.orb.x,target.orb.y]};
}
async function rescue(v){const rows=[];for(let phase=0;phase<2;phase++){tap(v.win,friendButton(v));check(v.scene.friend.active,'hunt not active');rows.push(jumpToPicture(v));check(!v.scene.friend.active,'next question started automatically');pump(v,90);}return rows;}
$('friends').onclick=async()=>{const rows=[];out({running:true});try{
 for(const stage of [1,2,3,4]){
  let v=await friendLoad(stage);const before=JSON.parse(localStorage.getItem(key));tap(v.win,friendButton(v));const first=jumpToPicture(v),partial=localStorage.getItem(key);
  check(v.scene.friend.progress===1&&!v.scene.friend.active,'partial state');
  v=await load(stage,'girl',false,true);v.scene.game.loop.stop();pump(v,60);check(v.scene.friend.progress===1&&!v.scene.friend.active,'partial reload');check(localStorage.getItem(key)===partial,'reload wrote partial');
  v.scene.hero.body.reset(v.scene.friend.config.x,410);v.scene.hero.setVelocity(0,0);pump(v,60);tap(v.win,friendButton(v));const second=jumpToPicture(v);pump(v,90);
  check(v.scene.friend.progress===2,'rescue missing');check(!v.scene.friend.pet.body&&!v.scene.friend.ring.body,'companion has physics');
  const raw=localStorage.getItem(key),saved=JSON.parse(raw);for(const name of ['coins','stars','words','mastery','reviewTotal','reviewCorrect','audioSettings','future'])check(JSON.stringify(before[name])===JSON.stringify(saved[name]),'changed '+name);
  v=await load(stage,'girl',false,true);v.scene.game.loop.stop();pump(v,60);check(v.scene.friend.progress===2&&!v.scene.friend.active,'rescue reload');check(localStorage.getItem(key)===raw,'reload wrote complete');
  v.win.round21Test.show('menuScreen');check(v.win.document.querySelectorAll('.garden-friend.home').length===1,'garden missing');
  rows.push({stage,first,second,partialAndCompleteReload:true,countersUnchanged:true,cosmeticCompanion:true,realPhaserFixed60Hz:true,syntheticPointers:true});
 }out({passed:true,rows});}catch(e){out({passed:false,error:String(e),rows});}};
$('friendLayout').onclick=async()=>{const rows=[];out({running:true});try{
 for(const [width,height]of [[375,667],[667,375],[768,1024]]){ $('game').style.width=width+'px';$('game').style.height=height+'px';
  for(const stage of [1,2,3,4]){const v=await load(stage,'girl',false),doc=v.win.document;v.scene.game.loop.stop();pump(v,2);
   const r=friendButton(v).getBoundingClientRect(),host=doc.getElementById(stage===1?'game':'stage2Game').getBoundingClientRect();
   check(r.height>=44&&r.left>=host.left&&r.right<=host.right&&r.top>=host.top&&r.bottom<=host.bottom,'friend controls outside canvas');
   tap(v.win,friendButton(v));const close=doc.getElementById('friendClose').getBoundingClientRect();check(close.top>=0&&close.bottom<=height&&close.height>=44,'friend guide clipped');doc.getElementById('friendClose').click();
   v.win.round21Test.show('menuScreen');check(doc.querySelectorAll('.garden-friend').length===4,'garden count');check(doc.documentElement.scrollWidth<=width,'garden overflow');
   rows.push({stage,width,height,friendButtonHeight:r.height,passed:true});
  }
 }out({passed:true,desktopViewportsOnly:true,rows});}catch(e){out({passed:false,error:String(e),rows});}};
$('friendPreview').onclick=async()=>{out({running:true});try{
 $('game').style.width='960px';$('game').style.height='800px';const v=await friendLoad(1);await rescue(v);
 v.scene.game.renderer.snapshot(image=>fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:'friend-canvas',dataUrl:image.src})}),'image/jpeg',.92);pump(v,1);out({passed:true,preview:'friend companion'});
}catch(e){out({passed:false,error:String(e)});}};
async function cloudLoad(stage){
 fixture(stage);const data=JSON.parse(localStorage.getItem(key));data.adventure.rewards=originalCoins.flatMap((row,i)=>row.map(x=>'stage'+(i+1)+'.coin.'+x));localStorage.setItem(key,JSON.stringify(data));
 const v=await load(stage,'girl',false,true);v.scene.game.loop.stop();pump(v,60);return v;
}
function cloudControls(v){const prefix=v.scene.playground.config.stage===1?'':'stage2';return (n,t,id=81)=>{const el=v.win.document.getElementById(prefix?prefix+n[0].toUpperCase()+n.slice(1):n);el.dispatchEvent(new v.win.PointerEvent(t,{bubbles:true,cancelable:true,pointerId:id,pointerType:'touch',button:0}));};}
function boardCloud(v){const event=cloudControls(v),s=v.scene,p=s.playground,api=v.win.round21Test;
 const initial=p.platform.x;pump(v,60);check(p.platform.x===initial,'cloud left without child');
 event('right','pointerdown');let frames=0;while(s.hero.x<215&&frames++<90)pump(v);event('right','pointerup');pump(v,2);
 event('jump','pointerdown',82);pump(v,2);event('jump','pointerup',82);frames=0;while(!p.started&&frames++<180)pump(v);
 check(p.started&&api.playgroundGrounded(s),'cannot board cloud '+JSON.stringify({hero:[s.hero.x,s.hero.y],bottom:s.hero.body.bottom,cloud:[p.platform.x,p.platform.y],velocity:s.hero.body.velocity}));
 const hx=s.hero.x,cx=p.platform.x;pump(v,60);check(s.hero.x>hx+50&&p.platform.x>cx+50,'cloud does not carry rider');check(Math.abs((s.hero.x-hx)-(p.platform.x-cx))<3,'rider sliding off');
 return {carriedHero:s.hero.x-hx,cloudTravel:p.platform.x-cx};
}
function collectCloudFlowers(v){const s=v.scene,p=s.playground,api=v.win.round21Test,event=cloudControls(v),trace=[];let direction=null,jumps=0;
 for(let frames=0;frames<2700&&api.flowerCount(p.config.stage)<3;frames++){
  const target=p.flowers.find(f=>!f.collected),supported=api.playgroundGrounded(s),onFloor=s.hero.body.blocked.down;
  let wanted=null;
  if(!supported){const tx=onFloor?p.platform.x:target.orb.x;wanted=s.hero.x<tx-8?'right':s.hero.x>tx+8?'left':null;}
  if(wanted!==direction){if(direction)event(direction,'pointerup');direction=wanted;if(direction)event(direction,'pointerdown');}
  if((supported&&Math.abs(s.hero.x-target.orb.x)<40||onFloor&&Math.abs(s.hero.x-p.platform.x)<55)&&frames%6===0){event('jump','pointerdown',82);pump(v,2);event('jump','pointerup',82);jumps++;}
  pump(v);
  if(frames%180===0)trace.push({frame:frames,hero:[s.hero.x,s.hero.y],cloud:p.platform.x,flowers:api.flowerCount(p.config.stage),supported});
 }
 if(direction)event(direction,'pointerup');pump(v,2);check(api.flowerCount(p.config.stage)===3,'flowers unreachable '+JSON.stringify(trace));return {jumps,trace};
}
$('clouds').onclick=async()=>{const rows=[];out({running:true});try{for(const stage of [1,2,3,4]){
 const v=await cloudLoad(stage),before=JSON.parse(localStorage.getItem(key)),carried=boardCloud(v),p=v.scene.playground;
 const cx=p.platform.x;v.win.dispatchEvent(new v.win.Event('blur'));pump(v,60);check(p.paused&&p.platform.x===cx,'background cloud moved');
 cloudControls(v)('jump','pointerdown',82);pump(v,2);cloudControls(v)('jump','pointerup',82);check(!p.paused,'gesture did not resume');
 const collected=collectCloudFlowers(v),raw=localStorage.getItem(key),saved=JSON.parse(raw);
 for(const k of Object.keys(before).filter(k=>!['adventure','lastPlayed'].includes(k)))check(JSON.stringify(saved[k])===JSON.stringify(before[k]),'changed '+k);
 const resumed=await load(stage,'girl',false,true);resumed.scene.game.loop.stop();pump(resumed,60);check(resumed.scene.playground.flowers.every(f=>f.collected&&!f.orb.body.enable),'reload flowers');check(!resumed.scene.playground.started,'reload moving without child');check(raw===localStorage.getItem(key),'reload changed save');
 resumed.win.round21Test.show('menuScreen');check(resumed.win.document.getElementById('gardenBloom').textContent.includes('3 / 12'),'garden count');
 rows.push({stage,carried,collected,countersAndUnknownFieldsPreserved:true,rawSaveUnchangedOnReload:true,backgroundPause:true,syntheticPointers:true,realPhaserFixed60Hz:true});
 }out({passed:true,rows});}catch(e){out({passed:false,error:String(e),rows});}};
$('cloudPreview').onclick=async()=>{try{$('game').style.width='960px';$('game').style.height='800px';const v=await cloudLoad(1);boardCloud(v);v.scene.hero.anims.stop();v.scene.game.renderer.snapshot(image=>fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:'cloud-canvas',dataUrl:image.src})}),'image/jpeg',.92);pump(v);out({preview:'cloud',passed:true});}catch(e){out({error:String(e)});}};
