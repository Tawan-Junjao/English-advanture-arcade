/* Build-time only. Import approved audio bytes; generate only Arcade-specific phrases. */
throw new Error('Historical Round 6 importer is disabled: use generate-audio.cjs to preserve the Round 11 whole-word pace.');
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const repo=path.resolve(__dirname,'..'),out=path.join(repo,'audio');
const toolDir=path.resolve(process.env.ARCADE_AUDIO_TOOLS||path.join(repo,'../audio-tools'));
const approvedDir=process.env.ARCADE_APPROVED_AUDIO_DIR,approvedManifestPath=process.env.ARCADE_APPROVED_AUDIO_MANIFEST;
assert(approvedDir&&approvedManifestPath,'Set ARCADE_APPROVED_AUDIO_DIR and ARCADE_APPROVED_AUDIO_MANIFEST to read-only approved V8.2.5 audio sources. No game source is used.');
const VERSION='piper-ljspeech-slow-r6',MODEL_SHA='5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const sourceBytes=fs.readFileSync(approvedManifestPath),source=JSON.parse(sourceBytes),old=JSON.parse(fs.readFileSync(path.join(out,'manifest.json'),'utf8'));
assert.equal(source.version,'8.2.5');assert.equal(source.modelSha256,MODEL_SHA);assert(source.userApprovedSlowerSample);assert.equal(hash(fs.readFileSync(path.join(toolDir,'en_US-ljspeech-high.onnx'))),MODEL_SHA);
// Tool/model inputs are read-only, even when an alternate tool directory is used.
const wavDir=path.resolve(repo,'../audio-build/slow-r6-wav');fs.mkdirSync(wavDir,{recursive:true});
const modelConfig=JSON.parse(fs.readFileSync(path.join(toolDir,'en_US-ljspeech-high.onnx.json'),'utf8'));
const configFile=path.join(wavDir,'config.json');fs.writeFileSync(configFile,JSON.stringify({...modelConfig,espeak:{voice:'en-us'}}));
const codec=vm.createContext({console});vm.runInContext(fs.readFileSync(path.join(toolDir,'lame.all.js'),'utf8'),codec);
const files=new Map(source.files.map(x=>[x.name,x])),pending=[],references=[];
function previous(clip){return clip.previousArcade||{sha256:clip.sha256,seconds:clip.seconds};}
function wavInfo(file){
 const b=fs.readFileSync(file),v=new DataView(b.buffer,b.byteOffset,b.byteLength),h=codec.lamejs.WavHeader.readHeader(v);
 assert.equal(h.sampleRate,22050);assert.equal(h.channels,1);const pcm=new Int16Array(h.dataLen/2);let energy=0,peak=0,lastLoud=-1;
 for(let n=0;n<pcm.length;n++){pcm[n]=v.getInt16(h.dataOffset+n*2,true);energy+=(pcm[n]/32768)**2;peak=Math.max(peak,Math.abs(pcm[n]));if(Math.abs(pcm[n])>100)lastLoud=n;}
 return {pcm,seconds:pcm.length/h.sampleRate,rms:Math.sqrt(energy/pcm.length),peak,quietTailSeconds:(pcm.length-lastLoud-1)/h.sampleRate};
}
function generate(clip){
 const baseline=previous(clip),min=1.12,max=1.30,target=1.22,tail=.15,wav=path.join(wavDir,clip.id+'.wav');let scale=1.35,signal,ratio,attempt;
 for(attempt=1;attempt<=8;attempt++){
  const result=cp.spawnSync(path.join(toolDir,'piper-runtime/piper/piper.exe'),['--model',path.join(toolDir,'en_US-ljspeech-high.onnx'),'--config',configFile,'--json-input','--length_scale',String(scale),'--noise_scale','0.5','--sentence_silence',String(tail)],{input:JSON.stringify({text:clip.text,output_file:wav})+'\n',encoding:'utf8',windowsHide:true,timeout:120000});
  if(result.status!==0)throw Error(result.stderr||'Piper failed');signal=wavInfo(wav);ratio=(signal.seconds-tail)/(baseline.seconds-tail);
  if(ratio>=min&&ratio<=max)break;
  scale=Math.round(Math.max(1.1,Math.min(1.9,scale*target/ratio))*1000)/1000;
 }
 assert(ratio>=min&&ratio<=max,clip.id+' did not meet speech duration range');
 const enc=new codec.lamejs.Mp3Encoder(1,22050,96),parts=[];
 for(let n=0;n<signal.pcm.length;n+=1152)parts.push(Buffer.from(enc.encodeBuffer(signal.pcm.subarray(n,n+1152))));parts.push(Buffer.from(enc.flush()));
 const data=Buffer.concat(parts);delete signal.pcm;
 return {data,metadata:{...signal,lengthScale:scale,source:{kind:'arcade-generated',sentenceSilenceSeconds:tail,noiseScale:.5,attempts:attempt,approximateSpeechDurationRatio:ratio,comparison:'Arcade Round 5 WAV duration minus 0.15s fixed tail'}}};
}
for(const clip of old.clips){
 const name=clip.kind==='letter'?'letters_'+clip.letter.toLowerCase()+'.mp3':clip.kind==='word'?'words_'+clip.word+'.mp3':'ui_'+clip.phrase.replaceAll(' ','-')+'.mp3';
 const approved=files.get(name);let data,metadata;
 if(approved){
  assert.equal(approved.text.toLowerCase(),clip.text.toLowerCase(),clip.id+' text mismatch');
  data=fs.readFileSync(path.join(approvedDir,name));assert.equal(hash(data),approved.sha256,name+' hash mismatch');assert.equal(data.length,approved.bytes);
  metadata={seconds:approved.seconds,rms:approved.signal.rms/32768,peak:approved.signal.peak,quietTailSeconds:approved.signal.quietTailSeconds,lengthScale:approved.lengthScale,
   source:{kind:'approved-v825-audio',name,sha256:approved.sha256,reusedApprovedSample:approved.reusedApprovedSample,approximateSpeechDurationRatio:approved.approximateSpeechDurationRatio,comparison:'V8.2.4 WAV duration minus 0.15s fixed tail'}};
  references.push({...approved,arcadeId:clip.id});
 }else{assert.equal(clip.kind,'phrase','Missing approved word/letter: '+clip.id);({data,metadata}=generate(clip));}
 const base={id:clip.id,text:clip.text,kind:clip.kind,...(clip.letter?{letter:clip.letter}:{}),...(clip.word?{word:clip.word}:{}),...(clip.phrase?{phrase:clip.phrase}:{})};
 const record={...base,file:'audio/'+clip.id+'.mp3',...metadata,bytes:data.length,sha256:hash(data),previousArcade:previous(clip)};
 assert.notEqual(record.sha256,record.previousArcade.sha256,clip.id+' unchanged');pending.push({record,data});
}
assert.equal(pending.length,41);assert.equal(references.length,38);
assert.deepEqual(references.filter(x=>x.reusedApprovedSample).map(x=>x.arcadeId),['letter-a','letter-i','letter-l','word-cat','word-apple']);
// Write only after all imported bytes and generated signals have passed checks.
for(const {record,data} of pending)fs.writeFileSync(path.join(repo,record.file),data);
const clips=pending.map(x=>x.record),manifest={version:VERSION,voice:'Piper en_US-ljspeech-high',modelVersion:'v1.0.0',modelSha256:MODEL_SHA,modelUrl:old.modelUrl,sampleRate:22050,bitrateKbps:96,noiseScale:.5,sentenceSilenceSeconds:.15,pace:'user-approved slower LJSpeech; no playback-rate or silence-only conversion',sourceManifestSha256:hash(sourceBytes),clips};
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync(path.join(out,'approved-slow-source.json'),JSON.stringify({version:source.version,sourceManifestSha256:hash(sourceBytes),publishedCommit:'023e6e821e4d4dbb57753ce9ade12c2d03ea9a8e',modelSha256:source.modelSha256,acceptedSpeechDurationRatio:source.acceptedSpeechDurationRatio,sentenceSilenceSeconds:source.sentenceSilenceSeconds,durationNote:source.durationNote,files:references},null,2)+'\n');
// Both Cache Storage name and HTTP request URL change. Keep disk filenames stable.
fs.writeFileSync(path.join(repo,'audio-manifest.js'),'/* Generated clip index; see audio/manifest.json for provenance. */\n(function(root){root.ArcadeAudioManifest='+JSON.stringify({version:VERSION,clips:Object.fromEntries(clips.map(x=>[x.id,{file:x.file+'?v='+VERSION,seconds:x.seconds,sha256:x.sha256}]))})+';})(typeof globalThis!=="undefined"?globalThis:this);\n');
console.log(JSON.stringify({clips:clips.length,imported:references.length,approvedSamples:references.filter(x=>x.reusedApprovedSample).length,generated:clips.filter(x=>x.source.kind==='arcade-generated').map(x=>({id:x.id,scale:x.lengthScale,seconds:x.seconds,ratio:x.source.approximateSpeechDurationRatio})),bytes:clips.reduce((n,x)=>n+x.bytes,0),cacheVersion:VERSION},null,2));
