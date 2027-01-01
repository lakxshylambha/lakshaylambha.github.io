// Per-control lens: sample further toward the centre just inside the rim.
const svgNS='http://www.w3.org/2000/svg',filters=new Map()
function lens(el){
 let w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight)
 if(w<8||h<8)return
 let id='refract-'+w+'-'+h
 if(!filters.has(id)){
  let c=document.createElement('canvas');c.width=w;c.height=h
  let ctx=c.getContext('2d'),im=ctx.createImageData(w,h),r=h/2
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let u=x-Math.max(r,Math.min(w-r,x)),v=y-r,d=Math.hypot(u,v),i=(y*w+x)*4
   let f=Math.sin(Math.min(1,Math.max(0,(r-d)/10))*Math.PI)
   im.data[i]=128-115*f*u/(d+.01);im.data[i+1]=128-115*f*v/(d+.01);im.data[i+3]=255
  }
  ctx.putImageData(im,0,0)
  let fx=document.createElementNS(svgNS,'filter')
  fx.id=id;fx.setAttribute('color-interpolation-filters','sRGB')
  for(let [k,v] of Object.entries({x:'0%',y:'0%',width:'100%',height:'100%'}))fx.setAttribute(k,v)
  fx.innerHTML='<feImage href="'+c.toDataURL()+'" result="lens" width="100%" height="100%" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="lens" scale="17" xChannelSelector="R" yChannelSelector="G"/>'
  $('svg defs').appendChild(fx);filters.set(id,true)
 }
 el.style.setProperty('--lens','url(#'+id+')')
}
const glassTargets='header .glass,main .glass,#hotspots button,#dock,.next,#restore,#packTabs button'
const observer=new ResizeObserver(entries=>{for(let {target} of entries)lens(target)})
function prepareGlass(){all(glassTargets).forEach(el=>{if(!el.dataset.lens){el.dataset.lens='1';observer.observe(el)}})}
prepareGlass()
new MutationObserver(prepareGlass).observe(content,{subtree:true,childList:true})
let touched=null
window.addEventListener('pointermove',e=>{
 let b=e.target.closest(glassTargets)
 if(touched&&touched!==b){touched.style.removeProperty('--tilt');touched.style.removeProperty('--tiltY');touched.style.setProperty('--glow',0)}
 touched=b
 if(!b||reduce.matches)return
 let rect=b.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
 b.style.setProperty('--x',x*100+'%');b.style.setProperty('--y',y*100+'%');b.style.setProperty('--glow',1)
 b.style.setProperty('--tilt',(x-.5)*5+'px');b.style.setProperty('--tiltY',(y-.5)*4+'px')
},{passive:true})
window.addEventListener('pointerdown',e=>{
 let b=e.target.closest(glassTargets+',#dock button,nav button')
 if(!b||reduce.matches)return
 b.animate([{scale:'1'},{scale:'.944 1.045',offset:.2},{scale:'1.027 .98',offset:.57},{scale:'1'}],{duration:450,easing:'ease-out'})
},{passive:true})
