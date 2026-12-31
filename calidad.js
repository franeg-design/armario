// Reconocer la calidad: revisión por prenda, señales a la vista, etiqueta de composición, lo que no garantiza nada y segunda mano.
// Cada punto: dónde mirar, buena señal y mala señal.
const revisiones52={
 camisa:['Camisa',21,[
  ['Costuras','Puntadas pequeñas, rectas y muy juntas.','Hilos sueltos o tela fruncida junto a la costura.'],
  ['Botones','Firmes, con el ojal tupido y sin pelos.','Bailan al tocarlos o el ojal se deshilacha.'],
  ['Cuello y puños','Lisos y con cuerpo al doblarlos.','Burbujas o arrugas entre las dos capas.'],
  ['Tela a contraluz','Densa y regular.','Se transparenta o se ven zonas más finas.'],
  ['Dibujo','Rayas y cuadros coinciden en el bolsillo y en la abotonadura.','Las líneas se cortan o se tuercen.']]],
 punto:['Jersey',87,[
  ['Estira el puño','Vuelve a su sitio al soltarlo.','Se queda abierto.'],
  ['Punto a contraluz','Tupido y parejo.','Huecos o hilos más gruesos que otros.'],
  ['Frota un poco','Queda igual.','Sale pelusa enseguida. Hará bolitas.'],
  ['Costura del hombro','Plana y sin tirones. Mejor si lleva una cinta por dentro.','Gruesa, torcida o con hilos.'],
  ['Etiqueta','Casi todo lana o algodón.','Mucho acrílico a precio de lana.']]],
 americana:['Americana',56,[
  ['Hombro y espalda','Cae lisa desde el hombro.','Arrugas bajo el cuello aunque sea tu talla.'],
  ['Solapa','Se enrolla con suavidad.','Plana como un cartón o con burbujas.'],
  ['Pellizca bajo el botón','Notas una capa suelta entre la tela y el forro. Es entretela cosida.','Todo está pegado. Dura menos, pero es lo normal en precios bajos.'],
  ['Dibujo','Coincide en bolsillos, espalda y mangas.','Se corta en la costura.'],
  ['Forro','Cosido con algo de holgura, sin tirar.','Tenso, o asoma por el bajo.']]],
 pantalon:['Pantalón',45,[
  ['Bajo y costuras','Tela de sobra por dentro para poder arreglarlo.','Cortado al ras. No se podrá sacar.'],
  ['Arruga un trozo en la mano','Se alisa en unos segundos.','Se queda marcado. En lino es normal.'],
  ['Bolsillos','De algodón firme.','Finos como papel. Las llaves los rompen.'],
  ['Cremallera','Sube suave y queda plana.','Se engancha o hace ondas.'],
  ['Siéntate','No tira ni se abre.','Se clava o se abren los bolsillos.']]],
 zapato:['Zapato',65,[
  ['Dóblalo por debajo de los cordones','Arrugas finas y pequeñas.','Pliegues gruesos o grietas.'],
  ['La piel','Se ven poros y algún matiz.','Lisa y brillante como plástico. Suele ir lijada y pintada.'],
  ['La suela','Cosida. Las puntadas de arriba coinciden con las de abajo. En algunos buenos zapatos la costura solo se ve por dentro.','Solo pegada, o un cosido de adorno que no llega abajo.'],
  ['Por dentro','Forro y plantilla de piel.','Tejido o espuma que se despega.'],
  ['Póntelos','El talón no baila y no aprieta a lo ancho.','«Ya cederán». A lo largo no ceden.']]],
 abrigo:['Abrigo',58,[
  ['Peso y caída','Cae recto y vuelve a su sitio al moverlo.','Ligero, tieso o acartonado.'],
  ['Etiqueta','La lana es la mayor parte.','Mucho poliéster con precio de lana.'],
  ['Frota el paño','No suelta pelo.','Se levantan bolitas.'],
  ['Botones','Cosidos con un tallo de hilo, que deja sitio al paño.','Pegados a la tela. Tirarán al abrochar.'],
  ['Forro y bolsillos','Forro completo y bolsillos fuertes.','Costuras que ya se abren.']]]
}
let revisa52='camisa',pasa52=new Set()
function elegirRevision52(k){revisa52=k;pasa52=new Set();pintarRevision52()}
function pasar52(n){pasa52.has(n)?pasa52.delete(n):pasa52.add(n);veredicto52()}
function veredicto52(){
 const n=pasa52.size,[t,c]=n===5?['Está bien hecha. Decide por el corte y el color.','e2']:n>=3?['Correcta. Que el precio también lo sea.','e1']:n?['Por ahora le falta. Sigue mirando.','e0']:['Marca lo que cumpla.','']
 $('veredicto52').innerHTML='<p class="veredicto35 '+c+'"><b>'+n+' de 5.</b> '+t+'</p>'
}
function pintarRevision52(){
 const [n,m,filas]=revisiones52[revisa52]
 repintar35('revision52',chips35(Object.entries(revisiones52).map(([k,v])=>[k,v[0]]),revisa52,'elegirRevision52')+'<div class="revision52"><span class="foto35">'+photo(base52(m),true)+'</span><div><div class="filas52">'+filas.map(([d,b,x],k)=>'<label><input type="checkbox" onchange="pasar52('+k+')"><span><b>'+d+'</b><span><i class="si35">✓</i> '+b+'</span><span><i class="no50">✕</i> '+x+'</span></span></label>').join('')+'</div><div id="veredicto52" aria-live="polite"></div></div></div>')
 veredicto52()
}
// Señales dibujadas de cerca.
const tejidoC52='<rect x="0" y="0" width="160" height="100" fill="#cfdeea" stroke="none"/>',puntadas52=(d,hueco)=>'<path d="'+d+'" stroke="#33475c" stroke-width="2.200" stroke-dasharray="'+hueco+'" stroke-linecap="butt"/>'
const cuadros52=(dx,dy,clip)=>'<g clip-path="url(#'+clip+')" stroke="#33475c" stroke-width="2.600" opacity=".75">'+Array.from({length:12},(_,k)=>'<path d="M'+(k*18-18+dx)+' -10V120M-20 '+(k*18-18+dy)+'H180"/>').join('')+'</g>'
const bolsillo52=(dx,dy,id)=>svg46('160 100','<defs><clipPath id="a'+id+'"><rect width="160" height="100"/></clipPath><clipPath id="b'+id+'"><path d="M50 24H112V74L81 88 50 74Z"/></clipPath></defs><rect width="160" height="100" fill="#e9eef1" stroke="none"/>'+cuadros52(0,0,'a'+id)+'<path d="M50 24H112V74L81 88 50 74Z" fill="#e9eef1" stroke="none"/>'+cuadros52(dx,dy,'b'+id)+'<path d="M50 24H112V74L81 88 50 74Z" stroke-width="2"/>',dx?'Bolsillo con los cuadros cortados':'Bolsillo con los cuadros continuos')
const suela52=cosida=>svg46('160 100','<path class="cuero46" d="M10 10H92Q104 40 132 48 146 52 148 62H10Z"/><path d="M6 62H152V72H6Z" fill="#c79a6b"/><path class="goma46" d="M6 72H152V84H6Z"/>'+(cosida?'<path d="M12 67H148" stroke="#fff" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="butt"/>':'<path d="M10 72Q50 77 90 72T150 73" stroke="#e9c84a" stroke-width="3.500"/><path d="M110 72Q132 76 152 84" stroke="#fff" stroke-width="2"/>'),cosida?'Suela cosida':'Suela pegada que empieza a abrirse')
const senales52=[
 [svg46('160 100',tejidoC52+puntadas52('M0 42H160M0 54H160','5 2.500'),'Costura recta y tupida'),'Costura buena','Recta, con puntadas cortas y muy juntas. La tela queda plana.','e2'],
 [svg46('160 100',tejidoC52+puntadas52('M0 46Q20 38 40 48T80 46 120 50 160 44','11 7')+'<path d="M24 30q4 10 0 20M62 32q-4 10 1 24M104 30q5 12 0 26M136 32q-4 8 0 20M80 46q10 16 24 20" opacity=".7"/>','Costura floja y fruncida'),'Costura mala','Puntadas largas, tela fruncida e hilos sueltos.','e0'],
 [bolsillo52(0,0,1),'Dibujo que casa','Las líneas siguen del cuerpo al bolsillo. Gasta más tela y más tiempo.','e2'],
 [bolsillo52(8,7,2),'Dibujo cortado','Los cuadros saltan en la costura. Se ha hecho con prisa.','e0'],
 [suela52(true),'Suela cosida','Un zapatero puede cambiarla. Un buen par dura años.','e2'],
 [suela52(false),'Suela pegada','Normal en zapatillas y en zapatos baratos. Cuando se abre, casi nunca compensa arreglarla.','e1']
]
const fibras52=[
 ['Camisa','100 % algodón o lino. Una mezcla con poliéster se plancha menos, pero transpira peor.'],
 ['Jersey','Lana, cachemira o algodón. Un poco de nailon es aceptable si el resto es lana. El acrílico hace más bolitas.'],
 ['Pantalón','Lana o algodón, con un 1 o 2 % de elastano si lo quieres más cómodo. Con más, pierde la forma antes.'],
 ['Abrigo de paño','Que la lana sea la mayor parte. El resto suele ser poliamida, para que resista.'],
 ['Forro','Viscosa o cupro transpiran. El poliéster da más calor.'],
 ['Calcetín y ropa técnica','Aquí la fibra sintética es buena señal. Refuerza y seca rápido.']
]
const segunda52=['<b>Las zonas que sufren.</b> Axilas, cuello, puños, entrepierna y codos. Pide foto de cada una.','<b>A contraluz.</b> Los agujeritos de polilla en la lana no salen en las fotos normales.','<b>Medidas, no talla.</b> Pide pecho, hombro y largo en centímetros y compáralos con una prenda tuya.','<b>Etiquetas.</b> La de composición y la de marca. Con una marca cara, compara las dos con las de una original.','<b>Lo que sí tiene arreglo.</b> Un botón, un bajo o el forro. Lo que no, una mancha vieja en la axila, el hombro o la piel cuarteada.','<b>Lo que más compensa.</b> Abrigo de lana, americana, zapato bueno, cachemira y chaqueta encerada. Ropa interior, no.']
function calidadHoja52(){
 return mio35('calidad')+
 bloque35('revision','La revisión de dos minutos','calidad buena bien hecha revisar tienda costuras botones tela saber si es buena comprobar mirar fijarse camisa jersey americana pantalon zapato abrigo','<p>Elige la prenda y marca lo que cumpla. Los cinco puntos se miran con la prenda en la mano.</p><div id="revision52"></div>'+enlaces35(['calidadRM','calidadGG','calidadIT','calidadPT','calidadZapPS','calidadZapEG']))+
 bloque35('senales','Lo bueno y lo malo, de cerca','costura puntada dibujo cuadros rayas casar bolsillo suela cosida pegada goodyear blake','<div class="figuras46 tres46 senales52">'+senales52.map(s=>figura46(...s)).join('')+'</div>'+enlaces35(['calidadGG','calidadRM','zapatosMR']))+
 bloque35('composicion','Qué debe poner la etiqueta','etiqueta composicion tejido poliester acrilico algodon lana elastano viscosa porcentaje natural sintetico fibra','<div class="frases35">'+fibras52.map(([t,x])=>'<div><b>'+t+'</b><p>'+x+'</p></div>').join('')+'</div><p><small>Son orientaciones de la aplicación. Como regla general, Gentleman’s Gazette busca al menos un 80 % de fibra natural.</small></p>'+enlaces35(['calidadGG','calidadIT','jerseyFa']))+
 '<div class="dos35">'+bloque35('engano','Lo que no garantiza nada','precio caro marca pais italia suave blando super 120 logo engaña enganan rebajado',lista35(['<b>El precio.</b> Uno muy bajo en cachemira o piel sí es mala señal. Uno alto no es buena señal por sí solo.','<b>El país.</b> «Hecho en Italia» no dice cómo se ha hecho.','<b>Que sea muy suave.</b> A veces es un suavizante que se va en tres lavados. La buena lana puede ser algo seca al principio.','<b>«Super 120» o «Super 150».</b> Indica un hilo más fino, que además se gasta antes. Para diario, entre 100 y 120.','<b>Un logotipo grande.</b> Pagas el dibujo.'])+enlaces35(['calidadPT','calidadGG','superGG','calidadAr']))+
 bloque35('segundamano','Comprar de segunda mano','segunda mano vinted wallapop usada vintage humana ropa usada devolver garantia derechos tienda particular',lista35(segunda52)+'<div class="lado35 e1"><b>¿Puedes devolverlo?</b><p>Depende de quién venda. Una <b>empresa</b> da al menos un año de garantía y, si compras a distancia, 14 días para devolver sin motivo. Un <b>particular</b> no está obligado a ninguna de las dos cosas. Solo puedes reclamarle un defecto grave y oculto, y tienes seis meses. Paga dentro de la plataforma y guarda el anuncio.</p></div>'+enlaces35(['segundaCEC','segundaHola']))+'</div>'+
 '<p><button class="link" onclick="ir35(\'compra\')">¿Me lo compro?</button><button class="link" onclick="ir35(\'gastar\')">Dónde poner el dinero</button><button class="link" onclick="ir35(\'coste\')">¿Cara o barata?</button></p>'
}
