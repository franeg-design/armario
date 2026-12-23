// Consejos de estilo independientes de la puntuación y de los colores.
const guias24=[
[[0,1,2,4,129],'Con traje de ceremonia resulta demasiado informal. Con americana blanda y chinos sí funciona si es lisa y el cuello queda plano.'],
[[3,7],'Bajo un jersey de pico se ven dos aberturas superpuestas. Mejor una camiseta redonda o lleva esta sola.'],
[[5,6,8,9],'Bajo una americana entallada puede sobrar tela o quedar la sisa a la vista. Mejor una cazadora informal.'],
[[10,17,87,104],'Evitaría un polo grueso debajo. Un polo fino sí cabe si el cuello se asienta plano. Recoge las puntas bajo el punto.'],
[[18],'Bajo una americana ajustada puede hacer bolsas en hombros y brazos. Prueba merino fino o un abrigo con holgura.'],
[[11,16,84],'Evitaría otro polo, cuello alto o camisa debajo. Si lo llevas bajo un jersey, elige un polo fino y un jersey redondo o de pico poco profundo.'],
[[12,13],'El cuello de una camisa o un polo queda atrapado debajo. Usa una camiseta fina oculta si necesitas otra capa.'],
[[14],'Con un polo rígido, las puntas chocan con la cremallera. Mejor camiseta o camisa con las puntas recogidas.'],
[[15],'Sobre un jersey grueso se abulta el torso. Mejor camisa o camiseta. Bajo americana, solo si el cárdigan es fino.'],
[[19,105],'Con americana de vestir o zapatos Oxford cambia demasiado la formalidad. Prueba bomber y zapatillas.'],
[[24,25],'Prescinde de la corbata. Este cuello carece de una base adecuada para sujetar el nudo.'],
[[22,131],'Con traje de ceremonia preferiría un cuello italiano. Bajo un jersey abrocha las puntas para que no se levanten.'],
[[29,106,107,138],'Con traje formal se nota el contraste de tejidos. Mejor chinos y botines. Si la usas abierta, evita otra camisa debajo.'],
[[132,137],'Otro dibujo grande o una corbata vistosa compiten con la camisa. Prueba americana lisa y cuello abierto.'],
[[133,134,135,136],'Evita otra trama del mismo tamaño. Si mezclas dibujos, separa sus escalas o intercala un jersey liso.'],
[[20,21,23,26,27,28,85,86],'Evita las puntas por encima de un jersey redondo y la camisa por fuera bajo americana. Con cuello alto elegiría una camiseta oculta.'],
[[31,42,43,45],'Las deportivas de suela gruesa rompen la caída limpia del pantalón. Mejor mocasines, Derby o Chelsea.'],
[[112],'Evitaría botas altas y abrigos pesados. Para una línea ligera, prueba náuticos o zapatillas bajas.'],
[[30,40],'Con Oxford de ceremonia el salto de formalidad es grande. Un Derby o un botín de ante resulta más natural.'],
[[37,39,113],'Una parte superior larga y amplia oculta la cintura. Elige una cazadora corta para equilibrar el volumen.'],
[[36,38],'Las botas robustas y suelas gruesas destacan demasiado bajo una pernera ceñida. Prueba calzado de perfil bajo.'],
[[46,114,118,119],'Con prendas gruesas de invierno se mezclan pesos muy distintos. Mejor algodón ligero, lino o punto fino.'],
[[32,33,34,35,41,44,47],'Evitaría la chaqueta suelta de un traje muy formal. Una americana con textura se integra mejor con este pantalón.'],
[[56,102,103,115,139,140,141],'Evitaría sudaderas y punto grueso debajo. Si el hombro se levanta o tira de la manga, cambia a merino fino.'],
[[100,101],'Para un traje formal evitaría sudadera, Vans y botas de montaña. Mejor camisa y zapatos de piel.'],
[[130],'Con camiseta o sudadera pierde la línea de sastrería. Usa camisa metida y pantalón que alcance el chaleco.'],
[[57,82],'Dos cuellos de camisa rígidos compiten. Mejor camiseta o cuello alto fino. Si usas camisa, lleva la sobrecamisa abierta.'],
[[58,110,111],'Sobre americana, evita que asome el bajo de la chaqueta. Con bermudas el peso del abrigo queda descompensado.'],
[[59,80,108,109],'Sobre americana puede aplastar las solapas. Con sastrería prefiero abrigo o gabardina con espacio en hombros.'],
[[50,51,52,53,54,55,81,83,128],'Sobre americana suele quedar corta y tirante. Mejor sobre camiseta, camisa informal o punto fino.'],
[[60,63,66,67,116],'Con corbata o traje de ceremonia resultan demasiado informales. Mejor chinos o vaqueros.'],
[[61,64,68,69,125],'Evita bermudas y bajos tan estrechos que se enganchen en la caña. Prueba una pernera recta o ligeramente entallada.'],
[[62,124],'Con pantalón deportivo o cargo voluminoso se pierde la línea fina del mocasín. Mejor chinos de bajo limpio.'],
[[65,117],'Evitaría bermudas y sudadera. Con vaqueros oscuros es más fácil integrar un Derby sencillo que un Oxford formal.'],
[[70,71,126],'Con traje formal evita trenzados gruesos y hebillas grandes. Un cinturón liso y fino resulta más discreto.'],
[[72,73,74,75],'Evita que varios accesorios grandes se disputen la atención. Si uno destaca, elige formas discretas en los demás.'],
[[76,121,123],'Con una capucha o cuello muy voluminoso, evita acumular tejido junto a la cara. Elige punto fino.'],
[[77,78],'Con bermudas y náuticos, un calcetín largo corta la línea de la pierna. Para tu estilo elegiría invisibles.'],
[[79],'Con botines dejan la piel expuesta al roce. Con traje, mejor calcetines largos que cubran la pierna al sentarte.'],
[[120,127],'Evita polos, cuello mao o cubano y zapatillas de lona. Usa camisa con cuello que sujete el nudo.'],
[[122],'Sin bolsillo de pecho en una americana o traje, prescindiría de él. Evita repetir exactamente el dibujo de la corbata.']
]
function guia24(i){return guias24.find(([ms])=>ms.includes(model(i)))[1]}
function avisos24(x){
 const list=[],m=x.map(model),[t,p,s,j,,,,,,b,o,tie]=m
 const add=(a,k,msg,soft=false)=>{if(db[x[a]]&&db[x[k]])list.push({pair:[x[a],x[k]],msg,soft})}
 const formal=[56,100,101,102,103,115,139,140,141].includes(j)
 const polo=[11,16,84], collared=group(x[9])===3||polo.includes(b)
 if(collared&&[11,12,13,16,84,105].includes(t))add(9,0,'El cuello interior se amontona bajo la otra prenda. Sustitúyela por una camiseta fina oculta.')
 else if(collared&&group(x[0])===3)add(9,0,'Dos cuellos de camisa se pisan. Mantén la camisa exterior abierta sobre una camiseta.')
 else if(b!=null&&group(x[0])===1)add(9,0,'Las dos capas pueden marcarse en el cuello. Dejaría solo la camiseta superior.',true)
 else if(polo.includes(b)&&[14,19].includes(t))add(9,0,'Las puntas del polo pueden levantarse. Si el cuello no queda plano, cambia a camiseta.',true)
 if(formal&&[19,105,9].includes(t))add(0,3,'La parte superior es muy deportiva para esta chaqueta. Prueba una camisa Oxford o un jersey fino.')
 if(formal&&t===18)add(0,3,'Si el punto tensa las mangas de la chaqueta, cambia a merino fino.',true)
 if(formal&&o===59)add(3,10,'La parka puede comprimir las solapas. Elegiría un abrigo que cubra la chaqueta.')
 if([58,59,110,111].includes(j)&&o!=null)add(3,10,'Dos abrigos restan movilidad. Deja uno y sustituye el interior por punto fino.')
 if([57,82].includes(j)&&group(x[0])===3)add(0,3,'Los dos cuellos pueden competir. Abre la sobrecamisa o cambia la camisa por una camiseta.',true)
 if(p===112){
 if([61,64,65,68,69,117,125].includes(s))add(1,2,'El calzado pesa demasiado para la pierna descubierta. Prueba náuticos o zapatillas bajas.')
 if([52,58,59,108,109,111,100,101,102,115,56].includes(j))add(1,3,'La capa exterior resulta pesada con bermudas. Prueba una camisa de lino abierta.')
 if([12,13,18].includes(t))add(0,1,'El cuello o el tejido abrigan demasiado para unas bermudas. Prueba un polo ligero.')
 }
 if([31,42,43,45].includes(p)||suit(x[3])){
 const k=suit(x[3])?3:1
 if([60,63,66,67,116,118,119].includes(s))add(k,2,'Para un acabado de vestir elegiría mocasines o Derby. Reserva las zapatillas para chinos.',s===60&&!suit(x[3]))
 if([19,105,9].includes(t)&&!formal)add(0,k,'La parte deportiva desentona con el corte de vestir. Prueba un jersey fino o cambia a vaqueros.')
 }
 if([65,117].includes(s)&&[19,105,9,16,84].includes(t))add(0,2,'El zapato es demasiado formal para esta parte superior. Prueba mocasines con polo o zapatillas con sudadera.')
 if([30,40].includes(p)&&s===117)add(1,2,'El Oxford es muy formal para vaqueros. Prueba un botín de ante.',true)
 if(doble25(x)&&modo25(x)!=='Cerrada'){
 if(tie!=null)add(0,11,'Cierra la camisa hasta el cuello para sujetar el nudo o quita la corbata.')
 else {const par=pareja27(x);if(par?.max)add(0,9,par.msg,par.max>=8)}
 }
 if(tie!=null){
 const k=group(x[9])===3?9:0
 if(group(x[k])!==3||[24,25].includes(m[k]))add(k,11,'Para sujetar el nudo elige una camisa de cuello clásico o prescinde de la corbata.')
 if([60,63,66,67,116,118,119].includes(s))add(11,2,'La corbata y este calzado tienen distinta formalidad. Quita la corbata o elige zapatos de piel.')
 }
 if([132,137,138,107,135].includes(t)&&[139,141].includes(j))add(0,3,'Si ambos dibujos atraen la mirada, deja una de las prendas lisa.',true)
 if(m[8]===79&&[61,64,68,69,125].includes(s))add(8,2,'La caña puede rozar la piel. Usa calcetines largos.')
 return list.sort((a,b)=>a.soft-b.soft)
}
function bloque24(a){
 return a.map(({pair,msg,soft})=>'<section class="nota24"><b>'+(soft?'Con matices':'Mejor evitar')+'</b><strong>'+pair.map(label).join(' + ')+'</strong>'+msg+'</section>').join('')
}
function ficha24(i){
 const matches=avisos24(look).filter(a=>a.pair.includes(i))
 return bloque24(matches)+'<div class="explain"><b>Con qué combinar</b><p>'+pairing(i)+'</p><b>Qué evitar y por qué</b><p>'+guia24(i)+'</p></div>'
}
function estado24(){
 const a=avisos24(look),btn=$('wear19')
 btn.classList.toggle('alerta24',!!a.length)
 btn.textContent=a.length?(a[0].soft?'Con matices':'Revisar combinación')+' · '+a.length:'Cómo llevar este conjunto'
}
function consejo24(i){
 if(look.includes(i))return detail(i)
 show(label(i),ficha24(i)+link19(i)+'<button class="main full" onclick="modal.close();toggle('+i+')">Añadir al conjunto</button>')
}
