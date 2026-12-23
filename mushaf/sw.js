// المصحف الملوّن: الشبكة أولًا لملفات المصحف، والتلاوات تُحفظ بعد أول استماع لتعمل بدون إنترنت
const V="mushaf-v2",A="mushaf-audio";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("mushaf-")&&k!==V&&k!==A).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin==="https://everyayah.com"&&u.pathname.endsWith(".mp3")){e.respondWith(caches.open(A).then(c=>c.match(r.url).then(m=>m||fetch(r.url,{mode:"cors"}).then(res=>{if(res.ok)c.put(r.url,res.clone());return res}))));return}
 if(u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))))});
