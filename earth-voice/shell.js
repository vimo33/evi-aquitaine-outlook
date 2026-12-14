'use strict'
;(()=>{
 const page=location.pathname.split('/').pop().split('.')[0]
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
 top.innerHTML=brand+'<nav id="nav">'+nav.map(link).join('')+'</nav><a class="give" href="support.html">Support the pilot ↗</a><button id="menu" aria-controls="nav" aria-expanded="false">Menu</button>'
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
  menu.textContent=yes?'Close':'Menu'
  top.classList.toggle('expanded',yes)
 }
 menu.onclick=()=>{
  expand(!top.classList.contains('expanded'))
  if(top.classList.contains('expanded'))top.querySelector('nav a').focus()
 }
 top.addEventListener('focusout',e=>{if(!top.contains(e.relatedTarget))expand(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('#review').open=false;if(e.key==='Escape'&&top.classList.contains('expanded')){expand(false);menu.focus()}})
 document.addEventListener('click',e=>{if(!top.contains(e.target))expand(false)})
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
