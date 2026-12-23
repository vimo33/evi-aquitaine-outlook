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
 const opening=document.querySelector('#opening')
 const progress=document.querySelector('#progress')
 function paint(){
  const W=scene.clientWidth,H=scene.clientHeight
  const zoom=Math.max(W/w0,H/h0)
  const x=x0+w0/2-W/(2*zoom), y=y0+h0/2-H/(2*zoom)
  svg.setAttribute('viewBox',[x,y,W/zoom,H/zoom].join(' '))
  const a=W*(mobile.matches?.78:.706),b=H*(mobile.matches?.82:.626)
  voice.setAttribute('transform','translate('+(x+a/zoom)+' '+(y+b/zoom)+') scale('+Math.min(1,W/980+.13)/zoom+')')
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
 const $=s=>document.querySelector(s)
$('#wide').href='https://data.geopf.fr/wms-r?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:3857&BBOX=-121090,5567479,-111790,5573524&WIDTH=2000&HEIGHT=1300&FORMAT=image/jpeg'
$('#detail').href='https://data.geopf.fr/wms-r?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:3857&BBOX=-115920,5568493,-113620,5570005&WIDTH=2100&HEIGHT=1380&FORMAT=image/jpeg'
})()