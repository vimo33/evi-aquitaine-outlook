'use strict'
const el=id=>document.getElementById(id)
const pages={Atlas:'map',Network:'network',Forum:'forum',Outlook:'outlook',Home:'story'}
let study=pulse.index,selected='Atlas',paused=new URLSearchParams(location.search).get('still')==='1'
const url=key=>pages[key]+'.html?study=1&logo='+pulse.styles[study].toLowerCase()+(paused?'&still=1':'')
function paint(){
 for(const b of el('variants').children)b.setAttribute('aria-pressed',Number(b.value)===study)
 for(const b of el('views').children)b.setAttribute('aria-pressed',b.value===selected)
 el('collection').innerHTML=Object.keys(pages).slice(0,4).map((key,i)=>'<a aria-label="Earth Voice '+key+'" href="'+url(key)+'" class="'+([1,2].includes(i)?'reverse':'')+'">'+pulse.lockup(key,study)+'</a>').join('')
 el('open').href=url(selected)
 el('window').src=url(selected)
}
el('variants').innerHTML=pulse.styles.map((name,i)=>'<button value="'+i+'"><small>0'+(i+1)+' / '+name+'</small>'+pulse.lockup('',i)+'</button>').join('')
el('views').innerHTML=Object.keys(pages).map(name=>'<button value="'+name+'">'+name+'</button>').join('')
for(const b of el('variants').children)b.onclick=()=>{study=Number(b.value);pulse.apply(study);paint()}
for(const b of el('views').children)b.onclick=()=>{selected=b.value;paint()}
el('motion').textContent=paused?'Play motion':'Pause motion'
el('motion').onclick=()=>{paused=!paused;const u=new URL(location.href);u.searchParams.set('still',paused?'1':'0');history.replaceState(null,'',u);pulse.motion(paused);el('motion').textContent=paused?'Play motion':'Pause motion';paint()}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)el('motion').hidden=true
paint()
