/* Round 11: synthesize only the ten original whole words; never rewrite letters/phrases. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),tools=path.resolve(process.env.ARCADE_AUDIO_TOOLS||path.join(root,'../audio-tools'));
const baseline=require('../audio/word-pace-baseline.json'),old=require('../audio/manifest.json');
const version='piper-ljspeech-word-pace-r11',modelSha='5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
assert.equal(hash(fs.readFileSync(path.join(tools,'en_US-ljspeech-high.onnx'))),modelSha);
assert.equal(baseline.build,'1153-r10');assert.equal(baseline.clips.length,10);
assert.deepEqual(baseline.clips.map(c=>c.word),['cat','dog','fish','apple','bee','car','egg','hat','lion','milk']);
const out=path.resolve(root,'../audio-build/word-pace-r11');fs.mkdirSync(out,{recursive:true});
const config=JSON.parse(fs.readFileSync(path.join(tools,'en_US-ljspeech-high.onnx.json'))),configFile=path.join(out,'config.json');
fs.writeFileSync(configFile,JSON.stringify({...config,espeak:{voice:'en-us'}}));
const codec=vm.createContext({console});vm.runInContext(fs.readFileSync(path.join(tools,'lame.all.js'),'utf8'),codec);
function inspect(file){const b=fs.readFileSync(file),view=new DataView(b.buffer,b.byteOffset,b.byteLength),h=codec.lamejs.WavHeader.readHeader(view);assert.equal(h.sampleRate,22050);assert.equal(h.channels,1);const pcm=new Int16Array(h.dataLen/2);let energy=0,peak=0,last=-1;for(let i=0;i<pcm.length;i++){pcm[i]=view.getInt16(h.dataOffset+2*i,true);energy+=(pcm[i]/32768)**2;peak=Math.max(peak,Math.abs(pcm[i]));if(Math.abs(pcm[i])>100)last=i;}return {pcm,seconds:pcm.length/22050,rms:Math.sqrt(energy/pcm.length),peak,quietTailSeconds:(pcm.length-last-1)/22050};}
const generated=new Map();
for(const base of baseline.clips){
  const wav=path.join(out,base.id+'.wav');let scale=Number((base.lengthScale*1.35).toFixed(3)),signal,ratio,attempt;
  for(attempt=1;attempt<=10;attempt++){
    const run=cp.spawnSync(path.join(tools,'piper-runtime/piper/piper.exe'),['--model',path.join(tools,'en_US-ljspeech-high.onnx'),'--config',configFile,'--json-input','--length_scale',String(scale),'--noise_scale','0.5','--sentence_silence','0.15'],{input:JSON.stringify({text:base.text,output_file:wav})+'\n',encoding:'utf8',windowsHide:true,timeout:120000});
    assert.equal(run.status,0,run.stderr||'Piper synthesis failed');signal=inspect(wav);
    ratio=(signal.seconds-signal.quietTailSeconds)/(base.seconds-base.quietTailSeconds);
    if(ratio>=1.30&&ratio<=1.40)break;
    scale=Number(Math.max(1.1,Math.min(3.2,scale*1.35/ratio)).toFixed(3));
  }
  assert(ratio>=1.30&&ratio<=1.40,base.id+' speech-duration target not met');
  assert(signal.quietTailSeconds>=.14&&signal.quietTailSeconds<.3);
  const enc=new codec.lamejs.Mp3Encoder(1,22050,96),parts=[];
  for(let i=0;i<signal.pcm.length;i+=1152)parts.push(Buffer.from(enc.encodeBuffer(signal.pcm.subarray(i,i+1152))));parts.push(Buffer.from(enc.flush()));
  const data=Buffer.concat(parts);delete signal.pcm;
  const record={...base,...signal,lengthScale:scale,bytes:data.length,sha256:hash(data),source:{kind:'arcade-word-pace-r11',baselineBuild:baseline.build,baselineSha256:base.sha256,sentenceSilenceSeconds:.15,noiseScale:.5,speechDurationRatio:ratio,measurement:'WAV duration minus measured quiet tail (>100 PCM magnitude), versus Round 10 manifest',attempts:attempt},previousRound10:{sha256:base.sha256,seconds:base.seconds,quietTailSeconds:base.quietTailSeconds,lengthScale:base.lengthScale}};
  assert.notEqual(record.sha256,base.sha256);generated.set(base.id,{record,data});
  console.log(JSON.stringify({word:base.word,seconds:record.seconds,speechDurationRatio:ratio,lengthScale:scale,attempts:attempt}));
}
// Commit output only when every word has passed; keep the other 31 MP3 files byte-identical.
for(const {record,data} of generated.values())fs.writeFileSync(path.join(root,record.file),data);
const clips=old.clips.map(c=>generated.get(c.id)?.record||c),manifest={...old,version,pace:'Whole words synthesized 30–40% longer in spoken duration than Round 10; letters and phrases unchanged; no playback-rate conversion',wordPaceBaselineBuild:baseline.build,clips};
fs.writeFileSync(path.join(root,'audio/manifest.json'),JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync(path.join(root,'audio-manifest.js'),'/* Generated clip index; see audio/manifest.json for provenance. */\n(function(root){root.ArcadeAudioManifest='+JSON.stringify({version,clips:Object.fromEntries(clips.map(c=>[c.id,{file:c.file+'?v='+version,seconds:c.seconds,sha256:c.sha256}]))})+';})(typeof globalThis!=="undefined"?globalThis:this);\n');
console.log('Generated 10 whole-word clips; letters and phrases retained.');
