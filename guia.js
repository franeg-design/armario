function pairing(i){
 const m=model(i)
 if(print20[m])return print20[m][4]
 // Modelos, versión más vestida, versión más informal y motivo.
 const tips=[
 [[0,1,2,5,129],'Bajo una americana blanda o una cazadora de ante, con chinos y mocasines. Elige una camiseta lisa y con cuerpo.','Con sobrecamisa abierta, vaqueros oscuros y zapatillas bajas.','El cuello redondo queda por encima de la solapa y dibuja una línea limpia junto a la cara.'],
 [[146],'Bajo una sobrecamisa de pana, con pantalón de pinzas y botín de ante.','Sola, con vaquero recto y zapatilla retro.','El tejido grueso cae recto y no parece ropa interior, así que puede ir sin nada encima.'],
 [[147],'Con pantalón de sarga recto y botín de ante. Encima, un abrigo amplio.','Con vaquero recto, chaqueta encerada y bota.','Es una prenda con mucho cuerpo. Un pantalón recto y liso la equilibra.'],
 [[142],'Sobre un jersey fino o un polo de punto, con chino y botín de ante.','Abierta sobre camiseta lisa o marinera, con pantalón recto y zapatilla baja.','Tiene el corte de una chaqueta y el peso de una camisa. Una sola prenda de trabajo por conjunto es suficiente.'],
 [[143],'Sobre cuello alto fino, con pantalón de lana gris y Chelsea de ante.','Abierta sobre camiseta gruesa, con vaquero oscuro y zapatilla retro.','La pana aporta relieve. Se luce junto a telas lisas y mates.'],
 [[144],'Sobre jersey liso, con chino oscuro y zapatilla de ante.','Con sudadera, pantalón de escalada y zapatilla retro.','Es una prenda técnica. En un tono oscuro y mate se ve urbana, no de excursión.'],
 [[148],'Con polo de punto o jersey fino por dentro y botín de ante.','Con marinera o camiseta gruesa, chaqueta corta y zapatilla baja.','Es recto y amplio. Con algo corto o recogido arriba, la silueta se ordena.'],
 [[149],'Con jersey liso y zapatilla de ante. No lo llevaría más arreglado.','Con anorak o sudadera y zapatilla retro.','Es cómodo y se estrecha un poco en el tobillo, así que la zapatilla se ve entera.'],
 [[4],'Bajo un cárdigan o una cazadora ligera, con chinos y mocasines.','Sola, con vaqueros rectos y zapatillas bajas.','Un pico corto aligera el cuello sin enseñar demasiado pecho.'],
 [[3,7],textoPerfil('henley','Con vaqueros rectos y una cazadora corta. Lleva la abertura poco profunda.'),null,'La tapeta o el pico ya dan interés, así que el resto puede ser liso.'],
 [[6,8,9],'Reserva esta prenda para planes informales. Una cazadora corta encima la ordena.','Con vaquero recto y zapatillas sencillas. Vigila que el bajo no te acorte visualmente las piernas.','Su forma es la protagonista. El pantalón y el calzado deben ser tranquilos.'],
 [[10,17,87,104],'Con camisa clara debajo, pantalón gris de lana y mocasines. Si el punto es fino, cabe una americana encima.','Con camiseta blanca, vaquero oscuro y botines de ante.','El punto liso une prendas formales e informales y el borde claro del cuello separa la cara del color.'],
 [[18],'Con camisa Oxford, chinos y abrigo recto.','Con vaquero oscuro, chaqueta encerada y botines de ante.','Su superficie esponjosa se entiende con tejidos que también tienen relieve.'],
 [[11],'Bajo americana, con pantalón gris de lana y mocasines de ante.','Con chinos o vaquero oscuro y cazadora corta.','Tiene cuello como una camisa y la comodidad del punto. Es la forma más sencilla de ir arreglado sin rigidez.'],
 [[16,84],'Con chinos de bajo limpio, cinturón marrón y mocasines de ante.','Con vaqueros o bermudas y zapatillas blancas.','El piqué es deportivo, por lo que agradece un pantalón cuidado y un calzado ligero.'],
 [[12,13],'Bajo americana o abrigo recto, con pantalón de lana y botines Chelsea.','Con vaquero oscuro, cazadora de ante o piel y botines.','Enmarca la cara en un solo color y sustituye a la camisa y la corbata. Cuanto más fino el punto, mejor sienta la chaqueta.'],
 [[14],'Con camisa Oxford, pantalón gris y mocasines.','Con camiseta blanca, vaqueros y zapatillas de piel.','La abertura forma una V corta que deja sitio al cuello de la camisa.'],
 [[15],'Con camisa Oxford, pantalón de lana y mocasines. Admite corbata de punto.','Abierto sobre camiseta blanca, con vaqueros y botines de ante.','Hace el papel de una americana blanda y añade una línea vertical abierta.'],
 [[19,105],'Es una prenda deportiva. Para darle aire urbano, abrigo recto o chaleco acolchado y vaquero oscuro.','Con vaqueros, zapatillas bajas y una bomber. Evita amontonar capas en el cuello.','Funciona cuando todo lo demás es liso y está en buen estado.'],
 [[20,21,23,26,27,28,86],'Por dentro de un pantalón de lana, con americana y zapato Derby. Con traje, añade corbata de seda.','Con un jersey fino encima, chinos y mocasines. Un botón abierto.','El cuello firme sostiene la solapa y la corbata. Azul claro y blanco combinan con cualquier traje oscuro.'],
 [[22,131],'Bajo jersey redondo o blazer, con chinos y mocasines. Admite corbata de punto.','Con vaquero oscuro y Harrington, o sola con las mangas remangadas.','La trama granulada y los botones del cuello la hacen menos formal que un popelín, justo el punto medio.'],
 [[24,25,85],'Por dentro de un pantalón de lino con pinzas y mocasines de ante.','Por fuera, con bermudas y alpargatas o náuticos. Que termine a media bragueta.','El lino se arruga y ahí está su encanto. Con prendas rígidas ese aire relajado parece descuido.'],
 [[29,107],'Bajo un jersey liso o una americana de tweed, con chinos y botas de ante.','Abierta sobre camiseta lisa, con vaqueros y zapatillas bajas.','El tacto cepillado pide tejidos de otoño. Si la camisa tiene cuadros, deja liso el resto.'],
 [[106],'Bajo una americana de tweed o pana, con chinos piedra o crudos.','Abierta sobre camiseta blanca, con chinos o con un vaquero de lavado muy distinto.','Aporta textura sin dibujo. Con otro denim del mismo tono los dos bloques se confunden.'],
 [[30,40],'Oscuro y sin roturas, con americana de textura, camisa Oxford y botín de ante.','Con camiseta, sobrecamisa y zapatillas lisas. Evita que el bajo se acumule sobre el calzado.','Cuanto más oscuro y uniforme el lavado, más arriba sube en la escala de formalidad.'],
 [[31,42,43,45],'Con camisa por dentro, americana de otro tono y Derby o mocasín.','Con polo de punto o cuello vuelto fino y Chelsea de ante.','El gris de lana es el pantalón más útil con americana, porque se separa del marino, el verde y el marrón.'],
 [[32,33,34,35,41,47],'Con camisa Oxford o polo de punto, cazadora de ante y mocasines.','Con camiseta, sobrecamisa y zapatillas de piel.','El chino está en mitad de la escala. Un blazer liso lo eleva y una cazadora informal lo acompaña mejor.'],
 [[36,38],'Con abrigo recto, punto fino y Chelsea de línea estrecha.','Con cazadora corta, camiseta y zapatillas de perfil bajo.','Una pernera ceñida necesita calzado fino y poco volumen arriba.'],
 [[37],'De tiro medio o alto, con punto recogido y mocasines finos.','Con camiseta entallada, cazadora a la cintura y zapatillas de perfil bajo.','El pantalón pone el volumen. Una parte superior corta y un zapato fino lo equilibran.'],
 [[39,113],'Es una prenda informal. Una cazadora corta y lisa la ordena.','Con camiseta de largo contenido y zapatillas sencillas.','Ya tiene amplitud y detalles, así que lo demás debe ser compacto y sin dibujos.'],
 [[44],'Con americana de tweed o jersey fino y mocasines de ante.','Con camisa vaquera o de franela y botines de ante.','Los cordones de la pana dan relieve y calidez. Combina bien con acabados mates.'],
 [[112],'Con camisa de lino, cinturón fino y mocasines o náuticos.','Con polo o camiseta y zapatillas bajas.','Con la pierna descubierta, el calzado bajo y el calcetín invisible mantienen la proporción.'],
 [[46,114],'Con camisa de lino por dentro, americana de lino y mocasines de ante.','Con polo o camiseta lisa y alpargatas o náuticos.','El lino cae suelto y transpira. Los tejidos del mismo peso acompañan ese movimiento.'],
 [[50,83,128],'Con polo de punto o camisa, pantalón de lana gris y mocasines.','Con camiseta blanca, vaquero oscuro y botines de ante.','El ante es mate y cálido. Viste más que una bomber y menos que una americana.'],
 [[52],'Con cuello vuelto o camisa, pantalón de lana y Derby o Chelsea.','Con jersey fino, chinos y botines de ante.','El paño le da la seriedad de un abrigo en formato corto.'],
 [[53],'Con cuello vuelto fino, pantalón oscuro y Chelsea.','Con camiseta blanca, vaquero oscuro y botines o zapatillas lisas.','La piel ya tiene brillo y carácter. Funciona mejor sin más detalles alrededor.'],
 [[54],'Con Oxford blanca, chinos grises y mocasines de ante.','Con camiseta blanca, chinos piedra y zapatillas blancas.','Un pantalón que no sea vaquero deja que la cazadora destaque.'],
 [[51,55,81],'Con polo de punto, chinos y mocasines.','Con camiseta lisa, vaqueros o chinos y zapatillas bajas.','El bajo recogido termina a la altura del cinturón y deja ver la pierna completa. Mete por dentro la capa interior si asoma bajo el elástico.'],
 [[56],'Con camisa clara, pantalón gris de lana y Derby o mocasín.','Con polo de punto o cuello vuelto fino, chinos y botines de ante.','El hombro blando le permite bajar de registro. El pantalón debe ser claramente de otro color.'],
 [[102,115],'Con camisa Oxford, pantalón de franela y Derby marrón.','Con vaquero oscuro, jersey fino y botines de ante.','Son tejidos con tanta textura como el denim, por eso se llevan bien con él.'],
 [[103],'Con camisa de algodón ligero, pantalón de lino de otro tono y mocasines de ante.','Con camiseta lisa o polo, chinos y zapatillas blancas.','Es una americana de verano. Se integra con telas frescas y colores claros.'],
 [[57,82],'Sobre cuello vuelto fino, con pantalón de lana y botines de ante.','Abierta sobre camiseta lisa, con vaqueros y zapatillas bajas.','Es una capa intermedia entre camisa y cazadora. Abierta forma dos líneas verticales.'],
 [[58,111],'Sobre traje o americana, con bufanda lisa y zapato de piel.','Sobre cuello vuelto fino, con vaquero oscuro y Chelsea.','Una prenda larga y recta ordena todo lo que lleva debajo. Debe cubrir la americana.'],
 [[110],'Sobre traje o americana, con pantalón de lana y Derby.','Sobre jersey fino, con vaquero oscuro y botines. Anuda el cinturón sin apretar.','Es ligera y elegante a la vez, ideal para entretiempo y lluvia.'],
 [[59,80,108,109],'Con jersey de lana, chinos y botines de ante.','Con sudadera o jersey, vaqueros y botas de cordones.','Son prendas de campo o técnicas. Con punto fino debajo no suman tanto volumen.'],
 [[130],'Con la chaqueta y el pantalón de su mismo tejido, camisa por dentro y zapato de piel.','Sin chaqueta, con pantalón de lana, camisa remangada y mocasines.','Alarga el torso solo si tapa la cinturilla. Deja libre el último botón.'],
 [[60],'Con chinos, polo de punto y americana blanda.','Con vaqueros, camiseta y sobrecamisa.','Lisa y blanca repite el blanco del cuello. Limpia es elegante, gastada pierde toda la gracia.'],
 [[63,66,116],'Con chinos de bajo limpio y jersey fino. El ante es la más vestida de las tres.','Con vaqueros y camiseta o sudadera.','Si la zapatilla tiene color, que sea el único acento del conjunto.'],
 [[61,69],'Con pantalón de lana y cuello vuelto o americana. En piel negra viste más que en ante.','Con vaqueros oscuros, jersey fino y cazadora corta.','La caña lisa queda bajo el pantalón y no interrumpe la línea de la pierna.'],
 [[64,125],'Con chinos o franela y americana de tweed.','Con vaqueros oscuros, camisa Oxford y cazadora corta.','El ante marrón es el atajo más fiable entre arreglado e informal.'],
 [[62,124],'Con pantalón de lana y americana, con calcetín fino.','Con chinos y polo de punto, o con vaquero oscuro.','Sin cordones y en ante es el zapato más relajado de los de vestir.'],
 [[65],'Con pantalón de lana, camisa y americana. También con traje de diario.','Con vaquero oscuro o chinos y jersey fino.','La cordonera abierta es menos formal que la del Oxford y permite bajar un peldaño.'],
 [[117],'Con traje y camisa blanca o azul claro. Negro para ceremonia, marrón oscuro para diario.','Con pantalón de franela, cuello vuelto fino y americana. No bajaría de ahí.','Su línea cerrada y lisa pide lana de vestir.'],
 [[67],'Mejor en planes informales. Una prenda superior lisa la calma.','Con vaqueros rectos y chaqueta de aire deportivo.','Su volumen necesita una pernera con algo de anchura.'],
 [[68],'Con chinos gruesos o pana y abrigo corto.','Con vaqueros rectos, jersey de lana y chaqueta encerada.','La suela marcada se equilibra con tejidos de peso. Bajo un pantalón fino parece enorme.'],
 [[118,119],'Con pantalón de lino y camisa por dentro.','Con bermudas, polo y calcetines invisibles.','Son zapatos de verano. Su ligereza desaparece junto a la lana.'],
 [[151],'Con chino claro y camisa por dentro, si es liso y de un tono apagado.','Con bermuda y zapatilla de lona.','La cinta de algodón es informal y su color no tiene que seguir al del zapato.'],
 [[150],'Con chino oscuro y mocasín de ante del mismo marrón.','Con vaquero y botín de ante.','Repite la textura mate del calzado y une los dos detalles.'],
 [[70,71,126],'Liso y fino, en el mismo tono que el zapato de piel.','Con chinos o vaqueros.','Marca la cintura y une la parte superior con el calzado.'],
 [[72,73],'Con camisa, deslizándose bajo el puño.','Con polo o jersey liso.','Un reloj fino acompaña mejor a la sastrería. Coordina el metal con la hebilla.'],
 [[74,75],'Con americana o abrigo, montura discreta en carey oscuro o metal.','Con camiseta o polo, la misma montura sirve.','El carey oscuro repite el marrón del calzado y el metal repite el del reloj.'],
 [[76,123,121],'Con abrigo de lana, en gris, marino o burdeos.','Con chaqueta acolchada o encerada y jersey liso.','Queda junto a la cara, así que elige un tono que te favorezca. Si tiene color, que sea el único.'],
 [[77,78],'Con pantalón de lana, en el mismo tono o uno más oscuro.','Con vaqueros o chinos, canalé marino o gris.','Al dar continuidad al pantalón, la pierna parece más larga.'],
 [[79],'Con mocasines de ante y pantalón de verano.','Con zapatillas bajas, náuticos o bermudas.','Protegen el pie y dejan el tobillo limpio. Comprueba que no asomen por el borde.'],
 [[100],'Con camisa blanca o azul claro, corbata y Oxford de piel.','Con polo de punto o cuello vuelto fino y mocasines o Chelsea.','Al ser del mismo tejido arriba y abajo, basta con cuidar el cuello y el zapato.'],
 [[101],'Con camisa blanca, corbata lisa y Oxford negro. Llévalo siempre abrochado.','Con cuello vuelto fino y Chelsea.','El doble cierre añade formalidad y anchura en el pecho. No necesita más adornos.'],
 [[120],'Con camisa lisa, traje y pañuelo blanco. Siempre más oscura que la camisa.','Con blazer marino y pantalón gris. En vaqueros prescindiría de ella.','La seda lisa refleja la luz y es la opción más formal.'],
 [[127],'Con blazer, camisa Oxford y pantalón de franela.','Con americana de tweed o pana, o con cárdigan.','Su grano mate combina con telas que también tienen relieve.'],
 [[122],'Blanco, de lino y con pliegue recto, con traje y corbata.','Con americana sin corbata, algo más suelto y con un color secundario del conjunto.','Da un punto de luz en el pecho. Copiar la corbata le quita naturalidad.']
 ]
 const [,vestido,relajado,motivo]=tips.find(([a])=>a.includes(m))||[,'Con camisa Oxford o polo, cazadora corta y mocasines.','Con camiseta lisa, sobrecamisa y zapatillas bajas.','Las prendas lisas y de corte limpio combinan entre sí con facilidad.']
 return (relajado?'<b>Más vestido.</b> '+vestido+'</p><p><b>Más informal.</b> '+relajado:vestido)+'</p><p><b>Por qué funciona.</b> '+motivo
}
const dress8=[20,21,23,26,27,28,86],den8=[30,40],tee8=[0,1,2,5],crew8=[10,17,18,87],high8=[12,13],smart8=[31,42,43,45],loafer8=[62,124],chelsea8=[61,69],low8=[60,63,66,116],polo8=[11,16,84],harr8=[51,81],blazer8=[56,102,103,115]
const examples=[
 [dress8,[null],[117],[100,101],'Traje, camisa y Oxford','Traje marino, camisa blanca, Oxford negros y corbata marino.','suit-dress-shirt-oxford-shoes/92977'],
 [tee8,[41],low8,harr8,'Harrington y chinos','Cazadora tabaco, camiseta blanca, chinos caqui y zapatillas blancas.','harrington-jacket-crew-neck-t-shirt-chinos/63117'],
 [polo8,[41],loafer8,harr8,'Harrington y polo','Cazadora de ante marrón, polo blanco, chinos negros y mocasines tabaco.','harrington-jacket-polo-chinos/80618'],
 [tee8,den8,chelsea8,[57,82],'Sobrecamisa y Chelsea','Sobrecamisa blanca, camiseta blanca, vaqueros negros y Chelsea marrones.','white-shirt-jacket-white-crew-neck-t-shirt-black-jeans/41507'],
 [high8,den8,chelsea8,[58,111],'Abrigo y cuello alto','Abrigo y jersey negros, vaqueros claros y Chelsea negros.','overcoat-turtleneck-jeans/94203'],
 [tee8,[41],low8,[54],'Cazadora vaquera y chinos','Cazadora negra, camiseta blanca, chinos grises y zapatillas blancas.','black-denim-jacket-white-crew-neck-t-shirt-grey-chinos/62998'],
 [tee8,den8,low8,[57,82],'Sobrecamisa y zapatillas','Sobrecamisa negra, camiseta blanca, vaqueros claros y zapatillas blancas y negras.','black-shirt-jacket-white-crew-neck-t-shirt-light-blue-jeans/45475'],
 [high8,smart8,[117],blazer8,'Americana y cuello alto','Americana y jersey marino, pantalón marengo y Oxford marrones.','blazer-turtleneck-dress-pants/66356'],
 [crew8,[41],chelsea8,[55],'Bomber y jersey redondo','Bomber negra, jersey blanco, chinos blancos y Chelsea negros.','bomber-jacket-crew-neck-sweater-chinos/90977'],
 [crew8,den8,chelsea8,[111],'Abrigo cruzado y vaqueros','Chaquetón negro, jersey marengo, vaqueros negros y Chelsea marrones.','pea-coat-crew-neck-sweater-skinny-jeans/15263'],
 [dress8,[41],loafer8,blazer8,'Americana y camisa','Americana negra, camisa de rayas, chinos marino y mocasines marrones.','blazer-dress-shirt-chinos/99628'],
 [high8,den8,chelsea8,harr8,'Harrington y cuello alto','Cazadora tostada, jersey y vaqueros negros y Chelsea de ante marrón.','harrington-jacket-turtleneck-skinny-jeans/72144'],
 [polo8,[41],loafer8,blazer8,'Americana y polo','Americana marino, polo blanco, chinos azul claro y mocasines marrones.','blazer-polo-chinos/93101'],
 [tee8,den8,low8,[108],'Chaleco y camiseta','Chaleco verde oscuro, camiseta blanca, vaqueros azules y zapatillas blancas y negras.','gilet-crew-neck-t-shirt-jeans/63669'],
 [crew8,[41],low8,[58,111],'Abrigo y zapatillas','Abrigo y jersey marino, chinos menta y zapatillas tabaco.','overcoat-crew-neck-sweater-chinos/22428'],
 [[...dress8,22,131],smart8,[65],[56],'Americana y Derby','Americana marino, camisa, pantalón gris de lana y Derby.','https://sartale.com/blogs/sartale-blog/how-to-wear-a-navy-blazer-with-grey-trousers'],
 [[22,131],[41],[65,...loafer8],harr8,'Harrington y camisa Oxford','Camisa Oxford, Harrington, chinos y mocasines o Derby.','https://vianovastudio.co/blogs/from-the-woods/harrington-jacket']
]
const index9=new Map()
function registerReference(e,id){
 for(const a of e[0])for(const b of e[1])for(const c of e[2])for(const d of e[3]){
  const key=key9(a,b,c,d)
  if(!index9.has(key))index9.set(key,id)
 }
}
function key9(a,b,c,d){return ((a*200+(b??0))*200+c)*200+(d??0)}
examples.forEach(registerReference)
for(const e of nuevas){
 if(examples.some(old=>old[6]===e[6]||[0,1,2,3].every(k=>old[k].some(i=>e[k].includes(i)))))continue
 registerReference(e,examples.length);examples.push(e)
}
function sourceIndex(x){
 if(x[9]!=null||x[10]!=null||x[0]==null||x[2]==null)return -1
 return index9.get(key9(model(x[0]),model(x[1]),model(x[2]),model(x[3])))??-1
}
function sourceCard(e){
 const path=e[6],esFoto=!path.startsWith('https'),url=esFoto?'https://lookastic.com/men/looks/'+path:path
 const name=esFoto?'Ver foto en Lookastic':path.includes('sartale')?'Leer en Sartale':'Leer en Via Nova'
 return '<div class="sourceCard"><div class="fotos30">'+[3,0,1,2].map(k=>e[k][0]).filter(m=>m!=null).map(m=>photo(byModel(m))).join('')+'</div><b>'+e[4]+'</b><p>'+e[5]+'</p><div class="refActions"><a target="_blank" rel="noopener noreferrer" title="Abrir en otra pestaña" href="'+url+'">'+name+' ↗</a></div><details><summary>Si no se abre</summary><button type="button" class="second" onclick="copySource(this)">Copiar enlace</button><input aria-label="Dirección de la fuente" type="text" readonly onclick="this.select()" value="'+url+'"><small aria-live="polite">Mantén pulsada la dirección para copiarla y pegarla en Safari.</small></details></div>'
}
async function copySource(button){
 const box=button.closest('.sourceCard').querySelector('details'),field=box.querySelector('input')
 box.open=true
 try{await navigator.clipboard.writeText(field.value);button.textContent='Copiado ✓';box.querySelector('small').textContent='Pega la dirección en Safari.'}
 catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);let ok=false;try{ok=document.execCommand('copy')}catch{};button.textContent=ok?'Copiado ✓':'Seleccionar enlace';box.querySelector('small').textContent=ok?'Pega la dirección en Safari.':'Mantén pulsada la dirección seleccionada y elige Copiar.'}
}
let sourceLimit=12
function browse9(more=false){
 sourceLimit=more?sourceLimit+12:12
 const terms=norm($('find9').value||'').replace(/pasley/g,'paisley').trim().split(/\s+/).map(w=>w.replace(/s$/,''))
 const outer=$('outer9').value
 const matches=examples.filter(e=>{
   if(outer && !e[3].includes(outer==='none'?null:+outer))return false
   const words=norm(e[4]+' '+e[5]+' '+e.slice(0,4).flat().map(i=>i==null?'':label(i)).join(' '))
   return terms.every(t=>words.includes(t))
 })
 $('count9').textContent=matches.length+' de '+examples.length+' estructuras'
 const list=$('sources8')
 if(!more)list.innerHTML=''
 list.insertAdjacentHTML('beforeend',matches.slice(sourceLimit-12,sourceLimit).map(sourceCard).join(''))
 $('more9').hidden=sourceLimit>=matches.length
}
function evidence(){
 const e=examples[sourceIndex(look)]
 if(!e)return goGuide('archivo')
 show(printID20(look)?'✓ '+refKind20(printID20(look))+' con referencia':'✓ Con referencia','<p>Coinciden los tipos de prendas principales y el calzado. Este es el ejemplo publicado. '+(printID20(look)===133?'La escala del micropaisley es una adaptación.':'')+'</p>'+sourceCard(e)+'<h3>Tu versión</h3><p>'+look.slice(0,4).filter(i=>db[i]).map(i=>label(i)+' · '+colors[db[i].c]).join('<br>')+'</p><p>Pueden variar el color, el corte, el tejido y los accesorios. La nota es una estimación personal de la aplicación.</p><button class="link" onclick="goGuide(\'archivo\')">Todas las referencias ↓</button>')
}
function guideContent(){
 $('outer9').innerHTML='<option value="">Todas las capas exteriores</option><option value="none">Sin chaqueta</option>'+[...new Set(examples.flatMap(e=>e[3]).filter(i=>i!=null))].sort((a,b)=>label(a).localeCompare(label(b),'es')).map(m=>'<option value="'+m+'">'+label(m)+'</option>').join('')
 browse9()
}
function prioritize(rows){
 const front=[],rest=[],used=new Set()
 for(const row of rows){
   const id=sourceIndex(row.x)
   if(id>=0&&!used.has(id)){used.add(id);front.push(row)}
   else rest.push(row)
 }
 return front.concat(rest)
}
