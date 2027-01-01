// Apartados de la aplicación. Cada contenido vive en una sola hoja y cada hoja en un solo apartado.
// Hoja: nombre corto. El texto de portada explica qué se encuentra dentro.
const lugares39={
 probador:{nombre:'Probador',frase:'Combina prendas y mira qué nota sacan.',icono:'<path d="M16 9a3 3 0 1 1 3-3c0 2-3 2-3 5L4 21q-2 3 2 3h20q4 0 2-3L16 11"/>'},
 colores:{nombre:'Colores',frase:'Cuáles te favorecen y cómo mezclarlos.',icono:'<circle cx="12" cy="12" r="7"/><circle cx="20" cy="12" r="7"/><circle cx="16" cy="19" r="7"/>',hojas:{paleta:'Mi paleta',mezclar:'Mezclar colores'}},
 ponerme:{nombre:'Qué ponerme',frase:'Conjuntos para cada plan y las reglas para montarlos.',icono:'<path d="M4 7h24v21H4zM4 13h24M10 4v6M22 4v6M11 21l3 3 7-7"/>',hojas:{plan:'Según el plan',conjuntos:'Estilos',cuerpo:'Según tu cuerpo',etiqueta:'Trajes y etiqueta',deporte:'Deporte, playa y casa',reglas:'Reglas de estilo',referencias:'Fotos de referencia'}},
 llevarlo:{nombre:'Cómo llevarlo',frase:'Abrigos, zapatos, relojes, perfumes y los detalles que rematan.',icono:'<path d="M9 6 16 11 23 6M9 6 5 10 12 19 16 11 20 19 27 10 23 6M16 11V28"/>',hojas:{cuellos:'Camisas y cuellos',abrigos:'Abrigos',zapatos:'Zapatos',calcetines:'Calcetines e interior',perfumes:'Perfumes',complementos:'Cinturones y bolsos',relojes:'Relojes',guias:'Guías con dibujos'}},
 cara:{nombre:'Cara y pelo',frase:'El corte, la barba, las gafas y el cuidado de la piel.',icono:'<path d="M3 13h10v4a5 5 0 0 1-10 0zM19 13h10v4a5 5 0 0 1-10 0zM13 15q3-3 6 0"/>',hojas:{pelo:'Pelo y barba',gafas:'Gafas',aseo:'Cuidado personal'}},
 cuidar:{nombre:'Comprar y cuidar',frase:'Qué comprar, cómo ver si es bueno, tu talla y su cuidado.',icono:'<path d="M4 9q3-3 6 0t6 0 6 0 6 0l-3 17H7zM11 16v5M16 16v5M21 16v5"/>',hojas:{comprar:'Qué comprar',calidad:'Reconocer la calidad',deseos:'Lista de deseos',tallas:'Tallas y arreglos',cuidado:'Cuidado de la ropa',orden:'Ordenar el armario'}},
 glosario:{nombre:'Glosario',frase:'Qué significa cada palabra, con dibujos.',icono:'<path d="M16 8Q10 4 4 6V25Q10 23 16 27 22 23 28 25V6Q22 4 16 8ZM16 8V27"/>',hojas:{palabras:'Palabras',etiquetas:'Etiquetas del conjunto'}}
}
const icono39=k=>'<svg viewBox="0 0 32 32" aria-hidden="true">'+lugares39[k].icono+'</svg>'
const lugarDe39=hoja=>Object.keys(lugares39).find(l=>lugares39[l].hojas?.[hoja])
let donde39=['',''],alturas39={}
// Dirección de cada hoja: #/colores/mezclar. Admite también el identificador de un bloque.
function leerRuta39(){
 let r='';try{r=decodeURIComponent(location.hash.slice(1))}catch{return ['inicio','']}
 if(!r.startsWith('/')){const h=r&&$(r)?.closest('.hoja39');return h?[lugarDe39(h.id.slice(5)),h.id.slice(5)]:['inicio','']}
 const [,l,h]=r.split('/'),lugar=lugares39[l]
 return !lugar?['inicio','']:[l,lugar.hojas?lugar.hojas[h]?h:Object.keys(lugar.hojas)[0]:'']
}
const rutaTexto39=([l,h])=>'#/'+(l==='inicio'?'':l+(h?'/'+h:''))
function mostrar39([l,h],y=0){
 donde39=[l,h]
 $('inicio39').hidden=l!=='inicio'
 $('workspace11').hidden=$('vistas39').hidden=l!=='probador'
 $('guide8').hidden=!h
 for(const s of document.querySelectorAll('.hoja39'))s.hidden=s.id!=='hoja-'+h
 for(const b of document.querySelectorAll('[data-l39]'))b.dataset.l39===l?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')
 if(h)$('barra39').innerHTML='<b>'+icono39(l)+lugares39[l].nombre+'</b>'+Object.entries(lugares39[l].hojas).map(([k,n])=>'<a href="#/'+l+'/'+k+'"'+(k===h?' aria-current="page"':'')+'>'+n+'</a>').join('')
 const actual=$('barra39').querySelector('[aria-current]')
 if(h&&actual)$('barra39').scrollLeft=actual.offsetLeft-(innerWidth-actual.offsetWidth)/2
 if(l==='inicio')pintarInicio39()
 document.title=(h?lugares39[l].hojas[h]+' · ':l==='probador'?'Probador · ':'')+'Armario'
 scrollTo(0,y)
}
// Va a un apartado y lo apunta en el historial, para que «atrás» vuelva a donde estabas.
function ir39(l,h=''){
 for(const d of document.querySelectorAll('dialog[open]'))d.close()
 if(lugares39[l]?.hojas&&!h)h=Object.keys(lugares39[l].hojas)[0]
 if(l===donde39[0]&&h===donde39[1])return scrollTo(0,0)
 alturas39[rutaTexto39(donde39)]=scrollY
 history.pushState(null,'',rutaTexto39([l,h]))
 mostrar39([l,h])
 if(h)document.querySelector('#hoja-'+h+' h2')?.focus({preventScroll:true})
}
function senalar39(el){
 for(let d=el.closest('details');d;d=d.parentElement.closest('details'))d.open=true
 el.scrollIntoView({block:'start'})
 el.classList.remove('aviso35');void el.offsetWidth;el.classList.add('aviso35')
}
// Abre la hoja que contiene un elemento y baja hasta él.
function goGuide(id){
 const el=$(id),hoja=el.closest('.hoja39'),h=hoja.id.slice(5)
 ir39(lugarDe39(h),h)
 if(hoja.firstElementChild!==el)senalar39(el)
}
// Índice de cada hoja larga, a partir de sus títulos.
function indice39(hoja){
 const t=[...hoja.querySelectorAll('.tema39>h3,.bloque35>h3,#interior32 h3,#pelo33 h3,#cuellos19 summary')].filter(e=>!e.closest('.regla39')&&e.textContent!=='Fuentes consultadas')
 const titulo=hoja.querySelector('h2'),intro=titulo.nextElementSibling
 if(t.length<3)return
 const caja=document.createElement('div')
 caja.className='salto39'
 for(const e of t){const b=document.createElement('button');b.textContent=e.textContent;b.onclick=()=>senalar39(e.closest('.bloque35')||e);caja.append(b)}
 intro.after(caja)
}
// Portada: un armario abierto en el que cada hueco es un apartado.
const lomos39=['Solapa','Canalé','Drop','Oxford']
const etiqueta39=(t,i)=>'<span class="colgante39"><svg viewBox="0 0 32 32">'+i+'</svg>'+t+'</span>'
// Los seis tonos con mejor nota junto al rostro, uno por familia.
const mejores39=()=>tintas.map((t,i)=>i).sort((a,b)=>tintas[b].near-tintas[a].near||a-b).filter((c,n,a)=>a.findIndex(v=>family(v)===family(c))===n).slice(0,6)
const visuales39={
 probador:()=>{
  const de=a=>a.map(k=>look[k]).filter(i=>db[i]),x=de([10,3,0,9,1]),z=look[2],extras=de([4,11,7,12,5,6,8,13]),r=score(look)
  return '<div class="barra-perchas39">'+(x.length?x.map(i=>'<span><svg viewBox="0 0 40 26"><path d="M20 14V9a4 4 0 1 0-4-4M20 14 3 25M20 14 37 25"/></svg>'+photo(i,true)+'</span>').join(''):'<em>'+(homeOnly&&!owned.size?'Aún no has marcado prendas tuyas. Ábrelo y toca «La tengo» en el catálogo.':'Tu conjunto está vacío. Empieza por una prenda.')+'</em>')+'</div>'+(db[z]||extras.length?'<div class="suelo39">'+(db[z]?'<div class="zapato39">'+photo(z,true)+'</div>':'')+(extras.length?'<div class="detalles39'+(extras.length<3?' pocos39':'')+'">'+extras.map(i=>photo(i,true)).join('')+'</div>':'')+'</div>':'')+(r.total?'<div class="nota39"><b>'+fmt(r.total)+'</b><small>'+(r.complete?'tu conjunto':'parcial')+'</small></div>':'')
 },
 colores:()=>'<div class="pila39">'+mejores39().map(c=>'<i style="background-color:'+tintas[c].hex+'"></i>').join('')+'</div>',
 ponerme:()=>'<div class="colgantes39">'+etiqueta39('Boda','<path d="M6 8 16 13 26 8V22L16 17 6 22Z"/>')+etiqueta39('Cena','<path d="M11 4V12a3 3 0 0 0 6 0V4M14 4V28M23 28V4q-4 4-4 12h4"/>')+etiqueta39('Trabajo','<path d="M4 10h24v16H4zM12 10V6h8v4M4 17h24"/>')+'</div>',
 llevarlo:()=>'<div class="trio39">'+[tintID(20,7),tintID(77,1),70].map(i=>'<span>'+photo(i,true)+'</span>').join('')+'</div>',
 cara:()=>'<div class="espejo39">'+dibujoGafa35('panto','carey')+'</div>',
 cuidar:()=>'<div class="cuida39">'+['agua30','plancha2','sombra'].map(simbolo35).join('')+'</div>',
 glosario:()=>'<div class="libros39">'+lomos39.map(t=>'<span>'+t+'</span>').join('')+'</div>'
}
// Variar desde la portada: usa las mismas propuestas que el Probador y cambia la ropa colgada sin salir de aquí.
const variar56='<div class="variar56"><button id="antes56" aria-label="Idea anterior" onclick="selectIdea(position-1)">‹</button><p id="idea56" aria-live="polite"></p><button id="mio56" onclick="selectIdea(-1)">Volver al mío</button><button id="variar56" onclick="suggest()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 0 1 14-4l2 2M20 3v5h-5M20 14a8 8 0 0 1-14 4l-2-2M4 21v-5h5"/></svg><span></span></button></div>'
function pintarVariar56(){
 const buscando=$('suggest').disabled,idea=ranking&&position>=0,para=[occasion?occasions[occasion]:'',season?seasonList[season]:''].filter(Boolean).join(' · ')
 $('antes56').hidden=$('mio56').hidden=!idea
 $('idea56').innerHTML='<b>'+(idea?'Idea '+(position+1)+' de '+ranking.rows.length:'Tu conjunto')+'</b>'+(para?'<small>Para '+para.toLowerCase()+'</small>':'')
 $('variar56').disabled=buscando
 $('variar56').lastElementChild.textContent=buscando?'Buscando…':'Variar'
}
// Se llama al cambiar el conjunto. Solo repinta el hueco del Probador.
function pintarPerchero56(){
 if(donde39[0]!=='inicio'||!$('variar56'))return
 document.querySelector('.h39-probador .visual39').innerHTML=visuales39.probador()
 pintarVariar56()
}
const atajosProbador39=[['Catálogo','switchHome(false)'],['Mi armario','switchHome(true)'],['Mis conjuntos','savedLooks()']]
function hueco39(k){
 const l=lugares39[k],atajos=l.hojas?Object.entries(l.hojas).map(([h,n])=>'<a href="#/'+k+'/'+h+'">'+n+'</a>'):atajosProbador39.map(([n,f])=>'<button onclick="'+f+'">'+n+'</button>')
 return '<div class="hueco39 h39-'+k+'">'+(k==='probador'?variar56:'')+'<div class="visual39" aria-hidden="true">'+visuales39[k]()+'</div><div class="texto39"><h2><button onclick="ir39(\''+k+'\')">'+icono39(k)+l.nombre+'</button></h2><p>'+l.frase+'</p><div class="atajos39">'+atajos.join('')+'</div></div></div>'
}
const buscados39=['Dos azules marinos','Boda de día','Cuello semiabierto','Calcetines con botas','Mancha de vino']
function pintarInicio39(){
 $('mueble39').innerHTML=Object.keys(lugares39).map(hueco39).join('')
 pintarVariar56()
 diario35()
}
function initLugares39(){
 $('nav39').innerHTML=Object.entries(lugares39).map(([k,l])=>'<a href="#/'+k+'" data-l39="'+k+'">'+l.nombre+'</a>').join('')
 $('pie39').innerHTML='<a href="#/" data-l39="inicio"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 4H26V27H6ZM16 4V27M13 14V18M19 14V18M8 27V29M24 27V29"/></svg>Portada</a><a href="#/probador" data-l39="probador">'+icono39('probador')+'Probador</a><button onclick="abrirBuscador39()"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="14" cy="14" r="9"/><path d="M21 21l7 7"/></svg>Buscar</button><button onclick="savedLooks()"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27S5 20 5 12a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 8-11 15-11 15Z"/></svg>Guardados</button>'
 $('inicio39').innerHTML='<div class="hola39"><h1>¿Qué necesitas?</h1><button class="campo39" onclick="abrirBuscador39()"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>Busca algo o pregunta qué ponerte</button><div class="chips35">'+['¿Qué calcetines van con esto?',...buscados39].map(t=>'<button onclick="abrirBuscador39(\''+t+'\')">'+t+'</button>').join('')+'</div></div><div class="mueble39" id="mueble39"></div><div id="diario35"></div>'
 $('favoritos39').innerHTML=mejores39().map(i=>'<button onclick="toneDetails('+i+')"><i style="background-color:'+tintas[i].hex+'"></i><b>'+tintas[i].name+'</b><small>Nota '+num11(tintas[i].near)+'</small></button>').join('')
 for(const h of document.querySelectorAll('.hoja39')){
  for(const d of h.querySelectorAll('.regla39,#cuellos19 details'))enlazar31(d)
  enlazar31(h);indice39(h)
  const t=h.querySelector('h2');t.tabIndex=-1;t.setAttribute('aria-level','1')
 }
 history.scrollRestoration='manual'
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return
  e.preventDefault()
  const r=a.getAttribute('href')
  if(r.startsWith('#/')){const [,l,h]=r.split('/');ir39(l||'inicio',h)}else goGuide(r.slice(1))
 })
 addEventListener('popstate',()=>{
  // Con una ficha abierta, «atrás» la cierra y se queda en la misma página.
  const abiertos=document.querySelectorAll('dialog[open]')
  if(abiertos.length){for(const d of abiertos)d.close();return history.pushState(null,'',rutaTexto39(donde39))}
  alturas39[rutaTexto39(donde39)]=scrollY
  const r=leerRuta39();mostrar39(r,alturas39[rutaTexto39(r)]||0)
 })
 mostrar39(leerRuta39())
}
