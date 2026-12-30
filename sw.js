'use strict';
const CACHE='nexo-eco-launcher-v10';
const ASSETS=['./','./?install=1','./?instalar=1','./index.html','./style.css','./app.js?v=6','./app.js','./manifest.webmanifest','./nexo-chat-192.png','./nexo-chat-512.png','./nexo-chat-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nexo-eco-launcher-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,scope=new URL(self.registration.scope),u=new URL(r.url),allow=ASSETS.map(v=>new URL(v,scope).href);
 // Cache only static, explicitly enumerated launcher resources: no app messages, login or credentials.
 if(r.method!=='GET'||u.origin!==scope.origin||!allow.includes(u.href))return;
 e.respondWith(fetch(r).then(res=>res.ok&&res.type==='basic'?caches.open(CACHE).then(c=>{c.put(r,res.clone());return res}):res).catch(()=>caches.match(r).then(res=>res||Response.error())));
});
