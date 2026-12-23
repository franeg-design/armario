// Pelo y barba. El código solo lleva criterios generales por forma de cara. Las notas personales llegan del perfil, con claves «pelo.*».
const fuentes33={
 alargada:['FashionBeans · Cortes y barbas para cara alargada','https://www.fashionbeans.com/article/oblong-face-shapes/'],
 formas:['FashionBeans · El corte según la forma de la cara','https://www.fashionbeans.com/article/how-to-choose-right-haircut-for-face-shape/'],
 aom:['The Art of Manliness · Corte y forma de la cara','https://www.artofmanliness.com/style/grooming/the-best-haircut-for-your-face-shape/'],
 treatwell:['Treatwell · Cortes para cara alargada','https://www.treatwell.es/in-the-glow/hombres-cortes-de-pelo-cara-alargada/'],
 bespoke:['Bespoke Unit · Cara alargada','https://bespokeunit.com/face-shapes/oblong/'],
 vou:['The VOU · Barba en cara alargada','https://thevou.com/blog/oblong-face-shape-men-beard-styles/'],
 entradas:['Stacker · Cortes con entradas, según barberos','https://stacker.com/stories/lifestyle/7-best-haircuts-receding-hairline-according-barbers'],
 linea:['Gentleman’s Journal · La línea del cuello','https://www.thegentlemansjournal.com/article/how-to-shape-a-beard-neckline/'],
 canas:['Gentleman’s Journal · Llevar bien las canas','https://thegentlemansjournal.com/article/gentlemans-guide-going-grey-gracefully'],
 canasAom:['The Art of Manliness · Las canas','https://www.artofmanliness.com/style/grooming/how-to-deal-with-going-gray/'],
 piel:['Academia Americana de Dermatología · Cuidar la barba','https://www.aad.org/public/everyday-care/skin-care-secrets/face/healthy-beard']
}
const rasgos33={
 cara:['Forma de la cara',{alargada:'Alargada',ovalada:'Ovalada',redonda:'Redonda',cuadrada:'Cuadrada'}],
 pelo:['Tipo de pelo',{liso:'Liso',ondulado:'Ondulado',rizado:'Rizado'}],
 entradas:['Entradas',{no:'No tengo',leves:'Leves',marcadas:'Marcadas o poco pelo'}],
 barba:['Cómo crece la barba',{cerrada:'Cerrada',huecos:'Con huecos'}]
}
// Encaje por forma de cara, en el orden alargada, ovalada, redonda y cuadrada. 2 favorece, 1 depende, 0 mejor evitarlo.
// Nombre, encaje, cómo es, qué efecto hace, cómo pedirlo y fuentes.
const cortes33={
 flequillo:['Corto con textura y flequillo',[2,1,1,2],'Corto y algo despeinado, con el pelo de delante caído sobre la frente.','El flequillo tapa parte de la frente, así que la cara se ve más corta. El despeinado da volumen a los lados sin sumar altura.','«Arriba unos 4 o 5 cm en mechones desiguales, el flequillo hacia delante o ladeado y los lados a tijera, sin rapar».',['alargada','aom','treatwell']],
 raya:['Raya al lado con volumen',[2,2,2,2],'El clásico peinado hacia un lado, con los lados cortos pero con volumen.','La diagonal del peinado rompe la línea vertical de la cara. Funciona si el volumen va hacia el lado y no hacia arriba.','«Raya al lado, arriba largo medio y los lados a tijera. Que no quede alto».',['alargada','aom','treatwell']],
 tijera:['Clásico a tijera',[2,2,1,2],'Largo parecido arriba y a los lados, todo cortado con tijera y sin saltos.','Conserva algo de pelo sobre las orejas y eso añade anchura. Es el corte más fácil de mantener entre visitas.','«Todo a tijera, natural, con las orejas despejadas y los lados sin apurar».',['bespoke','aom']],
 rapado:['Rapado uniforme',[1,2,1,2],'Todo muy corto y al mismo largo, con máquina.','Deja la forma de la cabeza a la vista. No suma altura, aunque tampoco anchura a los lados.','«Máquina al mismo número por toda la cabeza, del 3 al 5, con las patillas difuminadas».',['treatwell','formas','entradas']],
 melena:['Media melena con capas',[1,2,1,1],'Pelo hasta la mandíbula o algo más, cortado a distintos largos para que tenga movimiento.','Con volumen a los lados equilibra. Si cae liso y pegado a la cara, la alarga.','«Quiero dejarlo crecer con capas que le den volumen a los lados».',['treatwell','alargada']],
 tupe:['Tupé alto',[0,2,2,2],'Lados cortos y mucho volumen de pie sobre la frente.','Suma centímetros por arriba. Estiliza una cara redonda y alarga la que ya es larga.','«Lados cortos y arriba largo para levantarlo con secador».',['alargada','formas','aom']],
 atras:['Peinado hacia atrás',[0,2,1,2],'Todo el pelo peinado hacia la nuca, a menudo con brillo.','Despeja la frente entera y la cara se ve más larga. También deja las entradas al descubierto.','«Arriba largo, para peinarlo hacia atrás, y los lados cortos sin rapar».',['alargada','aom','entradas']],
 degradado:['Lados rapados y arriba largo',[0,2,2,2],'Los lados se rapan muy altos y se deja bastante largo arriba.','Quita anchura justo a los lados, por eso estrecha y alarga la cabeza.','«Degradado alto, casi a cero en los lados, y arriba largo».',['aom','formas','bespoke']]
}
const barbas33={
 tres:['Barba de tres días',[2,2,1,2],'Entre 2 y 4 mm por igual en toda la cara.','Marca la mandíbula sin cambiar el largo de la cara.','Pasa la máquina cada dos o tres días. A partir de una semana deja de parecer intencionada.',['alargada','formas']],
 corta:['Barba corta y perfilada',[2,2,2,2],'Hasta 10 mm, con la mejilla y el cuello bien definidos.','Llena los lados de la cara. El mentón debe quedar igual o más corto que las mejillas.','«Mismo largo en mejillas y mentón, y que no acabe en punta».',['alargada','vou','bespoke']],
 circulo:['Perilla con bigote',[1,2,1,1],'Bigote y barba unidos alrededor de la boca, con las mejillas afeitadas.','Lleva la atención al centro de la cara. Con el contorno redondeado y corto no la alarga.','Mantén el contorno redondeado y no más ancho que la boca.',['alargada','bespoke']],
 bigote:['Bigote con cuerpo',[1,2,1,1],'Bigote que llega a las comisuras o las pasa un poco.','Dibuja una línea horizontal en mitad de la cara. Uno pequeño se pierde si la cara es grande.','Déjalo algo más ancho que la boca. Con barba de tres días queda menos llamativo.',['bespoke']],
 afeitado:['Afeitado completo',[1,2,1,2],'Sin barba ni bigote.','Enseña la forma real de la mandíbula y del mentón. No corrige nada, pero tampoco alarga.','Afeita a favor del pelo, al final de la ducha, y pon crema después.',['formas','piel']],
 completa:['Barba larga',[0,2,2,1],'Varios centímetros por debajo del mentón.','Prolonga la cara hacia abajo. En una redonda estiliza y en una larga suma lo que sobra.','Si te gusta poblada, deja el volumen en las mejillas y recorta la parte de abajo.',['alargada','formas','aom']],
 perilla:['Perilla sin bigote',[0,1,1,1],'Barba solo en el mentón.','Concentra todo el peso abajo y señala el punto más bajo de la cara.','Si te gusta la perilla, únela al bigote y mantenla corta.',['alargada']]
}
const cuidados33=[
 ['cuello','La línea del cuello','Es donde acaba la barba por abajo. Va uno o dos dedos por encima de la nuez y sube en curva suave hacia las orejas. Si la subes hasta la mandíbula, la barba parece posada en el mentón y se pierde la sombra que define la cara.',['linea','vou']],
 ['mejilla','La línea de la mejilla','Quita solo los pelos sueltos de arriba. Si la bajas mucho, la barba se estrecha y deja de dar anchura.',['vou']],
 ['patillas','Las patillas','Son el puente entre el pelo y la barba. Pide que las difuminen para que no haya un corte brusco. Con algo de volumen, ensanchan la cara a la altura de los pómulos.',['bespoke','vou']],
 ['canas','Las canas','El pelo cano suele ser más seco y áspero. Un corte con capas mezcla mejor las canas con el pelo oscuro. Si amarillean, un champú violeta una vez por semana ayuda. Usa poca cera, porque las deja con aspecto graso. El tinte obliga a retocar cada pocas semanas.',['canas','canasAom']],
 ['piel','La piel de debajo','Lava la barba a diario con un limpiador suave y pon crema después, con la piel algo húmeda. Con la barba muy corta, que la crema lleve protección solar de 30 o más. Si la piel es sensible, mejor todo sin perfume.',['piel']]
]
const notas33={
 cortes:{
  entradas:{leves:{flequillo:[0,'El flequillo disimula unas entradas leves.'],atras:[-1,'Deja las entradas a la vista.'],tupe:[-1,'Al levantar el pelo se ven más las entradas.']},
   marcadas:{flequillo:[0,'Muy corto y hacia delante cubre las entradas. Necesita algo de pelo en la parte frontal.'],rapado:[1,'Iguala las zonas con más y menos pelo.'],raya:[-1,'Marcar mucho la raya puede acentuar las entradas. No cruces el pelo para taparlas.'],atras:[-2,'Deja las entradas del todo a la vista.'],tupe:[-2,'Pide mucho pelo delante y subraya las entradas.'],melena:[-1,'El largo hace más visible la falta de densidad.']}},
  pelo:{liso:{flequillo:[0,'Con pelo liso, un poco de cera mate da la textura.'],melena:[-1,'El pelo liso tiende a caer pegado a la cara.']},
   ondulado:{flequillo:[0,'La onda ya da la textura.'],melena:[0,'La onda da el volumen lateral que busca este corte.']},
   rizado:{flequillo:[0,'El rizo encoge al secarse. Pide el flequillo algo más largo.'],tijera:[0,'Con rizo, pide que controle el volumen de arriba.'],raya:[0,'El rizo no se queda en la raya con facilidad. Márcala con el pelo húmedo.'],atras:[-1,'El rizo cuesta mantenerlo peinado hacia atrás.']}}
 },
 barbas:{barba:{huecos:{tres:[0,'Es la opción que mejor convive con los huecos.'],corta:[-1,'Los huecos se notan más al crecer. Prueba primero entre 3 y 5 mm.'],completa:[-1,'Las mejillas con huecos no dan volumen y todo el peso queda abajo.'],circulo:[0,'Sirve si los huecos están en las mejillas.']}}}
}
const leerRasgos33=()=>{
 const v={cara:perfil.textos['rasgo.cara'],...objeto(read('pelo',{}))}
 return Object.fromEntries(Object.entries(rasgos33).map(([k,[,op]])=>[k,Object.hasOwn(op,v[k])?v[k]:'']))
}
function encaje33(tipo,id,r){
 const col=Object.keys(rasgos33.cara[1]).indexOf(r.cara),notas=[]
 let n=col<0?null:(tipo==='cortes'?cortes33:barbas33)[id][1][col]
 for(const [k,op] of Object.entries(notas33[tipo])){
  const a=op[r[k]]?.[id]
  if(a){notas.push(a[1]);if(n!==null)n=Math.max(0,Math.min(2,n+a[0]))}
 }
 return {n,notas}
}
// Dibujos. Todos comparten la misma cara para que solo cambie el pelo o la barba.
const cara33='M34 52C34 30 86 30 86 52L85.500 78C85 97 72 116 60 116S35 97 34.500 78Z'
const pelo33={
 tijera:'<path class="pelo33" d="M34.500 74L30 66C25 34 38 15 61 15S95 34 90 66L85.500 74C87 60 84 50 79 44 68 47 52 46 42 42 36 50 33 60 34.500 74Z"/><path class="mecha33" d="M42 42C46 32 54 26 64 25M54 45C58 35 66 30 76 31"/>',
 flequillo:'<path class="pelo33" d="M34.500 74L29 66C24 36 36 18 60 18S96 36 91 66L85.500 74C86.500 64 85.500 56 82 48 82 54 79 57 75 58 76 55 76 53 75 51 73 56 69 59 64 60 65 57 65 55 64 52 61 57 56 59 51 59 52 56 53 54 52 51 49 55 45 57 41 56 42 54 42 51 41 48 35 55 33.500 64 34.500 74Z"/><path class="mecha33" d="M46 50C46 41 51 33 58 28M58 51C58 42 63 35 71 31M70 51C71 44 75 39 81 37"/>',
 raya:'<path class="pelo33" d="M34.500 74L30 66C25 44 31 27 44 22 62 11 92 17 92.500 44 92.500 54 91 60 90 66L85.500 74C87 63 86 56 83 50 69 52 54 46 47 37 38 43 33 58 34.500 74Z"/><path class="raya33" d="M47 36C45 32 44 28 44 23"/><path class="mecha33" d="M50 32C60 40 73 43 86 44M51 25C63 32 77 35 89 37"/>',
 rapado:'<path class="corto33" d="M34.500 72L32.500 62C30 36 40 23 60 23S90 36 87.500 62L85.500 72C86 58 83 48 77 43 67 39 53 39 43 43 37 48 34 58 34.500 72Z"/>',
 melena:'<path class="pelo33" d="M60 16C35 15 26 36 27 60 28 76 21 88 26 102 32 106 38 104 40 98 35 88 33 70 36 56 44 51 56 44 60 34 64 44 76 51 84 56 87 70 85 88 80 98 82 104 88 106 94 102 99 88 92 76 93 60 94 36 85 15 60 16Z"/><path class="raya33" d="M60 34V18"/><path class="mecha33" d="M52 25C38 34 31 52 32 72M68 25C82 34 89 52 88 72M30 82C28 90 28 94 30 99M90 82C92 90 92 94 90 99"/>',
 tupe:'<path class="corto33" d="M34.500 72L32 62C31 50 33 42 38 36H82C87 42 89 50 88 62L85.500 72C86 58 84 50 79 43H41C36 50 34 58 34.500 72Z"/><path class="pelo33" d="M37 47C29 32 32 14 49 9 66 0 91 5 90 25 90 34 87 42 83 47 78 40 70 38 60 38S43 40 37 47Z"/><path class="mecha33" d="M43 38C39 26 47 17 60 15M52 35C49 27 57 20 71 18M63 34C62 28 69 23 81 24M74 35C74 31 78 29 85 31"/>',
 atras:'<path class="pelo33" d="M34.500 72L32 62C29 34 40 18 60 18S91 34 88 62L85.500 72C86 56 82 45 76 39 66 34 54 34 44 39 38 45 34 56 34.500 72Z"/><path class="mecha33" d="M46 38C46 30 49 24 53 20M55 36C55 29 57 23 59 19M65 36C65 29 63 23 61 19M74 38C74 30 71 24 67 20M37 52C36 42 38 34 42 28M83 52C84 42 82 34 78 28"/>',
 degradado:'<path class="sombra33" d="M34.500 70L33 60C32 48 34 40 40 35H80C86 40 88 48 87 60L85.500 70C86 58 84 50 79 44H41C36 50 34 58 34.500 70Z"/><path class="pelo33" d="M38 45C32 32 35 18 50 14 67 8 88 15 85 34 84 39 83 42 81 45 74 41 67 45 58 43 50 41 44 41 38 45Z"/><path class="mecha33" d="M45 39C43 29 50 22 62 20M57 40C56 32 63 26 76 26M70 40C70 35 74 32 81 33"/>'
}
const barba33={
 tres:'<path class="sombra33" d="M34.300 68C37 82 43 87 49 88 55 84 65 84 71 88 77 87 83 82 85.700 68L85.500 78C85 97 72 116.500 60 116.500S35 97 34.500 78Z"/>',
 corta:'<path class="pelo33" d="M34 68C37 83 43 88 49 88.500 55 84 65 84 71 88.500 77 88 83 83 86 68L88 80C87.500 101 73 119 60 119S32.500 101 32 80Z"/>',
 circulo:'<path class="pelo33" d="M60 84.500C52 84 45 88 45.500 98 46 110 53 117.500 60 117.500S74 110 74.500 98C75 88 68 84 60 84.500Z"/>',
 bigote:'<path class="pelo33" d="M60 85C54 83 46 87 42.500 93 49 95 55 93.500 60 91 65 93.500 71 95 77.500 93 74 87 66 83 60 85Z"/>',
 afeitado:'',
 completa:'<path class="pelo33" d="M34 66C37 83 43 88 49 88.500 55 84 65 84 71 88.500 77 88 83 83 86 66L88.500 82C91 108 78 141 60 141S29 108 31.500 82Z"/><path class="mecha33" d="M44 104C46 116 50 126 54 132M76 104C74 116 70 126 66 132M60 112V134"/>',
 perilla:'<path class="pelo33" d="M52 103C56 101 64 101 68 103 70 111 66 121 60 121S50 111 52 103Z"/>'
}
function dibujo33(tipo,id){
 const c=tipo==='cortes',piel=c?'':barba33[id],labios='<path class="labio33" d="M53.500 96.500Q60 '+(c?'99':'98.500')+' 66.500 96.500"/>',claro=!c&&['corta','circulo','completa'].includes(id)
 return '<svg class="dibujo33" viewBox="14 0 92 144" role="img" aria-label="'+(c?cortes33:barbas33)[id][0]+'">'+
 '<path class="piel33" d="M47 104V122C44 130 30 132 18 136V144H102V136C90 132 76 130 73 122V104Z"/><path class="cuello33" d="M47 110C54 120 66 120 73 110V119C66 126 54 126 47 119Z"/>'+
 '<ellipse class="piel33" cx="32" cy="69" rx="4.500" ry="9"/><ellipse class="piel33" cx="88" cy="69" rx="4.500" ry="9"/><path class="piel33" d="'+cara33+'"/>'+piel+
 '<path class="rasgo33" d="M42 62Q48 58.500 54 61.500M66 61.500Q72 58.500 78 62"/><ellipse class="ojo33" cx="48.500" cy="68" rx="2.300" ry="2.600"/><ellipse class="ojo33" cx="71.500" cy="68" rx="2.300" ry="2.600"/><path class="nariz33" d="M61 68C61 74 64 78 64 81 63 83 59 83 57 82"/>'+
 (claro?'<ellipse class="boca33" cx="60" cy="96.500" rx="8" ry="3"/>':'')+labios+(c?pelo33[id]:pelo33.tijera)+'</svg>'
}
const etiqueta33=['Mejor evitarlo','Con matices','Te favorece']
function tarjeta33(tipo,id,r){
 const [nombre,,como,efecto,pedir,f]=(tipo==='cortes'?cortes33:barbas33)[id],{n,notas}=encaje33(tipo,id,r),mia=textoPerfil('pelo.'+id,'')
 return '<div class="sourceCard carta33"><div class="cabeza33">'+dibujo33(tipo,id)+'<div>'+(n===null?'':'<span class="encaje33 e'+n+'">'+etiqueta33[n]+'</span>')+'<h4>'+nombre+'</h4><p>'+como+'</p></div></div>'+
 '<p>'+efecto+'</p>'+notas.map(t=>'<p class="ajuste33">'+t+'</p>').join('')+(mia?'<p class="mia33"><b>Para ti.</b> '+mia+'</p>':'')+
 '<p><b>'+(pedir[0]==='«'?'Cómo pedirlo.':'Cómo llevarlo.')+'</b> '+pedir+'</p><details><summary>De dónde sale</summary><div class="fuentes30">'+f.map(enlace33).join('')+'</div></details></div>'
}
const enlace33=k=>'<a target="_blank" rel="noopener noreferrer" href="'+fuentes33[k][1]+'">'+fuentes33[k][0]+' ↗</a>'
function cartas33(tipo,r){
 const filas=Object.keys(tipo==='cortes'?cortes33:barbas33).map(id=>({id,n:encaje33(tipo,id,r).n}))
 return filas.sort((a,b)=>(b.n??0)-(a.n??0)).map(x=>tarjeta33(tipo,x.id,r)).join('')
}
function rasgo33(k,v){
 const r={...leerRasgos33(),[k]:v}
 if(!put('pelo',r))msg('No se pudo guardar en este navegador.')
 pintarPelo33(r);enlazar31($('pelo33'))
}
function pintarPelo33(r=leerRasgos33()){
 const faltan=Object.entries(rasgos33).filter(([k])=>!r[k]).map(([,[n]])=>n.toLowerCase())
 $('resultado33').innerHTML=(r.cara?'':'<p class="explain">Elige la forma de tu cara para ver qué te favorece y qué no.</p>')+
 (r.cara&&faltan.length?'<p class="explain">Para afinar los consejos falta indicar arriba: '+faltan.join(', ')+'.</p>':'')+
 '<h3>El corte de pelo</h3><div class="cartas33">'+cartas33('cortes',r)+'</div><h3>La barba</h3><div class="cartas33">'+cartas33('barbas',r)+'</div>'
}
function initPelo33(){
 const r=leerRasgos33()
 $('pelo33').innerHTML='<h2>Pelo y barba</h2><p>'+textoPerfil('pelo.intro','El pelo y la barba cambian las proporciones de la cara. Lo que añade altura la alarga y lo que añade volumen a los lados la ensancha. La idea es compensar, no copiar un corte de moda.')+'</p>'+
 '<div class="controls11 rasgos33">'+Object.entries(rasgos33).map(([k,[n,op]])=>'<label>'+n+'<select onchange="rasgo33(\''+k+'\',this.value)"><option value="">Sin indicar</option>'+Object.entries(op).map(([v,t])=>'<option value="'+v+'"'+(r[k]===v?' selected':'')+'>'+t+'</option>').join('')+'</select></label>').join('')+'</div>'+
 '<p><small>Tus respuestas se guardan solo en este navegador y cambian los consejos al momento.</small></p>'+
 '<details class="method11"><summary>Cómo saber qué forma tiene tu cara</summary><p>Ponte frente al espejo con el pelo apartado. <b>Alargada</b>, bastante más larga que ancha y con los lados casi rectos. <b>Ovalada</b>, algo más larga que ancha y con la mandíbula suave. <b>Redonda</b>, casi igual de larga que de ancha y sin ángulos. <b>Cuadrada</b>, parecida de largo y ancho, con la mandíbula marcada.</p></details>'+
 '<div id="resultado33"></div><h3>Los detalles que más se notan</h3><div class="grupo31">'+cuidados33.map(([id,t,x,f])=>{const mia=textoPerfil('pelo.'+id,'');return '<details class="regla30" open><summary>'+t+'</summary><p>'+x+'</p>'+(mia?'<p class="mia33"><b>Para ti.</b> '+mia+'</p>':'')+'<div class="fuentes30">'+f.map(enlace33).join('')+'</div></details>'}).join('')+'</div>'+
 '<p><small>Los dibujos son esquemas y muestran la forma, no cómo te quedaría a ti. Son orientaciones de barbería. La densidad del pelo, los remolinos y tu gusto también cuentan.</small></p>'
 pintarPelo33(r)
}
