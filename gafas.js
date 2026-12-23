// Gafas. Encaje por forma de cara en el orden de pelo.js: alargada, ovalada, redonda y cuadrada.
const M35={
 lente:{
  cuadrada:'M38.500 61H56Q58.500 61 58 64L57 75Q56.500 79.500 52 79.500H43Q38.500 79.500 38 75L37 64Q36.500 61 38.500 61Z',
  panto:'M38 65Q38 60.500 47.500 60.500T57.500 65C57.500 74 53 79 47.500 79S38 74 38 65Z',
  redonda:'M47.500 60A9.500 9.500 0 1 1 47.400 60Z',
  rectangular:'M38 64H56.500Q58 64 57.700 66L57 72.500Q56.700 74 55 74H40Q38.300 74 38 72.500L37 66Q36.700 64 38 64Z',
  aviador:'M39 61H53Q57.500 61 57.500 64.500C57 72 53 80 46.500 80.500S37 72 37 64Q37 61 39 61Z',
  media:'M37.500 62H57.500V67C57.500 74.500 53 78 47.500 78S37.500 74.500 37.500 67Z',
  aire:'M38 65Q38 62 42 62H53Q57 62 57 65.500C57 73 52 76.500 47.500 76.500S38 73 38 65Z'
 }
}
const monturas35={
 cuadrada:['Cuadrada alta',[2,2,2,0],'De acetato, con altura y esquinas algo suaves.','Las esquinas y el grosor dan anchura, y la altura ocupa parte de una cara larga.',['gafasLargo','gafasEsLargo','gafasForma'],3],
 media:['Con la parte de arriba marcada',[2,2,1,1],'Barra oscura en las cejas y aro fino abajo.','Dibuja una línea horizontal a la altura de los ojos. Ensancha arriba y no carga abajo.',['gafasLargo','gafasForma'],1.2],
 aviador:['Aviador',[2,2,1,1],'Lente en gota, más ancha arriba, de metal fino.','Llena la mitad superior de la cara. Mejor de tamaño medio para que no toque la mejilla.',['gafasLargo'],1.3],
 panto:['Panto, redondeada con altura',[1,2,1,2],'Casi redonda por abajo y más plana por arriba.','Es la forma clásica de aire intelectual. En cara larga funciona si es grande y con grosor.',['gafasForma','gafasEs'],2.6],
 redonda:['Redonda',[1,2,0,2],'Círculo completo, de metal o acetato.','Suaviza una mandíbula marcada. En una cara redonda repite la forma y en una larga, si es pequeña, se pierde.',['gafasForma','gafasEs'],1.8],
 aire:['Al aire, sin montura',[1,2,1,1],'Solo la lente, el puente y las varillas.','Casi desaparece. No corrige nada y tampoco estorba. En cara larga, las guías no se ponen de acuerdo.',['gafasEsLargo','gafasLargo'],.7],
 rectangular:['Rectangular y estrecha',[0,2,2,1],'Muy apaisada y con poca altura.','Alarga. Va bien si la cara es ancha y corta, y mal si ya es larga.',['gafasLargo','gafasForma'],2.4]
}
const coloresGafa35={negro:['Negro','#1c1c1c'],carey:['Carey oscuro','#5b3420'],gris:['Gris translúcido','#8b939a'],marino:['Azul marino','#1f3558'],plata:['Metal plateado','#8d9499'],oro:['Metal dorado','#b08a3e']}
let gafa35='',colorGafa35='carey',sol35=false
function dibujoGafa35(id,color=colorGafa35,sol=false){
 const [n,,,,,grueso]=monturas35[id],c=coloresGafa35[color][1],l=M35.lente[id]
 const lado='<path d="'+l+'" style="fill:'+(sol?'#26332e':'#dfeef4')+';fill-opacity:'+(sol?.88:.34)+';stroke:'+c+';stroke-width:'+grueso+'"/>'+(id==='media'?'<path d="M36.500 61.500H58" style="stroke:'+c+';stroke-width:4;fill:none"/>':'')+'<path d="M37.500 65 32 66.500" style="stroke:'+c+';stroke-width:'+Math.max(1.3,grueso*.8)+';fill:none"/>'
 const puente='<path d="M57.500 65.500Q60 63.500 62.500 65.500" style="stroke:'+c+';stroke-width:'+Math.max(1.3,grueso*.8)+';fill:none"/>'+(id==='aviador'?'<path d="M54 61H66" style="stroke:'+c+';stroke-width:1.2;fill:none"/>':'')
 return dibujo33('cortes','raya').replace(/aria-label="[^"]*"/,'aria-label="'+n+' en '+coloresGafa35[color][0].toLowerCase()+'"').replace('</svg>','<g transform="translate(0 '+({media:.5,rectangular:0}[id]??2)+')">'+lado+'<g transform="translate(120 0) scale(-1 1)">'+lado+'</g>'+puente+'</g></svg>')
}
function verGafa35(id){gafa35=id;pintarGafas35()}
function tenirGafa35(c){colorGafa35=c;pintarGafas35()}
function solGafa35(v){sol35=v;pintarGafas35()}
function caraGafa35(v){rasgo33('cara',v);$('pelo33').querySelector('.rasgos33 select').value=v;gafa35='';pintarGafas35()}
function pintarGafas35(){
 const cara=leerRasgos33().cara,col=Object.keys(rasgos33.cara[1]).indexOf(cara)
 const filas=Object.keys(monturas35).sort((a,b)=>col<0?0:monturas35[b][1][col]-monturas35[a][1][col]),id=gafa35||filas[0]
 const [nombre,enc,como,efecto,f]=monturas35[id],e=k=>col<0?'':'<span class="encaje33 e'+monturas35[k][1][col]+'">'+etiqueta33[monturas35[k][1][col]]+'</span>'
 repintar35('gafas35','<div class="controls11 dos35"><label>Forma de tu cara<select onchange="caraGafa35(this.value)"><option value="">Sin indicar</option>'+Object.entries(rasgos33.cara[1]).map(([k,n])=>'<option value="'+k+'" '+(k===cara?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'+
 '<div class="probador35"><div class="cara35">'+dibujoGafa35(id,colorGafa35,sol35)+'</div><div>'+e(id)+'<h4>'+nombre+'</h4><p>'+como+'</p><p>'+efecto+'</p>'+mio35('gafas.'+id)+'<div class="chips35">'+Object.entries(coloresGafa35).map(([k,[n,c]])=>'<button aria-pressed="'+(k===colorGafa35)+'" onclick="tenirGafa35(\''+k+'\')"><i style="background:'+c+'"></i>'+n+'</button>').join('')+'</div><label class="extras"><input type="checkbox" onchange="solGafa35(this.checked)" '+(sol35?'checked':'')+'> Con lente de sol</label>'+enlaces35(f)+'</div></div>'+
 '<div class="monturas35">'+filas.map(k=>'<button aria-pressed="'+(k===id)+'" onclick="verGafa35(\''+k+'\')">'+dibujoGafa35(k,colorGafa35,sol35)+'<b>'+monturas35[k][0]+'</b>'+e(k)+'</button>').join('')+'</div>')
}
const ajusteGafa35=[
 ['Cejas','Asoman por encima o coinciden con el borde. Tapadas, pierdes expresión.'],
 ['Pupilas','Quedan cerca del centro de cada lente, un poco hacia dentro.'],
 ['Mejillas','Sonríe. Si la montura sube, es grande o apoya demasiado bajo.'],
 ['Nariz','Descansa sin marcar. Agacha la cabeza y comprueba que no se caen.'],
 ['Ancho','La montura mide casi lo mismo que tu cara. Las varillas no se abren ni aprietan la sien.']
]
function gafas35(){
 return mio35('gafas')+
 bloque35('probador','Prueba una montura','probador montura cara gafas graduadas forma probar carey aviador','<p>Toca una montura y un color. La cara es un esquema y siempre es la misma, así que fíjate en la forma y no en el parecido.</p><div id="gafas35"></div>')+
 '<div class="dos35">'+bloque35('medidas','Los tres números de la varilla','talla gafas calibre puente varilla numeros','<svg class="regla35" viewBox="0 0 240 104" role="img" aria-label="Medidas de una montura"><path d="M22 34H92Q98 34 97 42L93 66Q91 76 82 76H34Q24 76 22 66L17 42Q16 34 22 34ZM138 34H208Q214 34 213 42L208 66Q206 76 196 76H148Q139 76 137 66L133 42Q132 34 138 34ZM97 44Q115 34 133 44"/><path class="cota31" d="M18 20H96M18 15V25M96 15V25M99 58H131M99 53V63M131 53V63"/><path d="M212 40 232 36M232 36V60"/><text x="57" y="13">52</text><text x="115" y="72">18</text><text x="222" y="78">145</text></svg><p><b>52 □ 18 · 145.</b> Ancho de la lente, puente y largo de la varilla, en milímetros. Lo normal va de 40 a 60, de 14 a 24 y de 120 a 150.</p><p>Si tienes unas que te quedan bien, copia sus números y busca parecidos. Dos monturas con las mismas cifras pueden sentar distinto, así que pruébatelas igual.</p>'+enlaces35(['gafasMedida','gafasWP']))+
 bloque35('ajuste','Cinco comprobaciones','ajuste gafas nariz mejilla cejas','<ol class="pasos35">'+ajusteGafa35.map(([t,x])=>'<li><b>'+t+'.</b> '+x+'</li>').join('')+'</ol>'+enlaces35(['gafasWP','gafasEsLargo','gafasLargo']))+'</div>'+
 '<div class="dos35">'+bloque35('colorgafa','Qué color de montura','color montura carey negro transparente','<p><b>Colores fríos.</b> Negro, plateado, gris azulado, azul y carey oscuro.</p><p><b>Colores cálidos.</b> Dorado, cobre, camel y carey rubio.</p><p>Si tienes el pelo oscuro y la piel clara, el negro grueso marca mucho. El carey oscuro y el gris translúcido hacen el mismo papel con más suavidad.</p><p>Si solo tienes unas, que el tono sirva también para un traje. Si tienes dos, unas discretas y otras con más carácter.</p>'+mio35('gafas.color')+enlaces35(['gafasForma','gafasWP']))+
 bloque35('sol','Gafas de sol','sol uv categoria conducir filtro lente','<div class="filtros35">'+[['0','#f4f4ee','Estética'],['1','#d6d9cf','Nublado'],['2','#a3aa9d','Sol suave'],['3','#59645a','Verano'],['4','#1d2420','Nieve y alta montaña']].map(([n,c,t])=>'<span><i style="background:'+c+'"></i><b>'+n+'</b>'+t+'</span>').join('')+'</div><p>El número indica lo oscura que es la lente, no cuánto protege. Lo que cuida el ojo es el filtro UV, así que compra gafas homologadas.</p><p>Para conducir de día, categoría 2 o 3. La 4 está prohibida al volante y ninguna sirve de noche.</p>'+enlaces35(['solConsumer','solRace']))+'</div>'
}
