const stage=$('#stage'),sections=all('main>section'),nav=all('nav button')
const lean=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||new URLSearchParams(location.search).has('lite')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let width,height,mobile,unit,goal=0,p=0,day=0,targetDay=0,renderer,room,points,sky,previous=-1,now=0
const mouse=new T.Vector2(-9999,-9999),hover=new T.Vector2()
let held=false,force=0,charge=0,downX,downY
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({autoRefreshEvents:'visibilitychange,DOMContentLoaded,load'})
// The last 2.4 viewport heights hold the orbit, reading position and exit.
const chapterAt=v=>v>=6.5&&v<7.79?7:Math.round(v)
// Use a reversible scroll coordinate. Desktop and Work each have one anchor.
const reviewStart=7,reviewLength=2.4,travel=reviewStart+reviewLength
const scrollAt=n=>unit*(n<=reviewStart?n:reviewStart+(n-reviewStart)*reviewLength)
let noteTour=null,unwindTimer
function cancelTour(){clearTimeout(unwindTimer);noteTour?.kill();noteTour=null}
for(const event of ['pointerdown','touchstart','keydown'])window.addEventListener(event,cancelTour,{passive:true,capture:true})
function prepareTour(n){
 clearTimeout(unwindTimer)
 if(noteTour||reduce.matches||n<6.93||n>=7.45)return
 unwindTimer=setTimeout(()=>{
  if(dialog.open||overlayOpen()||clientOrbit.paused||document.hidden)return
  clearLanding()
  const state={value:goal}
  noteTour=gsap.to(state,{value:7.48,duration:Math.max(.88,3.35*(7.48-goal)/.48),ease:'sine.inOut',
   onUpdate:()=>window.scrollTo({top:scrollAt(state.value),behavior:'instant'}),
   onComplete:()=>{noteTour=null}})
 },n<7.04?2030:1050)
}
// Keep native scroll distances, intercepting only the first stop crossed.
// The review ribbon has a second reading position before Contact.
const chapterStops=[1,2,3,4,5,6,7,7.48]
const settlePause=230
let landing=null,gesture='',lastWheel=-Infinity,lastDelta=0
function clearLanding(){
 landing=null;gesture='';lastWheel=-Infinity;lastDelta=0
}
function canLeave(now){
 return landing?.ready>0&&now-landing.ready>=settlePause
}
function holdAt(at,dir){
 landing={at,dir,ready:0,intent:0}
}
window.addEventListener('wheel',e=>{
 if(!e.deltaY||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||dialog.open||overlayOpen())return
 const now=performance.now(),gap=e.timeStamp-lastWheel,prior=lastDelta
 const pixels=Math.abs(e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
 lastWheel=e.timeStamp;lastDelta=pixels;gesture='wheel'
 if(landing&&Math.sign(e.deltaY)!==landing.dir)landing=null
 if(landing&&canLeave(now)){
  // Ignore decaying momentum. A fresh swipe or repeated mouse detents can move on.
  const fresh=gap>155&&!(pixels<48&&pixels<prior*.82&&gap<900)
  const rising=pixels>=4&&pixels>prior*1.5
  const detent=pixels>=50&&pixels>=prior*.96&&now-landing.ready>440
  if(fresh||rising)landing.intent=pixels
  else if(landing.intent)landing.intent+=pixels
  if(landing.intent>=14||detent)landing=null
 }
 if(landing){
  if(e.cancelable)e.preventDefault()
  return
 }
 cancelTour()
},{capture:true,passive:false})
window.addEventListener('touchstart',e=>{
 if(dialog.open||overlayOpen()||e.touches.length!==1)return
 gesture='touch'
 if(canLeave(performance.now()))landing=null
},{capture:true,passive:true})
window.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.clientX>=document.documentElement.clientWidth)clearLanding()
},{capture:true,passive:true})
window.addEventListener('keydown',e=>{
 if(['Home','End',' ','PageDown','PageUp'].includes(e.key))clearLanding()
},{capture:true})
function landOnChapter(s){
 if(!gesture||dialog.open||overlayOpen()||noteTour)return s
 const dir=Math.sign(s-goal)
 if(landing&&(s-landing.at)*landing.dir<-.002)landing=null
 if(!landing&&dir){
  const crosses=n=>{
   if(n===7.48&&reduce.matches)return false
   if(n===7&&dir<0&&!reduce.matches)return false
   return (n-goal)*dir>0&&(s-n)*dir>=0
  }
  const at=dir>0?chapterStops.find(crosses):chapterStops.findLast(crosses)
  if(at!==undefined)holdAt(at,dir)
 }
 if(!landing)return s
 const at=landing.at
 if(Math.abs(scrollY-scrollAt(at))>.55)window.scrollTo({top:scrollAt(at),behavior:'instant'})
 return at
}
function go(n,direct=false){
 clearLanding()
 cancelTour()
 clearTimeout(finishScroll)
 n=Math.min(8,Math.max(0,n))
 const outline=direct||Math.abs(n-p)>1.5
 window.scrollTo({top:scrollAt(n),behavior:'instant'})
 goal=n;prepareTour(n)
 if(outline){
  if(n===7)clientOrbit.enter()
  p=n;velocity=0;previous=-1;staticFrames=0
  morph=n===3?1:0
  interfaceFrame()
  if(!reduce.matches&&n!==7&&n!==4){
   const target=n===3?os:sections[n]
   gsap.fromTo(target,{filter:'blur(3px)'},{filter:'blur(0px)',duration:.32,ease:'power3.out',overwrite:true,clearProps:'filter'})
  }
 }
}
$('#theme').onclick=()=>{
 targetDay=1-targetDay
 document.body.classList.toggle('day',!!targetDay)
 $('#theme').setAttribute('aria-label',targetDay?'Switch to night':'Switch to daylight')
 $('#theme svg').innerHTML=targetDay?'<path d="M20.5 14a9 9 0 1 1-10-11 7.5 7.5 0 0 0 10 11z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/>'
}
function resize(){
 const oldUnit=unit, position=goal
 width=innerWidth;height=innerHeight;unit=($('#track').offsetHeight-height)/travel;mobile=matchMedia('(max-width:800px),(max-aspect-ratio:1/1)').matches
 if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,lean?1:1.5,Math.max(.78,Math.sqrt(1800000/(width*height)))));renderer.setSize(width,height)}
 if(oldUnit&&unit!==oldUnit){
  clearTimeout(finishScroll)
  clearLanding()
  ScrollTrigger.refresh()
  cancelTour();window.scrollTo({top:scrollAt(position),behavior:'instant'})
  ScrollTrigger.update()
 }
 goal=progress();previous=-1;staticFrames=0
}

window.addEventListener('resize',resize)
function progress(ratio=scrollY/unit/travel){
 let s=clamp(ratio)*travel
 let n=s<=reviewStart?s:reviewStart+(s-reviewStart)/reviewLength
 if(reduce.matches)return chapterAt(n)
 if(Math.abs(n-7.48)*unit*reviewLength<.6)return 7.48
 if(Math.abs(n-Math.round(n))*unit<1.2||reduce.matches)return Math.round(n)
 return n
}
let finishScroll
function onScrub(trigger){
 if(innerHeight!==height||innerWidth!==width)return
 const s=landOnChapter(progress(trigger.progress)),dir=Math.sign(s-goal)
 clearTimeout(finishScroll)
 goal=s
 if(landing)return
 prepareTour(s)
 if(reduce.matches||!dir||noteTour||!gesture)return
 // A short gesture keeps its progress. A longer one settles on the next chapter.
 // Leave the reversible desk lift and the review orbit connected to the scroll.
 const f=s%1
 let stop,rest
 if(s<2||s>4&&s<7){
  if(dir>0&&f>=.5)stop=Math.ceil(s)
  else if(dir<0&&f<=.5)stop=Math.floor(s)
  else if(f>.35&&f<.65)rest=Math.floor(s)+(dir>0?.29:.71)
 }
 if(s>2.87&&s<3&&dir>0)stop=3
 if(s>7.63&&s<7.94)stop=s<7.79?7.48:8
 if(stop===undefined&&rest===undefined)return
 finishScroll=setTimeout(()=>{
  if(dialog.open||held||overlayOpen()||landing||goal!==s)return
  if(rest!==undefined){goal=rest;return}
  holdAt(stop,dir)
  goal=stop
  window.scrollTo({top:scrollAt(stop),behavior:'instant'})
 },340)
}
window.addEventListener('keydown',e=>{
 if(e.target.closest('.brandNav,#consoleFace,#skillTabs'))return
 if(overlayOpen()||e.target.matches("textarea,input")||dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
 let dir=({ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1,ArrowRight:1,ArrowLeft:-1})[e.key]
 if(dir){e.preventDefault();if(e.repeat)return;go(Math.min(8,Math.max(0,chapterAt(goal)+dir)))}
})
const eyeTarget=new THREE.Vector2()
let blinkAt=3.4
window.addEventListener('pointermove',e=>{
 if(reduce.matches||p>1.5)return
 eyeTarget.set(Math.tanh((e.clientX-width*(mobile?.5:.712))/(width*.22)),Math.tanh((height*(mobile?.702:.5)-e.clientY)/(height*.28)))
},{passive:true})
for(const ev of ['blur','pointerout','pointerup'])window.addEventListener(ev,e=>{
 if(ev==='blur'||(ev==='pointerout'&&!e.relatedTarget)||(ev==='pointerup'&&e.pointerType!=='mouse'))eyeTarget.set(0,0)
})
stage.onpointermove=e=>{
 mouse.set(e.clientX-width/2,height/2-e.clientY)
 hover.set(mouse.x*2/width,mouse.y*2/height)
 stage.style.cursor=room&&Math.abs(p-2)<.32&&room.pick(hover.x,hover.y)!==null?'pointer':'default'
}
stage.onpointerdown=e=>{stage.onpointermove(e);held=true;downX=e.clientX;downY=e.clientY}
stage.onpointerup=e=>{if(held&&Math.hypot(downX-e.clientX,downY-e.clientY)<6){
 charge=1
 if(room&&Math.abs(p-2)<.32){let n=room.pick(hover.x,hover.y);room.act(n)}
 }held=false;if(e.pointerType!=='mouse')mouse.set(-9999,-9999)}
stage.onpointerleave=stage.onpointercancel=window.onblur=()=>{mouse.set(-9999,-9999);hover.set(0,0);held=false}
// A moving seam separates the physical desk from the Work page beneath it.
// The same normalized position drives the camera, the two layers and the cards.
const worldLayer=$('#world')
function deskLift(t){return ease((t-.285)/.57)}
function interfaceFrame(){
 const travelToWork=p>3&&p<4&&!reduce.matches
 const u=p-3,lift=travelToWork?deskLift(u):0
 const moving=travelToWork&&lift<1
 worldLayer.style.transform=moving?'translate3d(0,'+(-lift*100)+'%,0)':''
 worldLayer.style.opacity=travelToWork?(moving?1-ease((lift-.65)/.35):ease((u-.855)/.145)):1
 worldLayer.style.maskImage=moving&&lift>0?'linear-gradient(black '+(100-13*ease(lift/.19))+'%,transparent 100%)':''

 let current=chapterAt(p)
 if(current!==previous){
  const before=previous
  if(before>=0&&!reduce.matches&&Math.abs(goal-current)<.52){
   const title=sections[current].querySelector('h2,h1')
   if(title&&current!==4&&current<7)title.animate([{filter:'blur(4px)',opacity:.54},{filter:'blur(0px)',opacity:1}],{duration:510,easing:'ease-out'})
  }
  previous=current;document.body.dataset.chapter=current;watchReel(current);$('#showcase').classList.toggle('present',current===4)
  sections.forEach((s,i)=>s.inert=i!==current)
  nav.forEach((b,i)=>b.setAttribute('aria-current',String(i===Math.min(current,7)&&current!==8)))
  moveLens($('nav'),nav[Math.min(7,current)],current!==8)
 }
 sections.forEach((s,i)=>{
  let d=i-p,k=1-ease((Math.abs(d)-.22)/.38)
  if(i===4){
   // Position, never a timer, determines the fan. A direct jump is already open.
   const distance=Math.abs(d)
   k=p<4?ease((lift-.035)/.66):1-ease((distance-.255)/.315)
   const spread=reduce.matches?1:p<4?.26+.74*ease((p-3.46)/.46):1-.36*ease((distance-.31)/.27)
   s.style.setProperty('--spread',String(spread))
  }
  if(i===7)k=ease((p-6.4)/.5)*(1-ease((p-7.61)/.345))
  if(i===8){d=(8-p)*2.5;k=ease((p-7.69)/.285)}
  s.style.opacity=k;s.style.visibility=k<.002?'hidden':'visible'
  if(k>0)s.style.transform='translateY(calc('+(mobile?'0%':'-50%')+' + '+(reduce.matches?0:i===4&&travelToWork?height*(1-lift):d*height*.21)+'px))'
 })
 
 $('#shade').style.opacity=0
 updateDesktop(p)

}
// A small damped displacement field sampled by all portrait points.
function motionField(){
 const w=104,h=72,packed=new Uint8Array(w*h*4),state=new Float32Array(packed.length)
 const texture=new T.DataTexture(packed,w,h)
 texture.magFilter=texture.minFilter=T.LinearFilter
 let x=0,y=0,active=false,rest=0
 function step(dt){
  const valid=mouse.x>-5000&&(p<1.9||p>6.4)&&!reduce.matches
  if(!valid&&rest>1100)return
  rest=valid?0:rest+dt
  if(!active&&valid){x=mouse.x;y=mouse.y}
  active=valid
  const frames=Math.max(1,Math.ceil(dt/12)),step=dt*.001/frames
  const px=x,py=y,k=1-Math.exp(-dt/42)
  if(valid){x+=(mouse.x-x)*k;y+=(mouse.y-y)*k}
  let vx=x-px,vy=y-py,speed=Math.hypot(vx,vy)
  const radius=Math.min(100,Math.max(40,Math.min(width*.071,height*.11))),drag=Math.exp(-step*23)
  const impulse=valid?Math.min(1.4,speed*1.2/Math.max(dt,1)):0
  let dx=vx/(speed+.01),dy=vy/(speed+.01)
  for(let j=0;j<frames;j++){
   let cx=px+vx*(j+1)/frames,cy=py+vy*(j+1)/frames
   for(let n=0;n<h;n++){
    let by=((n+.5)/h*height-height*.5-cy)/radius
    for(let m=0;m<w;m++){
     let i=(n*w+m)*4,bx=((m+.5)/w*width-width*.5-cx)/radius
     let fx=0,fy=0
     if(valid&&Math.abs(bx)<3.2&&Math.abs(by)<3.2){
      const along=bx*dx+by*dy,dist=bx*bx+by*by-.45*impulse*along*along
      let falloff=Math.exp(-dist*1.5)*radius
      fx=(1.2*bx+dx*impulse*.92-.15*by)*falloff
      fy=(1.2*by+dy*impulse*.92+.15*bx)*falloff
     }
     state[i+2]=(state[i+2]+(fx-state[i])*step*270)*drag
     state[i+3]=(state[i+3]+(fy-state[i+1])*step*270)*drag
     state[i]+=step*state[i+2];state[i+1]+=step*state[i+3]
     if(j===frames-1){
       packed[i]=Math.round(Math.max(0,Math.min(255,128+state[i])))
       packed[i+1]=Math.round(Math.max(0,Math.min(255,128+state[i+1])))
     }
    }
   }
  }
  texture.needsUpdate=true
 }
 return {texture,step}
}
const ripple=motionField()
function makeCloud(){
 let buf=atob(portrait),stride=lean?2:1,count=Math.floor(buf.length/(5*stride)),N=count+(lean?8200:18000),coords=new Float32Array(N*3),attributes=new Float32Array(N*3)
 for(let i=0;i<N;i++){
  let a=Math.random(),b=Math.random(),x,y,z,l
  if(i<count){
   let k=i*5*stride;x=buf.charCodeAt(k)*256+buf.charCodeAt(k+1)-540;y=494-buf.charCodeAt(k+2)*256-buf.charCodeAt(k+3)
   let g=(u,v,w,h)=>Math.exp(-(((Math.abs(x)-u)/w)**2+((y-v)/h)**2))
   z=152*Math.sqrt(Math.max(0,1-(x/185)**2-(y/278)**2))+54*g(0,-59,31,36)+22*g(0,-12,23,78)-21*g(69,-5,39,23)+13*g(90,-55,45,30)+23*g(0,-201,61,52)-102+Math.random()*7
   l=buf.charCodeAt(k+4)/255
   if(x>80&&b<.23*(x-80)/100){let t=Math.random()**2;x+=t*145;y+=t*(a*155-32);z+=t*110;l*=1-.5*t}
  }else{
   x=(Math.random()-.58)*1520;y=(Math.random()-.5)*1000;z=-350*a;l=-1
   if(i<count+14500){x=120+Math.random()*485;y=20+102*Math.sin(x*.013+b*1.25)+62*Math.sin(x*.0038)+((Math.random()-.5)*Math.random()**2)*380+Math.floor(a*3)*24;l=-2}
  }
  // Tiny paired catchlights belong to the cloud and disperse with it.
  if(i>=N-14){
   let j=(N-1-i)%7,t=j*1.0472,r=j?1.2:0
   x=(i<N-7?-67:69)-3+r*Math.cos(t);y=-2+r*Math.sin(t);z=25;l=1.015
  }
  coords.set([x,y,z],i*3);attributes.set([a,b,l],i*3)
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(coords,3));geo.setAttribute('info',new T.BufferAttribute(attributes,3))
 let targets=new Float32Array(N*3),wall=new T.BufferAttribute(targets,3)
 geo.setAttribute('wall',wall)
 let texture=new Image()
 texture.onload=()=>{
  const c=document.createElement('canvas');c.width=800;c.height=450
  const ctx=c.getContext('2d');ctx.drawImage(texture,0,0,800,450)
  const raw=ctx.getImageData(0,0,800,450).data
  for(let i=0;i<N;i++){
   let u=Math.random(),v=Math.random(),light=raw[(Math.floor(u*800)+800*Math.floor(v*450))*4]/255
   targets.set([u,1-v,light],i*3)
  }
  wall.needsUpdate=true
 }
 texture.src=textures.wave
 let un={gaze:{value:new T.Vector2()},blink:{value:0},corners:{value:[new V(),new V(),new V(),new V()]},resolution:{value:new T.Vector2()},origin:{value:new T.Vector2()},aim:{value:new T.Vector2()},field:{value:ripple.texture},scale:{value:1},pixel:{value:1},clock:{value:0},burst:{value:0},fade:{value:1},mode:{value:0},formation:{value:0},strength:{value:0}}
 let mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:un,
 vertexShader:`
 attribute vec3 info,wall;uniform vec3 corners[4];uniform vec2 resolution,origin,aim,gaze;uniform float blink;uniform sampler2D field;uniform float scale,pixel,clock,burst,formation,strength,mode;varying float lum;
 void main(){
 float a=info.x,b=info.y,l=info.z;
 float ry=aim.x*.23+.062*sin(clock*.53),rx=aim.y*.14;
 vec3 q=position;
 if(l>=0. && abs(q.y+5.)<27. && abs(abs(q.x)-68.)<43.){
   vec2 eye=q.xy-vec2(q.x<0.?-67.:69.,-5.);
   float iris=1.-smoothstep(.33,1.,length(eye/vec2(32.,16.)));
   float lid=1.-smoothstep(.4,1.,length(eye/vec2(42.,26.)));
   q.xy+=gaze*vec2(7.2,3.4)*iris*(1.-blink);
   q.y-=(eye.y+4.)*blink*.91*lid;
 }
 q.xz=mat2(cos(ry),-sin(ry),sin(ry),cos(ry))*q.xz;
 q.y+=q.z*rx+sin(clock*1.2)*2.;
 float point=1.3+l*.95;
 lum=mix(.065+.96*pow(max(l,0.),1.35),.93-.9*l,mode);point=mix(point,2.02-l*.35,mode);
 if(l>1.){lum=.81*(1.-blink)*(1.-mode);point=2.;}
 if(l<0.){
 point=.45+pow(a,5.)*2.7;lum=.035+.48*b*b;
 q.y+=sin(a*36.+clock*.4)*18.;
 if(l< -1.5){q.y+=sin(q.x*.01+clock*.64)*28.;lum*=smoothstep(122.,245.,q.x)*.63;point=.49+a*1.25;}
 }
 vec2 screen=q.xy*scale+origin;
 vec2 samplePoint=(screen+vec2(a-.5,b-.5)*22.)/resolution+.5;
 vec2 flow=texture2D(field,samplePoint).rg*255.-128.;
 vec2 swirl=vec2(-flow.y,flow.x);
 screen+=(flow*(.37+a*1.05)+swirl*(b-.5)*1.25)*strength;
 screen+=burst*(q.xy*.78+vec2(sin(63.*a),cos(48.*b))*210.)*scale;
 if(formation>0.){
 float f=smoothstep(0.,1.,clamp(formation*1.23-.23*b,0.,1.));
 vec2 base=mix(corners[0].xy,corners[1].xy,wall.x);
 vec2 top=mix(corners[2].xy,corners[3].xy,wall.x);
 vec2 target=mix(base,top,wall.y)*resolution*.5;
 float wave=sin(f*3.14159);
 screen=mix(screen,target,f)+wave*vec2(42.*cos(a*15.),38.*sin(wall.x*8.+a*3.));
 lum=mix(lum,wall.z*1.6,f)+wave*.08;
 point=mix(point,2.3,f);
 }
 gl_Position=vec4(screen*2./resolution,0.,1.);
 gl_PointSize=clamp(point*scale*pixel,1.,8.);
 }`,fragmentShader:`
 uniform float fade,mode;varying float lum;
 void main(){float mask=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.-mode),lum*mask*fade);}
 `})
 let sc=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),cloud=new T.Points(geo,mat);cloud.frustumCulled=false;sc.add(cloud)
 return {sc,cam,un}
}
let veil,cover,cam2
try{
 renderer=new T.WebGLRenderer({canvas:stage,alpha:true,antialias:!lean,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=!lean;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.autoClear=false;points=makeCloud();room=makeRoom()
 cover=new T.Scene();cam2=new T.OrthographicCamera(-1,1,1,-1,0,3);cam2.position.z=1
 veil=new T.ShaderMaterial({
   transparent:true,depthTest:false,depthWrite:false,
   uniforms:{opacity:{value:1},daylight:{value:0},center:{value:new T.Vector2(.72,.51)}},
   vertexShader:`varying vec2 at; void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:`varying vec2 at;uniform float opacity,daylight;uniform vec2 center;
   void main(){
    vec2 delta=(at-center)/vec2(.552,.39);
    float glow=.075*max(1.-length(delta),0.);
    vec3 base=mix(vec3(7.,8.,10.),vec3(240.,239.,235.),daylight);
    vec3 ink=mix(vec3(246.,246.,245.),vec3(16.,17.,19.),daylight);
    gl_FragColor=vec4(mix(base,ink,glow)/255.,opacity);
   }`})
 cover.add(new T.Mesh(new T.PlaneGeometry(2,2),veil))
}catch(e){
 console.warn(e);renderer=null;room=null;document.body.classList.add('lite')
 $('#studio p').textContent='Open the work index to explore the collection.'
 $('#hotspots').replaceChildren()
}
let velocity=0,morph=0,drift=new T.Vector2(),dt=0,last=0,shadowState=-1,prevP=-1,prevDay=-1,staticFrames=0
resize();p=goal
const scrollTrack=ScrollTrigger.create({id:"portfolio",trigger:"#track",start:0,end:()=>"max",invalidateOnRefresh:true,onUpdate:onScrub,onRefresh:self=>{if(!dialog.open&&!overlayOpen())onScrub(self)}})
function animate(t){
 requestAnimationFrame(animate)
 if(dialog.open||overlayOpen()||document.hidden){last=t;return}
 const elapsed=t-last;dt=Math.min(84,elapsed);last=t
 
 if(reduce.matches){p=goal;velocity=0}
 else if(goal>=2.9&&goal<=4.25&&p>=2.9&&p<=4.25){
  // Keep small inputs proportional and limit the pullback speed on a fling.
  // Reversing direction immediately reverses the camera, without coasting.
  velocity=0
  const forward=goal>p&&goal>3
  const step=(goal-p)*(-Math.expm1(-dt/(forward?108:72)))
  p+=Math.max(-dt*.00126,Math.min(step,dt*.00108))
  if(Math.abs(goal-p)*unit<.25)p=goal
 }
 else{
  const steps=Math.ceil(dt/8)||1,h=dt/steps/1000
  for(let i=0;i<steps;i++){
   let a=Math.max(-.86,Math.min(.86,goal-p))*89-19*velocity
   velocity+=a*h
   // Give the unfolding cards time to move when a trackpad sends a large delta.
   const focus=ease((p-6.83)/.19)*(1-ease((p-7.42)/.2))
   // A consistent upper bound for fast swipes, slower through Process and Skills.
   const editorial=ease((p-4.45)/.38)*(1-ease((p-6.22)/.36))
   const limit=mix(mix(1.48,1.02,editorial),.42,focus)
   velocity=Math.min(limit,Math.max(-limit,velocity))
   p=Math.min(8,Math.max(0,p+velocity*h))
  }
  if(Math.abs(goal-p)<.00045&&Math.abs(velocity)<.006){p=goal;velocity=0}
 }
 if(landing&&!landing.ready&&Math.abs(p-landing.at)<.025){
  landing.ready=performance.now()
  if(landing.at===7)prepareTour(7)
 }
 day+=(targetDay-day)*(reduce.matches?1:1-Math.exp(-dt/320))
 if(Math.abs(targetDay-day)<.002)day=targetDay
 if(prevP!==p||previous<0)interfaceFrame()
 const orbit=clientOrbit.draw(p,dt)
 if(p>3&&p<4&&p===prevP&&prevDay===day&&p===goal&&staticFrames>3)return
 if(reduce.matches&&prevP===p&&prevDay===day&&staticFrames>8&&staticFrames++%80!==0)return
 if(prevP===p&&day===prevDay&&drift.distanceToSquared(hover)<.0001)staticFrames++
 else staticFrames=0
 prevP=p;prevDay=day
 // The opaque desktop fills the frame. Suspend the hidden studio while the companion is live.
 if(p===3&&previous===3){morph=1;$('#hotspots').inert=true;return}
 if(staticFrames>15&&morph===1&&p>=2.91&&p<=3&&staticFrames%90!==0)return
 if(!renderer){document.body.dataset.screen=Math.round(p);return}
 if(staticFrames>10&&p>=4&&p<=6.3&&staticFrames%3!==0)return
 if(lean&&staticFrames>18&&staticFrames%2===1&&force<.01&&!held)return
 drift.lerp(hover,1-Math.exp(-dt/220))
 let intensity=reduce.matches?0:1
 let s=Math.min(4,p)
 const leaving=s>3&&s<3.855
 let k=s>3?Number(leaving):ease((s-1.06)/.82),end=s>=3.855?1:0
 let editorial=ease((p-3.04)/.53)
 renderer.clear()
 let screen=new V()
 let blendTo=s>1.85&&s<3.26?1:0
 morph=s>=3?1:reduce.matches?blendTo:clamp(morph+(blendTo?1:-1)*dt/1500)
 let blend=Math.max(ease((s-2.13)/.66)*(1-end),ease(morph)*ease((s-1.5)/.34)*(1-end))
 if(k>0){
  screen=room.update(Math.min(s,3),width/height,mobile,day,drift.x*intensity,drift.y*intensity,blend,leaving?s-3:0);room.corners(points.un.corners.value)
  // Keep the desktop attached to the laptop while the camera pulls back.
  if(s>3&&s<3.285){
   const [bl,br,tl,tr]=points.un.corners.value
   const scale=Math.min(1,(br.x-bl.x)/2,(tr.x-tl.x)/2,(tl.y-bl.y)/2)
   os.style.transform='translate3d('+screen.x*width*.5+'px,'+(-screen.y*height*.5)+'px,0) scale('+scale+')'
  }
  let state=Math.round(Math.min(s,2)*5)+Math.round(day*12)*20
  if(state!==shadowState){renderer.shadowMap.needsUpdate=true;shadowState=state}
  renderer.render(room.scene,room.camera)
  
 }else{$('#hotspots').style.opacity=0;$('#hotspots').inert=true}
 if(k<1){
  veil.uniforms.opacity.value=1-k
  veil.uniforms.daylight.value=day
  veil.uniforms.center.value.set(mix(mobile?.5:.72,.5,k),mix(mobile?.70:.51,.42,k))
  renderer.render(cover,cam2)
 }
 let visible=1-ease((blend-.78)/.22)
 if(visible<.002)return
 if(!reduce.matches)now+=dt*.001
 charge*=Math.exp(-dt/250);force+=(Math.max(held?1:0,charge)-force)*(1-Math.exp(-dt/108))
 ripple.step(dt)
 let un=points.un,portraitScale=mobile?Math.min(width/495,height/1270):Math.min(width/965,height/687)
 let shrink=ease(s/1.36)*.21+(mobile?.135*ease(s):0),toDesk=ease((s-1.06)/.94)*(1-end),startX=width*(mobile?0:.212),startY=height*(mobile?.202+.048*ease(s)*(1-end):0)
 let deskScale=Math.min(width/3350,height/2300)
 un.resolution.value.set(width,height);un.origin.value.set(mix(startX,screen.x*width/2,toDesk),mix(startY,screen.y*height/2,toDesk)-height*.035*Math.sin(toDesk*Math.PI))
 un.scale.value=mix(portraitScale*(1-shrink),deskScale,ease((s-1)/.98)*(1-end));un.aim.value.copy(drift).multiplyScalar(intensity)
 un.pixel.value=renderer.getPixelRatio();un.burst.value=force*.9*intensity
 if(now>blinkAt+.22)blinkAt=now+3.7+Math.random()*3
 const live=intensity*(1-ease((p-1)/.5))
 un.gaze.value.lerp(eyeTarget,1-Math.exp(-dt/116))
 if(!live)un.gaze.value.set(0,0)
 un.blink.value=live*Math.sin(Math.PI*clamp((now-blinkAt)/.22))**2
 un.clock.value=now;un.fade.value=visible*(1-.93*editorial)*(1-toDesk*(mobile?.79:.17)*(1-blend));un.mode.value=day*(1-toDesk);un.formation.value=blend
 if(p>6.38){
  const r=ease((p-6.4)/.5)*(1-ease((p-7.65)/.34))
  un.origin.value.x*=1-r;un.origin.value.y=mix(un.origin.value.y,height*.012,r)
  un.scale.value=mix(un.scale.value,orbit.scale,r)
  un.fade.value=mix(un.fade.value,orbit.face,r)
 }
 un.strength.value=intensity*(1-toDesk)
 if(un.fade.value<.0001)return
 renderer.render(points.sc,points.cam)
}
requestAnimationFrame(animate)
