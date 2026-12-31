// Mis tallas por marca y comparador con la tabla de la tienda. Las tallas apuntadas viven solo en el navegador.
const tipos46=['Camiseta','Polo','Camisa','Jersey','Sudadera','Cazadora','Americana','Traje','Abrigo','Pantalón','Vaquero','Bermuda','Ropa interior','Calcetines','Zapatos','Zapatillas','Botas','Cinturón','Guantes','Otra prenda']
const tallaValida46=v=>objeto(v)===v&&['m','p','t'].every(k=>typeof v[k]==='string'&&v[k].trim()&&v[k].length<=40)&&(v.n===undefined||typeof v.n==='string'&&v.n.length<=120)
let tallas46=[],orden46='m',editando46=null
function leerTallas46(){const v=read('tallas',[]);tallas46=Array.isArray(v)?v.filter(tallaValida46):[]}
const compara46=(a,b)=>a.localeCompare(b,'es',{sensitivity:'base'})
function guardarTallas46(){
 indiceB39=null
 const bien=put('tallas',tallas46)
 pintarTallas46()
 if(!bien)msg('No se pudo guardar en este navegador.')
 return bien
}
function apuntarTalla46(form){
 const v={};for(const k of ['m','p','t','n'])v[k]=form.elements[k].value.trim().replace(/\s+/g,' ')
 if(!v.m||!v.t)return msg('Escribe la marca y la talla.')
 // La misma marca se escribe siempre igual, para que quede junta.
 v.m=tallas46.find(x=>!compara46(x.m,v.m))?.m||v.m
 if(!v.n)delete v.n
 const igual=tallas46.findIndex(x=>x.m===v.m&&x.p===v.p&&(x.n||'')===(v.n||''))
 if(editando46!=null)tallas46[editando46]=v
 else if(igual>=0)tallas46[igual]=v
 else tallas46.push(v)
 editando46=null;if(guardarTallas46())msg('Apuntada en este navegador.')
}
function editarTalla46(n){editando46=n;pintarTallas46();$('form46').elements.t.focus()}
function borrarTalla46(n){
 const [v]=tallas46.splice(n,1)
 editando46=null;if(guardarTallas46())msg('Quitada: '+v.m+', '+minus42(v.p)+'.',['Deshacer',()=>{const f=[...$('form46').elements].filter(c=>c.name).map(c=>[c.name,c.value]);tallas46.splice(n,0,v);if(editando46!=null&&editando46>=n)editando46++;guardarTallas46();for(const [c,x] of f)$('form46').elements[c].value=x}])
}
function ordenarTallas46(k){orden46=k;pintarTallas46()}
function pintarTallas46(previa){
 const e=editando46!=null?tallas46[editando46]:previa||{},otro=orden46==='m'?'p':'m'
 const grupos=[...new Set(tallas46.map(x=>x[orden46]))].sort(orden46==='m'?compara46:(a,b)=>tipos46.indexOf(a)-tipos46.indexOf(b))
 const marcas=[...new Set(tallas46.map(x=>x.m))].sort(compara46)
 $('mistallas46').innerHTML='<form id="form46" class="form46" onsubmit="event.preventDefault();apuntarTalla46(this)"><label>Marca<input name="m" maxlength="40" list="marcas46" autocomplete="off" placeholder="Uniqlo" value="'+escapar(e.m||'')+'"></label><datalist id="marcas46">'+marcas.map(m=>'<option value="'+escapar(m)+'">').join('')+'</datalist><label>Prenda<select name="p">'+[...new Set([...tipos46,...(e.p?[e.p]:[])])].map(t=>'<option'+(t===e.p?' selected':'')+'>'+escapar(t)+'</option>').join('')+'</select></label><label>Talla<input name="t" maxlength="40" autocomplete="off" placeholder="M, 42, W32 L32" value="'+escapar(e.t||'')+'"></label><label>Nota, si quieres<input name="n" maxlength="120" autocomplete="off" placeholder="Corte slim, manga larga" value="'+escapar(e.n||'')+'"></label><button class="main">'+(editando46!=null?'Guardar cambio':'Apuntar')+'</button></form>'+
 (editando46!=null?'<button class="link" onclick="editando46=null;pintarTallas46()">Cancelar el cambio</button>':'')+
 (tallas46.length>1?chips35([['m','Por marca'],['p','Por prenda']],orden46,'ordenarTallas46'):'')+
 (tallas46.length?'<div class="tarjetas46">'+grupos.map(g=>'<div><h4>'+escapar(g)+'</h4><ul>'+tallas46.map((x,n)=>({x,n})).filter(({x})=>x[orden46]===g).sort((a,b)=>compara46(a.x[otro],b.x[otro])).map(({x,n})=>'<li><span><small>'+escapar(x[otro])+'</small><b>'+escapar(x.t)+'</b>'+(x.n?'<em>'+escapar(x.n)+'</em>':'')+'</span><button onclick="editarTalla46('+n+')" aria-label="Cambiar '+escapar(x.m+', '+x.p)+'">Cambiar</button><button onclick="borrarTalla46('+n+')" aria-label="Quitar '+escapar(x.m+', '+x.p)+'">✕</button></li>').join('')+'</ul></div>').join('')+'</div>':'<p class="nada46">Aún no hay ninguna. Empieza por la marca que más compras.</p>')
}
// Holgura: centímetros que la prenda mide de más respecto al cuerpo. Tramos: falta por debajo del primero, después ceñida, normal y suelta.
const holguras46={
 punto:['Jersey o sudadera','pecho',[0,5,10,15],'Jersey'],
 camiseta:['Camiseta o polo','pecho',[0,5,10,15],'Camiseta'],
 camisa:['Camisa','pecho',[2,7,13,20],'Camisa'],
 chaqueta:['Cazadora o americana','pecho',[4,8,14,20],'Cazadora'],
 pantalon:['Pantalón o vaquero','cintura',[-2,-1,2,5],'Pantalón']
}
const tramos46=[['Pequeña','e0'],['Ceñida','e1'],['Te queda bien','e2'],['Suelta','e1'],['Grande','e0']]
let prenda46='punto',con46='cuerpo',filas46=[['S',''],['M',''],['L',''],['XL','']],ref46={cuerpo:{},prenda:{}}
const zona46=()=>holguras46[prenda46][1]
const medida46=v=>{const n=numero35(v);return n>=20&&n<=200?n:null}
function elegirHolgura46(k){
 const antes=zona46();prenda46=k
 if(antes!==zona46()&&filas46.every(f=>!f[1]))filas46=(k==='pantalon'?['30','31','32','33']:['S','M','L','XL']).map(t=>[t,''])
 pintarComparar46()
}
function elegirCon46(k){con46=k;pintarComparar46()}
const valorRef46=()=>ref46[con46][zona46()]??(con46==='cuerpo'?String(numero35(perfil.medidas[zona46()])??'').replace('.',','):'')
function pintarComparar46(){
 const z=zona46(),plano=z==='pecho'?'de axila a axila':'de lado a lado de la cintura'
 $('comparar46').innerHTML=chips35(Object.entries(holguras46).map(([k,v])=>[k,v[0]]),prenda46,'elegirHolgura46')+
 '<div class="comparar46"><div><h4>1. ¿Con qué comparo?</h4>'+chips35([['cuerpo','Con mi cuerpo'],['prenda','Con una prenda mía']],con46,'elegirCon46')+
 '<label class="campo46">'+(con46==='cuerpo'?'Tu contorno de '+z+' (cm)':'Ancho de tu prenda en plano (cm)')+'<input id="ref46" inputmode="decimal" autocomplete="off" value="'+escapar(valorRef46())+'" oninput="ref46[con46][zona46()]=this.value;leerComparar46()"></label>'+
 '<p><small>'+(con46==='cuerpo'?(z==='pecho'?'Rodea el pecho con el metro por debajo de las axilas, sin apretar.':'Mide donde llevas la cintura del pantalón, que suele quedar algo más abajo que la tuya.'):'Elige una que te quede bien. Abróchala, déjala lisa sobre la mesa y mide '+plano+'. Es lo más fiable, porque ya incluye cómo te gusta llevarla.')+'</small></p></div>'+
 '<div><h4>2. Copia la tabla de la tienda</h4><div class="tabla46">'+filas46.map(([t,v],n)=>'<div><input aria-label="Talla '+(n+1)+'" maxlength="12" autocomplete="off" value="'+escapar(t)+'" oninput="filas46['+n+'][0]=this.value;leerComparar46()"><input aria-label="Medida de la talla '+(n+1)+' en centímetros" inputmode="decimal" autocomplete="off" placeholder="cm" value="'+escapar(v)+'" oninput="filas46['+n+'][1]=this.value;leerComparar46()"></div>').join('')+'</div><button class="link" onclick="filas46.push([\'\',\'\']);pintarComparar46()">+ Otra talla</button><p><small>Busca «medidas de la prenda». Vale el ancho '+plano+' o el contorno completo, porque lo distingo solo.</small></p></div></div><div id="lectura46" aria-live="polite"></div>'
 leerComparar46()
}
function leerComparar46(){
 const caja=$('lectura46'),z=zona46(),limites=holguras46[prenda46][2],ref=medida46(valorRef46())
 const datos=filas46.map(([t,v])=>({t:t.trim(),v:medida46(v)})).filter(f=>f.t&&f.v)
 if(!ref||!datos.length){caja.innerHTML='<p class="nada46">'+(ref?'Escribe al menos una medida de la tabla.':'Escribe primero '+(con46==='cuerpo'?'tu contorno.':'el ancho de tu prenda.'))+'</p>';return}
 // Se compara siempre en contorno. Un ancho en plano es la mitad.
 const base=con46==='prenda'&&ref<75?ref*2:ref,plano=datos.every(f=>f.v<base*.72),ideal=(limites[1]+limites[2])/2
 const filas=datos.map(f=>{
  const holgura=(plano?f.v*2:f.v)-base
  if(con46==='prenda'){const d=holgura/2;return {...f,d:Math.abs(d),nivel:Math.abs(d)<=1?2:d<0?(d<-2.5?0:1):d>2.5?4:3,texto:Math.abs(d)<.25?'Igual que la tuya':num46(Math.abs(d))+' cm más '+(d<0?'estrecha':'ancha')+' que la tuya'}}
  return {...f,d:Math.abs(holgura-ideal),nivel:limites.filter(l=>holgura>(l===limites[0]||l===limites[1]?l-.01:l)).length,texto:holgura<0?(-holgura<=1.25?'Le falta ':'Le faltan ')+num46(-holgura)+' cm para rodearte':'Mide '+num46(holgura)+' cm más que tú'}
 })
 const mejor=filas.filter(f=>f.nivel>0&&f.nivel<4).sort((a,b)=>a.d-b.d)[0]
 caja.innerHTML='<div class="resultado46"><h4>'+(mejor?'Yo cogería la '+escapar(mejor.t):'Ninguna de estas te irá bien')+'</h4><div class="barras46">'+filas.map(f=>'<div'+(f===mejor?' class="mejor46"':'')+'><b>'+escapar(f.t)+'</b><span class="encaje33 '+tramos46[f.nivel][1]+'">'+(con46==='prenda'&&f.nivel===2?'Como la tuya':tramos46[f.nivel][0])+'</span><small>'+f.texto+'</small></div>').join('')+'</div>'+
 '<p>He leído la tabla como '+(plano?'<b>ancho en plano</b>, y lo he doblado':'<b>contorno completo</b>')+'. '+(z==='pecho'?'Comprueba también el hombro. Si la costura cae por el brazo, sobra talla aunque el pecho vaya bien.':'Comprueba después la cadera y el muslo. Si solo sobra un poco de cintura, un sastre la mete.')+'</p>'+
 (mejor?'<button class="second" onclick="llevarTalla46('+filas46.findIndex(f=>f[0].trim()===mejor.t)+')">Apuntarla en mis tallas</button>':'')+'</div>'
}
const num46=n=>String(Math.round(n*2)/2).replace('.',',')
function llevarTalla46(n){
 editando46=null;pintarTallas46({p:holguras46[prenda46][3],t:filas46[n][0].trim()})
 goGuide('m35-mistallas');$('form46').elements.m.focus({preventScroll:true})
}
const misTallas46=()=>bloque35('mistallas','Mis tallas por marca','talla tallas marca marcas uso apuntar guardar uniqlo zara levis lista prenda','<p>Apunta qué talla te queda bien en cada marca y en cada prenda, y no tendrás que adivinar la próxima vez.</p><div id="mistallas46"></div><p><small>Se guardan solo en este navegador y van en tu copia de seguridad.</small></p>')+
 bloque35('comparar','¿Qué talla cojo?','talla comprar internet online tienda tabla medidas guia axila ancho plano elegir jersey camisa vaquero cojo pido','<p>Para comprar sin probar. Copia las medidas de la tienda y te digo cuál se acerca más.</p><div id="comparar46"></div><p><small>Si la tabla da intervalos, como «pecho 96 a 104», son medidas de tu cuerpo y no de la prenda. En ese caso coge la talla que te incluye.</small></p><p><small>En punto, lo normal es que la prenda mida entre 5 y 10 cm más que tu pecho. En camisas, algo más, porque la tela no cede. Los márgenes de chaquetas y pantalones son orientativos.</small></p>'+enlaces35(['holguraCYC','holguraSCF','camisaAom']))
