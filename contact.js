const briefs=[
 ['Film','Video editing & motion design','Hi Lakshay, I’m planning a video and would love your help with the edit and motion design. Could you share your availability and rates?'],
 ['Branding','Brand identity & packaging','Hi Lakshay, we’re launching a product and need a visual identity and packaging. What would you need from us to put together a proposal?'],
 ['Campaign','Creative direction for a campaign','Hi Lakshay, we’re planning a campaign and need creative direction, copy and social assets. Are you free for a short call this week?'],
 ['Web','Website design','Hi Lakshay, I’d like to discuss a website project, from the first wireframes to the front end. Could you share your process and typical timeline?']
]
const composer=$('#compose')
composer.innerHTML=`<div class="letter">
<span id="contactDoodle" aria-hidden="true"></span>
<textarea id="letterText" aria-label="Message to Lakshay" rows="4" maxlength="1000" placeholder="Write your message…"></textarea>
<div class="sendRow"><button id="copyBrief">${ic('note')}Copy text</button><a id="gmail" target="_blank" rel="noopener noreferrer">Open Gmail ${ic('mail')}</a></div></div>
<div id="samples" role="group" aria-label="Message templates">${briefs.map(([name],i)=>'<button class="glass" data-brief="'+i+'">'+name+'</button>').join('')}</div><small id="sendHint" aria-live="polite">Choose a template or edit the message above.</small>`
const message=$('#letterText')
let brief=0,still,resetHint
function syncMail(){
 const params=new URLSearchParams({view:'cm',fs:'1',to:$('#email').textContent.trim(),su:briefs[brief][1],body:message.value})
 $('#email').href=$('#gmail').href='https://mail.google.com/mail/?'+params
}
function useBrief(i){
 brief=i
 message.value=briefs[i][2]
 all('#samples button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 syncMail()
 softly(message)
}
$('#samples').onclick=e=>{const b=e.target.closest('[data-brief]');if(b)useBrief(+b.dataset.brief)}
message.oninput=()=>{
 syncMail()
 composer.classList.add('writing');clearTimeout(still)
 still=setTimeout(()=>composer.classList.remove('writing'),750)
}
$('#copyBrief').onclick=async()=>{
 let hint=$('#sendHint')
 try{await navigator.clipboard.writeText(message.value);hint.textContent='Copied. Paste the message into a DM.'}
 catch{message.focus();message.select();hint.textContent='Text selected. Use Copy to save it.'}
 clearTimeout(resetHint);resetHint=setTimeout(()=>hint.textContent='Choose a template or edit the message above.',3000)
}
useBrief(0)
