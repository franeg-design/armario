function pairing(i){
 const m=model(i)
 if(print20[m])return print20[m][4]
 const tips=[
 [[0,1,2,4,5,129],'Ponte una sobrecamisa abierta, vaqueros oscuros y zapatillas bajas. Deja que se vea el cuello de la camiseta.'],
 [[3,7],textoPerfil('henley','Con vaqueros rectos y una cazadora corta. Lleva la abertura poco profunda.')],
 [[6,8,9],'Prueba con un vaquero recto y zapatillas sencillas. Vigila que el bajo no te acorte visualmente las piernas.'],
 [[10,17,18,87],'Con un chino gris y botines de ante. Si el punto es fino, añade una americana y deja asomar una camisa clara.'],
 [[11,16,84],'Con chinos y mocasines de ante. Para un día informal, cambia a vaqueros y zapatillas blancas.'],
 [[12,13],'Con una americana de hombro suave, pantalón de lana y botines Chelsea. Deja el cuello despejado.'],
 [[14,15,104],'Con camisa Oxford, chinos y mocasines. Una camiseta blanca y vaqueros lo hacen más informal.'],
 [[19,105],'Con vaqueros, zapatillas bajas y una bomber o un chaleco acolchado. Evita amontonar capas en el cuello.'],
 [[20,21,23,26,27,28,86],'Por dentro del pantalón de lana, con americana y zapatos Derby. Con traje, prueba una corbata de seda.'],
 [[22,131],'Con chinos y mocasines bajo una Harrington. También queda bien bajo un jersey de cuello redondo.'],
 [[24,25,85],'Con pantalón de lino o bermudas y alpargatas. Si la llevas por fuera, procura que termine a media bragueta.'],
 [[29,106,107],'Con camiseta lisa, chinos y botas de ante. Si la camisa tiene dibujo, mantén las demás prendas lisas.'],
 [[30,40],'Con jersey de punto fino y Chelsea, o camiseta, sobrecamisa y zapatillas de lona. Evita que el bajo se acumule sobre el calzado.'],
 [[31,42,43,45],'Con camisa por dentro, americana y Derby. Para ir más relajado, prueba cuello alto y Chelsea.'],
 [[37,39,113],'Con camiseta de largo contenido, cazadora a la cintura y zapatillas con algo de cuerpo.'],
 [[112,114,46],'Con polo o camisa de lino y alpargatas. Para un acabado más cuidado, prueba mocasines de ante.'],
 [[50,51,52,53,54,55,81,83,128],'Con camiseta lisa o punto fino, chinos y zapatillas bajas. El bajo de la capa interior debe quedar recogido.'],
 [[56,102,115],'Con camisa clara, pantalón de lana y Derby. Prueba también un jersey fino de cuello alto y botines.'],
 [[103],'Con camisa de algodón ligero, chinos o pantalón de lino y mocasines de ante.'],
 [[57,82],'Abierta sobre camiseta lisa, con vaqueros y zapatillas bajas. Para otoño, cambia a botines de ante.'],
 [[58,110,111],'Sobre camisa y americana o sobre un cuello alto. Remata con un pantalón recto y botas Chelsea.'],
 [[59,80,108,109],'Con jersey de lana, vaqueros y botas de cordones. Elige un punto fino si la prenda exterior ya tiene volumen.'],
 [[130],'Sobre una camisa por dentro, con pantalón de vestir a juego y zapatos de piel. Debe cubrir la cinturilla.'],
 [[60,63,66,116],'Con chinos o vaqueros de bajo limpio y camiseta o sudadera. Si el calzado destaca, deja el resto en tonos neutros.'],
 [[61,64,69,125],'Con vaqueros oscuros o chinos, jersey fino y cazadora corta. Deja que el pantalón roce la caña.'],
 [[62,124],'Con chinos y polo de punto o camisa Oxford. También funcionan con pantalón de lana y americana.'],
 [[65,117],'Con traje y camisa clara o pantalón de lana y americana. Elige un cinturón de piel del tono del zapato.'],
 [[67,68],'Con vaqueros rectos y chaqueta de aire deportivo. Evita un tobillo demasiado ceñido junto a este calzado.'],
 [[118,119],'Con bermudas o pantalón de lino, polo y calcetines invisibles.'],
 [[70,71,126],'Con chinos o pantalón de vestir. Si llevas zapatos de piel, aproxima el tono del cinturón al del calzado.'],
 [[72,73,74,75],'Con camisa, polo o jersey liso. Coordina el metal con la hebilla del cinturón.'],
 [[76,123,121],'Con abrigo de lana o chaqueta acolchada. Si eliges burdeos, deja el abrigo en marino o marengo.'],
 [[77,78],'Con pantalón largo y zapatos o botines. Acerca el color al pantalón para dar continuidad a la pierna.'],
 [[79],'Con mocasines o zapatillas bajas y pantalón de verano. Comprueba que queden por debajo del borde.'],
 [[100,101],'Con camisa blanca o azul claro y Oxford de piel. Para un toque de color, añade una corbata burdeos.'],
 [[120,127],'Con camisa lisa por dentro y americana. Si añades pañuelo, elige blanco para dejar protagonismo a la corbata.'],
 [[122],'Con traje o americana. Un pliegue recto y poco visible funciona bien con una corbata de color.']
 ]
 return tips.find(([a])=>a.includes(m))?.[1]||'Con camisa Oxford o polo, cazadora corta y mocasines. Deja el bajo sin arrugas sobre el zapato.'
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
 const path=e[6],photo=!path.startsWith('https'),url=photo?'https://lookastic.com/men/looks/'+path:path
 const name=photo?'Ver foto en Lookastic':path.includes('sartale')?'Leer en Sartale':'Leer en Via Nova'
 return '<div class="sourceCard"><b>'+e[4]+'</b><p>'+e[5]+'</p><div class="refActions"><a target="_blank" rel="noopener noreferrer" title="Abrir en otra pestaña" href="'+url+'">'+name+' ↗</a><button type="button" onclick="copySource(this)">Copiar enlace</button></div><details><summary>Dirección para Safari</summary><input aria-label="Dirección de la fuente" type="text" readonly onclick="this.select()" value="'+url+'"><small aria-live="polite">Mantén pulsada la dirección para copiarla y pegarla en Safari.</small></details></div>'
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
function goGuide(id){if(modal.open)modal.close();$(id).scrollIntoView({block:'start'})}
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
