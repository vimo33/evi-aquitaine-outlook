;(function(){
 const marks=(label,level,compact=false)=>{
  const confidence=label==='Confidence',total=confidence?3:4
  const count=['Low','Moderate','High','Critical'].indexOf(level)+1
  if(!count||count>total)throw Error('Unexpected '+label+' level')
  return `<span class="gauge${compact?' compact':''}" data-grade="${confidence?'certainty':level}"><span class="metricLabel">${label}</span><strong>${level}</strong><span class="marks" aria-hidden="true">${Array.from({length:total},(_,i)=>'<i class="'+(i<count?'lit':'')+'"></i>').join('')}</span>${compact?'':'<span class="period">'+(confidence?'Evidence strength':label==='Concern'?'Next 12 months':'June 2027')+'</span>'}</span>`
 }
 function ratings(r,compact=false){
  const content=['Concern','Outlook','Confidence'].map(label=>marks(label,r[label.toLowerCase()],compact)).join('')
  return compact?content:'<div class="gauges">'+content+'</div>'
 }
 if(typeof module==='object')module.exports={marks,ratings}
 else window.EVMeasures={marks,ratings}
})()
