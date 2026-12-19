"""Check offline navigation, original content and packaged V4."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile, ZIP_DEFLATED
import re

root = Path(__file__).resolve().parent.parent
site = root/'earth-voice-v4'
aq = site/'aquitaine'
class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.ids=set()
        self.links=[]
        self.feed(file.read_text(encoding='utf8'))
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        for attr in ('src','href'):
            if attrs.get(attr):
                self.links.append(attrs[attr])

pages={path:Page(path) for path in site.rglob('*.html')}
links=0
for path, page in pages.items():
    shell=(path.parent/'shell.js').read_text(encoding='utf8')
    for raw in page.links+re.findall('href="([^"]+)"',shell):
        url=urlsplit(raw)
        if url.scheme or '$' in raw: continue
        target=(path.parent/url.path).resolve() if url.path else path
        assert target.is_relative_to(site) and target.exists(),(path,raw)
        if url.fragment:
            anchor=re.sub(r'/([1-6])$',r'-section-\1',url.fragment)
            assert anchor in pages[target].ids,(path,raw)
        links+=1
for file in (root/'earth-voice').glob('*.html'):
    dest=aq/('story.html' if file.name=='index.html' else file.name)
    old=file.read_text(encoding='utf8')
    assert not Page(file).ids-pages[dest].ids,file
    if dest.name!='outlook.html':
        assert old==dest.read_text(encoding='utf8').replace('<link rel="stylesheet" href="navigation.css">',''),file
    else:
        assessments=lambda s:re.findall('<article class="full-assessment".*?</article>',s,re.S)
        assert len(assessments(old))==9 and assessments(old)==assessments(dest.read_text(encoding='utf8'))
print(len(pages),'pages,',links,'internal references checked. Original content preserved.')
archive=root.parent/'Earth-Voice-V4.zip'
with ZipFile(archive,'w',ZIP_DEFLATED) as z:
    for path in site.rglob('*'):
        if path.is_file():z.write(path,path.relative_to(site))
with ZipFile(archive) as z:
    assert z.testzip() is None
print(archive.stat().st_size,'bytes')
