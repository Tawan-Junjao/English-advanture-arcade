/* Offline readiness belongs to this game's service worker, never to player storage. */
(function(root){
  'use strict';
  const BUILD='1153-r8p1';let busy=null,registration=null;
  const status=()=>root.document.getElementById('offlineGameStatus');
  function show(text){status().textContent=text;}
  function message(worker,type){return new Promise((resolve,reject)=>{
    const channel=new root.MessageChannel(),timer=root.setTimeout(()=>{channel.port1.close();reject(Error('timeout'));},45000);
    channel.port1.onmessage=event=>{root.clearTimeout(timer);channel.port1.close();resolve(event.data);};
    worker.postMessage({type},[channel.port2]);
  });}
  async function waitActive(reg){
    const began=Date.now();
    while(Date.now()-began<45000){
      if(reg.waiting)return reg.waiting;
      if(reg.active&&reg.active.state==='activated')return reg.active;
      if(reg.installing?.state==='redundant')throw Error('install failed');
      await new Promise(resolve=>root.setTimeout(resolve,200));
    }
    throw Error('activation timeout');
  }
  async function prepare(){
    if(busy)return busy;
    busy=(async()=>{
      const button=root.document.getElementById('prepareGame');button.disabled=true;
      try{
        if(!root.isSecureContext||!root.navigator.serviceWorker||!root.caches){show('เบราว์เซอร์นี้ยังเตรียมเกมออฟไลน์ไม่ได้ เปิดผ่าน HTTPS แล้วลองใหม่');return;}
        show('กำลังเตรียมเกมและเสียงสำหรับเปิดออฟไลน์…');
        registration=await root.navigator.serviceWorker.register('./service-worker.js',{scope:'./',updateViaCache:'none'});
        const worker=await waitActive(registration);
        if(registration.waiting){show('เกมรุ่นใหม่พร้อมแล้ว ปิดแท็บเกมทั้งหมดแล้วเปิดใหม่เพื่อใช้รุ่นใหม่');return;}
        const result=await message(worker,'PREPARE');
        if(result.build!==BUILD){show('มีเกมรุ่นใหม่ กรุณาปิดแท็บเกมทั้งหมดแล้วเปิดใหม่');return;}
        if(!result.ready){show('ยังเตรียมเกมไม่ครบ '+result.count+'/'+result.total+' ไฟล์ เชื่อมต่ออินเทอร์เน็ตแล้วแตะเตรียมอีกครั้ง');return;}
        // First installation claims the current page. Do not claim readiness before this happens.
        const began=Date.now();while(!root.navigator.serviceWorker.controller&&Date.now()-began<5000)await new Promise(resolve=>root.setTimeout(resolve,100));
        if(!root.navigator.serviceWorker.controller){show('เก็บไฟล์ครบแล้ว เปิดเกมใหม่อีกครั้งขณะออนไลน์เพื่อให้พร้อมออฟไลน์');return;}
        const controlled=await message(root.navigator.serviceWorker.controller,'STATUS');
        show(controlled.ready&&controlled.build===BUILD?'เกมและเสียงพร้อมเปิดออฟไลน์ครบ '+controlled.count+' ไฟล์':'ยังเตรียมเกมไม่ครบ กรุณาแตะเตรียมอีกครั้ง');
      }catch{show('ยังเตรียมเกมออฟไลน์ไม่สำเร็จ ตรวจอินเทอร์เน็ตและพื้นที่ว่าง แล้วแตะเตรียมอีกครั้ง');}
      finally{button.disabled=false;}
    })().finally(()=>{busy=null;});return busy;
  }
  function start(){
    root.document.getElementById('prepareGame').onclick=prepare;
    root.navigator.serviceWorker?.addEventListener('message',event=>{
      if(event.data?.type==='ARCADE_PROGRESS'&&event.data.build===BUILD&&busy)show('กำลังเตรียมเกมออฟไลน์ '+event.data.count+'/'+event.data.total+' ไฟล์');
    });
    prepare();
  }
  root.ArcadeOffline={start,prepare};
})(window);
