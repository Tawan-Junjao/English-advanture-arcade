const {test}=require('node:test'),assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs');
const Store=require('../save-store.js'),KEY=Store.KEY;
const start=(stage=1,seed={})=>{const h=sandbox({...Store.defaults(),...seed,stage});h.els.get('continueBtn').onclick();return {h,s:stage===1?h.a.scene:h.a.stage2Scene};};
const collect=(s,c)=>s.overlaps.find(x=>x.b===s.coins).cb(s.hero,c);
const plain=x=>JSON.parse(JSON.stringify(x));
for(const stage of [1,2,3,4])test('stage '+stage+' optional three-coin goal is derived, saved once and pays no extra bonus',()=>{
  const {h,s}=start(stage,{coins:17,stars:5,custom:{keep:true}}),coins=s.coins.items.slice(0,3);
  for(const c of coins){collect(s,c);collect(s,c);}
  assert.equal(h.a.stageCoinCount(stage),3);assert.equal(h.a.state.coins,20);assert.equal(h.a.state.stars,5);
  assert.match(h.els.get(stage===1?'adventureGoal':'extraStageSubtitle').innerHTML,/เก็บครบแล้ว/);
  assert.equal(h.els.get('pickupFeedback').textContent,'เก็บครบ 3 เหรียญแล้ว! 🌟');
  const raw=h.storage.get(KEY),reload=sandbox(raw);assert.equal(reload.a.stageCoinCount(stage),3);assert.equal(reload.storage.get(KEY),raw);
  assert.deepEqual(plain(reload.a.state.custom),{keep:true});assert.equal(reload.a.state.coins,20);
  h.a.show('menuScreen');assert.equal(h.els.get('pickupFeedback').hidden,true);assert.equal(h.timers.size,0);
});
test('goal counts only this stage coin IDs and never infers them from old totals or chests',()=>{
 const {h}=start(1,{coins:999,chestsOpened:7,adventure:{version:1,run:1,rewards:['stage1.coin.350','stage2.coin.300','stage1.chest','stage1.coin.bad']}});
 assert.equal(h.a.stageCoinCount(1),1);assert.equal(h.a.stageCoinCount(2),1);
 const old=sandbox({coins:500,stage:3,chestsOpened:2});assert.equal(old.a.stageCoinCount(1),0);assert.equal(old.a.stageCoinCount(3),0);
});
test('old progress earns known stage stamps without writing or changing the save',()=>{
 const raw=JSON.stringify({stage:3,coins:60,stars:9,unknown:'keep'}),h=sandbox(raw);
 assert.equal((h.els.get('adventureTrail').innerHTML.match(/trail-stop earned/g)||[]).length,2);
 assert.equal((h.els.get('adventureTrail').innerHTML.match(/aria-current="step"/g)||[]).length,1);
 h.a.renderTrail();assert.equal(h.storage.get(KEY),raw);assert.equal(h.a.state.unknown,'keep');
});
test('finishing without optional coins still advances and the stamp survives reload',()=>{
 const {h,s}=start(2);assert.equal(h.a.stageCoinCount(2),0);s.finishStage();h.advance(1100);h.a.show('menuScreen');
 assert.equal(h.a.state.stage,3);assert.equal(h.a.state.stars,3);assert.match(h.els.get('adventureTrail').innerHTML,/trail-stop earned/);
 const reloaded=sandbox(h.storage.get(KEY));assert.match(reloaded.els.get('adventureTrail').innerHTML,/trail-stop earned/);
});
test('replay clears only the current-run goal and stamps while learning stays',()=>{
 const {h}=start(5,{coins:30,words:8,unlocked:['cat','dog'],mastery:{cat:80},adventure:{version:1,run:2,rewards:['stage1.coin.350','stage1.finish','stage4.finish'],unknown:'keep'}});
 h.els.get('replayBtn').onclick();h.girl.onclick();h.a.show('menuScreen');
 assert.equal(h.a.stageCoinCount(1),0);assert.equal((h.els.get('adventureTrail').innerHTML.match(/trail-stop earned/g)||[]).length,0);
 assert.equal(h.a.state.coins,30);assert.equal(h.a.state.words,8);assert.equal(h.a.state.mastery.cat,80);assert.equal(h.a.state.adventure.unknown,'keep');
});
test('coin celebration does not hide a failed save or duplicate its in-memory award',()=>{
 const opts={},h=sandbox({...Store.defaults(),coins:4},opts);h.els.get('continueBtn').onclick();const raw=h.storage.get(KEY),s=h.a.scene;opts.storageError=true;
 for(const coin of s.coins.items.slice(0,3))collect(s,coin);
 assert.equal(h.storage.get(KEY),raw);assert.equal(h.a.state.coins,7);assert.equal(h.els.get('saveNotice').hidden,false);
 opts.storageError=false;assert.equal(h.a.save(),true);assert.equal(sandbox(h.storage.get(KEY)).a.stageCoinCount(1),3);
});
for(const stage of [1,2,3,4]){
 test('stage '+stage+' accepts a tap 80ms after walking off a ledge',()=>{
  const {h,s}=start(stage);s.update();s.hero.body.blocked.down=false;h.advance(80);s.update();h.a.jumpAssistStep(s,stage,true);assert.equal(s.hero.vy,-620);
 });
 test('stage '+stage+' rejects late air jumps but buffers a fresh tap until landing',()=>{
  const {h,s}=start(stage);s.update();s.hero.body.blocked.down=false;h.advance(101);s.update();h.a.jumpAssistStep(s,stage,true);assert.notEqual(s.hero.vy,-620);
  h.advance(80);s.hero.body.blocked.down=true;s.update();assert.equal(s.hero.vy,-620);
 });
 test('stage '+stage+' expires the early-tap window and prevents double air jumps',()=>{
  const {h,s}=start(stage);s.hero.body.blocked.down=false;h.a.jumpAssistStep(s,stage,true);h.advance(141);s.hero.body.blocked.down=true;s.update();assert.notEqual(s.hero.vy,-620);
  h.a.jumpAssistStep(s,stage,true);assert.equal(s.hero.vy,-620);s.hero.vy=0;s.hero.body.blocked.down=false;s.update();h.a.jumpAssistStep(s,stage,true);assert.equal(s.hero.vy,0);
 });
}
test('jump tolerance has exact 100ms and 140ms boundaries',()=>{
 const {h,s}=start(1);s.update();s.hero.body.blocked.down=false;h.advance(100);h.a.jumpAssistStep(s,1,true);assert.equal(s.hero.vy,-620);
 const second=start(1);second.s.hero.body.blocked.down=false;second.h.a.jumpAssistStep(second.s,1,true);second.h.advance(140);second.s.hero.body.blocked.down=true;second.s.update();assert.equal(second.s.hero.vy,-620);
});
for(const event of ['blur','pagehide','visibilitychange'])test(event+' discards pending jumps and pickup effects',()=>{
 const {h,s}=start(1);collect(s,s.coins.items[0]);s.hero.body.blocked.down=false;h.a.jumpAssistStep(s,1,true);
 if(event==='visibilitychange'){h.document.hidden=true;h.documentEvents[event].forEach(f=>f());h.document.hidden=false;}else h.windowEvents[event].forEach(f=>f());
 s.hero.body.blocked.down=true;s.update();assert.notEqual(s.hero.vy,-620);assert.equal(h.els.get('pickupFeedback').hidden,true);
});
test('modal and stale scene cannot request a jump',()=>{
 const {h,s}=start(1);s.modal=true;h.a.jumpAssistStep(s,1,true);assert.notEqual(s.hero.vy,-620);s.modal=false;h.a.show('menuScreen');h.a.jumpAssistStep(s,1,true);assert.notEqual(s.hero.vy,-620);
});
const beginReview=(unlocked=['cat','dog','fish','apple'])=>{const h=sandbox({unlocked,mastery:{cat:20},custom:{keep:true}});h.a.show('bookScreen');h.a.startBookReview();return h;};
const answer=(h,correct)=>{const w=h.a.reviewWord.word,b=h.els.get('reviewChoices').children.find(x=>(x.dataset.word===w)===correct);b.onclick();return b;};
test('review is at most three distinct words and stops without auto-starting another set',()=>{
 const h=beginReview(),queue=plain(h.a.reviewSession.queue).map(w=>w.word);assert.equal(queue.length,3);assert.equal(new Set(queue).size,3);
 const old=[];for(const ok of [true,false,true]){old.push(answer(h,ok));h.advance(900);}
 assert.equal(h.a.reviewWord,null);assert.equal(h.a.state.reviewTotal,3);assert.equal(h.a.state.reviewCorrect,2);
 assert.equal(h.els.get('reviewAgain').hidden,false);assert.equal(h.els.get('reviewRest').hidden,false);assert.equal(h.els.get('reviewHear').disabled,true);assert.match(h.els.get('reviewMessage').textContent,/2 \/ 3/);
 const raw=h.storage.get(KEY);old.forEach(b=>b.onclick());h.advance(10000);assert.equal(h.storage.get(KEY),raw);assert.equal(h.timers.size,0);
});
test('only two unlocked words make a two-question set without repeats',()=>{
 const h=beginReview(['cat','dog']);assert.equal(h.a.reviewSession.queue.length,2);answer(h,true);h.advance(900);answer(h,true);h.advance(900);assert.equal(h.a.state.reviewTotal,2);assert.equal(h.a.reviewWord,null);
});
test('explicit review-again starts a fresh small set and rest leaves no delayed work',()=>{
 const h=beginReview();for(let i=0;i<3;i++){answer(h,true);h.advance(900);}h.els.get('reviewAgain').onclick();assert.equal(h.a.reviewSession.done,0);assert.equal(h.els.get('reviewAgain').hidden,true);assert.equal(h.a.state.reviewTotal,3);
 answer(h,true);h.els.get('reviewRest').onclick();const raw=h.storage.get(KEY);h.advance(5000);assert.equal(h.storage.get(KEY),raw);assert.equal(h.timers.size,0);assert(h.els.get('reviewModal').classList.contains('hidden'));
});
test('leaving a completed review prevents its old again button from reopening elsewhere',()=>{
 const h=beginReview();for(let i=0;i<3;i++){answer(h,true);h.advance(900);}h.a.show('menuScreen');h.els.get('reviewAgain').onclick();assert(h.els.get('reviewModal').classList.contains('hidden'));assert.equal(h.a.currentScreen,'menuScreen');
 h.a.show('bookScreen');h.els.get('reviewAgain').onclick();assert(h.els.get('reviewModal').classList.contains('hidden'));
});
test('summary hides question-only controls and restores them for a new set',()=>{
 const h=beginReview();for(let i=0;i<3;i++){answer(h,true);h.advance(900);}
 assert.equal(h.els.get('reviewHear').hidden,true);assert.equal(h.els.get('reviewInstruction').hidden,true);
 h.els.get('reviewAgain').onclick();assert.equal(h.els.get('reviewHear').hidden,false);assert.equal(h.els.get('reviewInstruction').hidden,false);
});
