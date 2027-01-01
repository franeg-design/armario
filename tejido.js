// Display-only mapping. Anchor the middle of the fabric to the palette and
// compress shadows and highlights independently to preserve the weave.
const paleTops=new Set([0,21,23,27,85,122])
const fabricCache=new Map()
// The ivory trousers have very little contrast against the studio wall.
// Interpolate the left and right leg boundaries across the source rows.
const linenEdges=[[0,97,145,145,183],[13,94,145,145,187],[29,84,143,143,196],[48,85,141,141,193],[70,81,138,138,190],[90,79,132,135,187],[111,78,125,136,185],[139,80,119,138,180],[158,77,117,138,177],[179,74,113,134,173],[205,74,110,130,168],[231,72,108,127,164],[252,73,106,127,157],[262,75,105,127,154],[267,76,105,127,154]]
function linenRow(y){
 const j=linenEdges.findIndex(p=>p[0]>y)
 if(j<1)return linenEdges.at(-1)
 const a=linenEdges[j-1],b=linenEdges[j]
 return a.map((n,k)=>n+(b[k]-n)*(y-a[0])/(b[0]-a[0]))
}
function renderFabric(p,w,h,m,original,colour,hd=false){
 const rgb=colour.slice(1).match(/../g).map(v=>parseInt(v,16))
 const light=[0,7].includes(original)&&m<100
 const pants=m>=30&&m<=47,shoe=m>=60&&m<=69||[116,117,118,119,124,125].includes(m)
 const plain=m>=72&&m<=75
 if(hd&&([72,73,74,75].includes(m)||([70,71,79].includes(m)&&colour===hex[original])))return
 const weights=new Uint8Array(w*h),hist=new Uint32Array(256)
 let count=0,edge
 for(let k=0,j=0;k<weights.length;k++,j+=4){
  const r=p[j],g=p[j+1],b=p[j+2],y=(k/w|0)/h,x=(k%w)/w,L=(r+2*g+b+2)>>2
  if(hd){
   if(L>=250)continue
   const chroma=Math.max(r,g,b)-Math.min(r,g,b)
   if([70,71,126].includes(m)&&chroma<14&&L>86)continue
   if(shoe&&m!==60&&chroma<25&&L>163&&[63,66,67,116,118,119].includes(m))continue
   if(m===60&&y>(x<.49?.556+.22*x:.673-.38*(x-.65)**2))continue
   const pale=[0,21,23,27,46,60,85,122].includes(m)
   weights[k]=Math.min(255,(250-L)*(pale?52:14))
   if(weights[k]>195){hist[L]++;count++}
   continue
  }
  // Off-white studio backgrounds in the original photos are warmer than white cotton.
  if(m===46){
   const u=k%w,v=k/w|0
   if(!u)edge=linenRow(v)
   if(u<edge[1]||u>edge[4]||(u>edge[2]&&u<edge[3])||(v>=263&&u>120)){
    if(v>35&&v<263||L>202&&r-b<32)p[j]=p[j+1]=p[j+2]=255
    continue
   }
   weights[k]=255;hist[L]++;count++;continue
  }
  if((m===85||m===86)&&x>.96){p[j]=p[j+1]=p[j+2]=255;continue}
  const whiteTop=light&&!pants&&!shoe
  const ceiling=m>=100?248:pants?(r-b>=21?226:211):whiteTop&&r-b<4?258:242
  if(L>=ceiling||p[j+3]===0){p[j]=p[j+1]=p[j+2]=255;continue}
  if(plain)continue
  if(m===34||m===41){
   const u=k%w,v=k/w|0
   const left=m===34?Math.max(83,95-v*.52):Math.max(73,87-v*.49)
   const right=m===34?Math.min(180,169+v*.5):Math.min(185,173+v*.47)
   if(v<40&&(u<left||u>right))continue
  }else if(pants&&y<.19&&(x<.39||x>.73)&&((r-b>36&&r>g+18)||(y<.035&&L>170)))continue
  if(shoe&&m!==60&&((L>177&&y>.52)||(L>175&&[63,66,67,116,118,119].includes(m))))continue
  if(m===60&&((r-b>23&&y<.52)||y>.53+.18*x))continue
  if([70,71,126].includes(m)&&Math.max(r,g,b)-Math.min(r,g,b)<16&&L>86)continue
  if([51,80,81,54,57].includes(m)&&r-b>36&&r>g+15)continue
  if(whiteTop&&r-b>=5&&L>235){p[j]=p[j+1]=p[j+2]=255;continue}
  let alpha=Math.min(1,(ceiling-L)/(light?6:14))
  if(!light&&m<100&&L>186&&!shoe&&r-b<10&&original!==10)alpha*=Math.max(0,(225-L)/39)
  weights[k]=Math.round(255*alpha)
  if(alpha>.85&&x>.06&&x<.94&&y>.035&&y<.96){hist[L]++;count++}
 }
 if(!count)return
 if(hd&&paleTops.has(m)){
  // Only highlights connected to the studio background can be transparent.
  const outside=new Uint8Array(weights.length),queue=new Uint32Array(weights.length)
  let end=0
  function visit(k){
   if(!outside[k]&&weights[k]<175){outside[k]=1;queue[end++]=k}
  }
  for(let x=0;x<w;x++){visit(x);visit(weights.length-w+x)}
  for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
  for(let i=0;i<end;i++){
   const k=queue[i],x=k%w
   if(x)visit(k-1)
   if(x<w-1)visit(k+1)
   if(k>=w)visit(k-w)
   if(k<weights.length-w)visit(k+w)
  }
  for(let k=0;k<weights.length;k++)if(!outside[k])weights[k]=255
 }else if(!hd&&light&&!pants&&!shoe&&m!==85&&m!==86){
  // Recover enclosed highlights inside very light cotton without tinting the studio backdrop.
  for(let y=0;y<h;y++){
   let start=-1
   for(let x=0;x<w;x++){
    let k=y*w+x
    if(weights[k]<175)continue
    if(start>=0&&x-start<.16*w)for(let a=start+1;a<x;a++)weights[y*w+a]=255
    start=x
   }
  }
 }
 function quantile(q){let total=0;for(let i=0;i<256;i++){total+=hist[i];if(total>=q*count)return i}return 255}
 const med=quantile(.5),lo=quantile(.09),hi=quantile(.91)
 const lum=(rgb[0]+2*rgb[1]+rgb[2])/4
 const shadow=Math.max(9,med-lo),shine=Math.max(8,hi-med)
 const deep=Math.min(shadow*1.52,56,Math.max(11,lum*.26)),bright=Math.min(shine*1.48,37,Math.max(8,(255-lum)*.115))
 const lut=new Float32Array(768)
 for(let l=0;l<256;l++){
  const t=(l-med)/(l<med?shadow:shine)
  const d=hd ? (t<0?Math.max(-lum,Math.max(-4,t)*Math.min(deep,shadow*(lum>222?1.55:1.12))):Math.min(255-lum,Math.min(3.5,t)*Math.min(bright,shine*1.12))) : t<0?deep*Math.max(-2.8,t):bright*(t<1?t:Math.min(3.2,1+(t-1)*.52))
  for(let a=0;a<3;a++){
   const v=rgb[a],base=hd&&v>235?239+(v-250)*.5:v>235?235+(v-235)*.55:v
   const scale=d<0?(base+14)/(lum+14):(270-base)/(270-lum)
   lut[3*l+a]=base+d*(.28+.72*scale)
  }
 }
 // Separate slow changes in lighting from small variations in the material.
 // Neighbours across a seam, a high-contrast fold or a mask edge have little weight.
 const cloth=new Float32Array(w*h)
 for(let k=0,j=0;k<cloth.length;k++,j+=4)cloth[k]=(p[j]+2*p[j+1]+p[j+2])*.25
 const textured=[15,18,29,42,43,44,50,54,61,62,64,66,76,83,102,107,115,121,124,125,126].includes(m)
 const smooth=[0,1,2,4,8,11,13,16,19,21,23,26,28,84,86,129].includes(m)
 const detail=hd ? .9 : textured ? .69 : smooth ? .36 : .49
 const range=Math.min(38,Math.max(14,(hi-lo)*.62))
 const falloff=new Float32Array(256)
 for(let d=0;d<256;d++)falloff[d]=Math.exp(-2*d*d/(range*range))
 const offsets=[],kernel=[]
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){
  if(x*x+y*y>5)continue
  offsets.push(y*w+x);kernel.push(Math.exp(-.4*(x*x+y*y)))
 }
 for(let k=0,j=0;k<weights.length;k++,j+=4){
  if(!weights[k])continue
  const centre=cloth[k],a=weights[k]/255
  let sum=0,mass=0
  if(!hd&&k>=2*w&&k<cloth.length-2*w&&k%w>=2&&k%w<w-2){
   for(let q=0;q<offsets.length;q++){
    const u=k+offsets[q]
    if(weights[u]<170)continue
    const diff=cloth[u]-centre
    const weight=kernel[q]*falloff[Math.abs(diff)|0]
    mass+=weight;sum+=weight*diff
   }
  }
  const base=mass>0?centre+sum/mass:centre
  const l=Math.min(254.999,Math.max(0,base)),i=l|0,f=l-i
  const residual=(centre-base)*detail*Math.min(1,(centre<med?deep/shadow:bright/shine))
  for(let c=0;c<3;c++){
   const ix=3*i+c
   const value=lut[ix]+(lut[ix+3]-lut[ix])*f+residual
   p[j+c]+=a*(value-p[j+c])
  }
 }

}
const fullPhotos=new Map()
// Las prendas muy claras se pierden sobre el fondo blanco de la foto. Al mostrarlas,
// ese fondo se vuelve transparente y deja ver el gris suave que pone diseno.css.
function claro34(i){
 const [r,g,b]=hex[db[i].c].slice(1).match(/../g).map(v=>parseInt(v,16))
 return r+2*g+b>=4*224
}
function fondo34(p,w,h){
 const visto=new Uint8Array(w*h),cola=new Uint32Array(w*h)
 let fin=0
 // Solo cuenta como fondo lo casi blanco que llega hasta el borde de la foto.
 function mirar(k){
  const j=4*k
  if(!visto[k]&&p[j]+2*p[j+1]+p[j+2]>=4*247){visto[k]=1;cola[fin++]=k}
 }
 for(let x=0;x<w;x++){mirar(x);mirar(w*h-w+x)}
 for(let y=0;y<h;y++){mirar(y*w);mirar(y*w+w-1)}
 for(let n=0;n<fin;n++){
  const k=cola[n],x=k%w
  if(x)mirar(k-1)
  if(x<w-1)mirar(k+1)
  if(k>=w)mirar(k-w)
  if(k<w*h-w)mirar(k+w)
 }
 return cola.subarray(0,fin)
}
// La foto grande tarda en bajar y en teñirse. Mientras, se ve la del catálogo, que ya está cargada, o un aviso.
function previa56(i,hd){
 const hecha=hd&&fabricCache.get(i+':true')
 const src=hecha||(hd&&ready17.has(i)?'mini/'+i+'.webp':'')
 return src?'style="background:url('+src+') center/contain no-repeat" ':''
}
function lista56(el){
 el.onload=null;el.classList.remove('espera56');el.style.background=''
}
function recolor(el,i,large,hd){
 const item=db[i];if(!item||el.dataset.ready)return
 el.dataset.ready='1';el.onload=()=>lista56(el)
 const cache=large?fullPhotos:fabricCache,key=i+':'+hd
 if(cache.has(key)){el.src=cache.get(key);return}
 const scale=large||!hd?1:Math.min(1,310/Math.max(el.naturalWidth,el.naturalHeight))
 const w=Math.round(el.naturalWidth*scale),h=Math.round(el.naturalHeight*scale),cv=document.createElement('canvas')
 cv.width=w;cv.height=h
 const ctx=cv.getContext('2d');if(!ctx)return lista56(el);ctx.imageSmoothingQuality='high';ctx.drawImage(el,0,0,w,h)
 const img=ctx.getImageData(0,0,w,h)
 // El contorno se busca en la foto de origen, antes de aclararla.
 const fondo=hd&&claro34(i)?fondo34(img.data,w,h):[]
 if(!original20(i))renderFabric(img.data,w,h,item.m,db[item.m].c,hex[item.c],hd)
 for(const k of fondo)img.data[4*k+3]=0
 ctx.putImageData(img,0,0)
 const src=cv.toDataURL('image/png')
 cv.width=cv.height=1
 if(!src.startsWith('data:image/png')||src.length<200)return lista56(el)
 if(cache.size>=(large?8:135))cache.delete(cache.keys().next().value)
 cache.set(key,src);el.src=src
}
function photo(i,large=false,hd=true){
 if(dibujada48(model(i)))return imagen48(i,large)
 const m=model(i),file=file20(i)
 const claro=hd&&claro34(i)
 const mini=!claro&&!paleTops.has(m)&&!large&&hd&&typeof ready17!=='undefined'&&ready17.has(i)
 const cached=(large?fullPhotos:fabricCache).get(i+':'+hd)
 const src=mini?'mini/'+i+'.webp':cached||((hd?'hd/':'')+file)
 const previa=large&&!cached?previa56(i,hd):'',espera=large&&!cached&&!previa
 const attrs=(large||claro?'class="'+[large&&'enlarge',claro&&'claro34',espera&&'espera56'].filter(Boolean).join(' ')+'" ':'')+previa+(large?'':'loading="lazy" decoding="async" ')
 const load=mini||cached||!claro&&original20(i)?(large&&!cached?'onload="lista56(this)" ':''):'onload="recolor(this,'+i+','+large+','+hd+')" '
 return '<img '+attrs+'alt="'+info(i)+'" '+load+'onerror="recover17(this,'+i+','+large+','+hd+')" src="'+src+'">'
}
function recover17(el,i,large,hd){
 const file=file20(i)
 el.onload=null
 if(hd&&!el.dataset.retry){
  el.dataset.retry='1'
  if(!el.dataset.ready)el.onload=()=>recolor(el,i,large,true)
  el.src='hd/'+file
 }else if(hd){
  el.onerror=()=>recover17(el,i,large,false)
  if(!el.dataset.ready)el.onload=()=>recolor(el,i,large,false)
  el.src=file
 }else{
  el.onerror=null;el.classList.remove('espera56')
  el.alt='Imagen no disponible · '+info(i)
 }
}
function productView(i,hd=true){
 if(dibujada48(model(i)))return '<div class="product14">'+photo(i,true)+'<small>Dibujo orientativo</small></div>'
 if(print20[model(i)])return '<div class="product14">'+photo(i,true)+'<small>'+(original20(i)?'Color de origen':'Tono simulado')+' · El color indicado es el fondo.</small></div>'
 return '<div class="product14">'+photo(i,true,hd)+'<small>'+(hd?'':'Versión anterior · ')+'Tono orientativo</small><button class="second" onclick="this.parentElement.outerHTML=productView('+i+','+!hd+')">'+(hd?'Comparar con la anterior':'Volver a la nueva')+'</button></div>'
}
function chip12(i,code=false){
 const c=db[i].c
 return '<small class="fabric12"><i style="background:'+hex[c]+'"></i>'+colors[c]+(code?' · '+hex[c].toUpperCase():'')+'</small>'
}
