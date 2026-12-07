/* App-only scope. No localStorage, no reset, no forced activation over a running game. */
'use strict';
const base=new URL('./',self.registration.scope);
const CACHE='englishAdventureArcade-shell:'+encodeURIComponent(base.pathname)+':'+RELEASE;
const records=new Map(FILES.map(file=>[new URL(file.url,base).href,file]));
const indexURL=new URL('index.html',base).href;
let preparing=null;
const hex=buffer=>Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,'0')).join('');
async function valid(response,file){
  if(!response||!response.ok||response.type==='opaque'||response.status===206)return false;
  const type=(response.headers.get('content-type')||'').split(';',1)[0].trim().toLowerCase();
  const typeOK=file.type==='audio/mpeg'?(type==='audio/mpeg'||type==='audio/mp3'):type.includes(file.type);
  if(!typeOK)return false;
  return hex(await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer()))===file.sha256;
}
async function download(url,file){
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000);
  try{const response=await fetch(url,{cache:'reload',signal:abort.signal});if(!await valid(response,file))throw Error('Incomplete or changed resource');return response;}
  finally{clearTimeout(timer);}
}
async function inspect(){
  const cache=await caches.open(CACHE);let count=0;
  for(const [url,file]of records)if(await valid(await cache.match(url),file))count++;
  return {build:BUILD,release:RELEASE,ready:count===FILES.length,count,total:FILES.length};
}
function prepare(){
  if(preparing)return preparing;
  preparing=(async()=>{
    const cache=await caches.open(CACHE);let count=0;
    for(const [url,file]of records){
      try{
        if(!await valid(await cache.match(url),file))await cache.put(url,await download(url,file));
        count++;
      }catch{/* Retain good files for retry; incomplete install never activates. */}
      for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'})){
        if(client.url.startsWith(base.href))client.postMessage({type:'ARCADE_PROGRESS',build:BUILD,count,total:FILES.length});
      }
    }
    return inspect();
  })().finally(()=>{preparing=null;});return preparing;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const result=await prepare();if(!result.ready)throw Error('Offline installation incomplete');
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  if(!event.source?.url||!event.source.url.startsWith(base.href)||!event.ports[0])return;
  if(!['STATUS','PREPARE'].includes(event.data?.type))return;
  event.waitUntil((async()=>{
    try{event.ports[0].postMessage(await(event.data.type==='PREPARE'?prepare():inspect()));}
    catch{event.ports[0].postMessage({build:BUILD,ready:false,count:0,total:FILES.length});}
  })());
});
async function ranged(response,header){
  if(!header)return response;
  const bytes=await response.arrayBuffer(),size=bytes.byteLength,m=/^bytes=(\d*)-(\d*)$/.exec(header);
  let start=m&&m[1]?Number(m[1]):0,end=m&&m[2]?Number(m[2]):size-1;
  if(m&&!m[1]&&m[2]){start=Math.max(0,size-Number(m[2]));end=size-1;}
  if(!m||(!m[1]&&!m[2])||start>end||start>=size||end<0)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  end=Math.min(end,size-1);const headers=new Headers(response.headers);
  headers.set('Content-Range',`bytes ${start}-${end}/${size}`);headers.set('Content-Length',String(end-start+1));headers.set('Accept-Ranges','bytes');
  return new Response(bytes.slice(start,end+1),{status:206,headers});
}
async function serve(url,file,request){
  try{
    let cache=null,response=null;
    try{cache=await caches.open(CACHE);response=await cache.match(url);}catch{/* Online loading can still work if storage is unavailable. */}
    if(!await valid(response,file)){
      response=await download(url,file);
      try{if(cache)await cache.put(url,response.clone());}catch{/* Readiness stays partial; do not block a valid online response. */}
    }
    return ranged(response,request.headers.get('range'));
  }catch{
    if(request.mode==='navigate')return new Response('<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>เปิดเกมไม่สำเร็จ</title><body><h1>ยังเปิดเกมออฟไลน์ไม่ได้</h1><p>ไฟล์เกมยังไม่ครบ เชื่อมต่ออินเทอร์เน็ตแล้วเปิดใหม่ ข้อมูลที่บันทึกไว้ยังอยู่</p><button onclick="location.reload()">ลองใหม่</button></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
    return new Response('Game resource unavailable',{status:503,headers:{'Content-Type':'text/plain'}});
  }
}
self.addEventListener('fetch',event=>{
  const request=event.request;if(request.method!=='GET')return;
  const url=new URL(request.url);if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
  // Only the two game entry paths alias to index, never another game or a test page.
  const entry=request.mode==='navigate'&&(url.pathname===base.pathname||url.pathname===new URL('index.html',base).pathname);
  const key=entry?indexURL:url.href,file=records.get(key);if(!file)return;
  event.respondWith(serve(key,file,request));
});
