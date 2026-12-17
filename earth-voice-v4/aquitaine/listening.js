'use strict'
;(()=>{
 const scene=document.querySelector('.scene')
 const svg=scene.querySelector('svg')
 const detail=svg.querySelector('#inlet')
 
 const voice=svg.querySelector('#voice')
 const town=svg.querySelector('#town')
 // Draw an echo with the same undulating lines as the Earth Voice mark.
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
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const mobile=matchMedia('(max-width:720px)')
 const clamp=x=>Math.max(0,Math.min(1,x))
 const ease=x=>x*x*(3-2*x)
 const mix=(a,b,t)=>a+(b-a)*t
 // Same projected IGN raster coordinates in metres, x eastwards and y northwards.
 const region=[-121090,5567479,-111790,5573524]
 const creek=[-115920,5568493,-113620,5570005]
 const k=2000/(region[2]-region[0])
 const x0=(creek[0]-region[0])*k,y0=(region[3]-creek[3])*k
 const w0=(creek[2]-creek[0])*k,h0=(creek[3]-creek[1])*k
 for(const [attr,v] of Object.entries({x:x0,y:y0,width:w0,height:h0}))detail.setAttribute(attr,v)
 const memory=document.querySelector('#memory'),opening=document.querySelector('#opening')
 const progress=document.querySelector('#progress')
 // Native wheel and touch scrolling always take priority over the guided move.
 let flight=0
 function cancel(){cancelAnimationFrame(flight);flight=0}
 for(const event of ['wheel','touchstart','pointerdown','keydown'])addEventListener(event,cancel,{passive:true})
 document.querySelector('#place .journey').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  cancel()
  const start=scrollY, distance=memory.getBoundingClientRect().top
  const begin=performance.now()
  function advance(now){
   const u=reduce.matches?1:clamp((now-begin-170)/3150)
   scrollTo({top:start+distance*ease(u),behavior:'instant'})
   if(u<1)flight=requestAnimationFrame(advance)
   else{memory.tabIndex=-1;memory.focus({preventScroll:true});flight=0}
  }
  flight=requestAnimationFrame(advance)
 }
 const caption=document.createElement('div')
 caption.className='locator'
 caption.innerHTML='<small>Arcachon Bay &nbsp; / &nbsp; Eastern shore</small>Audenge, Gironde'
 scene.append(caption)
 function paint(){
  const W=scene.clientWidth,H=scene.clientHeight
  const isMobile=mobile.matches
  const first=document.getElementById("place").getBoundingClientRect().top
  const p=clamp(-first/Math.max(1,memory.getBoundingClientRect().top-first))
  const t=reduce.matches?Number(p>=.5):ease(clamp((p-.08)/.81))
  const end=reduce.matches?t:ease(clamp((p-.68)/.32))
  caption.style.opacity=reduce.matches?0:ease(clamp((p-.14)/.22))*(1-ease(clamp((p-.66)/.18)))
  memory.firstElementChild.style.opacity=reduce.matches?1:ease(clamp((p-.66)/.32))
  const zoom0=Math.max(W/w0,H/h0)
  // Fit the bay and urban centre inside the exposed left panel or the top strip.
  const panel=isMobile?W:W*.54
  const height=isMobile?Math.min(H*.4,W*.75):H
  const zoom1=Math.max(panel/1550,height/1300,isMobile ? .39 : 0)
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
  town.style.opacity=reduce.matches?end:ease(clamp((p-.54)/.23))
  town.querySelector("g").setAttribute("transform",isMobile ? "translate(0 58)" : "translate(0 0)")
  scene.style.setProperty('--reveal',end)
  const edge=tx+2000*zoom
  svg.style.maskImage=isMobile?'none':'linear-gradient(to right,black '+(edge-190)+'px,transparent '+edge+'px)'
  scene.style.setProperty('--window',height+'px')
  opening.style.opacity=1-ease(clamp(-opening.getBoundingClientRect().top/H))
  progress.style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
 }
 let frame=0
 function draw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})}
 addEventListener('scroll',draw,{passive:true})
 addEventListener('resize',draw)
 reduce.addEventListener('change',draw)
 new ResizeObserver(draw).observe(document.body)
 paint()
 const panel=document.querySelector('#annotation')
panel.tabIndex=-1
 for(const button of document.querySelectorAll('#pins button')){
  button.setAttribute('aria-controls','annotation')
  button.addEventListener('click',event=>{
   if(event.detail===0)panel.focus({preventScroll:true})
   const note=panel.getBoundingClientRect(),pin=button.getBoundingClientRect()
   const top=Math.min(pin.top-94,note.top-100)
   const bottom=note.bottom+24
   if(bottom>innerHeight||top<0){
    const shift=bottom-top<=innerHeight?Math.min(top,Math.max(bottom-innerHeight,0)):Math.max(0,Math.min(note.top-100,bottom-innerHeight))
    scrollBy({top:shift,behavior:reduce.matches?'instant':'smooth'})
   }
   if(!reduce.matches)panel.animate([{background:'#ffdc9566'},{background:'transparent'}],{duration:850})
  })
 }
})()
