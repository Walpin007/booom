'use strict'
const base=self.registration.scope
const key='llmc-shell-v020'
const local=p=>new URL(p,base).href
const files=['index.html','app.js','alerts.js','style.css','sky.js','game.js','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest']
const launch=local('./?v=020')
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(files.map(f=>new Request(local(f),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith('llmc-shell-')&&k!==key)
 await Promise.all(old.map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||!r.url.startsWith(base))return
 const path=new URL(r.url).pathname.slice(new URL(base).pathname.length)
 const name=path===''?'index.html':path
 if(!files.includes(name))return
 event.respondWith((async()=>{
  const cache=await caches.open(key)
  try{
   const res=await fetch(r,{cache:'no-cache'})
   if(res.ok&&!res.redirected){
    try{await cache.put(local(name),res.clone())}catch{}
    return res
   }
   return (await cache.match(local(name)))||res
  }catch{
   return (await cache.match(local(name)))||Response.error()
  }
 })())
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  const app=windows.find(w=>w.url.startsWith(base))
  if(!app)return self.clients.openWindow(launch)
  await app.focus()
  app.postMessage({type:'open-quest'})
 })())
})
