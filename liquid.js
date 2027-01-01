// A new destination starts at the current glass bounds, even mid-flight.
const lenses=new WeakMap()
function moveLens(group,button,visible=true,snap=false){
 const el=group.querySelector('.fluidPill,#active')
 if(!el||!button)return
 const w=button.offsetWidth,x=button.offsetLeft
 if(!w){lenses.delete(group);return}
 const from=lenses.get(group)
 const end={left:x,right:x+w,shine:50,sy:1,opacity:visible?1:0}
 if(from)gsap.killTweensOf(from)
 const v=from||{...end}
 lenses.set(group,v)
 function paint(){
  el.style.width=Math.max(1,v.right-v.left)+'px'
  el.style.transform='translate3d('+v.left+'px,0,0) scaleY('+v.sy+')'
  el.style.opacity=v.opacity
  el.style.setProperty('--beam',v.shine+'%')
 }
 if(!from||snap||noMotion()||!visible){
  Object.assign(v,end);paint();return
 }
 const dx=x-v.left,dir=Math.sign(dx),length=Math.min(23,Math.abs(dx)*.21)
 const duration=Math.min(.65,.43+Math.abs(dx)/1950)
 const middle=v.left+dx*.55
 gsap.to(v,{keyframes:[
  {left:middle-length,right:middle+(v.right-v.left+w)*.5+length,shine:50-dir*29,sy:.89,opacity:1,duration:duration*.43,ease:'power1.in'},
  {left:x+dir*2.2,right:x+w+dir*2.2,sy:1.045,shine:50+dir*19,duration:duration*.38,ease:'power2.out'},
  {...end,duration:duration*.19,ease:'sine.inOut'}
 ],onUpdate:paint})
}
function watchLens(group){
 new ResizeObserver(()=>moveLens(group,group.querySelector('[aria-current=true],[aria-pressed=true]'),true,true)).observe(group)
}
watchLens($('nav'))
