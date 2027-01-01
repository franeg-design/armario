const $=s=>document.getElementById(s),modal=$('modal'),colors=['Blanco','Azul marino','Verde botella','Gris medio','Azul petróleo','Burdeos','Negro','Azul hielo','Antracita','Negro tinta','Beige piedra','Oliva oscuro','Chocolate','Índigo oscuro'],hex=['#fafafa','#19273e','#193f33','#848489','#125563','#742036','#191919','#bfd3eb','#404044','#181818','#cfc0a7','#55543e','#56392c','#243048'],tabs=['Todo','Camisetas','Punto y polos','Camisas','Pantalones','Chaquetas','Calzado','Accesorios','Trajes']
colors.push('Camel','Mostaza','Naranja','Crudo','Ciruela','Rojo vivo');hex.push('#b78b5e','#b58f28','#c26d33','#eee6d4','#57324b','#c82134')
colors.splice(0,colors.length,...tintas.map(c=>c.name))
hex.splice(0,hex.length,...tintas.map(c=>c.hex))
const legacyGroup=i=>i<10?1:i<20||i===84||i===87?2:i<30||i>=85?3:i<50?4:i<60||i>=80?5:i<70?6:7
const legacySlot=i=>legacyGroup(i)<=3?0:legacyGroup(i)===4?1:legacyGroup(i)===6?2:legacyGroup(i)===5?3:i<72?4:i<74?5:i<76?6:i===76?7:8
let db={}
for(let [i,n,c] of catalog){if(i<10)n='Camiseta · '+n;if(i>=20&&i<30)n='Camisa · '+n;db[i]={i,n,c,g:legacyGroup(i),s:legacySlot(i)}}
const initial=[11,42,61],order=[0,1,2,9,3,10,7,4,5,6,8,11,12,13]
function read(k,d){try{return sanear55(k,JSON.parse(localStorage['looksF'+k]))??d}catch{return d}}
function put(k,v){try{localStorage['looksF'+k]=JSON.stringify(v);return true}catch{return false}}
let sin26=read('sinChaqueta26',false)
let look=read('selection',initial.slice()),saved=read('saved',[]),flat=read('view',false),tab=0,tm,undo
// Base id, name, category, silhouette reference for styling, available shades.
const additions=[
['Traje de dos piezas',8,56,'1836d'],['Traje cruzado',8,56,'8136d'],
['Americana de tweed',5,56,'381cb'],['Americana de lino',5,56,'a137b'],
['Jersey de pico',2,10,'81523c'],['Sudadera con capucha',2,19,'31862'],
['Camisa vaquera',3,22,'d7186'],['Camisa de franela de cuadros',3,29,'52183'],
['Chaleco acolchado',5,55,'2186b'],['Chaqueta acolchada',5,59,'1826b'],
['Gabardina',5,58,'1a86b'],['Abrigo cruzado',5,58,'81ec6'],
['Bermuda de sarga',4,41,'3a1b0'],['Pantalón cargo',4,47,'b816a'],['Pantalón de lino',4,46,'a031b'],['Americana de pana',5,56,'c182b'],
['Zapatilla de lona tipo Vans',6,60,'51603'],['Oxford de piel',6,65,'6c15'],['Náutico',6,62,'c1a68'],['Alpargata',6,63,'a10bc'],
['Corbata de seda',7,120,'51824i'],['Gorro de lana',7,121,'81526'],['Pañuelo de bolsillo',7,122,'07152'],['Bufanda lisa',7,76,'53128i'],
['Mocasín de ante con antifaz',6,62,'c16a5'],['Botín desert de cordones',6,64,'ac183'],['Cinturón trenzado',7,70,'c1a6b'],['Corbata de punto',7,127,'15268'],
['Cazadora de ante con botones',5,50,'c18b6'],['Camiseta de manga larga',1,1,'01823'],['Chaleco de vestir',5,56,'3816c'],['Camisa Oxford',3,22,'70138']]
additions.push(...models20,...nuevas48,...nuevas50)
const modelRows=catalog.slice(),families={},active=read('activeTones',{})
const extraSlots={120:11,121:12,122:13,127:11}
const special={10:'18305264i',11:'2158364',12:'813652',13:'618352',17:'51823ei',19:'13862',56:'1835c',57:'2138b',84:'51024',87:'21853',41:'a138b',58:'18ec6',76:'81523',60:'01635',40:'d1867'}
function register(m,n,g,ref,codes,original){
 const shades=Array.from(new Set([original,...codes.split('').map(v=>parseInt(v,36))]))
 families[m]=shades.map((c,k)=>{
  const i=k===0?m:1000+32*m+c
  const s=extraSlots[m]??legacySlot(ref)
  db[i]={i,n,g,c,s,m,ref}
  return i
 })

}
for(const [m,n,c] of modelRows){
 let g=legacyGroup(m)
 let tones=special[m]??([70,71,72,73,74,75,79].includes(m)?'':g===1?'018253':g===2?'13852':g===3?'70138':g===4?'138ab':g===5?'1826c':g===6?'c163a':'18365')
 register(m,db[m].n,g,m,tones,c)
}
for(let k=0;k<additions.length;k++){
 const [n,g,ref,codes]=additions[k],m=k+100,c=parseInt(codes[0],36)
 register(m,n,g,ref,codes,c);modelRows.push([m,n,c])
}
const model=i=>db[i]?.m,ref=i=>db[i]?.ref,slot=i=>db[i]?.s,group=i=>db[i]?.g
const suit=i=>[100,101].includes(model(i))
const allModels=modelRows.map(a=>a[0])
for(const id of new Set([...read('moreColors',[]),...look,...saved.flat(),...read('owned',[]),...read('catalogLook',[]),...Object.values(active)])){
 if(!Number.isInteger(id)||id<10000)continue
 const m=Math.floor((id-10000)/100),c=id%100
 if(db[m]&&tintas[c]&&tintID(m,c)===id&&!families[m].includes(id))families[m].push(id)
}
const quick16={},field16=m=>[60,63,66,67,116].includes(m)?'sport':[2,4].includes(slot(m))?'shoe':[1,8].includes(slot(m))?'far':'near'
const jeans16=m=>[30,38,39,40].includes(m)
const canTint16=m=>![72,73,74,75].includes(m)
const darkBrown22=[12,54,66,67,68],black22=[6,9,64]
const strong22=new Set([15,16,19,26,29,33,36,43,44,51,59,60,61,62,63])
const loud22=new Set([16,19,33,43,59,60,62])
const dress22=[100,101,56,65,69,117,130,42,43,45,139,140,141]
const rules22={}
function paletteRule22(ms,classic,more=[]){
 for(const m of ms)rules22[m]=[classic,[...new Set([...classic,...more])]]
}
const knit22=[1,8,2,5,3,6,54,66,4,23,37,18,35,67,68,45,28,38,47,22,10,17,20,24,7,0,14,57,12,11,34,58,13,9,64]
const casual22=[0,1,6,3,8,2,5,7,4,13,17,20,22,23,28,30,31,34,35,37,38,40,58,64,65,11,10,12,54,66,67,24,27,45]
const extra22=[14,18,19,21,25,26,29,32,36,39,41,42,44,46,48,49,50,51,52,56,57,63,68,9]
paletteRule22([0,1,2,3,4,5,6,7,8,9,129,145,146],casual22,extra22)
paletteRule22([10,12,13,14,15,17,18,87,104,147],knit22,extra22.concat([26,30,32,39,40,48,49,52,56,65]))
paletteRule22([11,16,84],[1,0,2,5,7,8,6,3,35,4,37,13,27,30,34,38,17,20,23,54,66,12],extra22)
paletteRule22([19,105],[3,1,6,8,2,5,0,13,20,37,38,64,65,17,11,4,28,30,34,35,40,10,54],extra22)
paletteRule22([20,21,23,27,86],[0,7,27,21,49,34,1,6,48,20],[3,5,8,13,17,25,26,28,30,31,35,42,58])
paletteRule22([22,26,28,131,134,135],[7,0,27,34,1,30,31,49,13,3,8,6,5,2],[4,17,20,21,22,23,28,35,37,38,40,42,45,48,58])
paletteRule22([24,25,85],[0,7,1,27,17,10,34,31,6,2,30,40,58,25,56,11,38,5],extra22)
paletteRule22([29,107,138],[2,1,5,13,8,37,38,45,3,6,12,11,30,57,54,66,67],[0,7,10,14,19,20,22,23,24,34,35,41,44,52,64])
paletteRule22([132,133,136,137],[1,5,0,7,13,2,6,8,35,28,4,18,45,37],[17,20,22,23,26,27,30,32,34,38,47,54,66])
paletteRule22([30,38,39,40,54,106],[13,30,6,64,31,65,1,8,28,9],[0,3,17,20,22,23,34,35])
paletteRule22([54,106],[13,30,6,64,31,65,1,8,28,9],[3,20,22,23,34,35])
paletteRule22([31,42,43,45],[8,3,1,23,6,28,20,22,54,66,67,68,24,58,35,9],[10,11,12,13,17,21,37,38,57])
paletteRule22([32,33,34,35,36,37,41,47,148,149],[1,8,3,10,58,11,6,20,23,13,24,28,38,41,54,66,67,68,56,64,65,12,22,17],[0,2,5,7,14,21,25,30,31,34,35,37,40,45,53,57])
paletteRule22([44,113],[11,1,8,6,38,41,12,54,66,68,10,24,58,57],[2,3,5,13,14,17,20,23,37,45,52,53,56,64,67])
paletteRule22([46,112,114],[1,10,58,20,17,0,3,11,56,7,8,25,31,34,40,41,24,6,68],[2,5,12,13,21,27,30,35,38,49,54,66])
paletteRule22([50,83,115,128],[12,54,66,1,67,68,57,53,55,69,11,14,24,58,8,6],[2,3,5,10,13,23,28,37,38,41,56])
paletteRule22([51,52,55,81,108,109,144],[1,8,6,2,11,13,3,23,28,38,37,5,54,66,24,10,58],[4,12,14,17,20,22,30,34,35,40,41,45,57,64,67,68])
paletteRule22([53],[6,12,54,66,64,9,57,55,69],[1,5,8,11,28,45,53,67])
paletteRule22([56,102,130,139,140,141],[1,8,3,23,28,22,35,54,66,67,68,24,12,13,20,38],[2,5,6,10,11,14,17,34,37,45,57,58])
paletteRule22([100,101],[1,8,3,28,23,22,6,9,35,20,13],[10,11,17,24,38,54,58,66,67,68])
paletteRule22([103],[1,10,58,3,20,17,7,34,11,24,56,68],[0,2,8,12,13,21,25,28,30,31,35,38,40,54,66,67])
paletteRule22([57,82,142,143],knit22,[30,31,34,40,41,52,56,65])
paletteRule22([58,110,111],[1,8,6,3,14,10,58,28,23,54,66,68,24,11,38],[2,5,12,13,17,20,22,35,37,41,56,57,67])
paletteRule22([59,80],[11,1,38,6,8,2,37,41,54,12,66,24],[3,5,10,13,14,23,28,40,57,58,68])
paletteRule22([60,63,66,67],[0,1,6,3,20,17,8,21,13,10,58,5,11,22,23,24,30,31,34,38,64,65],[2,4,7,12,14,25,26,27,28,35,37,40,45,53,54,56,57,67,68])
paletteRule22([116],[1,5,6,0,3,8,13,17,38,45,64],[2,10,11,19,20,23,30,34,35,37,58])
paletteRule22([61,62,64,68,118,124,125],[12,54,66,6,57,67,68,55,53,69,1,24,58,45,5],[2,3,8,10,11,13,14,23,28,38,41,56,64])
paletteRule22([65,69,117,70,71,126,150],[6,12,54,66,57,45,9,55,69,5],[1,8,24,53,64,67,68])
paletteRule22([151],[1,10,11,3,8,6,58,41,17],[0,2,5,12,14,20,24,28,37,38,54,66])
paletteRule22([119],[1,17,10,58,6,0,11,56,13,38,53],[2,3,5,7,8,12,20,30,31,40,54,68])
paletteRule22([72,73,74,75],Array.from(tintas.keys()))
paletteRule22([76,77,78,120,121,123,127],knit22,extra22.concat([15,19,26,29,33,44,51,61]))
paletteRule22([79],[6,0,3,1,8,10,17,58,64],[5,11,13,20,21,23,24,56,65])
paletteRule22([122],[0,7,1,5,17,21,27,35],extra22.concat([2,4,8,13,20,34,37,45]))
function palette18(m){return rules22[m][0]}
const style18=Object.fromEntries(allModels.map(m=>[m,tintas.map((t,c)=>{
 if(!canTint16(m))return 9
 if([100,101].includes(m)&&[2,5,45,47].includes(c))return 5
 const [usual,possible]=rules22[m]
 if(c===70)c=65
 if(c===71)c=56
 if(usual.includes(c))return strong22.has(c)&&slot(m)<4?8:9.6
 if(possible.includes(c))return strong22.has(c)&&slot(m)<4?7.2:8
 return loud22.has(c)||dress22.includes(m)&&strong22.has(c)?2.5:5
})]))
function usage22(m,c){return style18[m][c]<7?'Poco habitual en esta prenda':style18[m][c]>=9?'Habitual':'Alternativa'}
function warning22(m,c){
 const better=palette18(m).slice(0,2).map(v=>colors[v].toLowerCase()).join(' o ')
 return usage22(m,c)+'. '+(loud22.has(c)?'La intensidad del color se lleva la mirada. ':group(m)===6?'El calzado destaca más que el resto del conjunto. ':dress22.includes(m)?'Tiene mucho protagonismo en sastrería. ':jeans16(m)||[54,106].includes(m)?'Se aleja de los lavados clásicos del denim. ':'Se sale de la gama que elegiría para tu estilo discreto. ')+'Probaría '+better+'.'
}
function order18(m,a,b){
 return Number(style18[m][a]<7)-Number(style18[m][b]<7)||tintas[b][field16(m)]-tintas[a][field16(m)]||style18[m][b]-style18[m][a]
}
function fit18(selection,override){
 let worst=11,sum=0,mass=0,weak
 for(let k=0;k<selection.length;k++){
  const item=db[selection[k]]
  if(!item)continue
  const c=k===0&&override!=null?override:item.c
  let v=style18[item.m][c]
  if(v>=7&&[1,2].includes(season)&&[0,17,25].includes(c)&&[54,56,40,30,31,41].includes(item.m))v+=1
  const w=k===3||k===10?1.2:k<3?1:.25
  sum+=v*w;mass+=w
  const impact=[4,7,10,12].includes(k)&&v<7?Math.max(4,v):w<1?9+(v-9)*w:v
  if(impact<worst){worst=impact;weak=[item,c]}
 }
 if(!mass)return null
 return {value:.75*worst+.25*sum/mass,weak,worst}
}
for(const m of allModels){
 const defaults=[...new Set([db[m].c,...palette18(m)])].filter(c=>style18[m][c]>=7&&tintas[c][field16(m)]>=8)
 if(jeans16(m))defaults.splice(0,defaults.length,13,30,6,64,31,65,8)
 if(m===54||m===106)defaults.splice(0,defaults.length,13,30,6,64)
 if(m===116)defaults.splice(0,defaults.length,1,5,6,0,3,8,13)
 const quick=defaults.filter(c=>c!==9||!defaults.includes(6)).slice(0,7).sort((a,b)=>order18(m,a,b))
 quick16[m]=canTint16(m)?quick.map(c=>tintID(m,c)):[m]
 for(const id of quick16[m])if(!families[m].includes(id))families[m].push(id)
 if(!families[m].includes(active[m]))active[m]=style18[m][db[m].c]>=7&&quick16[m].includes(m)?m:quick16[m][0]

}
const variants=Object.keys(db).map(Number)
const owned=new Set(read('owned',[]).filter(i=>Number.isInteger(i)&&db[i]))
let homeOnly=read('homeOnly',false)===true
function keepOwned(x){return ajustar25(x.map((i,k)=>k===14||owned.has(i)?i:null))}
if(homeOnly)look=keepOwned(look)
const available=m=>homeOnly?families[m].filter(i=>owned.has(i)):families[m]
const forSelection=()=>homeOnly?[...owned].map(i=>[i]):allModels.map(m=>[byModel(m)])
function homeButton(i,detail=false){
 const has=owned.has(i)
 return '<button class="own10" aria-label="'+(has?'Quitar de mi armario: ':'Añadir a mi armario: ')+info(i)+'" aria-pressed="'+has+'" onclick="markHome('+i+','+detail+')">'+(has?(homeOnly?'− Quitar de mi armario':'✓ La tengo'):'+ La tengo')+'</button>'
}
function markHome(i,fromDetail=false){
 stopRanking()
 const has=owned.has(i)
 if(has)owned.delete(i);else owned.add(i)
 if(homeOnly)look=keepOwned(look)
 const ok=put('owned',[...owned])
 if(homeOnly)render()
 else{
  $('home10').textContent='Mi armario · '+owned.size
  const b=$('outfit15-'+i)?.parentElement.querySelector('.own10')
  if(b){
   b.setAttribute('aria-pressed',String(!has))
   b.setAttribute('aria-label',(has?'Añadir a mi armario: ':'Quitar de mi armario: ')+info(i))
   b.textContent=has?'+ La tengo':'✓ La tengo'
  }
 }
 if(fromDetail){if(has&&homeOnly)modal.close();else detail(i)}
 if($('fondo35')){pintarFondo35();pintarOcasion35()}
 if(!ok)msg('No se pudo guardar en este navegador.')
}
function switchHome(on){mobileView(false);
 if(on===homeOnly)return
 stopRanking()
 let recupera=null
 if(on){
  put('catalogLook',look)
  look=keepOwned(look)
 }else{
  // Al volver, el conjunto que había. Si en Mi armario se ha hecho otro, se conserva y se ofrece recuperar el anterior.
  const antes=read('catalogLook',null)
  const igual=antes&&ids(keepOwned(antes)).join()===ids().join()&&modo25(keepOwned(antes))===modo25(look)
  if(!ids().length||igual)look=antes||look
  else if(antes&&ids(antes).length&&ids(antes).join()!==ids().join())recupera=antes
 }
 homeOnly=on;put('homeOnly',on)
 activate(look);filter(0);render()
 if(recupera)ofrecer55(recupera)
}
// Botón para volver al conjunto que se acaba de sustituir.
function ofrecer55(antes,contexto=null){
 last20=antes;ocasion20=contexto
 $('ideas').hidden=false;$('ideas').innerHTML='<button onclick="undo20()">↶ Recuperar conjunto anterior</button>'
}
function restoreSaved(j){mobileView(true);
 stopRanking();locks.clear()
 if(homeOnly&&ids(saved[j]).some(i=>!owned.has(i))){
   homeOnly=false;put('homeOnly',false);msg('Conjunto abierto en Catálogo. Incluye prendas que no tienes marcadas.')
 }
 const antes=look.slice()
 look=saved[j].slice();activate(look);modal.close();filter(0);render()
 if(antes.some(i=>db[i])&&ids(antes).join()!==ids().join())ofrecer55(antes)
}
function homeHint(){
 const missing=[]
 if(![...owned].some(i=>slot(i)===0))missing.push('una prenda superior')
 if(![...owned].some(i=>slot(i)===1||(!sin26&&suit(i))))missing.push(sin26?'un pantalón':'un pantalón o un traje')
 if(![...owned].some(i=>slot(i)===2))missing.push('calzado')
 return missing.length?'Para combinar, añade '+missing.join(' y ')+'.':''
}
function homeInfo(){
 show('Mi armario','<p>En Catálogo, elige el color de la prenda y pulsa <b>+ La tengo</b>. Puedes marcar varios colores del mismo modelo. Toca la marca otra vez para retirarla.</p><p>En <b>Mi armario</b>, Variar y Completar usan solo tus prendas y colores. Para incluir siempre una pieza, toca su foto en el conjunto y elige «Fijar al variar».</p><p>El mínimo se aplica a Variar. Completar mantiene las prendas elegidas y busca la mejor opción disponible. Si no tienes chaqueta, también puedes combinar tres piezas.</p><p>Las marcas y los conjuntos se guardan en este navegador y dispositivo. Al quitar una marca se conservan los conjuntos guardados.</p><button class="main full" onclick="modal.close();mobileView(false);switchHome(false);filter(0)">Ir al catálogo</button>')
}
function activate(x){for(let i of x)if(db[i])active[model(i)]=i;put('activeTones',active)}
activate(look)
function byModel(m){const id=active[m];return style18[m][db[id].c]<7?quick16[m][0]:id}
const ids=(x=look)=>order.map(s=>x[s]).filter(i=>db[i]),fmt=n=>n.toFixed(1).replace('.',','),info=i=>db[i].n+' · '+colors[db[i].c],pic=i=>photo(i),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
// El aviso se abre en la capa superior, para que se vea también sobre un diálogo. Admite un botón: [texto, función].
// El aviso con botón va dentro del diálogo abierto: fuera de él, el navegador no deja tocarlo.
const toast55=$('toast')
function msg(t,accion){
 const caja=toast55,sitio=accion&&document.querySelector('dialog[open]')||document.body
 if(caja.parentElement!==sitio)sitio.append(caja)
 caja.textContent=t
 if(accion){const b=document.createElement('button');b.textContent=accion[0];b.onclick=()=>{callar55();accion[1]()};caja.append(b)}
 if(caja.showPopover){if(caja.matches(':popover-open'))caja.hidePopover();caja.showPopover()}
 clearTimeout(tm);tm=setTimeout(callar55,accion?6000:Math.max(2600,t.length*55))
}
function callar55(){const caja=toast55;caja.textContent='';if(caja.hidePopover&&caja.matches(':popover-open'))caja.hidePopover()}
// Al repintar una zona, el foco vuelve al mismo botón. Sin esto, con teclado o lector de pantalla se pierde el sitio.
function conFoco55(caja,pinta,si){
 const a=document.activeElement,dentro=a&&a!==caja&&caja.contains(a)
 const k=!dentro?'':a.id?'#'+CSS.escape(a.id):a.getAttribute('onclick')?'[onclick="'+CSS.escape(a.getAttribute('onclick'))+'"]':''
 pinta()
 if(dentro&&!caja.contains(document.activeElement))((k&&caja.querySelector(k))||si?.())?.focus({preventScroll:true})
}
function show(t,b){conFoco55(modal,()=>show55(t,b),()=>modal.querySelector('.line button'))}
function show55(t,b){modal.innerHTML='<div class="line"><h2 id="tituloModal">'+t+'</h2><button aria-label="Cerrar" onclick="modal.close()">✕</button></div>'+b;enlazar31(modal);if(!modal.open)modal.showModal();modal.scrollTop=0}
function profile(){show('Tu perfil',lineaMedidas()+'<p>La valoración favorece colores profundos y fríos cerca de la cara, prendas de largo contenido, pantalones rectos o ligeramente estrechados y calzado de volumen moderado.</p>'+panelPerfil()+
'<section class="perfil29"><h3>Ayuda</h3><details><summary>Cómo usar el combinador</summary><ul><li><b>Añadir.</b> Toca una foto del catálogo para ver su ficha o «Añadir al conjunto» para llevarla directamente. Un traje sustituye a la chaqueta y al pantalón.</li><li><b>Colores.</b> Cambia las muestras bajo cada foto para probar otros tonos. Van de mayor a menor afinidad contigo y en los empates sale primero el más versátil.</li><li><b>Variar.</b> Propone conjuntos ordenados por nota y alterna prendas en los empates. En Catálogo usa el color activo de cada modelo y en Mi armario compara todos los que hayas marcado. Toca el contador para saltar a otra propuesta.</li><li><b>Fijar.</b> Abre una pieza de tu conjunto y pulsa «Fijar al variar» para conservarla.</li><li><b>Completar.</b> Mantiene tu selección, los complementos y las capas extra, y elige la mejor opción aunque no alcance el mínimo.</li><li><b>Tu conjunto.</b> Los dos iconos cambian la vista. Toca una pieza para saber por qué su color es dominante, secundario o de acento, para ampliarla o para retirarla.</li></ul></details><details><summary>Qué significan las notas y las imágenes</summary><p>La nota expresa un criterio de estilo. No predice la talla, la caída ni el ajuste real. La paleta es provisional.</p><p>Los colores de las fotos son orientativos. Las referencias externas se consultan por separado.</p></details></section>')}
function swatches(m,selected){
 const rows=homeOnly?available(m).slice().sort((a,b)=>order18(m,db[a].c,db[b].c)):quick16[m]
 const chips=rows.map(i=>'<button aria-label="'+info(i)+'" title="'+colors[db[i].c]+' · '+num11(tintas[db[i].c][field16(m)])+'/10" class="sw '+(selected===i?'marked':'')+'" style="--tone:'+hex[db[i].c]+'" onclick="paint('+i+')"></button>').join('')
 return chips+(!homeOnly&&canTint16(m)?'<button class="more16" onclick="open16('+selected+')">+ Más colores</button>':'')
}
function open16(i){
 const dlg=$('picker16'),m=model(i),field=field16(m)
 const sorted=tintas.map((_,c)=>c).sort((a,b)=>order18(m,a,b))
 const groups=[quick16[m].map(j=>db[j].c),[],[],[]]
 for(const c of sorted)if(!groups[0].includes(c))groups[style18[m][c]<7?3:tintas[c][field]>=8?1:2].push(c)
 dlg.innerHTML='<div class="line"><h2 id="colorTitle16">'+label(i)+'</h2><button aria-label="Cerrar colores" onclick="this.parentElement.parentElement.close()">✕</button></div><p>'+tintas.length+' tonos · '+({far:'Pantalón',shoe:slot(m)===4?'Cinturón':'Zapato o botín',sport:'Zapatillas',near:'Cerca del rostro'}[field])+'</p>'+
 groups.map((row,k)=>!row.length?'':'<h3>'+['Selección rápida','Otros tonos recomendados','Con matices','Poco habituales en esta prenda'][k]+'</h3>'+(k===3?'<p class="warn22">Puedes elegirlos. Para tu estilo discreto suelen llamar demasiado la atención en esta prenda, aunque el color te favorezca. Alternativas habituales · '+palette18(m).slice(0,2).map(c=>colors[c]).join(' y ')+'.</p>':'')+'<div class="palette16">'+row.map(c=>'<button aria-pressed="'+(db[i].c===c)+'" onclick="pick16('+i+','+c+')"><i style="background:'+hex[c]+'"></i><span>'+colors[c]+(db[i].c===c?' ✓':'')+(k===3?'<small>Uso poco habitual</small>':'')+'</span></button>').join('')+'</div>').join('')
 dlg.showModal();dlg.scrollTop=0
}
function pick16(i,c){
 const m=model(i),id=tintID(i,c)
 if(!families[m].includes(id)){
  families[m].push(id);variants.push(id)
  put('moreColors',[...new Set([...read('moreColors',[]),id])])
 }
 $('picker16').close()
 const search=$('query'),words=search.value.trim().split(/\s+/)
 const name=norm(label(id)+' '+alias22(c)+' '+colors[c]+' '+tabs[group(id)]+' '+(jeans16(m)?'jeans denim':''))
 if(search.value&&!words.every(w=>name.includes(norm(w))))search.value=label(id)
 paint(id)
}
function paint(i){
 if(modal.open&&modal.querySelector(".ficha28"))return detail(i)
 if(style18[model(i)][db[i].c]<7)msg(warning22(model(i),db[i].c))
 const m=model(i),s=look.findIndex(v=>model(v)===m)
 active[m]=i;put('activeTones',active)
 if(s>=0){
   stopRanking()
   if(locks.delete(look[s]))locks.add(i)
   look[s]=i;render()
 }else toggle(i)
 if(modal.open)detail(i)
}
// Buscador de prendas: entiende plurales, femeninos y otras formas de decir lo mismo.
const buscadas55=t=>palabras39(norm(t).replace(/pasley|cachemira persa/g,'paisley')).filter((w,_,a)=>a.length<2||!vacias39.has(w)).map(w=>{const r=raiz39(w),s=raicesIguales39[r];return {w,r,s:r==='bot'||r==='bota'?'botin':s}})
function cumple55(words,texto){
 const ps=palabras39(texto).map(p=>[p,raiz39(p)])
 return words.every(({w,r,s})=>{const base=w.length>3?w.replace(/s$/,''):w;return ps.some(([p,q])=>p.startsWith(base)||q===r||s&&q===s)})
}
function list(){
 $('catalog10').setAttribute('aria-pressed',String(!homeOnly))
 $('home10').setAttribute('aria-pressed',String(homeOnly))
 $('home10').textContent='Mi armario · '+owned.size
 $('sort18').hidden=homeOnly
 $('boardTitle').textContent=homeOnly?'Mi armario':'Tu conjunto'
 const words=buscadas55($('query').value)
 const a=[]
 for(const m of tab===pestana48?prendas48.keys():allModels){
  if(tab===9?!print20[m]:tab&&tab!==pestana48&&db[m].g!==tab)continue
  const matches=available(m).filter(i=>cumple55(words,norm(label(i)+' '+alias22(db[i].c)+' '+(print20[m]?'estampados ':'')+(esCantabrica48(m)?'cantabrico donosti donostia ':'')+colors[db[i].c]+' '+tabs[group(i)]+' '+(db[i].c===0?'blanca puro':db[i].c===8?'marengo':db[i].c===12?'marrón oscuro':'')+' '+(jeans16(m)?'vaquero jeans denim':'')+(blazer30.includes(m)?' americana chaqueta':'')+(suit(i)?' traje':'')+([58,59,110,111].includes(m)?' abrigo':'')+([72,73].includes(m)?' reloj':''))))
  if(homeOnly)a.push(...matches);else if(matches.length)a.push(matches.includes(active[m])?active[m]:matches[0])
 }
 $('count').textContent=homeOnly?(a.length===1?'1 prenda propia':a.length+' prendas propias'):a.length+(a.length===1?' modelo':' modelos')+' · '+tintas.length+' tonos en la paleta'
 let key=homeOnly+':'+a.join()+':'+ids().join()
 if($('grid').dataset?.key===key)return
 if($('grid').dataset)$('grid').dataset.key=key
 $('grid').innerHTML=a.map(i=>'<div class="product"><button class="tile '+(look.includes(i)?'sel':'')+'" aria-haspopup="dialog" onclick="detail('+i+')"><div class="photo">'+pic(i)+'</div><b>'+label(i)+'</b>'+chip12(i)+(look.includes(i)?badge(i):'')+'</button>'+(!homeOnly&&canTint16(model(i))?'<div class="tones">'+swatches(model(i),i)+'</div>':'')+(style18[model(i)][db[i].c]<7?'<small class="warn22">Poco habitual en esta prenda</small>':'')+outfitButton(i)+examplesBtn20(i)+homeButton(i)+'</div>').join('')||(homeOnly&&!owned.size?'<div style="grid-column:1/-1"><p>Marca las prendas que tienes en casa con «+ La tengo» en el color que corresponda.</p><button class="second" onclick="switchHome(false)">Ver catálogo</button></div>':busqueda32($('query').value)||'<div class="aviso32"><p>No hay prendas con esas palabras.</p><button class="second full" onclick="abrirBuscador39($(\'query\').value)">Buscar en toda la aplicación</button></div>')
}
function filter(t){tab=t;$('query').value='';Array.from($('cats').children).forEach((el,i)=>el.classList.toggle('active',t===i));const c=$('cats'),b=c.children[t];c.scrollLeft=b.offsetLeft-c.offsetLeft-(c.clientWidth-b.offsetWidth)/2;list();subirPrendas56()}
$('cats').innerHTML=[...tabs,'Estampados','Cantábrico'].map((x,i)=>'<button onclick="filter('+i+')">'+x+'</button>').join('')
$('query').oninput=()=>{list();subirPrendas56()}
// En el móvil las prendas se desplazan con la página entera. En pantallas grandes, dentro de su panel.
const enPagina56=()=>matchMedia('(max-width:650px)').matches
function subirPrendas56(){
 if(!enPagina56())return $('grid').scrollTop=0
 const y=$('grid').getBoundingClientRect().top+scrollY-$('cats').offsetHeight-parseFloat(getComputedStyle($('cats')).top)-8
 if(scrollY>y)scrollTo(0,y)
}
const cuts=[[10,9.5,9.5,8.5,7,7,4,3,2,5],[10,10,9.5,9,9,8.5,9.5,9.5,9,8],[9.5,9,9,8.5,8.5,8,6,5,9,8.5],[9.5,9.5,9,9,8.5,8.5,6,5,3,2],[9,9,9,9,8.5,9,8.5,8.5],[10,10,9.5,9.5,9,9,9,8.5,8.5,5],[9.5,9.5,9.5,9,9,9,9,5,7,9],Array(10).fill(8.5),[8,9,4,9,9,9,9.5,10]]
const cut=i=>cuts[Math.floor(i/10)][i%10],tone=i=>[9,9.7,9.5,8.4,9.4,9.2,8.9,9,9.4,9,6.2,6.4,8.3,9][db[i].c]
function form(i){if([9,19,39,67].includes(i))return 0;if([20,21,23,27,28,31,42,43,45,56,58,65,86].includes(i))return 3;if(i<10||[30,36,37,38,40,54,55,59,60,63,66,68,81].includes(i))return 1;return 2}
const avg=a=>a.reduce((s,n)=>s+n,0)/a.length
const clamp=n=>Math.min(10,Math.max(1,n))
const weights=[25,25,15,15,5,5,10]
const factors=['Coherencia estilística','Morfología y proporciones','Colorimetría personal','Armonía cromática','Tejidos y temporada','Vigencia estética','Versatilidad del color en la prenda']
const shades=colors
const seasonList=['Todo el año','Primavera','Verano','Otoño','Invierno']
const occasions=['Sin ocasión concreta','Diario','Trabajo','Reunión profesional','Cena informal','Cena elegante','Fin de semana','Viaje','Celebración','Ceremonia']
let season=read('season',0),occasion=read('occasion',0)
function face(x,override,db,mode){
const neck=[7,0,9,3,10,12].filter(s=>db[x[s]]&&!(s===9&&[11,12,13].includes(x[0])))
if(!neck.length)return null
const codes=neck.map(s=>s===0&&override!=null?override:db[x[s]].c)
const exposure=neck.map((s,i)=>i===0?1:(s===9&&mode==='Abierta'?.92:s===9&&mode==='Entreabierta'?.42:[9,7].includes(s)?.28:s===3?.31:.45)*(neck[0]===7?.45:1))
const sum=exposure.reduce((a,b)=>a+b,0)
const values=codes.map(c=>tintas[c].near)
const light=codes.some(c=>lightness[c]>=78),dark=codes.some(c=>lightness[c]<=35)
const bonus=light&&dark?.24:light&&codes.includes(3)?.15:0
const value=clamp(values.reduce((n,v,i)=>n+v*exposure[i],0)/sum+bonus)
return {codes,values,exposure,sum,bonus,value,light,dark}}
const colorLimit=v=>v<4?6.5:v<5?7.5:10
// Lightness bands refer to the catalogue swatches, not a measured complexion.
const lightness=tintas.map(t=>{
 const [r,g,b]=t.hex.slice(1).match(/../g).map(h=>parseInt(h,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 const y=.2126*r+.7152*g+.0722*b
 return Math.round(y>216/24389?116*Math.cbrt(y)-16:903.3*y)
})
const family=c=>({70:8,71:56,13:1,28:1,35:1,9:6,54:66,67:68,37:2,45:5,47:18}[c]??c)
const accent=c=>strong22.has(c)||[2,4,5,18,32,37,39,45,46,47,50,52].includes(c)
const sameLeather22=(a,b)=>a===b||darkBrown22.includes(a)&&darkBrown22.includes(b)||black22.includes(a)&&black22.includes(b)
function harmony(x,color,notes,good,db){
 const [t,p,s,j,b,w,g,f,socks,base,over]=x
 const major=[t,p,j,over].filter(i=>db[i]).map(color)
 const [tc,pc,sc,jc]=[t,p,s,j].map(color)
 const visible=[t,j,over,base,f].filter(i=>db[i]&&!(i===base&&[11,12,13].includes(t))).map(color)
 const range=a=>Math.max(...a.map(c=>lightness[c]))-Math.min(...a.map(c=>lightness[c]))
 const mainAccent=[...new Set(major.filter(accent))]
 const contrast=visible.length>1&&range(visible)>=32
 const different=tc!=null&&jc!=null&&family(tc)!==family(jc)
 const monochrome=major.length>=3&&new Set(major.map(family)).size===1
 const texture=[50,52,54,83].includes(j)&&[2,10,11,12,13,17,18,19,87].includes(t)
 let v=8
 if(monochrome){
   v=contrast?8.15:texture?6.6:5.25
   if(!contrast)notes.push('Las tres prendas principales se funden en un solo tono. Prueba un pantalón gris medio o deja ver un cuello blanco.')
   else good.push('El contraste en el cuello separa el rostro del conjunto tonal.')
 }else{
   if(visible.length>=2){
     if(contrast){v+=.85;good.push('La diferencia de luminosidad entre las capas enmarca la cara.')}
     else if(!different&&jc!=null){v-=texture?.6:1.55;notes.push('La chaqueta y la parte superior se confunden. Prueba un cuello más claro o una capa burdeos.')}
     else if(different&&range(visible)<12&&!texture)v-=.45
   }
   if(major.length>1&&range(major)>=24)v+=.55
   if(mainAccent.length===1){v+=.5;if(major.length>=3&&major.filter(accent).length===1)good.push('El '+shades[mainAccent[0]].toLowerCase()+' destaca sobre una base de tonos neutros.')}
   if(mainAccent.length>1){v-=1.65*(mainAccent.length-1);notes.push('Hay varios tonos intensos en superficies grandes. Dejaría uno y usaría gris o marino en el resto.')}
   if(major.filter(accent).length>mainAccent.length)v-=.85
   if(major.length===3&&range(major)<14&&!contrast)v-=.85
   if(tc===pc&&pc!=null&&contrast)v+=.3
   if(texture)v+=.25
 }
 const lower=[pc!=null?tintas[pc].far:null,sc!=null?tintas[sc][field16(db[s].m)]:null].filter(c=>c!=null)
 if(lower.length)v+=.18*(avg(lower)-8)
 if(sc!=null&&pc!=null&&Math.abs(lightness[sc]-lightness[pc])<12&&sc!==0)v+=.15
 if(sc===0&&visible.includes(0))v+=.25
 if(major.some(c=>family(c)===6)&&major.some(c=>family(c)===1)&&!contrast&&range(major)<18&&!texture){v-=.6;notes.push('El marino y el negro se distinguen mejor con una textura marcada o un cuello claro.')}
 if(db[b]&&db[s]&&db[b].m!==151&&field16(db[s].m)==='shoe'&&!sameLeather22(color(b),sc)){v-=1.6;notes.push('Cambiaría el cinturón para que acompañe al calzado.')}
 if(db[socks]&&socks===79&&[61,64,68,69].includes(s))v-=.7
 return clamp(v)
}
const legType=p=>[30,40,39].includes(p)?0:[31,42,43,45].includes(p)?2:1
const jacketType=j=>[56,58].includes(j)?2:[50,51,52,83].includes(j)?1:0
const shoeType=s=>[60,63,66].includes(s)?0:[61,64,69].includes(s)?1:s===62?2:s===65?3:4
function ensemble(t,p,s,j){
 let a=legType(p),b=shoeType(s),c=jacketType(j)
 let topType=t<10||t===19?0:[20,21,23,27,28,86].includes(t)?2:1
 let matches=[
 [[9.5,9,7.8,5.6,6],[9,9,9.3,7.8,5],[6.7,9,9.4,9.6,3]][a][b],
 [[9.3,9,6.8],[8.6,9.3,9.3],[6.5,8,9.6]][topType][a],
 [[9.6,8.5,6.8,5,6],[8.5,9.5,9.1,7.6,5],[6.6,9.1,9.5,9.5,3]][topType][b]]
 if(db[j])matches.push(
 [[9.5,8.4,5.4],[9,9.3,8.7],[7.6,8.8,9.6]][c][a],
 [[9.4,8.1,5.6],[8.8,9.4,8.2],[6.8,9.3,9.6]][c][topType],
 [[9.5,8.4,6.9,5.1,6],[8.5,9.5,9,7.8,5],[6.7,9.1,9.4,9.6,3]][c][b])
 return avg(matches)*.68+Math.min(...matches)*.32
}
function finishing(x,good,db){
 const [t,p,s,j,b,w,g,f]=x
 let gain=0
 if(db[b]&&sameLeather22(db[b].c,db[s].c)&&group(t)===3){
   gain+=.24;good.push('El cinturón recoge el color del calzado con la camisa por dentro.')}
 if(db[w]&&form(t)>0&&![67,68].includes(s)){
   let echo=[t,p,j].some(i=>db[i]&&(w===72?[1,7,13]:[0,3,7]).includes(db[i].c))
   if(echo){gain+=.24;good.push('La esfera del reloj repite un tono del conjunto en un detalle pequeño.')}}
 if(g===74&&[1,2].includes(season)&&[0,1,4,6,7].includes(occasion)&&[12,10].includes(db[s].c)){
   gain+=.3;good.push('El carey oscuro enlaza con el marrón del calzado.')}
 if(f===76&&season===4&&[52,58,59,80].includes(j)&&db[f].c===3){
   gain+=.4;good.push('La bufanda aporta abrigo y un gris neutro junto al rostro.')}
 return Math.min(.42,gain)
}

function score(selection,override){
 const mode=modo25(selection)
 if(mode==='Cerrada'){selection=selection.slice();selection[9]=null}
 const reverse={},x=[],fullSuit=suit(selection[3])
 for(let k=0;k<selection.length;k++){
  const i=selection[k];if(!db[i])continue
  let r=ref(i)
  if(reverse[r]&&k===9)r=[0,21,22,23].find(n=>!reverse[n])
  if(reverse[r]&&k===10)r=59
  reverse[r]=db[i];x[k]=r
 }
 if(fullSuit){x[1]=31;reverse[31]=db[selection[3]]}
 const result=evaluate(x,override,reverse,selection,fullSuit,mode)
 return result
}
function evaluate(x,override,db,selection,fullSuit,mode){
let all=ids(x),core=all.filter(i=>slot(i)<=3),parts=[],notes=[],limits=[],good=[],f=face(x,override,db,mode)
const [top,pant,shoe,outer,belt,,,scarf,,base,over]=x
const has=(...a)=>a.some(i=>all.includes(i)),color=i=>i===top&&override!=null?override:db[i]?.c
const vals=Array(7).fill(null),complete=[0,1,2].every(k=>db[x[k]])
const limit=(n,t)=>limits.push([n,t])
const shorts=model(selection[1])===112, tie=x[11]!=null
if(shorts&&([58,59,52].includes(outer)||[61,64,65,68,69].includes(shoe)||[12,13,17,18].includes(top)))limit(5.9,'La bermuda pide capas ligeras y calzado de verano')
if(fullSuit&&top===19)limit(5.9,'Prueba una camisa o un polo de punto con el traje')
if(tie&&mode&&mode!=='Cerrada')limit(4.9,'Cierra la camisa para llevar corbata')
if(tie&&db[top]&&group(top)!==3&&group(base)!==3)limit(4.9,'La corbata necesita una camisa')
if(tie&&[60,63,66,67].includes(shoe))limit(5.9,'La corbata pide calzado más formal')
if(x[13]!=null&&outer!==56)notes.push('El pañuelo de bolsillo se luce con traje o americana.')
if(f){vals[2]=f.value
if(f.codes.length>1&&f.values[0]>=8&&f.values.some((n,k)=>k>0&&n<7))good.push('El '+colors[f.codes[0]].toLowerCase()+' junto a la cara suaviza el efecto del tono menos favorable de la otra capa.')

if(f.value<5)limit(colorLimit(f.value),'Colorimetría por debajo de '+(f.value<4?'4':'5'))
if(f.value<8)notes.push('Cerca de la cara probaría azul marino o un cuello blanco visible para aumentar el contraste.')
else good.push('El '+shades[f.codes[0]].toLowerCase()+' junto al rostro '+(f.light&&f.dark?'crea contraste entre capas claras y oscuras.':'encaja con tu paleta personal.'))}
if(core.length){
let worst=core.slice().sort((a,b)=>cut(a)-cut(b))[0]
let continuity=db[pant]&&db[shoe]&&lightness[color(pant)]<=35&&lightness[color(shoe)]<=35&&Math.abs(lightness[color(pant)]-lightness[color(shoe)])<=17
vals[1]=clamp(.65*avg(core.map(cut))+.35*cut(worst)+(continuity?.15:0))
if(cut(worst)<7.5)notes.push(['Prueba un cuello redondo y un largo contenido.','Un corte recto o tapered moderado da espacio al muslo.','Un calzado menos voluminoso equilibra mejor el bajo.','Una cazadora corta ayuda a definir la cintura.'][slot(worst)])
if(has(8)&&has(38,39))limit(6.9,'Desequilibrio entre largo y volumen')
vals[5]=avg(core.map(i=>[8,38,39,67,7].includes(i)?6.8:[6,37,55].includes(i)?8.1:[3,9,26,27].includes(i)?7.8:9.2))
let winter=has(12,13,17,18,28,29,43,44,52,58,59,76),summer=has(9,24,46,85),warm=has(50,51,52,53,56,57,58,59,80,81,82,83)
if([102,108,109,111,115,143].includes(model(selection[3]))||model(selection[0])===107||x[12]!=null)winter=true
if(shorts||model(selection[3])===103||[118,119].includes(model(selection[2])))summer=true
let fabric=winter&&summer?6.2:has(42,43,45)&&has(11,12,13,17,56,58,61,62,65)?9.5:has(40,30)&&has(50,51,54,57,61,64)?9.3:8
if(season===2&&winter||season===4&&summer&&!warm){fabric-=3.5;notes.push('Revisaría el grosor de las capas para la estación seleccionada.')}
else if(season===4&&!winter&&!has(10,14,15,87,80)&&!db[over])fabric-=2.2
else if(season===4&&winter||season===2&&summer)fabric+=.4
vals[4]=clamp(fabric)}
if(all.length>1){
vals[3]=harmony(x,color,notes,good,db)
if(vals[3]<4)limit(6.9,'Colores que compiten entre sí')}
if(core.length>1){
if(db[top]&&db[pant]&&db[outer]&&!fullSuit&&[top,pant,outer].every(i=>family(color(i))===family(color(top)))&&!(f?.dark&&f?.light)&&![50,52,54,83].includes(outer))limit(8.2,'Falta separación entre las tres prendas principales')
if(db[top]&&db[pant]&&db[shoe]&&[top,pant,shoe,outer].filter(i=>db[i]).every(i=>family(color(i))===6)&&!f?.light){limit(8.2,'Negro de arriba abajo');notes.unshift('Añadiría blanco o azul hielo en el cuello para romper el bloque negro.')}
if(!fullSuit&&[42,43,45].includes(pant)&&[60,63,66].includes(shoe))limit(7.9,'Pantalón de vestir con zapatillas. Probaría mocasines o botines.')
if(outer===56&&[57,82,55,59].includes(over))limit(5.9,'Esta capa exterior comprime la americana')

let styles=core.map(form),dif=Math.max(...styles)-Math.min(...styles),v=[9.6,9.2,8.1,6.4][dif],serious=[]
if(top===19&&outer===56)serious.push('La sudadera y esta americana tienen estructuras muy distintas.')
if(has(31,42,45)&&shoe===67)serious.push('La deportiva voluminosa compite con la línea del pantalón de vestir.')
if(has(19,9)&&shoe===65)serious.push('El Derby de vestir contrasta demasiado con la parte deportiva.')
if(has(11,12,13)&&db[base]&&group(base)!==1)limit(4.9,'Los cuellos se superponen')
if(outer===56&&db[over]&&![58].includes(over))limit(4.9,'El exterior no admite bien la americana')
if(outer===56&&[10,12,13,17,18,87].includes(top))notes.push('Bajo la americana elegiría punto fino para evitar volumen en las mangas.')
if(shoe===65&&[9,16].includes(top))serious.push('Este calzado de vestir pide una parte superior más formal.')
if(outer===56&&top===9)serious.push('Para la americana, elige camisa, polo de punto o jersey fino.')
if(shorts&&[56,58,59,52].includes(outer)&&model(selection[3])!==103)serious.push('Con bermuda elegiría una capa ligera e informal.')
if([42,43,45].includes(pant)&&[19,9].includes(top))serious.push('El pantalón de vestir pide una capa superior más cuidada.')
if(tie&&[30,40].includes(pant)&&[60,63,66,67].includes(shoe))serious.push('Prescindiría de la corbata con vaqueros y zapatillas.')
if(serious.length){v-=2;notes.unshift(...serious);limit(serious.length>1?4.9:5.9,'Incompatibilidad de estilos')}
if(outer===56&&shoe===60&&has(40,41,30))v=Math.max(v,8.9)
if(occasion){let target=[0,1.3,2,2.7,1.7,2.5,1.1,1.2,2.4,3][occasion],distance=Math.abs(avg(styles)-target)
v-=Math.max(0,distance-.25)*3.3
if(distance>1.5||occasion===9&&has(9,19,67))limit(5.9,'Formalidad inadecuada para la ocasión')}
if(complete){
 const match=ensemble(top,pant,shoe,outer)
 v=.28*v+.72*match+finishing(x,good,db)
 if(match<7)notes.push('La formalidad del calzado y el pantalón se aleja del estilo de la parte superior.')
}
if(tie&&outer===56&&group(top)===3)v+=.18
if(x[13]!=null&&outer===56&&color(x[13])===0)v+=.12
if(x[12]!=null&&season===2)v-=1.4
if(shorts&&[60,62,63,66].includes(shoe)&&season===2)v+=.3
vals[0]=clamp(v)}
if(mode&&mode!=='Cerrada'){
 const par=pareja27(selection)
 if(par?.plus){
  if(vals[0]!=null)vals[0]=clamp(vals[0]+.25)
  good.push(par.msg)
 }else if(par){
  if(vals[0]!=null)vals[0]=clamp(vals[0]-(par.max<8?1.5:.7))
  limit(par.max,'Camiseta visible y camisa')
  notes.unshift(par.msg)
 }
}
const fit=fit18(selection,override)
if(fit){
 vals[6]=fit.value
 if(fit.worst<7){
  const [piece,c]=fit.weak
  const cap=fit.worst<4?6.5:7.9
  limits.push([cap,label(piece.i)+' en '+colors[c].toLowerCase()+' · poco habitual en esta prenda','style18'])
  notes.unshift(warning22(piece.m,c))
 }
 const vivid=[0,1,2,3,10].filter(k=>selection[k]!=null&&strong22.has(k===0&&override!=null?override:db[x[k]]?.c))
 if(vivid.length>1){
  limit(7.5,'Varios tonos intensos en prendas principales')
  notes.unshift('Dejaría una sola pieza intensa y elegiría las demás en tonos neutros.')
 }else if(vivid.length&&loud22.has(vivid[0]===0&&override!=null?override:db[x[vivid[0]]]?.c)){
  limit(8.2,'El tono vivo domina el conjunto')
  notes.unshift('Reservaría este tono para un detalle pequeño, sobre todo con tu preferencia por la discreción.')
 }
}
if([top,outer,base].some(v=>db[v]?.m>=132||db[v]?.m===107))impact20(selection,vals,limit,notes,good)
for(const a of avisos24(selection))limit(a.max,reglas30[a.regla][1])
if(occasion===9&&fullSuit&&!tie)notes.push('Para completar una ceremonia añadiría corbata de seda, más oscura que la camisa.')
if(occasion===9&&fullSuit&&db[shoe]&&!black22.includes(color(shoe)))notes.push('El marrón oscuro sirve en una ceremonia de día. De noche elegiría calzado negro.')
if(fullSuit&&db[shoe]&&[8,70].includes(color(pant))&&!black22.includes(color(shoe)))notes.push('Con traje marengo, el zapato negro es la opción más segura.')
vals.forEach((v,i)=>{if(v!=null)parts.push([factors[i],v,weights[i]])})
function weighted(a){return a.length?a.reduce((s,[,v,w])=>s+v*w,0)/a.reduce((s,[,,w])=>s+w,0):null}
let raw=weighted(parts),general=weighted(parts.filter(p=>![factors[1],factors[2]].includes(p[0])))
limits.sort((a,b)=>a[0]-b[0]);let cap=limits[0],total=raw===null?null:Math.min(raw,cap?.[0]??10)
if(general!=null)for(const l of limits)if(!l[1].startsWith('Colorimetría'))general=Math.min(l[0],general)
return {raw,total,general,parts,fit,f,limits,notes,good,complete,text:notes[0]||(!complete?'Añade una prenda superior, un pantalón y calzado para completar la valoración.':good[0]||'El conjunto mantiene una línea equilibrada.')}}
function options(list,index){return list.map((v,i)=>'<option value="'+i+'" '+(index===i?'selected':'')+'>'+v+'</option>').join('')}
function contextChange(el,key){stopRanking();if(key==='season')season=+el.value;else occasion=+el.value;put(key,+el.value);report();if(modal.open)detailsScore()}
function alternatives(){
return [0,1,2,3].filter(s=>db[look[s]]).map(s=>forSelection().filter(([i])=>!suit(i)&&!(suit(look[3])&&[1,3].includes(s))&&slot(i)===s&&i!==look[s]&&!look.includes(i)&&!(s===3&&db[look[10]]&&[58,59].includes(i))).map(([i])=>{let t=look.slice();if(s===0)elegir25(t,i);else t[s]=i;return [i,score(t).total]}).sort((a,b)=>b[1]-a[1])[0]).filter(Boolean).sort((a,b)=>b[1]-a[1]).slice(0,2)}
function comparison(value){const x=look.slice();x[0]=tintID(model(x[0]),+value);let r=score(x);$('trial').innerHTML='Colorimetría <b>'+r.f.value.toFixed(2).replace('.',',')+'</b> · Personal <b>'+fmt(r.total)+'</b>'+(r.limits.length?' · Límite '+fmt(r.limits[0][0]):'')}
function breakdown(){
let r=score(look),f=r.f
show('Colorimetría personal',!f?'<p>Elige una prenda cerca de la cara.</p>':'<p>Los tonos más visibles junto al rostro pesan más. Los porcentajes son estimaciones.</p>'+f.values.map((n,j)=>'<div class="metric"><span>'+dot11(f.codes[j])+' · '+origen23(f.codes[j])+' · '+Math.round(100*f.exposure[j]/f.sum)+' %</span><b>'+fmt(n)+'</b></div>').join('')+(f.bonus?'<p>Contraste claro y oscuro +'+f.bonus.toFixed(2).replace('.',',')+' (máximo 10).</p>':'')+'<section>Nota de color <b>'+f.value.toFixed(2).replace('.',',')+' / 10</b></section><p>El cuello visible y la bufanda modifican el peso del color principal. Estos valores son estimaciones para tu perfil, sin análisis automático de la piel.</p>'+(db[look[0]]?'<label>Comparar otro tono de la prenda superior<select class="ctx" onchange="comparison(this.value)">'+options(shades,db[look[0]].c)+'</select></label><p id="trial"></p><small>La prueba solo calcula el efecto sobre la nota. La foto y el conjunto se mantienen.</small>':'')+'<button class="main full" onclick="detailsScore()">Volver al desglose</button>')
if(f&&db[look[0]])comparison(db[look[0]].c)}
let desglose55=false
// Qué mide cada criterio, dicho sin jerga.
const llano55={'Coherencia estilística':'Si las prendas pegan entre sí','Morfología y proporciones':'Si los cortes y largos te favorecen','Colorimetría personal':'Si el color de cerca de la cara te sienta bien','Armonía cromática':'Si los colores se llevan bien','Tejidos y temporada':'Si las telas van con la época del año','Vigencia estética':'Si se ve actual','Versatilidad del color en la prenda':'Si es un color fácil para esa prenda'}
function report(){
contexto55()
let r=score(look),{total,parts,text,complete}=r,n=total?fmt(total):'—'
$('complete').hidden=complete&&(sin26||db[look[3]]!=null)
if(!$('suggest').disabled)$('suggest').textContent='Variar'
$('quick').textContent=n+' / 10 '+(complete?'ⓘ':'parcial')
let choices=complete?alternatives().filter(([,v])=>+fmt(v).replace(',','.')>+n.replace(',','.')):[]
$('report').innerHTML='<div class="eyebrow">'+(complete?'Nota personal':'Nota provisional')+'</div><div class="score">'+n+'<span> / 10</span></div><div class="box"><h3>'+(!complete?'Selección parcial':r.limits.length?'Revisaría la combinación':total>=9?'Excelente':total>=8?'Muy favorecedor':total>=7?'Buen conjunto':'Mejorable')+'</h3>'+textos30(r)+'</div>'+bloque24(avisos24(look))+r.limits.filter(([,t],k)=>r.limits.findIndex(l=>l[1]===t)===k).map(([v,t])=>'<p><b>Máximo '+fmt(v)+'</b> · '+t+'</p>').join('')+'<div class="contexts"><select class="ctx" aria-label="Ocasión" onchange="contextChange(this,\'occasion\')">'+options(occasions,occasion)+'</select><select class="ctx" aria-label="Estación" onchange="contextChange(this,\'season\')">'+options(seasonList,season)+'</select></div>'+(parts.length?'<details class="desglose55"'+(desglose55?' open':'')+' ontoggle="desglose55=this.open"><summary>De dónde sale la nota</summary><small>Estética general, sin contar tu físico ni tu tono · '+(r.general?fmt(r.general):'—')+'</small>'+parts.map(([k,v,w])=>'<div class="metric"><span>'+k+' · '+w+' %<small>'+llano55[k]+'</small></span><b>'+fmt(v)+'</b></div><div class="bar"><div style="width:'+v*10+'%"></div></div>').join('')+(r.f?'<button class="link" onclick="breakdown()">Comparar colores y ver el desglose</button>':'')+'<button class="link" onclick="criteria()">Cómo se calcula</button></details>':'')+'<button class="second full" onclick="layers()">Añadir o cambiar capas</button>'+(choices.length?'<h3>Si cambias una pieza</h3>'+choices.map(([i,v])=>'<button class="mini" style="text-align:left;width:100%" onclick="modal.close();toggle('+i+')">'+pic(i)+'<span style="flex:1">'+info(i)+'</span><b>'+fmt(v)+'</b></button>').join(''):'')+'<h3>Selección · '+ids().length+'</h3>'+ids().map(i=>'<div class="mini">'+pic(i)+'<div>'+db[i].n+'<br><small>'+colors[db[i].c]+'</small>'+badge(i)+'</div><button aria-label="Quitar '+db[i].n+'" onclick="modal.close();toggle('+i+')">×</button></div>').join('')
}
function criteria(){show('Criterios personales',factors.map((s,i)=>'<div class="metric">'+s+'<b>'+weights[i]+' %</b></div>').join('')+'<p>Los estampados ajustan la coherencia y la versatilidad según escala, densidad, contraste y superficie visible. Dos dibujos de tamaño parecido limitan la nota a 7,4. Para la paleta se estima el tono de fondo. Son criterios de estilo orientativos.</p><p>La versatilidad valora si el color es habitual y discreto en ese tipo de prenda. Pesa más la pieza que más llama la atención. Es una preferencia de estilo. Un color poco habitual en una prenda principal limita la nota a 7,9 y uno muy llamativo en esa prenda, a 6,5. Un tono muy vivo en una pieza principal admite hasta 8,2 y varios intensos hasta 7,5. Los detalles pequeños pesan menos. Son preferencias de estilo para ti. Las capas de tonos parecidos necesitan un contraste visible o una textura diferenciada. Comparo la prenda superior, la chaqueta, el pantalón y el calzado por parejas. Un contraste bien resuelto puede funcionar incluso entre estilos distintos.</p><p>Variar propone hasta cuarenta ideas. Primero, un ejemplo por estructura con referencia que supere los filtros. Después, las demás por nota. La referencia no añade puntos. Si no has elegido complementos, puede añadir uno cuando mejore la nota. Se conservan los complementos que hayas elegido.</p><p>La nota personal pondera los siete criterios. La general usa estilo, armonía, tejidos, vigencia y versatilidad del color, normalizados sobre diez. Las notas parciales solo incluyen criterios disponibles.</p><p>Los avisos y la nota siguen las mismas reglas. Un aviso «Mejor evitar» limita la nota a 7,4 como máximo y uno «Con matices», a 8,4. Alguna regla fija un tope propio. Variar descarta los conjuntos con avisos.</p><p>Colorimetría por debajo de 4 limita la nota personal a 6,5. Desde 4 y por debajo de 5, a 7,5. Se aplica el límite más bajo que corresponda sin sumar penalizaciones al resultado.</p><p>Los tejidos, la temporada, el corte y la vigencia se estiman por tipo de prenda. No conocemos el ajuste real ni el gramaje. Las referencias de estilo y la paleta son orientativas. La ocasión y la estación activas también se aplican a los conjuntos guardados.</p><button class="second full" onclick="goGuide(\'criterio30\')">Reglas de estilo y fuentes</button><button class="main" onclick="profile()">Ver perfil</button>')}
function layers(){show('Capas visibles','<p>Elige camisa y camiseta en el catálogo en cualquier orden. En Tu conjunto podrás abrir o cerrar la camisa. Aquí puedes cambiar las capas.</p><button class="second full" onclick="open19()">Guía de camisas y cuellos</button>'+[9,10].map(s=>'<label>'+(s===9?'Debajo · cuello visible':'Por encima · abrigo')+'<select class="ctx" onchange="setLayer('+s+',this.value)"><option value="">Sin capa extra</option>'+forSelection().filter(([i])=>i!==look[0]&&i!==look[3]&&(s===9?[1,3].includes(group(i))||[16,84].includes(model(i)):[58,59,110,111].includes(model(i)))).map(([i])=>'<option value="'+i+'" '+(look[s]===i?'selected':'')+'>'+info(i)+'</option>').join('')+'</select></label>').join('')+'<button class="main full" onclick="modal.close()">Ver conjunto</button>')}
function setLayer(s,v){stopRanking();look[s]=v===''?null:+v;render()}
function detailsScore(){show('Tu valoración',$('report').innerHTML)}
function layout(f){flat=f;put('view',f);render()}
function label(i){
const n=db[i].n
if([70,71].includes(model(i))&&i!==model(i))return 'Cinturón de piel'
i=model(i)
if(i>=30&&i<=39)return (i===30?'Vaquero ':'Pantalón ')+n
if(i>=42&&i<=47)return 'Pantalón de '+n.toLowerCase()
if([12,13,14,18].includes(i))return 'Jersey · '+n
if([50,51,53,55].includes(i))return 'Cazadora · '+n
if([63,67].includes(i))return 'Zapatilla · '+n
if([61,64,69].includes(i))return 'Botín · '+n
return n
}
// Approximate visible areas for an open jacket and a visible inner collar.
// These estimates explain the palette only; they never enter the score.
function paletteRoles(x){
 const [top,pant,,j,,,,,,inner,coat]=x
 const long=i=>[58,59].includes(ref(i))||suit(i), mid=i=>[56,80,82].includes(ref(i))
 const outer=coat??j, covered=outer!=null, full=long(outer)
 const weight=[covered?(coat!=null&&j!=null?12:18):37,full?26:40,8,
   coat!=null?14:full?52:mid(j)?36:32,2,1.3,1.7,7,1.5,
   [11,12,13].includes(ref(top))?0:4,52,5,5,2]
 const mode=modo25(x)
 if(mode){weight[9]=mode==='Abierta'?weight[0]*.45:mode==='Entreabierta'?weight[0]*.14:0;weight[0]-=weight[9]}
 const map=new Map(),roles={}
 for(const s of order){
   const i=x[s];if(!db[i])continue
   const c=db[i].c,key=family(c)
   if(!map.has(key))map.set(key,{key,items:[],area:0,colors:new Set()})
   const row=map.get(key)
   row.items.push(i)
   if(weight[s]){row.area+=weight[s];row.colors.add(c)}
 }
 const groups=[...map.values()].filter(r=>r.area>0).sort((a,b)=>b.area-a.area)
 const first=groups[0]
 if(!first)return roles
 const shared=groups[1]&&groups[1].area>=first.area*.90&&groups[1].area>=20
 for(const [rank,row] of groups.entries()){
   const main=rank===0||rank===1&&shared
   const contrast=Math.abs(lightness[first.key]-lightness[row.key])
   const detail=row.area<=first.area*.45
   const vividElsewhere=groups.some(q=>q!==row&&accent(q.key)&&q.area>=14)
   const pop=detail&&(row.area<14||accent(row.key))&&(accent(row.key)||contrast>=45||(!vividElsewhere&&(contrast>=22||row.key===12&&first.key!==12)))
   const vivid=accent(row.key)&&row.area<=first.area*.7&&groups.some(q=>q!==first&&q!==row&&q.area>row.area)
   const role=main?'Dominante':pop||vivid?'Acento':'Secundario'
   const same=row.items.filter(i=>weight[x.indexOf(i)]>0)
   let why
   if(main){
     if(groups.length===1)why='Es el único color visible o pertenece a la única familia de tonos del conjunto.'
     else if(shared)why='Comparte el protagonismo con el '+colors[(rank===0?groups[1]:first).key].toLowerCase()+'. Las superficies visibles estimadas son muy parecidas.'
     else if(same.length>1)why='Al sumar las prendas de este tono, es el que ocupa más superficie visible.'
     else if(same[0]===pant)why=covered?'El pantalón se ve de arriba abajo y la prenda exterior cubre parte del torso.':'El pantalón ocupa la mayor parte visible de esta selección.'
     else why='Es el tono que ocupa más superficie visible en esta selección.'
   }else if(role==='Acento'){
     why=vivid||accent(row.key)?'Su intensidad destaca sobre los tonos que ocupan más espacio.':contrast>=22?'Destaca por su contraste de luminosidad en una superficie pequeña.':'El marrón aporta un toque cálido en una zona pequeña del conjunto.'
   }else why=detail?'Acompaña al color principal y deja que destaque el resto del conjunto.':'Aporta un segundo bloque de color con menos superficie que el dominante.'
   if(same.length>1)why+=' Se cuentan juntos '+same.map(label).join(' y ')+'.'
   for(const i of same)roles[i]={role,why,shared:!!(shared&&main)}
 }
 for(const i of ids(x))if(!roles[i])roles[i]={role:'Oculto',why:'Esta capa se considera cubierta. Su color no interviene en la distribución visible.'}
 return roles
}
function badge(i,x=look){
 const r=paletteRoles(x)[i];if(!r)return ''
 return '<span class="role '+r.role+'" title="'+r.why+'"><i style="background:'+hex[db[i].c]+'"></i>'+r.role+(r.shared?' · compartido':'')+'</span>'
}
function named(i,x=look){return '<strong>'+label(i)+'</strong>'+chip12(i)+badge(i,x)}
// Si el cambio viene de otra pestaña, se repinta sin guardar nada encima.
let ajena55=false
function render(){conFoco55($('workspace11'),render55,()=>$('pieces'))}
function render55(){
ajustar25(look);ajustar26();control25()
$('wear19').hidden=!ids().length;estado24()
$('look11').textContent='Conjunto · '+ids().length
for(let id of locks)if(!look.slice(0,4).includes(id))locks.delete(id)
let a=[10,3,0,9,1,2,7,4,5,6,8,11,12,13].map(s=>look[s]).filter(i=>db[i]),p=$('pieces')
$('side').classList.toggle('active',flat);$('stack').classList.toggle('active',!flat)
p.className='pieces'+(flat?' flat':'');p.style.cssText=''
let cols=flat?Math.min(2,a.length||1):1
p.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))'
p.style.gridTemplateRows=flat?'repeat('+Math.ceil(a.length/cols)+',minmax(172px,1fr))':a.map(i=>'minmax(102px,'+[1,1.3,.73,1.06,.65,.65,.65,.75,.65,.65,.65,.65,.65,.65][slot(i)]+'fr)').join(' ')
p.innerHTML=a.length?a.map(i=>'<div class="piece27"><button class="selectedItem"  onclick="detail('+i+')"><span class="thumb">'+pic(i)+'</span><span class="caption">'+named(i)+(locks.has(i)?'<small>Fijada</small>':'')+'</span></button><button type="button" class="remove27" aria-label="Quitar del conjunto · '+info(i)+' · desde tu conjunto" onclick="quitar27('+i+')"><span aria-hidden="true">×</span></button></div>').join(''):'<p>'+(homeOnly?(homeHint()||'Pulsa Variar para combinar tus prendas.'):'Selecciona prendas o pulsa Variar para ver los mejores conjuntos.')+'</p>'
p.scrollTop=0
$('buy9').hidden=!a.length;$('verified8').hidden=sourceIndex(look)<0;const pat20=printID20(look);$('verified8').textContent='✓ '+(pat20?refKind20(pat20)+' con referencia':'Con referencia')+' ↗'
$('strip').innerHTML=a.map(i=>'<button title="'+info(i)+'" aria-label="'+info(i)+'" onclick="detail('+i+')" style="background:'+hex[db[i].c]+'"></button>').join('')
$('num').textContent=saved.length||'';list();report();if(!ajena55)put('selection',look)
queueMicrotask(pintarPerchero56)
}
function detail(i){
 const m=model(i),enUso=look.indexOf(i)>=0&&look.indexOf(i)<4
 show(label(i),ver28(i)+
  '<div class="tones">'+swatches(m,i)+'</div>'+
  (style18[m][db[i].c]<7?'<p class="warn22">'+warning22(m,db[i].c)+'</p>':'')+
  '<div class="dos31">'+accion28(i)+homeButton(i,true)+'</div>'+
  ficha24(i)+
  '<div class="dos31">'+examplesBtn20(i)+link19(i)+botones35(i)+(enUso?'<button class="second" onclick="pin('+i+')">'+(locks.has(i)?'Dejar de fijar':'Fijar al variar')+'</button>':'')+
  '<button class="second" onclick="modal.close();mobileView(false);filter('+db[i].g+');$(\'cats\').children['+db[i].g+'].scrollIntoView({block:\'nearest\',inline:\'center\'})">Ver alternativas</button>'+
  '<button class="second" onclick="shop9('+i+')">Buscar en tiendas ↗</button></div>')
}
function outfitButton(i){
 const selected=look.includes(i)
 const action=selected?'Quitar del conjunto':'Añadir al conjunto'
 return '<button class="outfit15'+(selected?' inLook':'')+'" id="outfit15-'+i+'" aria-label="'+action+' · '+info(i)+'" onclick="chooseOutfit('+i+',this)"><span aria-hidden="true">'+(selected?'−':'+')+'</span> '+action+'</button>'
}
function chooseOutfit(i,button){
 const y=button.getBoundingClientRect().top
 const focused=document.activeElement===button
 toggle(i)
 const next=$('outfit15-'+i)
 if(!next)return
 const caja=enPagina56()?document.scrollingElement:$('grid')
 caja.scrollTop+=next.getBoundingClientRect().top-y
 if(focused)next.focus({preventScroll:true})
}
function toggle(i){
stopRanking()
let s=look.includes(i)?look.indexOf(i):slot(i)
const antes=ids()
if(look[s]===i)look[s]=null
else{
 if(suit(i))look[1]=null
 if(s===1&&suit(look[3]))look[3]=null
 let duplicate=look.findIndex(v=>model(v)===model(i))
 if(duplicate>=0)look[duplicate]=null
 if(s===0)elegir25(look,i);else look[s]=i;activate(look)
 render()
 const fuera=antes.filter(v=>!look.includes(v)&&model(v)!==model(i)).map(v=>minus42(label(v)))
 if($('workspace11').hidden)msg('Añadido a tu conjunto. Lo tienes en el Probador.',['Ver',()=>{ir39('probador');mobileView(true)}])
 else if(!$('pieces').offsetParent)msg('Añadido: '+minus42(label(i))+'.'+(fuera.length?' Sale: '+enumera42(fuera)+'.':''),['Ver conjunto',()=>mobileView(true)])
 return
}
render()}
function clearLook(){
 if(!ids().length&&!occasion&&!season)return
 const antes=look.slice(),contexto=[occasion,season]
 stopRanking();quitarContexto55(false);look=[];render()
 if(ids(antes).length)ofrecer55(antes,contexto)
}
// Ocasión y estación elegidas. Cambian lo que propone Variar, así que se ven junto al botón.
function quitarContexto55(pinta=true){occasion=0;season=0;put('occasion',0);put('season',0);if(pinta){stopRanking();render()}}
function contexto55(){
 const t=[occasion?occasions[occasion]:'',season?seasonList[season]:''].filter(Boolean).join(' · '),b=$('contexto55')
 b.hidden=!t
 b.innerHTML=t?'Pensado para <b>'+t.toLowerCase()+'</b> <span aria-hidden="true">✕</span>':''
 b.setAttribute('aria-label','Quitar '+t.toLowerCase())
}
const pools=[0,1,2,3].map(s=>allModels.filter(i=>slot(i)===s))
let ranking=null,position=-1,run=0
function stopRanking(){busy19(false);run++;ranking=null;position=-1;$('ideas').hidden=true;$('suggest').disabled=false;$('suggest').textContent='Variar'}
function compatible(x,fill){
const [t,p,s,j,,,,,,base,over]=x.map((v,k)=>k===1&&suit(x[3])?31:ref(v))
 if(suit(x[3])&&(![3,2].includes(group(x[0]))||[19,16].includes(t)||![61,62,65,69].includes(s)))return false
 if(model(x[1])===112&&(![60,62,63,66].includes(s)||[52,58,59].includes(j)||![1,3].includes(group(t))&&![16,84].includes(t)))return false
if(doble25(x)&&x[11]!=null&&modo25(x)!=='Cerrada')return false
if(t===base||j!=null&&j===over)return false
if(!fill){
 if(season===2&&[102,108,109,111,115,143].includes(model(x[3])))return false
 if(season===4&&[112,114,118,119].some(m=>x.some(i=>model(i)===m)))return false
 if(!sin26&&season===4&&over==null){
   if([9,16,24,84,85].includes(t)||p===46||[55,54,57].includes(j))return false
   if((t<10||group(t)===3)&&![52,58,59,80].includes(j)&&![3,5,8,9].includes(occasion))return false
   if(![52,58,59,80,56].includes(j)&&![10,11,12,13,14,15,17,18,19,87].includes(t))return false
 }
 if([3,5,8,9].includes(occasion)&&[9,19].includes(t))return false
 if(season===2&&base==null&&over==null&&(![0,1,2,3,4,5,9,16,20,21,22,23,24,25,26,27,84,85,86].includes(t)||j!=null&&![51,56,57].includes(j)||[43,44].includes(p)||[61,64,68,69].includes(s)))return false
 if(occasion===9&&base==null&&over==null&&(j!==56||![20,21,23,26,27,28,86,11,12,13].includes(t)||![31,42,43,45].includes(p)||![62,65,69].includes(s)))return false
 if(!sin26&&occasion===3&&over==null&&![56,58,52].includes(j))return false
 if(j===54&&[30,40].includes(p))return false
 if([57,82].includes(j)&&group(t)===3)return false
 if(j===56&&[9,19,18].includes(t))return false
}
if(db[base]&&!doble25(x)&&!(t>=10&&t<=19||t===87))return false
if(db[base]&&[11,12,13,16,19].includes(t)&&group(base)!==1)return false
if(db[over]&&([58,59,80,81].includes(j)||over===59&&j===56))return false
return true
}
let autoAccessories=read('accessories',true)
function changeAuto(enabled){
 autoAccessories=enabled;put('accessories',enabled)
 if(ranking&&!ranking.original.slice(4,9).some(i=>db[i])){
   look=ranking.original.slice();stopRanking();render();suggest()
 }else {stopRanking();report()}
}
const thresholds=[7,7.5,8,8.5,9]
let minimum=read('minimum',8.5)
if(!thresholds.includes(minimum))minimum=8.5
$('minimum').value=String(minimum)
const locks=new Set()
function pin(i){
 if(locks.has(i))locks.delete(i);else locks.add(i)
 stopRanking();modal.close();render()
}
function changeMinimum(v){
 minimum=Number(v);put('minimum',minimum)
 const refresh=!!ranking||$('suggest').disabled
 if(ranking)look=ranking.original.slice()
 stopRanking();render();if(refresh)suggest()
}
function eligible(r){
 return r.limits.every(l=>l[2]==='style18'&&l[0]>=minimum)&&r.f.value>=7&&r.parts[3][1]>=7&&r.parts[0][1]>=7&&r.parts[1][1]>=7
}
function candidate(x,result,auto){
 // En una ceremonia la propuesta con traje sale ya con corbata lisa.
 if(auto&&occasion===9&&suit(x[3])&&group(x[0])===3&&x[11]==null){
  const tie=homeOnly?[...owned].find(i=>model(i)===120):120
  if(tie!=null){
   const trial=x.slice();trial[11]=tie
   const r=score(trial)
   if(r.total>=minimum&&eligible(r))return {value:r.total,x:trial}
  }
 }
 let best=result.total>=minimum&&eligible(result)?{value:result.total,x}:null
 if(!auto||result.limits.some(l=>l[2]!=='style18'||l[0]<minimum))return best
 const [t,p,s,j]=x.map(ref),options=[]
 if(season===4&&[52,58,59,80].includes(j))options.push(76)
 if([1,2].includes(season)&&[0,1,4,6,7].includes(occasion)&&darkBrown22.includes(db[x[2]].c))options.push(74)
 if(group(t)===3&&[12,6].includes(db[x[2]].c))options.push(db[x[2]].c===6?71:70)
 if(form(t)>0&&![67,68].includes(s)){
   let tones=[x[0],x[1]??x[3],x[3]].filter(i=>i!=null).map(i=>db[i].c)
   if(tones.some(c=>[1,7,13].includes(c)))options.push(72)
   else if(tones.some(c=>[0,3].includes(c)))options.push(73)
 }
 for(let id of (homeOnly?[...owned].filter(i=>options.includes(model(i))):options)){
   if(model(id)!==76&&(result.total+.105<minimum||result.f.value<7||result.parts[3][1]<7||result.parts[1][1]<7))continue
   const trial=x.slice();trial[slot(id)]=id
   const r=score(trial)
   if(r.total<minimum||r.total<=result.total+.001||r.notes.length>result.notes.length||!eligible(r))continue
   if(!best||r.total>best.value)best={value:r.total,x:trial}
 }
 return best
}
// Keep every eligible quartet. Within a displayed grade, prefer different garments.
function makeList(rows){
 rows.sort((a,b)=>b.value-a.value)
 let end=0
 for(let i=0;i<rows.length;i++){
   if(i===end){
     const n=fmt(rows[i].value)
     while(end<rows.length&&fmt(rows[end].value)===n)end++
     if(!i)continue
   }
   let pick=i,least=Infinity
   for(let j=i;j<Math.min(end,i+40);j++){
     const x=rows[j].x
     let cost=0
     for(let k=1;k<=Math.min(3,i);k++){
       const y=rows[i-k].x
       cost+=((x[0]===y[0]?6:0)+(x[1]===y[1]?3:0)+(x[2]===y[2]?2:0)+(x[3]===y[3]?4:0)+(db[x[0]].c===db[y[0]].c?3:0)+(db[x[3]]?.c===db[y[3]]?.c?2:0))/k
     }
     if(cost<least){least=cost;pick=j}
     if(cost===0)break
   }
   if(i!==pick)[rows[i],rows[pick]]=[rows[pick],rows[i]]
 }
 return rows
}
function selectIdea(i){
if(!ranking||i < -1||i>=ranking.rows.length)return
position=i;look=i===-1?ranking.original.slice():ranking.rows[i].x.slice()
render()
$('ideas').hidden=false
$('ideas').innerHTML='<button onclick="selectIdea('+(i-1)+')" '+(i<0?'disabled':'')+'>‹ Anterior</button><b>'+(i<0?'Tu selección':'<button onclick="jumpIdea()">Idea '+(i+1)+' de '+ranking.rows.length+'</button>')+'</b><button onclick="selectIdea(-1)">Restaurar</button>'
}
function jumpIdea(){
 if(!ranking)return
 show('Ir a una propuesta','<form onsubmit="event.preventDefault();selectIdea(Number(this.elements.number.value)-1);modal.close()"><label>Del 1 al '+ranking.rows.length+' <input type="number" name="number" required min="1" max="'+ranking.rows.length+'" value="'+(position+1)+'" style="width:100%;padding:12px;border:1px solid #ccc"></label><button class="main full">Ver conjunto</button></form>')
}
function suggest(fill=false){
if(ranking&&!fill){selectIdea((position+1)%ranking.rows.length);return}
stopRanking()
if(sin26&&!fill&&occasion===9){msg('Para ceremonia, desmarca Sin chaqueta o elige otra ocasión.');return}
if(homeOnly&&homeHint()){show('Mi armario','<p>'+homeHint()+'</p><button class="main full" onclick="modal.close();mobileView(false);switchHome(false)">Añadir desde el catálogo</button>');return}
let token=run,source=look.slice(),best=[],sets=pools.map((a,i)=>(fill||locks.has(source[i]))&&db[source[i]]?[source[i]]:homeOnly?a.flatMap(available):a.map(byModel))
const auto=!fill&&autoAccessories&&!source.slice(4,9).some(i=>db[i])
if(suit(source[3])&&(fill||locks.has(source[3])))sets[1]=[null]
if(!fill&&!locks.has(source[3])&&season!==4&&![3,9].includes(occasion)&&source[10]==null&&source[13]==null)sets[3].push(null)
if(homeOnly){
 if(!sets[1].length&&sets[3].some(suit))sets[1]=[null]
 if(!sets[3].includes(null)&&!locks.has(source[3])&&!(fill&&db[source[3]])&&source[10]==null&&source[13]==null&&(fill||(![3,9].includes(occasion)&&season!==4)))sets[3].push(null)
}
if(sin26)sets[3]=[null]
// Primero las combinaciones con referencia y después el resto en orden salteado. Con bastantes buenas, no hace falta recorrerlas todas.
let total=sets.reduce((n,a)=>n*a.length,1),k=0,button=$('suggest')
const paso=[7919,7907,7901].find(p=>total%p),salto=Math.floor(Math.random()*total),t0=performance.now(),deprisa=!fill&&!homeOnly&&total>20000
if(!total){msg('Faltan prendas para esta ocasión o estación. Revisa los filtros.');return}
busy19(true);button.disabled=true;button.textContent='Buscando…'
function batch(){
 if(token!==run)return
 let end=performance.now()+30
 do{
 const n=k++,primera=n<total
 let offset=primera?n:((n-total)*paso+salto)%total,x=source.slice()
 for(let i=3;i>=0;i--){let a=sets[i];x[i]=a[offset%a.length];offset=Math.floor(offset/a.length)}
 if(suit(x[3])){
   if(x[1]!==sets[1][0]||locks.has(source[1])||(fill&&db[source[1]]))continue
   x[1]=null
 }
 if(!suit(x[3])&&x[1]==null)continue
 if(!sin26&&!homeOnly&&x[3]==null&&!print20[model(x[0])]&&sourceIndex(x)<0)continue
 if((sourceIndex(x)>=0)!==primera)continue
 if(!compatible(x,fill))continue
 if(!fill&&avisos24(x).length)continue
 let result=score(x)
 if(fill){
   if(!best.length||best[0].value<result.total)best[0]={value:result.total,x}
 }else{
   const row=candidate(x,result,auto)
   if(row)best.push(row)
 }
 }while(k<2*total&&performance.now()<end)
 if(k<2*total&&!(deprisa&&k>total&&best.length>=250&&performance.now()-t0>1200)){button.textContent='Buscando…';setTimeout(batch,0);return}
 busy19(false);button.disabled=false;button.textContent='Variar'
 if(!best.length){msg(fill?'No hay opciones con estas capas.':'Sin resultados con el mínimo de '+fmt(minimum)+'. Revisa las prendas fijas, la ocasión o la nota mínima.');return}
 let rows=fill?best:prioritize(makeList(best)).slice(0,40)

 if(fill){look=rows[0].x;render();msg('He completado la selección');return}
 ranking={original:source,rows}
 selectIdea(rows.length>1&&ids(rows[0].x).join()===ids(source).join()?1:0)
}
batch()
}
function save(){if(!ids().length)return msg('Elige al menos una prenda');if(saved.some(x=>ids(x).join()===ids().join()&&modo25(x)===modo25(look)))return msg('Ya está guardado');saved.unshift(look.slice());msg(put('saved',saved)?'Guardado en este navegador':'Guardado solo para esta sesión');render()}
function savedLooks(){show('Mis conjuntos',saved.map((x,j)=>'<section><div class="line"><b>'+(sourceIndex(x)>=0?'✓ Con referencia · ':'')+(score(x).total?fmt(score(x).total)+' / 10':'Sin nota')+(score(x).complete?'':' · Parcial')+'</b><button onclick="removeSaved('+j+')">Eliminar</button></div><div class="saved">'+ids(x).map(i=>'<div class="savedItem"><span class="thumb">'+pic(i)+'</span><span class="caption">'+named(i,x)+'</span></div>').join('')+'</div>'+(modo25(x)?'<p>Camisa '+modo25(x).toLowerCase()+' · '+resumen25(x)+'</p>':'')+'<button class="main" onclick="restoreSaved('+j+')">Abrir conjunto</button></section>').join('')||'<p>Pulsa Guardar para conservar tu selección en este navegador.</p>')}
function removeSaved(j){if(confirm('¿Eliminar este conjunto guardado?')){saved.splice(j,1);put('saved',saved);savedLooks();render()}}
$('autoAcc').checked=autoAccessories;filter(0);render();guideContent();paintPalette();pintarComparador36();guia30()

init19();initInterior32();initPelo33();initGlosario31();initManual35();initMezclar39();initEstilos46();initLugares39()
// Cierra un diálogo al tocar fuera. Los formularios con algo escrito se quedan abiertos.
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{
 if(e.target!==d)return
 const c=d.getBoundingClientRect(),fuera=e.clientX<c.left||e.clientX>c.right||e.clientY<c.top||e.clientY>c.bottom
 if(fuera&&![...d.querySelectorAll('form input')].some(i=>i.value!==i.defaultValue))d.close()
})
// Si se cambia algo en otra pestaña, esta se pone al día en vez de pisarlo.
// Conserva lo que se está escribiendo en un formulario aunque la lista cambie de orden.
function reponer55(id,lista,leer,pintar,indice,fijar){
 const n=indice(),clave=n!=null?JSON.stringify(lista()[n]):'',escrito=[...$(id).elements].filter(c=>c.name).map(c=>[c.name,c.value])
 leer()
 const k=clave?lista().findIndex(v=>JSON.stringify(v)===clave):-1
 fijar(k<0?null:k);pintar()
 for(const [c,v] of escrito)$(id).elements[c].value=v
}
addEventListener('storage',e=>{
 ajena55=true
 try{
 const k=e.key?.startsWith('looksF')&&e.key.slice(6)
 if(k==='owned'){owned.clear();for(const i of read('owned',[]))if(db[i])owned.add(i);if(homeOnly)look=keepOwned(look);render();pintarFondo35();pintarOcasion35()}
 else if(k==='saved'){saved=read('saved',[]);render();if(modal.open&&modal.querySelector('[onclick^="removeSaved"]'))savedLooks()}
 else if(k==='tallas'){indiceB39=null;reponer55('form46',()=>tallas46,leerTallas46,pintarTallas46,()=>editando46,n=>editando46=n)}
 else if(k==='deseos'){indiceB39=null;reponer55('formDeseo46',()=>deseos46,leerDeseos46,pintarDeseos46,()=>deseo46,n=>deseo46=n)}
 }finally{ajena55=false}
})
try{if(sessionStorage.looksFimportado){delete sessionStorage.looksFimportado;msg('Importado. Ya lo tienes todo en este navegador.')}}catch{}
