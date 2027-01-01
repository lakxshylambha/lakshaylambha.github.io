// Every tab uses one proficiency scale. Shared services inherit the same rating.
const skillGrades={
 'Editing & motion':'Advanced','Creative direction':'Advanced','Brand identity':'Advanced',
 'Product graphics':'Advanced','UI & front end':'Intermediate','Campaign strategy':'Advanced',
 'Copy & ghostwriting':'Intermediate','Commerce':'Advanced','Creative technology':'Advanced',
 'Reporting':'Intermediate','Packaging':'Intermediate'
}
const skillForService={'Film & motion':'Editing & motion',Advertising:'Campaign strategy',
 'Digital design':'UI & front end',Writing:'Copy & ghostwriting'}
const toolkit=[
 ['Software',[
  ['CapCut','Advanced','I shape the first few seconds around the hook, then time the cutaways and captions to the voice.','Pacing · Motion · Captions'],
  ['Canva','Advanced','I build reusable layouts for campaigns, adapting type, product placement and calls to action for each format.','Layout · Templates · Resizing'],
  ['Photoshop','Intermediate','I use masks, selections and tonal adjustments to place a product in a scene and match the light.','Compositing · Masks · Colour'],
  ['Illustrator','Intermediate','I draw vector marks and prepare variations for labels, packaging and technical sheets.','Vector paths · Type · Print'],
  ['Premiere Pro','Basic','I organise footage, trim sequences, balance dialogue and export a first cut for review.','Assembly · Audio · Export']
 ]],
 ['Creative',[
  ['Editing & motion','film','I use movement and rhythm to direct attention, from the opening shot to the final frame.','Cutting · Transitions · Titles'],
  ['Creative direction','explore','I plan a shoot around the story, then turn that idea into a shot list and a sequence the crew can follow.','Concept · Storyboard · Shoot'],
  ['Brand identity','brand','I develop a visual language that works at the scale of a small label and a full campaign.','Logo · Colour · Typography'],
  ['Product graphics','design','I decide what shoppers need to see first and organise the details around that decision.','Hierarchy · Packshots · Layout'],
  ['UI & front end','ui','I design and prototype screens, including what happens when someone taps, changes a selection or goes back.','Wireframes · UI · Interaction']
 ]],
 ['Marketing',[
  ['Campaign strategy','explore','I plan content around an audience, test different hooks and compare saves, follows and shares.','Planning · Testing · Reach'],
  ['Copy & ghostwriting','note','I shape scripts, product copy and founder posts around the way each brand speaks.','Voice · Scripts · Headlines'],
  ['Commerce','grid','I turn buying questions into product pages that explain size, usage and differences between variants.','Amazon A+ · Listings · Ads'],
  ['Creative technology','lamp','I use visual references, camera direction and lighting notes to explore ideas before a shoot.','Briefs · Look development · AI'],
  ['Reporting','pc','I use spreadsheets to compare performance and decide which ideas deserve another round.','Excel · Reach · Audience growth']
 ]],
 ['AI Studio',[
 [
  "Claude Code",
  "Advanced",
  "I use Claude Code to turn interface ideas into components and refine how they behave at different screen sizes.",
  "Front end · Components · Refactoring",
  "claude",
  3
 ],
 [
  "Codex",
  "Advanced",
  "I build interactive prototypes with Codex, then check details like scroll timing and keyboard controls in the browser.",
  "Creative coding · Prototypes · Testing",
  "codex",
  3
 ],
 [
  "Higgsfield",
  "Advanced",
  "I explore camera moves for product shots and compare how each angle reveals the shape of the object.",
  "Camera direction · Product films",
  "higgsfield",
  0
 ],
 [
  "Seedance",
  "Advanced",
  "I plan what changes between two frames, then direct the movement of the subject and the camera.",
  "Motion studies · Shot continuity",
  "seed",
  0
 ],
 [
  "Google Flow",
  "Advanced",
  "I build a scene around a visual reference and check that light, framing and character details carry across cuts.",
  "Scene direction · Character continuity",
  "flow",
  2
 ],
 [
  "ChatGPT",
  "Advanced",
  "I develop creative briefs, test opening lines and turn the strongest idea into a shot list.",
  "Concepts · Scripts · Shot planning",
  "openai",
  4
 ],
 [
  "Gemini",
  "Advanced",
  "I organise visual references and compare creative routes against a brief before choosing one to develop.",
  "Research · Visual analysis · Planning",
  "gemini",
  4
 ],
 [
  "Midjourney",
  "Intermediate",
  "I use lighting, materials and composition to explore a visual direction before committing to a campaign image.",
  "Art direction · Reference frames",
  "midjourney",
  1
 ]
]],
 ['Services',[
  ['Brand identity','brand','A wordmark, colour palette, type system and practical guidelines for your brand.','Identity · Guidelines · Art direction'],
  ['Film & motion','film','Short edits for paid social, brand films and launch videos, with titles, transitions and captions.','Editing · Motion · Creative direction'],
  ['Advertising','explore','Campaign concepts and creative variations built around your offer and audience.','Concepts · Ad design · Variations'],
  ['Packaging','design','Product labels, carton layouts and technical sheets prepared for your production team.','Labels · Cartons · Tech packs'],
  ['Digital design','ui','Landing pages, responsive interfaces and interactive front-end prototypes.','UI/UX · Prototypes · Front end'],
  ['Writing','note','Scripts, campaign lines, landing page copy and ghostwritten posts in your voice.','Scripts · Copy · Ghostwriting']
 ]]
]
function softly(el){
 if(noMotion())return
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:250,easing:'ease-out'})
}
;(()=>{
 const tabs=$('#skillTabs'),deck=$('#consoleFace'),detail=$('#skillDetail')
 const logos=['<img alt="" src="'+file('capcut.png')+'" class="capcutMark">','<em>C</em>','Ps','Ai','Pr']
 const shortNames=[[],['Motion','Direction','Identity','Product','UI'],['Strategy','Copy','Commerce','AI','Reports'],[],['Brand','Film','Ads','Packs','Digital','Writing']]
 const appNames=['CapCut','Canva','Photoshop','Illustrator','Premiere']
 let mode=0,selected=0,drag=null,skipClick=false
 tabs.innerHTML='<i class="fluidPill"></i>'+toolkit.map(([name],i)=>'<button data-tab="'+i+'">'+name+'</button>').join('')
 deck.innerHTML='<div class="unit"><i class="rivet"></i><i class="rivet"></i><i class="rivet"></i><i class="rivet"></i><div class="etch"><b>LL<sup>✳</sup></b><span>Creative console</span><i></i></div><div class="padBank"></div><div class="lowerDeck"><div class="instrument"><div class="meter" aria-hidden="true"></div><button class="encoder" aria-label="Select next skill. Drag or use arrow keys to change selection."><i></i></button></div><div class="consoleRight"><div class="readout8" role="status" aria-live="polite" aria-atomic="true"><small></small><strong></strong><div></div></div><div class="transport8"><button aria-label="Previous skill">'+ic('back')+'</button><button aria-label="Next skill">'+ic('next')+'</button></div></div></div></div>'
 const bank=$('.padBank'),rotor=$('.encoder i'),meter=$('.meter'),readout=$('.readout8')
 const lab=creativeLab(deck,detail,()=>{pick(selected);detail.querySelector('.launchLab').focus({preventScroll:true})})
 const ticks=Array.from({length:41},(_,k)=>{
  const b=document.createElement('i');b.style.rotate=(-122+k*6.1)+'deg';meter.append(b);return b
 })
 function pick(index){
  const rows=toolkit[mode][1]
  selected=((index%rows.length)+rows.length)%rows.length
  const [name,entry,description,tags]=rows[selected]
  const level=mode&&mode!==3?skillGrades[skillForService[name]||name]:entry
  const pos=({Basic:.15,Intermediate:.5,Advanced:.92})[level]
  Array.from(bank.children).forEach((el,i)=>el.setAttribute('aria-pressed',i===selected))
  rotor.style.transform='rotate('+(-122+244*pos)+'deg)'
  ticks.forEach((b,k)=>b.classList.toggle('lit',k<=Math.round(pos*40)))
  readout.querySelector('small').textContent='Proficiency'
  readout.querySelector('strong').textContent=level
  readout.querySelector('div').innerHTML=Array.from({length:3},(_,j)=>'<i class="'+((j<['Basic','Intermediate','Advanced'].indexOf(level)+1)?'lit':'')+'"></i>').join('')
  detail.innerHTML='<h3>'+name+'</h3><p>'+description+'</p><div class="tagline8">'+tags+'</div>'+(mode===3?'<button type="button" class="glass launchLab" aria-controls="aiLab">'+ic('explore')+'Open Creative Lab</button>':mode===4?'<button class="glass serviceContact" data-go="8">Let’s talk '+ic('chat')+'</button>':'')
  if(mode===3){
   lab.tune(selected)
   detail.querySelector('.launchLab').onclick=()=>lab.open(rows[selected][5])
  }
  softly(detail)
 }
 function tab(i){
  lab.reset()
  mode=i
  deck.classList.toggle('aiMode',i===3)
  deck.querySelector('.etch span').textContent=i===3?'AI Studio':'Creative console'
  all('#skillTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  moveLens(tabs,tabs.querySelector('[aria-pressed=true]'))
  bank.innerHTML=i===3?toolkit[i][1].map(([name,,,,key],j)=>{
   const mark=aiMarks[key]||'<img src="'+file('ai-'+key+'.png')+'" alt="">'
   return '<button class="padKey" data-tool="'+j+'" aria-label="'+name+'"><span aria-hidden="true">'+mark+'</span><small>'+name+'</small></button>'
  }).join(''):toolkit[i][1].map(([name,icon],j)=>'<button class="padKey" title="'+name+'" data-tool="'+j+'"><span aria-hidden="true">'+(mode?ic(icon):logos[j])+'</span><small>'+(mode?shortNames[i][j]:appNames[j])+'</small></button>').join('')
  pick(0)
 }
 tabs.onclick=e=>{const b=e.target.closest('[data-tab]');if(b)tab(+b.dataset.tab)}
 bank.onclick=e=>{const b=e.target.closest('[data-tool]');if(b)pick(+b.dataset.tool)}
 all('.transport8 button').forEach((b,i)=>b.onclick=()=>pick(selected+(i?1:-1)))
 const dial=$('.encoder')
 dial.onclick=e=>{if(!skipClick||!e.detail)pick(selected+1);skipClick=false}
 dial.onpointerdown=e=>{skipClick=false;drag={at:e.clientX-e.clientY,n:selected};dial.setPointerCapture(e.pointerId)}
 dial.onpointermove=e=>{
  if(!drag)return
  const steps=Math.round((e.clientX-e.clientY-drag.at)/Math.max(20,dial.offsetWidth*.32))
  if(steps!==drag.steps&& (steps||skipClick)){skipClick=true;drag.steps=steps;pick(drag.n+steps)}
 }
 dial.onlostpointercapture=dial.onpointercancel=()=>drag=null
 deck.onkeydown=e=>{
  if(lab.visible())return
  const dir=({ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1})[e.key]
  if(dir){e.preventDefault();pick(selected+dir);if(e.target.closest('.padKey'))bank.children[selected].focus({preventScroll:true})}
 }
 tabs.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return
  e.preventDefault();tab((mode+(e.key==='ArrowLeft'?-1:1)+toolkit.length)%toolkit.length);tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 deck.onpointermove=e=>{
  if(noMotion())return
  const r=deck.getBoundingClientRect()
  deck.style.setProperty('--light',100*(e.clientX-r.left)/r.width+'%')
 }
 tab(0);watchLens(tabs)
})()
