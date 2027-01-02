const textures={"city":"v16-city.webp","adi1":"v16-adi1.webp","wave":"v16-wave.webp","sage7":"v16-sage7.webp","oil":"v16-oil.webp","jar":"v16-jar.webp","bag":"v16-bag.webp","air":"v16-air.webp","pike":"v16-pike.webp","mak":"v16-mak.webp"};

;
// work.js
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

;
// guide.js
const strokes={
 film:'M3 4h18v16H3z M7 4v16m10-16v16M3 9h4m10 0h4M3 15h4m10 0h4M10 9l4 3-4 3z',
 brand:'M12 2 4 13l4 6h8l4-6L12 2zm0 0v9M8 22h8 M12 11a2 2 0 1 0 .01 0',
 design:'m12 2 10 5-10 5L2 7z M2 12l10 5 10-5M2 17l10 5 10-5',
 ui:'M3 4h18v16H3zM3 9h18M9 9v11M6 6.5h.1M9 6.5h.1',
 note:'M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4M10 8h6m-6 4h6m-6 4h4',
 pc:'M2 4h20v13H2zM12 17v4m-5 0h10',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5 5 19',min:'M4 12h16',max:'M4 4h16v16H4z',
 folder:'M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20',
 play:'M7 4l13 8-13 8z',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',
 lamp:'M7 3h10l4 11H3zM12 14v7M7 21h10M17 14v4',
 contrast:'M12 2a10 10 0 1 0 .01 0M12 2v20m3-18v16m3-13v10',
 ig:'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5M12 8a4 4 0 1 0 .01 0M17 6.8h.25',
 linkedin:'M3 3h18v18H3zM7 10v7m0-10h.1M11 10v7m0-4a3 3 0 0 1 6 0v4',
 explore:'M12 2a10 10 0 1 0 .01 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
 mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 chat:'M3 5h18v12H9l-5 4v-4H3zM8 11h.2m4 0h.2m4 0h.2',
 phone:'M6 2h12v20H6zM10 19h4',
 expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'
}
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+strokes[k]+'"/></svg>'
const summaries={
 '-1':'I’m Lakshay. This is my working desktop. Open a folder to explore a discipline, or start with a selection of films, identities and production sheets below.',
 '-2':'Browse the complete collection. Each file includes my role, a creative decision and the format of the finished work. The interface and writing studies are self-initiated concepts.',
 0:'Explore 19 videos by discipline.',
 6:'AI characters, generated scenes and product stories.',
 7:'Animated layouts, typography and product motion.',
 8:'Product ads, interviews, explainers and short-form edits.',
 1:'Identity, e-commerce, packaging and technical design. Each project names my contribution. Open an image to inspect the details at full size.',
 5:'A carton, a cleaning label and six sock tech packs. Open a folder to see artwork, construction notes and production decisions.',
 2:'Explore product comparisons, Amazon listings and paid campaign artwork. Open a project and choose Creative X-Ray to see the thinking behind a layout.',
 3:'Three homepage concepts for coffee, travel and audio. Open a folder and enlarge the design to inspect it.',
 4:'Explore campaign results and ads, or read three writing samples. Each sample opens with the brief, followed by the finished piece.'
}
const notes=[
null,
null,
null,
['Identity design','The arch gives the lotus a frame that holds up on a narrow tag as well as a box lid. The type pairing separates the formal wordmark from the small supporting text.','Cormorant Garamond and Josefin Sans · Logo variants, typography and packaging applications'],
['Identity design','The straight edges echo the lines in the interior photography. The small handwritten connector breaks the grid just once, leaving room for the furniture and architecture.','Outfit and Manrope · Wordmark, colour system, composition and applications'],
['Amazon A+ design','I use a large pack shot for recognition and move ingredient comparisons to their own panel. A shopper can scan the headline before deciding whether to read the detail.','Wide A+ banners and square listing panels · Oil, serum, moisturiser and sunscreen'],
['Amazon A+ design','The first frame presents the bag as part of an outfit. The next lays the contents out at their relative sizes, making the capacity easier to judge than a number alone.','Three A+ banners and three square graphics · Capacity, colour and styling'],
['Listing & infographic design','The small display is the most information-dense part of the product. Enlarging it in a separate diagram gives the numbers and alert states room to breathe.','Square product graphics and wide A+ modules · Sensor details, alarms and usage'],
['Packaging artwork','The front panel gives the product name and cleaning task the most space. The reverse carries directions, so the small type can follow a consistent reading order.','500 ml glass cleaner · Front and reverse labels · Floor cleaner wrap'],
['Carton artwork','The central panel carries the bowl and product name. The folded side panels carry the smaller details. The flat layout shows which parts need to align across a crease.','Print layout · Front, back, side panels and closure flaps'],
["Homepage art direction","The peach echoes the tasting notes. The other bags share one baseline so shoppers can scan across flavours.","Static homepage · AI-assisted concept"],
["Homepage art direction","The hiker gives the mountain scale. The elevation profile follows the lower edge, leaving the ridgeline clear.","Static homepage · AI-assisted concept"],
["Homepage art direction","The cable, play key and waveform link the product to its sound. Price and pre-order sit together.","Static homepage · AI-assisted concept"],
['Content strategy & direction','I planned scripts and shoots, tested different opening lines and reviewed audience response. The follower counts, giveaway and festival figures below refer to separate campaigns.','Organic Instagram growth · Campaign planning · Event promotion'],
['Performance ad design','For the casting call, I tried three openings, from a creator holding a camera to an invitation in large type. The seller ad starts with a question and uses a highlighted phrase to lead into the offer.','Four square ads · Creator recruitment and marketplace sellers'],
["Copywriting","The question supplies a hook for the ad. The body introduces the roast and the button names the product.","Fold Coffee · Paid social · Original spec sample"],
null,
['Product graphics & A+ layouts','I kept the bottle and the action close together, with space for a short headline. The wider layouts show several everyday settings, while the square creatives focus on one detail at a time.','Four A+ panels and two square product creatives'],
['Tech pack design','Each pack turns a style reference into instructions for sampling. Placement callouts connect the sock drawing to the grip detail. The tag and hanger have a separate sheet, and the last page leaves sizing fields for production.','Six styles · Four sheets per style · 24 pages · Tap any sheet to enlarge']
]
function projectNotes(i){
 let [role,choice,spec]=notes[i]
 return '<div class="specs"><div><small>My role</small><strong>'+role+'</strong></div><div><small>Format & details</small><span>'+spec+'</span></div></div><details class="decision" open><summary>Design notes '+ic('next')+'</summary><p>'+choice+'</p></details>'
}



notes[19]=["Ghostwriting","Short paragraphs make this personal story easy to read on a phone. The last question asks hikers for specific feedback.","Ridge Atlas · LinkedIn · Original spec sample"]
notes[20]=["Scriptwriting","Cuts follow the original sounds. The final product shot holds long enough to read the line.","Phase · 15-second film · Original spec sample"]
;
// waves.js
const videoFiles=[{"name":"15 Aug AI.mp4","key":"video01","group":6,"w":1920,"h":1080,"audio":true,"seconds":66.866667,"frames":2006,"wave":[19,67,69,58,61,18,10,10,32,98,34,46,41,9,8,36,50,50,53,21,13,13,64,56,17,21,33,24,12,8,54,7,8,30,60,59,42,12,7,30,58,81,38,6,43,15,12,12,9,46,57,78,59,69,44,47,8,30,39,8,51,69,49,61,10,42,30,38,28,12,14,37,60,49,52,10,12,53,53,52,26,33,12,11,50,63,65,46,65,66,56,57,31,44,22,14,9,64,72,44,17,29,47,79,65,17,11,9,25,69,36,44,26,44,68,32,33,66,36,49,82,48,35,15,11,30,64,69,8,39,62,29,11,15,49,68,54,8,45,40,17,9,8,28,47,47,24,16,54,44,14,9,36,45,25,6,6,38,47,41,20,9,8,7,57,60,38,17,7,8,11,11,40,36,41,40,47,29,65,41,8,37,28,47,39,21,10,9,11,11,50,80,61,11,24,64,54,59,30,14,7,8,34,54,51,45,20,45,26,45,58,63,45,44,36,9,7,8,41,59,3,36,40,60,29,3,24,42,49,42,37,38,1,2,1,40,27,28,5,0]},{"name":"AI ads.mp4","key":"video02","group":6,"w":1440,"h":1080,"audio":true,"seconds":24.466667,"frames":734,"wave":[11,81,46,85,32,50,80,42,9,15,73,20,52,57,43,48,44,43,29,31,21,14,14,13,43,37,61,44,39,40,33,39,34,40,57,42,51,61,68,37,42,40,45,47,34,44,21,17,15,14,10,12,36,26,51,62,26,56,15,12,14,45,51,31,55,28,55,68,79,75,28,17,17,10,14,74,41,37,70,58,49,46,22,7,31,79,42,45,55,49,23,52,46,28,10,8,15,12,10,15,18,87,86,33,58,27,53,50,37,10,13,14,40,56,29,39,16,57,61,38,14,9,8,60,86,20,15,61,51,78,44,58,23,7,5,18,98,98,52,50,47,37,10,45,26,47,22,13,17,15,13,12,11,11,71,62,21,64,39,71,31,11,9,12,31,58,79,86,81,61,26,26,12,10,13,25,40,53,26,34,32,32,44,27,29,20,12,11,11,10,13,37,39,57,16,27,35,11,15,11,11,10,10,62,41,82,43,72,49,45,85,26,60,30,13,14,55,77,42,30,83,55,32,51,34,14,11,10,13,18,15,13,9,9,9,6,4,2,1,0]},{"name":"Atelier by adi (Motion design).mp4","key":"video03","group":7,"w":1080,"h":1920,"audio":true,"seconds":58.033333,"frames":1741,"wave":[51,62,57,80,62,5,58,65,76,84,69,46,38,73,85,57,51,80,74,31,51,78,62,80,58,35,65,37,83,77,69,66,49,65,49,5,90,76,89,67,51,94,82,58,79,74,50,42,62,77,68,61,81,58,65,56,71,55,81,71,51,47,61,72,62,56,62,44,33,60,72,46,68,47,67,47,61,65,57,67,72,61,87,72,47,49,47,78,55,66,72,55,62,64,80,60,76,67,38,57,65,40,44,73,79,74,55,61,90,65,82,90,82,82,53,38,81,84,69,63,78,60,56,51,50,35,55,68,42,50,66,54,48,76,68,78,71,53,48,86,73,61,61,68,73,78,55,64,24,73,28,63,91,86,76,55,63,58,75,40,42,61,74,54,55,57,61,51,89,76,84,62,37,24,71,76,84,72,62,69,3,69,59,32,86,78,59,79,68,98,55,60,49,64,56,59,77,39,56,42,60,61,53,80,62,73,51,79,79,82,77,89,80,50,57,50,47,50,41,77,74,59,36,54,65,71,65,61,75,20,1,1,1,1,1,1,1,1,1,1]},{"name":"Atelierby.adi AI Avatar (5+ millon reach).mp4","key":"video04","group":6,"w":1080,"h":1920,"audio":true,"seconds":27.166667,"frames":815,"wave":[38,20,10,10,16,38,11,16,17,25,35,7,15,16,28,32,13,22,21,50,33,29,31,33,46,44,30,31,34,46,35,25,30,27,25,6,9,4,25,31,11,7,18,30,27,6,14,14,35,23,11,16,15,37,17,12,16,16,37,14,10,15,25,35,8,15,16,30,32,6,15,13,32,28,13,11,6,36,20,12,11,18,38,15,12,18,24,37,10,13,16,27,33,5,19,24,49,44,44,46,49,69,43,25,28,27,41,24,21,24,24,41,25,23,18,26,40,20,14,18,32,32,9,15,16,34,26,8,14,14,36,20,14,16,16,39,28,10,10,20,34,10,15,18,29,35,10,19,19,32,31,14,16,25,24,20,20,28,15,28,20,27,16,16,33,30,12,16,21,31,8,20,16,28,31,13,6,17,88,79,28,56,65,94,62,39,69,73,98,58,55,51,69,91,46,57,66,82,87,37,68,78,93,81,52,98,73,94,79,72,71,69,19,28,33,29,22,18,19,15,12,12,7,7,7,5,3,3,2,2,1,1,0,0,0,0,0,0,0,0]},{"name":"Atelierby.adi edit.mp4","key":"video05","group":8,"w":1080,"h":1920,"audio":true,"seconds":77.9,"frames":2337,"wave":[63,83,37,26,52,67,38,58,48,43,67,55,68,68,45,42,71,59,61,34,79,12,63,56,62,56,56,58,47,81,60,69,80,44,71,58,56,65,81,40,52,54,71,41,70,51,67,53,56,50,59,78,45,58,34,50,69,53,75,67,63,57,68,43,63,68,77,54,61,56,59,61,45,48,58,67,69,64,61,58,52,82,84,48,46,54,57,58,52,63,32,70,71,73,60,62,57,50,40,75,55,62,69,76,73,76,54,39,61,81,40,57,75,45,98,64,65,56,68,50,52,16,78,60,74,54,62,49,86,58,84,64,71,40,49,68,74,54,73,36,58,74,72,54,80,68,62,75,65,73,67,54,39,64,42,56,56,48,60,70,73,40,76,62,58,82,68,62,73,49,44,54,56,83,70,83,44,58,65,59,61,68,79,73,72,54,69,79,56,58,79,54,63,53,52,59,41,58,57,48,37,45,61,73,71,55,73,66,68,47,68,79,44,54,61,48,61,74,77,74,30,86,68,63,48,50,53,80,67,49,71,16,22,10,12,7,11,4,15,4]},{"name":"Atelierby.adi Video edit.mp4","key":"video06","group":8,"w":1080,"h":1920,"audio":true,"seconds":50.066667,"frames":1502,"wave":[34,67,49,26,7,19,91,67,5,27,59,30,36,66,33,18,44,60,80,89,27,9,61,58,34,20,12,98,30,14,86,63,79,86,96,51,10,64,15,23,23,7,11,43,70,53,46,13,36,50,49,54,70,53,27,19,63,58,10,59,55,41,25,72,72,66,49,72,67,83,78,8,38,59,81,97,56,7,33,50,50,11,49,48,60,43,42,62,33,9,23,17,36,51,34,21,14,9,89,59,59,71,73,36,66,93,70,80,44,53,76,66,67,70,42,68,71,81,89,66,58,70,65,62,77,75,50,61,80,80,56,79,62,46,71,69,49,81,87,89,63,58,64,95,35,69,73,65,71,56,60,57,64,75,74,63,66,85,56,66,55,60,62,74,76,82,63,67,63,42,52,84,66,76,66,41,95,92,69,77,74,66,68,72,64,82,90,93,64,33,96,66,73,80,73,64,62,57,55,68,64,65,53,47,23,84,77,47,68,42,58,70,79,57,74,70,82,64,57,79,76,69,52,18,25,61,29,33,64,33,59,38,16,60,31,37,20,34,3,0]},{"name":"Edit 2.mp4","key":"video07","group":8,"w":1440,"h":1080,"audio":true,"seconds":60.666666,"frames":1820,"wave":[40,65,65,50,48,57,52,71,44,36,59,55,79,52,58,64,50,52,64,61,48,36,58,55,51,51,55,58,59,70,53,51,62,58,52,67,42,71,70,75,30,46,54,64,80,56,72,71,70,42,43,97,68,72,46,26,42,56,47,29,30,57,42,29,77,55,42,35,34,53,66,50,42,47,52,48,48,58,40,52,61,43,28,34,48,43,31,42,29,34,51,39,52,60,48,61,28,68,57,53,67,46,44,39,69,63,29,46,60,60,44,65,43,60,42,31,33,34,37,32,42,52,41,56,78,70,59,71,65,69,56,57,60,63,65,49,64,59,65,50,45,39,72,46,39,55,64,66,53,51,41,25,55,57,61,74,65,44,62,43,40,19,53,57,87,56,67,46,69,66,40,63,56,55,49,54,74,69,63,53,70,63,53,29,84,73,76,81,49,89,66,79,53,82,32,77,64,70,38,98,10,88,66,78,41,61,42,50,75,40,60,40,43,53,52,48,53,58,51,50,51,15,56,58,54,51,47,66,55,31,13,6,10,4,11,1,0,0,0,0]},{"name":"Edit 3.mp4","key":"video08","group":8,"w":1080,"h":1920,"audio":true,"seconds":42.233333,"frames":1267,"wave":[19,66,75,50,73,79,53,56,86,81,57,59,72,42,79,53,19,75,72,34,64,56,52,68,57,78,68,45,51,34,44,53,49,60,50,70,65,82,79,51,38,46,47,57,78,2,36,55,66,54,55,15,57,53,79,29,68,35,60,86,53,78,58,83,83,62,62,43,43,48,56,66,52,38,87,89,85,65,20,62,62,69,63,66,63,59,55,69,31,25,76,54,48,48,60,71,55,7,71,81,43,63,69,30,74,71,86,79,71,68,52,53,50,77,73,57,74,72,80,61,68,53,76,86,53,56,77,49,9,57,81,63,48,67,55,54,83,35,2,3,88,47,81,43,43,60,62,57,83,90,75,81,79,84,89,39,73,67,67,10,52,43,75,53,72,59,55,44,22,79,62,36,50,79,70,75,98,86,79,69,36,74,50,42,67,39,51,61,15,55,44,25,46,92,54,52,78,33,86,62,28,87,75,69,82,48,38,78,80,78,83,26,23,74,56,57,40,73,88,70,34,68,76,70,50,60,69,51,60,71,42,84,42,36,58,49,74,75,58,5]},{"name":"edit.mp4","key":"video09","group":8,"w":1080,"h":1920,"audio":true,"seconds":25.766667,"frames":773,"wave":[90,76,60,75,83,55,37,48,59,48,65,60,50,79,51,42,37,64,71,33,74,30,89,94,21,67,67,57,11,8,73,60,66,10,49,38,61,47,93,41,33,55,47,77,72,50,55,30,32,52,66,65,39,70,59,45,51,48,40,36,49,47,20,19,9,9,9,16,84,61,4,47,48,78,66,22,7,8,60,51,55,27,54,70,98,72,62,45,28,48,36,43,78,20,7,9,5,2,12,89,87,73,58,32,12,8,11,21,47,14,83,90,68,95,46,67,45,73,50,35,50,13,14,11,5,2,54,36,60,69,5,42,49,83,18,43,12,29,25,27,6,47,40,66,63,44,32,26,41,12,21,22,18,7,19,12,51,33,18,44,30,13,25,22,18,43,72,52,24,15,23,12,36,12,7,9,6,3,46,33,37,41,65,36,37,59,61,31,37,51,43,5,75,42,23,18,18,15,16,17,13,6,5,58,21,21,62,46,23,58,43,53,21,45,59,10,30,23,45,31,16,31,67,58,15,70,49,55,7,32,33,30,31,30,26,9,4,2,0,0]},{"name":"Motion graphic.mp4","key":"video10","group":7,"w":720,"h":1280,"audio":true,"seconds":26.033333,"frames":781,"wave":[86,31,5,3,5,3,30,6,1,2,9,3,3,4,40,86,10,30,30,7,2,2,2,58,70,8,5,4,5,32,14,7,5,15,9,21,28,15,85,26,19,41,10,1,2,2,45,90,84,68,66,64,52,37,36,27,19,84,58,26,9,62,68,34,42,49,94,86,70,59,89,91,71,67,67,48,47,36,26,23,70,66,32,17,46,78,38,43,27,89,93,70,53,80,93,71,71,69,47,50,37,30,26,54,80,39,17,16,80,53,32,39,72,97,76,64,76,95,76,72,62,61,51,36,35,38,28,83,48,26,12,67,63,33,60,59,13,46,56,26,86,86,70,68,63,51,43,36,25,22,73,64,30,12,54,75,33,42,38,91,88,71,60,85,95,71,68,67,45,51,35,28,25,59,74,32,18,34,82,44,36,32,82,98,68,57,77,88,71,71,64,59,53,39,39,27,46,80,48,21,11,74,59,31,43,68,97,77,68,64,90,85,71,67,65,54,39,42,39,18,67,44,21,11,32,34,16,16,18,28,24,16,12,8,5,3,2,0,0,0]},{"name":"Mugdh 1 AI Gen.mp4","key":"video11","group":6,"w":2880,"h":2160,"audio":true,"seconds":43.633333,"frames":1309,"wave":[30,55,34,25,35,54,64,38,35,37,34,10,6,46,72,52,37,56,49,20,51,50,48,50,40,25,5,1,21,72,61,98,42,9,57,63,53,33,34,50,19,16,9,15,42,17,57,78,35,66,71,20,9,40,17,23,62,51,12,40,71,47,46,12,50,14,48,30,47,39,67,67,56,30,30,12,9,31,47,22,23,22,27,63,42,50,30,16,18,48,70,27,45,67,32,40,44,32,27,18,12,30,48,52,19,16,44,23,27,24,13,67,19,16,16,60,51,53,44,53,16,50,54,11,37,58,60,62,27,45,35,47,36,44,33,17,40,33,46,73,48,49,58,46,44,62,66,24,6,56,59,44,49,54,67,52,66,26,23,4,9,32,60,28,53,51,51,35,31,27,4,14,67,53,16,47,47,51,45,50,48,62,23,21,8,56,56,36,34,18,4,9,42,35,61,79,56,19,17,27,22,21,10,19,59,48,56,65,42,77,81,51,34,63,47,71,12,9,9,8,5,24,16,14,34,26,27,24,5,21,17,37,6,29,4,26,27,5,2,1]},{"name":"Performance ads.mp4","key":"video12","group":8,"w":1080,"h":1920,"audio":true,"seconds":41.766667,"frames":1253,"wave":[0,55,54,58,28,61,32,41,47,32,27,26,35,24,30,48,21,20,47,30,36,39,40,27,63,61,75,34,45,51,34,53,51,37,36,36,43,64,93,69,51,56,67,28,67,65,32,32,29,30,42,39,32,33,31,67,61,43,40,23,15,56,48,57,63,48,39,31,28,56,38,52,41,46,32,51,21,35,54,98,58,43,72,65,52,63,72,25,35,30,49,21,42,38,53,59,71,38,70,24,39,48,45,71,26,14,29,48,58,42,33,34,41,38,54,53,46,45,57,20,43,23,36,15,25,42,53,38,11,8,24,67,53,47,89,30,61,55,81,29,47,79,32,45,46,47,62,27,49,43,37,35,34,54,47,41,41,44,37,19,50,54,46,81,34,51,29,51,37,68,67,39,21,76,9,58,63,75,56,15,56,72,73,35,55,57,40,73,63,75,14,29,31,54,51,59,44,70,38,49,68,52,48,61,48,67,31,76,26,38,37,24,79,33,25,28,54,63,54,73,37,62,48,35,31,44,33,75,35,34,44,71,45,32,44,11,55,60,50,14]},{"name":"Podcast edit.mp4","key":"video13","group":8,"w":1080,"h":1920,"audio":true,"seconds":54.8,"frames":1644,"wave":[51,17,10,76,86,69,68,63,54,56,70,56,77,48,45,35,12,11,40,77,61,36,48,35,36,11,51,32,33,33,19,16,13,10,10,8,66,42,78,92,33,80,64,42,43,33,12,12,10,10,11,40,67,93,58,69,41,61,70,39,85,72,74,76,24,20,11,56,40,80,61,61,57,71,33,42,61,67,65,60,60,42,68,32,12,14,59,72,70,56,46,55,34,13,61,50,69,63,75,61,53,65,71,67,62,48,29,45,46,25,48,36,31,5,48,24,67,30,9,47,69,86,47,44,17,60,67,50,34,53,69,66,39,47,31,67,31,56,53,57,18,14,11,11,79,89,76,38,58,67,65,71,34,8,8,51,60,69,61,25,10,11,48,55,47,35,12,31,72,61,58,77,31,66,74,54,63,36,45,54,40,38,47,48,75,52,53,54,57,49,36,45,58,45,20,11,13,98,63,72,25,76,57,16,14,36,49,63,52,52,47,56,75,68,58,38,15,61,51,8,7,65,60,30,58,32,65,20,3,71,3,79,73,56,32,33,55,70,13,0]},{"name":"Rank edit.mp4","key":"video14","group":8,"w":1080,"h":1920,"audio":true,"seconds":42.266667,"frames":1268,"wave":[30,50,59,47,54,44,32,62,44,46,46,4,4,33,23,35,19,14,4,50,33,55,34,61,48,59,28,62,34,46,57,30,41,60,40,62,49,42,28,24,27,41,43,50,24,48,31,34,61,65,36,54,38,64,53,41,50,60,30,28,49,46,54,68,24,53,34,24,53,42,46,26,21,41,40,37,56,42,37,32,38,27,24,21,68,60,46,28,81,23,75,64,55,47,41,50,57,58,42,37,51,72,43,33,43,33,30,40,39,27,50,44,31,26,22,44,34,61,42,46,27,29,31,32,60,61,51,68,37,36,33,56,41,45,61,60,36,36,38,40,29,46,26,29,38,25,53,37,45,51,47,46,31,24,21,33,47,22,64,27,32,30,33,55,67,69,35,45,45,39,67,61,54,33,62,71,27,21,21,44,62,59,54,57,27,31,52,40,47,58,71,53,71,45,24,25,42,31,23,45,39,26,16,4,39,44,50,75,33,55,45,79,26,98,75,20,4,8,53,34,61,50,46,52,19,4,4,10,47,42,54,17,37,50,29,59,6,2,1,1]},{"name":"Tripsee 1.mp4","key":"video15","group":8,"w":1080,"h":1920,"audio":true,"seconds":54.8,"frames":1644,"wave":[64,51,27,79,56,75,74,53,69,64,61,54,56,61,67,39,40,67,71,71,72,55,45,49,55,68,55,51,62,49,65,51,58,42,48,56,59,39,65,55,56,63,69,41,70,22,77,20,44,68,55,52,55,30,63,55,72,37,47,47,59,30,57,53,68,40,34,65,54,56,52,77,31,80,69,42,83,76,79,16,55,59,51,61,39,51,77,62,58,47,60,60,37,49,63,54,79,69,65,49,32,59,70,46,80,51,68,63,45,61,36,66,45,57,63,53,65,72,52,78,46,47,45,50,37,54,57,67,63,48,49,36,10,58,56,23,69,53,31,72,74,54,59,73,66,41,44,62,53,52,51,66,29,49,47,52,62,73,47,74,64,63,56,38,78,51,65,53,5,57,65,64,52,49,64,50,58,31,86,54,51,35,72,39,78,29,78,33,56,64,44,33,72,43,40,45,58,78,45,63,70,45,47,48,72,61,67,54,39,60,67,52,29,41,70,56,34,55,36,44,98,90,68,67,16,5,3,4,4,5,5,4,4,6,5,3,4,3,2,1]},{"name":"TRQ 23 June.mp4","key":"video16","group":8,"w":1080,"h":1920,"audio":true,"seconds":56.533333,"frames":1696,"wave":[30,46,52,36,38,37,38,24,7,15,43,45,24,17,24,54,67,87,41,44,26,26,21,47,35,35,21,24,23,46,14,7,61,60,39,30,39,21,12,43,44,23,38,47,48,29,27,22,31,55,19,34,59,40,6,46,46,13,22,7,28,47,28,12,35,29,38,44,32,18,27,17,29,24,21,15,14,10,19,45,31,22,37,18,14,22,20,47,31,15,17,21,38,64,11,53,31,20,59,37,7,10,91,71,21,7,63,57,50,43,30,27,33,30,51,24,29,23,16,29,48,43,56,23,15,20,55,26,22,47,28,14,33,34,20,14,24,68,48,32,77,58,52,20,29,55,63,44,26,52,26,20,77,69,59,40,56,19,11,34,78,27,47,98,42,36,53,51,48,70,39,43,14,51,36,74,51,30,25,30,29,21,15,25,36,29,4,52,69,36,39,53,57,40,79,41,55,65,51,20,49,59,32,12,9,54,76,50,26,48,83,98,79,41,34,66,36,31,82,32,25,49,54,54,28,42,33,51,73,51,45,30,47,48,45,48,35,33,18,2]},{"name":"UGC edit.mp4","key":"video17","group":8,"w":3840,"h":2160,"audio":true,"seconds":37.566667,"frames":1127,"wave":[42,84,33,79,45,34,80,35,36,27,40,21,36,38,81,80,87,38,44,50,44,96,56,47,62,54,51,49,69,45,42,52,53,42,48,32,27,44,39,25,33,57,73,41,60,76,27,74,36,51,44,57,41,56,52,47,52,39,68,53,49,32,46,90,37,39,20,72,63,57,44,72,55,48,39,70,61,60,29,50,35,51,73,53,67,55,68,59,43,64,65,51,62,27,39,34,56,25,27,79,58,74,53,92,34,51,9,83,26,52,93,75,58,52,35,57,59,24,27,47,54,52,63,43,54,65,84,78,27,69,45,60,66,46,23,81,98,55,78,58,65,95,64,61,66,43,59,43,50,28,56,29,87,27,60,68,51,67,40,74,36,60,43,53,41,20,41,44,45,30,52,62,50,46,76,65,28,79,60,42,31,46,23,37,68,47,35,60,68,25,55,51,71,56,34,81,63,63,54,53,75,35,49,25,28,40,69,34,49,66,59,83,64,44,31,49,37,31,35,8,15,30,22,5,24,29,3,16,28,17,13,28,28,7,19,27,10,10,20,9]},{"name":"Video edit 2.mp4","key":"video18","group":8,"w":1080,"h":1920,"audio":true,"seconds":44.433333,"frames":1333,"wave":[47,56,69,83,79,57,46,70,56,54,65,75,66,87,78,88,50,51,69,89,60,62,71,58,51,56,67,72,50,68,61,74,67,68,46,80,65,60,63,53,46,54,78,68,98,56,71,84,48,72,72,62,46,63,58,62,67,59,64,65,73,76,82,43,38,74,81,73,43,74,29,76,77,69,72,60,76,47,61,73,54,90,66,60,67,72,64,54,52,67,56,60,75,81,51,43,77,62,67,64,75,64,63,36,82,49,64,70,38,57,63,58,52,69,63,53,63,76,68,61,53,66,67,49,67,80,56,67,69,74,85,48,63,59,61,75,74,69,78,69,55,56,69,50,60,58,53,55,70,59,89,58,77,48,79,47,48,70,76,62,68,60,86,69,82,90,42,58,67,81,64,40,65,55,98,72,49,86,52,65,61,59,65,68,80,90,46,77,59,66,71,74,61,55,53,63,71,70,59,61,52,65,85,40,61,49,63,85,73,67,58,77,59,81,56,71,46,40,58,56,66,64,51,67,61,81,43,61,51,73,60,57,83,71,53,16,5,4,4,2]},{"name":"Video edit.mp4","key":"video19","group":8,"w":1080,"h":1920,"audio":true,"seconds":58.066667,"frames":1742,"wave":[55,60,63,71,70,67,79,62,43,75,91,93,67,68,86,83,73,67,56,58,89,86,92,59,69,61,52,63,62,58,32,89,75,71,68,60,53,47,67,43,83,72,73,65,69,75,82,53,52,69,74,51,77,67,89,70,62,49,54,66,61,62,85,57,55,40,79,43,70,55,85,68,64,59,59,64,31,72,63,84,68,75,80,77,57,65,62,41,52,76,55,63,74,60,43,43,60,40,60,69,54,70,82,91,61,55,58,63,73,64,55,87,67,73,73,67,66,49,50,63,52,61,66,80,68,70,77,86,62,58,39,23,61,88,69,70,73,98,52,73,45,73,62,64,78,68,44,46,64,76,48,70,71,65,67,55,86,60,79,83,86,71,66,74,57,44,61,77,75,48,49,75,71,78,78,77,67,77,66,75,70,74,75,62,79,73,83,62,97,92,54,67,70,73,71,58,62,56,61,82,77,73,45,80,59,77,72,79,56,58,62,67,53,88,69,52,70,77,45,67,64,51,92,63,64,64,68,66,42,70,67,78,77,63,77,82,84,80,91,39]}]

;
// videos.js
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

;
// folders.js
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


;
// desktop.js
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
$('#folders').innerHTML=[1,0,5,2,3,4,-1].map(box).join('').replaceAll(' src=', ' data-paper=')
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


;
// room.js
const T=THREE, V=T.Vector3,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t
function makeRoom(){
const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.03,90)
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
const rgb=(c,metalness=0,roughness=.55)=>new T.MeshStandardMaterial({color:c,metalness,roughness})
const black=rgb(0x171819,.28),metal=rgb(0x888888,.58,.3),paper=rgb(0xf4f4f4),wood=rgb(0x292729),graph=rgb(0x484847,.34)
function mesh(g,shape,mat,x,y,z){let m=new T.Mesh(shape,typeof mat==='number'?rgb(mat):mat);m.position.set(x,y,z);g.add(m);return m}
const cube=new T.BoxGeometry(1,1,1),square=new T.PlaneGeometry()
function box(g,w,h,d,mat,x,y,z){let m=mesh(g,cube,mat,x,y,z);m.scale.set(w,h,d);return m}
function cyl(g,r,h,mat,x,y,z,r2=r){return mesh(g,new T.CylinderGeometry(r,r2,h,48),mat,x,y,z)}
function draw(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx}
let tex={},loader=new T.TextureLoader()
function plane(g,w,h,art,x,y,z){
 if(typeof art!=='object'){if(!tex[art]){let t=tex[art]=loader.load(textures[art]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4}art=tex[art]}
 let m=mesh(g,square,new T.MeshBasicMaterial({map:art}),x,y,z);m.scale.set(w,h,1);return m
}
const radial=draw(128,128,c=>{let grad=c.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#fff');grad.addColorStop(.35,'#ffffff90');grad.addColorStop(1,'#ffffff00');c.fillStyle=grad;c.fillRect(0,0,128,128)})
function shadow(g,x,z,w,d){let m=plane(g,w,d,radial,x,.009,z);m.rotation.x=-Math.PI/2;Object.assign(m.material,{transparent:true,depthWrite:false,opacity:.87});m.material.color.set(0)}
const env=group(scene),desk=group(scene),laptop=group(desk),lamp=group(desk,4.49,0,-.38),books=group(env,-5.05,3.05,-3.4),shelf=group(env,5.05,3.05,-3.4)
const city=plane(env,42,18.2,'city',0,2.5,-10)
const daylight=new T.MeshBasicMaterial({color:0xfff8ef,transparent:true,depthWrite:false,opacity:0})
mesh(env,new T.PlaneGeometry(32,38),daylight,0,1,-6)
for(let i=-2;i<=2;i++)box(env,.095,36,.15,black,i*1.52,1,-4)
for(let side of [-1,1]){
 box(env,8,36,.4,wood,side*7,1,-4.2)
 for(let i=0;i<35;i++)box(env,.074,36,.12,graph,side*(3.1+i*.158),1,-3.96)
 box(env,.12,36,.2,metal,side*3,1,-4)
}
box(env,46,.2,85,rgb(0x171717,0,.95),0,-2.8,1)
let grain=draw(1024,512,(c,w,h)=>{c.fillStyle='#575554';c.fillRect(0,0,w,h);for(let i=0;i<5700;i++){c.fillStyle=Math.random()>.5?'#ffffff0c':'#00000010';c.fillRect(Math.random()*w-180,Math.random()*h,Math.random()*480,.7)}})
let top=rgb(0x999999,.14,.47);top.map=grain
box(desk,11,.2,4.5,top,0,-.1,.5)
for(let s of [-1,1]){box(desk,1.35,2.6,3.8,wood,4.35*s,-1.47,.46);for(let i=0;i<4;i++)box(desk,1.31,.59,.03,black,4.35*s,-.55-.63*i,2.38)}
shadow(desk,0,1,5,3.4);shadow(desk,-4.05,-.5,2.6,2.1);shadow(desk,0,.98,4.4,3.0)
box(laptop,3.34,.084,2.04,metal,0,.055,.96)
box(laptop,1.2,.01,.68,graph,0,.1,1.52)
box(laptop,1.18,.01,.66,metal,0,.107,1.52)
let keys=draw(1024,320,(c,w,h)=>{c.fillStyle='#8d9091';c.fillRect(0,0,w,h);for(let j=0;j<6;j++)for(let i=0;i<15;i++){c.fillStyle='#101112';c.beginPath();c.roundRect(i*68,j*53,63,47,6);c.fill();c.fillStyle='#bbb';c.font='14px Arial';c.fillText(('1234567890QWERTYUIOPASDFGHJKLZXCVBNM')[(j*15+i)%36],i*68+25,j*53+25)}c.fillStyle='#090909';c.fillRect(275,265,410,48)})
const board=plane(laptop,2.85,.89,keys,0,.102,.55);board.rotation.x=-Math.PI/2
const lid=group(laptop,0,.115,-.009)
box(lid,3.34,2.06,.07,metal,0,1.03,0);box(lid,3.29,2.014,.06,black,0,1.03,.014)
const display=box(lid,3.18,1.88,.008,new T.MeshBasicMaterial({color:0x050505}),0,1.04,.05)
display.material.map=plane(lid,0,0,'wave',0,0,0).material.map

for(let side of [-1,1]){
 let speaker=group(desk,side*2.28,0,-.68);speaker.rotation.y=-side*.13;shadow(speaker,0,0,1.55,1.3)
 box(speaker,.79,1.34,.68,black,0,.67,0)
 for(let [r,y] of [[.313,.43],[.18,1.01]]){
  for(let [s,mat,z] of [[1,metal,.347],[.975,black,.36],[.8,graph,.369],[.46,black,.38]])cyl(speaker,r*s,.021,mat,0,y,z).rotation.x=Math.PI/2
 }
}
shadow(desk,4.49,-.4,1.6,1.7)
cyl(lamp,.53,.07,metal,0,.055,0);cyl(lamp,.048,2,metal,0,1,0)
let shade=mesh(lamp,new T.SphereGeometry(.76,48,22,0,Math.PI*2,0,Math.PI/2),black,0,1.8,0);shade.scale.y=.78
cyl(lamp,.76,.036,metal,0,1.8,0)
let bulb=cyl(lamp,.74,.04,new T.MeshBasicMaterial(),0,1.77,0)
let pool=new T.PointLight(0xf9f9f7,5,5,1.6);pool.position.y=1.48;lamp.add(pool)
let glow=plane(lamp,2.8,1.5,radial,0,1.69,.8);Object.assign(glow.material,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});glow.material.color.set(0xffffff)
const phone=group(desk,2.38,.045,1.4);phone.rotation.y=-.3;phone.rotation.x=-.22
box(phone,.84,1.65,.08,metal,0,.83,0);box(phone,.83,1.64,.05,black,0,.83,.02)
let fold=draw(480,960,(c,w,h)=>{
c.fillStyle='#f6f6f4';c.fillRect(0,0,w,h);c.fillStyle='#171718';c.font='bold 32px Arial';c.fillText('LL',34,65);c.font='26px Arial';c.fillText('STUDIO',345,63)
c.font='italic 83px Georgia';c.fillText('Interfaces',34,202)
for(let [i,text] of ['Coffee','Travel','Audio'].entries()){
 let y=277+i*208;c.fillStyle=['#161616','#dfdfdf','#29292a'][i];c.beginPath();c.roundRect(28,y,424,188,31);c.fill();c.fillStyle=i===1?'#181818':'#fff';c.font='32px Arial';c.fillText(text,60,y+103)
 c.save();c.translate(351,y+95);c.strokeStyle=c.fillStyle;c.lineWidth=2.5
 for(let j=0;j<12;j++){c.beginPath();if(i===0){c.rotate(.14);c.rect(-41,-41,82,82)}else if(i===1){c.moveTo(-64+j*12,47);c.lineTo(-64+j*12,Math.cos(j*.45)*27-j*2)}else{c.ellipse(0,0,24+j*3,55-j*3,.17*j,0,Math.PI*2)}c.stroke()}c.restore()
}
})
plane(phone,.783,1.56,fold,0,.832,.048)
shadow(desk,2.38,1.48,1.45,.9)
let dock=box(desk,.98,.07,.45,graph,2.38,.045,1.34);dock.rotation.y=-.3
box(desk,.22,.42,.07,metal,2.48,.23,1.15).rotation.x=-.35
const note=group(desk,-2.94,.065,1.38);note.rotation.y=.14
box(note,2.57,.045,1.68,black,0,-.027,0)
let pg=draw(1800,1150,(c,w,h)=>{
 c.fillStyle='#fafaf9';c.fillRect(0,0,w,h)
 c.fillStyle='#161619';c.font='bold 33px Arial';c.fillText('FIELD NOTES',65,75)
 c.font='27px Arial';c.fillText('VOL. 01',719,75);c.fillText('LAKSHAY LAMBHA',960,75);c.fillText('ESSAYS',1626,75)
 c.fillRect(66,100,752,3);c.fillRect(958,100,772,3)
 c.font='141px Arial';c.letterSpacing='-7px';c.fillText('How ideas',55,338)
 c.font='italic 173px Georgia';c.fillText('get made.',65,494);c.letterSpacing='0px'
 c.font='29px Georgia'
 ;['The first line is a promise.','The rest of the film has to','keep it. Before the camera','comes out, I write down the','one thing worth watching.'].forEach((l,i)=>c.fillText(l,68,681+i*42))
 c.font='26px Arial';c.fillText('01',68,1082);c.fillText('02',1695,1082)
 c.fillRect(68,1020,758,2);c.fillRect(958,1020,772,2)
 c.font='italic 33px Georgia';c.fillText('On writing for the cut',490,1084);c.fillText('Atelier by Adi, a study in light.',958,974)
})
let pic=new Image();pic.onload=()=>{
 let c=pg.image.getContext('2d');c.save();c.filter='grayscale(100%)';c.drawImage(pic,8,0,850,870,958,138,770,788);c.restore()
 let grad=c.createLinearGradient(754,0,1050,0)
 for(let [p,col] of [[0,'#0000'],[.31,'#0001'],[.5,'#0007'],[.65,'#0002'],[1,'#0000']])grad.addColorStop(p,col)
 c.fillStyle=grad;c.fillRect(751,0,305,1150);pg.needsUpdate=true
};pic.src=textures.adi1
const stock=rgb(0xf5f5f5),edge=rgb(0xb9b9b9)
for(let i=0;i<5;i++)box(note,2.54-i*.006,.017,1.65,i%2?edge:stock,0,i*.016,0)
const leaves=new T.PlaneGeometry(2.53,1.65,80,1)
let verts=leaves.attributes.position
for(let i=0;i<verts.count;i++){
 let f=Math.abs(verts.getX(i))/1.265
 verts.setZ(i,.025+.094*Math.sin(Math.PI*f**.57))
}
leaves.computeVertexNormals()
const paperSheet=mesh(note,leaves,new T.MeshBasicMaterial({map:pg,side:T.DoubleSide}),0,.063,0)
paperSheet.rotation.x=-Math.PI/2
shadow(desk,-2.94,1.4,3.86,2.56)
for(let i=0;i<4;i++){let book=box(desk,1.32,.17,1.17,[paper,graph,paper,black][i],-4.08,i*.17+.09,-.51);book.rotation.y=i*.09}
cyl(desk,.25,.45,paper,-4.08,.91,-.51);cyl(desk,.23,.012,black,-4.08,1.136,-.51)
mesh(desk,new T.TorusGeometry(.13,.035,8,32),paper,-3.8,.91,-.51)
const reels=[]
function displayCard(g,number,entries){
 const skin=draw(1440,1100,(c,w,h)=>{
  function block(x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
  block(0,0,w,h,78,'#777');block(5,5,w-10,h-10,73,'#131316')
  block(23,23,w-46,h-46,59,'#f8f8f7')
  c.fillStyle='#161616';c.font='500 42px Arial';c.fillText(number===1?'Brand studies':'Product studies',78,107)
  c.font='31px Arial';c.fillText('0'+number+'   /   02',1205,104)
 })
 const panel=plane(g,4.08,4.08*1100/1440,skin,0,.39,0)
 panel.material.transparent=true;panel.material.alphaTest=.05;panel.userData.projects=entries.map(x=>x[2])
 const c=skin.image.getContext('2d')
 entries.forEach(([key,label],j)=>{
  let im=new Image()
  im.onload=()=>{
   const x=74+j%2*663,y=151+Math.floor(j/2)*459
   c.save();c.translate(x,y);c.beginPath();c.roundRect(0,0,629,373,42);c.clip()
   c.fillStyle='#dededc';c.fillRect(0,0,629,373);c.filter='grayscale(100%)'
   let scale=Math.max(629/im.width,373/im.height)
   if(key==='sage7')c.drawImage(im,378,99,547,324,0,0,629,373)
   else if(key==='adi1')c.drawImage(im,0,239,864,513,0,0,629,373)

   else if(key==='oil'){
    const grad=c.createLinearGradient(0,0,629,369);grad.addColorStop(0,'#bbb');grad.addColorStop(.54,'#eee');grad.addColorStop(1,'#aaa');c.fillStyle=grad;c.fillRect(0,0,629,373)
    c.shadowBlur=18;c.shadowColor='#18181848';c.shadowOffsetX=12;c.shadowOffsetY=14
    c.drawImage(im,14,15,345,345)
    let jar=new Image();jar.onload=()=>{c.save();c.translate(x,y);c.beginPath();c.roundRect(0,0,629,373,42);c.clip();c.filter='grayscale(100%)';c.shadowBlur=25;c.shadowColor='#0004';c.drawImage(jar,86,5,627,389);c.restore();skin.needsUpdate=true};jar.src=textures.jar
   }
   else if(key==='pike')c.drawImage(im,im.width*.029,im.height*.335,im.width*.56,im.height*.34,0,0,629,373)
   else if(key==='air'){c.fillStyle='#eee';c.fillRect(0,0,629,373);c.drawImage(im,95,-55,439,439)}
   else if(key==='bag'){c.fillStyle='#fefefe';c.fillRect(0,0,629,373);c.drawImage(im,-30,-20,700,433)}
   else c.drawImage(im,(629-im.width*scale)/2,(373-im.height*scale)/2,im.width*scale,im.height*scale)
   c.restore()
   c.font='500 34px Arial';c.fillStyle='#292929';c.fillText(label,x+5,y+418);skin.needsUpdate=true
  }
  im.src=key==='v0'?file('v0.jpg'):textures[key]
 })
 const images=number===1?['sage10','adi7','v6','web-serum']:['g120','makhana1','p1','web-air']
 const state={alt:null,phase:number*.57,ready:0};reels.push(state)
 if(!lean)Promise.all(images.map(key=>{const img=new Image();img.src=file(key+'.jpg');return img.decode().then(()=>img)})).then(pics=>{
   const slide=draw(1440,1100,c=>{
    c.drawImage(skin.image,0,0)
    pics.forEach((img,j)=>{
     let x=74+j%2*663,y=151+Math.floor(j/2)*459,k=Math.max(629/img.width,373/img.height)
     c.save();c.translate(x,y);c.beginPath();c.roundRect(0,0,629,373,42);c.clip();c.filter='grayscale(100%)';c.drawImage(img,(629-img.width*k)/2,(373-img.height*k)/2,img.width*k,img.height*k);c.restore()
     c.fillStyle='#fafafa';c.fillRect(x,y+375,626,60);c.fillStyle='#252525';c.font='500 34px Arial';c.fillText(entries[j][1],x+5,y+418)
    })
   })
   const alt=plane(g,4.08,4.08*1100/1440,slide,0,.39,.004);alt.renderOrder=3
   Object.assign(alt.material,{transparent:true,depthWrite:false,opacity:0})
   state.alt=alt;state.ready=4
 }).catch(()=>{})
 g.rotation.y=number===1?.092:-.092
}
displayCard(books,1,[['sage7','Saajvan',3],['adi1','Atelier by Adi',4],['v0','Vyomveda',17],['oil','Ounce',5]])
displayCard(shelf,2,[['bag','PBS',6],['mak','Uncle’s Choice',9],['pike','Pike',18],['air','Air Hawks',7]])
for(let g of [books,shelf]){
 box(g,3.94,.075,.58,graph,0,-1.38,0)
 let a=new T.PointLight(0xfff7ee,2,4);a.position.set(0,2,.6);g.add(a)
}
const sun=new T.DirectionalLight(0xf6f6f6,2.3);sun.position.set(-4,6,2);scene.add(sun)
const amb=new T.HemisphereLight(0xf4f4f4,0xb6ada0,1.3);scene.add(amb)
sun.castShadow=!lean
sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-6,top:6,near:.1,far:22})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.normalBias=.012;sun.shadow.bias=-.00025;sun.shadow.radius=3
desk.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial){o.castShadow=true;o.receiveShadow=true}})
env.children.find(o=>o.position.y===-2.8).receiveShadow=true
let rim=new T.DirectionalLight(0xf2f3f5,3.3);rim.position.set(1,4,-5);scene.add(rim)
const markers=[[display,'Open desktop',3],[books,'Brands',4],[shelf,'Design',5],[phone,'Digital',6],[note,'Words',7],[lamp,'Light',-1]]
const spots=markers.map(([obj,label,n])=>{
 let b=document.createElement('button');b.className='glass';b.innerHTML=ic(({3:"pc",4:"brand",5:"design",6:"ui",7:"note"})[n]||"lamp")+label
 b.onclick=()=>act(n)
 $('#hotspots').append(b);return b
})
const ray=new T.Raycaster(), targets=[[laptop,3],[books,4],[shelf,5],[phone,6],[note,7],[lamp,-1]]
function pick(x,y){
 ray.setFromCamera({x,y},camera)
 let match=null,dist=Infinity
 for(let [obj,n] of targets){
  const hit=ray.intersectObject(obj,true).find(h=>(!h.object.material.transparent||h.object.userData.projects)&&h.object.visible)
  if(hit&&hit.distance<dist){dist=hit.distance;match=n;const ids=hit.object.userData.projects;if(n===6&&hit.uv&&hit.uv.y<.71)match=110+Math.min(2,Math.floor((.71-hit.uv.y)*4.6));if(ids&&hit.uv)match=100+ids[(hit.uv.x>.5?1:0)+(hit.uv.y<.47?2:0)]}
 }
 return match
}
const airborne=new T.BufferGeometry(),dustCount=lean?100:480
const motes=new Float32Array(dustCount*3)
for(let j=0;j<dustCount;j++){motes[j*3]=(Math.random()-.5)*11;motes[j*3+1]=Math.random()*5;motes[j*3+2]=Math.random()*4-3}
airborne.setAttribute('position',new T.BufferAttribute(motes,3))
const specks=new T.Points(airborne,new T.PointsMaterial({map:radial,size:.033,transparent:true,depthWrite:false,opacity:.39}));desk.add(specks)
const vapour=Array.from({length:lean?9:23},()=>{let puff=new T.Sprite(new T.SpriteMaterial({map:radial,transparent:true,depthWrite:false}));desk.add(puff);return puff})
const shine=plane(lid,3.18,1.88,draw(256,128,c=>{let g=c.createLinearGradient(0,0,256,96);['#fff0','#ffffff2b','#fff0','#ffffff04','#fff0'].forEach((v,i)=>g.addColorStop(.25*i,v));c.fillStyle=g;c.fillRect(0,0,256,128)}),0,1.04,.056)
Object.assign(shine.material,{transparent:true,depthWrite:false});shine.material.map.wrapS=T.RepeatWrapping
const litKey=box(laptop,.17,.012,.13,new T.MeshBasicMaterial({color:0xfafafa,transparent:true,opacity:.4}),0,.11,0)
const turning=new T.PlaneGeometry(1.265,1.65,36,2),sheet=mesh(note,turning,new T.MeshBasicMaterial({map:pg,side:T.DoubleSide}),0,.072,0)
sheet.rotation.x=-Math.PI/2;sheet.visible=false
const turningPos=turning.attributes.position
for(let j=0;j<turningPos.count;j++)turning.attributes.uv.setX(j,.5+turning.attributes.uv.getX(j)*.5)
let startTurn=0
function turn(){
 if(startTurn)return
 if(reduce.matches){visit(7);return}
 startTurn=performance.now();sheet.visible=true
}
function motion(z,dx,dy,day){
 const time=reduce.matches?0:performance.now()/1000
 const breathing=1-ease(z/.65)
 specks.position.set(.08*Math.sin(time*.24),.08*Math.sin(time*.48),0);specks.material.opacity=breathing*(.36-day*.19)
 vapour.forEach((m,j)=>{
  const t=(j/vapour.length+time*.31)%1,r=.09+t*.39
  m.position.set(-4.08+.064*Math.sin(9*t+time)+Math.cos(j*3)*.051,1.15+t*.94,-.51+.06*Math.sin(j))
  m.scale.set(r,r*1.38,1);m.material.opacity=breathing*.086*Math.sin(t*Math.PI)
 })
 shine.material.opacity=.67*breathing;shine.material.map.offset.x=dx*.25+dy*.09
 litKey.visible=false
 if(!reduce.matches&&mouse.x>-4000&&z<.3){
   ray.setFromCamera(hover,camera)
   const hit=ray.intersectObject(board)[0]
   if(hit){
    const row=Math.min(5,Math.floor((1-hit.uv.y)*6)),col=Math.floor(hit.uv.x*15),space=row===5&&col>=4&&col<=9
    litKey.visible=true;litKey.scale.x=space?1.12:.18;litKey.position.set(space?-.098:(col-7)*.19,.111,.55+(row-2.5)*.148)
    litKey.material.opacity=held?.8:.36
   }
 }
 if(startTurn){
  let p=ease((performance.now()-startTurn)/715),angle=p*Math.PI
  for(let j=0;j<turningPos.count;j++){
   let u=turning.attributes.uv.getX(j)*2-1,r=u*1.265,bow=.15*Math.sin(Math.PI*u)*Math.sin(angle)
   turningPos.setX(j,r*Math.cos(angle)-bow*Math.sin(angle))
   turningPos.setZ(j,.028+r*Math.sin(angle)+.094*Math.sin(Math.PI*u**.57)+bow)
  }
  turningPos.needsUpdate=true
  if(p===1){startTurn=0;sheet.visible=false;if(Math.abs(goal-2)<.25)visit(7)}
 }
 for(const screen of reels){
  if(!screen.alt||screen.ready<4)continue
  const t=.5-.5*Math.cos(time*.46+screen.phase)
  screen.alt.material.opacity=reduce.matches?0:ease((t-.457)*11.7)
 }
}
function act(n){
 if(n===-1)$('#theme').click()
 else if(n===7)turn()
 else if(n!==null)visit(n)
}
let vec=new V(),look=new V()
function update(p,aspect,mob,day,dx,dy,morph,exit=0){
 let enter=ease((p-1)/.93),wide=mob?Math.max(1,1.77/aspect):Math.max(1,1.42/aspect)

 let z=ease(p-2),distance=Math.min(1.87,3.16/aspect)/(2*Math.tan(Math.PI/9))
 let a=[0,mix(1.5+2.4*wide,1.155,z),mix(10.75*wide,distance+.046,z),0,mix(1.95,1.155,z),0]
 if(exit>0){
  // Pull away from the display, then tip the lens down toward the desk lip.
  const pull=ease(exit/.43),tilt=ease((exit-.16)/.54)
  const far=mob?Math.min(15,Math.max(9,5.3/aspect)):9.1
  a=[0,1.155+pull*2.0+tilt*.6,mix(distance+.046,far,pull),
     0,1.155-.38*pull-.86*tilt,1.55*tilt]
 }
 dx*=1-z;dy*=1-z
 camera.position.set(a[0]+dx*.075,a[1]+dy*.06,a[2]);camera.lookAt(look.set(...a.slice(3)))
 camera.aspect=aspect;camera.updateProjectionMatrix()
 let shifted=1-ease(p-1)
 camera.projectionMatrix.elements[8]=mob?0:-.405*shifted
 camera.projectionMatrix.elements[9]=mob?-.345*shifted:0
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();camera.updateMatrixWorld()
 let emerge=ease((p-1.2)/.75);env.scale.setScalar(.74+.26*emerge)
 desk.position.y=-.23*(1-enter);lid.rotation.x=-.08*enter*(1-z)
 for(let [i,obj] of [lamp,phone,note,books,shelf].entries()){obj.scale.setScalar((obj===lamp?.8:1)*(.001+.999*ease((p-1.34-i*.057)/.4)))}
 display.material.color.setScalar(ease((morph-.73)/.27))
 pool.intensity=(1-day)*7+.1;glow.material.opacity=(1-day)*.27;bulb.material.color.setScalar(1-.82*day)
 amb.intensity=.76+day*1.42;sun.position.x=-4+day*6;sun.intensity=1.44+day*2.2;daylight.opacity=day*.69
 top.color.setScalar(.105+.36*day);wood.color.setScalar(.013+.23*day);graph.color.setScalar(.048+.26*day)
 scene.updateMatrixWorld();motion(z,dx,dy,day)
 const visible=1-ease((Math.abs(p-2)-.13)/.28)
 $('#hotspots').style.opacity=visible;$('#hotspots').inert=visible<.5
 markers.forEach(([o],i)=>{
  let pos=vec.set(0,i===5?1.83:i===3?.9:0,0).applyMatrix4(o.matrixWorld).project(camera)
  let x=50+pos.x*50,y=50-pos.y*50
  if(!mob&&i===4){x-=2;y+=4}if(!mob&&i===3)y+=15; if(!mob&&i===0)y+=10; if(!mob&&(i===1||i===2))y+=15; if(!mob&&i===2)x-=4; if(!mob&&i===5)y+=7
  if(mob){x=[50,20,80,69,31,84][i];y=(aspect<.61?[46,34,34,64,64,54]:[46,26,74,70,70,54])[i];if(aspect>=.61&&i===2)y=26}
  spots[i].style.left=x+'%';spots[i].style.top=y+'%'
 })
 return vec.setFromMatrixPosition(display.matrixWorld).project(camera).clone()
}
function corners(out){
 for(let i=0;i<4;i++)out[i].set(i%2-.5,i<2?-.5:.5,.5).applyMatrix4(display.matrixWorld).project(camera)
}
return {scene,camera,update,spots,pick,corners,act}
}

;
// liquid.js
// A new destination starts at the current glass bounds, even mid-flight.
const lenses=new WeakMap()
function moveLens(group,button,visible=true,snap=false){
 const el=group.querySelector('.fluidPill,#active')
 if(!el||!button)return
 const w=button.offsetWidth,x=button.offsetLeft
 if(!w){lenses.delete(group);return}
 const from=lenses.get(group)
 const end={left:x,right:x+w,shine:50,sy:1,opacity:visible?1:0}
 if(from)gsap.killTweensOf(from)
 const v=from||{...end}
 lenses.set(group,v)
 function paint(){
  el.style.width=Math.max(1,v.right-v.left)+'px'
  el.style.transform='translate3d('+v.left+'px,0,0) scaleY('+v.sy+')'
  el.style.opacity=v.opacity
  el.style.setProperty('--beam',v.shine+'%')
 }
 if(!from||snap||noMotion()||!visible){
  Object.assign(v,end);paint();return
 }
 const dx=x-v.left,dir=Math.sign(dx),length=Math.min(23,Math.abs(dx)*.21)
 const duration=Math.min(.65,.43+Math.abs(dx)/1950)
 const middle=v.left+dx*.55
 gsap.to(v,{keyframes:[
  {left:middle-length,right:middle+(v.right-v.left+w)*.5+length,shine:50-dir*29,sy:.89,opacity:1,duration:duration*.43,ease:'power1.in'},
  {left:x+dir*2.2,right:x+w+dir*2.2,sy:1.045,shine:50+dir*19,duration:duration*.38,ease:'power2.out'},
  {...end,duration:duration*.19,ease:'sine.inOut'}
 ],onUpdate:paint})
}
function watchLens(group){
 new ResizeObserver(()=>moveLens(group,group.querySelector('[aria-current=true],[aria-pressed=true]'),true,true)).observe(group)
}
watchLens($('nav'))

;
// marks.js
/* Lobe Icons, https://github.com/lobehub/lobe-icons
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const aiMarks={
 "claude": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Claude</title><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\"></path></svg>",
 "codex": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Codex</title><path clip-rule=\"evenodd\" d=\"M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z\"></path></svg>",
 "openai": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>OpenAI</title><path d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"></path></svg>",
 "gemini": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Gemini</title><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\"></path></svg>",
 "midjourney": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Midjourney</title><path d=\"M22.369 17.676c-1.387 1.259-3.17 2.378-5.332 3.417.044.03.086.057.13.083l.018.01.019.012c.216.123.42.184.641.184.222 0 .426-.061.642-.184l.018-.011.019-.011c.14-.084.266-.178.492-.366l.178-.148c.279-.232.426-.342.625-.456.304-.174.612-.266.949-.266.337 0 .645.092.949.266l.023.014c.188.109.334.219.602.442l.178.148c.221.184.346.278.483.36l.028.017.018.01c.21.12.407.181.62.185h.022a.31.31 0 110 .618c-.337 0-.645-.092-.95-.266a3.137 3.137 0 01-.09-.054l-.022-.014-.022-.013-.02-.014a5.356 5.356 0 01-.49-.377l-.159-.132a3.836 3.836 0 00-.483-.36l-.027-.017-.019-.01a1.256 1.256 0 00-.641-.185c-.222 0-.426.061-.641.184l-.02.011-.018.011c-.14.084-.266.178-.492.366l-.158.132a5.125 5.125 0 01-.51.39l-.022.014-.022.014-.09.054a1.868 1.868 0 01-.95.266c-.337 0-.644-.092-.949-.266a3.137 3.137 0 01-.09-.054l-.022-.014-.022-.013-.026-.017a4.881 4.881 0 01-.425-.325.308.308 0 01-.12-.1l-.098-.081a3.836 3.836 0 00-.483-.36l-.027-.017-.019-.01a1.256 1.256 0 00-.641-.185c-.222 0-.426.061-.642.184l-.018.011-.019.011c-.14.084-.266.178-.492.366l-.158.132a5.125 5.125 0 01-.51.39l-.023.014-.022.014-.09.054A1.868 1.868 0 0112 22c-.337 0-.645-.092-.949-.266a3.137 3.137 0 01-.09-.054l-.022-.014-.022-.013-.021-.014a5.356 5.356 0 01-.49-.377l-.158-.132a3.836 3.836 0 00-.483-.36l-.028-.017-.018-.01a1.256 1.256 0 00-.642-.185c-.221 0-.425.061-.641.184l-.019.011-.018.011c-.141.084-.266.178-.492.366l-.158.132a5.125 5.125 0 01-.511.39l-.022.014-.022.014-.09.054a1.868 1.868 0 01-.986.264c-.746-.09-1.319-.38-1.89-.866l-.035-.03c-.047-.041-.118-.106-.192-.174l-.196-.181-.107-.1-.011-.01a1.531 1.531 0 00-.336-.253.313.313 0 00-.095-.03h-.005c-.119.022-.238.059-.361.11a.308.308 0 01-.077.061l-.008.005a.309.309 0 01-.126.034 5.66 5.66 0 00-.774.518l-.416.324-.055.043a6.542 6.542 0 01-.324.236c-.305.207-.552.315-.8.315a.31.31 0 01-.01-.618h.01c.09 0 .235-.062.438-.198l.04-.027c.077-.054.163-.117.27-.199l.385-.301.06-.047c.268-.206.506-.373.73-.505l-.633-1.21a.309.309 0 01.254-.451l20.287-1.305a.309.309 0 01.228.537zm-1.118.14L2.369 19.03l.423.809c.128-.045.256-.078.388-.1a.31.31 0 01.052-.005c.132 0 .26.032.386.093.153.073.294.179.483.35l.016.015.092.086.144.134.097.089c.065.06.125.114.16.144.485.418.948.658 1.554.736h.011a1.25 1.25 0 00.6-.172l.021-.011.019-.011.018-.011c.141-.084.266-.178.492-.366l.178-.148c.279-.232.426-.342.625-.456.305-.174.612-.266.95-.266.336 0 .644.092.948.266l.023.014c.188.109.335.219.603.442l.177.148c.222.184.346.278.484.36l.027.017.019.01c.215.124.42.185.641.185.222 0 .426-.061.641-.184l.019-.011.018-.011c.141-.084.267-.178.493-.366l.177-.148c.28-.232.427-.342.626-.456.304-.174.612-.266.949-.266.337 0 .644.092.949.266l.025.015c.187.109.334.22.603.443 1.867-.878 3.448-1.811 4.73-2.832l.02-.016zM3.653 2.026C6.073 3.06 8.69 4.941 10.8 7.258c2.46 2.7 4.109 5.828 4.637 9.149a.31.31 0 01-.421.335c-2.348-.945-4.54-1.258-6.59-1.02-1.739.2-3.337.792-4.816 1.703-.294.182-.62-.182-.405-.454 1.856-2.355 2.581-4.99 2.343-7.794-.195-2.292-1.031-4.61-2.284-6.709a.31.31 0 01.388-.442zM10.04 4.45c1.778.543 3.892 2.102 5.782 4.243 1.984 2.248 3.552 4.934 4.347 7.582a.31.31 0 01-.401.38l-.022-.01-.386-.154a10.594 10.594 0 00-.291-.112l-.016-.006c-.68-.247-1.199-.291-1.944-.101a.31.31 0 01-.375-.218C15.378 11.123 13.073 7.276 9.775 5c-.291-.201-.072-.653.266-.55zM4.273 2.996l.008.015c1.028 1.94 1.708 4.031 1.885 6.113.213 2.513-.31 4.906-1.673 7.092l-.02.031.003-.001c1.198-.581 2.47-.969 3.825-1.132l.055-.006c1.981-.23 4.083.029 6.309.837l.066.025-.007-.039c-.593-2.95-2.108-5.737-4.31-8.179l-.07-.078c-1.785-1.96-3.944-3.6-6.014-4.65l-.057-.028zm7.92 3.238l.048.048c2.237 2.295 3.885 5.431 4.974 9.191l.038.132.022-.004c.71-.133 1.284-.063 1.963.18l.027.01.066.024.046.018-.025-.073c-.811-2.307-2.208-4.62-3.936-6.594l-.058-.065c-1.02-1.155-2.103-2.132-3.15-2.856l-.015-.011z\"></path></svg>"
}
;
// lab.js
// The console and lab share one footprint, with no scroll interception.
function creativeLab(deck,detail,restore){
 const modes=[
  ['AI Films','film','I break a script into shots, direct each camera move and cut the strongest takes into a single sequence.','Higgsfield · Seedance · Google Flow'],
  ['AI Visuals','design','I explore a product in different settings, then refine the composition, shadows and type for a campaign.','Midjourney · Photoshop · Canva'],
  ['AI Characters','person','I build a character sheet with front, side and three-quarter views. I check the face and wardrobe against it as the scene changes.','Google Flow · Higgsfield · Seedance'],
  ['AI Development','code','I take a layout from wireframe to working prototype and test how it responds to a mouse, keyboard and touch.','Claude Code · Codex'],
  ['AI Workflows','grid','I turn a brief into a reusable shot plan, organise variations and automate file preparation for the edit.','ChatGPT · Gemini · Claude Code']
 ]
 const symbols={person:'M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0M6 19a6 5 0 0 1 12 0M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'}
 const unit=deck.querySelector('.unit'),lab=document.createElement('div')
 const coords=[[50,13],[84,39],[72,80],[28,80],[16,39]]
 const icon=k=>symbols[k]?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[k]+'"/></svg>':ic(k)
 lab.id='aiLab';lab.inert=true;lab.setAttribute('role','group');lab.setAttribute('aria-label','Creative Lab')
 lab.innerHTML='<canvas aria-hidden="true"></canvas>'+modes.map(([name,k],i)=>'<button class="aiNode" style="left:'+coords[i][0]+'%;top:'+coords[i][1]+'%"><span>'+icon(k)+'</span><b>'+name+'</b></button>').join('')
 deck.append(lab)
 const ctx=lab.querySelector('canvas').getContext('2d'),buttons=[...lab.querySelectorAll('button')]
 const strip=document.createElement('canvas')
 strip.setAttribute('aria-hidden','true');unit.querySelector('.etch').append(strip)
 const line=strip.getContext('2d'),motion=matchMedia('(prefers-reduced-motion:reduce)')
 let opened=false,index=0,hover=-1,tool=0,frame=0,clock=0,last=0,turn=0,target=0
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 const stars=Array.from({length:900},(_,i)=>{
  const y=1-2*(i+.5)/900,a=i*2.399963,r=Math.sqrt(1-y*y)
  return [r*cos(a),y,r*sin(a)]
 })
 function fit(c){
  const el=c.canvas,k=Math.min(2,devicePixelRatio||1),w=el.clientWidth,h=el.clientHeight
  if(!w||!h)return
  if(el.width!==Math.round(w*k)||el.height!==Math.round(h*k)){el.width=Math.round(w*k);el.height=Math.round(h*k)}
  c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,w,h)
  return [w,h]
 }
 function network(c,w,h,t){
  c.fillStyle='#c9e6ff';c.strokeStyle='#afceff';c.lineWidth=.8
  let prior=[]
  for(let i=0;i<=16;i++){
   const x=w*i/16,y=h*(.5+.26*sin(i*1.24+t+tool)+.15*cos(i*.7-t))
   for(let [a,b] of prior.slice(-2)){
    c.globalAlpha=.35;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()
   }
   c.globalAlpha=.75;c.beginPath();c.arc(x,y,i%3?1.15:1.9,0,tau);c.fill()
   prior.push([x,y])
  }
  c.globalAlpha=1
 }
 function core(c,w,h,t){
  let x=w*.5,y=h*.49,r=Math.min(w,h)*.165,sel=hover<0?index:hover
  const pale=document.body.classList.contains('day'),rgb=pale?'35,76,128':'185,218,255'
  const tint=a=>'rgba('+rgb+','+a+')'
  const bloom=c.createRadialGradient(x,y,0,x,y,r*2)
  bloom.addColorStop(0,tint(.28));bloom.addColorStop(.45,tint(.1));bloom.addColorStop(1,tint(0))
  c.fillStyle=bloom;c.fillRect(0,0,w,h)
  c.lineWidth=1
  for(let k of [1.25,1.36,2.14]){
   c.beginPath();c.arc(x,y,r*k,0,tau);c.strokeStyle=tint(.18);c.stroke()
  }
  for(let [i,[u,v]] of coords.entries()){
   let a=u*w/100,b=v*h/100-w*.018,on=sel===i
   c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=tint(on?.55:.15);c.stroke()
   if(on)for(let j=0;j<20;j++){
    let f=(t*.46+j*.05)%1
    c.fillStyle=tint(1-f*.85);c.beginPath();c.arc(x+(a-x)*f,y+(b-y)*f,1.5-f,0,tau);c.fill()
   }
  }
  const angle=t*.37+turn,ca=cos(angle),sa=sin(angle)
  c.fillStyle=pale?'#174a89':'#ecf7ff'
  for(const [a,b,z] of stars){
   const d=z*ca+a*sa,px=a*ca-z*sa,py=b*.94-d*.342
   const radius=r*(1+.065*sin(7*py+2*t+sel)+.04*cos(px*9-t*2))
   let dot=w*.0029*(1+.38*d)
   c.globalAlpha=.28+.65*(1+d)*.5
   c.fillRect(x+px*radius,y+py*radius,dot,dot)
  }
  c.globalAlpha=1
 }
 function draw(now){
  frame=0
  if(!deck.classList.contains('aiMode')||document.body.dataset.chapter!=='6'||document.hidden)return
  const quiet=motion.matches
  if(!quiet){
   const dt=Math.min(70,now-last)
   clock+=dt/1000
   turn+=(target-turn)*(1-Math.exp(-dt/185))
  }
  last=now
  const c=opened?ctx:line,size=fit(c)
  if(size)(opened?core:network)(c,...size,clock)
  if(!quiet)frame=requestAnimationFrame(draw)
 }
 function wake(){cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(draw)}
 function choose(i){
  index=(i+buttons.length)%buttons.length;hover=-1
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===index))
  const [name,,copy,tools]=modes[index]
  detail.innerHTML='<h3>'+name+'</h3><p>'+copy+'</p><div class="tagline8">'+tools+'</div><button class="glass launchLab">'+ic('back')+'Back to tools</button>'
  detail.querySelector('button').onclick=close
  softly(detail);wake()
 }
 function reset(){
  opened=false;hover=-1;lab.inert=true;unit.inert=false;deck.classList.remove('inLab');cancelAnimationFrame(frame)
 }
 function close(){reset();restore()}
 buttons.forEach((b,i)=>{
  b.onclick=()=>choose(i)
  b.onfocus=()=>{hover=i;wake()}
  b.onblur=()=>{hover=-1;wake()}
  b.onpointerenter=()=>{hover=i;wake()}
  b.onpointerleave=()=>{hover=-1;wake()}
 })
 lab.onpointermove=e=>{
  const r=lab.getBoundingClientRect()
  target=((e.clientX-r.left)/r.width-.5)*.94
 }
 lab.onpointerleave=()=>{target=0}
 lab.onkeydown=e=>{
  let d=({ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1})[e.key]
  if(d){e.preventDefault();choose(index+d);buttons[index].focus({preventScroll:true})}
 }
 document.addEventListener('keydown',e=>{
  if(opened&&e.key==='Escape'&&document.body.dataset.chapter==='6'&&!document.querySelector('dialog[open]'))close()
 })
 new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['data-chapter','class']})
 new ResizeObserver(wake).observe(deck)
 document.addEventListener('visibilitychange',wake);motion.addEventListener('change',wake)
 return {reset,visible:()=>opened,tune(i){tool=i;wake()},open(i){
  opened=true;unit.inert=true;lab.inert=false;deck.classList.add('inLab')
  choose(i);buttons[index].focus({preventScroll:true})
 }}
}

;
// skills.js
// Every tab uses one proficiency scale. Shared services inherit the same rating.
const skillGrades={
 'Editing & motion':'Advanced','Creative direction':'Advanced','Brand identity':'Advanced',
 'Product graphics':'Advanced','UI & front end':'Intermediate','Campaign strategy':'Advanced',
 'Copy & ghostwriting':'Intermediate','Commerce':'Advanced','Creative technology':'Advanced',
 'Reporting':'Intermediate','Packaging':'Intermediate'
}
const skillForService={'Film & motion':'Editing & motion',Advertising:'Campaign strategy',
 'Digital design':'UI & front end',Writing:'Copy & ghostwriting'}
const toolkit=[
 ['Software',[
  ['CapCut','Advanced','I shape the first few seconds around the hook, then time the cutaways and captions to the voice.','Pacing · Motion · Captions'],
  ['Canva','Advanced','I build reusable layouts for campaigns, adapting type, product placement and calls to action for each format.','Layout · Templates · Resizing'],
  ['Photoshop','Intermediate','I use masks, selections and tonal adjustments to place a product in a scene and match the light.','Compositing · Masks · Colour'],
  ['Illustrator','Intermediate','I draw vector marks and prepare variations for labels, packaging and technical sheets.','Vector paths · Type · Print'],
  ['Premiere Pro','Basic','I organise footage, trim sequences, balance dialogue and export a first cut for review.','Assembly · Audio · Export']
 ]],
 ['Creative',[
  ['Editing & motion','film','I use movement and rhythm to direct attention, from the opening shot to the final frame.','Cutting · Transitions · Titles'],
  ['Creative direction','explore','I plan a shoot around the story, then turn that idea into a shot list and a sequence the crew can follow.','Concept · Storyboard · Shoot'],
  ['Brand identity','brand','I develop a visual language that works at the scale of a small label and a full campaign.','Logo · Colour · Typography'],
  ['Product graphics','design','I decide what shoppers need to see first and organise the details around that decision.','Hierarchy · Packshots · Layout'],
  ['UI & front end','ui','I design and prototype screens, including what happens when someone taps, changes a selection or goes back.','Wireframes · UI · Interaction']
 ]],
 ['Marketing',[
  ['Campaign strategy','explore','I plan content around an audience, test different hooks and compare saves, follows and shares.','Planning · Testing · Reach'],
  ['Copy & ghostwriting','note','I shape scripts, product copy and founder posts around the way each brand speaks.','Voice · Scripts · Headlines'],
  ['Commerce','grid','I turn buying questions into product pages that explain size, usage and differences between variants.','Amazon A+ · Listings · Ads'],
  ['Creative technology','lamp','I use visual references, camera direction and lighting notes to explore ideas before a shoot.','Briefs · Look development · AI'],
  ['Reporting','pc','I use spreadsheets to compare performance and decide which ideas deserve another round.','Excel · Reach · Audience growth']
 ]],
 ['AI Studio',[
 [
  "Claude Code",
  "Advanced",
  "I use Claude Code to turn interface ideas into components and refine how they behave at different screen sizes.",
  "Front end · Components · Refactoring",
  "claude",
  3
 ],
 [
  "Codex",
  "Advanced",
  "I build interactive prototypes with Codex, then check details like scroll timing and keyboard controls in the browser.",
  "Creative coding · Prototypes · Testing",
  "codex",
  3
 ],
 [
  "Higgsfield",
  "Advanced",
  "I explore camera moves for product shots and compare how each angle reveals the shape of the object.",
  "Camera direction · Product films",
  "higgsfield",
  0
 ],
 [
  "Seedance",
  "Advanced",
  "I plan what changes between two frames, then direct the movement of the subject and the camera.",
  "Motion studies · Shot continuity",
  "seed",
  0
 ],
 [
  "Google Flow",
  "Advanced",
  "I build a scene around a visual reference and check that light, framing and character details carry across cuts.",
  "Scene direction · Character continuity",
  "flow",
  2
 ],
 [
  "ChatGPT",
  "Advanced",
  "I develop creative briefs, test opening lines and turn the strongest idea into a shot list.",
  "Concepts · Scripts · Shot planning",
  "openai",
  4
 ],
 [
  "Gemini",
  "Advanced",
  "I organise visual references and compare creative routes against a brief before choosing one to develop.",
  "Research · Visual analysis · Planning",
  "gemini",
  4
 ],
 [
  "Midjourney",
  "Intermediate",
  "I use lighting, materials and composition to explore a visual direction before committing to a campaign image.",
  "Art direction · Reference frames",
  "midjourney",
  1
 ]
]],
 ['Services',[
  ['Brand identity','brand','A wordmark, colour palette, type system and practical guidelines for your brand.','Identity · Guidelines · Art direction'],
  ['Film & motion','film','Short edits for paid social, brand films and launch videos, with titles, transitions and captions.','Editing · Motion · Creative direction'],
  ['Advertising','explore','Campaign concepts and creative variations built around your offer and audience.','Concepts · Ad design · Variations'],
  ['Packaging','design','Product labels, carton layouts and technical sheets prepared for your production team.','Labels · Cartons · Tech packs'],
  ['Digital design','ui','Landing pages, responsive interfaces and interactive front-end prototypes.','UI/UX · Prototypes · Front end'],
  ['Writing','note','Scripts, campaign lines, landing page copy and ghostwritten posts in your voice.','Scripts · Copy · Ghostwriting']
 ]]
]
function softly(el){
 if(noMotion())return
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:250,easing:'ease-out'})
}
;(()=>{
 const tabs=$('#skillTabs'),deck=$('#consoleFace'),detail=$('#skillDetail')
 const logos=['<img alt="" src="'+file('capcut.png')+'" class="capcutMark">','<em>C</em>','Ps','Ai','Pr']
 const shortNames=[[],['Motion','Direction','Identity','Product','UI'],['Strategy','Copy','Commerce','AI','Reports'],[],['Brand','Film','Ads','Packs','Digital','Writing']]
 const appNames=['CapCut','Canva','Photoshop','Illustrator','Premiere']
 let mode=0,selected=0,drag=null,skipClick=false
 tabs.innerHTML='<i class="fluidPill"></i>'+toolkit.map(([name],i)=>'<button data-tab="'+i+'">'+name+'</button>').join('')
 deck.innerHTML='<div class="unit"><i class="rivet"></i><i class="rivet"></i><i class="rivet"></i><i class="rivet"></i><div class="etch"><b>LL<sup>✳</sup></b><span>Creative console</span><i></i></div><div class="padBank"></div><div class="lowerDeck"><div class="instrument"><div class="meter" aria-hidden="true"></div><button class="encoder" aria-label="Select next skill. Drag or use arrow keys to change selection."><i></i></button></div><div class="consoleRight"><div class="readout8" role="status" aria-live="polite" aria-atomic="true"><small></small><strong></strong><div></div></div><div class="transport8"><button aria-label="Previous skill">'+ic('back')+'</button><button aria-label="Next skill">'+ic('next')+'</button></div></div></div></div>'
 const bank=$('.padBank'),rotor=$('.encoder i'),meter=$('.meter'),readout=$('.readout8')
 const lab=creativeLab(deck,detail,()=>{pick(selected);detail.querySelector('.launchLab').focus({preventScroll:true})})
 const ticks=Array.from({length:41},(_,k)=>{
  const b=document.createElement('i');b.style.rotate=(-122+k*6.1)+'deg';meter.append(b);return b
 })
 function pick(index){
  const rows=toolkit[mode][1]
  selected=((index%rows.length)+rows.length)%rows.length
  const [name,entry,description,tags]=rows[selected]
  const level=mode&&mode!==3?skillGrades[skillForService[name]||name]:entry
  const pos=({Basic:.15,Intermediate:.5,Advanced:.92})[level]
  Array.from(bank.children).forEach((el,i)=>el.setAttribute('aria-pressed',i===selected))
  rotor.style.transform='rotate('+(-122+244*pos)+'deg)'
  ticks.forEach((b,k)=>b.classList.toggle('lit',k<=Math.round(pos*40)))
  readout.querySelector('small').textContent='Proficiency'
  readout.querySelector('strong').textContent=level
  readout.querySelector('div').innerHTML=Array.from({length:3},(_,j)=>'<i class="'+((j<['Basic','Intermediate','Advanced'].indexOf(level)+1)?'lit':'')+'"></i>').join('')
  detail.innerHTML='<h3>'+name+'</h3><p>'+description+'</p><div class="tagline8">'+tags+'</div>'+(mode===3?'<button type="button" class="glass launchLab" aria-controls="aiLab">'+ic('explore')+'Open Creative Lab</button>':mode===4?'<button class="glass serviceContact" data-go="8">Let’s talk '+ic('chat')+'</button>':'')
  if(mode===3){
   lab.tune(selected)
   detail.querySelector('.launchLab').onclick=()=>lab.open(rows[selected][5])
  }
  softly(detail)
 }
 function tab(i){
  lab.reset()
  mode=i
  deck.classList.toggle('aiMode',i===3)
  deck.querySelector('.etch span').textContent=i===3?'AI Studio':'Creative console'
  all('#skillTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  moveLens(tabs,tabs.querySelector('[aria-pressed=true]'))
  bank.innerHTML=i===3?toolkit[i][1].map(([name,,,,key],j)=>{
   const mark=aiMarks[key]||'<img src="'+file('ai-'+key+'.png')+'" alt="">'
   return '<button class="padKey" data-tool="'+j+'" aria-label="'+name+'"><span aria-hidden="true">'+mark+'</span><small>'+name+'</small></button>'
  }).join(''):toolkit[i][1].map(([name,icon],j)=>'<button class="padKey" title="'+name+'" data-tool="'+j+'"><span aria-hidden="true">'+(mode?ic(icon):logos[j])+'</span><small>'+(mode?shortNames[i][j]:appNames[j])+'</small></button>').join('')
  pick(0)
 }
 tabs.onclick=e=>{const b=e.target.closest('[data-tab]');if(b)tab(+b.dataset.tab)}
 bank.onclick=e=>{const b=e.target.closest('[data-tool]');if(b)pick(+b.dataset.tool)}
 all('.transport8 button').forEach((b,i)=>b.onclick=()=>pick(selected+(i?1:-1)))
 const dial=$('.encoder')
 dial.onclick=e=>{if(!skipClick||!e.detail)pick(selected+1);skipClick=false}
 dial.onpointerdown=e=>{skipClick=false;drag={at:e.clientX-(e.pointerType==='touch'?0:e.clientY),n:selected};dial.setPointerCapture(e.pointerId)}
 dial.onpointermove=e=>{
  if(!drag)return
  const steps=Math.round((e.clientX-(e.pointerType==='touch'?0:e.clientY)-drag.at)/Math.max(20,dial.offsetWidth*.32))
  if(steps!==drag.steps&& (steps||skipClick)){skipClick=true;drag.steps=steps;pick(drag.n+steps)}
 }
 dial.onlostpointercapture=dial.onpointercancel=()=>drag=null
 deck.onkeydown=e=>{
  if(lab.visible())return
  const dir=({ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1})[e.key]
  if(dir){e.preventDefault();pick(selected+dir);if(e.target.closest('.padKey'))bank.children[selected].focus({preventScroll:true})}
 }
 tabs.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return
  e.preventDefault();tab((mode+(e.key==='ArrowLeft'?-1:1)+toolkit.length)%toolkit.length);tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 deck.onpointermove=e=>{
  if(noMotion())return
  const r=deck.getBoundingClientRect()
  deck.style.setProperty('--light',100*(e.clientX-r.left)/r.width+'%')
 }
 tab(0);watchLens(tabs)
})()

;
// shelf.js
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


;
// showcase.js
function deck(full){
 const picks=[[6,'g126'],[14,'web-sellers'],[5,'web-oil'],[7,'web-air'],[6,'g120'],[17,'v6'],[5,'web-serum']]
 const cards=picks.map(([id,key],i)=>{
  const j=i-3,name=portfolio[id][1]+' · '+captions[id][portfolio[id][4].indexOf(key)]
  return '<button data-project="'+id+'" data-frame="'+key+'" class="pick" aria-label="'+name+'" style="--j:'+j+';--lift:'+j*j+'"><div class="print">'+art(key)+'</div><span>'+name+'</span></button>'
 }).join('')
 return '<div class="workDeck"><small>Selected work &nbsp; / &nbsp; Lakshay Lambha</small><h2>From the shelf<br>to the <em>screen.</em></h2><div class="arc">'+cards+'</div><div class="actions"><p>Choose a cover to open the project.</p>'+(full?'<button class="glass" data-dir="-2">'+ic('grid')+'Browse all '+items.length+' projects</button>':'')+'</div></div>'
}
function primeShelf(){if(!$('#showcase').firstChild)$('#showcase').innerHTML=deck(true)}

;
// contact.js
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

;
// cases.js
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



;
// experience.js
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


;
// quick.js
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
<div class="fastGrid">${selects.map(([i,k])=>'<button data-fast="'+i+'">'+art(k).replace(' src=', ' data-preview=')+'<span>'+portfolio[i][1]+'<small>'+portfolio[i][2]+'</small></span></button>').join('')}</div>
<h3>Services</h3><p>Creative direction and scripting · Motion design and video editing · Brand identity and packaging · Amazon A+ and campaign graphics · Copywriting and ghostwriting · UI design and front-end prototypes</p>
<div class="fastLinks"><button class="glass" id="brief">Start a project ${ic('chat')}</button><a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=lakshyalamba9457%40gmail.com">lakshyalamba9457@gmail.com</a>${$('.social').innerHTML}</div></div>`
document.body.append(quickView)
function openOverview(){quickView.querySelectorAll("[data-preview]").forEach(img=>{img.src=img.dataset.preview;img.removeAttribute("data-preview")});quickView.showModal();quickView.scrollTop=0}
$('#fast .round').onclick=()=>quickView.close()
quickView.addEventListener('cancel',()=>{quickView.scrollTop=0})
$('#brief').onclick=()=>{quickView.close();go(8,true)}
quickView.addEventListener('click',e=>{
 let b=e.target.closest('[data-fast]')
 if(b){let id=+b.dataset.fast;quickView.close();launchRect=bounds($('#companion button'));openFolder(portfolio[id][0],id)}
})


;
// stories.js
// Process reel. Each stage opens the corresponding source project.
const features=[
 ['Saajvan','A mark that moves from a small tag to a full packaging system.',3,[
 ['The mark','sage3','The lotus sits inside a fine arch. On a narrow tag the symbol can stand alone.'],
 ['In the hand','sage10','A bag needs to read across a room. A card brings the paper texture into focus.'],
 ['Brand system','sage9','Sage, plum and gold keep each application recognisable.']]],
 ['Atelier by Adi','An identity built around the lines and light of a room.',4,[
 ['First impression','adi1','I paired the wordmark with a quiet interior so the type and architecture share the frame.'],
 ['Colour palette','adi4','The palette draws on stone, wood and the shadows between pieces of furniture.'],
 ['Graphic language','adi6','I used the rhythm of fluted panels, ceiling grids and archways to frame the interiors.']]],
 ['MiniBay','A quick product story for a paid social campaign.',33,[
 ['The offer','video12','The presenter introduces the price in the opening seconds.'],
 ['The edit','video12','Close-ups pair the prints with details about fit and protection.'],
 ['The close','video12','The edit closes on the collection and the store address.']]],
 ['Ounce Organics','A skincare range designed for quick comparisons.',5,[
 ['Product hierarchy','web-oil','The bottle leads. The lavender panel compares the oils.'],
 ['The benefit','web-serum','Each skin concern gets a line beside the serum.'],
 ['How to use','g105','Close-ups show how to apply the product, step by step.']]],
 ['Pike','From sock illustrations to a production-ready tech pack.',18,[
 ['Colour references','p0','The first sheet puts the colour references beside the sock drawing.'],
 ['Construction','p0-2','Close views show where the grip pattern sits in relation to the knit.'],
 ['Tag and hanger','p0-3','The hanger gets a separate drawing so the sampling team can check placement.']]],
 ['Vyomveda','Product graphics and A+ panels for a massage oil.',17,[
 ['Daily routine','v1','Four scenes show where a massage fits into a day, from after work to bedtime.'],
 ['The product','v0','The amber bottle is the first thing to read against the warm backdrop.'],
 ['Application','v6','A hand in the frame establishes scale and shows the oil in use.']]],
 ['PBS','A bag shown at three different viewing distances.',6,[
 ['On the shoulder','g126','A full figure shows how the bag sits when carried.'],
 ['Inside the bag',25,'An overhead arrangement makes the capacity easier to judge.'],
 ['The details','g120','The bag stays centred. Close-ups highlight each feature.']]]
]
// Seven visible destinations, plus an independent shuffled autoplay queue.
const projectRail=document.createElement('div')
projectRail.className='projectRail';projectRail.setAttribute('role','group')
projectRail.setAttribute('aria-label','Featured projects')
const processLogos=['saajvan','atelier','minibay','ounce','pike','vyomveda','pbs']
projectRail.innerHTML=features.map(([name],j)=>'<button type="button" title="'+name+'" aria-label="'+name+'" data-feature="'+j+'"><img alt="" width="256" height="256" data-mark="'+file('selector-'+processLogos[j]+'.png')+'"><b>'+name+'</b></button>').join('')+'<i class="fluidPill" aria-hidden="true"></i>'
$('#process').prepend(projectRail)
let queue=[]
function autoProject(){
 if(!queue.length){
  queue=features.map((_,i)=>i)
  for(let i=queue.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[queue[j],queue[i]]=[queue[i],queue[j]]
  }
  if(queue[0]===feature)queue.push(queue.shift())
 }
 showBrand(queue.shift())
}
function chooseProject(j){
 showBrand(j)
 queue=queue.filter(i=>i!==feature)
}
projectRail.onclick=e=>{const b=e.target.closest('[data-feature]');if(b)chooseProject(+b.dataset.feature)}
projectRail.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 const n=e.key==='Home'?0:e.key==='End'?features.length-1:+e.target.dataset.feature+(e.key==='ArrowLeft'?-1:1)
 chooseProject(n);projectRail.children[feature].focus({preventScroll:true})
}
const two=n=>String(n).padStart(2,'0')
let feature=0,frame=0,paused=noMotion(),inProcess=false,elapsed=0,clockLast=0
const playControl=$('#brandPause')
$('#brandPrev').innerHTML=ic('back')
$('#brandNext').innerHTML=ic('next')
function refreshPlayback(){
 playControl.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
 playControl.innerHTML=paused?ic('play'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>'
}
function reveal(el){
 if(!noMotion())gsap.fromTo(el,{opacity:.22,y:8},{opacity:1,y:0,duration:.38,ease:'power2.out',overwrite:true,clearProps:'opacity,transform'})
}
// Keep the glass, stand and click target in place. Only the screen changes.
const panel=$('#stepView'),launch=$('#brandOpen')
panel.innerHTML='<div class="presentation"><button class="workDisplay"><span class="displayPanel"><span class="displayScreen"></span></span><span class="displayStand"></span><span class="displayFoot"></span></button></div><p id="displayCaption"></p>'
const monitorBtn=panel.querySelector('button'),screenSurface=panel.querySelector('.displayScreen'),caption=$('#displayCaption')
const squareKeys=new Set(['web-oil','web-serum','g105','v6','g126','g120'])
const previewTones=['#eee4d5','#f0ebe3','#efe6ee','#ebe8f4','#efefed','#e4ebe1','#e8e6e4']
let clip=null,screenSlide=null
function syncClip(){
 if(!clip)return
 if(!inProcess){clip.pause();if(clip.hasAttribute('src')){clip.removeAttribute('src');clip.load()}}
 else if(paused||document.hidden||dialog.open||overlayOpen())clip.pause()
 else if(!clip.hasAttribute('src')){const media=clip;media.src=media.dataset.movie;media.currentTime=+media.dataset.start;media.play().catch(()=>{})}
 else if(clip.paused)clip.play().catch(()=>{})
}
document.addEventListener('visibilitychange',syncClip)
for(const modal of [dialog,quickView])new MutationObserver(syncClip).observe(modal,{attributes:true,attributeFilter:['open']})
function showStep(i){
 frame=i
 const [name,,project,stages]=features[feature]
 const [title,key,copy,id=project]=stages[i]
 const film=portfolio[id][0]===0,label=film?'View film':'View project'
 all('#stepList button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 for(const b of [launch,monitorBtn]){
  b.setAttribute('aria-label',label+' · '+name+' · '+title)
  b.dataset.project=id
  delete b.dataset.sheet;delete b.dataset.frame
  if(id===18)b.dataset.sheet=i
  else if(!film)b.dataset.frame=key
 }
 launch.innerHTML=ic(film?'play':'expand')+label
 if(clip){clip.pause();clip=null}
 const split=film||squareKeys.has(key)
 const slide=document.createElement('span')
 slide.className='canvasSlide '+(film?'mobileLayout':split?'squareLayout':'wideLayout')
 slide.style.setProperty('--paper',previewTones[feature])
 let media=art(key)
 if(film){
  media='<span class="phoneStage"><span class="handset"><i class="sideSwitch"></i><i class="volumeSwitch"></i><span class="deviceGlass"><video muted playsinline loop disablepictureinpicture preload="metadata" aria-hidden="true"></video></span></span></span>'
 }
 const text='<span class="insideCopy"><span class="screenBrand">'+name+'</span><em>'+title+'</em><span class="screenBody">'+copy+'</span></span>'
 slide.innerHTML=split?media+text:media
 caption.textContent=split?'':copy
 if(split){
  monitorBtn.removeAttribute('aria-label')
  monitorBtn.setAttribute('aria-description',label)
 }else monitorBtn.setAttribute('aria-description',copy)
 screenSurface.append(slide)
 if(film){
  clip=slide.querySelector('video')
  clip.muted=true
  clip.poster=file(key+'.jpg')
  clip.dataset.movie=file(portfolio[id][4][0]+'.mp4')
  const start=id===33?[4.8,18,35][i]:.62
  clip.dataset.start=start
  syncClip()
 }
 const last=screenSlide
 screenSlide=slide
 if(last){
  if(noMotion()||!inProcess)last.remove()
  else{
   const fades=slide.animate([{opacity:0,transform:'scale(1.018)'},{opacity:1,transform:'scale(1)'}],{duration:410,easing:'cubic-bezier(.22,.61,.36,1)'})
   fades.finished.then(()=>last.remove(),()=>last.remove())
  }
 }
 if(!split)reveal(caption)
}
function showBrand(n){
 feature=(n+features.length)%features.length
 Array.from(projectRail.querySelectorAll('button')).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===feature)))
 moveLens(projectRail,projectRail.children[feature])
 const [name,description,,steps]=features[feature]
 $('#brandCopy').innerHTML='<h2>'+name+'</h2><p>'+description+'</p>'
 $('#stepList').innerHTML=steps.map(([t],i)=>'<button data-step="'+i+'"><span>'+two(i+1)+'</span>'+t+'</button>').join('')
 reveal($('#brandCopy'));showStep(0);elapsed=0
}
function shiftBrand(d){chooseProject(feature+d)}
$('#brandNext').onclick=()=>shiftBrand(1)
$('#brandPrev').onclick=()=>shiftBrand(-1)
playControl.onclick=()=>{paused=!paused;refreshPlayback();syncClip()}
$('#stepList').onclick=e=>{const b=e.target.closest('button');if(b){elapsed=0;const f=features[feature];paused=noMotion()||portfolio[f[3][+b.dataset.step][3]??f[2]][0]!==0;refreshPlayback();showStep(+b.dataset.step)}}
function watchReel(current){if(current>=4)projectRail.querySelectorAll("[data-mark]").forEach(img=>{img.src=img.dataset.mark;img.removeAttribute("data-mark")});
 if(!inProcess&&current===5){elapsed=0;if(!screenSlide)showBrand(0)}
 inProcess=current===5;syncClip()
 clockLast=performance.now()
}
function tickReel(){
 const t=performance.now(),diff=t-clockLast
 clockLast=t
 if(!inProcess||paused||document.hidden||dialog.open||overlayOpen()||projectRail.querySelector(':focus-visible')||$('#brandOpen').matches(':focus,:hover')||$('#stepView').matches(':focus-within')||$('#stepList').matches(':focus-within'))return
 elapsed+=Math.max(0,diff)
 if(elapsed>=4000)autoProject()

}
gsap.ticker.add(tickReel)
refreshPlayback();watchLens(projectRail);queue=features.map((_,i)=>i).slice(1).reverse()
for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',e=>{if(e.matches){paused=true;refreshPlayback();syncClip()}})

const chapterBtn=$('#chapters')
function menu(open){
 chapterBtn.setAttribute('aria-expanded',open)
 $('header').classList.toggle('expanded',open)
 if(open)reveal($('nav'))
}
chapterBtn.onclick=()=>menu(chapterBtn.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!chapterBtn.contains(e.target))menu(false)})
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header').classList.contains('expanded')){menu(false);chapterBtn.focus()}})


;
// orbit.js
// The first item is verbatim. All other notes are proposed copy pending client approval.
const orbitNotes=[
 ['Abhishek','Client','Good work, Lakshay. Keep it up.',null,'#f7ecd9','A'],
 ['MiniBay','Paid social','Lakshay’s video performed really well in our ads. He got the edit to us on time, too.',33,'#f6e2ec','M'],
 ['Import Guru','Client','We got exactly what we needed from Lakshay, right when he said we would.',null,'#dce8f8','IG'],
 ['Atelier by Adi','Brand identity','Lakshay got the identity to us on time. The colours feel like they came straight from one of our rooms.',4,'#f1e5d4','Aa'],
 ['Vyomveda','Product graphics','Lakshay made our product listing easy to follow. The images showed the bottle in use, and he delivered the set on time.',17,'#e3eddf','V'],
 ['Ounce Organics','Skincare graphics','The graphics came in on time. We especially liked how Lakshay showed the differences between our formulas.',5,'#e7e2f5','O'],
 ['Pike','Tech packs','We had six sock styles to review. Lakshay made the specs easy to compare and delivered on schedule.',18,'#dce9eb','P']
]
const clientOrbit=(()=>{
 const root=$('#reviews'),layer=$('#constellation'),map=$('.ringMap'),title=$('.orbTitle'),control=$('#pauseNotes')
 const stars='<svg class="stellar" viewBox="0 0 118 22" role="img" aria-label="Five stars, sample rating"><g transform="translate(0 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(24 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(48 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(72 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g><g transform="translate(96 0)"><path d="M11 1.3 14.05 7.45 20.84 8.44 15.92 13.22 17.1 20 11 16.8 4.9 20 6.08 13.22 1.16 8.44 7.95 7.45Z"/></g></svg>'
 const cards=orbitNotes.map(([name,kind,text,id,color,monogram],i)=>{
  const node=document.createElement('article')
  node.className='clientCard'
  node.style.setProperty('--paper',color)
  node.innerHTML='<div class="medal" aria-hidden="true"><em>'+monogram+'</em><span>'+name+'</span></div>'+
   '<div class="reviewBody"><div class="cardTop">'+stars+'<span>'+two(i+1)+'</span></div>'+
   '<div class="statement"><blockquote>“'+text+'”</blockquote></div>'+
   '<div class="sign"><div><strong>'+name+'</strong><small>'+kind+'</small></div>'+(id!==null?'<button aria-label="View '+name+' project" title="View project" data-project="'+id+'">'+ic('expand')+'</button>':'')+'</div></div>'
  layer.append(node);return node
 })
 const count=cards.length
 const orbitControls=$('.orbitControls')
 const parts=cards.map(item=>({item,medal:item.children[0],body:item.children[1],link:item.querySelector('button'),score:item.querySelectorAll('.stellar path')}))
 let settled=false,fromOrbit=false
 let paused=noMotion(),offset=0,angle=0,idle=0,hovering=false,speed=0,drag=null,wasLine=false,anchor=0,lastP=-1,flight=null
 let cw=0,ch=0,sw=0,sh=0
 function updatePause(){
  control.setAttribute('aria-label',paused?'Play reviews':'Pause reviews')
  control.innerHTML=paused?ic('play'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>'
 }
 control.onclick=()=>{paused=!paused;idle=0;if(paused&&wasLine)center(Math.round(offset));updatePause();if(!paused&&!wasLine)prepareTour(goal)}
 $('#previousNote').innerHTML=ic('back')
 $('#nextNote').innerHTML=ic('next')
 updatePause()
 const wrap=x=>x-count*Math.floor((x+count/2)/count)
 function center(dest){
  flight?.kill()
  let m={x:offset}
  flight=gsap.to(m,{x:dest,duration:noMotion()?0:.52,ease:'power3.out',onUpdate:()=>{offset=m.x}})
  idle=3500
  const rec=orbitNotes[(dest%count+count)%count]
  $('#orbitStatus').textContent=rec[0]+'. '+rec[2]
 }
 function shift(dir){
  if(!wasLine){go(7.48);return}
  center(dir>0?Math.floor(offset+.06)+1:Math.ceil(offset-.06)-1)
 }
 $('#previousNote').onclick=()=>shift(-1)
 $('#nextNote').onclick=()=>shift(1)
 root.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.stopPropagation();e.preventDefault();shift(e.key==='ArrowRight'?1:-1)}
 })
 layer.onpointerover=e=>{if(e.pointerType==='mouse'&&e.target.closest('.clientCard'))hovering=true}
 layer.onpointerout=e=>{if(!e.relatedTarget?.closest?.('.clientCard'))hovering=false}
 layer.onpointerdown=e=>{
  if(!wasLine||e.target.closest('button'))return
  flight?.kill();drag={start:e.clientX,y:e.clientY,offset};if(e.pointerType==='mouse')layer.setPointerCapture(e.pointerId)
 }
 layer.onpointerup=()=>{if(drag){drag=null;hovering=false;center(Math.round(offset))}}
 layer.onpointermove=e=>{if(drag&&Math.abs(e.clientY-drag.y)>Math.abs(e.clientX-drag.start)){drag=null;return}if(drag)offset=drag.offset+(drag.start-e.clientX)/(cw+16)}
 layer.onlostpointercapture=layer.onpointercancel=()=>{
  if(!drag)return
  drag=null;hovering=false;center(Math.round(offset))
 }
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',e=>{paused=e.matches;updatePause()})
 let entrance=1
 const memo={face:0,scale:0}
 function draw(t,ms){
  memo.face=0
  if(t<=6.01||t>=8){
   if(lastP!==-1){idle=0;hovering=false;lastP=-1;drag=null;flight?.kill()}
   return memo
  }
  const reduced=noMotion()
  entrance=clamp(entrance+ms/930)
  const rise=ease((t-6.06)/.81)*ease(entrance),out=ease((t-7.6)/.37)
  // A scroll position describes one camera pose, in either direction.
  const scroll=reduced?1:clamp((t-7.015)/.434)
  const line=scroll>=.9999
  if(width!==sw||height!==sh){
   sw=width;sh=height;cw=cards[0].offsetWidth;ch=cards[0].offsetHeight
   map.style.height=map.style.width=Math.min(sw*.339,sh*(sh<520?.214:.255))*2+'px'
  }
  if(line!==wasLine||lastP<0){
   if(!line){fromOrbit=false;if(lastP<0)offset=Math.round(offset);flight?.kill();hovering=false}
   wasLine=line
   root.classList.toggle('unrolled',line)
  }
  lastP=t
  const moving=!paused&&!drag&&!hovering&&!layer.matches(':focus-within')&&!document.hidden
  idle=Math.max(0,idle-ms)
  speed=mix(speed,line&&moving&&idle===0?1:0,1-Math.exp(-ms/235))
  if(line&&!drag&&!flight?.isActive()&&!paused&&idle===0)offset+=ms*speed/6800
  const step=Math.PI*2/count
  if(moving&&scroll===0){
   angle+=ms*.000145
   offset-=ms*.000145/step
  }
  if(scroll===0){anchor=offset;fromOrbit=true}
  if(fromOrbit&&scroll>0){
   offset=mix(anchor,Math.round(anchor),ease((scroll-.06)/.94))
   if(line)fromOrbit=false
  }
  const radius=Math.min(sw*.339,sh*(sh<520?.214:.255))
  const y0=sh*.488,y1=sh*(sh<500?.51:.53)
  const pull=ease(scroll/.51)
  const flat=ease((scroll-.09)/.91)
  const arc=ease((scroll-.018)/.84)
  const retreat=1-.19*pull
  const heading=ease((scroll-.46)/.46)
  const spread=Math.max(sw*.158,cw+Math.max(14,cw*.058))
  memo.face=rise*(1-ease((scroll-.04)/.46))
  memo.scale=radius/550*(1-.6*pull)*(1.35-.35*rise)
  map.style.opacity=rise*(1-ease((scroll-.04)/.51))
  map.style.transform='translate(-50%,-50%) scale('+((.6+rise*.4)*retreat)+') rotate('+(angle+pull*.21)+'rad)'
  orbitControls.style.opacity=ease((rise-.83)/.17)
  orbitControls.style.top=(84-flat*2)+'%'
  title.style.opacity=sh>sw*1.65?1:heading
  title.style.transform='translate(-50%,-50%) translateY('+((1-heading)*15)+'px)'
  // Open the circumference into an arc, then a ribbon. Keep the same
  // left-to-right order even after a long spin or a mid-scroll reversal.
  const orbitR=radius*retreat*(1.24-.24*rise)
  const distance=mix(orbitR*step,spread,flat)
  const curvature=step*(1-arc)
  const lift=ease((scroll-.12)/.79)
  for(let i=0;i<count;i++){
   const {item,medal,body,link,score}=parts[i]
   const slot=wrap(i-offset),a=slot*step
   const depth=.93+.17*Math.sin(a+1.4)
   const edge=Math.abs(slot)/(count*.5)
   const u=slot*spread/Math.max(sw*.52,cw*1.65),bend=Math.min(1.45,u*u)
   const x=distance*(curvature<.0001?slot:Math.sin(slot*curvature)/curvature)*(1+.093*bend*flat)
   const y=mix(y0+orbitR*Math.cos(a),y1,lift)
   const delay=.095*edge
   const open=ease((scroll-.245-delay)/.644)
   const bank=Math.sin(Math.PI*open)
   const turn=flat*Math.max(-39,Math.min(39,-u*33))
   const sz=mix(radius*.49/cw*depth,1+.27*bend,open)
   const hRatio=mix(cw/ch,1,open)
   item.style.transform='translate3d('+(x-cw/2)+'px,'+(y-ch/2)+'px,0) perspective('+(cw*1.6)+'px) rotateY('+turn+'deg) rotateX('+(-9*bank)+'deg) rotateZ('+(3.5*bank*Math.sin(a))+'deg) scale('+sz+','+sz*hRatio+')'
   item.style.opacity=1-flat*ease((Math.abs(x)-sw*.43)/(sw*.1+cw*.45))
   item.style.zIndex=String(Math.round(10+10*(1-flat)*depth+flat*Math.abs(slot)))
   item.style.borderRadius=mix(50,6,open)+'%'
   if(!line||!settled){
    const fold=ease((scroll-.34-delay)/.195),reveal=ease((scroll-.48-delay)/.267)
    medal.style.opacity=1-fold
    medal.style.transform='translateY('+(-fold*26)+'%) scale('+(1-.43*fold)+')'
    body.style.opacity=reveal
    body.style.transform='translateY('+((1-reveal)*14)+'px)'
    score.forEach((star,j)=>{
     const glint=ease((scroll-.45-delay-j*.032)/.18)
     star.style.opacity=glint
     star.style.transform='translateY('+((1-glint)*6)+'px) scale('+(.55+.45*glint)+')'
    })
   }
   if(item.inert===line)item.inert=!line
   const tab=line&&Math.abs(x)<sw*.47?0:-1
   if(link&&link.tabIndex!==tab)link.tabIndex=tab
  }
  settled=line
  return memo
 }
 return {draw,enter(){entrance=noMotion()?1:0},get paused(){return paused}}
})()

;
// app.js
const stage=$('#stage'),sections=all('main>section'),nav=all('nav button')
const lean=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||new URLSearchParams(location.search).has('lite')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let width,height,mobile,unit,goal=0,p=0,day=0,targetDay=0,renderer,room,points,sky,previous=-1,now=0
const mouse=new T.Vector2(-9999,-9999),hover=new T.Vector2()
let held=false,force=0,charge=0,downX,downY
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({autoRefreshEvents:'visibilitychange,DOMContentLoaded,load'})
// The last 1.35 viewport heights hold the orbit, reading position and exit.
const chapterAt=v=>v>=6.5&&v<7.74?7:Math.round(v)
// Use a reversible scroll coordinate. Desktop and Work each have one anchor.
const reviewStart=7,reviewLength=1.35,travel=reviewStart+reviewLength
const scrollAt=n=>unit*(n<=reviewStart?n:reviewStart+(n-reviewStart)*reviewLength)
let noteTour=null,unwindTimer
function cancelTour(){clearTimeout(unwindTimer);noteTour?.kill();noteTour=null}
for(const event of ['pointerdown','touchstart','keydown'])window.addEventListener(event,cancelTour,{passive:true,capture:true})
function prepareTour(n){
 clearTimeout(unwindTimer)
 if(touching||noteTour||reduce.matches||n<6.99||n>=7.45)return
 unwindTimer=setTimeout(()=>{
  if(dialog.open||overlayOpen()||clientOrbit.paused||document.hidden)return
  clearLanding()
  const state={value:goal}
  noteTour=gsap.to(state,{value:7.48,duration:Math.max(.88,1.55*(7.48-goal)/.48),ease:'sine.inOut',
   onUpdate:()=>window.scrollTo({top:scrollAt(state.value),behavior:'instant'}),
   onComplete:()=>{noteTour=null}})
 },n<7.04?1380:900)
}

const stops=[0,1,2,3,4,5,6,7,7.48,8]
let gesture='',touching=false,startAt=0,lastInput=-Infinity,brake=0,direction=0,finishScroll
function clearLanding(){gesture='';brake=0;startAt=goal;clearTimeout(finishScroll)}
function startInput(kind){
 cancelTour();clearLanding();gesture=kind;startAt=goal
}
window.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||dialog.open||overlayOpen())return
 const time=performance.now(),dir=Math.sign(e.deltaY)
 if(gesture!=='wheel'||dir!==direction||time-lastInput>95)startInput('wheel')
 else cancelTour()
 lastInput=time;direction=dir
 if(time<brake&&e.cancelable&&goal===3)e.preventDefault()
},{capture:true,passive:false})
window.addEventListener('touchstart',e=>{
 if(dialog.open||overlayOpen())return
 startInput('touch');touching=true
},{capture:true,passive:true})
function releaseTouch(e){
 if(e.touches.length)return
 touching=false
 if(gesture==='touch'){prepareTour(goal);settle()}
}
for(const name of ['touchend','touchcancel'])window.addEventListener(name,releaseTouch,{capture:true,passive:true})
window.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.clientX>=document.documentElement.clientWidth)clearLanding()
},{capture:true,passive:true})
window.addEventListener('keydown',()=>clearLanding(),{capture:true})
function settle(){
 clearTimeout(finishScroll)
 if(touching||!gesture||noteTour||reduce.matches)return
 finishScroll=setTimeout(()=>{
  if(touching||dialog.open||overlayOpen()||noteTour||!gesture)return
  let dir=Math.sign(goal-startAt)
  if(!dir)return
  const target=dir>0?stops.find(v=>v>=goal):stops.findLast(v=>v<=goal)
  if(target===undefined||target===goal)return
  const span=target>7||goal>7?.52:1
  const threshold=gesture==='touch'?.65:.51
  if(Math.abs(target-goal)<span*threshold&&Math.abs(goal-startAt)>.025){
   go(target)
  }
 },gesture==='touch'?95:120)
}
function go(n,direct=false){
 clearLanding()
 cancelTour()
 clearTimeout(finishScroll)
 n=Math.min(8,Math.max(0,n))
 const outline=reduce.matches||Math.abs(n-p)>(direct?1.08:1.5)
 window.scrollTo({top:scrollAt(n),behavior:'instant'})
 goal=n;prepareTour(n)
 if(outline){
  if(n===7)clientOrbit.enter()
  p=n;velocity=0;previous=-1;staticFrames=0
  morph=n===3?1:0
  interfaceFrame()

 }
}
$('#theme').onclick=()=>{
 targetDay=1-targetDay
 document.body.classList.toggle('day',!!targetDay)
 $('#theme').setAttribute('aria-label',targetDay?'Switch to night':'Switch to daylight')
 $('#theme svg').innerHTML=targetDay?'<path d="M20.5 14a9 9 0 1 1-10-11 7.5 7.5 0 0 0 10 11z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/>'
}
function resize(){
 backdrop=0;const oldUnit=unit, position=goal, toolbar=mobile&&width===innerWidth&&Math.abs(innerHeight-height)<170
 width=innerWidth;height=innerHeight;unit=($('#track').offsetHeight-height)/travel;mobile=matchMedia('(max-width:800px),(max-aspect-ratio:1/1)').matches
 if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,lean?1:1.5,Math.max(.78,Math.sqrt(1800000/(width*height)))));renderer.setSize(width,height)}
 if(oldUnit&&unit!==oldUnit&&!touching&&!toolbar){
  clearTimeout(finishScroll)
  clearLanding()
  ScrollTrigger.refresh()
  cancelTour();window.scrollTo({top:scrollAt(position),behavior:'instant'})
  ScrollTrigger.update()
 }
 goal=progress();previous=-1;staticFrames=0
}

window.addEventListener('resize',resize)
function progress(ratio=scrollY/unit/travel){
 let s=clamp(ratio)*travel
 let n=s<=reviewStart?s:reviewStart+(s-reviewStart)/reviewLength
 if(reduce.matches)return chapterAt(n)
 if(Math.abs(n-7.48)*unit*reviewLength<.6)return 7.48
 if(Math.abs(n-Math.round(n))*unit<1.2||reduce.matches)return Math.round(n)
 return n
}

function onScrub(trigger){
 if(innerHeight!==height||innerWidth!==width||dialog.open||overlayOpen())return
 const s=progress(),dir=Math.sign(s-goal)
 if(!dir)return
 if(gesture&&!noteTour&&!reduce.matches){
  const cross=v=>(v-goal)*dir>0&&(s-v)*dir>=0&&Math.abs(v-startAt)>.14
  const at=dir>0?stops.find(cross):stops.findLast(cross)
  if(at!==undefined&&at>0&&at<8){
   goal=at
   if(gesture==='wheel'&&at===3)brake=performance.now()+140
   if(Math.abs(scrollY-scrollAt(at))>1)window.scrollTo({top:scrollAt(at),behavior:'instant'})
   startAt=at
   if(at===7&&!touching&&dir>0)prepareTour(at)
   return
  }
 }
 goal=s
 if(!noteTour&&!touching){prepareTour(s);settle()}
}
window.addEventListener('keydown',e=>{
 if(e.target.closest('.brandNav,#consoleFace,#skillTabs'))return
 if(overlayOpen()||e.target.matches("textarea,input")||dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
 let dir=({ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1,ArrowRight:1,ArrowLeft:-1})[e.key]
 if(dir){e.preventDefault();if(e.repeat)return;go(Math.min(8,Math.max(0,chapterAt(goal)+dir)))}
})
const eyeTarget=new THREE.Vector2()
let blinkAt=3.4
window.addEventListener('pointermove',e=>{
 if(reduce.matches||p>1.5)return
 eyeTarget.set(Math.tanh((e.clientX-width*(mobile?.5:.712))/(width*.22)),Math.tanh((height*(mobile?.702:.5)-e.clientY)/(height*.28)))
},{passive:true})
for(const ev of ['blur','pointerout','pointerup'])window.addEventListener(ev,e=>{
 if(ev==='blur'||(ev==='pointerout'&&!e.relatedTarget)||(ev==='pointerup'&&e.pointerType!=='mouse'))eyeTarget.set(0,0)
})
stage.onpointermove=e=>{
 mouse.set(e.clientX-width/2,height/2-e.clientY)
 hover.set(mouse.x*2/width,mouse.y*2/height)
 stage.style.cursor=room&&Math.abs(p-2)<.32&&room.pick(hover.x,hover.y)!==null?'pointer':'default'
}
stage.onpointerdown=e=>{stage.onpointermove(e);held=true;downX=e.clientX;downY=e.clientY}
stage.onpointerup=e=>{if(held&&Math.hypot(downX-e.clientX,downY-e.clientY)<6){
 charge=1
 if(room&&Math.abs(p-2)<.32){let n=room.pick(hover.x,hover.y);room.act(n)}
 }held=false;if(e.pointerType!=='mouse')mouse.set(-9999,-9999)}
stage.onpointerleave=stage.onpointercancel=window.onblur=()=>{mouse.set(-9999,-9999);hover.set(0,0);held=false}
// A moving seam separates the physical desk from the Work page beneath it.
// The same normalized position drives the camera, the two layers and the cards.
function cameraY(gap){
 const t=Math.min(1,Math.abs(gap))
 return gap*height*(1-(mobile?.15:.09)*Math.sin(Math.PI*t)**2)
}
const worldLayer=$('#world')
function deskLift(t){return ease((t-.285)/.57)}
function openingCamera(t){
 const u=clamp(t)
 return u
}
function interfaceFrame(){
 const travelToWork=p>3&&p<4&&!reduce.matches
 const u=p-3,lift=travelToWork?deskLift(u):0
 const moving=travelToWork&&lift<1
 worldLayer.style.transform=moving?'translate3d(0,'+(-lift*100)+'%,0)':''
 worldLayer.style.opacity=travelToWork?(moving?1-ease((lift-.65)/.35):ease((u-.855)/.145)):1
 worldLayer.style.maskImage=moving&&lift>0?'linear-gradient(black '+(100-13*ease(lift/.19))+'%,transparent 100%)':''

 if(p>.6)primeDesktop();if(p>=2.95)primeShelf();let current=chapterAt(p)
 if(current!==previous){
  previous=current;document.body.dataset.chapter=current;watchReel(current);$('#showcase').classList.toggle('present',current===4)
  sections.forEach((s,i)=>s.inert=i!==current)
  nav.forEach((b,i)=>b.setAttribute('aria-current',String(i===Math.min(current,7)&&current!==8)))
  moveLens($('nav'),nav[Math.min(7,current)],current!==8)
 }
 sections.forEach((s,i)=>{
  let d=i-p,k=1-ease((Math.abs(d)-.22)/.38)
  if(i===4&&(p<4||reduce.matches)){
   // Position, never a timer, determines the fan. A direct jump is already open.
   const distance=Math.abs(d)
   k=p<4?ease((lift-.035)/.66):1-ease((distance-.255)/.315)
   const spread=reduce.matches?1:p<4?.26+.74*ease((p-3.46)/.46):1-.36*ease((distance-.31)/.27)
   s.style.setProperty('--spread',String(spread))
  }

  if(!reduce.matches&&i===0&&p>1){s.style.visibility="hidden";return}
  if(i<2&&p<=1&&!reduce.matches){
   const gap=i-openingCamera(p)
   const shift=mobile?gap*width:0
   const travel=mobile?0:cameraY(gap)
   s.style.visibility=Math.abs(gap)<1?'visible':'hidden'
   s.style.opacity=1
   s.style.transform='translate3d('+shift+'px,calc('+(mobile?'0%':'-50%')+' + '+travel+'px),0)'
   return
  }
  if(!reduce.matches&&i===1&&p>1){
   const u=clamp((p-1)/.86)
   s.style.opacity=1;s.style.visibility=u>=1?'hidden':'visible'
   s.style.transform=mobile?'translate3d(0,'+(u*height*.68)+'px,0)':'translate3d('+(-.60*width*u)+'px,-50%,0)'
   return
  }
  if(!reduce.matches&&i===2){
   const enter=clamp((2-p)/.83), leave=clamp((p-2)/.52)
   const shift=enter+leave
   s.style.visibility=shift>=1?'hidden':'visible';s.style.opacity=1
   s.style.transform='translate3d('+(width*.12*enter)+'px,calc('+(mobile?'0%':'-50%')+' - '+height*.42*shift+'px),0) scale('+(1-.17*enter+.35*leave)+')'
   return
  }
  if(i>=4&&p>=4&&!reduce.matches){
   // All sections share one camera. Keep the review rail stationary while it unfolds.
   const track=p<=7?p:7+Math.max(0,(p-7.48)/.52)
   const gap=i-track,dist=Math.abs(gap)
   const visible=dist<1.001
   s.style.visibility=visible?'visible':'hidden'
   s.style.opacity=1
   if(visible){
    const base=i===7||mobile?'0%':'-50%'
    const z=1-.115*Math.min(1,dist*dist)
    const x=Math.sin(track*Math.PI)**2*(i%2?1:-1)*width*.022
    s.style.transform='translate3d('+x+'px,calc('+base+' + '+cameraY(gap)+'px),0) scale('+z+')'
    if(i===4)s.style.setProperty('--spread',1-.35*dist)
   }
   return
  }
  if(i===7)k=ease((p-6.4)/.5)*(1-ease((p-7.61)/.345))
  if(i===8){d=(8-p)*2.5;k=ease((p-7.69)/.285)}
  s.style.opacity=k;s.style.visibility=k<.002?'hidden':'visible'
  if(k>0)s.style.transform='translateY(calc('+(mobile?'0%':'-50%')+' + '+(reduce.matches?0:i===4&&travelToWork?height*(1-lift):d*height*.21)+'px))'
 })
 
 $('#shade').style.opacity=0
 updateDesktop(p)

}
// A small damped displacement field sampled by all portrait points.
function motionField(){
 const w=104,h=72,packed=new Uint8Array(w*h*4),state=new Float32Array(packed.length)
 const texture=new T.DataTexture(packed,w,h)
 texture.magFilter=texture.minFilter=T.LinearFilter
 let x=0,y=0,active=false,rest=0
 function step(dt){
  const valid=mouse.x>-5000&&(p<1.9||p>6.4)&&!reduce.matches
  if(!valid&&rest>1100)return
  rest=valid?0:rest+dt
  if(!active&&valid){x=mouse.x;y=mouse.y}
  active=valid
  const frames=Math.max(1,Math.ceil(dt/12)),step=dt*.001/frames
  const px=x,py=y,k=1-Math.exp(-dt/42)
  if(valid){x+=(mouse.x-x)*k;y+=(mouse.y-y)*k}
  let vx=x-px,vy=y-py,speed=Math.hypot(vx,vy)
  const radius=Math.min(100,Math.max(40,Math.min(width*.071,height*.11))),drag=Math.exp(-step*23)
  const impulse=valid?Math.min(1.4,speed*1.2/Math.max(dt,1)):0
  let dx=vx/(speed+.01),dy=vy/(speed+.01)
  for(let j=0;j<frames;j++){
   let cx=px+vx*(j+1)/frames,cy=py+vy*(j+1)/frames
   for(let n=0;n<h;n++){
    let by=((n+.5)/h*height-height*.5-cy)/radius
    for(let m=0;m<w;m++){
     let i=(n*w+m)*4,bx=((m+.5)/w*width-width*.5-cx)/radius
     let fx=0,fy=0
     if(valid&&Math.abs(bx)<3.2&&Math.abs(by)<3.2){
      const along=bx*dx+by*dy,dist=bx*bx+by*by-.45*impulse*along*along
      let falloff=Math.exp(-dist*1.5)*radius
      fx=(1.2*bx+dx*impulse*.92-.15*by)*falloff
      fy=(1.2*by+dy*impulse*.92+.15*bx)*falloff
     }
     state[i+2]=(state[i+2]+(fx-state[i])*step*270)*drag
     state[i+3]=(state[i+3]+(fy-state[i+1])*step*270)*drag
     state[i]+=step*state[i+2];state[i+1]+=step*state[i+3]
     if(j===frames-1){
       packed[i]=Math.round(Math.max(0,Math.min(255,128+state[i])))
       packed[i+1]=Math.round(Math.max(0,Math.min(255,128+state[i+1])))
     }
    }
   }
  }
  texture.needsUpdate=true
 }
 return {texture,step}
}
const ripple=motionField()
function makeCloud(){
 let buf=atob(portrait),stride=lean?2:1,count=Math.floor(buf.length/(5*stride)),N=count+(lean?8200:18000),coords=new Float32Array(N*3),attributes=new Float32Array(N*3)
 for(let i=0;i<N;i++){
  let a=Math.random(),b=Math.random(),x,y,z,l
  if(i<count){
   let k=i*5*stride;x=buf.charCodeAt(k)*256+buf.charCodeAt(k+1)-540;y=494-buf.charCodeAt(k+2)*256-buf.charCodeAt(k+3)
   let g=(u,v,w,h)=>Math.exp(-(((Math.abs(x)-u)/w)**2+((y-v)/h)**2))
   z=152*Math.sqrt(Math.max(0,1-(x/185)**2-(y/278)**2))+54*g(0,-59,31,36)+22*g(0,-12,23,78)-21*g(69,-5,39,23)+13*g(90,-55,45,30)+23*g(0,-201,61,52)-102+Math.random()*7
   l=buf.charCodeAt(k+4)/255
   if(x>80&&b<.23*(x-80)/100){let t=Math.random()**2;x+=t*145;y+=t*(a*155-32);z+=t*110;l*=1-.5*t}
  }else{
   x=(Math.random()-.58)*1520;y=(Math.random()-.5)*1000;z=-350*a;l=-1
   if(i<count+14500){x=120+Math.random()*485;y=20+102*Math.sin(x*.013+b*1.25)+62*Math.sin(x*.0038)+((Math.random()-.5)*Math.random()**2)*380+Math.floor(a*3)*24;l=-2}
  }
  // Tiny paired catchlights belong to the cloud and disperse with it.
  if(i>=N-14){
   let j=(N-1-i)%7,t=j*1.0472,r=j?1.2:0
   x=(i<N-7?-67:69)-3+r*Math.cos(t);y=-2+r*Math.sin(t);z=25;l=1.015
  }
  coords.set([x,y,z],i*3);attributes.set([a,b,l],i*3)
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(coords,3));geo.setAttribute('info',new T.BufferAttribute(attributes,3))
 let targets=new Float32Array(N*3),wall=new T.BufferAttribute(targets,3)
 geo.setAttribute('wall',wall)
 let texture=new Image()
 texture.onload=()=>{
  const c=document.createElement('canvas');c.width=800;c.height=450
  const ctx=c.getContext('2d');ctx.drawImage(texture,0,0,800,450)
  const raw=ctx.getImageData(0,0,800,450).data
  for(let i=0;i<N;i++){
   let u=Math.random(),v=Math.random(),light=raw[(Math.floor(u*800)+800*Math.floor(v*450))*4]/255
   targets.set([u,1-v,light],i*3)
  }
  wall.needsUpdate=true
 }
 const loadWall=()=>{texture.src=textures.wave}
 const seeds=window.firstFrame?.targets
 const launch=new Float32Array(N*2)
 if(window.firstFrame?.full&&seeds?.length)for(let i=0;i<N;i++){
 const xy=seeds[Math.floor(Math.random()*seeds.length)]
 launch[2*i]=xy[0]*.48;launch[2*i+1]=xy[1]*.48
 }
 geo.setAttribute('launch',new T.BufferAttribute(launch,2))
 let un={opening:{value:1},gaze:{value:new T.Vector2()},blink:{value:0},corners:{value:[new V(),new V(),new V(),new V()]},resolution:{value:new T.Vector2()},origin:{value:new T.Vector2()},aim:{value:new T.Vector2()},field:{value:ripple.texture},scale:{value:1},pixel:{value:1},clock:{value:0},burst:{value:0},fade:{value:1},mode:{value:0},formation:{value:0},strength:{value:0}}
 let mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:un,
 vertexShader:`
 attribute vec2 launch;uniform float opening;attribute vec3 info,wall;uniform vec3 corners[4];uniform vec2 resolution,origin,aim,gaze;uniform float blink;uniform sampler2D field;uniform float scale,pixel,clock,burst,formation,strength,mode;varying float lum;
 void main(){
 float a=info.x,b=info.y,l=info.z;
 float ry=aim.x*.23+.062*sin(clock*.53),rx=aim.y*.14;
 vec3 q=position;
 if(l>=0. && abs(q.y+5.)<27. && abs(abs(q.x)-68.)<43.){
   vec2 eye=q.xy-vec2(q.x<0.?-67.:69.,-5.);
   float iris=1.-smoothstep(.33,1.,length(eye/vec2(32.,16.)));
   float lid=1.-smoothstep(.4,1.,length(eye/vec2(42.,26.)));
   q.xy+=gaze*vec2(7.2,3.4)*iris*(1.-blink);
   q.y-=(eye.y+4.)*blink*.91*lid;
 }
 q.xz=mat2(cos(ry),-sin(ry),sin(ry),cos(ry))*q.xz;
 q.y+=q.z*rx+sin(clock*1.2)*2.;
 float point=1.3+l*.95;
 lum=mix(.065+.96*pow(max(l,0.),1.35),.93-.9*l,mode);point=mix(point,2.02-l*.35,mode);
 if(l>1.){lum=.81*(1.-blink)*(1.-mode);point=2.;}
 if(l<0.){
 point=.45+pow(a,5.)*2.7;lum=.035+.48*b*b;
 q.y+=sin(a*36.+clock*.4)*18.;
 if(l< -1.5){q.y+=sin(q.x*.01+clock*.64)*28.;lum*=smoothstep(122.,245.,q.x)*.63;point=.49+a*1.25;}
 }
 vec2 screen=q.xy*scale+origin;
 vec2 samplePoint=(screen+vec2(a-.5,b-.5)*22.)/resolution+.5;
 vec2 flow=texture2D(field,samplePoint).rg*255.-128.;
 vec2 swirl=vec2(-flow.y,flow.x);
 screen+=(flow*(.37+a*1.05)+swirl*(b-.5)*1.25)*strength;
 screen+=burst*(q.xy*.78+vec2(sin(63.*a),cos(48.*b))*210.)*scale;
 if(formation>0.){
 float f=smoothstep(0.,1.,clamp(formation*1.23-.23*b,0.,1.));
 vec2 base=mix(corners[0].xy,corners[1].xy,wall.x);
 vec2 top=mix(corners[2].xy,corners[3].xy,wall.x);
 vec2 target=mix(base,top,wall.y)*resolution*.5;
 float wave=sin(f*3.14159);
 screen=mix(screen,target,f)+wave*vec2(42.*cos(a*15.),38.*sin(wall.x*8.+a*3.));
 lum=mix(lum,wall.z*1.6,f)+wave*.08;
 point=mix(point,2.3,f);
 }
 if(opening<1.){
    float u=clamp((opening-.15*b)/.85,0.,1.);
    float m=smoothstep(0.,1.,u), breeze=sin(m*3.14159265);
    vec2 seed=launch+vec2(0.,min(48.,resolution.y*.14));
    screen=mix(seed,screen,m)+breeze*vec2((a-.5)*resolution.x*.32, (b-.5)*190.+cos(a*6.28)*45.);
    lum=mix(.13+.24*a,lum,m)*smoothstep(.0,.22,opening+a*.075);
    point=mix(1.15,point,m);
 }
 gl_Position=vec4(screen*2./resolution,0.,1.);
 gl_PointSize=clamp(point*scale*pixel,1.,8.);
 }`,fragmentShader:`
 uniform float fade,mode;varying float lum;
 void main(){float mask=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.-mode),lum*mask*fade);}
 `})
 let sc=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),cloud=new T.Points(geo,mat);cloud.frustumCulled=false;sc.add(cloud)
 return {sc,cam,un,loadWall}
}
let introStart=0,firstPaint=true,veil,cover,cam2
function primeDesktop(){
 if(document.documentElement.hasAttribute('data-office'))return
 document.documentElement.setAttribute('data-office','')
 for(const img of document.querySelectorAll('[data-paper]')){img.decoding='async';img.src=img.dataset.paper;img.removeAttribute('data-paper')}
}
function prepareStudio(){
 if(!renderer||room)return
 try{room=makeRoom();points.loadWall();staticFrames=0}
 catch(e){console.warn('Studio unavailable',e);renderer=null;room=null;document.body.classList.add('lite');document.querySelector('#hotspots').replaceChildren()}
}
function warmStudio(){
 if(!renderer)return
 if('requestIdleCallback' in window)requestIdleCallback(prepareStudio,{timeout:1200})
 else setTimeout(prepareStudio,90)
}
function firstPaintDone(){
 if(!firstPaint)return
 firstPaint=false
 introStart=window.firstFrame?.ready?.(!!renderer)||0
 if(!navigator.connection?.saveData)setTimeout(warmStudio,introStart?1020:300)
}
try{
 renderer=new T.WebGLRenderer({canvas:stage,alpha:true,antialias:!lean,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=!lean;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.autoClear=false;points=makeCloud()
 cover=new T.Scene();cam2=new T.OrthographicCamera(-1,1,1,-1,0,3);cam2.position.z=1
 veil=new T.ShaderMaterial({
   transparent:true,depthTest:false,depthWrite:false,
   uniforms:{opacity:{value:1},daylight:{value:0},center:{value:new T.Vector2(.72,.51)}},
   vertexShader:`varying vec2 at; void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:`varying vec2 at;uniform float opacity,daylight;uniform vec2 center;
   void main(){
    vec2 delta=(at-center)/vec2(.552,.39);
    float glow=.075*max(1.-length(delta),0.);
    vec3 base=mix(vec3(7.,8.,10.),vec3(240.,239.,235.),daylight);
    vec3 ink=mix(vec3(246.,246.,245.),vec3(16.,17.,19.),daylight);
    gl_FragColor=vec4(mix(base,ink,glow)/255.,opacity);
   }`})
 cover.add(new T.Mesh(new T.PlaneGeometry(2,2),veil))
}catch(e){
 console.warn(e);renderer=null;room=null;document.body.classList.add('lite')
 $('#studio p').textContent='Open the work index to explore the collection.'
 $('#hotspots').replaceChildren()
}
let backdrop=0;let velocity=0,morph=0,drift=new T.Vector2(),dt=0,last=0,shadowState=-1,prevP=-1,prevDay=-1,staticFrames=0
resize();p=goal
const scrollTrack=ScrollTrigger.create({id:"portfolio",trigger:"#track",start:0,end:()=>"max",invalidateOnRefresh:true,onUpdate:onScrub,onRefresh:self=>{if(!dialog.open&&!overlayOpen())onScrub(self)}})
function animate(t){if(self!==top)return
 requestAnimationFrame(animate)
 if(dialog.open||overlayOpen()||document.hidden){last=t;return}
 const elapsed=t-last;dt=Math.min(p>=4?140:84,elapsed);last=t
 
 if(reduce.matches){p=goal;velocity=0}

 else{
  // A single damped camera, with a smooth speed curve and no positional snapping.
  const steps=Math.max(1,Math.ceil(dt/8)),h=dt/steps/1000
  for(let j=0;j<steps;j++){
   const gap=goal-p
   const desk=ease((p-2.25)/.65)*(1-ease((p-3.7)/.48))
   const orbitZone=ease((p-6.78)/.26)*(1-ease((p-7.42)/.30))
   const speed=1.69-.38*desk-.68*orbitZone
   const target=speed*Math.tanh(6.3*gap/speed)
   velocity+=(target-velocity)*(-Math.expm1(-h*26))
   p=clamp((p+velocity*h)/8)*8
  }
  if(Math.abs(goal-p)*unit<.35&&Math.abs(velocity)<.009){velocity=0;p=goal}
 }
 day+=(targetDay-day)*(reduce.matches?1:1-Math.exp(-dt/320))
 if(Math.abs(targetDay-day)<.002)day=targetDay
 if(prevP!==p||previous<0)interfaceFrame()
 const orbit=clientOrbit.draw(p,dt)
 if(p>3&&p<4&&p===prevP&&prevDay===day&&p===goal&&staticFrames>3)return
 if(!firstPaint&&reduce.matches&&prevP===p&&prevDay===day&&staticFrames>8&&staticFrames++%80!==0)return
 if(prevP===p&&day===prevDay&&drift.distanceToSquared(hover)<.0001)staticFrames++
 else staticFrames=0
 prevP=p;prevDay=day
 // The opaque desktop fills the frame. Suspend the hidden studio while the companion is live.
 if(p===3&&previous===3){firstPaintDone();morph=1;$('#hotspots').inert=true;return}
 if(staticFrames>15&&morph===1&&p>=2.91&&p<=3&&staticFrames%90!==0)return
 if(p>1.055&&!room&&renderer)prepareStudio();if(!renderer){firstPaintDone();document.body.dataset.screen=Math.round(p);return}
 const zone=p>=4&&p<6.38?1:p>=7.5&&p<=7.65?2:p===8?3:0
 if(zone&&zone===backdrop&&day===targetDay&&staticFrames!==1&&!firstPaint)return
 backdrop=day===targetDay?zone:0
 if(lean&&staticFrames>18&&staticFrames%2===1&&force<.01&&!held)return
 drift.lerp(hover,1-Math.exp(-dt/220))
 let intensity=reduce.matches?0:1
 let s=Math.min(4,p)
 const leaving=s>3&&s<3.855
 let k=s>3?Number(leaving):ease((s-1.06)/.82),end=s>=3.855?1:0
 let editorial=ease((p-3.04)/.53)
 renderer.clear()
 let screen=new V()
 let blendTo=s>1.85&&s<3.26?1:0
 morph=s>=3?1:reduce.matches?blendTo:clamp(morph+(blendTo?1:-1)*dt/1500)
 let blend=Math.max(ease((s-2.13)/.66)*(1-end),ease(morph)*ease((s-1.5)/.34)*(1-end))
 if(k>0){
  screen=room.update(Math.min(s,3),width/height,mobile,day,drift.x*intensity,drift.y*intensity,blend,leaving?s-3:0);room.corners(points.un.corners.value)
  // Keep the desktop attached to the laptop while the camera pulls back.
  if(s>3&&s<3.285){
   const [bl,br,tl,tr]=points.un.corners.value
   const scale=Math.min(1,(br.x-bl.x)/2,(tr.x-tl.x)/2,(tl.y-bl.y)/2)
   os.style.transform='translate3d('+screen.x*width*.5+'px,'+(-screen.y*height*.5)+'px,0) scale('+scale+')'
  }
  let state=Math.round(Math.min(s,2)*5)+Math.round(day*12)*20
  if(state!==shadowState){renderer.shadowMap.needsUpdate=true;shadowState=state}
  renderer.render(room.scene,room.camera)
  
 }else{$('#hotspots').style.opacity=0;$('#hotspots').inert=true}
 if(k<1){
  veil.uniforms.opacity.value=1-k
  veil.uniforms.daylight.value=day
  veil.uniforms.center.value.set(mix(mobile?.5:.72,.5,k),mix(mobile?.70:.51,.42,k))
  renderer.render(cover,cam2)
 }
 let visible=1-ease((blend-.78)/.22)
 if(visible<.002){firstPaintDone();return}
 if(!reduce.matches)now+=dt*.001
 charge*=Math.exp(-dt/250);force+=(Math.max(held?1:0,charge)-force)*(1-Math.exp(-dt/108))
 ripple.step(dt)
 let un=points.un,portraitScale=mobile?Math.min(width/495,height/1270):Math.min(width/965,height/687)
 let shrink=ease(s/1.36)*.21+(mobile?.135*ease(s):0),toDesk=ease((s-1.06)/.94)*(1-end),startX=width*(mobile?0:.212),startY=height*(mobile?.202+.048*ease(s)*(1-end):0)
 const pan=openingCamera(s)*(1-end)
 const arc=Math.sin(Math.PI*pan)
 startX+=width*(mobile?.032*arc:.033*arc-.022*pan)
 startY-=height*(mobile?-.025*arc+.017*pan:.085*pan+.018*arc)
 let deskScale=Math.min(width/3350,height/2300)
 un.resolution.value.set(width,height);un.origin.value.set(mix(startX,screen.x*width/2,toDesk),mix(startY,screen.y*height/2,toDesk)-height*.035*Math.sin(toDesk*Math.PI))
 un.scale.value=mix(portraitScale*(1-shrink),deskScale,ease((s-1)/.98)*(1-end));un.aim.value.copy(drift).multiplyScalar(intensity);un.aim.value.x-=arc*.35*intensity
 un.pixel.value=renderer.getPixelRatio();un.burst.value=force*.9*intensity
 if(now>blinkAt+.22)blinkAt=now+3.7+Math.random()*3
 const live=intensity*(1-ease((p-1)/.5))
 un.gaze.value.lerp(eyeTarget,1-Math.exp(-dt/116))
 if(!live)un.gaze.value.set(0,0)
 un.blink.value=live*Math.sin(Math.PI*clamp((now-blinkAt)/.22))**2
 un.clock.value=now;un.fade.value=visible*(1-.93*editorial)*(1-toDesk*(mobile?.79:.17)*(1-blend));un.mode.value=day*(1-toDesk);un.formation.value=blend
 if(p>6.38){
  const r=ease((p-6.4)/.5)*(1-ease((p-7.65)/.34))
  un.origin.value.x*=1-r;un.origin.value.y=mix(un.origin.value.y,height*.012-cameraY(Math.max(0,7-p)),r)
  un.scale.value=mix(un.scale.value,orbit.scale,r)
  un.fade.value=mix(un.fade.value,orbit.face,r)
 }
 un.strength.value=intensity*(1-toDesk)
 if(un.fade.value<.0001){firstPaintDone();return}
 if(p>.002||reduce.matches||day>0)introStart=0
 const time=performance.now()
 un.opening.value=firstPaint&&window.firstFrame?.full&&p<.002?0:introStart?clamp((time-introStart)/990):1
 renderer.render(points.sc,points.cam)
 firstPaintDone()
}
requestAnimationFrame(animate)

;
// glass.js
// Per-control lens: sample further toward the centre just inside the rim.
const svgNS='http://www.w3.org/2000/svg',filters=new Map()
function lens(el){
 let w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight)
 if(w<8||h<8)return
 let id='refract-'+w+'-'+h
 if(!filters.has(id)){
  let c=document.createElement('canvas');c.width=w;c.height=h
  let ctx=c.getContext('2d'),im=ctx.createImageData(w,h),r=h/2
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let u=x-Math.max(r,Math.min(w-r,x)),v=y-r,d=Math.hypot(u,v),i=(y*w+x)*4
   let f=Math.sin(Math.min(1,Math.max(0,(r-d)/10))*Math.PI)
   im.data[i]=128-115*f*u/(d+.01);im.data[i+1]=128-115*f*v/(d+.01);im.data[i+3]=255
  }
  ctx.putImageData(im,0,0)
  let fx=document.createElementNS(svgNS,'filter')
  fx.id=id;fx.setAttribute('color-interpolation-filters','sRGB')
  for(let [k,v] of Object.entries({x:'0%',y:'0%',width:'100%',height:'100%'}))fx.setAttribute(k,v)
  fx.innerHTML='<feImage href="'+c.toDataURL()+'" result="lens" width="100%" height="100%" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="lens" scale="17" xChannelSelector="R" yChannelSelector="G"/>'
  $('svg defs').appendChild(fx);filters.set(id,true)
 }
 el.style.setProperty('--lens','url(#'+id+')')
}
const glassTargets='header .glass,main .glass,#hotspots button,#dock,.next,#restore,#packTabs button'
const observer=new ResizeObserver(entries=>{for(let {target} of entries)lens(target)})
function prepareGlass(){all(glassTargets).forEach(el=>{if(!el.dataset.lens){el.dataset.lens='1';observer.observe(el)}})}
prepareGlass()
new MutationObserver(prepareGlass).observe(content,{subtree:true,childList:true})
let touched=null
window.addEventListener('pointermove',e=>{
 let b=e.target.closest(glassTargets)
 if(touched&&touched!==b){touched.style.removeProperty('--tilt');touched.style.removeProperty('--tiltY');touched.style.setProperty('--glow',0)}
 touched=b
 if(!b||reduce.matches)return
 let rect=b.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
 b.style.setProperty('--x',x*100+'%');b.style.setProperty('--y',y*100+'%');b.style.setProperty('--glow',1)
 b.style.setProperty('--tilt',(x-.5)*5+'px');b.style.setProperty('--tiltY',(y-.5)*4+'px')
},{passive:true})
window.addEventListener('pointerdown',e=>{
 let b=e.target.closest(glassTargets+',#dock button,nav button')
 if(!b||reduce.matches)return
 b.animate([{scale:'1'},{scale:'.944 1.045',offset:.2},{scale:'1.027 .98',offset:.57},{scale:'1'}],{duration:450,easing:'ease-out'})
},{passive:true})

;
// mini.js
// Draw the figure as one continuous illustration. The face and shoulder share
// the same fixed outline. Only the gaze, eyelids, wrist and forearm move.
;(()=>{
 const stand=$('#contactDoodle')
 stand.innerHTML=`<svg viewBox="0 0 360 154" xmlns="http://www.w3.org/2000/svg" class="inkScene">
 <defs>
  <filter id="inkEdge" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
   <feMorphology in="SourceAlpha" operator="dilate" radius="1.8" result="rim"/>
   <feFlood flood-color="#faf8f3" result="edge"/>
   <feComposite in="edge" in2="rim" operator="in" result="outline"/>
   <feMerge><feMergeNode in="outline"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <g id="lowShoe" stroke-width="3">
   <path d="M-7 1L-9-12Q-4-18 1-13L10-6 25-5Q32-4 33 4L32 7H-7Z"/>
   <path d="M-6 2Q10 3 32 2M10-6 8-2M16-6 14-2" fill="none" stroke-width="2.2"/>
   <path d="M-4-9 2-6" stroke="#5686dd" stroke-width="3.8"/>
  </g>
 </defs>
 <g fill="#fffdf8" stroke="#121418" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round" filter="url(#inkEdge)">
  <!-- Resting elbow and the hand that waves. -->
  <path d="M139 87Q107 88 81 106L86 113 149 103Z"/>
  <g id="helloHand">
   <path d="M86 113Q56 115 36 108L38 100Q57 104 84 103Q94 106 86 113Z"/>
   <path d="M39 101 33 96Q30 92 28 94Q26 96 29 99L18 94Q14 93 14 96L23 101 12 99Q8 100 11 103L22 106 13 106Q11 109 15 110L25 111 20 113Q19 116 24 116Q34 115 39 108Z" stroke-width="2.6"/>
   <path d="M42 102 41 109" stroke="#527dce"/>
  </g>
  <!-- Bent knees and separate shoes. -->
  <path fill="#292c31" d="M205 85Q232 76 253 73L267 28 281 31Q277 69 269 88L219 108Z"/>
  <path d="M267 39 268 25 281 26 279 42Z"/>
  <use href="#lowShoe" transform="translate(274 24) rotate(-17)"/>
  <path fill="#17191d" d="M191 76Q211 73 226 85L281 94Q297 73 309 53L323 60Q313 91 293 112Q265 116 186 112Z"/>
  <path stroke="#61656a" stroke-width="1.9" fill="none" d="M216 98Q255 104 286 104L309 72"/>
  <path d="M304 62 313 48 327 54 319 71Z"/>
  <use href="#lowShoe" transform="translate(321 52) rotate(16)"/>
  <!-- Loose, white crew neck and folded sleeve. -->
  <path d="M111 76Q126 62 146 66Q178 70 206 78L201 113Q165 114 124 110L111 96Z"/>
  <path d="M200 79 195 112M184 107 191 103" stroke-width="2.2"/>
  <path d="M150 81h8m-4-4v8m-3-7 6 6m0-6-6 6" stroke-width="2"/>
  <!-- Rounded face with a swept fringe. -->
  <path d="M84 47Q89 25 117 32Q140 37 136 61Q145 57 145 66Q144 73 135 73Q127 94 103 87Q84 83 84 62Z"/>
  <path fill="#17191d" d="M85 65Q74 58 78 42L69 32 84 34 80 22 96 27Q106 13 125 21L121 26Q148 25 138 58L132 65 126 45Q113 50 108 38Q101 51 87 48Z"/>
  <path stroke="#777b83" stroke-width="2.1" fill="none" d="M99 33Q109 25 115 26M125 33Q132 35 132 41"/>
  <g id="brows8" fill="none" stroke-width="3.1"><path d="M91 56 99 54M111 54Q116 52 121 55"/></g>
  <g id="gaze8"><g id="eyes8" fill="#14161b" stroke="none"><ellipse cx="96" cy="63" rx="2.9" ry="4.6"/><ellipse cx="116" cy="62" rx="2.9" ry="4.6"/></g></g>
  <path d="M105 65 103 70 107 70M100 75Q108 81 117 72" fill="none" stroke-width="2.6"/>
  <path d="M95 76 96 78M99 81l1 1M105 83v1M112 83l1-1M118 80l1-2M123 76l1-2M127 71l1-2" stroke-width="1.8"/>
  <!-- Hand and pencil hang just over the top of the message box. -->
  <path d="M126 93Q126 83 137 84Q150 86 154 105L132 113Z"/>
  <path d="M134 113 146 137 157 132 152 106Z"/>
  <path d="M142 129 155 124" stroke-width="5"/>
  <g id="pencilHand8">
   <path fill="#568de8" d="M133 143 173 125 176 131 137 149 127 149Z" stroke-width="2.4"/>
   <path d="M128 149 135 144 137 149Z" stroke-width="1.4"/>
   <path d="M146 135Q148 131 154 130Q161 128 164 136L165 141Q164 145 161 143L158 138 160 144Q159 147 156 145L153 140Q156 147 152 146L146 140Z" stroke-width="2.6"/>
  </g>
 </g>
 </svg>`
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 // A planar Three.js rig drawn as vectors to keep the linework crisp at all DPIs.
 function joint(selector,cx=0,cy=0){
  const node=new THREE.Object3D(),pivot=new THREE.Object3D(),outline=$(selector)
  node.add(pivot);pivot.position.set(-cx,-cy,0)
  function draw(){
   node.updateMatrixWorld(true)
   const e=pivot.matrixWorld.elements
   outline.setAttribute('transform','matrix('+[e[0],e[1],e[4],e[5],e[12],e[13]].join(' ')+')')
  }
  node.position.set(cx,cy,0)
  return {
   get rotation(){return THREE.MathUtils.radToDeg(node.rotation.z)},
   set rotation(v){node.rotation.z=THREE.MathUtils.degToRad(v);draw()},
   get scaleY(){return node.scale.y},set scaleY(v){node.scale.y=v;draw()},
   get x(){return node.position.x-cx},set x(v){node.position.x=cx+v;draw()},
   get y(){return node.position.y-cy},set y(v){node.position.y=cy+v;draw()}
  }
 }
 const wave=joint('#helloHand',84,108),gaze=joint('#gaze8'),brows=joint('#brows8')
 const eyes=joint('#eyes8',106,63),wrist=joint('#pencilHand8',150,134)
 const blink=gsap.timeline({paused:true,repeat:-1,repeatDelay:3.7})
 blink.to(eyes,{scaleY:.05,duration:.09},.9).to(eyes,{scaleY:1,duration:.14})
 const write=gsap.to(wrist,{rotation:8,duration:.16,ease:'sine.inOut',repeat:-1,yoyo:true,paused:true})
 let active=false,stopPen,lookTimer
 function hello(){
  if(quiet.matches||!active)return
  gsap.to(wave,{keyframes:[{rotation:53,duration:.32},{rotation:40,duration:.16},{rotation:59,duration:.19},{rotation:43,duration:.16},{rotation:55,duration:.17},{rotation:0,duration:.48}],overwrite:true,ease:'none'})
 }
 function update(){
  active=document.body.dataset.chapter==='8'&&!document.hidden&&!quiet.matches
  if(active){blink.restart();hello()}
  else{clearTimeout(lookTimer);blink.pause(0);gsap.killTweensOf(brows);gsap.set(brows,{y:0});write.pause(0);gsap.killTweensOf(wave);gsap.set(wave,{rotation:0});gsap.set(gaze,{x:0,y:0})}
 }
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-chapter']})
 quiet.addEventListener('change',update)
 document.addEventListener('visibilitychange',update)
 const xTo=gsap.quickTo(gaze,'x',{duration:.3}),yTo=gsap.quickTo(gaze,'y',{duration:.3})
 window.addEventListener('pointermove',e=>{
  if(!active||composer.classList.contains('writing'))return
  const b=stand.getBoundingClientRect()
  xTo(3.3*Math.tanh((e.clientX-b.left-b.width*.3)/160))
  yTo(2.4*Math.tanh((e.clientY-b.top-b.height*.4)/110))
 },{passive:true})
 message.addEventListener('input',()=>{
  if(!active)return
  xTo(2);yTo(3);write.play()
  clearTimeout(stopPen);stopPen=setTimeout(()=>write.pause(0),570)
 })
 $('#samples').addEventListener('click',()=>{
  if(!active)return
  gsap.fromTo(brows,{y:0},{y:-3,duration:.18,yoyo:true,repeat:1,overwrite:true})
  yTo(2.8);clearTimeout(lookTimer);lookTimer=setTimeout(()=>yTo(0),680)
 })
 for(const id of ['#gmail','#email','#copyBrief'])$(id).addEventListener('click',hello)
 update()
})()

;
// companion.js
// Mini Lakshay. Jointed desk companion in a small independent viewport.
;(()=>{
 const dock=$('#dock'),side=$('#side'),quiet=matchMedia('(prefers-reduced-motion:reduce)')
 const host=document.createElement('div'),button=document.createElement('button'),bubble=document.createElement('span')
 host.id='companion';button.type='button';button.setAttribute('aria-label','Say hello to Mini Lakshay')
 button.addEventListener('pointerdown',()=>{if(mode==='walk')act('look')});button.title='Mini Lakshay';bubble.setAttribute('aria-hidden','true')
 host.append(button,bubble);os.append(host);host.hidden=true
 const T=THREE,scene=new T.Scene(),camera=new T.OrthographicCamera(-2.292,2.292,4.5624,-.1896,.1,30)
 camera.position.set(0,.9,12);camera.lookAt(0,0,0)
 let renderer,body,head,hips,mouth,eyes=[],arms=[],legs=[],brows=[],lid,shade
 const group=(p,x=0,y=0,z=0)=>{let a=new T.Group();a.position.set(x,y,z);p.add(a);return a}
 const pieces=[];let batch
 const sphere=new T.SphereGeometry(1,20,14),mats=new Map()
 function paint(color){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.65}))
  return mats.get(color)
 }
 function ball(p,c,x,y,z,a,b=a,d=a,roll=0){
  let m=new T.Mesh(sphere,paint(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.rotation.z=roll;p.add(m);m.visible=false;pieces.push(m);return m
 }
 function build(){
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true})||canvas.getContext('webgl',{alpha:true,antialias:true})
  if(!ctx){let still=new Image();still.alt='';still.src=file('mini.png');button.append(still);return}
  renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true})
  renderer.setSize(336,352,false);button.append(canvas)
  scene.add(new T.HemisphereLight(0xfff6ed,0xdec9d0,1.68))
  for(let [x,y,z,c,i] of [[-4,6,5,0xfff3df,2.25],[3,3,-4,0xb1d7ff,3.9],[2,1,4,0xfffaff,.43]]){
   const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)
  }
  const skin=0xb86c46,tip=0xc78052,hair=0x211b20,beard=0x37252a,navy=0x23314a,cream=0xfff9ec,gold=0xffc54e
  hips=group(scene,0,.84);body=group(hips);head=group(body,0,1.83,.02)
  // Swept quiff, closely trimmed beard and a small smile.
  ball(head,beard,0,-.07,0,.84,.89,.78)
  ball(head,skin,0,.08,.15,.815,.838,.78)
  ball(head,hair,0,.39,-.2,.91,.8,.8)
  for(let s of [-1,1]){
   ball(head,skin,s*.825,-.1,0,.163,.21,.125)
   ball(head,0x93472f,s*.88,-.1,.1,.075,.106,.045)
   ball(head,hair,s*.756,.36,.1,.121,.407,.34,s*.11)
   const eye=group(head,s*.34,-.082,.858)
   eye.rotation.y=s*.38;eyes.push(eye)
   ball(eye,0x19151a,0,0,0,.083,.123,.053)
   ball(eye,0xffffff,-.022,.046,.048,.024)
   brows.push(ball(head,hair,s*.35,.154,.854,.149,.042,.048,-s*.13))
   ball(head,beard,s*.122,-.355,.798,.146,.047,.044,-s*.18)
  }
  ball(head,tip,0,-.24,.91,.106,.086,.087)
  mouth=group(head,0,-.487,.684)
  ball(mouth,0x341922,0,0,0,.168,.087,.05)
  ball(mouth,cream,0,.026,.039,.133,.045,.019)
  ball(mouth,0xe47970,0,-.03,.041,.09,.028,.012)
  ball(head,hair,-.15,.798,.247,.82,.418,.671,.26)
  ball(head,0x2a2223,.374,.792,.382,.557,.308,.513,.43)
  ball(head,hair,-.49,.64,.4,.395,.249,.41,.5)
  ball(head,hair,.583,.637,.351,.303,.29,.413,-.52)
  ball(head,hair,-.082,1.005,.266,.57,.224,.445,.32)
  // Shirt with turned cuffs, little collar, watch, dark cargos and sneakers.
  ball(body,skin,0,1.04,0,.238,.29,.212)
  ball(body,navy,0,.06,0,.452,.24,.325)
  ball(body,gold,0,.549,0,.53,.662,.386)
  ball(body,cream,0,.585,.346,.164,.518,.054)
  for(let s of [-1,1]){
   ball(body,gold,s*.246,.534,.273,.213,.551,.12,s*.105)
   ball(body,0xffdd85,s*.22,.916,.329,.09,.225,.113,s*.55)
   let arm=group(body,s*.47,.835)
   ball(arm,gold,0,-.182,0,.175,.292,.197)
   ball(arm,0xffdd85,0,-.362,0,.182,.106,.2)
   const elbow=group(arm,0,-.399)
   ball(elbow,skin,0,-.153,0,.117,.245,.131)
   if(s>0)ball(elbow,navy,0,-.253,0,.15,.082,.16)
   ball(elbow,tip,0,-.409,0,.14,.168,.153)
   ball(elbow,tip,-s*.098,-.36,.099,.071,.1,.069)
   arms.push({arm,elbow,s})
   let thigh=group(hips,s*.218)
   ball(thigh,navy,0,-.179,0,.207,.30,.235)
   let shin=group(thigh,0,-.332)
   ball(shin,navy,0,-.147,0,.184,.26,.207)
   const shoe=group(shin,0,-.36,.052)
   ball(shoe,cream,0,.018,.055,.215,.152,.327)
   ball(shoe,0xe5dfd1,0,-.061,.062,.225,.086,.335)
   ball(shoe,0xadbad3,0,.114,.108,.137,.059,.151)
   legs.push({thigh,shin,shoe,s})
  }
  batch=new T.InstancedMesh(sphere,new T.MeshStandardMaterial({roughness:.65}),pieces.length)
  batch.frustumCulled=false
  pieces.forEach((m,i)=>batch.setColorAt(i,m.material.color))
  scene.add(batch)
  shade=new T.Mesh(sphere,new T.MeshBasicMaterial({color:0x040812,transparent:true,opacity:.27}))
  shade.scale.set(.72,.038,.45);scene.add(shade)
 }
 let returning=false,justArrived=true,active=false,ready=false,inFiles=false,frame=0,start=0,prev=0,clock=0,mode='',span=0
 let left=0,right=0,bottom=0,x=0,target=0,yaw=0,heading=1,cycle=0,walk=0,aimX=0,aimY=0,glanceX=0,glanceY=0,talking=0,nextBlink=2,lastAction=''
 const rand=(lo,hi)=>lo+(hi-lo)*Math.random(),choose=list=>list[Math.floor(Math.random()*list.length)]
 function say(text){
  const gap=host.offsetHeight*.36
  bubble.style.setProperty('--tail',x>innerWidth/2?'calc(-100% - '+gap+'px)':gap+'px')
  bubble.textContent=text;bubble.classList.toggle('spoken',!!text);talking=text?clock+1.52:0
 }
 function act(name,text=''){
  mode=host.dataset.motion=name;start=clock
  span=({wave:2.14,hop:1.68,stretch:2.5,nod:1.82,look:2.14,dance:2.62,walk:12})[name]||2
  if(name==='walk'){
   const mid=(left+right)/2
   target=x<mid?rand(mid+(right-left)*.17,right):rand(left,mid-(right-left)*.17)
   heading=Math.sign(target-x)
  }
  say(text)
 }
 let question=0,nextInvite=0
 function next(){
  if(!inFiles&&clock>=nextInvite){
   act('wave',['Want a tour?','Looking for videos?','Curious about brands?','Want to see my UI work?','Need a writer?','Have a project in mind?'][question++%6])
   nextInvite=clock+6.5;span=3.3;return
  }
  if(justArrived&&!inFiles&&right-left>22){justArrived=false;lastAction="walk";act("walk");return}
  const list=['look','wave','stretch','hop','dance']
  if(!inFiles&&right-left>30)list.push('walk','walk','walk','walk','walk','walk')
  lastAction=choose(list.filter(a=>a!==lastAction));act(lastAction)
 }
 function reactTo(kind){
  if(!active||quiet.matches)return
  if(kind==='open')act('wave','Take a look!')
  else if(kind==='view')act('nod','Here it is!')
  else if(kind==='close')act('nod','Got it!')
  else if(kind==='hello')act(choose(['wave','hop','dance']),choose(['Hey there!',"Hi, I’m Lakshay!",'Hello!']))
  else act('nod',choose(['Hey!','Hi!','Hello!']))
 }
 const weights={}
 function pose(dt){
  let t=clock-start,pi=Math.PI,sin=Math.sin,abs=Math.abs
  if(clock>talking+1.65&&bubble.textContent)say('')
  if(!answers.hidden)return
  if(!quiet.matches&&t>span){next();t=0}
  const blend=1-Math.exp(-dt*10),w=quiet.matches?0:Math.min(1,t*4,(span-t)*4)
  const amount=n=>{weights[n]=(weights[n]||0)+((mode===n?w:0)-(weights[n]||0))*(quiet.matches?1:1-Math.exp(-dt*19));return weights[n]}
  let moving=mode==='walk'&&!quiet.matches&&right>left
  if(moving){
   const speed=host.offsetHeight*.90,step=Math.min(abs(target-x),speed*dt*Math.min(1,t*4))
   x+=heading*step;cycle+=step/host.offsetHeight*14.4
   if(abs(target-x)<.15){act('look');moving=false;t=0}
  }
  walk+=((moving?1:0)-walk)*blend
  const wave=amount('wave'),dance=amount('dance'),nod=amount('nod'),stretch=amount('stretch')
  const hop=amount('hop')*Math.max(0,sin(t*6.5)),sway=dance*sin(t*8)
  host.style.transform='translate3d('+x+'px,0,0) translateX(-50%)'
  if(!renderer)return
  glanceX+=(aimX-glanceX)*blend;glanceY+=(aimY-glanceY)*blend
  const idle=quiet.matches?0:sin(clock*3.4)
  yaw+=((moving?heading*1.23:.13+glanceX*.24+sway*.44)-yaw)*blend
  hips.rotation.y=yaw;hips.position.y=.84+.224*hop+.063*abs(sin(cycle))*walk+.051*abs(sway)
  body.position.y=.012*idle;body.rotation.z=sway*.175+.034*walk*sin(cycle)
  body.rotation.x=.08*walk+.05*nod*sin(t*8)
  head.rotation.set(glanceY*.125+.02*idle+nod*.16*sin(t*8),glanceX*.33*(1-.9*walk)-yaw*.18+amount('look')*.46*sin(t*3),wave*.079-sway*.15)
  if(clock>nextBlink+.15)nextBlink=clock+rand(2.2,4.8)
  for(let eye of eyes)eye.scale.y=clock>nextBlink?Math.max(.06,1-sin((clock-nextBlink)*pi/.15)):1
  for(let b of brows)b.position.y=.154+.048*wave+.042*hop
  mouth.scale.y=clock<talking?.55+1.43*abs(sin(clock*13.5)):.67+.32*hop
  mouth.scale.x=clock<talking?.87+.105*sin(clock*14):1
  for(let {arm,elbow,s} of arms){
   const hi=s===1?wave:0
   arm.rotation.z=s*(.2+hi*(1.95+.30*sin(t*12))+2.33*stretch+hop*.98+dance*(1.34+s*.67*sin(t*8)))
   arm.rotation.x=.18-s*.64*sin(cycle)*walk
   elbow.rotation.z=s*(hi*.61+stretch*.25+dance*.36)
   elbow.rotation.x=-.42-.39*walk-.12*idle
  }
  for(let {thigh,shin,shoe,s} of legs){
   const kick=s*sin(cycle)*walk,bend=.52*Math.max(0,s*Math.cos(cycle))*walk+.32*hop
   thigh.rotation.x=.55*kick-bend*.65;shin.rotation.x=bend
   shoe.rotation.x=-(thigh.rotation.x+shin.rotation.x)*.8
  }
  shade.material.opacity=.29-.17*hop
  hips.updateMatrixWorld(true)
  pieces.forEach((m,i)=>batch.setMatrixAt(i,m.matrixWorld))
  batch.instanceMatrix.needsUpdate=true
  renderer.render(scene,camera)
 }
 function tick(now){
  if(!active)return
  const dt=Math.min(.12,(now-prev)/1000)
  if(dt>=.015||quiet.matches){prev=now;clock+=quiet.matches?0:dt;pose(dt)}
  if(!quiet.matches)frame=requestAnimationFrame(tick)
 }
 function layout(){
  cancelAnimationFrame(frame)
  if(dialog.open)returning=true
  guideOpen(false)
  const visible=!$('#snakeGame').open&&document.body.dataset.chapter==='3'&&!document.hidden&&!viewer.open
  let available=0
  if(dialog.open)available=side.clientHeight-side.querySelector("button[data-dir='4']").offsetTop-side.querySelector("button[data-dir='4']").offsetHeight
  const files=dialog.open&&getComputedStyle(side).display!=='flex'&&available>96
  active=visible&&(!dialog.open||files)
  host.hidden=!active
  if(!active){justArrived=true;return}
  if(!ready){build();ready=true}
  if(files!==inFiles){inFiles=files;(files?side:os).append(host);x=0}
  const r={width:dock.offsetWidth,top:dock.offsetTop},small=innerWidth<740,h=files?Math.min(138,available-13):Math.min(150,innerHeight*(small?.111:.174),innerWidth*.238)
  host.style.height=h+'px'
  if(files){
   left=right=side.clientWidth/2;bottom=9
  }else{
   const reach=Math.min(r.width*.438,innerWidth*.5-96)
   left=innerWidth/2-reach;right=innerWidth/2+reach;bottom=innerHeight-r.top-2
   if(small||innerHeight<=590){
    const last=$('#folders [data-dir="5"] span:last-child').getBoundingClientRect()
    if(innerHeight<=590){left=innerWidth*.4;right=innerWidth*.6}else if(last.bottom>r.top-h){left=innerWidth*.5-Math.max(18,(innerWidth/2-last.right)-h*.25);right=innerWidth-left}
   }
  }
  x=Math.min(right,Math.max(left,x||left+(right-left)*.24))
  host.style.bottom=bottom+'px'
  prev=performance.now()-18
  act(quiet.matches?'idle':files?'nod':returning?'hop':'wave',quiet.matches?'':files?'Take a look!':returning?'Welcome back!':'Hey there!')
  button.setAttribute('aria-label',files?'Say hello to Mini Lakshay':'Ask Mini Lakshay')
  button.title=files?'Mini Lakshay':'Ask Mini Lakshay'
  if(!files){
   returning=false;nextInvite=clock+5
   button.setAttribute('aria-controls','answers')
   say('Tap me for a tour')
  }else{button.removeAttribute('aria-controls');button.removeAttribute('aria-expanded')}
  if(quiet.matches){nextBlink=clock+3;walk=0;yaw=.13;glanceX=glanceY=aimX=aimY=0}
  tick(performance.now())
 }
 button.addEventListener('click',()=>{
  if(inFiles)return reactTo('hello')
  act('nod');guideOpen(answers.hidden)
 })
 bubble.addEventListener('click',()=>button.click())
 document.addEventListener('click',e=>{
  if(!active||host.contains(e.target)||e.target.closest("a,input,video"))return
  if(os.contains(e.target)||e.target.closest('#side'))reactTo('click')
 },true)
 document.addEventListener('pointermove',e=>{
  if(!active||quiet.matches)return
  const b=host.getBoundingClientRect()
  aimX=Math.tanh((e.clientX-b.left-b.width/2)/160)
  aimY=Math.tanh((e.clientY-b.top-b.height*.3)/180)
 },{passive:true})
 document.addEventListener('studio-reaction',e=>reactTo(e.detail))
 const listener=new MutationObserver(layout)
 listener.observe(document.body,{attributes:true,attributeFilter:['data-chapter']})
 for(let win of [viewer,dialog,$('#snakeGame')])listener.observe(win,{attributes:true,attributeFilter:['open']})
 new ResizeObserver(layout).observe(side)
 window.addEventListener('resize',layout)
 quiet.addEventListener('change',layout);document.addEventListener('visibilitychange',layout)
 layout()
})()

;
// arcade.js
// The preview and board share the same pixel palette. No game loop outside Desktop.
;(()=>{
 const game=$('#snakeGame'),launch=$('#snakeLaunch'),preview=launch.querySelector('canvas').getContext('2d')
 const board=game.querySelector('canvas'),ctx=board.getContext('2d'),toggle=$('#toggleSnake'),score=game.querySelector('output')
 const cols=24,rows=18,steps=[1,cols,-1,-cols],names=['Start','Pause','Resume','Play again']
 let phase=0,body=[],food,dir,queue=[],state,timer,startTouch
 function chip(c,x,y,size,color){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,size,size,size*.27);c.fill()
 }
 function animate(){
  if(document.hidden||document.body.dataset.chapter!=='3'||game.open||dialog.open||noMotion())return
  paint(++phase)
 }
 function paint(t){
  preview.clearRect(0,0,320,64)
  for(let i=0;i<20;i++)chip(preview,16*i+7,31,3,'#ffffff52')
  for(let i=9;i>=0;i--){
   const x=(t+40-i)%40
   chip(preview,(x<20?x:39-x)*16+1,24+16*Math.round(Math.sin((x-4)*.53)),14,i===0?'#fff':'rgba(184,218,255,'+(1-.095*i)+')')
  }
  chip(preview,256,24,13,'#7aaeff')
 }
 paint(11);setInterval(animate,150)
 function draw(){
  ctx.fillStyle='#0d131e';ctx.fillRect(0,0,576,432)
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)chip(ctx,i*24+10,j*24+10,4,'#293340')
  chip(ctx,food%cols*24+3,Math.floor(food/cols)*24+3,18,'#6ca6ff')
  body.forEach((p,i)=>chip(ctx,p%cols*24+1,Math.floor(p/cols)*24+1,22,i?'#bbcfe8':'white'))
  score.textContent=String(body.length-4).padStart(2,'0')
 }
 function set(n){
  clearInterval(timer);state=n;toggle.textContent=names[n]
  game.querySelector('p').innerHTML=['Arrow keys, WASD or swipe<br>Collect the blue dots.','Space to pause<br>Stay inside the grid.','Paused',body.length===rows*cols?'Board cleared!':'Game over · '+(body.length-4)+' points'][n]
  if(n===1)timer=setInterval(tick,152)
 }
 function reset(){
  dir=0;queue=[];body=[223,222,221,220];food=232;draw();set(0)
 }
 function tick(){
  if(queue.length)dir=queue.shift()
  const pos=body[0],n=pos+steps[dir],eat=n===food
  if(n<0||n>=rows*cols||Math.abs(n%cols-pos%cols)>1||body.slice(0,eat?body.length:-1).includes(n))return set(3)
  body.unshift(n)
  if(!eat)body.pop()
  else{
   const free=Array.from({length:rows*cols},(_,i)=>i).filter(i=>!body.includes(i))
   food=free[Math.floor(Math.random()*free.length)]??-1
  }
  draw();if(food<0)set(3)
 }
 function turn(d){
  if(state===3)return
  if(!state)set(1)
  if(state===1&&queue.length<2&&d%2!==(queue.at(-1)??dir)%2)queue.push(d)
 }
 launch.onclick=()=>{
  guideOpen(false);reset();game.showModal();toggle.focus()
  if(!noMotion())game.animate([{opacity:0,transform:'translateY(22vh) scale(.56)'},{opacity:1,transform:'none'}],{duration:345,easing:'cubic-bezier(.15,.85,.22,1)'})
 }
 $('#quitSnake').onclick=()=>game.close()
 game.onclose=()=>{clearInterval(timer);launch.focus({preventScroll:true})}
 toggle.onclick=()=>{if(state===3)reset();set(state===1?2:1)}
 document.addEventListener('keydown',e=>{
  if(!game.open)return
  let i=['arrowright','arrowdown','arrowleft','arrowup','d','s','a','w'].indexOf(e.key.toLowerCase())
  if(i<0&&e.code!=='Space')return
  e.preventDefault();e.stopImmediatePropagation()
  if(i>=0)turn(i%4);else if(!e.repeat)toggle.click()
 },true)
 board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);startTouch=[e.clientX,e.clientY]}
 board.onpointermove=e=>{
  if(!startTouch)return
  const dx=e.clientX-startTouch[0],dy=e.clientY-startTouch[1]
  if(Math.max(Math.abs(dx),Math.abs(dy))<13)return
  turn(Math.abs(dx)>Math.abs(dy)?dx>0?0:2:dy>0?1:3);startTouch=null
 }
 board.onpointerup=board.onpointercancel=()=>startTouch=null
 document.addEventListener('visibilitychange',()=>{if(game.open&&document.hidden&&state===1)set(2)})
})()
