const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const repo=path.join(__dirname,'..'),source=fs.readFileSync(path.join(repo,'service-worker.js'),'utf8'),manifest=require('../offline-manifest.json'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const scope='https://arcade.test/English-advanture-arcade/';
function worker(options={}){
 const stores=options.stores||new Map(),events={},requests=[],posts=[];let offline=false,claim=0,quota=false,cacheDenied=false;
 const cacheApi={open:async name=>{if(cacheDenied)throw Error('storage denied');if(!stores.has(name))stores.set(name,new Map());const map=stores.get(name);return {match:async url=>map.get(String(url))?.clone(),put:async(url,res)=>{if(quota)throw Error('quota');map.set(String(url),res.clone());}};}};
 const network=async url=>{requests.push(String(url));if(offline)throw Error('offline');const file=manifest.files.find(x=>new URL(x.url,scope).href===String(url));if(!file)throw Error('unexpected URL');if(options.fail?.(file))return new Response('not found',{status:404});if(options.html?.(file))return new Response('<html>error</html>',{headers:{'content-type':'text/html'}});const body=fs.readFileSync(path.join(repo,file.url.split('?')[0]));return new Response(options.corrupt?.(file)?Buffer.from('bad bytes'):body,{headers:{'content-type':options.mime?.(file)||(file.type==='javascript'?'application/javascript':file.type)}});};
 const context={URL,Response,Headers,AbortController,setTimeout,clearTimeout,crypto:crypto.webcrypto,caches:cacheApi,fetch:network,self:{registration:{scope},clients:{claim:async()=>claim++,matchAll:async()=>[{url:scope,postMessage:msg=>posts.push(msg)}]},addEventListener:(name,handler)=>events[name]=handler}};
 vm.runInNewContext(options.next?source.replaceAll(manifest.release,manifest.release+'-next'):source,context);
 async function event(name){let result;events[name]({waitUntil:p=>result=p});return result;}
 async function message(type){let result,answer;events.message({data:{type},source:{url:scope},ports:[{postMessage:x=>answer=x}],waitUntil:p=>result=p});await result;return JSON.parse(JSON.stringify(answer));}
 async function fetchPage(relative,opts={}){let result;events.fetch({request:{url:new URL(relative,scope).href,method:opts.method||'GET',mode:opts.navigate?'navigate':'cors',headers:new Headers(opts.range?{range:opts.range}:{})},respondWith:p=>result=p});return result;}
 return {stores,requests,posts,event,message,fetchPage,setOffline:v=>offline=v,setQuota:v=>quota=v,setCacheDenied:v=>cacheDenied=v,get claims(){return claim;},get cache(){return [...stores.entries()].find(([k])=>k.includes('shell:')&&k.endsWith(options.next?manifest.release+'-next':manifest.release))?.[1];}};
}

test('offline manifest pins all runtime scripts, thirteen pictures and 41 unchanged slow MP3s',()=>{
 assert.equal(manifest.files.length,64);assert.equal(new Set(manifest.files.map(f=>f.url)).size,64);
 for(const f of manifest.files){const b=fs.readFileSync(path.join(repo,f.url.split('?')[0]));assert.equal(b.length,f.bytes);assert.equal(hash(b),f.sha256);assert.ok(!f.url.includes('://'));}
 assert.equal(manifest.files.filter(f=>f.type==='image/png').length,13);assert.equal(manifest.files.filter(f=>f.type==='audio/mpeg').length,41);
 for(const clip of require('../audio/manifest.json').clips)assert.equal(manifest.files.find(f=>f.url.split('?')[0]===clip.file).sha256,clip.sha256);
 const html=fs.readFileSync(path.join(repo,'index.html'),'utf8');assert(!html.includes('cdn.jsdelivr.net'));assert(html.includes('vendor/phaser-3.90.0.min.js'));assert(html.includes('<main hidden>'));assert(html.includes('retryLoad'));
 for(const m of html.matchAll(/(?:src|href)="([^"?]+(?:\?[^" ]*)?)"/g))assert(manifest.files.some(f=>f.url===m[1]),m[1]);
});
test('bundled Phaser is pinned to 3.90.0 with verified artifact hash and MIT license',()=>{
 const p=require('../vendor/phaser-provenance.json');assert.equal(p.version,'3.90.0');assert.equal(hash(fs.readFileSync(path.join(repo,'vendor/phaser-3.90.0.min.js'))),p.sha256);assert.match(fs.readFileSync(path.join(repo,'vendor/PHASER-LICENSE.md'),'utf8'),/MIT License/);assert(p.integrity.startsWith('sha512-'));
});
test('install caches every exact byte before activation and keeps unrelated/legacy caches',async()=>{
 const stores=new Map([['englishAdventureV11-audio-piper-ljspeech-word-pace-r11',new Map([['legacy','preserve']])],['v8-own-cache',new Map([['x','keep']])]]),w=worker({stores});await w.event('install');assert.equal(w.requests.length,64);assert.equal(w.claims,0);assert.equal((await w.message('STATUS')).ready,true);await w.event('activate');assert.equal(w.claims,1);assert.equal(stores.get('v8-own-cache').get('x'),'keep');assert.equal(stores.get('englishAdventureV11-audio-piper-ljspeech-word-pace-r11').get('legacy'),'preserve');
});
test('all 64 resources load from a new worker instance with network unavailable',async()=>{
 const first=worker();await first.event('install');const fresh=worker({stores:first.stores});fresh.setOffline(true);
 for(const f of manifest.files){const res=await fresh.fetchPage(f.url);assert.equal(res.status,200,f.url);assert.equal(hash(Buffer.from(await res.arrayBuffer())),f.sha256);}
 assert.equal(fresh.requests.length,0);assert.equal((await fresh.message('STATUS')).count,64);
});
test('root and index navigations with query return complete cached HTML offline',async()=>{
 const w=worker();await w.event('install');w.setOffline(true);
 for(const url of ['./','./?from=home','index.html?launch=1']){const res=await w.fetchPage(url,{navigate:true});assert.equal(res.status,200);assert.match(await res.text(),/boot-loader.js/);}
});
test('worker does not intercept another game, test pages, wrong versions, remote URLs or POST',async()=>{
 const w=worker();for(const [url,opts]of [['../English-Advanture/v8.2.5/',{navigate:true}],['tests/audio-round6-manual.html',{navigate:true}],['main.js?v=another',{}],['https://other.test/index.html',{navigate:true}],['index.html',{method:'POST'}]])assert.equal(await w.fetchPage(url,opts),undefined);assert.equal(w.requests.length,0);
});
for(const kind of ['fail','html','corrupt'])test(kind+' image blocks install/readiness and retry repairs only the missing file',async()=>{
 let broken=true;const w=worker({[kind]:f=>broken&&f.url==='heroes.png'});await assert.rejects(w.event('install'),/incomplete/);assert.equal(w.claims,0);assert.equal((await w.message('STATUS')).count,63);const before=w.requests.length;broken=false;await w.event('install');assert.equal(w.requests.length-before,1);assert.equal((await w.message('STATUS')).ready,true);
});
test('failed new-version install leaves a complete old-version cache usable offline',async()=>{
 const old=worker();await old.event('install');const snapshot=[...old.cache.keys()];const newer=worker({stores:old.stores,next:true,fail:f=>f.url==='vendor/phaser-3.90.0.min.js'});await assert.rejects(newer.event('install'));assert.deepEqual([...old.cache.keys()],snapshot);old.setOffline(true);assert.equal((await old.fetchPage('index.html',{navigate:true})).status,200);assert.equal((await old.message('STATUS')).ready,true);assert.equal((await newer.message('STATUS')).ready,false);assert(!source.includes('skipWaiting('));assert(!source.includes('caches.delete('));
});
test('evicted or corrupted cached resource cannot report ready or return stale bytes',async()=>{
 const w=worker();await w.event('install');w.cache.set(new URL('heroes.png',scope).href,new Response('corrupt',{headers:{'content-type':'image/png'}}));w.setOffline(true);assert.equal((await w.message('STATUS')).count,63);assert.equal((await w.fetchPage('heroes.png')).status,503);assert.equal((await w.message('PREPARE')).ready,false);w.setOffline(false);assert.equal((await w.message('PREPARE')).ready,true);
});
test('incomplete offline navigation provides recoverable Thai error without altering save',async()=>{
 const w=worker();w.setOffline(true);const res=await w.fetchPage('./',{navigate:true});assert.equal(res.status,503);assert.match(await res.text(),/ข้อมูลที่บันทึกไว้ยังอยู่/);assert(!/localStorage[.\[]/.test(source));assert(!source.includes('indexedDB'));assert(!source.includes('unregister('));
});
test('storage quota cannot report ready and does not prevent valid network resources',async()=>{
 const w=worker();w.setQuota(true);await assert.rejects(w.event('install'));assert.equal((await w.message('STATUS')).ready,false);assert.equal((await w.fetchPage('heroes.png')).status,200);w.setCacheDenied(true);assert.equal((await w.fetchPage('vendor/phaser-3.90.0.min.js')).status,200);
});
test('cached MP3 supports byte ranges and suffix ranges without network',async()=>{
 const w=worker();await w.event('install');w.setOffline(true);const file=manifest.files.find(f=>f.type==='audio/mpeg'),bytes=fs.readFileSync(path.join(repo,file.url.split('?')[0]));
 for(const [range,start,end]of [['bytes=0-99',0,100],['bytes=100-',100,bytes.length],['bytes=-20',bytes.length-20,bytes.length]]){const res=await w.fetchPage(file.url,{range});assert.equal(res.status,206);assert.equal(res.headers.get('content-range'),`bytes ${start}-${end-1}/${bytes.length}`);assert.deepEqual(Buffer.from(await res.arrayBuffer()),bytes.subarray(start,end));}
 assert.equal((await w.fetchPage(file.url,{range:'bytes=999999-'})).status,416);assert.equal((await w.fetchPage(file.url,{range:'bytes=0-2,5-7'})).status,416);
});
test('parallel preparation coalesces and a completed recheck downloads no resources',async()=>{
 const w=worker();await Promise.all([w.message('PREPARE'),w.message('PREPARE')]);assert.equal(w.requests.length,64);await w.message('PREPARE');assert.equal(w.requests.length,64);
});

function sceneFixture(){
 const callbacks={},events={},notices=[],timers=new Map();let stopped=false;
 const context={setTimeout:f=>{timers.set(1,f);return 1;},clearTimeout:id=>timers.delete(id),ArcadeLoader:{progress:t=>notices.push(['progress',t]),complete:()=>notices.push(['complete']),fail:t=>notices.push(['fail',t])}};
 vm.runInNewContext(fs.readFileSync(path.join(repo,'scene-loader.js'),'utf8'),context);
 const scene={load:{on:(n,f)=>callbacks[n]=f,once:(n,f)=>callbacks[n]=f,off:n=>delete callbacks[n]},events:{once:(n,f)=>events[n]=f},textures:{exists:()=>true},scene:{stop:()=>stopped=true}};
 return {loader:context.ArcadeSceneLoader,scene,callbacks,events,notices,timers,get stopped(){return stopped;}};
}
test('Phaser loaderror prevents scene creation even after complete',()=>{const h=sceneFixture();h.loader.watch(h.scene);h.callbacks.loaderror();h.callbacks.complete();assert.equal(h.loader.ready(h.scene,['heroes']),false);assert(h.stopped);assert.equal(h.timers.size,0);});
test('missing texture blocks create without relying on loaderror',()=>{const h=sceneFixture();h.loader.watch(h.scene);h.scene.textures.exists=()=>false;assert.equal(h.loader.ready(h.scene,['heroes']),false);assert(h.stopped);});
test('scene load timeout is recoverable and shutdown removes callbacks',()=>{const h=sceneFixture();h.loader.watch(h.scene);h.timers.get(1)();assert.equal(h.loader.ready(h.scene,['heroes']),false);h.events.shutdown();assert.equal(h.timers.size,0);assert.deepEqual(Object.keys(h.callbacks),[]);});
test('complete texture set allows scene and dismisses loading UI',()=>{const h=sceneFixture();h.loader.watch(h.scene);h.callbacks.complete();assert.equal(h.loader.ready(h.scene,['heroes']),true);assert(!h.stopped);assert.equal(h.notices.at(-1)[0],'complete');});

for(const mime of ['audio/mp3','Audio/MP3; charset=binary','audio/mpeg'])test('Pages MP3 media type '+mime+' installs 64 files and serves them offline',async()=>{
 const w=worker({mime:f=>f.type==='audio/mpeg'?mime:null});await w.event('install');assert.equal((await w.message('STATUS')).count,64);w.setOffline(true);
 for(const f of manifest.files.filter(x=>x.type==='audio/mpeg')){const res=await w.fetchPage(f.url);assert.equal(res.status,200);assert.equal(hash(Buffer.from(await res.arrayBuffer())),f.sha256);}
 const clip=manifest.files.find(f=>f.type==='audio/mpeg');assert.equal((await w.fetchPage(clip.url,{range:'bytes=0-99'})).status,206);
});
test('Pages MP3 alias still rejects corrupt bytes and deceptive media types',async()=>{
 for(const options of [{mime:f=>f.type==='audio/mpeg'?'audio/mp3':null,corrupt:f=>f.type==='audio/mpeg'},{mime:f=>f.type==='audio/mpeg'?'audio/mp3-malicious':null},{mime:f=>f.type==='audio/mpeg'?'text/html':null}]){
  const w=worker(options);await assert.rejects(w.event('install'),/incomplete/);assert.equal((await w.message('STATUS')).count,23);assert.equal((await w.message('STATUS')).ready,false);
 }
});
