"""Build Earth Voice V6 on V5's design (same structure, new content after the December review).

Content lives in _v6/content.py. The same content renders the website (earth-voice-v6/) and the
shared content document (_v6/earth-voice-v6-content.html, uploaded to Google Docs for review).
Run after build_v4.py: V6 reuses V4's Aquitaine regional site and its stylesheets.
"""
from pathlib import Path
from shutil import copy2, copytree, rmtree
from html import escape
from urllib.parse import quote
import json, re, runpy

root = Path(__file__).resolve().parent
v3, v4, site = root/'earth-voice-v3', root/'earth-voice-v4', root/'earth-voice-v6'
src = root/'_v6'
c = runpy.run_path(str(src/'content.py'))
PAGES, NAV = c['PAGES'], c['NAV']
STATUS = {'live': 'Live', 'progress': 'In progress', 'planned': 'Planned'}

def read(p): return p.read_text(encoding='utf8')
def write(p, s): p.write_text(s, encoding='utf8')

if site.exists(): rmtree(site)
copytree(v4/'aquitaine', site/'aquitaine')
copytree(src/'brand', site/'brand')   # brand guidelines: a standalone page with its own styles

# Lighter images: the photographs and painted plates are served as WebP (made from the originals
# with `ffmpeg -c:v libwebp -quality 72` for photographs and 58 for plates, kept in _v6/img).
WEBP = {'audenge.jpg': 'audenge.webp', 'channels.jpg': 'channels.webp', 'section.png': 'section.webp', 'watershed.png': 'watershed.webp'}
def webp(text):
    for old, new in WEBP.items(): text = text.replace(old, new)
    return text
for old, new in WEBP.items():
    (site/'aquitaine'/'assets'/old).unlink()
    copy2(src/'img'/new, site/'aquitaine'/'assets'/new)
for f in (site/'aquitaine').iterdir():
    if f.suffix in ('.html', '.css', '.js'): write(f, webp(read(f)))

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
    'What': [('index-hub.html', 'The Index'), ('forum.html', 'The Forum'), ('index-hub.html#poc', 'Proof of Concept'), ('aquitaine/index.html', 'Aquitaine pilot ↗'), ('index-hub.html#annual-report', 'Annual report')],
    'Take part': [('forum.html#joining', 'Join the Forum'), ('contribute.html', 'Share what you see'), ('join.html#member', 'Become a member'), ('join.html#sponsor', 'Become a sponsor'), ('join.html#contact', 'Contact')],
    'More': [('news.html', 'News and events'), ('faq.html', 'FAQ'), ('brand/index.html', 'Brand guidelines'), ('mailto:contact@earthvoiceindex.org?subject=Newsletter', 'Newsletter ↗'), ('legal.html', 'Legal and privacy')],
}
directory = ''.join(f'<section><small>{g}</small>{links(items)}</section>' for g, items in footer_groups.items())

shell = read(v4/'shell.js')
shell = re.sub(r' const directory = `.*?`\n', lambda m: f' const directory = `{directory}`\n', shell, flags=re.S)
shell = re.sub(r'<nav class="direct" aria-label="Primary">.*?</nav>', lambda m: f'<nav class="direct" aria-label="Primary">{links(nav[:-1])}</nav>', shell)
shell = re.sub(r'<nav id="directory-nav" aria-label="Menu" hidden>.*?</nav>', lambda m: f'<nav id="directory-nav" aria-label="Menu" hidden><section>{links(nav)}</section><section>{links([("forum.html", "The Forum"), ("contribute.html", "Share what you see")])}</section></nav>', shell)
shell = shell.replace('<a class="switch-site" href="aquitaine/index.html">Aquitaine ↗</a>',
                      '<span class="lang" aria-label="Language"><b>EN</b><span title="French version in preparation">FR</span></span><a class="switch-site" href="aquitaine/index.html">Aquitaine ↗</a><a class="join-btn" href="join.html">Join us</a>')
ICONS = {   # line icons in the same stroke as the pillar glyphs
    'LinkedIn': '<circle class="seed" cx="16.500" cy="15.500" r="2"/><path d="M16.500 21v12M23 33V21M23 26.500c0-7 9.500-7.500 9.500 0V33"/>',
    'Bluesky': '<path d="M24 23c-2-4.500-6.500-8.500-10-9.500-1.500 7 .500 11.500 6 11.500-4.500 1-5 5-1.500 7.500 3 2 4.800-1.500 5.500-4 .7 2.500 2.500 6 5.500 4 3.500-2.500 3-6.500-1.500-7.500 5.500 0 7.500-4.500 6-11.500-3.500 1-8 5-10 9.500z"/><circle class="seed" cx="24" cy="23" r="1.800"/>',
    'Substack': '<path d="M15.500 14.500h17M15.500 19h17M15.500 23.500h17V34L24 29l-8.500 5z"/><circle class="seed" cx="24" cy="14.500" r="1.800"/>',
}
def icon(name, url):
    svg = f'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.500"/>{ICONS[name]}</svg>'
    return f'<a href="{url}" aria-label="{name}">{svg}</a>' if url else f'<span role="img" aria-label="{name}, opening soon" title="{name}: opening soon">{svg}</span>'
soon = '' if all(u for _, u in c['SOCIAL']) else '<b>Opening soon</b>'
social = f'<div class="social">{"".join(icon(n, u) for n, u in c["SOCIAL"])}{soon}</div>'
endnote = f'Earth Voice · {c["TAGLINE"]} · V6 team preview · <a href="join.html#contact">Contact</a><span class="footprint">@@FOOTPRINT@@</span>'
shell = re.sub(r"foot\.innerHTML=directory\+'<div class=\"endnote\">.*?</div>'",
               lambda m: "foot.innerHTML=directory+'" + social.replace("'", "\\'") + "<div class=\"endnote\">" + endnote.replace('"', '\\"') + "</div>'", shell)
shell = re.sub(r"\n if\(document\.body\.classList\.contains\('global'\).*?\n \}", '', shell, flags=re.S)
write(site/'shell.js', shell)
for f in ('global.css', 'global.js'): write(site/f, webp(read(v4/f)))
for f in ('v6.css', 'v6.js'): write(site/f, read(src/f))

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
    for i, (name, copy, href, *action) in enumerate(items, 1):
        if isinstance(href, list):          # several destinations under one heading
            cells += f'<article><small>0{i}</small><h3>{name}</h3><p>{copy}</p><div class="go">'+''.join(f'<a href="{h}">{l} →</a>' for h, l in href)+'</div></article>'
            continue
        action = action[0]
        inner = f'<small>0{i}</small><h3>{name}</h3><p>{copy}</p>'+(f'<b>{action} →</b>' if action else '')
        cells += f'<a href="{href}">{inner}</a>' if href else f'<article>{inner}</article>'
    return f'<div class="thirds n{len(items)}">{cells}</div>'

def render(s, home=False):
    t, sid = s['type'], (f' id="{s["id"]}"' if s.get('id') else '')
    night = ' night' if s.get('night') else ''
    if t == 'hero':
        original = webp(read(v3/'index.html'))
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
        return f'<section class="g-pad doors"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="door-list n{len(s["items"])}">{cells}</div></section>'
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
        return f'<section class="g-pad{tone}"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s.get("body"))}<div class="card-grid">{cells}</div>{btn(s.get("cta"))}{routes(s)}</section>'
    if t == 'pillars':
        cells = ''.join(f'<li>{glyph(g)}<b>{k}</b><h3>{n}</h3><p>{line}</p></li>' for k, n, line, g in s['items'])
        return f'<section class="g-pad night"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}<ol class="pillar-grid">{cells}</ol></section>'
    if t == 'steps':
        cells = ''.join(f'<li><small>{s["step"]} {i}</small><h3>{n}</h3><p>{p}</p></li>' for i, (n, p) in enumerate(s['items'], 1))
        return (f'<section class="g-pad tint"{sid}>{head(s)}<h2>{s["heading"]}</h2><ol class="layer-flow n{len(s["items"])}">{cells}</ol>'
                f'<p class="oversight">{s["oversight"]}</p>{btn(s.get("cta"))}</section>')
    if t == 'usecases':
        cells = ''.join(f'<article id="{k}">{drawing(art, True)}<div><h3>{n}</h3><p class="ask">{q}</p>'
                        f'<dl><dt>{la}</dt><dd>{a}</dd><dt>{lb}</dt><dd>{b}</dd></dl>'
                        f'<a href="{go[0]}">{go[1]}</a></div></article>' for k, n, q, la, a, lb, b, go, art in s['items'])
        tone = ' tint' if s.get('tint') else ''
        return f'<section class="g-pad{tone}"{sid}>{head(s)}<h2>{s["heading"]}</h2><div class="usecase-list n{len(s["items"])}">{cells}</div>{fine(s)}</section>'
    if t == 'definition':
        return f'<section class="g-pad definition"{sid}>{head(s)}<p>{s["text"]}</p></section>'
    if t == 'record':
        lo, hi = s['axis']
        x = lambda y: f'{(y-lo)/(hi-lo)*100:.2f}%'
        rows = ''.join(f'<li><div><b>{n}</b><span>{who}</span></div><div class="lane"><i class="{kind}" style="left:{x(a)};width:{(b-a)/(hi-lo)*100:.2f}%"></i>'
                       f'<em class="{kind}">{txt}</em></div></li>' for n, who, a, b, txt, kind in s['rows'])
        ticks = ''.join(f'<span style="left:{x(y)}">{y}</span>' for y in (1980, 1990, 2000, 2010, 2020))
        return (f'<section class="g-pad record-band"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}'
                f'<div class="record"><ul>{rows}</ul><div class="years" aria-hidden="true">{ticks}</div>'
                f'<p class="event"><span>{s["event"][1]}, September {s["event"][0]}</span></p></div>{fine(s)}{btn(s["cta"], "line")}</section>')
    if t == 'days':
        total = s['total']
        rows = ''.join(f'<li><div><h3>{n}</h3><small>{place}</small></div><div class="track"><i style="--w:{d/total*100:.2f}%"></i></div><p><b>{d}</b> days</p></li>' for n, place, d in s['readings'])
        ticks = ''.join(f'<span style="left:{d/total*100:.2f}%">{d}</span>' for d in (0, 10, 20, 30))
        return (f'<section class="g-pad night"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}'
                f'<div class="days"><ul>{rows}</ul><div class="scale" aria-hidden="true"><div>{ticks}</div><p>days in the month</p></div></div>{fine(s)}'
                f'<div class="split takeaway"><h3>{s["takeaway"][0]}</h3><p>{s["takeaway"][1]}</p></div></section>')
    if t == 'ratio':
        top = max(v for _, v, _ in s['rows'])
        rows = ''.join(f'<li><span>{n}</span><div class="track"><i style="--w:{v/top*100:.2f}%"></i></div><b>{l}</b></li>' for n, v, l in s['rows'])
        return f'<section class="g-pad"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}<ul class="ratio">{rows}</ul>{fine(s)}</section>'
    if t == 'profile':
        lv = s['levels']
        meter = lambda v, kind: f'<td><span class="meter {kind}" aria-hidden="true">'+''.join(f'<i{" class=on" if i <= lv.index(v) else ""}></i>' for i in range(len(lv)))+f'</span>{v}</td>'
        rows = ''.join(f'<tr><th scope="row">{n}</th>{meter(a, "concern")}{meter(b, "confidence")}</tr>' for n, a, b in s['items'])
        return (f'<section class="g-pad"{sid}>{head(s)}<h2>{s["heading"]}</h2>{paras(s["body"])}<table class="profile"><thead><tr><th scope="col">Pillar</th>'
                f'<th scope="col">Concern</th><th scope="col">Confidence in the evidence</th></tr></thead><tbody>{rows}</tbody></table>{fine(s)}{btn(s["cta"], "line")}</section>')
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

def joinband():
    cells = ''.join(f'<a href="{h}"><small>{who}</small><h3>{n}</h3><p>{t}</p></a>' for who, n, t, h in c['JOINBAND'])
    return f'<section class="g-pad night joinband" aria-label="Take part"><h2>Take part.</h2><div>{cells}</div></section>'

def page(slug, p):
    home = slug == 'index'
    body = ''.join(render(s, home) for s in p['sections'])
    if slug not in ('index', 'join', 'contribute', 'legal'): body += joinband()
    ids = re.findall(r'\sid="([^"]+)"', body)
    assert len(ids) == len(set(ids)), f'{slug}: repeated ids {sorted(i for i in set(ids) if ids.count(i) > 1)}'
    assert body.count('<div id="overture"') == body.count('<section id="memory">'), 'a hero needs its memory section'
    styles = ''.join(f'<link rel="stylesheet" href="aquitaine/{sheet}.css">' for sheet in ['home', 'story', 'listening', 'family', 'illustration', 'navigation'])
    credits = '<a id="wide">Audenge © IGN ↗</a><a id="detail">Arcachon Bay © IGN ↗</a>' if home else '<a href="index.html#credits">Image credits</a>'
    title = 'Earth Voice · ' + c['TAGLINE'] if home else p['title'] + ' · Earth Voice'
    write(site/(slug+'.html'), f'''<!doctype html>
<html lang="en" data-type="hybrid"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title>
<meta name="description" content="{escape(c["DESCRIPTION"])}. {escape(c["TAGLINE"])}.">
{styles}<link rel="stylesheet" href="global.css"><link rel="stylesheet" href="v6.css">
<script defer src="aquitaine/pulse.js"></script><script defer src="shell.js"></script>
<script defer src="aquitaine/illustration.js"></script><script defer src="global.js"></script><script defer src="v6.js"></script></head>
<body id="top" class="global v5 {'initiative' if home else 'global-page'}"><a class="skip" href="#main">Skip to content</a>
<header></header><main id="main">{body}</main><footer id="credits">{credits}</footer></body></html>''')

for slug, p in PAGES.items():
    page(slug, p)

# ---- Footprint: measured, so the note in the footer stays true ----
def weight(name):
    seen, queue = set(), [site/name]
    while queue:
        f = queue.pop().resolve()
        if f in seen or not f.is_file(): continue
        seen.add(f)
        if f.suffix not in ('.html', '.css'): continue
        text = read(f)
        found = re.findall(r'url\(["\']?([^"\')#]+)', text)
        if f.suffix == '.html':
            found += re.findall(r'<(?:script|img|image)[^>]*?(?:src|href)="([^"]+)"', text) + re.findall(r'<link rel="stylesheet" href="([^"]+)"', text)
        queue += [f.parent/u for u in found if not re.match(r'\w+:', u)]
    return sum(f.stat().st_size for f in seen)
weights = {f.relative_to(site).as_posix(): weight(f.relative_to(site)) for f in sorted(site.rglob('*.html'))}
heaviest = max(weights.values())/1e6
assert heaviest < 1.2, f'the footer promises less than 1.2 MB, the heaviest page is {heaviest:.2f} MB'
write(site/'shell.js', read(site/'shell.js').replace('@@FOOTPRINT@@', 'Built to be light: under 1.2 MB a page, no video, no trackers.'))
print({k: f'{v/1e3:.0f} kB' for k, v in weights.items()})

# ---- Shared content document (uploaded to Google Docs) ----
def plain(s): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s.replace('&nbsp;', ' '))).strip()
def e(s): return escape(plain(str(s)))

def doc_items(s):
    t = s['type']
    for it in s.get('items') or []:
        if t == 'thirds': yield f'<b>{e(it[0])}</b>: {e(it[1])}'
        elif t == 'doors': yield f'<b>{e(it[0])}</b>. Question: {e(it[1])} Text: {e(it[2])} (button: {e(it[4])})'
        elif t == 'usecases': yield f'<b>{e(it[1])}</b>. Question: {e(it[2])} {e(it[3])}: {e(it[4])} {e(it[5])}: {e(it[6])} (link: {e(it[7][1])})'
        elif t == 'profile': yield f'<b>{e(it[0])}</b>: concern {e(it[1])}, confidence {e(it[2])}'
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
    if s.get('text'): out.append(f'<p>{e(s["text"])}</p>')
    if s.get('rows'): out.append('<p><b>Chart:</b></p><ul>' + ''.join(f'<li>{e(r[0])}: {e(r[4] if len(r) > 3 else r[2])}</li>' for r in s['rows']) + '</ul>')
    if s.get('quote'): out.append(f'<p>{e(s["quote"])}</p>')
    if s.get('readings'): out.append('<ul>' + ''.join(f'<li>{e(n)} at {e(pl)}: {d} days below the threshold</li>' for n, pl, d in s['readings']) + '</ul>')
    items = list(doc_items(s))
    if items: out.append('<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>')
    if s.get('thirds'):
        out.append('<ul>' + ''.join(f'<li><b>{e(a)}</b>: {e(b)}' + (' (links: ' + ', '.join(e(l) for _, l in d[0]) + ')' if isinstance(d[0], list) else '') + '</li>' for a, b, *d in s['thirds']) + '</ul>')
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

doc = ['<html><head><meta charset="utf-8"><title>Earth Voice website V6: content for review</title></head><body>',
       '<h1>Earth Voice website V6: content for review</h1>',
       '<p><i>Draft for team feedback · 23 December 2026. Same look and menu as V5, with new content after the team review of 21 December. Notes in orange are for the team and will not appear on the site.</i></p>',
       '<h2>What changed in this pass</h2><ul>'] + [f'<li>{escape(x)}</li>' for x in c['CHANGES']] + ['</ul>',
       '<h2>Decisions applied in this version</h2><ul>'] + [f'<li><b>{escape(a)}</b>: {escape(b)}</li>' for a, b in c['DECISIONS']] + ['</ul>',
       f'<p><b>Main description:</b> {escape(c["DESCRIPTION"])}<br><b>Tagline:</b> {escape(c["TAGLINE"])} </p>']
for slug, p in PAGES.items():
    kind = 'Footer page' if p.get('footer') else ('Landing page' if slug == 'index' else f'Menu: {p["menu"]}')
    doc.append(f'<h2>{escape(p["title"])} <span style="font-weight:normal">({kind} · {escape(p["question"])})</span></h2>')
    doc.append(f'<p><i>Purpose: {escape(p["brief"])}</i></p>')
    doc.extend(doc_section(s) for s in p['sections'])
doc.append('<h2>Glossary</h2><ul>' + ''.join(f'<li><b>{escape(plain(a))}</b>: {escape(plain(b))}</li>' for a, b in c['GLOSSARY']) + '</ul>')
doc.append('<h2>Wording rules</h2><ul><li>IPBES and the TNFD “highlighted the need” for local knowledge; never write that they recommend or endorse Earth Voice.</li><li>Present early-signal examples as historical illustrations; the hypothesis is validated during the Proof of Concept.</li><li>State the independence rule wherever sponsorship is mentioned.</li><li>Label Aquitaine results as illustrative and pending scientific validation.</li><li>Do not name prospective sponsors or partners before disclosure is approved.</li><li>Write “nature-related risks” and “nature-risk management”.</li></ul>')
doc.append('</body></html>')
write(src/'earth-voice-v6-content.html', ''.join(doc))
print('built', sorted(p.name for p in site.glob('*.html')))
