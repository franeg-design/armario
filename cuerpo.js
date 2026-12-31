// Vestir según tu cuerpo. La misma figura vestida de dos maneras, para ver qué cambia la ropa y no la persona.
// Medidas del dibujo: h hombro y c cintura (mitades), v lo que sobresale el vientre, yc altura de la cinturilla, yt donde acaba lo de arriba,
// tob mitad del tobillo, mu anchura del muslo, monton tela sobre el zapato. Colores: top, pan, zap, dentro (camiseta bajo una chaqueta abierta).
function maniqui52({h=17,c=12,v=0,yc=86,yt=92,tob=4.500,mu=8.500,monton=false,top='#cfdeea',pan='#33475c',zap='#3b2a22',dentro='',manga=98,cinto='',rayas='',solapa='',suelto=0,nombre=''}={},caja=false){
 const n=x=>x.toFixed(1),cad=Math.max(c+2.500,14)+v*.4
 // Perfil del cuerpo de un lado: hombro, axila, vientre, cintura y bajo.
 const lado=s=>{const x=d=>n(50+s*d);return [[h,40],[h-1.500,56],[Math.max(c+v+suelto,c),78],[c+v*.8+suelto,86],[Math.max(c+1.500,cad*.96)+suelto,Math.max(yt,87)]].filter(([,y])=>y<=Math.max(yt,87)).map(([d,y])=>x(d)+' '+y)}
 const cuerpo='M'+n(50-5)+' 33L'+lado(-1).join('L')+'L'+lado(1).reverse().join('L')+'L'+n(50+5)+' 33Q50 38 45 33Z'
 const brazo=s=>'<path d="M'+n(50+s*h)+' 40Q'+n(50+s*(h+6.500))+' 43 '+n(50+s*(h+7.500))+' 58L'+n(50+s*(h+8.500+v*.4))+' '+manga+'H'+n(50+s*(h+2.500+v*.4))+'L'+n(50+s*(h-.5))+' 58Z" fill="'+top+'"/>'
 const mano=s=>'<circle class="piel46" cx="'+n(50+s*(h+5.500+v*.4))+'" cy="'+(manga+3)+'" r="3.200"/>'
 const pierna=s=>'<path d="M50 '+yc+'H'+n(50+s*(c+1+v*.3))+'L'+n(50+s*cad)+' 100L'+n(50+s*(4+mu*1.05))+' 134L'+n(50+s*(7+tob))+' 186H'+n(50+s*(7-tob))+'L51 112Z" fill="'+pan+'"/>'+(monton?'<path d="M'+n(50+s*(7-tob-1.500))+' 180Q'+n(50+s*7)+' 175 '+n(50+s*(7+tob+1.500))+' 181Q'+n(50+s*(7+tob+3))+' 187 '+n(50+s*(7+tob+1))+' 189H'+n(50+s*(7-tob-1))+'Z" fill="'+pan+'"/><path d="M'+n(50+s*(7-tob))+' 183q5 2.500 9 0" opacity=".6"/>':'')
 const pie=s=>'<path d="M'+n(50+s*3)+' 192V188Q'+n(50+s*7)+' 183 '+n(50+s*12)+' 188Q'+n(50+s*15)+' 190 '+n(50+s*15)+' 192Z" fill="'+zap+'"/>'
 const dib='<path class="piel46" d="M46 22V34Q50 38 54 34V22Z"/><ellipse class="piel46" cx="50" cy="17" rx="7.500" ry="9.500"/><path d="M42 16Q41 6 50 6T58 16Q56 11 50 11T42 16Z" fill="#3a2c25"/>'+
  pie(-1)+pie(1)+pierna(-1)+pierna(1)+mano(-1)+mano(1)+brazo(-1)+brazo(1)+'<path d="'+cuerpo+'" fill="'+(dentro||top)+'"/>'+
  (rayas?'<g stroke="'+rayas+'" stroke-width="2.400">'+[48,55,62,69,76,83].map(y=>'<path d="M'+n(50-h+3)+' '+y+'H'+n(50+h-3)+'"/>').join('')+'</g>':'')+
  (dentro?[-1,1].map(s=>'<path d="M'+n(50+s*5)+' 33L'+lado(s).join('L')+'H'+n(50+s*(4+v*.7))+'L'+n(50+s*(4+v*.6))+' 78 '+n(50+s*3.500)+' 60Z" fill="'+top+'"/>').join(''):'')+
  (solapa?'<path d="M45 33 41 46 50 68 59 46 55 33 50 40Z" fill="'+solapa+'"/><path d="M50 68V'+yt+'M45 33 40 47 50 68 60 47 55 33"/>':'')+
  (cinto?'<rect x="'+n(50-(dentro?4:c+1+v*.3))+'" y="'+(dentro?yt-4:yc-1)+'" width="'+n(2*(dentro?4:c+1+v*.3))+'" height="4" fill="'+cinto+'"/>':'')
 return caja?svg46('100 200',dib,nombre):dib
}
const figuras52=(a,b)=>'<div class="figuras46 dos46 altas52"><figure class="e2">'+maniqui52(a[0],true)+'<figcaption><b>Así ayuda</b><p>'+a[1]+'</p></figcaption></figure><figure class="e0">'+maniqui52(b[0],true)+'<figcaption><b>Así no</b><p>'+b[1]+'</p></figcaption></figure></div>'
// Lo que se quiere conseguir: nombre, la que ayuda, la que no, consejos y fuentes.
const metas52={
 alto:['Parecer más alto',
  [{yc:84,yt:85,top:'#3b5068',pan:'#33475c',zap:'#22303f',nombre:'Figura con cintura alta, tonos seguidos y bajo limpio'},'Cintura en su sitio, tonos parecidos de arriba abajo y el bajo limpio. La pierna parece más larga.'],
  [{yc:94,yt:104,suelto:2,top:'#e9e2d0',pan:'#33475c',monton:true,tob:6,mu:10,zap:'#f2f2f0',nombre:'La misma figura con lo de arriba largo y el bajo amontonado'},'Lo de arriba largo, el pantalón bajo y tela sobre el zapato. Son tres cortes y la pierna encoge.'],
  ['<b>La cintura.</b> Pantalón de tiro medio o alto, y no caído en la cadera.','<b>Lo de arriba, corto.</b> Cazadora hasta la cintura. La americana, lo justo para tapar el trasero.','<b>El bajo.</b> Que roce el zapato, con una arruga pequeña o ninguna. Sin vuelta.','<b>Pocos cortes.</b> Tonos cercanos arriba y abajo. Calcetín y zapato parecidos al pantalón.','<b>Dibujos pequeños.</b> Raya fina antes que cuadro grande.'],['tallaGG','tallaPS']],
 barriga:['Disimular la barriga',
  [{v:7,c:14,h:18,yc:84,yt:93,top:'#26384b',dentro:'#dfe6ea',pan:'#3c4650',nombre:'Figura con barriga, chaqueta abierta y pantalón en la cintura'},'Una capa abierta y oscura deja una franja vertical en el centro. El pantalón sube hasta la cintura.'],
  [{v:7,c:14,h:18,yc:96,yt:95,top:'#d5e3ec',pan:'#3c4650',cinto:'#6b4430',nombre:'La misma figura con camiseta clara ajustada y el cinturón por debajo'},'Camiseta clara y pegada, con el cinturón por debajo. La mirada va directa a la barriga.'],
  ['<b>El pantalón, a la altura del ombligo.</b> Por debajo de la barriga se cae y la marca más. Con pinzas te sientas cómodo.','<b>Ni pegado ni enorme.</b> La tela debe caer desde el pecho sin tocar.','<b>Una capa abierta.</b> Americana, sobrecamisa o cárdigan en un tono oscuro.','<b>Hombro en su sitio.</b> Un hombro bien colocado equilibra la cintura.','<b>Tela con algo de cuerpo.</b> El punto muy fino y la camiseta delgada lo marcan todo.','<b>Tirantes</b> si el cinturón se te baja con traje.'],['tallaGrande','cuerpoMR']],
 pecho:['Pecho ancho y cintura estrecha',
  [{h:20,c:11,yc:85,yt:93,top:'#33475c',pan:'#777d7f',mu:9.5,tob:5,solapa:'#eef1f3',nombre:'Figura de pecho ancho con americana entallada y pantalón recto'},'La chaqueta sigue la cintura y el pantalón recto da base al pecho.'],
  [{h:20,c:11,yc:88,yt:96,suelto:8,top:'#33475c',pan:'#777d7f',mu:6,tob:3,nombre:'La misma figura con prenda de caja y pantalón muy estrecho'},'Arriba una caja y abajo un pitillo. Pareces más ancho de lo que eres.'],
  ['<b>Compra por el pecho y los hombros.</b> Después, que un sastre meta la cintura.','<b>Pantalón recto o algo cónico.</b> El muy ceñido hace el pecho más grande.','<b>Poca hombrera.</b> Ya tienes hombro.','<b>Camisas entalladas.</b> Si te sobra tela a los lados, dos pinzas en la espalda.','<b>Punto fino.</b> Se adapta solo. Una sudadera gruesa cae recta desde el pecho y te tapa la cintura.'],['cuerpoMR','formaMR']],
 torso:['Torso largo o piernas cortas',
  [{yc:81,yt:83,top:'#dfe6ea',pan:'#33475c',nombre:'Figura con la camisa por dentro y la cintura alta'},'La camisa por dentro enseña dónde empieza la pierna, y empieza más arriba.'],
  [{yc:92,yt:108,suelto:2,top:'#dfe6ea',pan:'#33475c',nombre:'La misma figura con la camisa por fuera y larga'},'La camisa larga por fuera tapa la cadera. El torso crece y la pierna se queda en nada.'],
  ['<b>Enseña la cintura.</b> Por dentro, o con un bajo recto que acabe hacia la mitad de la cremallera.','<b>Chaquetas cortas.</b> Harrington, bomber o ante. La sobrecamisa larga, mejor no.','<b>Tiro medio o alto.</b> Es lo que más cambia.','<b>Cinturón discreto.</b> Oscuro y del color del zapato. Uno muy claro marca el corte justo donde no interesa.','<b>El abrigo largo, abierto.</b> Deja ver la línea de la pierna entera.'],['tallaGG','tallaPS']],
 delgado:['Dar más cuerpo',
  [{h:16,c:10,yc:86,yt:91,suelto:1.5,top:'#5a6b58',dentro:'#e9e2d0',pan:'#6d5b48',mu:8.5,tob:4.8,nombre:'Figura delgada con capas y telas gruesas'},'Capas con textura y un pantalón recto. Suman volumen sin que se note el truco.'],
  [{h:16,c:10,yc:88,yt:92,top:'#1f2327',pan:'#1f2327',mu:5.5,tob:2.8,nombre:'La misma figura con ropa negra muy ceñida'},'Todo oscuro y pegado. Dibuja justo lo que quieres disimular.'],
  ['<b>Telas con relieve.</b> Pana, tweed, franela y punto grueso.','<b>Capas.</b> Camiseta, camisa o jersey y una sobrecamisa encima.','<b>Ajustado, no ceñido.</b> Ni la talla de más ni el pitillo.','<b>Cuellos con presencia.</b> Cuello alto, media cremallera o camisa abotonada.','<b>Claros y dibujos</b> arriba. Una pequeña vuelta en el pantalón también suma.'],['tallaDelgado','formaMR']],
 muyalto:['Si eres muy alto',
  [{yc:87,yt:93,top:'#7a4b3a',dentro:'#e9e2d0',pan:'#33475c',cinto:'#6b4430',mu:9.5,tob:5.2,nombre:'Figura alta con contraste entre arriba y abajo'},'Arriba y abajo se distinguen, y el pantalón tiene algo de anchura. La figura se reparte.'],
  [{yc:84,yt:80,top:'#33475c',pan:'#33475c',manga:88,mu:6,tob:3.2,nombre:'La misma figura con todo del mismo tono y corto'},'Todo igual, estrecho y corto de manga. Parece que has crecido dentro de la ropa.'],
  ['<b>El largo manda.</b> Manga hasta la muñeca y chaqueta que tape el trasero. Busca marcas con talla larga.','<b>Corta la línea.</b> Cinturón visible, vuelta en el bajo y dos tonos distintos.','<b>Cuadros y texturas</b> que en otro abultarían.','<b>Pantalón con algo de anchura.</b> El muy estrecho te alarga más.','<b>Abrigo largo.</b> A ti te queda en su sitio.'],['tallaPS','formaMR']]
}
let meta52='alto'
function elegirMeta52(k){meta52=k;pintarCuerpo52()}
function pintarCuerpo52(){
 const [,a,b,l,f]=metas52[meta52]
 repintar35('cuerpo52',chips35(Object.entries(metas52).map(([k,v])=>[k,v[0]]),meta52,'elegirMeta52')+'<div class="cuerpo52" aria-live="polite">'+figuras52(a,b)+'<div>'+lista35(l)+enlaces35(f)+'</div></div>')
}
const palancas52=[
 ['Dónde empieza el pantalón','Es lo que más cambia la figura. Un par de dedos más arriba y la pierna parece más larga.'],
 ['Dónde acaba lo de arriba','Hasta la cintura alarga la pierna. Hasta el muslo la acorta.'],
 ['Cuánto contrasta','Dos tonos parecidos hacen una sola línea. Dos muy distintos la parten en dos.'],
 ['Cuánto aire tiene la tela','Pegada marca y enorme añade. Lo que favorece a casi todos es que roce sin apretar.']
]
function cuerpoHoja52(){
 return mio35('cuerpo')+
 bloque35('meta','¿Qué te gustaría conseguir?','cuerpo barriga tripa gordo disimular adelgazar delgado flaco bajo bajito alto altura estatura parecer estilizar pecho ancho espalda hombros estrechos anchos torso largo piernas cortas favorecer complexion figura proporcion','<p>Nada de esto es obligatorio. Son efectos de la ropa, por si te interesan. En cada pareja la persona es la misma.</p><div id="cuerpo52"></div>')+
 bloque35('palancas','Las cuatro cosas que más se notan','proporcion cintura largo contraste holgura ajuste silueta tiro','<div class="frases35">'+palancas52.map(([t,x])=>'<div><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div><p>El ajuste gana a cualquier truco. Una camisa lisa de tu talla favorece más que la raya perfecta en una talla de más.</p><p><button class="link" onclick="ir35(\'espejo\')">La prueba del espejo</button><button class="link" onclick="ir35(\'semaforo\')">Qué arregla un sastre</button></p>'+enlaces35(['cuerpoMR','tallaGG']))+
 bloque35('rayas','¿Las rayas horizontales ensanchan?','rayas horizontales verticales engordan marinera adelgazan negro oscuro mito','<p>Menos de lo que se dice. En un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8438770/" target="_blank" rel="noopener noreferrer">experimento con vestidos</a>, el de rayas horizontales no hacía parecer más ancha a la persona, y a veces la afinaba un poco. Lo que sí afinaba era el color oscuro.</p><p>Fue una prueba pequeña y con una sola modelo, así que tómalo como una pista. Si te gusta la camiseta marinera, póntela. Fíjate antes en que no quede pegada.</p>')
}
