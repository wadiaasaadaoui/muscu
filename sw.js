// Coquille : réseau d'abord (mises à jour), cache si pas de réseau. 3D : cache d'abord.
const V='muscu-4',D='muscu-3d-1',S=["./", "index.html", "app.js", "exos.js", "player.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "LICENSES.txt", "f/b400.woff2", "f/b500.woff2", "f/b600.woff2", "f/c600.woff2", "f/c700.woff2", "p/z0.webp", "p/z1.webp", "p/z2.webp", "p/z3.webp", "p/z4.webp", "p/z5.webp", "p/z6.webp", "p/z7.webp", "p/z8.webp", "p/z9.webp", "p/z10.webp", "p/z11.webp", "p/z12.webp", "p/z13.webp", "p/z14.webp", "p/z15.webp", "p/z16.webp", "p/z17.webp", "p/z18.webp", "p/z19.webp", "p/z20.webp", "p/z21.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(S)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muscu')&&x!=V&&x!=D).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
 const heavy=/\/(p|r)\/[^/]+\.json$/.test(u.pathname),keep=/\.(webp|png|woff2)$|player\.js$/.test(u.pathname);
 e.respondWith((async()=>{const c=await caches.open(heavy?D:V),hit=await c.match(r,{ignoreSearch:true});if(hit&&(heavy||keep))return hit;
  const net=fetch(r).then(a=>{if(a.ok&&a.status==200&&!a.redirected)c.put(r,a.clone()).catch(()=>{});return a});
  if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(k=>setTimeout(()=>k(hit),2500))])})())});
