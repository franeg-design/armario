// Zapatos: qué par va con cada pantalón y cada plan, los tipos, los detalles que cambian la formalidad y el orden de compra.
// Encaje con el pantalón: 2 va muy bien, 1 vale y 0 mejor no. El orden es traje, lana, chino, vaquero, pana, lino y bermuda.
// Planes: c ceremonia, o oficina, n cena, d diario. Los avisos del Probador (criterio.js) dicen lo mismo.
const pantalones52={traje:['Traje',100],lana:['Pantalón de lana',45],chino:['Chino',41],vaquero:['Vaquero',40],pana:['Pana',44],lino:['Lino',114],bermuda:['Bermuda',112]}
const planes52={todo:'Cualquier plan',c:'Ceremonia',o:'Oficina',n:'Cena',d:'Fin de semana'}
// Modelo, nombre, formalidad de 1 a 5, encaje, planes, aguanta la lluvia, cómo se reconoce, con qué va, con qué no y frase corta.
const zapatos52=[
 {m:117,n:'Oxford',f:5,e:[2,2,0,0,0,0,0],p:'con',agua:1,como:'Los cordones cierran en una V fina, porque las dos piezas van cosidas por debajo.',si:'Traje y pantalón de lana. En negro, para bodas y actos serios.',no:'Vaquero y chino. Queda demasiado formal.',corto:'El más formal. Negro para un acto y marrón oscuro para la oficina.'},
 {m:65,n:'Derby',f:4,e:[2,2,2,1,2,0,0],p:'cond',agua:1,como:'Las dos piezas de los cordones van sueltas y se abren del todo. Entra mejor un pie ancho.',si:'Traje de diario, lana, pana y chino.',no:'Bermuda y lino de playa.',corto:'Serio sin ser de ceremonia. Es el de cordones que más usarás.'},
 {m:69,n:'Chelsea de piel',f:4,e:[1,2,1,2,1,0,0],p:'ond',agua:1,como:'Botín sin cordones, con un elástico a cada lado.',si:'Pantalón de lana estrecho y vaquero oscuro.',no:'Pantalón corto o muy ancho.',corto:'Limpio y seco. Resuelve un día de lluvia con pantalón de vestir.'},
 {m:62,n:'Mocasín de ante',f:3,e:[1,2,2,2,2,2,1],p:'ond',agua:0,como:'Bajo y sin cordones. Si lleva una tira por encima con una ranura, se llama de antifaz.',si:'Casi todo, desde la lana hasta el vaquero oscuro.',no:'Ceremonias y lluvia.',corto:'El más versátil. Sube un vaquero y relaja una lana.'},
 {m:61,n:'Chelsea de ante',f:3,e:[0,1,2,2,2,0,0],p:'ond',agua:0,como:'El mismo botín, con tacto aterciopelado y sin brillo.',si:'Chino, vaquero y pana en otoño e invierno.',no:'Traje serio, bermuda y lluvia.',corto:'Lo que hace el mocasín en verano, en invierno.'},
 {m:64,n:'Chukka de ante',f:3,e:[0,1,2,2,2,0,0],p:'ond',agua:0,como:'Botín bajo con dos o tres pares de agujeros para los cordones.',si:'Vaquero, chino, pana y franela con americana de tweed.',no:'Traje.',corto:'Más relajado que un Chelsea, con el mismo pantalón.'},
 {m:125,n:'Botín desert',f:2,e:[0,0,2,2,1,1,0],p:'d',agua:0,como:'Una chukka de ante con suela de goma blanda, de color miel.',si:'Chino y vaquero con el bajo a la vista.',no:'Traje y pantalón de lana.',corto:'De fin de semana. El más claro alegra un vaquero oscuro.'},
 {m:66,n:'Zapatilla de ante',f:2,e:[0,0,2,2,2,1,1],p:'d',agua:0,como:'Baja, de línea fina, con la suela clara.',si:'Chino, pana y vaquero oscuro.',no:'Traje y lluvia.',corto:'Más vestida que una de tela y más cómoda que un zapato.'},
 {m:60,n:'Zapatilla de piel',f:2,e:[0,0,2,2,1,1,2],p:'nd',agua:1,como:'Lisa, baja, sin letras ni colores. La blanca es la más fácil.',si:'Vaquero, chino y bermuda.',no:'Pantalón de lana con raya, ceremonias y traje formal. Con un traje blando y sin corbata, sí.',corto:'Limpia y lisa, va con casi toda la ropa informal.'},
 {m:118,n:'Náutico',f:2,e:[0,0,1,1,0,2,2],p:'d',agua:0,como:'Mocasín con cordón alrededor y suela de goma que no marca.',si:'Bermuda, lino y chino en verano.',no:'Invierno, abrigo y pantalón de vestir.',corto:'De verano y sin calcetín a la vista.'},
 {m:119,n:'Alpargata',f:1,e:[0,0,1,0,0,2,2],p:'d',agua:0,como:'De tela, con la suela de cuerda.',si:'Lino y bermuda, con calor de verdad.',no:'Ciudad en otoño, chaqueta y agua. La cuerda se estropea.',corto:'Para el calor. El agua estropea la suela de cuerda.'},
 {m:116,n:'Zapatilla de lona',f:1,e:[0,0,2,2,0,1,2],p:'d',agua:0,como:'De tela, con la suela plana de goma.',si:'Vaquero, chino remangado y bermuda.',no:'Lana, pana y lluvia.',corto:'Ligera y sencilla. Mejor lisa y de un solo color.'},
 {m:63,n:'Zapatilla retro',f:1,e:[0,0,1,2,0,0,1],p:'d',agua:0,como:'Estrecha y baja, con bandas a los lados, como las de correr de los años setenta.',si:'Vaquero recto y chino informal.',no:'Pantalón de vestir.',corto:'Un toque deportivo sin parecer de gimnasio.'},
 {m:68,n:'Bota robusta',f:1,e:[0,0,1,2,2,0,0],p:'d',agua:1,como:'Cordones hasta el tobillo y suela gruesa con dibujo.',si:'Vaquero recto y pana, en días fríos o de barro.',no:'Traje, lana y pantalón muy ceñido.',corto:'La que pisa agua y frío. Con pantalón recto que la equilibre.'},
 {m:67,n:'Deportiva voluminosa',f:1,e:[0,0,0,1,0,0,0],p:'d',agua:0,como:'Suela gruesa y muchas piezas de malla.',si:'Vaquero o pantalón con algo de anchura.',no:'Lana, chino estrecho y cenas.',corto:'Solo si te gusta que se mire al pie.'}
]
const base52=m=>families[m][0],tengo52=(...ms)=>[...owned].find(i=>ms.includes(model(i)))
let pant52='chino',plan52='todo',agua52=false
const orden52=Object.keys(pantalones52)
function buscarZapato52(){
 const k=orden52.indexOf(pant52),pasa=z=>(plan52==='todo'||z.p.includes(plan52)&&(plan52!=='c'||pant52==='traje'))&&(!agua52||z.agua)
 const si=zapatos52.filter(z=>z.e[k]&&pasa(z)).sort((a,b)=>b.e[k]-a.e[k])
 return {si:si.filter(z=>z.e[k]===2),vale:si.filter(z=>z.e[k]===1),no:zapatos52.filter(z=>!z.e[k]).slice(0,4)}
}
// Lo que falla cuando ningún par sirve para el plan elegido.
const sinZapato52=()=>plan52==='c'?'Una ceremonia pide traje. Con '+pantalones52[pant52][0].toLowerCase()+' ningún zapato lo arregla, así que cambia antes el pantalón.':agua52?'Con lluvia, este pantalón no tiene buen zapato en el catálogo. Cámbialo por uno largo y oscuro.':'Para este plan, cambia antes el pantalón. Con '+pantalones52[pant52][0].toLowerCase()+' te quedas corto.'
const pieza52=z=>{const mio=tengo52(z.m),i=mio??base52(z.m);return '<button onclick="detail('+i+')"><span class="foto35">'+photo(i)+'</span><b>'+z.n+'</b><small>'+z.corto+'</small>'+(mio!=null?'<small class="mia35">✓ La tienes</small>':'')+'</button>'}
function cambiar52(que,v){if(que==='pant')pant52=v;else if(que==='plan')plan52=v;else agua52=!agua52;pintarZapatos52()}
const elegirPant52=k=>cambiar52('pant',k),elegirPlan52=k=>cambiar52('plan',k)
const tonos52={traje:'Con traje marino o gris, negro o marrón muy oscuro. Con traje negro, solo negro.',lana:'Marrón oscuro con gris medio y marino. Negro con marengo.',chino:'Marrón, siempre más oscuro que el pantalón. El blanco de una zapatilla va por libre.',vaquero:'Marrón con vaquero azul. Con vaquero negro, negro o marrón muy oscuro.',pana:'Marrones y burdeos. El negro corta mucho junto a los tonos tierra.',lino:'Marrones medios, piedra o azul marino. El negro pesa en verano.',bermuda:'Claros, marrones o marino, siempre bajos. El tobillo tiene que verse.'}
function pintarZapatos52(){
 const {si,vale,no}=buscarZapato52(),fila=a=>'<div class="prendas35 pares52">'+a.map(pieza52).join('')+'</div>'
 repintar35('zapatos52','<p class="paso35">1. ¿Qué pantalón llevas?</p>'+chips35(orden52.map(k=>[k,pantalones52[k][0]]),pant52,'elegirPant52')+
 '<p class="paso35">2. ¿Para qué plan?</p><div class="chips35">'+Object.entries(planes52).map(([k,n])=>'<button aria-pressed="'+(k===plan52)+'" onclick="elegirPlan52(\''+k+'\')">'+n+'</button>').join('')+'<button aria-pressed="'+agua52+'" onclick="cambiar52(\'agua\')">Llueve</button></div><div aria-live="polite">'+
 (si.length?'<h4>Van muy bien</h4>'+fila(si):'')+(vale.length?'<h4>'+(si.length?'También valen':'Valen')+'</h4>'+fila(vale):'')+(!si.length&&!vale.length?'<p class="veredicto35 e1">'+sinZapato52()+'</p>':'')+
 '<p><b>El color.</b> '+tonos52[pant52]+'</p>'+(no.length?'<p><b class="no50">Mejor no.</b> '+no.map(z=>z.n).join(', ')+'.</p>':'')+'</div>')
}
// Zapato de perfil. Cambia lo que se dibuja encima.
const perfil52=(dentro,nombre)=>svg46('160 100','<path class="cuero46" d="M17 75Q14 58 19 42 24 38 32 40 44 44 56 40 70 50 92 56 130 60 147 69 152 75 149 78H17Z"/><path d="M19 42Q36 50 56 40" fill="#4d2f1f"/><path class="goma46" d="M15 77H150V82H50V89H16Z"/>'+dentro,nombre)
const claro52='fill="none" stroke="#f1dcc4" stroke-width="1.6"',cordon52='<path d="M57 48 67 41M66 53 76 46M75 57 85 50" fill="none" stroke="#f1dcc4" stroke-width="2.6"/>',ala52='<path d="M53 42Q58 62 92 57M92 57Q72 64 46 77" '+claro52+'/>',puntera52='<path d="M116 59Q111 68 117 77" '+claro52+'/>'
const picado52=(d,n)=>Array.from({length:n},(_,k)=>{const [x,y]=d(k/(n-1));return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="1.400" fill="#f1dcc4" stroke="none"/>'}).join('')
const detalles52=[
 [perfil52(ala52+cordon52,'Zapato con cordones cerrados'),'Cordones cerrados','Las piezas de los cordones van cosidas por debajo del empeine. Es el Oxford, el más formal.'],
 [perfil52('<path d="M53 41 90 55Q93 61 84 65L48 64Z" fill="#865842"/>'+cordon52,'Zapato con cordones abiertos'),'Cordones abiertos','Las dos piezas van por encima y se abren. Es el Derby, un punto menos serio.'],
 [perfil52(ala52+puntera52+picado52(t=>[90-40*t,61.5+16*t],11)+picado52(t=>[111-3*Math.sin(t*3.1),60+t*16],6)+picado52(t=>[131+7*Math.cos(t*6.28),70+3*Math.sin(t*6.28)],8)+cordon52,'Zapato con dibujo picado'),'Con picado','Los agujeritos decorativos relajan el zapato. En inglés, brogue. Cuantos más lleva, menos formal es.'],
 [perfil52('<path d="M54 41 94 56 86 69 44 62Z" fill="#865842"/><rect x="62" y="50" width="14" height="12" rx="2" fill="none" stroke="#e3c27a" stroke-width="3"/>'+puntera52,'Zapato con hebilla'),'Con hebilla','Una o dos tiras en lugar de cordones. En inglés, monk. Va con traje y con americana, entre el Oxford y el Derby.']
]
// Por dónde empezar. Sigue el mismo orden que el fondo de armario.
const primeros52=[
 [62,null,'Mocasín de ante marrón oscuro','Vale con lana, chino y vaquero. Es el que más conjuntos resuelve.'],
 [60,null,'Zapatilla blanca de piel','Lisa y baja, para todo lo informal.'],
 [61,null,'Botín de ante oscuro','Chelsea o chukka. Coge el relevo del mocasín cuando hace frío.'],
 [117,null,'Zapato negro de cordones','Oxford si es para bodas y actos. Derby si también lo usarás en la oficina.'],
 [65,null,'Derby marrón oscuro de piel','Para lluvia y días serios sin traje. El ante se queda en casa.']
]
const cubre52=[[62,124],[60],[61,64],[117],[65]]
const suelas52=[['De goma','Agarra con lluvia y dura mucho. Fina, apenas se nota en un zapato de vestir. Para diario es la que elegiría.'],['De cuero','La más elegante y la que mejor respira. Resbala en mojado. Un zapatero puede ponerle una lámina de goma.'],['De crepé','Goma natural y blanda. Muy cómoda, pero se gasta pronto y recoge suciedad. Solo en botines informales.'],['De cuerda','La de la alpargata. Ligera y fresca. El agua la hincha y la deshace.']]
function zapatosHoja52(){
 return mio35('zapatos')+
 bloque35('zapatoelige','¿Qué zapato me pongo?','zapato zapatos calzado que cual elegir llevar poner pantalon traje chino vaquero pana lino bermuda oficina boda cena lluvia necesito combinar','<div id="zapatos52"></div><button class="link" onclick="goGuide(\'r39-calzado\')">La regla del color del zapato</button>'+enlaces35(['zapatosMR','zapatosPS','zapatosAG']))+
 bloque35('zapatotipos','Los tipos de zapato','tipos clases zapato zapatos calzado diferencia oxford derby mocasin chelsea chukka desert botin bota nautico alpargata zapatilla deportiva formal informal','<p>De más a menos formal. Los puntos indican cuánto visten.</p><div class="tipos50 zapatos52">'+zapatos52.map(z=>'<figure><span class="foto35">'+photo(base52(z.m))+'</span><figcaption><b>'+z.n+'</b>'+puntos46(z.f)+'<p>'+z.como+'</p><p><b class="si35">Va bien.</b> '+z.si+'</p><p><b class="no50">Mejor no.</b> '+z.no+'</p><button class="link" onclick="detail('+base52(z.m)+')">Ver en el catálogo</button></figcaption></figure>').join('')+'</div>'+enlaces35(['zapatosMR','zapatosAG','informalesPS']))+
 bloque35('zapatodetalles','Cuatro detalles que lo cambian todo','cordones cerrados abiertos picado brogue agujeros hebilla monk monje puntera formal serio detalle diferencia oxford derby','<div class="figuras46 cuatro46">'+detalles52.map(d=>figura46(...d)).join('')+'</div>'+
  lista35(['<b>Piel lisa o ante.</b> La lisa viste más y aguanta mejor el agua. El ante relaja y nunca brilla.','<b>El color.</b> El negro es el más formal. Cuanto más claro el marrón, más informal.','<b>La punta.</b> Redondeada y algo alargada. Ni cuadrada ni en pico.','<b>La suela.</b> Fina viste más. Gruesa y con dibujo pide vaquero o pana.'])+enlaces35(['zapatosMR','marronGG']))+
 bloque35('zapatoorden','Qué zapatos comprar primero','comprar primero zapatos orden basicos imprescindibles cuantos pares necesito','<div class="basicos35 cinco52">'+primeros52.map(([m,,n,t],k)=>{const mio=tengo52(...cubre52[k]);return '<div class="'+(mio!=null?'tengo35':'')+'"><span class="foto35">'+photo(mio??base52(m))+'</span><b>'+(k+1)+'. '+n+'</b><p>'+t+'</p>'+(mio!=null?'<small>✓ Lo tienes</small>':'')+'</div>'}).join('')+'</div><p>Si llevas traje a diario, empieza por el negro de cordones, que es lo que aconseja Permanent Style para una oficina formal. Con dos pares ya puedes alternar, y la piel tiene un día para secarse.</p>'+enlaces35(['zapatosPS','informalesPS']))+
 '<div class="dos35">'+bloque35('suelas','Qué suela elegir','suela goma cuero crepe cuerda resbala mojado lluvia agarre','<div class="frases35">'+suelas52.map(([t,x])=>'<div><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div>'+enlaces35(['zapatosMR']))+
 bloque35('otroszapatos','Sandalias, botas de monte y deportivas','sandalia sandalias chancla chanclas hebilla monk brogue bota monte senderismo montaña trekking gimnasio correr running',lista35(['<b>Sandalias.</b> De piel, con dos tiras anchas y en marrón o negro. Con bermuda o lino, y sin calcetín.','<b>Chanclas.</b> Playa, piscina y ducha. Para cenar, alpargata o náutico.','<b>Bota de monte.</b> Para el monte. En la ciudad, una bota robusta lisa hace el mismo papel.','<b>Zapatilla de correr.</b> Para correr y para la cinta. Para pesas, una de suela firme y plana. Con vaquero, mejor una retro.'])+'<p><small>Esta lista es criterio de la aplicación.</small></p>')+'</div>'+
 '<p><button class="link" onclick="elegirPrenda35(\'zapato\');ir35(\'espejo\')">Cómo debe quedarte un zapato</button><button class="link" onclick="elegirCuidado35(\'piel\');ir35(\'prendas\')">Cómo limpiarlo</button><button class="link" onclick="elegirRevision52(\'zapato\');ir35(\'revision\')">Cómo saber si es bueno</button></p>'
}
