// Consejos prácticos: fuentes, piezas comunes y consejo del día. Cada tema vive en su archivo y ocupa una hoja de lugares.js.
// El código solo lleva criterios generales. Las notas personales llegan del perfil, con claves «manual.*».
const fuentes35={
 planPS:['Permanent Style · Crear un armario desde cero','https://www.permanentstyle.com/2020/06/video-chat-how-to-build-a-wardrobe-from-scratch.html'],
 camisasPS:['Permanent Style · Cinco camisas','https://www.permanentstyle.com/2018/08/if-you-only-had-five-shirts-a-capsule-collection.html'],
 chaquetasPS:['Permanent Style · Cinco chaquetas','https://www.permanentstyle.com/2020/09/if-you-only-had-five-jackets-a-capsule-collection.html'],
 pantalonesPS:['Permanent Style · Cinco pantalones de vestir','https://www.permanentstyle.com/2022/03/if-you-only-had-five-smart-trousers.html'],
 zapatosPS:['Permanent Style · Cinco zapatos','https://www.permanentstyle.com/2019/09/if-you-only-had-five-shoes-a-capsule-collection.html'],
 informalesPS:['Permanent Style · Cinco zapatos informales','https://www.permanentstyle.com/2023/06/if-you-only-had-five-casual-shoes.html'],
 puntoPS:['Permanent Style · Cinco prendas de punto','https://www.permanentstyle.com/2023/09/if-you-only-owned-five-pieces-of-knitwear.html'],
 abrigosPS:['Permanent Style · Cinco abrigos','https://www.permanentstyle.com/2021/12/if-you-only-had-five-coats-a-capsule-collection.html'],
 capsulaMR:['MR PORTER · El armario cápsula','https://www.mrporter.com/en-us/journal/fashion/mens-capsule-closet-25161688'],
 trajeGG:['Gentleman’s Gazette · Cómo debe sentar un traje','https://www.gentlemansgazette.com/how-a-suit-should-fit/'],
 trajeAom:['The Art of Manliness · El ajuste del traje, en dibujos','https://www.artofmanliness.com/style/clothing/good-fitted-suit-visual/'],
 trajeSS:['Suitsupply · Cómo debe sentar una chaqueta','https://suitsupply.com/nl-be/journal/how-it-should-fit-jacket.html'],
 arreglosGG:['Gentleman’s Gazette · Qué puede arreglar un sastre','https://www.gentlemansgazette.com/suit-alterations-what-a-tailor-can-do/'],
 arreglosHSS:['He Spoke Style · Arreglos de chaqueta','https://hespokestyle.com/suit-jacket-alterations-tailoring-guide/'],
 hombrosPS:['Permanent Style · Cambia todo menos los hombros','https://www.permanentstyle.com/2008/01/change-anything-but-the-shoulders.html'],
 camisaAom:['The Art of Manliness · El ajuste de la camisa','https://www.artofmanliness.com/style/clothing/how-a-mens-dress-shirt-should-fit/'],
 holguraCYC:['Craft Yarn Council · Holgura del jersey según el ajuste','https://craftyarncouncil.com/standards/body-sizing'],
 holguraSCF:['Size Chart Finder · Medir la prenda y restar tu pecho','https://sizechartfinder.com/clothing/garment-measurements-fit-check/'],
 dentroAom:['The Art of Manliness · Cuándo meter la camisa','https://www.artofmanliness.com/style/clothing/how-tuck-in-shirt/'],
 interiorVou:['The VOU · Camiseta interior, cuello y color','https://thevou.com/blog/undershirt-styling-guide-men/'],
 interiorSN:['Real Men Real Style · Camiseta interior, sí o no','https://www.realmenrealstyle.com/undershirts-yes-no/'],
 cachemiraRM:['Real Men Real Style · Si compensa la cachemira','https://www.realmenrealstyle.com/mens-cashmere-sweaters/'],
 nudoGG:['Gentleman’s Gazette · Nudo simple','https://www.gentlemansgazette.com/how-to-tie-four-in-hand-knot/'],
 windsorGG:['Gentleman’s Gazette · Medio Windsor','https://www.gentlemansgazette.com/half-windsor-knot-how-to-tie/'],
 bufandaGG:['Gentleman’s Gazette · Siete nudos de bufanda','https://www.gentlemansgazette.com/7-best-scarf-knots/'],
 lluviaRM:['Real Men Real Style · Vestir con lluvia y frío','https://www.realmenrealstyle.com/dress-sharp-cold-rain/'],
 bautizo:['InviteDrop · Cómo vestir en bautizos y comuniones','https://www.invitedrop.com/es/blog/codigo-vestimenta-bautizos-comuniones'],
 entrevista:['The Art of Manliness · Vestir para una entrevista','https://artofmanliness.com/career-wealth/career/how-to-dress-for-job-interview'],
 nochevieja:['Demócrata · Cómo vestir en Nochevieja','https://www.democrata.es/actualidad/como-vestir-nochevieja-2026-hombre-looks-tendencias-edad/'],
 drop:['Lanificio Angelico · Qué es el drop','https://angelico.it/en/pages/drop-angelico-vestibilita'],
 zapatoGG:['Gentleman’s Gazette · Cómo debe quedar un zapato','https://www.gentlemansgazette.com/how-a-dress-shoe-should-fit/'],
 zapatoPS:['Permanent Style · Cómo debe quedar un zapato','https://www.permanentstyle.com/2015/05/how-shoes-should-fit.html'],
 gafasLargo:['All About Vision · Gafas para rostros alargados','https://www.allaboutvision.com/es-es/gafas/moda-facial/monturas-para-caras-alargadas'],
 gafasForma:['All About Vision · Gafas según la forma del rostro','https://www.allaboutvision.com/es-es/gafas/como-elegir-mejores-gafas'],
 gafasMedida:['All About Vision · Las medidas de una montura','https://www.allaboutvision.com/eyeglasses/faq/eyeglass-frame-size.htm'],
 gafasEs:['Gafas.es · Qué gafas van con cada cara','https://www.gafas.es/blog/moda/que-gafas-te-quedan-mejor-segun-la-forma-de-tu-cara'],
 gafasEsLargo:['Gafas.es · Gafas para caras alargadas','https://gafas.es/blog/moda/gafas-para-caras-alargadas'],
 gafasWP:['Warby Parker · Ajuste en caras estrechas','https://www.warbyparker.com/learn/7glasses-for-narrow-faces-sleek-balanced-fit'],
 solConsumer:['Consumer · Las categorías de las gafas de sol','https://www.consumer.es/salud/gafas-sol-categoria-lentes.html'],
 solRace:['RACE · Gafas de sol y conducción','https://www.race.es/multas-por-conducir-con-gafas-sol'],
 funeral:['Áltima · Cómo vestir en un funeral','https://altima-sfi.com/en/blog/how-should-you-dress-funeral'],
 tanatorio:['El Debate · Protocolo en el tanatorio','https://www.eldebate.com/familia/20260508/debes-hacer-no-debes-decir-tanatorio_415372.html'],
 maletaGG:['Gentleman’s Gazette · Viajar con una sola bolsa','https://www.gentlemansgazette.com/travel-with-one-bag/'],
 maletaMW:['Men’s Wearhouse · Doblar un traje','https://www.menswearhouse.com/blog/guidelines/how-to-pack-a-suit/'],
 etiquetas:['OCU · Los símbolos de las etiquetas','https://www.ocu.org/electrodomesticos/lavadora/consejos/simbolos-etiquetas-ropa'],
 manchas:['OCU · Cómo quitar manchas','https://www.ocu.org/electrodomesticos/detergentes-lavadora/consejos/como-quitar-manchas'],
 lana:['Woolmark · Cuidar la lana','https://www.woolmark.com/care/care-for-wool'],
 bolitas:['Woolmark · Las bolitas','https://www.woolmark.com/care/pilling/'],
 trajePS:['Permanent Style · Cuidar los trajes','https://www.permanentstyle.com/2008/08/how-to-look-after-your-suits.html'],
 perchas:['Real Men Real Style · Elegir la percha','https://www.realmenrealstyle.com/choosing-clothes-hanger/'],
 plancha:['The Art of Manliness · Planchar una camisa','https://www.artofmanliness.com/style/clothing/how-to-iron-shirt-a-dress-shirt/'],
 zapatosDr:['Drake’s · Cuidar el calzado','https://www.drakes.com/blogs/news/footwear-care-guide'],
 zapatosAom:['The Art of Manliness · Cuidar los zapatos','https://www.artofmanliness.com/skills/how-to/shoe-care-101-an-illustrated-guide/'],
 ante:['NBC Select · Cuidar el ante, según expertos','https://www.nbcnews.com/select/shopping/how-to-take-care-of-suede-rcna229301'],
 vaquero:['Levi’s · Guía del vaquero','https://www.levi.com/US/en_US/blog/article/the-definitive-guide-to-denim'],
 perfumeRM:['Real Men Real Style · Ponerse colonia','https://www.realmenrealstyle.com/how-apply-cologne-right-way/'],
 perfumeGP:['Gear Patrol · Aplicar la fragancia','https://www.gearpatrol.com/style/how-to-apply-fragrance/'],
 cintAom:['The Art of Manliness · Guía completa del cinturón','https://www.artofmanliness.com/style/accessories/complete-guide-mens-belts/'],
 cintPS:['Permanent Style · Los cinturones básicos','https://www.permanentstyle.com/2024/09/belt-capsule-guide-the-basics.html'],
 cintMod:['The Modest Man · Tipos de cinturón','https://www.themodestman.com/types-of-belts/'],
 cintBU:['Bespoke Unit · Cinturones de vestir e informales','https://bespokeunit.com/style/belts/'],
 cintDal:['Dalgado · Ancho, talla y materiales','https://dalgado.de/en/the-journal/the-read/a-men-s-guide-to-finding-the-perfect-belt'],
 cintRM:['Real Men Real Style · Guía del cinturón','https://www.realmenrealstyle.com/mans-guide-belts/'],
 perfDruni:['Druni · Fichas de perfumes de hombre','https://www.druni.es/terre-hermes-hermes-eau-toilette-hombre'],
 perfFragrantica:['Fragrantica · Notas, votos y reseñas','https://www.fragrantica.com/'],
 perfNST:['Now Smell This · Críticas','https://nstperfume.com/'],
 perfBDJ:['Bois de Jasmin · Críticas','https://boisdejasmin.com/'],
 perfBasenotes:['Basenotes · Foro y reseñas','https://basenotes.com/'],
 perfPersolaise:['Persolaise · Críticas','https://persolaise.com/'],
 perfKafka:['Kafkaesque · Críticas','https://kafkaesqueblog.com/'],
 perfPrimor:['Primor · Perfumes','https://www.primor.eu/es_es/hermes-h24-eau-de-toilette-112464.html'],
 perfHermes:['Primor · Terre d’Hermès','https://www.primor.eu/es_es/hermes-terre-d-hermes-eau-de-toilette-112283.html'],
 perfGuerlain:['Guerlain · Vétiver','https://www.guerlain.com/es/es-es/p/vetiver-de-guerlain-paris-eau-de-toilette-P030486.html'],
 perfChanel:['Chanel · Bleu de Chanel','https://www.chanel.com/es/perfumes/p/107370/bleu-de-chanel-eau-de-parfum-vaporizador/'],
 perfPrada:['Sephora · L’Homme de Prada','https://www.sephora.es/p/lhomme-prada---eau-de-toilette-360495.html'],
 perfSauvage:['Now Smell This · Reseña de Eau Sauvage','https://nstperfume.com/2005/04/19/christian-dior-eau-sauvage-fragrance-review/'],
 perfEncre:['Tendance Parfums · Encre Noire','https://www.tendance-parfums.com/es/encre-noire-eau-de-toilette-lalique.html'],
 perfSpice:['Tendance Parfums · Spicebomb','https://www.tendance-parfums.com/es/spicebomb-eau-de-toilette-viktor-rolf.html'],
 perfRueda:['Wikiwand · La rueda de familias de Michael Edwards','https://wikiwand.com/en/articles/Fragrance_wheel'],
 perfGlosario:['Now Smell This · Glosario del perfume','https://nstperfume.com/perfume-glossary/'],
 perfNotas:['Everfumed · Guía de notas','https://everfumed.com/fragrance-notes/'],
 perfTipos:['Penhaligon’s · Notas y tipos de perfume','https://www.penhaligons.com/us/en/an-olfactive-introduction-to-fragrance-types'],
 perfConcentra:['Bois de Jasmin · Qué significa la concentración','https://boisdejasmin.com/2023/09/what-do-perfume-concentrations-mean.html'],
 perfAlergia:['OCU · Ingredientes alergénicos en los perfumes','https://www.ocu.org/salud/cosmeticos/consejos/ingredientes-alergenicos-perfumes'],
 perfSol:['Marie Claire · Perfume en el cuello en verano','https://www.marie-claire.es/belleza/aplicar-perfume-cuello-verano-dermatologa.html'],
 bolsoPT:['Put This On · Mochila con traje, según un sastre','https://putthison.com/a-bespoke-tailor-on-why-you-shouldnt-wear/'],
 bolsoMR:['MR PORTER · Reglas para elegir bolso','https://www.mrporter.com/en-es/journal/fashion/the-new-rules-of-bags-789114'],
 guantesPS:['Permanent Style · Guía de guantes','https://www.permanentstyle.com/2026/01/a-guide-to-gloves-materials-colours-linings.html'],
 guantesGG:['Gentleman’s Gazette · Guía de guantes','https://www.gentlemansgazette.com/the-glove-guide/'],
 joyasAom:['The Art of Manliness · Llevar joyas','https://www.artofmanliness.com/style/accessories/mans-guide-wearing-jewelry/'],
 joyasRM:['Real Men Real Style · Mezclar oro y plata','https://www.realmenrealstyle.com/mix-gold-silver-jewelry/']
}
const enlaces35=ids=>'<details class="origen35"><summary>De dónde sale</summary><div class="fuentes30">'+ids.map(k=>fuentes35[k]||fuentes30[k]).map(([n,u])=>'<a target="_blank" rel="noopener noreferrer" href="'+u+'">'+n+' ↗</a>').join('')+'</div></details>'
const mio35=k=>{const t=textoPerfil('manual.'+k,'');return t?'<p class="mia33"><b>Para ti.</b> '+t+'</p>':''}
const lista35=a=>'<ul>'+a.map(t=>'<li>'+t+'</li>').join('')+'</ul>'
// Bloque localizable. El título y las palabras clave alimentan el buscador.
const bloque35=(id,titulo,claves,cuerpo)=>'<div class="bloque35" id="m35-'+id+'" data-t35="'+titulo+'" data-k35="'+claves+'"><h3>'+titulo+'</h3>'+cuerpo+'</div>'
const chips35=(filas,activo,fn)=>'<div class="chips35">'+filas.map(([k,n])=>'<button aria-pressed="'+(k===activo)+'" onclick="'+fn+'(\''+k+'\')">'+n+'</button>').join('')+'</div>'
function repintar35(id,html){const c=$(id);c.innerHTML=html;enlazar31(c)}
// Hoja, título, entrada y función que la pinta.
const temas35={
 comprar:['¿Qué me compro primero?','La lista por orden, y cómo saber si una compra merece la pena.',()=>fondo35()],
 tallas:['¿Me queda bien?','Tus tallas en cada marca, cuál pedir por internet, cómo debe sentar cada prenda y lo que arregla un sastre.',()=>tallas35()],
 cuidado:['¿Cómo lo cuido?','Lavar, planchar, guardar y salvar una mancha.',()=>cuidado35()],
 plan:['¿Qué me pongo hoy?','Dime el plan y el tiempo, y elige entre cuatro conjuntos completos.',()=>ocasiones35()],
 gafas:['¿Qué gafas me van?','Pruébate monturas, aprende a leer su talla y elige bien las de sol.',()=>gafas35()],
 perfumes:['Perfumes','Casi cuarenta para elegir, a qué huele cada uno y cómo acertar con el tuyo.',()=>perfumesHoja51()],
 complementos:['Cinturones, bolsos y complementos','Los detalles que rematan un conjunto.',()=>detalles35()],
 guias:['Guías con dibujos','Dudas de cada día, resueltas en un minuto.',()=>guias46()],
 deseos:['Lista de deseos','Lo que te gustaría comprar, con su enlace o una foto.',()=>deseosHoja46()]
}
// Consejo del día: texto y bloque al que lleva.
const diarios35=[
 ['El cinturón debe cerrar en el agujero del centro. Si usas el último, te hace falta otra talla.','tallacinturon'],
 ['Si dudas entre dos tallas de chaqueta, mira el hombro. La cintura se arregla y el hombro casi nunca.','semaforo'],
 ['Deja descansar 24 horas el jersey de lana antes de repetirlo. Recupera la forma y se lava menos.','prendas'],
 ['La camisa azul claro es la más fácil de combinar. Si solo te compras una, que sea esa.','basicos'],
 ['Rociar la colonia y frotar las muñecas estropea las primeras notas. Deja que se seque sola.','perfume'],
 ['No compres un perfume por lo que hueles en la tienda. Ese primer olor se va en minutos.','probarperfume'],
 ['Prueba los zapatos por la tarde. A esa hora el pie está más ancho.','espejo'],
 ['Una prenda de 180 € que usas cada semana sale más barata que una de 40 € que no te pones.','coste'],
 ['Cuelga la americana en una percha ancha. La de alambre le deforma los hombros.','perchas'],
 ['Con mochila, mejor cazadora. Las correas rozan y aplastan el hombro de una americana.','bolsos'],
 ['Los tres números de la patilla de tus gafas son su talla. Apúntalos antes de comprar otras.','medidas'],
 ['Antes de lavar una camisa blanca con el cuello marcado, trata la mancha. El calor puede fijarla.','manchas'],
 ['Lleva dos pares de zapatos y altérnalos. La piel necesita un día para secarse.','prendas'],
 ['En un funeral, marino, gris o negro, sin brillos ni dibujos. La discreción es el gesto.','looks'],
 ['El vaquero aguanta unas diez puestas. Lávalo del revés y con agua fría.','prendas'],
 ['Si la chaqueta forma una X al abrocharla, falta talla. Un sastre no siempre puede sacar tela.','espejo'],
 ['Las gafas de sol más oscuras no protegen más. Lo que protege es el filtro UV.','sol'],
 ['Con tres partes de arriba, dos pantalones y dos pares de zapatos ya tienes maleta para un fin de semana.','maleta'],
 ['Un punto en el dibujo de la plancha es poco calor. Tres, mucho.','etiquetas'],
 ['La hebilla del cinturón y la caja del reloj, del mismo tono. Es el truco más barato que hay.','joyas']
]
const ir35=id=>goGuide('m35-'+id)
let salto35=0
function diario35(){
 const n=(Math.floor(Date.now()/864e5)+salto35)%diarios35.length,[t,id]=diarios35[n]
 $('diario35').innerHTML='<div><div class="eyebrow">'+(salto35?'Otro consejo':'El consejo de hoy')+'</div><p>'+t+'</p></div><div><button class="second" onclick="ir35(\''+id+'\')">Saber más</button><button class="link" onclick="salto35++;diario35()">Dame otro</button></div>'
}
function initManual35(){
 solo46=read('planMio',false)===true;leerTallas46();leerDeseos46()
 for(const [k,[titulo,entrada,pinta]] of Object.entries(temas35)){
  const hoja=$('hoja-'+k),propio=hoja.innerHTML
  hoja.innerHTML='<h2>'+titulo+'</h2><p>'+entrada+'</p>'+pinta()+propio
 }
 pintarFondo35();pintarEspejo35();pintarTalla35();pintarGafas35();pintarOcasion35();pintarCuidado35();preguntaEtiqueta35();coste35();pruebaCompra35();guante35();pintarTallas46();pintarComparar46();pintarDeseos46()
}
