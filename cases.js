const briefs4=[
 null,
 null,
 null,
 ['Keep the identity recognisable on a tag, a box and a shopping bag.','The arch and lotus can travel alone. Plum, sage and a restrained gold accent tie the materials together.'],
 ['Give a furniture brand a recognisable signature without competing with the rooms.','Match the type to the architectural lines. A handwritten detail softens the wordmark.'],
 ['Make different formulations easy to tell apart at shopping speed.','One colour family per product. Pair the pack with a single use case before introducing the comparisons.'],
 ['Show capacity and styling in the same collection.','Move from a figure carrying the bag to a measured flat lay, then back to colour variants.'],
 ['Explain a technical display to a first-time buyer.','Show the monitor in a familiar room before isolating the readings and sensor components.'],
 ['Fit product recognition, benefits and instructions on a curved label.','Follow the shoulder of the bottle with a sweep of blue. Keep the main claim and three icons on a level baseline.'],
 ['Keep the name and bowl together when a flat sheet folds into a box.','Use a red field across the panels, with gold dividers to mark changes in the reading order.'],
 ["Make it easy to compare four coffees.","Lead with one bag and keep three alternatives in view."],
 ["Help hikers decide whether this route fits their trip.","Pair a panoramic view with four facts about the climb."],
 ["Show what the sampler does in one glance.","Connect the hardware to the listening controls with orange accents."],
 ['Separate a momentary spike in attention from longer-term audience growth.','Report account growth, the giveaway and the festival as distinct outcomes.'],
 ['Give two different audiences a reason to stop scrolling.','A casting call speaks to creators directly. A question about reviews addresses marketplace sellers.'],
 ["Describe the flavour without specialist coffee terms.","Give the reader a familiar taste and one way to try it."],
 null,
 ['Explain a massage oil across a set of product images.','Introduce the bottle, then use lifestyle photos, close-ups and ingredient callouts to answer one question per panel.'],
 ['Turn six sock concepts into instructions for sampling.','Use the same view order and drawing scale so placement decisions are easy to compare.'],
 ["Explain how a single customer question changed the product.","Let the founder admit a mistake before explaining the fix."],
 ["Demonstrate sampling in fifteen seconds.","Record three everyday sounds and play them back together."],
]
const rays={
 3:['sage3',[69,40,'Symbol','The nested arch and lotus can stand alone on tags.'],[69,57,'Wordmark','Widely spaced capitals give the emblem a stable base.'],[17,27,'Hierarchy','The reference notes sit apart from the artwork.']],
 4:['adi1',[26,47,'Image','The furniture and window light set the material palette.'],[75,50,'Typography','Straight capitals echo the horizontal shelves.'],[53,64,'Space','The shift from room to paper gives the eye a pause.']],
 5:['web-oil',[48,5,'Headline','White on black puts the buying question first.'],[36,29,'Product','The larger bottle breaks the top edge of the lavender panel.'],[35,68,'Colour','The pack colour repeats in the feature rows to connect claims to the product.'],[76,49,'Comparison','A smaller bottle and neutral lines keep the alternative secondary.']],
 6:['g126',[46,9,'Opening line','The headline is short enough to sit above the figure.'],[55,55,'Scale','The shoulder and hand make the size of the bag easier to judge.'],[22,38,'Details','Small circular crops isolate the hardware and finish.']],
 7:['web-air',[50,10,'Reading order','Two centred lines establish the use case.'],[48,65,'Product','The monitor bridges the desk and the illustrated rooms.'],[81,46,'Context','A home and a workspace show two settings at a glance.']],
 8:['clean2',[56,31,'Brand','The red mark separates from the blue sweep.'],[50,48,'Hierarchy','The largest English line names the cleaning task.'],[29,66,'Benefits','Three icons divide the remaining space into a quick scan.']],
 9:['makhana1',[62,54,'Front panel','The bowl anchors the centre of the carton.'],[40,55,'Back panel','Small print stays together away from the main illustration.'],[50,70,'Folds','Artwork crossing the edges has to meet after assembly.']],
 14:[33,[27,14,'Audience','The small note qualifies the opportunity before the main call.'],[29,49,'Type','Stacked capitals separate the role from the invitation.'],[72,44,'Image','The figure with a camera shows the type of creator the brief needs.'],[18,91,'Action','The lime button repeats the headline colour and finishes the scan.']],
 17:['v6',[47,12,'Promise','The line names the massage experience before the formula.'],[36,54,'Product','The hand gives the bottle scale and connects it to use.'],[79,53,'Benefits','Short callouts keep the practical details clear of the label.']],
 18:['p0',[17,27,'Reference','The first sheet establishes the style and reference colours.'],[50,50,'Drawing','The sock views carry the pattern across the shape.'],[80,70,'Production','The reference details travel with the artwork to sampling.']]
}
let disposeFilm=()=>{}
function attachFilm(i){
 const source=videoByID.get(i),v=$('#content video'),cuts=videoChapter(source),dur=source.frames/30
 const fmt=t=>[Math.floor(t/60),Math.floor(t)%60,Math.floor(t*30+.001)%30].map(n=>String(n).padStart(2,'0')).join(':')
 const editor=document.createElement('div')
 editor.className='editor'
 editor.innerHTML=`<div class="transport"><button aria-label="Previous frame">${ic('back')}</button><button aria-label="Play pause">${ic('play')}</button><button aria-label="Next frame">${ic('next')}</button><output>00:00:00</output><button aria-label="Full screen">${ic('expand')}</button></div>
 <div class="reelTrack"><img alt="" src="${file(source.key+'-strip.jpg')}"><svg viewBox="0 0 960 100" preserveAspectRatio="none" aria-hidden="true"><path stroke-width="2.8" d="${source.wave.map((a,j)=>'M'+(j*4+2)+' '+(50-.46*a)+'v'+(.92*a)).join('')}"/></svg><i></i><input type="range" min="0" max="${source.frames-1}" value="0" step="1" aria-label="Scrub film by frame"></div>
 <div class="cutMarks">${cuts.map(([t,name],j)=>'<button title="'+name+'" aria-label="'+(j+1)+' '+name+' at '+fmt(t)+'" style="left:'+100*t/dur+'%" data-cut="'+j+'">'+(j+1)+'</button>').join('')}</div><p class="cutText"></p>`
 v.after(editor)
 const input=editor.querySelector('input'),buttons=editor.querySelectorAll('.transport button')
 let loop=0,active=-1
 const refresh=()=>{
  const t=v.currentTime
  input.value=Math.floor(t*30+.001)
  editor.querySelector('output').textContent=fmt(t)
  editor.style.setProperty('--at',100*t/dur+'%')
  let j=cuts.reduce((a,[x],k)=>t+.01>=x?k:a,0)
  if(j!==active){
   active=j;editor.querySelector('.cutText').innerHTML='<strong>'+cuts[j][1]+'</strong> · '+cuts[j][2]
   editor.querySelectorAll('[data-cut]').forEach((b,k)=>b.setAttribute('aria-pressed',k===j))
  }
 }
 const jump=t=>{v.pause();v.currentTime=Math.max(0,Math.min(dur-1/30,t));refresh()}
 function tick(){refresh();if(!v.paused)loop=requestAnimationFrame(tick)}
 v.onplay=()=>{buttons[1].innerHTML='<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14" stroke-width="3"/></svg>';tick()}
 v.onpause=()=>{cancelAnimationFrame(loop);buttons[1].innerHTML=ic('play');refresh()}
 v.onseeked=refresh;v.ontimeupdate=refresh
 input.oninput=()=>jump(+input.value/30)
 buttons[0].onclick=()=>jump((Math.floor(v.currentTime*30+.001)-1)/30)
 buttons[1].onclick=()=>v.paused?v.play():v.pause()
 buttons[2].onclick=()=>jump((Math.floor(v.currentTime*30+.001)+1)/30)
 buttons[3].onclick=()=>v.requestFullscreen?v.requestFullscreen():v.webkitEnterFullscreen?.()
 editor.querySelectorAll('[data-cut]').forEach((b,j)=>b.onclick=()=>jump(cuts[j][0]))
 refresh();disposeFilm=()=>{cancelAnimationFrame(loop);v.pause();disposeFilm=()=>{}}
}
function buildCase(i){
 const detail=$('.detail'),notesPanel=detail.querySelector('.notes')
 detail.style.setProperty('--wash',{"0":"#d7b698","1":"#b6abd1","3":"#552539","4":"#b39e88","5":"#b6a9db","6":"#98724b","7":"#98bbcd","8":"#246677","9":"#ae4533","10":"#d9be9d","11":"#b3c9be","12":"#b5bac9","13":"#c4d4e4","14":"#bca3da","15":"#d6c1a5","16":"#75624e","17":"#285d41","18":"#77a4bc","19":"#c1ccbf","20":"#ccd0df","21":"#cf9dc1"}[i]||'#acbfd9')
 if(videoByID.has(i)){attachFilm(i);return}
 notesPanel.insertAdjacentHTML('afterbegin','<div class="caseCopy"><div><small>01 / The challenge</small><p>'+briefs4[i][0]+'</p></div><div><small>02 / Direction</small><p>'+briefs4[i][1]+'</p></div></div>')

 notesPanel.querySelectorAll('.specs small')[1].textContent='Deliverables & format'

 if(!rays[i])return
 const [artKey,...pins]=rays[i],plates=i===8?['Artwork','Cut line']:i===9?['Carton','Front panel','Dieline']:null
 const pane=document.createElement('details')
 pane.className='breakdown'
 pane.innerHTML=`<summary>${ic('design')}Creative X-Ray <span>Design breakdown</span>${ic('next')}</summary>
 <div class="xray"><div class="proof">${art(artKey)}${pins.map(([x,y,title],j)=>'<button data-pin="'+j+'" aria-label="'+(j+1)+' '+title+'" style="left:'+x+'%;top:'+y+'%">'+(j+1)+'</button>').join('')}</div>
 <div class="readout"><small>Design decisions</small>${pins.map(([x,y,title,text],j)=>'<button data-pin="'+j+'"><small>0'+(j+1)+'</small>'+title+'</button><p hidden>'+text+'</p>').join('')}</div></div>`
 const activate=j=>{
  pane.querySelectorAll('[data-pin]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pin===j))
  pane.querySelectorAll('.readout p').forEach((el,k)=>el.hidden=k!==j)
 }
 pane.onclick=e=>{const b=e.target.closest('[data-pin]');if(b)activate(+b.dataset.pin)}
 activate(0)
 if(plates){
  const layer=document.createElement('div')
  layer.className='separate'
  layer.innerHTML=`<label>Production layers <input aria-label="Separate print layers" type="range" value="62" min="0" max="100"></label><div class="prints">${plates.map((label,k)=>'<img alt="'+label+'" src="'+file('plate'+i+k+'.png')+'">').join('')}</div><small>${plates.join(' &nbsp; / &nbsp; ')}</small>`
  const move=()=>{let f=layer.querySelector('input').value/100;layer.querySelectorAll('img').forEach((el,k)=>{let x=(k-(plates.length-1)*.5)*f;el.style.transform='translateX('+x*74+'%) rotateY('+(-f*28)+'deg) translateZ('+x*48+'px) scale('+(1-.30*f)+')'})}
  layer.oninput=move;move();pane.append(layer)
 }
 notesPanel.before(pane)
}


