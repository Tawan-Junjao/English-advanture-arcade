/* Phaser loader guard. Fail before create can reference a missing texture. */
(function(root){
  'use strict';
  const records=new WeakMap();
  function watch(scene){
    const record={failed:false,complete:false,timer:null};records.set(scene,record);
    root.ArcadeLoader?.progress('กำลังเตรียมด่าน…');
    const fail=()=>{record.failed=true;root.ArcadeLoader?.fail('ภาพในด่านยังโหลดไม่ครบ');};
    record.timer=root.setTimeout(fail,30000);
    const progress=value=>root.ArcadeLoader?.progress('กำลังเตรียมด่าน '+Math.round(value*100)+'%');
    const done=()=>{record.complete=true;root.clearTimeout(record.timer);scene.load.off('loaderror',fail);scene.load.off('progress',progress);};
    scene.load.on('loaderror',fail);scene.load.on('progress',progress);scene.load.once('complete',done);
    scene.events.once('shutdown',()=>{root.clearTimeout(record.timer);scene.load.off('loaderror',fail);scene.load.off('progress',progress);scene.load.off('complete',done);});
  }
  function ready(scene,keys){
    const record=records.get(scene);
    if(record)root.clearTimeout(record.timer);
    if(record?.failed||keys.some(key=>!scene.textures.exists(key))){
      root.ArcadeLoader?.fail('ภาพในด่านยังโหลดไม่ครบ');scene.scene.stop();return false;
    }
    root.ArcadeLoader?.complete();return true;
  }
  root.ArcadeSceneLoader={watch,ready};
})(typeof globalThis!=='undefined'?globalThis:this);
