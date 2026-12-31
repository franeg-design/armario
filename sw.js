// Uso sin conexión. El código se pide siempre a la red y las imágenes se reutilizan una vez vistas.
const CACHE='armario-1'
// En la primera visita guarda la página y todo su código, para que la siguiente ya funcione sin red.
self.addEventListener('install',e=>{
 self.skipWaiting()
 e.waitUntil((async()=>{
  const c=await caches.open(CACHE),r=await fetch('./',{cache:'no-cache'})
  if(!r.ok)return
  const html=await r.clone().text()
  await c.put('./',r)
  await Promise.all([...html.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css|webmanifest)[^"]*)"/g)].map(m=>c.add(m[1]).catch(()=>{})))
 })().catch(()=>{}))
})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('armario-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
// Guarda la respuesta y borra las versiones anteriores del mismo archivo.
async function guardar(peticion,r){
 const c=await caches.open(CACHE),url=new URL(peticion.url)
 if(peticion.mode==='navigate')return c.put('./',r)
 await c.put(peticion,r)
 if(url.search)for(const k of await c.keys(peticion,{ignoreSearch:true}))if(k.url!==peticion.url)await c.delete(k)
}
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const red=async()=>{
  const r=await fetch(e.request)
  if(r.status===200)e.waitUntil(guardar(e.request,r.clone()).catch(()=>{}))
  return r
 }
 const guardada=async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||(e.request.mode==='navigate'?c.match('./'):undefined)}
 e.respondWith(url.pathname.endsWith('.webp')?guardada().then(r=>r||red()):red().catch(async err=>{const r=await guardada();if(r)return r;throw err}))
})
