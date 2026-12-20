"""Build Earth Voice V5 (Rodolphe's five-item architecture) on the V4 design system.

Content lives in _v5/content.py. The same content renders the website (earth-voice-v5/) and the
shared content document (_v5/earth-voice-v5-content.html, uploaded to Google Docs for review).
Run after build_v4.py: V5 reuses V4's Aquitaine regional site and its stylesheets.
"""
from pathlib import Path
from shutil import copytree, rmtree
from html import escape
from urllib.parse import quote
import json, re, runpy

root = Path(__file__).resolve().parent
v3, v4, site = root/'earth-voice-v3', root/'earth-voice-v4', root/'earth-voice-v5'
src = root/'_v5'
c = runpy.run_path(str(src/'content.py'))
PAGES, NAV = c['PAGES'], c['NAV']
STATUS = {'live': 'Live', 'progress': 'In progress', 'planned': 'Planned'}

def read(p): return p.read_text(encoding='utf8')
def write(p, s): p.write_text(s, encoding='utf8')

if site.exists(): rmtree(site)
copytree(v4/'aquitaine', site/'aquitaine')

# Regional site: drop the Nostos link.
aq_shell = read(site/'aquitaine'/'shell.js')
aq_shell = aq_shell.replace('<a href="../nostos.html">Nostos Collective ↗</a>', '')
write(site/'aquitaine'/'shell.js', aq_shell)

def chip(status):
    return f'<span class="status {status}">{STATUS[status]}</span>' if status else ''

def links(items): return ''.join(f'<a href="{h}">{l}</a>' for h, l in items)

nav = [(slug+'.html', label) for slug, label in NAV]
footer_groups = {
    'Earth Voice': [('index.html', 'Home'), *nav],
    'The Index': [('index-hub.html#pillars', 'Nine pillars'), ('index-hub.html#poc', 'Proof of Concept'), ('aquitaine/index.html', 'Aquitaine pilot ↗'), ('index-hub.html#annual-report', 'Annual report')],
    'Take part': [('join.html#forum', 'Join the Forum'), ('join.html#member', 'Become a member'), ('join.html#sponsor', 'Become a sponsor'), ('join.html#contact', 'Contact')],
    'More': [('news.html', 'News and events'), ('faq.html', 'FAQ'), ('mailto:contact@earthvoiceindex.org?subject=Newsletter', 'Newsletter ↗'), ('legal.html', 'Legal and privacy')],
}
directory = ''.join(f'<section><small>{g}</small>{links(items)}</section>' for g, items in footer_groups.items())

shell = read(v4/'shell.js')
shell = re.sub(r' const directory = `.*?`\n', lambda m: f' const directory = `{directory}`\n', shell, flags=re.S)
shell = re.sub(r'<nav class="direct" aria-label="Primary">.*?</nav>', lambda m: f'<nav class="direct" aria-label="Primary">{links(nav)}</nav>', shell)
shell = re.sub(r'<nav id="directory-nav" aria-label="Menu" hidden>.*?</nav>', lambda m: f'<nav id="directory-nav" aria-label="Menu" hidden><section>{links(nav)}</section></nav>', shell)
shell = shell.replace('<a class="switch-site" href="aquitaine/index.html">Aquitaine ↗</a>',
                      '<span class="lang" aria-label="Language"><b>EN</b><span title="French version in preparation">FR</span></span><a class="switch-site" href="aquitaine/index.html">Aquitaine ↗</a>')
endnote = f'Earth Voice · {c["TAGLINE"]} · V5 team preview · <a href="join.html#contact">Contact</a>'
shell = re.sub(r"foot\.innerHTML=directory\+'<div class=\"endnote\">.*?</div>'",
               lambda m: "foot.innerHTML=directory+'<div class=\"endnote\">" + endnote.replace('"', '\\"') + "</div>'", shell)
shell = re.sub(r"\n if\(document\.body\.classList\.contains\('global'\).*?\n \}", '', shell, flags=re.S)
write(site/'shell.js', shell)
for f in ('global.css', 'global.js'): write(site/f, read(v4/f))
for f in ('v5.css', 'v5.js'): write(site/f, read(src/f))

# ---- Illustrations: the field-guide line drawings ----
def drawing(name, mini=False):
    own = src/'art'/(name+'.svg')
    if own.exists():
        svg = re.sub(r'<style>.*?</style>', '', read(own), flags=re.S)
        svg = re.sub(r'<svg[^>]*?(viewBox="[^"]*")[^>]*?(aria-label="[^"]*")?>', lambda m: f'<svg {m.group(1)} role="img" {m.group(2) or ""}>', svg, count=1)
        fig = f'<figure class="drawing" data-plate="{name}">{svg}'
    else:
        fig = re.search(r'<figure class="drawing".*?</svg>', read(v3/(name+'.html')), re.S).group()
    if mini:
        fig = fig.replace('class="drawing"', 'class="drawing mini" aria-hidden="true"', 1)
        fig = re.sub(r'\sid="[^"]*"', '', fig)          # no duplicate ids when a plate repeats
        fig = re.sub(r'\sclip-path="[^"]*"', '', fig)
    return fig+'</figure>'

GLYPHS = {
    'climate': '<path d="M6 34h36M14 34a10 10 0 0 1 20 0M24 16v-6M11.5 21.5l-4-4M36.5 21.5l4-4"/><circle class="seed" cx="24" cy="34" r="2.4"/>',
    'air': '<path d="M5 15q6-6 12 0t12 0 12 0M7 24q6-6 12 0t12 0 10 0M5 33q6-6 12 0t12 0 12 0"/><circle class="seed" cx="29" cy="24" r="2.4"/>',
    'water': '<path d="M24 6c7 9 11 14.500 11 21a11 11 0 0 1-22 0c0-6.500 4-12 11-21zM17 29q3.500-3 7 0t7 0"/><circle class="seed" cx="24" cy="19" r="2.4"/>',
    'soil': '<path d="M5 27h38M5 34q9.500-4 19 0t19 0M5 41h38M24 27v-10M24 21c-5 0-8-3-8-7 5 0 8 3 8 7zM24 17c0-4 3-7 8-7 0 4-3 7-8 7z"/><circle class="seed" cx="24" cy="27" r="2.4"/>',
    'living': '<path d="M9 40C8 21 20 9 40 8c0 19-11 31-31 32zM9 40L31 18M17 32h9M23 26h8"/><circle class="seed" cx="9" cy="40" r="2.4"/>',
    'chemical': '<path d="M24 6l15 9v18l-15 9-15-9V15zM24 15v9l8 4.500M24 24l-8 4.500"/><circle class="seed" cx="24" cy="24" r="2.400"/>',
    'marine': '<path d="M4 13q5-5 10 0t10 0 10 0 10 0M10 31c7-8 17-8 24 0-7 8-17 8-24 0zM34 31l8-6v12zM4 43q5-5 10 0t10 0 10 0 10 0"/><circle class="seed" cx="17" cy="30" r="2.2"/>',
    'governance': '<path d="M7 19L24 8l17 11zM11 19v17M19.500 19v17M28.500 19v17M37 19v17M6 40h36"/><circle class="seed" cx="24" cy="14.500" r="2.200"/>',
    'relational': '<circle cx="17" cy="24" r="11"/><circle cx="31" cy="24" r="11"/><circle class="seed" cx="24" cy="24" r="2.400"/>',
}
def glyph(key): return f'<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true">{GLYPHS[key]}</svg>'

def paras(body): return ''.join(f'<p>{p}</p>' for p in body or [])
def head(s):
    return f'<small>{s["label"]}{" " + chip(s["status"]) if s.get("status") else ""}</small>' if s.get('label') else ''
def btn(cta, cls='btn'):
    return f'<a class="{cls}" href="{cta[0]}">{cta[1]}</a>' if cta else ''
def routes(s):
    return f'<div class="routes">{links(s["routes"])}</div>' if s.get('routes') else ''
def fine(s):
    return f'<p class="fine">{s["fine"]}</p>' if s.get('fine') else ''
def third_cells(items):
    cells = ''
    for i, (name, copy, href, action) in enumerate(items, 1):
        inner = f'<small>0{i}</small><h3>{name}</h3><p>{copy}</p>'+(f'<b>{action} →</b>' if action else '')
        cells += f'<a href="{href}">{inner}</a>' if href else f'<article>{inner}</article>'
    return f'<div class="thirds n{len(items)}">{cells}</div>'

def render(s, home=False):
    t, sid = s['type'], (f' id="{s["id"]}"' if s.get('id') else '')
    night = ' night' if s.get('night') else ''
    if t == 'hero':
        original = read(v3/'index.html')
        opening = original[original.index('<div id="overture"'):original.index('<section id="ambition"')].replace('href="assets/', 'href="aquitaine/assets/')
        opening = re.sub(r'<h1>.*?</h1>', f'<h1 class="statement">{s["heading"]}</h1>', opening, flags=re.S)
        opening = re.sub(r'<small>.*?</small>', f'<small>{s["label"]}</small>', opening, count=1, flags=re.S)
        opening = re.sub(r'(</h1>)\s*<p>.*?</p>', lambda m: m.group(1)+paras(s['body']), opening, count=1, flags=re.S)
        actions = (f'<div class="opening-actions"><div class="pair">{btn(s["cta"])}<a class="second" href="{s["secondary"][0]}">{s["secondary"][1]} →</a></div>'
                   f'<a class="journey" href="#memory"><span>↓</span> {s["cue"]}</a></div>')
        opening = re.sub(r'<div class="opening-actions">.*?</div>', lambda m: actions, opening, flags=re.S)
        return '<div id="progress"></div>'+opening          # the overture is closed by the memory section
    if t == 'memory':
        return (f'<div class="flightgap" aria-hidden="true"></div><section id="memory"><div><small>{s["label"]}</small><h2>{s["heading"]}</h2>'
                f'{paras(s["body"])}<p class="mapnote">{s["fine"]}</p></div></section></div>')
    if t == 'lead':
        return f'<section class="g-pad g-split g-lead"{sid}><div>{head(s)}<h1>{s["heading"]}</h1>{paras(s["body"])}</div>{drawing(s["art"])}</section>'
    if t == 'center':
        cta = btn(s.get('cta'), 'line' if s.get('quiet') else 'btn')
        return f'<section class="g-pad g-center pause-band"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}{cta}{routes(s)}</section>'
    if t == 'split':
        thirds = third_cells(s['thirds']) if s.get('thirds') else ''
        return (f'<section class="g-pad split-band{night}"{sid}><div class="g-split"><div>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}'
                f'{btn(s.get("cta")) if not thirds else ""}</div>{drawing(s["art"])}</div>{thirds}{btn(s.get("cta")) if thirds else ""}</section>')
    if t == 'image':
        return f'<figure class="pan"><img src="{s["src"]}" alt="{s["alt"]}" loading="lazy"><figcaption>{s["caption"]}</figcaption></figure>'
    if t == 'figure':
        return (f'<section class="g-pad figure-band"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="columns">{paras(s["body"])}</div></section>'
                f'<figure class="pan plate-wide"><img src="{s["src"]}" alt="{s["alt"]}" loading="lazy"><figcaption>{s["caption"]}<span>{s["fine"]}</span></figcaption></figure>')
    if t == 'water':
        fallback = ''.join(f'<li>{n} at {place}: {d} days below the threshold</li>' for n, place, d in s['readings'])
        data = escape(json.dumps(s['readings'], ensure_ascii=False), quote=True)
        return (f'<section class="g-pad night"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}'
                f'<div id="threads" data-readings="{data}"><ul>{fallback}</ul></div>{fine(s)}'
                f'<div class="split takeaway"><h3>{s["takeaway"][0]}</h3><p>{s["takeaway"][1]}</p></div></section>')
    if t == 'aside':
        return f'<aside class="g-pad night situation"><small>{s["label"]}</small><p>{s["quote"]}</p></aside>'
    if t == 'statement':
        figs = ''
        if s.get('figures'):
            figs = '<div class="figures">'+''.join(f'<span><b>{n}</b>{l}</span>' for n, l in s['figures'])+'</div>'
        tone = night or (' tint' if s.get('tint') else '')
        return f'<section class="g-pad{tone}"{sid}>{head(s)}<h2>{s["heading"]}</h2>{figs}{paras(s["body"])}{btn(s.get("cta"))}{routes(s)}</section>'
    if t == 'thirds':
        tone = night or ('' if s.get('plain') else ' tint')
        return (f'<section class="g-pad{tone}"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s.get("body"))}{third_cells(s["items"])}'
                f'{paras(s.get("after"))}{routes(s)}</section>')
    if t == 'doors':
        cells = ''.join(f'<a href="{h}">{drawing(art, True)}<h3>{n}</h3><p class="ask">{q}</p><p>{p}</p><b>{a} →</b></a>' for n, q, p, h, a, art in s['items'])
        return f'<section class="g-pad doors"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="door-list">{cells}</div></section>'
    if t == 'story':
        second = f'<a class="second" href="{s["secondary"][0]}">{s["secondary"][1]} →</a>' if s.get('secondary') else ''
        return f'<section class="g-pad pilot-photo"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}<div class="pair">{btn(s["cta"])}{second}</div></section>'
    if t == 'status':
        rows = ''.join(f'<li><span>{n}</span><p>{d}</p>{chip(st)}</li>' for n, d, st in s['items'])
        return f'<section class="g-pad night status-band"{sid}>{head(s)}<h2>{s["heading"]}</h2><ul>{rows}</ul></section>'
    if t == 'news':
        rows = ''.join(f'<article><small>{d}</small><h3>{h}</h3><p>{p}</p></article>' for d, h, p in s['items'])
        more = '' if not home else '<a href="news.html">All news and events →</a>'
        return f'<section class="g-pad news"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="news-list">{rows}</div>{more}</section>'
    if t == 'cards':
        cells = ''.join(f'<article><h3>{n}{" " + chip(st) if st else ""}</h3><p>{p}</p></article>' for n, p, st in s['items'])
        tone = '' if s.get('paper') else ' tint'
        return f'<section class="g-pad{tone}"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s.get("body"))}<div class="card-grid">{cells}</div>{btn(s.get("cta"))}</section>'
    if t == 'pillars':
        cells = ''.join(f'<li>{glyph(g)}<b>{k}</b><h3>{n}</h3><p>{line}</p></li>' for k, n, line, g in s['items'])
        return f'<section class="g-pad night"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}<ol class="pillar-grid">{cells}</ol></section>'
    if t == 'layers':
        cells = ''.join(f'<li><small>Layer {i}</small><h3>{n}</h3><p>{p}</p></li>' for i, (n, p) in enumerate(s['items'], 1))
        return (f'<section class="g-pad tint"{sid}>{head(s)}<h2>{s["heading"]}</h2><ol class="layer-flow">{cells}</ol>'
                f'<p class="oversight">{s["oversight"]}</p></section>')
    if t == 'usecases':
        cells = ''.join(f'<article id="{k}">{drawing(art, True)}<div><h3>{n}</h3><p class="ask">{q}</p>'
                        f'<dl><dt>The need</dt><dd>{need}</dd><dt>How Earth Voice can help</dt><dd>{helps}</dd></dl>'
                        f'<a href="join.html#contact">Request a conversation →</a></div></article>' for k, n, q, need, helps, art in s['items'])
        return f'<section class="g-pad"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="usecase-list">{cells}</div>{fine(s)}</section>'
    if t == 'team':
        cells = ''.join(f'<article><h3>{n}</h3><small>{r}</small><p>{b}</p></article>' for n, r, b in s['items'])
        return f'<section class="g-pad tint"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="team-grid">{cells}</div></section>'
    if t == 'faq':
        cells = ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in s['items'])
        return f'<section class="g-pad"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="faq-list">{cells}</div></section>'
    if t == 'contact':
        cells = links([(f'mailto:contact@earthvoiceindex.org?subject={quote(subj)}', f'{label} ↗') for label, subj in s['items']])
        return f'<section class="g-pad night"{sid}>{head(s)}<h2>{s["heading"]}</h2><p>Choose a subject to open an email draft. Nothing is submitted through this site.</p><div class="contact-list">{cells}</div>{paras(s["body"])}</section>'
    raise ValueError(t)

def page(slug, p):
    home = slug == 'index'
    body = ''.join(render(s, home) for s in p['sections'])
    assert body.count('<div id="overture"') == body.count('<section id="memory">'), 'a hero needs its memory section'
    styles = ''.join(f'<link rel="stylesheet" href="aquitaine/{sheet}.css">' for sheet in ['home', 'story', 'listening', 'family', 'illustration', 'navigation'])
    credits = '<a id="wide">Audenge © IGN ↗</a><a id="detail">Arcachon Bay © IGN ↗</a>' if home else '<a href="index.html#credits">Image credits</a>'
    title = 'Earth Voice · ' + c['TAGLINE'] if home else p['title'] + ' · Earth Voice'
    write(site/(slug+'.html'), f'''<!doctype html>
<html lang="en" data-type="hybrid"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title>
<meta name="description" content="{escape(c["DESCRIPTION"])}. {escape(c["TAGLINE"])}.">
{styles}<link rel="stylesheet" href="global.css"><link rel="stylesheet" href="v5.css">
<script defer src="aquitaine/pulse.js"></script><script defer src="shell.js"></script>
<script defer src="aquitaine/illustration.js"></script><script defer src="global.js"></script><script defer src="v5.js"></script></head>
<body id="top" class="global v5 {'initiative' if home else 'global-page'}"><a class="skip" href="#main">Skip to content</a>
<header></header><main id="main">{body}</main><footer id="credits">{credits}</footer></body></html>''')

for slug, p in PAGES.items():
    page(slug, p)

# ---- Shared content document (uploaded to Google Docs) ----
def plain(s): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s.replace('&nbsp;', ' '))).strip()
def e(s): return escape(plain(str(s)))

def doc_items(s):
    t = s['type']
    for it in s.get('items') or []:
        if t == 'thirds': yield f'<b>{e(it[0])}</b>: {e(it[1])}' + (f' (link: {e(it[3])})' if it[3] else '')
        elif t == 'doors': yield f'<b>{e(it[0])}</b>. Question: {e(it[1])} Text: {e(it[2])} (button: {e(it[4])})'
        elif t == 'usecases': yield f'<b>{e(it[1])}</b>. Question: {e(it[2])} The need: {e(it[3])} How Earth Voice can help: {e(it[4])}'
        elif t == 'status': yield f'<b>{e(it[0])}</b> [{STATUS[it[2]]}]: {e(it[1])}'
        elif t == 'news': yield f'<b>{e(it[0])} · {e(it[1])}</b>: {e(it[2])}'
        elif t == 'team': yield f'<b>{e(it[0])}</b>, {e(it[1])}. {e(it[2])}'
        elif t == 'contact': yield f'Email subject: {e(it[0])}'
        elif t == 'cards': yield f'<b>{e(it[0])}</b>' + (f' [{STATUS[it[2]]}]' if it[2] else '') + f': {e(it[1])}'
        elif t == 'pillars': yield f'<b>{e(it[0])} · {e(it[1])}</b>: {e(it[2])}'
        else: yield ': '.join(e(x) for x in it if x)

def doc_section(s):
    out = []
    label = plain(s.get('label') or s['type'].title())
    st = f' [{STATUS[s["status"]]}]' if s.get('status') else ''
    out.append(f'<h3>{escape(label)}{st}</h3>')
    if s.get('heading'): out.append(f'<p><b>Heading:</b> {e(s["heading"])}</p>')
    if s.get('figures'): out.append('<p><b>Key figures:</b> ' + ' · '.join(f'{e(n)} {e(l)}' for n, l in s['figures']) + '</p>')
    for b in s.get('body') or []: out.append(f'<p>{e(b)}</p>')
    if s.get('quote'): out.append(f'<p>{e(s["quote"])}</p>')
    if s.get('readings'): out.append('<ul>' + ''.join(f'<li>{e(n)} at {e(pl)}: {d} days below the threshold</li>' for n, pl, d in s['readings']) + '</ul>')
    items = list(doc_items(s))
    if items: out.append('<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>')
    if s.get('thirds'):
        out.append('<ul>' + ''.join(f'<li><b>{e(a)}</b>: {e(b)}' + (f' (link: {e(d)})' if d else '') + '</li>' for a, b, _, d in s['thirds']) + '</ul>')
    if s.get('oversight'): out.append(f'<p>{e(s["oversight"])}</p>')
    if s.get('takeaway'): out.append(f'<p><b>{e(s["takeaway"][0])}</b> {e(s["takeaway"][1])}</p>')
    for b in s.get('after') or []: out.append(f'<p>{e(b)}</p>')
    if s.get('caption'): out.append(f'<p><i>Image caption: {e(s["caption"])}</i></p>')
    if s.get('fine'): out.append(f'<p><i>Small print: {e(s["fine"])}</i></p>')
    if s.get('art'): out.append(f'<p><i>Illustration: field-guide line drawing “{e(s["art"])}”.</i></p>')
    if s.get('src'): out.append(f'<p><i>Image: {e(s["alt"])}.</i></p>')
    for key in ('cta', 'secondary'):
        if s.get(key): out.append(f'<p><i>Button: {e(s[key][1])}</i></p>')
    if s.get('cue'): out.append(f'<p><i>Scroll cue: {e(s["cue"])}</i></p>')
    for _, l in s.get('routes') or []: out.append(f'<p><i>Link: {e(l)}</i></p>')
    if s.get('note'): out.append(f'<p style="color:#9d4021"><i>Note for the team: {escape(s["note"])}</i></p>')
    return ''.join(out)

doc = ['<html><head><meta charset="utf-8"><title>Earth Voice website V5: content for review</title></head><body>',
       '<h1>Earth Voice website V5: content for review</h1>',
       '<p><i>Draft for team feedback · 19 December 2026, second pass. Comment directly in this document. The structure follows Rodolphe’s “Public website: architecture and page briefs” (v2). Wording draws on the Methodology Source of Truth (Sept 2026), the Investor FAQ (Sept 2026), the team workshop material and the V1 and V4 site drafts. Notes in orange are questions for the team and will not appear on the site.</i></p>',
       '<h2>What changed in this pass</h2><ul>'] + [f'<li>{escape(x)}</li>' for x in c['CHANGES']] + ['</ul>',
       '<h2>Decisions applied in this version</h2><ul>'] + [f'<li><b>{escape(a)}</b>: {escape(b)}</li>' for a, b in c['DECISIONS']] + ['</ul>',
       f'<p><b>Main description:</b> {escape(c["DESCRIPTION"])}<br><b>Tagline:</b> {escape(c["TAGLINE"])} (option B; option A remains open)</p>']
for slug, p in PAGES.items():
    kind = 'Footer page' if p.get('footer') else ('Landing page' if slug == 'index' else f'Menu: {p["menu"]}')
    doc.append(f'<h2>{escape(p["title"])} <span style="font-weight:normal">({kind} · {escape(p["question"])})</span></h2>')
    doc.append(f'<p><i>Purpose: {escape(p["brief"])}</i></p>')
    doc.extend(doc_section(s) for s in p['sections'])
doc.append('<h2>Glossary</h2><ul>' + ''.join(f'<li><b>{escape(a)}</b>: {escape(b)}</li>' for a, b in c['GLOSSARY']) + '</ul>')
doc.append('<h2>Wording rules</h2><ul><li>IPBES and the TNFD “highlighted the need” for local knowledge; never write that they recommend or endorse Earth Voice.</li><li>Present early-signal examples as historical illustrations; the hypothesis is validated during the Proof of Concept.</li><li>State the independence rule wherever sponsorship is mentioned.</li><li>Label Aquitaine results as illustrative and pending scientific validation.</li><li>Do not name prospective sponsors or partners before disclosure is approved.</li><li>Write “nature-related risks” and “nature-risk management”.</li></ul>')
doc.append('</body></html>')
write(src/'earth-voice-v5-content.html', ''.join(doc))
print('built', sorted(p.name for p in site.glob('*.html')))
