// Mezclar colores: comprobador de dos tonos, ejemplos con muestras y reglas de color.
// Cada ejemplo es [tonos, si funciona, texto].
const ejemplos39={
 marinos:[[[1,28],0,'Dos telas lisas casi iguales'],[[1,30],1,'Uno bastante más claro'],[[1,0,1],1,'Con blanco en medio']],
 negroMarino:[[[28,6],0,'Marino que parece negro'],[[35,6],1,'Marino que se ve azul'],[[1,0,6],1,'Con blanco en medio']],
 marronNegro:[[[54,6],0,'Marrón casi negro'],[[14,6],1,'Camel con negro'],[[57,0,6],1,'Con blanco en medio']],
 contraste:[[[1,28],0,'Parecen medio traje'],[[1,3],1,'Marino con gris medio'],[[8,10],1,'Marengo con piedra']],
 denim:[[[30,22],0,'Lavados parecidos'],[[31,13],1,'Clara arriba, índigo abajo']],
 cuero:[[[6,53],0,'Uno negro y otro marrón'],[[12,66],1,'Dos marrones próximos'],[[6,6],1,'Negro con negro']],
 calzado:[[[8,53],0,'Marengo con marrón claro'],[[10,12],1,'Piedra con chocolate'],[[1,66],1,'Marino con marrón oscuro']],
 acentos:[[[5,2,15],0,'Tres colores compiten'],[[1,3,5],1,'Dos neutros y un burdeos']],
 tonal:[[[3,65],0,'Dos grises casi iguales'],[[1,30,7],1,'Tres azules bien separados']],
 luz:[[[6,64],0,'Negro nuevo con negro gastado'],[[6,3],1,'Un gris elegido a propósito']],
 panuelo:[[[5,5],0,'Corbata y pañuelo iguales'],[[5,0],1,'Corbata burdeos, pañuelo blanco']]
}
const muestras39=filas=>'<div class="muestras39">'+filas.map(([cs,bien,t])=>'<figure class="'+(bien?'bien39':'mal39')+'"><div>'+cs.map(c=>'<i style="background:'+tintas[c].hex+'" title="'+tintas[c].name+'"></i>').join('')+'</div><figcaption><b aria-label="'+(bien?'Funciona':'Mejor evitarlo')+'">'+(bien?'✓':'✕')+'</b> '+t+'</figcaption></figure>').join('')+'</div>'
const marrones39=[12,14,53,54,55,57,66,67,68,69]
const paleta39=[1,13,28,35,30,7,27,4,0,10,20,3,8,6,64,2,11,5,14,53,12,54,15,19]
const dudas39=[[1,35,'Dos marinos'],[1,6,'Marino con negro'],[14,6,'Marrón con negro'],[1,3,'Marino con gris'],[1,12,'Marino con marrón'],[2,5,'Verde con burdeos']]
let mezcla39=[1,35]
// Devuelve nivel, titular, explicación y la regla que lo respalda.
function veredicto39(a,b){
 const azul=c=>tintas[c].f==='A'&&lightness[c]<28,negro=c=>black22.includes(c),marron=c=>marrones39.includes(c),neutro=c=>tintas[c].f==='N'||[1,10,13,28,35,58].includes(c)||marron(c)
 const d=distancia30(a,b),luz=Math.abs(lightness[a]-lightness[b]),par=(f,g)=>f(a)&&g(b)||f(b)&&g(a)
 if(a===b)return ['e1','Es el mismo color','En un traje es lo que toca. En dos prendas sueltas, cambia la textura o separa las dos con algo claro.','tonal']
 if(negro(a)&&negro(b))return ['e1','Dos negros distintos','A la luz del día se nota si uno está más gastado. Compáralos en la ventana o cambia uno por gris.','luz']
 if(par(azul,negro))return d<13?['e1','Se confunden','Ese marino es tan oscuro que parece negro. Elige uno más azul o pon algo claro en medio.','negroMarino']:['e2','Sí, se distinguen','El marino se ve azul al lado del negro. Con una camiseta blanca en medio queda aún más claro.','negroMarino']
 if(par(marron,negro))return luz<12?['e1','Se confunden','Ese marrón es casi negro y la mezcla parece un descuido. Mejor uno más claro.','marronNegro']:['e2','Sí, en la ropa','El marrón se ve marrón y parece elegido. En cinturón y zapatos no los mezcles.','marronNegro']
 if(azul(a)&&azul(b))return d<20?['e1','Solo si cambia la tela','Son dos marinos parecidos. Con dos telas lisas parece un error. Con punto y vaquero, o con blanco en medio, funcionan.','marinos']:['e2','Sí, se nota la diferencia','Son dos azules oscuros, pero se distinguen a primera vista.','marinos']
 if(d<13)return ['e1','Casi iguales','Se parecen sin coincidir. Cambia la textura o aclara uno de los dos.','contraste']
 if(accent(a)&&accent(b)&&tintas[a].f!==tintas[b].f)return ['e1','Dos protagonistas','Los dos piden atención. Deja uno en grande y el otro en un detalle, con un neutro que los separe.','acentos']
 if(tintas[a].f===tintas[b].f&&tintas[a].f!=='N')return luz>=18?['e2','Sí, tono sobre tono','Son de la misma familia y se separan bien en claridad.','tonal']:['e1','Con textura','Son de la misma familia y casi igual de oscuros. Que cambie el tejido.','tonal']
 if(neutro(a)||neutro(b))return luz>=14||d>=26?['e2','Sí, combinan bien','Al menos uno es neutro y deja que el otro se luzca.','acentos']:['e1','Muy próximos','De lejos se confunden. Separa más la claridad o cambia la textura.','contraste']
 return luz>=18?['e2','Sí, se distinguen','Uno claro y otro oscuro se leen bien. Completa con un neutro.','acentos']:['e1','Con un neutro en medio','Tienen una fuerza parecida. Una camiseta blanca o un gris los ordena.','acentos']
}
function elegirMezcla39(lado,c){mezcla39[lado]=c;pintarMezcla39();document.querySelector('#mezcla39 [data-c="'+lado+'-'+c+'"]')?.focus({preventScroll:true})}
function dudaMezcla39(a,b){mezcla39=[a,b];pintarMezcla39()}
const conjuntoMezcla39=()=>{const x=Array(14).fill(null);[[0,10,mezcla39[0]],[1,41,mezcla39[1]],[2,62,12]].forEach(([k,m,c])=>x[k]=tintID(m,c));return x}
function pintarMezcla39(){
 const [a,b]=mezcla39,[nivel,titular,texto,regla]=veredicto39(a,b),fila=lado=>'<div class="tira39" role="group" aria-label="Color '+(lado?'de abajo':'de arriba')+'">'+paleta39.map(c=>'<button data-c="'+lado+'-'+c+'" aria-pressed="'+(mezcla39[lado]===c)+'" aria-label="'+tintas[c].name+'" title="'+tintas[c].name+'" onclick="elegirMezcla39('+lado+','+c+')"><i style="background:'+tintas[c].hex+'"></i></button>').join('')+'</div>'
 $('mezcla39').innerHTML='<div class="figurin39"><span>'+photo(tintID(10,a),true)+'</span><span>'+photo(tintID(41,b),true)+'</span></div><div><div class="eyebrow">Comprobador</div><h3>¿Estos dos van juntos?</h3><div class="chips35">'+dudas39.map(([x,y,n])=>'<button aria-pressed="'+(x===a&&y===b)+'" onclick="dudaMezcla39('+x+','+y+')">'+n+'</button>').join('')+'</div>'+
 '<p class="paso35">Arriba · '+tintas[a].name+'</p>'+fila(0)+'<p class="paso35">Abajo · '+tintas[b].name+'</p>'+fila(1)+
 '<div class="veredicto35 '+nivel+'" aria-live="polite"><b>'+titular+'.</b> '+texto+' <button class="porque30" onclick="goGuide(\'r39-'+regla+'\')">Ver la regla</button></div><button class="second" onclick="ponerConjunto30(conjuntoMezcla39(),occasion,season)">Llevarlos al Probador</button></div>'
}
function initMezclar39(){
 $('mezclar39').innerHTML='<h2>Mezclar colores</h2><p>Elige dos colores y mira si van juntos. Debajo están las dudas más habituales, con ejemplos.</p><div class="mezclador39" id="mezcla39"></div>'+
 '<div class="tema39" data-s39="Reglas de color"><h3>Las dudas de siempre</h3><p>¿Dos marinos? ¿Marrón con negro? ¿El cinturón, como los zapatos? Mira qué evitar y qué funciona.</p><div class="reglas39">'+deTema39('Color').map(tarjeta39).join('')+'</div></div><p><small>Las muestras son orientativas, porque cada pantalla cambia el color. Lo que decide es la prenda a la luz del día. El resumen y el criterio final son de la aplicación.</small></p>'
 pintarMezcla39()
}
