function deck(full){
 const picks=[[6,'g126'],[14,'web-sellers'],[5,'web-oil'],[7,'web-air'],[6,'g120'],[17,'v6'],[5,'web-serum']]
 const cards=picks.map(([id,key],i)=>{
  const j=i-3,name=portfolio[id][1]+' · '+captions[id][portfolio[id][4].indexOf(key)]
  return '<button data-project="'+id+'" data-frame="'+key+'" class="pick" aria-label="'+name+'" style="--j:'+j+';--lift:'+j*j+'"><div class="print">'+art(key)+'</div><span>'+name+'</span></button>'
 }).join('')
 return '<div class="workDeck"><small>Selected work &nbsp; / &nbsp; Lakshay Lambha</small><h2>From the shelf<br>to the <em>screen.</em></h2><div class="arc">'+cards+'</div><div class="actions"><p>Choose a cover to open the project.</p>'+(full?'<button class="glass" data-dir="-2">'+ic('grid')+'Browse all '+items.length+' projects</button>':'')+'</div></div>'
}
$('#showcase').innerHTML=deck(true)
