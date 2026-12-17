'use strict'
const dept=[...document.querySelectorAll('[data-dept]')].sort((a,b)=>a.dataset.dept-b.dataset.dept)
for(const group of document.querySelectorAll('[data-tabs]')){
 const tabs=[...group.querySelectorAll('.choices button')]
 const views=[...group.querySelectorAll('.tabbody')]
 function pick(i){filterSites(i);
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  views.forEach((v,j)=>v.hidden=i!==j)
  dept.forEach((x,j)=>x.setAttribute('aria-pressed',i===j))
  const draft=document.getElementById('draft')
  if(draft){
   const value=group.querySelector('textarea').value.trim()
   draft.textContent=value?'Your question · '+value+' — '+document.getElementById('sharing').value:'No note entered. You can still read the briefing.'
  }
 }
 tabs.forEach((b,i)=>{
  const id=group.closest('section').id+'-panel-'+i
  views[i].id=id
  views[i].setAttribute('role','region')
  views[i].setAttribute('aria-label',b.textContent)
  b.setAttribute('aria-controls',id)
  b.onclick=()=>pick(i)
 })
 dept.forEach((x,i)=>{
  x.setAttribute('aria-controls',views[i].id)
  x.onclick=()=>pick(i)
  x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.onclick()}}
 })
 pick(0)
}
function openSite(){
 const id=location.hash.slice(1)
 if(/^site-\d+$/.test(id)){
 const site=document.getElementById(id)
 if(site){const n=Number(id.slice(5));dept[n===4||n===7?4:1]?.dispatchEvent(new MouseEvent('click'));site.open=true;site.querySelector('summary').focus({preventScroll:true});site.scrollIntoView()}
 }
}
addEventListener('hashchange',openSite)
openSite()
function filterSites(i){
 const all=document.getElementById('allSites')
 if(!all)return
 const sets=[[4,9],[1,2,3,5,6,8,9,10],[],[],[4,7]]
 const list=sets[i]
 const sites=[...document.querySelectorAll('#checks .site')]
 sites.forEach((s,j)=>{s.hidden=!!list&&!list.includes(j+1);s.open=false})
 all.hidden=!list
 document.getElementById('count').textContent=!list?'All ten questions':list.length?list.length+' related questions':'No dedicated check yet'
 document.getElementById('scope').textContent=['Dordogne is a comparison area for both questions.','Open a question to see when to return and what would raise concern.','The beach reopening is a starting point for discussion.','A low-flow record alone cannot establish the ecological impact.','Follow the Adour network or investigate the Lacq air record.'][i]||'Questions from across the region.'
 all.onclick=()=>filterSites(-1)
}

