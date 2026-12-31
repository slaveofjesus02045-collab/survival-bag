// 한 번 연 뒤에는 인터넷이 끊겨도 열리게 한다. 인터넷이 되면 늘 새 화면을 먼저 받는다.
const C="bag-2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||/script\.google/.test(e.request.url))return;
 const font=/fonts\.(googleapis|gstatic)\.com/.test(e.request.url),net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
 e.respondWith(font?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
