(()=>{
 const find=s=>document.querySelector(s)
 const atlas=find('.atlas-find .geo'), valley=find('.panorama'), plate=find('.drawing')
 if(!plate)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const root=document.body
 const controls=[]
 let bend=()=>{}
 function switcher(parent){
  const bar=document.createElement('div')
  bar.className='perspective'
  bar.setAttribute('role','group')
  bar.setAttribute('aria-label','Illustration style')
  bar.innerHTML='<button type="button">Flat</button><button type="button">2.5D</button>'
  const [flat,depth]=bar.children
  if(valley)bar.insertAdjacentHTML('beforeend','<button type="button">Living landscape</button>')
  if(valley)bar.lastChild.onclick=()=>mode(true,true)
  controls.push([flat,depth])
  flat.onclick=()=>mode(false)
  depth.onclick=()=>mode(true)
  parent.append(bar)
 }
 function mode(on,living=false){
  root.classList.toggle('living',living)
  root.classList.toggle('relief',on);bend()
  for(const [flat,depth] of controls){
   flat.setAttribute('aria-pressed',!on)
   depth.setAttribute('aria-pressed',on&&!living);if(valley)depth.nextElementSibling.setAttribute('aria-pressed',living)
  }
 }
 function parallax(el,amount){
  let frame
  function move(x,y){
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    if(el===valley)bend(x,y)
    if(el===plate){
     el.style.setProperty('--pitch',-y*5+'deg')
     el.style.setProperty('--yaw',x*8+'deg')
    }
    el.style.setProperty('--dx',x*amount+'px')
    el.style.setProperty('--dy',y*amount*.55+'px')
   })
  }
  el.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||reduced.matches||!root.classList.contains('relief'))return
   const r=el.getBoundingClientRect()
   move(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1)
  })
  el.addEventListener('pointerleave',()=>move(0,0))
  reduced.addEventListener('change',()=>move(0,0))
 }
 const ns='http://www.w3.org/2000/svg'
 // Leave the moving strokes inside their own coordinate systems. The outer
 // planes carry optical depth while the original drawing handles interaction.
 function engrave(){
  const id=plate.dataset.plate
  const svg=plate.querySelector('svg')
  const list=(s,p=svg)=>Array.from(p.querySelectorAll(s))
  const lines=list('path'), groups=list(':scope > g'), dots=list('.halo,.seed')
  const dark=['story','staff','forum','support','about'].includes(id)
  plate.classList.add('engraving')
  plate.classList.toggle('reverse',dark)
  function plane(elements,level,style=''){
   const nodes=Array.isArray(elements)?elements:[elements]
   const group=document.createElementNS(ns,'g')
   group.setAttribute('class','plane '+style)
   group.style.setProperty('--level',level)
   nodes[0].before(group)
   group.append(...nodes)
   return group
  }
  function bands(paths,n,level){
   for(let i=0;i<paths.length;i+=n)plane(paths.slice(i,i+n),level(i/paths.length))
  }
  const center=t=>Math.sin(t*Math.PI)
  function stepped(contours){
   // The larger rings are the lower shelves, so draw them first.
   const holder=plane(contours,0)
   Array.from(contours).reverse().forEach((c,i)=>{
    holder.append(c)
    if(i%5===0)c.classList.add('shelf')
    plane(c,i/contours.length)
   })
  }
  const frame=svg.querySelector('.frame')
  frame.insertAdjacentHTML('beforebegin',`<defs>
    <linearGradient id="paper-wash" x1="0" y1="0" x2=".75" y2="1">
     <stop stop-color="var(--rim)"/><stop offset=".56" stop-color="var(--ground)"/><stop offset="1" stop-color="var(--low)"/>
    </linearGradient>
    <linearGradient id="ink-wash" x1=".1" y1="0" x2=".9" y2="1">
     <stop stop-color="var(--glint)"/><stop offset="1" stop-color="var(--shade)"/>
    </linearGradient>
   </defs><circle class="backing" r="179" cy="4"/><circle class="paper" r="179"/><path class="rim" d="M-177 0A177 177 0 0 1 146 -100"/>`)
  if(atlas||valley)return
  switch(id){
   case 'story':
    bands(lines,1,t=>center(t)*.84)
    plane(dots,.85)
    break
   case 'participate':
    groups.forEach(side=>{
     const branches=list(':scope > g',side)
     branches.slice(3).forEach((leaf,i)=>{
      leaf.classList.add('leaf')
      plane(leaf,[.44,.31,.2][Math.floor(i/3)])
     })
     branches.slice(0,3).forEach((r,i)=>plane(r,[.44,.31,.2][i]))
    })
    plane(dots,.32)
    break
   case 'ngo':
    groups.forEach((g,i)=>plane(g,[.22,.48,.2][i]))
    bands(lines.slice(33),3,t=>.24+center(t)*.35)
    plane(dots,.38)
    break
   case 'residents':
    list(':scope > g',groups[0]).forEach(foot=>stepped(list(':scope > g',foot)))
    plane(dots,.6)
    break
   case 'researchers':
    bands(lines.slice(0,17),1,t=>center(t)*.65)
    plane(lines.slice(17,24),-.15,'fin')
    plane(lines.slice(24),.67,'fin')
    plane(dots,.62)
    break
   case 'authorities':
    plane(lines.slice(0,26).concat(dots),.48,'span-bridge')
    bands(lines.slice(26),2,t=>t*1.2-.5)
    break
   case 'support':
    groups.slice(0,2).forEach(g=>plane(g,-.18,'palm'))
    groups.slice(2).forEach((g,i)=>plane(g,.49+i*.18,'leaf'))
    plane([lines[28],...dots],.5)
    break
   case 'staff':
    groups.filter(g=>!g.classList.contains('hand')).forEach(g=>plane(g,.13,'voice'))
    plane(list(':scope > circle[class=""]'),.5,'lens')
    plane(svg.querySelector('.hand'),.5,'pointer')
    break
   case 'edition':
    groups.forEach(side=>bands(list('path',side),2,t=>.84-t))
    plane([lines.at(-1),...dots],.65)
    break
   case 'method':
    bands(lines.slice(0,23),3,t=>center(t)*.32)
    plane([...list(':scope > circle:not(.frame,.paper,.backing,.seed,.halo)'),...lines.slice(23),...dots],.96,'lens')
    break
   case 'standard':
    groups.forEach(g=>stepped(list('path',g)))
    plane([lines.at(-1),...dots],.6)
    break
   case 'about':
    stepped(groups)
    plane(dots,1)
    break
  }
  parallax(plate,10)
 }
 engrave()
 if(!atlas&&!valley){
  mode(!new URLSearchParams(location.search).has('flat'))
  return
 }
 // A single line drawing becomes a stack of independently spaced engraving planes.
 const rows=plate.querySelectorAll(atlas?'svg > g':'svg > path:not(.copper,.rim)')
 rows.forEach((line,i)=>{
  const level=atlas?1-i/(rows.length-1):i<19?i/18:-(i-19)/24
  const layer=document.createElementNS(ns,'g')
  layer.setAttribute('class','plane')
  layer.style.setProperty('--level',level)
  line.before(layer)
  layer.append(line)
 })
 parallax(plate,atlas?17:12)
 if(atlas){
  switcher(plate)
  const figure=atlas.closest('figure')
  figure.classList.add('region')
  switcher(figure)
  parallax(figure,6)
  // Every department uses its actual outline. Height denotes selection only.
  for(const g of atlas.querySelectorAll('[data-dept]')){
   const face=g.querySelector('path')
   const base=document.createElementNS(ns,'use')
   face.id='boundary-'+g.dataset.dept
   base.setAttribute('href','#'+face.id)
   base.setAttribute('class','base')
   base.setAttribute('aria-hidden','true')
   g.prepend(base)
   for(let i=1;i<=8;i++){
    const edge=base.cloneNode(false)
    edge.setAttribute('class','slice')
    edge.style.setProperty('--height',i/9)
    g.insertBefore(edge,face)
   }
   face.classList.add('face')
  }
  figure.insertAdjacentHTML('beforeend','<p class="mapkey">The raised area is your selection. Height carries no risk or elevation data.</p>')
 }else{
  switcher(find('.rintro > div:last-child'))
  const stage=document.createElement('div')
  stage.className='scenery'
  const img=valley.querySelector('img')
  img.before(stage)
  stage.append(img,find('.valley'))
  const toggle=find('.scene-note button')
  toggle.onclick=()=>{
   const hidden=valley.classList.toggle('quiet')
   toggle.textContent=hidden?'Show links':'Hide links'
   toggle.setAttribute('aria-pressed',!hidden)
  }
  const threads=find('#threads')
  bend=(u=0,v=0)=>{
   const lifted=root.classList.contains('relief')
   for(const arc of threads.querySelectorAll('[data-span]')){
    const [x,y,a,b]=arc.dataset.span.split(' ').map(Number)
    const rise=lifted?Math.min(104,Math.min(y,b)+24,Math.abs(a-x)*.33+14)+v*12:48
    const mid=(x+a)/2+(lifted?u*34:0)+(root.classList.contains("living")&&Math.abs(x-a)<80?65:0)
    arc.setAttribute('d','M'+x+','+y+' Q'+mid+','+(Math.min(y,b)-rise)+' '+a+','+b)
   }
  }
  new MutationObserver(()=>bend()).observe(threads,{childList:true})
  parallax(valley,14)
  // Draw two foreground banks in the same ink as the field illustrations.
  function pine(x,y,h){
   let twigs=''
   for(let k=0;k<19;k++){
    const t=(k+1)/24,w=(t*.22+.012)*h*(.92+.13*Math.cos(k*4+x))
    for(const sign of [-1,1]){
     const a=sign*w,b=h*t
     twigs+=`M0 ${b}q${a*.48} ${w*.55} ${a} ${w*.7}l${-a*.51} ${w*.02}l${a*.15} ${w*.12}L0 ${b+.09*h}Z`
    }
   }
   return `<path transform="translate(${x} ${y-h})" d="M0 0L2 ${h}H-2Z${twigs}"/>`
  }
  function bank(n,near){
   const h=near?110:83
   let trees=''
   for(let i=0;i<n;i++){
    const t=i/n,x=t*(near?205:310)
    trees+=pine(x,480+18*t,h*(1-.84*t)*(.78+.28*Math.sin(i*7.3)))
   }
   return `<g>${trees}<path d="M-40 460Q95 473 320 510H-40Z"/></g>`
  }
  stage.insertAdjacentHTML('beforeend',`<svg class="woodcut" viewBox="0 0 1000 480" preserveAspectRatio="none" aria-hidden="true">
   <g class="ridge"><g transform="translate(1030 0) scale(-1 1)">${bank(35,false)}</g>${bank(33,false)}</g>
   <g class="copse"><g transform="translate(1020 6) scale(-1 1)">${bank(18,true)}</g>${bank(20,true)}</g>
   <g class="flight" fill="none" stroke="#193934" stroke-width="2.3" stroke-linecap="round"><path d="M364 43q11 -3 19 6q7 -10 16 -10M417 36q8 0 13 4q6 -6 13 -6M450 58q9 -2 14 4q5 -7 13 -7"/></g>
  </svg>`)
 }
 const flat=new URLSearchParams(location.search).has('flat')
 mode(!flat,!!valley&&!flat)
})()
