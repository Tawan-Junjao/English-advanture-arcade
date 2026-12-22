/* Browser-only fixtures on a dedicated loopback origin. */
'use strict';
if(location.origin!=='http://127.0.0.1:8788')throw Error('Requires isolated test origin');
function skyUI(win){
 const api=win.round21Test,doc=win.document,el=id=>doc.getElementById(id),session=()=>api.skyFlight;
 const press=(b,primary=true)=>b.dispatchEvent(new win.PointerEvent('pointerdown',{isPrimary:primary,pointerId:9,button:0,pointerType:'touch',bubbles:true,cancelable:true}));
 const hit=id=>press(el(id)),choices=()=>Array.from(el('skyTargets').querySelectorAll('button'));
 const right=()=>choices()[session().answer];
 const solve=async()=>{
  const s=session();
  for(let i=s.index;i<s.word.word.length;i++){
   check(s.phase==='choose'&&s.index===i,'order');
   check(!el('skyAnswer').textContent&&!el('skyFlight').textContent.includes(s.word.word.toUpperCase()),'early solution');
   const b=right();check(b.innerText.trim()===s.word.word[i].toUpperCase(),'letter');
   press(b);press(b);check(s.phase==='fly','flight lock');await until(()=>s.phase!=='fly');
   check(s.index===i+1,'double answer');
  }
  check(s.phase==='win'&&el('skyAnswer').textContent===s.word.word.toUpperCase(),'end');
 };
 return {api,doc,el,session,press,hit,choices,right,solve};
}
$('flight').onclick=async()=>{const rows=[];out({running:true});try{
 for(let stage=1;stage<=4;stage++){
  const character=stage%2?'boy':'girl',v=await load(stage,character),{scene:o,win}=v,{api,el,session,hit,press,choices,right,solve}=skyUI(win);
  const raw=localStorage.getItem(key),entry=stage===1?'skyStart1':'skyStartExtra',move=stage===1?'right':'stage2Right';
  hit(move);check(o.keys.right,'held');hit(entry);const s=session();
  check(s&&s.stage===stage&&o.modal&&o.physics.world.isPaused&&!o.keys.right,'physics');
  check(el('skyPilot').classList.contains('girl')===(character==='girl'),'pilot');
  const pos=[o.hero.x,o.hero.y,o.playground.platform.x],old=right();press(old,false);check(s.phase==='choose','secondary');
  press(choices()[1-s.answer]);check(s.misses===1&&right().classList.contains('hint'),'hint');
  hit('skyHint');press(old);check(s.phase==='choose','stale');
  hit('skyWord');hit('skyHear');press(right());win.dispatchEvent(new win.Event('blur'));
  await pause(1100);check(s.paused&&s.index===0&&!choices().length,'hidden landing');
  hit('skyResume');check(!s.paused&&s.index===1,'resume exactly once');await solve();
  check(o.skyBuddy&&!o.skyBuddy.star.body&&!o.skyBuddy.face.body,'decoration');
  check(JSON.stringify(pos)===JSON.stringify([o.hero.x,o.hero.y,o.playground.platform.x]),'position');
  const buddy=o.skyBuddy;hit('skyAgain');check(session().word!==s.word&&session().index===0,'rotation');
  press(right());hit('skyBack');await pause(1120);check(!session()&&!o.modal&&!o.physics.world.isPaused&&o.skyBuddy===buddy,'exit');
  check(o===api.scene&&o.hero.x===pos[0]&&o.hero.y===pos[1]&&!o.keys.right,'return position');
  check(o.skyBuddy.star.visible&&el('skyFlight').classList.contains('hidden'),'buddy');
  check(raw===localStorage.getItem(key),'unexpected save');
  rows.push({stage,character,word:s.word.word,physicsPaused:true,wrongHintStaleAndPause:true,exactPosition:true,oneBuddyWithoutBody:true,rawSaveUnchanged:true});
 }
 out({passed:true,syntheticPointers:true,realPhaser:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows})}
};
$('skySize').onclick=async()=>{const rows=[];out({running:true});try{
 const v=await load(4,'girl'),{win,scene}=v,{el,hit,doc,solve}=skyUI(win);
 const sizes=[[320,568],[375,667],[390,844],[568,320],[667,375],[844,390],[768,1024],[1024,768]];
 const inspect=async phase=>{
  for(const [width,height] of sizes){
   $('game').style.width=width+'px';$('game').style.height=height+'px';await pause(105);
   const controls=phase==='entry'?[el('skyStartExtra'),el('friendActionExtra')]:Array.from(el('skyPanel').querySelectorAll('button')).filter(b=>b.getClientRects().length);
   const rects=controls.map(b=>{const r=b.getBoundingClientRect();return {name:b.id||b.innerText,w:Math.round(r.width),h:Math.round(r.height),x:r.x,y:r.y,end:r.right,base:r.bottom,clip:b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1}});
   const fits=rects.length>=2&&rects.every(r=>r.w>=44&&r.h>=44&&r.x>=-1&&r.y>=-1&&r.end<=width+1&&r.base<=height+1&&!r.clip);
   const separate=rects.every((r,i)=>rects.slice(i+1).every(f=>r.end<=f.x+.5||f.end<=r.x+.5||r.base<=f.y+.5||f.base<=r.y+.5));
   const panel=el('skyPanel'),view=el('skyView'),within=phase==='entry'||(panel.scrollHeight<=panel.clientHeight+1&&panel.scrollWidth<=panel.clientWidth+1&&el('skyFlight').scrollHeight<=height+1&&view.clientHeight>=125);
   const ok=fits&&separate&&within&&win.innerWidth===width&&win.innerHeight===height;
   rows.push({width,height,phase,ok,fits,separate,within,buttonCount:controls.length,minWidth:Math.min(...rects.map(r=>r.w)),minHeight:Math.min(...rects.map(r=>r.h)),...(!ok?{rects,panel:[panel.clientWidth,panel.clientHeight,panel.scrollHeight],viewHeight:view.clientHeight}:{})});
  }
 };
 await inspect('entry');hit('skyStartExtra');await inspect('choose');hit('skyHint');await inspect('hint');
 win.dispatchEvent(new win.Event('blur'));await inspect('pause');hit('skyResume');await solve();await inspect('win');
 check(rows.every(r=>r.ok),'layout');out({passed:true,desktopFramesOnly:true,rows});
 }catch(e){out({passed:false,error:String(e),rows});}finally{$('game').style.width='960px';$('game').style.height='900px';}
};
