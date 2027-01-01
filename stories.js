// Process reel. Each stage opens the corresponding source project.
const features=[
 ['Saajvan','A mark that moves from a small tag to a full packaging system.',3,[
 ['The mark','sage3','The lotus sits inside a fine arch. On a narrow tag the symbol can stand alone.'],
 ['In the hand','sage10','A bag needs to read across a room. A card brings the paper texture into focus.'],
 ['Brand system','sage9','Sage, plum and gold keep each application recognisable.']]],
 ['Atelier by Adi','An identity built around the lines and light of a room.',4,[
 ['First impression','adi1','I paired the wordmark with a quiet interior so the type and architecture share the frame.'],
 ['Colour palette','adi4','The palette draws on stone, wood and the shadows between pieces of furniture.'],
 ['Graphic language','adi6','I used the rhythm of fluted panels, ceiling grids and archways to frame the interiors.']]],
 ['MiniBay','A quick product story for a paid social campaign.',33,[
 ['The offer','video12','The presenter introduces the price in the opening seconds.'],
 ['The edit','video12','Close-ups pair the prints with details about fit and protection.'],
 ['The close','video12','The edit closes on the collection and the store address.']]],
 ['Ounce Organics','A skincare range designed for quick comparisons.',5,[
 ['Product hierarchy','web-oil','The bottle leads. The lavender panel compares the oils.'],
 ['The benefit','web-serum','Each skin concern gets a line beside the serum.'],
 ['How to use','g105','Close-ups show how to apply the product, step by step.']]],
 ['Pike','From sock illustrations to a production-ready tech pack.',18,[
 ['Colour references','p0','The first sheet puts the colour references beside the sock drawing.'],
 ['Construction','p0-2','Close views show where the grip pattern sits in relation to the knit.'],
 ['Tag and hanger','p0-3','The hanger gets a separate drawing so the sampling team can check placement.']]],
 ['Vyomveda','Product graphics and A+ panels for a massage oil.',17,[
 ['Daily routine','v1','Four scenes show where a massage fits into a day, from after work to bedtime.'],
 ['The product','v0','The amber bottle is the first thing to read against the warm backdrop.'],
 ['Application','v6','A hand in the frame establishes scale and shows the oil in use.']]],
 ['PBS','A bag shown at three different viewing distances.',6,[
 ['On the shoulder','g126','A full figure shows how the bag sits when carried.'],
 ['Inside the bag',25,'An overhead arrangement makes the capacity easier to judge.'],
 ['The details','g120','The bag stays centred. Close-ups highlight each feature.']]]
]
// Seven visible destinations, plus an independent shuffled autoplay queue.
const projectRail=document.createElement('div')
projectRail.className='projectRail';projectRail.setAttribute('role','group')
projectRail.setAttribute('aria-label','Featured projects')
const processLogos=['saajvan','atelier','minibay','ounce','pike','vyomveda','pbs']
projectRail.innerHTML=features.map(([name],j)=>'<button type="button" title="'+name+'" aria-label="'+name+'" data-feature="'+j+'"><img alt="" width="256" height="256" src="'+file('selector-'+processLogos[j]+'.png')+'"><b>'+name+'</b></button>').join('')+'<i class="fluidPill" aria-hidden="true"></i>'
$('#process').prepend(projectRail)
let queue=[]
function autoProject(){
 if(!queue.length){
  queue=features.map((_,i)=>i)
  for(let i=queue.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[queue[j],queue[i]]=[queue[i],queue[j]]
  }
  if(queue[0]===feature)queue.push(queue.shift())
 }
 showBrand(queue.shift())
}
function chooseProject(j){
 showBrand(j)
 queue=queue.filter(i=>i!==feature)
}
projectRail.onclick=e=>{const b=e.target.closest('[data-feature]');if(b)chooseProject(+b.dataset.feature)}
projectRail.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 const n=e.key==='Home'?0:e.key==='End'?features.length-1:+e.target.dataset.feature+(e.key==='ArrowLeft'?-1:1)
 chooseProject(n);projectRail.children[feature].focus({preventScroll:true})
}
const two=n=>String(n).padStart(2,'0')
let feature=0,frame=0,paused=noMotion(),inProcess=false,elapsed=0,clockLast=0
const playControl=$('#brandPause')
$('#brandPrev').innerHTML=ic('back')
$('#brandNext').innerHTML=ic('next')
function refreshPlayback(){
 playControl.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
 playControl.innerHTML=paused?ic('play'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>'
}
function reveal(el){
 if(!noMotion())gsap.fromTo(el,{opacity:.22,y:8},{opacity:1,y:0,duration:.38,ease:'power2.out',overwrite:true,clearProps:'opacity,transform'})
}
// Keep the glass, stand and click target in place. Only the screen changes.
const panel=$('#stepView'),launch=$('#brandOpen')
panel.innerHTML='<div class="presentation"><button class="workDisplay"><span class="displayPanel"><span class="displayScreen"></span></span><span class="displayStand"></span><span class="displayFoot"></span></button></div><p id="displayCaption"></p>'
const monitorBtn=panel.querySelector('button'),screenSurface=panel.querySelector('.displayScreen'),caption=$('#displayCaption')
const squareKeys=new Set(['web-oil','web-serum','g105','v6','g126','g120'])
const previewTones=['#eee4d5','#f0ebe3','#efe6ee','#ebe8f4','#efefed','#e4ebe1','#e8e6e4']
let clip=null,screenSlide=null
function syncClip(){
 if(!clip)return
 if(!inProcess||paused||document.hidden||dialog.open||overlayOpen())clip.pause()
 else if(clip.paused)clip.play().catch(()=>{})
}
document.addEventListener('visibilitychange',syncClip)
for(const modal of [dialog,quickView])new MutationObserver(syncClip).observe(modal,{attributes:true,attributeFilter:['open']})
function showStep(i){
 frame=i
 const [name,,project,stages]=features[feature]
 const [title,key,copy,id=project]=stages[i]
 const film=portfolio[id][0]===0,label=film?'View film':'View project'
 all('#stepList button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 for(const b of [launch,monitorBtn]){
  b.setAttribute('aria-label',label+' · '+name+' · '+title)
  b.dataset.project=id
  delete b.dataset.sheet;delete b.dataset.frame
  if(id===18)b.dataset.sheet=i
  else if(!film)b.dataset.frame=key
 }
 launch.innerHTML=ic(film?'play':'expand')+label
 if(clip){clip.pause();clip=null}
 const split=film||squareKeys.has(key)
 const slide=document.createElement('span')
 slide.className='canvasSlide '+(film?'mobileLayout':split?'squareLayout':'wideLayout')
 slide.style.setProperty('--paper',previewTones[feature])
 let media=art(key)
 if(film){
  media='<span class="phoneStage"><span class="handset"><i class="sideSwitch"></i><i class="volumeSwitch"></i><span class="deviceGlass"><video muted playsinline loop disablepictureinpicture preload="metadata" aria-hidden="true"></video></span></span></span>'
 }
 const text='<span class="insideCopy"><span class="screenBrand">'+name+'</span><em>'+title+'</em><span class="screenBody">'+copy+'</span></span>'
 slide.innerHTML=split?media+text:media
 caption.textContent=split?'':copy
 if(split){
  monitorBtn.removeAttribute('aria-label')
  monitorBtn.setAttribute('aria-description',label)
 }else monitorBtn.setAttribute('aria-description',copy)
 screenSurface.append(slide)
 if(film){
  clip=slide.querySelector('video')
  clip.muted=true
  clip.poster=file(key+'.jpg')
  clip.src=file(portfolio[id][4][0]+'.mp4')
  const start=id===33?[4.8,18,35][i]:.62
  clip.currentTime=start
  syncClip()
 }
 const last=screenSlide
 screenSlide=slide
 if(last){
  if(noMotion()||!inProcess)last.remove()
  else{
   const fades=slide.animate([{opacity:0,transform:'scale(1.018)'},{opacity:1,transform:'scale(1)'}],{duration:410,easing:'cubic-bezier(.22,.61,.36,1)'})
   fades.finished.then(()=>last.remove(),()=>last.remove())
  }
 }
 if(!split)reveal(caption)
}
function showBrand(n){
 feature=(n+features.length)%features.length
 Array.from(projectRail.querySelectorAll('button')).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===feature)))
 moveLens(projectRail,projectRail.children[feature])
 const [name,description,,steps]=features[feature]
 $('#brandCopy').innerHTML='<h2>'+name+'</h2><p>'+description+'</p>'
 $('#stepList').innerHTML=steps.map(([t],i)=>'<button data-step="'+i+'"><span>'+two(i+1)+'</span>'+t+'</button>').join('')
 reveal($('#brandCopy'));showStep(0);elapsed=0
}
function shiftBrand(d){chooseProject(feature+d)}
$('#brandNext').onclick=()=>shiftBrand(1)
$('#brandPrev').onclick=()=>shiftBrand(-1)
playControl.onclick=()=>{paused=!paused;refreshPlayback();syncClip()}
$('#stepList').onclick=e=>{const b=e.target.closest('button');if(b){elapsed=0;const f=features[feature];paused=noMotion()||portfolio[f[3][+b.dataset.step][3]??f[2]][0]!==0;refreshPlayback();showStep(+b.dataset.step)}}
function watchReel(current){
 if(!inProcess&&current===5)elapsed=0
 inProcess=current===5;syncClip()
 clockLast=performance.now()
}
function tickReel(){
 const t=performance.now(),diff=t-clockLast
 clockLast=t
 if(!inProcess||paused||document.hidden||dialog.open||overlayOpen()||projectRail.querySelector(':focus-visible')||$('#brandOpen').matches(':focus,:hover')||$('#stepView').matches(':focus-within')||$('#stepList').matches(':focus-within'))return
 elapsed+=Math.max(0,diff)
 if(elapsed>=4000)autoProject()

}
gsap.ticker.add(tickReel)
refreshPlayback();showBrand(0);watchLens(projectRail);queue=features.map((_,i)=>i).slice(1).reverse()
for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',e=>{if(e.matches){paused=true;refreshPlayback();syncClip()}})

const chapterBtn=$('#chapters')
function menu(open){
 chapterBtn.setAttribute('aria-expanded',open)
 $('header').classList.toggle('expanded',open)
 if(open)reveal($('nav'))
}
chapterBtn.onclick=()=>menu(chapterBtn.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!chapterBtn.contains(e.target))menu(false)})
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header').classList.contains('expanded')){menu(false);chapterBtn.focus()}})

