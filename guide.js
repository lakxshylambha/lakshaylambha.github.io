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