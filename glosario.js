// Glosario. Cada término lleva nombre, explicación, imagen opcional y las formas que se enlazan solas en los textos.
// Imagen: 'd:' es un dibujo de dibujos31, 'p:' uno de pelo.js y 'm:' una o varias prendas del catálogo.
const glosario31=[
['Cuellos de camisa',[
 ['partes','Partes del cuello','El cuello tiene dos piezas. El pie es la tira que rodea la garganta y lleva el primer botón. Encima se dobla el ala, la parte que se ve, y cada ala acaba en una punta.','d:partes'],
 ['pie','Pie de cuello, o banda','La tira de tela que rodea la garganta. Su altura decide cuánto cuello tapa la camisa. Bajo ronda los 3 cm, medio unos 4 cm y alto 4,5 cm o más. Cuanto más alto, menos largo se ve el cuello.','d:partes','pie de cuello|altura media|banda baja|banda de poca altura'],
 ['puntas','Puntas cortas, medias y largas','Es lo que mide el pico del ala, desde el pie hasta la punta. Cortas son menos de 6,5 cm, medias entre 7 y 8 cm y largas más de 9 cm. Las medias quedan tapadas por la solapa y no llaman la atención.','d:puntas','puntas medias|puntas de longitud media|puntas cortas|puntas largas|puntas muy largas|puntas generosas'],
 ['abertura','Abertura del cuello','La distancia que hay entre las dos puntas. Es lo que distingue un cuello de otro. Si las puntas miran hacia abajo, la abertura es pequeña. Si miran hacia los hombros, es grande.','d:abertura'],
 ['frances','Cuello francés, o clásico','Las puntas miran hacia abajo y quedan juntas, con poca abertura. Dibuja líneas verticales, y por eso se dice que es «más vertical»: alarga la cara. En las tiendas también aparece como clásico, Kent o inglés.','d:frances','francés moderado|cuello francés|el francés|o francés'],
 ['semiabierto','Cuello semiabierto','Está a medio camino entre el francés y el italiano. Las puntas se separan en diagonal, lo justo para llevarlo sin corbata y que siga en su sitio. En las tiendas búscalo como semi italiano, semi francés o semi spread.','d:semiabierto','cuello semiabierto|semiabiertos?|italiano semiabierto|cuello italiano moderado|italiano moderado|semi italiano'],
 ['italiano','Cuello italiano, o abierto','Las puntas se separan mucho y miran hacia los hombros. Dibuja una línea horizontal que ensancha la cara. Con corbata pide un nudo con cuerpo que llene el hueco. También se llama cutaway o de tiburón.','d:italiano','italiano muy abierto|italiano abierto|cuello italiano|cuello muy abierto'],
 ['buttondown','Cuello abotonado, o button-down','Cada punta lleva un botón pequeño que la sujeta a la camisa, así que no se levanta ni se mueve bajo un jersey. Es más informal que los demás y no necesita corbata.','d:abotonado','button-down|cuello abotonado|puntas abotonadas'],
 ['mao','Cuello mao','Solo tiene el pie, sin alas ni puntas. Se lleva sin corbata.','d:mao','cuello mao|el mao'],
 ['cubano','Cuello cubano','Se abre plano y forma dos solapas pequeñas, como las de una chaqueta. Es de verano y no se abrocha hasta arriba.','d:cubano','cuello cubano|el cubano|cubano de solapa'],
 ['entretela','Entretela','La capa interior que da firmeza al cuello, al puño o a la chaqueta. Blanda, el cuello se curva y resulta informal. Rígida, se mantiene tieso y viste más.',null,'entretela']
]],
['Partes de la camisa',[
 ['tapeta','Tapeta','La tira vertical donde van los botones y los ojales. En una Henley o un polo solo baja hasta el pecho.',null,'tapeta'],
 ['canesu','Canesú','La pieza de tela que cubre los hombros y la parte alta de la espalda. En las camisas vaqueras baja en punta por delante.','m:106','canesú'],
 ['faldones','Faldones y bajo curvo','Los faldones son la parte de abajo, la que se mete en el pantalón. Si el bajo es curvo y largo, está pensada para ir metida. Si es corto y recto, puede ir por fuera.',null,'faldones|bajo curvo'],
 ['sisa','Sisa','La costura o abertura donde la manga se une al cuerpo. Si aprieta bajo la axila o tira al mover el brazo, falta talla.',null,'sisas?'],
 ['bragueta','Media bragueta','Se usa para medir el largo de una prenda por fuera. Significa que el bajo termina hacia la mitad de la cremallera del pantalón.',null,'media bragueta|mitad de la bragueta']
]],
['Punto y camisetas',[
 ['punto','Prenda de punto','La que se teje formando mallas, como un jersey. Se estira y se adapta al cuerpo. «Punto fino» es un jersey delgado que cabe bajo una americana. «Bajo el punto» significa debajo del jersey.','m:87','punto fino|bajo el punto|sobre el punto|punto grueso|prenda de punto'],
 ['canale','Canalé','Punto con surcos verticales muy elásticos. Suele estar en puños, cuello y cintura para que ajusten.','m:10','canalé'],
 ['galga','Galga','Indica lo fino que es un punto. Galga alta o fina es un jersey delgado y liso. Galga baja o gruesa es un jersey de malla grande.',null,'galga'],
 ['gramaje','Gramaje','El peso de la tela por metro cuadrado. Una camiseta de 140 g es fina y puede transparentar. A partir de 180 g ya tiene cuerpo.',null,'gramaje'],
 ['cuerpo31','Que tenga cuerpo','Un tejido con cuerpo es algo grueso y firme. Cae recto y no se pega ni se arruga con facilidad.',null,'con cuerpo|cuerpo suficiente|tiene cuerpo'],
 ['cuellovuelto','Cuello alto y cuello vuelto','El vuelto es largo y se dobla sobre sí mismo. El alto corto sube unos centímetros y no se dobla.','m:13,12','cuello vuelto|cuello alto'],
 ['ingles48','Punto inglés','Un canalé grueso y esponjoso, con surcos por las dos caras. Abriga mucho y es típico del jersey de pescador.','m:147','punto inglés'],
 ['barco48','Cuello barco','Escote ancho y poco profundo que va casi de hombro a hombro. Es el de la camiseta marinera.','m:145','cuello barco'],
 ['henley','Henley','Camiseta sin cuello con dos o tres botones en el pecho.','m:3','Henley'],
 ['raglan','Manga raglán','La costura de la manga va en diagonal desde el cuello hasta la axila, en lugar de quedar sobre el hombro. Da movilidad y suaviza los hombros.','m:51','raglán'],
 ['perchado','Cepillado o perchado','Acabado que levanta un poco el pelo de la tela. La deja más suave, mate y cálida, como el interior de una sudadera o la franela.',null,'(?<!superficies |brazalete )cepillad[oa]s?|perchad[oa]|afelpad[oa]']
]],
['Chaquetas y abrigos',[
 ['americana','Americana, blazer y traje','La americana es una chaqueta de sastre que se lleva con un pantalón distinto. Blazer se usa casi como sinónimo, sobre todo si es azul marino. En un traje, chaqueta y pantalón son de la misma tela.','m:56,100'],
 ['solapa','Solapa','La parte del delantero que se dobla hacia fuera sobre el pecho. En un bolsillo, es la pieza que tapa la abertura.','m:100','solapas?'],
 ['muesca','Solapa de muesca y solapa en punta','La de muesca tiene un corte en forma de V tumbada donde se une al cuello. Es la habitual. La de punta sube hacia el hombro, viste más y es típica de las chaquetas cruzadas.','m:100,101','solapa de muesca|solapa ancha en punta|(?<!pecho con )solapa en punta'],
 ['cruzado','Chaqueta recta y chaqueta cruzada','La recta cierra con una sola fila de botones. En la cruzada, un delantero se monta sobre el otro y hay dos filas.','m:100,101','cruzad[oa]s?'],
 ['entallado','Entallado','Que se estrecha en la cintura y sigue la forma del cuerpo sin apretar.',null,'entallad[oa]s?'],
 ['estructura','Con estructura y sin estructura','Una chaqueta con estructura lleva hombreras y capas interiores que le dan forma. Sin ellas es desestructurada: más blanda, ligera e informal.','m:56','desestructurad[oa]s?|sin estructura|poca estructura'],
 ['hombro','Hombro en su sitio, natural y caído','En su sitio, la costura coincide con el hueso del hombro. Natural, no lleva hombrera. Caído, la costura baja por el brazo a propósito, como en una prenda amplia.',null,'hombro natural|hombro caído|hombro algo caído'],
 ['parche','Bolsillo de parche, de tapa y de ribete','El de parche va cosido por fuera y es informal. El de tapa lleva una solapa que cubre la abertura. El de ribete es solo un corte fino y es el más formal.','m:103,102','bolsillos? de parche|bolsillos de tapa|bolsillos de ribete'],
 ['forro','Forro','La tela interior de una chaqueta. Con forro completo resbala bien y abriga más. Con poco forro resulta más fresca.',null],
 ['trabajo48','Ropa de trabajo, o workwear','Prendas que nacieron para obreros y pescadores: chaqueta con bolsillos por fuera, vaquero, pana y tela gruesa. Hoy se llevan en la calle por lo cómodas y duraderas que son.','m:142','workwear|ropa de trabajo'],
 ['trenca52','Trenca','Abrigo de lana gruesa con capucha y cierres alargados de madera o cuerno, que pasan por una presilla.',null,'trenca'],
 ['capa','Capa','Cada prenda que llevas una encima de otra. La capa interior toca la piel o la camisa, la intermedia abriga y la exterior protege.',null,'capas? exterior(?:es)?|capa interior|capa intermedia']
]],
['Pantalones',[
 ['tiro','Tiro','La distancia desde la entrepierna hasta la cintura. Con tiro bajo el pantalón se apoya en la cadera, con tiro medio queda bajo el ombligo y con tiro alto llega a la cintura. Cuanto más alto, más larga parece la pierna.','d:tiro','tiro medio alto|tiro medio|tiro alto|tiro bajo|tiro'],
 ['quiebre','Quiebre','La arruga que forma el bajo del pantalón al apoyarse en el zapato. Sin quiebre, el bajo solo lo roza. Con un quiebre leve hay una arruga suave. Con mucho, la tela se amontona.','d:quiebre','quiebre'],
 ['bajo','Bajo','El borde inferior de una prenda: el final de la pernera, de la camisa o de la chaqueta.',null],
 ['pinzas','Pinzas y frente liso','Las pinzas son pliegues cosidos bajo la cintura que dan espacio en la cadera. Un pantalón sin ellas tiene el frente liso y se ve más moderno y plano.','m:42,31','pinzas|frente liso'],
 ['raya','Raya del pantalón','La línea planchada que baja por el centro de la pernera. Alarga la pierna y da aire de vestir.','m:45','raya limpia|raya marcada|raya suave|raya del pantalón|con raya'],
 ['cinturilla','Cinturilla y trabillas','La cinturilla es la banda de la cintura. Las trabillas son las tiras por las que pasa el cinturón.',null,'cinturilla|trabillas?'],
 ['hebilla','Hebilla, clavillo y presilla','La hebilla es el cierre de metal del cinturón. El clavillo es la varilla que entra en el agujero. La presilla es el aro que sujeta la punta.','m:70','hebillas?|clavillo|presillas?'],
 ['pernera','Pernera','Cada una de las dos piernas del pantalón.',null,'perneras?'],
 ['recto','Corte recto','La pernera mide casi lo mismo de la rodilla al bajo.','m:34'],
 ['tapered','Tapered','Holgado en el muslo y más estrecho hacia el tobillo. En español, estrechado. Regular, slim o athletic indican cuánto espacio hay arriba.','m:33,35','tapered|ligeramente estrechado'],
 ['slim','Slim y skinny','Slim es estrecho sin pegarse a la pierna. Skinny va totalmente ceñido.','m:36,38','slim|skinny|pitillo'],
 ['ancho','Wide leg y baggy','Wide leg es una pernera ancha que cae recta y con vuelo. Baggy es muy holgado en todo el pantalón, con aire urbano.','m:37,39','wide leg|baggy']
]],
['Calzado',[
 ['zapato31','Partes del zapato','La pala cubre la parte delantera del pie. La puntera es el extremo. El empeine es la parte alta, donde van los cordones. La caña es lo que sube por el tobillo en una bota. En una corbata, la pala es la parte ancha que queda delante.','m:117,64','pala|empeine|caña'],
 ['puntera','Puntera','La parte de delante del zapato, sobre los dedos. Puede ser lisa o llevar una costura horizontal, más formal.','m:117','puntera'],
 ['oxford','Oxford','Son dos cosas distintas. El zapato Oxford tiene los cordones cerrados y es el más formal. La tela Oxford es un algodón con algo de grano, propio de camisas informales.','m:117,22','Oxford'],
 ['picado52','Picado, o brogue','Agujeritos decorativos en la piel del zapato. Cuantos más lleva, menos formal es.','m:117','picado|brogue'],
 ['derby','Derby','Zapato de cordones cuyas dos solapas se abren por completo. Es un poco menos formal que el zapato Oxford y más fácil de combinar.','m:65','Derby'],
 ['cordonera','Cordonera abierta y cerrada','En la cerrada, las piezas de los cordones van cosidas por debajo y forman una V fina, como en el zapato Oxford. En la abierta van por encima y se separan, como en el Derby.','m:117,65','cordonera (?:abierta|cerrada)|cordonera'],
 ['mocasin','Mocasín y antifaz','El mocasín es un zapato bajo sin cordones. El antifaz es la tira que cruza el empeine en algunos modelos, a menudo con una ranura.','m:62,124','antifaz'],
 ['chelsea','Chelsea','Botín sin cordones con elásticos a los lados.','m:61,69','Chelsea'],
 ['chukka','Chukka y desert','Botines bajos con dos o tres pares de ojales. El desert es una chukka de ante con suela de goma natural.','m:64,125','chukka|desert'],
 ['horma','Horma','La forma interior del zapato, que decide si es ancho, estrecho, redondo o afilado.',null,'horma'],
 ['ante','Ante y piel lisa','El ante es piel con tacto aterciopelado y sin brillo. La piel lisa se puede pulir y viste más.','m:62,65'],
 ['crepe','Suela de crepé','Goma natural de color miel, blanda y flexible, propia de los botines desert.','m:125','crepé']
]],
['Tejidos',[
 ['popelin','Popelín','Algodón liso, fino y fresco, sin relieve. Es la tela clásica de la camisa de vestir.','m:86','popelín'],
 ['sarga','Sarga','Tejido con líneas diagonales muy finas. Cae mejor y se arruga menos que el popelín. Chinos y vaqueros son de sarga.','m:47','sarga'],
 ['pique','Piqué','Algodón con un relieve pequeño, parecido a un panal. Es la tela típica del polo.','m:16','piqué'],
 ['denim','Denim y onzas','El denim es la tela vaquera. Su grosor se mide en onzas: 10 es ligero, 12 o 14 es resistente. Cuando se llama «en bruto» no ha sido lavado y al principio destiñe.','m:40','denim|onzas'],
 ['franela','Franela','Tela de lana o algodón con la superficie cepillada, suave y cálida. De lana es de vestir. De algodón a cuadros es informal.','m:43,29','franela'],
 ['pana','Pana','Algodón con cordones verticales en relieve. Canal fino es discreto y canal ancho, más campestre.','m:44','pana'],
 ['lanafria','Lana fría','Lana fina y transpirable, con tacto seco. A pesar del nombre, es la tela de los trajes para casi todo el año.','m:45','lana fría'],
 ['pano','Paño','Lana gruesa y compacta para abrigos.','m:58','paño'],
 ['tweed','Tweed','Lana gruesa, algo áspera y con mezcla de tonos. Tiene aire de campo.','m:102','tweed'],
 ['merino','Merino, lana de cordero y cachemira','Tres lanas. El merino es fino, liso y pica poco. La de cordero es más gruesa y con pelo. La cachemira es pelo de cabra, muy suave y cálida.','m:87,18,17','merino|lana de cordero|cachemira'],
 ['lino','Lino','Fibra vegetal muy fresca. Se arruga con facilidad, y eso forma parte de su encanto.','m:85'],
 ['encerado','Encerado','Algodón tratado con cera para que repela el agua. Se marca con el uso y se vuelve a encerar.','m:80','encerad[oa]s?'],
 ['ripstop48','Ripstop','Tela ligera con una cuadrícula de hilos más fuertes. Si se engancha, el roto no sigue corriendo.','m:144','ripstop'],
 ['elastano','Elastano','Fibra elástica que se añade en pequeña cantidad para que la prenda ceda. También se llama licra.',null,'elastano']
]],
['Calcetines y ropa interior',[
 ['largocalcetin','Largos de calcetín','El alto llega bajo la rodilla. El de media caña, a media pantorrilla. El tobillero asoma por encima de la zapatilla y el invisible queda oculto dentro del zapato.','d:calcetin','media caña|tobiller[oa]s?'],
 ['escocia','Hilo de Escocia','Algodón mercerizado. Es un tratamiento que lo deja más liso, resistente y con un brillo suave. Se usa en calcetines finos de vestir.',null,'hilo de Escocia|mercerizado'],
 ['peinado','Algodón peinado','Algodón al que se le quitan las fibras cortas antes de hilarlo. Queda más suave y saca menos bolitas.',null,'algodón peinado|fibra larga'],
 ['rizo','Rizo','Tejido con pequeños bucles, como una toalla. En un calcetín amortigua la pisada y absorbe el sudor.',null,'rizo'],
 ['modal','Modal y liocel','Fibras hechas a partir de madera. El modal es muy suave y el micromodal, su versión más fina. El liocel es fresco y a menudo se vende con la marca Tencel.',null,'micromodal|modal|liocel'],
 ['boxer','Slip y bóxer','El slip no tiene pernera. El bóxer ajustado sí, y se pega al muslo. El bóxer de tela es suelto, como un pantalón corto.','d:calzones','slip|bóxer'],
 ['planas','Costura plana','La que une las telas sin dejar un borde que sobresalga. Roza menos y no se marca bajo la ropa.',null,'costuras? planas?']
]],
['Dibujos',[
 ['espiga','Espiga','Líneas en zigzag, como una espiga de trigo. De lejos parece un tejido liso.','m:140','espiga'],
 ['pata','Pata de gallo','Cuadros pequeños con las esquinas en punta.','m:139','pata de gallo'],
 ['gales','Príncipe de Gales','Líneas finas que se cruzan y forman cuadros grandes con otros pequeños dentro.','m:141','Príncipe de Gales'],
 ['vichy','Vichy','Cuadros pequeños de un color sobre blanco, como los de un mantel.','m:135','Vichy'],
 ['paisley','Paisley','Dibujo de gotas curvas con adornos dentro. También se llama cachemir.','m:132','micropaisley|paisley'],
 ['escala','Escala de un dibujo','Lo grande o pequeño que es. Para mezclar dos estampados conviene que uno sea claramente mayor que el otro.','m:138,136','otra escala|escala parecida|escala similar|cambia la escala|misma escala'],
 ['jaspeado','Jaspeado','Mezcla de hilos de varios tonos que de lejos se ve como un solo color con vida.','m:18','jaspead[oa]s?']
]],
['Pelo y barba',[
 ['tijera33','Cortar a tijera o a máquina','A tijera el pelo conserva algo de largo y queda natural. La máquina corta a ras según un número: el 1 deja 3 mm y el 3 unos 10 mm.',null,'a tijera|con máquina|la máquina'],
 ['degradado33','Degradado','Los lados pasan poco a poco de muy corto, abajo, a más largo, arriba. Alto o bajo indica a qué altura empieza. En inglés, «fade».','p:cortes.degradado','degradado alto'],
 ['textura33','Pelo con textura','Cortado en mechones de largos algo distintos para que se vea despeinado y con volumen, en lugar de liso y pegado.','p:cortes.flequillo','con textura y flequillo|da la textura'],
 ['capas33','Pelo a capas','Mechones cortados a distintas alturas. Quitan peso y dan movimiento.','p:cortes.melena','con capas'],
 ['tupe33','Tupé','El pelo de delante, levantado y peinado hacia arriba.','p:cortes.tupe'],
 ['cera33','Cera mate','Producto para fijar el pelo sin brillo. Basta una cantidad como un guisante, repartida en las manos.',null,'cera mate'],
 ['patillas33','Patillas','La tira de pelo que baja por delante de la oreja y une el pelo con la barba.',null,'patillas'],
 ['cuello33','Línea del cuello','El borde inferior de la barba. Por debajo de ella se afeita.',null,'línea del cuello'],
 ['cerrada33','Barba cerrada o con huecos','Cerrada, crece tupida y sin claros. Con huecos, hay zonas donde sale poco o nada, sobre todo en las mejillas.',null]
]],
['Tallas, gafas y cuidado',[
 ['drop35','Drop','En un traje, la diferencia entre la talla de la chaqueta y la del pantalón. Una chaqueta 50 con drop 6 trae un pantalón 44. Drop 7 u 8 es más entallado y drop 4, más cómodo.',null,'drop'],
 ['entallar35','Entallar','Meter tela en los costados para que la prenda siga la cintura.',null,'entallar|entallarla|entalla'],
 ['reserva35','Tela de reserva','La que queda doblada por dentro de las costuras. Sin ella, un sastre no puede ensanchar ni alargar.',null,'tela de reserva|la reserva'],
 ['acetato35','Acetato y carey','El acetato es el plástico de calidad de las monturas gruesas. El carey es su dibujo jaspeado en marrones, que imita la concha de tortuga.','m:74','acetato|carey'],
 ['puente35','Puente y varillas','El puente une las dos lentes y apoya en la nariz. Las varillas son las patas que van a las orejas.','m:75','varillas?|puente'],
 ['hormas35','Hormas de cedro','Piezas de madera que se meten en el zapato al quitártelo. Absorben la humedad y evitan que se arrugue. No son lo mismo que la horma, que es la forma del zapato.',null,'hormas de cedro|hormas'],
 ['percarbonato35','Percarbonato','Blanqueador en polvo que actúa con oxígeno. Respeta los colores más que la lejía.',null,'percarbonato'],
 ['pajarita55','Pajarita','Lazo que se lleva en lugar de la corbata. Negra con el esmoquin, blanca con el frac.',null,'pajarita'],
 ['fajin55','Fajín','Banda ancha de seda que tapa la cintura del pantalón del esmoquin. Los pliegues miran hacia arriba.',null,'fajín'],
 ['gemelos55','Puño doble y gemelos','El puño doble se dobla sobre sí mismo y no lleva botones. Se cierra con gemelos, que son dos piezas unidas por una barrita.',null,'puño doble|gemelos'],
 ['levita55','Levita','La chaqueta del chaqué. Por delante se abre en curva desde la cintura y por detrás llega a la parte de atrás de la rodilla.',null,'levita'],
 ['charol55','Charol','Piel con una capa muy brillante, casi de espejo. Es el zapato del esmoquin y del frac.',null,'charol'],
 ['asas55','Asas del reloj','Las cuatro puntas de la caja donde se engancha la correa.',null,'asas del reloj'],
 ['antitranspirante55','Antitranspirante','Producto que reduce el sudor, además del olor. El desodorante solo quita el olor.',null,'antitranspirante'],
 ['vapor35','Dar vapor','Pasar el vapor de la plancha o de un aparato de mano sin apoyar en la tela. Quita arrugas y olores suaves.',null,'vapor']
]],
['Perfume',[
 ['notasperfume','Notas de salida, corazón y fondo','Los olores de un perfume, por orden de aparición. Los de salida se van en minutos, los de corazón duran unas horas y los de fondo son los últimos.','','notas de salida|notas de corazón|notas de fondo'],
 ['fougere','Fougère','Se dice «fuyer» y es «helecho» en francés. Mezcla de lavanda, musgo de roble y haba tonka. Es el olor de las barberías clásicas.','','fougère'],
 ['chipre','Chipre','Perfume que empieza cítrico y acaba en musgo y madera. Se llama así por la isla, a través de un perfume de Coty de 1917.','','chipre'],
 ['concentracion','Eau de toilette, eau de parfum','El tipo de perfume, según lo concentrado que va. De menos a más: agua de colonia, eau de toilette, eau de parfum y parfum.','','eau de toilette|eau de parfum'],
 ['estela','Estela','El rastro que deja un perfume cuando pasas. Si es corta, se dice que va pegado a la piel.','','estela|pegado a la piel']
]],
['Color y estilo',[
 ['neutros','Colores neutros','Los que combinan con casi todo: blanco, gris, azul marino, beige, marrón y negro. Son la base de un conjunto.',null,'neutr[oa]s'],
 ['marengo','Gris marengo o antracita','Un gris muy oscuro, casi negro. Es más suave que el negro y combina mejor con marrón y azul.','c:8','marengo|antracita'],
 ['indigo','Índigo','El azul profundo del vaquero sin lavar.','c:13','índigo'],
 ['subtono','Subtono y temperatura','Todo color tira a frío, con fondo azul, o a cálido, con fondo amarillo. La piel también. Cerca de la cara suelen favorecer los colores que tiran hacia el mismo lado.',null,'subtono'],
 ['contraste','Contraste','La diferencia entre lo claro y lo oscuro de dos prendas. Una camisa blanca con traje marino tiene mucho. Un jersey gris con pantalón gris, poco.',null,'contraste'],
 ['tonal','Tono sobre tono','Vestir con varios tonos de un mismo color. Funciona mejor si cambian las texturas.',null,'tono sobre tono|un solo tono'],
 ['acento31','Acento','Un detalle pequeño de color vivo que anima un conjunto sobrio, como una bufanda burdeos.',null],
 ['formalidad','Formalidad o registro','Lo vestida que resulta una prenda. De más a menos: traje, americana con pantalón de lana, chinos con camisa, vaqueros con jersey y ropa deportiva. Un conjunto se entiende cuando sus piezas están cerca en esa escala.',null,'registro|nivel de formalidad|distinta formalidad'],
 ['silueta','Silueta y proporción','La forma que dibuja la ropa en conjunto. Se equilibra al combinar algo amplio con algo ajustado, o una parte de arriba corta con un pantalón largo.',null,'silueta'],
 ['caida','Caída','La forma en que cuelga la tela. Un tejido con buena caída baja recto y fluido, sin quedarse tieso ni pegarse.',null,'caída'],
 ['textura','Textura','El relieve y el tacto de un tejido. Lana gruesa, pana o ante tienen mucha. Popelín o seda, poca.',null,'textura'],
 ['punno','Asomar el puño','Dejar que se vea alrededor de un centímetro de la camisa, y hasta uno y medio, al final de la manga de la chaqueta.',null,'puño de camisa|centímetro de puño']
]]
]
const terminos31=new Map(glosario31.flatMap(([grupo,filas])=>filas.map(([id,nombre,texto,imagen,formas])=>[id,{grupo,nombre,texto,imagen,formas}])))
// Dibujos de cuellos. La punta se coloca según la abertura y la longitud.
function ala31(x,y,curva=0){
 const lado=s=>{const p=v=>60+s*v;return '<path class="ala31" d="M'+p(24)+' 10Q'+p(20)+' 27 '+p(1.5)+' 36'+(curva?'Q'+p(x*.35)+' '+(y-8)+' ':'L')+p(x)+' '+y+(curva?'Q'+p(x+9)+' '+(y-16)+' ':'L')+p(35)+' 25Q'+p(32)+' 14 '+p(24)+' 10Z"/>'}
 return lado(-1)+lado(1)
}
const camisa31='<path class="tela31" d="M25 25 2 37V92H118V37L95 25 60 38Z"/><path class="linea31" d="M54 38V92M66 38V92"/>',nuca31='<path class="fondo31" d="M36 10Q60 3 84 10 80 27 60 36 40 27 36 10Z"/>',boton31=(x,y)=>'<circle class="boton31" cx="'+x+'" cy="'+y+'" r="1.9"/>'
function cuello31(x,y,curva,extra=''){return camisa31+nuca31+ala31(x,y,curva)+boton31(60,54)+boton31(60,76)+extra}
const flecha31=(d)=>'<path class="cota31" d="'+d+'"/>',num31=(n,x,y)=>'<circle class="num31" cx="'+x+'" cy="'+y+'" r="6"/><text x="'+x+'" y="'+(y+3)+'">'+n+'</text>'
const dibujos31={
 // Se dibuja en cada uso porque lleva un recorte con identificador propio.
 get calcetin(){return ['rodilla','media','tobillera','invisible'].map((k,n)=>'<g transform="translate('+n*30+' 14) scale(.44 .6)">'+pierna32(k)+'</g>').join('')},
 calzones:['slip','largo','tela'].map((k,n)=>'<g transform="translate('+(1+n*40)+' 24) scale(.38 .46)">'+calzon32(k)+'</g>').join('')+'<text x="20" y="80">slip</text><text x="60" y="80">ajustado</text><text x="100" y="80">de tela</text>',
 frances:cuello31(14,61),semiabierto:cuello31(26,57),italiano:cuello31(40,46),abotonado:cuello31(17,61,1,boton31(44,58)+boton31(76,58)),
 mao:camisa31+nuca31+'<path class="ala31" d="M36 10Q40 28 60 37 80 28 84 10L88 13Q84 34 60 45 36 34 32 13Z"/>'+boton31(60,41)+boton31(60,60)+boton31(60,79),
 cubano:'<path class="tela31" d="M25 25 2 37V92H118V37L95 25 60 58Z"/><path class="linea31" d="M60 58V92"/><path class="fondo31" d="M36 10Q60 3 84 10L60 58Z"/><path class="ala31" d="M36 10Q44 34 60 58L36 55 41 45 24 42 28 20ZM84 10Q76 34 60 58L84 55 79 45 96 42 92 20Z"/>'+boton31(60,68)+boton31(60,84),
 puntas:camisa31+nuca31+'<path class="ala31" d="M36 10Q40 27 58.500 36L46 78 25 25Q28 14 36 10Z"/><path class="ala31" d="M84 10Q80 27 61.500 36L71 51 95 25Q92 14 84 10Z"/>'+boton31(60,54)+boton31(60,76)+'<text x="30" y="86">larga</text><text x="90" y="62">corta</text>',
 abertura:cuello31(26,57,0,flecha31('M36 64H84M39 61 36 64 39 67M81 61 84 64 81 67')),
 partes:cuello31(22,59,0,num31(1,60,16)+num31(2,33,30)+num31(3,38,66)+num31(4,60,66)),
 tiro:'<path class="tela31" d="M36 12H84L92 92H66L60 48 54 92H28Z"/><path class="linea31" d="M36 19H84"/>'+flecha31('M60 21V46M57 24 60 21 63 24M57 43 60 46 63 43')+'<text x="74" y="37">tiro</text>',
 quiebre:[['sin',0,''],['leve',40,'M12 50Q18 53 26 49'],['mucho',80,'M11 44Q18 48 27 43M10 52Q18 57 28 51M12 59Q19 63 28 58']].map(([t,x,d])=>'<g transform="translate('+x+' 0)"><path class="zapato31" d="M9 66Q9 60 15 60H25Q30 66 37 68 39 74 36 75H9Z"/><path class="tela31" d="M10 6H27L'+(t==='mucho'?'30 66H8':'28 62H9')+'Z"/>'+(d?'<path class="cota31" d="'+d+'"/>':'')+'<text x="20" y="88">'+t+'</text></g>').join('')
}
const pie31={partes:'1 pie · 2 ala · 3 punta · 4 tapeta'}
function imagen31(id,grande){
 const v=terminos31.get(id).imagen
 if(!v)return ''
 const k=v.slice(2)
 if(v[0]==='d')return '<svg class="dibujo31" viewBox="0 0 120 '+(k==='quiebre'?94:92)+'" role="img" aria-label="'+terminos31.get(id).nombre+'">'+dibujos31[k]+'</svg>'+(grande&&pie31[k]?'<small class="pie31">'+pie31[k]+'</small>':'')
 if(v[0]==='p')return dibujo33(...k.split('.'))
 if(v[0]==='c')return '<span class="muestra31" style="background:'+hex[+k]+'"></span>'
 return k.split(',').map(m=>photo(+m)).join('')
}
function glosa31(id){
 const t=terminos31.get(id),dlg=$('glosa31')
 dlg.innerHTML='<div class="line"><h2>'+t.nombre+'</h2><button aria-label="Cerrar" onclick="$(\'glosa31\').close()">✕</button></div>'+(t.imagen?'<div class="visual31">'+imagen31(id,true)+'</div>':'')+'<p>'+t.texto+'</p><button class="second full" onclick="verGlosario31(\''+id+'\')">Ver el glosario completo</button>'
 if(!dlg.open)dlg.showModal()
}
function ficha31(id){
 const t=terminos31.get(id)
 return '<div class="termino31" id="g31-'+id+'">'+(t.imagen?'<div class="visual31">'+imagen31(id,true)+'</div>':'')+'<div><b>'+t.nombre+'</b><p>'+t.texto+'</p></div></div>'
}
function pintarGlosario31(){
 const q=norm($('buscar31').value).trim()
 $('lista31').innerHTML=q?'<div class="terminos31">'+([...terminos31].filter(([,t])=>norm(t.nombre+' '+t.texto).includes(q)).sort(([,a],[,b])=>norm(b.nombre).includes(q)-norm(a.nombre).includes(q)).map(([id])=>ficha31(id)).join('')||'<p>No aparece en el glosario. Prueba con otra palabra.</p>')+'</div>':
  glosario31.map(([grupo,filas],n)=>'<details'+(n?'':' open')+'><summary>'+grupo+' <small>'+filas.length+' términos</small></summary><div class="terminos31">'+filas.map(([id])=>ficha31(id)).join('')+'</div></details>').join('')
}
function verGlosario31(id){
 for(const d of document.querySelectorAll('dialog[open]'))d.close()
 $('buscar31').value='';pintarGlosario31()
 const f=id&&$('g31-'+id)
 if(f)for(const d of document.querySelectorAll('#lista31 details'))d.open=d.contains(f)
 goGuide(f?'g31-'+id:'glosario31')
}
// Tira de cuellos para comparar de un vistazo los nombres que usan los consejos.
function tiraCuellos31(){return '<div class="tira31">'+['frances','semiabierto','italiano','buttondown','puntas','pie'].map(id=>'<button onclick="glosa31(\''+id+'\')">'+imagen31(id)+'<span>'+{frances:'Francés',semiabierto:'Semiabierto',italiano:'Italiano abierto',buttondown:'Abotonado',puntas:'Largo de puntas',pie:'Partes y altura'}[id]+'</span></button>').join('')+'</div>'}
const formas31=[...terminos31].filter(([,t])=>t.formas).map(([id,t])=>[id,new RegExp('(?<!\\p{L})(?:'+t.formas+')(?!\\p{L})','iu')])
// Enlaza la primera aparición de cada término en los párrafos de una caja.
function enlazar31(caja){
 const vistos=new Set([...caja.querySelectorAll('[data-t31]')].map(b=>b.dataset.t31))
 for(const p of caja.querySelectorAll('p')){
  if(p.closest('button,a,.termino31,#leyenda,#archivo,.prendas30'))continue
  const paseo=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodos=[]
  while(paseo.nextNode())if(!paseo.currentNode.parentElement.closest('button,a,.palabra31'))nodos.push(paseo.currentNode)
  for(let nodo of nodos)for(;;){
   let mejor=null
   for(const [id,re] of formas31){
    if(vistos.has(id))continue
    const m=re.exec(nodo.data)
    if(m&&(!mejor||m.index<mejor.i||m.index===mejor.i&&m[0].length>mejor.t.length))mejor={id,i:m.index,t:m[0]}
   }
   if(!mejor)break
   vistos.add(mejor.id)
   const resto=nodo.splitText(mejor.i),b=document.createElement('span')
   b.role='button';b.tabIndex=0;b.className='palabra31';b.dataset.t31=mejor.id;b.textContent=mejor.t
   b.setAttribute('aria-label',mejor.t+', ver qué significa');b.onclick=()=>glosa31(mejor.id);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();glosa31(mejor.id)}}
   nodo=resto.splitText(mejor.t.length)
   resto.replaceWith(b)
  }
 }
}
function initGlosario31(){
 $('glosario31').innerHTML='<h2>Glosario</h2><p>'+terminos31.size+' conceptos explicados con palabras sencillas. En los consejos, toca cualquier palabra subrayada con puntos para ver su significado.</p><div class="search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" id="buscar31" placeholder="Buscar un concepto" aria-label="Buscar en el glosario" oninput="pintarGlosario31()"></div><div id="lista31"></div><p><small>Los nombres de los cuellos cambian según la marca y el país, y a veces dos tiendas llaman igual a cuellos distintos. Fíjate en el dibujo antes que en la etiqueta. Las medidas son orientativas.</small></p>'
 pintarGlosario31()
}
