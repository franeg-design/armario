// Tallas y arreglos. La calculadora usa las medidas del perfil, que solo están en el navegador.
// Puntos sobre la foto: posición en %, título, cómo debe quedar, señal de que falla, color del arreglo y qué se puede hacer.
const espejo35={
 americana:['Americana',56,[
  [70,14,'Hombro','La costura acaba donde acaba tu hombro. La tela cae lisa por el brazo.','Un hoyo en la parte alta de la manga indica que sobra hombro. Si tira al mover el brazo, falta.','r','Déjala en la tienda. Rehacer el hombro es cirugía mayor y rara vez compensa.'],
  [50,3,'Cuello','El cuello de la chaqueta toca el de la camisa, también al moverte.','Se separa por detrás y queda un hueco.','r','Corregirlo es caro y no siempre sale bien. Prueba otra marca.'],
  [40,30,'Solapa y pecho','La solapa queda plana sobre el pecho.','Se abomba hacia fuera. Suele ser señal de que falta talla.','r','Sube una talla y estrecha después la cintura.'],
  [51,52,'Botón','Cierra sin esfuerzo y puedes separar la tela unos 5 cm.','Salen arrugas en forma de X desde el botón.','a','Si es poco, se saca algo de los costados cuando hay tela de reserva. Si es mucho, otra talla.'],
  [27,50,'Cintura','Se estrecha un poco y dibuja tu forma.','Cae como una caja.','v','Entallar los costados es de los arreglos más rentables.'],
  [86,88,'Manga','Asoma alrededor de 1 cm de puño de camisa, y hasta 1,5.','Tapa la mano o deja la camisa a la vista entera.','v','Se acorta o alarga alrededor de 1 cm sin problema. Si los botones de la manga se abren de verdad, cuesta más.'],
  [63,95,'Largo','Cubre el trasero y termina hacia la mitad de la mano.','Deja el trasero al aire o llega a los dedos.','r','Alargar no se puede. Acortar, muy poco, porque los bolsillos quedan bajos.']
 ]],
 camisa:['Camisa',20,[
  [50,9,'Cuello','Abrochado, caben dos dedos.','Aprieta al tragar, o cabe la mano entera.','r','El cuello manda en la talla. Elige por él y ajusta lo demás.'],
  [71,17,'Hombro','La costura cae en el hueso del hombro.','Baja por el brazo o se mete hacia el cuello.','r','No compensa tocarlo. Prueba otro corte.'],
  [42,33,'Pecho','Los botones cierran planos.','Se abren huecos entre botón y botón.','r','Falta tela. Sube de talla y entalla la cintura.'],
  [70,55,'Cintura','Con los brazos caídos puedes coger unos centímetros de tela a cada lado.','Hace bolsa sobre el cinturón, como un paracaídas.','v','Dos pinzas en la espalda y listo. Es un arreglo barato.'],
  [82,84,'Puño','Llega al hueso de la muñeca y no sube al estirar el brazo.','Se mete en la mano o deja la muñeca al aire.','a','Acortar la manga se puede. Alargarla, casi nunca.'],
  [50,94,'Bajo','Por dentro, aguanta al levantar los brazos.','Se sale con cada movimiento.','a','Un bajo largo se acorta. Uno corto se queda corto.']
 ]],
 pantalon:['Pantalón',45,[
  [50,5,'Cintura','Se queda en su sitio sin cinturón.','Se cae, o deja marca al sentarte.','v','Se mete o se saca con facilidad unos centímetros. Con más de 5 o 7, los bolsillos traseros se juntan.'],
  [34,19,'Cadera y trasero','La tela cae lisa y los bolsillos quedan cerrados.','Los bolsillos se abren como orejas o hay arrugas horizontales.','a','Quitar tela se puede. Ponerla depende de la reserva de la costura.'],
  [50,30,'Tiro','Llega a donde te gusta llevar la cintura, sin tirar ni colgar.','Tira en la ingle o sobra tela entre las piernas.','r','Tocarlo obliga a rehacer cintura y cremallera. Busca otro modelo.'],
  [40,45,'Muslo','Puedes pellizcar unos 2 cm de tela.','Se pega y marca, o el pliegue se abre.','a','Estrechar la pierna es fácil. Ensancharla no se puede.'],
  [40,94,'Bajo','Roza el zapato con una sola arruga suave.','Se amontona sobre el zapato o deja ver el calcetín de pie.','v','El arreglo más fácil de todos. Lleva puestos los zapatos que usarás.']
 ]],
 punto:['Jersey',87,[
  [50,7,'Cuello','Apoya en la base del cuello y deja sitio a la camisa.','Se abre o aprieta.','r','Un cuello dado de sí no vuelve.'],
  [74,17,'Hombro','La costura coincide con tu hombro.','Cae por el brazo sin ser un modelo amplio.','r','Elige otra talla. El punto rara vez se arregla.'],
  [50,52,'Cuerpo','Sigue el torso sin marcarlo.','Se nota la camisa de debajo o hace bolsas.','a','Algún taller de punto puede estrecharlo. Suele costar más que cambiar de talla.'],
  [85,92,'Puño','Acaba en la muñeca.','Cubre la mano y se arruga.','a','Dobla el puño una vez hacia dentro o busca otra marca.'],
  [50,89,'Bajo','Tapa el cinturón y poco más.','Baja del todo sobre el trasero y acorta la pierna.','r','No tiene arreglo limpio.']
 ]],
 cazadora:['Cazadora',50,[
  [74,20,'Hombro','En su sitio, con hueco para un jersey fino.','Se hunde en la parte alta de la manga.','r','En ante y piel no se toca.'],
  [50,50,'Cierre','Cierra con el jersey que usarás debajo.','Solo cierra con camiseta.','r','Pruébala siempre con la capa que vas a llevar.'],
  [50,85,'Largo','Termina en la cadera, a la altura del cinturón.','Tapa el trasero o deja la espalda al aire al agacharte.','r','El canalé del bajo impide acortarla bien.'],
  [86,92,'Manga','Cubre la muñeca con el brazo doblado.','Sube hasta medio antebrazo.','r','Alargarla no se puede. Acortarla en piel es trabajo de especialista.']
 ]],
 zapato:['Zapato',65,[
  [7,39,'Talón','Queda sujeto. Caminas y no se sale.','Se levanta a cada paso. Si cabe un dedo detrás, sobra.','a','Una plantilla o una almohadilla en la lengüeta ayudan si es poco.'],
  [49,33,'Cordones','Al atarlo, los dos lados quedan cerca y con una V pequeña.','La V es muy ancha y el zapato no cierra.','r','Falta anchura de horma. Prueba otra, no otra talla.'],
  [67,58,'Anchura','El pie no sobresale de la suela.','Aprieta en el juanete o deja bulto.','r','La piel cede un poco a lo ancho y nada a lo largo.'],
  [90,64,'Puntera','Los dedos se mueven. Queda entre 1 y 2,5 cm delante del más largo.','Los dedos tocan al bajar una cuesta.','r','Es falta de talla. Pruébalos por la tarde, con tu calcetín.']
 ]]
}
let prenda35='americana',punto35=0
const semaforo35={v:['Tiene fácil arreglo','e2'],a:['Depende','e1'],r:['Mejor otra talla o modelo','e0']}
function elegirPrenda35(k){prenda35=k;punto35=0;pintarEspejo35()}
function elegirPunto35(n){punto35=n;pintarEspejo35()}
function pintarEspejo35(){
 const [,m,puntos]=espejo35[prenda35],[,,titulo,bien,mal,c,arreglo]=puntos[punto35],n=puntos.length
 repintar35('espejo35',chips35(Object.entries(espejo35).map(([k,v])=>[k,v[0]]),prenda35,'elegirPrenda35')+
 '<div class="espejo35"><div class="maniqui35"><div>'+photo(m,true)+puntos.map(([x,y,t,,,s],k)=>'<button class="punto35 '+semaforo35[s][1]+'" aria-pressed="'+(k===punto35)+'" aria-label="'+t+'" style="left:'+x+'%;top:'+y+'%" onclick="elegirPunto35('+k+')">'+(k+1)+'</button>').join('')+'</div></div>'+
 '<div class="lectura35"><div class="eyebrow">Punto '+(punto35+1)+' de '+n+'</div><h4>'+titulo+'</h4><p><b class="si35">✓ Bien.</b> '+bien+'</p><p><b class="no35">✕ Mal.</b> '+mal+'</p><p><span class="encaje33 '+semaforo35[c][1]+'">'+semaforo35[c][0]+'</span></p><p>'+arreglo+'</p><button class="second" onclick="elegirPunto35('+(punto35+1)%n+')">'+(punto35+1<n?'Siguiente punto':'Volver al primero')+'</button></div></div>')
}
// Media de los números de un texto como «90–92 cm».
function numero35(t){
 const v=(String(t||'').match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>+x.replace(',','.'))
 return v.length?avg(v):null
}
function pintarTalla35(){
 const v=k=>numero35($('t35-'+k).value),pecho=v('pecho'),cintura=v('cintura'),pierna=v('entrepierna'),out=[]
 const n1=x=>String(Math.round(x*10)/10).replace('.',',')
 if(pecho>=70&&pecho<=150){
  const media=pecho/2,talla=2*Math.round(media/2),otra=media<talla?talla-2:talla+2
  out.push(['Chaqueta',String(talla),'La talla europea es la mitad del pecho. Pruébate también la '+otra+'.'])
  if(cintura>=55&&cintura<=150){
   const drop=media-cintura/2,sobra=2*(talla-6)-cintura
   out.push(['Drop',n1(drop),drop>=7.5?'Espalda ancha y cintura estrecha.':drop>=5?'Cerca del traje de serie.':'Cintura cercana al pecho.'])
   out.push(['Traje de serie',sobra>5?'Sobra cintura':sobra>2?'Con arreglo':sobra>=-1?'Casi directo':'Falta cintura',
    sobra>5?'El pantalón de un drop 6 te quedaría unos '+n1(sobra)+' cm ancho, en el límite de lo que se arregla bien. Busca drop 7 u 8, o tiendas que vendan chaqueta y pantalón por separado.':
    sobra>2?'El pantalón de un drop 6 te sobraría unos '+n1(sobra)+' cm. Un sastre lo mete sin problema.':
    sobra>=-1?'El drop 6 te va bien. Quedará poco por ajustar.':'Busca un corte cómodo, de drop 4, o pantalón por separado.'])
  }
 }
 if(cintura>=55&&cintura<=150){
  const t=2*Math.round(cintura/4)
  out.push(['Pantalón de vestir',String(t),'Es la mitad de tu cintura, redondeada.'])
  out.push(['Vaquero','W'+Math.round(cintura/2.54)+(pierna>=60&&pierna<=100?' · L'+2*Math.ceil(pierna/2.54/2):''),'Son pulgadas. '+(pierna>=60&&pierna<=100?'El largo va redondeado hacia arriba para poder acortarlo. ':'')+'Cada marca talla distinto, así que pruébate la de al lado.'])
 }
 $('talla35').innerHTML=out.map(([t,n,x])=>'<div><small>'+t+'</small><b>'+n+'</b><p>'+x+'</p></div>').join('')||'<p>Escribe al menos el pecho o la cintura en centímetros.</p>'
}
const arreglos35=[
 ['v','Adelante',['Acortar o alargar el bajo del pantalón','Meter o sacar un poco de cintura','Estrechar la pierna','Entallar los costados de la chaqueta','Ajustar la manga alrededor de 1 cm','Pinzas en la espalda de la camisa']],
 ['a','Pregunta antes',['Acortar la chaqueta, solo un poco','Manga con botones que se abren de verdad','Sacar tela del pecho o del trasero','Reducir la chaqueta entera una talla','Cambiar el forro de una prenda que adoras']],
 ['r','No la compres',['Hombros grandes o estrechos','Cuello que se separa','Chaqueta corta','Tiro que no te va','Piel y ante que no sientan','«Ya cederá»']]
]
const frases35=[
 ['Chaqueta ancha de cintura','«Me queda bien de hombros. ¿Me la entallas en los costados sin que tire al abrocharla?»'],
 ['Manga larga','«Quiero que asome un centímetro de camisa. La camisa es esta que llevo».'],
 ['Pantalón largo','«Con una arruga suave delante y ninguna detrás. Estos son los zapatos».'],
 ['Pierna ancha','«Estréchalo de la rodilla abajo, sin tocar el muslo».'],
 ['Por si acaso','«Deja la tela que sobra dentro, por si hay que volver a sacarla».']
]
function tallas35(){
 const m=k=>perfil.medidas[k]?escapar(perfil.medidas[k]):''
 return misTallas46()+mio35('tallas')+
 bloque35('espejo','La prueba del espejo','ajuste queda bien hombro manga largo talla probador camisa americana pantalon jersey cazadora zapato','<p>Elige una prenda y toca los números. Verde tiene fácil arreglo, ámbar depende y rojo significa que busques otra.</p><div id="espejo35"></div><p><small>Ponte de pie y relajado, con los brazos caídos y los zapatos puestos. Siéntate y levanta los brazos antes de decidir.</small></p>'+enlaces35(['trajeGG','trajeAom','trajeSS','camisaAom','quiebre','zapatoGG','zapatoPS']))+
 bloque35('calculadora','Tu talla de partida','medidas talla pecho cintura drop calcular vaquero w l','<div class="controls11 tres35">'+[['pecho','Pecho (cm)'],['cintura','Cintura (cm)'],['entrepierna','Entrepierna (cm)']].map(([k,n])=>'<label>'+n+'<input id="t35-'+k+'" inputmode="decimal" autocomplete="off" value="'+m(k)+'" oninput="pintarTalla35()"></label>').join('')+'</div><div id="talla35" class="cifras35 tallas35" aria-live="polite"></div><p>El drop es la diferencia entre la talla de la chaqueta y la del pantalón de un traje. El de serie suele ser 6 o 7. Cuanto más alto, más entallado.</p><p><small>Lo que cambies aquí no se guarda. Tus medidas se editan en el icono de perfil.</small></p>'+enlaces35(['drop','trajeGG','arreglosGG']))+
 bloque35('semaforo','El semáforo del sastre','sastre arreglo modista coser entallar acortar bajo','<div class="tres35 semaforo35">'+arreglos35.map(([c,t,a])=>'<div class="lado35 '+semaforo35[c][1]+'"><b>'+t+'</b>'+lista35(a)+'</div>').join('')+'</div>'+enlaces35(['arreglosGG','arreglosHSS','hombrosPS']))+
 bloque35('frases','Qué decirle al sastre','frases pedir sastre','<div class="frases35">'+frases35.map(([t,f])=>'<div><b>'+t+'</b><p>'+f+'</p></div>').join('')+'</div><p>Lleva la camisa y los zapatos que usarás con esa prenda. Pide que te la prendan con alfileres y mírate de lado antes de dar el sí.</p>')
}
