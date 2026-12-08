// Simulated Pointer Events/API states. These tests are NOT an iPhone/Safari run.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs');

function start(stage=1){
  const h=sandbox({stage,coins:137,stars:42,unlocked:['cat'],mastery:{cat:80},custom:{keep:true}});
  const raw=h.storage.get('englishAdventureV11');
  h.els.get('continueBtn').onclick();
  return {h,raw,owner:stage===1?h.a.scene:h.a.stage2Scene,prefix:stage===1?'':'stage2'};
}
const key=(h,prefix,name)=>h.els.get(prefix?prefix+name[0].toUpperCase()+name.slice(1):name);

for(const stage of [1,2,3,4]){
  test(`Stage ${stage}: releasing jump leaves another pointer walking, then releasing walk stops`,()=>{
    const {h,raw,owner,prefix}=start(stage),right=key(h,prefix,'right'),jump=key(h,prefix,'jump');
    right.emit('pointerdown',11);jump.emit('pointerdown',12);owner.update();
    assert.ok(owner.hero.vx>0);assert.equal(owner.hero.vy,-620);
    jump.emit('pointerup',12);assert.equal(owner.keys.right,true);
    right.emit('pointerup',11);owner.update();assert.equal(owner.hero.vx,0);
    assert.equal(h.storage.get('englishAdventureV11'),raw);
  });
  test(`Stage ${stage}: two fingers holding one walk button release independently`,()=>{
    const {h,owner,prefix}=start(stage),right=key(h,prefix,'right');
    right.emit('pointerdown',11);right.emit('pointerdown',12);right.emit('pointerup',11);
    assert.equal(owner.keys.right,true);right.emit('pointercancel',12);assert.equal(owner.keys.right,false);
  });
  test(`Stage ${stage}: unrelated/stale release cannot cancel the current finger`,()=>{
    const {h,owner,prefix}=start(stage),right=key(h,prefix,'right');
    right.emit('pointerdown',11);right.emit('lostpointercapture',99);assert.equal(owner.keys.right,true);
    right.emit('pointerup',11);right.emit('pointerdown',12);right.emit('lostpointercapture',11);
    assert.equal(owner.keys.right,true);right.emit('lostpointercapture',12);assert.equal(owner.keys.right,false);
  });
  test(`Stage ${stage}: background resets fingers; returning needs a fresh press`,()=>{
    const {h,owner,prefix}=start(stage),right=key(h,prefix,'right');
    right.emit('pointerdown',11);h.windowEvents.pagehide.forEach(f=>f());assert.equal(owner.keys.right,false);
    right.emit('pointerdown',12);right.emit('pointerup',11);assert.equal(owner.keys.right,true);
    right.emit('pointerup',12);assert.equal(owner.keys.right,false);
  });
}

test('pointer capture failure still releases via document pointerup',()=>{
  const {h,owner}=start(),right=h.els.get('right');right.setPointerCapture=()=>{throw Error('capture unavailable');};
  right.emit('pointerdown',11);(h.documentEvents.pointerup||[]).forEach(f=>f({pointerId:11,preventDefault(){}}));
  assert.equal(owner.keys.right,false);
});
test('changing screens releases pointer ownership before Continue binds a new scene',()=>{
  const {h}=start(),right=h.els.get('right');right.emit('pointerdown',11);h.a.show('menuScreen');
  h.els.get('continueBtn').onclick();right.emit('pointerdown',12);right.emit('pointerup',11);
  assert.equal(h.a.scene.keys.right,true);right.emit('pointerup',12);assert.equal(h.a.scene.keys.right,false);
});
test('a held pointer cannot retrigger jump via duplicate pointerdown',()=>{
  const {h,owner}=start(),jump=h.els.get('jump');jump.emit('pointerdown',11);owner.hero.vy=0;
  jump.emit('pointerdown',11);assert.equal(owner.hero.vy,0);jump.emit('pointerup',11);
  jump.emit('pointerdown',11);assert.equal(owner.hero.vy,0,'new tap cannot jump twice before leaving the ground');
  owner.hero.body.blocked.down=false;owner.update();
  owner.hero.body.blocked.down=true;owner.update();assert.equal(owner.hero.vy,-620,'new tap is buffered until landing');
});
