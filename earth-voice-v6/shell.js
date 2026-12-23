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

 const directory = `<section><small>Earth Voice</small><a href="index.html">Home</a><a href="mission.html">Mission</a><a href="index-hub.html">The Index</a><a href="how-it-works.html">How it works</a><a href="who-its-for.html">Who it’s for</a><a href="join.html">Join us</a></section><section><small>What</small><a href="index-hub.html">The Index</a><a href="forum.html">The Forum</a><a href="index-hub.html#poc">Proof of Concept</a><a href="aquitaine/index.html">Aquitaine pilot ↗</a><a href="index-hub.html#annual-report">Annual report</a></section><section><small>Take part</small><a href="forum.html#joining">Join the Forum</a><a href="contribute.html">Share what you see</a><a href="join.html#member">Become a member</a><a href="join.html#sponsor">Become a sponsor</a><a href="join.html#contact">Contact</a></section><section><small>More</small><a href="news.html">News and events</a><a href="faq.html">FAQ</a><a href="brand/index.html">Brand guidelines</a><a href="mailto:contact@earthvoiceindex.org?subject=Newsletter">Newsletter ↗</a><a href="legal.html">Legal and privacy</a></section>`
 top.innerHTML=brand+`<nav class="direct" aria-label="Primary"><a href="mission.html">Mission</a><a href="index-hub.html">The Index</a><a href="how-it-works.html">How it works</a><a href="who-its-for.html">Who it’s for</a></nav>
 <span class="lang" aria-label="Language"><b>EN</b><span title="French version in preparation">FR</span></span><a class="switch-site" href="aquitaine/index.html">Aquitaine ↗</a><a class="join-btn" href="join.html">Join us</a>
 <button id="site-menu" aria-expanded="false" aria-controls="directory-nav"><span>Menu</span><i aria-hidden="true"></i></button>
 <nav id="directory-nav" aria-label="Menu" hidden><section><a href="mission.html">Mission</a><a href="index-hub.html">The Index</a><a href="how-it-works.html">How it works</a><a href="who-its-for.html">Who it’s for</a><a href="join.html">Join us</a></section><section><a href="forum.html">The Forum</a><a href="contribute.html">Share what you see</a></section></nav>`
 const foot=document.querySelector('footer')
 const credits=[...foot.querySelectorAll('#wide,#detail')]
 foot.innerHTML=directory+'<div class="social"><span role="img" aria-label="LinkedIn, opening soon" title="LinkedIn: opening soon"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.500"/><circle class="seed" cx="16.500" cy="15.500" r="2"/><path d="M16.500 21v12M23 33V21M23 26.500c0-7 9.500-7.500 9.500 0V33"/></svg></span><span role="img" aria-label="Bluesky, opening soon" title="Bluesky: opening soon"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.500"/><path d="M24 23c-2-4.500-6.500-8.500-10-9.500-1.500 7 .500 11.500 6 11.500-4.500 1-5 5-1.500 7.500 3 2 4.800-1.500 5.500-4 .7 2.500 2.500 6 5.500 4 3.500-2.500 3-6.500-1.500-7.500 5.500 0 7.500-4.500 6-11.500-3.500 1-8 5-10 9.500z"/><circle class="seed" cx="24" cy="23" r="1.800"/></svg></span><span role="img" aria-label="Substack, opening soon" title="Substack: opening soon"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.500"/><path d="M15.500 14.500h17M15.500 19h17M15.500 23.500h17V34L24 29l-8.500 5z"/><circle class="seed" cx="24" cy="14.500" r="1.800"/></svg></span><b>Opening soon</b></div><div class="endnote">Earth Voice · Field-validated evidence for better nature-related decisions · V6 team preview · <a href=\"join.html#contact\">Contact</a><span class=\"footprint\">Built to be light: under 1.2 MB a page, no video, no trackers.</span></div>'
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
 function solid(){top.classList.toggle('solid',!['story','index'].includes(page)||scrollY>36)}
 solid();addEventListener('scroll',solid,{passive:true})
 
 const desktop=matchMedia('(min-width:1181px)')
 desktop.addEventListener('change',()=>expand(false))
})()