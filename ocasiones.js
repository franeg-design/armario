// Ocasiones. Cuatro conjuntos por plan y tiempo: nombre, piezas [posición, modelo, color], porqué y, si no es la del plan, la ocasión con la que se puntúa.
const tiempos35={calor:['Calor',2],templado:['Templado',3],frio:['Frío',4]}
// Nombre, ocasión que puntúa, conjuntos, lo que suma, lo que resta, el detalle y las fuentes.
const planes35={
 cena:['Cena con amigos',4,{
  calor:[
   ['Lino y chino marino',[[0,85,7],[1,41,1],[2,62,12]],'El azul claro se despega bien del marino y el lino quita rigidez al chino.'],
   ['Polo de punto verde',[[0,16,2],[1,41,10],[2,62,12]],'Igual de fresco que una camiseta y bastante más arreglado, gracias al cuello.'],
   ['Lino con náutico',[[0,24,1],[1,114,10],[2,118,12]],'El más relajado. Va bien en una terraza o cerca del mar.'],
   ['Polo y zapatilla blanca',[[0,84,1],[1,41,3],[2,60,0]],'Para cenar sin pensar mucho. La zapatilla tiene que estar limpia.']],
  templado:[
   ['Polo marino y ante',[[0,11,1],[1,41,10],[2,62,12],[3,50,12]],'La cazadora y el mocasín repiten el ante, y el chino claro da luz.'],
   ['Americana de pana y vaquero',[[0,22,7],[1,40,13],[2,64,12],[3,115,12]],'La pana tiene tanto relieve como el vaquero, por eso no parece media americana de traje.'],
   ['Camiseta blanca y ante',[[0,0,0],[1,40,13],[2,61,12],[3,83,12]],'Muy sencillo. El blanco ilumina la cara y el ante lo aleja del chándal.'],
   ['Sobrecamisa verde',[[0,129,0],[1,41,1],[2,60,0],[3,57,2]],'La sobrecamisa hace de chaqueta y te la puedes quitar en el restaurante.']],
  frio:[
   ['Jersey sobre camisa',[[0,87,2],[9,0,0],[1,40,13],[2,61,12],[3,58,8]],'El abrigo recto viste un vaquero corriente. Dentro, el verde queda solo.'],
   ['Cuello vuelto y ante',[[0,13,1],[1,43,3],[2,61,12],[3,83,12]],'El cuello vuelto abriga como una bufanda y la franela gris separa los dos tonos.'],
   ['Cárdigan y vaquero',[[0,15,8],[9,22,7],[1,40,13],[2,64,12],[3,58,1]],'Si dentro hace calor, abres el cárdigan y la camisa sigue presentable.'],
   ['Burdeos con pana',[[0,17,5],[1,44,1],[2,61,12],[3,80,11]],'El burdeos es el único color vivo. La pana y el encerado aguantan frío y paseo.']]},
  ['Una sola pieza con textura, como ante o punto','Zapato en lugar de zapatilla si dudas'],['Americana con corbata','Logotipos grandes'],'Si llevas camisa, remángala dos vueltas anchas, hasta debajo del codo.',['pantalones','niveles']],
 elegante:['Cena elegante',5,{
  calor:[
   ['Americana marino',[[0,20,0],[1,45,3],[2,62,12],[3,56,1]],'La combinación que menos falla. Camisa blanca, gris medio y marino.'],
   ['Polo fino y gris claro',[[0,11,1],[1,45,20],[2,62,12]],'Arreglado sin chaqueta. El contraste entre marino y gris claro hace el trabajo.'],
   ['Americana de lino',[[0,85,0],[1,114,1],[2,62,12],[3,103,10]],'Claro arriba y oscuro abajo. El lino se arruga, y aquí queda bien.'],
   ['Camisa y lana marino',[[0,20,7],[1,45,1],[2,65,12]],'Para una noche de mucho calor. El zapato de piel lo mantiene elegante.']],
  templado:[
   ['Americana y Chelsea negro',[[0,20,7],[1,45,3],[2,69,6],[3,56,1]],'El botín negro lo hace más de noche que un zapato marrón.'],
   ['Polo negro bajo americana',[[0,11,6],[1,45,3],[2,65,6],[3,56,8]],'El cuello del polo ocupa el sitio de la camisa. El negro se repite en el zapato.'],
   ['Traje sin corbata',[[0,20,0],[2,65,12],[3,100,1]],'Un botón abierto y ya no parece de oficina.'],
   ['Cazadora de ante',[[0,87,1],[1,45,3],[2,61,12],[3,83,66]],'Para un sitio bueno pero no solemne. El pantalón de lana pone la seriedad.']],
  frio:[
   ['Cuello vuelto negro',[[0,13,6],[1,43,3],[2,69,6],[3,56,8]],'Sustituye a la camisa y la corbata. El gris evita el negro completo.'],
   ['Cuello vuelto marino',[[0,13,1],[1,43,3],[2,69,6],[3,111,8]],'El abrigo cruzado se queda puesto hasta la mesa y viste todo el conjunto.'],
   ['Príncipe de Gales',[[0,20,7],[1,43,1],[2,65,12],[3,141,3],[10,58,1]],'Un solo dibujo, y el resto liso para que se vea.'],
   ['Traje con cuello alto',[[0,12,6],[2,69,6],[3,100,8],[10,58,1]],'El traje marengo pierde rigidez sin camisa ni corbata.']]},
  ['Tonos oscuros arriba y un punto de luz en el cuello','Zapato de piel o ante, limpio'],['Zapatillas, aunque sean caras','Vaquero claro'],'De noche, cuanto más oscuro y más liso, más elegante.',['cisne','niveles']],
 nochevieja:['Nochevieja',5,{
  calor:[
   ['Polo negro y marengo',[[0,11,6],[1,45,8],[2,69,6]],'Para una casa con la calefacción alta. Oscuro, suave y sin chaqueta.'],
   ['Blanco y grises',[[0,20,0],[1,45,3],[2,65,6],[3,56,8]],'La camisa blanca da luz a la cara. La americana te la quitas después de las uvas.'],
   ['Polo burdeos',[[0,11,5],[1,45,8],[2,62,6]],'Un color de fiesta que sigue siendo oscuro.'],
   ['Azul noche con polo negro',[[0,11,6],[2,65,6],[3,100,28]],'El traje se vuelve de noche al cambiar la camisa por un polo de punto.']],
  templado:[
   ['Azul noche y blanco',[[0,20,0],[2,117,6],[3,100,28]],'El más elegante sin esmoquin. Con un botón abierto no parece de oficina.'],
   ['Cuello vuelto y chocolate',[[0,13,6],[1,45,3],[2,69,6],[3,56,12]],'La americana marrón oscura es la alternativa menos vista al negro.'],
   ['Burdeos bajo americana',[[0,87,5],[9,20,0],[1,45,3],[2,65,6],[3,56,1]],'Burdeos, blanco y marino. Festivo sin una sola lentejuela.'],
   ['Cena en casa',[[0,87,1],[1,45,3],[2,62,12],[3,83,12]],'Para estar entre los tuyos. La lana y el ante bastan para que se note que es fiesta.']],
  frio:[
   ['Cuello vuelto y azul noche',[[0,13,6],[2,69,6],[3,100,28],[10,58,8]],'Abriga más que una camisa y viste lo mismo. El abrigo, para ir y volver.'],
   ['Pana chocolate',[[0,13,6],[1,43,8],[2,69,6],[3,115,12],[10,58,8]],'La pana tiene algo de brillo suave, como el terciopelo, y la usarás todo el invierno.'],
   ['Marengo con abrigo marino',[[0,20,0],[2,117,6],[3,100,8],[10,58,1]],'Para un cotillón o un restaurante. Añade corbata si la invitación lo pide.'],
   ['Verde y camisa blanca',[[0,87,2],[9,20,0],[1,43,8],[2,69,6],[3,58,1]],'Para cenar en casa de otros. Cuando te quitas el abrigo, el verde queda solo.']]},
  ['Tonos oscuros y una sola pieza especial','Zapato de piel limpio y ya usado'],['Mezclar varios brillos','Estrenar zapatos si vas a bailar'],'Piensa en la vuelta a casa. A las cinco de la mañana agradecerás el abrigo y la bufanda.',['nochevieja','cisne']],
 trabajo:['Trabajo',2,{
  calor:[
   ['Celeste y gris',[[0,20,27],[1,45,3],[2,62,12]],'La lana fría transpira y no se arruga al sentarte.'],
   ['Blanco y marino',[[0,86,0],[1,41,1],[2,62,12]],'El popelín es fino y fresco. Con chino marino queda limpio todo el día.'],
   ['Polo marino y gris',[[0,16,1],[1,45,3],[2,62,12]],'Para oficinas sin camisa obligatoria. El pantalón de lana lo sube de nivel.'],
   ['Lino para agosto',[[0,85,27],[1,46,10],[2,124,12]],'Lo más fresco que sigue pareciendo de trabajo.']],
  templado:[
   ['Americana y gris',[[0,20,27],[1,45,3],[2,62,12],[3,56,1]],'Vale para el despacho, una visita o una reunión sin cambiarte.'],
   ['Rayas y chino',[[0,134,7],[1,41,10],[2,65,12],[3,56,1]],'La raya fina anima una americana lisa. El chino la hace más de diario.'],
   ['Jersey sobre camisa',[[0,87,1],[9,20,0],[1,45,3],[2,65,12]],'Sin chaqueta y aun así formal. El cuello blanco asoma y da luz.'],
   ['Oxford y ante',[[0,22,0],[1,41,1],[2,64,12],[3,50,12]],'Para un viernes o un trabajo de moverse.']],
  frio:[
   ['Merino y franela',[[0,87,1],[9,22,7],[1,43,3],[2,61,12],[3,58,8]],'Capas finas que te vas quitando con la calefacción.'],
   ['Americana de tweed',[[0,22,7],[1,43,3],[2,65,12],[3,102,12],[10,58,1]],'El tweed abriga casi como un abrigo ligero y pide una camisa con cuerpo.'],
   ['Abrigo camel',[[0,12,1],[1,43,8],[2,69,6],[3,58,14]],'Una base oscura y lisa, y el abrigo pone el color.'],
   ['Jersey burdeos de pico',[[0,104,5],[9,20,7],[1,43,3],[2,65,12],[3,58,1]],'El pico deja ver la camisa y admite corbata si te surge algo.']]},
  ['Camisa o punto fino, que aguantan bien el día entero','Una americana en el respaldo, por si surge una reunión'],['Camiseta sola','Cargo y zapatilla deportiva'],'Ten una camisa planchada de repuesto en el trabajo.',['niveles','tonos']],
 reunion:['Reunión importante',3,{
  calor:[
   ['Traje sin corbata',[[0,86,7],[2,65,12],[3,100,1]],'Suficiente en la mayoría de reuniones con calor.'],
   ['Americana y gris',[[0,20,0],[1,45,3],[2,65,12],[3,56,1]],'Un punto menos formal que el traje. Va bien si ya os conocéis.'],
   ['Traje gris con corbata',[[0,20,7],[2,65,12],[3,100,3],[11,120,1]],'El gris medio resulta más ligero que el marengo cuando hay sol.'],
   ['Traje marino con burdeos',[[0,86,0],[2,117,6],[3,100,1],[11,120,5]],'El más formal de los cuatro, para cuando decides algo importante.']],
  templado:[
   ['Marengo y corbata marino',[[0,20,0],[2,117,6],[3,100,8],[11,120,1]],'Serio y sobrio. La corbata es bastante más oscura que la camisa.'],
   ['Marino y corbata burdeos',[[0,20,7],[2,117,6],[3,100,1],[11,120,5]],'Algo más cercano que el marengo, con el mismo nivel de formalidad.'],
   ['Marino con camisa de rayas',[[0,134,7],[2,117,6],[3,100,1],[11,120,1]],'La raya es el único dibujo. Por eso la corbata va lisa.'],
   ['Americana con corbata',[[0,20,0],[1,45,3],[2,65,12],[3,56,1],[11,120,1]],'Cuando el traje parece demasiado y sin corbata te quedas corto.']],
  frio:[
   ['Marengo con abrigo',[[0,20,0],[2,117,6],[3,100,8],[11,120,1],[10,58,8]],'Todo en grises. El blanco y el marino evitan que quede apagado.'],
   ['Marino con abrigo gris',[[0,20,7],[2,117,6],[3,100,1],[11,120,5],[10,58,8]],'El abrigo se distingue del traje y la corbata pone el color.'],
   ['Franela y corbata de punto',[[0,20,0],[1,43,3],[2,65,6],[3,56,1],[11,127,5],[10,58,8]],'La corbata de punto suaviza el conjunto sin quitarle seriedad.'],
   ['Gris con abrigo marino',[[0,20,7],[2,65,12],[3,100,3],[11,120,1],[10,58,1]],'El marino del abrigo se repite en la corbata.']]},
  ['Camisa clara y lisa','Corbata más oscura que la camisa'],['Estrenar zapatos ese día','Un dibujo que distraiga'],'Si no sabes cómo irán los demás, lleva corbata en el bolsillo. Quitársela es fácil.',['marengo','traje']],
 entrevista:['Entrevista de trabajo',3,{
  calor:[
   ['Traje marengo sin corbata',[[0,86,0],[2,117,6],[3,100,8]],'Formal y fresco. El popelín blanco es la camisa más fina que sigue viéndose seria.'],
   ['Marino y corbata lisa',[[0,20,7],[2,117,6],[3,100,1],[11,120,1]],'Para banca, despachos o puestos de dirección. Todo en azules, sin nada que distraiga.'],
   ['Americana y gris claro',[[0,20,0],[1,45,20],[2,65,12],[3,56,1]],'Si allí van con camisa y sin chaqueta. Tú llevas un escalón más.'],
   ['Camisa y chino marino',[[0,22,7],[1,41,1],[2,65,12]],'Solo si allí van en vaquero y camiseta. El zapato de piel hace el trabajo.',2]],
  templado:[
   ['Marino y camisa blanca',[[0,20,0],[2,117,6],[3,100,1],[11,120,1]],'El más seguro cuando no sabes cómo visten.'],
   ['Marengo y corbata burdeos',[[0,20,7],[2,117,6],[3,100,8],[11,120,5]],'Igual de serio, con un color que se recuerda.'],
   ['Americana y gris medio',[[0,20,7],[1,45,3],[2,65,6],[3,56,1]],'Para la mayoría de oficinas. Lleva una corbata en el bolsillo por si acaso.'],
   ['Jersey sobre camisa',[[0,87,1],[9,20,0],[1,41,3],[2,65,12]],'Para un sitio informal. El cuello blanco demuestra que te has preparado.',2]],
  frio:[
   ['Marino con abrigo',[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[10,58,8]],'Quítate el abrigo antes de que salgan a buscarte y llévalo en el brazo.'],
   ['Marengo con abrigo marino',[[0,20,7],[2,117,6],[3,100,8],[11,120,1],[10,58,1]],'El abrigo repite el marino de la corbata y todo queda unido.'],
   ['Americana y franela',[[0,20,7],[1,43,3],[2,65,12],[3,56,1],[10,58,8]],'Un escalón por encima de una oficina sin corbata.'],
   ['Merino, camisa y abrigo',[[0,87,8],[9,20,7],[1,41,1],[2,65,12],[3,58,1]],'Para una empresa informal. Al quitarte el abrigo sigues arreglado.',2]]},
  ['Un escalón más arreglado que quien ya trabaja allí','Zapato de piel limpio y cinturón a juego'],['Vaquero claro y zapatilla de lona','Colonia fuerte, brillos y arrugas'],'Mira fotos del equipo en la web de la empresa. Es la forma más rápida de saber cómo visten.',['entrevista','niveles']],
 bodadia:['Boda de día',9,{
  calor:[
   ['Pizarra y petróleo',[[0,20,0],[2,117,12],[3,100,23],[11,120,4],[13,122,0]],'El gris azulado luce con sol y el petróleo sale bien en las fotos.'],
   ['Pizarra y burdeos',[[0,20,7],[2,117,12],[3,100,23],[11,120,5],[13,122,0]],'El mismo traje con un color más cálido junto a la cara.'],
   ['Gris y verde botella',[[0,20,0],[2,117,12],[3,100,3],[11,120,2],[13,122,0]],'El verde es menos visto que el azul y sigue siendo discreto.'],
   ['Marino y celeste',[[0,20,7],[2,65,12],[3,100,1],[11,120,1],[13,122,0]],'Solo azules, bien separados. Es el más fácil si ya tienes un traje marino.']],
  templado:[
   ['Marino y burdeos',[[0,20,0],[2,117,12],[3,100,1],[11,120,5],[13,122,0]],'El clásico de invitado. El zapato marrón lo hace de día.'],
   ['Pizarra y marino',[[0,20,7],[2,117,12],[3,100,23],[11,120,1],[13,122,0]],'Tono sobre tono, con tres azules que se distinguen.'],
   ['Cruzado marino',[[0,20,0],[2,117,6],[3,101,1],[11,120,2],[13,122,0]],'El traje cruzado viste más. Se lleva siempre abrochado de pie.'],
   ['Gris medio y marino',[[0,21,7],[2,117,12],[3,100,3],[11,120,1],[13,122,0]],'Claro sin llamar la atención. Va bien al aire libre.']],
  frio:[
   ['Marino con abrigo gris',[[0,20,0],[2,117,12],[3,100,1],[11,120,5],[13,122,0],[10,58,8]],'El abrigo tapa la americana entera, que es lo que debe hacer.'],
   ['Marengo y burdeos',[[0,20,7],[2,117,6],[3,100,8],[11,120,5],[13,122,0],[10,58,1]],'Si la boda empieza de día y acaba de noche, este traje sirve para las dos.'],
   ['Gris y verde botella',[[0,20,0],[2,117,12],[3,100,3],[11,120,2],[13,122,0],[10,58,1]],'El verde oscuro es muy de invierno y no compite con nadie.'],
   ['Cruzado y petróleo',[[0,20,0],[2,117,6],[3,101,1],[11,120,4],[13,122,0],[10,58,8]],'El más vestido para una ceremonia de mañana con frío.']]},
  ['Traje algo más claro si hace sol','Pañuelo blanco de pliegue recto'],['Ir más vestido que el novio','Blanco o crema en el traje','Negro de arriba abajo'],'La invitación manda. Si pone etiqueta, de noche es esmoquin. De día es chaqué, pero pregunta si lo piden a todos o solo a la familia.',['boda','panuelo']],
 bodanoche:['Boda de noche',9,{
  calor:[
   ['Marino y corbata marino',[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[13,122,0]],'Camisa blanca y todo lo demás oscuro. No falla.'],
   ['Marengo y corbata marino',[[0,20,0],[2,117,6],[3,100,8],[11,120,1],[13,122,0]],'Tan formal como el marino y algo menos visto.'],
   ['Azul noche y negro',[[0,20,0],[2,117,6],[3,100,28],[11,120,6],[13,122,0]],'El azul noche parece más profundo que el negro con luz artificial.'],
   ['Marino, celeste y burdeos',[[0,20,7],[2,117,6],[3,100,1],[11,120,5],[13,122,0]],'El menos severo. La camisa azul clara quita dureza.']],
  templado:[
   ['Marino completo',[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[13,122,0]],'El traje que te vale para casi todas las bodas.'],
   ['Cruzado marengo',[[0,20,0],[2,117,6],[3,101,8],[11,120,6],[13,122,0]],'El más elegante de los cuatro. El cruzado ya llama bastante, así que lo demás va liso.'],
   ['Azul noche y burdeos',[[0,20,0],[2,117,6],[3,100,28],[11,120,5],[13,122,0]],'Un solo color, oscuro, sobre una base casi negra.'],
   ['Marengo y celeste',[[0,20,7],[2,117,6],[3,100,8],[11,120,1],[13,122,0]],'La camisa azul clara separa el gris de la cara.']],
  frio:[
   ['Marengo y negro',[[0,20,0],[2,117,6],[3,100,8],[11,120,6],[13,122,0],[10,58,8]],'Muy sobrio. El pañuelo blanco evita que parezca de luto.'],
   ['Marino con abrigo gris',[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[13,122,0],[10,58,8]],'El abrigo es de otro color a propósito, para que no parezca que falla el tono.'],
   ['Cruzado y abrigo cruzado',[[0,20,0],[2,117,6],[3,101,1],[11,120,5],[13,122,0],[10,111,8]],'Para una boda de mucho vestir. Dos piezas cruzadas con el mismo aire.'],
   ['Marengo y abrigo negro',[[0,20,7],[2,117,6],[3,100,8],[11,120,5],[13,122,0],[10,58,6]],'La camisa azul clara y el burdeos dan vida a los oscuros.']]},
  ['Marino muy oscuro o marengo','Zapato negro recién lustrado'],['Marrón claro','Corbata más clara que la camisa'],'Afloja la corbata solo en el baile, y nunca antes que los novios.',['boda','escala']],
 bautizo:['Bautizo o comunión',8,{
  calor:[
   ['Lino azul claro',[[0,85,7],[1,114,10],[2,62,12],[3,103,1]],'La americana de lino marino viste el pantalón claro y sigue siendo fresca.'],
   ['Marino y gris claro',[[0,86,0],[1,45,20],[2,62,12],[3,56,1]],'Más ligero que un traje e igual de correcto en la iglesia.'],
   ['Traje pizarra sin corbata',[[0,20,7],[2,65,12],[3,100,23]],'Para una comunión de mayo. Si eres padrino, añade la corbata.'],
   ['Polo de punto y americana',[[0,11,1],[1,45,3],[2,62,12],[3,56,23]],'Para una comida informal después de la ceremonia.']],
  templado:[
   ['Americana marino y gris',[[0,20,7],[1,45,3],[2,65,12],[3,56,1]],'Lo que mejor encaja casi siempre. Arreglado y sin parecer el protagonista.'],
   ['Traje con pañuelo',[[0,20,0],[2,65,12],[3,100,1],[13,122,0]],'El pañuelo blanco hace de fiesta un traje sin corbata.'],
   ['Príncipe de Gales',[[0,20,7],[1,45,1],[2,65,12],[3,141,3]],'El cuadro es alegre de cerca y discreto en las fotos.'],
   ['Si eres padrino',[[0,20,0],[2,117,12],[3,100,1],[11,120,2]],'Traje completo y corbata. El verde botella es festivo y nada chillón.']],
  frio:[
   ['Franela y abrigo',[[0,20,7],[1,43,3],[2,65,12],[3,56,1],[10,58,8]],'La iglesia suele estar fría. El abrigo largo viste también por fuera.'],
   ['Espiga y marino',[[0,20,0],[1,43,1],[2,65,12],[3,140,3],[10,58,1]],'La espiga da textura y la camisa blanca trae la luz.'],
   ['Jersey verde bajo americana',[[0,87,2],[9,20,7],[1,43,3],[2,61,12],[3,56,1],[10,58,8]],'Sin corbata y bien abrigado. El verde sale muy bien en las fotos.'],
   ['Si eres padrino',[[0,20,7],[2,117,12],[3,100,1],[11,120,5],[10,58,8]],'Traje, corbata burdeos y zapato marrón, que es más de día que el negro.']]},
  ['Camisa clara y zapato de vestir','Un bautizo admite algo menos de formalidad que una comunión'],['Vaquero, camiseta y zapatilla','Ir más vestido que los padres'],'Lleva zapatos cómodos. Entre la ceremonia y la comida pasarás horas de pie.',['bautizo','niveles']],
 funeral:['Funeral o tanatorio',9,{
  calor:[
   ['Traje marengo',[[0,20,0],[2,117,6],[3,100,8],[11,120,6]],'El más respetuoso y el que sirve en cualquier ceremonia.'],
   ['Traje marino',[[0,20,0],[2,117,6],[3,100,1],[11,120,6]],'Igual de correcto que el marengo si es un marino oscuro.'],
   ['Americana y gris',[[0,20,0],[1,45,3],[2,65,6],[3,56,1],[11,120,1]],'Si no tienes traje. Con corbata y zapato negro cumple de sobra.',0],
   ['Para el tanatorio',[[0,20,0],[1,45,8],[2,65,6]],'Para pasar a saludar. Camisa abrochada, sin corbata.',0]],
  templado:[
   ['Traje marengo',[[0,20,0],[2,117,6],[3,100,8],[11,120,6]],'El más respetuoso y el que sirve en cualquier ceremonia.'],
   ['Traje marino',[[0,20,0],[2,117,6],[3,100,1],[11,120,1]],'La corbata marino es menos severa que la negra y sigue siendo sobria.'],
   ['Americana y gris',[[0,20,0],[1,45,3],[2,65,6],[3,56,1],[11,120,6]],'Si no tienes traje. Con corbata y zapato negro cumple de sobra.',0],
   ['Para el tanatorio',[[0,87,1],[9,20,0],[1,45,8],[2,65,6]],'Para pasar a saludar. Jersey liso y cuello blanco, sin corbata.',0]],
  frio:[
   ['Traje marengo',[[0,20,0],[2,117,6],[3,100,8],[11,120,6],[10,58,8]],'El abrigo liso y oscuro importa, porque en el cementerio no te lo quitas.'],
   ['Traje marino',[[0,20,0],[2,117,6],[3,100,1],[11,120,1],[10,58,8]],'Sobrio y algo menos severo que el gris con corbata negra.'],
   ['Americana y franela',[[0,20,0],[1,43,3],[2,65,6],[3,56,1],[11,120,6],[10,58,8]],'Si no tienes traje. El abrigo tapa la diferencia entre las dos piezas.',0],
   ['Para el tanatorio',[[0,87,8],[9,20,0],[1,43,8],[2,69,6],[3,58,1]],'Para pasar a saludar. Jersey gris, cuello blanco y abrigo oscuro.',0]]},
  ['Marino, gris o negro, todo liso','En el tanatorio basta pantalón oscuro, camisa o jersey sobrio y zapato'],['Vaquero y zapatillas','Pañuelo de bolsillo, brillos y colores vivos'],'Si la familia pide otra cosa, como un color, hazle caso. Quien acompaña de cerca suele ir más formal que quien pasa a saludar.',['funeral','tanatorio']],
 viaje:['Viaje',7,{
  calor:[
   ['Polo y chino',[[0,84,1],[1,41,10],[2,60,0]],'Cómodo en el asiento y presentable si vas directo a una comida.'],
   ['Camiseta blanca y oliva',[[0,0,0],[1,47,11],[2,60,0]],'La sarga oliva disimula las manchas del camino.'],
   ['Polo de punto y mocasín',[[0,16,2],[1,41,1],[2,62,12]],'Un poco más arreglado. El mocasín se quita rápido en el control.'],
   ['Con bermuda',[[0,0,1],[1,112,10],[2,60,0]],'Para ir en coche a la playa. En avión pasarás frío en las piernas.']],
  templado:[
   ['Vaquero y Harrington',[[0,0,0],[1,40,13],[2,60,0],[3,51,1]],'La cazadora ligera sirve para el avión y para la calle.'],
   ['Sudadera y bomber',[[0,19,3],[1,40,13],[2,60,0],[3,55,1]],'El más cómodo para muchas horas sentado.'],
   ['Jersey y gabardina',[[0,10,1],[1,41,3],[2,60,0],[3,110,10]],'Si vas a una ciudad donde puede llover.'],
   ['Oliva y ante',[[0,129,0],[1,47,11],[2,61,12],[3,83,1]],'El Chelsea lleva elásticos y sale sin desatar nada.']],
  frio:[
   ['Merino y parka',[[0,87,3],[9,0,0],[1,40,13],[2,61,12],[3,59,1]],'La parka tiene bolsillos para todo y ya no ocupa maleta.'],
   ['Sudadera y acolchado',[[0,19,3],[1,40,13],[2,60,0],[3,109,1]],'El acolchado se comprime y sirve de almohada.'],
   ['Camisa, jersey y abrigo',[[0,87,1],[9,22,7],[1,41,3],[2,61,12],[3,58,8]],'Para bajar del tren y entrar en una reunión o una cena.'],
   ['Media cremallera',[[0,14,2],[9,0,0],[1,40,13],[2,61,12],[3,59,8]],'Subes o bajas el cuello según la calefacción del vagón.']]},
  ['Llevar puesto lo que más abulta','Punto o algodón con algo de elasticidad'],['Zapatos que cuesta quitarse en el control','Pantalón que se arruga al sentarte'],'Una bufanda hace de manta, de almohada y de abrigo.',['maletaGG','maletaMW']],
 familia:['Comida familiar',6,{
  calor:[
   ['Lino y bermuda',[[0,85,0],[1,112,1],[2,118,12]],'Para una comida en el jardín o en la playa.'],
   ['Polo verde y chino',[[0,84,2],[1,41,10],[2,60,0]],'El verde aguanta mejor que el blanco una comida con salsa.'],
   ['Polo de punto y náutico',[[0,16,1],[1,114,10],[2,118,12]],'Pantalón largo, pero igual de fresco que la bermuda.'],
   ['Cuadros Vichy',[[0,135,7],[1,41,1],[2,62,12]],'El cuadro pequeño es alegre y disimula las arrugas.']],
  templado:[
   ['Oxford y Harrington',[[0,22,7],[1,40,13],[2,64,12],[3,51,1]],'El azul claro sale bien en las fotos y el vaquero se lava en casa.'],
   ['Jersey burdeos',[[0,10,5],[1,41,10],[2,64,12]],'Color cerca de la cara y nada que cuidar en exceso.'],
   ['Polo verde y gris',[[0,11,2],[1,41,3],[2,60,0]],'Punto cómodo con zapatilla, por si hay niños o paseo después.'],
   ['Sobrecamisa oliva',[[0,0,0],[1,40,13],[2,60,0],[3,57,11]],'El más informal. La sobrecamisa te la quitas para comer.']],
  frio:[
   ['Lana y encerado',[[0,18,3],[1,40,13],[2,61,12],[3,80,11]],'Para comida en casa y paseo por el campo.'],
   ['Jersey verde y chaleco',[[0,10,2],[9,22,7],[1,40,13],[2,64,12],[3,108,1]],'El chaleco abriga el cuerpo y deja los brazos libres.'],
   ['Media cremallera y pana',[[0,14,1],[9,22,7],[1,44,10],[2,61,12],[3,50,12]],'La pana clara da luz en invierno y es muy cómoda.'],
   ['Jersey burdeos y camisa',[[0,18,5],[9,22,7],[1,40,13],[2,61,12],[3,59,1]],'El más navideño sin caer en el jersey de renos.']]},
  ['Tejidos que se laven en casa','Color cerca de la cara, por las fotos'],['Blanco si hay salsa','Ropa de estreno que no te deje moverte'],'Oscuro liso arriba. Disimula las manchas y sale bien en las fotos.',['telas','tres']],
 teatro:['Teatro, concierto o cita',4,{
  calor:[
   ['Polo verde botella',[[0,11,2],[1,45,3],[2,62,12]],'El verde oscuro gana con luz cálida y la lana fría no agobia sentado.'],
   ['Blanco y marino',[[0,20,0],[1,45,1],[2,62,12]],'Sencillo y limpio. Remanga la camisa si es al aire libre.'],
   ['Polo petróleo',[[0,16,4],[1,41,1],[2,62,12]],'El petróleo es un color con personalidad que sigue siendo oscuro.'],
   ['Lino claro y marino',[[0,85,7],[1,114,1],[2,62,12]],'Para un concierto de verano. Cómodo de pie y sentado.']],
  templado:[
   ['Merino verde y ante',[[0,87,2],[1,45,3],[2,61,12],[3,50,1]],'Tacto suave y colores profundos. Muy fácil de llevar.'],
   ['Pata de gallo y vaquero',[[0,22,7],[1,40,13],[2,61,12],[3,139,3]],'El dibujo de la americana hace todo el trabajo.'],
   ['Marino, gris y ante',[[0,87,1],[1,41,3],[2,62,12],[3,83,12]],'Buena primera cita. Arreglado sin que se note el esfuerzo.'],
   ['Cazadora de cuero',[[0,12,8],[1,40,6],[2,69,6],[3,53,6]],'Para un concierto. El gris de arriba rompe el negro.']],
  frio:[
   ['Cuello alto marino',[[0,12,1],[1,43,3],[2,61,12],[3,58,8]],'Fino por dentro, para no pasar calor en la sala.'],
   ['Cuello vuelto verde',[[0,13,2],[1,43,8],[2,69,6],[3,58,1]],'El verde queda solo cuando te quitas el abrigo.'],
   ['Burdeos y americana',[[0,87,5],[9,20,0],[1,43,3],[2,61,12],[3,56,1],[10,58,8]],'El más vestido, para una ópera o una cena después.'],
   ['Americana de pana',[[0,12,1],[1,44,10],[2,61,12],[3,115,12],[10,58,1]],'Pana con pana, en dos tonos bien separados.']]},
  ['Un color profundo junto a la cara','Una prenda agradable al tacto'],['Estrenar algo que no sabes cómo se mueve','Colonia de más en un sitio cerrado'],'Vístete para estar cómodo sentado dos horas. Se nota.',['cisne','tonal']]
}
let plan35='cena',tiempo35='templado',lluvia35=false,opcion35=0
// Lo último que se eligió, para no empezar de cero cada vez.
function leerPlan55(){const [p,t]=String(read('plan','')).split(' ');if(planes35[p]&&tiempos35[t]){plan35=p;tiempo35=t}}
const guardarPlan55=()=>put('plan',plan35+' '+tiempo35)
// Con lluvia, el ante deja paso a la piel y el abrigo de lana o la cazadora, a una capa impermeable.
function piezas35(plan,tiempo,lluvia,n=0){
 const x=Array(14).fill(null)
 for(const [k,m,c] of planes35[plan][2][tiempo][n][1])x[k]=tintID(m,c)
 if(!lluvia)return conCinturon40(x)
 const s=model(x[2]),formal=suit(x[3])||blazer30.includes(model(x[3]))
 if([61,64,125].includes(s)||[62,124].includes(s)&&tiempo!=='calor')x[2]=tintID(69,12)
 else if([62,124].includes(s))x[2]=tintID(model(x[0])===16?69:65,12)
 else if(s===118)x[2]=tintID(60,0)
 if(formal)x[10]=tintID(110,1)
 else if(agua46.includes(model(x[3])));
 else x[3]=tiempo==='frio'?tintID(planes35[plan][1]===6||planes35[plan][1]===7?59:110,1):tintID([2,5].includes(planes35[plan][1])||planes35[plan][1]===4&&tiempo!=='calor'?110:81,1)
 return conCinturon40(x)
}
function elegirPlan35(k){plan35=k;guardarPlan55();opcion35=0;pintarOcasion35()}
function elegirTiempo35(k){tiempo35=k;guardarPlan55();opcion35=0;pintarOcasion35()}
function elegirOpcion35(n){opcion35=n;pintarOcasion35();$('ocasion35').querySelector('.opciones35 [aria-pressed=true]').focus({preventScroll:true})}
const orden35=x=>[10,3,0,9,11,13,1,4,2].map(k=>x[k]).filter(i=>i!=null)
// Conjuntos que se enseñan: los fijos del plan o los montados con ropa propia.
function opcionesPlan35(){
 if(solo46)return mios46.filas
 const [,occ,tiempos]=planes35[plan35]
 return tiempos[tiempo35].map(([t,,porque,otra],n)=>({t,porque,x:piezas35(plan35,tiempo35,lluvia35,n),occ:otra??occ}))
}
function pintarOcasion35(){
 if(solo46&&owned.size)buscarMios46()
 const [plan,,,si,no,truco,f]=planes35[plan35],lista=solo46&&!owned.size?[]:opcionesPlan35(),elegida=lista?.[opcion35]
 repintar35('ocasion35','<p class="paso35">1. Elige el plan</p>'+chips35(Object.entries(planes35).map(([k,v])=>[k,v[0]]),plan35,'elegirPlan35')+'<p class="paso35">2. ¿Qué tiempo hace?</p><div class="line tiempo35">'+chips35(Object.entries(tiempos35).map(([k,v])=>[k,v[0]]),tiempo35,'elegirTiempo35')+'<label class="extras"><input type="checkbox" '+(lluvia35?'checked':'')+' onchange="lluvia35=this.checked;opcion35=0;pintarOcasion35()"> Llueve</label></div>'+
 '<p class="paso35">3. ¿Con qué ropa?</p>'+chips35([['todo','Todo el catálogo'],['mia','Solo la mía']],solo46?'mia':'todo','elegirRopa46')+
 (!lista?'<p aria-live="polite">Buscando en tu ropa…</p>':!lista.length?faltan46():
 '<p class="paso35">4. '+(lista.length>1?'Elige uno de estos '+lista.length+' conjuntos':'Este es el que mejor te sale')+'</p><div class="opciones35">'+lista.map(({t,x,nota},n)=>{
  const p=orden35(x),mias=p.filter(i=>owned.has(i)).length
  return '<button aria-pressed="'+(n===opcion35)+'" onclick="elegirOpcion35('+n+')"><span class="fotos30">'+p.filter(i=>slot(i)<=3).map(i=>photo(i)).join('')+'</span><b>'+t+'</b>'+(nota?'<small>Nota '+fmt(nota)+'</small>':mias?'<small>Tienes '+mias+' de '+p.length+'</small>':'')+'</button>'
 }).join('')+'</div>'+
 '<div class="plan35"><div class="prendas35" style="--n:'+([,,,,4,5,3,4,4][orden35(elegida.x).length]||4)+'">'+orden35(elegida.x).map(i=>'<button onclick="detail('+i+')"><span class="foto35">'+photo(i)+'</span><b>'+label(i)+'</b>'+chip12(i)+(owned.has(i)&&!solo46?'<small class="mia35">✓ La tienes</small>':'')+'</button>').join('')+'</div>'+
 '<div class="notas35"><h4>'+elegida.t+'</h4><p>'+elegida.porque+'</p>'+(lluvia35?'<p><b>Con lluvia.</b> '+(solo46&&!elegida.x.some(i=>i!=null&&agua46.includes(model(i)))?'No tienes marcada ninguna capa que repela el agua, así que cuenta con el paraguas.':'Deja en casa el ante. Lleva piel lisa, una capa que repela el agua y paraguas oscuro.')+'</p>':'')+'<button class="main full" onclick="probarPlan35()">Probar este conjunto</button><h5>'+plan+', en general</h5><p><b class="si35">✓ Suma.</b> '+si.join('. ')+'.</p><p><b class="no35">✕ Resta.</b> '+no.join('. ')+'.</p><p><b>El detalle.</b> '+truco+'</p>'+mio35('ocasion.'+plan35)+enlaces35(f)+'</div></div>'))
}
const elegirRopa46=k=>cambiarSolo46(k==='mia')
function probarPlan35(){const {x,occ}=opcionesPlan35()[opcion35];ponerConjunto30(x.slice(),occ,tiempos35[tiempo35][1])}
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
 return mio35('ocasiones')+bloque35('looks','Dime el plan y te digo la ropa','boda funeral tanatorio entierro cena trabajo reunion viaje cita teatro comida evento bautizo comunion entrevista nochevieja frio calor lluvia invitado ceremonia','<div id="ocasion35"></div>')+
 '<div class="dos35">'+bloque35('duda','Cuando no sabes cómo irán los demás','duda codigo vestimenta formal informal smart casual',lista35(['<b>Pregunta.</b> «¿Vais con americana?» resuelve casi todo.','<b>Quédate en medio.</b> Pantalón de lana o chino oscuro, polo de punto o camisa, y zapato.','<b>Lleva una americana sin forro.</b> Si sobra, te la quitas y nadie lo nota.','<b>Mejor pasarte un poco que quedarte corto.</b> Es más fácil rebajar que improvisar.'])+'<p><b>Qué quieren decir.</b> «Informal arreglado» o «smart casual» es chino o lana, camisa o punto y zapato, sin corbata. «Cóctel» es traje oscuro, con corbata si dudas. «Etiqueta» es chaqué si el acto es de día y esmoquin si es de noche. Si dudas, pregunta a quien invita.</p>'+enlaces35(['niveles','escala']))+
 bloque35('capas','Qué ponerte según los grados','temperatura grados capas frio calor calor frio abrigo invierno verano entretiempo hoy manana tiempo ropa pongo','<div class="grados35">'+capas35.map(([t,x],k)=>'<div class="g'+k+'"><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div><p><small>Son orientativos. Si pasarás el día en interiores, cuenta con la calefacción y quita una capa.</small></p>'+enlaces35(['verano','telas','cisne']))+'</div>'+
 bloque35('maleta','La maleta de fin de semana','maleta equipaje viajar avion doblar traje','<div class="marcador35"><div><b>8</b><small>prendas</small></div><div><b>'+n+'</b><small>conjuntos distintos, todos válidos</small></div></div><div class="prendas35 mini35">'+id.map(i=>'<button onclick="detail('+i+')"><span class="foto35">'+photo(i)+'</span><b>'+label(i)+'</b></button>').join('')+'</div>'+
 '<ol class="pasos35"><li><b>Una sola gama.</b> Si todo combina con marino y marrón, no hay piezas sueltas.</li><li><b>Ponte lo que más ocupa.</b> El zapato grande y la chaqueta viajan contigo.</li><li><b>Rellena los zapatos.</b> Calcetines y ropa interior dentro, y no se deforman.</li><li><b>Dobla la americana del revés.</b> Vuelve un hombro hacia dentro, mete el otro en él y dóblala en dos con algo blando en medio.</li><li><b>Al llegar, cuélgala en el baño.</b> El vapor de la ducha quita casi todas las arrugas.</li></ol>'+enlaces35(['maletaGG','maletaMW','lana']))
}
