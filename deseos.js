// Lista de deseos: nombre, enlace, foto y nota. Vive solo en el navegador y las fotos se reducen antes de guardarlas.
const fotoValida46=v=>typeof v==='string'&&v.length<400000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v)
const deseoValido46=v=>objeto(v)===v&&typeof v.t==='string'&&v.t.length<=80&&(v.u===undefined||typeof v.u==='string'&&v.u.length<=2000&&enlace46(v.u)===v.u)&&(v.f===undefined||fotoValida46(v.f))&&(v.n===undefined||typeof v.n==='string'&&v.n.length<=160)&&!!(v.t||v.u||v.f)
let deseos46=[],deseo46=null,foto46=''
function leerDeseos46(){const v=read('deseos',[]);deseos46=Array.isArray(v)?v.filter(deseoValido46):[]}
// Solo se admiten direcciones web. Al compartir desde una tienda a veces llega el nombre delante del enlace.
function enlace46(t){
 t=String(t||'').trim()
 const m=t.match(/https?:\/\/\S+/i)?.[0]||(/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t)?'https://'+t:'')
 try{const u=new URL(m);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}
}
const tienda46=u=>new URL(u).hostname.replace(/^www\d?\./,'')
function guardarDeseos46(){
 indiceB39=null
 return put('deseos',deseos46)
}
function reducir46(archivo){
 return new Promise((bien,mal)=>{
  const lector=new FileReader()
  lector.onerror=mal
  lector.onload=()=>{
   const img=new Image()
   img.onerror=mal
   img.onload=()=>{
    const k=Math.min(1,640/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas')
    c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k))
    const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height)
    bien(c.toDataURL('image/jpeg',.78))
   }
   img.src=lector.result
  }
  lector.readAsDataURL(archivo)
 })
}
async function ponerFoto46(archivo){
 if(!archivo)return
 try{
  const f=await reducir46(archivo)
  if(!fotoValida46(f))throw 0
  foto46=f;verFoto46()
 }catch{msg('No puedo abrir esa imagen. Prueba con una captura de pantalla.')}
}
function verFoto46(){
 $('vista46').innerHTML=foto46?'<img src="'+foto46+'" alt="Foto elegida"><button type="button" class="link" onclick="foto46=\'\';verFoto46()">Quitar foto</button>':''
 $('elegir46').textContent=foto46?'Cambiar foto':'Añadir foto'
}
function apuntarDeseo46(form){
 const bruto=form.elements.u.value.trim(),u=enlace46(bruto),v={t:form.elements.t.value.trim().replace(/\s+/g,' ')},n=form.elements.n.value.trim()
 if(bruto&&!u)return msg('Ese enlace no parece una dirección web.')
 if(!v.t&&!u&&!foto46)return msg('Pon al menos un nombre, un enlace o una foto.')
 if(u)v.u=u
 if(foto46)v.f=foto46
 if(n)v.n=n
 if(!deseoValido46(v))return msg('Ese enlace es demasiado largo. Copia la dirección corta de la tienda.')
 const antes=deseos46.slice()
 if(deseo46!=null)deseos46[deseo46]=v;else deseos46.unshift(v)
 if(!guardarDeseos46()){deseos46=antes;return msg('No cabe más en este navegador. Quita alguna foto.')}
 deseo46=null;foto46='';pintarDeseos46();msg('En tu lista de deseos.')
}
function editarDeseo46(n){deseo46=n;foto46=deseos46[n].f||'';pintarDeseos46();$('formDeseo46').scrollIntoView({block:'center'})}
function quitarDeseo46(n){
 const v=deseos46[n]
 if(!confirm('¿Quitar «'+(v.t||(v.u?tienda46(v.u):'esta foto'))+'» de la lista?'))return
 deseos46.splice(n,1);deseo46=null;foto46='';guardarDeseos46();pintarDeseos46()
}
function verDeseo46(n){
 const v=deseos46[n]
 show(v.t?escapar(v.t):'Tu lista de deseos','<img class="grande46" src="'+v.f+'" alt="">'+(v.n?'<p>'+escapar(v.n)+'</p>':'')+(v.u?'<p><a target="_blank" rel="noopener noreferrer" href="'+escapar(v.u)+'">Abrir en '+escapar(tienda46(v.u))+' ↗</a></p>':''))
}
function pintarDeseos46(){
 const e=deseo46!=null?deseos46[deseo46]:{}
 $('deseos46').innerHTML='<form id="formDeseo46" class="form46 deseo46" onsubmit="event.preventDefault();apuntarDeseo46(this)"><label>Qué es<input name="t" maxlength="80" autocomplete="off" placeholder="Jersey verde de cuello vuelto" value="'+escapar(e.t||'')+'"></label><label>Enlace<input name="u" inputmode="url" autocapitalize="off" autocomplete="off" placeholder="Pega la dirección de la tienda" value="'+escapar(e.u||'')+'"></label><label>Nota, si quieres<input name="n" maxlength="160" autocomplete="off" placeholder="Talla M, en botella" value="'+escapar(e.n||'')+'"></label><div class="foto46"><button type="button" class="second" id="elegir46" onclick="$(\'archivo46\').click()">Añadir foto</button><input type="file" id="archivo46" accept="image/*" hidden onchange="ponerFoto46(this.files[0]);this.value=\'\'"><div id="vista46"></div></div><button class="main">'+(deseo46!=null?'Guardar cambio':'Añadir a la lista')+'</button></form>'+
 (deseo46!=null?'<button class="link" onclick="deseo46=null;foto46=\'\';pintarDeseos46()">Cancelar el cambio</button>':'')+
 (deseos46.length?'<div class="lista46">'+deseos46.map((v,n)=>{
  const nombre=escapar(v.t||(v.u?tienda46(v.u):'Sin nombre'))
  return '<article>'+(v.f?'<button class="ver46" onclick="verDeseo46('+n+')" aria-label="Ampliar la foto de '+nombre+'"><img src="'+v.f+'" alt=""></button>':'<div class="ver46 sin46" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 9a3 3 0 1 1 3-3c0 2-3 2-3 5L4 21q-2 3 2 3h20q4 0 2-3L16 11"/></svg></div>')+'<h4>'+nombre+'</h4>'+(v.n?'<p>'+escapar(v.n)+'</p>':'')+(v.u?'<a target="_blank" rel="noopener noreferrer" href="'+escapar(v.u)+'">'+escapar(tienda46(v.u))+' ↗</a>':'')+'<div class="pie46"><button onclick="editarDeseo46('+n+')" aria-label="Cambiar '+nombre+'">Cambiar</button><button onclick="quitarDeseo46('+n+')" aria-label="Quitar '+nombre+'">Quitar</button></div></article>'
 }).join('')+'</div>':'<p class="nada46">Tu lista está vacía. Basta con un nombre, un enlace o una foto.</p>')
 verFoto46()
}
const deseosHoja46=()=>'<div id="deseos46"></div><p><small>Se guarda solo en este navegador y va en tu copia de seguridad. La foto de la tienda no se copia sola. Haz una captura de pantalla y añádela con «Añadir foto».</small></p>'
