'use strict'
;(()=>{
 const page=location.pathname.split('/').pop().split('.')[0]||'index'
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
 const brand=study?'<a class="brand" href="index.html" data-product=""></a>':'<a class="brand" href="index.html"><svg class="tides"></svg><span>Earth Voice</span></a>'
 const top=document.querySelector('header')
 top.className='mast'

 const directory = `<section><small>Aquitaine</small><a href="index.html">Pilot overview</a><a href="edition.html">Field notes</a><a href="map.html">Atlas</a></section><section><small>Report</small><a href="outlook.html">Regional report</a><a href="outlook.html#contents">Nine assessments</a><a href="outlook.html#systems">Interactive landscape</a><a href="outlook.html#links">What happens downstream?</a><a href="method.html">Assessment method</a><a href="standard.html">Proposed standard</a></section><section><small>Take part</small><a href="participate.html">All perspectives</a><a href="ngo.html">NGO briefing</a><a href="residents.html">Residents</a><a href="researchers.html">Researchers</a><a href="authorities.html">Authorities</a><a href="support.html">Support the pilot</a><a href="staff.html">Staff preview</a></section><section><small>Community</small><a href="network.html">Organisation directory</a><a href="forum.html">Aquitaine Forum</a><a href="forum.html#room">Try a Circle</a><a href="story.html">Original V1 story archive</a><a href="../index.html">Earth Voice global ↗</a><a href="../nostos.html">Nostos Collective ↗</a></section>`
 top.innerHTML=brand.replace('</a>','<b class="region-label">Aquitaine</b></a>')+`<nav class="direct" aria-label="Primary"><a href="index.html">Overview</a><a href="outlook.html">Report</a><a href="outlook.html#links">Connections</a><a href="map.html">Atlas</a><a href="method.html">Method</a></nav>
 <a class="switch-site" href="../index.html">Global site ↗</a>
 <button id="site-menu" aria-expanded="false" aria-controls="directory-nav"><span>Menu</span><i aria-hidden="true"></i></button>
 <nav id="directory-nav" aria-label="Menu" hidden><section><a href="index.html">Overview</a><a href="outlook.html">Report</a><a href="outlook.html#links">Connections</a><a href="map.html">Atlas</a><a href="method.html">Method</a></section></nav>`
 const foot=document.querySelector('footer')
 const credits=[...foot.querySelectorAll('#wide,#detail')]
 foot.innerHTML=directory+'<div class="endnote">Aquitaine · Team preview · Illustrative research <a href="identity.html">Identity study</a></div>'
 foot.querySelector('.endnote').append(...credits)
 document.querySelectorAll('.tides').forEach(sound)
 const button=top.querySelector('#site-menu')
 const panel=top.querySelector('#directory-nav')
 const label=button.querySelector('span')
 for(const a of document.querySelectorAll('.mast a[href],footer a[href]')){
   const url=new URL(a.href)
   if(url.pathname===location.pathname && !url.hash && !a.classList.contains('brand'))a.setAttribute('aria-current','page')
 }
 function expand(open){
   panel.hidden=!open
   button.setAttribute('aria-expanded',String(open))
   label.textContent=open?'Close':'Menu'
   top.classList.toggle('expanded',open)
   if(open)panel.scrollTop=0
 }
 button.onclick=()=>expand(panel.hidden)
 document.addEventListener('click',e=>{
   if(!button.contains(e.target) && (!panel.contains(e.target)||e.target.closest('a')))expand(false)
 })
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!panel.hidden){expand(false);button.focus()}
 })
 top.addEventListener('focusout',e=>{if(e.relatedTarget&&!top.contains(e.relatedTarget))expand(false)})
 addEventListener('pageshow',()=>expand(false))
 function solid(){top.classList.toggle('solid',page!=='story'||scrollY>36)}
 solid();addEventListener('scroll',solid,{passive:true})
 
 const desktop=matchMedia('(min-width:1181px)')
 desktop.addEventListener('change',()=>expand(false))
 if(document.body.classList.contains('global') && ['ngo','residents','researchers','funders','investors','business','authorities','staff'].includes(page)){
   Array.from(top.querySelectorAll('a')).filter(a=>a.getAttribute('href')==='people.html').forEach(a=>a.setAttribute('aria-current','location'))
 }
})()