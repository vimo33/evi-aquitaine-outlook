'use strict'
/* V5 behaviour: the opening flight from the creek to Arcachon Bay (after V1's listening.js),
   the "Thirty days, three rivers" threads (after V1's story.js) and a gentle arrival of sections. */
;(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const mobile=matchMedia('(max-width:720px)')
 const clamp=x=>Math.max(0,Math.min(1,x))
 const ease=x=>x*x*(3-2*x)
 const mix=(a,b,t)=>a+(b-a)*t
 const $=s=>document.querySelector(s)

 // ---- Opening flight ----
 const scene=$('.scene'), memory=$('#memory'), opening=$('#opening')
 if(scene&&memory&&opening){
  const svg=scene.querySelector('svg'), detail=svg.querySelector('#inlet')
  const voice=svg.querySelector('#voice'), town=svg.querySelector('#town')
  const progress=$('#progress')
  // The echo uses the same undulating lines as the Earth Voice mark.
  const curves=voice.querySelector('.waves')
  curves.replaceChildren()
  for(let i=0;i<9;i++){
   const path=document.createElementNS('http://www.w3.org/2000/svg','path')
   const pts=[]
   for(let j=0;j<180;j++){
    const a=j*Math.PI/90
    const r=135+12*Math.sin(3*a+i*.15)+8*Math.sin(5*a)+4*Math.sin(8*a+i*.12)
    pts.push((j?'L':'M')+(r*Math.cos(a)*1.15).toFixed(2)+' '+(r*Math.sin(a)*.9).toFixed(2))
   }
   path.setAttribute('d',pts.join('')+'Z')
   path.style.setProperty('--i',i)
   curves.append(path)
  }
  // Projected IGN raster coordinates in metres, x eastwards and y northwards.
  const region=[-121090,5567479,-111790,5573524]
  const creek=[-115920,5568493,-113620,5570005]
  const k=2000/(region[2]-region[0])
  const x0=(creek[0]-region[0])*k,y0=(region[3]-creek[3])*k
  const w0=(creek[2]-creek[0])*k,h0=(creek[3]-creek[1])*k
  for(const [attr,v] of Object.entries({x:x0,y:y0,width:w0,height:h0}))detail.setAttribute(attr,v)
  const caption=document.createElement('div')
  caption.className='locator'
  caption.innerHTML='<small>Arcachon Bay &nbsp; / &nbsp; Eastern shore</small>Audenge, Gironde'
  scene.append(caption)
  const paint=()=>{
   const W=scene.clientWidth,H=scene.clientHeight
   const isMobile=mobile.matches
   const first=opening.getBoundingClientRect().top
   const p=clamp(-first/Math.max(1,memory.getBoundingClientRect().top-first))
   const t=reduce.matches?Number(p>=.5):ease(clamp((p-.2)/.62))
   const end=reduce.matches?t:ease(clamp((p-.7)/.3))
   caption.style.opacity=reduce.matches?0:ease(clamp((p-.3)/.2))*(1-ease(clamp((p-.64)/.16)))
   memory.firstElementChild.style.opacity=reduce.matches?1:ease(clamp((p-.68)/.3))
   const zoom0=Math.max(W/w0,H/h0)
   // Fit the bay and the town inside the exposed left panel, or the top strip on a phone.
   const panel=isMobile?W:W*.54
   const height=isMobile?Math.min(H*.4,W*.75):H
   const zoom1=Math.max(panel/1550,height/1300,isMobile?.39:0)
   const zoom=Math.exp(mix(Math.log(zoom0),Math.log(zoom1),t))
   const x1=panel-1990*zoom1
   const y1=Math.min(-8*zoom1,height*.46-316*zoom1)
   const startX=W/2-(x0+w0/2)*zoom0
   const startY=H/2-(y0+h0/2)*zoom0
   const tx=mix(startX/zoom0,x1/zoom1,t)*zoom+Math.sin(t*Math.PI)*W*.18
   const ty=mix(startY/zoom0,y1/zoom1,t)*zoom
   svg.setAttribute('viewBox',[-tx/zoom,-ty/zoom,W/zoom,H/zoom].join(' '))
   detail.style.opacity=1-ease(clamp(t*2))
   const a=isMobile?W*.78:W*.706
   const b=isMobile?H*.82:H*.626
   voice.setAttribute('transform','translate('+[(a-tx)/zoom,(b-ty)/zoom].join(' ')+') scale('+Math.min(1,W/980+.13)/zoom+')')
   voice.style.opacity=1-ease(clamp(t*2))
   town.setAttribute('transform','translate(1775 316) scale('+1/zoom+')')
   town.style.opacity=reduce.matches?end:ease(clamp((p-.56)/.22))
   town.querySelector('g').setAttribute('transform',isMobile?'translate(0 58)':'translate(0 0)')
   scene.style.setProperty('--reveal',end)
   const edge=tx+2000*zoom
   svg.style.webkitMaskImage=svg.style.maskImage=isMobile?'none':'linear-gradient(to right,black '+(edge-190)+'px,transparent '+edge+'px)'
   scene.style.setProperty('--window',height+'px')
   opening.style.opacity=1-ease(clamp(-first/(H*.72)))
   opening.style.pointerEvents=p>.4?'none':''
   progress.style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
  }
  let frame=0
  const draw=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})}
  addEventListener('scroll',draw,{passive:true})
  addEventListener('resize',draw)
  reduce.addEventListener('change',draw)
  new ResizeObserver(draw).observe(document.body)
  paint()
  // The scroll cue glides to the story. Wheel, touch and keys always take over.
  let flight=0
  const cancel=()=>{cancelAnimationFrame(flight);flight=0}
  for(const event of ['wheel','touchstart','pointerdown','keydown'])addEventListener(event,cancel,{passive:true})
  const cue=opening.querySelector('.journey')
  if(cue)cue.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey)return
   e.preventDefault()
   cancel()
   const start=scrollY, distance=memory.getBoundingClientRect().top
   const begin=performance.now()
   const advance=now=>{
    const u=reduce.matches?1:clamp((now-begin-120)/2600)
    scrollTo({top:start+distance*ease(u),behavior:'instant'})
    if(u<1)flight=requestAnimationFrame(advance)
    else{memory.tabIndex=-1;memory.focus({preventScroll:true});flight=0}
   }
   flight=requestAnimationFrame(advance)
  }
  const base='https://data.geopf.fr/wms-r?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:3857&BBOX='
  if($('#wide'))$('#wide').href=base+region.join(',')+'&WIDTH=2000&HEIGHT=1300&FORMAT=image/jpeg'
  if($('#detail'))$('#detail').href=base+creek.join(',')+'&WIDTH=2100&HEIGHT=1380&FORMAT=image/jpeg'
 }

 // ---- Thirty days, three rivers ----
 const threads=$('#threads')
 if(threads){
  const series=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
  const readings=JSON.parse(threads.dataset.readings)
  threads.innerHTML=readings.map(([name,site,days],n)=>`<div class="thread"><div><h3>${name}</h3><small>${site}</small></div>
<svg viewBox="0 -18 820 200" preserveAspectRatio="none" role="img" aria-label="${name} at ${site}: ${days} of 30 days below the threshold">${series(30,i=>{
   const points=series(165,j=>{
    const x=j*5,t=x/820
    const y=82+(i-14.5)*(2.75+1.5*Math.sin(4*Math.PI*t+n+i*.013))+24*Math.sin(2*Math.PI*t+n)+10*Math.sin(5*Math.PI*t+n)
    return (j?'L':'M')+x+' '+y.toFixed(1)
   })
   return `<path pathLength="1" d="${points}" style="--k:${i}" stroke="${i<days?'#ffc16b':'#87aaa4'}"/>`
  })}</svg><div><h3>${days}</h3><small>days</small></div></div>`).join('')
  const watch=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
  threads.querySelectorAll('.thread').forEach(el=>watch.observe(el))
 }

 // ---- Sections arrive as you reach them ----
 if('IntersectionObserver' in window){
  document.body.classList.add('arrive')
  const arrive=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('seen');arrive.unobserve(e.target)}
  }),{rootMargin:'0px 0px -12% 0px',threshold:.06})
  document.querySelectorAll('.g-pad:not(.g-lead),figure.pan').forEach(el=>arrive.observe(el))
 }
})()
