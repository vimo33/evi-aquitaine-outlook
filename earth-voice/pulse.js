'use strict'
;(()=>{
// Tidal Pulse. Seven filled contours, with a shared travelling displacement.
const bands=[
'M35 49 C78 1 162 -25 231 34 C174 6 98 8 35 49Z',
'M16 78 C45 29 103 47 149 40 C198 32 229 26 259 67 C218 42 188 47 149 60 C82 82 59 55 16 78Z',
'M3 124 C5 79 48 83 88 89 C149 98 183 20 252 77 C263 86 271 96 274 105 C215 54 188 92 131 113 C70 137 36 100 3 124Z',
'M1 143 C23 123 66 155 106 141 C175 116 195 56 279 133 L279 143 C217 124 208 111 148 150 C74 200 53 151 1 146Z',
'M4 167 C77 204 110 197 157 164 C203 131 241 151 276 160 L269 184 C207 158 180 183 134 205 C80 230 19 206 4 167Z',
'M25 216 C99 258 152 203 203 187 C223 181 244 186 264 194 L247 220 C171 206 143 254 68 246 C49 244 33 230 25 216Z',
'M64 256 C120 272 174 222 230 233 C185 286 116 291 64 256Z']
// Rounded terminals and angled cuts are drawn as outlines in the primary wordmark.
const word=`<svg class="customType" aria-hidden="true" viewBox="0 0 914 152" fill="currentColor" fill-rule="evenodd">
<path d="M2 15H84L79 29H19V73H72V87H19V132H91L84 146H2Z"/>
<path d="M108 57Q125 46 145 46Q181 46 181 81V146H166V134Q152 149 131 149C90 149 86 99 127 93Q142 91 166 92V82Q166 60 143 60Q126 60 111 71ZM166 104H137C104 104 107 136 134 136Q151 136 166 119Z"/>
<path d="M203 49H218V68Q235 40 263 49L259 65Q231 54 219 88V146H203Z"/>
<path d="M286 31L302 23V49H330L326 62H302V116Q302 144 331 131L332 144Q286 161 286 118V62H269V49H286Z"/>
<path d="M349 8L365 1V63C383 36 430 40 430 82V146H414V85C414 49 378 57 365 80V146H349Z"/>
<path d="M478 15H497L542 121L587 15H605L548 146H536Z"/>
<path d="M637 46A50 51 0 1 1 637 148A50 51 0 1 1 637 46ZM637 60A34 37 0 1 0 637 134A34 37 0 1 0 637 60Z"/>
<path d="M704 52L720 47V146H704ZM712 12A10 10 0 1 1 712 32A10 10 0 1 1 712 12Z"/>
<path d="M811 55L806 69C778 50 751 64 751 97C751 128 779 145 808 124L813 138C775 163 735 140 735 97C735 54 774 34 811 55Z" transform="translate(2 0) scale(.987 1)"/>
<path d="M909 99H838C838 133 873 145 903 123L905 138C866 164 822 142 822 98C822 34 916 24 909 99ZM838 87H893C892 49 843 50 838 87Z"/>
</svg>`
const styles=['Tidal','Modern','Literary']
if(typeof window==='undefined'){module.exports={bands,word,paths};return}
const params=new URLSearchParams(location.search)
let selected=styles.findIndex(n=>n.toLowerCase()===params.get('logo'))
if(selected<0)selected=0
const symbol=()=>`<svg class="pulseMark" viewBox="0 0 280 280" fill="currentColor" aria-hidden="true">${bands.map((d,i)=>`<path data-band="${i}" d="${d}"/>`).join('')}</svg>`
function lockup(label='',variant=selected){
 const face=variant===0?word:'<span class="pulseName">Earth <i>Voice</i></span>'
 return `<span class="lock" data-face="${variant}">${symbol()}${face}${label?'<span class="productName">'+label+'</span>':''}</span>`
}
function apply(i){
 selected=i
 document.querySelectorAll('[data-product]').forEach(el=>{
 const label=el.dataset.product
 el.innerHTML=lockup(label)
 el.setAttribute('aria-label','Earth Voice'+(label?' '+label:''))
 })
 document.querySelectorAll('[data-logo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.logo===String(i)))
 const url=new URL(location.href)
 url.searchParams.set('logo',styles[i].toLowerCase())
 if(url.href!==location.href)history.replaceState(null,'',url)
}
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
let paused=params.get('still')==='1',frame=0,last=-100
// Endpoints near the outer rim stay anchored so the sphere keeps its silhouette.
function paths(t){
 const s=t*Math.PI*2/5.8
 return bands.map((d,i)=>d.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>{
 const u=x/280
 const a=[0,3,8,11,8,3,0][i]*Math.sin(Math.PI*u)
 const phase=s-5.1*u
 return x+' '+(+y+a*(Math.sin(phase)+.23*Math.sin(2*phase+.6))).toFixed(2)
 }))
}
function tick(ms){
 if(ms-last>33){
 const visible=[...document.querySelectorAll('.pulseMark')].filter(svg=>{const r=svg.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width})
 if(visible.length){
 const ds=paths(ms/1000)
 for(const svg of visible)for(const p of svg.children)p.setAttribute('d',ds[p.dataset.band])
 }
 last=ms
 }
 frame=requestAnimationFrame(tick)
}
function motion(stop=paused){
 paused=stop
 cancelAnimationFrame(frame)
 if(!reduce.matches&&!paused&&document.querySelector('.pulseMark'))frame=requestAnimationFrame(tick)
 else document.querySelectorAll('[data-band]').forEach(p=>p.setAttribute('d',bands[p.dataset.band]))
}
reduce.addEventListener('change',()=>motion())
window.pulse={styles,symbol,lockup,apply,motion,get index(){return selected}}
document.addEventListener('DOMContentLoaded',()=>motion())
})()

