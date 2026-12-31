// Deporte, playa y casa: qué ponerse en cada caso y por qué.
const dibujos55={
 camiseta:'<path class="azul46" d="M32 14 12 26 20 42 28 38V86H72V38L80 42 88 26 68 14Q50 26 32 14Z"/><path class="linea46" d="M34 50H66M34 58H66"/>',
 corto:'<path class="gris46" d="M22 16H78L84 74H56L50 44 44 74H16Z"/><path class="linea46" d="M22 24H78M50 24V44"/>',
 malla:'<path class="gris46" d="M30 8H70L66 92H55L50 36 45 92H34Z"/>',
 termica:'<path class="tela46" d="M34 14 14 26 6 78 16 80 28 44V88H72V44L84 80 94 78 86 26 66 14Q50 22 34 14Z"/>',
 cortavientos:'<path class="verde46" d="M36 18 14 30 8 80 20 82 28 50V88H72V50L80 82 92 80 86 30 64 18Q62 6 50 6T36 18Z"/><path class="linea46" d="M50 20V88M36 18Q50 30 64 18"/>',
 forro:'<path class="lana46" d="M34 14 12 28 8 80 20 82 28 48V88H72V48L80 82 92 80 88 28 66 14V24H34Z"/><path class="linea46" d="M50 24V88"/>',
 zapatilla:'<path class="azul46" d="M10 40Q22 46 34 34L62 54Q90 56 92 70H10Z"/><path class="blanco46" d="M8 70H94V78Q90 82 80 82H16Q8 82 8 76Z"/><path class="linea46" d="M38 40 32 48M46 46 40 54M54 51 48 59"/>',
 plana:'<path class="gris46" d="M12 36Q22 42 36 34L62 54 86 58Q92 62 92 72H12Z"/><path class="blanco46" d="M10 72H94V78H10Z"/><path class="linea46" d="M40 40 34 48M48 46 42 54M56 51 50 59"/>',
 bota:'<path class="cuero46" d="M24 10H56V44Q84 50 90 66V72H24Z"/><path class="goma46" d="M20 72H92V82H84L80 78 76 82H68L64 78 60 82H52L48 78 44 82H36L32 78 28 82H20Z"/><path class="linea46" d="M40 18H56M40 27H56M42 36H58"/>',
 calcetin:'<path class="lana46" d="M34 8H62V50L84 68Q92 80 78 86 66 88 34 60Z"/><path class="linea46" d="M34 18H62"/>',
 banador:'<path class="azul46" d="M20 20H80L86 66H56L50 46 44 66H14Z"/><path class="linea46" d="M20 28H80"/><path d="M46 28 43 42M54 28 57 42" stroke="#fff" stroke-width="2"/>',
 toalla:'<path class="tela46" d="M20 14H80V84H20Z"/><path class="linea46" d="M20 26H80M20 32H80M20 68H80M20 74H80"/>',
 gorra:'<path class="gris46" d="M18 56Q18 22 48 22T78 54Q94 58 96 66 74 60 18 62Z"/><path class="linea46" d="M48 22V56"/>',
 neopreno:'<path class="goma46" d="M36 6H64L82 20 92 56 82 58 70 34 66 92H55L50 58 45 92H34L30 34 18 58 8 56 18 20Z"/><path d="M50 8V46" stroke="#8fa3b5"/>',
 pijama:'<path class="tela46" d="M36 4 22 10 12 46 21 49 29 26V50H71V26L79 49 88 46 78 10 64 4 50 14Z"/><path class="tela46" d="M31 54H69L72 97H56L50 66 44 97H28Z"/><path class="linea46" d="M50 14V50M36 58V94M43 58V66M57 58V66M64 58V94M37 20V48M63 20V48"/>',
 bata:'<path class="verde46" d="M38 4 24 12 14 50 24 53 30 34 26 97H74L70 34 76 53 86 50 76 12 62 4 50 34Z"/><path class="linea46" d="M38 4 50 34 62 4M29 48H71M29 54H71M50 54V97M48 54 42 72M52 54 57 70"/>',
 zapatillacasa:'<path class="lana46" d="M12 60Q12 44 30 44 46 40 58 46 88 50 90 66V70H12Z"/><path class="goma46" d="M10 70H92V77H10Z"/><path class="linea46" d="M40 46Q34 56 40 66"/>'
}
const di55=(k,n)=>[svg46('100 100',dibujos55[k],n),n],fo55=(m,c,n)=>['<span class="foto35">'+photo(tintID(m,c))+'</span>',n]
// Nombre, frase, prendas, lo que ayuda, lo que evitaría y el truco. Las prendas se pintan al abrirlo.
const planes55={
 gimnasio:['Gimnasio','Que se mueva contigo y seque rápido.',()=>[di55('camiseta','Camiseta técnica'),di55('corto','Pantalón corto'),di55('calcetin','Calcetín de deporte'),di55('plana','Zapatilla estable')],['Tela que seca rápido. El algodón se empapa, pesa y roza.','Pantalón por encima de la rodilla, para agacharte sin que tire.','Para pesas, suela firme y plana. La de correr es blanda y te mueve.'],['Camiseta interior de algodón debajo','Colonia fuerte en un sitio cerrado'],'Lleva todo en negro, gris y marino. Combina solo y se nota menos el sudor.'],
 correr:['Correr','Vístete como si hiciera entre cinco y diez grados más.',()=>[di55('camiseta','Camiseta técnica'),di55('corto','Corto ligero'),di55('zapatilla','Zapatilla de correr'),di55('cortavientos','Cortavientos fino')],['Al salir debes notar algo de fresco. A los diez minutos sobra ropa.','Con frío, primera capa ajustada que saque el sudor. Encima, una que corte el viento.','Cambia la zapatilla cuando la suela esté gastada o empiece a molestarte.'],['Algodón, sobre todo en los calcetines','Salir de noche sin nada reflectante'],'Pruébate la zapatilla por la tarde y deja un dedo de sitio delante.'],
 monte:['Monte','Tres capas que se ponen y se quitan.',()=>[di55('termica','Primera capa'),di55('forro','Forro o lana'),fo55(144,4,'Capa de lluvia'),di55('bota','Bota con dibujo')],['Primera capa que seque: lana merina o tejido técnico.','Segunda capa que abrigue: forro o jersey de lana.','Tercera que no cale. Aquí llueve cuando menos te lo esperas.'],['Vaquero. Mojado pesa y tarda mucho en secarse','Estrenar botas el día de la ruta'],'Guarda unos calcetines secos en el coche. Al volver, ponértelos es el mejor momento del día.'],
 playa:['Playa y piscina','Un bañador que también valga para el chiringuito.',()=>[di55('banador','Bañador'),fo55(85,0,'Camisa de lino'),fo55(119,10,'Alpargata'),di55('gorra','Gorra')],['Bañador a medio muslo, liso y oscuro si solo tienes uno.','De nailon o poliéster, porque seca rápido.','Para comer, camisa de lino abierta o polo, y alpargata seca.'],['Bañador mojado en el restaurante','Mojar la alpargata. La cuerda se deshace'],'Lleva otro bañador en la bolsa. Así comes y vuelves a casa con ropa seca.'],
 surf:['Surf','El neopreno manda y la ropa es para después.',()=>[di55('neopreno','Neopreno'),di55('toalla','Toalla o poncho'),fo55(105,1,'Sudadera con capucha'),di55('gorra','Gorra')],['El neopreno, ceñido y sin bolsas de aire. Pregunta en la tienda qué grosor va con cada época.','Al salir, sudadera con capucha y pantalón ancho que entre con la piel húmeda.','Aclara el neopreno con agua dulce y sécalo a la sombra y del revés.'],['Colgarlo del hombro en una percha fina. Se da de sí','Dejarlo al sol en el coche'],'Con un poncho de toalla te cambias en el aparcamiento sin hacer equilibrios.'],
 casa:['Estar en casa','Que puedas abrir la puerta sin cambiarte.',()=>[fo55(19,3,'Sudadera lisa'),di55('pijama','Pijama'),di55('bata','Bata'),di55('zapatillacasa','Zapatilla con suela')],['Pantalón de punto liso con sudadera o jersey viejo en buen estado.','Pijama de algodón todo el año. En invierno, franela. En verano, lino o algodón fino.','Con una bata puedes tener la calefacción más baja.'],['La camiseta de propaganda con agujeros','Dormir con la ropa de estar'],'Separa la ropa de estar de la de dormir. Así las dos duran más.']
}
let sitio55='playa'
const elegirSitio55=k=>{sitio55=k;pintarSitio55()}
function pintarSitio55(){
 const [n,frase,prendas,si,no,truco]=planes55[sitio55]
 repintar35('sitio55',chips35(Object.entries(planes55).map(([k,v])=>[k,v[0]]),sitio55,'elegirSitio55')+'<div aria-live="polite"><p class="lema55">'+frase+'</p><div class="kit55">'+prendas().map(([d,t])=>'<figure>'+d+'<figcaption>'+t+'</figcaption></figure>').join('')+'</div><div class="dos35"><div><h4 class="si35">Lo que ayuda</h4>'+lista35(si)+'</div><div><h4 class="no50">Mejor no</h4>'+lista35(no)+'<p class="truco35"><b>Truco.</b> '+truco+'</p></div></div></div>')
}
// Tres largos de bañador sobre las mismas piernas.
const pierna55=(y,n)=>svg46('100 130','<path class="piel46" d="M28 8H72L70 66 66 126H54L50 40 46 126H34L30 66Z"/><path class="azul46" d="M27 6H73L'+(73+(y-20)*.06)+' '+y+'H53L50 '+Math.min(34,y-7)+' 47 '+y+'H'+(27-(y-20)*.06)+'Z"/><path class="linea46" d="M27 13H73"/><path d="M34 72Q38 76 42 72M58 72Q62 76 66 72" stroke="#b98f75"/>',n)
const banadores55=[[pierna55(32,'Bañador corto'),'Corto','Unos 13 cm por dentro. Alarga la pierna. Pide confianza y sienta bien si no eres muy alto.'],[pierna55(50,'Bañador a medio muslo'),'Medio muslo','De 15 a 18 cm por dentro. El que sienta bien a casi todos.','e2'],[pierna55(82,'Bañador por debajo de la rodilla'),'Por debajo de la rodilla','Acorta la pierna, pesa al mojarse y tarda en secar.','e0']]
function deporteHoja55(){
 return mio35('deporte')+
 bloque35('deporte55','¿A dónde vas?','deporte gimnasio correr monte senderismo playa piscina banador surf neopreno casa pijama bata chandal algodon tecnica golf esqui capas frio ropa deportiva comodo verano','<div id="sitio55"></div><p><small>Para esquiar sirve el mismo sistema de tres capas del monte.</small></p>'+enlaces35(['deporteML','banadorAom','casaMR']))+
 bloque35('banadores','Hasta dónde debe llegar el bañador','banador playa piscina largo corto medida muslo rodilla bermuda','<div class="figuras46 tres46">'+banadores55.map(b=>figura46(...b)).join('')+'</div><p>Se mide por dentro, de la entrepierna al bajo. En inglés lo verás como «inseam». Lo pone en la ficha de casi todas las tiendas.</p>'+enlaces35(['banadorAom']))
}
