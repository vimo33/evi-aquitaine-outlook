'use strict'
const $=s=>document.querySelector(s)
const pilot=window.eviPilot||{}
if(window.ninth && pilot.reports){if(!pilot.reports.some(r=>r.id===ninth.report.id))pilot.reports.push(ninth.report);pilot.monitoring.push(...ninth.monitoring.filter(n=>!pilot.monitoring.some(m=>m.node_id===n.node_id)))}
for(const [selector,key] of [['#park','FW-L02'],['#bulletin','FW-Q02'],['#supply','FW-Q04']]){
 const url=pilot.evidence?.[key]?.source_url
 if(url?.startsWith('https://'))$(selector).href=url
 else $(selector).hidden=true
}
$('#wide').href='https://data.geopf.fr/wms-r?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:3857&BBOX=-121090,5567479,-111790,5573524&WIDTH=2000&HEIGHT=1300&FORMAT=image/jpeg'
$('#detail').href='https://data.geopf.fr/wms-r?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:3857&BBOX=-115920,5568493,-113620,5570005&WIDTH=2100&HEIGHT=1380&FORMAT=image/jpeg'
function renderType(name){
 document.documentElement.dataset.type=name
 document.querySelectorAll('#review button').forEach(btn=>btn.setAttribute('aria-pressed',btn.textContent.toLowerCase()===name))
}
document.querySelectorAll('#review button').forEach(btn=>btn.onclick=()=>renderType(btn.textContent.toLowerCase()))
renderType('hybrid')
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#review').open=false})
const series=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
const readings=[['Osse','Andiran',14],['Tolzac','Varès',10],['Baïse','Nérac',7]]
$('#threads').innerHTML=readings.map(([name,site,days],n)=>`<div class="thread"><div><h3>${name}</h3><small>${site}</small></div>
<svg viewBox="0 -18 820 200" preserveAspectRatio="none" aria-hidden="true">${series(30,i=>{
 const points=series(165,j=>{
 const x=j*5,t=x/820
 const y=82+(i-14.5)*(2.75+1.5*Math.sin(4*Math.PI*t+n+i*.013))+24*Math.sin(2*Math.PI*t+n)+10*Math.sin(5*Math.PI*t+n)
 return (j?'L':'M')+x+' '+y.toFixed(1)
 })
 return `<path pathLength="1" d="${points}" style="--k:${i}" stroke="${i<days?'#ffc16b':'#87aaa4'}"/>`
})}</svg><div><h3>${days}</h3><small>days</small></div></div>`).join('')
const watch=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
document.querySelectorAll('.thread,#place figure').forEach(el=>watch.observe(el))
function choices(container,labels,onPick,start=0){
 const all=labels.map((label,i)=>{
 const btn=document.createElement('button')
 btn.textContent=label
 btn.onclick=()=>{all.forEach(b=>b.setAttribute('aria-pressed',b===btn));onPick(i)}
 $(container).append(btn)
 return btn
 })
 all[start].click()
 return all
}
const layers=[
 [16,43,'Soil and Land','After a fire, how quickly does ground cover return? At Sainte-Hélène the proposed check looks for exposed soil and repeated signs of erosion.','soil-and-land'],
 [46,61,'Living Systems','Which fish can reach a refuge when the water falls? On the Adour, counts of returning adults leave a second question about the next generation.','living-systems'],
 [68,71,'Fresh Water','When does groundwater help keep a stream flowing? A wider network of observations could help distinguish isolated pools from a connected channel.','fresh-water'],
 [88,32,'People & Nature','A beach can reopen while the path to it stays closed. In Gironde, vehicle counts tell us little about who could return on foot or by bicycle.','people-and-nature']
]
choices('#pins',layers.map((_,i)=>i+1),i=>{
 const [,,title,copy,id]=layers[i]
 $('#annotation').innerHTML=`<h3>0${i+1} &nbsp; ${title}</h3><div>${copy} <a class="line" href="${id?'outlook.html#'+id:'#report'}">${id?'Read assessment ↗':'See research status ↓'}</a></div>`
},1).forEach((b,i)=>{b.style.left=layers[i][0]+'%';b.style.top=layers[i][1]+'%';b.setAttribute('aria-label',layers[i][2])})
const clean=s=>String(s??'Pending').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
if(!pilot.reports?.length)$('#findings').textContent='Open the full report below for the eight provisional judgments.'
for(const r of pilot.reports||[]){
 const group=pilot.monitoring?.filter(m=>m.parent_pillar===r.id)||[]
 const m=group[0]||{}
 const text=[r.name,r.concern,r.outlook,r.confidence,r.summary,m.location,m.recurring_question,m.check_frequency,m.escalation_trigger].map(clean)
 const [title,level,outlook,confidence,reason,site,q,when,trigger]=text
 $('#findings').insertAdjacentHTML('beforeend',`<details name="pillars" ${r.id==='fresh-water'?'open':''}><summary class="cols"><b>${title}</b>${EVMeasures.ratings(r,true)}</summary>
 <div class="inner split"><div><small>Field question</small><h4>${q}</h4><small>Regional judgment</small><p>${reason}</p><a class="line" href="outlook.html#${encodeURIComponent(r.id)}">Assessment and sources ↗</a></div>
 <div><small>Proposed monitoring</small><h4>${site}</h4><small>When to check</small><p>${when}</p><p class="threshold"><strong>When to investigate</strong>${trigger}</p>${group.slice(1).map(x=>`<details><summary>${clean(x.location)}</summary><div class="briefbody"><small>Field question</small><p>${clean(x.recurring_question)}</p><small>When to check</small><p>${clean(x.check_frequency)}</p><p class="threshold"><strong>When to investigate</strong>${clean(x.escalation_trigger)}</p></div></details>`).join("")}</div></div></details>`)
}
const steps=[
 ['Days 1–3','Listen separately','Residents and NGOs could describe a particular reach before reading anyone else’s account. An existing photograph or note would be enough to start.'],
 ['Days 4–8','Compare explanations','A hydrologist could check the timing against flow records. An ecologist could ask what makes a pool a viable refuge. An AI assistant could retrieve references or translate on request.'],
 ['Days 9–10','Return the findings','Participants would check the summary, including disagreements. EVI would send a local briefing, offer introductions by consent and explain which question merits a return visit.']
]
$('#exchange').innerHTML='<div id="days"></div><div id="dayText" aria-live="polite"></div>'
choices('#days',steps.map(s=>s[0]),i=>{ $('#dayText').innerHTML='<h4>'+steps[i][1]+'</h4><p>'+steps[i][2]+'</p>' })
const roles=[
 ['NGOs','You protect a river.','Find research on soils, habitat and water quality in one place. Bring a report you already have. We want to return a briefing on related findings, offer introductions upstream and explain how your evidence affected the assessment.','Explore the proposed Circle','#circle'],
 ['People & communities','You cross the same bridge every day.','A dated photo from a public path could fill a gap between surveys. We want you to choose who sees it and hear back when someone revisits the site.','Follow a photograph','#future'],
 ['Researchers','You test an explanation.','Can changes in fish counts reflect the timing of monitoring? Check the comparisons behind the Adour findings and identify the observation that could settle the question.','Inspect the fish evidence','outlook.html#living-systems'],
 ['Authorities','You make decisions about a place.','Who can return home safely after a fire? Compare plans with what happened at Le Porge and see which records could demonstrate that protections reached residents.','Review the governance evidence','outlook.html#governance'],
 ['Funders','You want to know what changed.','Compare the first judgments with a future reviewed edition. Track how many local observations proved useful, what they cost to check and where the next visit is needed.','See what support enables','#fund'],
 ['EVI staff','You decide what to revisit.','Start with a low-confidence judgment. Examine the proposed monitoring trigger and identify evidence that could support a different concern level.','Compare provisional assessments','#report']
]
choices('#people .choices',roles.map(r=>r[0]),i=>{
 const [,h,p]=roles[i];const url=['ngo','residents','researchers','authorities','support','staff'][i]+'.html';const l=['Explore the NGO briefing','Explore community participation','Review the evidence','Explore the local decisions','What a grant enables','Open the staff preview'][i]
 $('#profile').innerHTML=`<h3>${h}</h3><div><p>${p}</p><a class="line" href="${url}">${l} ↗</a></div>`
})
const futures=[
 ['Access overlooked','A busy car park closes the question.','By 2030, summer parking figures are back to normal. Nobody has checked whether residents without cars can still make the trip. The people missing from the count remain invisible.'],
 ['One route restored','A path reopens.','A cycling group flags a missing connection. Repairs let some riders return, but the only available detour for walkers takes much longer. The wider question stays open.'],
 ['Journeys compared','The measure changes.','A grant lets residents, transport staff and researchers compare travel times before and after repairs. By 2030, access reviews ask who can complete the journey on foot, by bike or with a mobility aid.']
]
choices('#future .choices',futures.map(f=>f[0]),i=>{
 $('#outcome').innerHTML=`<h3>${futures[i][1]}</h3><p>${futures[i][2]}</p>`
 $('#network').innerHTML=series([1,2,5][i],k=>{
 let [x,y]=[[75,125],[180,125],[285,65],[285,185],[410,125]][k]
 return `<g transform="translate(${x},${y})">${series(10,j=>`<circle fill="none" stroke="currentColor" r="${10+7*j}" opacity="${.85-j*.07}"/>`)}<circle r="5"/></g>`
 })
},2)


choices('#giveback .choices',directoryData.themes.map(t=>t[0]),i=>{
 const [title,...ids]=directoryData.themes[i], [h,p]=directoryData.missions[i]
 $('#sample').innerHTML=`<div><h3>${h}</h3><p>${p}</p></div><div><small>Inside the briefing</small><p>${ids.map(id=>directoryData.reports.find(r=>r.id===id).name).join(' · ')}</p><a class="btn" href="ngo.html?topic=${i}&area=#briefing">Build your briefing →</a></div>`
})
const effects=[
 ['Your survey stays in an archive.','Your evidence helps reopen one route.','Your group helps set the access checks used after every closure.'],
 ['You still cannot reach the beach by bike.','You can cycle again, but a neighbour using a wheelchair cannot get through.','Your account of the detour helps planners test the route with users each season.'],
 ['The data omit people who stopped visiting.','A single path has a before-and-after count.','Your comparison across routes reveals which groups are still missing.'],
 ['The reopening notice is the last official record.','One broken connection is repaired.','Your team publishes journey times and checks alternative access after every repair.'],
 ['The grant pays for a snapshot with no follow-up.','A grant funds one repair review.','Your support sustains repeated visits and independent checks across several communities.'],
 ['The file closes on the parking count.','The team adds one route to the Atlas.','The team revises its method, explains the change and preserves the original comparison.']
]
const lens=$('#lens')
lens.innerHTML=roles.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')
function perspective(){
 const index=[...document.querySelectorAll('#future .choices button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')
 $('#impact').textContent=effects[lens.selectedIndex][index]
}
lens.onchange=perspective
$('#future .choices').addEventListener('click',perspective)
perspective()

