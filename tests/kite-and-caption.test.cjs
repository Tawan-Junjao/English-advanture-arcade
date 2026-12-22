const {test}=require('node:test'),assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs'),Store=require('../save-store.js');
const key='englishAdventureV11';
const seed=stage=>({...Store.defaults(),stage,coins:137,stars:42,words:14,mastery:{cat:70},reviewCorrect:8,reviewTotal:10,monsterNextWord:'egg',unlocked:['cat','apple'],audioSettings:{rate:.72,extra:1},adventure:{version:1,run:2,rewards:['stage1.coin.350','future.flag']},future:{keep:1}});
const button=(h,name)=>h.els.get('kite'+name),hit=(h,name)=>button(h,name).emit('pointerdown'),pick=(h,name,i)=>button(h,name).children[i].emit('pointerdown');
function fly(stage=1){
 const h=sandbox(seed(stage)),raw=h.storage.get(key);hit(h,'Start');pick(h,'Pics',stage);pick(h,'Paints',stage-1);hit(h,'Fly');
 return {h,s:stage===1?h.a.scene:h.a.stage2Scene,raw};
}
for(const stage of [1,2,3,4]){
 test('Kite '+stage+' uses the current Continue stage and leaves player data byte-identical',()=>{
  const {h,s,raw}=fly(stage);assert.equal(h.a.state.stage,stage);assert.equal(s.friend.config.stage,stage);
  assert.equal(h.a.kiteChoice.paint,stage-1);assert.equal(h.a.kiteChoice.pic,stage);assert.equal(s.kite.bows,0);
  const initial=s.overlaps.length;
  h.a.show('menuScreen');hit(h,'Start');assert.equal(button(h,'PutAway').hidden,false);hit(h,'PutAway');
  assert.equal(h.a.kiteChoice,null);h.els.get('continueBtn').onclick();
  const o=stage===1?h.a.scene:h.a.stage2Scene;assert.equal(o.kite,undefined);assert.equal(o.overlaps.length,initial);
  assert.equal(h.storage.get(key),raw);
 });
 test('Jump '+stage+' charges only once per takeoff with unchanged impulse, cap and save',()=>{
  const {h,s,raw}=fly(stage);
  for(let i=1;i<=5;i++){
   s.hero.body.blocked.down=true;h.a.jumpAssistStep(s,stage,true);assert.equal(s.hero.vy,-620);
   h.a.jumpAssistStep(s,stage,true);s.hero.body.blocked.down=false;h.a.jumpAssistStep(s,stage,true);h.advance(250);
   assert.equal(s.kite.bows,Math.min(3,i));assert.equal(h.storage.get(key),raw);
  }
 });
 test('Stage '+stage+' pauses kite visuals during modal, hidden page and friend hunt',()=>{
  const {h,s,raw}=fly(stage),t=s.kite.t;
  h.a.openFriendGuide();s.update();h.a.jumpAssistStep(s,stage,true);assert.equal(s.kite.bows,0);assert.equal(s.kite.t,t);h.a.closeFriendGuide();
  h.document.hidden=true;s.update();assert.equal(s.kite.t,t);h.document.hidden=false;
  s.hero.x=s.friend.config.x;h.a.startFriendHunt(s);s.update();assert.equal(s.kite.sail.visible,false);assert.equal(s.kite.sticker.visible,false);
  h.a.stopFriendHunt(s);s.update();assert.equal(s.kite.sail.visible,true);assert.equal(h.storage.get(key),raw);
 });
 test('Caption '+stage+' keeps both edges inset without moving the pet or hitboxes',()=>{
  const {h,s}=fly(stage),f=s.friend,x=f.pet.x,base=f.tokens.map(t=>t.orb.x);
  for(const width of [86,172,241])for(const pos of [0,2,35,400,900,959,960]){
   f.bubble.displayWidth=width;const cam={width:960,scrollX:x-pos};h.a.positionFriendLabel(f,cam);
   const left=f.bubble.x-cam.scrollX-width/2;assert(left>=12&&left+width<=948);assert(f.bubble.visible);
   assert.equal(f.pet.x,x);assert.deepEqual(f.tokens.map(t=>t.orb.x),base);
  }
  for(const pos of [-1,961]){h.a.positionFriendLabel(f,{scrollX:x-pos,width:960});assert(!f.bubble.visible);}
 });
}
test('All ten pictures and four palettes update the preview without saving',()=>{
 const h=sandbox(seed(1)),raw=h.storage.get(key),choices=new Set();hit(h,'Start');
 assert.equal(button(h,'Pics').children.length,10);
 h.a.WORDS.forEach((w,i)=>{pick(h,'Pics',i);assert.equal(button(h,'Word').textContent,w.word.toUpperCase());
 for(let p=0;p<4;p++){pick(h,'Paints',p);choices.add(button(h,'Model').innerHTML);}});
 assert.equal(choices.size,40);assert.equal(h.storage.get(key),raw);
});
test('Dismissal discards draft, keeps equipped design and blocks stale inputs',()=>{
 const {h,raw}=fly();h.a.show('menuScreen');hit(h,'Start');const stale=button(h,'Pics').children[7];pick(h,'Pics',4);hit(h,'Back');
 hit(h,'Start');stale.emit('pointerdown');assert.equal(h.a.kiteDraft.pic,1);h.document.hidden=true;pick(h,'Pics',4);hit(h,'Fly');assert.equal(h.a.kiteDraft.pic,1);
 assert.equal(h.storage.get(key),raw);assert.equal(sandbox(JSON.parse(raw)).a.kiteChoice,null);
});
test('Completed run requires explicit replay even with a kite',()=>{
 const h=sandbox(seed(5)),raw=h.storage.get(key);hit(h,'Start');hit(h,'Fly');assert.equal(h.a.currentScreen,'completedScreen');
 assert.equal(h.storage.get(key),raw);assert.equal(h.games.length,0);assert.equal(h.a.state.stage,5);
});
test('Kite cannot bypass the gate or supply the next answer on a modal',()=>{
 const {h,s,raw}=fly();s.openGate();assert(s.modal);hit(h,'Start');hit(h,'Fly');assert.equal(h.a.currentScreen,'gameScreen');assert.equal(h.a.kiteDraft,null);
 assert.equal(h.storage.get(key),raw);assert.equal(h.a.state.stage,1);
});
test('Reduced motion removes gusts and lag while retaining bow feedback',()=>{
 const {h,s}=fly();s.kite.reduced=true;h.a.jumpAssistStep(s,1,true);h.a.updateKite(s,true);
 assert.equal(s.kite.bows,1);assert.equal(s.kite.burst,0);assert.equal(s.kite.sail.rotation,0);
});
