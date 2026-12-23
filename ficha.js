// Cada línea reúne modelos de construcción similar. Las fibras son orientativas.
const fichas28=new Map()
for(const row of `0|Punto de algodón|Cuello redondo con un ribete elástico. Busca una superficie lisa y mate, con cuerpo suficiente para que la camiseta caiga recta sin marcar el abdomen.
1|Algodón de punto compacto|El cuello redondo sube hasta la base del cuello. Un canalé firme mantiene el borde plano y da más estructura que una camiseta fina.
2|Algodón fino o mezcla con seda|Punto ligero de grano pequeño y tacto suave. Cae cerca del cuerpo y apenas abulta bajo una camisa. En tonos claros comprueba la transparencia.
3|Punto de algodón|La tapeta corta con botones distingue la Henley de una camiseta básica. El refuerzo central da peso al pecho y deja el resto flexible.
4,7|Punto liso de algodón|El ribete dibuja una V. Comprueba que se apoye en el pecho sin abrirse al inclinarte. El tejido fino sigue la línea del torso.
5|Algodón de punto grueso|Cuerpo corto y ancho, con los costados casi rectos. Un punto compacto separa la tela del abdomen y conserva la forma cuadrada.
6,8|Algodón de punto medio|Busca un tacto flexible que forme pliegues amplios. Un punto muy rígido añade volumen y uno demasiado fino se pega al cuerpo.
9|Algodón liso o acanalado|Las sisas dejan el hombro al descubierto. El canalé tiene surcos verticales, cede al moverte y se ajusta más al torso que el punto liso.
129|Punto de algodón de manga larga|Más fina y flexible que una sudadera. El hombro debe quedar en su sitio y el puño llegar a la muñeca sin formar bolsas.
10,104|Punto fino de lana o algodón|Cuerpo flexible y remates elásticos en cuello, puños y cintura. El punto fino sigue la línea del pecho y cabe bajo una americana sin engrosar la manga.
11|Algodón o merino de punto fino|Cuello doblado, tapeta corta y manga larga. Tiene más caída que un polo deportivo de piqué. Busca un cuello que se mantenga plano.
12,13|Lana merina de punto elástico|El canalé del cuello aporta relieve y se adapta al movimiento. El cuerpo de punto liso debería caer sin tirantez bajo las axilas.
14|Punto de lana o algodón|La cremallera corta da firmeza a la parte central. El cuello se sostiene cerrado y se abre en dos solapas blandas al bajar el cursor.
15|Punto de lana o algodón|Chaqueta flexible con botones y abertura en V. La tapeta aporta peso para que los dos delanteros caigan rectos sin ondularse.
16,84|Piqué de algodón|El piqué tiene un pequeño relieve de panal que se nota al tacto. El cuello y los bordes de manga suelen ser de canalé más compacto.
17|Punto de cachemira|Superficie suave con una pelusa fina. Abriga con poco peso y cae con suavidad. Comprueba que los puños recuperen su forma al estirarlos.
18|Lana de cordero|Aspecto mate, esponjoso y con fibra visible. Suele tener más cuerpo que el merino fino. Comprueba el tacto en el cuello si lo llevas sin camisa.
19,105|Felpa de algodón o mezcla|Exterior de punto liso e interior de pequeños bucles o perchado suave. Los puños y la cintura elásticos recogen el volumen sin necesidad de meter el bajo.
87|Lana merina fina|Punto regular, suave y flexible con poco pelo visible. Se adapta al pecho y cae con menos volumen que una lana gruesa.
20,21,23,26,27|Popelín o sarga fina de algodón|El popelín es liso y fresco, con pliegues definidos. La sarga tiene una diagonal sutil y cae con más peso. La entretela mantiene la forma del cuello.
22,131|Oxford de algodón|Al mirar de cerca se aprecia una trama de cesta, algo granulada. Tiene más cuerpo y un tacto más informal que el popelín. El cuello se curva suavemente.
24|Lino o mezcla con algodón|Cuello abierto con solapas cortas y caída relajada. Los pequeños engrosamientos del hilo y la arruga irregular son característicos del lino.
25|Algodón o lino ligero|Una banda estrecha rodea el cuello sin puntas. El algodón liso le da una línea limpia y el lino aporta grano y arrugas más visibles.
28|Sarga de algodón|Las líneas diagonales finas se ven mejor con luz lateral. Tejido flexible de tacto suave, con algo más de peso y menos rigidez que un popelín fino.
29,107|Franela de algodón|Una superficie ligeramente cepillada da tacto cálido y mate. El tejido se dobla con suavidad y da algo de volumen sobre una camiseta.
85|Lino|Fibras ligeramente irregulares y tacto seco. Al principio tiene cierta rigidez, se ablanda con el uso y forma arrugas marcadas en codos y cintura.
86|Popelín de algodón|Trama cerrada, lisa y de poco relieve. Tiene tacto fresco y forma pliegues nítidos. En blanco, revisa la transparencia a contraluz.
106|Denim ligero de algodón|La trama diagonal combina hilos de distinta intensidad. Más flexible que una cazadora vaquera, pero con cuerpo para llevarla abierta sobre una camiseta.
132,133,134,135,136,137,138|Algodón de camisa|Un popelín fino deja el dibujo nítido y cae con pliegues pequeños. El motivo describe el diseño de la superficie y puede ir estampado o tejido.
30,40|Denim de algodón|Tejido resistente de diagonal visible. El denim rígido mantiene la línea de la pierna. Una pequeña proporción de elastano da movilidad en cadera y muslo.
31,32,33,34,35,36,37,38,39|Sarga de algodón o lana de vestir|El nombre describe el corte de la pierna. La sarga mantiene más la forma y la lana fluida produce una línea más continua al caminar.
41,47,112,113|Sarga de algodón|Superficie mate con una diagonal fina. El tejido mantiene la forma de los bolsillos y cede en los puntos de flexión. Busca que el muslo no tire al sentarte.
42|Lana de vestir|Las pinzas se abren al sentarte y dan espacio al muslo. De pie deberían descansar planas y prolongar la raya del pantalón.
43|Franela de lana|Acabado ligeramente afelpado y mate. El peso aporta una caída limpia y redondea los pliegues. Es una opción de tiempo fresco.
44,115|Pana de algodón|Pequeños cordones verticales con tacto aterciopelado. El sentido del pelo cambia el brillo. El canal fino aporta relieve sin mucho volumen.
45|Lana fría|Hilo de lana peinada con torsión marcada, tacto seco y superficie poco peluda. Cae con fluidez y conserva bien la raya.
46,114|Lino o mezcla con algodón|Trama aireada, tacto seco y arrugas naturales. El algodón suaviza la irregularidad. Busca algo de espacio en muslo para que el tejido caiga libre.
50,83,128|Ante natural o microfibra de efecto ante|Superficie aterciopelada que cambia de tono al pasar la mano. Una piel fina forma pliegues suaves en los codos y conserva algo de estructura en el cuerpo.
51,81|Algodón compacto o tejido técnico|La Harrington es corta, con cuello levantado y bajo recogido. El algodón tiene tacto seco. Un tejido técnico suele ser más ligero y liso.
52|Paño de lana|Cazadora corta de superficie mate y compacta. El paño conserva la forma de los hombros y hace pliegues amplios sobre la cinturilla.
53|Piel lisa o material de efecto piel|Superficie de grano fino y brillo moderado. Busca flexibilidad al doblar los brazos y una caída limpia sin exceso de material en la cintura.
54|Denim de algodón|Sarga gruesa y firme. Las costuras y los paneles estructuran el pecho. Con el uso suele suavizarse en codos y hombros.
55|Sarga de nailon o algodón|Cuello, puños y bajo de canalé. El tejido liso se recoge en la cintura y forma un volumen redondeado. Un relleno fino reduce ese efecto.
56|Lana, algodón o mezcla con lino|Hombro natural y poca estructura interior. La solapa debe curvarse suavemente y el delantero acompañar el pecho sin quedarse rígido.
57,82|Sarga o franela de algodón|Más gruesa que una camisa y más ligera que una cazadora. Busca un tejido con cuerpo que mantenga los delanteros rectos cuando la lleves abierta.
58,111|Paño de lana o mezcla|Superficie densa y mate, a veces ligeramente cepillada. El peso dibuja una línea vertical. Deja espacio en hombros para el jersey o la americana.
59|Tejido técnico con forro|Capa larga y protectora de exterior compacto. El grosor depende del aislamiento. Para lluvia comprueba la impermeabilidad y las costuras en la ficha del fabricante.
80|Algodón encerado|Superficie firme, algo cerosa y de brillo irregular. Los dobleces dejan marcas y la tela desarrolla una pátina con el uso.
100,101|Lana peinada de sastrería|Chaqueta y pantalón comparten tejido. Busca grano fino y caída continua. La solapa debe apoyarse sobre el pecho y el pantalón conservar la raya.
102|Tweed de lana|Hilos visibles con pequeñas variaciones de tono y tacto seco. Más grueso y estructurado que una americana de lana peinada.
103|Lino o mezcla de lino y lana|Trama visible y pliegues naturales en las mangas. La lana aporta recuperación y suaviza las arrugas del lino.
108,109|Exterior técnico y relleno de fibra o plumón|Los pespuntes distribuyen el relleno en cámaras. El volumen depende del aislamiento. Comprueba que puedas cruzar los brazos sin tensión.
110|Gabardina de algodón o mezcla|Sarga tupida de tacto firme y diagonal fina. El cinturón permite regular el volumen. Comprueba el tratamiento repelente al agua en la etiqueta.
130|Lana de sastrería con forro|Delanteros con cuerpo y espalda habitualmente más fina. Se ajusta al torso y cubre la cinturilla sin formar arrugas horizontales.
139,140,141|Lana de sastrería|El dibujo gana profundidad cuando se forma con hilos de distinto tono. Una lana de peso medio da forma al pecho sin endurecer el hombro.
60|Piel lisa y suela de goma|Empeine de grano fino y perfil bajo. Busca una zona de flexión suave en los dedos y un talón que quede sujeto.
61,64,125|Ante y suela de goma o cuero|El pelo corto del ante difunde la luz y suaviza la línea del botín. La caña debe acompañar el tobillo sin clavarse al caminar.
62,124|Ante flexible|Zapato bajo sin cordones, de acabado mate y aterciopelado. Debe sujetarse en el empeine sin que el talón se levante al caminar.
63,66,67,116|Lona, ante o malla con suela de goma|El ante aporta un acabado mate, la lona deja ver la trama y la malla suele ser más flexible. La altura de la suela determina el volumen visual.
65,117|Piel lisa y suela de cuero o goma|La piel pulida perfila la puntera. Busca un pliegue natural en la flexión del pie y que los cordones sujeten sin presionar.
68,69|Piel de grano liso o marcado|La caña envuelve el tobillo. Una suela con dibujo profundo añade volumen y agarre. Una fina da una línea más estilizada.
118|Piel flexible y goma|Zapato bajo con cordones laterales y suela flexible. El cuero blando se adapta al empeine y el borde debe quedar por debajo del tobillo.
119|Lona y trenzado de yute|El tejido flexible envuelve el pie y la suela trenzada aporta una textura rústica. Conviene comprobar el refuerzo inferior de goma.
70,71,126|Piel lisa o fibras trenzadas|Una tira lisa y fina tiene aspecto formal. El trenzado crea relieve y flexibilidad. Comprueba que la hebilla quede plana.
72,73|Acero con brazalete o correa|El acabado cepillado difunde la luz y el pulido refleja más. Para llevarlo bajo la camisa, busca una caja que pase cómodamente bajo el puño.
74,75|Acetato o metal|El acetato tiene mayor presencia en la cara. Una montura metálica fina resulta más ligera visualmente. Comprueba el apoyo del puente y las patillas.
76,123|Lana o cachemira|El punto es elástico y envolvente. Una bufanda tejida en plano cae más recta y ocupa menos espacio dentro del abrigo.
77,78,79|Punto de algodón o merino con fibra elástica|El canalé tiene surcos visibles y el punto liso queda más fino dentro del zapato. Busca costuras planas en la puntera y un borde que no apriete.
120,127|Seda tejida o punto|La seda lisa cae con fluidez y forma un nudo definido. El punto aporta textura granulada y un nudo más blando e informal.
121|Canalé de lana|Los surcos verticales dan elasticidad. Un punto de grosor medio se ajusta a la cabeza sin dejar volumen excesivo arriba.
122|Lino, algodón o seda|El lino y el algodón mantienen pliegues rectos. La seda es más fluida y forma curvas suaves sobre el bolsillo.`.split('\n')){
 const [ids,material,text]=row.split('|')
 for(const id of ids.split(','))fichas28.set(+id,{material,text})
}
const rasgo28={
4:'Pico corto que deja poca piel a la vista.',7:'El pico baja hacia el pecho y alarga visualmente el cuello.',6:'Hombro caído y amplitud extra en el cuerpo.',8:'El bajo se prolonga por debajo de la cadera.',10:'Escote redondo que enmarca la base del cuello.',104:'Escote en V que deja ver el cuello de la camisa.',12:'Banda corta que se sostiene sin doblar.',13:'Cuello largo que se vuelve sobre sí mismo.',20:'Puntas separadas con una abertura moderada.',21:'Puntas de longitud media orientadas hacia abajo.',23:'Puntas muy separadas que dejan espacio para un nudo ancho.',26:'Puntas cortas y banda de poca altura.',27:'Puntas alargadas que dibujan una V marcada.',22:'Las puntas se abrochan a la camisa.',30:'Ajustado en el muslo y progresivamente más estrecho hacia el tobillo.',31:'Línea de vestir con reducción gradual hacia el bajo.',32:'Muslo próximo al cuerpo y pierna recta desde la rodilla.',33:'Holgura media en el muslo y bajo más estrecho.',34:'Anchura bastante constante desde el muslo hasta el bajo.',35:'Más espacio en asiento y muslo, con tobillo afinado.',36:'Línea ceñida de muslo a pantorrilla.',37:'Pernera amplia que cae desde la cadera.',38:'Sigue muy de cerca la forma de toda la pierna.',39:'Holgura marcada en cadera, muslo y bajo.',112:'Pantalón corto de línea limpia que llevaría justo por encima de la rodilla.',113:'Bolsillos laterales con solapa que añaden volumen al muslo.',57:'El bajo termina cerca de la cadera.',82:'El bajo cubre más cadera que el de una cazadora corta.',65:'Los laterales de los cordones se abren sobre la pala.',117:'Los laterales de los cordones nacen bajo la pala y forman una abertura cerrada.',69:'Elásticos laterales y empeine limpio, sin cordones.',61:'Elásticos laterales y empeine sin cordones.',64:'Caña corta y pocos ojales.',79:'Corte muy bajo para quedar oculto dentro del zapato.',101:'Los delanteros se solapan y forman dos hileras de botones.',108:'Sin mangas, deja libres los brazos.',132:'Motivo curvo en forma de gota con detalles interiores.',133:'Pequeñas gotas curvas que se funden a distancia.',134:'Líneas paralelas que recorren el cuerpo en vertical.',135:'Cruce de franjas que forma cuadros pequeños regulares.',136:'Motivos geométricos diminutos que se repiten con regularidad.',137:'Pequeños motivos vegetales repartidos sobre el fondo.',138:'Franjas cruzadas de distintos anchos que forman cuadros grandes.',139:'Pequeños cuadros quebrados con puntas dentadas.',140:'Líneas diagonales que se alternan formando pequeñas V.',141:'Cuadros grandes compuestos por grupos de líneas y cuadros pequeños.'}
function ampliar28(i){
 show(label(i),'<button class="main full" onclick="detail('+i+')">Volver a la ficha</button><div class="zoom28">'+productView(i)+'</div>')
}
function elegirFicha28(i){
 modal.close()
 const current=look.find(k=>model(k)===model(i))
 if(current!=null&&current!==i)paint(i)
 else toggle(i)
}
function ver28(i){
 const m=model(i),f=fichas28.get(m),picked=look.includes(i),swap=look.some(k=>model(k)===m)
 const action=picked?'Quitar del conjunto':swap?'Cambiar color del conjunto':'Añadir al conjunto'
 return '<div class="ficha28"><button type="button" class="foto28" aria-label="Ampliar imagen" onclick="ampliar28('+i+')">'+photo(i,true)+'<span>⤢ Ampliar</span></button><div class="texto28">'+chip12(i)+'<h3>Cómo es</h3><p>'+(rasgo28[m]?rasgo28[m]+' ':'')+f.text+'</p><h3>Material habitual</h3><p>'+f.material+'</p></div></div><small class="aviso28">Imagen generada con IA. El tono y los materiales son orientativos. Comprueba la composición en la etiqueta.</small><button class="'+(picked?'second':'main')+' full" onclick="elegirFicha28('+i+')">'+action+'</button>'
}
