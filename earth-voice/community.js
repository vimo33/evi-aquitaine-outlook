;(()=>{
const $=id=>document.getElementById(id)
const {orgs,dept,themes,missions,checks,sources,reports,questions}=window.directoryData
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const report=id=>reports.find(r=>r.id===id)
const qs=new URLSearchParams(location.search)
function set(id,key,fallback=''){
 const el=$(id)
 el.value=[...el.options].some(o=>o.value===qs.get(key))?qs.get(key):fallback
}
function bookmark(values){
 const url=new URL(location.href)
 for(const [k,v] of Object.entries(values))url.searchParams.set(k,v)
 history.replaceState(null,'',url)
 return url.href
}
function peer(o){
 return `<article class="pair" id="org-${orgs.indexOf(o)}" tabindex="-1"><div><small>${dept[o.dept]} · ${esc(o.place)}</small><h3>${esc(o.name)}</h3></div><div>${o.pillars.map(p=>`<a class="tag" href="network.html?pillar=${p}#directory">${esc(report(p).name)}</a>`).join(' ')}<p>${esc(o.work)}</p><a class="line" href="${esc(o.url)}">View published work ↗</a></div></article>`
}

if($('networkCounts')){
 $('networkCounts').innerHTML=reports.map(r=>{
  const n=orgs.filter(o=>o.pillars.includes(r.id)).length
  return '<a href="network.html?pillar='+r.id+'#directory"><span>'+esc(r.name)+'</span><i style="--share:'+100*n/orgs.length+'%"></i><b>'+n+'</b></a>'
 }).join('')
}
if($('brief')){
 set('topic','topic','0');set('area','area','33')
 function build(){
 const i=Number($('topic').value),code=$('area').value
 const [title,...ids]=themes[i], [h,p]=missions[i]
 const list=orgs.filter(o=>(!code||o.dept===code)&&o.pillars.some(k=>ids.includes(k)))

 const watch='map.html#site-'+checks[i]
 $('brief').innerHTML=`<div class="dispatch"><small>Provisional · Aquitaine · 14 December 2026</small><h3>${h}</h3><p>${p}</p><a class="line" href="${watch}">See the proposed field check ↗</a></div><h3>Read across ${ids.length} fields</h3>${ids.map((k,j)=>{
 const r=report(k)
 return `<details class="site" ${j===0?'open':''}><summary>${esc(r.name)}</summary><div class="briefbody">${EVMeasures.ratings(r)}<h4>Why it matters</h4><p>${esc(r.summary)}</p><a class="line" href="outlook.html#${k}">Assessment ↗</a> &nbsp; <a class="line" href="outlook.html#${k}/6">Sources ↗</a></div></details>`
 }).join('')}<h3>${list.length} possible peers · ${dept[code]||'Aquitaine'}</h3><p>${list.length?'A selection based on published work across these fields. No involvement in the case is implied.':'Try the wider region. We have no matching profiles in this sample.'}</p>${list.slice(0,3).map(peer).join('')}<p><a class="line" href="network.html?area=${code}#directory">Browse organisations ↗</a></p>`
 $('repeat').href=bookmark({topic:i,area:code}).split('#')[0]+'#briefing'
 $('download').onclick=()=>{
 const doc=['Earth Voice · '+title+' · Provisional · 14 December 2026',h,p,questions[checks[i]-1],...ids.map(k=>{const r=report(k);return r.name+' · '+r.concern+' concern · '+r.outlook+' outlook · '+r.confidence+' confidence\n'+r.summary+'\nSee Outlook / '+r.name+' / Evidence in the accompanying preview.\n'+sources[k].join('\n')}),'Possible peers · '+(dept[code]||'Aquitaine')+' · No participation implied',...list.map(o=>o.name+' · '+o.work+'\n'+o.url)]
 const a=document.createElement('a');a.download='Earth-Voice-'+title+'.txt';a.href=URL.createObjectURL(new Blob([doc.join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 }
 $('topic').onchange=$('area').onchange=build;build()
}
if($('profiles')){
 const codes=Object.keys(dept),map=[...document.querySelectorAll('.geo [data-dept]')]
 const local=code=>orgs.filter(o=>!code||o.dept===code)
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 set('area','area');set('subject','pillar')
 const reset=$('wholeRegion')
 let displayed
 function show(code){
  if(displayed===code)return
  displayed=code
  const group=local(code), place=dept[code]||'Former Aquitaine'
  $('where').textContent=place+' · '+group.length
  $('browse').textContent='View all '+group.length+' profiles ↓'
  $('rollTitle').textContent=group.length+' organisations in '+place
  $('names').innerHTML=group.map(o=>`<button data-org="org-${orgs.indexOf(o)}" data-area="${code}">${esc(o.name)}</button>`).join('')
  $('matrix').innerHTML=reports.map(r=>{
   const count=group.filter(o=>o.pillars.includes(r.id)).length
   return `<button data-key="${r.id}" data-code="${code}" aria-label="${esc(r.name)} in ${place}, ${count} organisations" ${count?'':'disabled'}><span>${esc(r.name)}</span><i style="--share:${100*count/Math.max(1,group.length)}%"></i><b>${count}</b></button>`
  }).join('')
  for(const b of $('matrix').children)b.onclick=()=>pick(code,b.dataset.key,true)
  $('browse').onclick=()=>pick(code,'',true)
  reset.classList.toggle('preview',!code)
  map.forEach(g=>g.classList.toggle('preview',codes[g.dataset.dept]===code))
 }
 function paint(){
  const area=$('area').value,subject=$('subject').value,q=fold($('find').value.trim())
  const list=local(area).filter(o=>(!subject||o.pillars.includes(subject))&&fold([o.place,o.name,o.work,dept[o.dept],...o.pillars.map(p=>report(p).name)].join(' ')).includes(q))
  $('total').textContent=`Showing ${list.length} of ${orgs.length} organisations · ${dept[area]||'All departments'} · ${report(subject)?.name||'All pillars'}`
  $('profiles').innerHTML=list.map(peer).join('')||'<p>No matches in our sample. Try another field or clear the filters.</p>'
  bookmark({area,pillar:subject})
 }
 function sync(){
  const code=$('area').value
  map.forEach(g=>g.setAttribute('aria-pressed',code===codes[g.dataset.dept]))
  reset.setAttribute('aria-pressed',!code)
  show(code)
 }
 function pick(code,id,go=false){
  $('area').value=code;$('subject').value=id;$('find').value=''
  sync();paint()
  if(go){
   $('directory').tabIndex=-1
   $('directory').focus({preventScroll:true})
   $('directory').scrollIntoView()
  }
 }
 function bind(el,code){
  el.onclick=()=>pick(code,'')
  el.onpointermove=e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))show(code)}
  el.onfocus=()=>show(code)
 }
 map.forEach(g=>{
  const code=codes[g.dataset.dept]
  g.setAttribute('aria-label',dept[code]+', '+local(code).length+' organisations')
  bind(g,code)
  g.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();g.onclick()}}
 })
 bind(reset,'')
 const territory=document.querySelector('.territory')
 territory.onpointerleave=()=>show($('area').value)
 territory.onfocusout=e=>{if(!territory.contains(e.relatedTarget))show($('area').value)}
 $('names').onclick=e=>{
  const link=e.target.closest('[data-org]')
  if(!link)return
  e.preventDefault()
  pick(link.dataset.area,'')
  const profile=$(link.dataset.org)
  profile.focus({preventScroll:true});profile.scrollIntoView()
 }
 $('clear').onclick=()=>pick('','')
 for(const id of ['area','subject','find'])$(id).oninput=()=>{if(id==='area')sync();paint()}
 sync();paint()
}
if($('previewNote')){
 $('previewNote').onclick=()=>{
 const month=$('when'),note=$('note').value.trim(),code=$('area').value
 const view=$('noteView')
 if(!code||!month.value||!month.checkValidity()||!note){view.textContent='Choose a department, an observation month through December 2026 and a short description.';return}
 view.innerHTML=`<div class="dispatch"><small>Practice only · ${dept[code]} · ${esc(month.value)}</small><h3>${esc($('credit').value)}</h3><p>${esc(note)}</p><p>Unverified observation. A reviewer would first ask whether the route and season match the earlier visit.</p><a class="line" href="network.html?area=${code}#directory">Explore local groups ↗</a></div>`
 }
 for(const id of ['when','area','credit','note'])$(id).oninput=()=>$('noteView').textContent=''
}
if($('role')){
 set('role','role','ngo')
 $('role').onchange=()=>{
 const i=$('role').selectedIndex
 document.querySelectorAll('.issue').forEach((el,j)=>el.hidden=i!==j)
 const url=bookmark({role:$('role').value})
 $('keep').innerHTML='<a class="line">This reading list ↗</a>'
 $('keep').firstChild.href=url.split('#')[0]+'#desk'
 }
 $('role').onchange()
}
})()


