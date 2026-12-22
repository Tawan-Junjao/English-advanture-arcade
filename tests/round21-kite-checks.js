/* Round 21 — isolated loopback test only. Phaser runs inside the real page. */
'use strict';
if(location.origin!=='http://127.0.0.1:8788')throw Error('Local test port required');
function kiteUI(win){
 const api=win.round21Test,el=id=>win.document.getElementById('kite'+id);
 const press=(b,primary=true)=>b.dispatchEvent(new win.PointerEvent('pointerdown',{pointerId:5,isPrimary:primary,pointerType:'touch',bubbles:true,cancelable:true,button:0}));
 return {api,el,press,hit:id=>press(el(id)),choices:id=>[...el(id).querySelectorAll('button')]};
}
$('kite').onclick=async()=>{
 const rows=[];out({running:true});
 try{
  for(const stage of [1,2,3,4]){
   const v=await load(stage,stage%2?'boy':'girl'),{win,raw}=v,{el,api,press,hit,choices}=kiteUI(win);
   api.show('menuScreen');await pause(120);
   hit('Start');const stale=choices('Pics')[2];press(stale,false);check(api.draft.pic===0,'secondary pointer');
   press(stale);hit('Back');hit('Start');press(stale);check(api.draft.pic===0,'stale button');
   for(const [i,b] of choices('Pics').entries()){
    press(b);check(api.draft.pic===i&&b.getAttribute('aria-pressed')==='true'&&el('Word').textContent,'select picture');
   }
   press(choices('Pics')[stage-1]);press(choices('Paints')[stage-1]);hit('Listen');hit('Spell');hit('Fly');
   await until(()=>api.scene?.hero?.body?.blocked.down);const o=v.scene=api.scene;o.game.loop.stop();pump(v,3);
   const k=o.kite;check(k&&k.bows===0&&api.kite.paint===stage-1&&!k.sail.body&&!k.cord.body&&!k.sticker.body,'non-physical kite');
   check([k.sail,k.cord,k.sticker].every(p=>o.children.getIndex(p)<o.children.getIndex(o.hero)),'layer order');
   const event=cloudControls(v),states=[];
   for(let j=1;j<=4;j++){
    const start=o.hero.y;
    event('jump','pointerdown',8);event('jump','pointerup',8);pump(v,4);
    check(o.hero.y<start,'jump');event('jump','pointerdown',9);event('jump','pointerup',9);
    check(k.bows===Math.min(3,j),'bows or air jump');states.push(k.bows);
    // The jump buffer uses performance.now, while pump advances Phaser only.
    await pause(170);pump(v,67);check(o.hero.body.blocked.down||api.playgroundGrounded(o),'landing '+JSON.stringify({stage,j,y:o.hero.y,vy:o.hero.body.velocity.y,bows:k.bows}));
   }
   const before=k.t;tap(win,friendButton(v));pump(v,4);check(o.modal&&k.t===before,'modal pause');
   elById(win,'friendClose').click();pump(v,3);
   win.dispatchEvent(new win.Event('blur'));const stopped=k.t;pump(v,5);check(k.t===stopped,'blur pause');
   event('right','pointerdown',10);event('jump','pointerdown',11);pump(v,3);
   check(k.t>stopped&&o.hero.body.velocity.y<0&&o.hero.body.velocity.x>0,'multi touch resumes');
   event('jump','pointerup',11);event('right','pointerup',10);
   check(raw===localStorage.getItem(key),'save after flight');
   // Let the isolated, manually stepped game finish its destroy cycle when leaving.
   const oldGame=o.game;api.show('menuScreen');oldGame.step(performance.now(),16.67);
   hit('Start');check(!el('PutAway').hidden&&api.draft.paint===stage-1,'edit choice');hit('PutAway');
   check(!api.kite&&!api.draft&&raw===localStorage.getItem(key),'put away');
   rows.push({stage,states,rawSaveUnchanged:true,controls:true,modalAndBlur:true});
  }
  out({passed:true,syntheticPointers:true,fixedStep:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}
};
function elById(w,id){return w.document.getElementById(id);}
$('labels').onclick=async()=>{
 const rows=[];out({running:true});
 try{
  for(const stage of [1,2,3,4]){
   const v=await load(stage),{scene:o,win}=v; o.game.loop.stop();pump(v,2);
   const c=o.cameras.main,f=o.friend,b=f.bubble,x=f.config.x;
   const measure=(phase)=>{
    const left=b.x-b.displayWidth/2-c.scrollX,right=left+b.displayWidth,anchor=f.pet.x-c.scrollX;
    const inside=anchor>=0&&anchor<=c.width;
    const ok=b.visible===inside&&(!inside||left>=11.5&&right<=c.width-11.5&&b.displayWidth>0);
    rows.push({stage,phase,text:b.text,left,right,anchor,visible:b.visible,width:c.width,ok});
   };
   measure('initial');
   // Exercise followupdate at speed, including camera edges, without collecting any tokens.
   c.stopFollow();const center=(px)=>{c.setScroll(px,0);c.preRender();};
   for(const [phase,progress,active] of [['waiting',0,false],['hunt',0,true],['one',1,false],['rescued',2,false]]){
    f.progress=progress;f.active=active;f.uiKey='';win.round21Test.updateFriend(o);
    f.pet.x=x;
    for(const [side,scroll] of [['right',0],['center',x-480],['left',x-2],['outside',x+5]]){
     center(scroll);win.round21Test.positionFriendLabel(f,c);measure(phase+'-'+side);
    }
   }
   f.progress=0;f.active=false;f.uiKey='';c.startFollow(o.hero,true,.08,.08,220,0);c.setScroll(0,0);
   c.startFollow({x:x+400,y:270},true,.08,.08,220,0);
   for(let i=0;i<23;i++){pump(v);measure('moving-'+i);}
   check(localStorage.getItem(key)===v.raw,'caption-only save changed');
  }
  check(rows.every(r=>r.ok),'caption bounds');out({passed:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}
};
$('kiteSize').onclick=async()=>{
 const rows=[],frame=$('game');out({running:true});
 try{
  const v=await load(1),{win}=v,{el,hit,api,press,choices}=kiteUI(win);
  api.show('menuScreen');hit('Start');press(choices('Pics')[3]);
  const sizes=[[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[667,375],[844,390],[812,320],[768,1024],[1024,768],[960,540],[812,375],[640,360],[740,412],[896,414],[414,736],[820,1180],[1180,820]];
  for(const edit of [false,true]){
   if(edit){hit('Fly');await until(()=>api.scene?.hero?.body);api.show('menuScreen');hit('Start');}
   for(const [width,height] of sizes){
    frame.style.width=width+'px';frame.style.height=height+'px';win.scrollTo(0,0);
    // Edge may coalesce resize events. Wait for the game to observe the new viewport
    // before checking it. Never synthesize the event or write the CSS variable.
    await until(()=>win.innerWidth===width&&win.innerHeight===height&&
      win.document.documentElement.style.getPropertyValue('--visible-height')===height+'px');
    await pause(90);
    const rects=[...el('Panel').querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>{
     const r=b.getBoundingClientRect();return {id:b.id||b.getAttribute('aria-label'),x:r.x,y:r.y,w:r.width,h:r.height,end:r.right,base:r.bottom,clip:b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1};
    });
    const separate=rects.every((r,i)=>rects.slice(i+1).every(q=>q.end<=r.x+.5||r.end<=q.x+.5||r.base<=q.y+.5||q.base<=r.y+.5));
    const fits=rects.length===(edit?19:18)&&rects.every(r=>r.w>=44&&r.h>=44&&r.x>=-1&&r.y>=-1&&r.end<=width+1&&r.base<=height+1&&!r.clip);
    const panel=el('Panel'),ok=separate&&fits&&el('Model').getBoundingClientRect().height>=70&&panel.getBoundingClientRect().bottom<=height+1&&panel.scrollWidth<=panel.clientWidth+1;
    rows.push({width,height,edit,ok,separate,fits,minW:Math.min(...rects.map(r=>r.w)),minH:Math.min(...rects.map(r=>r.h)),...(!ok?{rects,bottom:panel.getBoundingClientRect().bottom}:{})});
   }
  }
  check(rows.every(r=>r.ok),'layout');out({passed:true,simulated:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}finally{frame.style.width='960px';frame.style.height='900px';}
};
// Do not run another activity in the same iframe until the current one has completed.
$('suite').onclick=async()=>{
 const done=[],summary=$('suiteStatus'),button=$('suite');button.disabled=true;
 try{
  for(const name of ['dino','dinoSize','dinoPreview','orbit','orbitSize','kite','labels','kiteSize','controls','friends','clouds','discover','fun','review','train','wings','flight','reef','reefSize','inspect','gap','cancel','offlineAudio']){
   summary.textContent=JSON.stringify({current:name,done});testName=name;$('result').textContent='{}';
   try{await $(name).onclick();const data=JSON.parse($('result').textContent);
    done.push({name,ok:!!(data.passed||data.matching===64||data.cancelled&&data.primaryStarts===1),error:data.error});
   }catch(e){done.push({name,ok:false,error:String(e)});}
  }
  summary.textContent=JSON.stringify(done);testName='suite';out({passed:done.every(d=>d.ok),done});
 }finally{button.disabled=false;}
};

async function captureKite(){
 const v=await load(1,'boy'),{win}=v,{api,hit,choices,press}=kiteUI(win);
 api.show('menuScreen');await pause(180);hit('Start');press(choices('Pics')[0]);hit('Fly');
 await until(()=>api.scene?.hero?.body?.blocked.down);
 const o=v.scene=api.scene;o.game.loop.stop();pump(v,3);
 const event=cloudControls(v);
 for(let i=0;i<3;i++){event('jump','pointerdown',28);event('jump','pointerup',28);pump(v,64);}
 check(o.kite.bows===3&&o.friend.bubble.visible,'capture stage 1 after three jumps');
 const img=new Promise(resolve=>o.game.renderer.snapshot(resolve,'image/png'));
 pump(v,1);
 const dataUrl=(await img).src;
 check(dataUrl.startsWith('data:image/png;base64,'),'preview type');
 const res=await fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:'kite-stage-preview',dataUrl})});
 check(res.ok,'save preview');return {stage:1,bows:o.kite.bows,caption:o.friend.bubble.text};
}
$('recheck').onclick=async()=>{
 const rows=[];
 try{
  for(const name of ['kiteSize','reefSize']){
   testName=name;$('suiteStatus').textContent='Checking '+name;await $(name).onclick();
   const r=JSON.parse($('result').textContent);rows.push({test:name,passed:r.passed,rows:r.rows.length});
  }
  testName='recheck';$('suiteStatus').textContent='Capturing Stage 1';const preview=await captureKite();
  out({passed:rows.every(r=>r.passed),rows,preview});
 }catch(e){testName='recheck';out({passed:false,rows,error:String(e),stack:e.stack});}
 $('suiteStatus').textContent='Finished layout checks';
};
