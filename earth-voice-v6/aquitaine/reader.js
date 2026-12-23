;(()=>{
const {reports:R,monitoring:M,evidence:E,dependencies:D}=window.eviPilot
if(!R.some(r=>r.id===ninth.report.id))R.push(ninth.report);M.push(...ninth.monitoring.filter(n=>!M.some(m=>m.node_id===n.node_id)));Object.assign(E,ninth.evidence)
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const source=k=>{
 const e=E[k]
 if(!e||!/^https:\/\//i.test(e.source_url))return escapeText(k)
 return '<a href="'+escapeText(e.source_url)+'">'+escapeText(k+' · '+e.source_title)+' ↗</a>'
}
for(const r of R){
 if(!/^[a-z-]+$/.test(r.id))throw new Error('Invalid pillar ID')
 for(const key of ['name','summary','concern','outlook','confidence'])r[key]=escapeText(r[key])
}
for(const d of D){
 for(const key of ['pathway','geography','evidence_status','next_test'])d[key]=escapeText(d[key])
}

const $=id=>document.getElementById(id), report=id=>R.find(r=>r.id===id)
const points=[[69,12],[45,60],[61,78],[84,85],[87,42],[10,53],[28,16],[48,40],[23,82]]
const two=i=>String(i+1).padStart(2,'0')
const anchors=d=>[d.originating_pillar,...d.connected_pillars]
$('markers').innerHTML=R.map(({name,id},i)=>`<button aria-label="${name}" style="left:${points[i][0]}%;top:${points[i][1]}%" data-id="${id}"><b>${two(i)}</b><span>${name}</span></button>`).join('')
function trace(ids){
 const xy=id=>points[R.indexOf(report(id))].map((t,j)=>t*(j?4:10))
 const [x,y]=xy(ids[0])
 $('threads').innerHTML=ids.slice(1).map(id=>{
 const [a,b]=xy(id)
 return `<path data-span="${x} ${y} ${a} ${b}" d="M${x},${y} Q${(a+x)/2},${Math.min(y,b)-48} ${a},${b}"/>`
 }).join('')
 for(const b of $('markers').children)b.classList.toggle('related',ids.includes(b.dataset.id))
}
const questions={
 'AQ-X01':'How does dry weather slow a river’s recovery?',
 'AQ-X02':'What remains after the smoke clears?',
 'AQ-X03':'What reaches Arcachon Bay from inland?',
 'AQ-X04':'Can fish still migrate when the water falls?',
 'AQ-X05':'Which services can a flood interrupt?',
 'AQ-X06':'Who benefits from water restrictions?',
 'AQ-X07':'How can an old pollution source reach the estuary?',
 'AQ-X08':'How do we know an industrial fix worked?',
 'AQ-X09':'When could the estuary run short of oxygen?'
}
for(const d of D){
 if(!Object.hasOwn(questions,d.dependency_id)||anchors(d).some(id=>!report(id)))throw Error('Check pathway data for '+d.dependency_id)
}
function pathway(d){
 const ids=anchors(d)
 return `<details class="connection"><summary><span>${questions[d.dependency_id]}<span class="branch">${report(ids[0]).name} <i>→</i> ${ids.slice(1).map(id=>report(id).name).join(' · ')}</span></span></summary>
 <div class="case"><p>${d.pathway}</p><div class="breakdown"><div><small>Where this applies</small><p>${d.geography}</p></div><div><small>What the evidence supports</small><p>${d.evidence_status}</p></div></div>
 <p class="threshold"><strong>What to check next</strong>${d.next_test}</p>
 <small>Source records</small><div class="sources">${d.evidence_ids.map(source).join('')}</div>
 <small>Read the assessments</small><div class="crosslinks">${ids.map(id=>`<a class="line" href="#${id}">${report(id).name} ↗</a>`).join(' ')}</div></div></details>`
}
const empty='<p>No pathway has been assessed for this pillar yet. <a href="#people-and-nature">Read People &amp; Nature ↗</a></p>'
const lenses={
 'climate':'Which crops and communities are most exposed to repeated heat?',
 'fresh-water':'Where does flow stop first when the river runs low?',
 'soil-and-land':'How quickly does ground cover return after fire or drought?',
 'living-systems':'Are enough older fish returning upstream to spawn?',
 'chemical':'Do samples downstream show a decline after cleanup?',
 'marine':'How many young oysters survive the season in Arcachon Bay?',
 'air':'How far does smoke travel during a wildfire?',
 'governance':'Who checks that protective measures reach people on the ground?',
 'people-and-nature':'Can walkers and cyclists use their usual routes again?'
}
function animateSystem(id){
 const scene=document.querySelector('.valley')
 if(!scene)return
 const next=scene.querySelector('[data-event="'+id+'"]')
 if(!next)return
 const old=scene.querySelector('.awake')
 if(old===next){
  for(const a of next.getAnimations({subtree:true}))a.currentTime=0
 }else{
  old?.classList.remove('awake')
  next.classList.add('awake')
 }
 document.querySelector('.scene-note span').textContent=lenses[id]
}
function choose(id){
 animateSystem(id)
 const r=report(id),paths=D.filter(d=>anchors(d).includes(id))
 const nearby=new Set(paths.flatMap(anchors))
 nearby.delete(id)
 for(const b of $('markers').children)b.setAttribute('aria-pressed',b.dataset.id===id)
 trace([id,...nearby])
 $('sheet').innerHTML=`<small>Pillar ${two(R.indexOf(r))} / 09</small><h2>${r.name}</h2>${EVMeasures.ratings(r)}<p>${r.summary}</p><a class="read" href="#${id}">Read full assessment →</a>
 <div class="checks">${M.map((m,i)=>m.parent_pillar===id?`<a href="map.html#site-${i+1}">${escapeText(m.name)} ↗</a>`:'').join('')}</div>
 ${paths.length?`<a class="line" href="#links" id="linked">Explore ${paths.length} related question${paths.length===1?'':'s'} ↓</a>`:'<span class="rating">Connections under study</span>'}`
 if($('linked'))$('linked').onclick=()=>showConnections(id)
}
for(const b of $('markers').children){
 b.setAttribute('aria-controls','sheet')
 b.onclick=()=>choose(b.dataset.id)
}


const filters=$('filters')
filters.innerHTML='<button value="">All connections</button>'+R.map(r=>`<button value="${r.id}">${r.name}</button>`).join('')
function showConnections(id){
 const paths=D.filter(d=>!id||anchors(d).includes(id))
 for(const b of filters.children)b.setAttribute('aria-pressed',b.value===id)
 $('routeList').innerHTML=paths.map(pathway).join('')||empty
 $('countPaths').textContent=paths.length+' of '+D.length+' connections'+(id?' involving '+report(id).name.replaceAll('&amp;','&'):'')
}
for(const b of filters.children)b.onclick=()=>showConnections(b.value)
showConnections('');choose('fresh-water')


// Keep links from earlier previews working with the continuous report.
function followSectionLink(){
 const match=location.hash.match(/^#([a-z-]+)\/([1-6])$/)
 if(!match)return
 document.getElementById(match[1]+'-section-'+match[2])?.scrollIntoView({behavior:'instant'})
}
window.addEventListener('hashchange',followSectionLink)
window.addEventListener('load',followSectionLink,{once:true})
})()
