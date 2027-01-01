"""Build a standalone review from learner Markdown and authored visual fixtures.
Requires pandoc and lxml; no network. Run from any directory.
"""
from pathlib import Path
import copy, subprocess
from lxml import html, etree
root=Path(__file__).resolve().parent
uid=root.name
learner=root/'learner'
figdoc=html.parse(str(root/'illustrations.html'))
figures={f.get('id'):f for f in figdoc.xpath('//figure')}
sections={'README.md':'start',**{f'{uid}-L0{i}.md':f'l0{i}' for i in range(1,4)},'practice.md':'practice','glossary.md':'glossary'}
labels=['פתיחה', 'WCAG ו-POUR ברמת מעצב, כולל כותרות, חלופות טקסט וגבולות בדיקה', 'מקלדת, focus, מטרות לחיצה וסמנטיקה', 'RTL/LTR, טקסט מעורב ו-reflow', 'תרגולים', 'מילון']
main=etree.Element('main')
etree.SubElement(main,'h1').text=uid+' · מועמד לסקירה'
etree.SubElement(main,'p').text='טיוטת סקירת צוות בלבד — לא מועמד לפרסום.'
nav=etree.SubElement(main,'nav',{'aria-label':'תוכן היחידה'})
ul=etree.SubElement(nav,'ul')
for (_,sid),label in zip(sections.items(),labels):
 etree.SubElement(etree.SubElement(ul,'li'),'a',href='#'+sid).text=label
seen=set()
for fn,sid in sections.items():
 part=subprocess.check_output(['pandoc','--from=markdown+raw_html','--to=html5','--shift-heading-level-by=1',str(learner/fn)],text=True)
 sec=html.fragment_fromstring(part,create_parent='section');sec.set('id',sid)
 idmap={}
 for el in sec.xpath('.//*[@id]'):
  old=el.get('id')
  if old not in {'a01','a02','a03','reflect'}:
   idmap[old]=sid+'-'+old;el.set('id',idmap[old])
 for el in sec.xpath('.//*[@for or @aria-labelledby or @aria-describedby]'):
  for attr in ('for','aria-labelledby','aria-describedby'):
   if el.get(attr):el.set(attr,' '.join(idmap.get(x,x) for x in el.get(attr).split()))
 for a in sec.xpath('.//a[@href]'):
  href=a.get('href')
  if href.startswith('../illustrations.html#'):
   target=href.split('#')[1];assert target in figures;a.set('href','#'+target)
   if sid.startswith('l') and target not in seen:
    f=copy.deepcopy(figures[target]);a.getparent().addnext(f);seen.add(target)
  elif href.split('#')[0] in sections:
   name,_,anchor=href.partition('#');a.set('href','#'+(anchor or sections[name]))
 main.append(sec)
assert seen==set(figures),(seen,figures.keys())
css=figdoc.xpath('//style')[0].text
script=''.join(etree.tostring(x,method='html',encoding='unicode') for x in figdoc.xpath('//script'))
out='<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+uid+' — סקירה</title><style>'+css+'</style></head><body>'+etree.tostring(main,method='html',encoding='unicode')+script+'</body></html>\n'
(learner/'unit-review.html').write_text(out)
