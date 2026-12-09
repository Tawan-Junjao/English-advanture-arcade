const {test}=require('node:test'),assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs'),Store=require('../save-store.js');
const plain=o=>JSON.parse(JSON.stringify(o)),KEY='englishAdventureV11';
function start(stage=1,seed={},opts={}){const h=sandbox({...Store.defaults(),stage,...seed},opts);h.els.get('continueBtn').onclick();return {h,s:stage===1?h.a.scene:h.a.stage2Scene};}
function open(h,s){s.hero.x=s.discovery.config.padX;s.hero.y=390;h.a.updateDiscovery(s);h.a.openDiscovery();assert.equal(h.a.discoverySession.phase,'question');}
function correct(h){const session=h.a.discoverySession;h.a.answerDiscovery(session.options.findIndex(w=>w.word===session.word.word));}
function solve(h,s){open(h,s);for(let i=0;i<s.discovery.config.words.length;i++){correct(h);h.a.advanceDiscovery();}}
for(const stage of [1,2,3,4]){
 test('Stage '+stage+': optional locked path has no collidable stones and no save write on load',()=>{
  const seed={...Store.defaults(),stage,coins:137,stars:42,extra:{keep:true}},h=sandbox(JSON.stringify(seed)),raw=h.storage.get(KEY);h.els.get('continueBtn').onclick();const s=stage===1?h.a.scene:h.a.stage2Scene;
  assert(s.discovery.steps.every(p=>p.body.enable===false&&p.visible===false));assert.equal(s.discovery.star.body.enable,false);assert.equal(h.storage.get(KEY),raw);
 });
 test('Stage '+stage+': listen puzzle opens one-way route, persists once, and stamps do not add currency',()=>{
  const {h,s}=start(stage,{coins:137,stars:42,unlocked:['cat'],mastery:{cat:70},audioSettings:{rate:.72,extra:'keep'},future:{yes:true}});const before=plain(h.a.state);solve(h,s);
  assert.equal(h.a.discoverySession,null);assert.equal(s.modal,false);assert.equal(s.paused,false);assert(h.a.state.adventure.rewards.includes(h.a.discoveryId(stage,'open')));
  assert(s.discovery.steps.every(p=>p.body.enable&&p.visible&&!p.body.checkCollision.down&&!p.body.checkCollision.left&&!p.body.checkCollision.right));
  h.a.collectDiscovery(s);h.a.collectDiscovery(s);assert.equal(h.a.discoveryCount(),1);assert.equal(s.discovery.star.body.enable,false);
  const saved=JSON.parse(h.storage.get(KEY));for(const k of Object.keys(before).filter(k=>!['adventure','lastPlayed'].includes(k)))assert.deepEqual(saved[k],before[k],k);
  assert.equal(saved.adventure.rewards.filter(id=>id===h.a.discoveryId(stage,'stamp')).length,1);
  const reloaded=start(stage,saved);assert(reloaded.s.discovery.open&&reloaded.s.discovery.claimed);const raw=reloaded.h.storage.get(KEY);reloaded.h.a.collectDiscovery(reloaded.s);assert.equal(reloaded.h.storage.get(KEY),raw);
 });
 test('Stage '+stage+': route and collectible require solving; ordinary finish remains available',()=>{
  const {h,s}=start(stage);h.a.collectDiscovery(s);assert.equal(h.a.discoveryCount(),0);
  if(stage===1){s.openGate();assert(!h.els.get('gateModal').classList.contains('hidden'));}else{s.finishStage();assert.equal(h.a.state.stage,stage+1);}
 });
}
test('difficulty progresses from 1 to 2 to 2 to 3 familiar words without duplicate steps',()=>{
 const {h}=start();assert.deepEqual(plain(h.a.DISCOVERIES.map(d=>d.words.length)),[1,2,2,3]);for(const d of h.a.DISCOVERIES){assert.equal(new Set(d.words).size,d.words.length);assert(d.words.every(w=>h.a.WORDS.some(x=>x.word===w)));}
});
test('far-away button gives a direction and cannot solve or open the route remotely',()=>{
 const {h,s}=start();const raw=h.storage.get(KEY);h.a.openDiscovery();assert.equal(h.a.discoverySession.phase,'info');assert.match(h.els.get('discoveryInstruction').textContent,/ขวา/);h.a.advanceDiscovery();assert.equal(s.discovery.open,false);h.a.closeDiscovery();assert.equal(h.storage.get(KEY),raw);
});
test('wrong picture and hint are retryable and do not change stats or reveal the written word',()=>{
 const {h,s}=start(2);open(h,s);const raw=h.storage.get(KEY),session=h.a.discoverySession;
 assert.equal(session.options.length,3);assert.equal(new Set(session.options.map(w=>w.word)).size,3);
 assert(!h.els.get('discoveryInstruction').textContent.includes(session.word.word.toUpperCase()));
 h.a.answerDiscovery(session.options.findIndex(w=>w.word!==session.word.word));assert.equal(session.phase,'question');assert.match(h.els.get('discoveryResult').textContent,/ลองฟัง/);
 h.a.hintDiscovery();assert.equal(h.els.get('discoveryOptions').children.filter(b=>b.classList.contains('hinted')).length,1);assert.equal(h.storage.get(KEY),raw);assert.equal(h.a.state.reviewTotal,0);assert.equal(h.a.state.words,0);
});
test('correct answer waits for explicit next; stale/duplicate taps cannot skip a word',()=>{
 const {h,s}=start(4);open(h,s);const old=h.a.discoverySession,round=old.round,index=old.options.findIndex(w=>w.word===old.word.word);h.a.answerDiscovery(index);h.a.answerDiscovery(index);h.advance(10000);assert.equal(old.index,0);assert.equal(old.phase,'correct');
 h.a.advanceDiscovery();assert.equal(old.index,1);h.a.answerDiscovery(index,old,round);assert.equal(old.phase,'question');h.a.advanceDiscovery();assert.equal(old.index,1);
});
test('closing midway leaves main route playable and no partial save/stat changes',()=>{
 const {h,s}=start(4);open(h,s);correct(h);h.a.advanceDiscovery();const raw=h.storage.get(KEY);h.a.closeDiscovery();assert.equal(s.paused,false);assert.equal(s.modal,false);assert.equal(h.storage.get(KEY),raw);assert.equal(s.discovery.open,false);h.advance(5000);assert.equal(h.a.discoverySession,null);
});
test('opening puzzle releases held movement; modal blocks walking and jump buffering',()=>{
 const {h,s}=start(2);s.hero.x=s.discovery.config.padX;s.hero.y=390;h.els.get('stage2Right').emit('pointerdown',81);assert(s.keys.right);h.a.openDiscovery();assert(!s.keys.right);s.hero.vx=0;s.keys.right=true;s.update();assert.equal(s.hero.vx,0);h.a.jumpAssistStep(s,2,true);assert.notEqual(s.hero.vy,-620);
});
for(const event of ['visibilitychange','blur','pagehide'])test(event+' cancels audio and does not auto-advance an exploration puzzle',()=>{
 const {h,s}=start(4);open(h,s);const session=h.a.discoverySession;correct(h);const raw=h.storage.get(KEY);
 if(event==='visibilitychange'){h.document.hidden=true;h.documentEvents[event].forEach(f=>f());h.a.advanceDiscovery();assert.equal(session.index,0);h.document.hidden=false;}else h.windowEvents[event].forEach(f=>f());
 h.advance(10000);assert.equal(session.index,0);assert.equal(session.phase,'correct');assert.equal(h.storage.get(KEY),raw);assert(s.paused);
});
test('changing page closes modal and stale callbacks cannot write or resume a destroyed scene',()=>{
 const {h,s}=start();open(h,s);const old=h.a.discoverySession,idx=old.options.findIndex(w=>w.word===old.word.word),raw=h.storage.get(KEY);h.a.show('menuScreen');h.a.answerDiscovery(idx,old,old.round);h.a.advanceDiscovery();assert.equal(h.a.discoverySession,null);assert(h.els.get('discoveryModal').classList.contains('hidden'));assert.equal(h.storage.get(KEY),raw);assert(s.paused);
});
for(const failure of ['quota','conflict'])test('opening path '+failure+' rolls back new ledger flag and allows a safe retry',()=>{
 const opts={}, {h,s}=start(1,{},opts);open(h,s);correct(h);const raw=h.storage.get(KEY);
 if(failure==='quota')opts.storageError=true;else h.storage.set(KEY,JSON.stringify({...h.a.state,coins:99}));const external=h.storage.get(KEY);
 h.a.advanceDiscovery();assert.equal(s.discovery.open,false);assert(!h.a.state.adventure.rewards.includes(h.a.discoveryId(1,'open')));assert.equal(h.storage.get(KEY),external);assert.equal(h.a.discoverySession.phase,'correct');
 if(failure==='quota'){opts.storageError=false;h.a.advanceDiscovery();assert(s.discovery.open);assert.notEqual(h.storage.get(KEY),raw);}
});
test('stamp write failure keeps the collectible and does not create an in-memory duplicate',()=>{
 const opts={}, {h,s}=start(2,{},opts);solve(h,s);opts.storageError=true;const raw=h.storage.get(KEY);h.a.collectDiscovery(s);assert.equal(h.a.discoveryCount(),0);assert.equal(s.discovery.claimed,false);assert.equal(h.storage.get(KEY),raw);opts.storageError=false;h.advance(1500);h.a.collectDiscovery(s);assert.equal(h.a.discoveryCount(),1);
});
test('old arbitrary ledger fields remain and replay starts a fresh discovery set only',()=>{
 const seed={stage:5,coins:137,stars:42,mastery:{cat:70},custom:{keep:true},adventure:{version:1,run:2,extra:'keep',rewards:['future.flag','stage1.discovery.open','stage1.discovery.stamp','stage4.finish']}},h=sandbox(seed);h.els.get('continueBtn').onclick();assert.equal(h.a.discoveryCount(),1);assert.match(h.els.get('completedTrail').innerHTML,/พบทางลับแล้ว/);h.els.get('replayBtn').onclick();h.boy.onclick();assert.equal(h.a.discoveryCount(),0);assert.equal(h.a.state.adventure.run,3);assert.equal(h.a.state.coins,137);assert.equal(h.a.state.mastery.cat,70);assert.deepEqual(plain(h.a.state.custom),{keep:true});
});
