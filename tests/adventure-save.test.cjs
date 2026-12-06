const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const Store=require('../save-store.js');
function setup(seed){const raw=JSON.stringify(seed),data=new Map([[Store.KEY,raw]]),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},store=Store.create(()=>storage);return {raw,data,storage,store};}
for(const stage of [1,2,3,4,5])test('legacy stage '+stage+' upgrade preserves every field and backs up exact original once',()=>{
  const seed={...JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/legacy-v1153.json'))),stage,schemaVersion:1,audioSettings:{mode:'piper',voiceName:'',rate:.78}};
  const h=setup(seed),result=h.store.load();assert.equal(result.code,'migration-pending');
  for(const [k,v] of Object.entries(seed))assert.deepEqual(result.state[k],v,k);
  assert.equal(h.data.get(Store.KEY),h.raw);assert.ok(result.state.adventure.rewards.includes('stage1.checkpoint'));assert.ok(result.state.adventure.rewards.includes('stage1.chest'));
  assert.deepEqual(result.state.adventure.rewards.filter(x=>x.endsWith('.finish')),Array.from({length:stage-1},(_,i)=>'stage'+(i+1)+'.finish'));
  assert.ok(!result.state.adventure.rewards.some(x=>x.includes('.coin.')||x==='stage3.chest'));
  assert.equal(h.store.write(result.state).ok,true);assert.equal([...h.data].filter(([k])=>k.includes('.backup.'))[0][1],h.raw);
  const again=Store.create(()=>h.storage),loaded=again.load();assert.equal(loaded.code,'loaded');again.write(loaded.state);assert.equal([...h.data].filter(([k])=>k.includes('.backup.')).length,1);
});
test('new defaults have independent empty reward ledgers',()=>{const a=Store.defaults(),b=Store.defaults();a.adventure.rewards.push('stage1.coin.350');assert.deepEqual(b.adventure.rewards,[]);});
test('valid ledger round-trips unknown nested fields and reward IDs',()=>{
  const seed={...Store.defaults(),adventure:{version:1,run:7,rewards:['stage3.chest','future.reward'],future:{keep:true}}};const h=setup(seed),x=h.store.load();assert.equal(x.code,'loaded');h.store.write(x.state);assert.deepEqual(Store.create(()=>h.storage).load().state,seed);
});
for(const adventure of [null,[],{version:2,run:1,rewards:[]},{version:1,run:0,rewards:[]},{version:1,run:1,rewards:null},{version:1,run:1,rewards:[null]}])test('invalid or future ledger is protected: '+JSON.stringify(adventure),()=>{
  const h=setup({...Store.defaults(),coins:99,adventure}),x=h.store.load();assert.equal(x.ok,false);assert.equal(h.store.write(x.state).ok,false);assert.equal(h.data.get(Store.KEY),h.raw);
});
test('duplicate reward IDs normalize only after original is backed up',()=>{
  const h=setup({...Store.defaults(),adventure:{version:1,run:1,rewards:['stage1.chest','stage1.chest']}}),x=h.store.load();assert.deepEqual(x.state.adventure.rewards,['stage1.chest']);assert.equal(h.data.get(Store.KEY),h.raw);h.store.write(x.state);assert.ok([...h.data].some(([k,v])=>k.includes('.backup.')&&v===h.raw));
});
