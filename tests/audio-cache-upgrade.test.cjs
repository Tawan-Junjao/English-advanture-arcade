const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {create,GAP_MS}=require('../audio-controller.js'),root=path.join(__dirname,'..'),ctx={};vm.runInNewContext(fs.readFileSync(path.join(root,'audio-manifest.js'),'utf8'),ctx);
const manifest=ctx.ArcadeAudioManifest,clips=Object.values(manifest.clips),oldName='englishAdventureV11-audio-piper-ljspeech-slow-r6',newName='englishAdventureV11-audio-'+manifest.version;
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
function fixture(){
 const stores=new Map([[oldName,new Map(clips.map(c=>[c.file.split('?')[0],new Response('old-'+c.file,{headers:{'content-type':'audio/mpeg'}})]))]]),opened=[],requests=[],decoded=[],spoken=[],sources=[];let offline=false;
 const caches={async open(name){opened.push(name);if(!stores.has(name))stores.set(name,new Map());const map=stores.get(name);return {match:async file=>map.get(file)?.clone(),put:async(file,response)=>map.set(file,response.clone())};}};
 const fetchFile=async file=>{requests.push(file);if(offline)throw Error('test network offline');assert.ok(file.endsWith('?v='+manifest.version));return new Response(fs.readFileSync(path.join(root,file.split('?')[0])),{headers:{'content-type':'audio/mpeg'}});};
 function player(){const context={state:'running',destination:{},async decodeAudioData(buffer){const digest=hash(Buffer.from(buffer));assert(clips.some(c=>c.sha256===digest),'Stale or incorrect MP3 decoded');decoded.push(digest);return {duration:.1};},createBufferSource(){const s={playbackRate:{value:1},connect(){},disconnect(){},stop(){},start(){sources.push(s);queueMicrotask(()=>s.onended?.());}};return s;}};
  return create({manifest,caches,fetch:fetchFile,createContext:()=>context,createMedia:()=>null,isOnline:()=>!offline,speech:{getVoices:()=>[{name:'Local',lang:'en-US',localService:true}],cancel(){},speak:u=>{spoken.push(u.text);u.onstart?.();u.onend?.();}},Utterance:class{constructor(text){this.text=text;}},setTimeout:(fn,ms)=>setTimeout(fn,ms===GAP_MS?0:ms),clearTimeout});
 }
 return {stores,opened,requests,decoded,spoken,sources,player,setOffline:v=>offline=v};
}
test('R10 full cache is ignored; prepare fills only the new namespace using versioned URLs',async()=>{
 const h=fixture(),old=h.stores.get(oldName),before=await Promise.all([...old.values()].map(r=>r.clone().text())),p=h.player();
 assert.deepEqual(await p.prepareOffline(),{ready:true,count:41,total:41});assert.equal(h.requests.length,41);assert.ok(h.opened.every(n=>n===newName));
 assert.deepEqual(await Promise.all([...old.values()].map(r=>r.clone().text())),before);
 for(const c of clips)assert.equal(hash(Buffer.from(await h.stores.get(newName).get(c.file).clone().arrayBuffer())),c.sha256);
});
test('full old cache cannot falsely mark a partial slow cache ready while offline',async()=>{
 const h=fixture(),p=h.player();await p.prepareOffline();h.stores.get(newName).delete(manifest.clips['letter-z'].file);h.setOffline(true);
 assert.deepEqual(await h.player().prepareOffline(),{ready:false,count:40,total:41});assert.equal(h.stores.get(oldName).size,41);
});
test('fresh player uses exact slow bytes for every word, phrase and A–Z offline without network',async()=>{
 const h=fixture();await h.player().prepareOffline();h.setOffline(true);const before=h.requests.length,p=h.player();p.unlock();
 for(const c of Object.keys(manifest.clips).filter(id=>!id.startsWith('letter-')))assert.equal(await p.say(c.replace(/^(word|phrase)-/,'').replaceAll('-',' ')),true);
 assert.equal(await p.spell('ABCDEFGHIJKLMNOPQRSTUVWXYZ'),true);assert.equal(h.sources.length,41);assert.equal(new Set(h.decoded).size,41);assert.equal(h.requests.length,before);assert.equal(h.spoken.length,0);
});
test('missing new clip uses installed system voice, never a clip from the old cache',async()=>{
 const h=fixture();await h.player().prepareOffline();h.stores.get(newName).delete(manifest.clips['word-cat'].file);h.setOffline(true);const p=h.player();p.unlock();assert.equal(await p.say('cat'),true);
 assert.deepEqual(h.spoken,['cat']);assert.equal(h.sources.length,0);assert.equal(h.stores.get(oldName).size,41);
});
test('failed upgrade can retry missing files while preserving both cache namespaces',async()=>{
 const h=fixture();await h.player().prepareOffline();h.stores.get(newName).delete(manifest.clips['word-cat'].file);h.setOffline(true);assert.equal((await h.player().prepareOffline()).ready,false);
 const before=h.requests.length;h.setOffline(false);assert.equal((await h.player().prepareOffline()).ready,true);assert.equal(h.requests.length-before,1);assert.equal(h.stores.get(oldName).size,41);
});
