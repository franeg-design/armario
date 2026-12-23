// Ocasiones. Cada conjunto es [posición, modelo, color] y se comprueba con las mismas reglas que el resto de la aplicación.
const tiempos35={calor:['Calor',2],templado:['Templado',3],frio:['Frío',4]}
// Nombre, ocasión que puntúa, conjuntos, lo que suma, lo que resta, el detalle y las fuentes.
const planes35={
 cena:['Cena con amigos',4,{
  calor:[[0,85,7],[1,41,1],[2,62,12]],
  templado:[[0,11,1],[1,41,10],[2,62,12],[3,50,12]],
  frio:[[0,87,2],[9,0,0],[1,40,13],[2,61,12],[3,58,8]]},
  ['Una sola pieza con textura, como ante o punto','Zapato en lugar de zapatilla si dudas'],['Americana con corbata','Logotipos grandes'],'Si llevas camisa, remángala dos vueltas anchas, hasta debajo del codo.',['pantalones','niveles']],
 elegante:['Cena elegante',5,{
  calor:[[0,20,0],[1,45,3],[2,62,12],[3,56,1]],
  templado:[[0,20,7],[1,45,3],[2,69,6],[3,56,1]],
  frio:[[0,13,6],[1,43,3],[2,69,6],[3,56,8]]},
  ['Tonos oscuros arriba y un punto de luz en el cuello','Zapato de piel o ante, limpio'],['Zapatillas, aunque sean caras','Vaquero claro'],'De noche, cuanto más oscuro y más liso, más elegante.',['cisne','niveles']],
 trabajo:['Trabajo',2,{
  calor:[[0,20,27],[1,45,3],[2,62,12]],
  templado:[[0,20,27],[1,45,3],[2,62,12],[3,56,1]],
  frio:[[0,87,1],[9,22,7],[1,43,3],[2,61,12],[3,58,8]]},
  ['Camisa o punto fino, que aguantan bien el día entero','Una americana en el respaldo, por si surge una reunión'],['Camiseta sola','Cargo y zapatilla deportiva'],'Ten una camisa planchada de repuesto en el trabajo.',['niveles','tonos']],
 reunion:['Reunión importante',3,{
  calor:[[0,86,7],[2,65,12],[3,100,1]],
  templado:[[0,20,0],[2,117,6],[3,100,8],[11,120,1]],
  frio:[[0,20,0],[2,117,6],[3,100,8],[11,120,1],[10,58,8]]},
  ['Camisa clara y lisa','Corbata más oscura que la camisa'],['Estrenar zapatos ese día','Un dibujo que distraiga'],'Si no sabes cómo irán los demás, lleva corbata en el bolsillo. Quitársela es fácil.',['marengo','traje']],
 bodadia:['Boda de día',9,{
  calor:[[0,20,0],[2,117,12],[3,100,23],[11,120,1],[13,122,0]],
  templado:[[0,20,0],[2,117,12],[3,100,1],[11,120,5],[13,122,0]],
  frio:[[0,20,0],[2,117,12],[3,100,1],[11,120,5],[13,122,0],[10,58,8]]},
  ['Traje algo más claro si hace sol','Pañuelo blanco de pliegue recto'],['Ir más vestido que el novio','Blanco o crema en el traje','Negro de arriba abajo'],'La invitación manda. Si pone etiqueta, eso es esmoquin o chaqué.',['boda','panuelo']],
 bodanoche:['Boda de noche',9,{
  calor:[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[13,122,0]],
  templado:[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[13,122,0]],
  frio:[[0,20,0],[2,117,6],[3,100,8],[11,120,6],[13,122,0],[10,58,8]]},
  ['Marino muy oscuro o marengo','Zapato negro recién lustrado'],['Marrón claro','Corbata más clara que la camisa'],'Afloja la corbata solo en el baile, y nunca antes que los novios.',['boda','escala']],
 funeral:['Funeral o tanatorio',9,{
  calor:[[0,20,0],[2,117,6],[3,100,8],[11,120,6]],
  templado:[[0,20,0],[2,117,6],[3,100,8],[11,120,6]],
  frio:[[0,20,0],[2,117,6],[3,100,8],[11,120,6],[10,58,8]]},
  ['Marino, gris o negro, todo liso','En el tanatorio basta pantalón oscuro, camisa o jersey sobrio y zapato'],['Vaquero y zapatillas','Pañuelo de bolsillo, brillos y colores vivos'],'Si la familia pide otra cosa, como un color, hazle caso. Quien acompaña de cerca suele ir más formal que quien pasa a saludar.',['funeral','tanatorio']],
 viaje:['Viaje',7,{
  calor:[[0,84,1],[1,41,10],[2,60,0]],
  templado:[[0,0,0],[1,40,13],[2,60,0],[3,51,1]],
  frio:[[0,87,3],[9,0,0],[1,40,13],[2,61,12],[3,59,1]]},
  ['Llevar puesto lo que más abulta','Punto o algodón con algo de elasticidad'],['Zapatos que cuesta quitarse en el control','Pantalón que se arruga al sentarte'],'Una bufanda hace de manta, de almohada y de abrigo.',['maletaGG','maletaMW']],
 familia:['Comida familiar',6,{
  calor:[[0,85,0],[1,112,1],[2,118,12]],
  templado:[[0,22,7],[1,40,13],[2,64,12],[3,51,1]],
  frio:[[0,18,3],[1,40,13],[2,61,12],[3,80,11]]},
  ['Tejidos que se laven en casa','Color cerca de la cara, por las fotos'],['Blanco si hay salsa','Ropa de estreno que no te deje moverte'],'Oscuro liso arriba. Disimula las manchas y sale bien en las fotos.',['telas','tres']],
 teatro:['Teatro, concierto o cita',4,{
  calor:[[0,11,2],[1,45,3],[2,62,12]],
  templado:[[0,87,2],[1,45,3],[2,61,12],[3,50,1]],
  frio:[[0,12,1],[1,43,3],[2,61,12],[3,58,8]]},
  ['Un color profundo junto a la cara','Una prenda agradable al tacto'],['Estrenar algo que no sabes cómo se mueve','Colonia de más en un sitio cerrado'],'Vístete para estar cómodo sentado dos horas. Se nota.',['cisne','tonal']]
}
let plan35='cena',tiempo35='templado',lluvia35=false
// Con lluvia, el ante deja paso a la piel y el abrigo de lana o la cazadora, a una capa impermeable.
function piezas35(plan,tiempo,lluvia){
 const x=Array(14).fill(null)
 for(const [k,m,c] of planes35[plan][2][tiempo])x[k]=tintID(m,c)
 if(!lluvia)return x
 const s=model(x[2]),formal=suit(x[3])||blazer30.includes(model(x[3]))
 if([61,64,125].includes(s)||s===62&&tiempo!=='calor')x[2]=tintID(69,12)
 else if(s===62)x[2]=tintID(65,12)
 else if(s===118)x[2]=tintID(60,0)
 if(formal)x[10]=tintID(110,1)
 else x[3]=tiempo==='frio'?tintID(planes35[plan][1]===6||planes35[plan][1]===7?59:110,1):tintID([2,4].includes(planes35[plan][1])&&tiempo!=='calor'?110:81,1)
 return x
}
function elegirPlan35(k){plan35=k;pintarOcasion35()}
function elegirTiempo35(k){tiempo35=k;pintarOcasion35()}
function pintarOcasion35(){
 const [nombre,occ,,si,no,truco,f]=planes35[plan35],x=piezas35(plan35,tiempo35,lluvia35),lleva=[10,3,0,9,11,13,1,2].map(k=>x[k]).filter(i=>i!=null)
 repintar35('ocasion35','<p class="paso35">1. Elige el plan</p>'+chips35(Object.entries(planes35).map(([k,v])=>[k,v[0]]),plan35,'elegirPlan35')+'<p class="paso35">2. ¿Qué tiempo hace?</p><div class="line tiempo35">'+chips35(Object.entries(tiempos35).map(([k,v])=>[k,v[0]]),tiempo35,'elegirTiempo35')+'<label class="extras"><input type="checkbox" '+(lluvia35?'checked':'')+' onchange="lluvia35=this.checked;pintarOcasion35()"> Llueve</label></div>'+
 '<div class="plan35"><div class="prendas35">'+lleva.map(i=>'<button onclick="detail('+i+')"><span class="foto35">'+photo(i)+'</span><b>'+label(i)+'</b>'+chip12(i)+(owned.has(i)?'<small class="mia35">✓ La tienes</small>':'')+'</button>').join('')+'</div>'+
 '<div class="notas35"><h4>'+nombre+'</h4><p><b class="si35">✓ Suma.</b> '+si.join('. ')+'.</p><p><b class="no35">✕ Resta.</b> '+no.join('. ')+'.</p><p><b>El detalle.</b> '+truco+'</p>'+(lluvia35?'<p><b>Con lluvia.</b> Deja en casa el ante. Lleva piel lisa, una capa que repela el agua y paraguas oscuro.</p>':'')+mio35('ocasion.'+plan35)+'<button class="main full" onclick="probarPlan35()">Probar este conjunto</button>'+enlaces35(f)+'</div></div>')
}
function probarPlan35(){ponerConjunto30(piezas35(plan35,tiempo35,lluvia35),planes35[plan35][1],tiempos35[tiempo35][1])}
// Ocho prendas para un fin de semana largo.
const maleta35=[[0,20,7],[0,87,1],[0,11,2],[1,40,13],[1,41,10],[2,62,12],[2,60,0],[3,51,1]]
const capas35=[
 ['Más de 25 °C','Lino, algodón fino o piqué. Tejidos abiertos y algo sueltos. Colores claros en el pantalón.'],
 ['Entre 15 y 25 °C','Camisa o polo de punto, con una cazadora ligera o una americana sin forro que puedas quitarte.'],
 ['Entre 5 y 15 °C','Tres capas finas. Camiseta o camisa, jersey fino y cazadora o gabardina. Se quitan mejor que una gorda.'],
 ['Menos de 5 °C','Camiseta térmica de merino, jersey y abrigo de paño o parka. Gorro, guantes y bufanda abrigan más que otro jersey.']
]
function ocasiones35(){
 const id=maleta35.map(([,m,c])=>tintID(m,c)),en=s=>id.filter(i=>slot(i)===s),n=posibles35(en(0),en(1),en(2),en(3)).length
 return mio35('ocasiones')+bloque35('looks','Dime el plan y te digo la ropa','boda funeral tanatorio entierro cena trabajo reunion viaje cita teatro comida evento frio calor lluvia invitado ceremonia','<div id="ocasion35"></div>')+
 '<div class="dos35">'+bloque35('duda','Cuando no sabes cómo irán los demás','duda codigo vestimenta formal informal smart casual',lista35(['<b>Pregunta.</b> «¿Vais con americana?» resuelve casi todo.','<b>Quédate en medio.</b> Pantalón de lana o chino oscuro, polo de punto o camisa, y zapato.','<b>Lleva una americana sin forro.</b> Si sobra, te la quitas y nadie lo nota.','<b>Mejor pasarte un poco que quedarte corto.</b> Es más fácil rebajar que improvisar.'])+'<p><b>Qué quieren decir.</b> «Informal arreglado» o «smart casual» es chino o lana, camisa o punto y zapato, sin corbata. «Cóctel» es traje oscuro, con corbata si dudas. «Etiqueta» es esmoquin.</p>'+enlaces35(['niveles','escala']))+
 bloque35('capas','Qué ponerte según los grados','temperatura grados capas frio calor abrigo invierno verano entretiempo','<div class="grados35">'+capas35.map(([t,x],k)=>'<div class="g'+k+'"><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div><p><small>Son orientativos. Si pasarás el día en interiores, cuenta con la calefacción y quita una capa.</small></p>'+enlaces35(['verano','telas','cisne']))+'</div>'+
 bloque35('maleta','La maleta de fin de semana','maleta equipaje viajar avion doblar traje','<div class="marcador35"><div><b>8</b><small>prendas</small></div><div><b>'+n+'</b><small>conjuntos distintos, todos válidos</small></div></div><div class="prendas35 mini35">'+id.map(i=>'<button onclick="detail('+i+')"><span class="foto35">'+photo(i)+'</span><b>'+label(i)+'</b></button>').join('')+'</div>'+
 '<ol class="pasos35"><li><b>Una sola gama.</b> Si todo combina con marino y marrón, no hay piezas sueltas.</li><li><b>Ponte lo que más ocupa.</b> El zapato grande y la chaqueta viajan contigo.</li><li><b>Rellena los zapatos.</b> Calcetines y ropa interior dentro, y no se deforman.</li><li><b>Dobla la americana del revés.</b> Vuelve un hombro hacia dentro, mete el otro en él y dóblala en dos con algo blando en medio.</li><li><b>Al llegar, cuélgala en el baño.</b> El vapor de la ducha quita casi todas las arrugas.</li></ol>'+enlaces35(['maletaGG','maletaMW','lana']))
}
