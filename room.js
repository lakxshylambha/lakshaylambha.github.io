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
