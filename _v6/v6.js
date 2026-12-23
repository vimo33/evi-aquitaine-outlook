'use strict'
/* V6 behaviour: the opening flight from the creek to Arcachon Bay (after V1's listening.js) and a gentle arrival of sections. */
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
  // France in outline, former Aquitaine highlighted, Audenge as the point. Contours: france-geojson, IGN / INSEE.
  const map='<svg class="where" viewBox="0 4 292 276" aria-hidden="true"><path class="fr" pathLength="1" d="M150.8,11 153,14.8 152.5,18.2 155,19 156,21 162.2,19.2 165,21.8 164,23 165,26 171.5,27.2 173,32 179.2,31 183,33 181.5,35.5 183,39 181.2,39.8 182.8,42 190.8,41 192,37.8 195,36 196,36.8 194,40 195,45.2 206,51 206.8,54 212.5,52.2 216.8,55 220,54 226,55 231,63 232.5,61.2 236,62 236.8,64 245,63 248,66 254,66 259,68 253.2,76.8 251,78 250,86 248.5,86.8 246,92.8 247,97.2 245.2,103.2 247,106 243,110 239,110 238.2,108 234,110 234.5,112 236.5,111.2 237,112.2 229,122 225,123 225,128 219.2,132.8 220,134.2 218,136 220,138.8 219,142 216,143.8 216.8,145 219.2,144.8 222,142.2 221,141.2 222,139 230,137 232,138 231.2,139.2 233,140.8 232,144.2 236,148 236,152 232.8,153 232,156 236,158 235.2,161.2 239,164 237.5,169.8 234,172 231.8,171 229,172.8 229,174.2 231,175 231,178 233,180 236,180 237,183 233,188 233.8,192.8 236,196 241,199 248,198 249,201.2 245,206 246,208.2 238.8,212 234,218 231.8,218 229,221 230,222 229,225 227,224 224,227 221,226 219.5,227.8 215,227 213,228 209.5,224.5 204,224 204,220 198,221 196,218 194,221 189.5,219.8 188,217 182,217 179.8,214.2 169.5,221.8 166,222 161.8,226.2 160,230.5 161,231.8 160,240.2 163,245 158.5,243.5 154,245 153,247 149,247 146,245 140,247 138,243.8 135,243 136,241.8 133.8,239.5 130,240 127.8,237.8 124,237 123,235 115.8,233.2 115,238 107.2,237 101,238 100.5,235.8 97,234 91,235 88,230.5 85,231 79,228 75.2,228.2 76,222.8 72,223 71.2,221 69.8,221.8 69,219 71.8,218 75,213 79,186.8 80,185 83,184.2 82,182 79,182.8 81,161.8 82.5,160.2 85,164 87.2,163.5 79,156.2 79,152 76,150.2 76,147 77,147 80.5,152.5 82,151.2 82.8,147.8 79,144.2 80.5,141.5 68,135 67,131 59,122.2 60,121 62.5,123.5 64.5,120.2 60,118 61.8,116.2 60.8,114.8 55,114 54.2,107.8 48,108 46.2,106 43,106 39.2,102.2 37,105 35.2,100.8 29,100 27.2,98 24.5,98 23,100 19.5,99.8 20,97 17,94 15.5,94.8 13,93 20.2,92 21,89.8 18,88 16,89.8 15,87 17.5,87 18,84.8 17,84 12,86 11,82.8 12,79.8 16.5,77.2 20,76 22,77 26,75 28,77 31,75 33.5,76.5 35,72 42,71 44,71 51.5,80.5 58.5,76.2 60.8,78 65,76 67,76 68,78 74.8,78 75.5,77 73,75.2 72,72 73,71 72,62 68,57.2 67,54.2 68,51 66,48 71.8,50 77.5,48.2 79,49.8 78,53.2 81.2,57.2 95,58 98,60 103,59 106,56 104,54.2 106,48 114.8,44 125.8,41.2 133,34.2 132,33.2 133,17 137,14ZM280,229 283,231.8 282,238.2 284,241 284,254.2 281.5,257.5 281,267.2 277,274 273,270 271,270 269,268 270,267 271,265 268,263.8 268,262 270,260.8 268.2,259 266,259 266,257 268.2,255 265,250.2 267.5,249 265,247.8 265,246 268,241 274.2,239 275,237 280,237.2Z"/><path class="aq" d="M114.5,156.2 117,157 117,158.5 118.2,159.8 122,159 123.8,161 125,161 124,162.2 128,165 126,168.2 127,169 126.8,171.2 129,172 129,174 130,174.8 129.2,175.5 130,179 128.5,180.2 129,181 128,183 126.8,183 121.8,188.2 123,193 120.2,192.8 119.5,193.5 121,195.2 117,201 115,201.8 113.5,200.5 108.5,202.8 106.8,202 104,203.8 104,205 99.8,204 98.5,205.2 99,210 97.5,212.8 101,214 101.8,217.2 103,218 103,221 101,225 99,226.8 99,228.2 97,229.8 96.2,231.8 97,234 96,235 91,235 88,230.5 85,230.8 79,228 77.8,227.8 77,229 75.2,228.2 76,222.8 73.8,222 72,223 71.2,221 69.8,221.8 69,220.2 69,219 71.8,218 75,213 76,204.5 78,199.2 79,186.8 80,185 83,184.2 82,182 79,182.8 81,161.8 82.5,160.2 84,163 87,164.8 88.2,167.8 92,167 93,168 95,168 95,170.2 97,171 98,173 99.2,173 100,172 101.5,172.5 103.5,169.2 105.2,169.8 106,168 108,167 107,165.2 108,163 111,161.8 112,158.8Z"/><circle class="halo" cx="83.7" cy="183.8" r="11"/><circle class="pin" cx="83.7" cy="183.8" r="4.5"/></svg>'
  caption.innerHTML=map+'<small>Arcachon Bay &nbsp; / &nbsp; Eastern shore</small>Audenge, Gironde, France'
  scene.append(caption)
  const paint=()=>{
   const W=scene.clientWidth,H=scene.clientHeight
   const isMobile=mobile.matches
   const first=opening.getBoundingClientRect().top
   const p=clamp(-first/Math.max(1,memory.getBoundingClientRect().top-first))
   const t=reduce.matches?Number(p>=.5):ease(clamp((p-.2)/.62))
   const end=reduce.matches?t:ease(clamp((p-.7)/.3))
   caption.style.opacity=reduce.matches?0:ease(clamp((p-.3)/.2))*(1-ease(clamp((p-.64)/.16)))
   caption.style.setProperty('--draw',1-ease(clamp((p-.3)/.22)))
   caption.style.setProperty('--place',ease(clamp((p-.42)/.12)))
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

 // ---- Sections arrive as you reach them ----
 if('IntersectionObserver' in window){
  document.body.classList.add('arrive')
  const arrive=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('seen');arrive.unobserve(e.target)}
  }),{rootMargin:'0px 0px -12% 0px',threshold:.06})
  document.querySelectorAll('.g-pad:not(.g-lead),figure.pan').forEach(el=>arrive.observe(el))
 }
})()
