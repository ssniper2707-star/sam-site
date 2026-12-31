// Guarda do Dusk Lake: com internet vale sempre o site; sem internet, o que já foi baixado.
const C='dusk-fe204d882a';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(n=>n.startsWith('dusk-')&&n!==C);
 // fica só a guarda anterior, para quem ainda está com a versão velha aberta
 for(const n of k.slice(0,-1))await caches.delete(n);await self.clients.claim()})()));
const poe=async(r,q)=>{if(q.status===200&&q.type==='basic')try{await (await caches.open(C)).put(r,q)}catch(e){}};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 // arquivos com hash no nome nunca mudam: primeiro o guardado
 if(/\/assets\/[^/]+-[\w-]{8}\.\w+$/.test(u.pathname)){e.respondWith(caches.match(r).then(g=>g||fetch(r).then(q=>{e.waitUntil(poe(r,q.clone()));return q})));return}
 // o resto, página incluída: primeiro o site
 e.respondWith(fetch(r).then(q=>{e.waitUntil(poe(r,q.clone()));return q}).catch(async()=>await caches.match(r,{ignoreSearch:r.mode==='navigate'})||(r.mode==='navigate'?await caches.match('./index.html')||await caches.match('./'):null)||Response.error()))});
