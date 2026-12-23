"""Generate shareable no-JavaScript-needed case study pages from cases.json."""
import html,json,re
from pathlib import Path
base=Path(__file__).resolve().parents[1]; cases=json.loads((base/'cases.json').read_text())
site='https://lakshmipriyaanbu.github.io/LP-Portfolio-website/'
esc=html.escape
images={'redis':'shot-command.webp','git':'01-dashboard.webp','spend':'02-dashboard.webp'}
links={'redis':('https://github.com/LakshmiPriyaAnbu/mini-redis-visualizer','https://mini-redis-visualizer.onrender.com/'),'git':('https://github.com/LakshmiPriyaAnbu/GitQuest','https://gitquest-y41k.onrender.com/'),'spend':('https://github.com/LakshmiPriyaAnbu/SpendWise','https://spendwise-vrcw.onrender.com/')}
def bullet_list(items,cls='case-points'):
    return f'<ul class="{cls}">'+''.join(f'<li>{esc(b)}</li>' for b in items)+'</ul>'

def sync_homepage():
    """Keep the three scroll exhibitions synchronized with the case data."""
    path=base/'index.html'; body=path.read_text()
    for key in ('redis','git','spend'):
        data=cases[key]
        pattern=rf'(<article class="build-story[^"]*"[^>]*data-story="{key}"[^>]*>)(.*?)(</article>)'
        def replace(m):
            article=m[2]; steps=data['steps']
            beats='<div class="project-beats">'+''.join(
                f'<section class="project-beat" data-beat="{i}"><p class="beat-label">{esc(s["stage"])}</p><h4>{esc(s["headline"])}</h4>{bullet_list(s["bullets"],"project-points")}</section>'
                for i,s in enumerate(steps))+'</div>'
            article=re.sub(r'<div class="project-beats">.*?</section></div>',lambda _:beats,article,flags=re.S)
            article=re.sub(r'(<div class="build-copy">.*?</h3>)<p>.*?</p><div class="tags">.*?</div>',lambda x:x[1]+'<p>'+esc(data['summary'])+'</p><div class="tags">'+''.join(f'<span>{esc(t)}</span>' for t in data['stack'])+'</div>',article,flags=re.S)
            article=re.sub(r'(<div class="scene-chapters"[^>]*>).*?(</div>)',lambda x:x[1]+'<button type="button" data-overview aria-pressed="true">Overview</button>'+''.join(f'<button type="button" data-chapter="{i}" aria-pressed="false">{esc(s["stage"])}</button>' for i,s in enumerate(steps))+x[2],article,flags=re.S)
            article=article.replace('<p class="scene-beat-description"></p>','<ul class="scene-beat-description scene-points"></ul>')
            overview='<dl class="scene-overview">'+''.join(
                f'<div><dt>{esc(steps[i]["stage"])}</dt><dd>{esc(" ".join(steps[i]["bullets"][:1 if i!=1 else 2]))}</dd></div>'
                for i in (0,1,3))+'<div class="overview-stack"><dt>Built with</dt><dd>'+esc(' · '.join(data['stack'][:5]))+'</dd></div></dl>'
            article=re.sub(r'<dl class="scene-overview">.*?</dl>','',article,flags=re.S)
            article=article.replace('<ul class="scene-beat-description scene-points"></ul>','<ul class="scene-beat-description scene-points"></ul>'+overview)
            return m[1]+article+m[3]
        body,n=re.subn(pattern,replace,body,flags=re.S)
        assert n==1,key
    path.write_text(body)
def generate():
    (base/'cases.js').write_text('/* Generated from cases.json. Run python scripts/generate_cases.py. */\nconst cases='+json.dumps(cases,ensure_ascii=False,indent=2)+';\n')
    for key,data in cases.items():
        name=esc(data['title']); summary=esc(data['summary']); url=site+'projects/'+key+'.html'
        cover=f'<img src="../assets/{images[key]}" width="1600" height="1000" class="case-cover" alt="{name} project screenshot" decoding="async">' if key in images else ''
        meta_image=site+'assets/'+images.get(key,'photo.webp')
        toc=''.join(f'<a href="#chapter-{i+1}">{esc(item["stage"])}</a>' for i,item in enumerate(data['steps']))
        chapters=''
        for i,item in enumerate(data['steps']):
            chapters+=f'<article class="case-chapter" id="chapter-{i+1}"><p class="micro-label">{esc(item["stage"])}</p><div><h2>{esc(item["headline"])}</h2>{bullet_list(item["bullets"])}</div></article>'
        action=''.join(f'<a class="button ghost" href="{esc(u)}" target="_blank" rel="noopener">{label}</a>' for u,label in zip(links.get(key,()),['Source code','Live demo']))
        skills=''.join(f'<span>{esc(t)}</span>' for t in data['stack'])
        note=f'<p class="dialog-note">{esc(data["note"])}</p>' if data.get('note') else ''
        (base/'projects'/f'{key}.html').write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{name} | Lakshmi Priya A</title><meta name="description" content="{summary}"><link rel="canonical" href="{url}"><meta property="og:type" content="article"><meta property="og:title" content="{name} | Lakshmi Priya A"><meta property="og:description" content="{summary}"><meta property="og:image" content="{meta_image}"><meta property="og:url" content="{url}"><meta name="theme-color" content="#f8faff"><link rel="icon" href="../assets/favicon.svg"><script src="../theme.js"></script><link rel="stylesheet" href="../style.css"></head>
<body class="case-page"><a class="skip-link" href="#main">Skip to content</a><header class="topbar"><a class="wordmark" href="../index.html" aria-label="Lakshmi Priya home">lp<span>.</span></a><nav aria-label="Portfolio navigation"><a href="../index.html#work">All work</a><a href="../resume.html">Résumé</a></nav><div class="nav-right"><div class="theme-control"><button type="button" id="theme-toggle" class="theme-toggle" aria-label="Choose appearance" aria-expanded="false" aria-controls="theme-options" title="Appearance"><svg class="theme-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg><svg class="theme-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.5 15a8.8 8.8 0 0 1-11.4-11.5A9 9 0 1 0 20.5 15Z"/></svg></button><div class="theme-options" id="theme-options" role="group" aria-label="Appearance preference" hidden><button type="button" data-theme-choice="light" aria-pressed="false">☀ <span>Light</span></button><button type="button" data-theme-choice="dark" aria-pressed="false">☾ <span>Dark</span></button><button type="button" data-theme-choice="system" aria-pressed="true">▣ <span>Use device setting</span></button></div></div></div></header>
<main id="main"><a class="text-link" href="../index.html#work">← Back to projects</a><p class="micro-label" style="margin-top:30px">{esc(data['label'])}</p><h1>{name}</h1><p class="case-lead">{summary}</p><div class="tags">{skills}</div>{cover}<div class="case-links">{action}</div><nav class="case-toc" aria-label="Case study sections">{toc}</nav><div class="case-chapters">{chapters}</div>{note}<div class="case-links"><a class="button primary" href="../index.html#work">Explore more projects</a><a class="button ghost" href="../resume.html">View résumé</a></div></main></body></html>''')
    urls=[site,site+'resume.html']+[site+'projects/'+k+'.html' for k in cases]
    (base/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+u+'</loc></url>\n' for u in urls)+'</urlset>\n')
sync_homepage()
generate()
