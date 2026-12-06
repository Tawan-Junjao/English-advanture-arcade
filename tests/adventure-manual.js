/* Explicit fixtures on a separate local origin; never used by the game. */
(()=>{
  const key="englishAdventureV11",backup=key+".round3-manual-original";
  const local=["localhost","127.0.0.1"].includes(location.hostname)&&location.port==="8766";
  const status=document.getElementById("status");
  const seed={coins:137,stars:42,words:14,character:"girl",unlocked:["cat","dog","apple"],mastery:{cat:80,dog:45,apple:60},reviewCorrect:8,reviewTotal:10,gateCorrect:2,gateWrong:3,monsterWins:12,monsterLosses:2,lastPlayed:"2026-12-05T10:00:00.000Z",checkpointReached:true,chestsOpened:1,stage:1,schemaVersion:1,audioSettings:{mode:"piper",rate:.78,voiceName:""},fixture:"Arcade round 3 synthetic data"};
  const inspect=()=>{status.textContent=local?(localStorage.getItem(key)||"ยังไม่มีเซฟ"):"เปิดหน้านี้ผ่าน localhost:8766 เท่านั้น"};
  for(const [id,stage] of [["checkpoint",1],["stage3",3],["completed",5]]){
    const button=document.getElementById(id);button.disabled=!local;
    button.onclick=()=>{if(!local)return;if(localStorage.getItem(backup)===null)localStorage.setItem(backup,JSON.stringify({raw:localStorage.getItem(key)}));localStorage.setItem(key,JSON.stringify({...seed,stage}));inspect();};
  }
  document.getElementById("inspect").onclick=inspect;inspect();
})();
