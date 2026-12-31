// «Según el plan» con la ropa marcada como propia. Usa la misma nota y los mismos avisos que el Probador.
let solo46=false,mios46={clave:'',filas:null},turno46=0
const ante46=[50,61,62,64,66,83,118,119,124,125,128],agua46=[59,80,81,110,144],largos46=[58,59,110,111]
// Nota mínima, cuántos se enseñan y cuánto resta repetir prenda de arriba, pantalón, calzado o chaqueta.
const minimo46=8.5,opciones46=4,peso46=[.4,.2,.12,.3]
function cambiarSolo46(v){solo46=v;put('planMio',v);opcion35=0;pintarOcasion35()}
// Ocasiones con las que puntúa el plan. Algún conjunto fijo usa otra, como el del tanatorio.
const ocasionesDe46=()=>[...new Set([planes35[plan35][1],...planes35[plan35][2][tiempo35].map(o=>o[3]).filter(o=>o!=null)])]
// Clase de cada prenda: [clave, nombre corto, modelos]. El plan admite las mismas clases que usan sus conjuntos fijos.
const clases46=[
 ['alto','Cuello alto',[12,13]],['polo','Polo',[11,16,84]],['punto','Jersey',punto42],['sudadera','Sudadera',[19,105]],['camiseta','Camiseta',camiseta30],
 ['vaquero','Vaquero',vaquero30],['chino','Chino',chino30],['vestir','Pantalón de lana',vestir30],['pana','Pantalón de pana',[44]],['lino','Pantalón de lino',[46,114]],['bermuda','Bermuda',[112]],
 ['zapatilla','Zapatilla',zapatilla30],['zapato','Zapato',[65,117]],['mocasin','Mocasín',[62,124]],['botin','Botín',[61,64,68,69,125]],['nautico','Náutico',[118,119]],
 ['traje','Traje',[100,101]],['americana','Americana',blazer30],['sobrecamisa','Sobrecamisa',[57,82,142,143]],['cazadora','Cazadora',[...corta30,80,109,108]],['largo','Abrigo',largos46]
]
const clase46=i=>clases46.find(c=>c[2].includes(model(i)))||[group(i)===3?'camisa':'otra',group(i)===3?'Camisa':label(i)]
function admite46(){
 const de=(tiempos,k)=>new Set(tiempos.flatMap(t=>planes35[plan35][2][t]).flatMap(o=>o[1].filter(v=>v[0]===k).map(v=>clase46(tintID(v[1],v[2]))[0]))),todos=Object.keys(tiempos35)
 return [de([tiempo35],0),de(todos,1),de(todos,2),de([tiempo35],3)]
}
function buscarMios46(){
 const clave=[plan35,tiempo35,lluvia35,[...owned].sort((a,b)=>a-b)].join('|')
 if(mios46.clave===clave)return
 mios46={clave,filas:null}
 const turno=++turno46,mias=[...owned].filter(i=>!lluvia35||!ante46.includes(model(i))),admite=admite46(),propias=s=>mias.filter(i=>slot(i)===s),en=s=>propias(s).filter(i=>admite[s].has(clase46(i)[0])||lluvia35&&(s===3&&agua46.includes(model(i))||s===2&&[65,68,69].includes(model(i))))
 const luto=i=>plan35!=='funeral'||[0,1,3,6,7,8,9,20,21,22,23,28].includes(db[i].c)&&!print20[model(i)]
 const camisas=propias(0).filter(i=>group(i)===3&&!print20[model(i)]&&luto(i)).sort((a,b)=>tintas[db[b].c].near-tintas[db[a].c].near).slice(0,4)
 // En un plan formal, el jersey lleva siempre camisa debajo.
 const formal=[2,3,8,9].includes(planes35[plan35][1])
 const arriba=en(0).filter(luto).flatMap(i=>[...(formal&&clase46(i)[0]==='punto'?[]:[[i,null]]),...(punto42.includes(model(i))&&![12,13].includes(model(i))?camisas.map(c=>[i,c]):[])])
 const saco=j=>j!=null&&(suit(j)||blazer30.includes(model(j))),largos=mias.filter(i=>largos46.includes(model(i))&&luto(i)),frio=tiempo35==='frio'
 const sinCapa=!frio||planes35[plan35][2].frio.some(o=>!o[1].some(v=>v[0]===3))
 const capas=[...(sinCapa?[null]:[]),...en(3).filter(luto)].flatMap(j=>[[j,null],...(saco(j)&&(frio||lluvia35)?largos.map(o=>[j,o]):[])])
 const lazos=mias.filter(i=>[120,127].includes(model(i))&&luto(i)),pantalones=en(1).filter(luto),calzado=en(2).filter(luto)
 const seco=lluvia35&&mias.some(i=>agua46.includes(model(i)))
 const puntuadas=ocasionesDe46(),bruto=[]
 // Los conjuntos del plan que ya se tienen enteros entran siempre.
 {
  const guarda=[occasion,season,sin26]
  season=tiempos35[tiempo35][1];sin26=false
  try{
   planes35[plan35][2][tiempo35].forEach((o,n)=>{
    const x=piezas35(plan35,tiempo35,lluvia35,n);if(!owned.has(x[4]))x[4]=null
    if(!ids(x).every(i=>owned.has(i)))return
    occasion=o[3]??puntuadas[0]
    const r=score(x)
    if(r.total>=minimo46&&!avisos24(x).length)bruto.push({x,occ:occasion,n:r.total,v:r.total+.3})
   })
  }finally{[occasion,season,sin26]=guarda}
 }
 // Un traje no lleva pantalón aparte.
 const bases=capas.flatMap(([j,o])=>(j!=null&&suit(j)?[null]:pantalones).map(p=>[j,o,p])),total=arriba.length*bases.length*calzado.length
 let k=0
 const paso=()=>{
  if(turno!==turno46)return
  const fin=performance.now()+20,guarda=[occasion,season,sin26]
  season=tiempos35[tiempo35][1];sin26=false
  try{
   while(k<total&&performance.now()<fin){
    const n=k++,[t,b]=arriba[n%arriba.length],[j,o,p]=bases[Math.floor(n/arriba.length)%bases.length],s=calzado[Math.floor(n/arriba.length/bases.length)]
    if(j!=null&&suit(j)&&clase46(t)[0]==='punto')continue
    const x=Array(14).fill(null);x[0]=t;x[1]=p;x[2]=s;x[3]=j;x[9]=b;x[10]=o
    if(seco&&![j,o].some(i=>i!=null&&agua46.includes(model(i))))continue
    for(const c of saco(j)&&group(t)===3&&[3,8,9].includes(puntuadas[0])?[null,...lazos]:[null])for(const occ of puntuadas){
     const y=x.slice();y[11]=c;occasion=occ
     if(!compatible(y,false)||avisos24(y).length)continue
     const r=score(y)
     if(r.complete&&r.total>=minimo46){bruto.push({x:y,occ,n:r.total,v:r.total-(tiempo35==='templado'&&j==null&&!formal?.25:0)});break}
    }
   }
  }finally{[occasion,season,sin26]=guarda}
  if(k<total)return setTimeout(paso,0)
  mios46.filas=elegirMios46(bruto);opcion35=0
  if(solo46)pintarOcasion35()
 }
 setTimeout(paso,0)
}
const corto46=i=>clase46(i)[1]+' en '+tono30(db[i].c)
// Las cuatro mejores que no se parezcan entre sí, cada una con un cinturón propio si va a juego.
function elegirMios46(bruto){
 const out=[],resto=bruto.sort((a,b)=>b.v-a.v).slice(0,3000),igual=(f,o)=>[0,1,2,3,9,10].every(k=>f.x[k]===o.x[k])
 while(out.length<opciones46&&resto.length){
  const valor=f=>f.v-out.reduce((n,o)=>n+[0,1,2,3].reduce((m,k)=>m+(f.x[k]!=null&&f.x[k]===o.x[k]?peso46[k]:0),0),0)
  const mejor=resto.reduce((a,b)=>valor(b)>valor(a)?b:a)
  out.push(mejor)
  for(let k=resto.length;k--;)if(igual(resto[k],mejor))resto.splice(k,1)
 }
 const guarda=[occasion,season]
 season=tiempos35[tiempo35][1]
 try{
  return out.map(f=>{
   occasion=f.occ
   const con=[...owned].filter(i=>cinturones50.includes(model(i))).map(i=>{const x=f.x.slice();x[4]=i;return {x,n:avisos24(x).length?0:score(x).total}}).sort((a,b)=>b.n-a.n)[0]
   const x=con&&con.n>=minimo46?con.x:f.x,j=x[3]
   return {t:corto46(x[0])+' y '+minus42(corto46(j??x[1])),x,occ:f.occ,porque:porque30(x).filter(([t])=>t!=='Formalidad').slice(0,2).map(v=>v[1]).join(' '),nota:score(x).total}
  })
 }finally{[occasion,season]=guarda}
}
// Sin resultados: qué clase de prenda falta y el conjunto del plan al que menos le falta.
function faltan46(){
 const tengo=f=>[...owned].some(f),huecos=[]
 if(!tengo(i=>slot(i)===0))huecos.push('algo para arriba')
 if(!tengo(i=>slot(i)===1||suit(i)))huecos.push('un pantalón')
 if(!tengo(i=>slot(i)===2))huecos.push('calzado')
 if([3,9].includes(planes35[plan35][1])&&!tengo(i=>suit(i)||blazer30.includes(model(i))))huecos.push('un traje o una americana')
 if(tiempo35==='frio'&&!tengo(i=>[52,58,59,80,109,110,111].includes(model(i))))huecos.push('un abrigo')
 const mia=i=>[...owned].some(o=>model(o)===model(i)&&distancia30(db[o].c,db[i].c)<13)
 const cerca=planes35[plan35][2][tiempo35].map(([t],n)=>{const x=orden35(piezas35(plan35,tiempo35,lluvia35,n));return {t,n,faltan:x.filter(i=>!mia(i)),total:x.length}}).sort((a,b)=>a.faltan.length-b.faltan.length)[0]
 return '<div class="vacio46"><h4>'+(owned.size?'Con lo que tienes marcado no me sale ninguno redondo':'Aún no has marcado tu ropa')+'</h4>'+
 (owned.size?(huecos.length?'<p>Para este plan falta <b>'+enumera42(huecos)+'</b>.</p>':'<p>Solo enseño los que llegan a un 8,5 y no tienen nada que corregir.</p>')+
 '<p>Al que menos le falta es «'+cerca.t+'». Tienes '+(cerca.total-cerca.faltan.length)+' de '+cerca.total+(cerca.faltan.length?' y te faltaría esto.':'.')+'</p><div class="prendas35">'+cerca.faltan.map(i=>'<button onclick="detail('+i+')"><span class="foto35">'+photo(i)+'</span><b>'+label(i)+'</b>'+chip12(i)+'</button>').join('')+'</div><button class="second" onclick="opcion35='+cerca.n+';solo46=false;put(\'planMio\',false);pintarOcasion35()">Ver ese conjunto</button>'
 :'<p>Entra en el catálogo y toca <b>+ La tengo</b> en cada prenda tuya, con su color. Después vuelve aquí.</p><button class="main" onclick="switchHome(false)">Ir al catálogo</button>')+'</div>'
}
