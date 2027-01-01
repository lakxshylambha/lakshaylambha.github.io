function dossier(n,id){
 const project=id!==undefined
 const keys=n>=6?sets[n].map(imageFor):project?(portfolio[id][0]===0?[imageFor(id),imageFor(id),imageFor(id)]:portfolio[id][4].length?portfolio[id][4]:[id===13?'50K+':'Notes']):[['video03','video05','video10'],['v0','adi1','sage7'],['clean2','makhana1','p0'],['fold-home','ridge-home','phase-home'],['Notes','32','50K+'],['clean2','p0','makhana1']][n]
 const papers=[-1,0,1].map((j,i)=>{
  const key=keys[i%keys.length]
  const body=/^(Notes|50K\+)$/.test(key)?'<em>'+key+'</em>':art(key)
  return '<i class="paper" style="--j:'+j+';--slot:'+i+'">'+body+'</i>'
 }).join('')
 const tile=n>=6?[3,2,0][n-6]:project?({0:0,1:0,3:6,4:7,5:9,6:10,7:11,8:12,9:13,10:15,11:3,12:0,13:3,14:2,15:4,16:7,17:8,18:14,19:4,20:2,21:0})[id]:[0,1,2,3,4,5][n]
 return '<span aria-hidden="true" class="folder aqua"><i class="rear"></i>'+papers+'<b class="flap"><i class="keepsake" data-tile="'+tile+'" style="--tx:'+(tile%4)+';--ty:'+Math.floor(tile/4)+'"></i></b></span>'
}
function collection(ids){
 const videos=ids.filter(id=>videoByID.has(id))
 if(videos.length)return (videos.length<ids.length?collection(ids.filter(id=>!videoByID.has(id))):'')+videoTiles(videos)
 return '<div class="cards collection">'+ids.map(i=>'<button class="job c'+i+'" data-project="'+i+'">'+dossier(1,i)+'<strong>'+portfolio[i][1]+'</strong><small>'+portfolio[i][2]+'</small></button>').join('')+'</div>'
}
let opening=null
function stopFlight(){
 if(!opening)return
 opening.el.classList.remove('flying')
 opening.anims.forEach(a=>a.cancel())
 opening=null
}
async function unfold(btn,next){
 const el=btn.querySelector('.folder')
 if(!el||noMotion()){next();return}
 if(opening?.el===el)return
 stopFlight()
 const r=el.getBoundingClientRect(),local=dialog.open,at=cursor
 const room=local?content.getBoundingClientRect().top:0
 const y=Math.min(r.height*1.4,Math.max(12,r.top-room-12))
 const dx=Math.max(-r.width*.65,Math.min(r.width*.65,(innerWidth/2-r.left-r.width/2)*.45))
 const anims=Array.from(el.querySelectorAll('.paper'),(sheet,i)=>{
  const j=i-1,end='translate('+(dx+j*r.width*.64)+'px,'+(-y*(j?.8:1))+'px) rotate('+(j*18)+'deg) scale(1.14)'
  return sheet.animate([{transform:getComputedStyle(sheet).transform,opacity:1,easing:'cubic-bezier(.22,.76,.27,1)'},{transform:end,opacity:1,offset:.7,easing:'ease-in'},{transform:'translate('+(dx*1.25+j*r.width*.82)+'px,'+(-y*1.2)+'px) rotate('+(j*22)+'deg) scale(1.21)',opacity:0}],{duration:405,delay:Math.abs(j)*30,fill:'both'})
 })
 el.classList.add('flying')
 const run=opening={el,anims}
 try{await Promise.all(anims.map(a=>a.finished))}catch{return}
 if(opening!==run)return
 stopFlight()
 if(el.isConnected&&local===dialog.open&&at===cursor&&(local||!os.inert))next()
}
document.addEventListener('click',e=>{if(opening&&!opening.el.closest('button').contains(e.target))stopFlight()},true)
document.addEventListener('keydown',e=>{if(opening&&e.key==='Escape'){stopFlight();e.preventDefault();e.stopImmediatePropagation()}},true)

