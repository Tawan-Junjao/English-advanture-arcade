const {test}=require('node:test'),assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs'),store=require('../save-store.js');
const key='englishAdventureV11';
const spots=[[350,530,740,980],[300,520,710,920],[300,520,780,990],[300,560,840,1080]];
function seed(stage,n=0){
 const rewards=['future.flag','stage1.chest',...spots[stage-1].slice(0,n).map(x=>'stage'+stage+'.coin.'+x)];
 return {...store.defaults(),coins:137,stars:42,words:14,stage,character:'girl',unlocked:['cat','apple'],mastery:{cat:70},reviewCorrect:8,reviewTotal:10,monsterNextWord:'egg',adventure:{version:1,run:5,rewards,extra:1},audioSettings:{rate:.72,extra:true},future:{keep:true}};
}
const el=(h,id)=>h.els.get('dino'+id),hit=(h,id)=>el(h,id).emit('pointerdown'),board=(h,i)=>el(h,'Board').children[i],tool=(h,i)=>el(h,'Tools').children[i].emit('pointerdown');
function game(h){h.els.get('continueBtn').onclick();return h.a.scene||h.a.stage2Scene;}
function open(h=sandbox(seed(1))){hit(h,'Start');return h;}
const pick=(h,ok=true)=>board(h,1+(ok?h.a.dino.answer:1-h.a.dino.answer)).emit('pointerdown');
function trio(h){for(let i=0;i<3;i++){pick(h);tool(h,1);}assert.equal(h.a.dino.phase,'rainbow');}
for(const stage of [1,2,3,4]){
 test('Stage '+stage+' hatches only with three unique current-stage coins and preserves the old schema',()=>{
  for(const n of [0,1,2,3,4]){
   const data=seed(stage,n);data.adventure.rewards.push('stage'+stage+'.chest','stage'+(stage%4+1)+'.coin.300',...data.adventure.rewards);
   const h=sandbox(data),o=game(h);
   assert.equal(h.a.dinoCount(stage),Math.min(3,n));assert.equal(!!o.hatchling,n>=3);
   const markup=h.els.get(stage===1?'adventureGoal':'extraStageSubtitle').innerHTML;
   assert(markup.includes('dino-hud'));assert.equal(markup.includes('เก็บครบแล้ว'),n>=3);
   assert.equal(h.storage.get(key),JSON.stringify(data));
  }
 });
 test('Stage '+stage+' crossing the threshold preserves ordinary awards, subsequent coins and reload',()=>{
  const h=sandbox(seed(stage,2)),o=game(h),count=o.overlaps.length,collide=o.overlaps.find(x=>x.b===o.coins).cb;
  const [c,d]=o.coins.items;collide(o.hero,c);collide(o.hero,c);o.update();const a=o.hatchling;
  assert(a&&a.g.visible);assert.equal(h.a.state.coins,138);assert.equal(h.a.state.stars,42);
  collide(o.hero,d);assert.equal(o.hatchling,a);assert.equal(o.overlaps.length,count);
  const raw=h.storage.get(key),saved=JSON.parse(raw);assert.equal(saved.coins,139);assert.equal(saved.adventure.rewards.length,6);
  assert(!raw.includes('dino'));assert.equal(saved.schemaVersion,1);assert.equal(saved.adventure.extra,1);
  const back=sandbox(raw);assert(game(back).hatchling);assert.equal(back.storage.get(key),raw);
 });
 test('Stage '+stage+' jumps, friend hunt, modal and background do not add input, timers or rewards',()=>{
  const h=sandbox(seed(stage,3)),o=game(h),a=o.hatchling,n=h.timers.size;
  h.a.jumpAssistStep(o,stage,true);assert.equal(o.hero.vy,-620);o.update();assert(a.b.visible);
  o.modal=true;const t=a.t;o.update();assert.equal(a.t,t);o.modal=false;
  h.document.hidden=true;o.update();assert.equal(a.t,t);h.document.hidden=false;
  assert.equal(h.timers.size,n);
  o.hero.x=o.friend.config.x;h.a.startFriendHunt(o);o.update();assert(!a.g.visible&&!a.b.visible);
  h.a.stopFriendHunt(o);o.update();assert(a.g.visible);a.reduced=true;
  // The existing friend toast has its own 1300 ms dismissal.
  h.advance(1300);o.hero.body.blocked.down=false;h.a.jumpAssistStep(o,stage);h.advance(150);o.hero.body.blocked.down=true;
  h.a.jumpAssistStep(o,stage,true);o.update();assert(!a.b.visible);assert.equal(h.timers.size,n);
  assert.equal(h.storage.get(key),JSON.stringify(seed(stage,3)));
 });
 test('Stage '+stage+' guest, hatched friend and all words leave dashboard data byte-identical',()=>{
  for(const count of [0,3]){
   const data=seed(stage,count),h=open(sandbox(data)),visited=new Set(),words=[];
   for(let i=0;i<4;i++){
    visited.add(h.a.dino.stage);const group=h.a.dino.words.map(x=>x.word);assert.equal(new Set(group).size,3);words.push(...group);
    trio(h);hit(h,'Change');if(i<3)tool(h,0);
   }
   assert.equal(new Set(words.slice(0,10)).size,10);assert.equal(visited.size,4);
   hit(h,'Home');assert.equal(h.a.dino,null);h.a.show('parentsScreen');
   assert.equal(h.storage.get(key),JSON.stringify(data));assert.equal(h.storage.size,1);
  }
 });
}
test('No written answer, correct first letter, distinct distractor, free retries and replay only by request',()=>{
 const h=open();
 for(let r=0;r<4;r++){
  for(let i=0;i<3;i++){
   const s=h.a.dino,w=s.words[i].word.toUpperCase();assert.equal(s.index,i);assert.equal(s.phase,'ask');
   assert.equal(new Set(s.letters).size,2);assert.equal(s.letters[s.answer],w[0]);
   pick(h,false);h.advance(60000);assert.equal(s.phase,'ask');assert(s.hint);
   assert(!el(h,'Board').innerHTML.includes(w));assert(!el(h,'Tools').innerHTML.includes('สะกด'));
   assert(board(h,1+s.answer).classList.contains('lit'));pick(h);h.advance(60000);
   assert.equal(s.phase,'pop');assert(el(h,'Board').innerHTML.includes(w));tool(h,1);
  }
  h.advance(60000);assert.equal(h.a.dino.phase,'rainbow');tool(h,0);
 }
});
for(const type of ['blur','pagehide','visibilitychange'])test('Pause, cancellation and manual resume on '+type,()=>{
 const h=open(),s=h.a.dino,old=board(h,1+s.answer),before=h.cancelCount;
 if(type==='visibilitychange')h.document.hidden=true;
 (h.windowEvents[type]||h.documentEvents[type]).forEach(fn=>fn());
 assert(s.paused&&h.cancelCount>before);old.emit('pointerdown');hit(h,'Change');assert.equal(s.stage,1);
 h.document.hidden=false;h.advance(30000);assert(s.paused);board(h,0).emit('pointerdown');
 assert(!s.paused);old.emit('pointerdown');assert.equal(s.phase,'ask');pick(h);assert.equal(s.phase,'pop');
});
test('Secondary pointers, synthetic follow-up clicks and obsolete options cannot skip turns',()=>{
 const h=open(),s=h.a.dino,b=board(h,s.answer+1);
 for(const f of b.listeners.pointerdown)f({isPrimary:false,preventDefault(){}});
 for(const f of b.listeners.click)f({detail:1,pointerType:'touch'});
 assert.equal(s.phase,'ask');hit(h,'Change');b.emit('pointerdown');assert.equal(s.phase,'ask');
 const target=board(h,s.answer+1);for(const f of target.listeners.click)f({detail:0});
 const next=el(h,'Tools').children[1];next.emit('pointerdown');next.emit('pointerdown');target.emit('pointerdown');
 assert.equal(s.index,1);assert.equal(s.phase,'ask');hit(h,'Home');hit(h,'Start');target.emit('pointerdown');
 assert.notEqual(h.a.dino,s);assert.equal(h.a.dino.phase,'ask');
});
test('Album repeats the selected full word and leaving the house stops playback',async()=>{
 const h=open();trio(h);board(h,1).emit('pointerdown');await new Promise(r=>setImmediate(r));
 assert.equal(h.spoken.at(-1).text.toLowerCase(),'dog');const n=h.cancelCount;
 hit(h,'Home');assert.equal(h.a.dino,null);assert(h.cancelCount>n);
});
test('No writes to missing, legacy, protected or unreadable saves from guest play',()=>{
 for(const raw of [undefined,'bad json','{"coins":1234,"stage":4}','{"schemaVersion":21}']){
  const h=open(sandbox(raw));trio(h);hit(h,'Home');assert.equal(h.storage.get(key),raw);assert.equal(h.storage.size,raw===undefined?0:1);
 }
});
test('Replay starts a fresh egg for the new run and retains cumulative learning and old fields',()=>{
 const h=sandbox({...seed(1,3),stage:5});assert(h.a.dinoHatched(1));game(h);assert.equal(h.a.currentScreen,'completedScreen');
 h.els.get('replayBtn').onclick();h.boy.onclick();assert(!h.a.scene.hatchling);assert.equal(h.a.state.adventure.run,6);
 assert.equal(h.a.state.coins,137);assert.equal(h.a.state.mastery.cat,70);assert.equal(h.a.state.future.keep,true);
});
test('Bubble word, requested initial, retry, pop, spelling and album use the existing slow MP3 clips',async()=>{
 const clips=[],flush=async()=>{for(let n=0;n<60;n++)await Promise.resolve();};
 class Audio{
  setAttribute(){} pause(){}
  play(){clips.push(this.src.split('/').at(-1).split('?')[0]);Promise.resolve().then(()=>this.onended?.());return Promise.resolve();}
 }
 const h=open(sandbox(seed(4),{Audio,fetch:async()=>new Response(new Uint8Array([1]),{headers:{'content-type':'audio/mp3'}})}));
 await flush();tool(h,1);await flush();pick(h,false);await flush();pick(h);await flush();tool(h,0);await flush();
 h.advance(350);await flush();h.advance(350);await flush();
 assert.deepEqual(clips,['word-cat','letter-c','letter-c','word-cat','letter-c','letter-a','letter-t'].map(x=>x+'.mp3'));
 tool(h,1);await flush();pick(h);tool(h,1);await flush();pick(h);tool(h,1);await flush();
 board(h,2).emit('pointerdown');await flush();assert.equal(clips.at(-1),'word-fish.mp3');assert.equal(h.spoken.length,0);
});
test('Bubble play never overwrites a different tab and never stores an extra collectible',()=>{
 const h=open(sandbox(seed(1,3))),newer=JSON.stringify({...seed(3,4),coins:99999});
 h.storage.set(key,newer);trio(h);hit(h,'Home');assert.equal(h.storage.get(key),newer);
 const o=game(h);o.overlaps.find(x=>x.b===o.coins).cb(o.hero,o.coins.items[0]);assert.equal(h.storage.get(key),newer);
});
test('A failed coin save leaves a two-coin save unchanged and reload cannot keep a third coin or hatchling',()=>{
 const data=seed(1,2),h=sandbox(data,{storageError:true}),o=game(h);
 o.overlaps.find(x=>x.b===o.coins).cb(o.hero,o.coins.items[0]);const raw=h.storage.get(key);
 assert.equal(raw,JSON.stringify(data));assert(!game(sandbox(raw)).hatchling);
});
test('Reduced motion suppresses the bubble burst on an actual takeoff',()=>{
 const h=sandbox(seed(2,3)),o=game(h);o.hatchling.reduced=true;
 h.a.jumpAssistStep(o,2,true);o.update();assert.equal(o.hero.vy,-620);
 assert.equal(o.hatchling.burst,0);assert(!o.hatchling.b.visible);
});
