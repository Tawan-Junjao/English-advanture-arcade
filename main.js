(()=>{
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const preventIOSMenu=(event)=>event.preventDefault();
["contextmenu","selectstart","dragstart"].forEach(type=>{
  document.addEventListener(type,preventIOSMenu,{passive:false});
});
document.addEventListener("touchmove",(event)=>{
  if(document.body.classList.contains("game-active"))event.preventDefault();
},{passive:false});
document.addEventListener("gesturestart",preventIOSMenu,{passive:false});
document.addEventListener("gesturechange",preventIOSMenu,{passive:false});
document.addEventListener("gestureend",preventIOSMenu,{passive:false});

function bindHoldButton(element,onStart,onEnd){
  const start=(event)=>{
    event.preventDefault();
    if(event.pointerId!==undefined && element.setPointerCapture){
      try{element.setPointerCapture(event.pointerId)}catch{}
    }
    onStart();
  };
  const end=(event)=>{
    event.preventDefault();
    if(event.pointerId!==undefined && element.releasePointerCapture){
      try{element.releasePointerCapture(event.pointerId)}catch{}
    }
    onEnd();
  };
  element.addEventListener("pointerdown",start,{passive:false});
  ["pointerup","pointercancel","lostpointercapture"].forEach(type=>{
    element.addEventListener(type,end,{passive:false});
  });
  element.addEventListener("touchstart",event=>event.preventDefault(),{passive:false});
  element.addEventListener("touchend",event=>event.preventDefault(),{passive:false});
}

const SAVE="englishAdventureV11";
const WORDS=[{word:"cat",pic:"🐱",sentence:"I see a cat."},{word:"dog",pic:"🐶",sentence:"The dog can run."},{word:"fish",pic:"🐟",sentence:"The fish can swim."},{word:"apple",pic:"🍎",sentence:"I eat an apple."},{word:"bee",pic:"🐝",sentence:"The bee can fly."},{word:"car",pic:"🚗",sentence:"The car is red."},{word:"egg",pic:"🥚",sentence:"This is an egg."},{word:"hat",pic:"🎩",sentence:"I have a hat."},{word:"lion",pic:"🦁",sentence:"The lion is big."},{word:"milk",pic:"🥛",sentence:"I drink milk."}];
const LETTER={A:"ay",B:"bee",C:"see",D:"dee",E:"ee",F:"eff",G:"gee",H:"aitch",I:"eye",J:"jay",K:"kay",L:"ell",M:"em",N:"en",O:"oh",P:"pee",Q:"cue",R:"are",S:"ess",T:"tee"};
let state;try{state=Object.assign({coins:0,stars:0,words:0,character:"boy",unlocked:[],mastery:{},reviewCorrect:0,reviewTotal:0,gateCorrect:0,gateWrong:0,monsterWins:0,monsterLosses:0,lastPlayed:"",checkpointReached:false,chestsOpened:0,stage:1},JSON.parse(localStorage.getItem(SAVE)||"{}"))}catch{state={coins:0,stars:0,words:0,character:"boy",unlocked:[],mastery:{},reviewCorrect:0,reviewTotal:0,gateCorrect:0,gateWrong:0,monsterWins:0,monsterLosses:0,lastPlayed:"",checkpointReached:false,chestsOpened:0,stage:1}}
let game=null,scene=null,voiceName="",voiceRate=.78,built=[];
function save(){state.lastPlayed=new Date().toISOString();localStorage.setItem(SAVE,JSON.stringify(state));updateHud()}
function show(id){
  $$(".screen").forEach(x=>x.classList.remove("active"));
  $("#"+id).classList.add("active");
  document.body.classList.toggle("game-active",id==="gameScreen"||id==="monsterScreen"||id==="stage2Screen");
  if(id==="parentsScreen")renderParents();
  if(id==="settingsScreen")loadVoices();
}
function updateHud(){$("#coins").textContent=state.coins;$("#stars").textContent=state.stars}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}

function applySpellingLayout(slotSelector,keySelector,length){
  const slots=$(slotSelector),keys=$(keySelector);
  if(!slots||!keys)return;
  slots.classList.remove("slots-6","slots-7","slots-8");
  keys.classList.remove("keys-long");
  if(length>=6)slots.classList.add("slots-"+Math.min(length,8));
  if(length>=6)keys.classList.add("keys-long");
}

function voices(){return speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)||/English/i.test(v.name))}
function loadVoices(){const v=voices();$("#voiceSelect").innerHTML=v.map(x=>`<option>${x.name}</option>`).join("");if(v.length){voiceName=voiceName||v[0].name;$("#voiceSelect").value=voiceName}}
function speak(t,r=voiceRate){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).toLowerCase()),v=voices().find(x=>x.name===voiceName)||voices()[0];if(v)u.voice=v;u.lang=v?.lang||"en-US";u.rate=r;speechSynthesis.speak(u)}
function spell(w){speak(w.toUpperCase().split("").map(x=>LETTER[x]).join(", "),Math.max(.62,voiceRate-.08))}
function drawPreview(canvas,row){const c=canvas.getContext("2d"),im=new Image();im.onload=()=>{c.fillStyle="#dff6ff";c.fillRect(0,0,220,230);c.drawImage(im,0,row*128,128,128,35,25,150,150)};im.src="heroes.png"}
let bookFilter="all",selectedBookWord=null,reviewWord=null;function masteryFor(word){if(!state.mastery)state.mastery={};return Math.max(0,Math.min(100,Number(state.mastery[word]||0)))}function renderBook(){const unlocked=WORDS.filter(w=>state.unlocked.includes(w.word)).length;$("#bookUnlocked").textContent=unlocked;$("#bookTotal").textContent=WORDS.length;$("#bookPercent").textContent=Math.round(unlocked/WORDS.length*100)+"%";const rows=WORDS.filter(w=>bookFilter==="all"||state.unlocked.includes(w.word));$("#bookGrid").innerHTML=rows.map(w=>{const open=state.unlocked.includes(w.word);return `<button class="book-card ${open?"":"locked"}" data-word="${w.word}" ${open?"":"disabled"}><span class="pic">${open?w.pic:"🔒"}</span><span class="copy"><b>${open?w.word.toUpperCase():"ยังไม่ปลดล็อก"}</b><small>${open?w.sentence:"เล่นเพื่อสะสมคำนี้"}</small></span><b>${open?masteryFor(w.word)+"%":"LOCK"}</b></button>`}).join("");$$(".book-card:not(.locked)").forEach(b=>b.onclick=()=>openWordDetail(b.dataset.word))}function openWordDetail(word){selectedBookWord=WORDS.find(w=>w.word===word);if(!selectedBookWord)return;$("#detailPic").textContent=selectedBookWord.pic;$("#detailWord").textContent=selectedBookWord.word.toUpperCase();$("#detailSentence").textContent=selectedBookWord.sentence;const m=masteryFor(word);$("#masteryText").textContent=m+"%";$("#masteryFill").style.width=m+"%";$("#wordDetailModal").classList.remove("hidden")}function unlockedWords(){return WORDS.filter(w=>state.unlocked.includes(w.word))}function startBookReview(){const list=unlockedWords();if(list.length<2){alert("ปลดล็อกอย่างน้อย 2 คำก่อนเริ่มทบทวน");return}$("#reviewModal").classList.remove("hidden");nextReviewQuestion()}function nextReviewQuestion(){const list=unlockedWords();reviewWord=list[Math.floor(Math.random()*list.length)];const choices=shuffle([reviewWord,...shuffle(list.filter(w=>w.word!==reviewWord.word)).slice(0,3)]);$("#reviewPic").textContent=reviewWord.pic;$("#reviewMessage").textContent="";$("#reviewChoices").innerHTML=choices.map(w=>`<button data-word="${w.word}">${w.word.toUpperCase()}</button>`).join("");$$("#reviewChoices button").forEach(b=>b.onclick=()=>answerReview(b));setTimeout(()=>speak(reviewWord.word),180)}function answerReview(b){const ok=b.dataset.word===reviewWord.word;state.mastery[reviewWord.word]=Math.max(0,Math.min(100,masteryFor(reviewWord.word)+(ok?10:-4)));b.classList.add(ok?"correct":"wrong");$("#reviewMessage").textContent=ok?"ถูกต้อง เก่งมาก ⭐":"คำตอบคือ "+reviewWord.word.toUpperCase();save();setTimeout(nextReviewQuestion,900)}
function renderParents(){const unlocked=WORDS.filter(w=>state.unlocked.includes(w.word));const total=(state.reviewTotal||0)+(state.gateCorrect||0)+(state.gateWrong||0)+(state.monsterWins||0)+(state.monsterLosses||0);const correct=(state.reviewCorrect||0)+(state.gateCorrect||0)+(state.monsterWins||0);const accuracy=total?Math.round(correct/total*100):0;const avg=unlocked.length?Math.round(unlocked.reduce((a,w)=>a+masteryFor(w.word),0)/unlocked.length):0;$("#pCoins").textContent=state.coins;$("#pStars").textContent=state.stars;$("#pWords").textContent=state.words;$("#pUnlocked").textContent=unlocked.length;$("#pAccuracy").textContent=accuracy+"%";$("#pAverageMastery").textContent=avg+"%";const weak=unlocked.slice().sort((a,b)=>masteryFor(a.word)-masteryFor(b.word)).slice(0,5);$("#weakWords").innerHTML=weak.length?weak.map(w=>`<div class="weak-item"><span>${w.pic} <b>${w.word.toUpperCase()}</b></span><span>${masteryFor(w.word)}%</span></div>`).join(""):"<p>ยังไม่มีข้อมูล</p>";$("#masteryRows").innerHTML=unlocked.length?unlocked.map(w=>`<div class="mastery-row"><b>${w.pic} ${w.word.toUpperCase()}</b><div class="parent-track"><span style="width:${masteryFor(w.word)}%"></span></div><b>${masteryFor(w.word)}%</b></div>`).join(""):"<p>เล่นเกมเพื่อเริ่มเก็บข้อมูล</p>";const last=state.lastPlayed?new Date(state.lastPlayed).toLocaleString("th-TH"):"ยังไม่เคยเล่น";$("#activityInfo").innerHTML=`<div><b>${state.reviewTotal||0}</b><span>ข้อทบทวน</span></div><div><b>${state.monsterWins||0}</b><span>หนีสำเร็จ</span></div><div><b>${last}</b><span>เล่นล่าสุด</span></div>`}


let monsterState={round:0,total:6,time:16,progress:0,lives:3,timer:null,built:[],word:null,locked:false};

function resetMonsterPositions(){
  const hero=$("#escapeHero"),mon=$("#escapeMonster");
  hero.classList.remove("shake");
  hero.style.left="8%";
  mon.style.left="78%";
  $("#dangerFill").style.width="0%";
}

function applyHeroSprite(){
  const hero=$("#escapeHero");
  const row=state.character==="girl"?1:0;
  hero.style.backgroundPosition=`0px ${-row*96}px`;
}

function startMonsterEscape(){
  if(game){game.destroy(true);game=null}
  monsterState.round=0;
  show("monsterScreen");
  applyHeroSprite();
  nextMonsterRound();
}

function nextMonsterRound(){
  clearInterval(monsterState.timer);
  monsterState.round++;
  monsterState.time=16;
  monsterState.progress=0;
  monsterState.lives=3;
  monsterState.built=[];
  monsterState.locked=false;
  monsterState.word=WORDS[(state.words+monsterState.round-1)%WORDS.length];
  resetMonsterPositions();

  $("#monsterRound").textContent=`รอบ ${monsterState.round}/${monsterState.total}`;
  $("#monsterLives").textContent="❤️❤️❤️";
  $("#monsterTimer").textContent="⏱️ 16";
  $("#monsterPic").textContent=monsterState.word.pic;applySpellingLayout("#monsterSlots","#monsterLetters",monsterState.word.word.length);
  $("#monsterMessage").textContent="สัตว์ประหลาดกำลังมา!";
  $("#monsterSlots").innerHTML=monsterState.word.word.split("").map(()=>'<span class="slot"></span>').join("");
  $("#monsterLetters").innerHTML=shuffle(monsterState.word.word.toUpperCase().split("")).map(l=>`<button class="monster-letter" data-l="${l}">${l}</button>`).join("");
  $$(".monster-letter").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();monsterPress(b)},{passive:false}));

  setTimeout(()=>speak(monsterState.word.word),250);
  monsterState.timer=setInterval(()=>{
    if(monsterState.locked)return;
    monsterState.time--;
    monsterState.progress+=6;
    updateMonsterHud();
    if(monsterState.time<=0||monsterState.progress>=70)monsterCaught();
  },1000);
}

function updateMonsterHud(){
  $("#monsterTimer").textContent=`⏱️ ${monsterState.time}`;
  $("#monsterLives").textContent="❤️".repeat(Math.max(0,monsterState.lives));
  $("#escapeMonster").style.left=`${Math.max(18,78-monsterState.progress)}%`;
  $("#dangerFill").style.width=`${Math.min(100,monsterState.progress/70*100)}%`;
}

function monsterPress(btn){
  if(monsterState.locked||btn.disabled)return;
  const target=monsterState.word.word.toUpperCase();
  const expected=target[monsterState.built.length];
  const chosen=btn.dataset.l;

  if(chosen===expected){
    btn.disabled=true;
    monsterState.built.push(chosen);
    $$("#monsterSlots .slot")[monsterState.built.length-1].textContent=chosen;
    monsterState.progress=Math.max(0,monsterState.progress-5);
    $("#escapeHero").style.left=`${Math.min(54,8+monsterState.built.length*7)}%`;
    updateMonsterHud();
    if(monsterState.built.length===target.length)monsterEscaped();
  }else{
    monsterState.lives--;
    monsterState.progress+=10;
    $("#monsterMessage").textContent="เกือบแล้ว ลองอีกครั้งนะ";
    $("#escapeHero").classList.remove("shake");
    void $("#escapeHero").offsetWidth;
    $("#escapeHero").classList.add("shake");
    updateMonsterHud();
    if(monsterState.lives<=0||monsterState.progress>=70)monsterCaught();
  }
}

function monsterEscaped(){
  if(monsterState.locked)return;
  monsterState.locked=true;
  clearInterval(monsterState.timer);
  state.stars++;
  state.words++;
  state.monsterWins=(state.monsterWins||0)+1;
  if(!state.unlocked.includes(monsterState.word.word))state.unlocked.push(monsterState.word.word);state.mastery[monsterState.word.word]=Math.min(100,masteryFor(monsterState.word.word)+15);
  save();
  $("#escapeHero").style.left="72%";
  $("#escapeMonster").style.left="92%";
  $("#monsterMessage").textContent="หนีสำเร็จ! เก่งมาก ⭐";
  speak("great job",.82);
  setTimeout(()=>{
    resetMonsterPositions();
    if(monsterState.round>=monsterState.total){
      $("#monsterMessage").textContent=`จบด่าน! หนีสำเร็จ ${monsterState.total} รอบ`;
      $("#monsterLetters").innerHTML='<button class="monster-letter" id="monsterAgain">เล่นอีกครั้ง</button>';
      $("#monsterSlots").innerHTML="";
      $("#monsterAgain").onclick=startMonsterEscape;
    }else{
      nextMonsterRound();
    }
  },1100);
}

function monsterCaught(){
  if(monsterState.locked)return;
  monsterState.locked=true;
  clearInterval(monsterState.timer);
  state.monsterLosses=(state.monsterLosses||0)+1;save();$("#escapeMonster").style.left="18%";
  $("#monsterMessage").textContent="ถูกจับแล้ว ลองคำนี้อีกครั้ง";
  speak("try again",.82);
  $("#monsterLetters").insertAdjacentHTML("beforeend",'<button class="monster-letter" id="monsterRetry">ลองใหม่</button>');
  $("#monsterRetry").onclick=()=>{monsterState.round--;nextMonsterRound()};
}

function showRewardToast(text){const old=document.querySelector(".reward-toast");if(old)old.remove();const el=document.createElement("div");el.className="reward-toast";el.textContent=text;document.body.appendChild(el);setTimeout(()=>el.remove(),1300)}
class World extends Phaser.Scene{
 constructor(){super("World")}
 preload(){this.load.image("bg","background.png");this.load.spritesheet("heroes","heroes.png",{frameWidth:128,frameHeight:128});this.load.image("coin","coin.png");this.load.image("gate","gate.png");this.load.image("checkpoint","checkpoint.png");this.load.image("chest","chest.png");this.load.image("stone","stone-platform.png")}
 create(){
  scene=this;this.physics.world.setBounds(0,0,3200,540);this.cameras.main.setBounds(0,0,3200,540);
  this.add.image(800,270,"bg").setDisplaySize(1600,900).setScrollFactor(.15);
  this.add.image(2400,270,"bg").setDisplaySize(1600,900).setScrollFactor(.15);
  const ground=this.add.rectangle(1600,500,3200,80,0x8b5a36);this.physics.add.existing(ground,true);
  this.add.rectangle(1600,455,3200,18,0x6fc64f);
  this.platforms=this.physics.add.staticGroup();
  [[650,390,190],[1120,350,200],[1600,400,230],[2200,360,200]].forEach(([x,y,w])=>{const p=this.physics.add.staticImage(x,y,"stone").setDisplaySize(w,72);p.refreshBody();this.platforms.add(p)});
  const row=state.character==="girl"?1:0;this.hero=this.physics.add.sprite(state.checkpointReached?1860:100,380,"heroes",row*4).setDisplaySize(96,96).setCollideWorldBounds(true);
  this.hero.body.setSize(56,96).setOffset(36,20);this.physics.add.collider(this.hero,ground);this.physics.add.collider(this.hero,this.platforms);
  this.anims.create({key:"walk",frames:[{key:"heroes",frame:row*4+1},{key:"heroes",frame:row*4+2}],frameRate:8,repeat:-1});
  this.coins=this.physics.add.group();
  [350,530,740,980,1210,1490,1780,2100,2420,2660].forEach((x,i)=>{
    if(state.checkpointReached && x<1860)return;
    const c=this.coins.create(x,360-(i%3)*38,"coin").setScale(.55);
    c.body.setAllowGravity(false);
    c.setData("taken",false);
  });
  this.physics.add.overlap(this.hero,this.coins,(h,c)=>{if(c.getData("taken"))return;c.setData("taken",true);c.disableBody(true,true);state.coins++;save()});
  this.checkpoint=this.physics.add.staticImage(1860,360,"checkpoint").setScale(.45);this.physics.add.overlap(this.hero,this.checkpoint,()=>this.reachCheckpoint());
  this.chest=this.physics.add.staticImage(2480,395,"chest").setScale(.45);this.physics.add.overlap(this.hero,this.chest,()=>this.openChest());
  this.gate=this.physics.add.staticImage(2850,380,"gate").setScale(.5);this.physics.add.overlap(this.hero,this.gate,()=>this.openGate());
  this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
  this.keys={left:false,right:false};
 }
 update(){
  if(this.modal)return;
  const speed=260;
  if(this.keys.left){this.hero.setVelocityX(-speed);this.hero.setFlipX(true);this.hero.anims.play("walk",true)}
  else if(this.keys.right){this.hero.setVelocityX(speed);this.hero.setFlipX(false);this.hero.anims.play("walk",true)}
  else{this.hero.setVelocityX(0);this.hero.anims.stop();this.hero.setFrame((state.character==="girl"?1:0)*4)}
 }
 reachCheckpoint(){if(this.checkpointDone)return;this.checkpointDone=true;state.checkpointReached=true;state.stars++;save();this.checkpoint.setTint(0x99ff99);showRewardToast("Checkpoint! ⭐ +1");speak("checkpoint",.82)}
 openChest(){if(this.chestOpened)return;this.chestOpened=true;state.chestsOpened=(state.chestsOpened||0)+1;state.coins+=10;state.stars+=2;save();this.chest.setTint(0xfff2a8);showRewardToast("เปิดหีบสำเร็จ! 🪙 +10 ⭐ +2");speak("treasure",.82)}
 openGate(){
  if(this.modal)return;this.modal=true;this.physics.pause();built=[];
  const it=WORDS[state.words%WORDS.length];$("#gatePic").textContent=it.pic;applySpellingLayout("#slots","#letters",it.word.length);$("#slots").innerHTML=it.word.split("").map(()=>'<span class="slot"></span>').join("");$("#letters").innerHTML=shuffle(it.word.toUpperCase().split("")).map(l=>`<button class="letter" data-l="${l}">${l}</button>`).join("");$("#message").textContent="";$$(".letter").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();pressLetter(b,it)},{passive:false}));$("#gateModal").classList.remove("hidden");setTimeout(()=>speak(it.word),200)
 }
}

let stage2Game=null,stage2Scene=null;

class Stage2 extends Phaser.Scene{
  constructor(){super("Stage2")}
  preload(){
    this.load.image("bg2","background.png");
    this.load.spritesheet("heroes2","heroes.png",{frameWidth:128,frameHeight:128});
    this.load.image("coin2","coin.png");
    this.load.image("stone2","stone-platform.png");
    this.load.image("checkpoint2","checkpoint.png");
  }
  create(){
    stage2Scene=this;
    this.physics.world.setBounds(0,0,3600,540);
    this.cameras.main.setBounds(0,0,3600,540);

    this.add.image(800,270,"bg2").setDisplaySize(1600,900).setScrollFactor(.12);
    this.add.image(2400,270,"bg2").setDisplaySize(1600,900).setScrollFactor(.12);
    this.add.image(3400,270,"bg2").setDisplaySize(1600,900).setScrollFactor(.12);

    const ground=this.add.rectangle(1800,505,3600,70,0x8b5a36);
    this.physics.add.existing(ground,true);

    this.platforms=this.physics.add.staticGroup();
    [
      [420,410,180],[760,350,190],[1110,300,185],[1450,370,210],
      [1810,320,190],[2170,390,230],[2580,330,190],[3000,275,210],[3340,390,200]
    ].forEach(([x,y,w])=>{
      const p=this.physics.add.staticImage(x,y,"stone2").setDisplaySize(w,72);
      p.refreshBody();
      p.body.setSize(w,58).setOffset(0,8);
      this.platforms.add(p);
    });

    const row=state.character==="girl"?1:0;
    this.hero=this.physics.add.sprite(110,390,"heroes2",row*4).setDisplaySize(96,96).setCollideWorldBounds(true);
    this.hero.body.setSize(56,96).setOffset(36,20);
    this.physics.add.collider(this.hero,ground);
    this.physics.add.collider(this.hero,this.platforms);

    this.anims.create({
      key:"walk2",
      frames:[{key:"heroes2",frame:row*4+1},{key:"heroes2",frame:row*4+2}],
      frameRate:8,repeat:-1
    });

    this.coins=this.physics.add.group();
    [300,520,710,920,1180,1380,1660,1930,2280,2500,2800,3120,3400].forEach((x,i)=>{
      const c=this.coins.create(x,340-(i%4)*34,"coin2").setScale(.55);
      c.body.setAllowGravity(false);
    });
    this.physics.add.overlap(this.hero,this.coins,(h,c)=>{
      c.disableBody(true,true);
      state.coins++;
      save();
      updateStage2Hud();
    });

    this.finish=this.physics.add.staticImage(3430,370,"checkpoint2").setScale(.5);
    this.physics.add.overlap(this.hero,this.finish,()=>this.finishStage());

    this.keys={left:false,right:false};
    this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
    updateStage2Hud();
  }

  update(){
    const speed=270;
    if(this.keys.left){
      this.hero.setVelocityX(-speed);this.hero.setFlipX(true);this.hero.anims.play("walk2",true);
    }else if(this.keys.right){
      this.hero.setVelocityX(speed);this.hero.setFlipX(false);this.hero.anims.play("walk2",true);
    }else{
      this.hero.setVelocityX(0);this.hero.anims.stop();
      this.hero.setFrame((state.character==="girl"?1:0)*4);
    }
  }

  finishStage(){
    if(this.finished)return;
    this.finished=true;
    state.stars+=3;
    state.stage=3;
    save();
    updateStage2Hud();
    showRewardToast("ผ่าน Stage 2! ⭐ +3");
    speak("great job",.82);
    this.finish.setTint(0x99ff99);
    this.physics.pause();
    setTimeout(()=>startStage3(),1100);
  }
}


class Stage3 extends Phaser.Scene{
  constructor(){super("Stage3")}
  preload(){
    this.load.image("bg3","background.png");
    this.load.spritesheet("heroes3","heroes.png",{frameWidth:128,frameHeight:128});
    this.load.image("coin3","coin.png");
    this.load.image("stone3","stone-platform.png");
    this.load.image("finish3","checkpoint.png");
    this.load.image("chest3","chest.png");
  }
  create(){
    stage2Scene=this;
    this.physics.world.setBounds(0,0,3700,540);
    this.cameras.main.setBounds(0,0,3700,540);

    this.add.rectangle(1850,270,3700,540,0x31445c);
    this.add.image(800,270,"bg3").setDisplaySize(1600,900).setScrollFactor(.1).setTint(0x667788).setAlpha(.38);
    this.add.image(2400,270,"bg3").setDisplaySize(1600,900).setScrollFactor(.1).setTint(0x667788).setAlpha(.38);

    const ground=this.add.rectangle(1850,505,3700,70,0x55545a);
    this.physics.add.existing(ground,true);

    this.platforms=this.physics.add.staticGroup();
    [[380,405,190],[720,340,200],[1050,285,170],[1360,365,230],[1720,310,190],[2070,250,175],[2430,355,230],[2820,300,200],[3190,370,220],[3480,315,180]].forEach(([x,y,w])=>{
      const p=this.physics.add.staticImage(x,y,"stone3").setDisplaySize(w,72).setTint(0xb5b5c0);
      p.refreshBody();p.body.setSize(w,58).setOffset(0,8);this.platforms.add(p);
    });

    const row=state.character==="girl"?1:0;
    this.hero=this.physics.add.sprite(100,390,"heroes3",row*4).setDisplaySize(96,96).setCollideWorldBounds(true);
    this.hero.body.setSize(56,96).setOffset(36,20);
    this.physics.add.collider(this.hero,ground);this.physics.add.collider(this.hero,this.platforms);
    this.anims.create({key:"walk3",frames:[{key:"heroes3",frame:row*4+1},{key:"heroes3",frame:row*4+2}],frameRate:8,repeat:-1});

    this.coins=this.physics.add.group();
    [300,520,780,990,1260,1510,1850,2160,2490,2760,3050,3370].forEach((x,i)=>{
      const c=this.coins.create(x,335-(i%3)*42,"coin3").setScale(.55);c.body.setAllowGravity(false);
    });
    this.physics.add.overlap(this.hero,this.coins,(h,c)=>{c.disableBody(true,true);state.coins++;save();updateStage2Hud()});

    this.chest=this.physics.add.staticImage(2450,410,"chest3").setScale(.42);
    this.physics.add.overlap(this.hero,this.chest,()=>{
      if(this.chestDone)return;this.chestDone=true;state.coins+=12;state.stars++;save();updateStage2Hud();showRewardToast("Cave Treasure! 🪙 +12 ⭐ +1");this.chest.setTint(0xffffaa);
    });

    this.finish=this.physics.add.staticImage(3500,370,"finish3").setScale(.5);
    this.physics.add.overlap(this.hero,this.finish,()=>this.finishStage());
    this.keys={left:false,right:false};
    this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
    updateStage2Hud();
  }
  update(){
    const s=270;
    if(this.keys.left){this.hero.setVelocityX(-s);this.hero.setFlipX(true);this.hero.anims.play("walk3",true)}
    else if(this.keys.right){this.hero.setVelocityX(s);this.hero.setFlipX(false);this.hero.anims.play("walk3",true)}
    else{this.hero.setVelocityX(0);this.hero.anims.stop();this.hero.setFrame((state.character==="girl"?1:0)*4)}
  }
  finishStage(){
    if(this.finished)return;this.finished=true;state.stars+=3;state.stage=4;save();updateStage2Hud();
    showRewardToast("ผ่าน Stone Cave! ⭐ +3");speak("great job",.82);this.physics.pause();
    setTimeout(()=>startStage4(),1100);
  }
}

class Stage4 extends Phaser.Scene{
  constructor(){super("Stage4")}
  preload(){
    this.load.image("bg4","background.png");
    this.load.spritesheet("heroes4","heroes.png",{frameWidth:128,frameHeight:128});
    this.load.image("coin4","coin.png");
    this.load.image("stone4","stone-platform.png");
    this.load.image("finish4","gate.png");
  }
  create(){
    stage2Scene=this;
    this.physics.world.setBounds(0,0,3900,540);
    this.cameras.main.setBounds(0,0,3900,540);

    this.add.rectangle(1950,270,3900,540,0x9fd7ff);
    this.add.image(800,270,"bg4").setDisplaySize(1600,900).setScrollFactor(.13);
    this.add.image(2400,270,"bg4").setDisplaySize(1600,900).setScrollFactor(.13);
    this.add.image(3650,270,"bg4").setDisplaySize(1600,900).setScrollFactor(.13);

    const ground=this.add.rectangle(1950,505,3900,70,0x8a6348);
    this.physics.add.existing(ground,true);

    this.platforms=this.physics.add.staticGroup();
    [[420,400,180],[770,340,210],[1130,385,185],[1470,300,210],[1830,360,240],[2200,280,190],[2550,350,210],[2910,260,180],[3230,340,220],[3570,300,190]].forEach(([x,y,w])=>{
      const p=this.physics.add.staticImage(x,y,"stone4").setDisplaySize(w,72);
      p.refreshBody();p.body.setSize(w,58).setOffset(0,8);this.platforms.add(p);
    });

    const row=state.character==="girl"?1:0;
    this.hero=this.physics.add.sprite(100,390,"heroes4",row*4).setDisplaySize(96,96).setCollideWorldBounds(true);
    this.hero.body.setSize(56,96).setOffset(36,20);
    this.physics.add.collider(this.hero,ground);this.physics.add.collider(this.hero,this.platforms);
    this.anims.create({key:"walk4",frames:[{key:"heroes4",frame:row*4+1},{key:"heroes4",frame:row*4+2}],frameRate:8,repeat:-1});

    this.coins=this.physics.add.group();
    [300,560,840,1080,1390,1660,1990,2300,2640,2940,3260,3500].forEach((x,i)=>{
      const c=this.coins.create(x,330-(i%4)*35,"coin4").setScale(.55);c.body.setAllowGravity(false);
    });
    this.physics.add.overlap(this.hero,this.coins,(h,c)=>{c.disableBody(true,true);state.coins++;save();updateStage2Hud()});

    this.finish=this.physics.add.staticImage(3650,365,"finish4").setScale(.48);
    this.physics.add.overlap(this.hero,this.finish,()=>this.finishStage());
    this.keys={left:false,right:false};
    this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
    updateStage2Hud();
  }
  update(){
    const s=275;
    if(this.keys.left){this.hero.setVelocityX(-s);this.hero.setFlipX(true);this.hero.anims.play("walk4",true)}
    else if(this.keys.right){this.hero.setVelocityX(s);this.hero.setFlipX(false);this.hero.anims.play("walk4",true)}
    else{this.hero.setVelocityX(0);this.hero.anims.stop();this.hero.setFrame((state.character==="girl"?1:0)*4)}
  }
  finishStage(){
    if(this.finished)return;this.finished=true;state.stars+=5;state.stage=5;save();updateStage2Hud();
    showRewardToast("ผ่าน Castle Path! 🏆 ⭐ +5");speak("excellent",.82);this.finish.setTint(0xaaffaa);this.physics.pause();
  }
}

function startStage3(){
  $("#extraStageLabel").textContent="🪨 Stage 3";
  $("#extraStageTitle").textContent="🕳️ Stone Cave";
  $("#extraStageSubtitle").textContent="สำรวจถ้ำ เก็บสมบัติ และหาทางออก";
  if(stage2Game){stage2Game.destroy(true);stage2Game=null}
  show("stage2Screen");
  stage2Game=new Phaser.Game({type:Phaser.AUTO,parent:"stage2Game",width:960,height:540,backgroundColor:"#31445c",
    physics:{default:"arcade",arcade:{gravity:{y:1400},debug:false}},scene:[Stage3],
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:960,height:540,expandParent:true}});
}

function startStage4(){
  $("#extraStageLabel").textContent="🏰 Stage 4";
  $("#extraStageTitle").textContent="👑 Castle Path";
  $("#extraStageSubtitle").textContent="ผ่านเส้นทางปราสาทเพื่อรับรางวัลใหญ่";
  if(stage2Game){stage2Game.destroy(true);stage2Game=null}
  show("stage2Screen");
  stage2Game=new Phaser.Game({type:Phaser.AUTO,parent:"stage2Game",width:960,height:540,backgroundColor:"#9fd7ff",
    physics:{default:"arcade",arcade:{gravity:{y:1400},debug:false}},scene:[Stage4],
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:960,height:540,expandParent:true}});
}

function updateStage2Hud(){
  $("#stage2Coins").textContent=state.coins;
  $("#stage2Stars").textContent=state.stars;
}

function startStage2(){
  $("#extraStageLabel").textContent="🌤️ Stage 2";
  $("#extraStageTitle").textContent="🌉 Sky Bridge";
  $("#extraStageSubtitle").textContent="กระโดดข้ามแท่นหิน เก็บเหรียญ และไปถึงธง";
  if(game){game.destroy(true);game=null}
  if(stage2Game){stage2Game.destroy(true);stage2Game=null}
  show("stage2Screen");
  stage2Game=new Phaser.Game({
    type:Phaser.AUTO,
    parent:"stage2Game",
    width:960,height:540,
    backgroundColor:"#9edfff",
    physics:{default:"arcade",arcade:{gravity:{y:1400},debug:false}},
    scene:[Stage2],
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:960,height:540,expandParent:true}
  });
}

function createGame(){
 if(game){game.destroy(true);game=null}
 game=new Phaser.Game({type:Phaser.AUTO,parent:"game",width:960,height:540,backgroundColor:"#8bd2ff",physics:{default:"arcade",arcade:{gravity:{y:1400},debug:false}},scene:[World],scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:960,height:540,expandParent:true}});
}
function pressLetter(b,it){const e=it.word.toUpperCase()[built.length];if(b.dataset.l!==e){state.gateWrong=(state.gateWrong||0)+1;save();$("#message").textContent="ลองอีกครั้งนะ";return}b.disabled=true;built.push(e);$$(".slot")[built.length-1].textContent=e;if(built.length===it.word.length){state.stars++;state.words++;state.gateCorrect=(state.gateCorrect||0)+1;if(!state.unlocked.includes(it.word))state.unlocked.push(it.word);state.mastery[it.word]=Math.min(100,masteryFor(it.word)+15);save();$("#message").textContent="เปิดประตูสำเร็จ! ⭐";setTimeout(()=>{
  $("#gateModal").classList.add("hidden");
  if(scene){scene.physics.resume();scene.modal=false;}
  state.stage=2;
  save();
  startStage2();
},700)}}
$("#playBtn").onclick=()=>show("characterScreen");
$("#continueBtn").onclick=()=>{
  const s=state.stage||1;
  if(s>=4)startStage4();
  else if(s===3)startStage3();
  else if(s===2)startStage2();
  else{show("gameScreen");createGame();}
};
$$("[data-character]").forEach(b=>b.onclick=()=>{state.character=b.dataset.character;save();show("gameScreen");createGame()});
$("#monsterBtn").onclick=startMonsterEscape;$("#bookBtn").onclick=()=>{renderBook();show("bookScreen")};$("#parentsBtn").onclick=()=>show("parentsScreen");$("#settingsBtn").onclick=()=>show("settingsScreen");
$("#homeBtn").onclick=()=>{if(game){game.destroy(true);game=null}show("menuScreen")};$$(".back").forEach(b=>b.onclick=()=>show("menuScreen"));
bindHoldButton($("#left"),()=>{if(scene)scene.keys.left=true},()=>{if(scene)scene.keys.left=false});
bindHoldButton($("#right"),()=>{if(scene)scene.keys.right=true},()=>{if(scene)scene.keys.right=false});
bindHoldButton($("#jump"),()=>{
  if(scene&&scene.hero&&scene.hero.body.blocked.down)scene.hero.setVelocityY(-620);
},()=>{});
$("#stage2HomeBtn").onclick=()=>{
  if(stage2Game){stage2Game.destroy(true);stage2Game=null}
  show("menuScreen");
};
bindHoldButton($("#stage2Left"),()=>{if(stage2Scene)stage2Scene.keys.left=true},()=>{if(stage2Scene)stage2Scene.keys.left=false});
bindHoldButton($("#stage2Right"),()=>{if(stage2Scene)stage2Scene.keys.right=true},()=>{if(stage2Scene)stage2Scene.keys.right=false});
bindHoldButton($("#stage2Jump"),()=>{
  if(stage2Scene&&stage2Scene.hero&&stage2Scene.hero.body.blocked.down)stage2Scene.hero.setVelocityY(-620);
},()=>{});
$("#hearWord").onclick=()=>speak(WORDS[state.words%WORDS.length].word);$("#hearSpell").onclick=()=>spell(WORDS[state.words%WORDS.length].word);
$("#voiceSelect").onchange=e=>voiceName=e.target.value;$("#voiceRate").oninput=e=>voiceRate=Number(e.target.value);$("#testVoice").onclick=()=>speak("apple");speechSynthesis.onvoiceschanged=loadVoices;
$("#resetBtn").onclick=()=>{state={coins:0,stars:0,words:0,character:"boy",unlocked:[],mastery:{},reviewCorrect:0,reviewTotal:0,gateCorrect:0,gateWrong:0,monsterWins:0,monsterLosses:0,lastPlayed:"",checkpointReached:false,chestsOpened:0,stage:1};save();renderParents()};
$("#monsterHomeBtn").onclick=()=>{clearInterval(monsterState.timer);show("menuScreen")};
$("#monsterHearWord").onclick=()=>monsterState.word&&speak(monsterState.word.word);
$("#monsterHearSpell").onclick=()=>monsterState.word&&spell(monsterState.word.word);
document.querySelectorAll("button,canvas,#game,.controls").forEach(el=>{
  el.setAttribute("draggable","false");
  el.addEventListener("contextmenu",preventIOSMenu,{passive:false});
});
$("#filterAll").onclick=()=>{bookFilter="all";$("#filterAll").classList.add("active");$("#filterUnlocked").classList.remove("active");renderBook()};$("#filterUnlocked").onclick=()=>{bookFilter="unlocked";$("#filterUnlocked").classList.add("active");$("#filterAll").classList.remove("active");renderBook()};$("#reviewBookBtn").onclick=startBookReview;$("#closeWordDetail").onclick=()=>$("#wordDetailModal").classList.add("hidden");$("#detailHearWord").onclick=()=>selectedBookWord&&speak(selectedBookWord.word);$("#detailHearSpell").onclick=()=>selectedBookWord&&spell(selectedBookWord.word);$("#closeReview").onclick=()=>$("#reviewModal").classList.add("hidden");$("#reviewHear").onclick=()=>reviewWord&&speak(reviewWord.word);drawPreview($("#boyPreview"),0);drawPreview($("#girlPreview"),1);updateHud();loadVoices();
})();