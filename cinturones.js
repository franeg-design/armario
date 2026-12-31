// Cinturones: los dos modelos dibujados del catálogo y la guía de tipos, anchos y talla.
// Main.js da a los modelos nuevos los números 150 y 151, detrás de los del estilo cantábrico.
const nuevas50=[['Cinturón de ante',7,70,'ce1'],['Cinturón de lona',7,70,'1ab3']]
const cinturones50=[70,71,126,150,151]
// Un dibujo por tipo: enrollado y visto de frente. h es el alto de la banda, en proporción a su ancho real.
const formas50={
 vestir:{h:31,cose:1,brillo:.26},vaquero:{h:43,cose:1,brillo:.1,laton:1},ante:{h:36,trama:'ante',brillo:.05},trenzado:{h:37,trama:'trenza',brillo:.1},
 lona:{h:38,trama:'lona',brillo:.04,anillas:1},elastico:{h:35,trama:'hilo',brillo:.04,puntas:'#6b4430'},reversible:{h:33,cose:1,brillo:.18,dentro:'#1b1b1c'},automatica:{h:34,brillo:.2,placa:1}
}
const cache50=new Map()
function cinturon50(tipo,tela){
 const clave=tipo+tela
 if(cache50.has(clave))return cache50.get(clave)
 const f=formas50[tipo],h=f.h,y=t=>84+34*Math.sqrt(Math.max(0,1-((t-120)/106)**2)),n=v=>v.toFixed(1)
 // Franja de la banda delantera entre dos alturas y dos puntos del ancho.
 const banda=(a,b,x1=14,x2=226)=>{const xs=Array.from({length:25},(_,k)=>(x1+x2)/2-(x2-x1)/2*Math.cos(Math.PI*k/24));return 'M'+xs.map(x=>n(x)+' '+n(y(x)+a)).join('L')+'L'+xs.reverse().map(x=>n(x)+' '+n(y(x)+b)).join('L')+'Z'}
 const curva=a=>'M'+Array.from({length:49},(_,k)=>{const x=120-104*Math.cos(Math.PI*k/48);return n(x)+' '+n(y(x)+a)}).join('L')
 const forma=(d,fill,op=1,w=.9)=>'<path d="'+d+'" fill="'+fill+'" opacity="'+op+'" stroke="#111a24" stroke-opacity="'+(w?.6:0)+'" stroke-width="'+w+'"/>'
 const trazo=(d,color,w,extra='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" '+extra+'/>'
 const oscuro='<path d="M14 84a106 34 0 1 0 212 0a106 34 0 1 0-212 0Z" fill="#000" opacity=".38"/>'
 const metal=f.laton?'url(#laton)':'url(#acero)',arriba=y(100)-3,alto=h+6
 const tramas={
  ante:'<pattern id="t" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1 1l1 .6M4 2.500l.8-.7M2 5l1 .5M5.500 5.500l.8.4" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/><path d="M3 .8l.7.6M6 3.600l-.8.6M.7 3.400l.8.5M3.800 6.300l.8-.5" stroke="#000" stroke-opacity=".28" stroke-width=".7"/></pattern>',
  trenza:'<pattern id="t" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0 6 6 0 12M6 0 12 6 6 12M0 6 6 0M6 6 12 0M0 6 6 12M6 6 12 12" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1.3"/><path d="M1.500 3.500 3.500 5.500M7.500 3.500 9.500 5.500M2 9.500 4 7.500M8 9.500 10 7.500" stroke="#fff" stroke-opacity=".3" stroke-width="1"/></pattern>',
  lona:'<pattern id="t" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 .5H3M.5 0V3" stroke="#000" stroke-opacity=".2" stroke-width=".7"/><path d="M0 2H3" stroke="#fff" stroke-opacity=".2" stroke-width=".6"/></pattern>',
  hilo:'<pattern id="t" width="8" height="6" patternUnits="userSpaceOnUse"><path d="M0 0 4 3 0 6M4 0 8 3 4 6" fill="none" stroke="#e9e0cc" stroke-opacity=".75" stroke-width="1.2"/><path d="M4 0 0 3 4 6M8 0 4 3 8 6" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/></pattern>'
 }
 let s='<ellipse cx="120" cy="'+(116+h)+'" rx="104" ry="9" fill="#000" opacity=".1"/>'
 // Vueltas interiores y banda de delante.
 s+=forma('M14 84a106 34 0 1 0 212 0a106 34 0 1 0-212 0Z',f.dentro||tela)+(f.trama?'<path d="M14 84a106 34 0 1 0 212 0a106 34 0 1 0-212 0Z" fill="url(#t)"/>':'')+(f.dentro?'':oscuro)
 for(const [rx,ry] of [[99,30],[91,25.5]])s+='<ellipse cx="121" cy="84" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="'+tela+'" stroke-width="3"/><ellipse cx="121" cy="84" rx="'+(rx-2)+'" ry="'+(ry-1.5)+'" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>'
 s+=forma(banda(0,h),tela)+(f.trama?forma(banda(0,h),'url(#t)',1,0):'')+(f.trama==='lona'?forma(banda(h*.39,h*.61),'#f0e8d6',.85,0):'')
 s+=forma(banda(0,h),'url(#luz)',1,0)+forma(banda(1.5,h*.3),'#fff',f.brillo,0)
 if(f.cose)for(const a of [3.2,h-3.2])s+=trazo(curva(a),f.laton?'#e6c48d':'#fff',.9,'stroke-opacity="'+(f.laton?.9:.42)+'" stroke-dasharray="3 1.800"')
 if(f.puntas)s+=forma(banda(-.5,h+.5,56,164),f.puntas)+forma(banda(1.5,h*.3,56,164),'#fff',.12,0)
 // Cierre: dos anillas, placa sin agujeros o hebilla de clavillo.
 if(f.anillas){
  s+=forma(banda(-1,h+1,118,150),'#6b4430')+[0,9].map(d=>'<path d="M'+(112+d)+' '+n(arriba-1)+'v'+(alto+2)+'h-9q-17 0-17-'+(alto/2+1)+'t17-'+(alto/2+1)+'Z" fill="none" stroke="#4d5356" stroke-width="5.400"/><path d="M'+(112+d)+' '+n(arriba-1)+'v'+(alto+2)+'h-9q-17 0-17-'+(alto/2+1)+'t17-'+(alto/2+1)+'Z" fill="none" stroke="url(#acero)" stroke-width="3.800"/>').join('')
 }else if(f.placa)s+='<rect x="74" y="'+n(arriba)+'" width="58" height="'+alto+'" rx="4" fill="url(#acero)" stroke="#555c60"/><rect x="79" y="'+n(arriba+5)+'" width="48" height="'+(alto-10)+'" rx="2" fill="none" stroke="#7d8588" stroke-width=".8"/>'
 else{
  const x=f.laton?68:78,w=f.laton?54:44,r=f.laton?11:4,g=f.laton?6:4.4
  const marco=(c,v)=>'<rect x="'+x+'" y="'+n(arriba)+'" width="'+w+'" height="'+alto+'" rx="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+v+'"/>'
  s+=marco('#4d5356',g+1.4)+marco(metal,g)+(f.dentro?'<circle cx="'+(x+w)+'" cy="'+n(arriba+alto/2)+'" r="7" fill="url(#acero)" stroke="#555c60"/>':forma(banda(1,h-1,x+w-5,x+w+7),f.puntas||tela))
  s+='<rect x="'+(x-3)+'" y="'+n(arriba+alto/2-2)+'" width="'+(w+4)+'" height="4" rx="2" fill="'+metal+'" stroke="#4d5356" stroke-width=".7"/>'
  s+=forma(banda(-2,h+2,x+w+13,x+w+23),f.puntas||tela)+forma(banda(0,h,x+w+15,x+w+17),'#fff',.2,0)
 }
 const grad=(id,cs)=>'<linearGradient id="'+id+'" x2=".4" y2="1">'+cs.map((c,k)=>'<stop offset="'+k/(cs.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="960" height="800" stroke-linejoin="round" stroke-linecap="round"><defs>'+grad('acero',['#f6f7f7','#a9b0b3','#eceeee','#8e979b'])+grad('laton',['#f0d99a','#a9813a','#e8cd88','#8d6a2c'])+'<linearGradient id="luz"><stop stop-color="#000" stop-opacity=".45"/><stop offset=".2" stop-color="#000" stop-opacity=".05"/><stop offset=".55" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>'+(tramas[f.trama]||'')+'</defs>'+s+'</svg>'
 const src='data:image/svg+xml,'+encodeURIComponent(svg)
 cache50.set(clave,src)
 return src
}
// Tipo, color del dibujo, nombre, ancho, cómo es, con qué va y con qué no. El último dato es el modelo del catálogo.
const tipos50=[
 ['vestir','#3a241b','De vestir','3 a 3,5 cm','Piel lisa y fina, con algo de brillo y una hebilla pequeña.','Con traje, pantalón de lana y zapato de piel.','Con un vaquero grueso, donde se queda pobre.',70],
 ['vaquero','#8a5530','Para vaquero','3,5 a 4 cm','Piel gruesa y mate, con costura a la vista y hebilla más grande.','Con vaquero, pana y botas.','Con traje. Abulta y a veces ni pasa por las trabillas.'],
 ['ante','#6a4a34','De ante','3 a 3,5 cm','Piel de tacto aterciopelado y sin brillo.','Con chino, vaquero y zapato o botín de ante.','Con traje formal y en días de lluvia.',150],
 ['trenzado','#7a4327','Trenzado','3 a 3,5 cm','Tiras de piel entrelazadas. Sin agujeros, porque la hebilla entra donde quieras.','Con chino, lino y americana sin corbata.','Con traje.',126],
 ['lona','#22324a','De lona','3 a 4 cm','Cinta de algodón que se cierra con dos anillas o una hebilla sencilla.','Con bermuda, chino y zapatilla de lona. Su color va por libre.','Con americana de vestir y zapato de piel lisa.',151],
 ['elastico','#26364c','Elástico','3 a 3,5 cm','Trenza de hilo que cede, con las puntas de piel.','Para viajes, coche y muchas horas sentado. Con chino o bermuda.','Con traje o en reuniones.'],
 ['reversible','#5a3524','Reversible','3 a 3,5 cm','Una cara negra y otra marrón. La hebilla gira.','Para viajes de trabajo, porque llevas dos en uno.','A diario. La pieza que gira es lo primero que suele aflojarse.'],
 ['automatica','#1d1d1f','De hebilla automática','3 a 3,5 cm','Un carril por detrás en vez de agujeros. Ajusta casi al milímetro.','En la oficina, si la placa es lisa y sin logotipo.','Con ropa informal de mucha textura, donde la placa brilla demasiado.']
]
const con50={
 traje:['Traje',['vestir'],'Piel lisa, fina y del color del zapato.','Hebilla pequeña y plateada, o dorada si tu reloj lo es. Si el pantalón no trae trabillas, mejor aún: no lleva cinturón.'],
 lana:['Lana y americana',['vestir','trenzado'],'De vestir, o uno trenzado si vas sin corbata.','Con mocasín de ante, el trenzado marrón baja un punto la seriedad sin estropear nada.'],
 chino:['Chino',['ante','trenzado','vestir'],'Es el pantalón que más admite.','Ante con zapato de ante, piel lisa con zapato de piel y trenzado con casi todo. Con zapatilla, cualquiera discreto.'],
 vaquero:['Vaquero',['vaquero','ante'],'Más ancho, mate y con cuerpo.','Mide las trabillas. Si son anchas, uno de 3 cm baila y se sube. El de traje, fino y brillante, parece prestado.'],
 verano:['Lino y bermuda',['trenzado','lona'],'Ligero y sin brillo.','El trenzado arregla un pantalón de lino. La lona se queda para la bermuda y la zapatilla.'],
 sin:['Sin trabillas',[],'No lleves ninguno.','Un pantalón con goma, cordón o ajustadores laterales ya se sujeta solo. Tampoco si llevas tirantes: es uno u otro.']
}
let sel50='chino'
const img50=(t,color,nombre)=>'<img src="'+cinturon50(t,color)+'" alt="'+nombre+'">'
const tipo50=k=>tipos50.find(t=>t[0]===k)
function elegir50(k){sel50=k;pintar50()}
const eleccion50=()=>{
 const [,ts,t,p]=con50[sel50]
 return chips35(Object.entries(con50).map(([k,v])=>[k,v[0]]),sel50,'elegir50')+'<div class="eleccion50">'+(ts.length?'<div class="fotos50">'+ts.map(k=>{const v=tipo50(k);return '<figure>'+img50(k,v[1],'')+'<figcaption>'+v[2]+'</figcaption></figure>'}).join('')+'</div>':'')+'<div aria-live="polite"><h4>'+t+'</h4><p>'+p+'</p></div></div>'
}
function pintar50(){repintar35('eleccion50',eleccion50())}
// Anchos a la misma escala y cinturón extendido con sus cinco agujeros.
const anchos50=[[3,'Traje y lana','#3a241b'],[3.5,'El que vale para casi todo','#5d3a27'],[4,'Vaquero y pana','#8a5530']]
const talla50=()=>svg46('320 92','<rect class="cuero46" x="34" y="30" width="262" height="22" rx="3"/><path class="cuero46" d="M290 30H298Q308 34 312 41 308 48 298 52H290Z"/><rect x="12" y="25" width="30" height="32" rx="4" fill="none" stroke="#7c8589" stroke-width="5"/><path d="M12 41H40" stroke="#7c8589" stroke-width="3"/>'+[0,1,2,3,4].map(k=>'<circle cx="'+(192+k*16)+'" cy="41" r="'+(k===2?4.4:2.4)+'" fill="'+(k===2?'#f3c969':'#1f1410')+'" stroke="none"/>').join('')+'<path d="M15 74H224M15 69V79M224 69V79" stroke="#1f6a48" stroke-width="2"/><path d="M224 50V66" stroke="#1f6a48" stroke-dasharray="3 3"/>','Cinturón extendido. La talla se mide desde el borde interior de la hebilla hasta el agujero del centro')
function guiaCinturones50(){
 const ver=m=>m?'<button class="link" onclick="modal.open&&modal.close();detail('+m+')">Ver en el catálogo</button>':''
 return bloque35('cinturon','Qué cinturón con qué pantalón','cinturon cinturones correa hebilla tipos clases traje chino vaquero bermuda tirantes trabillas cual elegir llevar','<p>Elige el pantalón. Después mira el zapato: si es de piel, el cinturón va en su mismo color.</p><div id="eleccion50">'+eleccion50()+'</div>'+mio35('cinturon')+'<button class="link" onclick="goGuide(\'r39-cuero\')">La regla del cinturón y el zapato</button>'+enlaces35(['cintAom','cintPS','cinturonPS']))+
 bloque35('tiposcinturon','Los tipos de cinturón','cinturon cinturones tipos clases ante trenzado lona tela elastico reversible automatico automatica hebilla piel vestir sport informal','<div class="tipos50">'+tipos50.map(([k,c,n,a,como,si,no,m])=>'<figure>'+img50(k,c,'Cinturón '+n[0].toLowerCase()+n.slice(1))+'<figcaption><b>'+n+'</b><small>'+a+'</small><p>'+como+'</p><p><b class="si35">Va bien.</b> '+si+'</p><p><b class="no50">Mejor no.</b> '+no+'</p>'+ver(m)+'</figcaption></figure>').join('')+'</div><p><b>Si solo compras dos.</b> Uno de piel lisa del color de tus zapatos y otro marrón de ante o trenzado. Con eso cubres del traje a la bermuda.</p><p><small>Los consejos sobre el reversible, el elástico y la hebilla automática son criterio de la aplicación.</small></p>'+enlaces35(['cintAom','cintPS','cintMod','cintBU']))+
 bloque35('tallacinturon','Ancho y talla del cinturón','cinturon talla ancho medida medir agujero agujeros largo centimetros estrecho grande sobra punta','<div class="dos35"><div><h4>El ancho</h4><p>Cuanto más estrecho, más viste. Las tres bandas guardan la proporción.</p><div class="anchos50">'+anchos50.map(([a,t,c])=>'<div><i style="height:'+a*14+'px;background:'+c+'"></i><span><b>'+String(a).replace('.',',')+' cm</b>'+t+'</span></div>').join('')+'</div></div><div><h4>La talla</h4>'+talla50()+'<p>Coge uno que te quede bien y mide desde el borde interior de la hebilla, donde apoya el clavillo, hasta el agujero que usas. Esos centímetros son tu talla en casi todas las marcas. Compruébalo en la tabla de la tienda.</p></div></div>'+
  lista35(['<b>El agujero bueno es el del centro.</b> Suele haber cinco. Así te sirve si subes o bajas un poco de peso.','<b>La punta.</b> Que pase la primera trabilla y no llegue mucho más allá. Si da media vuelta, es grande.','<b>¿No tienes uno para medir?</b> Pasa el metro por las trabillas del pantalón puesto, no por la cintura desnuda.','<b>Agujeros nuevos.</b> Que los haga un zapatero. Con un cuchillo la piel se raja.','<b>Al comprar.</b> Dóblalo. Si salen grietas en la superficie, la piel es mala. Busca costuras pequeñas y sin hilos sueltos.','<b>Al guardar.</b> Colgado de la hebilla o enrollado sin apretar, nunca puesto en el pantalón.'])+enlaces35(['cintDal','cintAom','cintRM']))
}
