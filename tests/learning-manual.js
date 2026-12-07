(()=>{
  const key="englishAdventureV11",backup=key+".round4-manual-original";
  const local=["localhost","127.0.0.1"].includes(location.hostname)&&location.port==="8767";
  const status=document.getElementById("status");
  const inspect=()=>{status.textContent=local?(localStorage.getItem(key)||"ยังไม่มีเซฟ"):"เปิดผ่าน localhost:8767 เท่านั้น"};
  const saved={coins:137,stars:42,words:14,unlocked:["cat","dog","apple"],mastery:{cat:80,dog:45,apple:60},reviewCorrect:8,reviewTotal:10,gateCorrect:2,gateWrong:99,monsterWins:9,monsterLosses:3,stage:3,checkpointReached:true,chestsOpened:1,adventure:{version:1,run:2,rewards:["stage1.chest","stage2.finish"]}};
  for(const [id,values] of [["dashboard",saved],["fresh",{}],["apple",{monsterNextWord:"apple"}]]){
    const button=document.getElementById(id);button.disabled=!local;
    button.onclick=()=>{if(!local)return;if(localStorage.getItem(backup)===null)localStorage.setItem(backup,JSON.stringify({raw:localStorage.getItem(key)}));localStorage.setItem(key,JSON.stringify({...ArcadeSaveStore.defaults(),...values,audioSettings:{mode:"piper",rate:.78},fixture:"Arcade round 4 synthetic data"}));inspect();};
  }
  document.getElementById("inspect").onclick=inspect;inspect();
})();
