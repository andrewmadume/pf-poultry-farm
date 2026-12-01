import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../docs');
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.jpg':'image/jpeg','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain'};
http.createServer(async(req,res)=>{try{let route=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(!route.startsWith('/pf-poultry-farm/')){res.writeHead(302,{Location:'/pf-poultry-farm/'});res.end();return;}let target=path.resolve(root,'.'+route.slice('/pf-poultry-farm'.length));if(target!==root&&!target.startsWith(root+path.sep))throw Error('Invalid path');const stat=await fs.stat(target);if(stat.isDirectory())target=path.join(target,'index.html');res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});res.end(await fs.readFile(target));}catch{res.writeHead(404);res.end('Not found');}}).listen(5175,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:5175/pf-poultry-farm/'));
