/* Local test server only. Mount under /arcade/ to check GitHub Pages-style scope. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=Number(process.argv[2]||8776);if(![8777,8776].includes(port))throw Error('Use isolated test ports 8777 or 8776');
let fault=process.argv[3]||'none';
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.mp3':'audio/mp3'};
const evidence=path.resolve(__dirname,'../../round10-evidence/browser');fs.mkdirSync(evidence,{recursive:true});
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1:'+port);
 if(url.pathname==='/_test/result'&&req.method==='POST'){
  if(req.headers['x-arcade-test']!=='round10'||req.headers.origin!=='http://127.0.0.1:'+port){res.writeHead(403);return res.end();}
  let body='';req.on('data',chunk=>{body+=chunk;if(body.length>1000000)req.destroy();});
  req.on('end',()=>{try{const data=JSON.parse(body);if(!/^[a-zA-Z0-9_-]{1,40}$/.test(data.test))throw Error('test name');fs.writeFileSync(path.join(evidence,data.test+'.json'),JSON.stringify(data,null,2)+'\n');res.writeHead(200);res.end('recorded');}catch{res.writeHead(400);res.end();}});return;
 }
 if(url.pathname==='/_test/fault'&&req.method==='POST'){
  if(req.headers['x-arcade-test']!=='round10'||req.headers.origin!=='http://127.0.0.1:'+port){res.writeHead(403);return res.end();}
  const next=url.searchParams.get('value');if(!['none','vendor','heroes','all'].includes(next)){res.writeHead(400);return res.end();}fault=next;res.writeHead(200,{'Content-Type':'text/plain'});return res.end(fault);
 }
 if(!url.pathname.startsWith('/arcade/')){res.writeHead(404);return res.end();}
 const name=decodeURIComponent(url.pathname.slice('/arcade/'.length))||'index.html',full=path.resolve(root,name);
 if(!full.startsWith(root+path.sep)||name.split(/[\\/]/).some(x=>x.startsWith('.'))){res.writeHead(403);return res.end();}
 const test=name.startsWith('tests/');
 if(!test&&(fault==='all'||fault==='vendor'&&name==='vendor/phaser-3.90.0.min.js'||fault==='heroes'&&name==='heroes.png')){res.writeHead(503,{'Content-Type':'text/plain','Cache-Control':'no-store'});return res.end('simulated '+fault+' failure');}
 fs.stat(full,(err,stat)=>{if(err||!stat.isFile()){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(full)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(full).pipe(res);});
}).listen(port,'127.0.0.1',()=>console.log('Round 10 isolated server http://127.0.0.1:'+port+'/arcade/ fault='+fault));
