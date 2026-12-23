const modos25=['Abierta','Entreabierta','Cerrada']
function doble25(x){return group(x[0])===3&&group(x[9])===1}
function modo25(x){
 if(!doble25(x))return ''
 return modos25.includes(x[14])?x[14]:x[11]!=null||suit(x[3])?'Cerrada':'Abierta'
}
function resumen25(x){
 const modo=modo25(x)
 return modo?({Abierta:'Camiseta visible',Entreabierta:'Camiseta parcialmente visible',Cerrada:'Camiseta oculta'})[modo]:''
}
function control25(){
 const modo=modo25(look),el=$('camisa25')
 el.hidden=!modo
 el.innerHTML=modo?'<label>Camisa<select aria-label="Cómo llevar la camisa" onchange="cambio25(this.value)">'+modos25.map(v=>'<option '+(v===modo?'selected':'')+'>'+v+'</option>').join('')+'</select></label><small>'+resumen25(look)+'</small>':''
}
function cambio25(v){
 if(!doble25(look)||!modos25.includes(v))return
 stopRanking();look[14]=v;render()
}
function ajustar25(x){
 if(!db[x[0]]&&group(x[9])===1){x[0]=x[9];x[9]=null}
 if(!doble25(x)&&x.length>14)x.length=14
 return x
}
function elegir25(x,i){
 const g=group(i),t=group(x[0])
 if(g===1&&t===3)x[9]=i
 else if(g===3&&t===1){x[9]=x[0];x[0]=i}
 else x[0]=i
 return ajustar25(x)
}
function llevar25(i){
 const mode=modo25(look),tie=look[11]!=null
 if(i===look[9])return mode==='Cerrada'?'Elige una camiseta fina con escote que quede oculto. Métela por dentro y alisa las mangas.':'Elige un cuello redondo que quede plano. Mantén el bajo más corto que la camisa o mételo dentro del pantalón.'
 if(mode==='Abierta')return 'Déjala desabrochada y por fuera. Si tiene faldones largos, elige una camisa más corta. Coloca el cuello plano y deja visible la camiseta.'
 if(mode==='Entreabierta')return 'Abre dos botones desde arriba para que asome la camiseta. Deja las puntas planas y mete el bajo si es largo.'
 return 'Abrocha la camisa '+(tie?'hasta arriba y centra el nudo.':'dejando libre el botón del cuello. Oculta el escote de la camiseta.')+' Con pantalón de vestir, lleva el bajo por dentro.'
}
function sinChaqueta26(on){
 stopRanking()
 sin26=on
 if(on){
  const traje=suit(look[3])
  for(const k of [3,10,13])look[k]=null
  if(traje)msg('Has quitado el traje completo. Elige un pantalón o pulsa Completar.')
 }
 render()
}
function ajustar26(){
 if(db[look[3]]||db[look[10]]||db[look[13]])sin26=false
 $('sin26').checked=sin26
 put('sinChaqueta26',sin26)
}
function detalles26(){
 const zap=model(look[2]),p=model(look[1]),calc=model(look[8])
 const traje=suit(look[3]),botas=[61,64,68,69,125].includes(zap)
 const vestir=traje||[31,42,43,45].includes(p)||[65,117].includes(zap)
 const verano=p===112||[118,119].includes(zap)||([62,124].includes(zap)&&!vestir&&season===2)
 const pierna=look[traje?3:1],claro=db[pierna]&&lightness[db[pierna].c]>=70
 let pie=botas?'Usa calcetines de media caña o más altos que el botín para evitar el roce.':vestir?'Elige calcetines finos y largos, a tono con el pantalón. Al sentarte, procura que no se vea piel.':verano?'Para dejar limpio el tobillo, elige invisibles que queden por debajo del borde del zapato.':'Con zapatillas bajas puedes usar invisibles en verano. Con pantalón largo, me gusta el canalé fino de media caña en un tono próximo al pantalón.'
 if((vestir||botas)&&calc===79)pie='Cambiaría los invisibles. '+pie
 if(verano&&!vestir&&!botas&&[77,78].includes(calc))pie='Para un resultado discreto, cambiaría los largos. '+pie
 const ropa=(claro||[46,114].includes(p)?'Con tela clara o fina, elige un tono próximo al de tu piel y comprueba a contraluz que no se marque. ':'')+([30,36,38].includes(p)?'Con pernera estrecha, elige bóxer ajustado de costura plana o slip sin bordes gruesos. ':'Un bóxer ajustado sin apretar o un slip liso evitará pliegues. ')+(p===112?'Que la pernera quede oculta incluso al sentarte. ':'')+'Lleva la goma por debajo de la cinturilla, sin que asome al agacharte.'
 return '<div class="explain"><b>Calcetines</b><p>'+pie+'</p><b>Ropa interior</b><p>'+ropa+'</p></div>'
}
function quitar27(i){
 if(!look.includes(i))return
 const panel=$('pieces'),y=panel.scrollTop
 toggle(i)
 panel.scrollTop=y
}
function pareja27(x){
 const modo=modo25(x)
 if(!modo||modo==='Cerrada')return null
 const camisa=model(x[0]),tee=model(x[9]),abierta=modo==='Abierta'
 if(x[11]!=null)return null
 if(suit(x[3])||occasion===9)return {max:6.5,msg:'Con traje formal, cierra la camisa y oculta la camiseta para mantener limpia la línea del cuello.'}
 if([20,21,23,27,28,86].includes(camisa))return {max:abierta?7.5:8.2,msg:'Con este cuello de vestir prefiero la camiseta oculta. Para enseñarla, elige una Oxford informal, vaquera o de franela.'}
 if([3,6,7,8].includes(tee))return {max:8.2,msg:[6,8].includes(tee)?'Una camiseta larga o muy amplia puede sobresalir y abultar. Prueba una de largo contenido.':'Las dos aberturas compiten. Prueba una camiseta lisa de cuello redondo.'}
 if([56,102,103,115,139,140,141].includes(model(x[3]))&&abierta)return {max:8.2,msg:'Bajo una americana, abrocha la camisa o deja solo la camiseta para evitar solapas superpuestas.'}
 if([22,24,29,85,106,107,131,138].includes(camisa)&&[0,1,2,129].includes(tee))return {plus:true,msg:'La camiseta redonda visible encaja con el aire informal de la camisa. Evita que el bajo de la camiseta sobresalga.'}
 return null
}
