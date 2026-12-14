'use strict'
;(()=>{
 const page=location.pathname.split('/').pop().split('.')[0].replace(/^index$/,'story')||'story'
 const nav=[['outlook','Outlook'],['map','Atlas'],['network','Network'],['forum','Forum'],['participate','Take part'],['about','About']]
 const link=([file,name])=>'<a href="'+file+'.html"'+(file===page?' aria-current="page"':'')+'>'+name+'</a>'
 const SVG='http://www.w3.org/2000/svg'
 function sound(mark){
  mark.setAttribute('viewBox','-31 -31 62 62')
  mark.setAttribute('aria-hidden','true')
  // Stacked tidal contours form a globe. The negative space follows one rising wave.
  for(let i=-5;i<=5;i++){
   const path=document.createElementNS(SVG,'path')
   const radius=27*Math.sqrt(1-(i/5.55)**2)
   const pts=[]
   for(let j=0;j<=60;j++){
    const t=j/30-1,x=radius*t
    const y=4.65*i+Math.sin(t*3.7-i*.17)*Math.cos(t*1.57)*(6-.62*Math.abs(i))
    pts.push((j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2))
   }
   path.setAttribute('d',pts.join(''))
   path.style.setProperty('--n',i+5)
   mark.append(path)
  }
 }
 const study=new URLSearchParams(location.search).get('study')==='1'
 const brand=study?'<a class="brand" href="story.html" data-product=""></a>':'<a class="brand" href="story.html"><svg class="tides"></svg><span>Earth Voice</span></a>'
 const top=document.querySelector('header')
 top.className='mast'
 const mobile=matchMedia('(max-width: 1050px)')
 top.innerHTML=brand+'<button type="button" id="menu" aria-controls="nav" aria-expanded="false"><span class="menu-label">Menu</span><span class="menu-icon" aria-hidden="true"></span></button><nav id="nav" aria-label="Primary"><a class="mobile-nav" href="story.html"'+(page==='story'?' aria-current="page"':'')+'>Home</a>'+nav.map(link).join('')+'<a class="mobile-nav mobile-support" href="support.html"'+(page==='support'?' aria-current="page"':'')+'>Support the pilot</a></nav><div class="menu-backdrop" aria-hidden="true"></div><a class="give" href="support.html">Support the pilot ↗</a>'

 const foot=document.querySelector('footer')
 const credits=[...foot.querySelectorAll('#wide,#detail')]
 const groups=[
 ['Explore',[['outlook','Regional report'],['map','Atlas'],['edition','Field notes'],['method','Method']]],
 ['Join in',[['ngo','For NGOs'],['residents','People & communities'],['network','Network'],['forum','Forum']]],
 ['Earth Voice',[['about','About us'],['standard','Proposed standard'],['support','Support the pilot'],['staff','Staff preview']]]]
 foot.innerHTML='<section><p>Giving nature a voice in the decisions that matter.</p></section>'+groups.map(([title,items])=>'<section><small>'+title+'</small>'+items.map(link).join('')+'</section>').join('')+'<div class="endnote">Team preview · Aquitaine · December 2026</div>'
 foot.querySelector('.endnote').append(...credits)
 document.querySelectorAll('.tides').forEach(sound)
 const menu=document.querySelector('#menu')
 function expand(yes){
  menu.setAttribute('aria-expanded',yes)
  menu.querySelector('.menu-label').textContent=yes?'Close':'Menu'
  top.classList.toggle('expanded',yes)
 }
 menu.onclick=()=>expand(menu.getAttribute('aria-expanded')==='false')
 mobile.addEventListener('change',()=>expand(false))
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const review=document.querySelector('#review')
  if(review)review.open=false
  if(top.classList.contains('expanded')){expand(false);menu.focus()}
 })
 top.querySelector('.menu-backdrop').onclick=()=>{expand(false);menu.focus()}
 const primaryNav=top.querySelector('#nav')
 for(const a of primaryNav.querySelectorAll('a'))a.insertAdjacentHTML('beforeend','<span class="nav-arrow" aria-hidden="true">→</span>')
 addEventListener('pageshow',()=>expand(false))
 top.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!top.classList.contains('expanded'))return
  const first=top.querySelector('.brand'),last=primaryNav.lastElementChild
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 })
 function solid(){top.classList.toggle('solid',page!=='story'||scrollY>36)}
 solid();addEventListener('scroll',solid,{passive:true})
 const type=document.documentElement
 
 const mode=new URLSearchParams(location.search).get('type')
 const apply=t=>{
  type.dataset.type=t
  document.querySelectorAll('#review button:not([data-logo])').forEach(b=>b.setAttribute('aria-pressed',b.textContent.toLowerCase()===t))
  for(const a of document.links)if(a.getAttribute('href')?.match(/^[a-z-]+\.html/)){
    const url=new URL(a.href)
    url.searchParams.set('type',t);if(study){url.searchParams.set('study','1');url.searchParams.set('logo',pulse.styles[pulse.index].toLowerCase())}
    a.setAttribute('href',url.pathname.split('/').pop()+url.search+url.hash)
  }
 }
 if(!document.querySelector('#review')) document.body.insertAdjacentHTML('beforeend','<details id="review"><summary aria-label="Typography options">Aa</summary><div><small>Review typography</small><button>Serif</button><button>Hybrid</button><button>Sans</button></div></details>')
 document.querySelectorAll('#review button:not([data-logo])').forEach(b=>b.onclick=()=>apply(b.textContent.toLowerCase()))
 if(study)pulse.apply(pulse.index)
 apply(['serif','sans','hybrid'].includes(mode)?mode:'hybrid')
 document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(a&&a.getAttribute('href')?.match(/^[a-z-]+\.html/)){
   const url=new URL(a.href)
   url.searchParams.set('type',type.dataset.type);if(study){url.searchParams.set('study','1');url.searchParams.set('logo',pulse.styles[pulse.index].toLowerCase())}
   a.setAttribute('href',url.pathname.split('/').pop()+url.search+url.hash)
  }
 },true)
})()
