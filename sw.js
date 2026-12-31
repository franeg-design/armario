// Uso sin conexión. El código se pide siempre a la red y las imágenes se reutilizan una vez vistas.
const CACHE='armario-1'
// Guarda la página solo cuando ya tiene todo su código, y entonces borra lo de versiones anteriores.
async function guardarPagina(r){
 const c=await caches.open(CACHE),html=await r.clone().text()
 const codigo=[...html.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css|webmanifest)[^"]*)"/g)].map(m=>new URL(m[1],self.registration.scope).href)
 if(!codigo.length)return
 await Promise.all(codigo.map(async u=>{if(!await c.match(u))await c.add(u)}))
 await c.put('./',r)
 for(const k of await c.keys())if(/\.(js|css)$/.test(new URL(k.url).pathname)&&!codigo.includes(k.url))await c.delete(k)
}
self.addEventListener('install',e=>{
 self.skipWaiting()
 e.waitUntil(fetch('./',{cache:'no-cache'}).then(r=>r.ok&&guardarPagina(r)).catch(()=>{}))
})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('armario-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
const esPagina=u=>u===self.registration.scope||u===self.registration.scope+'index.html'
async function guardar(peticion,r){
 if(peticion.mode!=='navigate')return (await caches.open(CACHE)).put(peticion,r)
 const u=new URL(peticion.url);if(esPagina(u.origin+u.pathname))return guardarPagina(r)
}
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const red=async()=>{
  const r=await fetch(e.request)
  if(r.status===200)e.waitUntil(guardar(e.request,r.clone()).catch(()=>{}))
  return r
 }
 const u=url.origin+url.pathname,pagina=e.request.mode==='navigate'&&esPagina(u)
 const guardada=async()=>(await caches.open(CACHE)).match(pagina?'./':e.request)
 e.respondWith(url.pathname.endsWith('.webp')?guardada().then(r=>r||red()):red().catch(async err=>{const r=await guardada();if(r)return r;throw err}))
})
