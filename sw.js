// Uso sin conexión. El código se pide siempre a la red y las imágenes se reutilizan una vez vistas.
const CACHE='armario-1'
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('armario-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const red=async()=>{
  const r=await fetch(e.request)
  if(r.status===200){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(e.request,c)).catch(()=>{}))}
  return r
 }
 const guardada=async()=>(await caches.open(CACHE)).match(e.request)
 e.respondWith(url.pathname.endsWith('.webp')?guardada().then(r=>r||red()):red().catch(async err=>{const r=await guardada();if(r)return r;throw err}))
})
