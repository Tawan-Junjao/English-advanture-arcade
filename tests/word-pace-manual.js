'use strict';
if(location.hostname!=='127.0.0.1'||location.port!=='8778')throw Error('Test only at isolated localhost:8778; do not seed production');
const $=id=>document.getElementById(id),manifest={...ArcadeAudioManifest,clips:Object.fromEntries(Object.entries(ArcadeAudioManifest.clips).map(([id,c])=>[id,{...c,file:new URL('../'+c.file,location.href).href}]))};
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),n=>n.toString(16).padStart(2,'0')).join('');
const assert=(condition,message)=>{if(!condition)throw Error(message);};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let busy=false;
async function record(name,data){$('result').textContent=JSON.stringify(data,null,2);const res=await fetch('/_test/result?name='+name,{method:'POST',headers:{'content-type':'application/json','x-arcade-test':'round11'},body:JSON.stringify(data)});assert(res.ok,'record failed');}
async function guarded(fn){if(busy)return;busy=true;try{await fn();}catch(e){$('status').textContent='FAIL: '+e.message;await record('failure',{message:e.message,stack:e.stack});}finally{busy=false;}}
async function audioCheck(offline){
 const raw=localStorage.getItem('englishAdventureV11'),requests=[],statuses=[],context=new AudioContext();await context.resume();
 const player=ArcadeAudio.create({manifest,createContext:()=>context,fetch:async(...args)=>{requests.push(args[0]);if(offline)throw Error('test fetch disabled');return fetch(...args);},isOnline:()=>!offline,onStatus:s=>{statuses.push({...s,at:performance.now()});if(s.state==='playing')$('status').textContent=(offline?'ออฟไลน์':'ออนไลน์')+' กำลังเล่น '+s.clip;}});
 player.unlock();const prepared=await player.prepareOffline();assert(prepared.ready&&prepared.count===41,'audio cache must contain 41');
 const cache=await caches.open('englishAdventureV11-audio-'+manifest.version),decoded=[],playback=[];
 for(const [id,clip] of Object.entries(manifest.clips)){
   const response=await cache.match(clip.file);assert(response,'cache missing '+id);const bytes=await response.arrayBuffer();assert(await digest(bytes)===clip.sha256,'hash '+id);
   const buffer=await context.decodeAudioData(bytes.slice(0));decoded.push({id,seconds:buffer.duration,sha256:clip.sha256});
   const start=performance.now(),ok=id.startsWith('letter-')?await player.spell(id.slice(7)):await player.say(id.replace(/^(word|phrase)-/,'').replaceAll('-',' '));
   assert(ok,'playback '+id);playback.push({id,elapsedMs:performance.now()-start});
 }
 assert(await player.spell('APPLE'),'APPLE spelling');
 const cancelled=player.say('lion');await sleep(80);player.cancel();assert(await cancelled===false,'cancel current word');
 assert(!statuses.some(s=>s.engine==='system'),'unexpected fallback');assert(localStorage.getItem('englishAdventureV11')===raw,'audio changed save');if(offline)assert(requests.length===0,'offline network requests');
 await context.close();const data={mode:offline?'cached audio; fetch disabled fixture':'online localhost',userAgent:navigator.userAgent,version:manifest.version,decoded:decoded.length,played:playback.length,cacheHashes:decoded.length,requests:requests.length,appleSpelling:true,cancelledWord:true,saveRawUnchanged:true,systemFallbacks:0,clips:decoded,playback,statuses};
 await record(offline?'audio-offline':'audio-online',data);$('status').textContent='PASS '+(offline?'offline':'online')+' decode/play/hash 41/41 + APPLE + cancel';
}
function wav(samples,rate){const b=new ArrayBuffer(44+samples.length*2),v=new DataView(b),text=(p,s)=>{for(let i=0;i<s.length;i++)v.setUint8(p+i,s.charCodeAt(i));};text(0,'RIFF');v.setUint32(4,b.byteLength-8,true);text(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);text(36,'data');v.setUint32(40,samples.length*2,true);for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true);return b;}
async function samples(){
 const ctx=new AudioContext({sampleRate:22050});await ctx.resume();const words=['cat','apple','lion'],rows=[];
 for(const version of ['before','after']){
   const buffers=[];for(const word of words){const url=version==='before'?'/_test/baseline/word-'+word+'.mp3':manifest.clips['word-'+word].file;const bytes=await (await fetch(url)).arrayBuffer();buffers.push(await ctx.decodeAudioData(bytes));}
   const rate=ctx.sampleRate,total=buffers.reduce((n,b)=>n+b.length,0)+rate*(buffers.length-1),pcm=new Float32Array(total);let offset=0;
   buffers.forEach((b,i)=>{pcm.set(b.getChannelData(0),offset);offset+=b.length;if(i<buffers.length-1)offset+=rate;});
   const body=wav(pcm,rate),res=await fetch('/_test/sample?name='+version,{method:'POST',headers:{'content-type':'audio/wav','x-arcade-test':'round11'},body});assert(res.ok,'sample save');rows.push({version,words,seconds:pcm.length/rate,sha256:await digest(body)});
   const label=document.createElement('p');label.textContent=version==='before'?'ก่อนปรับ':'หลังปรับ';const audio=document.createElement('audio');audio.controls=true;audio.src=URL.createObjectURL(new Blob([body],{type:'audio/wav'}));label.append(audio);$('sampleLinks').append(label);
 }
 await ctx.close();await record('samples',{rate:22050,rows,wordGapSeconds:1,playbackRate:1});$('status').textContent='สร้างตัวอย่างก่อน–หลังแล้ว';
}
function game(){
 const key='englishAdventureV11',raw=localStorage.getItem(key);if(!localStorage.getItem('r11-test-original'))localStorage.setItem('r11-test-original',JSON.stringify({raw}));
 const fixture={schemaVersion:1,coins:137,stars:42,words:14,stage:4,character:'boy',unlocked:['cat','apple'],mastery:{cat:70,apple:54},reviewTotal:10,reviewCorrect:8,monsterNextWord:'egg',adventure:{version:1,run:2,rewards:['stage1.coin.350','stage1.finish','stage2.finish','stage3.finish']},audioSettings:{mode:'auto',voiceName:'Test English',rate:.78,extension:{keep:true}},future:{keep:'yes'}};
 const encoded=JSON.stringify(fixture);localStorage.setItem(key,encoded);sessionStorage.setItem('r11-fixture',encoded);
 $('gameHost').innerHTML='<iframe title="Arcade Round 11 local fixture" src="../?check=r11" allow="autoplay"></iframe>';$('status').textContent='เปิดเกมด้วยfixtureเฉพาะlocalhostแล้ว';
}
async function verifyGame(){
 const m=await (await fetch('../offline-manifest.json')).json(),names=await caches.keys(),name=names.find(n=>n.endsWith(':'+m.release));assert(name,'shell cache not ready');const cache=await caches.open(name),rows=[];
 for(const asset of m.files){const response=await cache.match(new URL('../'+asset.url,location.href).href);assert(response,'shell cache missing '+asset.url);const bytes=await response.arrayBuffer();assert(await digest(bytes)===asset.sha256,'shell hash '+asset.url);rows.push(asset.url);}
 const frame=$('gameHost').querySelector('iframe'),doc=frame.contentDocument;assert(doc.querySelector('main'),'game menu');assert(localStorage.getItem('englishAdventureV11')===sessionStorage.getItem('r11-fixture'),'fixture changed');
 await record('game-cache-save',{release:m.release,hashes:rows.length,saveRawUnchanged:true,iframeControlled:!!frame.contentWindow.navigator.serviceWorker.controller,readyUi:doc.getElementById('offlineGameStatus')?.textContent,files:rows});$('status').textContent='PASS shell hash '+rows.length+'/64 and raw fixture unchanged';
}
$('online').onclick=()=>guarded(()=>audioCheck(false));$('offline').onclick=()=>guarded(()=>audioCheck(true));$('samples').onclick=()=>guarded(samples);$('game').onclick=()=>guarded(game);$('verifyGame').onclick=()=>guarded(verifyGame);
