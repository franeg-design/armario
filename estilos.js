// Estilos. Maneras de vestir reconocibles: clave, nombre, encaje, frase, señas, colores, conjunto [posición, modelo, color], ocasión, estación, consejo neutro, palabras para el buscador y conjuntos de formulas30 que van con ese estilo.
const fuentes46={
 cinco:['Permanent Style · Cinco maneras de vestir informal','https://www.permanentstyle.com/2018/04/five-paradigms-of-casual-clothing-which-do-you-wear'],
 influencias:['Ape to Gentleman · De dónde viene cada estilo','https://www.apetogentleman.com/fashion-influences-mens-wardrobe/'],
 minimo:['Ape to Gentleman · El armario minimalista','https://www.apetogentleman.com/ultimate-mens-minimal-wardrobe/'],
 cantabrico:['Loreak Mendian · Ropa de hombre','https://www.loreakmendian.com/es/hombre.html']
}
const estilos46=[
 ['clasico','Clásico de traje',2,'El de siempre para trabajo y ceremonias. Pocas reglas, pero se notan.',['Traje o americana con pantalón gris','Camisa lisa, blanca o azul clara','Zapato de piel y cinturón a juego'],[1,8,0,5],[[0,20,7],[2,65,12],[3,100,1],[11,120,5]],3,3,'Se decide en los hombros. Si la chaqueta te queda bien ahí, el resto lo arregla un sastre.','sastreria sastre traje formal elegante oficina',[0,1,2]],
 ['italiano','Italiano suave',2,'Arreglado sin que parezca que lo has intentado.',['Polo de punto o cuello alto','Ante marrón y mocasín','Marino y gris, sin dibujos'],[1,2,3,12],[[0,11,1],[1,45,3],[2,62,12],[3,83,12]],4,3,'Funciona por el tacto de las telas. Si dudas, quita una pieza.','italia napoles sprezzatura',[4,11]],
 ['ivy','Universitario americano',2,'El de los campus de Estados Unidos en los cincuenta. También se llama Ivy o preppy.',['Camisa Oxford con botones en el cuello','Americana marino y chino','Mocasín o náutico'],[1,7,10,5],[[0,22,7],[1,41,10],[2,62,12],[3,56,1]],2,3,'Lleva uno o dos elementos. Todos a la vez parecen un uniforme.','ivy preppy pijo old money campus',[5,7,10]],
 ['minimo','Minimalista',2,'Pocas prendas, lisas y muy bien cortadas.',['Sin dibujos ni logotipos','Dos o tres tonos apagados','Cuello alto y cazadora de lana'],[1,8,3,6],[[0,12,6],[1,45,3],[2,69,6],[3,52,8]],4,3,'Sin adornos, el corte se ve más. Aquí es donde compensa el sastre.','minimalismo sobrio sencillo liso escandinavo quiet luxury lujo silencioso',[3,9]],
 ['taller','Ropa de taller',1,'Nació para trabajar y por eso aguanta tanto. En inglés, workwear.',['Vaquero, algodón grueso y sobrecamisa','Bolsillos de parche','Botas o botines con cordones'],[13,0,2,12],[[0,0,0],[1,40,13],[2,64,12],[3,57,2]],6,3,'Mejora con el uso. Evita que todo sea ancho a la vez.','workwear obrero vaquero',[]],
 ['campo','Campo inglés',1,'Tweed, pana y encerado, pensados para la lluvia y el barro.',['Chaqueta encerada o americana de tweed','Pana y lana gruesa','Verdes y marrones'],[2,11,12,7],[[0,18,2],[9,22,7],[1,44,12],[2,64,12],[3,80,11]],6,4,'En ciudad, una sola pieza de campo basta.','country tweed ingles caza',[8]],
 ['deporte','Deportivo cuidado',0,'Lo cómodo del deporte, con pinta de haberlo elegido.',['Sudadera lisa y bomber','Zapatilla baja y limpia','Vaquero oscuro en lugar de chándal'],[1,8,0,13],[[0,19,1],[1,40,13],[2,60,0],[3,55,8]],6,3,'La diferencia está en lo nuevo y limpio que se ve todo.','athleisure casual deportivo urbano streetwear chandal',[6]],
 ['cantabrico','Casual cantábrico',1,'Ropa de trabajo y de surf llevada limpia, pensada para la lluvia. El nombre es nuestro, la mezcla se ve en marcas como Loreak Mendian.',['Sobrecamisa o chubasquero','Pantalón recto y camiseta gruesa, lisa o de rayas marineras','Zapatilla retro, bota y gorro corto','Sin logotipos grandes'],[1,17,11,3,14],[[0,129,0],[1,34,1],[2,63,3],[3,57,11],[12,121,1]],6,3,'Una prenda de trabajo por conjunto basta. El resto, liso y con el pantalón recto.','cantabrico loreak mendian vasco euskadi donostia donosti san sebastian norte surf surfero marinero lluvia chubasquero workwear gorpcore nordico',[12,13]]
]
const encaje46=['En dosis pequeñas','Para algunos días','Va mucho contigo']
const piezas46=n=>{const x=Array(14).fill(null);for(const [k,m,c] of estilos46[n][6])x[k]=tintID(m,c);return conCinturon40(x)}
const probar46=n=>ponerConjunto30(piezas46(n),estilos46[n][7],estilos46[n][8])
const fotos46=x=>'<div class="fotos30">'+[3,0,1,2].map(p=>x[p]).filter(i=>i!=null).map(i=>photo(i)).join('')+'</div>'
// Prenda con su color, sin repetirlo cuando el nombre ya lo lleva.
const conTono46=i=>label(i)+(norm(label(i)).endsWith(norm(tono30(db[i].c)))?'':' '+tono30(db[i].c))
function hecho46(n){
 const f=formulas30[n],x=conjunto30(n)
 return '<details class="mas46" id="f39-'+n+'"><summary>'+f[0]+'</summary>'+fotos46(x)+'<p class="prendas30">'+ids(x).map(conTono46).join(', ')+'.</p><p>'+f[4]+'</p><div class="fuentes30">'+enlaces30(f[5])+'</div><button class="second full" onclick="probar30('+n+')">Probar este conjunto</button></details>'
}
function initEstilos46(){
 $('criterio30').innerHTML='<h2>Estilos</h2><p>Ocho maneras de vestir con nombre propio. Mira cuál se parece a ti, pruébala con ropa del catálogo y abre los demás conjuntos de cada una.</p><div class="formulas30 estilos46">'+estilos46.map(([k,nombre,e,frase,senas,cs,,,,neutro,claves,mas],n)=>
  '<div class="sourceCard" id="e46-'+k+'" data-k35="estilo '+claves+'">'+fotos46(piezas46(n))+'<h3>'+nombre+'</h3>'+(Object.hasOwn(perfil.textos,'manual.estilo.'+k)?'<span class="encaje33 e'+e+'">'+encaje46[e]+'</span>':'')+'<p>'+frase+'</p><div class="muestra46">'+cs.map(c=>'<i style="background:'+tintas[c].hex+'" title="'+tintas[c].name+'"></i>').join('')+'</div><p><b>Se reconoce por</b></p><ul>'+senas.map(t=>'<li>'+t+'</li>').join('')+'</ul>'+(mio35('estilo.'+k)||'<p>'+neutro+'</p>')+'<button class="main full" onclick="probar46('+n+')">Probar este conjunto</button>'+(mas.length?'<div class="otros46"><b>Más conjuntos</b>'+mas.map(hecho46).join('')+'</div>':'')+'</div>'
 ).join('')+'</div><details class="origen35"><summary>De dónde sale</summary><div class="fuentes30">'+Object.values(fuentes46).map(([n,u])=>'<a target="_blank" rel="noopener noreferrer" href="'+u+'">'+n+' ↗</a>').join('')+'</div></details>'
}
