/* Round 20 checks. Test origin only. Never run against player data. */
'use strict';
if(location.origin!=='http://127.0.0.1:8787')throw Error('Requires isolated test origin');
function reefUI(v){
 const {win}=v,api=win.round20Test,d=win.document,el=id=>d.getElementById(id),s=()=>api.reef;
 const press=(b,primary=true)=>b.dispatchEvent(new win.PointerEvent('pointerdown',{pointerId:7,pointerType:'touch',button:0,bubbles:true,isPrimary:primary,cancelable:true}));
 const hit=id=>press(el('reef'+id)),pads=()=>[...el('reefBoard').querySelectorAll('button')],right=()=>pads()[s().options.indexOf(s().words[s().index])];
 api.show('menuScreen');win.scrollTo(0,0);
 const answer=()=>{const i=s().index,word=s().words[i].word.toUpperCase(),b=right();
  check(!el('reefScreen').textContent.includes(word),'early word');
  press(b);press(b);check(s().phase==='found'&&el('reefBoard').textContent.includes(word),'completed word');
  hit('Next');check(s().index===i+1,'one step');};
 return {d,el,s,press,hit,pads,right,answer};
}
$('reef').onclick=async()=>{
 const rows=[];out({running:true});
 try{
  for(let stage=1;stage<=4;stage++){
   const v=await load(stage,stage%2?'boy':'girl'),{win,raw}=v,{s,hit,right,pads,press,answer,el}=reefUI(v);
   const notes=[],C=win.AudioContext||win.webkitAudioContext,orig=C.prototype.createOscillator;
   // Observe actual browser oscillators returned by the existing context on this test frame only.
   C.prototype.createOscillator=function(){const osc=orig.call(this),start=osc.start.bind(osc);
    osc.start=(...args)=>{notes.push({frequency:Math.round(osc.frequency.value*100)/100,context:this.state});return start(...args);};return osc;};
   hit('Start');const old=right();press(old,false);check(s().phase==='listen','secondary');
   press(pads().find(b=>b!==old));check(right().classList.contains('guide'),'hint');press(old);check(s().phase==='listen','stale');
   hit('Mode');check(s().letter,'letter toggle');hit('Hear');hit('Hint');
   const words=s().words.map(w=>w.word);answer();answer();answer();check(s().phase==='band','band');
   for(const i of [0,2,1,2]){press(pads()[i]);await pause(65);}
   hit('Undo');check(s().notes.join('')==='021','undo');hit('Guide');
   const pattern=[...s().pattern];for(const n of pattern){check(pads()[n].classList.contains('guide'),'guide');press(pads()[n]);}
   check(s().notes.join()===pattern.join(),'guided sequence');
   hit('Guide');check(s().notes.join('')==='021','restore melody');const start=notes.length;
   hit('Play');await until(()=>s().phase==='band');
   const melody=notes.slice(start);check(melody.map(x=>x.frequency).join()==='261.63,392,329.63'&&melody.every(x=>x.context==='running'),'real Web Audio melody '+JSON.stringify(melody));
   hit('Play');await pause(80);win.dispatchEvent(new win.Event('blur'));const count=notes.length;await pause(610);
   check(s().paused&&s().phase==='band'&&notes.length===count&&!s().tone,'pause');
   hit('Resume');hit('Play');hit('Play');check(s().phase==='band'&&!s().tone,'manual stop');
   hit('Again');check(s().words.every(x=>!words.includes(x.word)),'rotation');answer();answer();answer();press(pads()[1]);press(pads()[0]);hit('Play');hit('Home');
   const ended=notes.length;await pause(580);check(!s()&&ended===notes.length&&raw===localStorage.getItem(key),'no leak/save');
   C.prototype.createOscillator=orig;el('continueBtn').click();await until(()=>win.round20Test.scene?.hero?.body?.blocked.down);
   check(win.round20Test.state.stage===stage&&raw===localStorage.getItem(key),'Continue stage and save');
   rows.push({stage,words,pattern,melody,realOscillators:notes.length,hintAndStale:true,guideAndRestore:true,pauseAndStop:true,continueAndSaveUnchanged:true});
  }
  out({passed:true,realPhaser:true,syntheticPointers:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows})}
};
$('reefSize').onclick=async()=>{
 const rows=[];out({running:true});
 try{
  const v=await load(1),{win}=v,{el,hit,s,pads,answer,press}=reefUI(v);
  const sizes=[[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[667,375],[844,390],[812,320],[768,1024],[1024,768],[960,540]];
  async function inspect(phase){
   for(const [width,height] of sizes){
    const frame=$('game');frame.style.width=width+'px';frame.style.height=height+'px';win.scrollTo(0,0);
    // Edge may coalesce resize events. Wait for the game to observe the new viewport
    // before checking it. Never synthesize the event or write the CSS variable.
    await until(()=>win.innerWidth===width&&win.innerHeight===height&&
      win.document.documentElement.style.getPropertyValue('--visible-height')===height+'px');
    await pause(60);
    const entry=phase==='menu',buttons=entry?['playBtn','continueBtn','reefStart','wingsStart'].map(el):Array.from(el('reefPanel').querySelectorAll('button')).filter(b=>b.getClientRects().length);
    const rects=buttons.map(b=>{const r=b.getBoundingClientRect();return {label:b.id||b.getAttribute('aria-label'),w:r.width,h:r.height,x:r.x,y:r.y,right:r.right,bottom:r.bottom,clip:b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1};});
    const fits=rects.length>=2&&rects.every(r=>r.w>=44&&r.h>=44&&r.x>=-1&&r.y>=-1&&r.right<=width+1&&r.bottom<=height+1&&!r.clip);
    const separate=rects.every((r,i)=>rects.slice(i+1).every(x=>r.right<=x.x+.5||x.right<=r.x+.5||r.bottom<=x.y+.5||x.bottom<=r.y+.5));
    const p=el('reefPanel'),within=entry?win.document.documentElement.scrollWidth<=width+1:p.scrollWidth<=p.clientWidth+1&&p.getBoundingClientRect().bottom<=height+1;
    const ok=fits&&separate&&within&&win.innerWidth===width&&win.innerHeight===height;
    rows.push({phase,width,height,ok,fits,separate,within,minW:Math.min(...rects.map(r=>r.w)),minH:Math.min(...rects.map(r=>r.h)),...(!ok?{rects,bottom:p.getBoundingClientRect().bottom}:{})});
   }
  }
  await inspect('menu');hit('Start');await inspect('word');answer();hit('Mode');hit('Hint');await inspect('hint');
  press(pads()[s().options.indexOf(s().words[1])]);await inspect('found');hit('Next');answer();
  press(pads()[1]);await inspect('music');hit('Guide');await inspect('guide');win.dispatchEvent(new win.Event('blur'));await inspect('paused');
  check(rows.every(x=>x.ok),'layout');out({passed:true,desktopFramesOnly:true,rows});
 }catch(e){out({passed:false,error:String(e),stack:e.stack,rows})}finally{$('game').style.width='960px';$('game').style.height='900px';}
};
