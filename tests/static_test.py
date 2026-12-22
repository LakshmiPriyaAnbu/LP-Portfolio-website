"""Verify local document references and IDs using the Python standard library."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
base=Path(__file__).resolve().parents[1]
class Scan(HTMLParser):
    def __init__(self):super().__init__();self.ids=[];self.refs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        k={'a':'href','img':'src','script':'src','link':'href'}.get(tag)
        if k and a.get(k):self.refs.append(a[k])
files=[base/'index.html',base/'resume.html',*sorted((base/'projects').glob('*.html'))]
for f in files:
    parser=Scan();parser.feed(f.read_text())
    assert len(parser.ids)==len(set(parser.ids)),f'duplicate ID in {f}'
    for u in parser.refs:
        if urlparse(u).scheme or u.startswith('//'):continue
        path,_,fragment=u.partition('#')
        if path:assert (f.parent/path).exists(),f'{f}: missing {path}'
        elif fragment:assert fragment in parser.ids,f'{f}: missing #{fragment}'
print(f'PASS: {len(files)} pages; local references and unique IDs')
