// Buscador único. Recorre las hojas, el glosario, los colores y el catálogo, y lleva al punto exacto.
const vacias39=new Set('soy estoy quitar quito quita a al como con cual cuales cuando de del dos el ella en entre es esta este esto hay hacer la las le lo los llevar me mi mis muy no o para pero poner ponerme por puedo puede pueden que se ser si sobre son su tener tiene tienen tengo tienes tu un una uno unos unas va van vale y ya yo hago pongo pone usar uso quiero saber oye irian iria tal digo queda quedan quedaria voy mismo misma ir igual iguales encima tan mas mejor cosa cosas tambien vez bien mal hace hago mucho mucha estar algo compro'.split(' '))
// Otras formas de decir lo mismo.
const iguales39={jeans:'vaquero',jean:'vaquero',tejano:'vaquero',denim:'vaquero',blazer:'americana',celeste:'cielo',sueter:'jersey',jersei:'jersey',pullover:'jersey',deportiva:'zapatilla',tenis:'zapatilla',sneaker:'zapatilla',playera:'camiseta',gayumbo:'calzoncillo',calzon:'calzoncillo',colonia:'perfume',fragancia:'perfume',aroma:'olor',oriental:'especiada',mezclar:'combinar',combinar:'mezclar',pegar:'mezclar',entierro:'funeral',tanatorio:'funeral',curro:'trabajo',oficina:'trabajo',curriculo:'reunion',entrevista:'reunion',peluqueria:'pelo',peinado:'pelo',lentes:'gafas',anteojos:'gafas',zapato:'calzado',lavadora:'lavar',limpiar:'lavar',encoger:'secadora',correa:'cinturon',chubasquero:'anorak',plumas:'acolchado',plumifero:'acolchado',tamano:'talla',medida:'talla',modista:'sastre',violeta:'morado',lila:'lavanda',malva:'lavanda',purpura:'morado',impermeable:'gabardina',gorra:'gorro',sombrero:'gorro',cashmere:'cachemira',cachemir:'cachemira',comunion:'bautizo',padrino:'bautizo',cotillon:'nochevieja',navidad:'nochevieja',finde:'viaje',pelotilla:'bolita',pilling:'bolita',marengo:'antracita',granate:'burdeos',cafe:'marron',crema:'crudo',fular:'panuelo',calvo:'rapado',calvicie:'rapado',nochebuena:'nochevieja',tinta:'boligrafo',boli:'boligrafo',discoteca:'cena',cartera:'bolso',rinonera:'bolso',smoking:'esmoquin',tuxedo:'esmoquin',etiqueta:'esmoquin',banador:'playa',pijama:'casa',piscina:'playa',gimnasio:'deporte',gym:'deporte',correr:'deporte',running:'deporte',monte:'deporte',golf:'deporte',esqui:'deporte',desodorante:'sudor',transpirar:'sudor',cremallera:'arreglo',trastero:'ordenar'}
// Palabras con las que se puede preguntar por cada regla, aunque su texto no las use.
const clavesRegla39={
 marinos:'azul azules marino dos mismo tono distinto diferente parecido juntar',negroMarino:'marino negro juntar',marronNegro:'marron negro camel juntar',contraste:'americana chaqueta blazer pantalon mismo color parecido traje suelto',denim:'vaquero vaquera doble camisa cazadora',cuero:'cinturon zapato zapatos hebilla juego correa',calzado:'zapato zapatos marron negro pantalon',acentos:'cuantos colores vivos llamativos',tonal:'mismo color monocromatico gama entero',luz:'luz natural dia ventana negro gastado desteñido marino',panuelo:'pañuelo bolsillo corbata',
 formalidad:'mezclar elegante informal registro',ocasion:'trabajo cena reunion',ceremonia:'boda funeral acto invitado',oxford:'zapato vestir cordones chino vaquero',zapatillas:'zapatillas blancas traje deportivas',camiseta:'camiseta traje americana',corbata:'corbata nudo camisa',dibujos:'rayas cuadros estampado mezclar dibujos',temporada:'verano invierno lino pana telas',punto:'jersey grueso americana debajo',volumen:'ancho estrecho oversize silueta proporcion',abrigo:'abrigo largo americana encima',bermudas:'pantalon corto verano zapato',bajo:'largo pantalon dobladillo tobillo arrugas zapato',calcetines:'calcetin color pantalon',botones:'boton abrochar chaqueta americana chaleco'
}
const raiz39=w=>{
 if(w.length>4&&/[lnrdzj]es$/.test(w))w=w.slice(0,-2);else if(w.length>3&&w.endsWith('s'))w=w.slice(0,-1)
 return w.length>4?w.replace(/[aeo]$/,''):w
}
const palabras39=t=>norm(t).split(/[^a-z0-9ñ]+/).filter(Boolean)
const raicesIguales39=Object.fromEntries(Object.entries(iguales39).map(([a,b])=>[raiz39(a),raiz39(b)]))
let indiceB39=null
function crearIndice39(){
 const filas=[],mete=(tipo,titulo,claves,texto,donde,abrir,extra={})=>filas.push({tipo,titulo,texto:texto.replace(/\s+/g,' ').trim(),donde,abrir,...extra,campos:[titulo,claves,texto].map(t=>[...new Set(palabras39(t).map(raiz39))])})
 const claves={mezclar:'combinar juntar colores pegan',paleta:'favorecen piel moreno rubio pelirrojo colorimetria sientan tono mejores comparar',plan:'ocasion evento hoy',conjuntos:'ideas ejemplos looks outfits conjuntos hechos estilo estilos vestir casual',guias:'dudas dibujos paso a paso',deseos:'deseo comprar quiero capricho enlace foto guardar pendiente rebajas',reglas:'normas consejos formalidad proporcion dibujos',referencias:'fotos ejemplos lookastic',cuellos:'camisa jersey',zapatos:'zapato calzado bota botin mocasin zapatilla',abrigos:'abrigo chaqueta cazadora parka gabardina frio encima',cuerpo:'cuerpo figura altura barriga complexion proporcion silueta favorece',calidad:'calidad bien hecha costuras segunda mano',calcetines:'calcetin calzoncillo ropa interior boxer',perfumes:'perfume colonia fragancia olor aroma notas',complementos:'cinturon bolso mochila guantes reloj joyas',pelo:'corte barba peluquero',gafas:'montura sol',comprar:'compras basicos cuesta precio fondo armario',tallas:'medidas sastre ajuste corte',cuidado:'lavar planchar manchas',relojes:'reloj muneca correa',etiqueta:'traje esmoquin chaque frac gala invitacion',deporte:'gimnasio correr monte playa banador surf pijama casa',orden:'ordenar organizar guardar polilla',aseo:'piel afeitar unas desodorante higiene crema',palabras:'significado concepto diccionario',etiquetas:'dominante secundario acento leyenda'}
 const camino=(h,...r)=>[lugares39[lugarDe39(h)].nombre,lugares39[lugarDe39(h)].hojas[h],...r].join(' › ')
 const limpio=el=>{const c=el.cloneNode(true);for(const q of c.querySelectorAll('.origen35,.fuentes30,.otros46,#mistallas46,#comparar46,#deseos46,#seleccion51,#notas51,select,button,svg,summary,.salto39,.muestras39,h3,h4'))q.remove();for(const p of c.querySelectorAll('p,li,div,figcaption,dd,dt,b'))p.append(' ');return c.textContent}
 for(const hoja of document.querySelectorAll('.hoja39')){
  const h=hoja.id.slice(5),l=lugarDe39(h),intro=hoja.querySelector('h2').nextElementSibling
  mete('consejo',lugares39[l].hojas[h],claves[h]+' '+hoja.querySelector('h2').textContent,intro?.tagName==='P'?intro.textContent:'',lugares39[l].nombre,()=>ir39(l,h),{hoja:true})
  // Tarjetas y bloques con título propio.
  for(const b of hoja.querySelectorAll('.regla39,.bloque35,.carta33,#criterio30 .sourceCard,#criterio30 .mas46,#pelo33 .regla30,#cuellos19 details,#leyenda .trip8>div')){
   const t=(b.querySelector('h3,h4,summary')||b.querySelector('b')).textContent,id=b.id,tema=b.closest('.tema39')?.dataset.s39
   const volver=()=>{ir39(l,h);senalar39(id?$(id):[...hoja.querySelectorAll(b.tagName+'.'+[...b.classList].filter(c=>c!=='aviso35').join('.'))].find(x=>x.textContent.includes(t))||b)}
   const suelto=b.matches('#cuellos19 details,#leyenda .trip8>div')
   mete('consejo',t,(b.dataset.k35||clavesRegla39[id.slice(4)]||'')+(h==='mezclar'?' mezclar combinar color':h==='pelo'?' pelo barba':h==='conjuntos'?' conjunto':''),limpio(b),camino(h,...(tema&&h==='reglas'?[tema]:[])),suelto?()=>{ir39(l,h);senalar39(b)}:volver,{tenue:b.matches('.mas46')})
  }
 }
 // Calcetines y ropa interior: cada título, con el apartado al que pertenece.
 let padre=''
 for(const t of document.querySelectorAll('#interior32 h3,#interior32 h4')){
  if(t.tagName==='H3')padre=t.textContent
  let x='',n=t.nextElementSibling
  while(n&&!/^H[34]$/.test(n.tagName)&&!n.querySelector('h3,h4')){x+=limpio(n)+' ';n=n.nextElementSibling}
  mete('consejo',t.tagName==='H3'?padre:padre+' · '+t.textContent,'',x,camino('calcetines'),()=>{ir39('llevarlo','calcetines');senalar39(t)})
 }
 // Contenido que cambia según lo que se elige.
 looks19.forEach((a,n)=>mete('consejo',/^cuello/i.test(a[0])?a[0]:'Cuello con '+a[0].toLowerCase(),'camisa cuello puntas botones',[a[2],...a.slice(3,7)].map(t=>t.replace(/<[^>]*>/g,'').replace(/\.$/,'')).join('. ')+'.',camino('cuellos'),()=>{card19(n);goGuide('advice19')}))
 const mas={cena:'amigos restaurante cumpleaños',elegante:'gala aniversario',nochevieja:'fin de año uvas fiesta navidad',entrevista:'curriculum puesto empleo',bautizo:'comunion padrino primera',familia:'domingo barbacoa cumpleaños navidad',viaje:'avion tren escapada',teatro:'opera cine primera',funeral:'luto velatorio'}
 for(const [k,v] of Object.entries(planes35))mete('consejo',v[0],'ocasion plan conjunto ropa que me pongo '+(mas[k]||''),'Suma: '+v[3].join('. ')+'. Resta: '+v[4].join('. ')+'. '+v[5]+' Conjuntos: '+[...new Set(Object.values(v[2]).flat().map(o=>o[0]))].join(', ')+'.',camino('plan'),()=>{elegirPlan35(k);ir35('looks')})
 for(const [k,v] of Object.entries(cuidados35))mete('consejo','Cuidar '+v[0].toLowerCase(),'lavar secar planchar guardar limpiar cuidado','Cada cuánto: '+v[3]+' Lavar: '+v[4]+' Planchar: '+v[6]+' '+v[8],camino('cuidado'),()=>{elegirCuidado35(k);ir35('prendas')})
 for(const [t,x] of manchas35)mete('consejo','Mancha de '+t.toLowerCase(),'manchas quitar',x,camino('cuidado'),()=>ir35('manchas'))
 for(const [k,v] of Object.entries(monturas35))mete('consejo','Gafas · '+v[0],'montura gafas',v[2]+' '+v[3],camino('gafas'),()=>{verGafa35(k);ir35('probador')})
 for(const p of perfumes51)mete('consejo',p.casa+' · '+p.n,'perfume colonia '+[...p.m].map(k=>momentos51[k]+({c:' verano',f:' invierno',t:' oficina',n:' cena'}[k]||'')).join(' '),p.huele+' '+p.tipo+'. Lleva '+p.notas.flat().map(k=>notas51[k][0].toLowerCase()).join(', ')+'.',camino('perfumes'),()=>verPerfume51(p.id),{tenue:true})
 for(const [k,v] of Object.entries(notas51))mete('consejo','A qué huele: '+v[0].toLowerCase(),'perfume nota olor',v[2],camino('perfumes','Notas'),()=>verNota51(k),{tenue:true})
 for(const [id,t] of terminos31)mete('palabra',t.nombre,(t.formas||'').replace(/[^\p{L} ]+/gu,' '),t.texto,'Glosario',()=>glosa31(id))
 tintas.forEach((t,c)=>mete('color',t.name,alias22(c)+' color tono','','',()=>toneDetails(c),{c}))
 for(const m of allModels)for(const i of families[m])if(!filas.some(f=>f.i===i)){const c=db[i].c;mete('prenda',label(i),colors[c]+' '+alias22(c)+' '+tabs[group(i)]+(jeans16(m)?' vaquero':'')+(blazer30.includes(m)?' americana chaqueta':'')+(print20[m]?' estampado':''),'','',()=>detail(i),{i,m})}
 // Lo que ha apuntado la persona: sus tallas y su lista de deseos.
 for(const x of tallas46)mete('consejo',x.m+' · '+x.p+' · '+x.t,'talla tallas marca uso gasto',x.n||'',camino('tallas','Mis tallas'),()=>ir35('mistallas'))
 deseos46.forEach((v,n)=>mete('consejo',v.t||(v.u?tienda46(v.u):'Foto guardada'),'lista deseos comprar '+(v.u?tienda46(v.u):''),v.n||'',camino('deseos'),()=>v.f?(ir39('cuidar','deseos'),verDeseo46(n)):ir39('cuidar','deseos')))
 // Deporte, etiqueta, orden y la prueba del espejo, cada uno en su sitio.
 const mas55={gimnasio:'pesas entrenar chandal',correr:'running carrera',monte:'senderismo montana excursion mendi esqui nieve',playa:'banador piscina arena verano',surf:'neopreno olas mar',casa:'pijama bata dormir comodo sofa'}
 for(const [k,v] of Object.entries(planes55))mete('consejo',v[0],'que me pongo ropa '+mas55[k],v[1]+' '+v[3].join(' ')+' '+v[5],camino('deporte'),()=>{elegirSitio55(k);ir35('deporte55')})
 for(const [k,v] of Object.entries(codigos55))mete('consejo',v.n,'etiqueta invitacion boda gala vestir protocolo '+({esmoquin:'black tie pajarita fajin',frac:'white tie'}[k]||''),v.cuando+' '+v.quien+' '+v.piezas.map(p=>p[0]+': '+p[1]).join(' '),camino('etiqueta'),()=>{elegirCodigo55(k);ir35('etiqueta55')})
 for(const [id,n,t] of zonas55)mete('consejo','Ordenar · '+n.toLowerCase(),'orden armario colocar guardar donde',t,camino('orden'),()=>{pintarZona55(id);ir35('orden55')},{tenue:true})
 for(const [k,v] of Object.entries(espejo35))mete('consejo','Cómo debe quedarte · '+v[0].toLowerCase(),'queda grande pequeno ancho estrecho largo corto bien ajuste talla largo manga bajo '+(k==='americana'?'chaqueta traje':''),v[2].map(p=>p[2]+': '+p[3]).join(' '),camino('tallas'),()=>{elegirPrenda35(k);ir35('espejo')},{tenue:!'americana pantalon camisa'.includes(k)})
 for(const [t,x,k] of [['Qué ponerme con frío','frio invierno helada nieve viento abrigarse','Abrigo o parka encima, punto en medio y algo fino pegado al cuerpo. Mejor tres capas finas que una gorda.'],['Qué ponerme con calor','calor verano bochorno sol','Lino, algodón fino o piqué, colores claros y ropa que no se pegue.']])mete('consejo',t,x,k,camino('plan'),()=>ir35('capas'))
 // Funciones de la aplicación.
 mete('consejo','Copia de seguridad y cambio de móvil','copia seguridad importar exportar pasar movil tablet ipad dispositivo navegador perder datos borrar todo perfil','Descarga un archivo con tu perfil, tus prendas, tus conjuntos, tus tallas y tus deseos, e impórtalo en otro aparato. Para borrarlo todo, elimina los datos de esta web en los ajustes del navegador.','Mi perfil',()=>profile())
 mete('consejo','Mis conjuntos guardados','conjuntos guardados guardar favoritos corazon mis looks','Los que has guardado con el corazón en el Probador.','Probador',()=>savedLooks())
 mete('consejo','Mi armario: la ropa que tengo','mi armario ropa propia tengo marcar prendas mias','Marca en el catálogo lo que tienes en casa y combina solo con eso.','Probador',()=>{ir39('probador');switchHome(true)})
 const df=new Map()
 for(const f of filas)if(f.tipo==='consejo'||f.tipo==='palabra')for(const w of new Set(f.campos.flat()))df.set(w,(df.get(w)||0)+1)
 return {filas,df,vocabulario:[...new Set(filas.flatMap(f=>f.campos.flat()))]}
}
// Una letra de más, de menos o cambiada.
function casi39(a,b){
 if(Math.abs(a.length-b.length)>1||a===b)return a===b
 let i=0;while(i<a.length&&a[i]===b[i])i++
 const x=a.slice(i),y=b.slice(i)
 return x.slice(1)===y.slice(1)||x===y.slice(1)||x.slice(1)===y||x.length>1&&x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2)
}
function hallar39(texto){
 indiceB39??=crearIndice39()
 const {filas,df,vocabulario}=indiceB39
 let enteras=palabras39(texto).filter(w=>!vacias39.has(w))
 if(!enteras.length)enteras=palabras39(texto)
 // La palabra tal como se escribe decide si es el principio de otra. «Monte» no lo es de «montura», aunque sus raíces se parezcan.
 const escrita=new Map(enteras.map(w=>[raiz39(w),w.replace(/s$/,'')])),q=[...escrita.keys()],empieza=(x,w)=>x.startsWith(escrita.get(w)||w)
 const total=filas.length
 const opciones=q.map(w=>{
  const v=[[w,1]]
  if(raicesIguales39[w])v.push([raicesIguales39[w],.8])
  if(w.length>4&&!vocabulario.some(x=>x===w||empieza(x,w)))for(const x of vocabulario)if(casi39(w,x)&&!x.startsWith(w)&&!w.startsWith(x))v.push([x,.7])
  return v
 })
 const peso=[10,6,2]
 const rows=[]
 for(const f of filas){
  let n=0,casadas=0
  opciones.forEach((v,k)=>{
   let mejor=0
   for(const [w,factor] of v)f.campos.forEach((c,j)=>{
    const s=c.includes(w)?1:w.length>2&&c.some(x=>empieza(x,w))?.55:0
    if(s)mejor=Math.max(mejor,s*factor*peso[j]*Math.log(2+total/(1+(df.get(w)||0))))
   })
   if(mejor){n+=mejor;casadas++}
  })
  if(casadas)rows.push({f,casadas,n:n*(casadas/q.length)**2*(f.hoja?.9:f.tenue?.6:1)/(1+f.campos[0].length*.04)})
 }
 // Los consejos se ordenan por acierto y se descartan los que quedan lejos del mejor. Prendas y colores han de cumplir todas las palabras.
 rows.sort((a,b)=>b.n-a.n)
 const textos=rows.filter(r=>r.f.tipo==='consejo'||r.f.tipo==='palabra'),tope=textos[0]?.n||0
 const de=(t,n,min)=>textos.filter(r=>r.f.tipo===t&&r.n>=tope*min).slice(0,n)
 const sirven=rows.filter(r=>r.casadas===q.length),llenas=Math.max(0,...rows.slice(0,20).map(r=>r.casadas))
 const consejos=de('consejo',24,.18)
 if(!consejos.length)consejos.push(...textos.filter(r=>r.f.tipo==='consejo').slice(0,4))
 const prendas=[];for(const r of sirven)if(r.f.tipo==='prenda'&&prendas.length<16&&!prendas.some(p=>p.f.m===r.f.m))prendas.push(r)
 return {consejos,palabras:de('palabra',4,.3),colores:sirven.filter(r=>r.f.tipo==='color').slice(0,8),prendas,raices:opciones.flat().map(o=>o[0]),completa:llenas*2>q.length||llenas===q.length,primeroPalabra:textos[0]?.f.tipo==='palabra'}
}
// Marca las palabras buscadas y recorta el texto alrededor de la primera.
function marcar39(t,raices,largo,titulo){
 const trozos=t.split(/([\p{L}\p{N}]+)/u),acierta=w=>raices.some(r=>{const x=raiz39(norm(w));return x===r||r.length>3&&x.startsWith(r)})
 // Si el título ya responde, se enseña el texto desde el principio.
 const primero=titulo&&palabras39(titulo).some(acierta)?0:trozos.findIndex((w,i)=>i%2&&acierta(w))
 if(largo&&t.length>largo){
  const pos=trozos.slice(0,Math.max(0,primero)).join('').length,corte=t.lastIndexOf('. ',pos),desde=pos<largo*.7?0:corte>pos-90?corte+2:t.indexOf(' ',pos-50)+1
  return (desde&&corte+2!==desde?'… ':'')+marcar39(t.slice(desde,desde+largo).replace(/\s+\S*$/,''),raices)+'…'
 }
 return trozos.map((w,i)=>i%2&&acierta(w)?'<mark>'+escapar(w)+'</mark>':escapar(w)).join('')
}
let vistos39=[],mas39=false
const boton39=(f,dentro,clase)=>'<button class="'+clase+'" onclick="abrirHallado39('+(vistos39.push(f)-1)+')">'+dentro+'</button>'
function abrirHallado39(n){
 const f=vistos39[n]
 if(f.tipo!=='palabra')$('buscador39').close()
 f.abrir()
}
function pintarHallados39(){
 const q=$('texto39').value.trim(),caja=$('hallados39')
 ultima55=q
 vistos39=[]
 if(q.length<2){
  caja.innerHTML='<div class="eyebrow">Pregunta por lo que llevas en el Probador</div><div class="chips35">'+preguntas42.map(t=>'<button onclick="abrirBuscador39(\''+t+'\')">'+t+'</button>').join('')+'</div><div class="eyebrow">O busca cualquier otra cosa</div><div class="chips35">'+buscados39.concat('Marrón con negro','Botones de la americana','Gafas de sol').map(t=>'<button onclick="abrirBuscador39(\''+t+'\')">'+t+'</button>').join('')+'</div><div class="eyebrow">Ve a un apartado</div><div class="sitios39">'+Object.entries(lugares39).map(([k,l])=>'<a href="#/'+k+'">'+icono39(k)+'<b>'+l.nombre+'</b></a>').join('')+'</div>'
  return
 }
 const p=preguntar42(q),r=hallar39(p?.buscar||q),m=(t,n,titulo)=>marcar39(t,r.raices,n,titulo)
 // Tras una respuesta, los consejos escritos quedan debajo para ampliar.
 const frase=p?.buscar&&!p.sola,consejos=mas39?r.consejos:r.consejos.slice(0,p?.buscar?3:6)
 const partes={
  consejos:consejos.length?'<div class="eyebrow">'+(p?.buscar?'Para saber más':'Consejos')+'</div>'+consejos.map(({f})=>boton39(f,'<small>'+f.donde+'</small><b>'+m(f.titulo)+'</b>'+(f.texto?'<span>'+m(f.texto,150,f.titulo)+'</span>':''),'hallado39')).join('')+(r.consejos.length>consejos.length?'<button class="second full" onclick="mas39=true;pintarHallados39()">Ver '+(r.consejos.length-consejos.length)+' más</button>':''):'',
  palabras:r.palabras.length&&!frase?'<div class="eyebrow">Qué significa</div>'+r.palabras.map(({f})=>boton39(f,'<b>'+m(f.titulo)+'</b><span>'+m(f.texto,150)+'</span>','hallado39 palabra39')).join(''):'',
  prendas:r.prendas.length&&!frase?'<div class="eyebrow">Prendas</div><div class="fila39">'+r.prendas.map(({f})=>boton39(f,'<span class="foto35">'+photo(f.i)+'</span><b>'+f.titulo+'</b><small>'+colors[db[f.i].c]+'</small>','prenda39')).join('')+'</div>':'',
  colores:r.colores.length&&!frase?'<div class="eyebrow">Colores</div><div class="fila39 tonos39">'+r.colores.map(({f})=>boton39(f,'<i style="background:'+tintas[f.c].hex+'"></i>'+f.titulo,'')).join('')+'</div>':''
 }
 // Si se busca solo un color, primero van sus tonos.
 const soloColor=r.colores.length&&palabras39(q).every(w=>porColor42[raiz39(w)]||raicesIguales39[raiz39(w)]&&porColor42[raicesIguales39[raiz39(w)]]||/^(oscur|clar|color|tono)/.test(w))
 const izquierda=r.primeroPalabra?partes.palabras+partes.consejos:partes.consejos+partes.palabras,derecha=partes.prendas+partes.colores
 if(p?.general){caja.innerHTML=p.html;return}
 if(soloColor){caja.innerHTML=(p?.html||'')+'<div class="columnas39 una39"><div>'+partes.colores+partes.prendas+partes.consejos+partes.palabras+'</div></div>';return}
 caja.innerHTML=(p?.html||'')+(izquierda+derecha?(r.completa||p&&!p.perdida?'':'<p class="casi39">No hay nada con todas esas palabras. Esto es lo más parecido.</p>')+'<div class="columnas39'+(izquierda&&derecha?'':' una39')+'">'+(izquierda&&'<div>'+izquierda+'</div>')+(derecha&&'<div>'+derecha+'</div>')+'</div>':'<p>No encuentro nada con «'+escapar(q)+'». Prueba con una prenda, un color o una ocasión.</p>')
}
let ultima55=''
function abrirBuscador39(texto){
 const d=$('buscador39'),nueva=texto!=null
 // Sin texto, vuelve a lo último que se buscó y lo deja seleccionado.
 texto??=ultima55
 if(!d.innerHTML)d.innerHTML='<div class="cabecera-b39"><label class="campo39"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input id="texto39" type="search" autocomplete="off" enterkeyhint="search" placeholder="Busca o pregunta algo" aria-label="Buscar en toda la aplicación" oninput="mas39=false;pintarHallados39()" onkeydown="if(event.key===\'Enter\')this.blur()"></label><button aria-label="Cerrar" onclick="$(\'buscador39\').close()">✕</button></div><div id="hallados39" aria-live="polite"></div>'
 mas39=false
 if(modal.open)modal.close()
 if(!d.open){antes42=null;d.showModal()}
 $('texto39').value=texto
 pintarHallados39();d.scrollTop=0
 nueva&&texto?$('texto39').blur():($('texto39').focus(),$('texto39').select())
}
