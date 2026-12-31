// Preguntas sobre el conjunto puesto. El buscador reconoce la prenda por la que se pregunta y aquí se eligen las opciones con la misma nota y los mismos avisos del Probador.
const punto42=[10,12,13,14,15,17,18,87,104,147],deportivas42=[19,105],polos42=[11,16,84],abrigos42=[58,59,110,111]
const de42=(...g)=>allModels.filter(m=>g.includes(db[m].g))
// Nombre, palabras con las que se pregunta, hueco del conjunto, modelos y regla que lo explica. «clase» une los nombres de una misma prenda.
const prendas42={
 calcetines:{n:'Calcetines',w:'calcetin calcetines',k:8,m:()=>[77,78,79],regla:'calcetines'},
 zapatos:{n:'Zapatos',w:'zapato zapatos calzado',k:2,m:()=>de42(6),regla:'calzado'},
 zapatillas:{n:'Zapatillas',w:'zapatilla zapatillas deportivas tenis sneakers bambas',k:2,m:()=>zapatilla30,regla:'zapatillas'},
 botas:{n:'Botas',w:'bota botas botin botines chelsea',k:2,m:()=>bota32,regla:'calzado'},
 mocasines:{n:'Mocasines',w:'mocasin mocasines',k:2,m:()=>[62,124],regla:'calzado'},
 cinturon:{n:'Cinturón',w:'cinturon cinturones cinto correa',k:4,m:()=>cinturones50,regla:'cuero'},
 camiseta:{n:'Camiseta',w:'camiseta camisetas playera',k:0,m:()=>de42(1),regla:'camiseta'},
 camisa:{n:'Camisa',w:'camisa camisas',k:0,m:()=>de42(3),regla:'formalidad'},
 polo:{n:'Polo',w:'polo polos',k:0,m:()=>polos42,regla:'formalidad'},
 jersey:{n:'Jersey',w:'jersey jerseis jerseys sueter pullover rebeca cardigan',k:0,m:()=>punto42,regla:'punto'},
 sudadera:{n:'Sudadera',w:'sudadera sudaderas',k:0,m:()=>deportivas42,regla:'formalidad'},
 pantalon:{n:'Pantalón',w:'pantalon pantalones',k:1,m:()=>de42(4).filter(m=>m!==112),regla:'contraste'},
 vaquero:{n:'Vaquero',w:'vaquero vaqueros tejano tejanos jeans',k:1,m:()=>vaquero30,regla:'denim'},
 chino:{n:'Chino',w:'chino chinos',k:1,m:()=>chino30,regla:'contraste'},
 bermuda:{n:'Bermuda',w:'bermuda bermudas',k:1,m:()=>[112],regla:'bermudas'},
 chaqueta:{n:'Chaqueta',w:'chaqueta chaquetas',k:3,m:()=>de42(5).filter(m=>m!==130&&!abrigos42.includes(m)),regla:'contraste'},
 americana:{n:'Americana',w:'americana americanas blazer',k:3,m:()=>blazer30,regla:'contraste'},
 traje:{n:'Traje',w:'traje trajes',k:3,m:()=>[100,101],regla:'ceremonia'},
 cazadora:{n:'Cazadora',w:'cazadora cazadoras bomber',k:3,m:()=>corta30,regla:'volumen'},
 abrigo:{n:'Abrigo',w:'abrigo abrigos gabardina parka',k:10,m:()=>abrigos42,regla:'abrigo'},
 corbata:{n:'Corbata',w:'corbata corbatas',k:11,m:()=>[120,127],regla:'corbata'},
 panuelo:{n:'Pañuelo',w:'panuelo panuelos',k:13,m:()=>[122],regla:'panuelo'},
 bufanda:{n:'Bufanda',w:'bufanda bufandas',k:7,m:()=>[76,123],regla:'acentos'},
 gorro:{n:'Gorro',w:'gorro gorros',k:12,m:()=>[121],regla:'acentos'},
 reloj:{n:'Reloj',w:'reloj relojes',k:5,m:()=>[72,73],regla:'cuero'},
 interior:{n:'Ropa interior',w:'calzoncillo calzoncillos boxer slip calzon calzones gayumbos',regla:'calcetines'}
}
const botones42=['calcetines','zapatos','cinturon','camiseta','camisa','jersey','pantalon','chaqueta','abrigo','corbata','reloj','bufanda']
const preguntas42=['¿Qué me pongo con esto?','¿Qué calcetines van con esto?','¿Qué zapatos me pongo?','¿Puedo llevar cinturón negro?']
const porPalabra42={}
for(const [k,p] of Object.entries(prendas42))for(const w of p.w.split(' '))porPalabra42[raiz39(w)]=k
// Si se pregunta por cuidarla, medirla o comprarla, contesta el buscador de siempre.
const otroTema42=new Set('hago manchado manchada manchados manchadas arrugado arrugada encogido encogida roto rota lavar lavo lava lavadora planchar plancho plancha mancha manchas quitar guardar guardo doblar doblo coser arreglar arreglo sastre talla tallas medida medidas comprar compro tienda tiendas precio marca marcas significa significado nudo boton botones cuello cuellos encoge encoger secadora limpiar limpio cuantos cuantas cuantas referencia lana cuidar cuido largo atar ato anudar hacer dentro fuera meter meto debajo deseos cachemira merino diferencia perfume perfumes colonia fragancia grados necesito tipos clases primero hebilla suela calidad'.split(' '))
const senales42=new Set('esto conjunto puesto puesta llevo'.split(' ')),propias42=new Set('este esta estos estas mi mis'.split(' '))
const pregunta42=new Set('que cual cuales puedo debo necesito combina combinan van pega pegan voy'.split(' '))
// Ocasión y estación nombradas en la pregunta. Solo cuentan para esa respuesta.
const planes42={trabajo:2,trabajar:2,oficina:2,curro:2,reunion:3,entrevista:3,boda:9,ceremonia:9,funeral:9,bautizo:8,comunion:8,celebracion:8,fiesta:8,cena:4,cenar:4,nochevieja:5,padrino:8,finde:6,viaje:7,viajar:7}
const epocas42={verano:2,calor:2,invierno:4,frio:4,otono:3,primavera:1}
const colores42={blanco:[0],negro:[6,9],gris:[3,20,21,22,23,8,70],antracita:[8],marengo:[8,70],marino:[1,28],celeste:[7,27],cielo:[27],verde:[2,37,38,36,40],botella:[2],oliva:[11],caqui:[41],burdeos:[5,45],granate:[45,5],rojo:[19,44],marron:marrones39,chocolate:[12,66],camel:[14],beige:[10,58,56],crudo:[17,25],topo:[24,68],mostaza:[15],rosa:[49,50],morado:[18,46,47,48],violeta:[18,46,47,48],lila:[48],lavanda:[48],naranja:[16],amarillo:[60,61],azul:[1,28,13,35,7,27,30,31,34,4]}
const porColor42=Object.fromEntries(Object.entries(colores42).map(([w,c])=>[raiz39(w),c]))
const enumera42=(a,y='y')=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' '+y+' '+a.at(-1)
const minus42=t=>t[0].toLowerCase()+t.slice(1)
const nombre42=i=>label(i).replace(/ · (.)/,(_,l)=>' '+l.toLowerCase()).replace(/^Camisa (italiano|francés)/,'Camisa de cuello $1')
const pieza42=i=>minus42(nombre42(i))+' '+tono30(db[i].c)
function prendaDe42(w){
 const r=raiz39(w)
 if(porPalabra42[r])return porPalabra42[r]
 if(r.length<5||indiceB39.vocabulario.some(x=>x.startsWith(r)))return null
 const c=Object.keys(porPalabra42).find(x=>x.length>4&&casi39(r,x))
 return c?porPalabra42[c]:null
}
// Busca en el conjunto una prenda de esa clase, en cualquiera de sus capas.
const llevada42=k=>look.slice(0,14).find(i=>db[i]&&(prendas42[k].m?.().includes(model(i))||suit(i)&&['chaqueta','pantalon','americana'].includes(k)))
// Entiende la pregunta: qué prenda, de qué color, para qué plan. Devuelve null si es una búsqueda normal.
function entender42(texto){
 indiceB39??=crearIndice39()
 const ws=palabras39(texto)
 if(!ws.length||ws.some(w=>otroTema42.has(w)))return null
 // Los tipos de cinturón tienen su guía.
 if(ws.some(w=>/^(cintur|cinto|correa)/.test(w))&&ws.some(w=>/^(tipo|clase|ancho|lona|tela|ante$|trenzad|elastic|reversible|automatic)/.test(w)))return null
 const senal=ws.some((w,i)=>senales42.has(w)||propias42.has(w)&&(!ws[i+1]||prendaDe42(ws[i+1])||ws[i+1]==='ropa')||w==='asi')
 const interroga=/[?¿]/.test(texto)||ws.some(w=>pregunta42.has(w))
 const hay=[],plan={}
 ws.forEach((w,i)=>{
  const k=prendaDe42(w),c=porColor42[raiz39(w)]
  if(k&&!(k==='chino'&&hay.at(-1)?.k==='pantalon'))hay.push({k,i,propia:propias42.has(ws[i-1]),tras:ws.slice(Math.max(0,i-4),i)})
  else if(c&&hay.length){const h=hay.at(-1);h.c=h.c?h.c.filter(v=>c.includes(v)).concat(h.c.some(v=>c.includes(v))?[]:c):c}
  else if(hay.length&&hay.at(-1).c&&/^(clar|oscur)[oa]s?$/.test(w)){const h=hay.at(-1),f=h.c.filter(v=>w[0]==='c'?lightness[v]>=50:lightness[v]<=35);if(f.length)h.c=f}
  if(planes42[w]!=null)plan.ocasion=planes42[w]
  if(epocas42[w]!=null)plan.estacion=epocas42[w]
 })
 // La prenda por la que se pregunta: la que sigue a «qué», si no la primera que no es «esta», si no la primera.
 const trasQue=h=>h.tras.some((w,n)=>['que','cual','cuales'].includes(w)&&h.tras.slice(n+1).every(v=>['color','tipo','de','los','las','el','la'].includes(v)))
 let h=hay.find(trasQue)||hay.find(v=>!v.propia)||hay[0]
 if(!h){
  const general=senal&&ws.some(w=>['esto','conjunto','puesto','puesta','asi'].includes(w))&&!ws.some(w=>porColor42[raiz39(w)])
  return general?{general:true,...plan}:null
 }
 // «Encima del polo» pide la capa exterior.
 if(ws.includes('encima')&&hay.length===1&&prendas42[h.k].k===0&&ws.indexOf('encima')<h.i){h={k:'chaqueta',i:0,tras:[]};hay.unshift(h)}
 const sola=ws.filter(w=>!vacias39.has(w)).length===1
 // «Con vaqueros» o «con un traje azul»: la prenda es el punto de partida, no lo que se busca.
 const trasCon=v=>{const n=v.tras.lastIndexOf('con');return n>=0&&v.tras.slice(n+1).every(w=>/^(un|una|unos|unas|el|la|los|las|mi|mis|este|esta|estos|estas)$/.test(w))}
 const puesta=v=>{const i=llevada42(v.k);return i!=null&&(!v.c||v.c.includes(db[i].c))}
 if(interroga&&hay.every(trasCon)&&!hay.some(trasQue))return {general:true,...(hay.every(puesta)?{}:{contexto:hay}),...plan}
 if(!senal&&!sola&&!(interroga&&(hay.length>1||trasQue(h)||/\b(me pongo|me pondria|puedo|necesito|debo|van?|voy)\b/.test(norm(texto)))))return null
 // Si nombra otra prenda que no lleva puesta, la respuesta por conjunto no serviría.
 const otras=hay.filter(v=>v!==h&&v.k!==h.k),ajena=otras.some(v=>!puesta(v))
 return {k:h.k,c:h.c,abierta:trasQue(h),propia:h.propia,...(ajena?{contexto:otras}:{}),sola:sola&&ws.length<3,...plan}
}
// Conjunto de partida con las prendas que nombra la pregunta, cuando no son las que lleva puestas.
const base55={pantalon:41,zapatos:65,camisa:20,jersey:10,chaqueta:50,vaquero:40,botas:64,polo:11}
let aparte55=''
function vestir55(hs){
 const x=Array(14).fill(null)
 for(const v of hs){
  const ms=prendas42[v.k].m?.();if(!ms)continue
  const m=ms.includes(base55[v.k])?base55[v.k]:ms[0],cs=v.k==='camisa'&&v.c?[...v.c].sort((a,b)=>lightness[b]-lightness[a]):v.c,c=cs?.find(c=>style18[m][c]>=7)??v.c?.[0]
  x[v.k==='abrigo'&&x[3]==null?3:prendas42[v.k].k]=c==null||!canTint16(m)?byModel(m):tintID(m,c)
 }
 if(suit(x[3]))x[1]=null
 return ajustar25(x)
}
function respuestaCon55(q){
 const mio=look
 look=vestir55(q.contexto)
 aparte55='Con '+enumera42(ids().map(pieza42))
 try{return respuesta42(q)}finally{look=mio;aparte55=''}
}
const oculta42=x=>suit(x[3])||blazer30.includes(model(x[3]))||x[11]!=null
// Coloca una prenda en una copia del conjunto, respetando las capas que ya hay.
function poner42(k,i){
 const x=look.slice(),g=group(i),t=group(x[0]);let s=prendas42[k].k
 if(s===0){
  const bajoPunto=t===2&&[...punto42,19].includes(model(x[0]))
  if(g===1&&bajoPunto||g===3&&bajoPunto&&![12,13,19].includes(model(x[0])))x[9]=i
  else if(g===2&&punto42.includes(model(i))&&(t===1||t===3&&![12,13].includes(model(i)))){x[9]=x[0];x[0]=i}
  else if(g===1&&t===3||g===3&&t===1){
   elegir25(x,i)
   // Bajo americana, traje o corbata la camisa va cerrada y la camiseta no se ve.
   if(oculta42(x))x[14]='Cerrada'
  }
  else{x[0]=i;if(db[x[9]]&&!(g===3&&group(x[9])===1)&&!(g===2&&punto42.includes(model(i))))x[9]=null}
 }else{
  // Un abrigo va encima de la americana o del traje, y en lugar de una cazadora.
  if(k==='abrigo'&&!(suit(x[3])||blazer30.includes(model(x[3])))){s=3;x[10]=null}
  x[s]=i
 }
 return ajustar25(x)
}
const tonos42=m=>canTint16(m)?quick16[m].map(i=>db[i].c).filter(c=>style18[m][c]>=7):[db[m].c]
function candidatas42(k,color,mias){
 const ms=prendas42[k].m()
 const vale=i=>k!=='cinturon'||![70,71].includes(model(i))||model(i)===(black22.includes(db[i].c)?71:70)
 if(mias)return [...owned].filter(i=>ms.includes(model(i))&&(!color||color.includes(db[i].c)))
 return ms.flatMap(m=>(color&&canTint16(m)?color:tonos42(m).filter(c=>!color||color.includes(c))).map(c=>tintID(m,c))).filter(vale)
}
// Desempates de sentido común: tejidos de la estación en curso, zapato marrón y zapatilla blanca antes que otros colores.
function afinidad42(i){
 const m=model(i),c=db[i].c,mes=new Date().getMonth(),frio=season?season===4:mes<3||mes>9,calor=season?season===2:mes>4&&mes<9
 return (owned.has(i)?.15:0)-(frio&&calor30.includes(m)||calor&&frio30.includes(m)?.6:0)-(group(i)===6&&(zapatilla30.includes(m)?c!==0:![62,61,64,124,125,118].includes(m)?!darkBrown22.includes(c)&&!black22.includes(c):!darkBrown22.includes(c))?.25:0)-(m===119&&!calor?.5:0)
}
const firmes42=x=>avisos24(x).filter(a=>!a.soft).length
// Ordena por nota real y deja una opción por modelo, sin repetir lo que ya lleva.
function mejores42(k,color,mias){
 const base=firmes42(look),k0=prendas42[k].k,filas=[]
 for(const i of candidatas42(k,color,mias)){
  if(look.includes(i))continue
  const x=poner42(k,i),r=score(x),avisos=avisos24(x).filter(a=>a.pair.includes(i)||!db[look[k0]])
  if(!mias&&!color&&(print20[model(i)]||loud22.has(db[i].c)))continue
  filas.push({i,x,r,avisos,n:(r.total||0)-(compatible(x,true)?0:1)-(firmes42(x)>base?1:0)-avisos.length*.05+afinidad42(i)})
 }
 // Entre notas parecidas gana lo que ya tiene y lo que aporta variedad frente a las opciones anteriores.
 const out=[],resto=filas.slice(),parecida=(f,o)=>(db[f.i].c===db[o.i].c?.3:0)+(form(ref(f.i))===form(ref(o.i))?.08:0)+(model(f.i)===model(o.i)?.6:0)
 while(out.length<3&&resto.length){
  const valor=f=>f.n-out.reduce((n,o)=>n+parecida(f,o),0)
  const mejor=resto.reduce((a,b)=>valor(b)>valor(a)?b:a)
  out.push(mejor);resto.splice(resto.indexOf(mejor),1)
 }
 return out
}
function motivo42(k,f){
 const x=f.x,c=n=>db[x[n]]?.c,pierna=suit(x[3])?3:1,s=prendas42[k].k,p=porque30(x),de=t=>p.find(v=>v[0]===t)?.[1]
 const eco=ids(x).find(i=>i!==f.i&&family(db[i].c)===family(db[f.i].c)),repite=eco!=null?'Repite el '+tono30(db[eco].c)+' que ya llevas y no añade un color más.':'Es un tono tranquilo que acompaña sin pedir atención.'
 if(k==='abrigo')return de('Proporción')||'Dibuja una línea larga y ordena lo que llevas debajo.'
 if(k==='reloj')return (model(f.i)===72?'La esfera azul acompaña a los tonos fríos y es discreta. ':'La esfera blanca es la más clásica y va con todo. ')+'Si la correa es de piel, acércala al color del zapato.'
 if(k==='corbata')return (group(x[0])===3&&lightness[c(11)]<lightness[c(0)]?'Es más oscura que la camisa, como debe ser. ':'')+(model(f.i)===120?'La seda lisa acompaña bien a la americana y al traje.':'El punto la hace más informal.')
 if(k==='panuelo')return c(13)===0?'Blanco, con un pliegue recto, vale casi siempre.':'Que acompañe a la corbata o a la camisa sin copiarlas.'
 if(['bufanda','gorro'].includes(k))return repite
 if(s===2)return c(pierna)==null?'Es un calzado fácil de combinar. Cuando añadas el pantalón, vuelve a preguntarme.':de('Calzado')||de('Tejido')||(lightness[c(2)]<=lightness[c(pierna)]+4?'Es más oscuro que el pantalón y asienta el conjunto.':'Encaja con el estilo del pantalón y aligera la parte de abajo.')
 if(x[9]===f.i||group(f.i)===3&&x[9]!=null&&x[0]!==f.i){
  if(group(f.i)===3)return 'Va debajo del punto y deja un borde de cuello que separa la cara del jersey.'
  if(group(x[0])!==3)return 'Va debajo del punto. Si asoma, que sea solo un borde en el cuello.'
  return modo25(x)==='Cerrada'?'Va debajo de la camisa y no debe verse. Elige una fina, con el escote oculto.':'Va debajo de la camisa. Lisa y de cuello redondo queda limpia si la llevas abierta.'
 }
 const cerca=(s===0?[3,1]:[0]).find(n=>c(n)!=null)
 if([1,3].includes(s)&&de('Color'))return de('Color')
 const aqui=x.indexOf(f.i)
 if(cerca!=null&&aqui!==cerca)return Math.abs(lightness[c(aqui)]-lightness[c(cerca)])>=20?'El '+tono30(c(aqui))+' se distingue bien del '+tono30(c(cerca))+' que ya llevas.':'Son tonos cercanos, así que la diferencia la pone el tejido.'
 return repite
}
// Cada función devuelve titular, explicación y opciones para ponerse.
function calcetines42(q,mias){
 const d=delConjunto32()
 if(d.p==null&&!d.traje&&d.s==null)return {t:'Elige antes el pantalón o el calzado',p:'El color del calcetín sale del pantalón, y el largo y el grosor, del zapato. Añade uno de los dos en el Probador y te lo digo.'}
 const a=consejo32({...d,e:season}).calcetin,m=a.largo==='invisible'?79:a.largo==='rodilla'?78:77
 const cs=a.colores.filter(c=>a.largo!=='invisible'||m===79)
 let t=a.largo==='invisible'?'Invisibles, en '+minus42(a.color):a.color+', '+(a.largo==='rodilla'?'altos':'de media caña'),p=a.por,nivel='e2'
 if(q.c){
  const cerca=q.c.some(c=>cs.some(v=>c===v||distancia30(c,v)<16)),pierna=d.c!=null&&q.c.some(c=>distancia30(c,d.c)<16),nombre=colors[q.c[0]].toLowerCase()
  if(a.largo==='invisible')p='Con este conjunto el calcetín no se ve, así que el color da igual. '+a.por
  else if(cerca||pierna){t='Sí, en '+nombre+' van bien';p='Es un tono cercano al que elegiría para este pantalón. '+a.por}
  else if(q.c.includes(0)&&zapatilla30.includes(d.s)&&!vestido32.includes(d.p)){t='Blancos, solo en plan deportivo';p='Con zapatilla pueden pasar. Para un acabado más cuidado los elegiría en '+minus42(a.color)+'.';nivel='e1'}
  else if([...ids()].some(i=>q.c.includes(db[i].c))&&!d.traje&&!vestido32.includes(d.p)){t='Puede valer, como toque de color';p='Repite un tono que ya llevas. Lo más seguro sigue siendo '+minus42(a.color)+'.';nivel='e1'}
  else{t='En '+nombre+', mejor no';p='Se separan mucho del pantalón y cortan la pierna. Los elegiría en '+minus42(a.color)+'.';nivel='e0'}
 }
 const lista=mias?[...owned].filter(i=>[77,78,79].includes(model(i))).sort((i,j)=>Math.min(...cs.map(c=>distancia30(c,db[i].c)))-Math.min(...cs.map(c=>distancia30(c,db[j].c)))).slice(0,3):cs.map(c=>tintID(m,c))
 return {t,p,nivel,datos:[['Color',muestras32(a.colores)+a.color],['Largo',largo32(a.largo)],['Grosor',a.grosor],['Material',a.material]],filas:lista.filter(i=>!look.includes(i)).map(i=>({i,x:poner42('calcetines',i)})),guia:['interior32','Guía de calcetines']}
}
function interior42(){
 const b=consejo32({...delConjunto32(),e:season}).interior
 return {t:b.corte,p:b.por,nivel:'e2',datos:[['Color',muestras32(b.colores)+b.color],['Material',b.material]],guia:['interior32','Guía de ropa interior']}
}
function cinturon42(q,mias){
 if(!db[look[2]])return {t:'Primero, el calzado',p:'El cinturón se elige por el zapato, los dos de la misma familia de color. Dime qué zapatos llevas y te digo el cinturón.',botones:['zapatos']}
 const x=look.slice(),z=db[look[2]].c,piel=piel30.concat(117).includes(model(look[2]))
 x[4]=null
 const i=conCinturon40(x)[4],negro=black22.includes(z)
 let t=piel?(negro?'Negro, como los zapatos':'Marrón, del tono de los zapatos'):'Uno discreto, trenzado o de piel lisa',nivel='e2'
 let p=piel?'El cinturón queda en el centro del cuerpo y se compara con el zapato sin querer. '+(negro?'Con el negro no hay margen.':'Pueden variar un poco, si se parecen.'):'Con este calzado no hace falta que coincidan. Basta con que no llame la atención.'
 if(q.c&&piel){const si=q.c.some(c=>sameLeather22(c,z)||!negro&&!black22.includes(c)&&Math.abs(lightness[c]-lightness[z])<18);t=si?'Sí, acompaña a los zapatos':'Mejor no, se cruza con los zapatos';if(!si)nivel='e0'}
 else if(q.c)t='Sí, con este calzado puedes'
 const sirve=j=>model(j)===151?!piel||mias&&!suit(look[3]):!piel||sameLeather22(db[j].c,z)||!negro&&!black22.includes(db[j].c)&&Math.abs(lightness[db[j].c]-lightness[z])<18
 const lista=(mias?candidatas42('cinturon',null,true):[i,...candidatas42('cinturon')]).filter((j,n,a)=>sirve(j)&&!look.includes(j)&&a.indexOf(j)===n)
 if(mias&&!lista.length&&!look.some(j=>prendas42.cinturon.m().includes(model(j))))p+=' No tienes ninguno así marcado en tu armario.'
 const una=lista.filter((j,n,a)=>a.findIndex(v=>model(v)===model(j))===n)
 return {t,p,nivel,filas:una.slice(0,piel?2:3).map(j=>({i:j,x:poner42('cinturon',j)}))}
}
// Lo que impide llevar un complemento con este conjunto.
function falta42(k){
 const j=model(look[3]),saco=blazer30.includes(j)||suit(look[3]),conCamisa=group(look[0])===3||group(look[9])===3
 if(k==='corbata'&&!conCamisa)return ['Con esto, sin corbata','El nudo necesita el cuello de una camisa y no llevas ninguna.',['camisa']]
 if(k==='corbata'&&!saco&&j!==130&&look[10]==null)return ['Con esto, mejor sin corbata','Pide americana o traje. Sin solapa que la enmarque parece de oficina a media tarde.',['americana']]
 if(k==='panuelo'&&!saco)return ['Con esto, sin pañuelo','Necesita el bolsillo del pecho de una americana o un traje.',['americana']]
 if(suit(look[3])&&prendas42[k].k===1)return ['Ya llevas el pantalón del traje','Un traje se lleva con sus dos piezas. Si quieres otro pantalón, cambia el traje por una americana suelta.',['zapatos','camisa','abrigo']]
 if(suit(look[3])&&prendas42[k].k===3)return ['El traje ya lleva su chaqueta','Encima solo cabe un abrigo o una gabardina.',['abrigo']]
}
function elegida42(q,mias){
 const no=falta42(q.k)
 if(no)return {t:no[0],p:no[1],nivel:'e1',botones:no[2]}
 const interior=q.k==='camiseta'&&group(look[0])===3&&oculta42(look)&&lightness[db[look[0]].c]>=70,filas=mejores42(q.k,q.c||(interior?[20,10,24]:null),mias)
 if(!filas.length)return {t:mias?'No tienes ninguna otra marcada':'No tengo opciones de ese color',p:mias?'En tu armario no hay más prendas de ese tipo.':'Prueba con otro tono.',nivel:'e1'}
 const f=filas[0],firme=f.avisos.find(a=>!a.soft),suave=f.avisos[0]
 const total=f.r.total||0,resto=f.r.complete&&total<8&&avisos24(f.x).find(a=>!a.pair.includes(f.i))
 let t=(llevada42(q.k)!=null?'Otra opción: '+minus42(nombre42(f.i)):nombre42(f.i))+', en '+tono30(db[f.i].c),p=motivo42(q.k,f),nivel='e2'
 if(q.c){
  const n=total
  if(firme||f.r.complete&&n<7.5){nivel='e0';t='Con esto, mejor no'}
  else if(suave||f.r.complete&&n<8.2){nivel='e1';t='Puede valer, con matices'}
  else if(!q.abierta)t='Sí, va bien'
  if(suave)p=suave.msg
  else if(nivel!=='e2')p=f.r.notes[0]||f.r.limits[0]?.[1]||p
 }else if(firme){nivel='e1';t='Ninguna encaja del todo';p=firme.msg}
 else if(suave){nivel='e1';t+=', con matices';p=suave.msg}
 if(interior&&!q.c)p='Va debajo y no debe verse. Con camisa clara, un tono cercano a tu piel o gris claro se nota menos que el blanco.'
 if(resto&&nivel!=='e0')p+=' Pero el conjunto tiene algo más que revisar. '+resto.msg
 return {t,p,nivel,filas}
}
// Qué tal queda la prenda de esa clase que ya lleva puesta.
function puesta42(k){
 const i=llevada42(k)
 if(i==null)return ''
 const a=avisos24(look).find(v=>v.pair.includes(i)),r=score(look)
 return '<p class="puesta42"><b>Ya llevas '+pieza42(i)+'.</b> '+(a?a.msg:'Va bien con lo demás'+(r.complete?' y el conjunto tiene un '+fmt(r.total):'')+'.')+'</p>'
}
let opciones42=[],antes42=null,cache42=['','']
function ponerse42(n){
 const {i,x}=opciones42[n]
 antes42=[look.slice(),homeOnly]
 stopRanking()
 if(homeOnly&&ids(x).some(v=>!owned.has(v))){homeOnly=false;put('homeOnly',false);msg('Conjunto abierto en Catálogo. Incluye prendas que no tienes marcadas.');filter(0)}
 if(!families[model(i)].includes(i)){families[model(i)].push(i);variants.push(i);put('moreColors',[...new Set([...read('moreColors',[]),i])])}
 const antes=look.slice()
 look=x.slice();activate(look);render()
 if(ids(antes).filter(v=>!ids().includes(v)).length>1)ofrecer55(antes)
 refrescar42()
}
function deshacer42(){
 stopRanking();[look,homeOnly]=antes42;antes42=null
 put('homeOnly',homeOnly);activate(look);render();refrescar42()
}
function refrescar42(){
 if(donde39[0]==='inicio')pintarInicio39()
 pintarHallados39();$('hallados39').querySelector('.respuesta42')?.focus({preventScroll:true})
}
const opcion42=(f,nombre)=>'<div class="opcion42"><button class="ver42" onclick="detail('+f.i+')" aria-label="Ver '+info(f.i)+'"><span class="foto35">'+photo(f.i)+'</span>'+(nombre?'<small>'+nombre+'</small>':'')+'<b>'+label(f.i).replace(/^(Camiseta|Camisa) · /,'')+'</b><small>'+colors[db[f.i].c]+(owned.has(f.i)?' · La tienes':'')+'</small>'+(f.r?.complete?'<small class="nota42">El conjunto quedaría en '+fmt(f.r.total)+'</small>':'')+'</button><button class="second" onclick="ponerse42('+(opciones42.push(f)-1)+')">Ponérmelo</button></div>'
const chips42=(ks,q)=>'<div class="chips35">'+ks.map(k=>'<button aria-pressed="'+(q?.k===k)+'" onclick="abrirBuscador39(\'¿Qué '+minus42(prendas42[k].n)+' va'+(/s$/.test(prendas42[k].n)?'n':'')+' con esto?\')">'+prendas42[k].n+'</button>').join('')+'</div>'
const cabeza42=()=>'<div class="puesto42"><span>'+(aparte55||'Con lo que llevas en el Probador')+'</span><div>'+ids().map(i=>'<button onclick="detail('+i+')" aria-label="'+info(i)+'">'+photo(i)+'</button>').join('')+'</div></div>'
// Pregunta general: valora el conjunto y propone una opción para cada hueco que falta.
function general42(mias,entendida){
 const r=score(look),a=avisos24(look)[0],huecos=[]
 if(!db[look[0]])huecos.push(suit(look[3])?'camisa':'camiseta',...(suit(look[3])?[]:['camisa']))
 if(!db[look[1]]&&!suit(look[3]))huecos.push('pantalon')
 if(!db[look[2]])huecos.push('zapatos')
 if(huecos.length<3&&!db[look[3]]&&!sin26&&season!==2)huecos.push('chaqueta')
 if(db[look[2]]&&!db[look[4]])huecos.push('cinturon')
 if(!db[look[8]]&&(db[look[1]]||suit(look[3])))huecos.push('calcetines')
 const filas=huecos.map(k=>[k,(k==='cinturon'?cinturon42({},mias).filas:k==='calcetines'?calcetines42({},mias).filas:mejores42(k,null,mias))?.[0]]).filter(([,f])=>f&&!f.avisos?.some(v=>!v.soft)).slice(0,4)
 return (entendida?'':'<h3>Esa pregunta no la entiendo del todo</h3><p>Sé decirte qué prendas van con tu conjunto. Toca la que quieras.</p>')+
 (entendida?'<h3>'+(!r.complete?'Te falta '+enumera42([!db[look[0]]&&'algo arriba',!db[look[1]]&&!suit(look[3])&&'el pantalón',!db[look[2]]&&'el calzado'].filter(Boolean)):a&&!a.soft?'Revisaría una cosa':r.total>=8?'Vas bien, tu conjunto tiene un '+fmt(r.total):'Tu conjunto tiene un '+fmt(r.total))+'</h3>'+(a?'<p><b>'+a.pair.map(label).join(' + ')+'.</b> '+a.msg+'</p>':r.complete&&r.notes[0]?'<p>'+r.notes[0]+'</p>':''):'')+
 (entendida&&filas.length?'<p>'+(r.complete?'Para rematarlo añadiría esto.':'Yo seguiría por aquí.')+'</p><div class="opciones42">'+filas.map(([k,f])=>opcion42(f,prendas42[k].n)).join('')+'</div>':'')+
 '<p class="otra42">Pregunta por una prenda</p>'+chips42(botones42)
}
function respuesta42(q){
 opciones42=[]
 const abre='<section class="respuesta42" tabindex="-1" aria-label="Respuesta para tu conjunto">'
 if(!ids().length)return abre+'<h3>Tu conjunto está vacío</h3><p>Pon en el Probador al menos una prenda y te digo qué le va.</p><button class="main" onclick="ir39(\'probador\')">Ir al Probador</button></section>'
 const guarda=[occasion,season]
 let html
 try{
  if(q.ocasion!=null)occasion=q.ocasion
  if(q.estacion!=null)season=q.estacion
  const contexto=[occasion?occasions[occasion]:'',season?seasonList[season]:''].filter(Boolean)
  if(q.general||q.perdida)html=general42(homeOnly&&owned.size>0,!q.perdida)
  else{
   const una=mias=>q.k==='calcetines'?calcetines42(q,mias):q.k==='interior'?interior42():q.k==='cinturon'?cinturon42(q,mias):elegida42(q,mias)
   // En Mi armario se proponen prendas propias. Si no hay ninguna, se enseña el catálogo y se dice.
   const tiene=q.k!=='interior'&&candidatas42(q.k,q.c,true).length>0,mias=homeOnly&&tiene,r=una(mias),p=prendas42[q.k]
   html=puesta42(q.k)+'<h3 class="'+(r.nivel||'')+'">'+r.t+'</h3><p>'+r.p+' <button class="porque30" onclick="regla30(\''+p.regla+'\')">Por qué</button></p>'+
   (homeOnly&&!mias&&r.filas?.length?'<p><small>No tienes marcada ninguna prenda así. Estas son del catálogo.</small></p>':'')+
   (r.datos?datos32(r.datos):'')+
   (r.filas?.length?'<div class="opciones42">'+r.filas.map(f=>opcion42(f)).join('')+'</div>':'')+
   (r.guia?'<button class="link" onclick="goGuide(\''+r.guia[0]+'\')">'+r.guia[1]+'</button>':'')+
   '<p class="otra42">'+(r.botones?'Sigue por aquí':'Pregunta por otra prenda')+'</p>'+chips42(r.botones||botones42,q)
  }
  if(contexto.length)html='<p class="plan42">Pensado para: '+contexto.join(' · ').toLowerCase()+'</p>'+html
 }finally{[occasion,season]=guarda}
 return abre+cabeza42()+(antes42?'<button class="deshacer42" onclick="deshacer42()">↶ Deshacer el último cambio</button>':'')+html+'</section>'
}
// «¿Qué me pongo debajo del polo?» pregunta por la capa de dentro, no por otro polo. Titular, explicación, ejemplos [modelo, color], guía y qué buscar.
const debajo46={
 polo:['Nada, o una camiseta que no se vea','El polo ya tiene cuello, así que no lleva camisa debajo. Si quieres una capa, que sea fina, de pico y de un tono parecido a tu piel o gris claro.',[[4,20]],'m35-debajopolo','camiseta interior'],
 camisa:['Una camiseta interior de pico','Fina, pegada y de un tono parecido a tu piel, para que no asome ni se transparente. Si llevas la camisa abierta como una chaqueta, una camiseta lisa de cuello redondo.',[[4,20],[0,0]],'interior32','camiseta interior'],
 jersey:['Una camisa o una camiseta fina','Con cuello redondo o de pico, la camisa asoma y da luz a la cara. Con cuello alto, solo una camiseta fina.',[[20,7],[22,0],[2,0]],'cuellos19','camisa bajo jersey'],
 sudadera:['Una camiseta lisa','Que no asome por abajo. Blanca o gris si se ve por el cuello.',[[0,0],[2,3]],'interior32','camiseta interior'],
 americana:['Camisa, polo de punto o jersey fino','La camisa es lo más formal. El polo y el cuello alto fino la relajan. El punto grueso no cabe.',[[20,7],[11,1],[12,8]],'r39-punto','americana jersey fino'],
 chaqueta:['Camisa, polo de punto o jersey fino','Cuanto más vestida sea la chaqueta, más lisa y fina la capa de dentro.',[[20,7],[11,1],[87,2]],'m35-capas','capas'],
 cazadora:['Camiseta, camisa o jersey fino','Que no sobresalga por debajo de la cazadora, porque termina a la altura del cinturón.',[[0,0],[22,7],[87,1]],'m35-capas','capas'],
 abrigo:['Jersey o americana','El abrigo tiene que ser más largo que lo que tapa. Un jersey fino abriga más de lo que parece.',[[87,1],[12,8],[56,1]],'r39-abrigo','abrigo'],
 camiseta:['Nada','La camiseta ya es la primera capa. Con mucho frío, una térmica fina que no se vea.',[],'m35-capas','capas grados']
}
function capaDebajo46(texto){
 indiceB39??=crearIndice39()
 const ws=palabras39(texto),n=ws.findIndex(w=>w==='debajo'||w==='bajo')
 if(n<0)return null
 const antes=ws.slice(0,n).map(prendaDe42).filter(Boolean),k=ws.slice(n+1).map(prendaDe42).find(Boolean)
 if(antes.some(a=>a!=='camiseta')||!debajo46[k])return null
 const [t,p,ms,guia,buscar]=debajo46[k]
 return {buscar,html:'<section class="respuesta42" tabindex="-1" aria-label="Respuesta"><h3 class="e2">'+t+'</h3><p>'+p+'</p>'+(ms.length?'<div class="opciones42">'+ms.map(([m,c])=>tintID(m,c)).map(i=>'<div class="opcion42"><button class="ver42" onclick="detail('+i+')" aria-label="Ver '+info(i)+'"><span class="foto35">'+photo(i)+'</span><b>'+label(i).replace(/^(Camiseta|Camisa) · /,'')+'</b><small>'+colors[db[i].c]+(owned.has(i)?' · La tienes':'')+'</small></button></div>').join('')+'</div>':'')+'<button class="link" onclick="goGuide(\''+guia+'\')">Verlo con más detalle</button></section>'}
}
// Decide si lo escrito es una pregunta sobre el conjunto. Devuelve la respuesta y qué buscar para ampliar.
function preguntar42(texto){
 const bajo=capaDebajo46(texto)
 if(bajo)return bajo
 const q=entender42(texto)
 if(q?.contexto&&ids(vestir55(q.contexto)).length)return {general:q.general,html:respuestaCon55(q),buscar:q.general?null:prendas42[q.k].n.toLowerCase()}
 if(q?.sola&&!ids().length)return null
 if(q)return {general:q.general,html:respuesta42(q),buscar:q.general?null:prendas42[q.k].n.toLowerCase(),sola:q.sola}
 // Una frase con forma de pregunta que el buscador tampoco cubre: se ofrecen los botones.
 const ws=palabras39(texto)
 if(ws.length>3&&(/[?¿]/.test(texto)||pregunta42.has(ws[0])||ws[0]==='oye')&&!ws.some(w=>otroTema42.has(w))&&!hallar39(texto).completa)return {html:respuesta42({perdida:true}),perdida:true}
 return null
}
