(()=>{
  const local=["localhost","127.0.0.1"].includes(location.hostname)&&location.port==="8767";
  const frame=document.getElementById("gameUnderTest"),button=document.getElementById("pause"),query=new URLSearchParams(location.search);
  frame.width=query.get("landscape")==="1"?568:375;frame.height=query.get("landscape")==="1"?320:500;
  button.disabled=!local;
  if(local)frame.src="../index.html";
  button.onclick=()=>{if(local)frame.contentWindow.dispatchEvent(new Event("blur"));};
})();
