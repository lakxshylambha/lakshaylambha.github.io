const captions={
 3:['Applications','Wordmark','Personality','Primary logo','Variations','Typography','Stationery'],
 4:['Atelier','Lockups','Palette','Image direction','Textures','Applications','In use'],
 17:['Massage oil','Daily routine','Texture','Product details','Application','Ingredients'],
 5:['Face oil','Moisturiser','Benefits','Night serum','Ingredients','UV defence','Oil-free gel','How to apply','Oil comparison','Night repair'],
 6:['Collection','Capacity','Colourways','Carryall','Red tote','Blue tote'],7:['Air monitor','At home','Indoor air','Alarms','Detection','Pollutants','Overview','Sensor','Processor','Indoor spaces'],
 8:['Glass cleaner','Back label','Floor cleaner'],9:['Carton layout'],14:['Casting call','Campaign','Invitation','Seller ad'],
 18:['Colour references','Grip detail','Tag & hanger','Size chart']
}
function bookshelf(keys,id){
 const colors=({3:['#532336','#e5c8a0','#374138'],4:['#292522','#e6d6bd','#744e34'],5:['#413453','#dcd2ee','#55356f'],6:['#52242c','#d6ba91','#36312b'],7:['#213746','#c5e1f0','#2a5171'],17:['#17362c','#d8e1bb','#30573f'],18:['#233845','#c0d8e5','#6c3730']})[id]||['#322d30','#f2ede4','#303746']
 return '<div class="library '+([3,4,9,18].includes(id)?'folio':'')+'"><div class="shelf"><div class="volumes">'+keys.map((key,i)=>{
  const title=captions[id][i],num=String(i+1).padStart(2,'0')
  const ratio=[3,4].includes(id)?1.78:id===18?1.5:id===9?1.45:id===8&&i<2?.79:([0,1,2,3,12,14,15,24,25,26,'v0','v1','v2','v4','v31'].includes(key)?1.61:1)
  const bg='#fff'
  return '<button class="volume" data-caption="'+title+'" data-book="'+i+'" aria-pressed="'+(i===0)+'" style="--ratio:'+ratio+';--binding:'+colors[i%3]+';--type:'+(i%3===1?'#1b1718':'white')+';--page:'+bg+';--index:'+i+'"><span class="solid"><span class="spine">'+title+' <small>'+num+'</small></span><span class="front">'+art(key)+'</span></span></button>'
 }).join('')+'</div></div><button class="inspect glass" data-zoom="0">'+ic('expand')+'<span>Enlarge '+captions[id][0]+'</span></button></div>'
}
function selectBook(book){
 if(!book||book.getAttribute('aria-pressed')==='true')return
 const parent=book.closest('.library')
 for(let b of parent.querySelectorAll('.volume'))b.setAttribute('aria-pressed',String(book===b))
 let action=parent.querySelector('.inspect')
 action.dataset.zoom=book.dataset.book
 action.querySelector('span').textContent='Enlarge '+book.dataset.caption
 clearTimeout(parent.snap)
 parent.snap=setTimeout(()=>{
  if(!book.isConnected)return
  const shelf=parent.querySelector('.shelf'),r=book.getBoundingClientRect(),s=shelf.getBoundingClientRect()
  if(r.left<s.left||r.right>s.right)shelf.scrollBy({left:r.left+r.width/2-s.left-s.width/2,behavior:noMotion()?'instant':'smooth'})
 },noMotion()?0:520)
}
let lastBookX=-1,lastBookY=-1
content.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||(lastBookX===e.clientX&&lastBookY===e.clientY))return
 lastBookX=e.clientX;lastBookY=e.clientY
 const book=e.target.closest('[data-book]')
 if(book)selectBook(book)
})
content.addEventListener('click',e=>{
 const b=e.target.closest('[data-book]')
 if(!b)return
 if(b.getAttribute('aria-pressed')==='true')zoom(+b.dataset.book)
 else selectBook(b)
})
content.addEventListener('keydown',e=>{
 const b=e.target.closest('[data-book]')
 if(!b||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 const next=e.key==='ArrowRight'?b.nextElementSibling:b.previousElementSibling
 if(next){selectBook(next);next.focus({preventScroll:true})}
})

