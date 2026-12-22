// Audit harness: evaluates a copy in memory; never writes game source or real player storage.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..', '..');
const source = fs.readFileSync(path.join(root, 'main.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
function sandbox(seed, opts = {}) {
  const els = new Map(), timers = new Map(), spoken = [], games = [], storage = new Map();
  if (seed !== undefined) storage.set('englishAdventureV11', typeof seed === 'string' ? seed : JSON.stringify(seed));
  let now = 0, nextId = 0, cancelCount = 0;
  class Element {
    constructor(id = '', classes = '') { this.id = id; this.children = []; this.dataset = {}; this.style = {}; this.listeners = {}; this.textContent = ''; this.disabled = false; this.attrs = {}; const c = new Set(classes.split(/\s+/).filter(Boolean)); this.classList = {add:(...v)=>v.forEach(x=>c.add(x)),remove:(...v)=>v.forEach(x=>c.delete(x)),contains:x=>c.has(x),toggle:(x,b)=>b ? c.add(x) : c.delete(x)}; }
    set innerHTML(value) { this._html = value; this.children = []; for (const m of value.matchAll(/<(button|span|option)\b([^>]*)>(.*?)<\/\1>/gs)) { const e = new Element(/id="([^"]+)"/.exec(m[2])?.[1] || '', /class="([^"]+)"/.exec(m[2])?.[1] || ''); e.textContent = m[3]; for(const a of m[2].matchAll(/data-([\w-]+)="([^"]*)"/g))e.dataset[a[1]]=a[2]; e.disabled=/\bdisabled\b/.test(m[2]); this.children.push(e); if(e.id)els.set(e.id,e); } }
    get innerHTML(){return this._html || '';}
    addEventListener(t,f){(this.listeners[t] ||= []).push(f);}
    emit(t, id=1){for(const f of this.listeners[t]||[])f({preventDefault(){},pointerId:id});}
    setPointerCapture(){} releasePointerCapture(){} setAttribute(k,v){this.attrs[k]=v;}
    getContext(){return {fillRect(){},drawImage(){}};}
    appendChild(e){this.children.push(e);} remove(){}
    insertAdjacentHTML(pos,text){const old=this.children.slice();this.innerHTML=text;this.children=[...old,...this.children];}
  }
  for(const m of html.matchAll(/<\w+\b[^>]*\bid="([^"]+)"[^>]*>/g))els.set(m[1],new Element(m[1],/class="([^"]+)"/.exec(m[0])?.[1] || ''));
  const boy=new Element(),girl=new Element();boy.dataset.character='boy';girl.dataset.character='girl';
  const body=new Element();
  const all=()=>[...els.values()].flatMap(e=>[e,...e.children]);
  const queryAll=s=>{
    if(s==='[data-character]')return [boy,girl];
    if(s==='.screen')return [...els.values()].filter(e=>e.classList.contains('screen'));
    if(s==='.back')return [];
    if(s==='.slot')return [...els.get('monsterSlots').children,...els.get('slots').children].filter(e=>e.classList.contains('slot'));
    if(s.startsWith('#') && s.includes(' ')){const [id,q]=s.split(' ');return (els.get(id.slice(1))?.children||[]).filter(e=>q==='button'||e.classList.contains(q.slice(1)));}
    if(s.startsWith('.'))return all().filter(e=>e.classList.contains(s.slice(1)));
    return [];
  };
  const documentEvents={},windowEvents={};
  const document={body,hidden:false,documentElement:{style:{setProperty(){}}},addEventListener:(name,fn)=>{(documentEvents[name]||=[]).push(fn);},querySelector:s=>s.startsWith('#')&&!s.includes(' ')?els.get(s.slice(1))||null:queryAll(s)[0]||null,querySelectorAll:queryAll,createElement:()=>new Element()};
  function schedule(fn,ms,repeat){const id=++nextId;timers.set(id,{fn,at:now+ms,ms,repeat});return id;}
  function advance(ms){const end=now+ms;let count=0;while(true){const next=[...timers.entries()].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at||a[0]-b[0])[0];if(!next)break;if(++count>1000)throw Error('timer loop');const [id,t]=next;now=Math.max(now,t.at);if(t.repeat)t.at=now+t.ms;else timers.delete(id);t.fn();}now=end;}
  function sprite(x,y,key,frame){const data={};const obj={x,y,key,frame,active:true,body:{checkCollision:{},enable:true,blocked:{down:true},touching:{down:false,up:false},velocity:{x:0,y:0},setVelocityX(v){this.velocity.x=v;return this;},setImmovable(v){this.immovable=v;return this;},setFriction(x,y){this.friction={x,y};return this;},setAllowGravity(){},setSize(){return this;},setOffset(){return this;}},anims:{play(){},stop(){}},setData(k,v){data[k]=v;return this;},getData:k=>data[k],disableBody(){this.active=false;return this;},setVelocityX(v){this.vx=v;return this;},setVelocityY(v){this.vy=v;return this;},setFrame(v){this.frame=v;return this;}};obj.setText=v=>{obj.text=v;return obj;};obj.setVisible=v=>{obj.visible=v;return obj;};for(const n of ['setOrigin','setStrokeStyle','setDisplaySize','setScale','setCollideWorldBounds','setFlipX','refreshBody','setTint','setAlpha','setScrollFactor'])obj[n]=()=>obj;return obj;}
  class Scene {
    constructor(name){this.name=name;this.loaded=[];this.overlaps=[];this.textures={exists:()=>true};this.events={once(){}};this.scene={stop:()=>this.stopped=true};this.load={on(){},once(){},off(){},image:(key,file)=>this.loaded.push({key,file}),spritesheet:(key,file,config)=>this.loaded.push({key,file,config})};this.game={loop:{delta:16.67}};this.add={graphics:()=>{const o=sprite(0,0);for(const method of ['clear','fillStyle','lineStyle','moveTo','lineTo','beginPath','strokePath','strokeTriangle','fillTriangle','fillCircle','strokeCircle'])o[method]=()=>o;return o;},star:sprite,image:sprite,rectangle:sprite,circle:sprite,text:sprite};this.anims={create(){}};this.children={getIndex:()=>0,moveTo(){}};this.cameras={main:{width:960,scrollX:0,on(){},off(){},setBounds(){},startFollow(){}}};this.physics={world:{setBounds(){}},pause:()=>this.paused=true,resume:()=>this.paused=false,add:{existing(){},staticImage:sprite,sprite,collider(){},overlap:(a,b,cb)=>this.overlaps.push({a,b,cb}),staticGroup:()=>({items:[],add(e){this.items.push(e);}}),group:()=>({items:[],create(x,y,key){const e=sprite(x,y,key);this.items.push(e);return e;}})}};}
  }
  class Game {constructor(config){this.config=config;this.scene=new config.scene[0]();this.scene.preload();this.scene.create();games.push(this);}destroy(){this.destroyed=true;}}
  const speech={getVoices:()=>opts.voices||[{name:'Test English',lang:'en-US'}],cancel:()=>cancelCount++,speak:u=>{spoken.push({text:u.text,rate:u.rate,lang:u.lang,at:now,hasEndHandler:!!u.onend});u.onstart?.();u.onend?.();}};
  const context={AudioContext:opts.AudioContext,window:{innerHeight:667,addEventListener:(name,fn)=>{(windowEvents[name]||=[]).push(fn);}},document,localStorage:{getItem:k=>{if(opts.readError)throw Error('SecurityError');return storage.has(k)?storage.get(k):null},setItem:(k,v)=>{if(opts.storageError)throw Error('QuotaExceededError');storage.set(k,v);}},Image:class{},Phaser:{Scene,Game,AUTO:0,Scale:{FIT:1,CENTER_BOTH:2}},SpeechSynthesisUtterance:class{constructor(t){this.text=t;}},speechSynthesis:speech,setTimeout:(f,m)=>schedule(f,m,false),clearTimeout:id=>timers.delete(id),setInterval:(f,m)=>schedule(f,m,true),clearInterval:id=>timers.delete(id),Date,Math,performance:{now:()=>now},alert(){},confirm:()=>opts.confirm!==false};
  context.fetch=opts.fetch;context.Audio=opts.Audio;context.caches=opts.caches;
  if(opts.noSpeech)delete context.speechSynthesis;
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root,'save-store.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(root,'audio-manifest.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(root,'audio-controller.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(root,'scene-loader.js'),'utf8'),context);
  const expose=`globalThis.audit={get dino(){return dino},dinoCount,dinoHatched,get orbit(){return orbit},ORBIT_PATHS,orbitPoint,orbitMove,get kiteChoice(){return kiteChoice},get kiteDraft(){return kiteDraft},positionFriendLabel,updateKite,get reef(){return reef},reefChoose,reefTapNote,reefTrip,reefChime,get skyFlight(){return skyFlight},startFlight,closeFlight,chooseStar,landFlight,get wingSession(){return wingSession},pickWing,get state(){return state},trainWords,trainOptions,startTrain,answerTrain,hearTrain,hintTrain,nextTrain,pauseTrain,resumeTrain,get trainSession(){return trainSession},PLAYGROUNDS,flowerId,flowerCount,gardenFlowerCount,playgroundGrounded,updatePlayground,pausePlayground,resumePlayground,collectPlaygroundFlower,FRIENDS,friendId,friendProgress,friendCount,friendWords,renderGarden,startFriendHunt,stopFriendHunt,collectFriendPicture,hintFriend,openFriendGuide,closeFriendGuide,updateFriend,get friendDialog(){return friendDialog},DISCOVERIES,discoveryId,discoveryCount,nearDiscovery,openDiscovery,closeDiscovery,answerDiscovery,advanceDiscovery,hintDiscovery,collectDiscovery,updateDiscovery,get discoverySession(){return discoverySession},get reviewSession(){return reviewSession},stageCoinCount,renderTrail,renderCoinGoal,jumpAssistStep,clearJumpRequest,get reviewWord(){return reviewWord},get currentScreen(){return currentScreen},closeBookReview,resetSavedGame,restoreSavedGame,WORDS,LETTER,speak,spell,save,show,renderParents,answerReview,nextReviewQuestion,startBookReview,masteryFor,startMonsterEscape,nextMonsterRound,monsterPress,monsterEscaped,monsterState,World,Stage2,Stage3,Stage4,startStage2,startStage3,startStage4,createGame,pressLetter,get scene(){return scene},get stage2Scene(){return stage2Scene},setReviewWord(w){reviewWord=w},setBuilt(v){built=v}};`;
  vm.runInContext(source.replace(/\}\)\(\);\s*$/,expose+'})();'),context,{filename:'main.js (in-memory audit copy)'});
  return {document,documentEvents,windowEvents,a:context.audit,els,advance,elapseWithoutCallbacks:ms=>{now+=ms;},timers,spoken,games,storage,boy,girl,get cancelCount(){return cancelCount;},newScene:C=>{const s=new C();s.preload();s.create();return s;},button:(word)=>{const b=new Element();b.dataset.word=word;b.dataset.l=word;return b;}};
}

module.exports={sandbox};
