const dialog=$('dialog'),content=$('#content'),os=$('#os'),viewer=$('#zoom'),file=k=>typeof files==='undefined'?'assets/'+k:files[k]
const groups=['Videos','Brands','Graphic Design','Interfaces','Writing & Strategy','Packaging',...Object.values(videoCategories)]
const sets=[Array.from(videoByID.keys()),[3,4,17,5,6,7,8,9,18],[5,6,7,14,17],[10,11,12],[15,19,20,13,14],[18,8,9]]
for(const n of [6,7,8])sets[n]=sets[0].filter(i=>videoByID.get(i).group===n)

const label=n=>n===-1?'This PC':n===-2?'All projects':groups[n]
const imageFor=i=>portfolio[i][4][0],covers=[avatarID,3,5,10,15,18],motif=['film','brand','design','ui','note','design'].map(ic)
const items=portfolio.flatMap((entry,i)=>entry?[i]:[])
const art=(x)=>'<img alt="" draggable="false" src="'+file(x+'.jpg')+'">'
const glyph=n=>n===-1?'<span class="computer"><u></u></span>':dossier(n)
const box=n=>'<button data-dir="'+n+'">'+glyph(n)+'<span>'+label(n)+'</span></button>'
$('#folders').innerHTML=[1,0,5,2,3,4,-1].map(box).join('')
$('#side').innerHTML='<small>Library</small>'+[-1,-2,1,0,2,5,3,4].map(n=>'<button data-dir="'+n+'"><span>'+(n===-1?ic('pc'):n===-2?ic('grid'):motif[n])+'</span>'+label(n)+'</button>').join('')
const paths=['M3 6h7l2 2h9v12H3z M3 10h18','M3 4h18v16H3z M10 8l6 4-6 4z','M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M16 8h.01','M6 3h12v18H6z M9 8h6M9 12h6M9 16h4','M3 5h18v14H3z M3 6l9 7 9-7']
for(let [sel,name] of [['#leave','back'],['#swap','contrast'],['#restore','folder'],['.strip [data-go="8"]','mail'],['.social a','ig'],['.social a:last-child','linkedin']])$(sel).insertAdjacentHTML('afterbegin',ic(name))
for(let [sel,name] of [['#close','close'],['#min','min'],['#max','max'],['#back','back'],['#forward','next'],['#zoom button','close'],['#zoom button:nth-child(2)','back'],['#zoom button:last-of-type','next'],['.hero .cta svg','explore'],['header .row [data-go] svg','chat'],['.stats+button svg','design'],['section a.cta svg','mail']])$(sel).outerHTML=sel.endsWith('svg')?ic(name):$(sel).outerHTML.replace('></button>','>'+ic(name)+'</button>')

function clock(){
 let d=new Date(),zone={timeZone:'Asia/Kolkata'}
 $('#bigTime').textContent=d.toLocaleTimeString('en-GB',{...zone,hour:'2-digit',minute:'2-digit'})
 $('#date').textContent=d.toLocaleDateString('en-GB',{...zone,weekday:'long',day:'numeric',month:'long'})
}
clock();setInterval(clock,10000)
let pending=null
function visit(n){pending=n>99?n:n>3?n-3:null;go(3)}
function updateDesktop(p){
 let distance=Math.abs(p-3),k=p>3?1-ease((distance-.075)/.21):ease((.17-distance)/.13)
 if(p<=3||p>=3.285)os.style.transform=''
 os.style.opacity=k;os.style.visibility=k>0?'visible':'hidden';os.inert=k<.78
 os.style.setProperty('--scale',p>3?1:.82+k*.18);os.style.setProperty('--wall',p>3?1:ease((.085-distance)/.06))
 for(let el of all('header')){el.style.opacity=p>3?ease((deskLift(distance)-.64)/.34):1-ease((.52-distance)/.35);el.inert=p>3?deskLift(distance)<.82:distance<.3}
 if(distance<.012&&pending!==null){let n=pending;pending=null;let id=n>99?n-100:null;if(id!==null)n=portfolio[id][0];launchRect=bounds($('#folders [data-dir="'+n+'"] .folder'));openFolder(n,id)}
 if(Math.abs(goal-3)>.16)pending=null
}
$('#leave').onclick=()=>go(2)
$('#swap').onclick=()=>$('#theme').click()
let stack=[],cursor=-1,zoomList=[],posZ=0
let sourceRect=null,launchRect=null,closing=false
const noMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
function bounds(el){
 const r=el?.getBoundingClientRect()
 return r&&r.width?r:{left:innerWidth/2-35,top:innerHeight-80,width:70,height:55}
}
function folderMotion(win,r,reverse=false,mini=false){
 if(noMotion())return
 win.getAnimations().forEach(a=>a.cancel())
 const end=win.getBoundingClientRect(),x=r.left+r.width/2-end.left-end.width/2,y=r.top+r.height/2-end.top-end.height/2
 const small='translate('+x+'px,'+y+'px) scale('+Math.max(.05,r.width/end.width)+','+Math.max(.05,r.height/end.height)+')'
 const steps=[
  {transform:small,opacity:0,offset:0,easing:'cubic-bezier(.18,.77,.24,1)'},
  {transform:'translate(0px,0px) scale(1.012)',opacity:1,offset:.73,easing:'ease-out'},
  {transform:'translate(0px,0px) scale(1)',opacity:1,offset:1}]
 if(mini)steps.splice(1,1,{transform:'translate('+x*.54+'px,'+y*.4+'px) skewX('+(x<0?-6:6)+'deg) scale(.51,.84)',opacity:.85,offset:.37,easing:'ease-out'})
 return win.animate(steps,{duration:reverse?315:475,direction:reverse?'reverse':'normal',fill:reverse?'forwards':'none'})
}
function dismiss(minimise=false){
 if(closing)return
 closing=true;react("close")
 if(minimise)$('#restore').style.display='flex'
 let anim=folderMotion(dialog,minimise?bounds($('#restore')):sourceRect,true,minimise)
 const finish=()=>{dialog.close();anim?.cancel();closing=false;$('#restore').style.display=minimise?'flex':'none'}
 if(anim)anim.onfinish=finish;else finish()
}
dialog.oncancel=e=>{e.preventDefault();dismiss()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(b&&!dialog.contains(b)&&!viewer.contains(b))launchRect=bounds(b.querySelector('.folder,.computer')||b)
},true)

function openFolder(folder,id=null){
 if(id!==null&&!portfolio[id])return
 if(videoByID.has(id))folder=videoByID.get(id).group
 react(id===null?"open":"view");
 if(!dialog.open){
  stack=[];cursor=-1;sourceRect=launchRect||bounds(null);dialog.showModal();folderMotion(dialog,sourceRect);$('#restore').style.display='none'
  if(folder!==-1){stack.push({folder:-1,id:null,y:0});cursor=0;if(folder>=6){stack.push({folder:0,id:null,y:0});cursor++}if(id!==null){stack.push({folder,id:null,y:0});cursor++}}
 }
 if(cursor>=0&&content.isConnected&&dialog.open&&stack[cursor].rendered)stack[cursor].y=content.scrollTop
 stack.splice(++cursor);stack.push({folder,id,y:0})
 show()
}
function step(dir){
 if(!stack[cursor+dir])return
 const old=stack[cursor],next=stack[cursor+dir];react(dir<0?"close":"open")
 if(dir<0&&old.id!==null&&next.id===null&&!noMotion()){
  const ghost=document.createElement('div')
  ghost.className='shrinkBack';ghost.innerHTML='<strong>'+portfolio[old.id][1]+'</strong><small>'+portfolio[old.id][2]+'</small>'
  const r=content.getBoundingClientRect(),v=dialog.getBoundingClientRect()
  Object.assign(ghost.style,{left:r.left-v.left+'px',top:r.top-v.top+'px',width:r.width+'px',height:r.height+'px'})
  dialog.append(ghost)
  requestAnimationFrame(()=>{
   const dest=content.querySelector('[data-project="'+old.id+'"] .folder')
   if(!dest){ghost.remove();return}
   const box=dest.getBoundingClientRect()
   let dx=box.left+box.width/2-r.left-r.width/2,dy=box.top+box.height/2-r.top-r.height/2
   ghost.animate([{opacity:.95,transform:'scale(1)'},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.1)'}],{duration:310,easing:'cubic-bezier(.26,.68,.22,1)'}).onfinish=()=>ghost.remove()
  })
 }
 old.y=content.scrollTop;cursor+=dir;show()
 if(dir<0&&old.id!==null&&next.id===null){
  const target=content.querySelector('[data-project="'+old.id+'"] .folder')
  if(!target)content.querySelector('.take9[data-project="'+old.id+'"]')?.focus({preventScroll:true})
  if(target){target.closest('button').focus({preventScroll:true});if(!noMotion())target.animate([{transform:'scale(.86)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:420})}
 }
}
function coverImage(i){
 const cardCover=({3:'sage7',4:'adi1',5:'oil',6:'bag',7:'air',9:'mak',18:'pike'})[i]
 return cardCover?'<img alt="" class="crop" src="'+textures[cardCover]+'">':art(imageFor(i))
}
function card(i){
 let [g,n,type]=portfolio[i],img=imageFor(i)
 const cover=img!==undefined?coverImage(i):null
 return '<button class="card c'+i+(g===0?' clip':'')+'" data-project="'+i+'"><div>'+(cover|| (img!==undefined?art(img):'<em>'+(i===13?'50K+':'Notes')+'</em>'))+(g===0?'<b>'+ic('play')+'</b>':'')+'</div><strong>'+n+'</strong><small>'+type+'</small></button>'
}
function grid(ids){return collection(ids)}
function show(){
 disposeFilm();stack[cursor].rendered=true
 let {folder,id,y}=stack[cursor],ids=sets[folder]||items
 $('#search').value=''
 $('#back').disabled=cursor===0;$('#forward').disabled=cursor===stack.length-1
 $('#path').innerHTML=[-1,...(folder===-1?[]:folder>=6?[0,folder]:[folder])].map(n=>'<button data-dir="'+n+'">'+label(n)+'</button>').join(' / ')+(id===null?'':' / <span>'+portfolio[id][1]+'</span>')
 all('aside button').forEach(b=>b.classList.toggle('selected',+b.dataset.dir===(folder>=6?0:folder)))
 if(id===null&&folder>=6)content.innerHTML=videoTiles(ids,label(folder))
 else if(id===null){
  content.innerHTML='<small>LAKSHAY LAMBHA &nbsp; / &nbsp; '+(folder===-1?'PORTFOLIO':ids.length+(folder===0?' VIDEOS':' PROJECTS'))+'</small><h2>'+label(folder)+'</h2><p class="intro">'+summaries[folder]+'</p>'+(folder===0?videoFolderView():folder===-2?'<div class="dirGrid">'+box(0)+'</div>'+collection(ids.filter(i=>!videoByID.has(i))):folder===-1?'<div class="dirGrid">'+[1,0,2,5,3,4].map(box).join('')+'</div><h3>Selected files</h3>'+grid([3,6,17,18,5,4]):collection(ids))
 }else detail(id,ids)
 if(folder===-2&&id===null)content.insertAdjacentHTML('afterbegin',deck(false))
 content.scrollTop=y;content.scrollLeft=0
 const selected=$('aside .selected')
 if(selected&&$('#side').scrollWidth>$('#side').clientWidth)$('#side').scrollLeft=Math.max(0,selected.offsetLeft-$('#side').clientWidth/2+selected.offsetWidth/2)
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)content.animate([{opacity:.1,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:270})
}
function detail(i,ids){
 let [g,n,type,copy,imgs]=portfolio[i],next=ids[(ids.indexOf(i)+1)%ids.length]
 let link=i===avatarID?4:undefined
 let body=''
 if(i===18)body='<div id="packTabs">'+packNames.map((name,i)=>'<button data-pack="'+i+'">'+name+'</button>').join('')+'</div><div id="packArt"></div>'
 else if(g===0)body='<video class="'+({'4:3':'classic','16:9':'widescreen9','9:16':'vertical'})[filmFormat(videoByID.get(i))]+'" controls playsinline preload="metadata" poster="'+file(imgs[0]+'.jpg')+'" src="'+file(imgs[0]+'.mp4')+'"></video>'
 else if(g===3){
  zoomList=imgs
  body='<button class="homeStudy" aria-label="Enlarge '+n+' homepage" data-zoom="0"><img alt="'+copy+'" src="'+file(imgs[0]+'.jpg')+'"><span>'+ic('expand')+' Enlarge</span></button>'
 }else if([15,19,20].includes(i))body=writingPage(i)
 else if(i===13)body='<article><small>Organic social</small><h2>0 to 50,000+</h2><p>Instagram followers in 60 days on one brand page. Another grew from zero to 15,000+.</p><small>Giveaway</small><h2>12,000 to 20,000+</h2><p>Followers across a single giveaway campaign.</p><small>Sansiddhi 2.0</small><h2>1,126 to 72,773</h2><p>Content views for the IBMR festival. Social engagement rose by 35%.</p></article>'
 else{
  zoomList=imgs
  body=bookshelf(imgs,i)
 }
 content.innerHTML='<div class="detail '+(g===0?'cinema':'')+'"><div class="heading"><small>'+type+'</small><h2>'+n+'</h2><p>'+copy+'</p>'+'</div>'+(imgs.length||[15,19,20].includes(i)?body:'')+'<div class="notes">'+projectNotes(i)+(link!==undefined?'<button class="pair" data-project="'+link+'">Also view '+portfolio[link][2]+ic('folder')+'</button>':'')+'</div>'+(imgs.length||[15,19,20].includes(i)?'':body)+'<button class="glass next" data-project="'+next+'">Next · '+portfolio[next][1]+ic('next')+'</button></div>'
 
 if(i===18)drawPack(0)
 buildCase(i)
}
const packNames=['Blueberry Fields','Lasso','Sunny Bloom','Hot Dawg','Just Keep Swimming','Olive You']
function drawPack(n){
 zoomList=['','-2','-3','-4'].map(s=>'p'+n+s)
 all('[data-pack]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 $('#packArt').innerHTML=bookshelf(zoomList,18)
}
function zoom(j){
 viewer.classList.remove('magnify');viewer.classList.toggle('solo',zoomList.length===1)
 posZ=(j+zoomList.length)%zoomList.length
 const photo=content.querySelector('.volume[data-book="'+posZ+'"]')
 $('#zoom img').alt=photo?.dataset.caption||'Project artwork'
 $('#zoom img').src=file(zoomList[posZ]+'.jpg')
 $('#zoom span').textContent=(posZ+1)+' / '+zoomList.length
 if(!viewer.open)viewer.showModal()
}
$('#zoom img').onclick=()=>viewer.classList.toggle('magnify')
let zb=all('#zoom button')
zb[0].onclick=()=>viewer.close();zb[1].onclick=()=>zoom(posZ-1);zb[2].onclick=()=>zoom(posZ+1)
$('#search').oninput=e=>{
 disposeFilm();let q=e.target.value.trim().toLowerCase()
 if(!q){show();return}
 let ids=items.filter(i=>(portfolio[i].slice(1,4).join(' ')+' '+(videoByID.get(i)?.name||'')).toLowerCase().includes(q))
 content.innerHTML='<h3>'+ids.length+(ids.length===1?' search result':' search results')+'</h3>'+(ids.length?grid(ids):'<p>Try a brand name, “packaging” or “motion”.</p>');content.scrollTop=0
}
$('#find').onclick=()=>{openFolder(-2);$('#search').focus()}

$('#back').onclick=()=>step(-1);$('#forward').onclick=()=>step(1)
$('#max').onclick=()=>dialog.classList.toggle('full')
$('#close').onclick=()=>dismiss()
$('#min').onclick=()=>dismiss(true)
$('#restore').onclick=()=>{dialog.showModal();folderMotion(dialog,bounds($('#restore')),false,true);$('#restore').style.display='none'}
dialog.onclose=()=>{let v=$('#content video');if(v)v.pause()}
document.addEventListener('keydown',e=>{
 if(overlayOpen())return
 if(viewer.open){if(e.key==='ArrowRight')zoom(posZ+1);if(e.key==='ArrowLeft')zoom(posZ-1);return}
 if(dialog.open&&e.target.tagName!=='INPUT'&&e.key==='Backspace'){e.preventDefault();step(-1)}
 if(!dialog.open&&!os.inert&&e.key==='Escape')go(2)
})
document.addEventListener('click',e=>{
 let pack=e.target.closest('[data-pack]');if(pack)drawPack(+pack.dataset.pack)
 let btn=e.target.closest('[data-go],[data-dir],[data-project],[data-zoom]')
 if(btn){let d=btn.dataset
  if(d.go!==undefined)go(+d.go,!!btn.closest('header,.strip,#dock')||Math.abs(p-Number(d.go))>1.2)
  if(d.dir!==undefined){
   let r=btn.closest('.dirGrid')?bounds(btn.querySelector('.folder')):null
   unfold(btn,()=>{openFolder(+d.dir);if(r)folderMotion(content,r)})
  }
  if(d.project!==undefined){
   let id=+d.project,g=dialog.open?stack[cursor].folder:portfolio[id][0]
   unfold(btn,()=>{const r=btn.matches('.job')?bounds(btn.querySelector('.folder')):null;openFolder(g===-2||sets[g]?.includes(id)?g:portfolio[id][0],id);if(r)folderMotion(content,r)
    if(d.sheet!==undefined){selectBook(content.querySelector('[data-book="'+d.sheet+'"]'))}
    if(d.frame){const j=portfolio[id][4].findIndex(key=>String(key)===d.frame);selectBook(content.querySelector('[data-book="'+j+'"]'))}
   })
  }
  if(d.zoom!==undefined)zoom(+d.zoom)
 }
 if(e.target===dialog)dismiss()
 if(e.target===viewer)viewer.close()
})
document.addEventListener('pointermove',e=>{const b=e.target.closest('.glass');if(b)b.style.setProperty('--x',100*(e.clientX-b.getBoundingClientRect().left)/b.offsetWidth+'%')})

