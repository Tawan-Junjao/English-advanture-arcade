const {test}=require('node:test'),assert=require('node:assert/strict'),{sandbox}=require('./helpers/game-harness.cjs'),Store=require('../save-store.js');
const key='englishAdventureV11';
const sample=()=>({...Store.defaults(),stage:4,coins:137,stars:42,character:'girl',words:14,unlocked:['cat','apple','dog'],mastery:{cat:70,apple:54,dog:62},reviewTotal:10,reviewCorrect:8,monsterWins:9,monsterLosses:3,monsterNextWord:'egg',audioSettings:{mode:'auto',rate:.72,extra:true},adventure:{version:1,run:3,rewards:['stage1.friend.rescued','stage2.flower.1','stage3.discovery.open','future.flag']},future:{list:[1,2]}});
const tap=(h,id)=>h.els.get(id).emit('pointerdown'), el=(h,id)=>h.els.get(id), card=(h,i)=>el(h,'wingsCards').children[i];
function begin(seed=sample(),options={}){const h=sandbox(seed,options);h.raw=h.storage.get(key);h.original=JSON.stringify(h.a.state);tap(h,'wingsStart');return h;}
function pairs(h){const s=h.a.wingSession;return s.words.map(w=>[s.cards.indexOf(w),s.cards.lastIndexOf(w)]);}
function match(h,pair){pair.forEach(i=>card(h,i).emit('pointerdown'));}
function finish(h){pairs(h).forEach(p=>match(h,p));tap(h,'wingsRelease');}
function unchanged(h){assert.equal(h.storage.get(key),h.raw);assert.equal(JSON.stringify(h.a.state),h.original);}
test('a new player starts with two visible pairs and no prerequisite or prior save',()=>{
 const h=begin(Store.defaults());assert.equal(h.a.currentScreen,'wingsScreen');assert.equal(h.a.wingSession.covered,false);
 assert.equal(el(h,'wingsCards').children.length,4);assert.equal(h.a.wingSession.matched.length,0);assert.equal(h.a.friendCount(),0);unchanged(h);
});
test('first ever visit and a complete garden trip create no save',()=>{
 const h=sandbox();tap(h,'wingsStart');finish(h);tap(h,'wingsHome');assert.equal(h.storage.size,0);
});
test('two-pair rounds cover every existing word exactly once before repeating',()=>{
 const h=begin(),seen=[];for(let r=0;r<5;r++){
  const s=h.a.wingSession;for(const w of s.words){assert.equal(s.cards.filter(c=>c===w).length,2);seen.push(w.word);}
  assert.equal(new Set(s.words).size,2);finish(h);tap(h,'wingsAgain');
 }assert.deepEqual(seen.sort(),Array.from(h.a.WORDS,w=>w.word).sort());unchanged(h);
});
test('three-pair boards have six accessible cards and distinct matching targets',()=>{
 const h=begin();finish(h);tap(h,'wingsMore');const s=h.a.wingSession;
 assert.equal(s.cards.length,6);assert.equal(new Set(s.words).size,3);for(const [a,b] of pairs(h))assert.notEqual(a,b);
 assert.equal(el(h,'wingsCards').children.length,6);finish(h);tap(h,'wingsAgain');assert.equal(h.a.wingSession.cards.length,4);unchanged(h);
});
test('only matched words reveal spelling and each match adds wing color',()=>{
 const h=begin(),s=h.a.wingSession,[p,q]=pairs(h),art=()=>el(h,'wingsFlyer').innerHTML;
 const initial=art();card(h,p[0]).emit('pointerdown');tap(h,'wingsHint');
 for(const w of s.words)assert(!el(h,'wingsCards').innerHTML.includes(w.word.toUpperCase()));
 card(h,p[1]).emit('pointerdown');const partial=art();assert.notEqual(partial,initial);
 assert(el(h,'wingsCards').innerHTML.includes(s.words[0].word.toUpperCase()));assert(!el(h,'wingsCards').innerHTML.includes(s.words[1].word.toUpperCase()));
 match(h,q);assert.notEqual(art(),partial);assert.equal(s.phase,'ready');unchanged(h);
});
test('a miss retains the first picture without a timeout or penalty, then recovers',()=>{
 const h=begin(),s=h.a.wingSession,[p,q]=pairs(h);tap(h,'wingsMode');match(h,[p[0],q[0]]);
 assert.equal(s.first,p[0]);assert.equal(s.miss,q[0]);assert.equal(s.matched.length,0);h.advance(120000);
 assert.equal(s.first,p[0]);assert.equal(s.miss,q[0]);card(h,p[1]).emit('pointerdown');assert.equal(s.matched.length,1);
 assert.equal(s.miss,null);assert.equal(s.first,null);unchanged(h);
});
test('hint illuminates just the pair in memory mode and cannot solve it',()=>{
 const h=begin();tap(h,'wingsMode');const board=el(h,'wingsCards');assert(!board.innerHTML.includes('<svg'));
 tap(h,'wingsHint');assert.equal(board.children.filter(b=>b.classList.contains('glow')).length,2);
 assert.equal(h.a.wingSession.matched.length,0);tap(h,'wingsMode');assert.equal(h.a.wingSession.covered,false);unchanged(h);
});
test('a stale detached card, invalid index and same card twice cannot form a pair',()=>{
 const h=begin(),s=h.a.wingSession,[p]=pairs(h),stale=card(h,p[1]);
 card(h,p[0]).emit('pointerdown');stale.emit('pointerdown');card(h,p[0]).emit('pointerdown');for(const i of [-1,3.4,'0',20])h.a.pickWing(s,s.turn,i);
 assert.equal(s.matched.length,0);card(h,p[1]).emit('pointerdown');match(h,p);assert.equal(s.matched.length,1);
 finish(h);tap(h,'wingsMore');stale.emit('pointerdown');h.a.pickWing(s,s.turn,p[0]);assert.equal(h.a.wingSession.first,null);
});
test('no automatic departure or next set, flowers replay a matched word on demand',()=>{
 const h=begin(),s=h.a.wingSession;for(const p of pairs(h))match(h,p);h.advance(60000);assert.equal(s.phase,'ready');
 tap(h,'wingsMore');assert.equal(h.a.wingSession,s);tap(h,'wingsRelease');tap(h,'wingsRelease');assert.equal(s.phase,'garden');
 const flowers=el(h,'wingsFlowers');assert.equal(flowers.children.length,2);flowers.children[1].emit('pointerdown');assert.equal(s.landing,1);
 assert(el(h,'wingsPrompt').textContent.includes(s.matched[1].word.toUpperCase()));h.advance(60000);assert.equal(h.a.wingSession,s);unchanged(h);
});
for(const name of ['blur','pagehide','visibilitychange'])test(name+' stops sound and requires resume without losing the first card',()=>{
 const h=begin(),s=h.a.wingSession,[p]=pairs(h);card(h,p[0]).emit('pointerdown');const cancel=h.cancelCount,old=card(h,p[1]);
 if(name==='visibilitychange')h.document.hidden=true;for(const f of (name==='visibilitychange'?h.documentEvents:h.windowEvents)[name])f();
 assert(h.cancelCount>cancel);assert(s.paused);assert(el(h,'wingsCards').hidden);tap(h,'wingsHint');tap(h,'wingsMode');assert(!s.covered);
 if(h.document.hidden){tap(h,'wingsPause');assert(s.paused);}h.document.hidden=false;h.advance(60000);assert(s.paused);
 tap(h,'wingsPause');assert.equal(s.first,p[0]);old.emit('pointerdown');assert.equal(s.matched.length,0);card(h,p[1]).emit('pointerdown');assert.equal(s.matched.length,1);unchanged(h);
});
test('leaving mid-match closes the board and stale controls cannot affect train or menu',()=>{
 const h=begin(),stale=card(h,0),cancel=h.cancelCount;tap(h,'wingsHome');assert.equal(h.a.wingSession,null);assert(h.cancelCount>cancel);
 h.a.startTrain();stale.emit('pointerdown');for(const id of ['wingsStart','wingsHome','wingsMode','wingsHint','wingsMore','wingsRelease'])tap(h,id);
 assert.equal(h.a.currentScreen,'trainScreen');assert.equal(h.a.trainSession.index,0);unchanged(h);
});
test('pause on the flower scene stops flight and rejects detached flower events',()=>{
 const h=begin();finish(h);const f=el(h,'wingsFlowers').children[0];for(const fn of h.windowEvents.blur)fn();
 tap(h,'wingsAgain');assert(h.a.wingSession.paused);tap(h,'wingsPause');f.emit('pointerdown');assert.equal(h.a.wingSession.landing,null);unchanged(h);
});
test('reload after a partial match restores only existing adventure and Dashboard values',()=>{
 const h=begin();match(h,pairs(h)[0]);const n=sandbox(h.storage.get(key));assert.equal(n.a.currentScreen,'menuScreen');assert.equal(n.a.wingSession,null);
 n.a.show('parentsScreen');for(const [id,v]of [['pAccuracy','80%'],['pAverageMastery','62%'],['pMonsterRate','75%']])assert.equal(el(n,id).textContent,v);assert.equal(n.storage.get(key),h.raw);
});
test('does not overwrite a newer save from another tab',()=>{const h=begin(),raw=JSON.stringify({...sample(),coins:555});h.storage.set(key,raw);finish(h);tap(h,'wingsHome');assert.equal(h.storage.get(key),raw);});
test('continues to work without writable storage or available speech',()=>{const h=begin(sample(),{storageError:true,noSpeech:true});finish(h);assert.equal(h.a.wingSession.phase,'garden');unchanged(h);});
for(const stage of [1,2,3,4])test('stage '+stage+' Continue and existing controls survive both board sizes',()=>{
 const h=begin({...sample(),stage});finish(h);tap(h,'wingsMore');finish(h);tap(h,'wingsHome');el(h,'continueBtn').onclick();
 const scene=stage===1?h.a.scene:h.a.stage2Scene;assert(scene.hero&&scene.keys&&scene.playground);assert.equal(h.a.state.stage,stage);unchanged(h);
});
