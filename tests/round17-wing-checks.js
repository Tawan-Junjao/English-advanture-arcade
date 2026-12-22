/* Local fixture only. Exercise the same DOM handlers used by touch input. */
'use strict';
if(location.origin!=='http://127.0.0.1:8784')throw Error('Local fixture port only');
function wingsUI(win){
 const api=win.round17Test,doc=win.document,by=id=>doc.getElementById(id);
 const press=(b,primary=true)=>b.dispatchEvent(new win.PointerEvent('pointerdown',{isPrimary:primary,pointerId:4,pointerType:'touch',button:0,bubbles:true,cancelable:true}));
 const hit=id=>press(by(id)),cards=()=>[...by('wingsCards').querySelectorAll('button')];
 const pair=w=>[api.wingSession.cards.indexOf(w),api.wingSession.cards.lastIndexOf(w)];
 const solve=()=>{for(const w of api.wingSession.words)if(!api.wingSession.matched.includes(w)){for(const i of pair(w))press(cards()[i]);}};
 return {doc,api,by,press,hit,cards,pair,solve};
}
$('wings').onclick=async()=>{
 const rows=[];out({running:true});try{
 for(const stage of [1,2,3,4]){
  const {win}=await trainLoad(stage),{doc,api,by,press,hit,cards,pair,solve}=wingsUI(win),raw=localStorage.getItem(key);
  hit('wingsStart');const s=api.wingSession,words=s.words.map(w=>w.word),[a,b]=pair(s.words[0]),[c]=pair(s.words[1]);
  check(cards().length===4&&!s.covered,'beginner board');
  hit('wingsMode');check(!by('wingsCards').querySelector('svg'),'covered picture');
  const stale=cards()[b];press(cards()[a],false);check(s.first===null,'secondary pointer');
  press(cards()[a]);press(cards()[a]);press(stale);check(s.first===a&&!s.matched.length,'stale/same card counted');
  press(cards()[c]);check(s.miss===c,'wrong first pair');hit('wingsHint');
  check(doc.querySelectorAll('.wing-card.glow').length===2,'hint count');
  check(!by('wingsScreen').textContent.includes(words[0].toUpperCase()),'answer shown early');
  win.dispatchEvent(new win.Event('blur'));check(s.paused&&by('wingsCards').hidden,'hidden general');
  hit('wingsMore');check(s===api.wingSession,'paused new set');hit('wingsPause');
  press(cards()[b]);check(s.matched.length===1&&by('wingsCards').textContent.includes(words[0].toUpperCase()),'first pair lost');
  solve();check(s.phase==='ready','board not ready');hit('wingsRelease');
  const flower=by('wingsFlowers').querySelector('button');press(flower);check(s.landing===0,'flower not chosen');
  hit('wingsMore');press(flower);check(api.wingSession.landing===null&&cards().length===6,'old flower or size');
  hit('wingsMode');solve();hit('wingsRelease');
  for(const [i,item] of [...by('wingsFlowers').querySelectorAll('button')].entries()){
   press(item);check(api.wingSession.landing===i&&by('wingsPrompt').textContent.startsWith(api.wingSession.matched[i].word.toUpperCase()),'flower word wrong');
  }
  hit('wingsHome');check(!api.wingSession&&raw===localStorage.getItem(key),'visit changed save');
  by('continueBtn').click();await until(()=>api.scene?.hero?.body);api.scene.game.loop.stop();
  check(api.state.stage===stage&&api.scene.playground&&raw===localStorage.getItem(key),'Continue lost save or stage');
  rows.push({stage,words,coveredAndVisible:true,twoAndThreePairs:true,staleAndPause:true,wrongAndHint:true,flowerVisit:true,rawSaveAfterContinueUnchanged:true});
 }
 out({passed:true,syntheticPointerEvents:true,rows});
 }catch(e){out({passed:false,error:e.message,stack:e.stack,rows});}
};
$('wingSizes').onclick=async()=>{
 const rows=[];out({running:true});try{
 const {win}=await trainLoad(),{doc,api,by,hit,solve}=wingsUI(win);
 const sizes=[[320,568],[375,667],[390,844],[568,320],[667,375],[844,390],[768,1024],[1024,768]];
 const inspect=async phase=>{
  for(const [width,height] of sizes){
   $('game').style.width=width+'px';$('game').style.height=height+'px';await pause(100);
   const visible=[...by('wingsScreen').querySelectorAll('button')].filter(b=>b.getClientRects().length);
   const rects=visible.map(b=>({id:b.id||b.className,w:b.offsetWidth,h:b.offsetHeight,x:b.getBoundingClientRect().x,right:b.getBoundingClientRect().right}));
   const fits=rects.every(r=>r.w>=44&&r.h>=44&&r.x>=-1&&r.right<=width+1);
   const noOverlap=visible.every((b,i)=>visible.slice(i+1).every(c=>{
    const r=b.getBoundingClientRect(),t=c.getBoundingClientRect();return r.right<=t.left+.5||r.left>=t.right-.5||r.bottom<=t.top+.5||r.top>=t.bottom-.5;
   }));
   const access=visible.every(b=>{const r=b.getBoundingClientRect();return r.top>=-1&&r.bottom<=height+1;});
   const noClip=visible.every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1);
   rows.push({width,height,phase,buttons:visible.length,minWidth:Math.min(...rects.map(r=>r.w)),minHeight:Math.min(...rects.map(r=>r.h)),contentHeight:doc.documentElement.scrollHeight,actualViewport:[win.innerWidth,win.innerHeight],fits,noOverlap,access,noClip,overflow:doc.documentElement.scrollWidth-width,...(!fits||!noClip||!access?{rects}:{})});
  }
 };
 hit('wingsStart');await inspect('2 pairs');solve();hit('wingsRelease');await inspect('2 flowers');
 hit('wingsMore');await inspect('3 pairs');solve();await inspect('3 matched');hit('wingsRelease');await inspect('3 flowers');
 check(rows.every(r=>r.fits&&r.noOverlap&&r.access&&r.noClip&&r.overflow<=0&&r.contentHeight<=r.height&&r.actualViewport[0]===r.width&&r.actualViewport[1]===r.height),'size/overflow/scroll check failed');
 out({passed:true,desktopFramesOnly:true,rows});
 }catch(e){out({passed:false,error:e.message,rows});}
 finally{$('game').style.width='960px';$('game').style.height='900px';}
};
