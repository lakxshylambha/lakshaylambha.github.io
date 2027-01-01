const quickView=document.createElement('dialog')
quickView.id='fast';quickView.setAttribute('aria-label','Portfolio at a glance')
function overlayOpen(){return quickView.open||$('#snakeGame').open}
const selects=[[3,'sage7'],[6,'g126'],[5,'web-serum'],[4,'adi1'],[18,'p0'],[7,'web-air']]
quickView.innerHTML=`<div class="fastBar"><small>LL &nbsp; / &nbsp; Quick view</small>
<a class="glass" id="download" href="${file('Lakshay-Lambha.pdf')}" download="Lakshay-Lambha.pdf">${ic('note')}Portfolio PDF</a>
<button aria-label="Close quick view" class="glass round">${ic('close')}</button></div>
<div class="atGlance">
<div><small>Gurugram, India &nbsp; / &nbsp; Available worldwide</small>
<h2>Lakshay <em>Lambha</em></h2><p>Creative director, designer and video editor. I take a brief from the first line of copy to the shoot, the edit and the product page.</p></div>
<div class="numbers"><div><strong>500+</strong>Videos edited</div><div><strong>2,000+</strong>Creatives designed</div></div>
<h3>Selected work</h3>
<div class="fastGrid">${selects.map(([i,k])=>'<button data-fast="'+i+'">'+art(k)+'<span>'+portfolio[i][1]+'<small>'+portfolio[i][2]+'</small></span></button>').join('')}</div>
<h3>Services</h3><p>Creative direction and scripting · Motion design and video editing · Brand identity and packaging · Amazon A+ and campaign graphics · Copywriting and ghostwriting · UI design and front-end prototypes</p>
<div class="fastLinks"><button class="glass" id="brief">Start a project ${ic('chat')}</button><a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=lakshyalamba9457%40gmail.com">lakshyalamba9457@gmail.com</a>${$('.social').innerHTML}</div></div>`
document.body.append(quickView)
function openOverview(){quickView.showModal();quickView.scrollTop=0}
$('#fast .round').onclick=()=>quickView.close()
quickView.addEventListener('cancel',()=>{quickView.scrollTop=0})
$('#brief').onclick=()=>{quickView.close();go(8,true)}
quickView.addEventListener('click',e=>{
 let b=e.target.closest('[data-fast]')
 if(b){let id=+b.dataset.fast;quickView.close();launchRect=bounds($('#companion button'));openFolder(portfolio[id][0],id)}
})

