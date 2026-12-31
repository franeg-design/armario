// Estilo Casual cantábrico. Prendas propias dibujadas en SVG, las que ya tenían foto y las tiendas de Donostia que lo inspiran.
// Prendas nuevas: nombre, categoría, silueta de referencia para la nota y tonos. Main.js les da los números 142 a 149, por este orden.
const nuevas48=[
 ['Chaqueta de trabajo',5,57,'128db'],['Sobrecamisa de pana',5,57,'b12c'],['Anorak de costa',5,81,'e124b'],
 ['Camiseta marinera',1,1,'01h'],['Camiseta de bolsillo',1,0,'01832'],['Jersey de pescador',2,18,'2138'],
 ['Pantalón de faena',4,34,'ab18'],['Pantalón de escalada',4,33,'b18a']
]
// La marinera cuenta como dibujo: nombre, escala, contraste, densidad y consejo.
print20[145]=['Rayas marineras',2,3,2,'<b>Más vestido.</b> Bajo una americana marino sin forro o una Harrington, con chino piedra y mocasín de ante.</p><p><b>Más informal.</b> Bajo una chaqueta de trabajo abierta, con pantalón de faena o vaquero recto y botín de crepé.</p><p><b>Por qué funciona.</b> La raya ya es el dibujo del conjunto. Todo lo demás, liso.']
// Tiendas: nombre, clave en tiendas.js, dirección, web y qué mirar en ella.
const tiendas48=[
 ['Loreak Mendian','k','Garibai 22','https://www.loreakmendian.com/es/nosotros_loreak_mendian','La marca de la ciudad. Abrió su primera tienda en la Parte Vieja en 1995. Se inspira en la ropa de trabajo, la militar y la deportiva.'],
 ['Dela Store','e','Reyes Católicos 7','https://www.delastore.com/es','Ropa de trabajo, prendas marineras y pantalones de monte de varias marcas.'],
 ['BLAW','b','Getaria 20','https://blawstore.com/es/pages/stores','Punto, pana y cazadoras de línea limpia. La versión más arreglada del estilo.'],
 ['Atlas Stoked','a','Okendo 4','https://atlasstoked.com/','El lado de surf y skate.'],
 ['Manila','n','Hernani 10','https://manilasansebastian.com/','Diseño contemporáneo, por si quieres algo menos rústico.']
]
// Las veinte prendas del estilo, de fuera adentro: modelo, tiendas por las que empezar y cómo llevarla.
const prendas48=new Map([
 [142,['e','Es la pieza que mejor resume el estilo. Abierta sobre la marinera, con pantalón piedra.']],
 [143,['e','Con camiseta blanca y vaquero índigo. La pana ya da textura, así que el resto va liso.']],
 [80,['b','Es la chaqueta de puerto: tela encerada, cuello de pana y bolsillos con tapa. Con jersey de lana y vaquero recto.']],
 [144,['ka','Para los días de viento y agua. Con pantalón de escalada y zapatilla retro.']],
 [108,['b','Sobre la camisa de rayas, con vaquero oscuro. Deja los brazos libres y abriga lo justo para la costa.']],
 [51,['b','Con camiseta gruesa y chino recto. En burdeos es el único color del conjunto.']],
 [145,['e','Bajo la chaqueta de trabajo, con vaquero o pantalón de faena.']],
 [146,['ka','Bajo la sobrecamisa de pana, o sola con pantalón de pinzas.']],
 [147,['e','Con pantalón de sarga y botín de ante. En días secos hace de chaqueta.']],
 [19,['ka','Lisa y sin letras. Con vaquero recto o pantalón de escalada.']],
 [11,['b','Con pantalón de pinzas y zapato de ante. Es la forma de llevar este estilo a una cena.']],
 [14,['b','Con pantalón de pana y una camiseta clara debajo.']],
 [134,['e','Con chino, y el chaleco de rombos encima si refresca.']],
 [138,['b','Con vaquero liso y botín de ante. Los cuadros grandes van solos.']],
 [148,['e','Con marinera y chaqueta corta. Los bolsillos grandes ya son el detalle.']],
 [40,['e','Con una vuelta de dos dedos, para que asome el botín. Encima, la camisa de cuadros.']],
 [149,['ka','Con anorak o sudadera. Trae su propio cinturón de cinta.']],
 [44,['b','Con polo de punto o camisa de rayas finas.']],
 [63,['ka','Con pantalón de escalada o con el vaquero de vuelta, que dejan ver su forma.']],
 [125,['e','Con pantalón recto y jersey de pescador. La suela de crepé es la seña del estilo.']]
])
// Pestaña del catálogo, tras Estampados.
const pestana48=10
const esCantabrica48=m=>prendas48.has(m)
function cantabrico48(m){
 const p=prendas48.get(m)
 if(!p)return ''
 const t=tiendas48.filter(([,k])=>p[0].includes(k)).map(([n])=>n)
 return '<h3>En el estilo cantábrico</h3><p>'+p[1]+' Por estilo, empezaría a mirar en '+t.join(' o ')+'.</p><button class="link" onclick="goGuide(\'e46-cantabrico\')">Ver el estilo completo</button>'
}
const listaTiendas48=()=>'<details class="mas46"><summary>Dónde verlo en Donostia</summary><ul>'+tiendas48.map(([n,,d,u,t])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+u+'">'+n+' ↗</a>, '+d+'. '+t+'</li>').join('')+'</ul><p>Son tiendas que se acercan a este aire. No quiere decir que tengan estas prendas exactas.</p></details>'
function verPrendas48(){switchHome(false);mobileView(false);filter(pestana48)}
// Dibujos. Cada prenda se compone con piezas de tela del color elegido, así que vale cualquier tono de la paleta.
const dibujada48=m=>m>=142&&m<=151
const vistas48=new Map()
function dibujo48(m,c){
 const tela=hex[c],claro=lightness[c]>=70,noche='#142032',crema='#f8f3e7'
 const pieza=(d,f='none',op=1,w=.85)=>'<path d="'+d+'" fill="'+f+'" opacity="'+op+'" stroke="#111a24" stroke-opacity=".57" stroke-width="'+w+'"/>'
 const linea=(d,op=.35,w=1,color='#141b23')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-opacity="'+op+'" stroke-width="'+w+'"/>'
 const par=s=>s+'<g transform="translate(240 0) scale(-1 1)">'+s+'</g>'
 const boton=(x,y,r=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#403831" stroke="#fff9" stroke-width=".7"/>'
 const pano=d=>pieza(d,tela)+pieza(d,'url(#trama)',1,0)+pieza(d,'url(#luz)',1,0)
 const canale=(x,y,w,h)=>pieza('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z','url(#canale)')
 const bolsillo=(x,y,w,h,tapa)=>pano('M'+x+' '+y+'h'+w+'v'+(h-5)+'l-'+w/2+' 5 -'+w/2+' -5Z')+linea('M'+x+' '+(y+4)+'h'+w)+(tapa?pieza('M'+(x-1)+' '+y+'h'+(w+2)+'v10l-'+(w/2+1)+' 3 -'+(w/2+1)+' -3Z',tela)+boton(x+w/2,y+7,1.5):'')
 let s=''
 if(m<=147){
  const corta=m===146,bajo=214
  // Capucha, mangas y cuerpo.
  if(m===144)s+=pano('M82 46Q75 8 110 6H130Q165 8 158 46Z')+pieza('M92 37Q120 9 148 37Z',noche,.6)
  s+=par(pano(corta?'M60 46Q46 48 36 67L14 107 49 125 71 91Z':'M64 45Q45 48 39 70L23 133 12 199 43 207 67 106Z')+(corta?linea('M17 102L51 120'):canale(13,198,30,11)+linea('M28 119l17 15 -15 -3M21 164l14 7',.18,1.6)))
  s+=pano('M96 30Q120 37 144 30L182 46Q172 82 179 110L181 '+bajo+'Q120 '+(bajo+5)+' 59 '+bajo+'L61 110Q68 82 58 46Z')
  s+=par(linea('M62 112Q69 125 66 164L62 198M74 171l-9 24',.12,2))+linea('M61 '+(bajo-5)+'q59 5 118 0')
  if(m===147)s+=canale(59,bajo-4,122,13)
  if(m===142||m===143){
   s+=pieza('M115 41h10v'+(bajo-41)+'h-10Z',tela)+[0,1,2,3,4,5].map(i=>boton(120,63+i*27)).join('')
   s+=pieza('M96 30Q120 20 144 30L120 61Z',noche,.78)+par(pieza('M96 28L120 53 101 66 86 37Z',tela)+linea('M89 38L102 62 117 53',.35,.8,crema))
   s+=m===142?par(bolsillo(68,141,37,48))+bolsillo(134,78,30,34):par(bolsillo(69,78,36,39,true))
  }else if(m===144){
   s+=par(pano('M83 29L120 51 98 72 85 48Z')+linea('M99 48L103 84',.8,1.8,crema))+linea('M120 51v53',.6,3)+linea('M120 51v53',.9,1,'#c4bcb0')+pieza('M118 51h4v10h-4Z','#c4bcb0')
   s+=pano('M83 127H157L171 158V185H69V158Z')+linea('M84 135H156',.8,2)
  }else{
   s+=pieza('M94 30Q120 38 146 30Q120 65 94 30Z',noche,.65)+linea('M94 31Q120 66 146 31',.95,m===145?4:8,tela)+linea('M91 33Q120 71 149 33')
   if(corta)s+=bolsillo(134,78,30,34)
  }
 }else{
  const e=m===149?10:0
  s=pano('M68 13Q120 18 172 13L180 62 176 221H'+(131+e)+'L120 84 '+(109-e)+' 221H64L60 62Z')+linea('M66 25Q120 30 174 25M119 28V81M125 27V64Q125 76 119 76')+boton(120,21)
  s+=par(linea('M68 30L89 33Q87 50 62 54M65 70L69 209M68 133L85 138 69 143',.27)+canale(79,13,5,16))
  s+=e?pieza('M66 16H174V25H66Z','#303332')+pieza('M109 14H128V27H109Z','#17191c')+pieza('M123 20L146 67 138 71 116 22Z','#27292a'):par(pano('M65 34H97V81L64 88Z')+linea('M67 39H95'))
  s+=par(linea('M66 216H'+(108-e)))
 }
 const [lado,trama]=m===145?[13,linea('M0 6H13',.94,4,claro?noche:crema)]:m===144?[5,linea('M0 1H5M1 0V5',.12,.6)]:m===143||m===147?[m===147?4:2.6,linea('M1 0V5',.26,.9)+linea('M2 0V5',.14,.65,crema)]:[4,linea('M0 4L4 0',.095,.7,claro?noche:crema)]
 const luz=[[0,'#000',.19],[.13,'#fff',.13],[.22,'#000',.06],[.46,'#fff',.09],[.65,'#000',.04],[.86,'#fff',.1],[1,'#000',.21]].map(([o,color,op])=>'<stop offset="'+o+'" stop-color="'+color+'" stop-opacity="'+op+'"/>').join('')
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="960" height="960" stroke-linejoin="round"><defs><linearGradient id="luz">'+luz+'</linearGradient><pattern id="trama" width="'+lado+'" height="'+lado+'" patternUnits="userSpaceOnUse">'+trama+'</pattern><pattern id="canale" width="2.5" height="5" patternUnits="userSpaceOnUse"><rect width="3" height="5" fill="'+tela+'"/>'+linea('M1 0V5',.29,1)+'</pattern></defs>'+s+'</svg>'
}
function imagen48(i,large){
 const clave=model(i)+':'+db[i].c,clase=[large&&'enlarge',claro34(i)&&'claro34'].filter(Boolean).join(' ')
 if(!vistas48.has(clave))vistas48.set(clave,model(i)>149?cinturon50(model(i)===150?'ante':'lona',hex[db[i].c]):'data:image/svg+xml,'+encodeURIComponent(dibujo48(model(i),db[i].c)))
 return '<img '+(clase?'class="'+clase+'" ':'')+'alt="'+info(i)+'" src="'+vistas48.get(clave)+'">'
}
