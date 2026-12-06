/* Additive V11 save migration. The original key and vocabulary IDs stay unchanged. */
(function(root,factory){
  if(typeof module==="object"&&module.exports)module.exports=factory();
  else root.ArcadeSaveStore=factory();
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const KEY="englishAdventureV11",VERSION=1,RESET_BACKUP=KEY+".beforeReset";
  const counters=["coins","stars","words","reviewCorrect","reviewTotal","gateCorrect","gateWrong","monsterWins","monsterLosses","chestsOpened"];
  const defaults=()=>({coins:0,stars:0,words:0,character:"boy",unlocked:[],mastery:{},reviewCorrect:0,reviewTotal:0,gateCorrect:0,gateWrong:0,monsterWins:0,monsterLosses:0,lastPlayed:"",checkpointReached:false,chestsOpened:0,stage:1,schemaVersion:VERSION,adventure:{version:1,run:1,rewards:[]}});
  const record=value=>value!==null&&typeof value==="object"&&!Array.isArray(value);
  function number(value,fallback=0){
    if(typeof value==="string"&&/^\d+(\.\d+)?$/.test(value.trim()))value=Number(value);
    return typeof value==="number"&&Number.isFinite(value)&&value>=0?value:fallback;
  }
  function decode(raw){
    const input=JSON.parse(raw);
    if(!record(input))throw new Error("invalid-save");
    if(input.schemaVersion!==undefined&&input.schemaVersion!==0&&input.schemaVersion!==VERSION)throw new Error("unsupported-version");
    const state={...defaults(),...input};
    counters.forEach(key=>state[key]=Math.min(Number.MAX_SAFE_INTEGER,Math.floor(number(input[key]))));
    state.reviewTotal=Math.max(state.reviewTotal,state.reviewCorrect);
    state.character=input.character==="girl"?"girl":"boy";
    state.unlocked=Array.isArray(input.unlocked)?[...new Set(input.unlocked.filter(word=>typeof word==="string"&&word.length>0))]:[];
    state.mastery=Object.fromEntries(Object.entries(record(input.mastery)?input.mastery:{}).map(([word,value])=>[word,Math.min(100,number(value))]));
    state.checkpointReached=input.checkpointReached===true;
    state.stage=Math.max(1,Math.min(5,Math.floor(number(input.stage,1))));
    state.lastPlayed=typeof input.lastPlayed==="string"&&Number.isFinite(Date.parse(input.lastPlayed))?input.lastPlayed:"";
    if(input.adventure===undefined){
      // Old saves never recorded individual coins or the cave chest. Infer only
      // rewards proven by old fields; do not invent deductions from saved totals.
      const rewards=[];
      if(state.checkpointReached)rewards.push("stage1.checkpoint");
      if(state.chestsOpened>0)rewards.push("stage1.chest");
      for(let stage=1;stage<state.stage;stage++)rewards.push("stage"+stage+".finish");
      state.adventure={version:1,run:1,rewards};
    }else{
      const adventure=input.adventure;
      if(!record(adventure))throw new Error("invalid-save");
      if(adventure.version!==1)throw new Error("unsupported-version");
      if(!Number.isSafeInteger(adventure.run)||adventure.run<1||!Array.isArray(adventure.rewards)||adventure.rewards.some(id=>typeof id!=="string"||!id))throw new Error("invalid-save");
      state.adventure={...adventure,rewards:[...new Set(adventure.rewards)]};
    }
    state.schemaVersion=VERSION;
    return {state,needsBackup:JSON.stringify(input)!==JSON.stringify(state)};
  }
  function create(getStorage){
    let observedRaw=null,readable=false,protectedSave=false,needsBackup=false;
    let problem="",backupKey=null;
    const fail=(code)=>({ok:false,code,backupKey});
    function load(){
      try{observedRaw=getStorage().getItem(KEY);readable=true;}
      catch{readable=false;protectedSave=true;problem="read-failed";return {state:defaults(),...fail(problem)};}
      if(observedRaw===null){protectedSave=false;needsBackup=false;problem="";return {ok:true,state:defaults(),code:"new"};}
      try{
        const parsed=decode(observedRaw);
        protectedSave=false;needsBackup=parsed.needsBackup;problem="";
        return {ok:true,state:parsed.state,code:needsBackup?"migration-pending":"loaded"};
      }catch(error){
        protectedSave=true;problem=error.message==="unsupported-version"?"unsupported-version":"invalid-save";
        return {state:defaults(),...fail(problem)};
      }
    }
    function snapshot(raw,reason){
      if(raw===null)return null;
      const storage=getStorage(),prefix=KEY+".backup."+reason+"."+Date.now();
      let key=prefix,index=0;
      while(storage.getItem(key)!==null)key=prefix+"."+(++index);
      storage.setItem(key,raw);
      if(storage.getItem(key)!==raw)throw new Error("backup-failed");
      backupKey=key;
      return key;
    }
    function checkCurrent(){
      if(!readable)throw new Error("read-failed");
      if(getStorage().getItem(KEY)!==observedRaw)throw new Error("save-conflict");
    }
    function commit(state){
      const raw=JSON.stringify({...state,schemaVersion:VERSION});
      getStorage().setItem(KEY,raw);
      observedRaw=raw;needsBackup=false;protectedSave=false;problem="";
      return {ok:true,backupKey};
    }
    function write(state){
      if(protectedSave)return fail(problem);
      try{
        checkCurrent();
        if(needsBackup){snapshot(observedRaw,"upgrade");needsBackup=false;}
        return commit(state);
      }catch(error){return fail(error.message==="save-conflict"?"save-conflict":"write-failed");}
    }
    function reset(){
      try{
        checkCurrent();
        // Even a malformed original is archived before an explicitly confirmed reset.
        if(observedRaw!==null){
          const key=snapshot(observedRaw,"reset");
          getStorage().setItem(RESET_BACKUP,key);
        }
        const state=defaults(),result=commit(state);
        return {...result,state};
      }catch(error){return fail(error.message==="save-conflict"?"save-conflict":"reset-failed");}
    }
    function canRestore(){
      try{return !!getStorage().getItem(RESET_BACKUP);}catch{return false;}
    }
    function restore(){
      try{
        checkCurrent();
        const key=getStorage().getItem(RESET_BACKUP),raw=key&&getStorage().getItem(key);
        if(raw===null||!key)return fail("no-backup");
        const parsed=decode(raw);
        snapshot(observedRaw,"before-restore");
        const result=commit(parsed.state);
        return {...result,state:parsed.state};
      }catch(error){return fail(error.message==="save-conflict"?"save-conflict":"restore-failed");}
    }
    return {load,write,reset,restore,canRestore};
  }
  return {KEY,VERSION,RESET_BACKUP,defaults,decode,create};
});
