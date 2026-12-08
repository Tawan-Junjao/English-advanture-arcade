/* One cancellable queue: bundled LJSpeech first, system speech only on MP3 failure. */
(function(root,factory){
  if(typeof module==="object"&&module.exports)module.exports=factory(globalThis);
  else root.ArcadeAudio=factory(root);
})(typeof globalThis!=="undefined"?globalThis:this,function(root){
  "use strict";
  const LETTER={A:"ay",B:"bee",C:"see",D:"dee",E:"ee",F:"eff",G:"gee",H:"aitch",I:"eye",J:"jay",K:"kay",L:"ell",M:"em",N:"en",O:"oh",P:"pee",Q:"cue",R:"are",S:"ess",T:"tee",U:"you",V:"vee",W:"double you",X:"ex",Y:"why",Z:"zee"};
  const GAP_MS=350;
  function create(options={}){
    const manifest=options.manifest||root.ArcadeAudioManifest||{version:"none",clips:{}};
    const speech=options.speech===undefined?root.speechSynthesis:options.speech;
    const Utterance=options.Utterance||root.SpeechSynthesisUtterance;
    const schedule=options.setTimeout||root.setTimeout.bind(root),unschedule=options.clearTimeout||root.clearTimeout.bind(root);
    const fetchFile=options.fetch||((...args)=>root.fetch(...args));
    const cacheStorage=options.caches===undefined?root.caches:options.caches;
    const online=options.isOnline||(()=>!root.navigator||root.navigator.onLine!==false);
    const hidden=options.isHidden||(()=>!!root.document?.hidden);
    const notify=options.onStatus||(()=>{});
    const createContext=options.createContext||(()=>{const C=root.AudioContext||root.webkitAudioContext;return C?new C():null;});
    const createMedia=options.createMedia||(()=>root.Audio?new root.Audio():null);
    let generation=0,context=null,media=null,stopCurrent=null,active=false,preparing=null,resumePending=null;
    const decoded=new Map(),pendingFiles=new Map(),mediaURLs=new Map();
    const cacheName="englishAdventureV11-audio-"+manifest.version;
    function voices(){try{return (speech?.getVoices()||[]).filter(v=>/^en[-_]/i.test(v.lang)||/^en$/i.test(v.lang));}catch{return [];}}
    function cancel(){
      generation++;active=false;
      const stop=stopCurrent;stopCurrent=null;if(stop)stop();
      try{speech?.cancel();}catch{}
      notify({state:"idle"});
    }
    // Called in the gesture itself; Safari may finish resume asynchronously.
    function unlock(){
      if(hidden())return;
      try{
        if(!context||context.state==="closed"){
          context=createContext();resumePending=null;
          const owned=context;
          context?.addEventListener?.("statechange",()=>{
            if(context!==owned||!active||owned.state==="running")return;
            // Calls, Siri, background suspension: stop rather than continue a stale queue.
            cancel();notify({state:"needs-tap"});
          });
        }
        if(context&&context.state!=="running"&&!resumePending){
          const pending=Promise.resolve(context.resume()).catch(()=>{});
          resumePending=pending;
          pending.then(()=>{if(resumePending===pending)resumePending=null;});
        }
      }catch{context=null;}
      return context;
    }
    function waitForResume(){
      const pending=resumePending;
      if(!pending||context?.state==="running")return Promise.resolve();
      return new Promise(resolve=>{
        let done=false;
        const finish=()=>{if(done)return;done=true;unschedule(timer);if(stopCurrent===finish)stopCurrent=null;resolve();};
        const timer=schedule(()=>{if(resumePending===pending)resumePending=null;finish();},1500);stopCurrent=finish;
        pending.then(finish);
      });
    }
    function ensureMedia(){
      if(!media){media=createMedia();if(media){media.preload="auto";media.setAttribute?.("playsinline","");}}
      return media;
    }
    async function withMediaURL(file,response){
      if(!mediaURLs.has(file)&&root.URL?.createObjectURL){
        const blob=await response.clone().blob();
        if(!mediaURLs.has(file))mediaURLs.set(file,root.URL.createObjectURL(blob));
      }
      return response;
    }
    async function resource(file){
      if(pendingFiles.has(file))return withMediaURL(file,(await pendingFiles.get(file)).clone());
      const pending=(async()=>{
        let cache=null;
        try{cache=await cacheStorage?.open(cacheName);const hit=await cache?.match(file);if(validAudio(hit))return hit;}catch{}
        const controller=root.AbortController?new root.AbortController():null;
        const timeout=schedule(()=>controller?.abort(),12000);
        try{
          const response=await fetchFile(file,{cache:"force-cache",...(controller?{signal:controller.signal}:{})});
          if(!validAudio(response))throw Error("invalid-audio");
          if(cache)try{await cache.put(file,response.clone());}catch{}
          return response;
        }finally{unschedule(timeout);}
      })();
      pendingFiles.set(file,pending);
      try{return await withMediaURL(file,(await pending).clone());}finally{pendingFiles.delete(file);}
    }
    function validAudio(response){
      const type=response?.headers?.get("content-type")||"";
      return !!response?.ok&&(!type||/audio|octet-stream/i.test(type));
    }
    async function prepareOffline(){
      if(preparing)return preparing;
      preparing=(async()=>{
        const files=Object.values(manifest.clips).map(x=>x.file);let count=0;
        if(!cacheStorage){notify({state:"offline-unavailable",count,total:files.length});return {ready:false,count,total:files.length};}
        let cache;try{cache=await cacheStorage.open(cacheName);}catch{notify({state:"offline-unavailable",count,total:files.length});return {ready:false,count,total:files.length};}
        for(const file of files){
          try{await resource(file);if(validAudio(await cache.match(file)))count++;}catch{}
          notify({state:"offline-progress",count,total:files.length});
        }
        const ready=count===files.length&&files.length>0;
        notify({state:ready?"offline-ready":"offline-partial",count,total:files.length});
        return {ready,count,total:files.length};
      })();
      try{return await preparing;}finally{preparing=null;}
    }
    function wait(ms,token){
      return new Promise(resolve=>{
        let done=false;const finish=value=>{if(done)return;done=true;unschedule(id);if(stopCurrent===stop)stopCurrent=null;resolve(value);};
        const stop=()=>finish(false),id=schedule(()=>finish(token===generation),ms);stopCurrent=stop;
      });
    }
    function system(item,settings,token){
      // Remote voices cannot be relied on offline; installed voices can still help.
      const available=voices().filter(v=>online()||v.localService===true);
      if(!speech||!Utterance||!available.length)return Promise.resolve("unavailable");
      return new Promise(resolve=>{
        let ended=false,watchdog;
        const utterance=new Utterance(item.text);
        const voice=available.find(v=>v.name===settings.voiceName)||available.find(v=>/^en[-_]US$/i.test(v.lang)&&v.localService)||available.find(v=>/^en[-_]US$/i.test(v.lang))||available[0];
        utterance.voice=voice;utterance.lang=voice.lang||"en-US";utterance.rate=settings.rate;
        function finish(result){
          if(ended)return;ended=true;unschedule(watchdog);
          utterance.onstart=utterance.onend=utterance.onerror=null;
          if(stopCurrent===stop)stopCurrent=null;
          if(result!=="done")try{speech.cancel();}catch{}
          resolve(token===generation?result:"cancel");
        }
        const stop=()=>finish("cancel");stopCurrent=stop;
        utterance.onstart=()=>{unschedule(watchdog);watchdog=schedule(()=>finish("unavailable"),10000);};
        utterance.onend=()=>finish("done");
        utterance.onerror=()=>finish("unavailable");
        watchdog=schedule(()=>finish("unavailable"),1600);
        try{speech.speak(utterance);notify({state:"playing",engine:"system",clip:item.id});}catch{finish("unavailable");}
      });
    }
    async function mp3(item,settings,token){
      const clip=manifest.clips[item.id];
      if(!clip)return "unavailable";
      // Both playback APIs read the same validated resource/cache. This also lets
      // HTMLAudio use a cached blob after reload, without a network media request.
      let response;
      if(!decoded.has(clip.file)||context?.state!=="running"){
        try{response=await resource(clip.file);}catch{return token===generation?"unavailable":"cancel";}
      }
      if(token!==generation||hidden())return "cancel";
      await waitForResume();
      if(token!==generation||hidden())return "cancel";
      // A running context permits asynchronous decoding and consecutive letters on Safari.
      if(context?.state==="running"){
        try{
          let buffer=decoded.get(clip.file);
          if(!buffer){buffer=await context.decodeAudioData(await response.arrayBuffer());decoded.set(clip.file,buffer);}
          if(token!==generation||hidden())return "cancel";
          if(context.state!=="running")return "blocked";
          return await new Promise(resolve=>{
            const source=context.createBufferSource();source.buffer=buffer;source.playbackRate.value=settings.rate/.78;source.connect(context.destination);
            let finished=false;
            const finish=result=>{if(finished)return;finished=true;unschedule(watchdog);source.onended=null;try{source.stop();source.disconnect();}catch{}if(stopCurrent===stop)stopCurrent=null;resolve(token===generation?result:"cancel");};
            const stop=()=>finish("cancel"),watchdog=schedule(()=>finish("unavailable"),Math.max(4000,buffer.duration/(settings.rate/.78)*1000+2000));
            stopCurrent=stop;source.onended=()=>finish("done");
            try{source.start();notify({state:"playing",engine:"piper",clip:item.id});}catch{finish("unavailable");}
          });
        }catch{if(token!==generation)return "cancel";}
      }
      if(token!==generation||hidden())return "cancel";
      const player=ensureMedia();if(!player)return "unavailable";
      return new Promise(resolve=>{
        let done=false;
        const finish=result=>{
          if(done)return;done=true;unschedule(timeout);player.onended=player.onerror=null;
          try{player.pause();player.currentTime=0;}catch{}
          if(stopCurrent===stop)stopCurrent=null;resolve(token===generation?result:"cancel");
        };
        const stop=()=>finish("cancel"),timeout=schedule(()=>finish("unavailable"),12000);
        stopCurrent=stop;player.onended=()=>finish("done");player.onerror=()=>finish("unavailable");
        player.src=mediaURLs.get(clip.file)||clip.file;player.playbackRate=settings.rate/.78;
        try{const p=player.play();if(p?.catch)p.catch(e=>finish(e.name==="NotAllowedError"?"blocked":"unavailable"));notify({state:"playing",engine:"piper",clip:item.id});}catch(e){finish(e.name==="NotAllowedError"?"blocked":"unavailable");}
      });
    }
    async function run(items,settings={}){
      cancel();const token=generation;
      if(hidden()||!items.length)return false;
      settings={voiceName:"",rate:.78,...settings};
      settings.rate=Math.max(.6,Math.min(1,Number(settings.rate)||.78));active=true;
      try{
        for(let i=0;i<items.length;i++){
          if(token!==generation||hidden())return false;
          // Legacy mode=auto/piper must never bypass the new MP3-first policy.
          let result;
          try{result=await mp3(items[i],settings,token);}catch{result="unavailable";}
          if(token!==generation||hidden()||result==="cancel")return false;
          if(result!=="done"){
            const blocked=result==="blocked";
            result=await system(items[i],settings,token);
            if(blocked&&result==="unavailable")result="blocked";
          }
          if(token!==generation||result==="cancel")return false;
          if(result!=="done"){active=false;notify({state:result==="blocked"?"needs-tap":"unavailable"});return false;}
          if(i<items.length-1&&!await wait(GAP_MS,token))return false;
        }
        if(token===generation){active=false;notify({state:"finished"});}return true;
      }catch{if(token===generation){active=false;notify({state:"unavailable"});}return false;}
    }
    function say(text,settings){
      const t=String(text).trim().toLowerCase(),word="word-"+t,phrase="phrase-"+t.replaceAll(" ","-");
      return run([{id:manifest.clips[word]?word:phrase,text:t}],settings);
    }
    function spell(word,settings){
      const letters=String(word).toUpperCase();
      if(!/^[A-Z]+$/.test(letters)){cancel();notify({state:"unavailable"});return Promise.resolve(false);}
      return run([...letters].map(letter=>({id:"letter-"+letter.toLowerCase(),text:LETTER[letter]})),settings);
    }
    return {say,spell,cancel,unlock,voices,prepareOffline,get active(){return active}};
  }
  return {create,LETTER,GAP_MS};
});

