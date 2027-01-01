const guide=$('#guide')
const prompts=[['Can I watch your video edits?',0],['Which brands have you worked with?',1],['Can I see your UI designs?',3],['What kind of writing do you do?',4],['How can we work together?',8]]
guide.innerHTML='<div id="answers" hidden><small>Mini Lakshay</small><strong>What would you like to see?</strong>'+prompts.map(([q],i)=>'<button data-ask="'+i+'">'+q+ic('next')+'</button>').join('')+'</div>'
const answers=$('#answers')
function guideOpen(v){
 answers.hidden=!v
 const trigger=$('#companion button')
 trigger?.setAttribute('aria-expanded',v)
 if(v){
  answers.querySelector('button').focus({preventScroll:true})
  if(!noMotion())answers.animate([{opacity:0,transform:'translateY(15px) scale(.95)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'})
 }
}
answers.onclick=e=>{
 const b=e.target.closest('[data-ask]')
 if(!b)return
 let n=prompts[b.dataset.ask][1]
 guideOpen(false)
 $('#companion button').focus({preventScroll:true})
 if(n===8)go(8,true);else openFolder(n)
}
document.addEventListener('pointerdown',e=>{if(!answers.hidden&&!guide.contains(e.target)&&!e.target.closest('#companion'))guideOpen(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!answers.hidden){guideOpen(false);$('#companion button').focus({preventScroll:true});e.stopImmediatePropagation();e.preventDefault()}},true)
document.addEventListener('focusin',e=>{if(!answers.hidden&&!guide.contains(e.target)&&!e.target.closest('#companion'))guideOpen(false)})
function react(type){document.dispatchEvent(new CustomEvent('studio-reaction',{detail:type}))}
const halo=document.createElement('div');halo.id='halo';document.body.appendChild(halo)
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||noMotion())return
 let on=e.target.closest('#stage,.pick,.folder,.job,.padKey')
 halo.hidden=!on
 if(on){halo.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';halo.classList.toggle('large',on.id!=='stage')}
},{passive:true})
document.documentElement.addEventListener('pointerleave',()=>halo.hidden=true)

