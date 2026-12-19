"""Build the global site and the Aquitaine edition from the preserved V1/V3 site."""
from pathlib import Path
from shutil import copytree
from urllib.parse import quote
import re
import runpy

root = Path(__file__).resolve().parent
source, templates = root/'earth-voice-v3', root/'_v4'
site = root/'earth-voice-v4'
aq = site/'aquitaine'
copytree(source, aq, dirs_exist_ok=True)
roles = runpy.run_path(str(templates/'roles.py'))['roles']

def read(path):
    return path.read_text(encoding='utf8')

def write(path, content):
    path.write_text(content, encoding='utf8')

def template(name, **values):
    text=read(templates/name)
    for key,value in values.items():
        text=text.replace('{{'+key+'}}',value)
    assert '{{' not in text, name
    return text

def links(items):
    return ''.join(f'<a href="{href}">{label}</a>' for href,label in items)

def directory(groups):
    return ''.join(f'<section><small>{group}</small>{links(items)}</section>' for group,items in groups.items())

rolelinks=[(key+'.html',row[0]) for key,row in roles.items()]
globalnav=[('initiative.html','Why Earth Voice'),('index-method.html','How it works'),('people.html','Who it’s for'),('forum.html','Forum'),('nostos.html','Nostos')]
globalgroups={
    'Earth Voice':[('index.html','Global home'),*globalnav[:2],('systems.html','How systems connect'),('initiative.html#team','Founding team'),('get-involved.html','Get involved')],
    'Find your role':rolelinks[:4],
    'Funding & decisions':rolelinks[4:],
    'Explore':[('forum.html','Earth Voice Forum'),('nostos.html','Nostos Collective'),('regions.html','Regional outlooks'),('aquitaine/index.html','Aquitaine pilot ↗'),('aquitaine/outlook.html','Read the report ↗')]
}
localnav=[('index.html','Overview'),('outlook.html','Report'),('outlook.html#links','Connections'),('map.html','Atlas'),('method.html','Method')]
localgroups={
 'Aquitaine':[('index.html','Pilot overview'),('edition.html','Field notes'),('map.html','Atlas')],
 'Report':[('outlook.html','Regional report'),('outlook.html#contents','Nine assessments'),('outlook.html#systems','Interactive landscape'),('outlook.html#links','What happens downstream?'),('method.html','Assessment method'),('standard.html','Proposed standard')],
 'Take part':[('participate.html','All perspectives'),('ngo.html','NGO briefing'),('residents.html','Residents'),('researchers.html','Researchers'),('authorities.html','Authorities'),('support.html','Support the pilot'),('staff.html','Staff preview')],
 'Community':[('network.html','Organisation directory'),('forum.html','Aquitaine Forum'),('forum.html#room','Try a Circle'),('story.html','Original V1 story archive'),('../index.html','Earth Voice global ↗'),('../nostos.html','Nostos Collective ↗')]
}

# Keep the original logo and accessible menu behaviour.
def shell(regional):
    text=read(source/'shell.js')
    groups=localgroups if regional else globalgroups
    primary=localnav if regional else globalnav
    switch=('../index.html','Global site ↗') if regional else ('aquitaine/index.html','Aquitaine ↗')
    text=text[:text.index(' const directory =')]+f""" const directory = `{directory(groups)}`
 top.innerHTML=brand+`<nav class="direct" aria-label="Primary">{links(primary)}</nav>
 <a class="switch-site" href="{switch[0]}">{switch[1]}</a>
 """+text[text.index('<button id="site-menu"'):]
    note='Aquitaine · Team preview · Illustrative research <a href="identity.html">Identity study</a>' if regional else 'Earth Voice · Initiative preview · <a href="get-involved.html">Contact the team</a>'
    text=text[:text.index(' foot.innerHTML=')]+f""" foot.innerHTML=directory+'<div class="endnote">{note}</div>'
 """+text[text.index("foot.querySelector('.endnote')"):]
    if regional:
        text=text.replace('top.innerHTML=brand+',"""top.innerHTML=brand.replace('</a>','<b class="region-label">Aquitaine</b></a>')+""")
        text=text.replace("!['story','index'].includes(page)","page!=='story'")
    # Use one set of primary links at every width. Keep the full site map in the footer.
    text=text.replace('${directory}', '<section>'+links(primary)+'</section>').replace('All pages','Menu')
    text=text[:text.index(' const type=document')]+""" 
 const desktop=matchMedia('(min-width:1181px)')
 desktop.addEventListener('change',()=>expand(false))
 if(document.body.classList.contains('global') && ['ngo','residents','researchers','funders','investors','business','authorities','staff'].includes(page)){
   Array.from(top.querySelectorAll('a')).filter(a=>a.getAttribute('href')==='people.html').forEach(a=>a.setAttribute('aria-current','location'))
 }
})()"""
    return text

write(aq/'shell.js',shell(True))
write(site/'shell.js',shell(False))
# The original, complete homepage remains at story.html. Lead the pilot with the assessment.
pilot=read(source/'pilot.html')
pilot=pilot.replace('A global ambition begins in <em>one region.</em>', 'Aquitaine <em>Outlook.</em>')
pilot=pilot.replace('Read the report →','Read the assessment →').replace('<a href="#chapters">Browse the story ↓</a>', '<a href="outlook.html#links">How systems connect →</a><a href="#chapters">Story chapters ↓</a>')
pilot=pilot.replace('<a href="#chapters">Story chapters ↓</a>','')
pilot=re.sub('<p>To see how the pilot.*?</a>', '', pilot)
pilot=re.sub('<section id="chapters".*?</section>', '',pilot,flags=re.S)
pilot=pilot.replace('Read the assessment →','Read the report →').replace('pillars','assessments')
write(aq/'index.html',pilot)
write(aq/'pilot.html',pilot)
write(aq/'navigation.css',read(source/'navigation.css')+'\n'+read(templates/'switch.css'))
write(site/'global.css',read(templates/'global.css'))
write(site/'global.js',read(templates/'global.js'))

def drawing(name):
    s=read(source/(name+'.html'))
    svg=re.search(r'<figure class="drawing".*?</svg>',s,re.S).group()
    return svg+'</figure>'

def lead(label,heading,copy,art):
    return f'<section class="g-pad g-split g-lead"><div><small>{label}</small><h1>{heading}</h1><p>{copy}</p></div>{drawing(art)}</section>'

def example(headline,copy,path,action):
    return f'''<section class="g-pad pilot-photo"><small>Inside the Aquitaine pilot · Illustrative research</small>
<h2>{headline}</h2><p>{copy}</p><a class="btn" href="aquitaine/{path}">{action} ↗</a></section>'''

def thirds(items):
    return '<div class="thirds">'+''.join(f'<article><small>0{i}</small><h3>{name}</h3><p>{copy}</p></article>' for i,(name,copy) in enumerate(items,1))+'</div>'

def page(name,title,body):
    home=name=='index'
    scripts='<script defer src="aquitaine/opening.js"></script>' if home else ''
    credits='<a id="wide">Audenge © IGN ↗</a><a id="detail">Arcachon Bay © IGN ↗</a>' if home else '<a href="index.html#credits">Image credits</a>'
    styles=''.join(f'<link rel="stylesheet" href="aquitaine/{sheet}.css">' for sheet in ['home','story','listening','family','illustration','navigation'])
    write(site/(name+'.html'),f'''<!doctype html>
<html lang="en" data-type="hybrid"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · Earth Voice</title>
{styles}<link rel="stylesheet" href="global.css">
<script defer src="aquitaine/pulse.js"></script><script defer src="shell.js"></script>
<script defer src="aquitaine/illustration.js"></script>{scripts}<script defer src="global.js"></script></head>
<body id="top" class="global {'initiative' if home else 'global-page'}"><a class="skip" href="#main">Skip to content</a>
<header></header><main id="main">{body}</main><footer id="credits">{credits}</footer></body></html>''')

cards=''.join(f'<a href="{slug}.html"><h3>{row[0]}</h3><p>{row[2]}</p><b>{row[9]} →</b></a>' for slug,row in roles.items())
rolegrid=f'<section class="g-pad" id="roles"><small>Find your role</small><h2>Every place has people<br><em>who know it.</em></h2><div class="role-list">{cards}</div></section>'
original=read(source/'index.html')
opening=original[original.index('<div id="overture"'):original.index('<section id="ambition"')].replace('href="assets/','href="aquitaine/assets/')
opening=opening.replace('href="#roles"','href="people.html"').replace('Earth Voice brings scientific evidence and local knowledge together in regional assessments. We want decisions about a place to reflect what’s happening to nature there.', 'Earth Voice brings scientific evidence and local knowledge together to understand what’s changing, what’s at risk and where to act first.')
opening='<div id="progress"></div>'+opening+'</div>'
page('index','Giving nature a voice',template('home.html',opening=opening,roles=rolegrid,story=drawing('story')))
page('people','Find your role',lead('Who it’s for','What brings <em>you here?</em>','You might be checking a change on your doorstep, planning a study or deciding what to fund. Find a question like yours, see how Earth Voice could help and try an example in our first region.','participate')+rolegrid)
for slug,(name,art,title,copy,case,steps,action,path,context,invitation) in roles.items():
    extra=template('ngo.html') if slug=='ngo' else ''
    if slug in ('business','investors','funders'):
        bridge=('nostos.html','Explore advisory examples')
    elif slug=='staff':
        bridge=('initiative.html#independence','Review editorial safeguards')
    else:
        bridge=('forum.html','Compare observations in the Forum')
    cta=links([bridge,('get-involved.html','Start a conversation'),('people.html','Other perspectives')])
    page(slug,name,lead(name,title,copy,art)+f'''
<aside class="g-pad night situation"><small>In practice</small><p>{case}</p></aside>
<section class="g-pad"><small>How Earth Voice could help</small>{thirds(steps)}<div class="routes">{cta}</div></section>'''+extra+
    example('Try it in <em>Aquitaine.</em>',context,path,action))

page('forum','The Forum',template('forum.html',
    lead=lead('Earth Voice Forum · In development','One question.<br><em>Many ways of knowing.</em>','A local group has years of observations. A scientist has a method for comparing them. The Forum would help them find one another, share the work on their own terms and identify what deserves a closer look.','participate'),
    example=example('When the water stops, <em>what survives?</em>','See how people with different knowledge could investigate a stream together. Try the Circle walkthrough or explore the directory of local organisations.','forum.html','Enter the pilot Forum')))
page('nostos','Nostos Collective',template('nostos.html',lead='<section class="g-pad advisory"><small>Independent advisory practice · Proposal</small><h1>Nostos <em>Collective</em></h1><p>Nostos is a proposed independent consultancy for organisations making decisions about nature. Its team would work with you to assess risks, design projects and decide what to measure after you invest.</p><a class="btn" href="#work">Explore the work ↓</a></section>'))


page('systems','How systems connect',template('systems.html',example=example('See the connections in <em>Aquitaine.</em>','Choose an environmental field to explore the proposed links, their evidence and what would make each one stronger.','outlook.html#links','Open the connections explorer')))
team=read(source/'about.html').split('id="team">',1)[1].split('</section>',1)[0]
page('initiative','Why Earth Voice',lead('The initiative','A world that listens <em>to nature.</em>','A town restores a wetland. Five years later, did the birds return? Can families still reach the water? Someone needs to go back and ask. Earth Voice aims to make that return visit part of how decisions are made.','about')+'''
<section class="g-pad night"><small>Our ambition</small><h2>From one region <em>to many.</em></h2>
<p>Measurements, local records and lived experience often sit in separate places. We want to bring them into a shared account of each region that people can question, revisit and learn from.</p>
<p>First, test whether local review changes an assessment. Next, compare the cost and usefulness of repeating the work in a different landscape. Over time, build a common standard for comparing evidence without losing what makes each place different.</p>
<div class="routes"><a href="index-method.html">Explore the method →</a><a href="regions.html">Where we’re starting →</a></div></section>
<section id="independence" class="g-pad"><small>Independence</small><h2>Who decides <em>what gets published?</em></h2><p>We propose that Earth Voice editors retain responsibility for the findings. Local contributors could challenge interpretations and independent scientists would review the reasoning. An editor should explain what changed, what stayed the same and why.</p>
<p>Funding can determine how much work is possible. Sponsors and advisory clients should have no vote on ratings or release. Any conflict of interest should be disclosed and reviewed independently.</p><a href="nostos.html">How this applies to Nostos →</a></section>
<section class="g-pad tint" id="team">'''+team+'''<p><a href="get-involved.html">Talk to the team →</a></p></section>''')
page('index-method','The Index',lead('Earth Voice Index','How do you listen to <em>an entire region?</em>','A single score can hide what matters. We’re testing a regional assessment that keeps different pressures visible, shows how they may interact and explains which conclusions are uncertain.','method')+'''
<section class="g-pad night"><small>How an assessment takes shape</small>'''+thirds([
('Gather records','Start with a place and a question. Record sources, dates, geography and limitations. AI can help organise published material and draft comparisons.'),
('Challenge a finding','Local groups can flag missing observations. Scientific reviewers test other explanations. People remain responsible for the published judgments.'),
('Go back','Name the evidence that could change the finding. Set a date to return, then publish the differences between editions.')])+'''
<div class="routes"><a href="systems.html">Follow a connection →</a><a href="forum.html">How a Circle works →</a></div></section>
<section class="g-pad"><small>Reading an outlook</small><h2>One water shortage.<br><em>Three questions.</em></h2><p>Imagine a village planning for another dry summer. Here’s how to read its assessment.</p>
<div class="lenses">
<article><svg viewBox="0 0 100 50" aria-hidden="true"><path d="M8 46a42 42 0 0 1 84 0" stroke-dasharray="30 4"/><path d="M50 46L75 24"/><circle cx="50" cy="46" r="3"/></svg><h3>Concern</h3><p>How serious is the risk of harm over the coming year?</p><b>High</b><p>Several households depend on a well that nearly ran dry last summer.</p></article>
<article><svg viewBox="0 0 100 50" aria-hidden="true"><path d="M4 42L27 28L46 33L68 17H92M80 5l12 12-12 12"/></svg><h3>Outlook</h3><p>What level of concern do we expect at the next assessment?</p><b>Likely to stay high</b><p>The alternative supply will take two more summers to complete.</p></article>
<article><svg viewBox="0 0 100 50" aria-hidden="true"><path d="M10 46V35H26V46ZM40 46V21H56V46ZM70 46V5H86V46Z" stroke-dasharray="4 4"/><path d="M10 46V35H26V46Z"/></svg><h3>Confidence</h3><p>How firmly do the records support that judgment?</p><b>Low</b><p>Only one well has a complete record. Nearby wells may behave differently.</p></article>
</div><div class="lesson"><small>Illustrative case · Water supply</small><p>High concern can go hand in hand with low confidence. Here, the next step is to check nearby wells before drawing a conclusion about the whole area.</p></div>
<a href="initiative.html#independence">Who makes the judgment? →</a></section>'''+example('Read a <em>regional assessment.</em>','The pilot tests nine fields, including climate, water, living systems and people’s access to nature. Each assessment links to its sources.','outlook.html','Open the full report'))
page('regions','Regional outlooks',lead('Regional outlooks','Every region starts <em>with a question.</em>','Our first pilot asks whether local records can change an assessment of a larger landscape. Further regions will depend on what we learn, local partners and funding.','map')+
example('Aquitaine, <em>southwest France.</em>','Follow the story of a stream, explore nine draft assessments and meet the organisations whose published work may help answer the next question.','index.html','Enter the first regional edition')+
'<section class="g-pad"><h2>Could your region be next?</h2><p>Tell us about the place, the organisations already observing it and a decision that needs better evidence.</p><a href="get-involved.html">Propose a conversation →</a></section>')
page('get-involved','Get involved',lead('Get involved','What place <em>brings you here?</em>','Start with a question, a public record or a decision you’re working towards. Leave out sensitive locations and private records. The team can discuss permissions before you share more.','edition')+
'<section class="g-pad night"><small>Contact the founding team</small><h2>Start a conversation.</h2><p>Choose a subject to open an email draft. Nothing is submitted through this site.</p><div class="contact-list">'+
links([('mailto:contact@earthvoiceindex.org?subject='+quote(label),label+' ↗') for label in ['Propose a region','Challenge a finding','Suggest a Forum Circle','Support independent research','Discuss a Nostos engagement']])+
'</div><p>contact@earthvoiceindex.org</p></section>'+rolegrid)

