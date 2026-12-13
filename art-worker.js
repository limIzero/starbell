'use strict';
// Only serve artwork from this game, below this site's path.
importScripts('scripts/catalog.js');
const prefix=new URL('art/',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
const active=new Map();
async function imageFromBook(name){
  const [id,start,size]=BOOK[name];
  if(!active.has(id)){
    const promise=readVolume(id).then(buffer=>{
      // Keep only a handful of recently used volumes in worker memory.
      if(active.size>10)active.delete(active.keys().next().value);
      return buffer;
    },error=>{active.delete(id);throw error});
    active.set(id,promise);
  }
  const bytes=await active.get(id);
  return new Response(new Uint8Array(bytes,start,size),{headers:{'Content-Type':'image/webp'}});
}
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!r.url.startsWith(prefix))return;
  const name=r.url.slice(prefix.length);
  if(Object.hasOwn(BOOK,name))event.respondWith(imageFromBook(name));
});
