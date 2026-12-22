const {test}=require('node:test'),assert=require('node:assert/strict'),{sandbox}=require('./helpers/game-harness.cjs'),store=require('../save-store.js');
const key='englishAdventureV11';
const old={...store.defaults(),coins:137,stars:42,words:14,reviewCorrect:8,reviewTotal:10,monsterWins:9,monsterLosses:3,monsterNextWord:'egg',unlocked:['cat','dog','apple'],mastery:{apple:54,cat:70,dog:62},character:'girl',audioSettings:{mode:'auto',rate:.72,keep:42},adventure:{version:1,run:2,rewards:['stage1.coin.350','stage1.flower.0','future.flag']},future:{value:'keep'}};
const el=(h,id)=>h.els.get('orbit'+id),hit=(h,id)=>el(h,id).emit('pointerdown'),s=h=>h.a.orbit;
const card=(h,correct=true)=>el(h,'Choices').children[s(h).options.findIndex(x=>(x===s(h).words[s(h).index])===correct)];
function open(h=sandbox()){hit(h,'Start');assert.equal(h.a.currentScreen,'orbitScreen');return h;}
function draw(h){card(h).emit('pointerdown');assert.equal(s(h).phase,'draw');}
function finish(h){
 draw(h);const w=s(h).words[s(h).index];
 for(const p of h.a.ORBIT_PATHS[w.word])hit(h,'Help');
 assert.equal(s(h).phase,'prize');assert.equal(el(h,'Word').textContent,w.word.toUpperCase());
}
function tour(h){
 for(let i=0;i<3;i++){assert.equal(s(h).index,i);finish(h);hit(h,'Next');}
 assert.equal(s(h).phase,'gallery');return h;
}
function event(h,id,name,args={}){
 for(const f of el(h,id).listeners[name]||[])f({preventDefault(){},pointerId:1,button:0,target:el(h,id),...args});
}
const path=h=>h.a.ORBIT_PATHS[s(h).words[s(h).index].word];
function send(h,id,name,i,extra={}){
 el(h,'Map').getBoundingClientRect=()=>({left:8,top:9,width:384,height:384});
 const [x,y]=path(h)[i];event(h,id,name,{clientX:x*4+8,clientY:y*4+9,...extra});
}
for(let stage=1;stage<=5;stage++)test('Orbit: unchanged save, current stage, unknown fields and rewards '+stage,()=>{
 const h=sandbox({...old,stage}),raw=h.storage.get(key),before=JSON.stringify(h.a.state);
 tour(open(h));el(h,'Choices').children[1].emit('pointerdown');hit(h,'Home');
 assert.equal(s(h),null);assert.equal(JSON.stringify(h.a.state),before);
 h.els.get('continueBtn').onclick();assert.equal(h.a.currentScreen,stage===5?'completedScreen':stage===1?'gameScreen':'stage2Screen');
 h.advance(4000);assert.equal(h.storage.get(key),raw);assert.equal(h.a.state.stage,stage);
});
test('First visit never creates storage or grants practice points',()=>{
 const h=tour(open());hit(h,'Home');assert.equal(h.storage.size,0);assert.equal(h.a.state.unlocked.length,0);
});
test('Orbit can play when storage is denied, full or replaced by a parallel tab',()=>{
 for(const opts of [{readError:true},{storageError:true},{}]){
  const h=open(sandbox(old,opts));h.storage.set(key,'parallel');tour(h);hit(h,'Home');assert.equal(h.storage.get(key),'parallel');
 }
});
test('Every drawing matches an existing word, has distinct points inside its square and approachable spacing',()=>{
 const h=open();assert.deepEqual(Object.keys(h.a.ORBIT_PATHS).sort(),Array.from(h.a.WORDS,w=>w.word).sort());
 for(const pts of Object.values(h.a.ORBIT_PATHS)){
  assert(pts.length>=5&&pts.length<=7);
  for(const [i,[x,y]] of pts.entries()){
   assert(x>=8&&x<=88&&y>=8&&y<=88);
   if(i>0)assert(Math.hypot(x-pts[i-1][0],y-pts[i-1][1])>=20);
  }
 }
});
test('Three distinct target pictures, rotate through all ten, two then three different options',()=>{
 const h=open(),seen=[];
 for(let j=0;j<4;j++){
  const names=Array.from(s(h).words,x=>x.word);
  assert.equal(new Set(names).size,3);seen.push(...names);
  for(let i=0;i<3;i++){
   assert.equal(new Set(s(h).options).size,i?3:2);assert(s(h).options.includes(s(h).words[i]));
   finish(h);hit(h,'Next');
  }
  hit(h,'Next');
 }
 assert.equal(new Set(seen.slice(0,10)).size,10);
});
test('Wrong picture only offers help, stale controls are ignored and no word is revealed',()=>{
 const h=open(),stale=card(h);
 card(h,false).emit('pointerdown');assert(s(h).hint);stale.emit('pointerdown');
 assert.equal(s(h).phase,'choose');assert(el(h,'Prize').hidden);
 assert(!el(h,'Choices').innerHTML.toLowerCase().includes('cat'));
 hit(h,'Help');assert.equal(s(h).phase,'choose');assert(el(h,'Spell').hidden);
 draw(h);hit(h,'Next');assert.equal(s(h).phase,'draw');assert(el(h,'Prize').hidden);
});
test('Trace a continuous path in CSS space and release at the last point',()=>{
 const h=open();draw(h);send(h,'Map','pointerdown',0);
 for(let i=1;i<path(h).length;i++)send(h,'Map','pointermove',i);
 assert.equal(s(h).phase,'prize');assert.equal(s(h).drag,null);
 send(h,'Map','pointermove',0);assert.equal(s(h).count,path(h).length);
});
test('A distant point, duplicate event or extra contact does not advance',()=>{
 const h=open();draw(h);send(h,'Map','pointerdown',0,{button:2});send(h,'Map','pointerdown',0,{isPrimary:false});assert.equal(s(h).count,0);
 send(h,'Map','pointerdown',0);send(h,'Map','pointermove',0);send(h,'Map','pointermove',3);
 send(h,'Map','pointermove',1,{pointerId:2});send(h,'Map','pointerdown',1,{pointerId:2});hit(h,'Help');assert.equal(s(h).count,1);
});
for(const type of ['pointercancel','lostpointercapture','pointerup'])test('Trace survives '+type+' and continues at the same star',()=>{
 const h=open();draw(h);send(h,'Map','pointerdown',0);event(h,'Map',type);assert.equal(s(h).drag,null);
 send(h,'Map','pointermove',1);assert.equal(s(h).count,1);send(h,'Map','pointerdown',1);assert.equal(s(h).count,2);
});
test('Capture refusal and pointer release outside the square do not leave a drag',()=>{
 const h=open();draw(h);el(h,'Map').setPointerCapture=()=>{throw Error('denied');};
 send(h,'Map','pointerdown',0);h.documentEvents.pointerup.forEach(f=>f({pointerId:1,preventDefault(){}}));assert.equal(s(h).drag,null);
});
test('Pressing activate with the keyboard completes the path, synthetic click following touch does not advance twice',()=>{
 const h=open();draw(h);event(h,'Star','click',{detail:1,pointerType:'touch'});assert.equal(s(h).count,0);
 for(const p of path(h))event(h,'Star','click',{detail:0});assert.equal(s(h).phase,'prize');
});
for(const type of ['blur','pagehide','visibilitychange'])test('Orbit: '+type+' stops sound, releases capture, and requires manual resume',()=>{
 const h=open();draw(h);send(h,'Map','pointerdown',0);const before=h.cancelCount;
 if(type==='visibilitychange')h.document.hidden=true;
 (h.windowEvents[type]||h.documentEvents[type]).forEach(f=>f());
 assert(s(h).paused&&s(h).drag===null);assert(h.cancelCount>before);hit(h,'Help');assert.equal(s(h).count,1);
 h.document.hidden=false;const n=h.spoken.length;hit(h,'Resume');assert.equal(h.spoken.length,n);hit(h,'Help');assert.equal(s(h).count,2);
});
test('All actions are locked during pause and old pictures cannot cross sessions',()=>{
 const h=open(),first=card(h);h.windowEvents.blur.forEach(f=>f());first.emit('pointerdown');hit(h,'Home');assert(s(h).paused);
 hit(h,'Resume');first.emit('pointerdown');assert.equal(s(h).phase,'choose');hit(h,'Home');hit(h,'Start');first.emit('pointerdown');assert.equal(s(h).phase,'choose');
});
test('No timeout, automatic next card or automatic replay',()=>{
 const h=open();h.advance(60000);assert.equal(s(h).phase,'choose');finish(h);h.advance(60000);
 assert.equal(s(h).index,0);assert.equal(s(h).phase,'prize');hit(h,'Next');finish(h);hit(h,'Next');finish(h);hit(h,'Next');
 h.advance(60000);assert.equal(s(h).phase,'gallery');
});
test('Album pictures speak the chosen word and Home cancels audio',async()=>{
 const h=tour(open());el(h,'Choices').children[1].emit('pointerdown');
 assert.equal(s(h).highlight.word,'apple');await new Promise(resolve=>setImmediate(resolve));assert.equal(h.spoken.at(-1).text.toLowerCase(),'apple');
 const before=h.cancelCount;hit(h,'Home');assert(h.cancelCount>before);assert.equal(s(h),null);
});
test('A selected kite is retained, but never persisted, while visiting the stars',()=>{
 const h=sandbox(old);h.els.get('kiteStart').emit('pointerdown');h.els.get('kiteFly').emit('pointerdown');const k=h.a.kiteChoice;
 h.a.show('menuScreen');tour(open(h));hit(h,'Home');assert(k&&h.a.kiteChoice===k);
});
