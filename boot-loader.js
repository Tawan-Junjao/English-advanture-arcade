/* Start only after bundled dependencies and every picture can load. No save access. */
(function(root){
  'use strict';
  const doc=root.document,overlay=doc.getElementById('loadScreen'),message=doc.getElementById('loadMessage'),retry=doc.getElementById('retryLoad');
  let failed=false;
  function progress(text){if(!failed){overlay.hidden=false;message.textContent=text;retry.hidden=true;}}
  function fail(text){failed=true;overlay.hidden=false;message.textContent=text+' เชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่ได้ ข้อมูลที่บันทึกไว้ยังอยู่';retry.hidden=false;}
  function complete(){if(!failed)overlay.hidden=true;}
  root.ArcadeLoader={progress,fail,complete};
  retry.onclick=()=>root.location.reload();
  function script(url){return new Promise((resolve,reject)=>{
    const el=doc.createElement('script');let settled=false;
    const finish=error=>{if(settled)return;settled=true;root.clearTimeout(timer);el.onload=el.onerror=null;error?reject(error):resolve();};
    const timer=root.setTimeout(()=>finish(Error('โหลดส่วนประกอบเกมนานเกินไป')),25000);
    el.src=url;el.async=false;el.onload=()=>finish();el.onerror=()=>finish(Error('โหลดส่วนประกอบเกมไม่สำเร็จ'));doc.head.appendChild(el);
  });}
  function picture(url){return new Promise((resolve,reject)=>{
    const img=new root.Image();let settled=false;
    const finish=error=>{if(settled)return;settled=true;root.clearTimeout(timer);img.onload=img.onerror=null;error?reject(error):resolve();};
    const timer=root.setTimeout(()=>finish(Error('โหลดภาพนานเกินไป')),25000);
    img.onload=()=>finish(img.naturalWidth?null:Error('อ่านภาพไม่ได้'));img.onerror=()=>finish(Error('โหลดภาพไม่สำเร็จ'));img.src=url;
  });}
  async function start(){
    try{
      progress('กำลังเตรียมเกม…');
      const css=doc.getElementById('gameStyle');
      if(!css.sheet)await new Promise((resolve,reject)=>{
        const timer=root.setTimeout(()=>reject(Error('โหลดหน้าจอไม่สำเร็จ')),25000);
        css.addEventListener('load',()=>{root.clearTimeout(timer);resolve();},{once:true});
        css.addEventListener('error',()=>{root.clearTimeout(timer);reject(Error('โหลดหน้าจอไม่สำเร็จ'));},{once:true});
        if(css.sheet){root.clearTimeout(timer);resolve();}
      });
      const nodes=[...doc.querySelectorAll('script[data-src]')];
      for(const node of nodes){
        if(node.dataset.src.startsWith('main.js')){
          if(!root.Phaser||root.Phaser.VERSION!=='3.90.0'||!root.ArcadeSaveStore||!root.ArcadeAudio||!root.ArcadeSceneLoader)throw Error('ส่วนประกอบเกมยังไม่ครบ');
          progress('กำลังเตรียมภาพ…');
          await Promise.all(['background.png','background-sky.png','background-cave.png','background-castle.png','checkpoint.png','chest.png','coin.png','gate.png','heroes.png','logo.png','mascot.png','monster.png','stone-platform.png'].map(picture));
        }
        await script(node.dataset.src);
      }
      if(!root.ArcadeGameReady)throw Error('เริ่มเกมไม่สำเร็จ');
      doc.querySelector('main').hidden=false;complete();root.ArcadeOffline?.start();
    }catch(error){fail(error.message||'เปิดเกมไม่สำเร็จ');}
  }
  start();
})(window);
