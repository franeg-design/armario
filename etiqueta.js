// Trajes y etiqueta: qué pide cada invitación, las partes de un traje y cómo se compra o se alquila.
// Figura vestida, en un lienzo de 140 por 300. Cambian el largo de la chaqueta, el chaleco, el cuello y el pantalón.
function figura55(k){
 const T={coctel:['#25344a','#25344a','#7a2436'],chaque:['#2b2e31','#7b7f82','#6f7f93'],esmoquin:['#17191b','#17191b','#17191b'],frac:['#17191b','#17191b','#fff']}[k],[saco,pan,lazo]=T
 const pierna='<path fill="'+pan+'" d="M48 142H92L96 272H74L70 172 66 272H44Z"/>'+(k==='chaque'?'<path d="M53 168 50 270M58 168 57 270M63 172 62 270M87 168 90 270M82 168 83 270M77 172 78 270" stroke="#c9ccce" stroke-width="1"/>':['esmoquin','frac'].includes(k)?'<path d="M49 146 45 271M91 146 95 271" stroke="#5a6068" stroke-width="2"/>':'')
 const pies='<path fill="#111" d="M43 272H67V280Q52 286 40 282ZM73 272H97L100 282Q88 286 73 280Z"/>'
 const cabeza='<path class="piel46" d="M62 34V50Q70 58 78 50V34Z"/><ellipse class="piel46" cx="70" cy="24" rx="14" ry="18"/><path d="M56 22Q54 4 70 4T84 22Q80 12 70 12T56 22Z" fill="#4a3428"/>'
 const mangas='<path fill="'+saco+'" d="M44 54 30 64 24 142 36 144 46 84ZM96 54 110 64 116 142 104 144 94 84Z"/><path class="blanco46" d="M24 142 36 144V148L24 146ZM116 142 104 144V148L116 146Z"/><path class="piel46" d="M25 147 35 149 33 160 26 159ZM115 147 105 149 107 160 114 159Z"/>'
 const colas=k==='chaque'?'<path fill="'+saco+'" d="M42 110Q36 170 42 204L54 206 58 150ZM98 110Q104 170 98 204L86 206 82 150Z"/>':k==='frac'?'<path fill="'+saco+'" d="M46 124 44 206 58 208 60 140ZM94 124 96 206 82 208 80 140Z"/>':''
 const camisa='<path class="blanco46" d="M58 48 70 56 82 48 90 60V146H50V60Z"/>'+(k==='coctel'?'<path fill="'+pan+'" stroke="none" d="M60 118H80V148H60Z"/>':'')
 const chaleco=k==='chaque'?'<path fill="#b9bfc4" d="M52 74 70 104 88 74V140L70 148 52 140Z"/><path d="M70 104V146" stroke="#6b7278"/>':k==='frac'?'<path class="blanco46" d="M52 74 70 112 88 74V138L78 146 70 138 62 146 52 138Z"/><path d="M70 112V138" stroke="#9aa09c"/>':k==='esmoquin'?'<path fill="#17191b" d="M50 130H90V146H50Z"/>':''
 const nudo=k==='coctel'||k==='chaque'?'<path fill="'+lazo+'" d="M66 56H74L72 63H68ZM68 63H72L76 '+(k==='chaque'?'100':'108')+' 70 '+(k==='chaque'?'104':'114')+' 64 '+(k==='chaque'?'100':'108')+'Z"/>':'<path fill="'+lazo+'" d="M58 52 69 56V60L58 64ZM82 52 71 56V60L82 64ZM68 55H72V61H68Z"/>'
 const frente={
  coctel:'<path d="M44 52 58 46 70 108 82 46 96 52 98 160 74 162 70 118 66 162 42 160Z"/><path d="M58 46 50 66 57 70 53 74 70 108M82 46 90 66 83 70 87 74 70 108" class="linea46" stroke="#dfe6ec"/><circle cx="70" cy="113" r="2" fill="#111"/>',
  chaque:'<path d="M44 52 58 46 68 112Q60 140 46 160L42 118ZM96 52 82 46 72 112Q80 140 94 160L98 118Z"/><path d="M58 46 48 64 56 68 68 112M82 46 92 64 84 68 72 112" class="linea46" stroke="#dfe6ec"/>',
  esmoquin:'<path d="M44 52 58 46 70 116 82 46 96 52 98 160 74 162 70 124 66 162 42 160Z"/><path fill="#4b525b" stroke="none" d="M58 46 50 58 53 84 70 116ZM82 46 90 58 87 84 70 116Z"/>',
  frac:'<path d="M44 52 58 46 62 122 58 138 44 132ZM96 52 82 46 78 122 82 138 96 132Z"/><path fill="#4b525b" stroke="none" d="M58 46 47 62 54 66 61 112ZM82 46 93 62 86 66 79 112Z"/>'
 }[k].replace('<path','<path fill="'+saco+'"')
 return svg46('140 290',colas+pierna+pies+cabeza+camisa+chaleco+nudo+mangas+frente,{coctel:'Traje oscuro con corbata',chaque:'Chaqué con pantalón de rayas y chaleco gris',esmoquin:'Esmoquin con pajarita negra y fajín',frac:'Frac con chaleco y pajarita blancos'}[k])
}
const codigos55={
 coctel:{n:'Cóctel',cuando:'Sobre todo, tarde y noche. Si la invitación de una boda no dice nada, también aciertas con esto.',quien:'Todos los invitados.',piezas:[['Traje','Oscuro y completo: marino o marengo.'],['Camisa','Blanca o azul muy claro, de cuello con cuerpo.'],['Corbata','Sí, si dudas. Lisa o de dibujo pequeño.'],['Zapato','De cordones, negro o marrón muy oscuro.']],ojo:'Americana y pantalón distintos se quedan cortos si la invitación dice cóctel.'},
 chaque:{n:'Chaqué',cuando:'Actos de día, hasta las seis de la tarde. Bodas sobre todo.',quien:'El novio, y con él el padrino, los testigos y la familia directa. Los demás, solo si la invitación lo pide.',piezas:[['Levita','Gris oscura o negra, larga por detrás y abierta por delante.'],['Pantalón','Gris con rayas finas.'],['Chaleco','Gris o de un tono claro.'],['Camisa','Blanca, de puño doble con gemelos.'],['Corbata','De seda, discreta.'],['Zapato','Oxford negro y liso.']],ojo:'Si la boda empezó de día, puedes seguir con él por la noche. Si empieza de noche, no te lo pongas.'},
 esmoquin:{n:'Esmoquin',cuando:'De noche, desde las seis. En la invitación: «black tie», «corbata negra» o «etiqueta» si el acto es de noche.',quien:'Todos los invitados, si la invitación lo pide. Si no lo pide, nadie.',piezas:[['Chaqueta','Negra o azul noche, con la solapa de seda brillante, en punta o redonda.'],['Pantalón','A juego, con una cinta en el lateral y sin trabillas. Nunca con cinturón.'],['Camisa','Blanca, de puño doble con gemelos.'],['Pajarita','Negra. Mejor de las que se atan.'],['Cintura','Fajín o chaleco. Uno de los dos, nunca juntos.'],['Zapato','Negro, fino y muy limpio. De charol o piel lisa.']],ojo:'Fuera el reloj deportivo. Uno fino con correa negra, o ninguno.'},
 frac:{n:'Frac',cuando:'Galas y actos oficiales de noche. En la invitación: «white tie» o «corbata blanca».',quien:'Casi nadie. Es lo más formal que existe.',piezas:[['Chaqueta','Negra, corta por delante y con dos colas detrás. No se abrocha.'],['Camisa','Blanca, con las puntas del cuello dobladas hacia fuera.'],['Chaleco','Blanco, de piqué, que es un algodón con relieve.'],['Pajarita','Blanca. Con negra parecerías del servicio.'],['Pantalón','Negro, con cinta lateral.'],['Zapato','De charol negro.']],ojo:'Alquílalo en una casa especializada y pide que te lo prueben entero.'}
}
let codigo55='coctel'
const elegirCodigo55=k=>{codigo55=k;pintarCodigo55()}
function pintarCodigo55(){
 const c=codigos55[codigo55]
 repintar35('codigo55',chips35(Object.entries(codigos55).map(([k,v])=>[k,v.n]),codigo55,'elegirCodigo55')+'<div class="codigo55" aria-live="polite">'+figura55(codigo55)+'<div><h4>'+c.n+'</h4><p><b>Cuándo.</b> '+c.cuando+'</p><p><b>Quién.</b> '+c.quien+'</p><dl>'+c.piezas.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl><p class="truco35"><b>Ojo.</b> '+c.ojo+'</p>'+(codigo55==='coctel'?'<div class="line botones55"><button class="second" onclick="elegirPlan35(\'bodadia\');ir35(\'looks\')">Conjuntos para boda de día</button><button class="second" onclick="elegirPlan35(\'bodanoche\');ir35(\'looks\')">Para boda de noche</button></div>':'')+'</div></div>')
}
const partes55=[
 [33,46,'Hombro','La costura acaba donde acaba tu hombro. Es lo único que casi no se arregla.'],
 [47,72,'Solapa','La normal tiene un corte en V, la muesca. La de punta sube hacia el hombro y es más formal.'],
 [106,92,'Bolsillo de pecho','Para el pañuelo. Nunca un bolígrafo.'],
 [84,122,'Botones','Con dos, se cierra el de arriba. El de abajo, siempre suelto.'],
 [91,152,'Bolsillos','Suelen venir cosidos. Puedes dejarlos así. Si no metes nada, la chaqueta cae mejor.'],
 [24,138,'Manga','Deja ver alrededor de un centímetro de camisa.'],
 [54,214,'Raya','La línea planchada del pantalón. Alarga la pierna.'],
 [84,268,'Bajo','Roza el zapato y hace una arruga suave, o ninguna.']
]
let parte55=0
function pintarPartes55(){
 const saco='#2c3f58'
 repintar35('partes55','<div class="partes55">'+svg46('140 290','<path fill="'+saco+'" d="M46 160H94L98 272H75L70 184 65 272H42Z"/><path class="linea46" stroke="#cfd8e0" d="M54 172 53 270M86 172 87 270"/><path fill="#5a3a2a" d="M41 272H66V280Q52 286 38 282ZM74 272H99L102 282Q88 286 74 280Z"/><path class="blanco46" d="M56 30 70 40 84 30 88 50V120H52V50Z"/><path fill="#7a2436" d="M66 40H74L72 47H68ZM68 47H72L76 104 70 112 64 104Z"/><path fill="'+saco+'" d="M40 38 22 50 14 146 30 148 42 74ZM100 38 118 50 126 146 110 148 98 74Z"/><path class="blanco46" d="M14 146 30 148V153L14 151ZM126 146 110 148V153L126 151Z"/><path fill="'+saco+'" d="M40 38 56 28 70 100 84 28 100 38 104 172 74 174 70 112 66 174 36 172Z"/><g class="linea46" stroke="#cfd8e0"><path d="M56 28 44 56 53 60 48 66 70 100M84 28 96 56 87 60 92 66 70 100"/><path d="M88 82H100M40 140H58M82 140H100"/></g><circle cx="70" cy="112" r="2.200" fill="#111"/><circle cx="70" cy="130" r="2.200" fill="#111"/>','Un traje con sus partes numeradas')+'<div><div class="puntos55">'+partes55.map(([, ,n],k)=>'<button aria-pressed="'+(k===parte55)+'" onclick="parte55='+k+';pintarPartes55()"><i>'+(k+1)+'</i>'+n+'</button>').join('')+'</div><div class="lupa55" aria-live="polite"><h4>'+partes55[parte55][2]+'</h4><p>'+partes55[parte55][3]+'</p></div></div></div>')
 const s=$('partes55').querySelector('svg')
 s.insertAdjacentHTML('beforeend',partes55.map(([x,y],k)=>'<g onclick="parte55='+k+';pintarPartes55()" class="marca55'+(k===parte55?' puesta55':'')+'"><circle cx="'+x+'" cy="'+y+'" r="14" style="fill:transparent;stroke:none"/><circle cx="'+x+'" cy="'+y+'" r="7"/><text x="'+x+'" y="'+(y+3.2)+'">'+(k+1)+'</text></g>').join(''))
}
const hechuras55=[['De tienda','Sale hecho por tallas y un sastre ajusta manga, cintura y bajo.','Para la mayoría. Reserva algo de dinero para los arreglos.'],['A medida industrial','Partes de un patrón que una fábrica adapta a tus medidas. Eliges tela, solapa y forro.','Si la chaqueta de tu talla te va bien y el pantalón no, o si te cuesta encontrar tu largo.'],['De sastre','Patrón propio, varias pruebas y mucho trabajo a mano.','Es lo más caro y tarda meses. Solo si vas a llevarlo mucho.']]
function etiquetaHoja55(){
 return mio35('etiqueta')+
 bloque35('etiqueta55','¿Qué pide la invitación?','esmoquin chaque frac coctel etiqueta black tie white tie gala boda invitacion protocolo pajarita fajin rigurosa formal codigo vestimenta','<div id="codigo55"></div>'+enlaces35(['boda','esmoquinGG','esmoquinErrores','esmoquinFB','chaqueECI','fracCB']))+
 '<div class="dos35">'+bloque35('sinesmoquin','Pone etiqueta y no tienes esmoquin','esmoquin alquilar comprar no tengo invitacion traje alternativa',lista35(['<b>Alquílalo</b> si es para una vez. Pruébatelo una semana antes, con los zapatos que llevarás.','<b>Cómpralo</b> si tienes dos o tres al año. No pasa de moda.','<b>Pregunta a quien invita</b> si vale un traje. En ese caso, marino muy oscuro, camisa blanca, corbata negra lisa y Oxford negro.','<b>No lo mezcles.</b> Una pajarita con el traje de la oficina no lo convierte en esmoquin.'])+'<p><small>Criterio de la aplicación.</small></p>')+
 bloque35('hechuras','De tienda, a medida o de sastre','traje medida sastre industrial confeccion precio hechura comprar encargar',"<div class=\"frases35 una35\">"+hechuras55.map(([a,b,c])=>'<div><b>'+a+'</b><p>'+b+'</p><p><b class="si35">Cuándo.</b> '+c+'</p></div>').join('')+'</div>'+enlaces35(['trajeGG','arreglosGG']))+'</div>'+
 bloque35('partestraje','Las partes de un traje','traje partes solapa hombro manga bolsillo boton bajo raya nombre chaqueta','<p>Toca un número. Son las palabras que oirás en la tienda y en el sastre.</p><div id="partes55"></div><p><button class="link" onclick="elegirPrenda35(\'americana\');ir35(\'espejo\')">Cómo debe quedarte</button><button class="link" onclick="ir35(\'semaforo\')">Qué puede arreglar un sastre</button></p>'+enlaces35(['trajeAom','trajeSS']))
}
