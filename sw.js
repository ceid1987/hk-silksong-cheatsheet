// App files: network first, cached copy when offline.
// Wiki images: cache first, so a picture you have opened once works offline.
const APP='silk-app-v15', PICS='silk-pics-v2', ICONS='silk-icons-v1', KEEP=60;
const FILES=['./','index.html','app.js','data.js','images.js','map.js','route.js','icons.js','info.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/marcellus-latin-400-normal.woff2','fonts/alegreya-sans-latin-400-normal.woff2','fonts/alegreya-sans-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('silk-')&&x!==APP&&x!==PICS&&x!==ICONS).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
let cors=true;
async function grab(url){
  // A CORS copy takes far less storage than an opaque one, so try that first.
  if(cors)try{const r=await fetch(url,{mode:'cors',referrerPolicy:'no-referrer'});if(r.ok||r.status===404)return r}catch{cors=false}
  return fetch(url,{mode:'no-cors',referrerPolicy:'no-referrer'});
}
async function pic(url){
  const map=/Screenshot/.test(url), c=await caches.open(map?PICS:ICONS), hit=await c.match(url);
  if(hit)return hit;
  const r=await grab(url);
  if(r.ok||r.type==='opaque')try{await c.put(url,r.clone());if(map){const k=await c.keys();for(const old of k.slice(0,Math.max(0,k.length-KEEP)))await c.delete(old)}}catch{}
  return r;
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='cdn.wikimg.net'){e.respondWith(pic(e.request.url));return}
  if(u.origin!==location.origin)return;
  // 'no-cache' asks the server each time, so page and scripts always come from the same release
  e.respondWith(fetch(e.request.mode==='navigate'?e.request.url:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(APP).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
});
