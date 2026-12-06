const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {sandbox}=require('./helpers/game-harness.cjs');
const Store=require('../save-store.js'),KEY=Store.KEY;
const plain=x=>JSON.parse(JSON.stringify(x));
const press=(h,l)=>h.els.get('monsterLetters').children.find(b=>b.dataset.l===l&&!b.disabled).emit('pointerdown');
const solve=h=>{for(const l of h.a.monsterState.word.word.toUpperCase().slice(h.a.monsterState.built.length))press(h,l);};
const emit=(h,name)=>{for(const fn of h.windowEvents[name]||[])fn();};
const visible=(h,hidden)=>{h.document.hidden=hidden;for(const fn of h.documentEvents.visibilitychange||[])fn();};
for(const [correct,total,label] of [[0,0,'—'],[0,4,'0%'],[2,3,'67%'],[8,10,'80%'],[4,4,'100%']])test('review accuracy '+correct+'/'+total+' uses only review questions',()=>{
  const h=sandbox({reviewCorrect:correct,reviewTotal:total,gateCorrect:50,gateWrong:999,monsterWins:9,monsterLosses:3});
  const before=h.storage.get(KEY);h.a.renderParents();assert.equal(h.els.get('pAccuracy').textContent,label);assert.equal(h.els.get('pMonsterRate').textContent,'75%');assert.match(h.els.get('pGateDetail').textContent,/50 คำ.*999 ครั้ง/);assert.equal(h.storage.get(KEY),before);
});
test('empty Monster history displays no-data rather than a measured zero rate',()=>{const h=sandbox();h.a.renderParents();assert.equal(h.els.get('pMonsterRate').textContent,'—');assert.match(h.els.get('pReviewDetail').textContent,/ยังไม่มี/);});
test('legacy Dashboard rendering and later save/reload keep every old field and ledger',()=>{
  const old={...JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/legacy-v1153.json'))),schemaVersion:1,audioSettings:{mode:'piper',rate:.72},adventure:{version:1,run:4,rewards:['stage3.chest']}};
  const h=sandbox(old),raw=h.storage.get(KEY);h.a.show('parentsScreen');assert.equal(h.storage.get(KEY),raw);assert.equal(h.a.save(),true);const next=sandbox(h.storage.get(KEY));
  for(const [k,v] of Object.entries(old).filter(([k])=>k!=='lastPlayed'))assert.deepEqual(plain(next.a.state[k]),v,k);
  next.a.renderParents();assert.equal(next.els.get('pAccuracy').textContent,Math.round(old.reviewCorrect/old.reviewTotal*100)+'%');
});
test('unanswered Monster survives 12 seconds and loses exactly at 16 seconds once',()=>{
  const h=sandbox();h.a.startMonsterEscape();h.advance(12000);assert.equal(h.a.state.monsterLosses,0);assert.equal(h.a.monsterState.time,4);assert.equal(h.els.get('dangerFill').style.width,'75%');
  h.advance(3999);assert.equal(h.a.state.monsterLosses,0);assert.equal(h.a.monsterState.time,1);h.advance(1);assert.equal(h.a.state.monsterLosses,1);assert.equal(h.a.monsterState.time,0);assert.equal(h.els.get('dangerFill').style.width,'100%');assert.match(h.els.get('monsterMessage').textContent,/หมดเวลา/);h.advance(20000);assert.equal(h.a.state.monsterLosses,1);
});
test('three wrong letters exhaust hearts without pretending that time ran out',()=>{
  const h=sandbox();h.a.startMonsterEscape();h.advance(2000);press(h,'T');press(h,'T');assert.equal(h.a.state.monsterLosses,0);assert.equal(h.a.monsterState.time,14);assert.equal(h.els.get('dangerFill').style.width,'12.5%');press(h,'T');
  assert.equal(h.a.state.monsterLosses,1);assert.equal(h.a.monsterState.time,14);assert.match(h.els.get('monsterMessage').textContent,/หัวใจหมด/);
});
test('correct partial spelling does not extend or shorten the deadline',()=>{const h=sandbox();h.a.startMonsterEscape();h.advance(8000);press(h,'C');assert.equal(h.els.get('dangerFill').style.width,'50%');h.advance(8000);assert.equal(h.a.state.monsterLosses,1);assert.equal(h.a.state.monsterWins,0);});
test('final letter just before the deadline wins once',()=>{const h=sandbox();h.a.startMonsterEscape();press(h,'C');press(h,'A');h.advance(15999);press(h,'T');h.advance(1);assert.equal(h.a.state.monsterWins,1);assert.equal(h.a.state.monsterLosses,0);});
test('a late click cannot beat a deadline when timer callbacks are delayed',()=>{const h=sandbox();h.a.startMonsterEscape();press(h,'C');press(h,'A');h.elapseWithoutCallbacks(16000);press(h,'T');assert.equal(h.a.state.monsterWins,0);assert.equal(h.a.state.monsterLosses,1);assert.equal(h.a.monsterState.time,0);h.advance(0);assert.equal(h.a.state.monsterLosses,1);});
test('delayed interval ticks use elapsed monotonic time, not tick count',()=>{const h=sandbox();h.a.startMonsterEscape();h.elapseWithoutCallbacks(5200);h.advance(0);assert.equal(h.a.monsterState.time,11);assert.equal(h.a.monsterState.remainingMs,10800);h.elapseWithoutCallbacks(20000);h.advance(0);assert.equal(h.a.monsterState.time,0);assert.equal(h.a.state.monsterLosses,1);});
for(const event of ['visibilitychange','blur','pagehide'])test(event+' pauses the remaining fractional time until explicit resume',()=>{
  const h=sandbox();h.a.startMonsterEscape();h.advance(3777);press(h,'C');const stale=h.els.get('monsterLetters').children.find(b=>b.dataset.l==='A');
  if(event==='visibilitychange')visible(h,true);else emit(h,event);
  assert.equal(h.a.monsterState.paused,true);assert.equal(h.a.monsterState.remainingMs,12223);const spoken=h.spoken.length;
  h.advance(60000);stale.emit('pointerdown');assert.equal(h.a.monsterState.built.length,1);assert.equal(h.a.state.monsterLosses,0);assert.equal(h.spoken.length,spoken);
  if(event==='visibilitychange'){h.els.get('monsterResume').onclick();assert.equal(h.a.monsterState.paused,true);visible(h,false);}
  assert.equal(h.a.monsterState.paused,true);h.els.get('monsterResume').onclick();h.advance(12222);assert.equal(h.a.state.monsterLosses,0);h.advance(1);assert.equal(h.a.state.monsterLosses,1);
});
test('pause/resume preserves separate duplicate letter buttons and consumed indices',()=>{
  const h=sandbox({monsterNextWord:'apple'});h.a.startMonsterEscape();press(h,'A');press(h,'P');emit(h,'blur');h.els.get('monsterResume').onclick();
  const keys=h.els.get('monsterLetters').children;assert.equal(keys.filter(b=>b.dataset.l==='P'&&b.disabled).length,1);assert.equal(keys.filter(b=>b.dataset.l==='P'&&!b.disabled).length,1);solve(h);assert.equal(h.a.state.monsterWins,1);
});
test('background during win delay cannot start a new hidden round or repeat reward',()=>{
  const h=sandbox();h.a.startMonsterEscape();solve(h);visible(h,true);h.advance(60000);assert.equal(h.a.monsterState.round,1);assert.equal(h.a.state.monsterWins,1);assert.equal(h.a.state.monsterLosses,0);visible(h,false);h.els.get('monsterResume').onclick();assert.equal(h.a.monsterState.word.word,'dog');assert.equal(h.a.monsterState.round,2);assert.equal(h.a.monsterState.time,16);assert.equal(h.a.state.monsterWins,1);
});
test('pause after sixth win resumes to completion with no seventh round',()=>{
  const h=sandbox();h.a.startMonsterEscape();for(let i=0;i<5;i++){solve(h);h.advance(1100);}solve(h);emit(h,'blur');h.advance(100000);h.els.get('monsterResume').onclick();assert.equal(h.a.monsterState.phase,'complete');assert.equal(h.a.monsterState.round,6);assert.equal(h.a.state.monsterWins,6);assert.ok(h.els.has('monsterAgain'));assert.equal(h.timers.size,0);
});
test('Home cancels a paused round and stale Resume cannot change the menu',()=>{const h=sandbox();h.a.startMonsterEscape();emit(h,'blur');const stale=h.els.get('monsterResume');h.els.get('monsterHomeBtn').onclick();stale.onclick();h.advance(30000);assert.equal(h.a.currentScreen,'menuScreen');assert.equal(h.a.state.monsterLosses,0);assert.equal(h.timers.size,0);});
test('starting while hidden waits for explicit resume and keeps all 16 seconds',()=>{const h=sandbox();h.document.hidden=true;h.a.startMonsterEscape();h.advance(30000);assert.equal(h.a.monsterState.paused,true);assert.equal(h.a.monsterState.remainingMs,16000);assert.equal(h.spoken.length,0);visible(h,false);h.els.get('monsterResume').onclick();assert.equal(h.a.monsterState.time,16);});
test('six words are sequential and unique; next session continues through wraparound',()=>{
  const h=sandbox(),words=[];h.a.startMonsterEscape();for(let i=0;i<6;i++){words.push(h.a.monsterState.word.word);solve(h);h.advance(1100);}
  assert.deepEqual(words,['cat','dog','fish','apple','bee','car']);assert.equal(h.a.state.monsterNextWord,'egg');h.els.get('monsterAgain').onclick();const second=[];
  for(let i=0;i<6;i++){second.push(h.a.monsterState.word.word);solve(h);h.advance(1100);}assert.deepEqual(second,['egg','hat','lion','milk','cat','dog']);assert.equal(h.a.state.words,12);assert.equal(h.a.state.monsterNextWord,'fish');
});
test('every starting word makes a six-word queue with no skip or duplicate',()=>{
  const vocabulary=sandbox().a.WORDS.map(w=>w.word);
  for(let start=0;start<vocabulary.length;start++){const h=sandbox({monsterNextWord:vocabulary[start],words:999});h.a.startMonsterEscape();const words=[];for(let i=0;i<6;i++){words.push(h.a.monsterState.word.word);solve(h);h.advance(1100);}assert.deepEqual(words,Array.from({length:6},(_,i)=>vocabulary[(start+i)%10]));assert.equal(new Set(words).size,6);}
});
test('Retry stays on the same word/round and does not advance the saved pointer',()=>{const h=sandbox({monsterNextWord:'apple',words:30});h.a.startMonsterEscape();h.advance(16000);h.els.get('monsterRetry').onclick();assert.equal(h.a.monsterState.word.word,'apple');assert.equal(h.a.monsterState.round,1);assert.equal(h.a.state.monsterNextWord,'apple');assert.equal(h.a.monsterState.time,16);solve(h);assert.equal(h.a.state.monsterNextWord,'bee');});
test('win pointer is saved before Home and survives reload independently of words/Gate totals',()=>{
  const h=sandbox();h.a.startMonsterEscape();solve(h);h.els.get('monsterHomeBtn').onclick();const saved=JSON.parse(h.storage.get(KEY));assert.equal(saved.monsterNextWord,'dog');assert.equal(saved.monsterWins,1);assert.equal(saved.words,1);
  const next=sandbox({...saved,words:53});next.a.startMonsterEscape();assert.equal(next.a.monsterState.word.word,'dog');assert.equal(next.a.monsterState.round,1);
});
test('a failed or abandoned word is the next word on reopening; learning totals stay untouched',()=>{const h=sandbox({monsterNextWord:'milk',words:12});h.a.startMonsterEscape();press(h,'M');h.els.get('monsterHomeBtn').onclick();h.a.startMonsterEscape();assert.equal(h.a.monsterState.word.word,'milk');assert.equal(h.a.state.words,12);assert.equal(h.a.state.monsterWins,0);assert.equal(h.a.state.monsterLosses,0);});
test('legacy or unknown word pointer falls back to existing word offset without rewriting on open',()=>{for(const monsterNextWord of [undefined,'future-word',null,{}]){const h=sandbox({words:13,monsterNextWord}),raw=h.storage.get(KEY);h.a.startMonsterEscape();assert.equal(h.a.monsterState.word.word,'apple');assert.equal(h.storage.get(KEY),raw);solve(h);assert.equal(h.a.state.monsterNextWord,'bee');}});
test('failed save keeps previous cursor and reward on disk, then retries both together',()=>{
  const opts={},h=sandbox({...Store.defaults(),monsterNextWord:'cat'},opts);opts.storageError=true;h.a.startMonsterEscape();solve(h);const old=JSON.parse(h.storage.get(KEY));assert.equal(old.monsterNextWord,'cat');assert.equal(old.monsterWins,0);opts.storageError=false;assert.equal(h.a.save(),true);const next=sandbox(h.storage.get(KEY));assert.equal(next.a.state.monsterWins,1);assert.equal(next.a.state.monsterNextWord,'dog');
});
test('reset/restore retains the Monster pointer and reward ledger with the old counters',()=>{
  const h=sandbox({...Store.defaults(),monsterNextWord:'lion',monsterWins:18,adventure:{version:1,run:3,rewards:['stage1.chest']}});h.els.get('resetBtn').onclick();assert.equal(h.a.state.monsterNextWord,undefined);h.els.get('restoreSaveBtn').onclick();assert.equal(h.a.state.monsterNextWord,'lion');assert.equal(h.a.state.monsterWins,18);assert.equal(h.a.state.adventure.run,3);
});
test('stale Resume and Retry from older rounds cannot change a newer paused/lost round',()=>{
  const h=sandbox();h.a.startMonsterEscape();emit(h,'blur');const oldResume=h.els.get('monsterResume');oldResume.onclick();emit(h,'blur');oldResume.onclick();assert.equal(h.a.monsterState.paused,true);
  h.els.get('monsterResume').onclick();h.advance(16000);const oldRetry=h.els.get('monsterRetry');oldRetry.onclick();h.advance(16000);oldRetry.onclick();assert.equal(h.a.monsterState.phase,'lost');assert.equal(h.a.state.monsterLosses,2);
});
