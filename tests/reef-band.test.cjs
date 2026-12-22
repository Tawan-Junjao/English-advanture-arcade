const {test}=require('node:test'),assert=require('assert/strict'),{sandbox}=require('./helpers/game-harness.cjs'),store=require('../save-store.js');
const key='englishAdventureV11';
const old={...store.defaults(),coins:137,stars:42,words:14,reviewCorrect:8,reviewTotal:10,monsterNextWord:'egg',unlocked:['cat','dog','apple'],mastery:{apple:54,cat:70,dog:62},character:'girl',audioSettings:{mode:'auto',rate:.72,keep:42},adventure:{version:1,run:2,rewards:['stage1.coin.350','stage1.flower.0','future.flag']},future:{value:'keep'}};
const get=(h,id)=>h.els.get('reef'+id),hit=(h,id)=>get(h,id).emit('pointerdown'),cards=h=>get(h,'Board').children,press=(h,i)=>cards(h)[i].emit('pointerdown'),correct=h=>h.a.reef.options.indexOf(h.a.reef.words[h.a.reef.index]);
function open(h=sandbox()){hit(h,'Start');assert.equal(h.a.currentScreen,'reefScreen');return h;}
function win(h=open()){
 for(let j=0;j<3;j++){assert.equal(h.a.reef.index,j);press(h,correct(h));assert.equal(h.a.reef.phase,'found');hit(h,'Next');}
 assert.equal(h.a.reef.phase,'band');return h;
}
for(let stage=1;stage<=4;stage++){
 test('Sea tour preserves stage '+stage+', previous save bytes, rewards and unknown fields through Continue',()=>{
  const h=sandbox({...old,stage}),raw=h.storage.get(key),state=JSON.stringify(h.a.state);
  win(open(h));press(h,2);hit(h,'Play');hit(h,'Home');h.advance(6000);
  assert.equal(h.a.currentScreen,'menuScreen');assert.equal(h.a.reef,null);
  assert.equal(h.storage.get(key),raw);assert.equal(JSON.stringify(h.a.state),state);
  h.els.get('continueBtn').onclick();assert(h.a.scene||h.a.stage2Scene);assert.equal(h.a.state.stage,stage);assert.equal(h.storage.get(key),raw);
 });
}
test('Practice without an existing profile never creates one',()=>{let h=win();press(h,1);hit(h,'Home');assert.equal(h.storage.size,0);assert.equal(h.a.state.unlocked.length,0)});
test('A parallel tab writing a new save wins',()=>{const h=open(sandbox(old));h.storage.set(key,'newer');win(h);hit(h,'Home');assert.equal(h.storage.get(key),'newer')});
test('Quota errors and denied reads do not prevent practice',()=>{for(const opts of [{readError:true},{storageError:true}]){const h=win(open(sandbox(old,opts)));hit(h,'Home');assert.equal(h.storage.get(key),JSON.stringify(old))}});
test('All ten original words are covered before repeating and the three reefs rotate',()=>{
 const h=open(),seq=[];
 for(let n=0;n<10;n++){
  const s=h.a.reef;assert.equal(get(h,'Panel').dataset.tide,String(n%3));assert.equal(new Set(s.words).size,3);
  seq.push(...s.words);win(h);hit(h,'Again');
 }
 for(let i=0;i<seq.length;i+=10)assert.deepEqual(seq.slice(i,i+10),Array.from(h.a.WORDS));
});
test('Repeated random boards always have precisely one matching first letter and no early solution',()=>{
 const h=open();
 for(let k=0;k<15;k++){
  const s=h.a.reef;if(!s.letter)hit(h,'Mode');
  for(let n=0;n<3;n++){
   assert.equal(s.options.length,n?3:2);assert.equal(new Set(s.options.map(w=>w.word[0])).size,s.options.length);
   const word=s.words[n].word.toUpperCase();assert(!get(h,'Board').innerHTML.includes('>'+word+'<'));assert(!get(h,'Prompt').textContent.includes(word));
   assert(get(h,'Board').innerHTML.includes('<b>'+word[0]+'</b>'));press(h,correct(h));assert(get(h,'Board').innerHTML.includes('>'+word+'<'));hit(h,'Next');
  }hit(h,'Again');
 }
});
test('Wrong answer offers a hint without advancing, scoring or timing out',()=>{
 const h=open(),s=h.a.reef;press(h,1-correct(h));h.advance(120000);assert(s.hint&&s.miss);assert.equal(s.index,0);assert.equal(s.phase,'listen');
 assert(cards(h)[correct(h)].classList.contains('guide'));assert.equal(h.a.state.stars,0);assert.equal(h.a.state.coins,0);
});
test('First letter toggle keeps all choices and the same target',()=>{const h=open(),s=h.a.reef,before=s.options;hit(h,'Mode');assert(s.letter);hit(h,'Hint');hit(h,'Mode');assert(!s.letter&&!s.hint);assert.equal(before,s.options);assert.equal(s.index,0)});
test('Old choices, extra touches and rapid double answer cannot skip the next board',()=>{
 const h=open(),s=h.a.reef,b=cards(h)[correct(h)];b.listeners.pointerdown[0]({isPrimary:false});assert.equal(s.phase,'listen');hit(h,'Hint');b.emit('pointerdown');assert.equal(s.phase,'listen');
 const c=cards(h)[correct(h)];c.emit('pointerdown');c.emit('pointerdown');assert.equal(s.phase,'found');hit(h,'Next');hit(h,'Next');c.emit('pointerdown');assert.equal(s.phase,'listen');assert.equal(s.index,1);
});
test('Home during a question releases pending input and cancels speech',()=>{const h=open(),s=h.a.reef,n=h.cancelCount;hit(h,'Home');assert(h.cancelCount>n);assert(!h.a.reef);assert.equal(get(h,'Board').innerHTML,'');open(h);h.a.reefChoose(s,s.turn,0);assert.equal(h.a.reef.index,0)});
test('Eight notes maximum, undo permits replacement, switching guide restores the original song',()=>{
 const h=win(),s=h.a.reef;for(let i=0;i<10;i++)press(h,i%3);assert.equal(s.notes.length,8);
 hit(h,'Undo');press(h,2);const song=[0,1,2,0,1,2,0,2];assert.deepEqual([...s.notes],song);
 hit(h,'Guide');assert(s.guided);assert.equal(s.notes.length,0);press(h,0);hit(h,'Guide');assert.deepEqual([...s.notes],song);
});
for(let n=0;n<3;n++)test('Melody '+n+' highlights only the next pad and permits retries without lost notes',()=>{
 let h=open();for(let i=0;i<n;i++){win(h);hit(h,'Again');}win(h);hit(h,'Guide');const s=h.a.reef;
 for(let i=0;i<s.pattern.length;i++){const note=s.pattern[i];assert(cards(h)[note].classList.contains('guide'));press(h,(note+1)%3);assert.equal(s.notes.length,i);press(h,note);}
 assert.deepEqual(s.notes,s.pattern);assert(!cards(h).some(b=>b.classList.contains('guide')));press(h,0);assert.equal(s.notes.length,s.pattern.length);
});
test('Playback advances only once per 520ms beat, locks edits and stops at the end',()=>{
 const h=win(),s=h.a.reef;hit(h,'Play');assert.equal(s.phase,'band');[0,1,2].forEach(i=>press(h,i));hit(h,'Play');
 assert.equal(s.beat,0);press(h,1);hit(h,'Undo');hit(h,'Guide');hit(h,'Again');assert.equal(s.notes.length,3);assert.equal(h.a.reef,s);
 h.advance(519);assert.equal(s.beat,0);h.advance(1);assert.equal(s.beat,1);h.advance(520);assert.equal(s.beat,2);h.advance(520);assert.equal(s.phase,'band');assert.equal(s.beat,-1);
});
test('Stop playback and immediately replay without an old beat firing',()=>{const h=win(),s=h.a.reef;press(h,1);press(h,0);hit(h,'Play');h.advance(400);hit(h,'Play');hit(h,'Play');h.advance(200);assert.equal(s.beat,0);h.advance(900);assert.equal(s.phase,'band')});
test('Closing the band stops pending playback and rejects stale pads across trips',()=>{const h=win(),s=h.a.reef;press(h,1);hit(h,'Play');hit(h,'Home');win(open(h));const next=h.a.reef;h.advance(10000);h.a.reefTapNote(s,s.turn,1);assert.equal(next.phase,'band');assert.equal(next.notes.length,0)});
for(const e of ['blur','visibilitychange','pagehide'])test('Pause during playback on '+e+' preserves notes but never autoplays on return',()=>{
 const h=win(),s=h.a.reef;press(h,2);press(h,1);hit(h,'Play');
 const change=e==='visibilitychange';h.document.hidden=change;for(const cb of (change?h.documentEvents:h.windowEvents)[e])cb();
 h.advance(6000);assert(s.paused);assert.equal(s.phase,'band');assert.equal(s.beat,-1);hit(h,'Again');assert.equal(s,h.a.reef);
 if(change){hit(h,'Resume');assert(s.paused);h.document.hidden=false;}
 hit(h,'Resume');assert(!s.paused);assert.equal(s.phase,'band');assert.deepEqual([...s.notes],[2,1]);
});
test('Pausing during the question requires manual resume and does not change the answer',()=>{const h=open(),s=h.a.reef;const c=cards(h)[correct(h)];h.windowEvents.blur.forEach(f=>f());c.emit('pointerdown');assert.equal(s.phase,'listen');assert(s.paused);hit(h,'Resume');assert(!s.paused);press(h,correct(h));assert.equal(s.phase,'found')});
test('Missing musical audio has a visual fallback and makes no speech request',()=>{const h=win(),n=h.spoken.length;press(h,0);assert.match(get(h,'Prompt').textContent,/แสงสี/);assert.equal(h.spoken.length,n);assert.equal(h.a.reef.notes.length,1)});
test('Animated notes use the existing Web Audio context, disconnect and stop on exit',()=>{
 let starts=[],disconnected=0;
 class AudioContext{state='running';currentTime=1;createOscillator(){return {frequency:{},connect(){},start(){starts.push(this.frequency.value)},stop(){},disconnect(){disconnected++}}}createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}}}}
 const h=win(open(sandbox(old,{AudioContext})));[0,1,2].forEach(i=>press(h,i));hit(h,'Play');h.advance(520);hit(h,'Home');assert.deepEqual(starts,[261.63,329.63,392,261.63,329.63]);assert.equal(disconnected,5);
});
test('Bundled MP3 selection for word, first letter, replay and spelling stays intact',async()=>{
 const played=[],flush=async()=>{for(let i=0;i<70;i++)await Promise.resolve()};
 class Audio{setAttribute(){} pause(){} play(){played.push(this.src.split('/').at(-1).split('?')[0]);Promise.resolve().then(()=>this.onended?.());return Promise.resolve();}}
 const h=open(sandbox(old,{Audio,fetch:async()=>new Response(new Uint8Array([1]),{headers:{'content-type':'audio/mpeg'}})}));
 await flush();hit(h,'Mode');await flush();hit(h,'Hear');await flush();press(h,correct(h));await flush();hit(h,'Spell');await flush();for(let i=0;i<2;i++){h.advance(350);await flush();}
 assert.deepEqual(played,['word-cat','letter-c','letter-c','word-cat','letter-c','letter-a','letter-t'].map(f=>f+'.mp3'));
});
