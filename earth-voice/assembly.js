(()=>{
 const canvas=document.querySelector('.assembly canvas'),ctx=canvas?.getContext('2d')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const seats=[
 ['Resident','Where did the path to the stream become impassable?'],
 ['Local NGO','Which pools stayed connected after the flow stopped?'],
 ['Hydrologist','Which nearby flow records are comparable?'],
 ['Ecologist','Could the remaining pools still shelter fish?'],
 ['Authority','Who could organise a return visit, and when?'],
 ['EVI editor','Which finding should change, and where do accounts differ?']
 ]
 const tau=2*Math.PI,step=tau/seats.length
 let angle=0,selected=0,frame
 function seatAt(e){
  const box=canvas.getBoundingClientRect()
  const x=(e.clientX-box.left)*580/box.width,y=(e.clientY-box.top)*480/box.height-19
  return seats.findIndex((_,i)=>{
   const [cx,cy,s]=project(angle+.39+i*step,197,0)
   return Math.hypot((x-cx)/(38*s),(y-cy+34*s)/(49*s))<1
  })
 }
 canvas.onpointermove=e=>{
  const i=seatAt(e)
  canvas.style.cursor=i<0?'default':'pointer'
  canvas.title=i<0?'':seats[i][0]
 }
 canvas.onclick=e=>{const i=seatAt(e);if(i>=0)rotate(i)}
 const buttons=seats.map(([title],i)=>{
  const b=document.createElement('button')
  b.setAttribute('aria-controls','invitation')
  b.textContent=title
  b.onclick=()=>rotate(i)
  document.getElementById('seats').append(b)
  return b
 })
 const ink='#103c38',gold='#ffb86d',light='#d8ecda'
 // Project the seating circle as a flat ellipse, keeping every seat equal in size.
 function project(a,r,h){
  return [290+1.12*r*Math.sin(a),310+r*Math.cos(a)*.49-h,1]
 }
 function path(points,color,width=1,fill){
  ctx.beginPath()
  ctx.moveTo(...points[0].slice(0,2))
  for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1])
  if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
 const ring=(r,h,color,w,fill)=>path(range(100,t=>project(t*tau,r,h)),color,w,fill)
 function person({a,i}){
  const [x,y,s]=project(a,197,0),color=i===selected?gold:light
  ctx.save();ctx.translate(x,y);ctx.scale(s,s)
  // Broad shoulders, a narrow collar and etched folds, lit from the table.
  const side=-Math.sin(a)
  ctx.beginPath();ctx.moveTo(-31,2)
  ctx.bezierCurveTo(-27,-35,-29,-33,side*5-8,-44)
  ctx.lineTo(side*5-7,-54);ctx.lineTo(side*5+7,-54);ctx.lineTo(side*5+8,-44)
  ctx.bezierCurveTo(30,-32,27,-32,31,2);ctx.quadraticCurveTo(0,17,-31,2)
  ctx.fillStyle=ink;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=1.8;ctx.stroke()
  for(let j=-4;j<=4;j++){
   ctx.beginPath();ctx.moveTo(j*6,8-Math.abs(j)*1.5);ctx.bezierCurveTo(j*4,-21,j*6.5,-29,side*5+j*1.95,-43);ctx.strokeStyle=color;ctx.lineWidth=.77;ctx.stroke()
  }
  ctx.beginPath();ctx.ellipse(5*side,-63,12,14,side*.23,0,tau);ctx.fillStyle=i===selected?gold:ink;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke()
  ctx.restore()
 }
 function draw(){
  if(!ctx)return
  const w=Math.min(1600,Math.ceil(canvas.clientWidth*Math.max(1.8,Math.min(devicePixelRatio,2))))
  if(w&&w!==canvas.width){canvas.width=w;canvas.height=Math.round(w*480/580)}
  ctx.setTransform(canvas.width/580,0,0,canvas.height/480,0,0)
  ctx.clearRect(0,0,580,480)
  ctx.translate(0,19)
  const figures=seats.map((_,i)=>({i,a:angle+.39+i*step})).sort((a,b)=>Math.cos(a.a)-Math.cos(b.a))
  ring(226,-4,'#85b7a3',1)
  figures.filter(o=>Math.cos(o.a)<-.25).forEach(person)
  ring(154,18,light,2,ink)
  ring(145,18,light,1)
  ring(60,18,'#85b7a3',1)
  ring(48,18,'#85b7a3',1)
  ring(25,18,gold,1.6)
  // Each strand comes from a seat, spirals into the trunk and forks into leaves.
  for(const {i,a} of figures){
   const color=i===selected?gold:'#b8dfc9'
   for(let j=-1;j<=1;j++){
    const base=range(22,t=>project(a+t*.78+j*.03,151-140*t,21+8*t*t))
    const trunk=range(38,t=>project(a+.78+t*1.36+j*.07,11+j*1.75+5*Math.sin(t*5),29+122*t))
    path([...base,...trunk],color,i===selected?1.9:1)
   }
   for(let j=-1;j<=1;j++){
    const az=a+2.14+j*.33,R=120-23*(j+1)+8*Math.sin(i*3),H=207+20*j+20*Math.cos(az)
    const branch=range(36,t=>project(az-.32*(1-t),6+R*t*t,151+(H-151)*t+10*Math.sin(t*Math.PI)))
    path(branch,color,i===selected?2.35:1.45)
    const [x,y]=branch.at(-1)
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-164,x-290)+1.57)
    const len=35+10*Math.cos(i*3+j)
    ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-14,-len*.4,-7,-len*.8,0,-len)
    ctx.bezierCurveTo(9,-len*.68,11,-len*.4,0,0)
    ctx.fillStyle=ink;ctx.fill()
    for(let k=-2;k<=2;k++)path(range(20,t=>[4.4*k*Math.sin(t*Math.PI),-len*t]),color,k===0?1.6:.95)
    ctx.restore()
   }
  }
  ring(7,23,gold,1.6,gold)
  figures.filter(o=>Math.cos(o.a)>=-.25).forEach(person)
 }
 function rotate(i,intro=false){
  selected=i
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  document.getElementById('invitation').textContent=seats[i][1]
  cancelAnimationFrame(frame)
  const end=-i*step+Math.round((angle+i*step)/tau)*tau
  const start=intro?end-.78:angle,time=performance.now()
  function tick(now){
   const t=reduce.matches?1:Math.min(1,Math.max(0,(now-time)/(intro?1900:850)))
   angle=start+(end-start)*(.5-.5*Math.cos(t*Math.PI));draw()
   if(t<1)frame=requestAnimationFrame(tick)
  }
  tick(time)
 }
 if(canvas)new ResizeObserver(draw).observe(canvas)
 rotate(0,true)
})()
