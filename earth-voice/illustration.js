(()=>{
 const fig=document.querySelector('.drawing')
 if(!fig)return
 const id=fig.dataset.plate, svg=fig.querySelector('svg')
 const all=(s,el=svg)=>Array.from(el.querySelectorAll(s))
 const paths=all('path'), groups=all(':scope > g'), dots=all('.seed,.halo')
 const copper=svg.querySelector('.copper')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const active=new Set()
 function motion(el,frames,duration,delay=0,cleanup){
  if(reduced.matches||!el.animate){cleanup?.();return}
  const a=el.animate(frames,{duration,delay,easing:'ease-in-out',fill:'backwards'})
  active.add(a)
  a.onfinish=a.oncancel=()=>{active.delete(a);cleanup?.()}
 }
 function trace(line,duration,delay=0,reverse=false,turn=false){
  const copy=line.cloneNode(false)
  copy.setAttribute('class','trace')
  copy.setAttribute('pathLength','1')
  line.after(copy)
  const frames={opacity:[0,1,1,0]}
  if(turn)frames.transform=['scaleX(1)','scaleX(-1)']
  else{
   copy.style.strokeDasharray='.32 1.05'
   frames.strokeDashoffset=reverse?['-1','.32']:['.32','-1']
  }
  motion(copy,frames,duration,delay,()=>copy.remove())
 }
 function draw(line,duration,delay=0){
  line.setAttribute('pathLength','1')
  motion(line,{strokeDasharray:['1 1','1 1'],strokeDashoffset:['1','0']},duration,delay)
 }
 function ripple(rows){
  rows.forEach((p,i)=>motion(p,{transform:['translateY(0)','translateY(-4px)','translateY(2px)','translateY(0)']},4300,i*93))
 }
 const roots=id==='participate'?groups.flatMap(g=>all(':scope > g',g).slice(0,3)):[]
 const play={
  story(){
   all('.signal-path').forEach((p,i)=>draw(p,2050,i*680))
   all('.observer-ring').forEach((c,i)=>motion(c,{r:['4px','12px','6px'],opacity:[.25,1,.65]},2100,i*680))
  },
  map(){const contour=paths[4];contour.setAttribute('pathLength','1');motion(contour,{strokeDasharray:['1 0','.72 .28','1 0'],strokeDashoffset:['-.1','-.1','-.1']},5800);trace(copper,5100,600)},
  outlook(){ripple(paths.slice(0,19));draw(paths[33],5450);trace(paths[33],5200)},
  participate(){roots.forEach((r,i)=>trace(r.querySelector('path'),3300,665*i))},
  ngo(){trace(paths[5],3200);trace(paths[27],3400,3000,true)},
  residents(){all(':scope > g > g').forEach((g,i)=>motion(g,{opacity:[0,1]},2900,i*3150))},
  researchers(){paths.slice(0,17).forEach((p,i)=>trace(p,4900,i*92))},
  authorities(){draw(copper,4100);ripple(paths.slice(-11))},
  support(){
   const levels=all('.watermark')
   draw(levels[0],1300);draw(all('.returning')[0],2400,1150)
   draw(levels[1],1550,3450)
   all('.stream').forEach((p,i)=>motion(p,{opacity:[.2,1,.42,1]},2350,i<8?i*115:3050+i*80))
  },
  edition(){trace(paths[19],4700,850,false,true)},
  method(){paths.slice(0,23).forEach((p,i)=>{if(i!==11)motion(p,{opacity:[1,.23,.23,1]},6400)});trace(paths[11],5900)},
  standard(){draw(copper,6100)},
  about(){draw(paths.at(-1),7150)}
 }
 function onView(el,run){
  if(!el||!run)return
  const observer=new IntersectionObserver(entries=>{
   if(entries.at(-1).intersectionRatio>=.18&&!reduced.matches){observer.unobserve(el);run()}
  },{threshold:.18})
  observer.observe(el)
  reduced.addEventListener('change',()=>{observer.unobserve(el);observer.observe(el)})
 }
 reduced.addEventListener('change',()=>{if(reduced.matches)for(const a of active)a.cancel()})
 onView(svg,play[id])
 const pin=document.querySelector('.locator-art i')
 onView(pin,()=>motion(pin,{scale:[1,1.7,1]},2300))

 const nav=fig.querySelector('.artnav')
 if(!nav)return
 const choices=all('a',fig.querySelector('template').content)
 const link=nav.querySelector('a'), role=id==='edition'&&document.querySelector('#role')
 const [prev,next]=all('button',nav)
 let index=0,hand
 if(id==='staff'){
  hand=document.createElementNS(svg.namespaceURI,'g')
  hand.setAttribute('class','hand')
  svg.append(hand)
  hand.append(copper,...dots)
 }
 function select(i,animate=true){
  index=(i+choices.length)%choices.length
  const choice=choices[index]
  link.textContent=choice.textContent
  link.setAttribute('href',choice.getAttribute('href'))
  if(hand)hand.style.transform=`rotate(${index*36}deg)`
  if(roots.length){
   const pos=[(index<3?-1:1)*[28,90,140][index%3],[155,125,87][index%3]]
   dots.forEach(d=>{d.setAttribute('cx',pos[0]);d.setAttribute('cy',pos[1])})
   roots.forEach((r,j)=>r.querySelector('path').classList.toggle('highlight',index===j))
   if(animate)trace(roots[index].querySelector('path'),2100)
  }
  if(role&&animate)trace(paths[19],1400,0,false,true)
 }
 function step(delta){
  if(!role)return select(index+delta)
  role.selectedIndex=(index+delta+choices.length)%choices.length
  role.dispatchEvent(new Event('change'))
 }
 prev.onclick=()=>step(-1)
 next.onclick=()=>step(1)
 if(role)role.addEventListener('change',()=>select(role.selectedIndex))
 if(roots.length)all('#paths .pair',document).forEach((a,i)=>{
  for(const event of ['focusin','pointerenter'])a.addEventListener(event,()=>select(i))
 })
 if(hand)all('#queue details',document).forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open)select(i)}))
 const initial=choices.findIndex(a=>a.search ? a.search===location.search : a.hash&&a.hash===location.hash)
 select(initial<0?0:initial,false)
})()
