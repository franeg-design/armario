// El perfil y el armario viven solo en localStorage. El código publicado no contiene datos personales.
const camposPerfil={altura:'Altura',peso:'Peso',pecho:'Pecho',cintura:'Cintura',cadera:'Cadera',entrepierna:'Entrepierna'}
const objeto=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}
const escapar=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
// Admite negritas y ninguna otra etiqueta.
const textoSeguro=t=>escapar(t).replace(/&#60;(\/?)b&#62;/g,'<$1b>')
function limpiarPerfil(p){
 p=objeto(p)
 const textos=(o,max)=>Object.fromEntries(Object.entries(objeto(o)).filter(([,v])=>typeof v==='string'&&v.trim()).map(([k,v])=>[k,v.trim().slice(0,max)]))
 const medidas=textos(p.medidas,30)
 return {
  iniciales:typeof p.iniciales==='string'?p.iniciales.trim().slice(0,3):'',
  medidas:Object.fromEntries(Object.keys(camposPerfil).filter(k=>medidas[k]).map(k=>[k,medidas[k]])),
  textos:textos(p.textos,2000),fotos:textos(p.fotos,2000)
 }
}
function leerPerfil(){
 try{return limpiarPerfil(JSON.parse(localStorage.looksFperfil||'{}'))}catch{return limpiarPerfil()}
}
const perfil=leerPerfil()
function textoPerfil(clave,neutro){return Object.hasOwn(perfil.textos,clave)?textoSeguro(perfil.textos[clave]):neutro}
function fotosPerfil(){return Object.fromEntries(Object.entries(perfil.fotos).map(([k,v])=>[k,textoSeguro(v)]))}
function lineaMedidas(){
 const m=Object.entries(perfil.medidas).map(([k,v])=>((k==='altura'||k==='peso'?'':camposPerfil[k]+' ')+escapar(v)).replaceAll(' ','\u00a0'))
 return m.length?'<p>'+m.join(' · ')+'</p>':''
}
function pintarPerfil(){
 for(const el of document.querySelectorAll('[data-p]'))if(Object.hasOwn(perfil.textos,el.dataset.p))el.innerHTML=textoPerfil(el.dataset.p)
 if(perfil.iniciales)document.getElementById('avatar').textContent=perfil.iniciales
 const n=Object.keys(perfil.fotos).length
 document.getElementById('numFotos').textContent=n
 document.querySelector('.filter23').hidden=document.getElementById('notaFotos').hidden=!n
}
function panelPerfil(){
 return '<section class="perfil29"><h3>Mis datos</h3><p>Se guardan solo en este navegador. La copia de seguridad reúne tu perfil, las prendas marcadas, los conjuntos guardados, tus tallas y la lista de deseos en un archivo que descargas tú.</p>'+
 '<details><summary>Editar iniciales y medidas</summary><form onsubmit="event.preventDefault();guardarPerfil(this)"><label>Iniciales<input name="iniciales" maxlength="3" autocomplete="off" value="'+escapar(perfil.iniciales)+'"></label>'+
 Object.entries(camposPerfil).map(([k,n])=>'<label>'+n+'<input name="'+k+'" maxlength="30" autocomplete="off" placeholder="'+(k==='peso'?'kg':'cm')+'" value="'+escapar(perfil.medidas[k]||'')+'"></label>').join('')+
 '<button class="main">Guardar</button></form><small>Las medidas son una referencia para ti. No cambian la nota.</small></details>'+
 '<div class="dos31"><button class="second" onclick="exportarDatos()">Descargar copia de seguridad</button><button class="second" onclick="document.getElementById(\'archivoPerfil\').click()">Importar perfil o copia</button></div><input type="file" id="archivoPerfil" accept=".json,application/json" hidden onchange="leerCopia(this)"><div id="resumenCopia" aria-live="polite"></div></section>'
}
function guardarPerfil(form){
 const medidas={}
 for(const k of Object.keys(camposPerfil))medidas[k]=form.elements[k].value
 const nuevo=limpiarPerfil({...perfil,iniciales:form.elements.iniciales.value,medidas})
 if(put('perfil',nuevo))location.reload();else msg('No se pudo guardar en este navegador.')
}
// Cada clave guardada con la comprobación que debe superar al importarla.
const entero=v=>Number.isInteger(v)&&v>=0,bool=v=>typeof v==='boolean'
const conjunto=v=>Array.isArray(v)&&v.length<=15&&v.every((i,k)=>i===null||entero(i)||k===14&&['Abierta','Entreabierta','Cerrada'].includes(i))
const clavesCopia={
 selection:conjunto,catalogLook:conjunto,saved:v=>Array.isArray(v)&&v.every(conjunto),
 owned:v=>Array.isArray(v)&&v.every(entero),moreColors:v=>Array.isArray(v)&&v.every(entero),
 activeTones:v=>objeto(v)===v&&Object.entries(v).every(([k,i])=>/^\d+$/.test(k)&&entero(i)),
 view:bool,homeOnly:bool,accessories:bool,sinChaqueta26:bool,
 pelo:v=>objeto(v)===v&&Object.values(v).every(i=>typeof i==='string'&&i.length<20),
 tallas:v=>Array.isArray(v)&&v.every(tallaValida46),deseos:v=>Array.isArray(v)&&v.every(deseoValido46),planMio:bool,muneca:v=>typeof v==='number'&&v>=14&&v<=22,plan:v=>typeof v==='string'&&v.length<40,
 season:v=>entero(v)&&v<5,occasion:v=>entero(v)&&v<10,minimum:v=>[7,7.5,8,8.5,9].includes(v)
}
// En una lista, un elemento estropeado se aparta y el resto se conserva.
const listasCopia={saved:conjunto,owned:entero,moreColors:entero,tallas:v=>tallaValida46(v),deseos:v=>deseoValido46(v)}
const sanear55=(k,v)=>listasCopia[k]&&Array.isArray(v)?v.filter(listasCopia[k]):Object.hasOwn(clavesCopia,k)&&!clavesCopia[k](v)?null:v
function exportarDatos(){
 const armario={}
 for(const k of Object.keys(clavesCopia)){const v=read(k,null);if(v!==null)armario[k]=v}
 const url=URL.createObjectURL(new Blob([JSON.stringify({app:'armario',version:1,perfil,armario},null,1)],{type:'application/json'}))
 const a=document.createElement('a')
 a.href=url;a.download='armario-copia-'+new Date().toLocaleDateString('sv')+'.json'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
let copiaPendiente=null
async function leerCopia(input){
 const caja=document.getElementById('resumenCopia'),file=input.files[0]
 if(!file)return
 copiaPendiente=null
 try{
  const d=JSON.parse(await file.text())
  if(d?.app!=='armario'||d.version!==1)throw 0
  const armario={};let perdidos=0
  for(const [k,v] of Object.entries(objeto(d.armario)))if(Object.hasOwn(clavesCopia,k)){
   const limpio=sanear55(k,v)
   if(limpio===null){perdidos++;continue}
   if(listasCopia[k])perdidos+=v.length-limpio.length
   armario[k]=limpio
  }
  copiaPendiente={perfil:d.perfil?limpiarPerfil(d.perfil):null,armario}
  const partes=[copiaPendiente.perfil&&'tu perfil',armario.owned&&armario.owned.length+' prendas marcadas',armario.saved&&armario.saved.length+' conjuntos guardados',armario.tallas&&armario.tallas.length+' tallas apuntadas',armario.deseos&&armario.deseos.length+' cosas en tu lista de deseos'].filter(Boolean)
  if(!partes.length)throw 0
  caja.innerHTML='<div class="explain"><p>El archivo contiene '+partes.join(', ')+'. Al importarlo sustituye esos mismos datos en este navegador.'+(perdidos?' '+(perdidos===1?'Un elemento no se ha podido leer':perdidos+' elementos no se han podido leer')+' y se queda fuera.':'')+'</p><button class="main full" onclick="aplicarCopia()">Importar</button></div>'
 }catch{caja.innerHTML='<div class="explain"><p>Este archivo no es un perfil ni una copia de Armario.</p></div>'}
 input.value=''
 caja.scrollIntoView({block:'nearest'})
}
function aplicarCopia(){
 if(!copiaPendiente)return
 const {perfil:p,armario}=copiaPendiente
 const nuevos=[...(p?[['perfil',p]]:[]),...Object.entries(armario)],antes=nuevos.map(([k])=>[k,localStorage['looksF'+k]])
 if(nuevos.every(([k,v])=>put(k,v))){try{sessionStorage.looksFimportado='1'}catch{}return location.reload()}
 // Si no cabe todo, se deja como estaba.
 for(const [k] of antes)delete localStorage['looksF'+k]
 for(const [k,v] of antes)if(v!==undefined)localStorage['looksF'+k]=v
 msg('No cabe en este navegador. No he cambiado nada. Prueba a quitar fotos de la lista de deseos.')
}
pintarPerfil()
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})
