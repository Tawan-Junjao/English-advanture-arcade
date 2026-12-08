const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const repo=path.join(__dirname,'..'),tick=()=>new Promise(resolve=>setImmediate(resolve));
async function boot(options={}){
 const els={loadScreen:{hidden:false},loadMessage:{textContent:''},retryLoad:{hidden:false},gameStyle:{sheet:{}}},main={hidden:true},loaded=[];let started=0,reloaded=0;
 const root={document:{getElementById:id=>els[id],querySelector:()=>main,querySelectorAll:()=>['vendor/phaser-3.90.0.min.js','save-store.js','audio-manifest.js','audio-controller.js','scene-loader.js','offline-client.js','main.js'].map(src=>({dataset:{src}})),createElement:()=>({}),head:{appendChild:el=>{
   loaded.push(el.src);queueMicrotask(()=>{if(options.scriptFailure===el.src){el.onerror();return;}
   if(el.src.startsWith('vendor/'))root.Phaser={VERSION:options.wrongVersion?'4.0.0':'3.90.0'};
   if(el.src==='save-store.js')root.ArcadeSaveStore={};if(el.src==='audio-controller.js')root.ArcadeAudio={};if(el.src==='scene-loader.js')root.ArcadeSceneLoader={};if(el.src==='main.js'&&!options.mainFailure)root.ArcadeGameReady=true;el.onload();});
 }}},setTimeout,clearTimeout,location:{reload:()=>reloaded++},ArcadeOffline:{start:()=>started++},Image:class{constructor(){this.naturalWidth=100;}set src(url){queueMicrotask(()=>options.imageFailure===url?this.onerror():this.onload());}}};
 Object.defineProperty(root,'localStorage',{get(){throw Error('Loader must never access save');}});
 vm.runInNewContext(fs.readFileSync(path.join(repo,'boot-loader.js'),'utf8'),{window:root});for(let i=0;i<10;i++)await tick();return {els,main,loaded,get started(){return started;},get reloaded(){return reloaded;}};
}
test('boot loads bundled Phaser and pictures before enabling main and offline preparation',async()=>{const h=await boot();assert.equal(h.main.hidden,false);assert.equal(h.els.loadScreen.hidden,true);assert.equal(h.loaded.at(-1),'main.js');assert.equal(h.started,1);});
for(const failure of ['vendor/phaser-3.90.0.min.js','audio-controller.js'])test(failure+' load failure presents retry and never enables gameplay',async()=>{const h=await boot({scriptFailure:failure});assert(h.main.hidden);assert(!h.els.loadScreen.hidden);assert(!h.els.retryLoad.hidden);assert(!h.loaded.includes('main.js'));h.els.retryLoad.onclick();assert.equal(h.reloaded,1);});
test('wrong Phaser version blocks main instead of silently using another engine',async()=>{const h=await boot({wrongVersion:true});assert(!h.loaded.includes('main.js'));assert.match(h.els.loadMessage.textContent,/ส่วนประกอบเกมยังไม่ครบ/);});
test('missing picture blocks main and preserves a useful retry message',async()=>{const h=await boot({imageFailure:'heroes.png'});assert(!h.loaded.includes('main.js'));assert.match(h.els.loadMessage.textContent,/โหลดภาพไม่สำเร็จ/);assert.equal(h.started,0);});
test('script loaded but main did not initialize is reported as a startup error',async()=>{const h=await boot({mainFailure:true});assert(h.main.hidden);assert.match(h.els.loadMessage.textContent,/เริ่มเกมไม่สำเร็จ/);assert.equal(h.started,0);});

async function client(options={}){
 const els={offlineGameStatus:{textContent:''},prepareGame:{disabled:false}},requests=[],full={build:'1153-r8p1',ready:true,count:61,total:61};
 const active={state:'activated',postMessage:(message,ports)=>{requests.push(message.type);ports[0].postMessage(message.type==='PREPARE'?(options.partial?{...full,ready:false,count:60}:full):(options.wrongBuild?{...full,build:'old'}:full));}};
 const reg={active,...(options.waiting?{waiting:active}:{})},root={isSecureContext:!options.insecure,caches:{},document:{getElementById:id=>els[id]},setTimeout,clearTimeout,navigator:{serviceWorker:{controller:active,register:async(url,settings)=>{assert.equal(url,'./service-worker.js');assert.equal(settings.scope,'./');if(options.reject)throw Error('registration failed');return reg;},addEventListener(){}}},MessageChannel:class{constructor(){this.port1={close(){}};this.port2={postMessage:data=>queueMicrotask(()=>this.port1.onmessage({data}))};}}};
 Object.defineProperty(root,'localStorage',{get(){throw Error('Offline setup must never access save');}});
 vm.runInNewContext(fs.readFileSync(path.join(repo,'offline-client.js'),'utf8'),{window:root,Date});await root.ArcadeOffline.prepare();return {els,requests};
}
test('complete worker and controlled page report ready with no player save access',async()=>{const h=await client();assert.match(h.els.offlineGameStatus.textContent,/พร้อมเปิดออฟไลน์ครบ 61/);assert.deepEqual(h.requests,['PREPARE','STATUS']);assert.equal(h.els.prepareGame.disabled,false);});
test('unsupported insecure origin explains offline unavailable and does not claim readiness',async()=>{const h=await client({insecure:true});assert.match(h.els.offlineGameStatus.textContent,/HTTPS/);assert.equal(h.requests.length,0);});
test('registration failure keeps online play available and offers retry',async()=>{const h=await client({reject:true});assert.match(h.els.offlineGameStatus.textContent,/ยังเตรียมเกมออฟไลน์ไม่สำเร็จ/);assert.equal(h.els.prepareGame.disabled,false);});
test('partial installation does not report ready',async()=>{const h=await client({partial:true});assert.match(h.els.offlineGameStatus.textContent,/60\/61/);assert.deepEqual(h.requests,['PREPARE']);});
test('waiting update never forces activation or reload in an open game',async()=>{const h=await client({waiting:true});assert.match(h.els.offlineGameStatus.textContent,/ปิดแท็บเกมทั้งหมด/);assert.equal(h.requests.length,0);});
test('another build controlling the page cannot report this build ready',async()=>{const h=await client({wrongBuild:true});assert.match(h.els.offlineGameStatus.textContent,/ยังเตรียมเกมไม่ครบ/);});
