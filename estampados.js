// Modelo, familia, escala, contraste, densidad y consejo editorial.
const print20={
132:['Paisley',3,2,3,'Con americana marino lisa, chino gris y mocasines chocolate. Deja un botón abierto y prescinde de la corbata.'],
133:['Micropaisley',1,2,2,'Pruébalo bajo un jersey marino redondo o con americana lisa. El motivo se percibe de cerca.'],
134:['Rayas verticales',2,1,2,'Con chino marino y zapatillas blancas. Para equilibrar el torso, lleva la camisa metida.'],
135:['Cuadros Vichy',1,2,3,'Con chinos y botines de ante. Si añades punto, elige un jersey liso.'],
136:['Microestampado geométrico',1,2,1,'Prueba un chino gris y zapatillas de piel lisas. Deja los puños sin doblar bajo americana.'],
137:['Floral discreto',2,2,3,'Con vaquero oscuro y zapatillas blancas. Deja que se vea el dibujo sin añadir otro motivo grande.'],
138:['Cuadros escoceses',3,2,3,'Abierta sobre camiseta blanca con vaquero liso y zapatillas bajas. También cerrada como camisa informal.'],
139:['Pata de gallo',2,3,3,'Con cuello vuelto marino, vaquero índigo y Derby marrón oscuro. Mantén lisas las otras prendas.'],
140:['Espiga',1,1,2,'Con camisa azul hielo, chino gris y mocasines de ante. La textura fina admite una raya más ancha.'],
141:['Príncipe de Gales',3,1,2,'Con camisa blanca, pantalón marengo y mocasines chocolate. Evitaría otra cuadrícula de escala similar.']
}
const models20=Object.entries(print20).map(([m,[name]],j)=>[(j<7?'Camisa · ':'Americana · ')+name,j<7?3:5,[20,20,20,22,20,20,29,56,56,56][j],['1582','1075','701','701','158','152','215','381','831','381'][j]])
const refs20=[
[[132,133],[41],[62,124],[56,103],'Paisley con americana y mocasines','Camisa paisley azul claro, americana rosa, chinos marino y mocasines marrones.'],
[[132,133],[41],[65],[56,103],'Paisley con americana y Derby','Camisa paisley multicolor, americana oliva, chinos naranja y Derby grises.'],
[[134],[41],[60,63,66], [null],'Rayas verticales con chino','Rayas azul claro, chino marino y zapatillas bajas blancas.'],
[[135],[41],[125,64],[null],'Cuadros Vichy con botines','Vichy azul y blanco, chinos marrones y botines desert de ante.'],
[[138,107],[30,40],[60,63,66,116],[null],'Cuadros con vaqueros','Cuadros blancos y azules, vaqueros y zapatillas bajas. El tartán es una adaptación.'],
[[136],[41],[60,63,66],[null],'Camisa estampada con chino','Camisa estampada blanca, chino negro y zapatillas negras. El motivo geométrico es una propuesta propia.'],
[[137],[30,38,40],[60,63,66],[null],'Floral con vaqueros','Camisa floral negra, vaquero ceñido negro y zapatillas blancas.'],
[[12,13],[30,40],[65],[139],'Pata de gallo con cuello vuelto','Americana marrón, cuello vuelto y vaquero marino, Derby marrones.'],
[[0,1],[30,40],[69],[139],'Pata de gallo con camiseta','Americana azul, camiseta marino, vaqueros y Chelsea negros.'],
[[20,21,23,86],[41],[62,124],[140],'Espiga con chinos','Americana gris de espiga, camisa amarilla, chinos blancos y mocasines marrones.'],
[[20,21,23,86],[42,43,45],[62,124],[141],'Americana de cuadros con pantalón de vestir','Americana gris de cuadros, camisa blanca, pantalón marengo y mocasines. El Príncipe de Gales es una adaptación.']
]
const paths20=["blazer-long-sleeve-shirt-chinos/24637","blazer-long-sleeve-shirt-chinos/36014","light-blue-vertical-striped-long-sleeve-shirt-navy-chinos-white-low-top-sneakers/25963","white-and-navy-long-sleeve-shirt-dark-brown-chinos-brown-desert-boots/13666","long-sleeve-shirt-jeans-low-top-sneakers/57232","white-print-long-sleeve-shirt-black-chinos-black-leather-low-top-sneakers/86418","long-sleeve-shirt-skinny-jeans-low-top-sneakers/38350","blazer-turtleneck-jeans/91455","blazer-crew-neck-t-shirt-jeans/66968","blazer-dress-shirt-chinos/107132","blazer-dress-shirt-dress-pants/77174"]
refs20.forEach((e,j)=>{e.push(paths20[j]);registerReference(e,examples.length);examples.push(e)})
function refKind20(m){return [136,138,141,107].includes(m)?'Estructura':m===133?'Familia paisley':'Motivo'}
function printID20(x){return x.map(model).find(m=>print20[m]||m===107)}
function impact20(sel,vals,limit,notes,good){
 let patterns=[]
 for(let k of [0,3,9]){
  let m=model(sel[k]),p=print20[m]||(m===107?print20[138]:null)
  if(p)patterns.push({m,p,k})
 }
 if(!patterns.length)return
 const [{p,m,k},other]=patterns
 const intensity=([,s,c,d])=>s*.35+c*.4+d*.25
 let cost=0
 if(other){
  const q=other.p
  const loud=intensity(p)+intensity(q)
  const similar=Math.abs(p[1]-q[1])<1
  const competing=similar&&loud>=3.5||loud>=4.65
  if(other.k===9&&group(sel[0])===2){cost=.18;good.push('El jersey liso separa los dibujos y deja visible solo parte de la camisa.')}
  else if(competing){cost=1.6;limit(8.2,'Dos dibujos compiten por protagonismo');notes.unshift(p[0]+' y '+q[0].toLowerCase()+' tienen demasiado peso juntos. Cambia una pieza por una lisa.')}
  else {cost=.36;good.push('Los dibujos tienen distinta presencia. Mantén lisos el pantalón y los complementos.')}
 }else if(k===9)good.push('El estampado asoma en el cuello y ocupa poca superficie.')
 else good.push(p[0]+' como único dibujo. Para el color cuenta el fondo de la prenda, sin sumar cada detalle como un acento.')
 if([132,137,138,107].includes(m)&&(sel[11]!=null||suit(sel[3])||occasion===9)&&k!==9){cost+=1.3;notes.push('Para un conjunto formal, cambiaría la camisa por una lisa o de dibujo muy fino.')}
 if(k===0&&intensity(p)>2.3&&sel[3]==null)cost+=.35
 if(vals[0]!=null)vals[0]=clamp(vals[0]-cost)
 if(vals[6]!=null)vals[6]=clamp(vals[6]-cost*.75)
}
function gallery20(m){
 const rows=refs20.map((e,j)=>e[0].includes(m)||e[3].includes(m)?sourceCard(e)+'<button class="second full" onclick="try20('+j+','+m+')">Probar mi versión</button>':'').join('')
 show(print20[m][0],'<p>'+print20[m][4]+'</p><p>'+([136,138,141].includes(m)?'Coincide la estructura. El dibujo específico es una adaptación.':m===133?'Las fotos muestran paisley. La escala pequeña es nuestra variante.':'Coinciden el motivo y los tipos de prendas. Los tonos pueden cambiar.')+'</p>'+rows+'<button class="main full" onclick="modal.close()">Volver</button>')
}
let last20
function try20(j,m){
 const e=refs20[j],tones=[[1,3,12,8],[5,3,12,1],[7,1,0],[7,10,12],[2,13,0],[1,3,0],[1,6,0],[1,13,12,3],[1,6,6,3],[7,3,12,8],[0,8,12,3]][j]
 const x=e.slice(0,4).map((arr,k)=>{
  if(arr[0]==null)return null
  if(homeOnly)return arr.filter(v=>!print20[v]||v===m).flatMap(available)[0]
  const v=arr.includes(m)?m:arr[0]
  if(v===m&&active[m]!=null)return active[m]
  const id=tintID(v,tones[k])
  if(!families[v].includes(id)){families[v].push(id);put('moreColors',[...new Set([...read('moreColors',[]),id])])}
  return id
 })
 if(x.includes(undefined)){show('Faltan prendas','<p>Esta versión necesita prendas que aún no figuran en Mi armario. Tu conjunto sigue igual.</p><button class="main full" onclick="gallery20('+m+')">Volver a los ejemplos</button>');return}
 last20=look.slice();ocasion20=null;stopRanking();look=x;activate(look);modal.close();mobileView(true);render()
 $('ideas').hidden=false;$('ideas').innerHTML='<button onclick="undo20()">↶ Recuperar conjunto anterior</button>'
}
function undo20(){if(last20){stopRanking();if(ocasion20){[occasion,season]=ocasion20;put('occasion',occasion);put('season',season);ocasion20=null}look=last20;activate(look);render();last20=null}}
function file20(i){const m=model(i),c=db[i].c;return (m===132&&c===5?'132b':m===133&&c===0?'133w':m)+'.webp'}
function original20(i){const m=model(i);return !!print20[m]&&(db[m].c===db[i].c||/[bw]\.webp$/.test(file20(i)))}
function examplesBtn20(i){const m=model(i);return print20[m]&&m!==145?'<button class="ex20" onclick="gallery20('+m+')">Ver ejemplos ↗</button>':''}
function wearText19(i){
 let t=wearBase20(i),m=model(i)
 if(!print20[m])return t
 if(m>=139)return t+' '+(print20[model(look[0])]?'Si los dos dibujos compiten, cambia la camisa por una lisa.':'Deja que destaque el dibujo de la americana y elige complementos lisos.')
 if(look[9]===i)return t+' Deja que el dibujo asome solo en el cuello y los puños.'
 return t+' '+(m===138?'Si la llevas abierta, elige camiseta lisa.':m===132?'Conserva el paisley como único motivo protagonista.':'Mantén los accesorios lisos para que se distinga el dibujo.')
}
