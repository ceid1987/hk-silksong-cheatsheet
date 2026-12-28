// App files: network first, cached copy when offline.
// Wiki images: cache first, so a map you have opened once works offline.
const APP='silk-app-v3', PICS='silk-pics-v1', KEEP=60;
const FILES=['./','index.html','app.js','data.js','images.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/marcellus-latin-400-normal.woff2','fonts/alegreya-sans-latin-400-normal.woff2','fonts/alegreya-sans-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('silk-')&&x!==APP&&x!==PICS).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function pic(req){
  const c=await caches.open(PICS), hit=await c.match(req.url);
  if(hit)return hit;
  const r=await fetch(req);
  if(r.ok||r.type==='opaque'){
    try{await c.put(req.url,r.clone());const k=await c.keys();for(const old of k.slice(0,Math.max(0,k.length-KEEP)))await c.delete(old)}catch{}
  }
  return r;
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='cdn.wikimg.net'){e.respondWith(pic(e.request));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(APP).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
});
