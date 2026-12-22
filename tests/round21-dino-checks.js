/* Round 21 — localhost only, QA hooks are inserted in memory by the test page. */
'use strict';
if(location.origin!=='http://127.0.0.1:8788')throw Error('Local test port required');
function dinoUI(win){
 const api=win.round21Test,el=id=>win.document.getElementById('dino'+id),session=()=>api.dino;
 const tap=b=>{for(const t of ['pointerdown','pointerup'])b.dispatchEvent(new win.PointerEvent(t,{pointerId:2,isPrimary:true,pointerType:'touch',bubbles:true,cancelable:true,button:0}));};
 const hit=name=>tap(el(name)),tools=i=>el('Tools').querySelectorAll('button')[i],cards=i=>el('Board').querySelectorAll('button')[i];
 const choose=(correct=true)=>cards(1+(correct?session().answer:1-session().answer));
 return {api,el,hit,tap,session,tools,cards,choose};
}
$('dino').onclick=async()=>{
 const rows=[];out({running:true});
 try{
  for(let stage=1;stage<=4;stage++){
   const v=await load(stage,stage%2?'boy':'girl'),{win,raw,scene:o}=v;
   const {api,el,hit,tap,session,tools,cards,choose}=dinoUI(win);
   o.game.loop.stop();pump(v,5);
   const count=api.stageCoinCount(stage),expected=3-count;
   check(!o.hatchling&&localStorage.getItem(key)===raw,'fixture + continue');
   for(const c of o.coins.getChildren().filter(c=>c.active).slice(0,expected)){
    o.hero.body.reset(c.x,c.y);o.hero.setVelocity(0,0);pump(v,2);
    check(!c.active&&!!o.hatchling===(api.stageCoinCount(stage)===3),'exact threshold '+stage);
   }
   const stored=localStorage.getItem(key),before=JSON.parse(raw),after=JSON.parse(stored);
   check(after.coins===before.coins+expected&&after.stars===before.stars,'reward');
   for(const k of ['unlocked','mastery','reviewTotal','reviewCorrect','monsterNextWord','future','audioSettings'])check(JSON.stringify(before[k])===JSON.stringify(after[k]),'other state '+k);
   check(after.adventure.rewards.length===before.adventure.rewards.length+expected,'extra ledger');
   const a=o.hatchling;check(!a.g.body&&!a.b.body&&o.children.getIndex(a.g)<o.children.getIndex(o.hero),'decoration');
   o.hero.body.reset(100,392);o.hero.setVelocity(0,0);pump(v,64);
   const event=cloudControls(v);
   event('right','pointerdown',74);event('jump','pointerdown',75);pump(v,3);
   check(o.hero.body.velocity.y<0&&o.hero.body.velocity.x>0&&a.g.visible&&(a.b.visible||a.reduced),'jump');
   event('jump','pointerup',75);event('right','pointerup',74);
   win.dispatchEvent(new win.Event('blur'));const t=a.t;pump(v,4);check(t===a.t,'blur freeze');
   check(localStorage.getItem(key)===stored,'jump save');
   const re=await load(stage,'girl',true,true);re.scene.game.loop.stop();pump(re,2);
   check(re.scene.hatchling?.g.visible&&localStorage.getItem(key)===stored,'reload');
   const ui=dinoUI(re.win);ui.api.show('menuScreen');ui.hit('Start');
   check(ui.el('Name').textContent.includes('ด่าน '+stage),'roster');
   const words=[];
   for(let n=0;n<4;n++){
    for(let i=0;i<3;i++){
     const word=ui.session().words[i].word;
     check(ui.session().phase==='ask'&&!ui.el('Board').textContent.includes(word.toUpperCase()),'early reveal');
     const stale=ui.choose();ui.tap(ui.choose(false));ui.tap(stale);
     check(ui.session().phase==='ask'&&ui.session().hint,'hint + stale');
     ui.tap(ui.tools(1));ui.tap(ui.cards(0));ui.tap(ui.choose());
     check(ui.session().phase==='pop'&&ui.el('Board').textContent===word.toUpperCase(),'word pop');
     ui.tap(ui.tools(0));ui.tap(ui.tools(1));words.push(word);
    }
    check(ui.session().phase==='rainbow','rainbow');
    ui.tap(ui.cards(2));ui.hit('Change');if(n!==3)ui.tap(ui.tools(0));
   }
   check(new Set(words).size===10,'coverage');
   re.win.dispatchEvent(new re.win.Event('blur'));check(ui.session().paused,'pause');
   ui.tap(ui.cards(0));check(!ui.session().paused&&ui.session().phase==='rainbow','resume');
   ui.hit('Home');check(ui.session()===null&&localStorage.getItem(key)===stored,'untouched');
   rows.push({stage,count,earned:expected,words,byteIdenticalAfterActivity:true,reload:true,simultaneousControls:true});
  }
  out({passed:true,rows,syntheticPointers:true,fixedStep:true});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}
};
$('dinoSize').onclick=async()=>{
 const rows=[],frame=$('game');out({running:true});
 try{
  const {win}=await load(1),{api,el,hit,tap,choose,session,tools,cards}=dinoUI(win);
  api.show('menuScreen');
  const sizes=[[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[667,375],[844,390],[812,320],[768,1024],[1024,768],[960,540],[812,375],[640,360],[740,412],[896,414],[414,736],[820,1180],[1180,820]];
  for(const [width,height] of sizes){
   frame.style.width=width+'px';frame.style.height=height+'px';
   win.scrollTo(0,0);await until(()=>win.innerWidth===width&&win.innerHeight===height&&win.document.documentElement.style.getPropertyValue('--visible-height')===height+'px');
   await pause(80);
   function inspect(phase){
    const box=el('Panel'),overlay=el('Screen');
    const rects=[...box.querySelectorAll('button')].filter(b=>b.getClientRects().length&&win.getComputedStyle(b).visibility!=='hidden').map(b=>{
     const r=b.getBoundingClientRect();return {id:b.id||b.getAttribute('aria-label'),x:r.x,y:r.y,w:r.width,h:r.height,end:r.right,base:r.bottom,clip:b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1};
    });
    const separate=rects.every((r,i)=>rects.slice(i+1).every(q=>q.end<=r.x+.5||r.end<=q.x+.5||r.base<=q.y+.5||q.base<=r.y+.5));
    const fits=rects.length>0&&rects.every(r=>r.w>=44&&r.h>=44&&r.x>=0&&r.y>=0&&r.end<=width+.5&&r.base<=height+.5&&!r.clip);
    const within=overlay.scrollWidth<=overlay.clientWidth+1&&overlay.scrollHeight<=overlay.clientHeight+1&&box.scrollHeight<=box.clientHeight+1&&box.scrollWidth<=box.clientWidth+1;
    // Legacy-save notices must not intercept the return or picture buttons.
    const reachable=[...box.querySelectorAll('button')].filter(b=>b.getClientRects().length&&win.getComputedStyle(b).visibility!=='hidden').every(b=>{
     const r=b.getBoundingClientRect();return b.contains(win.document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    });
    const ok=fits&&within&&separate&&reachable;
    rows.push({width,height,phase,ok,reachable,separate,fits,within,minW:Math.min(...rects.map(r=>r.w)),minH:Math.min(...rects.map(r=>r.h)),...(!ok?{rects}:{})});
   }
   hit('Start');inspect('guest');hit('Change');inspect('change');
   win.dispatchEvent(new win.Event('blur'));inspect('pause');tap(cards(0));
   for(let i=0;i<3;i++){
    if(i===1)inspect('second');
    tap(choose(false));inspect('hint'+i);
    tap(choose());inspect('pop'+i);tap(tools(1));
   }
   inspect('rainbow');tap(tools(0));inspect('again');hit('Home');
  }
  check(rows.every(r=>r.ok),'layout');out({passed:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}finally{frame.style.width='960px';frame.style.height='900px';}
};
$('dinoPreview').onclick=async()=>{
 const frame=$('game');
 try{
  const width=844,height=390;
  frame.style.width=width+'px';frame.style.height=height+'px';
  const v=await load(1,'boy'),{win,scene:o}=v,{el,hit,api,tap,choose,tools}=dinoUI(win);
  o.game.loop.stop();pump(v,5);
  for(const c of o.coins.getChildren().filter(c=>c.active).slice(0,2)){
   o.hero.body.reset(c.x,c.y);o.hero.setVelocity(0,0);pump(v,2);
  }
  o.hero.body.reset(425,390);o.hero.setVelocity(0,0);pump(v,48);
  const event=cloudControls(v);event('jump','pointerdown',76);event('jump','pointerup',76);pump(v,13);
  check(!!o.hatchling,'hatchling preview');
  const clearance=Math.hypot(o.hatchling.g.x-340,o.hatchling.g.y-270);
  check(clearance>62,'dino hidden under first flower');
  const shot=new Promise(resolve=>o.game.renderer.snapshot(resolve,'image/png'));pump(v,1);
  const dataUrl=(await shot).src;
  const r=await fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:'dino-stage',dataUrl})});check(r.ok,'stage preview');
  api.show('menuScreen');hit('Start');
  const snap=async name=>{
   const page=el('Screen').cloneNode(true);
   const css=await(await fetch(new URL('style.css?v=1153-r21',base))).text(),rule=css.slice(css.indexOf('/* Bubble valley.'));
   check(rule.includes('#dinoPanel'),'panel CSS');
   const style='*{box-sizing:border-box;animation:none!important;transition:none!important} [hidden]{display:none!important}#dinoScreen{font-family:system-ui;--visible-height:'+height+'px}'+rule+' #dinoScreen.active{position:relative;width:100%;height:100%}';
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%"><style>'+style+'</style>'+new XMLSerializer().serializeToString(page)+'</div></foreignObject></svg>';
   const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
   await image.decode();
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   canvas.getContext('2d').drawImage(image,0,0);
   const dataUrl=canvas.toDataURL('image/png');
   const res=await fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round21'},body:JSON.stringify({test:name,width,height,dataUrl})});
   check(res.ok,'snapshot');return name;
  };
  await snap('dino-ask');
  for(let i=0;i<3;i++){tap(choose());tap(tools(1));}
  check(api.dino.phase==='rainbow','album');await snap('dino-rainbow');
  out({passed:true,previews:3,clearance});
 }catch(e){out({passed:false,error:String(e),stack:e.stack});}
 finally{frame.style.width='960px';frame.style.height='900px';}
};

$('dinoHud').onclick=async()=>{
 const rows=[],frame=$('game');out({running:true});
 const sizes=[[320,568],[375,667],[568,320],[844,390],[768,1024],[1024,768]];
 try{
  for(let stage=1;stage<=4;stage++){
   const v=await load(stage,'girl',false),{win,scene:o}=v,doc=win.document,{api,el}=dinoUI(win);
   o.game.loop.stop();pump(v,3);
   const resize=async(width,height)=>{
    frame.style.width=width+'px';frame.style.height=height+'px';
    await until(()=>win.innerWidth===width&&win.innerHeight===height&&doc.documentElement.style.getPropertyValue('--visible-height')===height+'px');
    await pause(120);
   };
   const prefix=stage===1?'#gameScreen':'#stage2Screen';
   const host=doc.getElementById(stage===1?'game':'stage2Game');
   const buttons=[...doc.querySelectorAll(prefix+' .controls button')];
   const badge=()=>doc.querySelector(prefix+' .dino-hud');
   for(const phase of ['egg','hatched','menu']){
    if(phase==='hatched'){
     for(const c of o.coins.getChildren().filter(c=>c.active).slice(0,3-api.stageCoinCount(stage))){
      o.hero.body.reset(c.x,c.y);o.hero.setVelocity(0,0);pump(v,2);
     }
     check(o.hatchling,'HUD companion');await pause(1150);
    }
    if(phase==='menu'){api.show('menuScreen');o.game.step(performance.now(),16.67);}
    for(const [width,height]of sizes){
     await resize(width,height);
     if(phase==='menu')el('Start').scrollIntoView({block:'center'});
     const visible=phase==='menu'?[el('Start')]:buttons;
     const r=visible.map(b=>b.getBoundingClientRect());
     const fits=r.every(b=>b.x>=-1&&b.right<=width+1&&b.top>=-1&&b.bottom<=height+1&&b.height>=44&&b.width>=44);
     const hit=visible.every((b,i)=>b.contains(doc.elementFromPoint(r[i].x+r[i].width/2,r[i].y+r[i].height/2)));
     const good=phase==='menu'?el('Start').scrollWidth<=el('Start').clientWidth+1:
       badge()?.getBoundingClientRect().width>=20&&host.getBoundingClientRect().height>60&&host.getBoundingClientRect().bottom<r[0].top+1;
     const ok=fits&&hit&&good&&doc.documentElement.scrollWidth<=width+1;
     rows.push({stage,width,height,phase,ok,fits,hit,good,minH:Math.min(...r.map(x=>x.height)),...(!ok?{r,host:host.getBoundingClientRect(),page:doc.documentElement.scrollWidth}:{})});
    }
   }
  }
  check(rows.length===72&&rows.every(r=>r.ok),'HUD layout');
  out({passed:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}
 finally{frame.style.width='960px';frame.style.height='900px';}
};
