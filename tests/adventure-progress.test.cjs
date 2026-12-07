const {test}=require('node:test');
const assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs');
const Store=require('../save-store.js');
const KEY=Store.KEY;
const plain=value=>JSON.parse(JSON.stringify(value));
const resume=h=>{h.els.get('continueBtn').onclick();return h.a.scene||h.a.stage2Scene;};
const reload=h=>sandbox(h.storage.get(KEY));
const collect=(scene,coin)=>scene.overlaps.find(o=>o.b===scene.coins).cb(scene.hero,coin);
function solveGate(h){
  const word=h.a.WORDS[h.a.state.words%10].word;
  h.a.scene.openGate();
  for(const l of word.toUpperCase())h.els.get('letters').children.find(b=>b.dataset.l===l&&!b.disabled).emit('pointerdown');
}
function replay(h){resume(h);h.els.get('replayBtn').onclick();h.girl.onclick();}
for(const stage of [1,2,3,4])test('stage '+stage+' coins survive reload and repeated physics callbacks award once',()=>{
  const h=sandbox({stage,coins:30}),scene=resume(h),coin=scene.coins.items[0],count=scene.coins.items.length;
  collect(scene,coin);collect(scene,coin);
  assert.equal(h.a.state.coins,31);
  const persisted=JSON.parse(h.storage.get(KEY));assert.ok(persisted.adventure.rewards.includes('stage'+stage+'.coin.'+coin.x));assert.equal(persisted.coins,31);
  const next=reload(h),fresh=resume(next);assert.equal(fresh.coins.items.length,count-1);assert.ok(!fresh.coins.items.some(c=>c.x===coin.x));
  collect(fresh,fresh.coins.items[0]);assert.equal(next.a.state.coins,32);
});
test('coin IDs use spawn positions, not a changed runtime coordinate',()=>{const h=sandbox(),s=resume(h),c=s.coins.items[0];c.x=351.01;collect(s,c);assert.ok(h.a.state.adventure.rewards.includes('stage1.coin.350'));assert.equal(resume(reload(h)).coins.items[0].x,530);});
test('checkpoint and World chest cannot pay again across Home and reload',()=>{
  const h=sandbox(),s=resume(h);s.reachCheckpoint();s.reachCheckpoint();s.openChest();s.openChest();
  assert.equal(h.a.state.coins,10);assert.equal(h.a.state.stars,3);assert.equal(h.a.state.chestsOpened,1);
  h.els.get('homeBtn').onclick();const again=resume(h);again.reachCheckpoint();again.openChest();
  const next=reload(h),fresh=resume(next);fresh.reachCheckpoint();fresh.openChest();
  assert.equal(next.a.state.stars,3);assert.equal(next.a.state.coins,10);assert.equal(next.a.state.chestsOpened,1);assert.equal(fresh.hero.x,1860);
  assert.ok(fresh.coins.items.every(c=>c.x>=1860));
});
test('cave chest pays once and keeps legacy chestsOpened meaning (World only)',()=>{
  const h=sandbox({stage:3,coins:20,stars:5,chestsOpened:2}),s=resume(h);s.openChest();s.openChest();
  const next=reload(h),fresh=resume(next);fresh.openChest();assert.equal(next.a.state.coins,32);assert.equal(next.a.state.stars,6);assert.equal(next.a.state.chestsOpened,2);
});
for(const stage of [2,3,4])test('stage '+stage+' finish saves destination and reward together before navigation',()=>{
  const h=sandbox({stage,stars:8}),s=resume(h);s.finishStage();s.finishStage();
  const saved=JSON.parse(h.storage.get(KEY));assert.equal(saved.stage,stage+1);assert.equal(saved.stars,stage===4?13:11);assert.ok(saved.adventure.rewards.includes('stage'+stage+'.finish'));
  h.els.get('stage2HomeBtn').onclick();s.finishStage();h.advance(2000);assert.equal(h.a.currentScreen,'menuScreen');assert.equal(h.a.state.stars,saved.stars);
  const next=reload(h);resume(next);assert.equal(next.a.state.stars,saved.stars);assert.equal(next.a.currentScreen,stage===4?'completedScreen':'stage2Screen');
});
test('all four stages lead to completion, and repeated Continue/PLAY/reload cannot pay completion again',()=>{
  const h=sandbox();resume(h);solveGate(h);h.advance(700);
  for(let stage=2;stage<=4;stage++){h.a.stage2Scene.finishStage();h.advance(1100);}
  assert.equal(h.a.currentScreen,'completedScreen');assert.equal(h.a.state.stars,12);
  const totalGames=h.games.length;h.els.get('completedHomeBtn').onclick();resume(h);h.els.get('playBtn').onclick();
  assert.equal(h.games.length,totalGames);assert.equal(h.a.state.stars,12);assert.equal(h.a.currentScreen,'completedScreen');
  const next=reload(h);resume(next);assert.equal(next.games.length,0);assert.equal(next.a.state.stars,12);
});
for(const stage of [1,2,3,4])test('PLAY character selection resumes saved stage '+stage+' without resetting it',()=>{
  const h=sandbox({stage,checkpointReached:true,stars:9});h.els.get('playBtn').onclick();h.girl.onclick();
  assert.equal(h.a.state.stage,stage);assert.equal(h.a.state.character,'girl');assert.equal(h.games.at(-1).scene.name,stage===1?'World':'Stage'+stage);assert.equal(h.a.state.stars,9);
});
test('explicit replay resets only the current adventure and preserves learning, totals, audio and unknown fields',()=>{
  const seed={...Store.defaults(),stage:5,checkpointReached:true,coins:87,stars:23,words:14,unlocked:['cat','apple'],mastery:{cat:80,apple:60},reviewCorrect:3,reviewTotal:4,gateCorrect:2,gateWrong:5,monsterWins:12,monsterLosses:3,chestsOpened:2,audioSettings:{mode:'piper',rate:.78},custom:{preserve:true},adventure:{version:1,run:2,rewards:['stage4.finish'],extra:'keep'}};
  const h=sandbox(seed);replay(h);
  for(const key of Object.keys(seed).filter(k=>!['stage','checkpointReached','character','adventure','lastPlayed'].includes(k)))assert.deepEqual(plain(h.a.state[key]),seed[key],key);
  assert.equal(h.a.state.stage,1);assert.equal(h.a.state.checkpointReached,false);assert.equal(h.a.state.character,'girl');assert.equal(h.a.scene.hero.x,100);
  assert.deepEqual(plain(h.a.state.adventure),{version:1,run:3,rewards:[],extra:'keep'});
  h.a.scene.reachCheckpoint();assert.equal(h.a.state.stars,24);
  const next=reload(h);resume(next).reachCheckpoint();assert.equal(next.a.state.stars,24);assert.equal(next.a.state.adventure.run,3);
});
test('cancelling replay selection and stale double clicks never start another run',()=>{
  const h=sandbox({stage:5,coins:80});resume(h);const before=h.storage.get(KEY);h.els.get('replayBtn').onclick();h.a.show('menuScreen');h.girl.onclick();assert.equal(h.storage.get(KEY),before);assert.equal(h.a.state.stage,5);
  replay(h);const run=h.a.state.adventure.run;h.girl.onclick();h.els.get('replayBtn').onclick();assert.equal(h.a.state.adventure.run,run);assert.equal(h.a.currentScreen,'gameScreen');
});
test('callbacks retained from the previous run cannot award in the new run',()=>{
  const h=sandbox({stage:4});const old=resume(h),coin=old.coins.items[0];old.finishStage();h.advance(1100);h.els.get('replayBtn').onclick();h.boy.onclick();
  const before=plain(h.a.state);old.finishStage();collect(old,coin);assert.deepEqual(plain(h.a.state),before);
});
test('two complete deliberate runs may earn their own rewards exactly once',()=>{
  const h=sandbox();resume(h);
  for(let run=1;run<=2;run++){
    h.a.scene.reachCheckpoint();h.a.scene.openChest();solveGate(h);h.advance(700);
    h.a.stage2Scene.finishStage();h.advance(1100);h.a.stage2Scene.openChest();h.a.stage2Scene.finishStage();h.advance(1100);h.a.stage2Scene.finishStage();h.advance(1100);
    assert.equal(h.a.state.stars,16*run);assert.equal(h.a.state.coins,22*run);assert.equal(h.a.state.words,run);assert.equal(h.a.state.chestsOpened,run);
    if(run===1){h.els.get('replayBtn').onclick();h.boy.onclick();}
  }
  assert.equal(h.a.state.adventure.run,2);assert.equal(h.a.currentScreen,'completedScreen');
});
for(const failure of ['quota','conflict'])test('replay '+failure+' leaves completed save and in-memory progress intact',()=>{
  const opts={},h=sandbox({...Store.defaults(),stage:5,coins:71},opts);resume(h);h.els.get('replayBtn').onclick();const previous=plain(h.a.state);
  if(failure==='quota')opts.storageError=true;else h.storage.set(KEY,JSON.stringify({...previous,coins:99}));
  const raw=h.storage.get(KEY);h.girl.onclick();assert.deepEqual(plain(h.a.state),previous);assert.equal(h.storage.get(KEY),raw);assert.equal(h.a.currentScreen,'characterScreen');assert.equal(h.els.get('saveNotice').hidden,false);assert.equal(h.games.length,0);
});
test('reward write failure never persists one side of reward/ledger and retry remains once',()=>{
  const opts={},h=sandbox({...Store.defaults(),coins:7},opts),s=resume(h),c=s.coins.items[0];const raw=h.storage.get(KEY);opts.storageError=true;collect(s,c);collect(s,c);assert.equal(h.storage.get(KEY),raw);assert.equal(h.a.state.coins,8);
  opts.storageError=false;assert.equal(h.a.save(),true);const next=reload(h);assert.equal(next.a.state.coins,8);assert.ok(!resume(next).coins.items.some(c=>c.x===350));
});
test('reset and restore preserve the round number and claimed items together',()=>{
  const h=sandbox({...Store.defaults(),stage:3,coins:40,adventure:{version:1,run:4,rewards:['stage1.finish','stage2.finish','stage3.coin.300']}});
  resume(h).openChest();h.a.show('parentsScreen');const before=plain(h.a.state);
  h.els.get('resetBtn').onclick();assert.equal(h.a.state.adventure.run,1);assert.deepEqual(plain(h.a.state.adventure.rewards),[]);
  h.els.get('restoreSaveBtn').onclick();assert.deepEqual(plain(h.a.state),before);
  const next=reload(h),s=resume(next);s.openChest();assert.equal(next.a.state.coins,52);assert.equal(next.a.state.adventure.run,4);assert.ok(!s.coins.items.some(c=>c.x===300));
});
test('the same coin position in different stages has independent persisted identity',()=>{
  const h=sandbox({stage:2});const s=resume(h);collect(s,s.coins.items[0]);s.finishStage();h.advance(1100);const cave=h.a.stage2Scene;assert.equal(cave.coins.items[0].x,300);collect(cave,cave.coins.items[0]);
  assert.equal(h.a.state.coins,2);assert.ok(h.a.state.adventure.rewards.includes('stage2.coin.300'));assert.ok(h.a.state.adventure.rewards.includes('stage3.coin.300'));assert.ok(!resume(reload(h)).coins.items.some(c=>c.x===300));
});
