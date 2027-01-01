// Mini Lakshay. Jointed desk companion in a small independent viewport.
;(()=>{
 const dock=$('#dock'),side=$('#side'),quiet=matchMedia('(prefers-reduced-motion:reduce)')
 const host=document.createElement('div'),button=document.createElement('button'),bubble=document.createElement('span')
 host.id='companion';button.type='button';button.setAttribute('aria-label','Say hello to Mini Lakshay')
 button.addEventListener('pointerdown',()=>{if(mode==='walk')act('look')});button.title='Mini Lakshay';bubble.setAttribute('aria-hidden','true')
 host.append(button,bubble);os.append(host);host.hidden=true
 const T=THREE,scene=new T.Scene(),camera=new T.OrthographicCamera(-2.292,2.292,4.5624,-.1896,.1,30)
 camera.position.set(0,.9,12);camera.lookAt(0,0,0)
 let renderer,body,head,hips,mouth,eyes=[],arms=[],legs=[],brows=[],lid,shade
 const group=(p,x=0,y=0,z=0)=>{let a=new T.Group();a.position.set(x,y,z);p.add(a);return a}
 const pieces=[];let batch
 const sphere=new T.SphereGeometry(1,20,14),mats=new Map()
 function paint(color){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.65}))
  return mats.get(color)
 }
 function ball(p,c,x,y,z,a,b=a,d=a,roll=0){
  let m=new T.Mesh(sphere,paint(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.rotation.z=roll;p.add(m);m.visible=false;pieces.push(m);return m
 }
 function build(){
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true})||canvas.getContext('webgl',{alpha:true,antialias:true})
  if(!ctx){let still=new Image();still.alt='';still.src=file('mini.png');button.append(still);return}
  renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true})
  renderer.setSize(336,352,false);button.append(canvas)
  scene.add(new T.HemisphereLight(0xfff6ed,0xdec9d0,1.68))
  for(let [x,y,z,c,i] of [[-4,6,5,0xfff3df,2.25],[3,3,-4,0xb1d7ff,3.9],[2,1,4,0xfffaff,.43]]){
   const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)
  }
  const skin=0xb86c46,tip=0xc78052,hair=0x211b20,beard=0x37252a,navy=0x23314a,cream=0xfff9ec,gold=0xffc54e
  hips=group(scene,0,.84);body=group(hips);head=group(body,0,1.83,.02)
  // Swept quiff, closely trimmed beard and a small smile.
  ball(head,beard,0,-.07,0,.84,.89,.78)
  ball(head,skin,0,.08,.15,.815,.838,.78)
  ball(head,hair,0,.39,-.2,.91,.8,.8)
  for(let s of [-1,1]){
   ball(head,skin,s*.825,-.1,0,.163,.21,.125)
   ball(head,0x93472f,s*.88,-.1,.1,.075,.106,.045)
   ball(head,hair,s*.756,.36,.1,.121,.407,.34,s*.11)
   const eye=group(head,s*.34,-.082,.858)
   eye.rotation.y=s*.38;eyes.push(eye)
   ball(eye,0x19151a,0,0,0,.083,.123,.053)
   ball(eye,0xffffff,-.022,.046,.048,.024)
   brows.push(ball(head,hair,s*.35,.154,.854,.149,.042,.048,-s*.13))
   ball(head,beard,s*.122,-.355,.798,.146,.047,.044,-s*.18)
  }
  ball(head,tip,0,-.24,.91,.106,.086,.087)
  mouth=group(head,0,-.487,.684)
  ball(mouth,0x341922,0,0,0,.168,.087,.05)
  ball(mouth,cream,0,.026,.039,.133,.045,.019)
  ball(mouth,0xe47970,0,-.03,.041,.09,.028,.012)
  ball(head,hair,-.15,.798,.247,.82,.418,.671,.26)
  ball(head,0x2a2223,.374,.792,.382,.557,.308,.513,.43)
  ball(head,hair,-.49,.64,.4,.395,.249,.41,.5)
  ball(head,hair,.583,.637,.351,.303,.29,.413,-.52)
  ball(head,hair,-.082,1.005,.266,.57,.224,.445,.32)
  // Shirt with turned cuffs, little collar, watch, dark cargos and sneakers.
  ball(body,skin,0,1.04,0,.238,.29,.212)
  ball(body,navy,0,.06,0,.452,.24,.325)
  ball(body,gold,0,.549,0,.53,.662,.386)
  ball(body,cream,0,.585,.346,.164,.518,.054)
  for(let s of [-1,1]){
   ball(body,gold,s*.246,.534,.273,.213,.551,.12,s*.105)
   ball(body,0xffdd85,s*.22,.916,.329,.09,.225,.113,s*.55)
   let arm=group(body,s*.47,.835)
   ball(arm,gold,0,-.182,0,.175,.292,.197)
   ball(arm,0xffdd85,0,-.362,0,.182,.106,.2)
   const elbow=group(arm,0,-.399)
   ball(elbow,skin,0,-.153,0,.117,.245,.131)
   if(s>0)ball(elbow,navy,0,-.253,0,.15,.082,.16)
   ball(elbow,tip,0,-.409,0,.14,.168,.153)
   ball(elbow,tip,-s*.098,-.36,.099,.071,.1,.069)
   arms.push({arm,elbow,s})
   let thigh=group(hips,s*.218)
   ball(thigh,navy,0,-.179,0,.207,.30,.235)
   let shin=group(thigh,0,-.332)
   ball(shin,navy,0,-.147,0,.184,.26,.207)
   const shoe=group(shin,0,-.36,.052)
   ball(shoe,cream,0,.018,.055,.215,.152,.327)
   ball(shoe,0xe5dfd1,0,-.061,.062,.225,.086,.335)
   ball(shoe,0xadbad3,0,.114,.108,.137,.059,.151)
   legs.push({thigh,shin,shoe,s})
  }
  batch=new T.InstancedMesh(sphere,new T.MeshStandardMaterial({roughness:.65}),pieces.length)
  batch.frustumCulled=false
  pieces.forEach((m,i)=>batch.setColorAt(i,m.material.color))
  scene.add(batch)
  shade=new T.Mesh(sphere,new T.MeshBasicMaterial({color:0x040812,transparent:true,opacity:.27}))
  shade.scale.set(.72,.038,.45);scene.add(shade)
 }
 let returning=false,justArrived=true,active=false,ready=false,inFiles=false,frame=0,start=0,prev=0,clock=0,mode='',span=0
 let left=0,right=0,bottom=0,x=0,target=0,yaw=0,heading=1,cycle=0,walk=0,aimX=0,aimY=0,glanceX=0,glanceY=0,talking=0,nextBlink=2,lastAction=''
 const rand=(lo,hi)=>lo+(hi-lo)*Math.random(),choose=list=>list[Math.floor(Math.random()*list.length)]
 function say(text){
  const gap=host.offsetHeight*.36
  bubble.style.setProperty('--tail',x>innerWidth/2?'calc(-100% - '+gap+'px)':gap+'px')
  bubble.textContent=text;bubble.classList.toggle('spoken',!!text);talking=text?clock+1.52:0
 }
 function act(name,text=''){
  mode=host.dataset.motion=name;start=clock
  span=({wave:2.14,hop:1.68,stretch:2.5,nod:1.82,look:2.14,dance:2.62,walk:12})[name]||2
  if(name==='walk'){
   const mid=(left+right)/2
   target=x<mid?rand(mid+(right-left)*.17,right):rand(left,mid-(right-left)*.17)
   heading=Math.sign(target-x)
  }
  say(text)
 }
 let question=0,nextInvite=0
 function next(){
  if(!inFiles&&clock>=nextInvite){
   act('wave',['Want a tour?','Looking for videos?','Curious about brands?','Want to see my UI work?','Need a writer?','Have a project in mind?'][question++%6])
   nextInvite=clock+6.5;span=3.3;return
  }
  if(justArrived&&!inFiles&&right-left>22){justArrived=false;lastAction="walk";act("walk");return}
  const list=['look','wave','stretch','hop','dance']
  if(!inFiles&&right-left>30)list.push('walk','walk','walk','walk','walk','walk')
  lastAction=choose(list.filter(a=>a!==lastAction));act(lastAction)
 }
 function reactTo(kind){
  if(!active||quiet.matches)return
  if(kind==='open')act('wave','Take a look!')
  else if(kind==='view')act('nod','Here it is!')
  else if(kind==='close')act('nod','Got it!')
  else if(kind==='hello')act(choose(['wave','hop','dance']),choose(['Hey there!',"Hi, I’m Lakshay!",'Hello!']))
  else act('nod',choose(['Hey!','Hi!','Hello!']))
 }
 const weights={}
 function pose(dt){
  let t=clock-start,pi=Math.PI,sin=Math.sin,abs=Math.abs
  if(clock>talking+1.65&&bubble.textContent)say('')
  if(!answers.hidden)return
  if(!quiet.matches&&t>span){next();t=0}
  const blend=1-Math.exp(-dt*10),w=quiet.matches?0:Math.min(1,t*4,(span-t)*4)
  const amount=n=>{weights[n]=(weights[n]||0)+((mode===n?w:0)-(weights[n]||0))*(quiet.matches?1:1-Math.exp(-dt*19));return weights[n]}
  let moving=mode==='walk'&&!quiet.matches&&right>left
  if(moving){
   const speed=host.offsetHeight*.90,step=Math.min(abs(target-x),speed*dt*Math.min(1,t*4))
   x+=heading*step;cycle+=step/host.offsetHeight*14.4
   if(abs(target-x)<.15){act('look');moving=false;t=0}
  }
  walk+=((moving?1:0)-walk)*blend
  const wave=amount('wave'),dance=amount('dance'),nod=amount('nod'),stretch=amount('stretch')
  const hop=amount('hop')*Math.max(0,sin(t*6.5)),sway=dance*sin(t*8)
  host.style.transform='translate3d('+x+'px,0,0) translateX(-50%)'
  if(!renderer)return
  glanceX+=(aimX-glanceX)*blend;glanceY+=(aimY-glanceY)*blend
  const idle=quiet.matches?0:sin(clock*3.4)
  yaw+=((moving?heading*1.23:.13+glanceX*.24+sway*.44)-yaw)*blend
  hips.rotation.y=yaw;hips.position.y=.84+.224*hop+.063*abs(sin(cycle))*walk+.051*abs(sway)
  body.position.y=.012*idle;body.rotation.z=sway*.175+.034*walk*sin(cycle)
  body.rotation.x=.08*walk+.05*nod*sin(t*8)
  head.rotation.set(glanceY*.125+.02*idle+nod*.16*sin(t*8),glanceX*.33*(1-.9*walk)-yaw*.18+amount('look')*.46*sin(t*3),wave*.079-sway*.15)
  if(clock>nextBlink+.15)nextBlink=clock+rand(2.2,4.8)
  for(let eye of eyes)eye.scale.y=clock>nextBlink?Math.max(.06,1-sin((clock-nextBlink)*pi/.15)):1
  for(let b of brows)b.position.y=.154+.048*wave+.042*hop
  mouth.scale.y=clock<talking?.55+1.43*abs(sin(clock*13.5)):.67+.32*hop
  mouth.scale.x=clock<talking?.87+.105*sin(clock*14):1
  for(let {arm,elbow,s} of arms){
   const hi=s===1?wave:0
   arm.rotation.z=s*(.2+hi*(1.95+.30*sin(t*12))+2.33*stretch+hop*.98+dance*(1.34+s*.67*sin(t*8)))
   arm.rotation.x=.18-s*.64*sin(cycle)*walk
   elbow.rotation.z=s*(hi*.61+stretch*.25+dance*.36)
   elbow.rotation.x=-.42-.39*walk-.12*idle
  }
  for(let {thigh,shin,shoe,s} of legs){
   const kick=s*sin(cycle)*walk,bend=.52*Math.max(0,s*Math.cos(cycle))*walk+.32*hop
   thigh.rotation.x=.55*kick-bend*.65;shin.rotation.x=bend
   shoe.rotation.x=-(thigh.rotation.x+shin.rotation.x)*.8
  }
  shade.material.opacity=.29-.17*hop
  hips.updateMatrixWorld(true)
  pieces.forEach((m,i)=>batch.setMatrixAt(i,m.matrixWorld))
  batch.instanceMatrix.needsUpdate=true
  renderer.render(scene,camera)
 }
 function tick(now){
  if(!active)return
  const dt=Math.min(.12,(now-prev)/1000)
  if(dt>=.015||quiet.matches){prev=now;clock+=quiet.matches?0:dt;pose(dt)}
  if(!quiet.matches)frame=requestAnimationFrame(tick)
 }
 function layout(){
  cancelAnimationFrame(frame)
  if(dialog.open)returning=true
  guideOpen(false)
  const visible=!$('#snakeGame').open&&document.body.dataset.chapter==='3'&&!document.hidden&&!viewer.open
  let available=0
  if(dialog.open)available=side.clientHeight-side.querySelector("button[data-dir='4']").offsetTop-side.querySelector("button[data-dir='4']").offsetHeight
  const files=dialog.open&&getComputedStyle(side).display!=='flex'&&available>96
  active=visible&&(!dialog.open||files)
  host.hidden=!active
  if(!active){justArrived=true;return}
  if(!ready){build();ready=true}
  if(files!==inFiles){inFiles=files;(files?side:os).append(host);x=0}
  const r={width:dock.offsetWidth,top:dock.offsetTop},small=innerWidth<740,h=files?Math.min(138,available-13):Math.min(150,innerHeight*(small?.111:.174),innerWidth*.238)
  host.style.height=h+'px'
  if(files){
   left=right=side.clientWidth/2;bottom=9
  }else{
   const reach=Math.min(r.width*.438,innerWidth*.5-96)
   left=innerWidth/2-reach;right=innerWidth/2+reach;bottom=innerHeight-r.top-2
   if(small||innerHeight<=590){
    const last=$('#folders [data-dir="5"] span:last-child').getBoundingClientRect()
    if(innerHeight<=590){left=innerWidth*.4;right=innerWidth*.6}else if(last.bottom>r.top-h){left=innerWidth*.5-Math.max(18,(innerWidth/2-last.right)-h*.25);right=innerWidth-left}
   }
  }
  x=Math.min(right,Math.max(left,x||left+(right-left)*.24))
  host.style.bottom=bottom+'px'
  prev=performance.now()-18
  act(quiet.matches?'idle':files?'nod':returning?'hop':'wave',quiet.matches?'':files?'Take a look!':returning?'Welcome back!':'Hey there!')
  button.setAttribute('aria-label',files?'Say hello to Mini Lakshay':'Ask Mini Lakshay')
  button.title=files?'Mini Lakshay':'Ask Mini Lakshay'
  if(!files){
   returning=false;nextInvite=clock+5
   button.setAttribute('aria-controls','answers')
   say('Tap me for a tour')
  }else{button.removeAttribute('aria-controls');button.removeAttribute('aria-expanded')}
  if(quiet.matches){nextBlink=clock+3;walk=0;yaw=.13;glanceX=glanceY=aimX=aimY=0}
  tick(performance.now())
 }
 button.addEventListener('click',()=>{
  if(inFiles)return reactTo('hello')
  act('nod');guideOpen(answers.hidden)
 })
 bubble.addEventListener('click',()=>button.click())
 document.addEventListener('click',e=>{
  if(!active||host.contains(e.target)||e.target.closest("a,input,video"))return
  if(os.contains(e.target)||e.target.closest('#side'))reactTo('click')
 },true)
 document.addEventListener('pointermove',e=>{
  if(!active||quiet.matches)return
  const b=host.getBoundingClientRect()
  aimX=Math.tanh((e.clientX-b.left-b.width/2)/160)
  aimY=Math.tanh((e.clientY-b.top-b.height*.3)/180)
 },{passive:true})
 document.addEventListener('studio-reaction',e=>reactTo(e.detail))
 const listener=new MutationObserver(layout)
 listener.observe(document.body,{attributes:true,attributeFilter:['data-chapter']})
 for(let win of [viewer,dialog,$('#snakeGame')])listener.observe(win,{attributes:true,attributeFilter:['open']})
 new ResizeObserver(layout).observe(side)
 window.addEventListener('resize',layout)
 quiet.addEventListener('change',layout);document.addEventListener('visibilitychange',layout)
 layout()
})()
