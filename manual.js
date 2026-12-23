// Manual práctico. Reúne seis temas en pestañas, con buscador y consejo del día. Cada tema vive en su archivo.
// El código solo lleva criterios generales. Las notas personales llegan del perfil, con claves «manual.*».
const fuentes35={
 planPS:['Permanent Style · Crear un armario desde cero','https://www.permanentstyle.com/2020/06/video-chat-how-to-build-a-wardrobe-from-scratch.html'],
 camisasPS:['Permanent Style · Cinco camisas','https://www.permanentstyle.com/2018/08/if-you-only-had-five-shirts-a-capsule-collection.html'],
 chaquetasPS:['Permanent Style · Cinco chaquetas','https://www.permanentstyle.com/2020/09/if-you-only-had-five-jackets-a-capsule-collection.html'],
 pantalonesPS:['Permanent Style · Cinco pantalones de vestir','https://www.permanentstyle.com/2022/03/if-you-only-had-five-smart-trousers.html'],
 zapatosPS:['Permanent Style · Cinco zapatos','https://www.permanentstyle.com/2019/09/if-you-only-had-five-shoes-a-capsule-collection.html'],
 informalesPS:['Permanent Style · Cinco zapatos informales','https://www.permanentstyle.com/2023/06/if-you-only-had-five-casual-shoes.html'],
 puntoPS:['Permanent Style · Cinco prendas de punto','https://www.permanentstyle.com/2023/09/if-you-only-owned-five-pieces-of-knitwear.html'],
 abrigosPS:['Permanent Style · Cinco abrigos','https://www.permanentstyle.com/2021/12/if-you-only-had-five-coats-a-capsule-collection.html'],
 capsulaMR:['MR PORTER · El armario cápsula','https://www.mrporter.com/en-us/journal/fashion/mens-capsule-closet-25161688'],
 trajeGG:['Gentleman’s Gazette · Cómo debe sentar un traje','https://www.gentlemansgazette.com/how-a-suit-should-fit/'],
 trajeAom:['The Art of Manliness · El ajuste del traje, en dibujos','https://www.artofmanliness.com/style/clothing/good-fitted-suit-visual/'],
 trajeSS:['Suitsupply · Cómo debe sentar una chaqueta','https://suitsupply.com/nl-be/journal/how-it-should-fit-jacket.html'],
 arreglosGG:['Gentleman’s Gazette · Qué puede arreglar un sastre','https://www.gentlemansgazette.com/suit-alterations-what-a-tailor-can-do/'],
 arreglosHSS:['He Spoke Style · Arreglos de chaqueta','https://hespokestyle.com/suit-jacket-alterations-tailoring-guide/'],
 hombrosPS:['Permanent Style · Cambia todo menos los hombros','https://www.permanentstyle.com/2008/01/change-anything-but-the-shoulders.html'],
 camisaAom:['The Art of Manliness · El ajuste de la camisa','https://www.artofmanliness.com/style/clothing/how-a-mens-dress-shirt-should-fit/'],
 drop:['Lanificio Angelico · Qué es el drop','https://angelico.it/en/pages/drop-angelico-vestibilita'],
 zapatoGG:['Gentleman’s Gazette · Cómo debe quedar un zapato','https://www.gentlemansgazette.com/how-a-dress-shoe-should-fit/'],
 zapatoPS:['Permanent Style · Cómo debe quedar un zapato','https://www.permanentstyle.com/2015/05/how-shoes-should-fit.html'],
 gafasLargo:['All About Vision · Gafas para rostros alargados','https://www.allaboutvision.com/es-es/gafas/moda-facial/monturas-para-caras-alargadas'],
 gafasForma:['All About Vision · Gafas según la forma del rostro','https://www.allaboutvision.com/es-es/gafas/como-elegir-mejores-gafas'],
 gafasMedida:['All About Vision · Las medidas de una montura','https://www.allaboutvision.com/eyeglasses/faq/eyeglass-frame-size.htm'],
 gafasEs:['Gafas.es · Qué gafas van con cada cara','https://www.gafas.es/blog/moda/que-gafas-te-quedan-mejor-segun-la-forma-de-tu-cara'],
 gafasEsLargo:['Gafas.es · Gafas para caras alargadas','https://gafas.es/blog/moda/gafas-para-caras-alargadas'],
 gafasWP:['Warby Parker · Ajuste en caras estrechas','https://www.warbyparker.com/learn/7glasses-for-narrow-faces-sleek-balanced-fit'],
 solConsumer:['Consumer · Las categorías de las gafas de sol','https://www.consumer.es/salud/gafas-sol-categoria-lentes.html'],
 solRace:['RACE · Gafas de sol y conducción','https://www.race.es/multas-por-conducir-con-gafas-sol'],
 funeral:['Áltima · Cómo vestir en un funeral','https://altima-sfi.com/en/blog/how-should-you-dress-funeral'],
 tanatorio:['El Debate · Protocolo en el tanatorio','https://www.eldebate.com/familia/20260508/debes-hacer-no-debes-decir-tanatorio_415372.html'],
 maletaGG:['Gentleman’s Gazette · Viajar con una sola bolsa','https://www.gentlemansgazette.com/travel-with-one-bag/'],
 maletaMW:['Men’s Wearhouse · Doblar un traje','https://www.menswearhouse.com/blog/guidelines/how-to-pack-a-suit/'],
 etiquetas:['OCU · Los símbolos de las etiquetas','https://www.ocu.org/electrodomesticos/lavadora/consejos/simbolos-etiquetas-ropa'],
 manchas:['OCU · Cómo quitar manchas','https://www.ocu.org/electrodomesticos/detergentes-lavadora/consejos/como-quitar-manchas'],
 lana:['Woolmark · Cuidar la lana','https://www.woolmark.com/care/care-for-wool'],
 bolitas:['Woolmark · Las bolitas','https://www.woolmark.com/care/pilling/'],
 trajePS:['Permanent Style · Cuidar los trajes','https://www.permanentstyle.com/2008/08/how-to-look-after-your-suits.html'],
 perchas:['Real Men Real Style · Elegir la percha','https://www.realmenrealstyle.com/choosing-clothes-hanger/'],
 plancha:['The Art of Manliness · Planchar una camisa','https://www.artofmanliness.com/style/clothing/how-to-iron-shirt-a-dress-shirt/'],
 zapatosDr:['Drake’s · Cuidar el calzado','https://www.drakes.com/blogs/news/footwear-care-guide'],
 zapatosAom:['The Art of Manliness · Cuidar los zapatos','https://www.artofmanliness.com/skills/how-to/shoe-care-101-an-illustrated-guide/'],
 ante:['NBC Select · Cuidar el ante, según expertos','https://www.nbcnews.com/select/shopping/how-to-take-care-of-suede-rcna229301'],
 vaquero:['Levi’s · Guía del vaquero','https://www.levi.com/US/en_US/blog/article/the-definitive-guide-to-denim'],
 perfumeRM:['Real Men Real Style · Ponerse colonia','https://www.realmenrealstyle.com/how-apply-cologne-right-way/'],
 perfumeGP:['Gear Patrol · Aplicar la fragancia','https://www.gearpatrol.com/style/how-to-apply-fragrance/'],
 bolsoPT:['Put This On · Mochila con traje, según un sastre','https://putthison.com/a-bespoke-tailor-on-why-you-shouldnt-wear/'],
 bolsoMR:['MR PORTER · Reglas para elegir bolso','https://www.mrporter.com/en-es/journal/fashion/the-new-rules-of-bags-789114'],
 guantesPS:['Permanent Style · Guía de guantes','https://www.permanentstyle.com/2026/01/a-guide-to-gloves-materials-colours-linings.html'],
 guantesGG:['Gentleman’s Gazette · Guía de guantes','https://www.gentlemansgazette.com/the-glove-guide/'],
 joyasAom:['The Art of Manliness · Llevar joyas','https://www.artofmanliness.com/style/accessories/mans-guide-wearing-jewelry/'],
 joyasRM:['Real Men Real Style · Mezclar oro y plata','https://www.realmenrealstyle.com/mix-gold-silver-jewelry/']
}
const enlaces35=ids=>'<details class="origen35"><summary>De dónde sale</summary><div class="fuentes30">'+ids.map(k=>fuentes35[k]||fuentes30[k]).map(([n,u])=>'<a target="_blank" rel="noopener noreferrer" href="'+u+'">'+n+' ↗</a>').join('')+'</div></details>'
const mio35=k=>{const t=textoPerfil('manual.'+k,'');return t?'<p class="mia33"><b>Para ti.</b> '+t+'</p>':''}
const lista35=a=>'<ul>'+a.map(t=>'<li>'+t+'</li>').join('')+'</ul>'
// Bloque localizable. El título y las palabras clave alimentan el buscador.
const bloque35=(id,titulo,claves,cuerpo)=>'<div class="bloque35" id="m35-'+id+'" data-t35="'+titulo+'" data-k35="'+claves+'"><h3>'+titulo+'</h3>'+cuerpo+'</div>'
const chips35=(filas,activo,fn)=>'<div class="chips35">'+filas.map(([k,n])=>'<button aria-pressed="'+(k===activo)+'" onclick="'+fn+'(\''+k+'\')">'+n+'</button>').join('')+'</div>'
function repintar35(id,html){const c=$(id);c.innerHTML=html;enlazar31(c)}
// Icono, pregunta, nombre corto y función que pinta cada tema.
const temas35={
 fondo:['<path d="M4 9h24v18H4zM4 18h24M16 9v18M13 14h-2M21 14h-2M13 23h-2M21 23h-2M9 9V5h14v4"/>','¿Qué me compro primero?','Fondo de armario',()=>fondo35()],
 tallas:['<path d="M3 11h26v10H3zM8 11v5M13 11v3M18 11v5M23 11v3"/>','¿Me queda bien?','Tallas y arreglos',()=>tallas35()],
 gafas:['<path d="M3 13h10v4a5 5 0 0 1-10 0zM19 13h10v4a5 5 0 0 1-10 0zM13 15q3-3 6 0"/>','¿Qué gafas me van?','Gafas',()=>gafas35()],
 ocasiones:['<path d="M4 7h24v21H4zM4 13h24M10 4v6M22 4v6M11 21l3 3 7-7"/>','¿Qué me pongo hoy?','Ocasiones',()=>ocasiones35()],
 cuidado:['<path d="M4 9q3-3 6 0t6 0 6 0 6 0l-3 17H7zM11 16v5M16 16v5M21 16v5"/>','¿Cómo lo cuido?','Cuidado de la ropa',()=>cuidado35()],
 detalles:['<path d="M11 12h10v16H11zM13 12V8h6v4M16 8V5h5M25 4v.1M27 7v.1M25 10v.1M14 19h4v4h-4z"/>','¿Y los detalles?','Perfume, bolsos, guantes y joyas',()=>detalles35()]
}
// Consejo del día: texto y bloque al que lleva.
const diarios35=[
 ['Si dudas entre dos tallas de chaqueta, mira el hombro. La cintura se arregla y el hombro casi nunca.','semaforo'],
 ['Deja descansar 24 horas el jersey de lana antes de repetirlo. Recupera la forma y se lava menos.','prendas'],
 ['La camisa azul claro es la más fácil de combinar. Si solo te compras una, que sea esa.','basicos'],
 ['Rociar la colonia y frotar las muñecas estropea las primeras notas. Deja que se seque sola.','perfume'],
 ['Prueba los zapatos por la tarde. A esa hora el pie está más ancho.','espejo'],
 ['Una prenda de 180 € que usas cada semana sale más barata que una de 40 € que no te pones.','coste'],
 ['Cuelga la americana en una percha ancha. La de alambre le deforma los hombros.','perchas'],
 ['Con mochila, mejor cazadora. Las correas rozan y aplastan el hombro de una americana.','bolsos'],
 ['Los tres números de la patilla de tus gafas son su talla. Apúntalos antes de comprar otras.','medidas'],
 ['Antes de lavar una camisa blanca con el cuello marcado, trata la mancha. El calor puede fijarla.','manchas'],
 ['Lleva dos pares de zapatos y altérnalos. La piel necesita un día para secarse.','prendas'],
 ['En un funeral, marino, gris o negro, sin brillos ni dibujos. La discreción es el gesto.','looks'],
 ['El vaquero aguanta unas diez puestas. Lávalo del revés y con agua fría.','prendas'],
 ['Si la chaqueta forma una X al abrocharla, falta talla. Un sastre no siempre puede sacar tela.','espejo'],
 ['Las gafas de sol más oscuras no protegen más. Lo que protege es el filtro UV.','sol'],
 ['Con tres partes de arriba, dos pantalones y dos pares de zapatos ya tienes maleta para un fin de semana.','maleta'],
 ['Un punto en el dibujo de la plancha es poco calor. Tres, mucho.','etiquetas'],
 ['La hebilla del cinturón y la caja del reloj, del mismo tono. Es el truco más barato que hay.','joyas']
]
let tema35='fondo'
function tarjetaTema35(k){
 const [icono,pregunta,nombre]=temas35[k]
 return '<button role="tab" id="tab35-'+k+'" aria-controls="panel35-'+k+'" aria-selected="'+(k===tema35)+'" onclick="abrir35(\''+k+'\')"><svg viewBox="0 0 32 32" aria-hidden="true">'+icono+'</svg><b>'+pregunta+'</b><small>'+nombre+'</small></button>'
}
function abrir35(k){
 tema35=k
 for(const t of Object.keys(temas35)){
  $('panel35-'+t).hidden=t!==k
  $('tab35-'+t).setAttribute('aria-selected',String(t===k))
 }
}
// Abre el tema y baja hasta un bloque concreto.
function ir35(id){
 const b=$('m35-'+id)
 if(modal.open)modal.close()
 abrir35(b.closest('.panel35').id.slice(8))
 b.scrollIntoView({block:'start'})
 b.classList.remove('aviso35');void b.offsetWidth;b.classList.add('aviso35')
}
const otras35=[['Colorimetría','colores31','color paleta tono favorece'],['Reglas para combinar','reglas31','combinar regla formalidad dibujo cinturon'],['Cuellos de camisa','cuellos19','cuello camisa jersey'],['Calcetines y ropa interior','interior32','calcetin calzoncillo boxer camiseta interior termica'],['Pelo y barba','pelo33','pelo barba corte canas bigote']]
function buscar35(){
 const q=norm($('buscar35').value).trim(),caja=$('halla35')
 if(q.length<2){caja.innerHTML='';return}
 const palabras=q.split(/\s+/),casa=t=>palabras.every(w=>norm(t).includes(w))
 const puntos=[...document.querySelectorAll('#manual35 .bloque35')].map(b=>{
  const t=b.dataset.t35,n=casa(t)?3:casa(t+' '+b.dataset.k35)?2:casa(t+' '+b.dataset.k35+' '+b.textContent)?1:0
  return {n,html:'<button onclick="ir35(\''+b.id.slice(4)+'\')"><b>'+t+'</b><small>'+temas35[b.closest('.panel35').id.slice(8)][2]+'</small></button>'}
 }).filter(x=>x.n).sort((a,b)=>b.n-a.n)
 const resto=otras35.filter(([t,,k])=>casa(t+' '+k)).map(([t,id])=>'<button onclick="goGuide(\''+id+'\')"><b>'+t+'</b><small>Otra parte de la guía</small></button>')
 const terminos=[...terminos31].filter(([,t])=>casa(t.nombre)).slice(0,3).map(([id,t])=>'<button onclick="glosa31(\''+id+'\')"><b>'+t.nombre+'</b><small>Glosario</small></button>')
 caja.innerHTML=[...puntos.slice(0,6).map(x=>x.html),...resto,...terminos].join('')||'<p>No encuentro nada con esas palabras. Prueba con una prenda, un tejido o una ocasión.</p>'
}
let salto35=0
function diario35(){
 const n=(Math.floor(Date.now()/864e5)+salto35)%diarios35.length,[t,id]=diarios35[n]
 $('diario35').innerHTML='<div><div class="eyebrow">'+(salto35?'Otro consejo':'El consejo de hoy')+'</div><p>'+t+'</p></div><div><button class="second" onclick="ir35(\''+id+'\')">Saber más</button><button class="link" onclick="salto35++;diario35()">Dame otro</button></div>'
}
function initManual35(){
 $('manual35').innerHTML='<h2>Manual práctico</h2><p>Seis preguntas que surgen delante del armario, con respuestas cortas. Elige una o busca lo que necesitas.</p>'+
 '<div class="search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" id="buscar35" placeholder="Boda, lana, mochila, mancha…" aria-label="Buscar en el manual" oninput="buscar35()"></div><div id="halla35" aria-live="polite"></div>'+
 '<div id="diario35"></div><div class="temas35" role="tablist" aria-label="Temas del manual">'+Object.keys(temas35).map(tarjetaTema35).join('')+'</div>'+
 Object.entries(temas35).map(([k,v])=>'<div class="panel35" role="tabpanel" id="panel35-'+k+'" aria-labelledby="tab35-'+k+'" hidden>'+v[3]()+'</div>').join('')
 diario35();pintarFondo35();pintarEspejo35();pintarTalla35();pintarGafas35();pintarOcasion35();pintarCuidado35();preguntaEtiqueta35();coste35();pruebaCompra35();guante35()
 for(const p of document.querySelectorAll('#manual35 .panel35'))enlazar31(p)
 abrir35('fondo')
}
