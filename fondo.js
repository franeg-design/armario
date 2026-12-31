// Fondo de armario. La lista de básicos se cruza con «Mi armario» para contar conjuntos y sugerir la próxima compra.
const azulClaro35=[7,27],marron35=[12,54,66,67,68],oscuro35=[1,2,5,6,8,9,13,23,28,35,36,37,38,54]
// Tramo, nombre, modelo y color de muestra, modelos y colores que también sirven, por qué y en qué fijarte.
const basicos35=[
 [1,'Camisa azul claro',20,7,[20,21,22,23,26,27,28,86,131],azulClaro35,'Es la camisa más combinable. Va con traje, con chino y con vaquero, sola o bajo un jersey.','Lisa y de algodón. Si la llevas mucho sin corbata, un cuello semiabierto o abotonado se mantiene en su sitio.'],
 [1,'Jersey fino azul marino',87,1,[10,17,87],[1,28,35],'Abriga, viste y cabe bajo una americana. El cuello redondo sirve con camisa y con camiseta.','Merino o algodón fino, sin logotipo. Si es cachemira, desconfía de la muy barata.'],
 [1,'Vaquero oscuro recto',40,13,[30,40],[1,6,13,64],'Oscuro y liso, casi parece un pantalón de vestir. Es el que mejor convive con una americana.','Sin rotos ni lavados. El muslo, con aire. El bajo, apoyado sin amontonarse.'],
 [1,'Pantalón gris de lana',45,3,[31,42,43,45],[3,8,20,22,23],'El gris medio admite zapato negro y marrón, y se distingue de cualquier americana azul.','Lana fría para casi todo el año, franela para el frío.'],
 [1,'Mocasín de ante marrón oscuro',62,12,[62,124],marron35,'Probablemente el zapato más versátil. Vale con lana, chino y vaquero.','El talón, sujeto. Al no llevar cordones, la talla ha de ser exacta.'],
 [1,'Zapatilla blanca de piel',60,0,[60,116],[0,17],'Resuelve el fin de semana y aligera un conjunto cuidado.','De perfil bajo, lisa y sin letras grandes. Limpia siempre.'],
 [1,'Camiseta blanca',0,0,[0,1,2,129,146],[0],'Sola, bajo una cazadora o asomando por un jersey.','Con cuerpo, de 180 g o más, para que no transparente.'],
 [1,'Americana azul marino',56,1,[56,103],[1,28,35],'Es la primera chaqueta que recomiendan los especialistas. Sube de nivel todo lo que tiene debajo.','Con textura y poca estructura parece menos de uniforme. Mira el hombro antes que el precio.'],
 [2,'Camisa blanca',20,0,[20,21,22,23,26,27,28,86,131],[0],'La más formal. Necesaria en ceremonias y perfecta bajo cualquier tono oscuro.','Comprueba a contraluz que la tela no transparente.'],
 [2,'Polo de punto oscuro',11,2,[11,84,16],oscuro35,'Tiene cuello como una camisa y la comodidad de un jersey. Ideal para cenas.','De manga larga y punto fino para usarlo con americana.'],
 [2,'Chino claro',41,10,[32,33,34,35,41,47,46,114,148],[10,17,20,24,58],'Da luz a todo lo oscuro que ya tienes y descansa al vaquero.','Algodón firme. El beige piedra resulta más discreto que el amarillento.'],
 [2,'Botín de ante oscuro',61,12,[61,64,125],marron35,'Hace en otoño e invierno lo que el mocasín en verano.','Chelsea si quieres línea limpia, chukka si prefieres cordones.'],
 [2,'Cazadora corta',50,12,[50,51,52,53,55,83,128],[1,6,8,11,12,13,28,54,66,67,68],'El punto medio entre americana y ropa deportiva.','Que termine a la altura del cinturón. Ante, lana o algodón mate, sin adornos.'],
 [2,'Abrigo recto',58,8,[58,111],[1,3,6,8,23,28],'En invierno es lo que más se ve. Tapa la americana y ordena lo demás.','Largo cerca de la rodilla y sitio para una chaqueta debajo.'],
 [3,'Traje oscuro',100,1,[100,101],[1,8,28],'Bodas, funerales y reuniones importantes. La chaqueta y el pantalón de un traje liso no siempre funcionan por separado.','Marino o marengo, de lana lisa y sin brillo.'],
 [3,'Zapato negro de cordones',117,6,[65,117],[6,9],'El compañero del traje. Sin él, el traje se queda a medias.','Piel lisa. Oxford para ceremonia, Derby si también lo usarás con pantalón de lana.'],
 [3,'Gabardina o chaqueta de lluvia',110,1,[80,110,144],[1,6,8,10,11,28,38],'El abrigo de lana y el ante sufren con la lluvia. Esta pieza los salva.','Con hueco para una americana si la vas a llevar encima.'],
 [3,'Jersey gris de lana gruesa',18,3,[13,14,15,18,147],[3,8,20,22,23],'Añade textura al vaquero y al chino en los meses fríos.','Lana de cordero. Es más resistente que la cachemira y se cuida mejor.']
]
const tramos35=['','La base','Lo que multiplica','Para lo importante']
const muestra35=n=>tintID(basicos35[n][2],basicos35[n][3])
// Prenda marcada como propia que cubre un básico.
const cubre35=n=>[...owned].find(i=>basicos35[n][4].includes(model(i))&&basicos35[n][5].includes(db[i].c))
// Conjuntos posibles, sin avisos firmes, con las prendas indicadas en cada posición.
function posibles35(arriba,pantalon,calzado,capas){
 const [e,o]=[season,occasion],out=[]
 season=0;occasion=0
 try{
  const mirar=x=>{if(compatible(x,true)&&!avisos24(x).some(a=>!a.soft))out.push(x)}
  for(const a of arriba)for(const s of calzado)for(const j of [null,...capas]){
   if(j!=null&&suit(j))mirar([a,null,s,j])
   else for(const p of pantalon)mirar([a,p,s,j])
  }
 }finally{season=e;occasion=o}
 return out
}
let todos35=null
function conjuntosBasicos35(){
 if(!todos35){
  const id=basicos35.map((_,n)=>muestra35(n)),en=s=>id.filter(i=>slot(i)===s)
  todos35=posibles35(en(0),en(1),en(2),en(3)).map(x=>x.filter(i=>i!=null).map(i=>id.indexOf(i)))
 }
 return todos35
}
const cuenta35=tengo=>conjuntosBasicos35().filter(c=>c.every(n=>tengo.has(n))).length
function marcar35(n){
 const i=muestra35(n),m=model(i)
 if(!families[m].includes(i)){
  families[m].push(i);variants.push(i)
  put('moreColors',[...new Set([...read('moreColors',[]),i])])
 }
 markHome(i)
}
function pintarFondo35(){
 const tengo=new Set([...basicos35.keys()].filter(n=>cubre35(n)!=null)),total=cuenta35(tengo)
 const faltan=[...basicos35.keys()].filter(n=>!tengo.has(n)).map(n=>({n,abre:cuenta35(new Set([...tengo,n]))-total}))
 // Se completa un tramo antes de pasar al siguiente. Dentro de él gana lo que abre más conjuntos y, si empata, el orden de la lista.
 const tramo=Math.min(...faltan.map(f=>basicos35[f.n][0])),proxima=faltan.filter(f=>basicos35[f.n][0]===tramo).sort((a,b)=>b.abre-a.abre)[0]
 const cuantos=v=>v===1?'1 conjunto':v+' conjuntos'
 repintar35('fondo35','<div class="marcador35"><div><b>'+tengo.size+'<span> de '+basicos35.length+'</span></b><small>básicos cubiertos</small></div><div><b>'+total+'</b><small>conjuntos distintos que ya puedes hacer con ellos</small></div><div class="bar"><div style="width:'+100*tengo.size/basicos35.length+'%"></div></div></div>'+
 (proxima?'<div class="proxima35"><span class="foto35">'+photo(muestra35(proxima.n))+'</span><div><div class="eyebrow">'+(tengo.size?'Tu próxima compra':'Yo empezaría por aquí')+'</div><h4>'+basicos35[proxima.n][1]+'</h4><p>'+basicos35[proxima.n][6]+(proxima.abre?' Con lo que ya tienes, suma <strong>'+cuantos(proxima.abre)+'</strong>.':'')+'</p><p><b>En qué fijarte.</b> '+basicos35[proxima.n][7]+'</p><button class="main" onclick="shop9('+muestra35(proxima.n)+')">Buscar en tiendas</button></div></div>':'<p class="explain">Tienes cubiertos todos los básicos. A partir de aquí compra por gusto, y solo lo que combine con tres prendas tuyas.</p>')+
 [1,2,3].map(t=>'<h4>'+t+'. '+tramos35[t]+'</h4><div class="basicos35">'+[...basicos35.keys()].filter(n=>basicos35[n][0]===t).map(n=>{
  const propia=cubre35(n),b=basicos35[n],otra=propia!=null&&propia!==muestra35(n),f=faltan.find(v=>v.n===n)
  return '<div class="'+(propia!=null?'tengo35':'')+'"><span class="foto35">'+photo(propia??muestra35(n))+'</span><b>'+b[1]+'</b><p>'+(propia==null?b[6]:otra?'La cubres con '+label(propia).toLowerCase()+' en '+tono30(db[propia].c)+'.':'La tienes.')+'</p>'+(f?.abre?'<small>Suma '+cuantos(f.abre)+'</small>':'')+(otra?'':'<button class="own10" aria-pressed="'+(propia!=null)+'" onclick="marcar35('+n+')">'+(propia!=null?'✓ La tengo':'+ La tengo')+'</button>')+'</div>'
 }).join('')+'</div>').join(''))
}
const preguntas35=['Combina con al menos tres prendas que ya tengo','Me queda bien hoy, sin esperar a que ceda ni a cambiar de peso','El color está entre los que me favorecen','No tengo ya algo casi igual','Me la pondría esta misma semana','La compraría aunque no estuviera rebajada']
let compra35=new Set()
function responde35(n){compra35.has(n)?compra35.delete(n):compra35.add(n);pruebaCompra35()}
function pruebaCompra35(){
 const n=compra35.size,[t,c]=n===6?['Cómprala. Pasa todas las pruebas.','e2']:n>=4?['Piénsala hasta mañana. Si sigues queriéndola, adelante.','e1']:n?['Déjala en la percha. Todavía le faltan razones.','e0']:['Marca las frases que sean ciertas.','']
 $('prueba35').innerHTML=preguntas35.map((p,k)=>'<label><input type="checkbox" onchange="responde35('+k+')" '+(compra35.has(k)?'checked':'')+'>'+p+'</label>').join('')+'<p class="veredicto35 '+c+'" aria-live="polite"><b>'+n+' de 6.</b> '+t+'</p>'
}
function coste35(){
 const uso=k=>{const v=c=>Math.max(+$('c35-'+k+c).value||0,0),usos=v('u')*12*v('a');return usos?v('p')/usos:null}
 const a=uso('a'),b=uso('b'),e=v=>v==null?'—':v.toFixed(2).replace('.',',')+' €'
 $('coste35').innerHTML='<div><b>'+e(a)+'</b><small>cada uso de la A</small></div><div><b>'+e(b)+'</b><small>cada uso de la B</small></div><p>'+(a==null||b==null?'Rellena precio, usos y años de las dos.':Math.abs(a-b)<.005?'Salen igual. Quédate con la que mejor te siente.':'La '+(a<b?'A':'B')+' sale más barata cada vez que te la pones.')+'</p>'
}
const campoCoste35=(k,n,p,u,a)=>'<fieldset><legend>'+n+'</legend>'+[['p','Precio (€)',p],['u','Usos al mes',u],['a','Años que dura',a]].map(([c,t,v])=>'<label>'+t+'<input type="number" min="0" step="any" inputmode="decimal" id="c35-'+k+c+'" value="'+v+'" oninput="coste35()"></label>').join('')+'</fieldset>'
function fondo35(){
 return bloque35('basicos','Dieciocho prendas que lo arreglan casi todo','basicos comprar primero lista capsula fondo falta orden imprescindibles','<p>Marca las que ya tienes. La cuenta usa lo que marques en <b>Mi armario</b> y te dice qué compra te abre más conjuntos.</p>'+mio35('fondo')+'<div id="fondo35"></div><p><small>El orden une las listas de los especialistas citados con la forma de combinar de esta aplicación. La cuenta usa prendas de muestra y deja fuera lo que las reglas desaconsejan. Es una orientación.</small></p>'+enlaces35(['planPS','camisasPS','chaquetasPS','pantalonesPS','zapatosPS','informalesPS','puntoPS','abrigosPS','capsulaMR']))+
 '<div class="dos35">'+bloque35('compra','¿Me lo compro?','comprar rebajas tienda dudas test impulso','<p>Úsalo en la tienda. Tarda menos que la cola de la caja.</p><div id="prueba35" class="prueba35"></div>')+
 bloque35('coste','¿Cara o barata?','precio coste uso barato caro ahorrar gastar','<p>Divide el precio entre las veces que te la pondrás.</p><div class="coste35">'+campoCoste35('a','Prenda A',180,4,5)+campoCoste35('b','Prenda B',40,1,2)+'</div><div id="coste35" class="cifras35" aria-live="polite"></div>')+'</div>'+
 bloque35('gastar','Dónde poner el dinero','invertir gastar ahorrar calidad marca','<div class="dos35"><div class="lado35 e2"><b>Merece la pena gastar</b>'+lista35(['<b>Zapatos.</b> Los buenos admiten cambio de suela y duran años.','<b>Americana y abrigo.</b> Se ven mucho y un mal hombro no tiene arreglo.','<b>El sastre.</b> Un arreglo sencillo mejora más que subir de marca.','<b>Un jersey de buena lana.</b> Saca menos bolitas y conserva la forma.'])+'</div><div class="lado35 e1"><b>Puedes ahorrar</b>'+lista35(['<b>Camisetas.</b> Se gastan pronto. Busca grosor antes que marca.','<b>Calcetines y ropa interior.</b> Varios iguales y listo.','<b>Chinos y vaqueros.</b> Hay buenos a precio medio. Lo que importa es el corte.','<b>Prendas de moda.</b> Si pasan en un año, que cuesten poco.'])+'</div></div><p>Planifica a tres o cuatro años y compra poco cada temporada. No hace falta llegar a la gama más alta.</p><p><small>El reparto es criterio de la aplicación. La idea de planificar a varios años es de Permanent Style.</small></p>'+enlaces35(['planPS','arreglosGG','zapatosAom']))
}
