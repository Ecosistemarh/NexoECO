'use strict';
const CACHE='nexo-eco-launcher-v2';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nexo-eco-launcher-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 const r=e.request,scope=new URL(self.registration.scope),u=new URL(r.url),allow=ASSETS.map(v=>new URL(v,scope).href);
 // Cache only static, explicitly enumerated launcher resources: no app messages, login or credentials.
 if(r.method!=='GET'||u.origin!==scope.origin||!allow.includes(u.href))return;
 e.respondWith(fetch(r).then(res=>res.ok&&res.type==='basic'?caches.open(CACHE).then(c=>{c.put(r,res.clone());return res}):res).catch(()=>caches.match(r).then(res=>res||Response.error())));
});
