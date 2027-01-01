// The console and lab share one footprint, with no scroll interception.
function creativeLab(deck,detail,restore){
 const modes=[
  ['AI Films','film','I break a script into shots, direct each camera move and cut the strongest takes into a single sequence.','Higgsfield · Seedance · Google Flow'],
  ['AI Visuals','design','I explore a product in different settings, then refine the composition, shadows and type for a campaign.','Midjourney · Photoshop · Canva'],
  ['AI Characters','person','I build a character sheet with front, side and three-quarter views. I check the face and wardrobe against it as the scene changes.','Google Flow · Higgsfield · Seedance'],
  ['AI Development','code','I take a layout from wireframe to working prototype and test how it responds to a mouse, keyboard and touch.','Claude Code · Codex'],
  ['AI Workflows','grid','I turn a brief into a reusable shot plan, organise variations and automate file preparation for the edit.','ChatGPT · Gemini · Claude Code']
 ]
 const symbols={person:'M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0M6 19a6 5 0 0 1 12 0M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'}
 const unit=deck.querySelector('.unit'),lab=document.createElement('div')
 const coords=[[50,13],[84,39],[72,80],[28,80],[16,39]]
 const icon=k=>symbols[k]?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[k]+'"/></svg>':ic(k)
 lab.id='aiLab';lab.inert=true;lab.setAttribute('role','group');lab.setAttribute('aria-label','Creative Lab')
 lab.innerHTML='<canvas aria-hidden="true"></canvas>'+modes.map(([name,k],i)=>'<button class="aiNode" style="left:'+coords[i][0]+'%;top:'+coords[i][1]+'%"><span>'+icon(k)+'</span><b>'+name+'</b></button>').join('')
 deck.append(lab)
 const ctx=lab.querySelector('canvas').getContext('2d'),buttons=[...lab.querySelectorAll('button')]
 const strip=document.createElement('canvas')
 strip.setAttribute('aria-hidden','true');unit.querySelector('.etch').append(strip)
 const line=strip.getContext('2d'),motion=matchMedia('(prefers-reduced-motion:reduce)')
 let opened=false,index=0,hover=-1,tool=0,frame=0,clock=0,last=0,turn=0,target=0
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 const stars=Array.from({length:900},(_,i)=>{
  const y=1-2*(i+.5)/900,a=i*2.399963,r=Math.sqrt(1-y*y)
  return [r*cos(a),y,r*sin(a)]
 })
 function fit(c){
  const el=c.canvas,k=Math.min(2,devicePixelRatio||1),w=el.clientWidth,h=el.clientHeight
  if(!w||!h)return
  if(el.width!==Math.round(w*k)||el.height!==Math.round(h*k)){el.width=Math.round(w*k);el.height=Math.round(h*k)}
  c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,w,h)
  return [w,h]
 }
 function network(c,w,h,t){
  c.fillStyle='#c9e6ff';c.strokeStyle='#afceff';c.lineWidth=.8
  let prior=[]
  for(let i=0;i<=16;i++){
   const x=w*i/16,y=h*(.5+.26*sin(i*1.24+t+tool)+.15*cos(i*.7-t))
   for(let [a,b] of prior.slice(-2)){
    c.globalAlpha=.35;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()
   }
   c.globalAlpha=.75;c.beginPath();c.arc(x,y,i%3?1.15:1.9,0,tau);c.fill()
   prior.push([x,y])
  }
  c.globalAlpha=1
 }
 function core(c,w,h,t){
  let x=w*.5,y=h*.49,r=Math.min(w,h)*.165,sel=hover<0?index:hover
  const pale=document.body.classList.contains('day'),rgb=pale?'35,76,128':'185,218,255'
  const tint=a=>'rgba('+rgb+','+a+')'
  const bloom=c.createRadialGradient(x,y,0,x,y,r*2)
  bloom.addColorStop(0,tint(.28));bloom.addColorStop(.45,tint(.1));bloom.addColorStop(1,tint(0))
  c.fillStyle=bloom;c.fillRect(0,0,w,h)
  c.lineWidth=1
  for(let k of [1.25,1.36,2.14]){
   c.beginPath();c.arc(x,y,r*k,0,tau);c.strokeStyle=tint(.18);c.stroke()
  }
  for(let [i,[u,v]] of coords.entries()){
   let a=u*w/100,b=v*h/100-w*.018,on=sel===i
   c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=tint(on?.55:.15);c.stroke()
   if(on)for(let j=0;j<20;j++){
    let f=(t*.46+j*.05)%1
    c.fillStyle=tint(1-f*.85);c.beginPath();c.arc(x+(a-x)*f,y+(b-y)*f,1.5-f,0,tau);c.fill()
   }
  }
  const angle=t*.37+turn,ca=cos(angle),sa=sin(angle)
  c.fillStyle=pale?'#174a89':'#ecf7ff'
  for(const [a,b,z] of stars){
   const d=z*ca+a*sa,px=a*ca-z*sa,py=b*.94-d*.342
   const radius=r*(1+.065*sin(7*py+2*t+sel)+.04*cos(px*9-t*2))
   let dot=w*.0029*(1+.38*d)
   c.globalAlpha=.28+.65*(1+d)*.5
   c.fillRect(x+px*radius,y+py*radius,dot,dot)
  }
  c.globalAlpha=1
 }
 function draw(now){
  frame=0
  if(!deck.classList.contains('aiMode')||document.body.dataset.chapter!=='6'||document.hidden)return
  const quiet=motion.matches
  if(!quiet){
   const dt=Math.min(70,now-last)
   clock+=dt/1000
   turn+=(target-turn)*(1-Math.exp(-dt/185))
  }
  last=now
  const c=opened?ctx:line,size=fit(c)
  if(size)(opened?core:network)(c,...size,clock)
  if(!quiet)frame=requestAnimationFrame(draw)
 }
 function wake(){cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(draw)}
 function choose(i){
  index=(i+buttons.length)%buttons.length;hover=-1
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===index))
  const [name,,copy,tools]=modes[index]
  detail.innerHTML='<h3>'+name+'</h3><p>'+copy+'</p><div class="tagline8">'+tools+'</div><button class="glass launchLab">'+ic('back')+'Back to tools</button>'
  detail.querySelector('button').onclick=close
  softly(detail);wake()
 }
 function reset(){
  opened=false;hover=-1;lab.inert=true;unit.inert=false;deck.classList.remove('inLab');cancelAnimationFrame(frame)
 }
 function close(){reset();restore()}
 buttons.forEach((b,i)=>{
  b.onclick=()=>choose(i)
  b.onfocus=()=>{hover=i;wake()}
  b.onblur=()=>{hover=-1;wake()}
  b.onpointerenter=()=>{hover=i;wake()}
  b.onpointerleave=()=>{hover=-1;wake()}
 })
 lab.onpointermove=e=>{
  const r=lab.getBoundingClientRect()
  target=((e.clientX-r.left)/r.width-.5)*.94
 }
 lab.onpointerleave=()=>{target=0}
 lab.onkeydown=e=>{
  let d=({ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1})[e.key]
  if(d){e.preventDefault();choose(index+d);buttons[index].focus({preventScroll:true})}
 }
 document.addEventListener('keydown',e=>{
  if(opened&&e.key==='Escape'&&document.body.dataset.chapter==='6'&&!document.querySelector('dialog[open]'))close()
 })
 new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['data-chapter','class']})
 new ResizeObserver(wake).observe(deck)
 document.addEventListener('visibilitychange',wake);motion.addEventListener('change',wake)
 return {reset,visible:()=>opened,tune(i){tool=i;wake()},open(i){
  opened=true;unit.inert=true;lab.inert=false;deck.classList.add('inLab')
  choose(i);buttons[index].focus({preventScroll:true})
 }}
}
