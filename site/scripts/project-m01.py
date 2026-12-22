"""Project only the exact reviewed learner files; never export mentor/assessment files."""
import hashlib, json, pathlib, subprocess, sys
from lxml import html
ROOT=pathlib.Path(__file__).resolve().parents[2]
PR4='a216c5f651b33cdf45f207254ea6be1717545197'
PR5='65a8449a454a6fa5f8a39ae21ed46104782e25aa'
units=['M01-U01','M01-U02','M01-U03','M01-U04']
versions=['0.2','0.6','0.2','0.1']
titles=['אבחון וכניסה להכשרה','מגרפיקה לחשיבה מוצרית','Figma מהבסיס','תפיסה ושימושיות']
sources={}
def source(unit,name):
    path=f'content/drafts/{unit}/learner/{name}'
    data=(ROOT/path).read_bytes()
    ref=PR4 if unit=='M01-U03' else PR5
    expected=subprocess.check_output(['git','show',f'{ref}:{path}'],cwd=ROOT)
    if data!=expected: raise ValueError(f'Source drift: {path}')
    sources[path]={'commit':ref,'sha256':hashlib.sha256(data).hexdigest()}
    return data
def serialize(nodes):
    return ''.join(html.tostring(n,encoding='unicode',with_tail=False) for n in nodes)
pages=[]
for unit,version,title in zip(units,versions,titles):
    base={'unit':unit,'version':version,'unitTitle':title}
    if unit=='M01-U03':
        for name,slot in [('README.md','start'),*( (f'{unit}-L0{i}.md',f'l0{i}') for i in range(1,4)),('practice.md','practice'),('glossary.md','glossary')]:
            src=source(unit,name)
            converted=subprocess.check_output(['pandoc','-f','gfm','-t','html','--wrap=none'],input=src)
            doc=html.fragment_fromstring(converted.decode('utf-8'),create_parent='div')
            first=doc[0]
            assert first.tag=='h1'
            pages.append({**base,'slot':slot,'title':first.text_content(),'body':serialize(list(doc)[1:]),'headingAnchor':first.get('id')})
        doc=html.fromstring(source(unit,'comparison.html')).xpath('//main')[0]
        pages.append({**base,'slot':'comparison','title':doc[0].text_content(),'body':serialize(list(doc)[1:]),'headingAnchor':None})
        for name in ['build.png','export.png','nesting.png','where.png','wrap.png']: source(unit,name)
    else:
        name='pilot-standalone.html' if unit=='M01-U02' else 'unit-review.html'
        for section in html.fromstring(source(unit,name)).xpath('//main/section'):
            first=section[0]
            assert first.tag=='h2'
            pages.append({**base,'slot':section.get('id'),'title':first.text_content(),'body':serialize(list(section)[1:]),'headingAnchor':first.get('id')})
        # Preserve source MD provenance as well as the reviewed HTML projection.
        for name in ['README.md','practice.md','glossary.md',*(f'{unit}-L0{i}.md' for i in range(1,4))]: source(unit,name)
# A page per exact section; all anchors remain within a unit. No private routes.
assert len(pages)==27
assert sum(p['slot'] in ('l01','l02','l03') for p in pages)==12
print(json.dumps({'pages':pages,'sources':sources},ensure_ascii=False))
