const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const portfolio=[
null,
null,
null, // retired film slot, preserve existing project IDs
[1,'Saajvan','Brand identity','A lotus, a fine arch and a gold wordmark. The identity pairs sage and deep plum with tactile surfaces, from a folded shopping bag to a foil-stamped box.',['sage7','sage1','sage2','sage3','sage4','sage9','sage10']],
[1,'Atelier by Adi','Brand identity','I paired a geometric wordmark with a handwritten “by”. The guidelines carry the proportions, warm neutrals and use of light across stationery and digital layouts.',['adi1','adi2','adi4','adi6','adi7','adi9','adi10']],
[2,'Ounce','Amazon listing design','The pack sits beside the main benefit, with a distinct colour palette for each formulation. The product stays recognisable across the range.',[15,'v37','v38',12,'v32',14,'v31','g105','web-oil','web-serum']],
[2,'PBS','Amazon A+ content','The opening banner establishes the collection. The next two layouts unpack capacity and colour. Three square graphics show the bags in use and close up.',[24,25,26,'g126','g120','g122']],
[2,'Air Hawks','Product storytelling','The listing starts with the air at home, then breaks down the display, sensors and alarms for a first-time buyer.',[9,11,0,1,2,3,4,'g39','g44','web-air']],
[5,'Dhakad','Label design','Front and back artwork for a 500 ml glass cleaner and a wraparound floor cleaner label. The product names and instructions have different jobs on each face.', ['clean2','clean3','phenyl1']],
[5,'Uncle’s Choice','Packaging design','Makhana carton artwork laid out for print. Follow the red background across the folds, from the main product panel to the side and back copy.',['makhana1']],
[3,"Fold Coffee","E-commerce · Concept","A bright coffee shelf with tasting notes and a featured Ethiopian roast.",["fold-home"]],
[3,"Ridge Atlas","Travel · Concept","A hiking guide to the Dolomites with distance, elevation and time on the trail.",["ridge-home"]],
[3,"Phase","Product launch · Concept","A portable sampler with a sound preview and a clear pre-order path.",["phase-home"]],
[4,'Campaigns','Strategy & growth','I plan shoots, write scripts and test different opening hooks. These are results from separate campaigns.',[]],
[4,'Performance ads','Campaign design','Three casting ads invite creators to a paid project. A fourth graphic speaks to marketplace sellers about customer reviews.',[32,33,34,'web-sellers']],
[4,"Copywriting","Fold Coffee · Paid social · Concept","Sell a light roast to people who usually add sugar to their morning coffee.",[]]
,
null,
[2,'Vyomveda','Amazon listing design','I designed the product graphics and A+ panels for Vyomveda’s massage oil. The images show where the product fits into a routine, how to use it and what goes into the blend.',['v0','v1','v2','v4','v6','v8']],
[5,'Pike','Technical design · Tech packs','I designed four-page tech packs for six Pike sock styles. Select a style to inspect its colour references, construction details, grip pattern, hang tag and size chart template.',['p0','p1','p2','p3','p4','p5']]
,[4,"Ghostwriting","Ridge Atlas · LinkedIn · Concept","Write in the founder’s voice about a change to the way hiking routes are described.",[]],
[4,"Scriptwriting","Phase · 15-second film · Concept","Introduce a pocket sampler by turning the sounds of a morning commute into a beat.",[]]
]
function writingPage(i){
 const samples={
  15:'<div class="copyAd"><small>Fold Coffee &nbsp; / &nbsp; Social ad</small><h3>Peach in your coffee?</h3><p>Just the tasting note. First Light is an Ethiopian roast with the sweetness of ripe peach, a touch of honey and a black tea finish.</p><p>Try the first sip before you reach for the sugar.</p><b>Shop First Light</b></div>',
  19:'<div class="copyPost"><small>Ridge Atlas &nbsp; / &nbsp; Founder’s post</small><h3>“Moderate for whom?”</h3><p>A hiker emailed me those three words last Tuesday. She was planning a trip with her dad. He could walk all day, she said, but long descents hurt his knees.</p><p>I’d walked that route twice. I still had to open a map to answer her.</p><p>We’d put the word “moderate” in big type and buried the elevation profile two clicks away.</p><p>We moved the climb, distance and route profile onto the first screen. I sent her the link.</p><p>She picked a different trail. I’m glad she did.</p><p>What’s the first thing you check before you take someone hiking?</p></div>',
  20:'<div class="copyScript"><small>Phase &nbsp; / &nbsp; Launch film</small><h3>The 8:15 beat</h3>'+[
   ['00 – 03','A commuter taps Record on Field 01. The train doors shut.','Thump.'],
   ['03 – 06','A ticket gate opens. A spoon hits a coffee cup.','Click. Clink.'],
   ['06 – 12','Three fingers tap three pads. The train, gate and cup play back in rhythm.','The beat builds.'],
   ['12 – 15','Cut to the sampler against silver. On screen, “Phase Field 01”.','Voiceover, “Take the city home.”']
  ].map(([time,action,sound])=>'<div><time>'+time+'</time><p>'+action+'<strong>'+sound+'</strong></p></div>').join('')+'</div>'
 }
 return '<section class="words">'+samples[i]+'</section>'
}
