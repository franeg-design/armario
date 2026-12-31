// Reglas de estilo contrastadas con guías de sastrería y moda. Una misma regla alimenta los avisos, el límite de la nota y la guía.
const fuentes30={
 niveles:['Permanent Style · Siete niveles de formalidad','https://www.permanentstyle.com/2017/05/seven-levels-of-formality.html'],
 pantalones:['Permanent Style · Pantalones y con qué van','https://www.permanentstyle.com/2022/09/trousers-and-what-they-go-with-a-sliding-scale-of-formality.html'],
 separados:['Permanent Style · Chaqueta y pantalón por separado','https://www.permanentstyle.com/2013/10/how-to-wear-separate-jackets-and-trousers.html'],
 tonos:['Permanent Style · Colores de pantalón con americana','https://www.permanentstyle.com/2014/03/trouser-colours-to-wear-with-odd-jackets.html'],
 marron:['Permanent Style · Cómo llevar zapatos marrones','https://www.permanentstyle.com/2009/07/how-to-wear-brown-shoes.html'],
 marengo:['Permanent Style · Marengo con negro','https://www.permanentstyle.com/2010/09/wear-charcoal-with-black.html'],
 calcetin:['Permanent Style · Calcetines y pantalón','https://www.permanentstyle.com/2009/04/the-rules-and-how-to-break-them-your-socks-should-match-your-trousers'],
 quiebre:['Permanent Style · El largo del pantalón','https://www.permanentstyle.com/2008/09/the-rules-and-how-to-break-them-no-1.html'],
 weinas:['Permanent Style · Combinar dibujos con Andreas Weinås','https://www.permanentstyle.com/2016/11/combining-colours-and-patterns-how-to-dress-like-andreas-weinas'],
 chore:['MR PORTER · La chaqueta de trabajo francesa','https://www.mrporter.com/en-us/journal/fashion/the-storied-history-of-the-french-workwear-jacket-555802'],
 bretona:['The Modest Man · La camiseta marinera','https://www.themodestman.com/breton-stripe-guide/'],
 faena:['Heddels · El pantalón de faena','https://www.heddels.com/2023/05/the-heddels-fatigue-pant-guide-2023'],
 escalada:['Field Mag · Historia de Gramicci','https://www.fieldmag.com/articles/complete-history-of-gramicci'],
 anorak:['Napapijri · Guía del anorak','https://www.napapijri.com/en-be/blogs/product-guides/napapijri-guide-to-anoraks'],
 pescador:['Paul James · El jersey de pescador','https://www.pauljamesknitwear.com/blogs/journal/the-history-of-fishermans-jumpers'],
 escala:['Gentleman’s Gazette · La escala de formalidad','https://gentlemansgazette.com/the-formality-scale-how'],
 marronGG:['Gentleman’s Gazette · Zapatos marrones','https://www.gentlemansgazette.com/how-to-wear-brown-shoes-boots-men/'],
 botones:['Gentleman’s Gazette · Cómo abrochar la chaqueta','https://www.gentlemansgazette.com/how-to-button-your-suits/'],
 bajos:['Gentleman’s Gazette · El bajo del pantalón','https://www.gentlemansgazette.com/proper-pants-break/'],
 calcetinGG:['Gentleman’s Gazette · Calcetín, zapato y pantalón','https://www.gentlemansgazette.com/how-to-combine-socks-shoes-pants/'],
 verano:['Gentleman’s Gazette · Tejidos de verano','https://www.gentlemansgazette.com/summer-fabrics-guide/'],
 denim:['MR PORTER · Doble vaquero','https://www.mrporter.com/en-es/journal/fashion/double-denim-jeans-25228706'],
 relajada:['MR PORTER · Sastrería relajada','https://www.mrporter.com/en-es/journal/fashion/three-ways-to-wear-relaxed-tailoring-540914'],
 cisne:['MR PORTER · El cuello alto','https://www.mrporter.com/en-es/journal/fashion/rollnecks-for-men-26086598'],
 ancho:['MR PORTER · Pantalón ancho','https://www.mrporter.com/en-es/journal/fashion/wide-leg-pants-men-guide-25329258'],
 bermuda:['MR PORTER · Calzado con bermudas','https://www.mrporter.com/en-gb/journal/fashion/the-best-shoes-to-wear-with-shorts-553564'],
 azulNegro:['MR PORTER · Negro y azul','https://www.mrporter.com/en-es/journal/fashion/how-to-wear-black-and-blue-673470'],
 rayas:['MR PORTER · Rayas con cuadros','https://www.mrporter.com/en-ae/journal/fashion/how-to-mix-stripes-with-checks-686194'],
 dibujos:['He Spoke Style · Mezclar dibujos','https://hespokestyle.com/pattern-mixing-rules'],
 separadosAG:['Ape to Gentleman · Americana y pantalón','https://www.apetogentleman.com/mens-separates-blazer-trouser-combinations/'],
 oxford:['BonneGueule · Oxford con chino o vaquero','https://bonnegueule.fr/en/blogs/medias/peut-on-porter-richelieux-avec-chino-jean'],
 camiseta:['Real Men Real Style · Traje con camiseta','https://www.realmenrealstyle.com/suit-with-tshirt/'],
 punto:['Real Men Real Style · Corbata de punto','https://www.realmenrealstyle.com/knit-tie-guide/'],
 telas:['Sid Mashburn · Combinar tejidos','https://shopmashburn.com/blogs/hey-sid-advice-column/matching-fabrics-101'],
 marinosIO:['Inside Out Style · Mezclar marinos','https://insideoutstyleblog.com/2015/10/how-to-mix-navies.html'],
 marinoPS:['Permanent Style · El azul marino','https://www.permanentstyle.com/2016/08/navy.html'],
 reglaNM:['MR PORTER · ¿Marino con negro?','https://www.mrporter.com/en-ie/journal/fashion/you-asked-whats-the-rule-on-navy-and-black-539166'],
 trioAQ:['Aquila · Marrón, marino y negro','https://www.aquila.com.au/style-guide/brown-navy-black-together'],
 marronFB:['FashionBeans · Cómo llevar marrón','https://www.fashionbeans.com/article/how-to-wear-brown/'],
 negrosTV:['The VOU · Vestir todo de negro','https://thevou.com/?p=89751'],
 lucesPS:['Permanent Style · Elegir color y dibujo','https://www.permanentstyle.com/2018/08/suit-style-5-selecting-colour-and-pattern.html'],
 cinturonPS:['Permanent Style · ¿Cinturón a juego con el zapato?','https://www.permanentstyle.com/2018/09/should-your-belt-match-your-shoes-or-bag.html'],
 cinturonGG:['Gentleman’s Gazette · Cinturón, zapatos y metales','https://www.gentlemansgazette.com/pair-belts-shoes-metal/'],
 tonal:['FashionBeans · Vestir en un solo tono','https://www.fashionbeans.com/article/tonal-dressing-guide/'],
 abrigo:['OPUMO · Abrigos sobre traje','https://www.opumo.com/magazine/the-best-coats-to-wear-over-a-suit/'],
 panuelo:['The Tie Bar · Pañuelo y corbata','https://www.thetiebar.com/blogs/faqs/should-pocket-squares-match-your-tie'],
 boda:['Bodas.net · Invitado de boda','https://www.bodas.net/articulos/como-vestir-para-una-boda-hombre-invitado--c8041'],
 traje:['El Corte Inglés · Reglas del traje','https://www.elcorteingles.es/contenidos/moda-y-accesorios/como-llevar-el-traje/'],
 largoPS:['Permanent Style · Calcetín largo o ninguno','https://www.permanentstyle.com/2011/04/long-socks-or-no-socks-at-all.html'],
 calcetinMR:['MR PORTER · Qué calcetín y cuándo','https://www.mrporter.com/en-at/journal/fashion/mens-socks-what-to-wear-and-when-758924'],
 calcetinMM:['The Modest Man · Tipos de calcetín','https://www.themodestman.com/types-of-socks/'],
 interiorGG:['Gentleman’s Gazette · Ropa interior','https://www.gentlemansgazette.com/underwear-guide/'],
 interiorAG:['Ape to Gentleman · Cortes de calzoncillo','https://www.apetogentleman.com/types-of-mens-underwear/'],
 interiorRM:['Real Men Real Style · Camiseta interior','https://www.realmenrealstyle.com/should-undershirt-show/'],
 escocia:['Nobile · Qué es el hilo de Escocia','https://nobileitaly.com/en-pt/pages/differenze-tra-calze-nobile-e-calze-in-filo-di-scozia'],
 tres:['The Objective · La regla de tres','https://theobjective.com/lifestyle/moda/2024-10-01/elegancia-cualquier-look-regla-tres/']
}
// Tema, título, por qué, cómo aplicarla, margen y fuentes. Las de color se muestran en Colores y el resto en Qué ponerme.
const reglas30={
 formalidad:['Formalidad','Todo en el mismo peldaño','Las prendas forman una escala que va del traje de lana lisa a los vaqueros. Un conjunto se ve natural cuando sus piezas están en el mismo peldaño o en el de al lado.','Sube o baja el conjunto entero. La lana fría pide camisa y zapato de piel. El vaquero pide americana con textura y zapato de ante.','Una sola pieza puede salirse un peldaño si otra hace de puente. Un polo de punto une bien la americana y el chino.',['niveles','escala']],
 ocasion:['Formalidad','La ocasión marca el mínimo','El mismo conjunto puede ser perfecto para un sábado y quedarse corto en una reunión. Conviene decidir primero la ocasión y después la ropa.','Reunión, camisa y americana. Cena elegante, tonos oscuros y zapato de piel o ante. Fin de semana, vaquero o chino con punto.','Si dudas entre dos niveles, una americana sin forro se quita al llegar y resuelve los dos.',['niveles','camiseta']],
 ceremonia:['Formalidad','En ceremonia, traje completo','Una boda o un acto solemne piden traje oscuro, camisa clara y zapato de cordones. De noche los tonos se oscurecen.','Marino o marengo, camisa blanca, corbata lisa o de dibujo pequeño y Oxford negro. De día puedes aclarar el traje y pasar al marrón oscuro.','Manda siempre la invitación. Etiqueta es chaqué si el acto es de día y esmoquin si es de noche. Lo tienes en <a href="#m35-etiqueta55">Trajes y etiqueta</a>.',['boda','escala']],
 oxford:['Formalidad','El Oxford, con sastrería','Es el zapato de vestir más formal por su cordonera cerrada y su línea lisa. Junto a un chino o un vaquero el salto se nota.','Guárdalo para el traje y la lana de vestir. Con chinos o vaqueros elige Derby, mocasín o botín.','Un Oxford marrón con picado o de ante es más relajado y admite un chino oscuro.',['oxford','pantalones','escala']],
 zapatillas:['Formalidad','Zapatillas, con ropa relajada','Una zapatilla lisa de piel encaja con vaqueros, chinos y trajes blandos. Bajo una lana de vestir con raya rebaja el pantalón más de lo que lo moderniza.','Blancas o neutras, de perfil bajo y limpias. Con pantalón de lana prefiero mocasín.','Un traje sin estructura con zapatilla blanca funciona en una oficina informal. Es una licencia actual y la nota la valora con prudencia.',['relajada','pantalones']],
 camiseta:['Formalidad','Traje con camiseta, solo en plan relajado','La camiseta elimina el cuello que enmarca la cara y cambia por completo el mensaje del traje.','Traje blando, camiseta lisa de cuello redondo, buen grosor y sin logotipo. Un polo de punto da un resultado más elegante con el mismo descanso.','Evítala en reuniones formales, entrevistas y ceremonias.',['relajada','camiseta']],
 corbata:['Formalidad','La corbata necesita cuello y chaqueta','El nudo se apoya en un cuello con pie firme y cobra sentido bajo una solapa. La seda lisa es formal. La de punto, con su grano y su punta recta, es informal.','Seda con traje. Punto con tweed, pana, franela o blazer. La corbata va más oscura que la camisa.','El cuello abotonado admite corbata de punto con americana. Con traje de ceremonia elegiría un cuello clásico.',['punto','escala','traje']],
 marinos:['Color','Dos azules marinos, o iguales o bien distintos','No hace falta que sean idénticos. Lo que queda mal es el casi igual entre dos telas lisas, porque parece un traje mal emparejado.','Cambia la textura, como punto de lana con vaquero, o aclara bastante uno de los dos. También puedes separarlos con una camisa blanca o celeste. Fíjate en el fondo, porque un marino que tira a morado y otro que tira a verde se llevan peor.','En calcetines o bufanda, una diferencia leve apenas se nota. Los más clásicos evitan el jersey marino con vaquero marino y prefieren un jersey gris.',['marinosIO','separados','tonal','marinoPS']],
 negroMarino:['Color','Negro con marino, sí, si se distinguen','La norma que los prohibía está superada. El problema llega cuando el marino es tan oscuro que parece negro, porque entonces la mezcla parece un descuido.','Americana o jersey marino con vaquero negro, y algo claro en medio, como una camiseta blanca o de rayas. Una textura visible también ayuda.','Con pantalón de vestir, los más clásicos cambian el negro por gris marengo.',['reglaNM','azulNegro','trioAQ','marinoPS']],
 marronNegro:['Color','Marrón con negro, mejor en la ropa que en la piel','Fue una mezcla prohibida y hoy se acepta cuando parece elegida. Para eso el marrón tiene que verse marrón.','Jersey camel o marrón medio con vaquero negro y camiseta blanca. Con vaquero negro también va bien un botín marrón oscuro.','Un marrón casi negro se confunde con el negro. Con pantalón negro de vestir, elige zapato negro.',['trioAQ','marronFB','marronGG']],
 contraste:['Color','Americana y pantalón, bien distintos','Dos tonos casi iguales parecen un traje al que le falta una mitad. La diferencia tiene que verse a primera vista.','Con americana marino, gris medio o claro, piedra o crudo. Si el color se acerca, cambia mucho la textura.','El vaquero oscuro se distingue por su tejido y convive bien con el marino.',['separados','tonos','separadosAG']],
 denim:['Color','Vaquero con vaquero, o igual o muy distinto','Dos lavados parecidos sin llegar a coincidir parecen un error. Separarlos aclara la intención.','Camisa vaquera clara con vaquero índigo o negro. Una camiseta blanca en medio ayuda.','El mismo lavado arriba y abajo es un look rotundo. Para un estilo discreto separaría los tonos.',['denim']],
 cuero:['Color','Cinturón y calzado, de la misma familia','El cinturón queda en el centro del cuerpo y se compara con el zapato sin querer. Negro con negro y marrón con marrón.','Dos marrones pueden ser algo distintos, siempre que se parezcan. Con el negro no hay margen. Cuanto más formal vayas, más iguales. Acerca también la correa del reloj.','Con zapatillas esta regla no se aplica y basta un cinturón discreto. Los de tela van por libre.',['cinturonPS','cinturonGG','marronGG','traje']],
 calzado:['Color','El zapato, más oscuro que el pantalón','Un calzado oscuro asienta el conjunto. El marrón acompaña al marino, al gris medio y a los tonos tierra. El negro va con marengo, negro y ropa formal.','Ante la duda, marrón oscuro con chinos y pantalón suelto, y negro con traje formal. Con marengo, negro o el marrón más oscuro que tengas.','La zapatilla blanca juega aparte. En verano también funcionan los tonos arena con lino claro.',['marron','marengo','marronGG']],
 acentos:['Color','Un acento es suficiente','Base neutra, un segundo tono que acompañe y un toque de color. Con más colores intensos la vista no sabe dónde parar.','Marino, gris, blanco y marrón hacen de base. Elige una sola pieza burdeos, verde o de otro tono intenso.','Los tonos apagados y oscuros conviven mejor que los vivos.',['tres','weinas']],
 tonal:['Color','Un solo tono, con distintas texturas','Vestir en una gama alarga la figura y resulta elegante cuando hay diferencia de claridad o de tejido entre las capas.','Combina punto, lana y ante, y separa al menos dos intensidades.','El calzado puede salirse de la gama.',['tonal']],
 luz:['Color','Los tonos oscuros, a la luz de la ventana','Con luz artificial un marino muy oscuro parece negro, y un negro gastado parece nuevo. En la calle se nota.','Antes de salir, junta las dos prendas cerca de una ventana. Si un negro se ve verdoso, marrón o grisáceo al lado del otro, cambia uno.','Un gris marengo elegido a propósito es otro color y combina bien con el negro.',['negrosTV','lucesPS']],
 panuelo:['Color','Pañuelo que acompañe, sin copiar','Un pañuelo idéntico a la corbata parece un juego de regalo.','Blanco de lino con un pliegue recto vale casi siempre. Si lleva color, repite uno secundario del conjunto.','Solo tiene sentido con americana o traje.',['panuelo']],
 dibujos:['Dibujo y tejido','Dos dibujos, dos tamaños','Dos tramas del mismo tamaño vibran juntas. Si una es grande y la otra pequeña, cada una se lee por separado.','Raya fina con espiga, o cuadro grande con dibujo diminuto. Deja lisa al menos una de las piezas principales.','Un jersey liso entre camisa y americana calma cualquier mezcla.',['dibujos','rayas','weinas']],
 temporada:['Dibujo y tejido','Tejidos de la misma estación','El lino y el tweed cuentan cosas contrarias. El peso y el tacto de las telas deben parecerse.','Franela, pana, tweed y lana gruesa entre sí. Lino, algodón ligero y lona entre sí. Lana fría, sarga y punto fino sirven de comodín.','En primavera y otoño puedes unir tejidos de estaciones vecinas.',['telas','verano']],
 punto:['Dibujo y tejido','Punto fino bajo la americana','Un punto grueso hace bolsas en hombros y mangas y levanta la solapa.','Merino o cachemira finos, pegados al cuerpo y sin apretar. El punto grueso, bajo abrigo o cazadora amplia.','Una americana amplia de tweed admite algo más de grosor.',['cisne']],
 volumen:['Proporción','Volumen arriba o abajo','Si las dos mitades son anchas, la silueta se pierde. Si solo lo es una, la otra la ordena.','Con pantalón amplio, cazadora corta o punto recogido y zapato fino. Con jersey grueso, pantalón recto en lugar de pitillo.','Un abrigo largo y recto ordena casi cualquier silueta.',['ancho','cisne']],
 abrigo:['Proporción','El abrigo tapa la americana','Si asoma el bajo de la chaqueta, las dos prendas parecen de tallas distintas y se acorta la figura.','Abrigo recto o gabardina hasta cerca de la rodilla, con espacio en hombros para la americana.','Con punto debajo puedes elegir un abrigo más corto.',['abrigo']],
 bermudas:['Proporción','Bermudas con calzado ligero','La pierna descubierta pide un zapato bajo y poco peso arriba.','Largo justo por encima de la rodilla, polo o camisa de lino y náuticos, mocasines o zapatillas bajas. Calcetín invisible.','Una americana de lino con bermuda es una opción de vacaciones. En la ciudad preferiría pantalón largo.',['bermuda']],
 bajo:['Proporción','Un bajo limpio','La tela amontonada sobre el zapato acorta la pierna. Demasiado corta, corta el tobillo.','Que roce el empeine con un solo quiebre delante y ninguno detrás. Cuanto más estrecha la pernera, más corto el bajo.','Con vuelta o en pantalón de verano, déjalo casi sin quiebre.',['quiebre','bajos']],
 calcetines:['Proporción','Calcetín a tono con el pantalón','Prolonga la línea de la pierna y pasa inadvertido.','Gris con gris, marino con marino. Con pantalón claro, un tono más oscuro. Hasta media pantorrilla o más para que no se vea piel al sentarte.','Con ropa informal puedes añadir un color que ya esté en el conjunto.',['calcetin','calcetinGG']],
 botones:['Proporción','Qué botones se abrochan','La chaqueta está cortada para cerrarse en la cintura. El último botón suelto deja caer bien el delantero.','Dos botones, cierra el de arriba. Tres, el central. Al sentarte, desabrocha. La cruzada se lleva cerrada.','En el chaleco sencillo se deja libre el último.',['botones']]
}
const liso30=[56,103],textura30=[102,115,139,140,141],blazer30=[...liso30,...textura30]
const vestir30=[31,42,43,45],vaquero30=[30,38,39,40],chino30=[32,33,34,35,36,37,41,47,148,149]
const camiseta30=[0,1,2,3,4,5,6,7,8,9,129,145,146],vestirCamisa30=[20,21,23,26,27,28,86]
const zapatilla30=[60,63,66,67,116],piel30=[61,62,64,65,69,117,124,125]
const corta30=[50,51,52,53,54,55,81,83,128,144]
const frio30=[13,18,29,43,44,52,58,59,68,76,102,107,109,111,115,121,123,143,147],calor30=[9,24,46,85,103,112,114,118,119]
const tierra30=[10,12,14,17,24,25,53,54,55,56,57,58,66,67,68,71],marronClaro30=[14,53,55,57,58,63,69,71]
const cuadros30=[107,135,138,139,141]
const lab30=hex=>{
 const [r,g,b]=hex.slice(1).match(/../g).map(h=>parseInt(h,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 const [x,y,z]=[(.4124*r+.3576*g+.1805*b)/.9505,.2126*r+.7152*g+.0722*b,(.0193*r+.1192*g+.9505*b)/1.089].map(t=>t>.008856?Math.cbrt(t):7.787*t+16/116)
 return [116*y-16,500*(x-y),200*(y-z)]
}
const labs30=tintas.map(t=>lab30(t.hex))
// Distancia entre dos muestras. Por debajo de 13 cuesta distinguirlas a un par de metros.
const distancia30=(a,b)=>Math.hypot(...labs30[a].map((v,k)=>v-labs30[b][k]))
const tono30=c=>colors[c].toLowerCase()
// Mínimos por ocasión. Cada fila indica posición, modelos que no encajan y consejo.
const ocasion30={
 2:[[0,[3,5,6,7,8,9,19,24,105],'Para trabajar elegiría una camisa, un polo o un jersey fino.'],[1,[39,112,113,149],'Para trabajar es más seguro un chino o un pantalón de lana.'],[2,[67,68,119],'Para trabajar preferiría mocasín, Derby o una zapatilla lisa de piel.']],
 3:[[0,[...camiseta30,19,24,29,105,106,107,132,137,138],'En una reunión, una camisa lisa da más autoridad.'],[1,[30,38,39,40,46,112,113,114,148,149],'En una reunión cambiaría a pantalón de lana o chino oscuro.'],[2,[60,63,66,67,68,116,118,119],'En una reunión, mejor Derby, Oxford o mocasín oscuro.'],[3,[50,51,53,54,55,57,59,80,81,82,83,108,109,128,142,143,144],'En una reunión, la americana o el traje encajan mejor.']],
 5:[[0,[...camiseta30,19,24,29,105,106,107,138],'Para una cena elegante, camisa, polo de punto o cuello alto fino.'],[1,[39,112,113,148,149],'Para una cena elegante, pantalón de lana o vaquero oscuro liso.'],[2,[60,63,66,67,68,116,118,119],'Para una cena elegante, zapato o botín de piel o ante.'],[3,[54,55,57,59,80,81,82,108,109,142,143,144],'Para una cena elegante, americana, abrigo o una cazadora de ante o piel.']],
 8:[[0,[3,5,6,7,8,9,19,105,107,138],'En una celebración luce más una camisa o un polo de punto.'],[1,[39,112,113,148,149],'En una celebración, pantalón largo de línea limpia.'],[2,[63,67,68,116,118,119],'En una celebración, mocasín, Derby o Chelsea.'],[3,[54,57,59,80,82,108,109,142,143,144],'En una celebración, americana o traje.']]
}
// Añade a los avisos los criterios que dependen del color, la estación, la ocasión y el volumen.
function avisos30(x,m,add){
 const [t,p,s,j]=m,belt=m[4],o=m[10],c=k=>db[x[k]]?.c,claro=k=>lightness[c(k)]
 const traje=suit(x[3]),blazer=blazer30.includes(j),corbata=m[11]!=null
 // Color entre americana y pantalón.
 if(blazer&&p!=null&&!vaquero30.includes(p)&&p!==112){
  const d=distancia30(c(3),c(1))
  if(d<13)liso30.includes(j)?add(3,1,'Los dos tonos casi coinciden y parecen un traje incompleto. Prueba '+(claro(3)<35?'un pantalón gris medio o piedra.':'un pantalón más oscuro.'),{regla:'contraste'}):add(3,1,'El color se parece mucho. La textura de la americana ayuda, pero un pantalón de otro tono la luciría mejor.',{regla:'contraste',soft:true})
  else if(liso30.includes(j)&&claro(3)<32&&claro(1)<32&&d<20)add(3,1,'Son dos oscuros muy próximos y con poca luz se confunden. Un pantalón gris medio los separa.',{regla:'contraste',soft:true})
 }
 // Denim sobre denim.
 const denim=t===106?0:j===54?3:m[9]===106?9:null
 if(denim!=null&&vaquero30.includes(p)){
  const d=Math.abs(claro(denim)-claro(1))
  if(c(denim)===c(1))add(denim,1,'El mismo lavado arriba y abajo es un look muy rotundo. Para un resultado discreto, separa los tonos o cambia a chinos.',{regla:'denim',soft:true,max:8.2})
  else if(d<18)add(denim,1,'Los lavados se parecen sin coincidir. Aclara uno de los dos o cambia el pantalón por un chino.',{regla:'denim'})
 }
 // Oxford fuera de la sastrería.
 if(s===117){
  if([...vaquero30,44,46,113,114].includes(p))add(1,2,'El Oxford es demasiado formal para este pantalón. Un Derby, un mocasín o un botín de ante encajan mejor.',{regla:'oxford'})
  else if(chino30.includes(p))add(1,2,'Con chino resulta algo rígido. Un Derby o un mocasín baja el tono sin perder elegancia.',{regla:'oxford',soft:true,max:8.2})
  if([...corta30.filter(v=>v!==52),57,59,80,82,108,109,142,143].includes(j))add(2,3,'El Oxford pide americana, traje o abrigo. Con esta chaqueta elegiría Derby o botín.',{regla:'oxford'})
 }
 // Piel de cinturón y calzado.
 if(belt!=null&&belt!==151&&piel30.concat(117).includes(s)&&!sameLeather22(c(4),c(2))){
  const negro=black22.includes(c(4))!==black22.includes(c(2))
  if(negro)add(4,2,'Negro y marrón se cruzan en dos puntos muy visibles. Lleva el cinturón en el tono del calzado.',{regla:'cuero'})
  else if(Math.abs(claro(4)-claro(2))>=18)add(4,2,'Son dos marrones muy separados. Acerca el tono del cinturón al del calzado.',{regla:'cuero',soft:true})
 }
 // Cinturones informales con traje.
 if(traje&&belt===151)add(4,3,'La lona es de bermuda y chino. Con traje, un cinturón de piel lisa y fina.',{regla:'formalidad'})
 else if(traje&&[126,150].includes(belt))add(4,3,'El '+(belt===126?'trenzado':'ante')+' relaja el traje. Uno de piel lisa y fina lo remata mejor.',{regla:'formalidad',soft:true})
 // Color del calzado de piel frente al pantalón.
 const pierna=traje?3:1
 if(piel30.includes(s)&&c(pierna)!=null){
  const cp=c(pierna),cs=c(2),negroZ=black22.includes(cs),eco=[0,3,10].some(k=>k!==pierna&&black22.includes(c(k)))
  if(negroZ&&!eco&&tierra30.includes(cp)&&p!==112)add(pierna,2,'El negro corta mucho sobre un tono tierra. '+(claro(pierna)>60?'Prueba marrón oscuro o repite el negro en la parte superior.':'Con marrones y tostados elegiría un marrón más profundo.'),{regla:'calzado',soft:true})
  else if(!negroZ&&black22.includes(cp)&&!vaquero30.includes(p)&&tierra30.includes(cs))add(pierna,2,'Con pantalón negro de vestir el marrón parece un descuido. Elige calzado negro.',{regla:'calzado',soft:true,max:8.2})
  else if(marronClaro30.includes(cs)&&(cp===8||cp===70||black22.includes(cp)))add(pierna,2,'Un marrón claro bajo un pantalón tan oscuro se lleva toda la atención. Mejor negro o chocolate oscuro.',{regla:'calzado',soft:true})
 }
 // Tejidos de estaciones opuestas y estación elegida.
 const w=[0,1,2,3,10,7,12,9].filter(k=>frio30.includes(m[k])),v=[0,1,2,3,9].filter(k=>calor30.includes(m[k]))
 if(w.length&&v.length)add(w[0],v[0],'Una prenda es de invierno y la otra de verano. Elige tejidos de peso parecido.',{regla:'temporada'})
 else if(season===2&&w.length)add(w[0],w[0],'Abriga demasiado para el verano. Busca lino, algodón ligero o lana fría.',{regla:'temporada'})
 else if(season===4&&v.length)add(v[0],v[0],'Se queda corta para el invierno. Busca franela, pana, punto o lana.',{regla:'temporada'})
 // Volumen.
 if([37,39].includes(p)){
  if([6,8].includes(t)&&j==null)add(0,1,'Amplio arriba y abajo borra la silueta. Elige una parte superior de largo contenido.',{regla:'volumen'})
  if([67,68].includes(s))add(1,2,'Pernera ancha y suela gruesa suman demasiado peso. Un mocasín o una zapatilla fina la equilibran.',{regla:'volumen',soft:true})
 }
 if([36,38].includes(p)&&([67,68].includes(s)||t===6))add(1,t===6?0:2,'La pernera ceñida exagera el volumen de la otra pieza. Prueba un corte recto o ligeramente entallado.',{regla:'volumen',soft:true})
 // Prendas utilitarias junto a sastrería.
 if(blazer&&p===113)add(1,3,'Los bolsillos de carga chocan con la solapa. Con americana elegiría chino, lana o vaquero oscuro.',{regla:'formalidad'})
 if((blazer||traje)&&[148,149].includes(p))add(1,3,p===149?'El cinturón de cinta y el corte de monte quedan lejos de la solapa. Con americana elegiría chino o vaquero oscuro.':'Los bolsillos por fuera le quitan seriedad a la americana. Funciona mejor con chaqueta de trabajo o cazadora.',{regla:'formalidad',soft:p===148})
 if(p===149&&belt!=null)add(4,1,'Este pantalón ya trae su cinturón de cinta. Quita el otro.',{regla:'cuero',soft:true})
 if(blazer&&[5,6,8].includes(t))add(0,3,'El largo o la amplitud de la camiseta asoma bajo la americana. Una redonda entallada queda limpia.',{regla:'formalidad',soft:true,max:8.2})
 if(p===113&&[65,117,62,124].includes(s))add(1,2,'El cargo pide zapatilla o botín. Este zapato es de otro registro.',{regla:'formalidad',soft:s!==117})
 if(p!=null&&vestir30.includes(p)&&[68,116,118,119,67].includes(s))add(1,2,'La lana de vestir necesita un calzado de línea fina. Prueba mocasín, Derby o Chelsea.',{regla:'formalidad'})
 if(traje&&s===68)add(2,3,'La suela gruesa rompe la caída del traje. Prueba Chelsea, Derby u Oxford.',{regla:'formalidad'})
 if(blazer&&[118,119].includes(s)&&j!==103)add(2,3,'El calzado de playa queda lejos de esta americana. Resérvalo para una de lino.',{regla:'formalidad'})
 // Chaleco de vestir sin chaqueta.
 if(j===130){
  if(group(x[0])!==3)add(0,3,'El chaleco de sastre necesita camisa. Sin su cuello parece una prenda suelta.',{regla:'formalidad'})
  else if([3,5,8,9].includes(occasion))add(3,3,'Para esta ocasión falta la chaqueta. Lleva el chaleco con su traje o cambia a una americana.',{regla:'ocasion'})
  if(p!=null&&!vestir30.includes(p))add(1,3,'El chaleco de sastre acompaña mejor a un pantalón de lana. Con chino o vaquero queda a medio camino.',{regla:'formalidad',soft:true,max:8.2})
 }
 // Calzado de verano con capas de abrigo.
 if([118,119].includes(s)&&[50,52,53,57,58,59,80,82,83,108,109,110,111,128,143,144].includes(j))add(2,3,'Calzado de verano con una capa de abrigo. Prueba zapatilla de piel, mocasín o botín.',{regla:'temporada'})
 else if(s===119&&j!=null&&j!==103)add(2,3,'La alpargata se lleva sin chaqueta o con una americana de lino.',{regla:'temporada',soft:true,max:8.2})
 if([108,109].includes(j)&&(calor30.includes(t)||calor30.includes(p)))add(3,calor30.includes(t)?0:1,'El acolchado abriga y esta prenda es de calor. Una cazadora ligera o una sobrecamisa las equilibra.',{regla:'temporada',soft:true,max:8.2})
 if(p===113&&[58,111].includes(j))add(1,3,'El abrigo de paño es de vestir y el cargo, de batalla. Una parka o una chaqueta encerada le van mejor.',{regla:'formalidad',soft:true,max:8.2})
 // Manga corta y prendas sin puño bajo una americana de lana.
 if(t===24&&(textura30.includes(j)||traje))add(0,3,'El cuello abierto y la manga corta se pierden bajo la lana. Una camisa Oxford o un punto fino la completan.',{regla:'formalidad'})
 if(season===2&&[...textura30,50,53,83,128].includes(j))add(3,3,'En verano esta chaqueta da calor. Prueba lino, algodón o una americana sin forro.',{regla:'temporada',soft:true,max:8.2})
 // Corbata y pañuelo.
 if(corbata){
  if(!blazer&&!traje&&j!==130&&o==null){
   if(j!=null&&![52,58,110,111].includes(j))add(11,3,'Con esta cazadora la corbata pierde su marco. Quítatela o cambia a una americana.',{regla:'corbata',soft:true})
   else if(j==null&&group(x[0])===3)add(11,0,'Sin chaqueta ni punto encima, la corbata parece de oficina a media tarde. Añade americana o cárdigan.',{regla:'corbata',soft:true})
  }
  if(m[11]===127&&traje)add(11,3,occasion===9?'La corbata de punto es informal para una ceremonia. Elige seda lisa o de dibujo pequeño.':'La corbata de punto luce más con franela, tweed o blazer que con un traje liso.',{regla:'corbata',soft:occasion!==9,max:occasion===9?7.4:8.4})
  if(m[13]!=null&&c(13)===c(11))add(11,13,'Corbata y pañuelo repiten el mismo color. Un pañuelo blanco se ve más natural.',{regla:'panuelo',soft:true})
 }
 if(m[13]!=null&&j!=null&&!blazer&&!traje)add(13,3,'El pañuelo necesita el bolsillo de una americana.',{regla:'panuelo',soft:true})
 // Dibujos.
 const dibujos=[0,3,9].filter(k=>print20[m[k]]||m[k]===107)
 if(dibujos.length>1&&!(dibujos[1]===9&&group(x[0])===2)&&!(dibujos.includes(3)&&dibujos.includes(9)&&group(x[0])===2)){
  const [a,b]=dibujos,tam=k=>(print20[m[k]]||print20[138])[1],cuadros=cuadros30.includes(m[a])&&cuadros30.includes(m[b]),dif=Math.abs(tam(a)-tam(b))
  if(dibujos.length>2||dif<1||cuadros&&dif<2)add(a,b,'Los dos dibujos tienen un tamaño'+(cuadros?' y una trama':'')+' parecidos y compiten. Deja lisa una de las dos prendas.',{regla:'dibujos'})
 }
 // Tres o más acentos intensos.
 const vivos=[...new Map([0,1,2,3,7,9,10,11,12].filter(k=>c(k)!=null&&accent(c(k))).map(k=>[family(c(k)),k])).values()]
 if(vivos.length>2)add(vivos[0],vivos[1],'Hay '+vivos.length+' colores con carácter a la vez. Quédate con uno y pasa el resto a marino, gris, blanco o marrón.',{regla:'acentos'})
 // Ocasión.
 for(const [k,no,msg] of ocasion30[occasion]||[])if(no.includes(m[k]))add(k,k,msg,{regla:'ocasion'})
 if(occasion===2&&[0,1,2,4,129,145,146].includes(t)&&!blazer&&!traje)add(0,0,'Para trabajar, la camiseta gana bajo una americana. Sin ella elegiría camisa o polo de punto.',{regla:'ocasion',soft:true})
 if(occasion===8&&([0,1,2,4].includes(t)&&!blazer&&!traje||t===129))add(0,0,'En una celebración, una camisa o un polo de punto queda más cuidado.',{regla:'ocasion',soft:true})
 if([5,8].includes(occasion)&&vaquero30.includes(p)&&(!blazer||claro(1)>32))add(1,1,'Si llevas vaquero, que sea oscuro, liso y con americana. Un pantalón de lana resulta más seguro.',{regla:'ocasion',soft:true})
 if(occasion===8&&s===60)add(2,2,'Una zapatilla impecable puede pasar. Un mocasín o un Chelsea viste más.',{regla:'ocasion',soft:true})
 if([1,6].includes(occasion)&&(traje||corbata))add(traje?3:11,traje?3:11,'Demasiado vestido para este plan. Una americana suelta o una cazadora de ante bastan.',{regla:'ocasion',soft:true})
 if(occasion===9){
  if(t!=null&&!vestirCamisa30.includes(t))add(0,0,'En una ceremonia, camisa lisa de cuello clásico.',{regla:'ceremonia'})
  if(!traje){
   if(j!=null&&(textura30.includes(j)||!blazer&&![58,110,111].includes(j)))add(3,3,'En una ceremonia elegiría un traje oscuro completo.',{regla:'ceremonia'})
   else if(p!=null)add(1,1,'En una ceremonia el traje completo es más adecuado que la chaqueta suelta.',{regla:'ceremonia',soft:true})
  }
  if(s!=null&&![65,117].includes(s))add(2,2,[62,69,124].includes(s)?'En una ceremonia prefiero un zapato de cordones. Este encaja en una boda relajada.':'En una ceremonia, Oxford o Derby de piel lisa.',{regla:'ceremonia',soft:[62,69,124].includes(s)})
 }
}
// Escala de formalidad y explicación de por qué se sostiene un conjunto.
const nivel30=['deportivo','informal','informal cuidado','de vestir']
function porque30(x){
 const m=x.map(model),[t,p,s,j]=m,traje=suit(x[3]),c=k=>db[x[k]]?.c,claro=k=>lightness[c(k)],out=[]
 const pierna=traje?3:1
 if(![0,pierna,2].every(k=>db[x[k]]))return out
 const piezas=[0,1,2,3].filter(k=>db[x[k]]),grado=k=>traje&&k===3?3:s===117&&k===2?3:form(ref(x[k]))
 const g=piezas.map(grado),dif=Math.max(...g)-Math.min(...g),nombre=k=>label(x[k]).replace(/^(Camiseta|Camisa|Jersey|Cazadora|Zapatilla|Botín) · /,(_,n)=>n+' ').toLowerCase()
 if(dif<=1){
  const medio=Math.round(avg(g))
  out.push(['Formalidad','Las piezas comparten un registro '+nivel30[medio]+' y ninguna desentona con las demás.'])
 }else if(dif===2){
  const alta=piezas[g.indexOf(Math.max(...g))],baja=piezas[g.indexOf(Math.min(...g))],puente=piezas.find((k,n)=>g[n]>Math.min(...g)&&g[n]<Math.max(...g))
  out.push(['Formalidad','Combina una pieza vestida ('+nombre(alta)+') con otra relajada ('+nombre(baja)+'). '+(puente!=null?'La prenda intermedia ('+nombre(puente)+') une los dos registros.':'El contraste es deliberado, así que conviene que las dos estén impecables.')])
 }
 const cs=c(2),d=(a,b)=>Math.abs(claro(a)-claro(b))
 if(traje)out.push(['Color','Chaqueta y pantalón comparten tono y dejan que destaque el cuello '+(d(0,3)>=32?'claro.':'de '+tono30(c(0))+'.')])
 else if(j!=null&&d(3,1)>=20)out.push(['Color','El '+tono30(c(3))+' de arriba y el '+tono30(c(1))+' del pantalón se distinguen a primera vista'+(d(0,3)>=32?', y el tono de la prenda superior separa la cara de la chaqueta.':'.')])
 else if(j!=null&&d(0,3)>=32)out.push(['Color','Chaqueta y pantalón son cercanos en intensidad. El contraste lo pone el '+tono30(c(0))+' junto a la cara.'])
 else if(j==null&&d(0,1)>=20)out.push(['Color','El '+tono30(c(0))+' y el '+tono30(c(1))+' dividen el conjunto en dos bloques claros y fáciles de leer.'])
 else out.push(['Color','Los tonos son próximos. La diferencia de tejido es la que da relieve al conjunto.'])
 if(!zapatilla30.includes(s)){
  if(claro(2)<=claro(pierna)+4)out.push(['Calzado',claro(pierna)<=35?'Pantalón y zapato son oscuros y alargan la línea de la pierna.':'El zapato es más oscuro que el pantalón y asienta el conjunto.'])
 }else if(cs===0&&[0,9].some(k=>c(k)===0))out.push(['Calzado','La zapatilla blanca repite el blanco de arriba y cierra el conjunto.'])
 else if(cs===0)out.push(['Calzado','La zapatilla clara y de perfil bajo aligera la base.'])
 if(corta30.includes(j))out.push(['Proporción','La cazadora termina a la altura del cinturón y deja ver entera la línea del pantalón.'])
 else if([58,110,111].includes(j)||[58,110,111].includes(m[10]))out.push(['Proporción','El abrigo dibuja una vertical larga y ordena las capas.'])
 else if([37,39].includes(p))out.push(['Proporción','Con pernera amplia, mantén contenida la parte de arriba.'])
 else if([31,42,43,45].includes(p)||traje)out.push(['Proporción','La raya y la caída de la lana estilizan la pierna.'])
 const mateZ=[61,62,64,66,124,125].includes(s),mateR=[0,1,3].find(k=>[43,44,102,115,17,18,10,12,13,87,50,83,128,143,147].includes(m[k]))
 if(mateZ&&mateR!=null)out.push(['Tejido','El ante del calzado comparte el acabado mate de '+nombre(mateR)+'.'])
 else if([65,69,117].includes(s)&&(traje||[31,45].includes(p)))out.push(['Tejido','La piel lisa acompaña el acabado limpio de la lana.'])
 return out
}
function enlaces30(ids){return ids.map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+fuentes30[k][1]+'">'+fuentes30[k][0]+' ↗</a>').join('')}
function cuerpo30(id){
 const [,,por,como,margen,f]=reglas30[id]
 return '<p>'+por+'</p><p><b>Cómo aplicarla.</b> '+como+'</p><p><b>Margen.</b> '+margen+'</p><div class="fuentes30">'+enlaces30(f)+'</div>'
}
function regla30(id){show(reglas30[id][1],'<div class="eyebrow">'+reglas30[id][0]+'</div>'+cuerpo30(id)+'<button class="second full" onclick="goGuide(\'r39-'+id+'\')">Verla en su apartado</button><button class="main full" onclick="modal.close()">Cerrar</button>')}
// Conjuntos de partida, repartidos por estilo en estilos.js. Cada pieza es [posición, modelo, color].
const formulas30=[
 ['Oficina',2,0,[[0,20,27],[1,45,3],[2,62,12],[3,56,1],[4,70,12]],'La base de la sastrería combinada. El gris medio se separa del marino y el ante chocolate relaja la americana.',['tonos','niveles']],
 ['Reunión importante',3,0,[[0,20,0],[2,117,6],[3,100,8],[4,71,6],[11,120,1]],'Marengo, blanco y negro transmiten seriedad sin esfuerzo. La corbata marino es más oscura que la camisa.',['marengo','traje']],
 ['Ceremonia',9,0,[[0,20,0],[2,117,6],[3,100,1],[4,71,6],[11,120,5],[13,122,0]],'Traje marino, camisa blanca y Oxford negro. El burdeos es el único color y el pañuelo blanco evita copiar la corbata.',['boda','panuelo']],
 ['Cena elegante',5,0,[[0,13,6],[1,45,3],[2,69,6],[3,56,8]],'El cuello vuelto fino sustituye a la camisa y la corbata. El negro se repite en el botín y enmarca los grises.',['cisne','marengo']],
 ['Cena informal',4,0,[[0,11,1],[1,41,10],[2,62,12],[3,50,12]],'Polo de punto, chino piedra y ante. Todo tiene un acabado mate y un nivel de formalidad parecido.',['pantalones','marron']],
 ['Diario de otoño',1,3,[[0,10,1],[9,22,7],[1,41,3],[2,125,12]],'El doblez azul hielo ilumina el cuello del jersey. El botín de ante acompaña al chino mejor que un zapato rígido.',['pantalones','marron']],
 ['Diario con capas',1,0,[[0,0,0],[1,40,13],[2,60,0],[3,57,2]],'El blanco aparece arriba y abajo. La sobrecamisa botella es el único acento sobre una base neutra.',['tres']],
 ['Americana con vaquero',4,3,[[0,22,7],[1,40,13],[2,64,12],[3,102,12]],'El tweed tiene una textura tan marcada como el denim, por eso se entienden mejor que con una lana lisa.',['pantalones','niveles']],
 ['Fin de semana de invierno',6,4,[[0,18,3],[1,40,13],[2,61,12],[3,80,11]],'Lana, encerado y denim comparten aspecto resistente. El gris calma el oliva de la chaqueta.',['telas','tres']],
 ['Abrigo de invierno',2,4,[[0,13,1],[1,43,3],[2,69,6],[3,58,8]],'Cuello vuelto fino, franela y paño. Tres lanas con distinto relieve y una vertical larga.',['tonal','cisne']],
 ['Verano de día',6,2,[[0,85,0],[1,112,1],[2,118,12]],'Lino, sarga ligera y náutico. El blanco y el marino bastan y el calzado bajo aligera la pierna.',['bermuda','verano']],
 ['Noche de verano',4,2,[[0,85,7],[1,114,10],[2,62,12],[3,103,1]],'Lino sobre lino con dos intensidades muy distintas. El mocasín oscuro ancla los tonos claros.',['verano','separados']],
 ['Paseo con lluvia',6,3,[[0,10,3],[1,40,13],[2,69,6],[3,81,1],[12,121,1]],'La Harrington técnica para el agua y el punto abriga debajo. Marino, gris e índigo no se estorban y el botín de piel lisa aguanta el suelo mojado.',['tres']],
 ['Pana y lana de cordero',1,4,[[0,18,3],[1,44,10],[2,64,12],[3,57,1]],'Pana, lana y ante son mates y con relieve. El marino y el gris enfrían los tonos tierra de abajo.',['telas','tres']],
 ['Pana y camiseta blanca',6,3,[[0,146,0],[1,40,13],[2,63,3],[3,143,1]],'La pana pone la textura y la camiseta gruesa, la luz junto a la cara. El vaquero, con una vuelta pequeña.',['telas']],
 ['Día de viento y agua',6,3,[[0,19,1],[1,149,11],[2,63,3],[3,144,4]],'El anorak corta el viento y el pantalón de escalada deja moverse. Los dos son de monte y se entienden sin esfuerzo.',['anorak','escalada']],
 ['Paseo por el puerto',6,4,[[0,147,1],[1,40,13],[2,125,12],[3,80,11]],'Encerado por fuera y lana gruesa por dentro. Es el conjunto para una mañana de invierno junto al mar.',['pescador','telas']],
 ['Harrington burdeos',6,3,[[0,146,0],[1,41,3],[2,66,1],[3,51,5]],'El burdeos es el único color. Camiseta blanca y chino gris lo dejan hablar solo.',['tres']],
 ['Chaleco y camisa de rayas',1,3,[[0,134,7],[1,40,13],[2,125,12],[3,108,2]],'La raya fina asoma por el chaleco liso y el vaquero oscuro calma los dos. Es la versión más arreglada para diario.',['dibujos']],
 ['Cuadros y vaquero con vuelta',6,3,[[0,138,2],[1,40,13],[2,125,12]],'Los cuadros van solos, sin nada más con dibujo. La vuelta del vaquero deja ver el botín.',['dibujos']],
 ['Pescador y sarga',6,3,[[0,147,2],[1,148,10],[2,125,12]],'El jersey grueso hace de chaqueta en días secos. El pantalón recto compensa su volumen.',['pescador','faena']],
 ['Cena en la Parte Vieja',4,3,[[0,11,1],[1,44,12],[2,62,12],[3,51,1]],'Polo de punto, pana y ante. Conserva el aire del norte y ya no parece ropa de monte.',['telas']]
]
let ocasion20=null
// Cinturón a juego con el calzado. Con zapatillas o calzado de verano basta uno trenzado y discreto.
function conCinturon40(x){
 const s=model(x[2]),c=db[x[2]].c
 if(x[4]==null&&model(x[1])!==149)x[4]=!piel30.concat(117).includes(s)?tintID(126,12):black22.includes(c)?tintID(71,6):tintID(70,families[70].some(i=>db[i].c===c)?c:12)
 return x
}
const conjunto30=n=>{const x=Array(14).fill(null);for(const [k,m,c] of formulas30[n][3])x[k]=tintID(m,c);return conCinturon40(x)}
const probar30=n=>ponerConjunto30(conjunto30(n),formulas30[n][1],formulas30[n][2])
function ponerConjunto30(x,plan,estacion){
 if(homeOnly&&ids(x).some(i=>!owned.has(i))){homeOnly=false;put('homeOnly',false);msg('Conjunto abierto en Catálogo. Incluye prendas que no tienes marcadas.');filter(0)}
 for(const i of ids(x)){
  const f=families[model(i)]
  if(!f.includes(i)){f.push(i);variants.push(i);put('moreColors',[...new Set([...read('moreColors',[]),i])])}
 }
 last20=look.slice();ocasion20=[occasion,season];stopRanking();locks.clear()
 occasion=plan;season=estacion;put('occasion',occasion);put('season',season)
 look=x;activate(look);if(modal.open)modal.close();mobileView(true);render()
 $('ideas').hidden=false;$('ideas').innerHTML='<button onclick="undo20()">↶ Recuperar conjunto anterior</button>'
}
// Prendas que ilustran cada regla que no va de color: [modelo, tono].
const fotosRegla55={
 formalidad:[[22,7],[41,10],[62,12]],ocasion:[[100,1],[20,0],[117,6]],ceremonia:[[100,1],[120,5],[117,6]],oxford:[[117,6],[45,3]],zapatillas:[[60,0],[40,13]],camiseta:[[100,1],[0,0]],corbata:[[20,0],[120,5],[56,1]],
 dibujos:[[134,7],[138,2]],temporada:[[114,10],[44,12],[85,0]],punto:[[56,1],[87,3]],volumen:[[39,13],[2,1]],abrigo:[[58,1],[56,8]],bermudas:[[112,1],[118,12]],bajo:[[43,3],[65,12]],calcetines:[[77,1],[45,1],[65,12]],botones:[[56,1],[101,8]]
}
// Tarjeta de una regla. Las de color llevan ejemplos con muestras.
function tarjeta39(id){
 const [,titulo,por,como,margen,f]=reglas30[id]
 return '<article class="regla39" id="r39-'+id+'"><h3>'+titulo+'</h3>'+(ejemplos39[id]?muestras39(ejemplos39[id]):fotosRegla55[id]?'<div class="fotos30 regla55">'+fotosRegla55[id].map(([m,c])=>photo(tintID(m,c))).join('')+'</div>':'')+'<p>'+por+'</p><p><b>Cómo aplicarla.</b> '+como+'</p><p><b>Margen.</b> '+margen+'</p><details class="origen35"><summary>De dónde sale</summary><div class="fuentes30">'+enlaces30(f)+'</div></details></article>'
}
const deTema39=tema=>Object.keys(reglas30).filter(id=>reglas30[id][0]===tema)
const temasReglas39={Formalidad:'Que las prendas hablen el mismo idioma',Proporción:'Largos, anchos y botones','Dibujo y tejido':'Rayas, cuadros y telas de cada estación'}
function guia30(){
 $('reglas31').innerHTML='<h2>Reglas de estilo</h2><p>Cada una explica su porqué y su margen, porque una regla que se entiende también se puede romper bien. Son las que usa el Probador para avisarte y puntuar. Las de color están en <a href="#mezclar39">Mezclar colores</a>.</p>'+Object.entries(temasReglas39).map(([t,sub])=>'<div class="tema39" data-s39="'+t+'"><h3>'+t+'</h3><p>'+sub+'</p><div class="reglas39">'+deTema39(t).map(tarjeta39).join('')+'</div></div>').join('')+'<p><small>Las guías citadas están en inglés o español y se abren en otra pestaña. El resumen y el criterio final son de la aplicación. La moda admite otras lecturas.</small></p>'
}
// Reglas que conviene conocer de cada prenda.
function reglasDe30(i){
 const m=model(i),g=group(i),r=[]
 if(m===117)r.push('oxford')
 if([120,127].includes(m))r.push('corbata')
 if(m===122)r.push('panuelo')
 if(cinturones50.includes(m))r.push('cuero')
 if([77,78,79].includes(m))r.push('calcetines')
 if(suit(i))r.push('ceremonia','botones')
 if(blazer30.includes(m)||[...vestir30,...chino30].includes(m)&&![37].includes(m))r.push('contraste')
 if([54,106,...vaquero30].includes(m))r.push('denim')
 if(m===112)r.push('bermudas')
 if([37,38,39,36,6,8].includes(m))r.push('volumen')
 if(print20[m]||m===107)r.push('dibujos')
 if(zapatilla30.includes(m))r.push('zapatillas')
 if([61,62,64,65,69,124,125].includes(m))r.push('calzado')
 if([58,59,110,111].includes(m))r.push('abrigo')
 if([10,12,13,17,18,87,104,147].includes(m))r.push('punto')
 if([102,103,115,43,44,46,85,114].includes(m))r.push('temporada')
 if(g===4&&m!==112&&r.length<2)r.push('bajo')
 return r.length?'<div class="saber30"><b>Para saber más</b>'+r.slice(0,2).map(k=>'<button class="porque30" onclick="regla30(\''+k+'\')">'+reglas30[k][1]+'</button>').join('')+'</div>':''
}
function razones30(x){
 if(avisos24(x).some(a=>!a.soft))return ''
 const r=porque30(x)
 return r.length?'<div class="explain"><b>Por qué funciona</b>'+r.map(([t,v])=>'<p><b>'+t+'.</b> '+v+'</p>').join('')+'</div>':''
}
// Texto de la valoración: primero lo que sostiene el conjunto y después lo que se puede afinar.
function textos30(r){
 const avisos=avisos24(look).map(a=>a.msg),p=v=>'<p>'+v+'</p>'
 const notas=[...new Set(r.notes)].filter(v=>!avisos.includes(v)),bien=[...new Set(r.good)]
 const why=r.complete&&!avisos24(look).some(a=>!a.soft)?porque30(look):[]
 if(!r.complete)return p(r.text)+[...bien,...notas].filter(v=>v!==r.text).map(p).join('')
 return why.map(([t,v])=>p('<b>'+t+'.</b> '+v)).join('')+(bien.length?p((why.length?'<b>Detalles.</b> ':'')+bien.join(' ')):'')+(notas.length?p('<b>Para afinarlo.</b> '+notas.join(' ')):'')||p(r.text)
}
