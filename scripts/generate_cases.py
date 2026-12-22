"""Generate shareable no-JavaScript-needed case study pages from cases.json."""
import html,json
from pathlib import Path
base=Path(__file__).resolve().parents[1]; cases=json.loads((base/'cases.json').read_text())
site='https://lakshmipriyaanbu.github.io/LP-Portfolio-website/'
esc=html.escape
images={'redis':'shot-command.webp','git':'01-dashboard.webp','spend':'02-dashboard.webp'}
links={'redis':('https://github.com/LakshmiPriyaAnbu/mini-redis-visualizer','https://mini-redis-visualizer.onrender.com/'),'git':('https://github.com/LakshmiPriyaAnbu/GitQuest','https://gitquest-y41k.onrender.com/'),'spend':('https://github.com/LakshmiPriyaAnbu/SpendWise','https://spendwise-vrcw.onrender.com/')}
stages=['The problem','My contribution','The challenge','My approach','Why it matters']
def generate():
    (base/'cases.js').write_text('/* Generated from cases.json. Run python scripts/generate_cases.py. */\nconst cases='+json.dumps(cases,ensure_ascii=False,indent=2)+';\n')
    for key,data in cases.items():
        name=esc(data['title']); summary=esc(data['summary']); url=site+'projects/'+key+'.html'
        cover=f'<img src="../assets/{images[key]}" width="1600" height="1000" class="case-cover" alt="{name} project screenshot" decoding="async">' if key in images else ''
        meta_image=site+'assets/'+images.get(key,'photo.webp')
        toc=''.join(f'<a href="#chapter-{i+1}">{stage}</a>' for i,stage in enumerate(stages))
        chapters=''
        for i,item in enumerate(data['steps']):
            evidence=f'<a href="{esc(item["evidence"])}" target="_blank" rel="noopener">View documented fix ↗</a>' if item.get('evidence') else ''
            chapters+=f'<article class="case-chapter" id="chapter-{i+1}"><p class="micro-label">{stages[i]}</p><div><h2>{esc(item["headline"])}</h2><p>{esc(item["copy"])}</p>{evidence}</div></article>'
        action=''.join(f'<a class="button ghost" href="{esc(u)}" target="_blank" rel="noopener">{label}</a>' for u,label in zip(links.get(key,()),['Source code','Live demo']))
        skills=''.join(f'<span>{esc(t)}</span>' for t in data['stack'])
        (base/'projects'/f'{key}.html').write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{name} | Lakshmi Priya A</title><meta name="description" content="{summary}"><link rel="canonical" href="{url}"><meta property="og:type" content="article"><meta property="og:title" content="{name} | Lakshmi Priya A"><meta property="og:description" content="{summary}"><meta property="og:image" content="{meta_image}"><meta property="og:url" content="{url}"><meta name="theme-color" content="#f3f1e9"><link rel="icon" href="../assets/favicon.svg"><script src="../theme.js"></script><link rel="stylesheet" href="../style.css"></head>
<body class="case-page"><a class="skip-link" href="#main">Skip to content</a><header class="topbar"><a class="wordmark" href="../index.html" aria-label="Lakshmi Priya home">lp<span>.</span></a><nav aria-label="Portfolio navigation"><a href="../index.html#work">All work</a><a href="../resume.html">Résumé</a></nav><div class="nav-right"><label class="sr-only" for="theme-select">Appearance</label><select class="theme-select" id="theme-select"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div></header>
<main id="main"><a class="text-link" href="../index.html#work">← Back to projects</a><p class="micro-label" style="margin-top:30px">{esc(data['label'])}</p><h1>{name}</h1><p class="case-lead">{summary}</p><div class="tags">{skills}</div>{cover}<div class="case-links">{action}</div><nav class="case-toc" aria-label="Case study sections">{toc}</nav><div class="case-chapters">{chapters}</div><p class="dialog-note">{esc(data.get('note','Based on the existing GitHub portfolio and résumé. Design challenges and documented faults are distinguished; no unverified metrics are claimed.'))}</p><div class="case-links"><a class="button primary" href="../index.html#work">Explore more projects</a><a class="button ghost" href="../resume.html">View résumé</a></div></main></body></html>''')
    urls=[site,site+'resume.html']+[site+'projects/'+k+'.html' for k in cases]
    (base/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+u+'</loc></url>\n' for u in urls)+'</urlset>\n')
generate()
