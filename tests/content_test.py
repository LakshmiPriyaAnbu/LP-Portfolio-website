"""Regression checks for the single-source project narrative format."""
import json,re
from pathlib import Path
base=Path(__file__).resolve().parents[1]
records=json.loads((base/'cases.json').read_text())
homepage=(base/'index.html').read_text()
assert len(records)==12
assert homepage.count('class="project-beat"')==12
assert 'data-scene-summary=' not in homepage
for key,record in records.items():
    expected=['Problem','Solution','How it works','Impact'] if key in {'redis','git','spend'} else ['Problem','Solution','Impact']
    assert [step['stage'] for step in record['steps']]==expected,key
    assert all(1<=len(step['bullets'])<=3 for step in record['steps']),key
    page=(base/'projects'/f'{key}.html').read_text()
    assert page.count('class="case-chapter"')==len(expected),key
    assert page.count('class="case-points"')==len(expected),key
    if key in {'redis','git','spend'}:
        article=re.search(rf'data-story="{key}"[^>]*>(.*?)</article>',homepage,re.S)[1]
        assert article.count('class="project-beat"')==4,key
        assert article.count('class="project-points"')==4,key
        assert article.count('class="scene-overview"')==1,key
        assert 'data-overview' in article,key
print("PASS: 12 problem/solution/impact case studies; homepage and standalone chapter structures agree")
