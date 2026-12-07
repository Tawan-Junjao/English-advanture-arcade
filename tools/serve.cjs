/* Local preview only. No dependency install, no public binding, no save access. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const port=Number(process.argv[2]||8765);
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Use a port between 1 and 65535');
http.createServer((req,res)=>{
 let name;
 try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';}catch{res.writeHead(400);return res.end();}
 const full=path.resolve(root,name);
 if(!full.startsWith(root+path.sep)||name.split(/[\\/]/).some(x=>x.startsWith('.'))){res.writeHead(403);return res.end();}
 fs.stat(full,(error,stat)=>{
  if(error||!stat.isFile()){res.writeHead(404);return res.end();}
  const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.mp3':'audio/mpeg'};
  res.writeHead(200,{'Content-Type':types[path.extname(full)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-store'});
  fs.createReadStream(full).pipe(res);
 });
}).listen(port,'127.0.0.1',()=>console.log('Arcade preview: http://127.0.0.1:'+port+' (Ctrl+C to stop)'));

