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
