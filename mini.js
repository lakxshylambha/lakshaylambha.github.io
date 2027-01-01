// Draw the figure as one continuous illustration. The face and shoulder share
// the same fixed outline. Only the gaze, eyelids, wrist and forearm move.
;(()=>{
 const stand=$('#contactDoodle')
 stand.innerHTML=`<svg viewBox="0 0 360 154" xmlns="http://www.w3.org/2000/svg" class="inkScene">
 <defs>
  <filter id="inkEdge" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
   <feMorphology in="SourceAlpha" operator="dilate" radius="1.8" result="rim"/>
   <feFlood flood-color="#faf8f3" result="edge"/>
   <feComposite in="edge" in2="rim" operator="in" result="outline"/>
   <feMerge><feMergeNode in="outline"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <g id="lowShoe" stroke-width="3">
   <path d="M-7 1L-9-12Q-4-18 1-13L10-6 25-5Q32-4 33 4L32 7H-7Z"/>
   <path d="M-6 2Q10 3 32 2M10-6 8-2M16-6 14-2" fill="none" stroke-width="2.2"/>
   <path d="M-4-9 2-6" stroke="#5686dd" stroke-width="3.8"/>
  </g>
 </defs>
 <g fill="#fffdf8" stroke="#121418" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round" filter="url(#inkEdge)">
  <!-- Resting elbow and the hand that waves. -->
  <path d="M139 87Q107 88 81 106L86 113 149 103Z"/>
  <g id="helloHand">
   <path d="M86 113Q56 115 36 108L38 100Q57 104 84 103Q94 106 86 113Z"/>
   <path d="M39 101 33 96Q30 92 28 94Q26 96 29 99L18 94Q14 93 14 96L23 101 12 99Q8 100 11 103L22 106 13 106Q11 109 15 110L25 111 20 113Q19 116 24 116Q34 115 39 108Z" stroke-width="2.6"/>
   <path d="M42 102 41 109" stroke="#527dce"/>
  </g>
  <!-- Bent knees and separate shoes. -->
  <path fill="#292c31" d="M205 85Q232 76 253 73L267 28 281 31Q277 69 269 88L219 108Z"/>
  <path d="M267 39 268 25 281 26 279 42Z"/>
  <use href="#lowShoe" transform="translate(274 24) rotate(-17)"/>
  <path fill="#17191d" d="M191 76Q211 73 226 85L281 94Q297 73 309 53L323 60Q313 91 293 112Q265 116 186 112Z"/>
  <path stroke="#61656a" stroke-width="1.9" fill="none" d="M216 98Q255 104 286 104L309 72"/>
  <path d="M304 62 313 48 327 54 319 71Z"/>
  <use href="#lowShoe" transform="translate(321 52) rotate(16)"/>
  <!-- Loose, white crew neck and folded sleeve. -->
  <path d="M111 76Q126 62 146 66Q178 70 206 78L201 113Q165 114 124 110L111 96Z"/>
  <path d="M200 79 195 112M184 107 191 103" stroke-width="2.2"/>
  <path d="M150 81h8m-4-4v8m-3-7 6 6m0-6-6 6" stroke-width="2"/>
  <!-- Rounded face with a swept fringe. -->
  <path d="M84 47Q89 25 117 32Q140 37 136 61Q145 57 145 66Q144 73 135 73Q127 94 103 87Q84 83 84 62Z"/>
  <path fill="#17191d" d="M85 65Q74 58 78 42L69 32 84 34 80 22 96 27Q106 13 125 21L121 26Q148 25 138 58L132 65 126 45Q113 50 108 38Q101 51 87 48Z"/>
  <path stroke="#777b83" stroke-width="2.1" fill="none" d="M99 33Q109 25 115 26M125 33Q132 35 132 41"/>
  <g id="brows8" fill="none" stroke-width="3.1"><path d="M91 56 99 54M111 54Q116 52 121 55"/></g>
  <g id="gaze8"><g id="eyes8" fill="#14161b" stroke="none"><ellipse cx="96" cy="63" rx="2.9" ry="4.6"/><ellipse cx="116" cy="62" rx="2.9" ry="4.6"/></g></g>
  <path d="M105 65 103 70 107 70M100 75Q108 81 117 72" fill="none" stroke-width="2.6"/>
  <path d="M95 76 96 78M99 81l1 1M105 83v1M112 83l1-1M118 80l1-2M123 76l1-2M127 71l1-2" stroke-width="1.8"/>
  <!-- Hand and pencil hang just over the top of the message box. -->
  <path d="M126 93Q126 83 137 84Q150 86 154 105L132 113Z"/>
  <path d="M134 113 146 137 157 132 152 106Z"/>
  <path d="M142 129 155 124" stroke-width="5"/>
  <g id="pencilHand8">
   <path fill="#568de8" d="M133 143 173 125 176 131 137 149 127 149Z" stroke-width="2.4"/>
   <path d="M128 149 135 144 137 149Z" stroke-width="1.4"/>
   <path d="M146 135Q148 131 154 130Q161 128 164 136L165 141Q164 145 161 143L158 138 160 144Q159 147 156 145L153 140Q156 147 152 146L146 140Z" stroke-width="2.6"/>
  </g>
 </g>
 </svg>`
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 // A planar Three.js rig drawn as vectors to keep the linework crisp at all DPIs.
 function joint(selector,cx=0,cy=0){
  const node=new THREE.Object3D(),pivot=new THREE.Object3D(),outline=$(selector)
  node.add(pivot);pivot.position.set(-cx,-cy,0)
  function draw(){
   node.updateMatrixWorld(true)
   const e=pivot.matrixWorld.elements
   outline.setAttribute('transform','matrix('+[e[0],e[1],e[4],e[5],e[12],e[13]].join(' ')+')')
  }
  node.position.set(cx,cy,0)
  return {
   get rotation(){return THREE.MathUtils.radToDeg(node.rotation.z)},
   set rotation(v){node.rotation.z=THREE.MathUtils.degToRad(v);draw()},
   get scaleY(){return node.scale.y},set scaleY(v){node.scale.y=v;draw()},
   get x(){return node.position.x-cx},set x(v){node.position.x=cx+v;draw()},
   get y(){return node.position.y-cy},set y(v){node.position.y=cy+v;draw()}
  }
 }
 const wave=joint('#helloHand',84,108),gaze=joint('#gaze8'),brows=joint('#brows8')
 const eyes=joint('#eyes8',106,63),wrist=joint('#pencilHand8',150,134)
 const blink=gsap.timeline({paused:true,repeat:-1,repeatDelay:3.7})
 blink.to(eyes,{scaleY:.05,duration:.09},.9).to(eyes,{scaleY:1,duration:.14})
 const write=gsap.to(wrist,{rotation:8,duration:.16,ease:'sine.inOut',repeat:-1,yoyo:true,paused:true})
 let active=false,stopPen,lookTimer
 function hello(){
  if(quiet.matches||!active)return
  gsap.to(wave,{keyframes:[{rotation:53,duration:.32},{rotation:40,duration:.16},{rotation:59,duration:.19},{rotation:43,duration:.16},{rotation:55,duration:.17},{rotation:0,duration:.48}],overwrite:true,ease:'none'})
 }
 function update(){
  active=document.body.dataset.chapter==='8'&&!document.hidden&&!quiet.matches
  if(active){blink.restart();hello()}
  else{clearTimeout(lookTimer);blink.pause(0);gsap.killTweensOf(brows);gsap.set(brows,{y:0});write.pause(0);gsap.killTweensOf(wave);gsap.set(wave,{rotation:0});gsap.set(gaze,{x:0,y:0})}
 }
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-chapter']})
 quiet.addEventListener('change',update)
 document.addEventListener('visibilitychange',update)
 const xTo=gsap.quickTo(gaze,'x',{duration:.3}),yTo=gsap.quickTo(gaze,'y',{duration:.3})
 window.addEventListener('pointermove',e=>{
  if(!active||composer.classList.contains('writing'))return
  const b=stand.getBoundingClientRect()
  xTo(3.3*Math.tanh((e.clientX-b.left-b.width*.3)/160))
  yTo(2.4*Math.tanh((e.clientY-b.top-b.height*.4)/110))
 },{passive:true})
 message.addEventListener('input',()=>{
  if(!active)return
  xTo(2);yTo(3);write.play()
  clearTimeout(stopPen);stopPen=setTimeout(()=>write.pause(0),570)
 })
 $('#samples').addEventListener('click',()=>{
  if(!active)return
  gsap.fromTo(brows,{y:0},{y:-3,duration:.18,yoyo:true,repeat:1,overwrite:true})
  yTo(2.8);clearTimeout(lookTimer);lookTimer=setTimeout(()=>yTo(0),680)
 })
 for(const id of ['#gmail','#email','#copyBrief'])$(id).addEventListener('click',hello)
 update()
})()
