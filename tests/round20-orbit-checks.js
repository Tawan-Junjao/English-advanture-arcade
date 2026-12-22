/* Round 20 — localhost only, QA hooks are inserted in memory by the test page. */
'use strict';
if(location.origin!=='http://127.0.0.1:8787')throw Error('Local test port required');
function orbitUI(win){
 const api=win.round20Test,el=id=>win.document.getElementById('orbit'+id),session=()=>api.orbit;
 const fire=(b,type,id=4,point={},primary=true)=>b.dispatchEvent(new win.PointerEvent(type,{pointerId:id,isPrimary:primary,pointerType:'touch',bubbles:true,cancelable:true,button:0,...point}));
 const tap=b=>{fire(b,'pointerdown');fire(b,'pointerup');};
 const hit=id=>tap(el(id)),cards=()=>[...el('Choices').querySelectorAll('button')];
 const choose=(right=true)=>cards()[session().options.findIndex(x=>(x===session().words[session().index])===right)];
 const touch=(type,id=4)=>{const box=el('Star').getBoundingClientRect();fire(el('Map'),type,id,{clientX:box.x+box.width/2,clientY:box.y+box.height/2});};
 return {api,el,session,fire,hit,tap,cards,choose,touch};
}
$('orbit').onclick=async()=>{
 const rows=[];out({running:true});
 try{
  for(let stage=1;stage<=4;stage++){
   const {win,raw}=await load(stage,stage%2?'boy':'girl'),{api,el,session,hit,tap,cards,choose,fire,touch}=orbitUI(win);
   api.show('menuScreen');hit('Start');const words=[];
   for(const n of [0,1,2,3]){
    for(const i of [0,1,2]){
     const q=session(),w=q.words[i].word,pts=api.ORBIT_PATHS[w];
     check(q.index===i&&q.phase==='choose'&&cards().length===(i?3:2),'question');
     const stale=choose();fire(stale,'pointerdown',2,{},false);tap(choose(false));tap(stale);
     check(q.phase==='choose'&&q.hint&&el('Prize').hidden&&el('Spell').hidden,'hint and stale button');
     hit('Hear');tap(choose());check(q.phase==='draw'&&el('Prize').hidden,'draw without solution');
     touch('pointerdown');touch('pointermove',6);check(q.count===1,'single pointer');
     if(i===0){
      win.dispatchEvent(new win.Event('blur'));hit('Help');check(q.paused&&q.count===1&&q.drag===null,'freeze');
      hit('Resume');touch('pointerdown');check(!q.paused&&q.count===2,'resume');
     }else if(i===1){
      touch('pointercancel');touch('pointermove');check(q.count===1&&q.drag===null,'cancel');
     }
     for(let j=q.count;j<pts.length;j++){
      if(i===1)hit('Star');else touch('pointermove');
      check(q.count===j+1,'point '+j+' '+w);
     }
     touch('pointerup');check(q.phase==='prize'&&el('Word').textContent===w.toUpperCase()&&q.drag===null,'prize');
     words.push(w);hit('Spell');hit('Next');
    }
    check(session().phase==='gallery'&&cards().length===3,'gallery');
    cards().forEach((b,i)=>{tap(cards()[i]);check(session().highlight===session().words[i],'album');});
    if(n!==3)hit('Next');
   }
   check(new Set(words.slice(0,10)).size===10,'all words');hit('Home');
   check(!session()&&localStorage.getItem(key)===raw,'raw save after 4 trips');
   win.document.getElementById('continueBtn').click();await until(()=>api.scene?.hero?.body?.blocked.down);
   check(api.state.stage===stage&&localStorage.getItem(key)===raw,'continue');
   rows.push({stage,words,oldButtonsAndHint:true,cancelAndPause:true,dragAndTap:true,album:true,rawSaveAfterContinueUnchanged:true});
  }
  out({passed:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}
};
$('orbitSize').onclick=async()=>{
 const rows=[],frame=$('game');out({running:true});
 try{
  const {win}=await load(1),{api,el,hit,tap,choose,session}=orbitUI(win);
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
   hit('Start');inspect('choose2');hit('Help');inspect('hint');tap(choose());
   win.dispatchEvent(new win.Event('blur'));inspect('pause');hit('Resume');
   for(let i=0;i<3;i++){
    if(i>0){if(i===1)inspect('choose3');tap(choose());}
    for(const point of api.ORBIT_PATHS[session().words[i].word]){
     inspect('trace-'+session().words[i].word+'-'+session().count);hit('Help');
    }
    inspect('prize'+i);hit('Next');
   }
   inspect('gallery');tap(el('Choices').querySelector('button'));inspect('album');hit('Home');
  }
  check(rows.every(r=>r.ok),'layout');out({passed:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows});}finally{frame.style.width='960px';frame.style.height='900px';}
};
// Export just the activity panel from a local fixture, using the browser's SVG renderer.
// This visual regression image omits browser controls. It is not a device screenshot.
$('orbitPreview').onclick=async()=>{
 const frame=$('game');
 try{
  const width=844,height=390;
  frame.style.width=width+'px';frame.style.height=height+'px';
  const {win}=await load(1),{el,hit,api,tap,choose}=orbitUI(win);
  api.show('menuScreen');hit('Start');tap(choose());hit('Star');hit('Star');hit('Star');
  check(api.orbit.count===3,'preview progress');
  const snap=async name=>{
   const page=el('Screen').cloneNode(true);
   const css=await(await fetch(new URL('style.css?v=1153-r20',base))).text(),rule=css.slice(css.indexOf('/* Moonlit studio.'));
   check(rule.includes('#orbitPanel'),'panel CSS');
   const style='*{box-sizing:border-box;animation:none!important;transition:none!important} [hidden]{display:none!important}#orbitScreen{font-family:system-ui;--visible-height:'+height+'px}'+rule+' #orbitScreen.active{position:relative;width:100%;height:100%}';
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%"><style>'+style+'</style>'+new XMLSerializer().serializeToString(page)+'</div></foreignObject></svg>';
   const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
   await image.decode();
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   canvas.getContext('2d').drawImage(image,0,0);
   const dataUrl=canvas.toDataURL('image/png');
   const res=await fetch('/_test/result',{method:'POST',headers:{'Content-Type':'application/json','x-arcade-test':'round20'},body:JSON.stringify({test:name,width,height,dataUrl})});
   check(res.ok,'snapshot');return name;
  };
  const draw=await snap('orbit-draw');
  for(let i=0;i<3;i++){
   if(i)tap(choose());
   for(let n=0;n<7&&api.orbit.phase==='draw';n++)hit('Help');
   check(api.orbit.phase==='prize','prize');hit('Next');
  }
  check(api.orbit.phase==='gallery','gallery');
  tap(el('Choices').querySelectorAll('button')[1]);
  const gallery=await snap('orbit-gallery');
  out({passed:true,draw,gallery});
 }catch(e){out({passed:false,error:String(e),stack:e.stack});}
 finally{frame.style.width='960px';frame.style.height='900px';}
};



// Recheck the final activity, real button hit testing and offline cache after a CSS rebuild.
$('orbitFinal').onclick=async()=>{
 const done=[],button=$('orbitFinal');button.disabled=true;
 try{
  for(const name of ['inspect','orbitSize','orbit','orbitPreview','gap','cancel','offlineAudio']){
   $('suiteStatus').textContent=JSON.stringify({current:name,done});testName=name;$('result').textContent='{}';
   await $(name).onclick();
   const data=JSON.parse($('result').textContent);
   const ok=!!(data.passed||data.matching===64&&data.release==='1153-r20-b14e490469192f09'||data.cancelled&&data.primaryStarts===1);
   done.push({name,ok});if(!ok)break;
  }
  $('suiteStatus').textContent=JSON.stringify(done);testName='orbitFinal';out({passed:done.length===7&&done.every(d=>d.ok),done});
 }catch(e){testName='orbitFinal';out({passed:false,error:String(e),done});}finally{button.disabled=false;}
};
