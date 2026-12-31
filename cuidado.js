// Cuidado de la ropa y el calzado.
// Nombre, muestra, modelos, cada cuánto, lavar, secar, planchar, guardar, truco y fuentes.
const cuidados35={
 camisa:['Camisa',20,[20,21,22,23,24,25,26,27,28,29,85,86,106,107,131,132,133,134,135,136,137,138],'Tras cada uso, o dos si la llevaste poco y con camiseta debajo.','30 o 40 °C, desabrochada. Trata antes cuello y puños.','En percha, nada más salir de la lavadora.','Algo húmeda. Algodón y lino, tres puntos.','En percha, con el primer botón y el tercero abrochados.','Sácala en cuanto acabe el lavado. Media plancha hecha.',['plancha','perchas','etiquetas']],
 camiseta:['Camiseta y polo',0,[0,1,2,3,4,5,6,7,8,9,16,84,129,145,146],'Tras cada uso.','30 °C, del revés y con colores parecidos.','A la sombra. La secadora fuerte encoge el algodón.','Rara vez hace falta. Alísala al tenderla.','Doblada. La percha marca los hombros.','El polo, con el cuello levantado al tender para que no se doble mal.',['etiquetas']],
 punto:['Jersey de lana',87,[10,11,12,13,14,15,17,18,87,104,147],'Cuando huela o se manche. Entre usos, 24 horas de descanso y aire.','A mano o programa de lana, del revés y con jabón para lana.','Plano sobre una toalla, lejos del sol y del radiador.','Vapor sin apoyar, o dos puntos con un paño húmedo.','Doblado en el cajón. Colgado se estira.','Las bolitas salen por el roce. Quítalas con un peine o una maquinilla para tejidos.',['lana','bolitas']],
 vaquero:['Vaquero',40,[30,38,39,40],'Cada diez puestas, más o menos. Las manchas sueltas, con un paño.','Del revés, cerrado y con agua fría. Sin suavizante.','Al aire y a la sombra. La secadora lo encoge.','No hace falta.','Doblado o colgado de la cinturilla.','El vaquero en bruto destiñe al principio. Cuidado con los sofás claros.',['vaquero']],
 pantalon:['Chino y pana',41,[32,33,34,35,36,37,41,44,46,47,112,113,114,148,149],'Cada tres o cuatro usos.','30 °C, del revés.','Colgado por el bajo, para que el peso lo estire.','Del revés, dos o tres puntos según etiqueta. La pana, con vapor y sin aplastar.','Doblado por la raya, en percha con barra.','Vacía los bolsillos cada noche. Lo que pesa deforma la tela.',['etiquetas','perchas']],
 sudadera:['Sudadera',19,[19,105],'Tras dos o tres usos, o si huele.','30 °C, del revés y cerrada.','Al aire. La secadora encoge el algodón.','No hace falta.','Doblada. La percha marca los hombros.','Del revés, el dibujo y el color aguantan más y la felpa no suelta pelusa sobre el resto.',['etiquetas']],
 sobrecamisa:['Sobrecamisa y cazadora de tela',57,[54,57,82,142,143],'Cada cinco o seis usos. La vaquera, bastante menos.','Mira la etiqueta. Si es de lana, programa de lana o tintorería. Si es de algodón, 30 °C del revés.','En percha y a la sombra.','Vapor. La pana, sin aplastar.','En percha ancha.','Abrocha los botones antes de lavarla y no se retuerce.',['etiquetas','perchas']],
 traje:['Traje y americana',56,[31,42,43,45,56,100,101,102,103,115,130,139,140,141],'Cepíllalo después de usarlo. Tintorería, un par de veces al año si lo llevas cada semana.','No lo metas en la lavadora si la etiqueta no lo permite.','Si se moja, en percha ancha y a temperatura ambiente.','Vapor con la prenda colgada, sin tocar las costuras.','En percha ancha, con aire alrededor y funda de tela.','Un día de descanso entre usos, y dos si es de lino o lana gruesa. Las arrugas caen solas.',['trajePS','lana','perchas']],
 abrigo:['Abrigo de paño',58,[52,58,76,111,121,123],'Cepillado a menudo. Limpieza al acabar el invierno.','En tintorería. Las manchas, cuanto antes.','En percha, lejos del radiador.','Vapor a distancia.','Limpio, en funda de tela y con antipolilla sin tocar la prenda.','La polilla busca comida y grasa. Guarda siempre limpio.',['lana','trajePS']],
 tecnico:['Acolchado, gabardina y encerado',59,[51,55,59,80,81,108,109,110,144],'El acolchado, una o dos veces por temporada. El encerado no se lava: se limpia y se vuelve a encerar una vez al año.','El acolchado, en ciclo suave y con poco jabón. El encerado, solo con esponja y agua fría, sin jabón. La gabardina, en tintorería salvo que la etiqueta diga otra cosa. Harrington, bomber y anorak, a 30 °C, cerrados y sin suavizante, que estropea el repelente.','El acolchado, según etiqueta. El encerado, colgado.','No.','Colgado y sin comprimir.','Si el encerado deja de repeler el agua, toca volver a encerarlo.',['etiquetas','encerado55']],
 ante:['Prendas de ante y piel',50,[50,53,83,128],'Cepillado suave tras el uso.','Nunca en agua. Limpieza, en un especialista.','Si se moja, al aire y sin calor.','No.','En percha ancha y con funda de tela que respire.','Pon protector antes de estrenarla y repítelo cada temporada.',['ante']],
 piel:['Zapato de piel lisa',65,[65,69,68,117,118],'Paño tras el uso. Crema cada pocos meses o cuando la veas seca.','Paño húmedo o jabón para piel.','Con papel dentro, lejos de cualquier calor.','Cepilla, aplica crema, espera y saca brillo.','Con hormas de cedro y sin apilar.','No repitas zapato dos días seguidos. Necesita secarse por dentro.',['zapatosDr','zapatosAom']],
 zapatoante:['Zapato de ante',62,[61,62,64,66,124,125],'Cepillado tras cada uso.','Goma de borrar para ante en manchas secas. Sin agua en casa.','Al natural, con papel dentro.','Cepilla en una dirección para levantar el pelo.','Con hormas de cedro y lejos del sol.','Protector antes de estrenar, y una hora de secado antes de salir. Si se moja, espera a que seque del todo.',['ante','zapatosDr']],
 cinturon:['Cinturón',70,[70,71,126,150,151],'Paño seco tras el uso.','De piel lisa, paño húmedo y algo de crema dos veces al año. De ante, cepillo. De lona, agua y jabón.','Al aire, lejos del calor.','No.','Colgado de la hebilla o enrollado sin apretar.','No uses siempre el mismo. Si descansa un día, el agujero se marca menos.',['zapatosDr']],
 zapatilla:['Zapatilla',60,[60,63,67,116,119],'Paño húmedo en cuanto se manche.','La piel, con paño. La lona, según etiqueta. Cordones aparte.','A la sombra y con papel dentro. El sol amarillea la suela.','No.','Limpia y con los cordones flojos.','Un juego de cordones nuevos la rejuvenece más que un lavado.',['zapatosAom']]
}
let cuida35='camisa'
function elegirCuidado35(k){cuida35=k;pintarCuidado35()}
function tablaCuidado35(k){
 const [,,,cada,lavar,secar,planchar,guardar,truco,f]=cuidados35[k],zapato=['piel','zapatoante','zapatilla','cinturon'].includes(k)
 return datos32([['Cada cuánto',cada],[zapato?'Limpiar':'Lavar',lavar],['Secar',secar],[zapato?'Acabado':'Planchar',planchar],['Guardar',guardar]])+'<p class="truco35"><b>Truco.</b> '+truco+'</p>'+enlaces35(f)
}
function pintarCuidado35(){
 repintar35('cuidados35',chips35(Object.entries(cuidados35).map(([k,v])=>[k,v[0]]),cuida35,'elegirCuidado35')+'<div class="cuida35"><span class="foto35">'+photo(cuidados35[cuida35][1],true)+'</span><div><h4>'+cuidados35[cuida35][0]+'</h4>'+tablaCuidado35(cuida35)+'</div></div>')
}
// Acceso desde la ficha de cada prenda.
const cuidadoDe35=i=>Object.keys(cuidados35).find(k=>cuidados35[k][2].includes(model(i)))
const ajusteDe35=i=>{const m=model(i),g=group(i);return blazer30.includes(m)||suit(i)?'americana':g===3?'camisa':g===4?'pantalon':[10,11,12,13,14,15,17,18,19,87,104,105,147].includes(m)?'punto':[50,51,52,53,54,55,81,83,128,142,143,144].includes(m)?'cazadora':g===6?'zapato':null}
function botones35(i){
 const c=cuidadoDe35(i),a=ajusteDe35(i)
 return (c?'<button class="second" onclick="verCuidado35('+i+')">Cómo cuidarla</button>':'')+(a?'<button class="second" onclick="elegirPrenda35(\''+a+'\');ir35(\'espejo\')">Cómo debe quedarte</button>':'')+([74,75].includes(model(i))?'<button class="second" onclick="ir35(\'probador\')">Qué montura me va</button>':'')
}
function verCuidado35(i){
 const k=cuidadoDe35(i)
 show('Cómo cuidarla','<p><b>'+label(i)+'.</b> Consejos para '+cuidados35[k][0].toLowerCase()+'. Manda siempre la etiqueta de tu prenda.</p>'+tablaCuidado35(k)+'<div class="dos31"><button class="second" onclick="detail('+i+')">Volver a la ficha</button><button class="second" onclick="elegirCuidado35(\''+k+'\');ir35(\'prendas\')">Ver todos los cuidados</button></div>')
}
// Símbolos de las etiquetas.
const cuba35='<path d="M4 12 8 33H32L36 12M4 12Q8 16 12 12T20 12 28 12 36 12"/>',plancha35='<path d="M6 32H35L31 15H16M6 32Q8 22 18 22H32"/>',cuadro35='<path d="M7 7H33V33H7Z"/>',tambor35=cuadro35+'<circle cx="20" cy="20" r="11"/>',cruz35='<path class="cruz35" d="M6 6 34 34M34 6 6 34"/>',puntos35=(n,y)=>[...Array(n).keys()].map(k=>'<circle class="lleno35" cx="'+(20+(k-(n-1)/2)*6)+'" cy="'+y+'" r="1.9"/>').join('')
const simbolos35={
 agua30:['Lavar a 30 °C como máximo',cuba35+'<text x="20" y="28">30</text>'],
 suave:['Lavado suave, con menos centrifugado y menos carga',cuba35+'<text x="20" y="28">30</text><path d="M9 37H31"/>'],
 mano:['Lavar a mano',cuba35+'<path d="M20 9V24M16 13V24M24 13V24M16 24Q16 29 20 29T24 24M12 18 16 22"/>'],
 noagua:['No lavar en casa',cuba35+cruz35],
 lejia:['Se puede blanquear','<path d="M20 6 36 34H4Z"/>'],
 oxigeno:['Solo blanqueador con oxígeno, sin lejía','<path d="M20 6 36 34H4ZM17 14 28.500 34M12 23 18.500 34"/>'],
 nolejia:['No blanquear','<path d="M20 6 36 34H4Z"/>'+cruz35],
 secadora1:['Secadora a baja temperatura',tambor35+puntos35(1,20)],
 secadora2:['Secadora a temperatura normal',tambor35+puntos35(2,20)],
 nosecadora:['No usar secadora',tambor35+cruz35],
 colgar:['Secar tendido',cuadro35+'<path d="M20 12V28"/>'],
 plano:['Secar en plano',cuadro35+'<path d="M12 20H28"/>'],
 sombra:['Secar a la sombra',cuadro35+'<path d="M7 17 17 7M7 24 24 7"/>'],
 plancha1:['Plancha suave, hasta 110 °C',plancha35+puntos35(1,28)],
 plancha2:['Plancha media, hasta 150 °C. Lana y seda',plancha35+puntos35(2,28)],
 plancha3:['Plancha fuerte, hasta 200 °C. Algodón y lino',plancha35+puntos35(3,28)],
 noplancha:['No planchar',plancha35+cruz35],
 seco:['Limpieza en seco. La letra es para la tintorería','<circle cx="20" cy="20" r="15"/><text x="20" y="25">P</text>'],
 noseco:['No limpiar en seco','<circle cx="20" cy="20" r="15"/>'+cruz35]
}
const simbolo35=k=>'<svg class="simbolo35" viewBox="0 0 40 40" aria-hidden="true">'+simbolos35[k][1]+'</svg>'
let juego35=null
function preguntaEtiqueta35(){
 const claves=Object.keys(simbolos35),azar=a=>a.splice(Math.floor(Math.random()*a.length),1)[0]
 const antes=juego35?.bien
 let bien=azar(claves)
 if(bien===antes)bien=azar(claves)
 juego35={aciertos:juego35?.aciertos||0,total:juego35?.total||0,bien,opciones:[bien,azar(claves),azar(claves)].sort(()=>Math.random()-.5),dicha:null}
 pintarEtiqueta35()
}
function contestar35(k){
 if(juego35.dicha)return
 juego35.dicha=k;juego35.total++
 if(k===juego35.bien)juego35.aciertos++
 pintarEtiqueta35()
}
function pintarEtiqueta35(){
 const {bien,opciones,dicha,aciertos,total}=juego35
 $('juego35').innerHTML='<div class="juego35">'+simbolo35(bien)+'<div><b>¿Qué significa?</b><div>'+opciones.map(k=>'<button class="'+(dicha?k===bien?'e2':k===dicha?'e0':'':'')+'" onclick="contestar35(\''+k+'\')">'+simbolos35[k][0]+'</button>').join('')+'</div><p aria-live="polite">'+(dicha?(dicha===bien?'¡Eso es! ':'Casi. La buena está en verde. ')+'Llevas '+aciertos+' de '+total+'. <button class="link" onclick="preguntaEtiqueta35()">Otra</button>':'Elige una respuesta.')+'</p></div></div>'
}
const manchas35=[
 ['Vino tinto','Aclara con agua templada y deja en remojo con percarbonato disuelto. En ropa de color, prueba agua oxigenada rebajada con agua fría, antes en una costura escondida.'],
 ['Café, té o fruta','Percarbonato en agua templada. Funciona también con salsas de fruta.'],
 ['Aceite o mantequilla','Cubre con polvos de talco, deja unas horas, cepilla y lava con jabón y agua templada.'],
 ['Sangre','Agua fría con un puñado de sal, en remojo. Con agua caliente se fija.'],
 ['Bolígrafo','Algodón seco debajo y toques de alcohol por encima, de fuera hacia dentro.'],
 ['Sudor y cuello marcado','Frota con jabón líquido, espera un cuarto de hora y lava. En blanco, remojo con percarbonato. No uses secadora ni plancha hasta que haya salido.'],
 ['Barro','Deja que se seque del todo, cepíllalo y lava después. Si frotas en mojado, lo extiendes.']
]
const percha35='<path d="M50 14q0-8 7-8t6 7q-1 4-13 8"/>',dib35=(d,n)=>svg32('100 70',d,n)
const perchas35=[
 ['Ancha y curvada','Americana, traje y abrigo. Del ancho de tus hombros.',dib35(percha35+'<path class="tela31" d="M50 21C38 25 14 36 9 45q-2 8 7 8h4q16-9 30-9t30 9h4q9 0 7-8C86 36 62 25 50 21Z"/>','Percha ancha')],
 ['Fina','Camisas. Mejor de plástico o madera que de alambre.',dib35(percha35+'<path d="M50 21 9 46q-3 6 4 6H87q7 0 4-6Z"/>','Percha fina')],
 ['Con barra o pinzas','Pantalones. Doblados por la raya o colgados del bajo.',dib35(percha35+'<path d="M50 21 12 34H88Z"/><path d="M12 34V52H88V34"/><path class="tela31" d="M34 49H66V68H34Z"/>','Percha con barra')],
 ['Ninguna','Jerséis y camisetas. Doblados, para que no cedan.',dib35('<path class="tela31" d="M16 48H84Q90 48 90 54T84 60H16Q10 60 10 54T16 48ZM18 34H82Q88 34 88 41T82 48H18Q12 48 12 41T18 34ZM20 20H80Q86 20 86 27T80 34H20Q14 34 14 27T20 20Z"/>','Jerséis doblados')]
]
const pasosPlancha35=[['Cuello','Primero por dentro y luego por fuera, de las puntas al centro.'],['Puños','Desabrochados. Por dentro y por fuera, rodeando el botón.'],['Delanteros','Empieza por el de los botones.'],['Espalda','Desde el canesú hacia abajo.'],['Mangas','Al final, siguiendo la costura, y de los hombros al puño.']]
const rutina35=[['Al llegar a casa','Vacía bolsillos, cuelga la chaqueta, cepilla y pon hormas a los zapatos.'],['Cada semana','Repasa manchas y botones flojos. Un botón a tiempo se cose en cinco minutos.'],['Cada mes','Quita bolitas, limpia zapatos y gira las prendas del fondo del armario.'],['Al cambiar de estación','Lava todo antes de guardarlo. Lo que no te has puesto en un año, arréglalo, regálalo o véndelo.']]
function cuidado35(){
 return mio35('cuidado')+
 bloque35('prendas','¿Qué hago con esta prenda?','lavar secar planchar guardar lana ante cuero zapatos vaquero traje abrigo polillas cepillo','<div id="cuidados35"></div>')+
 bloque35('manchas','Primeros auxilios para manchas','mancha manchado manchada sucio que hago vino aceite grasa cafe sangre boligrafo tinta sudor','<div class="frases35">'+manchas35.map(([t,x])=>'<div><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div><p><b>Siempre.</b> Actúa pronto, absorbe sin restregar y prueba antes en una costura escondida. Trátala antes de la lavadora. En lana, seda y ante, llévala a la tintorería y di qué cayó.</p><p><small>El percarbonato se vende como blanqueador con oxígeno. No mezcles productos de limpieza, y menos la lejía con amoniaco o vinagre. Los consejos de sudor y barro son criterio de la aplicación.</small></p>'+enlaces35(['manchas']))+
 bloque35('etiquetas','El idioma de las etiquetas','etiqueta simbolos lavadora secadora plancha tintoreria jeroglifico','<div id="juego35"></div><details class="method11"><summary>Ver todos los símbolos</summary><div class="simbolos35">'+Object.keys(simbolos35).map(k=>'<div>'+simbolo35(k)+'<span>'+simbolos35[k][0]+'</span></div>').join('')+'</div></details><p>La cuba es agua, el triángulo es blanqueador, el cuadrado es secado y el círculo es tintorería. Los puntos son calor. Una raya debajo pide suavidad y un aspa lo prohíbe.</p>'+enlaces35(['etiquetas']))+
 '<div class="dos35">'+bloque35('plancha','Planchar una camisa en cinco pasos','planchar camisa plancha arrugas','<ol class="pasos35">'+pasosPlancha35.map(([t,x])=>'<li><b>'+t+'.</b> '+x+'</li>').join('')+'</ol><p>Con la tela algo húmeda se tarda la mitad. Cuélgala en cuanto acabes y espera unos minutos antes de ponértela.</p>'+enlaces35(['plancha']))+
 bloque35('rutina','La rutina que alarga la ropa','rutina mantenimiento orden temporada cambio armario','<div class="frases35 una35">'+rutina35.map(([t,x])=>'<div><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div>'+enlaces35(['trajePS','lana','zapatosDr']))+'</div>'+
 bloque35('perchas','Cada prenda, a su percha','percha colgar doblar armario guardar','<div class="largos32">'+perchas35.map(([n,t,d])=>'<div>'+d+'<b>'+n+'</b><p>'+t+'</p></div>').join('')+'</div>'+enlaces35(['perchas','lana']))
}
