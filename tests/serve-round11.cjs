/* Isolated, loopback-only test server. Does not read or seed production storage. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),evidence=path.resolve(root,'../round11-evidence/browser'),before=path.resolve(__dirname,'fixtures/round10-audio');fs.mkdirSync(evidence,{recursive:true});
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.mp3':'audio/mp3'};
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1:8778');
 if(req.method==='POST'&&['/_test/result','/_test/sample'].includes(url.pathname)){
   if(req.headers.origin!=='http://127.0.0.1:8778'||req.headers['x-arcade-test']!=='round11'){res.writeHead(403);return res.end();}
   const name=url.searchParams.get('name');if(!/^[a-z-]{1,40}$/.test(name||'')){res.writeHead(400);return res.end();}const parts=[];let size=0;
   req.on('data',b=>{parts.push(b);size+=b.length;if(size>4000000)req.destroy();});req.on('end',()=>{try{const body=Buffer.concat(parts),isSample=url.pathname==='/_test/sample';if(!isSample)JSON.parse(body.toString());fs.writeFileSync(path.join(evidence,name+(isSample?'.wav':'.json')),body);res.writeHead(200);res.end('saved');}catch{res.writeHead(400);res.end();}});return;
 }
 let file;
 if(url.pathname.startsWith('/_test/baseline/')){const name=url.pathname.slice('/_test/baseline/'.length);if(!/^word-(cat|apple|lion)\.mp3$/.test(name)){res.writeHead(403);return res.end();}file=path.join(before,name);}
 else if(url.pathname.startsWith('/arcade/')){const rel=decodeURIComponent(url.pathname.slice(8))||'index.html';file=path.resolve(root,rel);if(!file.startsWith(root+path.sep)||rel.split(/[\\/]/).some(s=>s.startsWith('.'))){res.writeHead(403);return res.end();}}
 else{res.writeHead(404);return res.end();}
 fs.stat(file,(err,stat)=>{if(err||!stat.isFile()){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);});
}).listen(8778,'127.0.0.1',()=>console.log('Round11 http://127.0.0.1:8778/arcade/tests/word-pace-manual.html'));
