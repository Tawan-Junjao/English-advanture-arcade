const {test}=require('node:test'),assert=require('node:assert/strict'),{sandbox}=require('./helpers/game-harness.cjs'),store=require('../save-store.js');
const key='englishAdventureV11',get=(h,id)=>h.els.get(id),hit=(h,id)=>get(h,id).emit('pointerdown');
const progress={...store.defaults(),character:'girl',coins:137,stars:42,words:14,reviewCorrect:8,reviewTotal:10,monsterNextWord:'egg',unlocked:['cat','apple'],mastery:{apple:64},audioSettings:{mode:'auto',extension:true,rate:.72},adventure:{version:1,run:2,rewards:['stage1.coin.350','stage2.flower.1','future.flag']},unknown:{keep:42}};
function begin(stage=1,seed=progress){
 const h=sandbox({...seed,stage});h.raw=h.storage.get(key);get(h,'continueBtn').onclick();
 h.owner=h.a.scene||h.a.stage2Scene;h.entry=stage===1?'skyStart1':'skyStartExtra';h.original=JSON.stringify(h.a.state);return h;
}
function same(h){assert.equal(h.raw,h.storage.get(key));assert.equal(h.original,JSON.stringify(h.a.state));}
const buttons=h=>get(h,'skyTargets').children,correct=h=>buttons(h)[h.a.skyFlight.answer],choose=h=>correct(h).emit('pointerdown');
function win(h){
 const s=h.a.skyFlight;for(let i=0;i<s.word.word.length;i++){
  assert.equal(s.index,i);assert.equal(s.letters[s.answer],s.word.word[i].toUpperCase());assert.equal(new Set(s.letters).size,2);assert.equal(get(h,'skyAnswer').textContent,'');
  choose(h);assert.equal(s.phase,'fly');h.advance(979);assert.equal(s.index,i);h.advance(1);
 }
 assert.equal(s.phase,'win');assert.equal(get(h,'skyAnswer').textContent,s.word.word.toUpperCase());assert(h.owner.skyBuddy);
}
for(const stage of [1,2,3,4]){
 test('Flight '+stage+' pauses and returns to the exact same hero, stage, cloud and save',()=>{
  const h=begin(stage),o=h.owner,p=o.playground,pos=[o.hero.x,o.hero.y,p.platform.x],n=o.overlaps.length;
  p.started=true;h.a.updatePlayground(o);assert.equal(p.platform.body.velocity.x,60);
  hit(h,h.entry);o.update();assert(o.paused&&o.modal);assert.equal(p.platform.body.velocity.x,0);assert(get(h,'skyPilot').classList.contains('girl'));
  win(h);h.advance(60000);assert.equal(h.a.skyFlight.phase,'win');hit(h,'skyBack');o.update();
  assert(!o.paused&&!o.modal);assert.equal(h.a.skyFlight,null);assert.equal(p.platform.body.velocity.x,60);assert.equal(o.overlaps.length,n);assert.deepEqual([o.hero.x,o.hero.y,p.platform.x],pos);same(h);
 });
 test('Flight '+stage+' does not block the original exit or spelling gate after close',()=>{
  const h=begin(stage);hit(h,h.entry);choose(h);hit(h,'skyBack');h.advance(1500);assert(!h.owner.skyBuddy);same(h);
  if(stage===1){h.owner.openGate();assert(h.owner.modal);hit(h,h.entry);assert(!h.a.skyFlight);}
  else{h.owner.finishStage();hit(h,h.entry);assert(!h.a.skyFlight);assert.equal(h.a.state.stage,stage+1);}
 });
}
test('All ten existing words cycle without duplicates, including repeated PP and EE, with only one buddy',()=>{
 const h=begin(1);hit(h,h.entry);const words=[];let first;
 for(let i=0;i<10;i++){const s=h.a.skyFlight;words.push(s.word.word);win(h);first??=h.owner.skyBuddy;assert.equal(first,h.owner.skyBuddy);hit(h,'skyAgain');}
 assert.deepEqual(words,Array.from(h.a.WORDS,x=>x.word));assert.equal(h.a.skyFlight.word.word,words[0]);same(h);
});
test('Wrong star is safe, offers a hint, does not spell the solution or move forward',()=>{
 const h=begin(4);hit(h,h.entry);const s=h.a.skyFlight;buttons(h)[1-s.answer].emit('pointerdown');assert(s.hint);assert(correct(h).classList.contains('hint'));hit(h,'skyHint');hit(h,'skyWord');hit(h,'skyHear');h.advance(60000);assert.equal(s.index,0);assert.equal(get(h,'skyAnswer').textContent,'');assert.equal(get(h,'skyBadge').innerHTML,'');same(h);
});
test('Old star, extra touch and in-flight actions cannot skip an answer or start a new trip',()=>{
 const h=begin();hit(h,h.entry);const first=correct(h),s=h.a.skyFlight;
 first.listeners.pointerdown[0]({isPrimary:false,preventDefault(){}});assert.equal(s.phase,'choose');
 first.emit('pointerdown');first.emit('pointerdown');hit(h,'skyAgain');hit(h,'skyHint');hit(h,h.entry);h.advance(1000);first.emit('pointerdown');h.advance(2000);
 assert.equal(s.index,1);assert.equal(s.phase,'choose');assert.equal(h.a.skyFlight,s);same(h);
});
test('Old session callbacks cannot affect a newly opened flight',()=>{
 const h=begin();hit(h,h.entry);const s=h.a.skyFlight,b=correct(h);choose(h);hit(h,'skyBack');hit(h,h.entry);h.a.landFlight(s);b.emit('pointerdown');h.advance(2000);assert.notEqual(s,h.a.skyFlight);assert.equal(h.a.skyFlight.index,0);same(h);
});
for(const event of ['visibilitychange','pagehide','blur'])test(event+' stops the flight mid-arc and waits for a fresh gesture',()=>{
 const h=begin();hit(h,h.entry);const s=h.a.skyFlight;choose(h);h.advance(350);
 if(event==='visibilitychange')h.document.hidden=true;
 for(const fn of (h.windowEvents[event]||h.documentEvents[event]))fn();
 assert(s.paused);assert.equal(buttons(h).length,0);h.advance(30000);assert.equal(s.index,0);assert(get(h,'skyResume').hidden===false);
 if(h.document.hidden){hit(h,'skyResume');assert(s.paused);h.document.hidden=false;}
 hit(h,'skyResume');hit(h,'skyResume');h.advance(2500);assert(!s.paused);assert.equal(s.index,1);assert(h.owner.paused);hit(h,'skyBack');assert(!h.owner.paused);same(h);
});
test('Changing screen cancels a pending landing and releases the old modal',()=>{
 const h=begin();hit(h,h.entry);choose(h);h.a.show('menuScreen');h.advance(5000);assert(!h.a.skyFlight);assert(!h.owner.modal);assert(!h.owner.skyBuddy);assert(get(h,'skyFlight').classList.contains('hidden'));assert.equal(get(h,'gameScreen').inert,false);same(h);
});
test('A held movement pointer and pending jump are released on launch',()=>{
 const h=begin();hit(h,'right');assert(h.owner.keys.right);h.owner.jumpAssist={until:100,groundedAt:10};hit(h,h.entry);assert(!h.owner.keys.right);assert.equal(h.owner.jumpAssist.until,-Infinity);hit(h,'skyBack');assert(!h.owner.keys.right);same(h);
});
test('Flight may not interrupt a friend hunt, discovery puzzle, friend dialog or other stage',()=>{
 const h=begin();h.owner.friend.active=true;hit(h,h.entry);assert(!h.a.skyFlight);h.owner.friend.active=false;
 h.a.openFriendGuide();assert(h.a.friendDialog);hit(h,h.entry);assert(!h.a.skyFlight);h.a.closeFriendGuide();
 h.a.openDiscovery();assert(h.a.discoverySession);hit(h,h.entry);assert(!h.a.skyFlight);h.a.closeDiscovery();
 hit(h,'skyStartExtra');assert(!h.a.skyFlight);hit(h,h.entry);h.a.openFriendGuide();h.a.openDiscovery();assert(!h.a.friendDialog&&!h.a.discoverySession);same(h);
});
test('The buddy follows in this scene only and hides during a picture hunt',()=>{
 const h=begin();hit(h,h.entry);win(h);hit(h,'skyBack');const b=h.owner.skyBuddy;h.owner.update();const x=b.star.x;h.owner.hero.x+=200;h.owner.update();assert(b.star.x>x);h.owner.friend.active=true;h.owner.update();assert(!b.star.visible&&!b.face.visible);h.owner.friend.active=false;h.owner.update();assert(b.star.visible);same(h);
 const next=begin(1,JSON.parse(h.raw));assert(!next.owner.skyBuddy);assert(!next.a.skyFlight);
});
test('Win, close and reopen can rotate words but an abandoned word remains available',()=>{
 const h=begin();hit(h,h.entry);assert.equal(h.a.skyFlight.word.word,'cat');hit(h,'skyBack');hit(h,h.entry);assert.equal(h.a.skyFlight.word.word,'cat');win(h);hit(h,'skyBack');hit(h,h.entry);assert.equal(h.a.skyFlight.word.word,'dog');same(h);
});
test('Flight does not overwrite a newer save from another tab',()=>{
 const h=begin();hit(h,h.entry);const raw=JSON.stringify({...progress,coins:999});h.storage.set(key,raw);win(h);hit(h,'skyBack');assert.equal(h.storage.get(key),raw);
});
test('No prior save is required, no save is created and no word is unlocked',()=>{
 const h=sandbox();get(h,'continueBtn').onclick();h.owner=h.a.scene;hit(h,'skyStart1');win(h);hit(h,'skyBack');assert(!h.storage.has(key));assert.equal(h.a.state.unlocked.length,0);
});
test('Spoken letter, full word and completed spelling use existing MP3 clips in order',async()=>{
 const played=[],flush=async()=>{for(let n=0;n<60;n++)await Promise.resolve()};
 class Audio{setAttribute(){} pause(){} play(){played.push(this.src.split('/').at(-1).split('?')[0]);Promise.resolve().then(()=>this.onended?.());return Promise.resolve();}}
 const h=sandbox({...progress,stage:4},{Audio,fetch:async()=>new Response(new Uint8Array([1]),{headers:{'content-type':'audio/mpeg'}})});
 get(h,'continueBtn').onclick();hit(h,'skyStartExtra');await flush();hit(h,'skyWord');await flush();hit(h,'skyHear');await flush();
 for(let n=0;n<5;n++){choose(h);h.advance(1000);await flush();}
 assert.deepEqual(played,['letter-a','word-apple','letter-a','letter-p','letter-p','letter-l','letter-e','word-apple'].map(n=>n+'.mp3'));
 hit(h,'skyHear');await flush();for(let i=0;i<4;i++){h.advance(350);await flush();}assert.deepEqual(played.slice(-5),['a','p','p','l','e'].map(n=>'letter-'+n+'.mp3'));
});
