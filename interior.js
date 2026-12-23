// Guía de calcetines y ropa interior. Una sola lógica alimenta el selector de la guía y los consejos del conjunto elegido.
const bota32=[61,64,68,69,125],vestido32=[31,42,43,45],ancho32=[37,39,46,113,114],cenido32=[30,36,38]
// Tonos en los que es fácil encontrar calcetines lisos.
const basicos32=[0,1,2,3,5,6,8,10,11,12,17,20,23,24,56,57]
let serie32=0
function pierna32(largo,tono='#466f8c',grueso=1.4){
 const id='p32-'+serie32++,forma='M33 2C31 22 36 40 38 58 39 68 39 74 36 79 30 87 18 90 11 95 7 98 8 104 13 104H50C57 104 60 98 59 90 58 80 57 70 60 56 64 38 63 20 61 2Z'
 const corte={rodilla:'M0 14H80V110H0Z',media:'M0 44H80V110H0Z',tobillera:'M0 74H80V110H0Z',invisible:'M0 93C16 100 40 100 50 86L80 80V110H0Z'}[largo]
 const goma={rodilla:'M32 19H64',media:'M35 49H63',tobillera:'M38 78H59'}[largo]
 return '<g><path class="piel32" d="'+forma+'"/><clipPath id="'+id+'"><path d="'+corte+'"/></clipPath><path clip-path="url(#'+id+')" d="'+forma+'" style="fill:'+tono+';stroke:#0004;stroke-width:'+grueso+'"/>'+(goma?'<path d="'+goma+'" style="fill:none;stroke:#fff9;stroke-width:1.2"/>':'')+'</g>'
}
const svg32=(caja,dentro,nombre)=>'<svg class="dibujo32" viewBox="0 0 '+caja+'" role="img" aria-label="'+nombre+'">'+dentro+'</svg>'
const prenda32={
 slip:'<path d="M14 22H86L84 38Q66 44 57 74H43Q34 44 16 38Z"/><path class="costura32" d="M42 29Q37 52 44 73M58 29Q63 52 56 73"/>',
 corto:'<path d="M14 22H86L90 60 54 63 50 54 46 63 10 60Z"/><path class="costura32" d="M42 29Q37 42 49 54M58 29Q63 42 51 54M11 55 46 58M54 58 89 55"/>',
 largo:'<path d="M14 22H86L89 86 55 88 50 54 45 88 11 86Z"/><path class="costura32" d="M42 29Q37 42 49 54M58 29Q63 42 51 54M11 81 45 83M55 83 89 81"/>',
 tela:'<path d="M16 22H84L97 78 55 82 50 56 45 82 3 78Z"/><path class="costura32" d="M50 29V54M4 73 45 77M55 77 96 73M26 30 20 72M74 30 80 72"/>'
}
const calzon32=(tipo,tono='#466f8c')=>'<g class="calzon32" style="fill:'+tono+'">'+prenda32[tipo]+'<rect x="13" y="14" width="74" height="10" rx="2" style="fill:#fff;fill-opacity:.55"/></g>'
const interior32=(tono='#c9ccd1')=>'<path class="calzon32" style="fill:'+tono+'" d="M34 8 12 20 4 42 20 48 24 40V92H76V40L80 48 96 42 88 20 66 8 50 46Z"/>'
// Puntadas de punto: cuanto más grandes, más grueso el calcetín.
function punto32(paso,trazo){
 let d=''
 for(let y=6;y<44;y+=paso)for(let x=4;x<92;x+=paso)d+='M'+x+' '+y+'l'+paso/2+' '+paso*.62+' '+paso/2+' -'+paso*.62
 return svg32('96 48','<rect width="96" height="48" rx="8" style="fill:#e3eaf0;stroke:none"/><path d="'+d+'" style="fill:none;stroke:#466f8c;stroke-width:'+trazo+'"/>','Muestra de punto')
}
const largos32=[['rodilla','Alto','Llega bajo la rodilla. Es el que mejor se queda en su sitio y el que pide el traje.'],['media','Media caña','Sube hasta media pantorrilla. Sirve con chinos, vaqueros y botines.'],['tobillera','Tobillero','Asoma por encima de la zapatilla. Déjalo para deporte.'],['invisible','Invisible','Queda oculto en el zapato. Verano, mocasín, náutico y zapatilla baja.']]
const largo32=k=>largos32.find(l=>l[0]===k)[1]
const cortes32=[
 ['slip','Slip','Sin pernera y con la ingle libre. No forma pliegues, así que cabe bajo un pantalón estrecho o de tiro bajo. El borde puede marcarse si aprieta.'],
 ['corto','Bóxer corto','Ajustado y con una pernera de pocos centímetros. Limpio bajo pantalón entallado. Si tienes el muslo ancho, puede subirse.'],
 ['largo','Bóxer ajustado','La opción más versátil. Cubre parte del muslo, evita el roce y sirve con todos los pantalones. Debe quedarse quieto al caminar.'],
 ['tela','Bóxer de tela','El calzoncillo clásico, suelto y fresco. Con pantalón estrecho o de lana fina se arruga y abulta. Bien con pantalón ancho y para dormir.']
]
const telasCalcetin32=[
 ['Algodón peinado','Suave, resistente y fácil de lavar. Se eliminan las fibras cortas y sale menos bolita. Absorbe el sudor, pero tarda en secar.','Diario, con chinos, vaqueros y zapatillas.'],
 ['Hilo de Escocia','Algodón mercerizado, un tratamiento que lo hace más liso, firme y algo brillante. Es fino y fresco. El nombre no garantiza la calidad: mira que sea de fibra larga.','Traje y pantalón de lana, sobre todo con calor.'],
 ['Lana merina','Lana fina que apenas pica. Regula la temperatura y retiene poco olor. Fina vale casi todo el año y gruesa abriga mucho.','Traje en versión fina. Botas e invierno en versión media o gruesa.'],
 ['Rizo','Es una forma de tejer. El interior lleva bucles, como una toalla, que amortiguan y absorben.','Deporte y botas. En un zapato de vestir ocupa demasiado.'],
 ['Seda o cachemira','Muy suaves y delicadas. La seda es fina y con brillo. La cachemira abriga y se desgasta antes.','Etiqueta la primera. Casa y frío la segunda.']
]
const telasInterior32=[
 ['Algodón con elastano','Transpira, aguanta lavados calientes y cuesta poco. Busca algodón de fibra larga y alrededor de un 5 % de elastano para que recupere la forma.','Todos los días.'],
 ['Modal y micromodal','Fibra que se obtiene de la madera de haya. Más suave y fina que el algodón, encoge menos y mantiene el color. Las más finas pueden sacar bolitas.','Bajo pantalón de vestir o entallado, y en piel sensible.'],
 ['Liocel','También sale de la madera y a veces se vende como Tencel. Fresco, resistente y rápido al absorber la humedad.','Verano y días largos.'],
 ['Lana merina fina','Abriga sin empapar y retiene poco olor. Cuesta más y pide lavado suave.','Frío, viajes y montaña.'],
 ['Microfibra','Poliamida o poliéster muy finos. Seca enseguida y casi no se marca. Puede dar más calor y guardar olor.','Deporte. Para diario elegiría algodón o modal.']
]
// Calcetín más próximo al pantalón que sea igual o más oscuro.
function tonoCalcetin32(c){
 const l=lightness[c]
 if(l>=88)return 10
 if(basicos32.includes(c)&&l<60)return c
 return basicos32.filter(k=>lightness[k]<=l-(l>=60?4:0)).sort((a,b)=>distancia30(a,c)-distancia30(b,c))[0]??6
}
// p y s son modelos de pantalón y calzado, c el color del pantalón, e la estación y top la prenda superior.
function consejo32({p,c,s,e=0,traje=false,top=null,topC=null}){
 const vestir=traje||vestido32.includes(p)||[65,117].includes(s),bota=bota32.includes(s),corta=p===112
 const verano=corta||[118,119].includes(s)||e===2&&!vestir&&!bota&&s!=null
 const frio=e===4,calor=e===2,zapatilla=zapatilla30.includes(s),vaquero=vaquero30.includes(p),claro=c!=null&&lightness[c]>=70
 const calcetin=verano?{largo:'invisible',grosor:'Fino',colores:[10],color:'Beige o el tono del interior del zapato',material:'Algodón con elastano y banda de silicona en el talón',por:'Se ve el tobillo limpio y el pie no roza. Comprueba que no asome por el borde.'}
 :(()=>{
  const k=c==null?null:vaquero&&lightness[c]<60?1:tonoCalcetin32(c),colores=k==null?[1,8]:[...new Set([k,zapatilla&&!vestir?3:lightness[k]<25&&!claro?8:null].filter(v=>v!=null))].slice(0,2)
  const largo=vestir?'rodilla':'media'
  const grosor=s===68?'Grueso':vestir||[62,124].includes(s)?'Fino':bota||frio?'Medio':'Fino o medio'
  const material=s===68?'Lana merina con algo de nailon, o rizo de algodón':vestir?(calor?'Hilo de Escocia o merino muy fino':frio?'Merino fino':'Hilo de Escocia o merino fino'):bota||frio?'Merino o algodón en canalé':'Algodón peinado, liso o en canalé'
  const por=(vestir?'El tono del pantalón alarga la pierna y el largo evita que se vea piel al sentarte. El grosor fino deja sitio en el zapato.':s===68?'La bota es ancha y rígida. Un calcetín grueso por encima de la caña evita el roce.':bota?'Ha de subir más que el botín para que la caña no roce.':'Pasa inadvertido al andar y no deja ver piel al sentarte.')+(claro?' Con pantalón claro, un tono algo más oscuro se ve mejor que el blanco.':'')
  return {largo,grosor,colores,color:colores.map((v,n)=>n?tono30(v):colors[v]).join(' o '),material,por}
 })()
 const fino=traje||[31,45,46,114].includes(p),cenido=cenido32.includes(p),ancho=ancho32.includes(p)
 const tipo=cenido?'corto':'largo'
 const interior={tipo,corte:cenido?'Bóxer corto o slip':ancho?'Bóxer ajustado, o de tela si te gusta suelto':'Bóxer ajustado',
  colores:claro?[10,20]:[6,3,1],color:claro?'Próximo a tu piel o gris claro. El blanco se nota':'El que quieras, liso. Negro, gris o marino',
  material:calor?'Micromodal, liocel o algodón fino':vestir?'Modal o algodón fino, con costuras planas':frio?'Algodón o merino fino':'Algodón con un poco de elastano',
  por:(claro?'Una tela clara o fina deja pasar la luz y el blanco contrasta con la piel. ':fino?'La lana fina marca los bordes, así que busca costuras planas y gomas suaves. ':'')+(corta?'Que la pernera quede oculta también al sentarte.':cenido?'Menos tela debajo significa menos pliegues.':'Este corte no se sube ni forma arrugas bajo el pantalón.')}
 let camiseta=null
 if(top!=null&&[20,21,22,23,24,25,26,27,28,29,85,86,106,107,131,132,133,134,135,136,137,138].includes(top)){
  const clara=topC==null||lightness[topC]>=70
  camiseta=top===24||calor&&!vestir?{color:'Mejor sin ella',colores:[],por:'Con calor o cuello muy abierto, la camiseta asoma y añade una capa.'}
  :{color:clara?'Próximo a tu piel o gris claro':'Gris o del tono de la camisa',colores:clara?[10,20]:[3],por:clara?'Bajo una camisa clara, el blanco dibuja el borde de la manga y del cuello.':'Una camisa oscura no deja ver la camiseta. Basta con que el cuello quede oculto.'}
 }
 return {calcetin,interior,camiseta}
}
const muestras32=a=>a.length?'<span class="tonos32">'+a.map(c=>'<i title="'+colors[c]+'" style="background:'+hex[c]+'"></i>').join('')+'</span>':''
const datos32=filas=>'<dl class="datos32">'+filas.map(([t,v])=>'<div><dt>'+t+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
function resultado32(r){
 const {calcetin:a,interior:b,camiseta:t}=r
 return '<div class="trio32"><div class="ficha32">'+svg32('70 108',pierna32(a.largo,hex[a.colores[0]]),'Calcetín '+largo32(a.largo).toLowerCase())+'<div><b>Calcetín</b>'+datos32([['Color',muestras32(a.colores)+a.color],['Grosor',a.grosor],['Largo',largo32(a.largo)],['Material',a.material]])+'<p>'+a.por+'</p></div></div>'+
 '<div class="ficha32">'+svg32('100 100',calzon32(b.tipo,hex[b.colores[0]]),b.corte)+'<div><b>Ropa interior</b>'+datos32([['Corte',b.corte],['Color',muestras32(b.colores)+b.color],['Material',b.material]])+'<p>'+b.por+'</p></div></div>'+
 (t?'<div class="ficha32">'+svg32('100 100',interior32(hex[t.colores[0]??0]),'Camiseta interior de pico')+'<div><b>Camiseta interior</b>'+datos32([[t.colores.length?'Color':'Consejo',muestras32(t.colores)+t.color],...(t.colores.length?[['Forma','Pico profundo, pegada y larga'],['Material','Algodón fino o modal']]:[])])+'<p>'+t.por+'</p></div></div>':'')+'</div>'
}
function delConjunto32(){
 const traje=suit(look[3]),k=traje?3:1,capa=modo25(look)
 const interiorVisible=capa&&capa!=='Cerrada',camisa=[look[0],look[9]].find(i=>group(i)===3)
 return {p:model(look[k]),c:db[look[k]]?.c??null,s:model(look[2]),e:season,traje,top:interiorVisible?null:model(camisa)??null,topC:db[camisa]?.c??null}
}
// Consejos al pie de «Cómo llevar este conjunto».
function detalles26(){
 const d=delConjunto32(),calc=model(look[8]),r=consejo32(d),l=r.calcetin.largo
 let ojo=''
 if(calc===79&&l!=='invisible')ojo='Cambiaría los calcetines invisibles que has elegido por unos '+(l==='rodilla'?'altos':'de media caña')+'.'
 if([77,78].includes(calc)&&l==='invisible')ojo='Cambiaría los calcetines largos que has elegido por unos invisibles.'
 return '<div class="explain interior32"><b>Lo que va debajo</b>'+(ojo?'<p class="warn22">'+ojo+'</p>':'')+resultado32(r)+'<p>Lleva la goma del calzoncillo por debajo de la cinturilla, sin que asome al agacharte.</p><button class="second full" onclick="goGuide(\'interior32\')">Guía de calcetines y ropa interior</button></div>'
}
// Selector de la guía.
const pantalones32=[['Traje','traje'],['Pantalón de lana',45],['Chino',41],['Vaquero recto',40],['Vaquero o pantalón estrecho',36],['Pantalón ancho',37],['Pana',44],['Pantalón de lino',114],['Bermuda',112]]
const calzados32=[['Zapato de cordones',65],['Mocasín',62],['Botín',61],['Bota gruesa',68],['Zapatilla',60],['Náutico o alpargata',118]]
const tonosPantalon32=[1,8,3,20,6,13,31,12,10,17,0,11,2,5]
let eleccion32={p:2,c:10,s:1,e:0}
function elige32(campo,v){eleccion32[campo]=+v;pintarSelector32()}
function pintarSelector32(){
 const q=eleccion32,[,p]=pantalones32[q.p],traje=p==='traje',s=calzados32[q.s][1]
 const lista=(campo,titulo,filas)=>'<label>'+titulo+'<select onchange="elige32(\''+campo+'\',this.value)">'+filas.map(([t,v])=>'<option value="'+v+'" '+(q[campo]===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
 const formal=traje||p===45
 const raro=traje&&[60,118,68].includes(s)||p===112&&[65,61,68].includes(s)||p===45&&[118,68].includes(s)
 $('selector32').innerHTML='<div class="controls11">'+lista('p','Pantalón',pantalones32.map(([t],n)=>[t,n]))+lista('c','Color del pantalón',tonosPantalon32.map(c=>[colors[c],c]))+lista('s','Calzado',calzados32.map(([t],n)=>[t,n]))+lista('e','Estación',seasonList.map((t,n)=>[t,n]))+'</div>'+
 (raro?'<p class="warn22">Ese calzado y ese pantalón no suelen ir juntos. Mira las <a href="#reglas31">reglas de estilo</a>.</p>':'')+
 resultado32(consejo32({p:traje?null:p,c:q.c,s,e:q.e,traje,top:formal?20:null,topC:formal?0:null}))+
 '<button class="link" onclick="mio32()">Ver el consejo para el conjunto que tengo elegido</button>'
}
function mio32(){
 if(db[look[1]]||suit(look[3]))wear19()
 else msg('Elige antes un pantalón o un traje en tu conjunto.')
}
const tarjetas32=filas=>'<div class="telas32">'+filas.map(([n,t,u])=>'<div><b>'+n+'</b><p>'+t+'</p><p><strong>Úsalo en.</strong> '+u+'</p></div>').join('')+'</div>'
const parejas32=[[1,1,'Pantalón marino, calcetín marino'],[3,8,'Gris medio, el mismo gris o marengo'],[8,8,'Marengo, marengo o negro'],[13,1,'Vaquero oscuro, marino'],[10,24,'Chino claro, topo o beige oscuro'],[12,12,'Marrón, chocolate']]
function initInterior32(){
 $('interior32').innerHTML='<div class="eyebrow">Lo que va debajo</div><h2>Calcetines y ropa interior</h2><p>Se ven poco y se notan mucho. Dime qué te pones y te digo color, grosor, largo y material. Más abajo tienes el porqué de cada cosa.</p><div id="selector32"></div>'+
 '<h3>Calcetines</h3><div class="bloques32"><div><h4>Color</h4><p>La regla que nunca falla es acercarlo al pantalón, no al zapato. Prolonga la pierna y pasa inadvertido. Si no llevas uno igual, elige uno más oscuro.</p><div class="parejas32">'+parejas32.map(([a,b,t])=>'<span><i style="background:'+hex[a]+'"></i><i style="background:'+hex[b]+'"></i>'+t+'</span>').join('')+'</div><p>El blanco, para deporte y zapatilla blanca. Con zapato y pantalón de vestir evítalo. Si quieres color o dibujo, que repita un tono que ya lleves y que el resto sea liso.</p></div>'+
 '<div><h4>Grosor</h4><div class="grosor32">'+[[5,.8,'Fino','Traje, zapato de cordones y mocasín. Casi no ocupa.'],[9,1.5,'Medio','Chinos, vaqueros, botín y zapatilla.'],[15,2.8,'Grueso','Bota ancha y frío. Pruébate la bota con ellos.']].map(([a,b,n,t])=>'<div>'+punto32(a,b)+'<b>'+n+'</b><p>'+t+'</p></div>').join('')+'</div><p>Un calcetín grueso en un zapato justo aprieta el pie y puede enfriarlo más. Si el zapato te baila, un grosor medio ayuda.</p></div></div>'+
 '<h4>Largo</h4><div class="largos32">'+largos32.map(([k,n,t])=>'<div>'+svg32('70 108',pierna32(k),n)+'<b>'+n+'</b><p>'+t+'</p></div>').join('')+'</div><p>La prueba es sentarte y cruzar las piernas. Con pantalón largo no debería verse piel.</p>'+
 '<h4>Material</h4>'+tarjetas32(telasCalcetin32)+'<p>La mayoría mezcla algo de nailon o poliamida y un poco de elastano. Está bien: refuerzan talón y puntera y evitan que se caigan. Busca la costura de la puntera plana para que no moleste.</p>'+
 '<h3>Calzoncillos</h3><h4>Corte</h4><div class="largos32">'+cortes32.map(([k,n,t])=>'<div>'+svg32('100 100',calzon32(k),n)+'<b>'+n+'</b><p>'+t+'</p></div>').join('')+'</div>'+
 '<div class="bloques32"><div><h4>Color</h4><p>Bajo un pantalón oscuro o grueso da igual, así que negro, gris y marino resuelven casi todo.</p><p>Bajo un pantalón claro o fino, como un chino crudo o un lino, elige un tono parecido al de tu piel o gris claro. El blanco es el que más se ve. Compruébalo a contraluz.</p><p>Lisos, sin letras grandes en la goma. Si asoma, que sea discreto.</p></div>'+
 '<div><h4>Talla y costuras</h4><p>'+(perfil.medidas.cintura?'Tu cintura guardada es '+escapar(perfil.medidas.cintura)+'. Búscala en la tabla de cada marca, porque la misma letra cambia de una a otra.':'Mide tu cintura y búscala en la tabla de cada marca, porque la misma letra cambia de una a otra.')+'</p><p>La goma ha de sujetar sin dejar marca. Si la pernera se enrolla, falta talla o largo. Si hace bolsas detrás, sobra.</p><p>Las costuras planas y una bolsa delantera con forma evitan roces. La etiqueta impresa es más cómoda que la cosida.</p></div></div>'+
 '<h4>Material</h4>'+tarjetas32(telasInterior32)+
 '<h3>Camiseta interior</h3><div class="bloques32"><div><p>Protege la camisa del sudor y abriga un poco. Es opcional. Si la llevas, no debería verse.</p><p><b>Cuello.</b> De pico profundo si dejas abierto el primer botón. La redonda solo con corbata o bajo un jersey cerrado.</p><p><b>Color.</b> Parecido a tu piel, y si no lo encuentras, gris claro. Bajo una camisa blanca, la camiseta blanca marca el borde.</p></div><div><p><b>Ajuste.</b> Pegada, de manga corta y lo bastante larga para quedarse dentro del pantalón.</p><p><b>Tejido.</b> Algodón fino o modal con algo de elastano. La de tirantes no protege las axilas.</p><p><b>Con frío.</b> Una térmica fina de merino abriga mucho y cabe bajo la camisa.</p></div></div>'+
 '<div class="bloques32"><div><h3>Un cajón completo</h3><ul><li>5 pares finos y altos, en marino, marengo y negro</li><li>5 pares de media caña, en marino, gris y algún tono tierra</li><li>4 pares invisibles y 2 o 3 gruesos de merino</li><li>10 calzoncillos, la mayoría bóxer ajustado oscuro y 3 en gris claro o tono piel</li><li>2 o 3 camisetas interiores, si usas camisa a menudo</li></ul><p><small>Es una propuesta para lavar una vez por semana. Ajústala a lo que más te pongas.</small></p><p>Compra varios pares iguales de cada calcetín. Si pierdes uno, los demás siguen sirviendo.</p></div>'+
 '<div><h3>Que duren</h3><ul><li>Lava los calcetines del revés y con colores parecidos.</li><li>Algodón a 40 °C. Merino y modal a 30 °C, sin suavizante.</li><li>La secadora caliente gasta el elastano. Mejor al aire.</li><li>Guárdalos doblados. Hacer una bola estira la goma.</li><li>Cámbialos cuando la goma ceda, la tela claree en el talón o el tejido quede áspero.</li></ul></div></div>'+
 '<details class="regla30"><summary>Fuentes consultadas</summary><p>El resumen, las cantidades y los consejos de lavado son criterio de la aplicación. En lavado manda siempre la etiqueta.</p><div class="fuentes30">'+enlaces30(['calcetin','calcetinGG','largoPS','calcetinMR','calcetinMM','interiorGG','interiorAG','interiorRM','escocia'])+'</div></details>'
 pintarSelector32()
}
// Lleva a la guía cuando se busca ropa interior en el catálogo.
function busqueda32(q){return /calcet|calzon|boxer|slip|interior|termic|ropa int/.test(norm(q))?'<div class="aviso32"><p>Para esto hay una guía con colores, grosor, largo y materiales.</p><button class="second full" onclick="goGuide(\'interior32\')">Calcetines y ropa interior</button></div>':''}
