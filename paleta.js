// Nombre, muestra, familia, temperatura, rostro, pantalón, zapato, zapatilla, combinación, consejo.
const tintas=`Blanco puro|fafafa|N|n|8.5|8|4|10|1,5|Una camisa blanca ilumina el rostro bajo un punto oscuro y aporta un contraste limpio.
Azul marino|19273e|A|f|9.5|9.5|8|9|0,3|Mi primera opción entre los azules. Enmarca el rostro sin endurecer tanto la expresión como el negro.
Verde botella|193f33|V|n|9.5|7.5|6|7.5|0,8|Un verde profundo y fácil de combinar. Prueba un polo con chino gris.
Gris medio|848489|N|n|8|9.5|6.5|9|0,1|Puede quedar plano junto al rostro. Deja asomar una camiseta blanca.
Azul petróleo|125563|A|f|9|7.5|5.5|7|8,0|El matiz azulado aporta profundidad. Úsalo en un jersey sobre camisa blanca.
Burdeos|742036|R|f|8|8|8.5|9|8,1|El burdeos es más discreto que el rojo vivo. Me gusta en bufanda o punto fino.
Negro|191919|N|n|9|9.5|10|9|0,3|Mejor en acabado mate. Si endurece el rostro, abre el cuello con blanco. En Chelsea prolonga un pantalón oscuro.
Azul hielo|bfd3eb|A|f|8.5|7.5|4|7.5|1,8|Aporta luz fría con menos contraste que el blanco. Ideal bajo americana marino.
Antracita|404044|N|f|8.5|9.5|8|9|5,7|También llamado gris marengo. Suaviza el contraste del negro.
Negro tinta|181818|N|n|9|9.5|10|9|3,7|Casi idéntico al negro. En punto mate queda más suave que en piel brillante.
Beige piedra|cfc0a7|T|c|6.5|9|7.5|8|1,0|Junto al rostro puede dar poco contraste. Mejor en un chino bajo un polo oscuro.
Oliva oscuro|55543e|V|c|8|9|7|8|0,13|El matiz amarillo puede restar luminosidad. Prueba una cazadora abierta sobre blanco.
Chocolate|56392c|T|c|8|9|9.5|8|7,1|La profundidad compensa parte de la calidez. Excelente para mocasines, botas o cinturón.
Índigo oscuro|243048|A|f|9|9.5|8|9|0,3|Muy próximo al marino. El vaquero oscuro da continuidad a la pierna. En camisa, combina con gris medio.
Camel|b78b5e|T|c|6|8|7|7.5|1,5|Para un abrigo camel, intercala una bufanda oscura entre la solapa y la cara.
Mostaza|b58f28|D|c|5|6|4|6|1,8|El amarillo terroso puede dar un reflejo apagado al rostro. Resérvalo para un detalle.
Naranja|c26d33|D|c|4|5|3|5.5|1,13|Atrae mucho la mirada. Úsalo en una dosis pequeña lejos del cuello.
Crudo|eee6d4|N|c|7|8.5|5|9|1,2|Su fondo amarillo ofrece menos separación que el blanco. Funciona mejor en un pantalón de verano.
Ciruela|57324b|R|f|8.5|7.5|6|7|8,0|Un morado oscuro y contenido. Prueba una bufanda.
Rojo vivo|c82134|R|n|5.5|5.5|4|6|6,0|Puede dominar cerca del rostro. Si lo quieres en esa zona, compara con cereza.
Gris claro|c4c8ce|N|f|7.5|9|5|9|1,2|En el cuello puede quedar plano. Un pantalón gris claro realza la parte superior oscura.
Gris perla|dedfe2|N|f|8|8.5|4|9|5,1|Una alternativa suave al blanco bajo una capa oscura.
Gris acero|687585|N|f|8.5|9|7|9|0,5|El fondo azul conecta con una camisa clara.
Gris pizarra|465664|N|f|8.5|9|7.5|8.5|7,0|Tiene suficiente profundidad para un jersey liso. Prueba con azul hielo.
Gris topo|897c74|N|c|8|8.5|8|8|1,0|El fondo marrón reduce el contraste con la piel. Prueba en pana o ante.
Marfil|fff4da|N|c|6.5|8.5|4.5|8.5|1,2|Más amarillo que el blanco puro. Déjalo para un pantalón ligero.
Azul cobalto|1647aa|A|f|8.5|6.5|4|7|8,0|Un azul intenso con mucha presencia. Limítalo a una prenda principal.
Azul cielo frío|95c9ed|A|f|9|7.5|4|7.5|1,8|Una camisa de este tono ilumina sin añadir calidez al rostro.
Azul noche|101b33|A|f|9|9.5|8|9|7,3|Casi negro con fondo azul. Añade blanco para iluminar el cuello.
Azul real|2957cf|A|f|8|6.5|4|7|20,8|La saturación atrae la mirada. Prueba en polo con pantalón gris.
Azul vaquero medio|476e94|A|f|8.5|9|6|8|0,8|El lavado medio suaviza el contraste. Una camiseta blanca lo recupera.
Azul lavado|a5bdd0|A|f|8|8.5|5|7.5|1,6|Mejor con una capa oscura que solo junto a la cara.
Azul verdoso|16767b|A|f|8.5|7|5|7|8,0|El componente frío da vida al punto fino sin llegar al brillo del turquesa.
Turquesa|21adba|A|f|7|5.5|3|6|1,20|Su brillo puede dominar el conjunto. Prueba en un detalle con base marino.
Azul grisáceo|738ea9|A|f|8|8|6.5|8.5|1,0|El gris suaviza el azul. Añade un cuello claro si queda apagado.
Azul tinta|203864|A|f|9|9|7.5|8.5|7,3|La profundidad favorece la separación entre piel y cuello. Muy útil en sastrería.
Verde esmeralda|006b52|V|f|8.5|7|5|7|8,0|Más vivo que el botella. Funciona especialmente bien en punto liso.
Verde pino|123c38|V|f|9|8|7|8|3,0|El fondo azul mantiene la intensidad sin acercarse al oliva.
Verde bosque|284733|V|n|9|8.5|7|8|0,20|Un verde oscuro fácil de llevar en sobrecamisa con camiseta clara.
Verde jade|31887b|V|f|8|7|5|7|1,0|Un polo de este tono da un acento fresco sin añadir amarillo.
Verde salvia|9eae99|V|c|7|8|6.5|7.5|1,0|Su gris cálido puede restar contraste. Pruébalo en bermudas o chinos.
Caqui|8a8356|V|c|6|8.5|6.5|7.5|1,0|Su base amarillenta pide distancia del rostro. Combina bien con marino.
Verde menta|b6e4d7|V|f|7.5|7|4|7|1,8|La claridad funciona mejor enmarcada por una americana oscura.
Verde lima|a7c836|V|c|4.5|5|3|5|8,6|El componente amarillo y la saturación pueden eclipsar tus rasgos. Mejor como detalle deportivo.
Rojo cereza|a8163d|R|f|7|6|5|6.5|8,1|El fondo azulado lo hace más fácil que el rojo anaranjado. Prueba una corbata.
Granate|591b2c|R|f|8.5|8|8.5|8.5|20,1|El rojo profundo aporta contraste sin demasiado brillo.
Morado profundo|402662|R|f|8|7|5|6.5|8,0|Cerca de la cara úsalo con gris para que sea el único acento.
Berenjena|42283e|R|f|8.5|8|7.5|7.5|3,7|La base oscura funciona en bufanda o jersey bajo abrigo gris.
Lavanda|b7abd6|R|f|7.5|6.5|4|6.5|1,8|Mejor en camisa con americana marino para recuperar profundidad.
Rosa hielo|efdce9|R|f|7.5|7|4|6.5|1,8|Un rosa muy claro y frío puede funcionar con una solapa oscura. Compruébalo con luz natural.
Rosa salmón|eb9284|R|c|5.5|6.5|4|6|1,0|El matiz anaranjado añade calidez junto al rostro. Prueba rosa hielo en su lugar.
Frambuesa|af275d|R|f|7|6|4|6|8,1|En dosis pequeñas da contraste. En una superficie grande puede competir con el rostro.
Teja|a24932|T|c|5.5|7.5|6|6.5|1,13|El rojo terroso funciona mejor en ante o pana lejos de la cara.
Marrón claro|aa764f|T|c|5.5|8|8|7.5|1,13|Resalta frente al pantalón oscuro. Para prolongar la pierna elige chocolate.
Café oscuro · espresso|352423|T|n|9|9|9.5|8|7,1|Un marrón casi negro. Pruébalo en punto mate junto a la cara y compáralo con marino. En botas acompaña al índigo.
Coñac|985326|T|c|5.5|7|8.5|7|1,13|Prueba el cuero cálido en zapatos y cinturón sobre una base azul.
Arena|d6b98b|T|c|6|8.5|7.5|8|1,0|Este matiz dorado puede reducir el contraste. Úsalo en chinos.
Castaño|784634|T|c|6.5|8|9|8|7,1|El fondo rojizo pide un cuello claro. Mejor en complementos de piel.
Beige frío|c9c1b6|T|n|7|9|8|8.5|1,2|Menos amarillo que arena. Combínalo con verde botella en la parte superior.
Amarillo cálido|f6be31|D|c|4|5|3|5.5|1,8|El reflejo dorado puede acentuar la calidez de la piel. Prueba un detalle pequeño.
Amarillo limón|ede951|D|f|5|5|3|5.5|8,1|Aunque es más frío, su brillo atrae mucho la mirada. Úsalo con moderación.
Ocre|bc8635|D|c|4.5|6.5|5|6|1,13|Su fondo terroso se integra mejor con denim y accesorios de piel.
Coral|f26c5e|D|c|6|6|4|6.5|1,0|Cerca del rostro tiene mucha presencia. Mejor en un detalle veraniego.
Cobre|b26642|D|c|5.5|7|7|7|8,1|Para una pincelada cálida, prueba cuero de este tono con pantalón oscuro.
Negro desgastado|393a3e|N|n|8.5|9|8|9|0,7|Un negro suavizado, cercano al marengo. Me gusta en vaqueros y sudaderas. Combínalo con una camisa azul hielo.
Gris lavado|92969c|N|f|8|9|6.5|8.5|1,5|Prueba un vaquero gris lavado con punto marino o burdeos.
Chocolate oscuro|402c29|T|n|9|9|9.5|8|7,1|Más profundo y menos anaranjado que el chocolate clásico. Probaría un jersey redondo con un filo de blanco y pantalón gris.
Marrón ceniza|514744|T|n|8.5|9|9|8.5|7,13|El matiz gris resulta discreto. Una camisa azul claro separa la americana del rostro.
Topo oscuro|625651|T|n|8|9|8.5|8.5|0,1|Buen puente entre marrón y gris. Si queda apagado, añade blanco en el cuello. Me gusta en un chino con polo marino.
Cuero miel|996039|T|c|6|7.5|8.5|7.5|1,13|El matiz dorado destaca contra un vaquero oscuro. Lo reservaría para ante, zapatos y cinturón. Para dar continuidad a la pierna, prueba espresso.
Marengo lavado|575b66|N|f|7.5|9|7.5|8.5|1,0|En camiseta ofrece menos contraste que el marino. Prueba con sobrecamisa azul oscuro y vaquero negro.
Beige amarillento|dfc58e|T|c|5.5|8|6|7|1,2|En un chino funciona con verde botella o marino. En una chaqueta, deja que se vea el cuello oscuro.`.split('\n').map((row,k)=>{
const [name,h,f,t,a,b,shoe,sport,p,why]=row.split('|')
return {name,hex:'#'+h,f,t,near:+a,far:+b,shoe:+shoe,sport:+sport,pair:p.split(',').map(Number),why:textoPerfil('tono.'+k,why)}
})
// Pruebas con foto: solo existen en el perfil privado de este navegador.
const fotos23=fotosPerfil()
function origen23(i){return fotos23[i]?'Con foto'+([0,27].includes(i)?' · provisional':''):'Estimado'}
function consejo23(i){return fotos23[i]||tintas[i].why}
const temp11={f:'Frío',n:'Neutro',c:'Cálido'}
function num11(n){return n.toFixed(1).replace('.',',')}
let todos31=false
function verTonos31(){todos31=!todos31;paintPalette();if(!todos31)$('samples11').scrollIntoView({block:'start'})}
function paintPalette(){
 const q=norm($('find11').value||'').replace('vaquero oscuro','indigo oscuro').trim()
 const g=$('family11').value,t=$('temp11').value,field=$('area11').value||'near'
 const rows=tintas.map((c,i)=>i).filter(i=>{
 let c=tintas[i]
 return (!$('photos23').checked||fotos23[i])&&(!g||c.f===g)&&(!t||c.t===t)&&norm(c.name+' '+c.hex+' '+alias22(i)).includes(q)
 }).sort((a,b)=>tintas[b][field]-tintas[a][field]||(field==='near'?Number(!!fotos23[b])-Number(!!fotos23[a]):0)||a-b)
 // Sin filtros se muestran primero los mejores tonos, para que el resto de la guía quede cerca.
 const corta=!todos31&&rows.length===tintas.length,vista=corta?rows.slice(0,24):rows
 $('todos31').hidden=rows.length<tintas.length
 $('todos31').textContent=corta?'Ver los '+tintas.length+' tonos':'Ver solo los mejores'
 $('result11').textContent=vista.length+' de '+tintas.length+' tonos · De mayor a menor nota'
 $('samples11').innerHTML=vista.map(i=>{
 let c=tintas[i]
 return '<button class="sample11" onclick="toneDetails('+i+')"><span style="background:'+c.hex+'"></span><b>'+c.name+'</b><strong>'+num11(c[field])+'</strong><small>'+temp11[c.t]+' · '+c.hex.toUpperCase()+'</small>'+(field==='near'?'<small class="source23 '+(fotos23[i]?'seen23':'')+'">'+origen23(i)+'</small>':'')+'</button>'
 }).join('')||'<p>Sin coincidencias. Prueba otro tono o quita los filtros.</p>'
}
function resetPalette(){
 $('photos23').checked=false
 for(const id of ['find11','family11','temp11'])$(id).value=''
 $('area11').value='near';paintPalette()
}
function dot11(i){return '<i class="dot11" style="background:'+tintas[i].hex+'"></i>'+tintas[i].name}
function toneDetails(i){
 const c=tintas[i],items=ids().filter(j=>![72,73,74,75].includes(model(j)))
 const area=$('area11').value||'near',allowed=items.filter(j=>!homeOnly||available(model(j)).some(k=>db[k].c===i)).sort((a,b)=>Number(field16(model(b))===area)-Number(field16(model(a))===area))
 const choice=allowed.length?'<label>Probar en tu conjunto<select class="ctx" id="try11" onchange="preview11('+i+',+this.value)">'+allowed.map(j=>'<option value="'+j+'">'+info(j)+'</option>').join('')+'</select></label><div id="preview11"></div>':'<p>'+(homeOnly?'En Mi armario solo puedes aplicar los tonos marcados en tus prendas.':'Elige una prenda en el combinador para probar este color.')+'</p><button class="second full" onclick="ir39(\'probador\')">Volver al combinador</button>'
 show(c.name,'<div class="band11" style="background:'+c.hex+'"></div><small>'+c.hex.toUpperCase()+' · '+temp11[c.t]+'</small><div class="grades11"><div>Junto al rostro<b>'+num11(c.near)+' / 10</b></div><div>Pantalón<b>'+num11(c.far)+' / 10</b></div><div>Zapato o botín<b>'+num11(c.shoe)+' / 10</b></div><div>Zapatillas<b>'+num11(c.sport)+' / 10</b></div></div><p><b>Rostro · '+origen23(i)+'</b><br>'+consejo23(i)+'</p><h3>Combínalo con</h3><div class="matches11">'+c.pair.map(k=>'<button onclick="toneDetails('+k+')">'+dot11(k)+'</button>').join('')+'</div>'+choice)
 if(allowed.length)preview11(i,allowed[0])
}
function tintID(j,c){
 const m=model(j)
 let id=families[m].find(i=>db[i].c===c)
 if(id==null){
 id=10000+m*100+c
 db[id]={...db[m],i:id,c}
 }
 return id
}
function preview11(c,j){
 let x=look.slice(),id=tintID(j,c)
 x[x.indexOf(j)]=id
 const total=y=>{let v=score(y).total;return v==null?'—':num11(v)}
 $('preview11').innerHTML='<div class="trial11">'+photo(id)+'<div>Nota de la selección<br><b>'+total(look)+' → '+total(x)+'</b><br><small>'+usage22(model(j),c)+' · Simulación de color</small></div></div><button class="main full" onclick="apply11('+c+','+j+')">Aplicar y ver conjunto</button>'
}
function apply11(c,j){
 if(!look.includes(j))return
 const id=tintID(j,c),m=model(j)
 if(homeOnly&&!owned.has(id))return
 if(!families[m].includes(id)){
 families[m].push(id);variants.push(id)
 put('moreColors',[...new Set([...read('moreColors',[]),id])])
 }
 modal.close();paint(id);mobileView(true);ir39('probador')
}
let prendasY56=0
function mobileView(board){
 if($('workspace11').hidden)ir39('probador')
 const antes=$('workspace11').classList.contains('showBoard')
 if(!antes&&board)prendasY56=scrollY
 $('workspace11').classList.toggle('showBoard',board)
 if(antes!==board&&enPagina56())scrollTo(0,board?0:prendasY56)
 $('browse11').setAttribute('aria-pressed',String(!board))
 $('look11').setAttribute('aria-pressed',String(board))
}
// Comparador de dos tonos junto al rostro. Empieza con la primera pareja de ejemplo.
const parejas36=[[2,11,'Botella u oliva'],[8,70,'Antracita o marengo lavado'],[27,0,'Azul cielo o blanco'],[66,12,'Chocolate oscuro o clásico']]
let pareja36=parejas36[0].slice(0,2)
function opciones36(lado){
 const orden=tintas.map((c,i)=>i).sort((a,b)=>tintas[a].name.localeCompare(tintas[b].name,'es'))
 const lista=l=>l.map(i=>'<option value="'+i+'"'+(i===pareja36[lado]?' selected':'')+(i===pareja36[1-lado]?' disabled':'')+'>'+tintas[i].name+'</option>').join('')
 const vistos=orden.filter(i=>fotos23[i])
 return vistos.length?'<optgroup label="Probados en foto">'+lista(vistos)+'</optgroup><optgroup label="Estimados">'+lista(orden.filter(i=>!fotos23[i]))+'</optgroup>':lista(orden)
}
function veredicto36(){
 const [a,b]=[...pareja36].sort((x,y)=>tintas[y].near-tintas[x].near),d=tintas[a].near-tintas[b].near
 const nota=!d?'<b>Empatan.</b> Elige el que mejor combine con el resto del conjunto.':d<=.5?'<b>'+tintas[a].name+'</b>, por muy poco.':'<b>'+tintas[a].name+'</b> sale mejor cerca de la cara.'
 const sin=pareja36.filter(i=>!fotos23[i])
 if(!Object.keys(fotos23).length)return nota
 return nota+' '+(!sin.length?'Has probado los dos en foto'+(pareja36.some(i=>origen23(i).includes('provisional'))?', aunque alguna foto es provisional.':'.'):sin.length===2?'Ninguno está probado en foto, así que es una estimación.':'Solo has probado en foto '+tintas[pareja36.find(i=>fotos23[i])].name.toLowerCase()+'. La otra nota es estimada.')
}
function pintarComparador36(){
 $('comparador36').innerHTML='<div class="eyebrow">Comparador</div><h3>¿Dudas entre dos colores?</h3><div class="texto36">Elige dos y mira cuál te conviene más cerca de la cara, en una camisa, un jersey o una chaqueta.</div><div class="pareja36">'+
 pareja36.map((i,lado)=>'<div><select id="tono36'+lado+'" aria-label="'+(lado?'Segundo':'Primer')+' color" onchange="elegirTono36('+lado+',+this.value)">'+opciones36(lado)+'</select><button class="muestra36" style="background:'+tintas[i].hex+'" onclick="verTono36('+i+')" aria-label="Ver la ficha de '+tintas[i].name+'"></button><div class="nota36"><strong>'+num11(tintas[i].near)+'</strong><small class="'+(fotos23[i]?'seen23':'')+'">'+origen23(i)+'</small></div><div class="texto36">'+consejo23(i)+'</div></div>').join('')+
 '</div><div class="veredicto36" aria-live="polite">'+veredicto36()+'</div><small>Ejemplos de tonos que se confunden</small><div class="ejemplos36">'+parejas36.map(([a,b,n],k)=>'<button onclick="ejemplo36('+k+')" aria-pressed="'+(pareja36.includes(a)&&pareja36.includes(b))+'"><i style="background:'+tintas[a].hex+'"></i><i style="background:'+tintas[b].hex+'"></i>'+n+'</button>').join('')+'</div>'
}
function elegirTono36(lado,i){pareja36[lado]=i;pintarComparador36();$('tono36'+lado).focus({preventScroll:true})}
function ejemplo36(k){pareja36=parejas36[k].slice(0,2);pintarComparador36();document.querySelectorAll('.ejemplos36 button')[k].focus({preventScroll:true})}
// La ficha se abre en «Junto al rostro», que es lo que se está comparando.
function verTono36(i){$('area11').value='near';paintPalette();toneDetails(i)}

function alias22(c){
 return ([12,53,54,55,57,66,67,68,69].includes(c)?'marrón marrones brown ':'')+({8:'marengo gris marengo',27:'azul celeste',31:'azul vaquero claro',34:'azul acero',23:'gris azulado oscuro',70:'gris marengo lavado',13:'vaquero oscuro',54:'café expreso',66:'marrón oscuro',67:'marrón grisáceo',68:'gris topo oscuro',69:'cuero',18:'morado violeta oscuro',46:'violeta',47:'morado violeta',48:'morado violeta lila malva claro'}[c]||'')
}
