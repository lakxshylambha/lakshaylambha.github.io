// The three video folders are virtual directories. Every surface points to one media key.
const avatarID=25
const videoByID=new Map()
const videoCategories={6:'AI',7:'Motion Graphics',8:'Video Edits'}
function filmLength(s){
 let n=Math.round(s)
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}
const filmFormat=v=>v.w<v.h?'9:16':v.w/v.h>1.6?'16:9':'4:3'
const videoTitles=[
 [
  "15 August",
  "An Independence Day film moves from archival-style crowd scenes to the everyday choices people make on their phones.",
  "A match cut takes the story from an old photograph to a phone. Warm browns tie the two periods together."
 ],
 [
  "Dates Bliss",
  "A ribbon comes undone to reveal a box of sweets made for Rakhi.",
  "Close shots of the hands carry the unboxing. Splitting a sweet open reveals the filling before the final pack shot."
 ],
 [
  "Atelier by Adi · Sofa layouts",
  "A guide to arranging a living room, from a curved sofa to a full seating plan.",
  "I animated the furniture in plan view and kept the presenter below it so each layout stays visible while he explains it."
 ],
 [
  "Atelier by Adi · AI avatar",
  "I built a presenter from an original AI character sheet and used him to show the scale of a room, from the bathroom vanity to the kitchen counter.",
  "I kept the same character across rooms. Measurement labels sit alongside the fixtures, so viewers can see the dimensions in context."
 ],
 [
  "Atelier by Adi · Duplex tour",
  "A compact floor plan opens up into a tour of a two-bedroom duplex.",
  "I cut between the presenter, plan and interior views so the viewer can place each room before we move upstairs."
 ],
 [
  "Atelier by Adi · Bathroom guide",
  "A presenter compares bathroom fittings through a series of quick examples.",
  "Short reaction shots punctuate the comparisons. Captions bring each new option back into focus."
 ],
 [
  "The sales pitch",
  "A direct-to-camera story about the difference between selling a product and solving a problem.",
  "I moved between live delivery and purple illustrated scenes to give each example its own visual beat."
 ],
 [
  "Account recovery",
  "A walkthrough of the steps for regaining access to an Instagram account.",
  "I gave the phone interface the centre of the frame and paced each screen change around the explanation."
 ],
 [
  "Sanjogg · Introductions",
  "A short story about finding a match, told through a presenter and scenes of family life.",
  "I used cutaways to introduce the people in the story and returned to the presenter before the closing invitation."
 ],
 [
  "Mugdh · Honey",
  "A product animation that builds from one honey jar to a two-pack offer.",
  "The jar changes scale and direction between claims. I held the green offer frame long enough to read both the pack and the price promotion."
 ],
 [
  "Mugdh · New Year",
  "A stack of files, an office exchange and a cut to the kitchen introduce a New Year spot for Mugdh ghee.",
  "I matched the movement of the files to the change of location and brought the product forward in the cooking shots."
 ],
 [
  "MiniBay · Performance ad",
  "A phone case offer moves from the presenter to close-ups of the prints, fit and camera protection.",
  "I timed the price to the opening pitch and paired each feature label with a detail shot before the final website prompt."
 ],
 [
  "The launch conversation",
  "A podcast excerpt on product research, landed cost and pricing.",
  "I switched between speaker angles and used a cost breakdown to hold the numbers on screen while the conversation continued."
 ],
 [
  "Skincare rankings",
  "A running tier list turns a series of skincare recommendations into a visual comparison.",
  "The ranking board stays in the same place across cuts, so each new entry can be compared with earlier picks."
 ],
 [
  "Tripsee · Travel booking",
  "A presenter takes viewers through a travel booking pitch, with quick glimpses of the destinations.",
  "I placed destination footage inside graphic frames and brought the presenter back between locations to keep the pitch moving."
 ],
 [
  "TRQ · 23 June",
  "A presenter introduces The Rising Queen of India through a sequence of fashion and event imagery.",
  "I carried the gold palette from the emblem into the stage shots and returned to the presenter for the invitation."
 ],
 [
  "Ounce Organics · UGC",
  "A sunscreen routine moves from the bathroom mirror into daylight.",
  "I cut on hand movements to connect the product, application and outdoor finish. A purple caption treatment ties the settings together."
 ],
 [
  "SupplaiClub · Sourcing",
  "A short product walkthrough for founders looking for a sourcing agent.",
  "I framed the interface inside a laptop, then cut back to the presenter for the final comment prompt."
 ],
 [
  "Atelier by Adi · Termite protection",
  "A home design explainer shows how a termite protection system fits beneath the floor.",
  "I alternated installation diagrams and presenter shots. Labels identify the pipe and feeder before the finished home appears."
 ]
]
videoFiles.forEach((v,j)=>{
 const id=22+j,[name,description,technique]=videoTitles[j]
 videoByID.set(id,v)
 portfolio[id]=[0,name,videoCategories[v.group],description,[v.key]]
 notes[id]=[v.group===6?'AI direction & video editing':v.group===7?'Motion design & editing':'Video editing',technique,
  filmLength(v.seconds)+' · '+filmFormat(v)+' · 30 fps · Source '+v.w+' × '+v.h]
})
function videoFolderView(){
 return '<div class="dirGrid filmShelves">'+[6,7,8].map(n=>'<button data-dir="'+n+'">'+dossier(n)+'<strong>'+label(n)+'</strong><small>'+sets[n].length+' videos</small></button>').join('')+'</div>'
}
function videoTiles(ids,title='Videos'){
 return mediaFiles(title,ids.map(i=>{
  const v=videoByID.get(i)
  return fileTile(portfolio[i][1],'data-project="'+i+'"',v.key,v)
 }), 'movies')
}
function videoChapter(v){
 const d=v.frames/30
 if(v===videoByID.get(avatarID))return [[1,'Character','The AI presenter introduces the room.'],[7.5,'Scale','The measurement sits next to the fixture.'],[14,'Interiors','The walkthrough moves to the living area.'],[23,'Signature','The Atelier by Adi wordmark closes the video.']]
 return [[.04,'Opening'],[.33,'First third'],[.66,'Second third'],[.92,'Closing frames']].map(([f,n])=>[f*d,n,filmLength(d*f)+' of '+filmLength(d)])
}


// Use the same item geometry for every source ratio. Never reserve a second row.
let fileView='grid'
function mediaFiles(label,tiles,kind){
 const listIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13"/></svg>'
 return '<div class="browserFiles '+kind+'" data-layout="'+fileView+'">'+
  '<div class="filesHead"><div><h2>'+label+'</h2><span>'+tiles.length+(tiles.length===1?' file':' files')+'</span></div>'+
  '<div class="viewSwitch" role="group" aria-label="File layout">'+
  ['grid','list'].map((v,i)=>'<button data-layout-choice="'+v+'" aria-label="'+(i?'List view':'Grid view')+'" title="'+(i?'List view':'Grid view')+'" aria-pressed="'+(v===fileView)+'">'+(i?listIcon:ic('grid'))+'</button>').join('')+'</div></div>'+
  '<div class="filesBody">'+tiles.join('')+'</div></div>'
}
function fileTile(name,attrs,key,v){
 const info=filmFormat(v)+' · '+filmLength(v.seconds)
 const tag='MP4'
 const thumb='<span class="filmThumb" style="--ratio:'+v.w+'/'+v.h+'">'+art(key)+'<i>'+ic('play')+'</i></span>'
 return '<button type="button" class="fileItem take9" '+attrs+' title="'+name+'.'+tag.toLowerCase()+'"><span class="fileArt">'+thumb+'</span><strong>'+name+'</strong><span class="fileType">'+tag+'</span><span class="fileMeta">'+info+'</span></button>'
}
document.addEventListener('click',e=>{
 const choice=e.target.closest('[data-layout-choice]')
 if(!choice||!choice.closest('.browserFiles'))return
 const pane=choice.closest('.browserFiles')
 fileView=pane.dataset.layout=choice.dataset.layoutChoice
 for(let b of pane.querySelectorAll('[data-layout-choice]'))b.setAttribute('aria-pressed',String(b===choice))
 if(!noMotion())pane.querySelector('.filesBody').animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'})
})
document.addEventListener('keydown',e=>{
 const b=e.target.closest('.fileItem')
 if(!b||!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End'].includes(e.key))return
 e.preventDefault()
 const row=b.parentElement,items=Array.from(row.children),i=items.indexOf(b)
 const columns=getComputedStyle(row).gridTemplateColumns.split(' ').length
 const pos={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-columns,ArrowDown:i+columns,Home:0,End:items.length-1}
 const next=items[Math.max(0,Math.min(items.length-1,pos[e.key]))]
 next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'})
})
