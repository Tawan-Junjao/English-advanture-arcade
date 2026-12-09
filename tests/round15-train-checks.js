/* Test-only browser checks. Uses isolated fixture and in-memory audit hooks. */
async function trainLoad(stage=1){
 const v=await load(stage,'girl',false);v.scene.game.loop.stop();
 const data=JSON.parse(localStorage.getItem(key));data.adventure.rewards.push('stage1.friend.rescued','stage3.flower.2');localStorage.setItem(key,JSON.stringify(data));
 const next=await load(stage,'girl',false,true);next.scene.game.loop.stop();next.win.round15Test.show('menuScreen');
 return next;
}
$('train').onclick=async()=>{const rows=[];try{
 for(const stage of [1,2,3,4]){
  const {win}=await trainLoad(stage),doc=win.document,api=win.round15Test,raw=localStorage.getItem(key),press=id=>tap(win,doc.getElementById(id));
  press('trainStart');const first=api.trainSession.words.map(w=>w.word);
  check(doc.getElementById('trainPassengers').textContent.includes('🐱'),'rescued companion absent');
  let stale;
  for(let i=0;i<3;i++){
   const s=api.trainSession,buttons=[...doc.querySelectorAll('#trainChoices button')];
   check(buttons.length===(i===0?2:3),'choice count');
   check(!doc.getElementById('trainScreen').textContent.toLowerCase().includes(s.words[i].word),'written answer exposed');
   const wrong=s.options.findIndex(w=>w!==s.words[i]);tap(win,buttons[wrong]);check(s.answers.length===i,'wrong cargo');
   press('trainHint');check(doc.querySelectorAll('#trainChoices .hinted').length===1,'hint missing');
   if(i===0){
    win.dispatchEvent(new win.Event('blur'));check(s.paused,'background did not pause');
    const frozen=localStorage.getItem(key);press('trainNext');check(s.index===0&&localStorage.getItem(key)===frozen,'paused action');
    press('trainResume');check(!s.paused,'resume failed');
   }
   const correct=doc.querySelectorAll('#trainChoices button')[s.options.indexOf(s.words[i])];tap(win,correct);tap(win,correct);
   check(s.answers.length===i+1&&s.phase==='correct','duplicate cargo or answer');
   if(stale)tap(win,stale);stale=correct;await pause(150);check(s.phase==='correct','auto next');
   press('trainNext');
  }
  check(api.trainSession.phase==='ready','missing departure choice');press('trainNext');check(api.trainSession.phase==='done','not done');
  check(doc.querySelectorAll('.train-wagon.loaded').length===3,'cargo missing');
  win.dispatchEvent(new win.Event('blur'));check(!doc.getElementById('wordTrain').classList.contains('departing'),'motion remains after blur');
  press('trainAgain');check(api.trainSession.words.map(w=>w.word).join()!==first.join(),'same next trip');
  tap(win,stale);check(api.trainSession.answers.length===0,'old session callback');
  press('trainHome');check(!api.trainSession,'trip leaked');
  check(localStorage.getItem(key)===raw,'train changed raw save');
  doc.getElementById('continueBtn').click();await until(()=>api.scene?.hero?.body);api.scene.game.loop.stop();
  check(api.state.stage===stage&&api.scene.playground,'continue lost original world');
  check(localStorage.getItem(key)===raw,'continue changed raw save');
  rows.push({stage,words:first,wrongHintAndPausePassed:true,staleAndDoubleTapPassed:true,trainAndContinueRawSaveUnchanged:true});
 }
 out({passed:true,syntheticPointers:true,realBrowserDOM:true,rows});
 }catch(e){out({passed:false,error:String(e),rows});}
};
$('trainLayout').onclick=async()=>{const rows=[];try{
 for(const [width,height]of [[375,667],[667,375],[768,1024],[320,568]]){
  $('game').style.width=width+'px';$('game').style.height=height+'px';
  const {win}=await trainLoad(),doc=win.document;tap(win,doc.getElementById('trainStart'));
  for(let i=0;i<3;i++){
   const s=win.round15Test.trainSession,choices=[...doc.querySelectorAll('#trainChoices button')];
   doc.getElementById('trainChoices').scrollIntoView({block:'center'});await pause(80);
   const rects=choices.map(b=>{const r=b.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};});
   check(rects.every(r=>r.w>=70&&r.h>=70&&r.x>=0&&r.right<=width+1&&r.y>=0&&r.bottom<=height+1),'choice clipped or too small');
   check(doc.documentElement.scrollWidth<=width,'horizontal overflow');
   rows.push({width,height,question:i+1,rects,passed:true});
   tap(win,choices[s.options.indexOf(s.words[i])]);tap(win,doc.getElementById('trainNext'));
  }
  tap(win,doc.getElementById('trainNext'));check(!doc.getElementById('trainAgain').hidden,'summary action absent');
 }
 $('game').style.width='960px';$('game').style.height='900px';out({passed:true,desktopIframeViewportsOnly:true,rows});
 }catch(e){out({passed:false,error:String(e),rows});}
};
$('trainPreview').onclick=async()=>{try{
 const {win}=await trainLoad(),doc=win.document;tap(win,doc.getElementById('trainStart'));
 const s=win.round15Test.trainSession;tap(win,doc.querySelectorAll('#trainChoices button')[s.options.indexOf(s.words[0])]);tap(win,doc.getElementById('trainNext'));
 doc.getElementById('trainScreen').scrollIntoView({block:'start'});out({preview:true,rawSave:localStorage.getItem(key)});
 }catch(e){out({error:String(e)});}};

