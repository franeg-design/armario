const commerce={
 s:['Suitsupply','suitsupply.com/es-es/men'],d:['Massimo Dutti','massimodutti.com/es/hombre'],p:['Pedro del Hierro','pedrodelhierro.com/es/es/hombre'],u:['Uniqlo','uniqlo.com/es/es/men'],m:['Mirto','mirto.com'],z:['Meermin','eu.meermin.com/es'],v:['Vans','vans.com/es-es'],c:['El Corte Inglés','elcorteingles.es'],l:['Scalpers','scalperscompany.com'],g:['Multiópticas','multiopticas.com/es'],r:['Joyería Suárez','joyeriasuarez.com'],o:['Óptica Universitaria','opticauniversitaria.es'],k:['Loreak Mendian','loreakmendian.com/es'],e:['Dela Store','delastore.com/es'],b:['BLAW','blawstore.com/es'],a:['Atlas Stoked','atlasstoked.com']
}
// Las prendas del estilo cantábrico empiezan por las tiendas de Donostia.
function stores9(i){return [...new Set((prendas48.get(model(i))?.[0]||'')+tiendasDe9(i))].join('')}
function tiendasDe9(i){
 const m=model(i)
 if([72,73].includes(m))return 'cr'
 if([74,75].includes(m))return 'goc'
 if([60,63,66,67,116].includes(m))return 'vlc'
 if([118,119].includes(m))return 'dpc'
 if(group(i)===6)return 'zdsc'
 if(group(i)===3)return 'msdpc'
 if([56,58,100,101,102,103,110,111,115,120,122,127,130,42,43,45].includes(m))return 'spdc'
 if([57,81,82,142,143,144].includes(m))return 'kdusc'
 if([19,105].includes(m)||group(i)===1)return 'udlkc'
 if([30,40].includes(m))return 'udlc'
 if([10,14,17,18,34,59,87,147,148,149].includes(m))return 'dpusck'
 return 'dpusc'
}
function searchTerm(i){
 const m=model(i)
 const names={0:'camiseta cuello redondo',1:'camiseta cuello cerrado',20:'camisa cuello italiano',21:'camisa cuello francés',23:'camisa cuello italiano',41:'pantalón chino',50:'cazadora ante',53:'cazadora de cuero',60:'zapatillas piel',63:'zapatillas retro',65:'zapato Derby piel',67:'zapatillas deportivas',70:'cinturón piel',71:'cinturón piel',72:'reloj esfera',73:'reloj esfera',116:'zapatillas lona',117:'zapatos Oxford piel'}
 return (names[m]||label(i).replace(' · ',' '))+' hombre '+colors[db[i].c].toLowerCase()
}
function shop9(i=ids()[0]){
 if(!db[i])return
 show('Buscar en tiendas','<label>Prenda del conjunto<select class="ctx" onchange="shop9(+this.value)">'+ids().map(j=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+label(j)+' · '+colors[db[j].c]+'</option>').join('')+'</select></label><div class="mini">'+pic(i)+'<div>'+named(i)+'</div></div><label>Ajusta la búsqueda<input type="search" id="term9" maxlength="160" oninput="refresh9('+i+')"></label><p>Busca modelos similares en Google dentro de cada tienda. Puedes quitar el color o añadir un tejido. Comprueba talla, precio y disponibilidad en la ficha del producto.</p><div id="shops9"></div>')
 $('term9').value=searchTerm(i)
 refresh9(i)
}
function refresh9(i){
 const q=$('term9').value.trim()||searchTerm(i)
 $('shops9').innerHTML=Array.from(stores9(i),k=>{
 const [name,site]=commerce[k],url='https://www.google.es/search?hl=es&gl=es&q='+encodeURIComponent('site:'+site+' '+q)
 return '<div class="sourceCard"><div class="refActions"><a target="_blank" rel="noopener noreferrer" title="Abrir en otra pestaña" href="'+url+'">Buscar en '+name+' ↗</a><button type="button" onclick="copySource(this)">Copiar enlace</button></div><details><summary>Dirección para Safari</summary><input aria-label="Enlace a la búsqueda" readonly onclick="this.select()" value="'+url+'"><small aria-live="polite">Copia la dirección y pégala en Safari.</small></details></div>'
 }).join('')
}
