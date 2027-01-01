// The first item is verbatim. All other notes are proposed copy pending client approval.
const orbitNotes=[
 ['Abhishek','Client','Good work, Lakshay. Keep it up.',null,'#f7ecd9','A'],
 ['MiniBay','Paid social','Lakshay’s video performed really well in our ads. He got the edit to us on time, too.',33,'#f6e2ec','M'],
 ['Import Guru','Client','We got exactly what we needed from Lakshay, right when he said we would.',null,'#dce8f8','IG'],
 ['Atelier by Adi','Brand identity','Lakshay got the identity to us on time. The colours feel like they came straight from one of our rooms.',4,'#f1e5d4','Aa'],
 ['Vyomveda','Product graphics','Lakshay made our product listing easy to follow. The images showed the bottle in use, and he delivered the set on time.',17,'#e3eddf','V'],
 ['Ounce Organics','Skincare graphics','The graphics came in on time. We especially liked how Lakshay showed the differences between our formulas.',5,'#e7e2f5','O'],
 ['Pike','Tech packs','We had six sock styles to review. Lakshay made the specs easy to compare and delivered on schedule.',18,'#dce9eb','P']
]
const clientOrbit=(()=>{
 const root=$('#reviews'),layer=$('#constellation'),map=$('.ringMap'),title=$('.orbTitle'),control=$('#pauseNotes')
 const stars='<svg class="stellar" viewBox="0 0 118 22" role="img" aria-label="Five stars, sample rating"><g transform="translate(0 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(24 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(48 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(72 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(96 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g></svg>'
 const cards=orbitNotes.map(([name,kind,text,id,color,monogram],i)=>{
  const node=document.createElement('article')
  node.className='clientCard'
  node.style.setProperty('--paper',color)
  node.innerHTML='<div class="medal" aria-hidden="true"><em>'+monogram+'</em><span>'+name+'</span></div>'+
   '<div class="reviewBody"><div class="cardTop">'+stars+'<span>'+two(i+1)+'</span></div>'+
   '<div class="statement"><blockquote>“'+text+'”</blockquote></div>'+
   '<div class="sign"><div><strong>'+name+'</strong><small>'+kind+'</small></div>'+(id!==null?'<button aria-label="View '+name+' project" title="View project" data-project="'+id+'">'+ic('expand')+'</button>':'')+'</div></div>'
  layer.append(node);return node
 })
 const count=cards.length
 const orbitControls=$('.orbitControls')
 const parts=cards.map(item=>({item,medal:item.children[0],body:item.children[1],link:item.querySelector('button'),score:item.querySelectorAll('.stellar path')}))
 let settled=false,fromOrbit=false
 let paused=noMotion(),offset=0,angle=0,idle=0,hovering=false,speed=0,drag=null,wasLine=false,anchor=0,lastP=-1,flight=null
 let cw=0,ch=0,sw=0,sh=0
 function updatePause(){
  control.setAttribute('aria-label',paused?'Play reviews':'Pause reviews')
  control.innerHTML=paused?ic('play'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>'
 }
 control.onclick=()=>{paused=!paused;idle=0;if(paused&&wasLine)center(Math.round(offset));updatePause();if(!paused&&!wasLine)prepareTour(goal)}
 $('#previousNote').innerHTML=ic('back')
 $('#nextNote').innerHTML=ic('next')
 updatePause()
 const wrap=x=>x-count*Math.floor((x+count/2)/count)
 function center(dest){
  flight?.kill()
  let m={x:offset}
  flight=gsap.to(m,{x:dest,duration:noMotion()?0:.52,ease:'power3.out',onUpdate:()=>{offset=m.x}})
  idle=3500
  const rec=orbitNotes[(dest%count+count)%count]
  $('#orbitStatus').textContent=rec[0]+'. '+rec[2]
 }
 function shift(dir){
  if(!wasLine){go(7.48);return}
  center(dir>0?Math.floor(offset+.06)+1:Math.ceil(offset-.06)-1)
 }
 $('#previousNote').onclick=()=>shift(-1)
 $('#nextNote').onclick=()=>shift(1)
 root.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.stopPropagation();e.preventDefault();shift(e.key==='ArrowRight'?1:-1)}
 })
 layer.onpointerover=e=>{if(e.pointerType==='mouse'&&e.target.closest('.clientCard'))hovering=true}
 layer.onpointerout=e=>{if(!e.relatedTarget?.closest?.('.clientCard'))hovering=false}
 layer.onpointerdown=e=>{
  if(!wasLine||e.target.closest('button'))return
  flight?.kill();drag={start:e.clientX,offset};layer.setPointerCapture(e.pointerId)
 }
 layer.onpointermove=e=>{if(drag)offset=drag.offset+(drag.start-e.clientX)/(cw+16)}
 layer.onlostpointercapture=layer.onpointercancel=()=>{
  if(!drag)return
  drag=null;hovering=false;center(Math.round(offset))
 }
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',e=>{paused=e.matches;updatePause()})
 let entrance=1
 const memo={face:0,scale:0}
 function draw(t,ms){
  memo.face=0
  if(t<=6.38||t>=7.97){
   if(lastP!==-1){idle=0;hovering=false;lastP=-1;drag=null;flight?.kill()}
   return memo
  }
  const reduced=noMotion()
  entrance=clamp(entrance+ms/930)
  const rise=ease((t-6.43)/.53)*ease(entrance),out=ease((t-7.6)/.37)
  // A scroll position describes one camera pose, in either direction.
  const scroll=reduced?1:clamp((t-7.015)/.434)
  const line=scroll>=.9999
  if(width!==sw||height!==sh){
   sw=width;sh=height;cw=cards[0].offsetWidth;ch=cards[0].offsetHeight
   map.style.height=map.style.width=Math.min(sw*.339,sh*(sh<520?.214:.255))*2+'px'
  }
  if(line!==wasLine||lastP<0){
   if(!line){fromOrbit=false;if(lastP<0)offset=Math.round(offset);flight?.kill();hovering=false}
   wasLine=line
   root.classList.toggle('unrolled',line)
  }
  lastP=t
  const moving=!paused&&!drag&&!hovering&&!layer.matches(':focus-within')&&!document.hidden
  idle=Math.max(0,idle-ms)
  speed=mix(speed,line&&moving&&idle===0?1:0,1-Math.exp(-ms/235))
  if(line&&!drag&&!flight?.isActive()&&!paused&&idle===0)offset+=ms*speed/6800
  const step=Math.PI*2/count
  if(moving&&scroll===0){
   angle+=ms*.000145
   offset-=ms*.000145/step
  }
  if(scroll===0){anchor=offset;fromOrbit=true}
  if(fromOrbit&&scroll>0){
   offset=mix(anchor,Math.round(anchor),ease((scroll-.06)/.94))
   if(line)fromOrbit=false
  }
  const radius=Math.min(sw*.339,sh*(sh<520?.214:.255))
  const y0=sh*.488,y1=sh*(sh<500?.51:.53)
  const pull=ease(scroll/.51)
  const flat=ease((scroll-.09)/.91)
  const arc=ease((scroll-.018)/.84)
  const retreat=1-.19*pull
  const heading=ease((scroll-.46)/.46)
  const spread=Math.max(sw*.158,cw+Math.max(14,cw*.058))
  memo.face=rise*(1-ease((scroll-.04)/.46))
  memo.scale=radius/550*(1-.6*pull)*(1.35-.35*rise)
  map.style.opacity=rise*(1-ease((scroll-.04)/.51))
  map.style.transform='translate(-50%,-50%) scale('+((.6+rise*.4)*retreat)+') rotate('+(angle+pull*.21)+'rad)'
  orbitControls.style.opacity=ease((rise-.83)/.17)
  orbitControls.style.top=(84-flat*2)+'%'
  title.style.opacity=sh>sw*1.65?1:heading
  title.style.transform='translate(-50%,-50%) translateY('+((1-heading)*15)+'px)'
  // Open the circumference into an arc, then a ribbon. Keep the same
  // left-to-right order even after a long spin or a mid-scroll reversal.
  const orbitR=radius*retreat*(1.24-.24*rise)
  const distance=mix(orbitR*step,spread,flat)
  const curvature=step*(1-arc)
  const lift=ease((scroll-.12)/.79)
  for(let i=0;i<count;i++){
   const {item,medal,body,link,score}=parts[i]
   const slot=wrap(i-offset),a=slot*step
   const depth=.93+.17*Math.sin(a+1.4)
   const edge=Math.abs(slot)/(count*.5)
   const u=slot*spread/Math.max(sw*.52,cw*1.65),bend=Math.min(1.45,u*u)
   const x=distance*(curvature<.0001?slot:Math.sin(slot*curvature)/curvature)*(1+.093*bend*flat)
   const y=mix(y0+orbitR*Math.cos(a),y1,lift)-out*sh*.28
   const delay=.095*edge
   const open=ease((scroll-.245-delay)/.644)
   const bank=Math.sin(Math.PI*open)
   const turn=flat*Math.max(-39,Math.min(39,-u*33))
   const sz=mix(radius*.49/cw*depth,1+.27*bend,open)
   const hRatio=mix(cw/ch,1,open)
   item.style.transform='translate3d('+(x-cw/2)+'px,'+(y-ch/2)+'px,0) perspective('+(cw*1.6)+'px) rotateY('+turn+'deg) rotateX('+(-9*bank)+'deg) rotateZ('+(3.5*bank*Math.sin(a))+'deg) scale('+sz+','+sz*hRatio+')'
   item.style.opacity=1-flat*ease((Math.abs(x)-sw*.43)/(sw*.1+cw*.45))
   item.style.zIndex=String(Math.round(10+10*(1-flat)*depth+flat*Math.abs(slot)))
   item.style.borderRadius=mix(50,6,open)+'%'
   if(!line||!settled){
    const fold=ease((scroll-.34-delay)/.195),reveal=ease((scroll-.48-delay)/.267)
    medal.style.opacity=1-fold
    medal.style.transform='translateY('+(-fold*26)+'%) scale('+(1-.43*fold)+')'
    body.style.opacity=reveal
    body.style.transform='translateY('+((1-reveal)*14)+'px)'
    score.forEach((star,j)=>{
     const glint=ease((scroll-.45-delay-j*.032)/.18)
     star.style.opacity=glint
     star.style.transform='translateY('+((1-glint)*6)+'px) scale('+(.55+.45*glint)+')'
    })
   }
   if(item.inert===line)item.inert=!line
   const tab=line&&Math.abs(x)<sw*.47?0:-1
   if(link&&link.tabIndex!==tab)link.tabIndex=tab
  }
  settled=line
  return memo
 }
 return {draw,enter(){entrance=noMotion()?1:0},get paused(){return paused}}
})()
