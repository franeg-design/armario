// Relojes: tamaño según la muñeca, tipos, correas y cuál comprar primero.
let muneca55=17,caja55=39
// Contorno de muñeca hasta el que vale cada tramo, y diámetro de la caja en milímetros.
const tramos55=[[16.5,34,38],[18,38,40],[19,40,42],[20.5,42,44],[99,44,46]]
const tramo55=()=>tramos55.find(t=>muneca55<=t[0])
// Dibujo a escala: un milímetro es una unidad. El ancho de la muñeca vista desde arriba es una estimación.
function muneca3d55(){
 const w=muneca55*3.55,y=(96-w)/2,r=caja55/2,c=48,largo=caja55*1.2/2
 return svg46('200 96','<path class="piel46" d="M0 '+(y-3)+'Q70 '+(y+2)+' 100 '+y+'T168 '+(y-5)+'Q188 '+(y-7)+' 200 '+(y-9)+'V'+(105-y)+'Q188 '+(103-y)+' 168 '+(101-y)+'T100 '+(96-y)+'Q70 '+(94-y)+' 0 '+(99-y)+'Z"/><path class="cuero46" d="M'+(100-r*.5)+' '+y+'H'+(100+r*.5)+'V'+(96-y)+'H'+(100-r*.5)+'Z"/><path class="metal46" d="M'+(100-r*.72)+' '+(c-largo)+'h'+r*.24+'v'+largo*2+'h-'+r*.24+'ZM'+(100+r*.48)+' '+(c-largo)+'h'+r*.24+'v'+largo*2+'h-'+r*.24+'Z"/><circle class="metal46" cx="100" cy="48" r="'+r+'"/><circle cx="100" cy="48" r="'+(r-2.5)+'" fill="#24364a" stroke="none"/><path d="M100 48V'+(48-r*.62)+'M100 48L'+(100+r*.4)+' '+(48-r*.2)+'" stroke="#fff" stroke-width="1.6"/><path d="M'+(100+r)+' 46h2.500v4h-2.500" class="metal46"/>','Reloj de '+caja55+' milímetros sobre una muñeca de '+muneca55+' centímetros')
}
function leerReloj55(){
 const [,a,b]=tramo55(),d=caja55<a?a-caja55:caja55>b?caja55-b:0
 $('verReloj55').innerHTML=muneca3d55()
 $('dicho55').innerHTML='<h4 class="e'+(d?d>2?0:1:2)+'">'+(!d?'Te queda proporcionado':caja55<a?d>2?'Se ve pequeño':'Algo pequeño, con aire clásico':d>2?'Te queda grande':'Algo grande, se nota')+'</h4><p>Para '+num46(muneca55)+' cm de muñeca buscaría una caja de <b>'+a+' a '+b+' mm</b>.</p><p><b>La prueba de verdad.</b> Las asas, que son las puntas donde se engancha la correa, no deben salirse de la muñeca.</p>'
 $('mm55').textContent=caja55+' mm';$('cm55').textContent=num46(muneca55)+' cm'
}
const caraReloj55=(esfera,dentro,correa='cuero46')=>svg46('100 100','<path class="'+correa+'" d="M36 0H64L67 24H33ZM33 76H67L64 100H36Z"/><circle class="metal46" cx="50" cy="50" r="33"/><circle cx="50" cy="50" r="28" fill="'+esfera+'"/>'+dentro,'')
const marcas55=(n,a,b,c)=>'<path d="'+Array.from({length:n},(_,k)=>{const t=k*2*Math.PI/n,s=Math.sin(t),q=-Math.cos(t);return 'M'+(50+s*a).toFixed(1)+' '+(50+q*a).toFixed(1)+'L'+(50+s*b).toFixed(1)+' '+(50+q*b).toFixed(1)}).join('')+'" stroke="'+c+'" stroke-width="1.6"/>'
const agujas55=c=>'<path d="M50 50 41 36M50 50 66 40" stroke="'+c+'" stroke-width="2.400"/>'
const relojes55=[
 [caraReloj55('#fbfaf5',marcas55(12,22,25,'#33413b')+agujas55('#33413b')),'De vestir','Fino, liso y con correa de piel. De 6 a 9 mm de grosor, para que quepa bajo el puño. Con traje y americana.'],
 [caraReloj55('#2b3a33',marcas55(60,25.5,26.5,'#efe9d2')+'<g fill="#efe9d2" stroke="none" font-size="9" text-anchor="middle"><text x="50" y="35">12</text><text x="68" y="53">3</text><text x="50" y="71">6</text><text x="32" y="53">9</text></g>'+agujas55('#efe9d2'),'verde46'),'De campo','Números grandes y correa de tela o piel gruesa. Con vaquero, sobrecamisa y jersey.'],
 [caraReloj55('#17212c','<circle cx="50" cy="50" r="28" fill="none" stroke="#2f4f74" stroke-width="7"/>'+marcas55(12,17,21,'#fff')+agujas55('#fff'),'metal46'),'De buceo','Aro giratorio y brazalete de acero. El más versátil para diario. Muy grueso no entra bien bajo un puño de camisa.'],
 [caraReloj55('#e9ecee',marcas55(12,23,26,'#24364a')+'<g fill="none" stroke="#24364a" stroke-width="1.200"><circle cx="39" cy="50" r="6"/><circle cx="61" cy="50" r="6"/><circle cx="50" cy="62" r="6"/></g>'+agujas55('#24364a')),'Cronógrafo','El de las esferas pequeñas, que mide tiempos. Deportivo. Con americana suelta sí, con esmoquin no.']
]
const correas55=[['Piel lisa negra','La que más viste. Con zapato negro.'],['Piel marrón','Para casi todo. Acércala al tono del zapato y del cinturón.'],['Acero','Va con cualquier zapato y aguanta el agua. Pide que te quiten eslabones hasta que pase un dedo.'],['Tela o nailon','Barata, ligera e informal. Cambiarla es como estrenar reloj.'],['Caucho','Deporte, piscina y verano. Con camisa de vestir, no.']]
function relojesHoja55(){
 return mio35('reloj')+
 bloque35('reloj55','¿Qué tamaño me va?','reloj relojes tamano muneca caja milimetros mm diametro grande pequeno medida elegir','<div class="reloj55"><div id="verReloj55"></div><div><label>Contorno de tu muñeca <output id="cm55"></output><input type="range" min="14" max="22" step="0.5" value="17" id="muneca55" oninput="muneca55=+this.value;leerReloj55()" onchange="put(\'muneca\',muneca55)"></label><label>Tamaño del reloj <output id="mm55"></output><input type="range" min="32" max="48" step="1" value="39" oninput="caja55=+this.value;leerReloj55()"></label><div id="dicho55" aria-live="polite"></div></div></div><p>Mide la muñeca con un metro justo detrás del hueso, sin apretar. Mueve los dos mandos y mira cómo cambia.</p><p><small>El dibujo es aproximado y los tramos orientan. Cada marca y cada gusto los mueve un par de milímetros. Las asas cuentan más que el diámetro.</small></p>'+enlaces35(['relojRM','relojMR']))+
 bloque35('relojtipos','Los tipos de reloj','reloj tipos clases vestir buceo cronografo campo deportivo diferencia','<div class="figuras46 cuatro46 relojes55">'+relojes55.map(r=>figura46(...r)).join('')+'</div>'+enlaces35(['relojAom']))+
 '<div class="dos35">'+bloque35('correas','La correa cambia el reloj','reloj correa piel acero nailon caucho brazalete cambiar color zapato','<div class="frases35 una35">'+correas55.map(([a,b])=>'<div><b>'+a+'</b><p>'+b+'</p></div>').join('')+'</div>'+enlaces35(['relojAom']))+
 bloque35('primerreloj','Si solo vas a tener uno','reloj comprar primero uno solo elegir automatico cuarzo regalo',lista35(['<b>Acero, entre 37 y 41 mm.</b> Es el tramo que sienta bien a más muñecas.','<b>Esfera lisa,</b> blanca, negra o azul marino. Se lee de un vistazo y no compite con la ropa.','<b>Que admita cambiar la correa.</b> Con una de piel y otra de acero tienes dos relojes.','<b>Cuarzo o automático.</b> El de cuarzo lleva pila, es más exacto y más barato. El automático se carga con el movimiento de la muñeca y pide revisión cada varios años.','<b>Que resista el agua.</b> Si pone 30 m, solo salpicaduras. Para nadar, 100 m.'])+'<p>Los metales, en <button class="link" onclick="ir35(\'joyas\')">Anillos, pulseras y metales</button></p><p><small>La elección es criterio de la aplicación, a partir de las guías citadas.</small></p>'+enlaces35(['relojMR']))+'</div>'
}
