'use strict';
if(location.hostname!=='127.0.0.1'||!['8770','8771'].includes(location.port))throw Error('Only isolated local test origins are allowed');
const $=id=>document.getElementById(id),output=v=>$('result').textContent=JSON.stringify(v,null,2),base=new URL('../',location.href),key='englishAdventureV11';
let manifest;
fetch(new URL('offline-manifest.json',base)).then(r=>r.json()).then(data=>{manifest=data;output({manifest:data.release,files:data.files.length});}).catch(()=>output({error:'manifest unavailable; restore server before inspecting'}));
const fixture=stage=>({coins:137,stars:42,words:14,stage,character:'girl',unlocked:['cat','dog','apple'],mastery:{cat:70,dog:62,apple:54},reviewTotal:10,reviewCorrect:8,monsterWins:9,monsterLosses:3,gateCorrect:2,gateWrong:99,monsterNextWord:'egg',checkpointReached:false,adventure:{version:1,run:2,rewards:['stage1.coin.350']},audioSettings:{mode:'auto',voiceName:'',rate:.72,extension:{keep:true}},future:{keep:'round7'}});
document.querySelectorAll('[data-stage]').forEach(button=>button.onclick=()=>{if(localStorage.getItem(key+'-round7-test-backup')===null)localStorage.setItem(key+'-round7-test-backup',JSON.stringify({raw:localStorage.getItem(key)}));localStorage.setItem(key,JSON.stringify(fixture(Number(button.dataset.stage))));$('save').textContent=localStorage.getItem(key);});
$('readSave').onclick=()=>$('save').textContent=localStorage.getItem(key);
document.querySelectorAll('[data-fault]').forEach(button=>button.onclick=async()=>output({serverFault:await(await fetch('/_test/fault?value='+button.dataset.fault,{method:'POST',headers:{'x-arcade-test':'round7'}})).text()}));
const cacheName=()=> 'englishAdventureArcade-shell:'+encodeURIComponent(base.pathname)+':'+manifest.release;
const sha=async response=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer()))].map(b=>b.toString(16).padStart(2,'0')).join('');
async function inspect(){const cache=await caches.open(cacheName()),rows=[];for(const file of manifest.files){const response=await cache.match(new URL(file.url,base));rows.push({url:file.url,match:!!response&&await sha(response)===file.sha256});}output({release:manifest.release,controller:!!navigator.serviceWorker.controller,total:rows.length,matching:rows.filter(r=>r.match).length,rows});}
$('inspect').onclick=()=>inspect().catch(error=>output({error:String(error)}));
$('dropHero').onclick=async()=>{const cache=await caches.open(cacheName());output({removed:await cache.delete(new URL('heroes.png',base))});};
$('repair').onclick=async()=>{const reg=await navigator.serviceWorker.getRegistration(base.href),worker=reg?.active;if(!worker){output({error:'no active worker'});return;}const channel=new MessageChannel();channel.port1.onmessage=e=>{output(e.data);channel.port1.close();};worker.postMessage({type:'PREPARE'},[channel.port2]);};
$('decode').onclick=async()=>{
 try{const cache=await caches.open(cacheName()),audio=new AudioContext();let words=0,images=0,minRms=Infinity;
 for(const file of manifest.files){const res=await cache.match(new URL(file.url,base));if(!res)throw Error('missing '+file.url);
 if(file.type==='audio/mpeg'){const buf=await audio.decodeAudioData(await res.arrayBuffer()),data=buf.getChannelData(0);let energy=0;for(const x of data)energy+=x*x;minRms=Math.min(minRms,Math.sqrt(energy/data.length));words++;}
 if(file.type==='image/png'){const url=URL.createObjectURL(await res.blob());try{await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>im.naturalWidth?resolve():reject(Error('bad image'));im.onerror=reject;im.src=url;});images++;}finally{URL.revokeObjectURL(url);}}
 }await audio.close();output({audioDecoded:words,imagesDecoded:images,minRms});}catch(error){output({error:String(error)});}
};
