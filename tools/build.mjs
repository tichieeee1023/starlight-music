import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
fs.copyFileSync('index.html','dist/index.html');
fs.copyFileSync('src/styles/style.css','dist/style.css');
fs.cpSync('public','dist',{recursive:true});
const files=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(p!=='dist/sw.js')files.push('./'+p.replace(/^dist\//,''))}}
walk('dist');files.sort();
const hash=createHash('sha256');for(const file of files){hash.update(file);hash.update(fs.readFileSync(path.join('dist',file)))}
const version=hash.digest('hex').slice(0,16);
fs.writeFileSync('dist/sw.js',`const PREFIX='starlight-melodies:'+self.registration.scope+':';
const CACHE=PREFIX+'v012-${version}';const CORE=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&(k.startsWith(PREFIX)||k==='starlight-v011-final')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
e.respondWith(caches.open(CACHE).then(async cache=>{const hit=await cache.match(e.request.mode==='navigate'?'./index.html':e.request);if(hit)return hit;try{return await fetch(e.request)}catch{return e.request.mode==='navigate'?(await cache.match('./index.html'))||Response.error():Response.error()}}))});`);
