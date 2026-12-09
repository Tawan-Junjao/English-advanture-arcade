const {test}=require('node:test'),assert=require('node:assert/strict');
const {sandbox}=require('./helpers/game-harness.cjs');
const gate=h=>{h.a.show('gameScreen');h.a.createGame();h.a.scene.openGate();};

test('game bootstraps without speechSynthesis and retains menu and saves',()=>{const h=sandbox({coins:12},{noSpeech:true});assert.equal(h.a.state.coins,12);h.a.startMonsterEscape();h.advance(300);assert.equal(h.a.currentScreen,'monsterScreen');});
test('background visibility clears held movement and old sound prompt cannot play hidden',()=>{const h=sandbox();gate(h);const owner=h.a.scene;owner.modal=false;h.els.get('right').emit('pointerdown',1);h.document.hidden=true;for(const fn of h.documentEvents.visibilitychange)fn();assert.equal(owner.keys.right,false);h.advance(300);assert.equal(h.spoken.length,0);});
test('pointercancel/lost capture release movement without cancelling the other control',()=>{const h=sandbox();gate(h);const s=h.a.scene;s.modal=false;h.els.get('right').emit('pointerdown',1);h.els.get('jump').emit('pointerdown',2);h.els.get('jump').emit('pointercancel',2);assert.equal(s.keys.right,true);h.els.get('right').emit('lostpointercapture',1);assert.equal(s.keys.right,false);});
test('audio preferences are additive and survive a save/reload',()=>{const h=sandbox({coins:21,stage:3,unlocked:['cat'],mastery:{cat:55}});h.els.get('voiceRate').oninput({target:{value:'.72'}});h.els.get('voiceRate').onchange();const next=sandbox(h.storage.get('englishAdventureV11'));assert.equal(next.a.state.coins,21);assert.equal(next.a.state.stage,3);assert.equal(next.a.state.mastery.cat,55);assert.equal(next.a.state.audioSettings.mode,'piper-first');assert.equal(next.a.state.audioSettings.rate,.72);});
test('Monster loss replaces old keys with a single full-width Retry button',()=>{const h=sandbox({words:3});h.a.startMonsterEscape();h.advance(16000);const buttons=h.els.get('monsterLetters').children;assert.equal(buttons.length,1);assert.equal(buttons[0].id,'monsterRetry');buttons[0].onclick();assert.equal(h.els.get('monsterLetters').children.length,5);});

const flush=async()=>{for(let i=0;i<100;i++)await Promise.resolve();};
for(const mode of [undefined,'auto','piper','piper-first'])test('old save mode '+mode+' plays primary MP3 without rewriting storage on load',async()=>{
 const requests=[],media=[];
 class Audio {setAttribute(){}pause(){}play(){media.push(this);return Promise.resolve();}}
 const seed={coins:137,stars:42,stage:3,words:14,unlocked:['cat','apple'],mastery:{cat:70,apple:54},reviewTotal:10,reviewCorrect:8,monsterNextWord:'egg',adventure:{version:1,run:2,rewards:['stage1.coin.350']},audioSettings:{mode,voiceName:'Test English',rate:.72,extension:{keep:true}}};
 const raw=JSON.stringify(seed),h=sandbox(raw,{Audio,fetch:async file=>{requests.push(file);return new Response(new Uint8Array([1,2,3]),{headers:{'content-type':'audio/mpeg'}});}});
 const p=h.a.speak('apple');await flush();assert.deepEqual(requests,['audio/word-apple.mp3?v=piper-ljspeech-word-pace-r11']);assert.equal(media.length,1);assert.equal(h.spoken.length,0);assert.equal(media[0].playbackRate,.72/.78);media[0].onended();assert.equal(await p,true);
 assert.equal(h.storage.get('englishAdventureV11'),raw);assert.equal(h.a.state.monsterNextWord,'egg');assert.equal(h.a.state.mastery.apple,54);
});
test('saving sound speed upgrades only audio policy and preserves nested extensions and progress',()=>{
 const h=sandbox({coins:137,stars:42,stage:3,words:14,unlocked:['cat'],mastery:{cat:70},reviewTotal:10,reviewCorrect:8,monsterNextWord:'egg',adventure:{version:1,run:2,rewards:['stage1.coin.350']},audioSettings:{mode:'auto',voiceName:'Test English',rate:.72,extension:{keep:true}},future:{keep:'yes'}});
 const before=JSON.parse(JSON.stringify(h.a.state));h.els.get('voiceRate').oninput({target:{value:'.8'}});h.els.get('voiceRate').onchange();
 const next=JSON.parse(h.storage.get('englishAdventureV11'));assert.equal(next.audioSettings.mode,'piper-first');assert.equal(next.audioSettings.rate,.8);assert.deepEqual(next.audioSettings.extension,{keep:true});
 for(const key of Object.keys(before).filter(k=>!['audioSettings','lastPlayed'].includes(k)))assert.deepEqual(next[key],before[key],key);
 assert.equal(sandbox(JSON.stringify(next)).a.state.audioSettings.mode,'piper-first');
});
test('audio setting save failure keeps original raw save and reports failure',()=>{
 const raw=JSON.stringify({coins:99,audioSettings:{mode:'auto',rate:.72}}),h=sandbox(raw,{storageError:true});h.els.get('voiceRate').oninput({target:{value:'.8'}});h.els.get('voiceRate').onchange();assert.equal(h.storage.get('englishAdventureV11'),raw);assert.equal(h.els.get('saveNotice').hidden,false);
});
test('Settings offers one primary voice and labels system selection as fallback',()=>{
 const fs=require('node:fs'),path=require('node:path'),html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');assert.doesNotMatch(html,/id="audioMode"/);assert.match(html,/เสียงหลัก: LJSpeech/);assert.match(html,/เสียงสำรองของเครื่อง \(เมื่อไฟล์เสียงเล่นไม่ได้\)/);
 const h=sandbox();h.a.show('settingsScreen');assert.equal(h.els.get('voiceSelect').disabled,false);
});

