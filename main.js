(()=>{
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const preventIOSMenu=(event)=>event.preventDefault();
["contextmenu","selectstart","dragstart"].forEach(type=>{
  document.addEventListener(type,preventIOSMenu,{passive:false});
});
document.addEventListener("touchmove",(event)=>{
  if(document.body.classList.contains("game-active")&&!event.target?.closest?.("#discoveryModal,#friendModal,#skyFlight"))event.preventDefault();
},{passive:false});
document.addEventListener("gesturestart",preventIOSMenu,{passive:false});
document.addEventListener("gesturechange",preventIOSMenu,{passive:false});
document.addEventListener("gestureend",preventIOSMenu,{passive:false});

const heldControls=[];
function releaseControls(){heldControls.forEach(release=>release());}
function bindHoldButton(element,onStart,onEnd){
  const pointers=new Set();
  function releaseCapture(id){try{element.releasePointerCapture?.(id)}catch{}}
  heldControls.push(()=>{
    const held=[...pointers];pointers.clear();
    held.forEach(releaseCapture);
    if(held.length)onEnd();
  });
  const start=(event)=>{
    event.preventDefault();
    if(pointers.has(event.pointerId)||(event.button!==undefined&&event.button!==0))return;
    pointers.add(event.pointerId);
    if(event.pointerId!==undefined && element.setPointerCapture){
      try{element.setPointerCapture(event.pointerId)}catch{}
    }
    if(pointers.size===1)onStart();
  };
  const end=(event)=>{
    if(!pointers.delete(event.pointerId))return;
    event.preventDefault();
    releaseCapture(event.pointerId);
    if(!pointers.size)onEnd();
  };
  element.addEventListener("pointerdown",start,{passive:false});
  ["pointerup","pointercancel","lostpointercapture"].forEach(type=>{
    element.addEventListener(type,end,{passive:false});
  });
  // A capture failure must not leave walking stuck after the finger exits a button.
  ["pointerup","pointercancel"].forEach(type=>document.addEventListener(type,end,{passive:false}));
  element.addEventListener("touchstart",event=>event.preventDefault(),{passive:false});
  element.addEventListener("touchend",event=>event.preventDefault(),{passive:false});
}

const WORDS=[{word:"cat",pic:"🐱",sentence:"I see a cat."},{word:"dog",pic:"🐶",sentence:"The dog can run."},{word:"fish",pic:"🐟",sentence:"The fish can swim."},{word:"apple",pic:"🍎",sentence:"I eat an apple."},{word:"bee",pic:"🐝",sentence:"The bee can fly."},{word:"car",pic:"🚗",sentence:"The car is red."},{word:"egg",pic:"🥚",sentence:"This is an egg."},{word:"hat",pic:"🎩",sentence:"I have a hat."},{word:"lion",pic:"🦁",sentence:"The lion is big."},{word:"milk",pic:"🥛",sentence:"I drink milk."}];
const LETTER=ArcadeAudio.LETTER;
const saveStore=ArcadeSaveStore.create(()=>localStorage);
const loadedSave=saveStore.load();
let state=loadedSave.state;
const audioSettings=state.audioSettings&&typeof state.audioSettings==="object"?state.audioSettings:{};
let game=null,scene=null,voiceName=typeof audioSettings.voiceName==="string"?audioSettings.voiceName:"",voiceRate=Math.max(.6,Math.min(1,Number(audioSettings.rate)||.78)),built=[];
const audioMode="piper-first";
const audioController=ArcadeAudio.create({onStatus:audioStatus});
let offlineStarted=false;
function audioStatus(status){
  const messages={"needs-tap":"แตะปุ่มฟังอีกครั้งเพื่อเปิดเสียง","unavailable":"เสียงยังไม่พร้อม ลองแตะปุ่มฟังอีกครั้ง"};
  const notice=$("#audioNotice");
  if(status.state==="idle"||status.state==="playing"||status.state==="finished"){notice.textContent="";notice.hidden=true;}
  if(status.state==="playing"&&status.engine==="system"){notice.textContent="กำลังใช้เสียงสำรองของเครื่อง";notice.hidden=false;}
  if(messages[status.state]){notice.textContent=messages[status.state];notice.hidden=false;}
  if(status.state.startsWith("offline-")){
    const ready=status.state==="offline-ready";
    $("#offlineAudioStatus").textContent=ready?"เสียงออฟไลน์พร้อมครบ "+status.total+" ไฟล์":status.state==="offline-unavailable"?"เบราว์เซอร์นี้ยังเก็บเสียงออฟไลน์ไม่ได้":"เตรียมเสียงออฟไลน์ "+status.count+"/"+status.total+" ไฟล์"+(status.state==="offline-partial"?" — แตะเตรียมเสียงเพื่อลองใหม่":"");
  }
}
function audioGesture(){
  audioController.unlock();
  if(!offlineStarted){offlineStarted=true;audioController.prepareOffline();}
}
["pointerdown","pointerup","click","keydown"].forEach(type=>document.addEventListener(type,audioGesture,{capture:true,passive:true}));
function syncViewport(){
  const height=window.visualViewport?.height||window.innerHeight;
  document.documentElement.style.setProperty("--visible-height",Math.round(height)+"px");
  document.body.classList.toggle("monster-compact",height<600);
}
window.addEventListener("resize",syncViewport);window.visualViewport?.addEventListener("resize",syncViewport);syncViewport();
let currentScreen="menuScreen",gateWord=null,gateLocked=true;
let replayPending=false;
function hasReward(id){return state.adventure.rewards.includes(id)}
function claimReward(id,grant){
  if(hasReward(id))return false;
  state.adventure.rewards.push(id);grant();return true;
}
function canCollect(owner,stage){
  return state.stage===stage&&!owner.finished&&
    (stage===1?currentScreen==="gameScreen"&&scene===owner:currentScreen==="stage2Screen"&&stage2Scene===owner);
}

// Short, optional goals use existing reward IDs; they never grant extra currency.
const TRAIL=[
  {name:"สวนแสนสนุก",icon:"🌳",image:"background.png",exit:"ประตูคำศัพท์"},
  {name:"สะพานฟ้า",icon:"🌈",image:"background-sky.png",exit:"ธงปลายทาง"},
  {name:"ถ้ำคริสตัล",icon:"💎",image:"background-cave.png",exit:"ธงทางออก"},
  {name:"สวนปราสาท",icon:"🏰",image:"background-castle.png",exit:"ประตูปราสาท"}
];
function stageCoinCount(stage){return state.adventure.rewards.filter(id=>new RegExp("^stage"+stage+"\\.coin\\.\\d+$").test(id)).length;}
function renderTrail(){
  renderGarden();
  dinoMenu();
  const cards=TRAIL.map((place,i)=>{
    const done=hasReward("stage"+(i+1)+".finish"),current=state.stage===i+1;
    return '<div class="trail-stop '+(done?'earned':current?'current':'coming')+'"'+(current?' aria-current="step"':'')+'><img src="'+place.image+'" alt=""><span class="trail-stamp" aria-hidden="true">'+(done?'⭐':place.icon)+'</span><b>'+place.name+'</b><small>'+(done?'ได้ตราแล้ว':current?'กำลังผจญภัย':'รอไปสำรวจ')+'</small><small class="secret-stamp '+(hasReward(discoveryId(i+1,'stamp'))?'found':'')+'">'+(hasReward(discoveryId(i+1,'stamp'))?discoveryConfig(i+1).icon+' พบทางลับแล้ว':'◇ ทางลับรอค้นหา')+'</small></div>';
  }).join('');
  $("#adventureTrail").innerHTML=cards;$("#completedTrail").innerHTML=cards;
  $("#trailCaption").textContent=state.stage===5?'ผจญภัยจบแล้ว เลือกพักหรือออกผจญภัยรอบใหม่ได้':'รอบที่ '+state.adventure.run+' · ต่อไปสำรวจ'+TRAIL[state.stage-1].name;
}
function renderCoinGoal(stage){
  if(stage<1||stage>4)return;
  if(currentScreen==="stage2Screen"&&stage2Scene?.finished)return;
  const count=Math.min(3,stageCoinCount(stage)),target=stage===1?$("#adventureGoal"):$("#extraStageSubtitle");
  const badge=count===3?dinoArt(stage,true):dinoEgg(stage,count);
  target.innerHTML='<span class="dino-hud">'+badge+'</span>'+'<span class="mission-copy">'+(count===3?'เก็บครบแล้ว!':'3 เหรียญฟักไข่')+'</span><span class="mission-coins" aria-label="เก็บเหรียญ '+count+' จาก 3">'+[0,1,2].map(i=>'<span class="mission-coin '+(i<count?'earned':'')+'" aria-hidden="true">🪙</span>').join('')+'</span><span class="mission-exit">→ '+TRAIL[stage-1].exit+'</span>';
}
function clearPlayFeedback(){
  feedbackTimers.clear();$("#pickupFeedback").hidden=true;$("#celebration").classList.remove("active");
}
function celebrate(){
  const el=$("#celebration");el.classList.remove("active");void el.offsetWidth;el.classList.add("active");
}
function pickupFeedback(stage){
  feedbackTimers.clear();const count=stageCoinCount(stage),el=$("#pickupFeedback");
  el.textContent=count===3?'เก็บครบ 3 เหรียญแล้ว! 🌟':'+1 🪙';el.hidden=false;
  el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");
  feedbackTimers.after(()=>{el.hidden=true;$("#celebration").classList.remove("active")},1000);
  if(count===3)celebrate();renderCoinGoal(stage);
}
// A brief early/late tap allowance; the same -620 impulse and gravity are retained.
function clearJumpRequest(owner){if(owner?.jumpAssist){owner.jumpAssist.until=-Infinity;owner.jumpAssist.groundedAt=-Infinity;}}
function jumpAssistStep(owner,stage,request=false){
  if(!owner?.hero?.body||!canCollect(owner,stage)||owner.modal||document.hidden)return;
  const now=performance.now(),grounded=owner.hero.body.blocked.down||playgroundGrounded(owner);
  const a=owner.jumpAssist||(owner.jumpAssist={until:-Infinity,groundedAt:-Infinity,consumed:false,airborne:false});
  if(!grounded)a.airborne=true;
  else if(a.airborne){a.consumed=false;a.airborne=false;}
  if(grounded&&!a.consumed)a.groundedAt=now;
  if(request)a.until=now+140;
  if(!a.consumed&&a.until>=now&&(grounded||now-a.groundedAt<=100)){
    owner.hero.setVelocityY(-620);a.until=-Infinity;a.groundedAt=-Infinity;a.consumed=true;
    kiteJump(owner);
    if(owner.hatchling&&!owner.hatchling.reduced&&!owner.playground?.paused)owner.hatchling.burst=1;
  }
}

function collectCoin(owner,stage,coin){
  if(!canCollect(owner,stage)||!coin.active)return;
  coin.disableBody(true,true);
  if(claimReward(coin.getData("rewardId"),()=>state.coins++)){save();pickupFeedback(stage);hatchDino(owner,stage);}
  if(stage>1)updateStage2Hud();
}

// Optional discoveries: listen, open a high path, then collect its stamp once per run.
const DISCOVERIES=[
  {stage:1,name:'สวนดาวซ่อน',icon:'🌼',color:0xffda82,padX:1920,words:['cat'],steps:[[2060,365],[2220,275],[2380,185]],star:[2380,135]},
  {stage:2,name:'เกาะสายรุ้ง',icon:'🌈',color:0x9ce8ed,padX:1585,words:['bee','car'],steps:[[1640,375],[1810,285],[1980,195]],star:[1980,145]},
  {stage:3,name:'ห้องคริสตัล',icon:'💎',color:0xcbb6ff,padX:2580,words:['fish','lion'],steps:[[2690,375],[2850,285],[3010,195]],star:[3010,145]},
  {stage:4,name:'สวนบนปราสาท',icon:'🏰',color:0xffbdcd,padX:2340,words:['apple','egg','milk'],steps:[[2450,380],[2610,300],[2770,220],[2930,140]],star:[2930,90]}
];
let discoverySession=null;
const discoveryId=(stage,part)=>'stage'+stage+'.discovery.'+part;
const discoveryConfig=stage=>DISCOVERIES[stage-1];
function discoveryCount(){return DISCOVERIES.filter(d=>hasReward(discoveryId(d.stage,'stamp'))).length;}
function persistDiscovery(stage,part){
  const id=discoveryId(stage,part);if(hasReward(id))return true;
  const previous=state.adventure.rewards;state.adventure.rewards=[...previous,id];
  if(save())return true;
  state.adventure.rewards=previous;return false;
}
function discoveryOwner(){return currentScreen==='gameScreen'?scene:currentScreen==='stage2Screen'?stage2Scene:null;}
function nearDiscovery(owner){return !!owner?.discovery&&Math.abs(owner.hero.x-owner.discovery.config.padX)<=130&&owner.hero.y>=315;}
function addDiscovery(owner,stage){
  const config=discoveryConfig(stage),open=hasReward(discoveryId(stage,'open')),claimed=hasReward(discoveryId(stage,'stamp'));
  const label=(x,y,text,size,color='#45486a')=>owner.add.text(x,y,text,{fontFamily:'Arial, sans-serif',fontSize:size+'px',fontStyle:'bold',color,align:'center',stroke:'#ffffff',strokeThickness:3}).setOrigin(.5);
  const d=owner.discovery={config,open,claimed,steps:[],retryAt:0,uiKey:''};
  owner.add.rectangle(config.padX,435,108,20,config.color).setStrokeStyle(4,0xffffff);
  owner.add.rectangle(config.padX,403,74,58,0xfff9e7).setStrokeStyle(4,config.color);
  d.sign=label(config.padX,400,open?'✓':'?',38);
  label(config.padX,354,'ฟัง • เปิดทาง',17);
  label(Math.max(230,config.padX-220),415,'★ →',25);
  const platforms=owner.physics.add.staticGroup();
  for(const [x,y] of config.steps){
    const platform=owner.add.rectangle(x,y,150,20,config.color).setStrokeStyle(4,0xffffff);owner.physics.add.existing(platform,true);
    // One-way stepping stones: a child can jump up through their underside.
    platform.body.checkCollision.down=false;platform.body.checkCollision.left=false;platform.body.checkCollision.right=false;
    platform.body.enable=open;platform.setVisible(open);platforms.add(platform);d.steps.push(platform);
  }
  owner.physics.add.collider(owner.hero,platforms);
  d.star=owner.add.circle(...config.star,27,0xffd365).setStrokeStyle(5,0xffffff);owner.physics.add.existing(d.star,true);
  d.face=label(config.star[0],config.star[1]-1,'★',36,'#9064bd');
  d.star.body.enable=open&&!claimed;d.star.setVisible(open&&!claimed);d.face.setVisible(open&&!claimed);
  d.destination=label(config.star[0],config.star[1]-48,claimed?'พบแล้ว!':'ตราทางลับ',17);d.destination.setVisible(open);
  owner.physics.add.overlap(owner.hero,d.star,()=>collectDiscovery(owner));
  updateDiscovery(owner);
}
function revealDiscovery(owner){
  const d=owner.discovery;if(!d)return;d.open=true;d.sign.setText('✓');
  d.steps.forEach(p=>{p.body.enable=true;p.setVisible(true)});
  d.star.body.enable=!d.claimed;d.star.setVisible(!d.claimed);d.face.setVisible(!d.claimed);d.destination.setVisible(true);d.uiKey='';updateDiscovery(owner);
}
function updateDiscovery(owner){
  const d=owner?.discovery;if(!d||!canCollect(owner,d.config.stage))return;
  const near=nearDiscovery(owner),key=[near,d.open,d.claimed].join(':');if(key===d.uiKey)return;d.uiKey=key;
  const button=$(d.config.stage===1?'#explore1':'#exploreExtra');
  button.textContent=d.claimed?'🔎 พบแล้ว!':d.open?'★ ขึ้นไปเก็บ':near?'🔊 เปิดทาง':'🔎 ทางลับ';
  button.classList.toggle('nearby',near&&!d.open);button.setAttribute('aria-label',d.claimed?'พบตราทางลับแล้ว':d.open?'ดูเส้นทางไปเก็บตราทางลับ':near?'ฟังคำศัพท์เพื่อเปิดทางลับ':'ดูคำใบ้ทางลับ');
}
function collectDiscovery(owner){
  const d=owner.discovery;
  if(!d||!d.open||d.claimed||owner.modal||document.hidden||!canCollect(owner,d.config.stage)||performance.now()<d.retryAt)return;
  if(!persistDiscovery(d.config.stage,'stamp')){d.retryAt=performance.now()+1500;return;}
  d.claimed=true;d.star.body.enable=false;d.star.setVisible(false);d.face.setVisible(false);d.destination.setText('พบแล้ว!');
  showRewardToast('พบ'+d.config.name+'แล้ว! '+d.config.icon);d.uiKey='';updateDiscovery(owner);renderTrail();
}
function closeDiscovery(resume=true){
  const session=discoverySession;discoverySession=null;$('#discoveryModal').classList.add('hidden');stopSpeech();releaseControls();
  if(session){session.owner.modal=false;clearJumpRequest(session.owner);if(resume&&!session.owner.finished&&canCollect(session.owner,session.stage))session.owner.physics.resume();}
}
function openDiscovery(){
  const owner=discoveryOwner(),d=owner?.discovery;if(!d||owner.modal||!canCollect(owner,d.config.stage)||document.hidden)return;
  releaseControls();clearJumpRequest(owner);owner.hero.setVelocityX(0);owner.modal=true;owner.physics.pause();stopSpeech();
  discoverySession={owner,stage:d.config.stage,index:0,phase:'info',round:0};
  $('#discoveryModal').classList.remove('hidden');$('#discoveryTitle').textContent=d.config.icon+' '+d.config.name;
  $('#discoveryOptions').innerHTML='';$('#discoveryHear').hidden=true;$('#discoveryHint').hidden=true;$('#discoveryNext').hidden=true;$('#discoveryResult').textContent='';
  if(d.claimed){$('#discoveryProgress').textContent='ได้ตราทางลับด่านนี้แล้ว';$('#discoveryInstruction').textContent='เก่งมาก! ไปต่อทางหลักเพื่อจบด่านได้เลย';return;}
  if(d.open){$('#discoveryProgress').textContent='เปิดทางแล้ว • ไปเก็บตรา';$('#discoveryInstruction').textContent='กระโดดตามบันไดสีสดขึ้นไปหา ★ ถ้าพลาด เดินกลับมาลองใหม่ได้';return;}
  if(!nearDiscovery(owner)){
    $('#discoveryProgress').textContent='ภารกิจเสริม • เลือกสำรวจได้';$('#discoveryInstruction').textContent='เดิน'+(owner.hero.x<d.config.padX?'ไปทางขวา →':'กลับไปทางซ้าย ←')+' หาป้าย ? แล้วแตะ “เปิดทาง” ฟังคำศัพท์เพื่อเปิดบันไดลับ';return;
  }
  renderDiscoveryQuestion();
}
function renderDiscoveryQuestion(){
  const s=discoverySession;if(!s)return;const config=discoveryConfig(s.stage),word=WORDS.find(w=>w.word===config.words[s.index]);
  s.phase='question';s.word=word;s.round++;const round=s.round;
  const distractors=shuffle(WORDS.filter(w=>w.word!==word.word)).slice(0,2),options=shuffle([word,...distractors]);s.options=options;
  $('#discoveryProgress').textContent='เปิดทาง '+(s.index+1)+' / '+config.words.length;
  $('#discoveryInstruction').textContent='ฟังเสียง แล้วแตะภาพที่ตรงกัน';$('#discoveryResult').textContent='';
  $('#discoveryHear').hidden=false;$('#discoveryHint').hidden=false;$('#discoveryNext').hidden=true;
  $('#discoveryOptions').innerHTML=options.map((w,i)=>'<button class="discovery-choice" data-choice="'+i+'" aria-label="ภาพ '+w.pic+'">'+w.pic+'</button>').join('');
  $$('#discoveryOptions button').forEach((b,i)=>b.addEventListener('pointerdown',e=>{e.preventDefault();answerDiscovery(i,s,round)},{passive:false}));
  speak(word.word);
}
function answerDiscovery(index,session=discoverySession,round=session?.round){
  const s=discoverySession;if(!s||session!==s||round!==s.round||s.phase!=='question'||document.hidden||!canCollect(s.owner,s.stage))return;
  const chosen=s.options[index];if(!chosen)return;
  if(chosen.word!==s.word.word){$('#discoveryResult').textContent='ลองฟังอีกครั้งนะ ไม่มีเสียหัวใจ';speak(s.word.word);return;}
  s.phase='correct';stopSpeech();$$('#discoveryOptions button').forEach(b=>b.disabled=true);
  $('#discoveryResult').textContent='ใช่เลย! '+s.word.word.toUpperCase()+' '+s.word.pic;
  $('#discoveryHear').hidden=true;$('#discoveryHint').hidden=true;$('#discoveryNext').hidden=false;
  const last=s.index===discoveryConfig(s.stage).words.length-1;
  $('#discoveryNext').textContent=last?'✨ เปิดบันไดลับ':'ฟังคำถัดไป →';
}
function advanceDiscovery(){
  const s=discoverySession;if(!s||s.phase!=='correct'||document.hidden||!canCollect(s.owner,s.stage))return;
  if(s.index<discoveryConfig(s.stage).words.length-1){s.index++;renderDiscoveryQuestion();return;}
  if(!persistDiscovery(s.stage,'open')){$('#discoveryResult').textContent='ยังบันทึกไม่ได้ ลองแตะเปิดบันไดอีกครั้ง';return;}
  const owner=s.owner;revealDiscovery(owner);closeDiscovery();showRewardToast('บันไดลับปรากฏแล้ว! กระโดดขึ้นไปหา ★');
}
function hintDiscovery(){
  const s=discoverySession;if(!s||s.phase!=='question'||document.hidden)return;
  $$('#discoveryOptions button').forEach((b,i)=>b.classList.toggle('hinted',s.options[i].word===s.word.word));
  $('#discoveryResult').textContent='ภาพที่มีแสงคือคำนี้ ลองฟังแล้วแตะดูนะ';speak(s.word.word);
}

// Optional picture hunts use the same vocabulary and the current run's reward ledger.
const FRIENDS=[
  {stage:1,name:'น้องแมว',voice:'cat',pic:'🐱',color:0xffd89a,x:900,spots:[[900,340],[1080,265],[1260,340]],pool:['milk','hat','apple']},
  {stage:2,name:'น้องหมา',voice:'dog',pic:'🐶',color:0xb5e8fa,x:900,spots:[[900,340],[1060,225],[1220,340]],pool:['car','egg','dog']},
  {stage:3,name:'น้องสิงโต',voice:'lion',pic:'🦁',color:0xd9c3ff,x:860,spots:[[860,340],[1010,220],[1190,340]],pool:['fish','lion','hat']},
  {stage:4,name:'น้องผึ้ง',voice:'bee',pic:'🐝',color:0xffc9de,x:950,spots:[[950,340],[1130,300],[1310,340]],pool:['apple','bee','cat']}
];
let friendDialog=null;
const friendId=(stage,part)=>'stage'+stage+'.friend.'+part;
const friendProgress=stage=>hasReward(friendId(stage,'rescued'))?2:hasReward(friendId(stage,'first'))?1:0;
const friendCount=()=>FRIENDS.filter(f=>friendProgress(f.stage)===2).length;
function friendWords(stage,run=state.adventure.run){const pool=FRIENDS[stage-1].pool,start=(run-1)%pool.length;return [pool[start],pool[(start+1)%pool.length]];}
function renderGarden(){
  $('#gardenBloom').textContent='🌷 ดอกไม้รอบนี้ '+gardenFlowerCount()+' / 12';
  $('#gardenCount').textContent='เพื่อนรอบนี้ '+friendCount()+' / 4';
  $('#friendGarden').innerHTML=FRIENDS.map(f=>'<button class="garden-friend '+(friendProgress(f.stage)===2?'home':'waiting')+'" data-friend="'+f.stage+'" '+(friendProgress(f.stage)<2?'disabled':'')+'><span class="garden-pet">'+f.pic+'</span><b>'+f.name+'</b><small>'+(friendProgress(f.stage)===2?'🔊 แตะฟังชื่อ':'รออยู่ด่าน '+f.stage)+'</small><span class="garden-blooms" aria-label="ดอกไม้ '+flowerCount(f.stage)+' จาก 3">'+[0,1,2].map(i=>'<span class="'+(hasReward(flowerId(f.stage,i))?'bloomed':'bud')+'">'+(hasReward(flowerId(f.stage,i))?PLAYGROUNDS[f.stage-1].flower:'🌱')+'</span>').join('')+'</span></button>').join('');
  $$('#friendGarden button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();const f=FRIENDS[Number(b.dataset.friend)-1];if(f&&friendProgress(f.stage)===2&&currentScreen==='menuScreen'&&!document.hidden)speak(f.voice)},{passive:false}));
  $('#gardenMessage').textContent=friendCount()===4?'เพื่อนกลับสวนครบแล้ว! พักด้วยกันก่อนออกผจญภัยรอบใหม่ 🌼':'ฟัง • กระโดดหาภาพ • พาเพื่อนกลับสวน';
}
function persistFriend(stage,part){
  const id=friendId(stage,part);if(hasReward(id))return true;const previous=state.adventure.rewards;
  state.adventure.rewards=[...previous,id];if(save())return true;state.adventure.rewards=previous;return false;
}
// The camera updates its follow target after Scene.update and before culling.
// Clamp only the caption, in world units. The pet and all pickup bodies stay put.
function positionFriendLabel(f,camera){
  const tag=f.bubble, anchor=f.pet.x;
  const left=camera.scrollX||0, right=left+(camera.width||960);
  const inside=anchor>=left&&anchor<=right;
  tag.setVisible(inside);
  if(!inside)return;
  const inset=Math.ceil((tag.displayWidth||tag.width||0)/2)+12;
  tag.x=Math.max(left+inset,Math.min(right-inset,anchor));
  tag.y=f.progress===2?Math.max(28,f.pet.y-49):f.active?279:360;
}
function trackFriendLabel(owner){
  const f=owner.friend,camera=owner.cameras.main;
  const refresh=()=>positionFriendLabel(f,camera);
  camera.on('followupdate',refresh);
  owner.events.once('shutdown',()=>camera.off('followupdate',refresh));
  refresh();
}
function addFriend(owner,stage){
  const config=FRIENDS[stage-1],label=(x,y,t,size)=>owner.add.text(x,y,t,{fontFamily:'Arial, sans-serif',fontSize:size+'px',fontStyle:'bold',color:'#4d4067',stroke:'#ffffff',strokeThickness:3,align:'center'}).setOrigin(.5);
  const f=owner.friend={config,active:false,progress:friendProgress(stage),tokens:[],retryAt:0,uiKey:'',reducedMotion:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
  f.ring=owner.add.circle(config.x,420,31,config.color).setStrokeStyle(4,0xffffff);
  f.pet=label(config.x,417,config.pic,44);f.bubble=label(config.x,360,'ช่วยหาภาพ 2 ใบ',18);
  if(f.progress===2){f.pet.x=f.ring.x=f.bubble.x=Math.max(50,owner.hero.x-64);}
  for(const [x,y]of config.spots){
    const orb=owner.add.circle(x,y,29,0xfff5cb).setStrokeStyle(4,0xffffff);owner.physics.add.existing(orb,true);
    const token={orb,pic:label(x,y-2,'',36),word:null,used:false};f.tokens.push(token);
    orb.body.enable=false;orb.setVisible(false);token.pic.setVisible(false);
    owner.physics.add.overlap(owner.hero,orb,()=>collectFriendPicture(owner,token));
  }
  trackFriendLabel(owner);
  updateFriend(owner);
}
function stopFriendHunt(owner){
  const f=owner?.friend;if(!f)return;f.active=false;f.uiKey='';
  f.tokens.forEach(t=>{t.orb.body.enable=false;t.orb.setVisible(false);t.pic.setVisible(false)});updateFriend(owner);
}
function updateFriend(owner){
  const f=owner?.friend;if(!f||!canCollect(owner,f.config.stage))return;
  const near=Math.abs(owner.hero.x-f.config.x)<190,key=[f.progress,f.active,near].join(':');
  if(f.uiKey!==key){f.uiKey=key;const suffix=f.config.stage===1?'1':'Extra';
    $('#friendAction'+suffix).textContent=f.progress===2?f.config.pic+' เป็นเพื่อนกันแล้ว':f.active?'🔊 ฟังอีกครั้ง '+f.progress+'/2':f.progress?'🐾 ฟังต่อ 1/2':near?f.config.pic+' ช่วยเพื่อน':'🐾 ตามหาเพื่อน';
    skyButton(f.config.stage).hidden=f.active;
    $('#friendHelp'+suffix).hidden=!f.active;$('#friendAction'+suffix).classList.toggle('nearby',near&&f.progress===0);
    f.bubble.setText(f.progress===2?'ไปด้วยกัน!':f.active?'ฟังแล้วกระโดดแตะภาพ':f.progress?'อีกใบเดียว!':'ช่วยหาภาพ 2 ใบ');
  }
  if(f.progress===2&&!owner.modal&&!document.hidden){
    const x=Math.max(50,owner.hero.x+(owner.hero.flipX?64:-64)),y=owner.hero.y-8;
    const next=f.reducedMotion?x:f.pet.x+(x-f.pet.x)*.14,bob=f.reducedMotion?0:Math.sin(performance.now()/260)*3;
    f.pet.x=next;f.pet.y=y+bob;f.ring.x=next;f.ring.y=y+3+bob;
  }
  positionFriendLabel(f,owner.cameras.main);
}
function startFriendHunt(owner){
  const f=owner?.friend;if(!f||f.progress===2||owner.modal||document.hidden||!canCollect(owner,f.config.stage))return;
  if(f.progress===0&&Math.abs(owner.hero.x-f.config.x)>=190)return;
  if(!f.active){
    f.target=WORDS.find(w=>w.word===friendWords(f.config.stage)[f.progress]);
    const others=WORDS.filter(w=>w.word!==f.target.word),offset=(state.adventure.run+f.config.stage+f.progress)%others.length;
    const correctIndex=(state.adventure.run+f.config.stage+f.progress)%2?2:0;
    const options=[others[offset],others[(offset+3)%others.length]];options.splice(correctIndex,0,f.target);
    f.tokens.forEach((t,i)=>{t.word=options[i];t.used=false;t.orb.body.enable=true;t.orb.setVisible(true).setAlpha(1).setStrokeStyle(4,0xffffff);t.pic.setText(t.word.pic).setVisible(true).setAlpha(1)});
    f.active=true;f.uiKey='';updateFriend(owner);
    showRewardToast('ฟัง แล้วกระโดดแตะภาพที่ตรงกัน 🐾');
  }
  speak(f.target.word);
}
function collectFriendPicture(owner,token){
  const f=owner.friend;if(!f?.active||f.progress===2||token.used||!f.tokens.includes(token)||!token.orb.body.enable||owner.modal||document.hidden||!canCollect(owner,f.config.stage)||performance.now()<f.retryAt)return;
  if(token.word.word!==f.target.word){
    token.used=true;token.orb.body.enable=false;token.orb.setAlpha(.35);token.pic.setAlpha(.35);
    showRewardToast('ลองภาพอื่นได้เลย ไม่เสียหัวใจ 💛');speak(f.target.word);return;
  }
  if(!persistFriend(f.config.stage,f.progress===0?'first':'rescued')){f.retryAt=performance.now()+1500;return;}
  const word=f.target;f.progress=friendProgress(f.config.stage);stopFriendHunt(owner);stopSpeech();
  showRewardToast(f.progress===2?f.config.pic+' '+f.config.name+' กลับสวนแล้ว!':word.pic+' '+word.word.toUpperCase()+' ถูกแล้ว! แตะ “ฟังต่อ” หาอีกใบ');
  renderGarden();updateFriend(owner);
}
function hintFriend(){const owner=discoveryOwner(),f=owner?.friend;if(!f?.active||owner.modal||document.hidden||!canCollect(owner,f.config.stage))return;f.tokens.forEach(t=>t.orb.setStrokeStyle(t.word.word===f.target.word?8:4,t.word.word===f.target.word?0xffbb22:0xffffff));showRewardToast('มองหาภาพขอบสีทอง แล้วกระโดดแตะ ✨');speak(f.target.word);}
function openFriendGuide(){
  const owner=discoveryOwner(),f=owner?.friend;if(!f||owner.modal||!canCollect(owner,f.config.stage)||document.hidden)return;
  if(f.progress<2&&(f.progress>0||Math.abs(owner.hero.x-f.config.x)<190)){startFriendHunt(owner);return;}
  friendDialog={owner,stage:f.config.stage};releaseControls();clearJumpRequest(owner);owner.hero.setVelocityX(0);owner.modal=true;owner.physics.pause();stopSpeech();
  $('#friendModal').classList.remove('hidden');$('#friendTitle').textContent=f.config.pic+' '+f.config.name;
  $('#friendGuide').textContent=f.progress===2?'ช่วยเพื่อนสำเร็จแล้ว! เพื่อนจะเดินตาม และรออยู่ในสวนหน้าแรกด้วย':('เดิน'+(owner.hero.x<f.config.x?'ไปทางขวา →':'กลับทางซ้าย ←')+' หา'+f.config.pic+' แล้วแตะ “ช่วยเพื่อน”');
  $('#friendGuideSteps').textContent=f.progress===2?'เก็บเหรียญ สำรวจทางลับ หรือไปต่อด่านได้เลย':'🔊 ฟังคำ → 🕹️ กระโดดแตะภาพ → 🐾 ครบ 2 ใบ พาเพื่อนกลับสวน';
}
function closeFriendGuide(resume=true){const session=friendDialog;friendDialog=null;$('#friendModal').classList.add('hidden');if(session){session.owner.modal=false;releaseControls();clearJumpRequest(session.owner);stopSpeech();if(resume&&canCollect(session.owner,session.stage))session.owner.physics.resume();}}

// A gentle optional cloud ride. Only flower flags are saved; currency and learning stats are untouched.
const PLAYGROUNDS=[
  {stage:1,name:'เมฆสวนดอกไม้',color:0xffcce1,flower:'🌸'},
  {stage:2,name:'เมฆสายรุ้ง',color:0xb4ecff,flower:'🌼'},
  {stage:3,name:'เมฆคริสตัล',color:0xd6c5ff,flower:'💠'},
  {stage:4,name:'เมฆสวนปราสาท',color:0xffdf9e,flower:'🌺'}
];
const flowerId=(stage,index)=>'stage'+stage+'.flower.'+index;
const flowerCount=stage=>[0,1,2].filter(i=>hasReward(flowerId(stage,i))).length;
const gardenFlowerCount=()=>PLAYGROUNDS.reduce((sum,p)=>sum+flowerCount(p.stage),0);
function playgroundGrounded(owner){
  const h=owner?.hero?.body,p=owner?.playground?.platform?.body;
  return !!(h&&p?.enable&&h.touching?.down&&p.touching?.up&&h.bottom<=p.top+3&&h.right>p.left&&h.left<p.right);
}
function addPlayground(owner,stage){
  const config=PLAYGROUNDS[stage-1],label=(x,y,t,size)=>owner.add.text(x,y,t,{fontFamily:'Arial, sans-serif',fontSize:size+'px',fontStyle:'bold',color:'#55446d',stroke:'#ffffff',strokeThickness:4,align:'center'}).setOrigin(.5);
  const p=owner.playground={config,started:false,paused:false,direction:1,left:220,right:720,speed:60,flowers:[],retryAt:0,uiKey:'',decor:[]};
  const cloud=p.platform=owner.add.rectangle(p.left,365,174,22,config.color).setStrokeStyle(3,0xffffff);
  owner.physics.add.existing(cloud);cloud.body.setAllowGravity(false);cloud.body.setImmovable(true);cloud.body.setFriction(1,0);
  cloud.body.checkCollision.up=true;cloud.body.checkCollision.down=false;cloud.body.checkCollision.left=false;cloud.body.checkCollision.right=false;
  // Decorative lobes never create a second collider or change the supporting top surface.
  for(const [dx,dy,r]of[[-62,5,20],[-31,12,26],[5,13,28],[40,10,24],[68,5,18]])p.decor.push({object:owner.add.circle(cloud.x+dx,cloud.y+dy,r,config.color).setStrokeStyle(2,0xffffff),dx,dy});
  p.face=label(cloud.x,cloud.y+8,'• ᴗ •',20);
  p.sign=label(p.left,463,'☁ กระโดดขึ้นเมฆ\nแล้วไปเก็บดอกไม้',19);
  p.counter=label(cloud.x,cloud.y+52,'',17);
  p.bloom=label(785,425,'',34);
  owner.physics.add.collider(owner.hero,cloud,()=>{
    if(!p.paused&&!owner.modal&&!document.hidden&&canCollect(owner,stage)&&playgroundGrounded(owner))p.started=true;
  },hero=>hero.body.velocity.y>=0);
  [[340,270],[490,220],[650,240]].forEach(([x,y],index)=>{
    const orb=owner.add.circle(x,y,24,0xfffae3).setStrokeStyle(3,config.color);owner.physics.add.existing(orb,true);
    const flower={index,orb,pic:label(x,y,config.flower,32),collected:hasReward(flowerId(stage,index))};
    p.flowers.push(flower);orb.body.enable=!flower.collected;orb.setVisible(!flower.collected);flower.pic.setVisible(!flower.collected);
    owner.physics.add.overlap(owner.hero,orb,()=>collectPlaygroundFlower(owner,flower));
  });
  addKite(owner);
  hatchDino(owner,stage);
  updatePlayground(owner);
}
function pausePlayground(owner){const p=owner?.playground;if(p){p.paused=true;p.platform.body.setVelocityX(0);}}
function resumePlayground(){const owner=discoveryOwner(),p=owner?.playground;if(p&&!document.hidden&&!owner.modal&&canCollect(owner,p.config.stage))p.paused=false;}
function updatePlayground(owner){
  const p=owner?.playground;if(!p)return;
  const allowed=canCollect(owner,p.config.stage)&&!owner.modal&&!document.hidden&&!p.paused;
  updateSkyBuddy(owner,allowed);
  updateKite(owner,allowed);
  updateHatchling(owner,allowed);
  if(p.platform.x>=p.right)p.direction=-1;else if(p.platform.x<=p.left)p.direction=1;
  p.platform.body.setVelocityX(allowed&&p.started?p.direction*p.speed:0);
  for(const d of p.decor){d.object.x=p.platform.x+d.dx;d.object.y=p.platform.y+d.dy;}
  p.face.x=p.counter.x=p.platform.x;p.face.y=p.platform.y+8;p.counter.y=p.platform.y+52;
  const count=flowerCount(p.config.stage),key=count+':'+p.started;
  if(p.uiKey!==key){p.uiKey=key;p.counter.setText(p.config.flower+' '+count+' / 3');p.sign.setText(count===3?'ดอกไม้ครบแล้ว!\nสวนเพื่อนบานแล้ว 🌷':p.started?'กระโดดเก็บดอกไม้\nตกลงมาก็ลองใหม่ได้':'☁ กระโดดขึ้นเมฆ\nแล้วไปเก็บดอกไม้');p.bloom.setText(count===3?p.config.flower+'🌷'+p.config.flower:'🌱');}
}
function collectPlaygroundFlower(owner,flower){
  const p=owner?.playground;
  if(!p||!p.flowers.includes(flower)||flower.collected||!flower.orb.body.enable||p.paused||owner.modal||document.hidden||!canCollect(owner,p.config.stage)||performance.now()<p.retryAt)return;
  const id=flowerId(p.config.stage,flower.index);if(hasReward(id))return;
  const previous=state.adventure.rewards;state.adventure.rewards=[...previous,id];
  if(!save()){state.adventure.rewards=previous;p.retryAt=performance.now()+1500;return;}
  flower.collected=true;flower.orb.body.enable=false;flower.orb.setVisible(false);flower.pic.setVisible(false);
  updatePlayground(owner);renderGarden();
  showRewardToast(flowerCount(p.config.stage)===3?p.config.flower+' สวนด่านนี้บานแล้ว!':p.config.flower+' ได้ดอกไม้ '+flowerCount(p.config.stage)+' / 3');
}

// Original inline illustrations. No network fonts, extra images or save data.
// Round 17. The balloon borrows the active scene. Its word, pilot and companion
// only belong to that scene and never become player progress or saved rewards.
const flightTimers=makeTimers();
let skyFlight=null;
const skyButton=stage=>$('#skyStart'+(stage===1?'1':'Extra'));
const skyScreen=stage=>$(stage===1?'#gameScreen':'#stage2Screen');
const skyStar='<svg aria-hidden="true" viewBox="0 0 120 120"><path class="sky-fill" d="M51 12Q60 -1 69 12L83 35L108 40Q121 44 113 56L95 76L98 101Q98 115 85 110L60 99L35 110Q22 115 22 101L25 76L7 56Q-1 44 12 40L37 35Z" fill="#ffdf65" stroke="#fffdf1" stroke-width="5" stroke-linejoin="round"/><path d="M40 45L48 42L59 23" stroke="#fff8ad" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="33" cy="80" r="4" fill="#ffad68"/><circle cx="87" cy="80" r="4" fill="#ffad68"/></svg>';
function onFlight(s){
  return !!s&&s===skyFlight&&s.owner===discoveryOwner()&&s.owner.modal&&canCollect(s.owner,s.stage)&&!s.paused&&!document.hidden;
}
function flightControls(owner){
  releaseControls();clearJumpRequest(owner);
  owner.keys.left=owner.keys.right=false;owner.hero.setVelocityX(0);
}
function startFlight(stage,again=false){
  const owner=discoveryOwner();
  if(!owner?.hero?.body||!owner.keys||owner.friend?.active||!canCollect(owner,stage)||document.hidden)return;
  if(again){
    if(!onFlight(skyFlight)||skyFlight.phase!=='win'||stage!==skyFlight.stage)return;
  }else{
    if(skyFlight||owner.modal||discoverySession||friendDialog)return;
    flightControls(owner);owner.modal=true;owner.physics.pause();
    skyScreen(stage).inert=true;
    clearPlayFeedback();
  }
  flightTimers.clear();stopSpeech();
  const trip=owner.skyTrips||0,word=WORDS[([0,1,2,3][stage-1]+trip)%WORDS.length];
  const s=skyFlight={owner,stage,trip,word,index:0,turn:0,phase:'choose',paused:false,misses:0,hint:false,side:null};
  $('#skyPanel').dataset.stage=String(stage);
  $('#skyPilot').classList.toggle('girl',state.character==='girl');
  $('#skyIcon').innerHTML=wingPicture(word);
  $('#skyFlight').classList.remove('hidden');
  $('#skyBack').focus?.({preventScroll:true});
  flightQuestion(s);
}
function flightQuestion(s){
  if(!onFlight(s))return;
  s.phase='choose';s.misses=0;s.hint=false;s.side=null;
  const target=s.word.word[s.index].toUpperCase();
  // Use a different letter, even for repeated letters such as PP in APPLE.
  const pool=[...new Set(WORDS.map(item=>item.word[0].toUpperCase()))].filter(l=>l!==target);
  const other=pool[Math.floor(Math.random()*pool.length)];
  s.answer=Math.random()<.5?0:1;
  s.letters=s.answer?[other,target]:[target,other];
  drawFlight(s);spell(target);
}
function hearFlight(s,whole=false){
  if(!onFlight(s)||s.phase==='fly')return;
  if(whole)return speak(s.word.word);
  spell(s.phase==='win'?s.word.word:s.letters[s.answer]);
}
function hintFlight(){
  const s=skyFlight;if(!onFlight(s)||s.phase!=='choose')return;
  s.hint=true;drawFlight(s);hearFlight(s);
}
function chooseStar(s,turn,index){
  if(!onFlight(s)||s.turn!==turn||s.phase!=='choose'||(index!==0&&index!==1))return;
  if(index!==s.answer){
    s.misses++;s.hint=true;drawFlight(s);hearFlight(s);return;
  }
  s.phase='fly';s.side=index;
  drawFlight(s);
  // The delay is just for the arc. A child can take as long as needed to answer.
  flightTimers.after(()=>landFlight(s),980);
}
function landFlight(s){
  if(!onFlight(s)||s.phase!=='fly')return;
  s.index++;s.side=null;
  if(s.index<s.word.word.length){flightQuestion(s);return;}
  s.phase='win';s.hint=false;s.owner.skyTrips=s.trip+1;
  giveSkyBuddy(s.owner);drawFlight(s);speak(s.word.word);
}
function pauseFlight(){
  const s=skyFlight;if(!s||s.paused)return;
  flightTimers.clear();s.paused=true;drawFlight(s);
}
function resumeFlight(){
  const s=skyFlight;
  if(!s?.paused||document.hidden||s.owner!==discoveryOwner()||!canCollect(s.owner,s.stage)||!s.owner.modal)return;
  s.paused=false;
  if(s.phase==='fly'){landFlight(s);return;}
  drawFlight(s);hearFlight(s,s.phase==='win');
}
function closeFlight(resume=true){
  const s=skyFlight;if(!s)return;
  skyFlight=null;flightTimers.clear();stopSpeech();
  $('#skyFlight').classList.add('hidden');
  $('#skyView').classList.remove('lift','win');
  $('#skyTargets').innerHTML='';$('#skyAnswer').textContent='';
  skyScreen(s.stage).inert=false;
  const owner=s.owner;owner.modal=false;
  if(resume&&!document.hidden&&owner===discoveryOwner()&&canCollect(owner,s.stage)){
    flightControls(owner);resumePlayground();owner.physics.resume();
    skyButton(s.stage).focus?.({preventScroll:true});
  }
}
function drawFlight(s){
  const turn=++s.turn,total=s.word.word.length,rest=s.paused,won=s.phase==='win',fly=s.phase==='fly';
  const view=$('#skyView'),targets=$('#skyTargets'),playing=!rest&&!won;
  const filled=s.index+(fly?1:0);
  $('#skyPanel').dataset.paused=rest?'yes':'no';
  $('#skyCount').textContent='★ '+filled+'/'+total;
  $('#skyProgress').innerHTML=Array.from({length:total},(_,i)=>i<filled?'<b>★</b>':'<span>☆</span>').join('');
  $('#skyProgress').hidden=won||rest;
  view.style.setProperty?.('--landing',s.side===0?'20%':'80%');
  view.style.setProperty?.('--tilt',s.side===0?'-9deg':'9deg');
  view.style.setProperty?.('--altitude',Math.round(23*filled/total)+'%');
  view.classList.toggle('lift',fly&&!rest);view.classList.toggle('win',won&&!rest);
  $('#skyTip').textContent=rest?'พักไว้แล้ว แตะเล่นต่อได้เลย':won?'ได้ดาวคู่หูแล้ว! กลับด่านไปดูกัน':fly?'ได้ดาวแล้ว!':s.hint?(s.misses?'ลองดาวสีเขียวอีกทีนะ':'แตะดาวสีเขียวที่มีวงล้อม'):'ฟังเสียง แล้วแตะดาวตัวอักษร';
  $('#skyResult').hidden=rest||!won;
  $('#skyBadge').innerHTML=won&&!rest?wingPicture(s.word):'';
  $('#skyAnswer').textContent=won&&!rest?s.word.word.toUpperCase():'';
  $('#skyResume').hidden=!rest;
  $('#skyAgain').hidden=rest||!won;
  $('#skyHint').hidden=rest||won;
  $('#skyHear').textContent=won?'🔊 สะกดคำ':'🔊 ฟังอีกครั้ง';
  for(const id of ['skyWord','skyHear','skyHint']){
    const button=$('#'+id);button.disabled=fly;button.hidden=rest||(id==='skyHint'&&won);
  }
  targets.innerHTML=playing?s.letters.map((l,i)=>{
    const modifier=fly?(s.side===i?' caught':''):s.hint?(s.answer===i?' hint':' dim'):'';
    return '<button class="sky-target'+modifier+'" aria-label="ดาว '+l+(modifier===' hint'?' ใบ้':'')+'"'+(fly?' disabled':'')+'>'+skyStar+'<span>'+l+'</span></button>';
  }).join(''):'';
  if(playing&&!fly)$$('#skyTargets button').forEach((b,i)=>wingTap(b,()=>chooseStar(s,turn,i)));
}
// One lightweight, non-physical companion per scene, including on repeat trips.
function giveSkyBuddy(owner){
  if(owner.skyBuddy)return;
  const x=owner.hero.x,y=owner.hero.y-80;
  const star=owner.add.star(x,y,5,13,23,0xffd354).setStrokeStyle(3,0xfff9d9);
  const face=owner.add.text(x,y,'•ᴗ•',{fontFamily:'Arial, sans-serif',fontSize:'13px',fontStyle:'bold',color:'#673c43'}).setOrigin(.5);
  const trail=[5,3].map(r=>owner.add.circle(x,y,r,0xfff3ad).setStrokeStyle(1,0xfffcf7));
  owner.skyBuddy={star,face,trail,reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
}
function updateSkyBuddy(owner,allowed){
  const b=owner.skyBuddy;if(!b||!allowed)return;
  const h=owner.hero,side=h.flipX?1:-1;
  const visible=!owner.friend?.active;
  if(b.visible!==visible){b.visible=visible;[b.star,b.face,...b.trail].forEach(o=>o.setVisible(visible));}
  if(!visible)return;
  const bob=b.reduced?0:Math.sin(performance.now()/330)*3;
  const x=Math.max(28,h.x+side*45),y=Math.max(26,h.y-76+bob);
  const follow=b.reduced?1:.18;
  b.star.x+=(x-b.star.x)*follow;b.star.y+=(y-b.star.y)*follow;
  b.face.x=b.star.x;b.face.y=b.star.y+1;
  b.trail.forEach((o,i)=>{o.x=b.star.x+side*(25+i*10);o.y=b.star.y+5+i*5;});
}
function initFlight(){
  for(const [suffix,stage] of [['1',1],['Extra',null]]){
    wingTap($('#skyStart'+suffix),()=>{if(stage===1?currentScreen==='gameScreen':currentScreen==='stage2Screen')startFlight(stage||state.stage);});
  }
  wingTap($('#skyBack'),()=>{if(!document.hidden)closeFlight()});
  wingTap($('#skyHear'),()=>hearFlight(skyFlight));
  wingTap($('#skyWord'),()=>hearFlight(skyFlight,true));
  wingTap($('#skyHint'),hintFlight);
  wingTap($('#skyAgain'),()=>{if(skyFlight)startFlight(skyFlight.stage,true);});
  wingTap($('#skyResume'),resumeFlight);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&skyFlight&&!document.hidden){e.preventDefault();closeFlight();}});
}

// Hand-drawn reef sprites, also used on the menu and the song pads.
const seaNames=['น้องปลาการ์ตูน','น้องเต่า','น้องวาฬ'];
const seaColors=['#ff9960','#59dfbb','#b39aff'];
function seaFriend(i){
  const art=[
    '<path fill="#ff7b47" d="M45 58Q5 24 9 56Q14 71 9 83Q5 114 46 80"/><path fill="#ffc459" d="M53 37C61 6 125 9 115 50M50 94Q74 130 99 95"/><path fill="#ff874a" d="M34 66C39 12 141 12 149 64C155 117 45 122 34 66Z"/><path d="M62 37Q40 62 63 97L76 102Q54 65 81 31ZM106 31Q83 56 101 105L111 102Q100 50 123 37Z" fill="#fff6df" stroke-width="2.5"/><path fill="#ffc658" d="M80 78Q47 61 57 84Q71 102 80 78Z"/><path stroke="#ffd588" stroke-width="6" d="M79 41l12-3"/>',
    '<path fill="#4fd4b5" d="M41 78C1 77 8 107 25 102Q41 97 46 85M88 87Q64 120 94 113Q112 104 109 85M21 66L7 60L16 76"/><path d="M17 74C24 9 102 12 114 76Q59 110 17 74Z" fill="#189f87"/><path d="M40 63L51 40L76 41L85 62L65 76L48 74Z" fill="#99df63" stroke="#105d67" stroke-width="3"/><path d="M40 63L19 63M51 40L45 32M76 41L80 32M85 62L105 60M48 74L39 82M65 76L70 85" stroke-width="3"/><path d="M17 74Q48 85 103 71Q137 89 68 97Q22 96 17 74" fill="#ffec95"/><path d="M90 64C79 16 146 9 152 52Q164 93 105 86Q82 79 90 64Z" fill="#6ce6bd"/><path d="M103 39l9-5m10-2h1" stroke="#c7fff1" stroke-width="6"/>',
    '<path d="M49 74C18 77 31 55 17 53Q-4 45 9 73Q-3 98 24 90L51 83" fill="#9272dc"/><path fill="#b79aff" d="M25 76C39 62 31 31 85 28Q151 23 152 72Q150 112 87 111Q38 111 25 76Z"/><path d="M40 90Q98 103 149 84Q141 109 88 110Q58 110 40 90" fill="#f9efff" stroke="none"/><path fill="#9980f0" d="M86 80Q62 85 66 99Q83 106 94 85"/><path stroke="#ddceff" stroke-width="7" d="M61 44l9-4m11-1h2"/><path d="M93 27Q80 3 70 14M94 25Q94 6 101 6M96 24Q107 11 116 16" stroke="#bffbff" stroke-width="6"/>'
  ];
  return '<svg aria-hidden="true" viewBox="0 0 164 122"><g stroke="#253e67" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">'+art[i]+
    '<g transform="translate('+(i===0?118:i===1?124:117)+' '+(i===1?58:69)+')"><g fill="#273657" stroke="none"><ellipse cx="-15" cy="-4" rx="4.2" ry="5.9"/><ellipse cx="16" cy="-4" rx="4.2" ry="5.9"/><g fill="#fff"><circle cx="-16" cy="-6" r="1.7"/><circle cx="15" cy="-6" r="1.7"/></g><g fill="#ff7091" opacity=".8"><ellipse cx="-20" cy="5" rx="6" ry="3.8"/><ellipse cx="20" cy="5" rx="6" ry="3.8"/></g></g><path d="M-6 3Q0 12 7 3" stroke-width="3.4"/></g></g></svg>';
}
function seaBackdrop(){
  const reefSide='<path fill="#13588d" d="M0 300V139Q52 115 51 184Q106 132 117 217Q195 194 219 290Z"/>'+
    '<g stroke="#34cbbb" stroke-width="15" stroke-linecap="round" fill="none"><path d="M75 285Q79 240 52 211T27 144M59 219Q88 173 73 145M121 250Q99 211 135 176"/></g>'+
    '<g stroke="#ff839b" stroke-width="12" stroke-linecap="round" fill="none"><path d="M119 275Q114 243 87 235T71 190M96 238L95 205M131 272Q181 256 168 217M165 247Q191 244 195 226"/></g>'+
    '<g fill="#ffcb72"><circle cx="71" cy="190" r="7"/><circle cx="95" cy="205" r="7"/><circle cx="168" cy="217" r="7"/><circle cx="195" cy="226" r="7"/></g>'+
    '<path fill="#137798" d="M0 308V197Q51 211 62 264Q155 242 186 277Q220 257 286 300Z"/><path d="M33 273Q-1 203 42 245L63 275Q52 221 79 235L87 277" fill="#6ee2be"/>'+
    '<path d="M110 253l11 15 19 1-13 13 3 17-18-9-17 9 3-17-14-12 20-2z" fill="#ffb456" stroke="#ffe6a0" stroke-width="4"/>';
  return '<svg class="reef-scenery" viewBox="0 0 800 310" preserveAspectRatio="none" aria-hidden="true"><path d="M90 0L-50 310H90L149 0M370 0L217 310H303L412 0M446 0L332 310H352L465 0M725 0L607 310H792L794 0" fill="#fff" opacity=".14"/>'+
    '<path d="M0 16Q110 35 205 12T400 16T600 13T800 16V0H0" fill="#fff" opacity=".26"/><path d="M0 245Q130 205 249 254T532 225T800 242V310H0Z" fill="#366cbb" opacity=".38"/>'+
    '<g fill="#fff" opacity=".36">'+Array.from({length:10},(_,i)=>'<path transform="translate('+(24+i*81)+' '+(46+i*39%60)+') scale('+(i%2?.6:1)+')" d="M0 0Q10-11 24 0Q10 11 0 0L-9 7V-7Z"/>').join('')+'</g>'+
    reefSide+'<g transform="translate(800 0) scale(-1 1)">'+reefSide+'</g><path d="M0 279Q133 258 250 281T522 279T800 273V310H0" fill="#ffde9f"/><path d="M0 288Q154 271 302 295T551 289T800 285V310H0" fill="#fff3c9"/></svg>'+
    Array.from({length:13},(_,i)=>'<i style="left:'+(3+i*31%94)+'%;bottom:'+(8+i*39%74)+'%;width:'+(7+i*13%17)+'px;animation-delay:-'+(i*.35)+'s"></i>').join('');
}
// Round 18. All sea trips, sounds and melodies stay in memory on this screen.
let reef=null,reefCursor=0;
const reefTimers=makeTimers();
const reefPatterns=[[0,1,2,1,0],[2,1,0,1,2],[0,2,1,2,0,1]];
const reefLive=s=>!!s&&s===reef&&currentScreen==='reefScreen'&&!s.paused&&!document.hidden;
function reefShuffle(items){
  const result=items.slice();
  for(let i=result.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[result[i],result[k]]=[result[k],result[i]];}
  return result;
}
function reefTrip(letter=false){
  if(document.hidden||!(currentScreen==='menuScreen'||(reefLive(reef)&&reef.phase==='band')))return;
  show('reefScreen');
  const trip=reefCursor++,start=(trip*3)%WORDS.length;
  const s=reef={trip,words:[0,1,2].map(i=>WORDS[(start+i)%WORDS.length]),index:0,letter,turn:0,paused:false,notes:[],pattern:reefPatterns[trip%3],guided:false,beat:-1,tone:null};
  $('#reefPanel').dataset.tide=String(trip%3);
  reefQuestion(s);window.scrollTo?.(0,0);
}
function reefQuestion(s){
  const target=s.words[s.index],choices=[target];
  for(const w of reefShuffle(WORDS)){
    if(choices.every(c=>c.word[0]!==w.word[0]))choices.push(w);
    if(choices.length===(s.index===0?2:3))break;
  }
  s.phase='listen';s.options=reefShuffle(choices);s.hint=false;s.miss=false;
  drawReef(s);reefListen(s);
}
function reefListen(s){
  if(!reefLive(s)||s.phase!=='listen')return;
  const word=s.words[s.index].word;
  if(s.letter)spell(word[0]);else speak(word);
}
function reefChoose(s,turn,i){
  if(!reefLive(s)||s.phase!=='listen'||s.turn!==turn||!Number.isInteger(i)||!s.options[i])return;
  if(s.options[i]!==s.words[s.index]){
    s.miss=true;s.hint=true;drawReef(s);reefListen(s);return;
  }
  s.phase='found';drawReef(s);speak(s.words[s.index].word);
}
function reefNext(){
  const s=reef;if(!reefLive(s)||s.phase!=='found')return;
  stopSpeech();s.index++;
  if(s.index===3){s.phase='band';drawReef(s);}
  else reefQuestion(s);
}
function stopReefTone(s){
  const tone=s?.tone;if(!tone)return;
  s.tone=null;tone.osc.onended=null;
  try{tone.osc.stop();}catch{}
  try{tone.osc.disconnect();tone.gain.disconnect();}catch{}
}
// Use the existing audio context only for short, user-triggered musical notes.
// No microphones, new voice files, network calls or page-lifetime audio loops.
function reefChime(s,i){
  stopReefTone(s);
  try{
    const ctx=audioController.unlock();
    if(!ctx?.createOscillator||!ctx.createGain||ctx.state!=='running')return false;
    const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime;
    s.tone={osc,gain};osc.type='sine';osc.frequency.value=[261.63,329.63,392.00][i];
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.125,t+.018);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.40);
    osc.connect(gain);gain.connect(ctx.destination);
    osc.onended=()=>{if(s.tone?.osc===osc)stopReefTone(s)};
    osc.start(t);osc.stop(t+.42);return true;
  }catch{stopReefTone(s);return false;}
}
function reefTapNote(s,turn,i){
  if(!reefLive(s)||s.phase!=='band'||turn!==s.turn||!Number.isInteger(i)||i<0||i>2)return;
  const limit=s.guided?s.pattern.length:8;
  if(s.notes.length===limit){$('#reefPrompt').textContent='เพลงพร้อมแล้ว กดฟังหรือลองย้อนดู';return;}
  if(s.guided&&i!==s.pattern[s.notes.length]){$('#reefPrompt').textContent='ลองแตะเพื่อนที่มีดาวนะ';return;}
  s.notes.push(i);s.beat=-1;
  paintSong(s,i);s.silent=!reefChime(s,i);
  if(s.silent)$('#reefPrompt').textContent='เล่นด้วยแสงสีแทนเสียง ♪';
}
function reefStop(s){
  reefTimers.clear();stopReefTone(s);s.beat=-1;s.phase='band';
}
function reefPlay(){
  const s=reef;if(!reefLive(s))return;
  if(s.phase==='playing'){reefStop(s);drawReef(s);return;}
  if(s.phase!=='band'||!s.notes.length)return;
  s.phase='playing';drawReef(s);
  const tick=()=>{
    if(!reefLive(s)||s.phase!=='playing')return;
    if(++s.beat===s.notes.length){reefStop(s);drawReef(s);return;}
    const note=s.notes[s.beat];paintSong(s,note);
    if(!reefChime(s,note))$('#reefPrompt').textContent='เต้นตามแสงสีไปด้วยกัน ♪';
    reefTimers.after(tick,520);
  };tick();
}
function paintSong(s,active=-1){
  const playing=s.phase==='playing',limit=s.guided?s.pattern.length:8,full=s.notes.length>=limit;
  $('#reefPlay').disabled=!s.notes.length;$('#reefPlay').textContent=playing?'■ หยุด':'▶ ฟังเพลง';
  $('#reefUndo').disabled=playing||!s.notes.length;
  $('#reefGuide').disabled=playing;
  $('#reefGuide').textContent=s.guided?'แต่งเอง':'ตามดาว';
  $('#reefAgain').disabled=playing;
  $('#reefSong').innerHTML=Array.from({length:limit},(_,j)=>{
    const n=s.notes[j],color=n==null?'#e0ecf3':seaColors[n];
    return '<b style="background:'+color+'" class="'+(s.beat===j?'current':'')+'">'+(n==null?'·':['♪','♫','♬'][n])+'</b>';
  }).join('');
  $('#reefSong').setAttribute('aria-label','โน้ต '+s.notes.length+' จาก '+limit);
  $('#reefPrompt').textContent=playing?'ฟังเพลงของเราไปด้วยกัน ♪':full?'แต่งเพลงสำเร็จ! กดฟังเพลงได้เลย':s.guided?'เล่นตามดาวทีละดวง':'แตะเพื่อนเพื่อแต่งเพลงเอง';
  $$('#reefBoard button').forEach((b,i)=>{
    b.disabled=playing;
    const guide=s.guided&&!playing&&s.pattern[s.notes.length]===i;
    b.classList.toggle('guide',guide);b.classList.toggle('note-on',i===active);
    b.setAttribute('aria-label',seaNames[i]+(guide?' มีดาว':''));
  });
  $('#reefCast').innerHTML=[0,1,2].map(i=>'<div class="reef-actor in-band '+(i===active?'dance':'')+'">'+seaFriend(i)+'</div>').join('');
}
function drawReef(s){
  const turn=++s.turn,rest=s.paused,listen=s.phase==='listen',found=s.phase==='found',music=!listen&&!found;
  const count=s.index+(found?1:0),board=$('#reefBoard');
  $('#reefPanel').dataset.phase=rest?'rest':s.phase;
  $('#reefScore').textContent=music?'♫ 3/3':'♪ '+count+'/3';
  $('#reefSong').hidden=rest||!music;
  const keys=rest?['Resume']:listen?['Hear','Hint','Mode']:found?['Hear','Spell','Next']:['Play','Undo','Guide','Again'];
  for(const id of ['Hear','Hint','Mode','Spell','Next','Play','Undo','Guide','Again','Resume'])$('#reef'+id).hidden=!keys.includes(id);
  $('#reefCast').innerHTML=[0,1,2].map(i=>'<div class="reef-actor '+(i<count?'in-band':i===s.index?'waiting':'later')+'">'+seaFriend(i)+'</div>').join('');
  $('#reefMode').textContent=s.letter?'ฟังคำ':'ฟังอักษร';
  $('#reefNext').textContent=s.index===2?'เปิดวงดนตรี':'ถัดไป ›';
  $('#reefHear').textContent='ฟังซ้ำ';
  if(rest){board.innerHTML='';$('#reefPrompt').textContent='พักไว้แล้ว พร้อมเมื่อไรก็เล่นต่อได้';return;}
  if(music){
    board.innerHTML=seaNames.map((name,i)=>'<button class="reef-pad" style="--note:'+seaColors[i]+'" aria-label="'+name+'">'+seaFriend(i)+'<b>'+['โด','มี','ซอล'][i]+'</b></button>').join('');
    $$('#reefBoard button').forEach((b,i)=>wingTap(b,()=>reefTapNote(s,turn,i)));
    paintSong(s);return;
  }
  const target=s.words[s.index];
  if(found){
    $('#reefPrompt').textContent=seaNames[s.index]+' มาร่วมวงแล้ว!';
    board.innerHTML='<div class="reef-win">'+wingPicture(target)+'<strong>'+target.word.toUpperCase()+'</strong></div>';return;
  }
  $('#reefPrompt').textContent=s.hint?(s.miss?'ลองดูฟองที่มีดาวนะ':'แตะฟองที่มีดาว'):(s.letter?'ฟังอักษรแรก แล้วแตะฟอง':'ฟังคำ แล้วแตะฟองภาพ');
  board.innerHTML=s.options.map((w,i)=>{
    const hint=s.hint&&w===target;
    return '<button class="reef-bubble'+(hint?' guide':'')+'" aria-label="ฟองที่ '+(i+1)+(s.letter?' '+w.word[0].toUpperCase():'')+(hint?' มีดาว':'')+'">'+wingPicture(w)+(s.letter?'<b>'+w.word[0].toUpperCase()+'</b>':'')+'</button>';
  }).join('');
  $$('#reefBoard button').forEach((b,i)=>wingTap(b,()=>reefChoose(s,turn,i)));
}
function pauseReef(){
  const s=reef;if(!s||s.paused)return;
  if(s.phase==='playing'||s.phase==='band')reefStop(s);
  s.paused=true;drawReef(s);
}
function closeReef(){
  if(!reef)return;
  reefTimers.clear();stopReefTone(reef);reef=null;
  for(const id of ['reefBoard','reefSong','reefCast'])$('#'+id).innerHTML='';
}
function initReef(){
  $('#reefBadge').innerHTML=seaFriend(2);$('#reefScenery').innerHTML=seaBackdrop();
  const bind=(id,fn)=>wingTap($('#reef'+id),()=>{if(reefLive(reef))fn(reef);});
  wingTap($('#reefStart'),()=>{if(currentScreen==='menuScreen')reefTrip();});
  wingTap($('#reefHome'),()=>{if(currentScreen==='reefScreen'&&!document.hidden){show('menuScreen');$('#reefStart').focus?.({preventScroll:true});}});
  bind('Hear',s=>{if(s.phase==='found')speak(s.words[s.index].word);else reefListen(s);});
  bind('Mode',s=>{if(s.phase==='listen'){s.letter=!s.letter;s.hint=false;s.miss=false;drawReef(s);reefListen(s);}});
  bind('Hint',s=>{if(s.phase==='listen'){s.hint=true;drawReef(s);reefListen(s);}});
  bind('Spell',s=>{if(s.phase==='found')spell(s.words[s.index].word);});
  bind('Next',reefNext);bind('Play',reefPlay);
  bind('Undo',s=>{if(s.phase==='band'&&s.notes.length){stopReefTone(s);s.notes.pop();paintSong(s);}});
  bind('Guide',s=>{
    if(s.phase!=='band')return;
    stopReefTone(s);
    if(s.guided){s.notes=s.freeNotes||[];s.guided=false;}
    else{s.freeNotes=s.notes;s.notes=[];s.guided=true;}
    paintSong(s);
  });
  bind('Again',s=>{if(s.phase==='band')reefTrip(s.letter);});
  wingTap($('#reefResume'),()=>{
    const s=reef;if(!s?.paused||document.hidden||currentScreen!=='reefScreen')return;
    s.paused=false;drawReef(s);reefListen(s);
  });
}

// Rainbow kite. Design and bow progress are intentionally outside the save data.
const KITE_PAINTS=[
  {name:'แสงเช้า',ink:['#ff6876','#ffc83d','#54dfcf','#8469ef']},
  {name:'ทะเล',ink:['#23c9c3','#b2ed68','#337fee','#7de5ff']},
  {name:'ดอกไม้',ink:['#a467e9','#ff97b7','#fa5885','#ffce64']},
  {name:'แสงดาว',ink:['#5966dc','#79d9ff','#ffb938','#ae84ff']}
];
let kiteChoice=null,kiteDraft=null;
function kiteArt(choice){
  const c=KITE_PAINTS[choice.paint].ink;
  const bows=[0,1,2].map((i)=>'<g transform="translate('+[121,156,192][i]+' '+[211,234,245][i]+') rotate('+[20,-15,24][i]+')"><path d="M0 0L-14-9Q-18 0-14 9L0 0L14 9Q18 0 14-9Z" fill="'+c[i]+'"/><circle r="3.8" fill="#fff7ba"/></g>').join('');
  return '<svg viewBox="0 0 220 260" aria-hidden="true"><g stroke="#493975" stroke-width="3" stroke-linejoin="round">'+
    '<path d="M110 174Q108 229 156 234T212 252" fill="none"/>'+bows+
    '<path fill="'+c[0]+'" d="M110 8L9 86 110 86Z"/><path fill="'+c[1]+'" d="M110 8L211 86 110 86Z"/>'+
    '<path fill="'+c[2]+'" d="M110 191L9 86H110Z"/><path fill="'+c[3]+'" d="M110 191L211 86H110Z"/>'+
    '<path d="M110 17L21 86 110 180 199 86Z" fill="none" stroke="white" stroke-width="3" stroke-dasharray="5 5"/>'+
    '<g fill="white" stroke="none"><path d="M48 64l4 8 9 4-9 4-4 9-4-9-9-4 9-4ZM168 88l4 9 9 4-9 4-4 8-4-8-9-4 9-4Z"/><circle cx="136" cy="44" r="5"/><circle cx="85" cy="132" r="5"/></g>'+
    '<circle cx="110" cy="86" r="44" fill="#fffbee"/><circle cx="110" cy="86" r="37" stroke="#f9cc6e" fill="none" stroke-dasharray="3 5"/></g>'+
    '<g transform="translate(74 50) scale(.75)">'+wingPicture(WORDS[choice.pic]).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g></svg>';
}
function kiteMenu(){
  $('#kiteBadge').innerHTML=kiteArt(kiteChoice||{pic:0,paint:0});
  $('#kiteInvite').textContent=kiteChoice?'เปลี่ยนลาย หรือเก็บว่าว':'แต่งว่าว แล้วพาไปกระโดด';
}
function kiteReady(s){
  return !!s&&kiteDraft===s&&currentScreen==='kiteScreen'&&!document.hidden;
}
function renderKite(s){
  $('#kiteModel').innerHTML=kiteArt(s);
  $('#kiteWord').textContent=WORDS[s.pic].word.toUpperCase();
  for(const [id,value] of [['Pics',s.pic],['Paints',s.paint]]){
    $$('#kite'+id+' button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===value)));
  }
}
function openKite(){
  if(currentScreen!=='menuScreen'||document.hidden)return;
  show('kiteScreen');
  const s=kiteDraft={...(kiteChoice||{pic:0,paint:0})};
  $('#kitePilot').classList.toggle('girl',state.character==='girl');
  $('#kitePutAway').hidden=!kiteChoice;
  $('#kiteFly').textContent=state.stage===5?'ไปหน้าจบด่าน ›':'พาว่าวไปเล่น ›';
  $('#kitePrompt').textContent=state.stage===5?'เล่นรอบใหม่เพื่อพาว่าวไปด้วย':'กระโดด 3 ครั้ง ให้โบสว่างครบ 3 อัน';
  $('#kitePics').innerHTML=WORDS.map((w,i)=>'<button aria-label="รูปที่ '+(i+1)+' '+w.pic+'">'+wingPicture(w)+'</button>').join('');
  $('#kitePaints').innerHTML=KITE_PAINTS.map(c=>'<button aria-label="'+c.name+'"><i style="background:conic-gradient('+[c.ink[1],c.ink[3],c.ink[2],c.ink[0]].map((v,i)=>v+' '+i*25+'% '+(i+1)*25+'%').join(',')+')"></i></button>').join('');
  $$('#kitePics button').forEach((b,i)=>wingTap(b,()=>{
    if(!kiteReady(s))return;
    s.pic=i;renderKite(s);speak(WORDS[i].word);
  }));
  $$('#kitePaints button').forEach((b,i)=>wingTap(b,()=>{
    if(!kiteReady(s))return;
    s.paint=i;renderKite(s);
  }));
  renderKite(s);
}
function initKite(){
  kiteMenu();wingTap($('#kiteStart'),openKite);
  const bind=(id,fn)=>wingTap($('#kite'+id),()=>{if(kiteReady(kiteDraft))fn(kiteDraft);});
  bind('Back',()=>show('menuScreen'));
  bind('PutAway',()=>{kiteChoice=null;kiteMenu();show('menuScreen');});
  bind('Listen',s=>speak(WORDS[s.pic].word));
  bind('Spell',s=>spell(WORDS[s.pic].word));
  bind('Fly',s=>{kiteChoice={pic:s.pic,paint:s.paint};kiteMenu();continueAdventure();});
}

// Only successful impulses light a bow. No timers, bodies, permanent flags or rewards.
function kiteJump(owner){
  const k=owner.kite;
  if(!k||owner.playground?.paused)return;
  k.bows=Math.min(3,k.bows+1);
  k.burst=k.reduced?0:1;
}
function addKite(owner){
  if(!kiteChoice)return;
  const {pic,paint}=kiteChoice;
  const ink=KITE_PAINTS[paint].ink.map(hex=>Number('0x'+hex.slice(1)));
  const cord=owner.add.graphics(),sail=owner.add.graphics();
  const points=[[0,-47],[-49,-4],[0,50],[49,-4]];
  for(const [a,b,i] of [[0,1,0],[0,3,1],[1,2,2],[2,3,3]]){
    sail.fillStyle(ink[i]).fillTriangle(0,-4,...points[a],...points[b]);
  }
  for(const [width,color] of [[6,0xffffff],[2.5,0x483665]]){
    sail.lineStyle(width,color).beginPath().moveTo(...points[0]);
    for(let i=1;i<=4;i++)sail.lineTo(...points[i%4]);
    sail.strokePath();
  }
  sail.fillStyle(0xfff9ec).fillCircle(0,-4,24).lineStyle(2,0x493b74).strokeCircle(0,-4,24);
  const sticker=owner.add.text(0,0,WORDS[pic].pic,{fontSize:'33px',fontFamily:'Arial, sans-serif'}).setOrigin(.5);
  // Draw behind the hero, coins, friends and interactive targets.
  for(const piece of [cord,sail,sticker])owner.children.moveTo(piece,owner.children.getIndex(owner.hero));
  owner.kite={cord,sail,sticker,ink,bows:0,burst:0,t:0,reduced:owner.friend.reducedMotion,visible:true};
  updateKite(owner,true);
}
function updateKite(owner,allowed){
  const k=owner.kite;if(!k||!allowed)return;
  const visible=!owner.friend.active;
  const {cord:g,sail,sticker,ink}=k;
  if(visible!==k.visible){
    k.visible=visible;
    for(const o of [g,sail,sticker])o.setVisible(visible);
  }
  if(!visible){k.burst=0;return;}
  const h=owner.hero,cam=owner.cameras.main;
  const dt=Math.min(50,owner.game.loop.delta||16.67);
  k.t+=dt;k.burst=Math.max(0,k.burst-dt/800);
  const sway=k.reduced?0:Math.sin(k.t/480),dir=h.flipX?1:-1;
  const left=cam.scrollX||0;
  const aim=Math.min(left+cam.width-66,Math.max(left+66,h.x+dir*111+sway*11));
  const x=k.x===undefined||k.reduced?aim:k.x+(aim-k.x)*Math.min(1,dt/125);
  k.x=x;
  const y=Math.max(94,h.y-208+6*sway);
  sail.x=sticker.x=x;sail.y=y;sticker.y=y-5;
  sail.rotation=sway*.105;
  g.clear();
  const dx=h.x+dir*26-x,dy=h.y+8-y;
  const trail=u=>[x+dx*u+Math.sin(u*Math.PI)*(dir*16+sway*7),y+51+(dy-51)*u];
  // A curved cord stops at the character's shoulder, away from the face.
  const strand=(offset,width,color,alpha)=>{
    g.lineStyle(width,color,alpha).beginPath().moveTo(x+offset,y+42);
    for(let i=1;i<=10;i++){
      const [px,py]=trail(i/10);g.lineTo(px+offset*(1-i/11),py);
    }
    g.strokePath();
  };
  if(k.bows===3)ink.forEach((v,i)=>strand((i-1.5)*6,6,v,.84));
  else{strand(0,4,0xffffff,.86);strand(0,1.7,0x68488e,.9);}
  for(let i=0;i<3;i++){
    const [a,b]=trail(.12+.22*i),lit=i<k.bows;
    for(const side of [-1,1]){
      g.fillStyle(lit?ink[i]:0xffffff).fillTriangle(a,b,a+side*14,b-9,a+side*14,b+9);
      g.lineStyle(2,0x49346f).strokeTriangle(a,b,a+side*14,b-9,a+side*14,b+9);
    }
    g.fillStyle(lit?0xffdc34:0xb8caec).fillCircle(a,b,4);
  }
  if(k.burst>0){
    const count=k.bows===3?12:5,r=49+(1-k.burst)*55;
    for(let i=0;i<count;i++){
      const angle=i*2*Math.PI/count,a=x+Math.cos(angle)*r,b=y+Math.sin(angle)*r;
      g.fillStyle(ink[i%4],k.burst).fillCircle(a,b,k.bows===3?7:4);
      g.fillStyle(0xffffff,k.burst).fillCircle(a-1,b-1,2);
    }
  }
}

function wingButterfly(filled,total){
  const upper=filled>0, lower=filled===total, spots=filled>=2;
  const side=flip=>'<g transform="translate(100 0) scale('+flip+' 1)">'+
    '<path d="M-5 78C-21 12-86 1-89 38C-94 75-64 94-28 91Z" fill="'+(upper?'#ff89a9':'#fff9e9')+'"/>'+
    '<path d="M-5 84C-25 69-81 84-68 115C-55 153-12 124-5 84Z" fill="'+(lower?'#a896f8':'#ebf3ff')+'"/>'+
    '<path d="M-20 74C-53 71-76 50-68 38Q-48 26-20 74Z" stroke="none" fill="'+(upper?'#ffda73':'#b9d6ed')+'"/>'+
    '<path d="M-19 93Q-53 87-51 110Q-40 125-19 93Z" stroke="none" fill="'+(spots?'#68ebd5':'#bad4ea')+'"/>'+
    '<g fill="white" stroke="none"><circle cx="-68" cy="68" r="6"/><circle cx="-56" cy="76" r="4"/><circle cx="-31" cy="119" r="4"/></g></g>';
  return '<svg viewBox="0 0 200 150" aria-hidden="true"><g stroke="#443761" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+
    side(1)+side(-1)+'<path d="M95 55Q99 36 81 26M105 55Q101 36 119 26" fill="none"/>'+
    '<g fill="#ffbf52"><circle cx="80" cy="25" r="5"/><circle cx="120" cy="25" r="5"/><ellipse cx="100" cy="96" rx="13" ry="30"/></g>'+
    '<path d="M88 99Q100 106 112 99M91 112Q100 117 109 112" fill="none" stroke="#b46550" stroke-width="3"/>'+
    '<circle cx="100" cy="67" r="24" fill="#fff2ca"/><g fill="#443761" stroke="none"><ellipse cx="91" cy="64" rx="3" ry="4.5"/><ellipse cx="109" cy="64" rx="3" ry="4.5"/></g>'+
    '<g fill="#ff9b9c" stroke="none"><ellipse cx="85" cy="72" rx="5" ry="3"/><ellipse cx="115" cy="72" rx="5" ry="3"/></g><path d="M95 72q5 8 10 0" fill="none" stroke-width="2.8"/></g></svg>';
}
function wingPicture(w){
  const faces='<g fill="#353258" stroke="none"><ellipse cx="33" cy="51" rx="3.4" ry="4.6"/><ellipse cx="63" cy="51" rx="3.4" ry="4.6"/></g><path d="M43 59Q48 65 53 59" fill="none" stroke-width="2.8"/>';
  const art={
    cat:'<path d="M15 47L13 15Q17 9 34 24Q48 20 62 24Q79 9 83 15L81 47C89 93 7 93 15 47Z" fill="#ffb657"/><path d="M22 33L21 24L30 31M74 33L75 24L66 31" stroke="#ff8284" fill="#ff8284"/><path d="M42 24l1 8m9-9v8M5 56l17 2m-15 9l15-4m69-7l-17 2m15 9l-15-4" fill="none"/>'+faces,
    dog:'<path d="M25 28Q50 7 71 28L78 58Q73 83 48 82Q21 82 18 58Z" fill="#ffda94"/><path d="M31 23Q13 14 5 45T22 63ZM65 23Q83 14 91 45T74 63Z" fill="#ba734b"/>'+faces+'<ellipse cx="48" cy="56" rx="5" ry="3" fill="#403351"/>',
    fish:'<path d="M64 45Q93 12 88 41Q84 49 88 60Q93 83 64 57" fill="#ffbe56"/><path d="M33 33Q35 11 57 20L62 36M36 68Q43 86 63 72L61 60" fill="#52cfae"/><path d="M8 50Q27 9 69 42Q81 51 69 59Q27 89 8 50Z" fill="#55c5fb"/><path d="M51 32Q70 49 51 68" fill="none" stroke="#fff5bd" stroke-width="7"/><circle cx="28" cy="46" r="3.4" fill="#403351"/><path d="M20 55q5 6 10 0" fill="none"/>',
    apple:'<path d="M47 37L42 14M48 27Q49 6 73 9Q71 27 48 27" fill="#70c676"/><path d="M48 32C6 7 1 72 32 83Q41 86 48 81C86 101 105 8 48 32Z" fill="#ff6969"/><path d="M24 44q1-6 8-7" stroke="white" fill="none" stroke-width="5"/>'+faces,
    bee:'<path d="M47 39C-10 27 31-13 47 39C65-13 105 27 47 39Z" fill="#c2edff"/><path d="M73 48L91 52L75 60" fill="#403351"/><ellipse cx="47" cy="54" rx="34" ry="24" fill="#ffd55c"/><path d="M51 32q14 21 0 44M66 37q10 16 0 34" fill="none" stroke-width="7"/><circle cx="29" cy="48" r="3" fill="#403351"/><path d="M24 58q6 7 12 0" fill="none"/>',
    car:'<path d="M11 46L23 42L34 24Q39 19 62 24L74 43Q88 45 89 58V68H7V54Z" fill="#ff7366"/><path d="M32 42L40 29H57L66 42Z" fill="#bdeafa"/><path d="M48 30V42" fill="none"/><g fill="#474375"><circle cx="25" cy="68" r="11"/><circle cx="70" cy="68" r="11"/></g><g fill="#d4f1ff" stroke="none"><circle cx="25" cy="68" r="5"/><circle cx="70" cy="68" r="5"/></g><circle cx="80" cy="54" r="4" stroke="none" fill="#fff7a0"/>',
    egg:'<path d="M19 55C19 31 35 10 48 10S77 31 77 55C77 91 19 91 19 55Z" fill="#fff3d3"/><path d="M29 38q3-9 10-11" fill="none" stroke="white" stroke-width="6"/>'+faces,
    hat:'<ellipse cx="48" cy="67" rx="41" ry="11" fill="#6657bf"/><path d="M24 64L19 24Q46 14 77 24L72 64Q48 72 24 64Z" fill="#9383e5"/><path d="M23 48Q48 54 73 48L72 63Q48 70 24 63Z" fill="#ffac76"/><path d="M37 28l1 11" stroke="#c6bdff" stroke-width="6"/>',
    lion:'<path d="M25 18Q34 2 48 13Q62 2 71 18Q89 17 86 38Q100 50 86 64Q88 81 67 80Q58 94 48 83Q37 94 28 80Q8 81 10 64Q-4 50 10 38Q7 17 25 18Z" fill="#ed8951"/><path d="M24 39C12 23 31 19 36 29Q48 24 60 29C65 19 84 23 72 39C89 87 7 87 24 39Z" fill="#ffda72"/>'+faces+'<path d="M44 55h8l-4 4Z" fill="#403351"/>',
    milk:'<path d="M25 25L34 12H62L71 25V84H25Z" fill="#fffef5"/><path d="M34 12V7H62V12M25 25H71M57 25V84" fill="#98dcf9"/><path d="M26 37Q40 31 57 37L70 34V68L57 72Q41 65 26 72Z" stroke="none" fill="#6cccf6"/><path d="M41 41Q26 58 41 61Q56 58 41 41Z" fill="#fff" stroke="none"/>'
  };
  return '<svg viewBox="0 0 96 96" aria-hidden="true"><g stroke="#41375a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+art[w.word]+'</g></svg>';
}

// Round 21. The same three coins that light the HUD hatch a companion.
// No new reward IDs, physics, input handlers in the world, or save writes.
const DINOS=[
  {name:'มะนาว',skin:'#65dfac',dark:'#24b798',crest:'#ffc854'},
  {name:'บลู',skin:'#77ceff',dark:'#589ae8',crest:'#ff9d86'},
  {name:'องุ่น',skin:'#c8a1ff',dark:'#9163d3',crest:'#7ce9da'},
  {name:'พีช',skin:'#ffa099',dark:'#ea6988',crest:'#ffdc59'}
];
const dinoCount=stage=>Math.min(3,stageCoinCount(stage));
const dinoHatched=stage=>dinoCount(stage)===3;
function dinoEgg(stage,count){
  const c=DINOS[stage-1];
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 57C16 29 34 5 50 5S84 29 84 57C84 105 16 105 16 57" fill="#fffbe9" stroke="#34395e" stroke-width="5"/>'+
    '<g fill="'+c.skin+'"><circle cx="33" cy="53" r="11"/><circle cx="59" cy="76" r="9"/><circle cx="61" cy="25" r="7"/></g>'+
    (count?'<path d="M18 48L35 37L52 52'+(count===2?'L66 41L83 53M52 52L45 60L56 70':'')+'" fill="none" stroke="#34395e" stroke-width="6" stroke-linejoin="round"/>':'')+'</svg>';
}
function dinoArt(stage,happy=false){
  const {skin,dark,crest}=DINOS[stage-1];
  // A different silhouette for each island: sprout, fins, crystal and crown.
  const top=['M94 44Q65 11 85 10Q99 9 101 32Q114 -1 130 12Q132 29 104 44',
    'M84 45Q52 25 78 14L95 34Q89 1 107 9Q120 12 105 43',
    'M77 39L72 18L92 26L101 4L115 26L129 20L123 41',
    'M78 41L68 11L89 23L99 5L110 22L131 12L120 40'][stage-1];
  return `<svg viewBox="0 0 200 190" aria-hidden="true">
    <g stroke="#303758" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
      <path fill="${crest}" d="M51 145L21 111Q44 109 59 123L43 93L78 105L61 67L85 80"/>
      <path fill="${dark}" d="M94 124C60 149 28 131 15 117Q4 105 7 126C11 160 52 175 88 166"/>
      <ellipse fill="${skin}" cx="93" cy="128" rx="48" ry="45"/>
      <ellipse fill="#fff5c5" stroke="none" cx="104" cy="139" rx="30" ry="29"/>
      <path fill="${dark}" d="M126 127Q159 107 154 132Q152 149 128 145"/>
      <g fill="${skin}"><ellipse cx="71" cy="161" rx="20" ry="15"/><ellipse cx="127" cy="161" rx="20" ry="15"/></g>
      <path fill="none" stroke="#fff6d7" d="M67 164l-2 6m11-5v6m42-5v5m10-6 1 6"/>
      <path fill="${crest}" d="${top}"/>
      <path fill="${skin}" d="M49 53Q30 33 25 49Q19 68 42 79Q30 103 56 103C74 127 160 120 172 91Q183 65 155 58C141 15 70 16 49 53Z"/>
      <path fill="${dark}" stroke="none" d="M50 66Q29 51 34 63L46 75M72 34Q81 29 89 30L82 44Q77 47 72 34"/>
      <path fill="#fffae5" stroke="none" d="M96 109C90 86 112 76 162 75Q178 76 167 94Q150 115 96 109"/>
      <g fill="#ff8b91" stroke="none"><ellipse cx="67" cy="88" rx="11" ry="6"/><ellipse cx="153" cy="84" rx="9" ry="5"/></g>
      ${happy?'<path d="M71 73Q79 59 87 73M129 68Q136 56 143 68" fill="none" stroke-width="6"/>':
        '<g fill="#303758" stroke="none"><ellipse cx="80" cy="72" rx="7" ry="10"/><ellipse cx="136" cy="67" rx="6.5" ry="9"/><g fill="white"><circle cx="82" cy="68" r="3"/><circle cx="138" cy="64" r="3"/></g></g>'}
      <path fill="#ff8580" d="M100 89Q113 95 126 87Q116 111 100 89Z"/>
      <path fill="${skin}" d="M57 125Q61 146 83 143Q96 136 77 124"/>
      <path stroke="#fff" opacity=".75" fill="none" stroke-width="6" d="M110 36q10 0 17 6"/>
    </g></svg>`;
}
function dinoMenu(){
  const n=DINOS.filter((_,i)=>dinoHatched(i+1)).length;
  const stage=DINOS.findIndex((_,i)=>dinoHatched(i+1))+1||1;
  $('#dinoBadge').innerHTML=dinoArt(stage);
  $('#dinoNest').innerHTML=DINOS.map((_,i)=>dinoHatched(i+1)?dinoArt(i+1,true):dinoEgg(i+1,dinoCount(i+1))).join('');
  $('#dinoStatus').textContent='ฟักแล้ว '+n+'/4 · '+(n===4?'มาเป่าฟองกัน!':'เก็บ 3 เหรียญในแต่ละด่าน');
}
// Small graphics drawn once, behind the hero. Never place a second body in the scene.
function hatchDino(owner,stage){
  if(owner.hatchling||!dinoHatched(stage))return;
  const {skin,dark,crest}=DINOS[stage-1],hex=c=>parseInt(c.slice(1),16);
  const g=owner.add.graphics(),b=owner.add.graphics(),ink=0x35365e;
  const dot=(x,y,r,c)=>g.fillStyle(c).fillCircle(x,y,r);
  const round=(x,y,r,c)=>{dot(x,y,r+2.4,ink);dot(x,y,r,c);};
  g.lineStyle(3,ink).strokeTriangle(-11,10,-35,1,-19,21).fillStyle(hex(dark)).fillTriangle(-11,10,-35,1,-19,21);
  round(-4,10,17,hex(skin));dot(0,14,10,0xffefae);
  for(const x of [-11,6])round(x,24,6,hex(dark));
  for(const x of [-14,0,13])round(x,x===0?-30:-25,6,hex(crest));
  round(1,-8,22,hex(skin));round(18,-5,12,hex(skin));dot(10,-6,15,hex(skin));
  for(const x of [-6,14]){dot(x,-11,4,ink);dot(x+1,-12,1.5,0xffffff);}
  dot(-12,-3,4,0xff8b98);
  g.lineStyle(2.5,ink).beginPath().moveTo(2,-3).lineTo(6,0).lineTo(10,-3).strokePath();
  for(const [x,y,r]of [[24,4,6],[36,-10,9],[19,-22,5],[-18,-13,5],[-29,1,8]]){
    b.fillStyle(0xbcfaff,.68).fillCircle(x,y,r).lineStyle(1.8,0xffffff).strokeCircle(x,y,r).fillStyle(0xffffff).fillCircle(x-2,y-2,1.8);
  }
  for(const part of [g,b])owner.children.moveTo(part,owner.children.getIndex(owner.hero));
  owner.hatchling={g,b,t:0,burst:0,reduced:owner.friend.reducedMotion};
  g.setVisible(false);b.setVisible(false);
}
function updateHatchling(owner,allowed){
  const a=owner.hatchling;if(!a||!allowed)return;
  const {g,b,reduced}=a,h=owner.hero;
  const visible=!owner.friend.active;
  g.setVisible(visible);
  if(!visible){a.burst=0;b.setVisible(false);return;}
  const dt=Math.min(50,owner.game.loop.delta||16.67);
  a.t+=dt;
  const dir=h.flipX?-1:1;
  const x=h.x-dir*(owner.friend.progress===2?146:owner.skyBuddy?110:77);
  const bob=reduced?0:Math.sin(a.t/250)*5;
  let y=Math.max(46,h.y-(owner.friend.progress===2?34:owner.skyBuddy?62:44)+bob);
  const left=owner.cameras.main.scrollX||0;
  const close=Math.max(left+39,Math.min(left+921,x));
  g.x=Math.abs(close-h.x)<48?h.x+dir*69:close;
  // Lift away from uncollected flowers near the cloud. The approach ramp
  // leaves the existing pickup rings and all collision coordinates alone.
  for(const f of owner.playground.flowers){
    if(f.collected)continue;
    const across=Math.min(1,Math.max(0,(120-Math.abs(g.x-f.orb.x))/58));
    if(!across)continue;
    const lift=Math.min(1,Math.max(0,(f.orb.y+114-y)/75));
    y-=Math.max(0,y-f.orb.y+69)*across*lift;
  }
  g.y=y;g.scaleX=dir;
  a.burst=Math.max(0,a.burst-dt/730);
  b.setVisible(a.burst>0);b.x=g.x;b.y=y-18-(1-a.burst)*56;b.setAlpha(a.burst);
}

// The bubble house works for first-time visitors too. Only earned companions
// travel in a stage. A guest or the letter activity never modifies progress.
let dino=null,dinoCursor=0;
function dinoActive(s){
  return !!s&&s===dino&&currentScreen==='dinoScreen'&&!document.hidden&&!s.paused;
}
function openDino(){
  if(currentScreen!=='menuScreen'||document.hidden)return;
  show('dinoScreen');
  const stage=DINOS.findIndex((_,i)=>dinoHatched(i+1))+1||1;
  dinoRound(stage);
}
function dinoRound(stage){
  const words=[0,1,2].map(i=>WORDS[(dinoCursor+i)%WORDS.length]);
  dinoCursor=(dinoCursor+3)%WORDS.length;
  dino={words,stage,index:0,turn:0,paused:false};
  dinoAsk(dino);
}
function dinoAsk(s){
  s.phase='ask';s.hint=false;
  const w=s.words[s.index];
  const first=w.word[0].toUpperCase();
  const pool=[...new Set(WORDS.map(x=>x.word[0].toUpperCase()))].filter(x=>x!==first);
  const other=pool[Math.floor(Math.random()*pool.length)];
  s.answer=Math.random()<.5?0:1;
  s.letters=s.answer?[other,first]:[first,other];
  drawDino(s);speak(w.word);
}
function dinoPick(s,i){
  if(i!==s.answer){
    s.hint=true;drawDino(s);spell(s.letters[s.answer]);return;
  }
  s.phase='pop';drawDino(s);speak(s.words[s.index].word);
}
function drawDino(s){
  const turn=++s.turn,ask=s.phase==='ask',end=s.phase==='rainbow',w=s.words[s.index];
  const won=ask?s.index:end?3:s.index+1;
  const bind=(button,fn)=>wingTap(button,()=>{if(dinoActive(s)&&s.turn===turn)fn();});
  const el=name=>$('#dino'+name);
  el('Panel').dataset.phase=s.paused?'rest':s.phase;
  el('Panel').dataset.stage=s.stage;
  el('Pilot').innerHTML=dinoArt(s.stage,!ask);
  el('Name').textContent=DINOS[s.stage-1].name+' · '+(dinoHatched(s.stage)?'ด่าน '+s.stage:'มาเยี่ยม');
  el('Change').hidden=s.paused;
  el('Rainbow').innerHTML=['#ff7f8b','#ffca45','#57d9b0'].map((color,i)=>'<path d="M'+(20+14*i)+' 160a'+(140-14*i)+' '+(140-14*i)+' 0 0 1 '+(280-28*i)+' 0" stroke="'+(i<won?color:'#fff9')+'" fill="none" stroke-width="15"/>').join('');
  el('Gems').innerHTML=s.words.map((item,i)=>'<span>'+(i<won?wingPicture(item):'✦')+'</span>').join('');
  el('Prompt').textContent=s.paused?'พักสักนิด':end?'สายรุ้งมาแล้ว! แตะรูปเพื่อฟัง':!ask?'เก่งมาก!':s.hint?'ลองแตะตัวที่มีดาว':'คำนี้ขึ้นต้นด้วยตัวไหน';
  const board=el('Board'),tools=el('Tools');
  board.innerHTML='';tools.innerHTML='';
  if(s.paused){
    board.innerHTML='<button class="dino-next">▶ เล่นต่อ</button>';
    wingTap($$('#dinoBoard button')[0],()=>{
      if(dino!==s||currentScreen!=='dinoScreen'||document.hidden||!s.paused||s.turn!==turn)return;
      s.paused=false;drawDino(s);speak(w.word);
    });return;
  }
  if(end){
    board.innerHTML=s.words.map((item,i)=>'<button class="dino-bubble" aria-label="ฟัง '+item.word+'">'+wingPicture(item)+'<b>'+item.word.toUpperCase()+'</b></button>').join('');
    $$('#dinoBoard button').forEach((btn,i)=>bind(btn,()=>speak(s.words[i].word)));
    tools.innerHTML='<button class="dino-next">เป่าฟองอีก 3 คำ</button>';
    bind($$('#dinoTools button')[0],()=>dinoRound(s.stage));return;
  }
  const picture='<button class="dino-bubble" aria-label="ฟังคำอีกครั้ง">'+wingPicture(w)+'</button>';
  board.innerHTML=picture+(ask?s.letters.map((letter,i)=>'<button class="dino-key'+(s.hint&&i===s.answer?' lit':'')+'">'+letter+'</button>').join(''):'<strong>'+w.word.toUpperCase()+'</strong>');
  const [pic,...keys]=$$('#dinoBoard button');
  bind(pic,()=>speak(w.word));keys.forEach((key,i)=>bind(key,()=>dinoPick(s,i)));
  tools.innerHTML=ask?'<button>ฟังคำ</button><button>ฟังตัวแรก</button>':'<button>ฟังสะกด</button><button class="dino-next">'+(won===3?'ดูสายรุ้ง':'เป่าฟองต่อ')+' ›</button>';
  const [one,two]=$$('#dinoTools button');
  bind(one,()=>ask?speak(w.word):spell(w.word));
  bind(two,()=>{
    if(ask){s.hint=true;drawDino(s);spell(s.letters[s.answer]);}
    else if(won===3){stopSpeech();s.phase='rainbow';drawDino(s);}
    else{s.index++;dinoAsk(s);}
  });
}
function initDino(){
  wingTap($('#dinoStart'),openDino);
  wingTap($('#dinoHome'),()=>{if(currentScreen==='dinoScreen'&&!document.hidden)show('menuScreen');});
  wingTap($('#dinoChange'),()=>{
    if(!dinoActive(dino))return;
    dino.stage=dino.stage%4+1;drawDino(dino);
  });
}

// Round 20. The constellation path uses the same 0..96 drawing space as wingPicture.
// These are landmarks, not hitboxes in the Phaser world. The last edge closes itself.
const ORBIT_PATHS={
  cat:[[14,16],[48,26],[82,16],[78,60],[48,79],[18,60]],
  apple:[[47,31],[76,29],[85,58],[65,83],[32,83],[12,55],[20,29]],
  fish:[[10,51],[36,32],[65,43],[87,34],[87,66],[64,57],[36,69]],
  hat:[[21,23],[75,23],[71,55],[87,68],[48,78],[9,68],[25,55]],
  bee:[[10,54],[25,32],[55,32],[87,52],[57,74],[24,74]],
  dog:[[10,48],[26,24],[68,24],[86,48],[65,76],[31,76]],
  egg:[[48,11],[70,28],[76,58],[60,79],[35,79],[19,58],[26,28]],
  car:[[10,68],[16,44],[36,23],[62,23],[82,44],[86,68]],
  lion:[[16,22],[46,11],[80,23],[87,52],[66,80],[28,80],[9,50]],
  milk:[[26,32],[35,10],[61,10],[70,32],[70,82],[26,82]]
};
const orbitBunny='<svg viewBox="0 0 200 180" aria-hidden="true" stroke="#3c3265" stroke-width="4" stroke-linejoin="round">'+
  '<path d="M62 136Q68 161 48 168Q77 173 87 139M112 140Q117 172 147 168Q129 161 137 135" fill="#ffae5b"/>'+
  '<circle cx="100" cy="82" r="66" fill="#8be6fb"/><circle cx="100" cy="81" r="59" fill="#6eaaf2" stroke="#d5ffff"/>'+
  '<path d="M40 92L22 67" stroke="#ffdc74"/><circle cx="20" cy="62" r="9" fill="#ffe579"/>'+
  '<path d="M62 70C25 1 75 -6 89 58Q100 56 111 58C127 -8 175 6 138 70C183 141 16 141 62 70Z" fill="#fff8eb"/>'+
  '<path d="M72 61Q51 16 65 28Q78 37 81 59M119 59Q136 13 139 31Q141 41 128 62" fill="#ff98ae" stroke="none"/>'+
  '<g fill="#3c3265" stroke="none"><ellipse cx="78" cy="86" rx="5.5" ry="7"/><ellipse cx="122" cy="86" rx="5.5" ry="7"/>'+
  '<g fill="white"><circle cx="80" cy="83" r="2"/><circle cx="124" cy="83" r="2"/></g>'+
  '<g fill="#ffabb5"><ellipse cx="67" cy="98" rx="9" ry="5"/><ellipse cx="133" cy="98" rx="9" ry="5"/></g></g>'+
  '<path d="M92 94Q100 101 108 94Q101 116 92 94" fill="#f47985" stroke-width="3"/>'+
  '<path d="M36 100Q99 138 164 100Q159 156 100 159Q43 154 36 100" fill="#ff785b"/>'+
  '<path d="M37 99Q16 102 22 117Q97 154 178 117Q184 102 163 99Q100 128 37 99Z" fill="#ffba51"/>'+
  '<path d="M32 110Q100 139 168 109" stroke="#fff2a6" stroke-width="5" fill="none" stroke-linecap="round"/>'+
  '<g fill="#fff9e8"><ellipse cx="65" cy="115" rx="13" ry="10"/><ellipse cx="135" cy="115" rx="13" ry="10"/></g>'+
  '<path d="M100 111L107 121L119 124L110 133L111 145L100 140L89 145L90 133L81 124L93 121Z" fill="#ffe257" stroke-width="3"/></svg>';
const orbitSpark='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M20 6Q24 -1 28 6L33 14L43 16Q49 18 44 24L37 31L38 42Q38 47 32 44L24 40L15 44Q9 47 10 40L11 31L4 24Q-1 17 6 16L16 14Z" fill="currentColor" stroke="white" stroke-width="2.4"/><path d="M13 21L20 19L24 11" stroke="#fffbe1" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
const orbitSpeaker='<svg viewBox="0 0 30 30" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M2 10h6l8-7v24l-8-7H2Z"/><path d="M20 10q5 5 0 10M24 6q9 9 0 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>';
let orbit=null,orbitCursor=0;
const orb=id=>$('#orbit'+id);
const liveOrbit=s=>!!s&&orbit===s&&currentScreen==='orbitScreen'&&!s.paused&&!document.hidden;
function orbitStart(){
  if(document.hidden||!(currentScreen==='menuScreen'||(liveOrbit(orbit)&&orbit.phase==='gallery')))return;
  show('orbitScreen');
  const deck=Object.keys(ORBIT_PATHS).map(k=>WORDS.find(w=>w.word===k)).filter(Boolean);
  const words=[0,1,2].map(i=>deck[(orbitCursor+i)%deck.length]);
  orbitCursor=(orbitCursor+3)%deck.length;
  orbit={words,index:0,turn:0,paused:false,drag:null};
  orbitAsk(orbit);
}
function orbitAsk(s){
  const w=s.words[s.index];
  s.turn++;s.phase='choose';s.count=0;s.hint=false;s.missed=null;
  s.options=reefShuffle([w,...reefShuffle(WORDS.filter(x=>x!==w)).slice(0,s.index?2:1)]);
  renderOrbit(s);speak(w.word);
}
function orbitRelease(s){
  if(!s||s.drag===null)return;
  const id=s.drag;s.drag=null;
  try{orb('Map').releasePointerCapture?.(id);}catch{}
}
function orbitClose(){
  if(!orbit)return;
  orbitRelease(orbit);orbit=null;
  for(const id of ['Art','Ghost','Lines','Choices','Word','Prompt','Medals'])orb(id).innerHTML='';
}
function orbitPause(){
  if(!orbit||orbit.paused||currentScreen!=='orbitScreen')return;
  orbitRelease(orbit);orbit.paused=true;orbit.turn++;
  renderOrbit(orbit);
}
function orbitSelect(s,turn,w){
  if(!liveOrbit(s)||s.turn!==turn||!s.options.includes(w))return;
  if(s.phase==='gallery'){
    s.highlight=w;renderOrbit(s);speak(w.word);return;
  }
  if(s.phase!=='choose')return;
  if(w===s.words[s.index])s.phase='draw';
  else{s.missed=w;s.hint=true;}
  renderOrbit(s);
}
function orbitPoint(s){
  if(!liveOrbit(s)||s.phase!=='draw')return;
  const w=s.words[s.index];
  if(++s.count===ORBIT_PATHS[w.word].length){
    orbitRelease(s);s.phase='prize';renderOrbit(s);speak(w.word);
  }else orbitTrace(s);
}
function orbitTrace(s){
  const path=ORBIT_PATHS[s.words[s.index].word],i=s.count,[x,y]=path[i];
  const dots=path.map(([a,b],k)=>k===i?'':'<circle cx="'+a+'" cy="'+b+'" r="'+(k<i?2.8:2)+'" fill="'+(k<i?'#ffdf5b':'#dbeaff')+'" stroke="#fff" stroke-width=".7"/>').join('');
  orb('Lines').innerHTML='<svg viewBox="0 0 96 96"><polygon points="'+path.join(' ')+'" fill="none" stroke="#e3edff" stroke-opacity=".65" stroke-width=".8" stroke-linejoin="round" stroke-dasharray="1.7 2.1"/>'+
    (i>1?'<polyline points="'+path.slice(0,i).join(' ')+'" fill="none" stroke="#ffe873" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>':'')+dots+'</svg>';
  const star=orb('Star');
  star.style.left=x/96*100+'%';star.style.top=y/96*100+'%';
  star.setAttribute('aria-label','ต่อดาวดวงที่ '+(i+1)+' จาก '+path.length);
}
function orbitMove(s,event){
  if(!liveOrbit(s)||s.phase!=='draw'||s.drag===null||event.pointerId!==s.drag)return;
  const rect=orb('Map').getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const [x,y]=ORBIT_PATHS[s.words[s.index].word][s.count];
  const dx=event.clientX-rect.left-x*rect.width/96,dy=event.clientY-rect.top-y*rect.height/96;
  if(Math.hypot(dx,dy)<=Math.max(25,rect.width*.104))orbitPoint(s);
}
function renderOrbit(s){
  const w=s.words[s.index],choosing=s.phase==='choose',drawing=s.phase==='draw',won=s.phase==='prize',gallery=s.phase==='gallery';
  const panel=orb('Panel'),earned=gallery?3:s.index+Number(won);
  panel.dataset.phase=s.phase;
  panel.classList.toggle('orbit-rest',s.paused);
  orb('Pause').hidden=!s.paused;
  orb('Medals').innerHTML=[0,1,2].map(i=>'<i class="'+(i<earned?'lit':'')+'">'+orbitSpark+'</i>').join('');
  orb('Medals').setAttribute('aria-label','ได้ภาพแล้ว '+earned+' จาก 3');
  orb('Choices').hidden=!(choosing||gallery);
  orb('Map').hidden=!drawing;orb('Prize').hidden=!won;
  orb('Hear').hidden=gallery;orb('Help').hidden=won||gallery;
  orb('Help').textContent=choosing?'ใบ้ให้หน่อย':'ช่วยต่อ 1 ดวง';
  orb('Spell').hidden=!won;orb('Next').hidden=choosing||drawing;
  orb('Next').textContent=gallery?'เล่นอีกชุด ›':s.index===2?'ดูท้องฟ้า ›':'รูปต่อไป ›';
  orb('Prompt').textContent=choosing?(s.missed?'ลองรูปที่มีดาวนะ':s.hint?'ดูดาวตรงรูปสิ':'ฟังแล้วแตะรูปที่ใช่'):drawing?'แตะหรือลากตามดาวสีทอง':won?['เก่งจัง ต่อได้แล้ว!','ว้าว! อีกภาพเดียว','ครบสามภาพแล้ว!'][s.index]:'แตะรูปให้ดาวเปล่งแสง';
  orb('Choices').innerHTML='';
  if(choosing||gallery){
    const turn=++s.turn;
    orb('Choices').classList.toggle('trio',s.options.length===3);
    orb('Choices').innerHTML=s.options.map((item,i)=>{
      const mark=choosing?s.hint&&item===w:item===s.highlight;
      return '<button aria-label="'+(gallery?'ฟัง '+item.word:'รูปที่ '+(i+1)+' '+item.pic)+'" class="orbit-bubble'+(mark?' marked':'')+(item===s.missed?' dim':'')+'">'+
        wingPicture(item)+(mark?'<i>'+orbitSpark+'</i>':'')+(gallery?'<b lang="en">'+item.word.toUpperCase()+'</b>':'')+'</button>';
    }).join('');
    $$('#orbitChoices button').forEach((button,i)=>wingTap(button,()=>orbitSelect(s,turn,s.options[i])));
  }else if(drawing){
    orb('Ghost').innerHTML=wingPicture(w);orbitTrace(s);
  }else{
    orb('Word').textContent=w.word.toUpperCase();orb('Art').innerHTML=wingPicture(w);
  }
}
function initOrbit(){
  orb('Pilot').innerHTML=orb('Badge').innerHTML=orbitBunny;
  orb('Hear').innerHTML=orbitSpeaker+' ฟังอีกครั้ง';
  orb('Star').innerHTML=orbitSpark;
  wingTap(orb('Start'),orbitStart);
  const act=(id,fn)=>wingTap(orb(id),()=>{if(liveOrbit(orbit))fn(orbit);});
  act('Home',()=>show('menuScreen'));
  act('Hear',s=>{if(s.phase!=='gallery')speak(s.words[s.index].word);});
  act('Spell',s=>{if(s.phase==='prize')spell(s.words[s.index].word);});
  act('Help',s=>{
    if(s.phase==='choose'){s.hint=true;renderOrbit(s);}
    else if(s.phase==='draw'&&s.drag===null)orbitPoint(s);
  });
  act('Next',s=>{
    if(s.phase==='gallery')return orbitStart();
    if(s.phase!=='prize')return;
    if(s.index===2){s.phase='gallery';s.options=s.words;s.missed=null;renderOrbit(s);}
    else{s.index++;orbitAsk(s);}
  });
  wingTap(orb('Resume'),()=>{
    if(!orbit?.paused||document.hidden||currentScreen!=='orbitScreen')return;
    orbit.paused=false;renderOrbit(orbit);
  });
  // Capture on a stable surface so a child can lift and continue, or trace in one stroke.
  const map=orb('Map'),star=orb('Star');
  map.addEventListener('pointerdown',event=>{
    const s=orbit;
    if(!liveOrbit(s)||s.phase!=='draw'||event.isPrimary===false||event.button>0||s.drag!==null)return;
    event.preventDefault();
    s.drag=event.pointerId;
    try{map.setPointerCapture?.(s.drag);}catch{}
    if(star===event.target||star.contains?.(event.target))orbitPoint(s);else orbitMove(s,event);
  },{passive:false});
  map.addEventListener('pointermove',event=>orbitMove(orbit,event));
  const lift=event=>{
    // Ignore the child's implicit capture being transferred to the drawing surface.
    if(event.type==='lostpointercapture'&&event.target!==map)return;
    if(orbit?.drag===event.pointerId)orbitRelease(orbit);
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture'])map.addEventListener(type,lift);
  for(const type of ['pointerup','pointercancel'])document.addEventListener(type,lift);
  star.addEventListener('click',event=>{if(event.detail===0&&!event.pointerType)orbitPoint(orbit);});
}

// Round 16. A board and its garden visit last until the child leaves this screen.
let wingSession=null, wingCursor=0;
function wingTap(button,fn){
  button.addEventListener('pointerdown',event=>{
    if(event.button>0||event.isPrimary===false)return;
    event.preventDefault();fn();
  },{passive:false});
  // Keyboard and assistive technology may deliver only a click.
  button.addEventListener('click',event=>{if(event.detail===0&&!event.pointerType)fn();});
  button.addEventListener('contextmenu',preventIOSMenu,{passive:false});
}
function canPlayWings(s){
  return !!s&&s===wingSession&&currentScreen==='wingsScreen'&&!s.paused&&!document.hidden;
}
function closeWings(){
  if(!wingSession)return;
  wingSession=null;
  for(const id of ['wingsCards','wingsFlowers','wingsFlyer'])$('#'+id).innerHTML='';
  $('#wingsMeadow').classList.remove('visiting','resting');
}
function startWings(count=2){
  if(document.hidden||![2,3].includes(count))return;
  if(currentScreen!=='menuScreen'&&!(canPlayWings(wingSession)&&wingSession.phase==='garden'))return;
  const covered=wingSession?.covered||false;
  show('wingsScreen');
  const words=Array.from({length:count},(_,i)=>WORDS[(wingCursor+i)%WORDS.length]);
  wingCursor=(wingCursor+count)%WORDS.length;
  const cards=words.concat(words);
  for(let i=cards.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [cards[i],cards[j]]=[cards[j],cards[i]];
  }
  wingSession={words,cards,matched:[],phase:'match',covered,first:null,miss:null,hint:null,paused:false,turn:0,landing:null};
  renderWings();
  window.scrollTo?.(0,0);
}
function pickWing(s,turn,i){
  if(!canPlayWings(s)||s.turn!==turn||s.phase!=='match'||!Number.isInteger(i)||!s.cards[i])return;
  const w=s.cards[i];
  if(s.matched.includes(w)){speak(w.word);return;}
  if(i===s.first||i===s.miss){speak(w.word);return;}
  s.miss=null;
  if(s.first!==null||s.hint!==w)s.hint=null;
  if(s.first===null)s.first=i;
  else if(s.cards[s.first]===w){
    s.matched.push(w);s.first=null;
    if(s.matched.length===s.words.length)s.phase='ready';
  }else s.miss=i;
  renderWings();speak(w.word);
}
function hintWing(){
  const s=wingSession;if(!canPlayWings(s)||s.phase!=='match')return;
  const i=s.first??s.cards.findIndex(w=>!s.matched.includes(w));
  s.hint=s.cards[i];s.miss=null;renderWings();speak(s.hint.word);
}
function coverWings(){
  const s=wingSession;if(!canPlayWings(s)||s.phase!=='match')return;
  s.covered=!s.covered;s.miss=null;s.hint=null;
  renderWings();
}
function releaseWings(){
  const s=wingSession;if(!canPlayWings(s)||s.phase!=='ready')return;
  s.phase='garden';stopSpeech();renderWings();
}
function flyToWing(s,turn,i){
  if(!canPlayWings(s)||s.turn!==turn||s.phase!=='garden'||!Number.isInteger(i)||!s.matched[i])return;
  s.landing=i;
  $('#wingsFlyer').style.left=(100*(i+.5)/s.words.length)+'%';
  $$('#wingsFlowers button').forEach((b,n)=>b.classList.toggle('visited',i===n));
  $('#wingsPrompt').textContent=s.matched[i].word.toUpperCase()+'  •  แตะดอกไม้เพื่อฟังอีกครั้ง';
  speak(s.matched[i].word);
}
function pauseWings(){
  const s=wingSession;if(!s||s.paused)return;
  s.paused=true;renderWings();
}
function resumeWings(){
  const s=wingSession;
  if(!s?.paused||document.hidden||currentScreen!=='wingsScreen')return;
  s.paused=false;renderWings();
}
function renderWings(){
  const s=wingSession;if(!s)return;
  const turn=++s.turn,total=s.words.length,n=s.matched.length;
  const playing=s.phase==='match',visit=s.phase==='garden',board=$('#wingsCards'),flowers=$('#wingsFlowers');
  const flyer=$('#wingsFlyer'),meadow=$('#wingsMeadow');
  meadow.classList.toggle('visiting',visit);
  meadow.classList.toggle('resting',s.paused);
  flyer.style.left=s.landing===null?'50%':(100*(s.landing+.5)/total)+'%';
  if(flyer.dataset.wingStep!==total+'-'+n||!flyer.innerHTML){
    flyer.dataset.wingStep=total+'-'+n;flyer.innerHTML=wingButterfly(n,total);
  }
  $('#wingsCount').textContent=n+' / '+total+' คู่';
  $('#wingsPrompt').textContent=s.paused?'พักไว้แล้ว พร้อมเมื่อไหร่แตะเล่นต่อ':
    visit?'แตะดอกไม้ พาผีเสื้อบินไปฟังคำ':
    !playing?'ปีกสีสวยครบแล้ว! ไปเที่ยวกัน':
    s.hint?'แตะภาพที่มีดาวสีทอง':
    s.miss!==null?'ลองหาคู่ของภาพกรอบฟ้าอีกทีนะ':
    s.first!==null?'หาภาพอีกใบที่เหมือนกัน':
    n?'เก่งมาก! หาคู่ต่อไปกัน':'แตะภาพเหมือนกัน 2 ใบ';
  $('#wingsMode').hidden=$('#wingsHint').hidden=s.paused||!playing;
  $('#wingsMode').textContent=s.covered?'☀ เปิดภาพ':'☾ ซ่อนภาพ';
  $('#wingsRelease').hidden=s.paused||s.phase!=='ready';
  $('#wingsPause').hidden=!s.paused;
  $('#wingsAgain').hidden=$('#wingsMore').hidden=s.paused||!visit;
  $('#wingsAgain').textContent=total===2?'เล่นอีก 2 คู่':'กลับไป 2 คู่';
  $('#wingsMore').textContent=total===2?'ลอง 3 คู่':'เล่นอีก 3 คู่';
  board.hidden=s.paused||visit;flowers.hidden=s.paused||!visit;
  board.classList.toggle('six',total===3);
  board.innerHTML='';flowers.innerHTML='';
  if(s.paused)return;
  if(visit){
    flowers.innerHTML=s.matched.map((w,i)=>'<button class="wing-flower '+(s.landing===i?'visited':'')+'" aria-label="ฟัง '+w.word.toUpperCase()+'">'+wingPicture(w)+'<b>'+w.word.toUpperCase()+'</b></button>').join('');
    $$('#wingsFlowers button').forEach((b,i)=>wingTap(b,()=>flyToWing(s,turn,i)));
    return;
  }
  board.innerHTML=s.cards.map((w,i)=>{
    const done=s.matched.includes(w),selected=s.first===i,miss=s.miss===i,hint=s.hint===w;
    const visible=!s.covered||done||selected||miss||hint;
    const label='ใบที่ '+(i+1)+(visible?' '+w.pic:' ยังไม่เปิด')+(done?' จับคู่แล้ว '+w.word.toUpperCase():selected?' เลือกแล้ว':'')+(hint?' ดาวสีทอง':'');
    const classes=['wing-card',done?'paired':'',selected?'chosen':'',miss?'other':'',hint?'glow':'',!visible?'covered':''].join(' ');
    const badge=done?'✓':hint?'★':selected?'●':'';
    return '<button class="'+classes+'" aria-label="'+label+'">'+(visible?wingPicture(w):'<i aria-hidden="true">?</i>')+
      (badge?'<em aria-hidden="true">'+badge+'</em>':'')+(done?'<b>'+w.word.toUpperCase()+'</b>':'')+'</button>';
  }).join('');
  $$('#wingsCards button').forEach((b,i)=>wingTap(b,()=>{
    if(!canPlayWings(s)||s.turn!==turn)return;
    if(s.phase==='ready')speak(s.cards[i].word);else pickWing(s,turn,i);
  }));
}
function initWings(){
  $('#wingsMark').innerHTML=wingButterfly(2,2);
  wingTap($('#wingsStart'),()=>{if(currentScreen==='menuScreen')startWings();});
  wingTap($('#wingsHome'),()=>{if(currentScreen==='wingsScreen'&&!document.hidden)show('menuScreen');});
  wingTap($('#wingsHint'),hintWing);wingTap($('#wingsMode'),coverWings);
  wingTap($('#wingsPause'),resumeWings);wingTap($('#wingsRelease'),releaseWings);
  for(const [id,count] of [['wingsAgain',2],['wingsMore',3]])wingTap($('#'+id),()=>{
    if(wingSession?.phase==='garden')startWings(count);
  });
}

// Round 15: a short, optional garden game. All trip state is memory-only.
let trainSession=null,trainTrip=0;
function trainWords(trip){
  const start=((state.adventure.run-1)%WORDS.length+trip*3)%WORDS.length;
  return [0,1,2].map(i=>WORDS[(start+i)%WORDS.length]);
}
function trainOptions(word,index,trip){
  const at=WORDS.indexOf(word),count=index===0?2:3;
  const choices=[word,...[4,7].slice(0,count-1).map(offset=>WORDS[(at+offset)%WORDS.length])];
  const shift=(trip+index)%count;return choices.slice(shift).concat(choices.slice(0,shift));
}
function trainCanAct(s=trainSession){return !!s&&s===trainSession&&currentScreen==='trainScreen'&&!s.paused&&!document.hidden;}
function closeTrain(){
  trainSession=null;
  $('#wordTrain').classList.remove('departing');
}
function startTrain(){
  if(document.hidden||!(currentScreen==='menuScreen'||currentScreen==='trainScreen'&&trainSession?.phase==='done'))return;
  show('trainScreen');
  const trip=trainTrip++;trainSession={trip,words:trainWords(trip),index:0,answers:[],phase:'question',paused:false,tried:new Set()};
  $('#trainFeedback').textContent='';
  renderTrain();speak(trainSession.words[0].word);
}
function renderTrain(){
  const s=trainSession;if(!s)return;
  const question=s.phase==='question',word=s.words[s.index];
  $('#trainProgress').textContent=s.phase==='done'?'เที่ยวสวนสำเร็จแล้ว!':'ตู้ที่ '+(s.index+1)+' / 3';
  $('#trainPassengers').textContent='เพื่อนร่วมทาง '+(FRIENDS.filter(f=>friendProgress(f.stage)===2).map(f=>f.pic).join(' ')||'🌟');
  $('#trainCargo').innerHTML=[0,1,2].map(i=>'<span class="train-wagon '+(s.answers[i]?'loaded':'')+'"><span>'+ (s.answers[i]?.pic||'?')+'</span><small>'+(s.answers[i]?.word.toUpperCase()||'ตู้ '+(i+1))+'</small></span>').join('');
  $('#trainInstruction').textContent=s.paused?'พักรถไฟไว้แล้ว แตะเล่นต่อเมื่อพร้อม':question?'ฟังคำ แล้วแตะภาพให้ขึ้นรถไฟ':s.phase==='correct'?'ถูกแล้ว! '+word.word.toUpperCase()+' '+word.pic:s.phase==='ready'?'ครบ 3 ตู้แล้ว พร้อมออกเที่ยวสวน!':'พาเพื่อนเที่ยวแล้ว เก่งมาก! เล่นอีกชุดหรือพักก่อนได้';
  $('#trainHear').hidden=!question||s.paused;$('#trainHint').hidden=!question||s.paused;
  $('#trainResume').hidden=!s.paused;
  $('#trainNext').hidden=s.paused||!['correct','ready'].includes(s.phase);
  $('#trainNext').textContent=s.phase==='ready'?'🚂 ออกเที่ยวสวน':s.index===2?'🎟️ เตรียมออกเดินทาง':'🔊 เติมตู้ถัดไป';
  $('#trainAgain').hidden=s.phase!=='done';
  $('#trainChoices').hidden=!question||s.paused;
  if(question){
    const index=s.index;s.options=trainOptions(word,index,s.trip);
    $('#trainChoices').innerHTML=s.options.map((w,i)=>'<button class="train-choice '+(s.tried.has(i)?'tried':'')+'" aria-label="ภาพ '+w.pic+'" '+(s.tried.has(i)?'disabled':'')+'>'+w.pic+'</button>').join('');
    $$('#trainChoices button').forEach((b,i)=>b.addEventListener('pointerdown',e=>{e.preventDefault();answerTrain(i,s,index)},{passive:false}));
  }else $('#trainChoices').innerHTML='';
}
function answerTrain(index,s=trainSession,question=s?.index){
  if(!trainCanAct(s)||s.phase!=='question'||question!==s.index||!Number.isInteger(index)||!s.options[index]||s.tried.has(index))return;
  const word=s.words[s.index];
  if(s.options[index]!==word){s.tried.add(index);renderTrain();$('#trainFeedback').textContent='ลองฟังอีกครั้งได้นะ 💛';speak(word.word);return;}
  s.answers.push(word);s.phase='correct';stopSpeech();$('#trainFeedback').textContent='ขึ้นรถไฟได้แล้ว!';renderTrain();
}
function hearTrain(){const s=trainSession;if(trainCanAct(s)&&s.phase==='question')speak(s.words[s.index].word);}
function hintTrain(){
  const s=trainSession;if(!trainCanAct(s)||s.phase!=='question')return;
  $$('#trainChoices button').forEach((b,i)=>b.classList.toggle('hinted',s.options[i]===s.words[s.index]));
  $('#trainFeedback').textContent='มองหาภาพขอบสีทอง แล้วลองแตะดูนะ';speak(s.words[s.index].word);
}
function nextTrain(){
  const s=trainSession;if(!trainCanAct(s))return;
  if(s.phase==='correct'){
    if(s.index===2){s.phase='ready';stopSpeech();}
    else{s.index++;s.tried=new Set();s.phase='question';}
    $('#trainFeedback').textContent='';renderTrain();if(s.phase==='question')speak(s.words[s.index].word);
  }else if(s.phase==='ready'){
    s.phase='done';stopSpeech();renderTrain();$('#wordTrain').classList.add('departing');
  }
}
function pauseTrain(){
  const s=trainSession;if(!s)return;
  $('#wordTrain').classList.remove('departing');
  if(s.phase!=='done'){s.paused=true;renderTrain();}
}
function resumeTrain(){
  const s=trainSession;if(!s||!s.paused||document.hidden||currentScreen!=='trainScreen')return;
  s.paused=false;renderTrain();if(s.phase==='question')speak(s.words[s.index].word);
}


function showSaveStatus(result){
  const messages={
    "read-failed":"อ่านข้อมูลที่บันทึกไว้ไม่ได้ ตอนนี้เล่นได้แต่ยังบันทึกไม่ได้ โปรดเปิดเกมใหม่เมื่อพื้นที่จัดเก็บพร้อม",
    "invalid-save":"อ่านรูปแบบเซฟเดิมไม่ได้ ระบบเก็บต้นฉบับไว้และจะไม่เขียนทับ การเล่นครั้งนี้ยังบันทึกไม่ได้",
    "unsupported-version":"เซฟนี้เป็นรูปแบบอื่น ระบบจะไม่เขียนทับ โปรดเปิดด้วยเกมรุ่นที่บันทึกเซฟนี้",
    "migration-pending":"ระบบจะสำรองเซฟเดิมก่อนบันทึกข้อมูลในรูปแบบใหม่",
    "write-failed":"ยังบันทึกความก้าวหน้าครั้งนี้ไม่ได้ ข้อมูลที่บันทึกไว้ก่อนหน้ายังอยู่ โปรดตรวจพื้นที่จัดเก็บก่อนปิดเกม",
    "save-conflict":"ข้อมูลบันทึกถูกเปลี่ยนจากอีกหน้าต่าง ระบบหยุดเขียนทับ โปรดเปิดเกมใหม่เพื่อโหลดข้อมูลล่าสุด",
    "reset-failed":"ล้างข้อมูลไม่สำเร็จ ระบบยังเก็บข้อมูลเดิมไว้",
    "no-backup":"ยังไม่มีข้อมูลสำรองก่อนล้าง",
    "restore-failed":"กู้ข้อมูลสำรองไม่ได้ ระบบยังเก็บข้อมูลปัจจุบันและข้อมูลสำรองไว้"
  };
  const notice=$("#saveNotice");
  notice.textContent=messages[result.code]||"";
  notice.hidden=!notice.textContent;
  $("#restoreSaveBtn").disabled=!saveStore.canRestore();
}
function save(){
  const next={...state,lastPlayed:new Date().toISOString()};
  const result=saveStore.write(next);
  if(result.ok)state.lastPlayed=next.lastPlayed;
  showSaveStatus(result);
  updateHud();
  return result.ok;
}
function makeTimers(){
  let generation=0;
  const timeouts=new Set(),intervals=new Set();
  return {
    get generation(){return generation},
    after(fn,delay){
      const token=generation;
      const id=setTimeout(()=>{timeouts.delete(id);if(token===generation)fn()},delay);
      timeouts.add(id);return id;
    },
    every(fn,delay){
      const token=generation;
      const id=setInterval(()=>{if(token===generation)fn()},delay);
      intervals.add(id);return id;
    },
    clear(){generation++;timeouts.forEach(clearTimeout);intervals.forEach(clearInterval);timeouts.clear();intervals.clear()}
  };
}
const reviewTimers=makeTimers(),monsterTimers=makeTimers(),gateTimers=makeTimers(),stageTimers=makeTimers(),toastTimers=makeTimers(),feedbackTimers=makeTimers();
function stopSpeech(){audioController.cancel()}
function stopMonsterEscape(){
  monsterTimers.clear();monsterState.active=false;monsterState.locked=true;monsterState.timer=null;monsterState.paused=false;monsterState.phase="idle";
}
function show(id){
  dino=null;
  orbitClose();
  kiteDraft=null;
  closeReef();
  closeFlight(false);
  closeWings();
  closeTrain();
  closeFriendGuide(false);[scene,stage2Scene].forEach(stopFriendHunt);
  closeDiscovery(false);
  releaseControls();[scene,stage2Scene].forEach(clearJumpRequest);clearPlayFeedback();
  if(id!=="characterScreen")replayPending=false;
  closeBookReview(false);
  stopMonsterEscape();
  gateTimers.clear();stageTimers.clear();toastTimers.clear();stopSpeech();
  gateWord=null;gateLocked=true;built=[];
  $("#gateModal").classList.add("hidden");
  $("#wordDetailModal").classList.add("hidden");
  const toast=document.querySelector(".reward-toast");if(toast)toast.remove();
  [scene,stage2Scene].forEach(s=>{if(s&&s.keys){s.keys.left=false;s.keys.right=false}});
  if(id!=="gameScreen"){if(game)game.destroy(true);game=null;scene=null}
  if(id!=="stage2Screen"){if(stage2Game)stage2Game.destroy(true);stage2Game=null;stage2Scene=null}
  currentScreen=id;
  document.body.classList.toggle("monster-active",id==="monsterScreen");
  $$(".screen").forEach(x=>x.classList.remove("active"));
  $("#"+id).classList.add("active");
  document.body.classList.toggle("game-active",id==="gameScreen"||id==="monsterScreen"||id==="stage2Screen");
  if(id==="menuScreen"||id==="completedScreen")renderTrail();
  if(id==="parentsScreen")renderParents();
  if(id==="settingsScreen")loadVoices();
  if(id==="completedScreen"){
    $("#completedSummary").textContent="ผ่านครบ 4 ด่านแล้ว! 🪙 "+state.coins+"  ⭐ "+state.stars;
  }
}
function updateHud(){$("#coins").textContent=state.coins;$("#stars").textContent=state.stars;renderCoinGoal(state.stage)}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}

function applySpellingLayout(slotSelector,keySelector,length){
  const slots=$(slotSelector),keys=$(keySelector);
  if(!slots||!keys)return;
  slots.classList.remove("slots-6","slots-7","slots-8");
  keys.classList.remove("keys-long");
  if(length>=6)slots.classList.add("slots-"+Math.min(length,8));
  if(length>=6)keys.classList.add("keys-long");
}

function voices(){return audioController.voices()}
function loadVoices(){
  const list=voices().sort((a,b)=>Number(/^en[-_]US$/i.test(b.lang))-Number(/^en[-_]US$/i.test(a.lang)));
  const select=$("#voiceSelect");select.innerHTML="";
  list.forEach(voice=>{const option=document.createElement("option");option.value=voice.name;option.textContent=voice.name;select.appendChild(option);});
  if(list.length){if(!list.some(v=>v.name===voiceName))voiceName=list[0].name;select.value=voiceName;}
  else{const option=document.createElement("option");option.textContent="ยังไม่มีเสียงสำรองภาษาอังกฤษของเครื่อง";option.value="";select.appendChild(option);}
  select.disabled=!list.length;
  $("#voiceRate").value=voiceRate;
}
function speak(text,rate=voiceRate){return audioController.say(text,{voiceName,rate,mode:audioMode})}
function spell(word){return audioController.spell(word,{voiceName,rate:voiceRate,mode:audioMode})}
function saveAudioSettings(){state.audioSettings={...state.audioSettings,mode:audioMode,voiceName,rate:voiceRate};save()}
function drawPreview(canvas,row){const c=canvas.getContext("2d"),im=new Image();im.onload=()=>{c.fillStyle="#dff6ff";c.fillRect(0,0,220,230);c.drawImage(im,0,row*128,128,128,35,25,150,150)};im.onerror=()=>window.ArcadeLoader?.fail("โหลดภาพตัวละครไม่สำเร็จ");im.src="heroes.png"}
let reviewSession={queue:[],done:0,correct:0};
let bookFilter="all",selectedBookWord=null,reviewWord=null,reviewActive=false,reviewLocked=true,reviewQuestionId=0;function masteryFor(word){if(!state.mastery)state.mastery={};return Math.max(0,Math.min(100,Number(state.mastery[word]||0)))}function renderBook(){const unlocked=WORDS.filter(w=>state.unlocked.includes(w.word)).length;$("#bookUnlocked").textContent=unlocked;$("#bookTotal").textContent=WORDS.length;$("#bookPercent").textContent=Math.round(unlocked/WORDS.length*100)+"%";const rows=WORDS.filter(w=>bookFilter==="all"||state.unlocked.includes(w.word));$("#bookGrid").innerHTML=rows.map(w=>{const open=state.unlocked.includes(w.word);return `<button class="book-card ${open?"":"locked"}" data-word="${w.word}" ${open?"":"disabled"}><span class="pic">${open?w.pic:"🔒"}</span><span class="copy"><b>${open?w.word.toUpperCase():"ยังไม่ปลดล็อก"}</b><small>${open?w.sentence:"เล่นเพื่อสะสมคำนี้"}</small></span><b>${open?masteryFor(w.word)+"%":"LOCK"}</b></button>`}).join("");$$(".book-card:not(.locked)").forEach(b=>b.onclick=()=>openWordDetail(b.dataset.word))}function openWordDetail(word){selectedBookWord=WORDS.find(w=>w.word===word);if(!selectedBookWord)return;$("#detailPic").textContent=selectedBookWord.pic;$("#detailWord").textContent=selectedBookWord.word.toUpperCase();$("#detailSentence").textContent=selectedBookWord.sentence;const m=masteryFor(word);$("#masteryText").textContent=m+"%";$("#masteryFill").style.width=m+"%";$("#wordDetailModal").classList.remove("hidden")}function unlockedWords(){return WORDS.filter(w=>state.unlocked.includes(w.word))}function closeBookReview(refresh=true){
  reviewTimers.clear();reviewActive=false;reviewLocked=true;reviewQuestionId++;reviewWord=null;
  $("#reviewModal").classList.add("hidden");stopSpeech();
  if(refresh&&currentScreen==="bookScreen")renderBook();
}
function startBookReview(){
  const list=unlockedWords();
  if(list.length<2){alert("ปลดล็อกอย่างน้อย 2 คำก่อนเริ่มทบทวน");return}
  closeBookReview(false);reviewActive=true;
  reviewSession={queue:shuffle(list).slice(0,3),done:0,correct:0};
  $("#reviewAgain").hidden=true;$("#reviewRest").hidden=true;$("#reviewHear").disabled=false;
  $("#reviewHear").hidden=false;$("#reviewInstruction").hidden=false;
  $("#wordDetailModal").classList.add("hidden");
  $("#reviewModal").classList.remove("hidden");nextReviewQuestion();
}
function nextReviewQuestion(){
  if(!reviewActive||currentScreen!=="bookScreen")return;
  reviewTimers.clear();stopSpeech();
  const list=unlockedWords();
  if(list.length<2){closeBookReview();return}
  if(reviewSession.done>=reviewSession.queue.length){finishReviewSession();return;}
  reviewWord=reviewSession.queue[reviewSession.done];reviewLocked=false;
  $("#reviewProgress").textContent="คำที่ "+(reviewSession.done+1)+" / "+reviewSession.queue.length;
  const word=reviewWord,questionId=++reviewQuestionId;
  const choices=shuffle([word,...shuffle(list.filter(w=>w.word!==word.word)).slice(0,3)]);
  $("#reviewPic").textContent=word.pic;$("#reviewMessage").textContent="";
  $("#reviewChoices").innerHTML=choices.map(w=>'<button data-word="'+w.word+'">'+w.word.toUpperCase()+'</button>').join("");
  $$("#reviewChoices button").forEach(b=>b.onclick=()=>answerReview(b,questionId));
  reviewTimers.after(()=>speak(word.word),180);
}
function answerReview(b,questionId=reviewQuestionId){
  if(!reviewActive||reviewLocked||!reviewWord||b.disabled||questionId!==reviewQuestionId)return;
  reviewLocked=true;reviewTimers.clear();stopSpeech();
  $$("#reviewChoices button").forEach(button=>button.disabled=true);
  const ok=b.dataset.word===reviewWord.word;
  state.reviewTotal++;
  if(ok)state.reviewCorrect++;
  reviewSession.done++;if(ok)reviewSession.correct++;
  state.mastery[reviewWord.word]=Math.max(0,Math.min(100,masteryFor(reviewWord.word)+(ok?10:-4)));
  b.classList.add(ok?"correct":"wrong");
  $("#reviewMessage").textContent=ok?"ถูกต้อง เก่งมาก ⭐":"คำตอบคือ "+reviewWord.word.toUpperCase();
  save();renderBook();reviewTimers.after(nextReviewQuestion,900);
}
function finishReviewSession(){
  reviewTimers.clear();stopSpeech();reviewActive=false;reviewLocked=true;reviewWord=null;
  $("#reviewPic").textContent="🌟";$("#reviewProgress").textContent="จบชุดเล็กแล้ว!";
  $("#reviewChoices").innerHTML="";$("#reviewMessage").textContent="ตอบถูก "+reviewSession.correct+" / "+reviewSession.queue.length+" คำ · ขอบคุณที่ตั้งใจ ลองอีกชุดหรือพักก่อนได้";
  $("#reviewHear").disabled=true;$("#reviewAgain").hidden=false;$("#reviewRest").hidden=false;celebrate();
  $("#reviewHear").hidden=true;$("#reviewInstruction").hidden=true;
}
function renderParents(){
  $("#pFlowers").textContent="ดอกไม้ในสวนรอบนี้ "+gardenFlowerCount()+" / 12 • ของตกแต่งไม่รวมใน Accuracy หรือ Mastery";
  $("#pFriends").textContent="เพื่อนกลับสวนรอบนี้ "+friendCount()+" / 4 • ภารกิจเสริมไม่รวมใน Accuracy หรือ Mastery";
  $("#pDiscoveries").textContent="ตราทางลับรอบนี้ "+discoveryCount()+" / 4 • ภารกิจเสริมไม่รวมใน Accuracy หรือ Mastery";
  const unlocked=WORDS.filter(w=>state.unlocked.includes(w.word));
  const reviewTotal=state.reviewTotal||0,reviewCorrect=state.reviewCorrect||0;
  const wins=state.monsterWins||0,losses=state.monsterLosses||0;
  const percent=(correct,total)=>total?Math.round(correct/total*100)+"%":"—";
  const avg=unlocked.length?Math.round(unlocked.reduce((a,w)=>a+masteryFor(w.word),0)/unlocked.length):0;
  $("#pCoins").textContent=state.coins;$("#pStars").textContent=state.stars;
  $("#pWords").textContent=state.words;$("#pUnlocked").textContent=unlocked.length;
  $("#pAccuracy").textContent=percent(reviewCorrect,reviewTotal);
  $("#pAverageMastery").textContent=avg+"%";
  $("#pReviewDetail").textContent=reviewTotal?"ตอบถูก "+reviewCorrect+" / "+reviewTotal+" ข้อ":"ยังไม่มีคำตอบทบทวนที่บันทึกไว้";
  $("#pMonsterRate").textContent=percent(wins,wins+losses);
  $("#pMonsterDetail").textContent="หนีสำเร็จ "+wins+" / "+(wins+losses)+" รอบที่ตัดสินผล";
  $("#pGateDetail").textContent="ผ่านประตู "+(state.gateCorrect||0)+" คำ • กดตัวอักษรผิด "+(state.gateWrong||0)+" ครั้ง";
  const weak=unlocked.slice().sort((a,b)=>masteryFor(a.word)-masteryFor(b.word)).slice(0,5);
  $("#weakWords").innerHTML=weak.length?weak.map(w=>'<div class="weak-item"><span>'+w.pic+' <b>'+w.word.toUpperCase()+'</b></span><span>'+masteryFor(w.word)+'%</span></div>').join(""):"<p>ยังไม่มีข้อมูล</p>";
  $("#masteryRows").innerHTML=unlocked.length?unlocked.map(w=>'<div class="mastery-row"><b>'+w.pic+' '+w.word.toUpperCase()+'</b><div class="parent-track"><span style="width:'+masteryFor(w.word)+'%"></span></div><b>'+masteryFor(w.word)+'%</b></div>').join(""):"<p>เล่นเกมเพื่อเริ่มเก็บข้อมูล</p>";
  const last=state.lastPlayed?new Date(state.lastPlayed).toLocaleString("th-TH"):"ยังไม่เคยเล่น";
  $("#activityInfo").innerHTML='<div><b>'+reviewTotal+'</b><span>ข้อทบทวน</span></div><div><b>'+wins+'</b><span>หนีสำเร็จ</span></div><div><b>'+last+'</b><span>เล่นล่าสุด</span></div>';
}

const MONSTER_ROUND_MS=16000;
let monsterState={round:0,total:6,time:16,progress:0,lives:3,timer:null,built:[],word:null,locked:false,active:false,
  queue:[],queueStart:0,keyOrder:[],usedKeys:[],remainingMs:MONSTER_ROUND_MS,deadline:0,paused:false,phase:"idle"};

function resetMonsterPositions(){
  $("#escapeHero").classList.remove("shake");$("#escapeHero").style.left="8%";
  $("#escapeMonster").style.left="78%";$("#dangerFill").style.width="0%";
}
function applyHeroSprite(){
  $("#escapeHero").style.backgroundPosition="0px "+(-(state.character==="girl"?1:0)*96)+"px";
}
function startMonsterEscape(){
  if(game){game.destroy(true);game=null}
  show("monsterScreen");
  monsterState.active=true;monsterState.round=0;monsterState.paused=false;
  // Keep one immutable word queue for this set. Legacy saves keep their old
  // starting offset; new wins persist the next word ID separately from rewards.
  const savedIndex=WORDS.findIndex(w=>w.word===state.monsterNextWord);
  monsterState.queueStart=savedIndex<0?state.words%WORDS.length:savedIndex;
  monsterState.queue=Array.from({length:monsterState.total},(_,i)=>WORDS[(monsterState.queueStart+i)%WORDS.length]);
  applyHeroSprite();nextMonsterRound();
}
function renderMonsterKeys(){
  $("#monsterLetters").innerHTML=monsterState.keyOrder.map((l,i)=>'<button class="monster-letter" data-l="'+l+'" data-index="'+i+'"'+(monsterState.usedKeys.includes(i)?' disabled':'')+'>'+l+'</button>').join("");
  const token=monsterTimers.generation;
  $$("#monsterLetters button").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();if(token===monsterTimers.generation)monsterPress(b)},{passive:false}));
}
function nextMonsterRound(){
  if(!monsterState.active||currentScreen!=="monsterScreen"||monsterState.round>=monsterState.total)return;
  monsterTimers.clear();stopSpeech();monsterState.round++;
  monsterState.remainingMs=MONSTER_ROUND_MS;monsterState.time=16;monsterState.progress=0;
  monsterState.lives=3;monsterState.built=[];monsterState.usedKeys=[];
  monsterState.locked=false;monsterState.paused=false;monsterState.phase="playing";
  monsterState.word=monsterState.queue[monsterState.round-1];
  monsterState.keyOrder=shuffle(monsterState.word.word.toUpperCase().split(""));
  resetMonsterPositions();
  $("#monsterRound").textContent="รอบ "+monsterState.round+"/"+monsterState.total;
  $("#monsterPic").textContent=monsterState.word.pic;
  applySpellingLayout("#monsterSlots","#monsterLetters",monsterState.word.word.length);
  $("#monsterSlots").innerHTML=monsterState.word.word.split("").map(()=>'<span class="slot"></span>').join("");
  $("#monsterMessage").textContent="สะกดให้ทัน 16 วินาที • หัวใจ 3 ดวง";
  renderMonsterKeys();updateMonsterHud();startMonsterClock();
  if(document.hidden)pauseMonsterEscape();
}
function startMonsterClock(){
  monsterState.deadline=performance.now()+monsterState.remainingMs;
  const word=monsterState.word;
  monsterTimers.after(()=>{
    if(document.hidden){pauseMonsterEscape();return;}
    if(refreshMonsterTime())speak(word.word);
  },250);
  const tick=()=>{
    if(document.hidden){pauseMonsterEscape();return;}
    refreshMonsterTime();
  };
  monsterState.timer=monsterTimers.every(tick,100);
  monsterTimers.after(tick,monsterState.remainingMs);
}
function refreshMonsterTime(){
  if(!monsterState.active||monsterState.locked||monsterState.paused)return false;
  monsterState.remainingMs=Math.max(0,monsterState.deadline-performance.now());
  monsterState.time=Math.ceil(monsterState.remainingMs/1000);
  monsterState.progress=(1-monsterState.remainingMs/MONSTER_ROUND_MS)*70;
  updateMonsterHud();
  if(monsterState.remainingMs===0){monsterCaught("time");return false;}
  return true;
}
function updateMonsterHud(){
  $("#monsterTimer").textContent="⏱️ "+monsterState.time+(monsterState.paused?" • พัก":"");
  $("#monsterLives").textContent="❤️".repeat(Math.max(0,monsterState.lives));
  $("#escapeMonster").style.left=Math.max(18,78-monsterState.progress)+"%";
  $("#dangerFill").style.width=Math.min(100,monsterState.progress/70*100)+"%";
}
function pauseMonsterEscape(){
  if(!monsterState.active||currentScreen!=="monsterScreen"||monsterState.paused||!["playing","won"].includes(monsterState.phase))return;
  if(monsterState.phase==="playing"&&!refreshMonsterTime())return;
  monsterState.paused=true;monsterTimers.clear();monsterState.timer=null;stopSpeech();
  updateMonsterHud();$("#monsterMessage").textContent="พักเกมแล้ว แตะเล่นต่อเมื่อพร้อม";
  $("#monsterLetters").innerHTML='<button class="monster-letter" id="monsterResume">▶ เล่นต่อ</button>';
  const token=monsterTimers.generation;
  $("#monsterResume").onclick=()=>{if(token===monsterTimers.generation)resumeMonsterEscape()};
}
function resumeMonsterEscape(){
  if(!monsterState.active||currentScreen!=="monsterScreen"||!monsterState.paused||document.hidden)return;
  monsterState.paused=false;
  if(monsterState.phase==="won"){finishMonsterWin();return;}
  renderMonsterKeys();$("#monsterMessage").textContent="สะกดต่อได้เลย";
  updateMonsterHud();startMonsterClock();
}
function monsterPress(btn){
  if(!monsterState.active||monsterState.locked||monsterState.paused||btn.disabled)return;
  if(document.hidden){pauseMonsterEscape();return;}
  // Check the deadline before accepting an answer, even if a timer tick was late.
  if(!refreshMonsterTime())return;
  const target=monsterState.word.word.toUpperCase(),expected=target[monsterState.built.length];
  if(btn.dataset.l===expected){
    btn.disabled=true;monsterState.usedKeys.push(Number(btn.dataset.index));monsterState.built.push(expected);
    $$("#monsterSlots .slot")[monsterState.built.length-1].textContent=expected;
    $("#escapeHero").style.left=Math.min(54,8+monsterState.built.length*7)+"%";
    if(monsterState.built.length===target.length)monsterEscaped();
  }else{
    monsterState.lives--;
    $("#monsterMessage").textContent="เกือบแล้ว ลองอีกครั้งนะ";
    $("#escapeHero").classList.remove("shake");void $("#escapeHero").offsetWidth;$("#escapeHero").classList.add("shake");
    updateMonsterHud();if(monsterState.lives<=0)monsterCaught("lives");
  }
}
function monsterEscaped(){
  if(!monsterState.active||monsterState.locked||monsterState.paused||monsterState.built.length!==monsterState.word.word.length||!refreshMonsterTime())return;
  monsterState.locked=true;monsterState.phase="won";
  monsterTimers.clear();monsterState.timer=null;stopSpeech();
  state.stars++;state.words++;state.monsterWins=(state.monsterWins||0)+1;
  state.monsterNextWord=WORDS[(monsterState.queueStart+monsterState.round)%WORDS.length].word;
  if(!state.unlocked.includes(monsterState.word.word))state.unlocked.push(monsterState.word.word);
  state.mastery[monsterState.word.word]=Math.min(100,masteryFor(monsterState.word.word)+15);save();
  $("#escapeHero").style.left="72%";$("#escapeMonster").style.left="92%";
  $("#monsterMessage").textContent="หนีสำเร็จ! เก่งมาก ⭐";speak("great job",.82);
  monsterTimers.after(finishMonsterWin,1100);
}
function finishMonsterWin(){
  if(!monsterState.active||currentScreen!=="monsterScreen"||monsterState.paused||monsterState.phase!=="won")return;
  if(document.hidden){pauseMonsterEscape();return;}
  resetMonsterPositions();
  if(monsterState.round>=monsterState.total){
    monsterState.phase="complete";
    $("#monsterMessage").textContent="จบด่าน! หนีสำเร็จ "+monsterState.total+" รอบ";
    $("#monsterLetters").innerHTML='<button class="monster-letter" id="monsterAgain">เล่นอีกครั้ง</button>';
    $("#monsterSlots").innerHTML="";
    $("#monsterAgain").onclick=()=>{if(currentScreen==="monsterScreen"&&monsterState.phase==="complete")startMonsterEscape()};
  }else{nextMonsterRound();}
}
function monsterCaught(reason="time"){
  if(!monsterState.active||monsterState.locked||monsterState.paused)return;
  monsterState.locked=true;monsterState.phase="lost";
  monsterTimers.clear();monsterState.timer=null;stopSpeech();
  state.monsterLosses=(state.monsterLosses||0)+1;save();$("#escapeMonster").style.left="18%";
  $("#monsterMessage").textContent=(reason==="lives"?"หัวใจหมดแล้ว":"หมดเวลาแล้ว")+" ลองคำนี้อีกครั้ง";
  speak("try again",.82);
  $("#monsterLetters").innerHTML='<button class="monster-letter" id="monsterRetry">ลองใหม่</button>';
  const token=monsterTimers.generation;
  $("#monsterRetry").onclick=()=>{
    if(token!==monsterTimers.generation||!monsterState.active||currentScreen!=="monsterScreen"||monsterState.phase!=="lost")return;
    monsterState.round--;nextMonsterRound();
  };
}

function showRewardToast(text){toastTimers.clear();celebrate();const old=document.querySelector(".reward-toast");if(old)old.remove();const el=document.createElement("div");el.className="reward-toast";el.textContent=text;document.body.appendChild(el);toastTimers.after(()=>el.remove(),1300)}
class World extends Phaser.Scene{
 constructor(){super("World")}
 preload(){ArcadeSceneLoader.watch(this);this.load.image("bg","background.png");this.load.spritesheet("heroes","heroes.png",{frameWidth:128,frameHeight:128});this.load.image("coin","coin.png");this.load.image("gate","gate.png");this.load.image("checkpoint","checkpoint.png");this.load.image("chest","chest.png");this.load.image("stone","stone-platform.png")}
 create(){
  if(!ArcadeSceneLoader.ready(this,["bg","heroes","coin","gate","checkpoint","chest","stone"]))return;
  scene=this;this.physics.world.setBounds(0,0,3200,540);this.cameras.main.setBounds(0,0,3200,540);
  this.add.image(480,270,"bg").setDisplaySize(960,540).setScrollFactor(0);

  const ground=this.add.rectangle(1600,500,3200,80,0xc99765);this.physics.add.existing(ground,true);
  this.add.rectangle(1600,455,3200,18,0x82cd76);
  this.platforms=this.physics.add.staticGroup();
  [[650,390,190],[1120,350,200],[1600,400,230],[2200,360,200]].forEach(([x,y,w])=>{const p=this.physics.add.staticImage(x,y,"stone").setDisplaySize(w,72);p.refreshBody();this.platforms.add(p)});
  const row=state.character==="girl"?1:0;this.hero=this.physics.add.sprite(state.checkpointReached?1860:100,380,"heroes",row*4).setDisplaySize(96,96).setCollideWorldBounds(true);
  this.hero.body.setSize(56,96).setOffset(36,20);this.physics.add.collider(this.hero,ground);this.physics.add.collider(this.hero,this.platforms);
  this.anims.create({key:"walk",frames:[{key:"heroes",frame:row*4+1},{key:"heroes",frame:row*4+2}],frameRate:8,repeat:-1});
  this.coins=this.physics.add.group();
  [350,530,740,980,1210,1490,1780,2100,2420,2660].forEach((x,i)=>{
    if(state.checkpointReached && x<1860)return;
    if(hasReward("stage1.coin."+x))return;
    const c=this.coins.create(x,360-(i%3)*38,"coin").setScale(.55);
    c.body.setAllowGravity(false);
    c.setData("rewardId","stage1.coin."+x);
  });
  this.physics.add.overlap(this.hero,this.coins,(h,c)=>collectCoin(this,1,c));
  this.checkpoint=this.physics.add.staticImage(1860,360,"checkpoint").setScale(.45);this.physics.add.overlap(this.hero,this.checkpoint,()=>this.reachCheckpoint());
  this.chest=this.physics.add.staticImage(2480,395,"chest").setScale(.45);this.physics.add.overlap(this.hero,this.chest,()=>this.openChest());
  this.checkpointDone=hasReward("stage1.checkpoint");this.chestOpened=hasReward("stage1.chest");
  if(this.checkpointDone)this.checkpoint.setTint(0x99ff99);
  if(this.chestOpened)this.chest.setTint(0xfff2a8);
  this.gate=this.physics.add.staticImage(2850,380,"gate").setScale(.5);this.physics.add.overlap(this.hero,this.gate,()=>this.openGate());
  this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
  this.keys={left:false,right:false};renderCoinGoal(1);addDiscovery(this,1);addFriend(this,1);addPlayground(this,1);
 }
 update(){if(!this.hero||!this.keys)return;
  updateDiscovery(this);updateFriend(this);updatePlayground(this);if(this.modal)return;
  jumpAssistStep(this,1);
  const speed=260;
  if(this.keys.left){this.hero.setVelocityX(-speed);this.hero.setFlipX(true);this.hero.anims.play("walk",true)}
  else if(this.keys.right){this.hero.setVelocityX(speed);this.hero.setFlipX(false);this.hero.anims.play("walk",true)}
  else{this.hero.setVelocityX(0);this.hero.anims.stop();this.hero.setFrame((state.character==="girl"?1:0)*4)}
 }
 reachCheckpoint(){if(!canCollect(this,1)||this.checkpointDone)return;this.checkpointDone=true;state.checkpointReached=true;if(claimReward("stage1.checkpoint",()=>state.stars++)){save();this.checkpoint.setTint(0x99ff99);showRewardToast("Checkpoint! ⭐ +1");speak("checkpoint",.82)}}
 openChest(){if(!canCollect(this,1)||this.chestOpened)return;this.chestOpened=true;if(claimReward("stage1.chest",()=>{state.chestsOpened++;state.coins+=10;state.stars+=2})){save();this.chest.setTint(0xfff2a8);showRewardToast("เปิดหีบสำเร็จ! 🪙 +10 ⭐ +2");speak("treasure",.82)}}
 openGate(){
  if(!canCollect(this,1)||this.modal)return;this.modal=true;this.physics.pause();built=[];
   gateTimers.clear();gateLocked=false;
   const it=WORDS[state.words%WORDS.length];gateWord=it;
   const token=gateTimers.generation;
   $("#gatePic").textContent=it.pic;applySpellingLayout("#slots","#letters",it.word.length);
   $("#slots").innerHTML=it.word.split("").map(()=>'<span class="slot"></span>').join("");
   $("#letters").innerHTML=shuffle(it.word.toUpperCase().split("")).map(l=>'<button class="letter" data-l="'+l+'">'+l+'</button>').join("");
   $("#message").textContent="";
   $$("#letters button").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();if(token===gateTimers.generation)pressLetter(b,it)},{passive:false}));
   $("#gateModal").classList.remove("hidden");gateTimers.after(()=>speak(it.word),200);
 }
}

let stage2Game=null,stage2Scene=null;

class Stage2 extends Phaser.Scene{
  constructor(){super("Stage2")}
  preload(){
    ArcadeSceneLoader.watch(this);
    this.load.image("bg2","background-sky.png");
    this.load.spritesheet("heroes2","heroes.png",{frameWidth:128,frameHeight:128});
    this.load.image("coin2","coin.png");
    this.load.image("stone2","stone-platform.png");
    this.load.image("checkpoint2","checkpoint.png");
  }
  create(){
  if(!ArcadeSceneLoader.ready(this,["bg2","heroes2","coin2","stone2","checkpoint2"]))return;
    stage2Scene=this;
    this.physics.world.setBounds(0,0,3600,540);
    this.cameras.main.setBounds(0,0,3600,540);

  this.add.image(480,270,"bg2").setDisplaySize(960,540).setScrollFactor(0);



    const ground=this.add.rectangle(1800,505,3600,70,0xb7a6cd);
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
      if(hasReward("stage2.coin."+x))return;
      const c=this.coins.create(x,340-(i%4)*34,"coin2").setScale(.55);
      c.body.setAllowGravity(false);
      c.setData("rewardId","stage2.coin."+x);
    });
    this.physics.add.overlap(this.hero,this.coins,(h,c)=>collectCoin(this,2,c));

    this.finish=this.physics.add.staticImage(3430,370,"checkpoint2").setScale(.5);
    this.physics.add.overlap(this.hero,this.finish,()=>this.finishStage());

    this.keys={left:false,right:false};
    this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
    updateStage2Hud();addDiscovery(this,2);addFriend(this,2);addPlayground(this,2);
  }

  update(){if(!this.hero||!this.keys)return;
    updateDiscovery(this);updateFriend(this);updatePlayground(this);if(this.modal)return;
    jumpAssistStep(this,2);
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
    if(!canCollect(this,2))return;
    this.finished=true;
    const awarded=claimReward("stage2.finish",()=>state.stars+=3);
    state.stage=3;
    save();
    updateStage2Hud();
    showRewardToast(awarded?"ผ่าน Stage 2! ⭐ +3":"ผ่าน Stage 2!");
    speak("great job",.82);
    this.finish.setTint(0x99ff99);
    this.physics.pause();
    stageTimers.after(()=>{if(stage2Scene===this)startStage3()},1100);
  }
}


class Stage3 extends Phaser.Scene{
  constructor(){super("Stage3")}
  preload(){
    ArcadeSceneLoader.watch(this);
    this.load.image("bg3","background-cave.png");
    this.load.spritesheet("heroes3","heroes.png",{frameWidth:128,frameHeight:128});
    this.load.image("coin3","coin.png");
    this.load.image("stone3","stone-platform.png");
    this.load.image("finish3","checkpoint.png");
    this.load.image("chest3","chest.png");
  }
  create(){
  if(!ArcadeSceneLoader.ready(this,["bg3","heroes3","coin3","stone3","finish3","chest3"]))return;
    stage2Scene=this;
    this.physics.world.setBounds(0,0,3700,540);
    this.cameras.main.setBounds(0,0,3700,540);

    this.add.rectangle(1850,270,3700,540,0x31445c);
  this.add.image(480,270,"bg3").setDisplaySize(960,540).setScrollFactor(0);


    const ground=this.add.rectangle(1850,505,3700,70,0x817daf);
    this.physics.add.existing(ground,true);

    this.platforms=this.physics.add.staticGroup();
    [[380,405,190],[720,340,200],[1050,285,170],[1360,365,230],[1720,310,190],[2070,250,175],[2430,355,230],[2820,300,200],[3190,370,220],[3480,315,180]].forEach(([x,y,w])=>{
      const p=this.physics.add.staticImage(x,y,"stone3").setDisplaySize(w,72).setTint(0xded6ff);
      p.refreshBody();p.body.setSize(w,58).setOffset(0,8);this.platforms.add(p);
    });

    const row=state.character==="girl"?1:0;
    this.hero=this.physics.add.sprite(100,390,"heroes3",row*4).setDisplaySize(96,96).setCollideWorldBounds(true);
    this.hero.body.setSize(56,96).setOffset(36,20);
    this.physics.add.collider(this.hero,ground);this.physics.add.collider(this.hero,this.platforms);
    this.anims.create({key:"walk3",frames:[{key:"heroes3",frame:row*4+1},{key:"heroes3",frame:row*4+2}],frameRate:8,repeat:-1});

    this.coins=this.physics.add.group();
    [300,520,780,990,1260,1510,1850,2160,2490,2760,3050,3370].forEach((x,i)=>{
      if(hasReward("stage3.coin."+x))return;
      const c=this.coins.create(x,335-(i%3)*42,"coin3").setScale(.55);c.body.setAllowGravity(false);
      c.setData("rewardId","stage3.coin."+x);
    });
    this.physics.add.overlap(this.hero,this.coins,(h,c)=>collectCoin(this,3,c));

    this.chest=this.physics.add.staticImage(2450,410,"chest3").setScale(.42);
    this.chestDone=hasReward("stage3.chest");
    if(this.chestDone)this.chest.setTint(0xffffaa);
    this.physics.add.overlap(this.hero,this.chest,()=>this.openChest());

    this.finish=this.physics.add.staticImage(3500,370,"finish3").setScale(.5);
    this.physics.add.overlap(this.hero,this.finish,()=>this.finishStage());
    this.keys={left:false,right:false};
    this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
    updateStage2Hud();addDiscovery(this,3);addFriend(this,3);addPlayground(this,3);
  }
  update(){if(!this.hero||!this.keys)return;
    updateDiscovery(this);updateFriend(this);updatePlayground(this);if(this.modal)return;
    jumpAssistStep(this,3);
    const s=270;
    if(this.keys.left){this.hero.setVelocityX(-s);this.hero.setFlipX(true);this.hero.anims.play("walk3",true)}
    else if(this.keys.right){this.hero.setVelocityX(s);this.hero.setFlipX(false);this.hero.anims.play("walk3",true)}
    else{this.hero.setVelocityX(0);this.hero.anims.stop();this.hero.setFrame((state.character==="girl"?1:0)*4)}
  }
  openChest(){
    if(!canCollect(this,3)||this.chestDone)return;this.chestDone=true;
    if(claimReward("stage3.chest",()=>{state.coins+=12;state.stars++})){
      save();updateStage2Hud();showRewardToast("Cave Treasure! 🪙 +12 ⭐ +1");this.chest.setTint(0xffffaa);
    }
  }
  finishStage(){
    if(!canCollect(this,3))return;this.finished=true;
    const awarded=claimReward("stage3.finish",()=>state.stars+=3);
    state.stage=4;save();updateStage2Hud();
    showRewardToast(awarded?"ผ่าน Stone Cave! ⭐ +3":"ผ่าน Stone Cave!");speak("great job",.82);this.physics.pause();
    stageTimers.after(()=>{if(stage2Scene===this)startStage4()},1100);
  }
}

class Stage4 extends Phaser.Scene{
  constructor(){super("Stage4")}
  preload(){
    ArcadeSceneLoader.watch(this);
    this.load.image("bg4","background-castle.png");
    this.load.spritesheet("heroes4","heroes.png",{frameWidth:128,frameHeight:128});
    this.load.image("coin4","coin.png");
    this.load.image("stone4","stone-platform.png");
    this.load.image("finish4","gate.png");
  }
  create(){
  if(!ArcadeSceneLoader.ready(this,["bg4","heroes4","coin4","stone4","finish4"]))return;
    stage2Scene=this;
    this.physics.world.setBounds(0,0,3900,540);
    this.cameras.main.setBounds(0,0,3900,540);

    this.add.rectangle(1950,270,3900,540,0x9fd7ff);
  this.add.image(480,270,"bg4").setDisplaySize(960,540).setScrollFactor(0);



    const ground=this.add.rectangle(1950,505,3900,70,0xc89683);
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
      if(hasReward("stage4.coin."+x))return;
      const c=this.coins.create(x,330-(i%4)*35,"coin4").setScale(.55);c.body.setAllowGravity(false);
      c.setData("rewardId","stage4.coin."+x);
    });
    this.physics.add.overlap(this.hero,this.coins,(h,c)=>collectCoin(this,4,c));

    this.finish=this.physics.add.staticImage(3650,365,"finish4").setScale(.48);
    this.physics.add.overlap(this.hero,this.finish,()=>this.finishStage());
    this.keys={left:false,right:false};
    this.cameras.main.startFollow(this.hero,true,.08,.08,220,0);
    updateStage2Hud();addDiscovery(this,4);addFriend(this,4);addPlayground(this,4);
  }
  update(){if(!this.hero||!this.keys)return;
    updateDiscovery(this);updateFriend(this);updatePlayground(this);if(this.modal)return;
    jumpAssistStep(this,4);
    const s=275;
    if(this.keys.left){this.hero.setVelocityX(-s);this.hero.setFlipX(true);this.hero.anims.play("walk4",true)}
    else if(this.keys.right){this.hero.setVelocityX(s);this.hero.setFlipX(false);this.hero.anims.play("walk4",true)}
    else{this.hero.setVelocityX(0);this.hero.anims.stop();this.hero.setFrame((state.character==="girl"?1:0)*4)}
  }
  finishStage(){
    if(!canCollect(this,4))return;this.finished=true;
    const awarded=claimReward("stage4.finish",()=>state.stars+=5);
    state.stage=5;save();updateStage2Hud();
    showRewardToast(awarded?"ผ่าน Castle Path! 🏆 ⭐ +5":"ผ่าน Castle Path! 🏆");speak("excellent",.82);this.finish.setTint(0xaaffaa);this.physics.pause();
    stageTimers.after(()=>{if(stage2Scene===this)show("completedScreen")},1100);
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
  $("#stage2Stars").textContent=state.stars;renderCoinGoal(state.stage);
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
function pressLetter(b,it){
  if(currentScreen!=="gameScreen"||!scene||!scene.modal||gateLocked||b.disabled||it!==gateWord)return;
  const expected=it.word.toUpperCase()[built.length];
  if(b.dataset.l!==expected){state.gateWrong++;save();$("#message").textContent="ลองอีกครั้งนะ";return}
  b.disabled=true;built.push(expected);
  $$("#slots .slot")[built.length-1].textContent=expected;
  if(built.length!==it.word.length)return;
  gateLocked=true;gateTimers.clear();stopSpeech();
  $$("#letters button").forEach(button=>button.disabled=true);
  claimReward("stage1.finish",()=>{
    state.stars++;state.words++;state.gateCorrect++;
    if(!state.unlocked.includes(it.word))state.unlocked.push(it.word);
    state.mastery[it.word]=Math.min(100,masteryFor(it.word)+15);
  });
  // Persist the destination with the reward, even if Home is pressed during the delay.
  state.stage=2;save();$("#message").textContent="เปิดประตูสำเร็จ! ได้ตราสวนแล้ว ⭐";celebrate();
  const owner=scene;
  gateTimers.after(()=>{if(scene===owner)startStage2()},700);
}
function resetSavedGame(){
  if(!confirm("ล้างความก้าวหน้าทั้งหมดใช่ไหม? ระบบจะสำรองเซฟเดิมก่อนล้าง"))return;
  const result=saveStore.reset();showSaveStatus(result);
  if(!result.ok)return;
  state=result.state;show("parentsScreen");updateHud();
}
function restoreSavedGame(){
  if(!confirm("กู้ข้อมูลก่อนล้างครั้งล่าสุดใช่ไหม? ความก้าวหน้าปัจจุบันจะถูกสำรองไว้ก่อนแทนที่"))return;
  const result=saveStore.restore();showSaveStatus(result);
  if(!result.ok)return;
  state=result.state;show("parentsScreen");updateHud();
}
function continueAdventure(){
  const s=state.stage||1;
  if(s===5)show("completedScreen");
  else if(s===4)startStage4();
  else if(s===3)startStage3();
  else if(s===2)startStage2();
  else{show("gameScreen");createGame();}
}
function chooseCharacter(replay=false){
  show("characterScreen");replayPending=replay;
  $("#characterPurpose").textContent=replay?"เริ่มรอบใหม่จาก Stage 1 เก็บรางวัลได้อีกครั้ง โดยเก็บยอดสะสมและคำศัพท์เดิมไว้":"เลือกตัวละคร แล้วเล่นต่อจากด่านที่บันทึกไว้";
}
$("#playBtn").onclick=()=>state.stage===5?show("completedScreen"):chooseCharacter();
$("#continueBtn").onclick=continueAdventure;
$("#replayBtn").onclick=()=>{if(currentScreen==="completedScreen"&&state.stage===5)chooseCharacter(true)};
$("#completedHomeBtn").onclick=()=>show("menuScreen");
$$("[data-character]").forEach(b=>b.onclick=()=>{
  if(currentScreen!=="characterScreen")return;
  if(replayPending){
    if(state.stage!==5)return;
    const previous=state;
    state={...state,character:b.dataset.character,stage:1,checkpointReached:false,
      adventure:{...state.adventure,run:Math.min(Number.MAX_SAFE_INTEGER,state.adventure.run+1),rewards:[]}};
    // A replay must be durably saved before leaving the completed adventure.
    if(!save()){state=previous;updateHud();return;}
  }else{state.character=b.dataset.character;save();}
  continueAdventure();
});
for(const [id,action] of [['trainStart',startTrain],['trainHear',hearTrain],['trainHint',hintTrain],['trainNext',nextTrain],['trainResume',resumeTrain],['trainAgain',startTrain],['trainHome',()=>show('menuScreen')]])$('#'+id).addEventListener('pointerdown',e=>{e.preventDefault();action()},{passive:false});
$("#monsterBtn").onclick=startMonsterEscape;$("#bookBtn").onclick=()=>{renderBook();show("bookScreen")};$("#parentsBtn").onclick=()=>show("parentsScreen");$("#settingsBtn").onclick=()=>show("settingsScreen");
$("#homeBtn").onclick=()=>{if(game){game.destroy(true);game=null}show("menuScreen")};$$(".back").forEach(b=>b.onclick=()=>show("menuScreen"));
bindHoldButton($("#left"),()=>{if(scene)scene.keys.left=true},()=>{if(scene)scene.keys.left=false});
bindHoldButton($("#right"),()=>{if(scene)scene.keys.right=true},()=>{if(scene)scene.keys.right=false});
bindHoldButton($("#jump"),()=>{
  jumpAssistStep(scene,1,true);
},()=>{});
$("#stage2HomeBtn").onclick=()=>{
  if(stage2Game){stage2Game.destroy(true);stage2Game=null}
  show("menuScreen");
};
bindHoldButton($("#stage2Left"),()=>{if(stage2Scene)stage2Scene.keys.left=true},()=>{if(stage2Scene)stage2Scene.keys.left=false});
bindHoldButton($("#stage2Right"),()=>{if(stage2Scene)stage2Scene.keys.right=true},()=>{if(stage2Scene)stage2Scene.keys.right=false});
bindHoldButton($("#stage2Jump"),()=>{
  jumpAssistStep(stage2Scene,state.stage,true);
},()=>{});
['1','Extra'].forEach(s=>{$('#friendAction'+s).addEventListener('pointerdown',e=>{e.preventDefault();openFriendGuide()},{passive:false});$('#friendHelp'+s).addEventListener('pointerdown',e=>{e.preventDefault();hintFriend()},{passive:false})});$('#friendClose').onclick=()=>closeFriendGuide();
$('#explore1').onclick=openDiscovery;$('#exploreExtra').onclick=openDiscovery;$('#discoveryClose').onclick=()=>closeDiscovery();$('#discoveryNext').onclick=advanceDiscovery;$('#discoveryHint').onclick=hintDiscovery;$('#discoveryHear').onclick=()=>{const s=discoverySession;if(s?.phase==='question'&&!document.hidden)speak(s.word.word)};
$("#hearWord").onclick=()=>gateWord&&speak(gateWord.word);$("#hearSpell").onclick=()=>gateWord&&spell(gateWord.word);
$("#voiceSelect").onchange=e=>{stopSpeech();voiceName=e.target.value;saveAudioSettings();};
$("#voiceRate").oninput=e=>{stopSpeech();voiceRate=Number(e.target.value);};
$("#voiceRate").onchange=saveAudioSettings;
$("#testVoice").onclick=()=>speak("apple");$("#testLetters").onclick=()=>spell("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
$("#prepareAudio").onclick=()=>audioController.prepareOffline();
if(typeof speechSynthesis!=="undefined"){if(speechSynthesis.addEventListener)speechSynthesis.addEventListener("voiceschanged",loadVoices);else speechSynthesis.onvoiceschanged=loadVoices;}
function leaveBackground(){
  if(dino&&!dino.paused){dino.paused=true;drawDino(dino);}
  orbitPause();
  pauseReef();
  pauseFlight();
  pauseWings();
  pauseTrain();
  [scene,stage2Scene].forEach(pausePlayground);
  [scene,stage2Scene].forEach(stopFriendHunt);
  releaseControls();[scene,stage2Scene].forEach(clearJumpRequest);clearPlayFeedback();
  pauseMonsterEscape();
  stopSpeech();[scene,stage2Scene].forEach(s=>{if(s?.keys){s.keys.left=false;s.keys.right=false}});
}
document.addEventListener("pointerdown",resumePlayground,true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)leaveBackground()});
window.addEventListener("pagehide",leaveBackground);window.addEventListener("blur",leaveBackground);
$("#resetBtn").onclick=resetSavedGame;$("#restoreSaveBtn").onclick=restoreSavedGame;
$("#monsterHomeBtn").onclick=()=>show("menuScreen");
$("#monsterHearWord").onclick=()=>monsterState.word&&speak(monsterState.word.word);
$("#monsterHearSpell").onclick=()=>monsterState.word&&spell(monsterState.word.word);
document.querySelectorAll("button,canvas,#game,.controls").forEach(el=>{
  el.setAttribute("draggable","false");
  el.addEventListener("contextmenu",preventIOSMenu,{passive:false});
});
$("#filterAll").onclick=()=>{bookFilter="all";$("#filterAll").classList.add("active");$("#filterUnlocked").classList.remove("active");renderBook()};$("#filterUnlocked").onclick=()=>{bookFilter="unlocked";$("#filterUnlocked").classList.add("active");$("#filterAll").classList.remove("active");renderBook()};$("#reviewBookBtn").onclick=startBookReview;$("#closeWordDetail").onclick=()=>{$("#wordDetailModal").classList.add("hidden");stopSpeech()};$("#detailHearWord").onclick=()=>selectedBookWord&&speak(selectedBookWord.word);$("#detailHearSpell").onclick=()=>selectedBookWord&&spell(selectedBookWord.word);$("#closeReview").onclick=()=>closeBookReview();$("#reviewAgain").onclick=()=>{if(currentScreen==="bookScreen"&&!reviewActive&&!$("#reviewAgain").hidden&&!$("#reviewModal").classList.contains("hidden"))startBookReview()};$("#reviewRest").onclick=()=>closeBookReview();$("#reviewHear").onclick=()=>reviewWord&&speak(reviewWord.word);drawPreview($("#boyPreview"),0);drawPreview($("#girlPreview"),1);updateHud();loadVoices();showSaveStatus(loadedSave);renderTrail();
initDino();initOrbit();initKite();initReef();initFlight();initWings();
window.ArcadeGameReady=true;
})();
