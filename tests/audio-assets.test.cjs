const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),manifest=require('../audio/manifest.json');
test('Piper provenance and all 26 letters, 10 original words and 5 phrases are present',()=>{
 assert.equal(manifest.modelVersion,'v1.0.0');assert.equal(manifest.modelSha256,'5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a');
 assert.equal(manifest.clips.length,41);assert.equal(new Set(manifest.clips.map(c=>c.id)).size,41);
 assert.equal(manifest.clips.filter(c=>c.kind==='letter').map(c=>c.letter).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
 assert.deepEqual(manifest.clips.filter(c=>c.kind==='word').map(c=>c.word),['cat','dog','fish','apple','bee','car','egg','hat','lion','milk']);
 assert.deepEqual(manifest.clips.filter(c=>['letter-a','letter-i','letter-l'].includes(c.id)).map(c=>c.text),['ˈeɪ.','ˈaɪ.','ˈɛl.']);
});
test('all MP3s match the build hashes and contain complete MPEG2 Layer3 frames',()=>{
 for(const clip of manifest.clips){const data=fs.readFileSync(path.join(root,clip.file));assert.equal(crypto.createHash('sha256').update(data).digest('hex'),clip.sha256);let offset=0,frames=0;while(offset<data.length){const h=data.readUInt32BE(offset);assert.equal(h>>>21,2047,clip.id);assert.equal((h>>>19)&3,2,clip.id);assert.equal((h>>>17)&3,1,clip.id);const rate=[22050,24000,16000][(h>>>10)&3],bitrate=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160][(h>>>12)&15];assert.equal(rate,22050);assert.equal(bitrate,96);offset+=Math.floor(72*bitrate*1000/rate)+((h>>>9)&1);frames++;}assert.equal(offset,data.length);assert.ok(frames>4);assert.ok(clip.rms>.02&&clip.peak>1000);assert.ok(Math.abs(frames*576/22050-clip.seconds)<.15);}
});
test('HTML loads audio manifest and controller before game and only uses bundled clips',()=>{const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.ok(html.indexOf('src="audio-manifest.js')<html.indexOf('src="audio-controller.js'));assert.ok(html.indexOf('src="audio-controller.js')<html.indexOf('src="main.js'));for(const clip of manifest.clips)assert.match(clip.file,/^audio\/[a-z-]+\.mp3$/);});

test('all 28 retained imported clips preserve approved letter/phrase bytes including A/I/L',()=>{
 const source=require('../audio/approved-slow-source.json');assert.equal(source.version,'8.2.5');assert.equal(source.files.length,38);assert.equal(source.sourceManifestSha256,manifest.sourceManifestSha256);
 const imported=manifest.clips.filter(c=>c.source.kind==='approved-v825-audio');assert.equal(imported.length,28);
 for(const clip of imported){const ref=source.files.find(x=>x.arcadeId===clip.id);assert.ok(ref);assert.equal(clip.sha256,ref.sha256);assert.equal(clip.source.sha256,ref.sha256);assert.equal(clip.text.toLowerCase(),ref.text.toLowerCase());assert.equal(clip.seconds,ref.seconds);assert.notEqual(clip.sha256,clip.previousArcade.sha256);assert.ok(ref.approximateSpeechDurationRatio>=1.12&&ref.approximateSpeechDurationRatio<=1.30);}
 assert.deepEqual(imported.filter(c=>c.source.reusedApprovedSample).map(c=>c.id),['letter-a','letter-i','letter-l']);
});

test('ten whole words have longer speech with fixed short tails and traceable Round 10 baseline',()=>{
 const baseline=require('../audio/word-pace-baseline.json'),words=manifest.clips.filter(c=>c.kind==='word');
 assert.equal(words.length,10);assert.equal(baseline.commit,'146a630820543093b2cb4af6295c57cc27f1d313');
 for(const c of words){const old=baseline.clips.find(b=>b.id===c.id);assert.equal(c.text,old.text);assert.equal(c.source.kind,'arcade-word-pace-r11');assert.equal(c.source.baselineSha256,old.sha256);assert.notEqual(c.sha256,old.sha256);assert.equal(c.source.sentenceSilenceSeconds,.15);assert(c.quietTailSeconds>=.14&&c.quietTailSeconds<.3);const ratio=(c.seconds-c.quietTailSeconds)/(old.seconds-old.quietTailSeconds);assert(ratio>=1.30&&ratio<=1.40,c.id);assert.equal(ratio,c.source.speechDurationRatio);assert(c.lengthScale>old.lengthScale,c.id);}
});
test('three Arcade-only phrases were synthesized slower without a playback-rate conversion',()=>{
 const generated=manifest.clips.filter(c=>c.source.kind==='arcade-generated');assert.deepEqual(generated.map(c=>c.id),['phrase-checkpoint','phrase-treasure','phrase-excellent']);
 for(const c of generated){assert.equal(c.source.sentenceSilenceSeconds,.15);assert.ok(c.source.approximateSpeechDurationRatio>=1.12&&c.source.approximateSpeechDurationRatio<=1.30);assert.ok(c.quietTailSeconds>=.14&&c.quietTailSeconds<.3);assert.notEqual(c.sha256,c.previousArcade.sha256);}
});
test('slow cache and every HTTP URL are versioned and indexed to the exact shipped bytes',()=>{
 const vm=require('node:vm'),ctx={};vm.runInNewContext(fs.readFileSync(path.join(root,'audio-manifest.js'),'utf8'),ctx);const index=ctx.ArcadeAudioManifest;
 assert.equal(index.version,'piper-ljspeech-word-pace-r11');assert.equal(index.version,manifest.version);assert.equal(Object.keys(index.clips).length,41);
 for(const c of manifest.clips){assert.equal(index.clips[c.id].file,c.file+'?v='+manifest.version);assert.equal(index.clips[c.id].sha256,c.sha256);assert.equal(index.clips[c.id].seconds,c.seconds);}
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.ok(html.includes('audio-manifest.js?v=1153-r13'));assert.ok(!html.includes('1153-r5'));
});
