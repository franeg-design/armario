// Perfumes: selección concreta, familias, notas, tipos y cómo elegirlos y ponérselos.
// Las notas de cada perfume salen de las fichas de la marca o de la tienda. La descripción, el momento y la presencia son criterio propio.
const gruposNota51={
 citrico:['Cítricos','#e3b22e','<circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="7"/><path d="M16 9V23M10 12.500 22 19.500M22 12.500 10 19.500"/>'],
 hierba:['Hierbas','#6f9a5c','<path d="M16 28V6M16 12Q9 12 8 6 15 5 16 12M16 12Q23 12 24 6 17 5 16 12M16 20Q9 20 8 14 15 13 16 20M16 20Q23 20 24 14 17 13 16 20"/>'],
 especia:['Especias','#b9572f','<path d="M16 4V28M6 10 26 22M26 10 6 22"/><circle cx="16" cy="16" r="4"/>'],
 flor:['Flores','#a784b5','<circle cx="16" cy="16" r="3.500"/><path d="M16 12.500Q11 4 16 4T16 12.500M19.500 16Q28 11 28 16T19.500 16M16 19.500Q21 28 16 28T16 19.500M12.500 16Q4 21 4 16T12.500 16"/>'],
 madera:['Maderas, raíces y musgo','#8a6038','<ellipse cx="16" cy="9" rx="10" ry="4.500"/><ellipse cx="16" cy="9" rx="5" ry="2"/><path d="M6 9V23Q6 27.500 16 27.500T26 23V9M11 15V22M20 16V24"/>'],
 calido:['Dulces y cálidas','#a8742a','<path d="M16 4Q25 15 25 20A9 9 0 0 1 7 20Q7 15 16 4ZM11 20Q11 25 16 25"/>'],
 limpio:['Aire, mar y piel','#5b8fa6','<path d="M4 12Q8 7 12 12T20 12 28 12M4 18Q8 13 12 18T20 18 28 18M4 24Q8 19 12 24T20 24 28 24"/>']
}
// Nota: nombre, grupo y a qué huele, comparado con algo que se conoce.
const notas51={
 limon:['Limón','citrico','A ralladura recién hecha. Ácida, limpia y muy corta.'],
 bergamota:['Bergamota','citrico','Un cítrico amargo y elegante. Es lo que perfuma el té Earl Grey.'],
 naranja:['Naranja','citrico','A cáscara al pelarla. Más dulce y redonda que el limón.'],
 mandarina:['Mandarina','citrico','Cítrica, dulce y alegre, sin acidez.'],
 pomelo:['Pomelo','citrico','Ácido con un punto amargo. Muy refrescante.'],
 lavanda:['Lavanda','hierba','A ropa limpia y armario de casa. Es la base del olor a barbería.'],
 romero:['Romero','hierba','A monte al sol. Verde, seco y algo alcanforado.'],
 salvia:['Salvia','hierba','A hierba seca y templada, con un fondo que recuerda al tabaco.'],
 albahaca:['Albahaca','hierba','A la hoja recién cortada. Verde y picante.'],
 estragon:['Estragón','hierba','Verde con un toque de anís.'],
 menta:['Menta','hierba','Fría y limpia, como un golpe de aire.'],
 eucalipto:['Eucalipto','hierba','Fresco y medicinal. Despeja la nariz.'],
 enebro:['Enebro','hierba','A ginebra. Baya fría y resinosa.'],
 pimienta:['Pimienta','especia','Seca y chispeante. Pica en la nariz sin dar calor.'],
 cardamomo:['Cardamomo','especia','Especia verde, fresca y algo dulce, como en el café árabe.'],
 canela:['Canela','especia','Dulce y picante, a repostería.'],
 azafran:['Azafrán','especia','Seco, con un punto metálico y de cuero.'],
 moscada:['Nuez moscada','especia','Templada y seca, la de la bechamel.'],
 alcaravea:['Alcaravea','especia','Prima del comino, entre anís y pan de centeno.'],
 neroli:['Neroli','flor','La flor del naranjo amargo. Limpia, verde y con algo de miel.'],
 iris:['Iris','flor','No huele a flor, sino a polvos finos y jabón caro. Sale de la raíz.'],
 violeta:['Violeta','flor','Empolvada y algo dulce, como los caramelos de violeta.'],
 geranio:['Geranio','flor','A la hoja frotada. Una rosa más verde y mentolada.'],
 jazmin:['Jazmín','flor','Flor blanca y luminosa. En los perfumes de hombre suele ir muy ligera.'],
 rosa:['Rosa','flor','Floral y fresca. En poca cantidad redondea la mezcla sin que se note.'],
 palorosa:['Palo de rosa','madera','Madera suave con un aire floral.'],
 cedro:['Cedro','madera','A lápiz recién afilado. Madera seca y limpia.'],
 sandalo:['Sándalo','madera','Madera cremosa, suave y cálida, casi de leche.'],
 vetiver:['Vetiver','madera','La raíz de una hierba. A tierra seca, con algo de humo.'],
 pachuli:['Pachulí','madera','A tierra húmeda y hoja seca, con un fondo dulce.'],
 cipres:['Ciprés','madera','A árbol de hoja perenne. Resinoso, verde y sobrio.'],
 pino:['Pino','madera','A bosque y resina fresca.'],
 cachemira:['Madera de cachemira','madera','No sale de la lana. Es un olor de laboratorio, a madera suave y arropada.'],
 musgo:['Musgo de roble','madera','A bosque después de llover. Verde, húmedo y algo amargo.'],
 ambar:['Ámbar','calido','No es la piedra. Es una mezcla de resinas y vainilla, cálida y envolvente.'],
 tonka:['Haba tonka','calido','Una semilla que huele a vainilla y almendra.'],
 benjui:['Benjuí','calido','Resina dulce, cerca de la vainilla y con algo de humo.'],
 miel:['Miel','calido','Dulce, densa y un poco animal.'],
 tabaco:['Tabaco','calido','A hoja seca y dulce, no a cigarrillo.'],
 cuero:['Cuero','calido','A cazadora o guante nuevo. Seco y ahumado.'],
 marinas:['Notas marinas','limpio','A brisa salada. Se crean en el laboratorio, porque el mar no se puede destilar.'],
 silex:['Sílex','limpio','A piedra golpeada o a acera tras la lluvia. Es un efecto mineral.'],
 almizcle:['Almizcle','limpio','A piel limpia y ropa recién planchada. Hoy es sintético y es lo que más dura.']
}
// Familia: nombre, a qué huele, cuándo, con qué ropa y color del dibujo.
const familias51={
 citrica:['Cítrica','Limón, naranja y bergamota. Ligera, limpia y de vida corta.','Calor, mañanas y después de la ducha.','Lino, polo y camisa clara.','#e9cf6a'],
 aromatica:['Aromática','Hierbas como lavanda, romero y salvia. Si suma musgo y haba tonka se llama fougère y es el olor clásico a barbería.','A diario, todo el año.','Camisa Oxford, chino y americana.','#9dbb8b'],
 acuatica:['Acuática','Brisa, sal y aire fresco sobre un fondo limpio.','Verano, deporte y fin de semana.','Bermuda, camiseta y zapatilla.','#a4c8d6'],
 empolvada:['Empolvada','Iris y violeta. A jabón bueno y ropa planchada.','Oficina, reuniones y ceremonias.','Traje, camisa blanca y punto fino.','#cfc3d6'],
 amaderada:['Amaderada','Cedro, vetiver y sándalo. Seca, serena y adulta.','Trabajo, otoño y cenas.','Lana, tweed, pana y ante.','#b58a5a'],
 chipre:['Chipre','Empieza cítrica y acaba en musgo y madera. Seca y elegante.','Media estación y ocasiones formales.','Traje, corbata y zapato de piel.','#a9a45e'],
 especiada:['Especiada y ámbar','Canela, cardamomo, resinas y vainilla. Densa y cálida.','Frío, noche y sitios abiertos.','Abrigo, cuello vuelto y ropa oscura.','#b8623b']
}
// Notas en tres grupos (salida, corazón y fondo) o en uno solo, si las fuentes no las separan.
// Momentos: d diario, t trabajo, c calor, f frío, n noche. Presencia: de 1, discreta, a 3, se nota. Forma: dibujo del frasco.
const perfumes51=[
 {id:'alvarez',n:'Agua de Colonia Concentrada',casa:'Álvarez Gómez',tipo:'Agua de colonia',fam:'citrica',notas:[['limon','bergamota','lavanda','romero','geranio','eucalipto']],huele:'Limón y hierbas del Mediterráneo. Es la colonia española de toda la vida, a baño recién hecho y toalla limpia.',m:'dc',p:1,precio:'Entre unos 3 y 7 €',ojo:'Dura poco. Está hecha para echarse con generosidad y repetir.',f:0},
 {id:'parma',n:'Colonia',casa:'Acqua di Parma',tipo:'Agua de colonia',fam:'citrica',notas:[['limon','bergamota','naranja'],['lavanda','romero','rosa'],['vetiver','sandalo','pachuli']],huele:'Cítricos italianos sobre lavanda y una madera muy suave. Más pulida que una colonia de baño. Nació en 1916.',m:'dtc',p:1,precio:'Desde unos 48 €',ojo:'Pagas elegancia, no duración. Lleva una muestra encima si quieres repetir por la tarde.',f:1},
 {id:'sauvage',n:'Eau Sauvage',casa:'Dior',tipo:'Eau de toilette',fam:'chipre',notas:[['limon','bergamota','albahaca','romero'],['jazmin','iris','rosa'],['musgo','vetiver','almizcle']],huele:'Limón y hierbas que se secan hasta quedar en musgo. Limpio, sobrio y con mucho oficio. Es de 1966 y sigue siendo la referencia.',m:'dtc',p:1,precio:'Unos 73 €',ojo:'No es Sauvage, también de Dior, que es otro perfume y mucho más potente. Fíjate en el «Eau».',f:2},
 {id:'fresca',n:'Agua Fresca',casa:'Adolfo Domínguez',tipo:'Eau de toilette',fam:'aromatica',notas:[['bergamota','mandarina'],['romero','lavanda'],['vetiver','musgo']],huele:'Hierba mojada, romero y bosque húmedo. Se inspira en el paisaje gallego y es seca, sin nada dulce. Es de 1993.',m:'dtc',p:1,precio:'Desde unos 26 €',ojo:'Hay varias versiones con el mismo nombre y un apellido, como Lima Tonka, más dulce. Esta es la original.',f:0},
 {id:'rabanne',n:'Pour Homme',casa:'Rabanne',tipo:'Eau de toilette',fam:'aromatica',notas:[['romero','salvia','palorosa'],['lavanda','geranio','tonka'],['musgo','miel','ambar','almizcle']],huele:'Barbería clásica. Hierbas y lavanda sobre un fondo de miel y musgo, a jabón de afeitar.',m:'dtf',p:2,precio:'Desde unos 34 €',ojo:'Tiene un aire de otra época. Si no te gusta el olor a espuma de afeitar, no es el tuyo.',f:3},
 {id:'esencia',n:'Esencia',casa:'Loewe',tipo:'Eau de toilette',fam:'aromatica',notas:[['bergamota','limon','lavanda','enebro','estragon'],['albahaca','geranio','moscada','pino'],['vetiver','cedro','musgo','almizcle','cuero']],huele:'Un bosque entero. Verde y herbal al principio, después madera y algo de cuero.',m:'tfn',p:2,precio:'Desde unos 57 €',ojo:'Es compleja y cambia mucho en la piel. Dale una tarde antes de decidir.',f:1},
 {id:'gio',n:'Acqua di Giò',casa:'Armani',tipo:'Eau de toilette',fam:'acuatica',notas:[['marinas','bergamota'],['jazmin','romero','cedro'],['almizcle','pachuli']],huele:'Brisa de mar, cítrico y piel limpia. Fresca y muy fácil de llevar.',m:'dc',p:2,precio:'Desde unos 53 €',ojo:'Es de las más vendidas, así que la olerás en más gente. Existe también Profondo, que es otra fórmula.',f:2},
 {id:'prada',n:'L’Homme',casa:'Prada',tipo:'Eau de toilette',fam:'empolvada',notas:[['neroli','pimienta'],['iris','ambar','violeta','geranio'],['pachuli','cedro']],huele:'Camisa blanca recién planchada. Jabón fino, un poco de polvos y madera limpia.',m:'dt',p:2,precio:'Unos 99 € los 50 ml',ojo:'El iris se nota mucho o casi nada según la nariz. Pruébalo antes de gastar.',f:3},
 {id:'bleu',n:'Bleu de Chanel',casa:'Chanel',tipo:'Eau de parfum',fam:'amaderada',notas:[['limon','menta','cedro','sandalo','ambar','almizcle']],huele:'Cítrico y menta al abrir, y después madera suave y algo cálida. Correcta en cualquier sitio.',m:'dtn',p:2,precio:'Unos 104 € los 50 ml',ojo:'Se vende en eau de toilette, eau de parfum y parfum, y no huelen igual. Aquí se describe la de en medio.',f:2},
 {id:'terre',n:'Terre d’Hermès',casa:'Hermès',tipo:'Eau de toilette',fam:'amaderada',notas:[['naranja','pomelo'],['pimienta','silex','geranio','vetiver','cedro'],['benjui']],huele:'Una naranja sobre tierra seca y piedra caliente. Mineral, elegante y con personalidad. Es de 2006.',m:'tfn',p:2,precio:'Desde unos 65 €',ojo:'La versión Parfum es más densa. La eau de toilette es más fácil para empezar.',f:1},
 {id:'guerlain',n:'Vétiver',casa:'Guerlain',tipo:'Eau de toilette',fam:'amaderada',notas:[['naranja','bergamota','limon'],['moscada','pimienta'],['vetiver','tabaco','tonka']],huele:'Raíz y tierra seca con cítrico por encima y tabaco dulce al final. Muy limpio para ser tan terroso.',m:'dtf',p:2,precio:'Unos 120 € los 100 ml',ojo:'Es la mejor forma de saber si te gusta el vetiver.',f:3},
 {id:'encre',n:'Encre Noire',casa:'Lalique',tipo:'Eau de toilette',fam:'amaderada',notas:[['cipres'],['vetiver'],['cachemira','almizcle']],huele:'Bosque oscuro después de llover, tinta y raíz. Serio y nada dulce.',m:'fn',p:2,precio:'Unos 53 € los 50 ml',ojo:'Es austero. A quien busca algo alegre le parece triste.',f:0},
 {id:'nuit',n:'La Nuit de L’Homme',casa:'Yves Saint Laurent',tipo:'Eau de toilette',fam:'especiada',notas:[['cardamomo','bergamota'],['lavanda','cedro'],['vetiver','alcaravea','tonka']],huele:'Cardamomo fresco y especiado sobre madera y un dulzor suave. Cercano, para distancias cortas.',m:'fn',p:2,precio:'Desde unos 52 €',ojo:'Rinde más de noche y con frío. En una oficina con calefacción puede cansar.',f:2},
 {id:'spice',n:'Spicebomb',casa:'Viktor & Rolf',tipo:'Eau de toilette',fam:'especiada',notas:[['pomelo','bergamota','canela'],['lavanda','azafran','pimienta'],['cuero','tabaco','vetiver']],huele:'Canela, pimienta y tabaco dulce. Caliente y festivo, a bufanda en invierno.',m:'fn',p:3,precio:'Unos 54 € los 50 ml',ojo:'Se nota. Con dos pulverizaciones sobra.',f:1}
]
const momentos51={todos:'Todos',d:'Diario',t:'Trabajo',c:'Calor',f:'Frío',n:'Noche'}
const presencia51=['','Discreta','Media','Se nota']
// Frasco genérico: cuatro siluetas y el color de la familia. No copia el de ninguna marca.
const formasFrasco51=[['M26 38H74Q80 38 80 44V108Q80 114 74 114H26Q20 114 20 108V44Q20 38 26 38Z',68],['M34 38H66Q82 46 82 64V106Q82 114 74 114H26Q18 114 18 106V64Q18 46 34 38Z',72],['M30 34H70V110Q70 114 66 114H34Q30 114 30 110Z',62],['M50 36Q84 40 84 76T50 114Q16 112 16 76T50 36Z',74]]
const frasco51=p=>{
 const [d,y]=formasFrasco51[p.f],c=familias51[p.fam][4],id='f51-'+p.id
 return '<svg class="frasco51" viewBox="0 0 100 124" aria-hidden="true"><defs><clipPath id="'+id+'"><path d="'+d+'"/></clipPath></defs><ellipse cx="50" cy="116" rx="36" ry="4" fill="#000" opacity=".1"/><rect x="43" y="26" width="14" height="14" fill="#b9bdb8"/><rect x="38" y="8" width="24" height="20" rx="3" fill="#33413b"/><path d="'+d+'" fill="#fff"/><g clip-path="url(#'+id+')"><rect y="'+(y-18)+'" width="100" height="90" fill="'+c+'" opacity=".85"/><rect x="24" width="7" height="124" fill="#fff" opacity=".45"/></g><path d="'+d+'" fill="none" stroke="#33413b" stroke-width="1.600"/><rect x="34" y="'+y+'" width="32" height="20" rx="1.500" fill="#fdfcf9" stroke="#33413b" stroke-width=".8"/><path d="M39 '+(y+7)+'H61M43 '+(y+13)+'H57" stroke="#33413b" stroke-width="1"/></svg>'
}
const icono51=(g,extra='')=>'<svg class="nota51" viewBox="0 0 32 32" aria-hidden="true" style="color:'+gruposNota51[g][1]+'"'+extra+'>'+gruposNota51[g][2]+'</svg>'
const chipNota51=k=>'<button onclick="verNota51(\''+k+'\')">'+icono51(notas51[k][1])+notas51[k][0]+'</button>'
let momento51='todos',familia51='todas',nota51='vetiver'
const tarjeta51=p=>{
 const capas=p.notas.length===3?['Al principio','Después','Al final']:['Notas']
 return '<article class="tarjeta51" id="p51-'+p.id+'"><div class="cabeza51">'+frasco51(p)+'<div><small>'+p.casa+'</small><h4>'+p.n+'</h4><span>'+p.tipo+' · '+familias51[p.fam][0]+'</span><span>'+p.precio+'</span></div></div><p>'+p.huele+'</p><dl>'+capas.map((c,i)=>'<div><dt>'+c+'</dt><dd>'+p.notas[i].map(chipNota51).join('')+'</dd></div>').join('')+'</dl><p class="uso51"><b>Para.</b> '+[...p.m].map(k=>momentos51[k].toLowerCase()).join(', ')+'. <b>Presencia.</b> '+presencia51[p.p].toLowerCase()+'.</p><p class="uso51"><b>Ojo.</b> '+p.ojo+'</p><button class="link" onclick="desearPerfume51(\''+p.id+'\')">Añadir a mi lista de deseos</button></article>'
}
const elegidos51=()=>perfumes51.filter(p=>(momento51==='todos'||p.m.includes(momento51))&&(familia51==='todas'||p.fam===familia51))
const seleccion51=()=>{
 const r=elegidos51()
 return '<h4>¿Para cuándo?</h4>'+chips35(Object.entries(momentos51),momento51,'elegirMomento51')+'<h4>¿Qué familia?</h4>'+chips35([['todas','Todas'],...Object.entries(familias51).map(([k,v])=>[k,v[0]])],familia51,'elegirFamilia51')+'<p class="cuenta51" aria-live="polite">'+(r.length?r.length+(r.length===1?' perfume':' perfumes'):'Ninguno cumple las dos cosas. Prueba con otra familia o pulsa «Todos».')+'</p><div class="perfumes51">'+r.map(tarjeta51).join('')+'</div>'
}
const pintarSeleccion51=()=>repintar35('seleccion51',seleccion51())
function elegirMomento51(k){momento51=k;pintarSeleccion51()}
function elegirFamilia51(k){familia51=k;pintarSeleccion51()}
// Llegar desde otro sitio: quita los filtros que lo esconderían.
function verPerfume51(id){momento51='todos';familia51='todas';pintarSeleccion51();goGuide('p51-'+id)}
function verFamilia51(k){momento51='todos';familia51=k;pintarSeleccion51();ir35('perfumes')}
function verNota51(k){nota51=k;pintarNota51();ir35('notasperfume')}
function desearPerfume51(id){
 const p=perfumes51.find(x=>x.id===id),t=p.casa+' '+p.n
 if(deseos46.some(v=>v.t===t))return msg('Ya estaba en tu lista de deseos.')
 deseos46.unshift({t,n:p.tipo+'. Pedir muestra antes de comprar'})
 if(!guardarDeseos46()){deseos46.shift();return msg('No cabe más en este navegador. Quita alguna foto.')}
 pintarDeseos46();msg('En tu lista de deseos.')
}
const lleva51=k=>perfumes51.filter(p=>p.notas.flat().includes(k))
const notaElegida51=()=>{
 const [n,g,t]=notas51[nota51],ps=lleva51(nota51)
 return '<div class="lupa51" aria-live="polite">'+icono51(g)+'<div><small>'+gruposNota51[g][0]+'</small><h4>'+n+'</h4><p>'+t+'</p><p><b>La llevan.</b></p><div class="chips35">'+ps.map(p=>'<button onclick="verPerfume51(\''+p.id+'\')">'+p.casa+' · '+p.n+'</button>').join('')+'</div></div></div>'+
 '<div class="grupos51">'+Object.entries(gruposNota51).map(([gk,[gn]])=>'<div><h4>'+icono51(gk)+gn+'</h4><div class="chips35">'+Object.entries(notas51).filter(([,v])=>v[1]===gk).map(([k,v])=>'<button aria-pressed="'+(k===nota51)+'" onclick="nota51=\''+k+'\';pintarNota51()">'+v[0]+'</button>').join('')+'</div></div>').join('')+'</div>'
}
const pintarNota51=()=>repintar35('notas51',notaElegida51())
// Lo que se huele según pasan las horas. Las curvas son un esquema, no una medición.
const evolucion51='<svg class="evolucion51" viewBox="0 0 640 230" role="img" aria-label="Las notas de salida duran minutos, las de corazón unas horas y las de fondo son las últimas en irse"><path d="M30 190V48Q50 26 70 48 96 120 150 190Z" fill="#e3b22e" opacity=".6"/><path d="M50 190Q120 60 200 58 300 60 400 190Z" fill="#a784b5" opacity=".55"/><path d="M110 190Q230 92 360 88 510 90 610 190Z" fill="#8a6038" opacity=".55"/><path d="M30 190H615" stroke="#33413b" stroke-width="1.500"/><g font-size="17" fill="#203730" font-weight="600"><text x="78" y="36">Salida</text><text x="205" y="48">Corazón</text><text x="420" y="82">Fondo</text></g><g font-size="15" fill="#48635a"><text x="30" y="214">Al echarlo</text><text x="190" y="214">Primeras horas</text><text x="478" y="214">Final del día</text></g></svg>'
const tipos51=[
 ['Agua de colonia','Unas 2 horas','La más ligera, casi siempre cítrica.','De cuatro a seis pulverizaciones. Se puede repetir.',25],
 ['Eau de toilette','De 2 a 4 horas','La más habitual en perfumes de hombre. Fresca y fácil.','De dos a cuatro.',50],
 ['Eau de parfum','De 4 a 8 horas','Más densa. Suele dar más peso a la madera y a lo dulce.','Dos o tres.',78],
 ['Parfum o extracto','Todo el día','El más concentrado. Va pegado a la piel y es el más caro.','Una o dos.',100]
]
function perfumesHoja51(){
 const puntos=[[33,79],[87,79],[49,120],[71,120],[60,139]]
 return bloque35('perfumes','¿Qué perfume me va?','perfume perfumes colonia fragancia oler olor aroma cual elegir comprar recomendar recomendacion concretos marcas hombre trabajo oficina verano invierno noche cita cena regalo','<p>Catorce perfumes fáciles de encontrar en España, de la colonia de siempre al más especiado. Toca una nota para saber a qué huele.</p>'+mio35('perfume')+'<div id="seleccion51">'+seleccion51()+'</div><p><small>Las notas salen de las fichas de marcas y tiendas, que a veces no coinciden entre sí. La descripción, el momento y la presencia son criterio de la aplicación a partir de esas notas. Los precios son orientativos, vistos a finales de 2026. «Desde» es el más bajo que mostraba la tienda, casi siempre con descuento y en el frasco pequeño. Los frascos son dibujos y no se parecen a los reales.</small></p>'+enlaces35(['perfDruni','perfHermes','perfGuerlain','perfChanel','perfPrada','perfSauvage','perfEncre','perfSpice']))+
 bloque35('familiasperfume','Las familias de olores','perfume familia familias tipos olor olores citrica aromatica amaderada acuatica especiada ambar oriental fougere chipre empolvada barberia madera fresco dulce','<p>Casi todos los perfumes caben en una de estas siete. Cuando sepas cuál te gusta, acertar con el siguiente es mucho más fácil.</p><div class="familias51">'+Object.entries(familias51).map(([k,[n,t,u,r,c]])=>'<div style="border-top-color:'+c+'"><b>'+n+'</b><p>'+t+'</p><p><b class="si35">Cuándo.</b> '+u+'</p><p><b class="si35">Con.</b> '+r+'</p><button class="link" onclick="verFamilia51(\''+k+'\')">Ver '+(perfumes51.filter(p=>p.fam===k).length>1?'sus perfumes':'su perfume')+'</button></div>').join('')+'</div><p><small>Cada casa clasifica a su manera, así que verás el mismo perfume en familias distintas. La ropa y el momento son criterio de la aplicación.</small></p>'+enlaces35(['perfRueda','perfGlosario']))+
 bloque35('notasperfume','A qué huele cada nota','perfume nota notas olor olores ingrediente ingredientes huele a que huele lleva','<p>Las notas son los olores que se reconocen dentro de un perfume. Elige una.</p><div id="notas51">'+notaElegida51()+'</div>'+enlaces35(['perfNotas','perfGlosario']))+
 bloque35('piramide','Por qué cambia con las horas','perfume piramide notas salida corazon fondo cambia evoluciona horas dura secado principio final','<p>Un perfume no huele igual al echarlo que por la tarde. Lo ligero se evapora antes y lo pesado se queda.</p>'+evolucion51+'<div class="frases35"><div><b>Notas de salida</b><p>Lo primero que hueles, casi siempre cítrico o herbal. Se va en minutos.</p></div><div><b>Notas de corazón</b><p>El carácter del perfume. De dos a cuatro horas.</p></div><div><b>Notas de fondo</b><p>Madera, resina y almizcle. Es lo que queda en la bufanda al día siguiente.</p></div></div><p><b>Para qué te sirve.</b> En la tienda hueles la salida, pero vas a convivir con el corazón y el fondo. Por eso no conviene decidir en el momento.</p>'+enlaces35(['perfTipos','perfNotas']))+
 bloque35('tiposperfume','Colonia, eau de toilette o eau de parfum','perfume tipo tipos colonia edt edp edc toilette parfum extracto elixir intense sport concentracion diferencia dura duracion cuanto','<div class="tipos51">'+tipos51.map(([n,h,t,c,w])=>'<div><b>'+n+'</b><div class="bar"><div style="width:'+w+'%"></div></div><small>'+h+'</small><p>'+t+'</p><p><b class="si35">Cuánto.</b> '+c+'</p></div>').join('')+'</div>'+lista35(['<b>El nombre orienta, no garantiza.</b> No hay un porcentaje fijo para cada tipo. Una colonia con madera puede durar más que una eau de toilette cítrica.','<b>No es el mismo perfume más fuerte.</b> La eau de toilette y la eau de parfum de un mismo nombre suelen llevar fórmulas distintas. Prueba las dos.','<b>Los apellidos.</b> «Sport» o «L’Eau» suelen ser más frescos. «Intense», «Elixir» o «Extreme», más densos y dulces. Son nombres comerciales, sin una norma detrás.'])+'<p><small>Las duraciones y las cantidades son aproximadas. Dependen de la piel y de la fórmula.</small></p>'+enlaces35(['perfTipos','perfConcentra']))+
 bloque35('perfume','Dónde y cuánto ponerse','colonia perfume fragancia aplicar echar poner cuantas pulverizaciones donde muñecas cuello repetir','<div class="perfume35"><div class="cara35">'+dibujo33('cortes','raya').replace(/aria-label="[^"]*"/,'aria-label="Zonas donde aplicar el perfume"').replace('</svg>',puntos.map(([x,y])=>'<circle class="gota35" cx="'+x+'" cy="'+y+'" r="3.6"/>').join('')+'</svg>')+'<small>Detrás de las orejas, lados del cuello y pecho. También la cara interna de las muñecas y los codos.</small></div><div><p>Sobre la piel seca, recién duchado y a unos 10 o 15 cm. Con una eau de toilette bastan entre <b>dos y cuatro pulverizaciones</b> en total.</p><p><b>La prueba.</b> Debe notarlo quien te abraza, no quien entra en la habitación. Tu nariz se acostumbra, así que no te fíes de ella para repetir.</p><p><b>Que dure más.</b> Ponte antes una crema sin perfume. La piel hidratada lo retiene mejor.</p><p><b>Tres errores.</b> Frotar las muñecas, rociar una camisa blanca, porque puede manchar, y guardar el frasco en el baño, donde el calor y la humedad lo estropean.</p></div></div>'+enlaces35(['perfumeRM','perfumeGP']))+
 '<div class="dos35">'+bloque35('probarperfume','Cómo probarlo antes de comprar','perfume comprar probar muestra tienda elegir acertar tira papel regalo','<ol class="pasos51"><li><b>Primero en papel.</b> Huele tres o cuatro como mucho. Con más, la nariz se cansa.</li><li><b>Después en la piel.</b> Uno en cada muñeca, sin frotar.</li><li><b>Sal de la tienda.</b> Vuelve a olerlo a la hora y a las cuatro horas.</li><li><b>Pide muestra.</b> Llévalo un día entero de trabajo y pregunta a alguien de confianza.</li><li><b>Compra el pequeño.</b> Un frasco de 50 ml da para unos 500 disparos. A cuatro al día, son cuatro meses.</li></ol><p><b>Con dos vas servido.</b> Uno fresco para el día y el calor, y otro de madera o especias para el frío y la noche.</p><p><small>Los 500 disparos son un cálculo con 0,1 ml por pulverización. Estos pasos son criterio de la aplicación.</small></p>')+
 bloque35('pielperfume','Si tienes la piel sensible','perfume piel sensible alergia rojez irritacion picor limoneno linalool sol manchas ropa barba afeitado',lista35(['<b>Nunca recién afeitado</b> ni sobre piel irritada.','<b>Prueba en el antebrazo.</b> Espera un día antes de ponértelo en el cuello.','<b>Al sol, mejor no en el cuello.</b> Algunos perfumes pueden irritar o dejar manchas con el sol.','<b>Ponlo en la ropa.</b> En una bufanda o en el forro de la chaqueta, a un palmo. Prueba antes en un sitio que no se vea y evita la seda y las prendas claras.','<b>Mira la etiqueta.</b> Limoneno, linalool, citral, cumarina y geraniol son alérgenos frecuentes que la marca debe declarar. «Natural» no quiere decir que irrite menos.'])+'<p>Si te salen ronchas o picor, lávate la zona, deja de usarlo y consulta con un dermatólogo.</p>'+enlaces35(['perfAlergia','perfSol']))+'</div>'
}
