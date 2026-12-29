from pathlib import Path
import subprocess, re, sys
from lxml import html
root=Path(sys.argv[1]).resolve()
uid=root.name
checks=0
def check(v,msg):
 global checks
 assert v,msg
 checks+=1
def src(f):return f.read_text()
learner=root/'learner'
for filename in ('illustrations.html','learner/unit-review.html'):
 d=html.parse(str(root/filename)); ids=d.xpath('//*[@id]/@id')
 check(d.getroot().get('dir')=='rtl' and d.getroot().get('lang')=='he',filename+' RTL')
 check(len(set(ids))==len(ids),filename+' duplicate IDs')
 check(all(a[1:] in ids for a in d.xpath('//a[starts-with(@href,"#")]/@href')),filename+' missing anchors')
 check(all('open' not in e.attrib for e in d.xpath('//details')),filename+' details default closed')
 check(len(d.xpath('//figure'))==4,'4 original figures')
 for f in d.xpath('//figure'):
  check(f.get('aria-labelledby') in ids and bool(f.xpath('./figcaption')),f.get('id')+' label/caption')
 for e in d.xpath('//label[@for]'):
  check(e.get('for') in ids,'label target')
 check(not d.xpath('//img[@src]|//iframe|//script[@src]'),'no external assets')
 if uid.endswith('04'):
  check(len(d.xpath('//figure[@id="transfer"][ancestor::details]'))==1,'transfer protected')
  check('היתר לימודי מפורש' in d.xpath('//figure[@id="licensed-fixture"]')[0].text_content(),'permission')
  check(not d.xpath('//figure[@id="licensed-fixture"]//img'),'original HTML fixture')
 else:
  for x in ['add-info','add-card','remove-card','size-width','badge-edit','constraint-width','constraint-side','resp-state','resp-edit','resp-bad']:
   check(ids.count(x)==1,x)
  check(len(d.xpath('//output'))==2,'output elements')
  check(len(d.xpath('//p[@role="status"]'))>=2,'status feedback')
before=src(learner/'unit-review.html');subprocess.run(['python',str(root/'build-review.py')],check=True)
check(before==src(learner/'unit-review.html'),'reproducible HTML')
for i in range(1,4):
 f=learner/f'{uid}-L0{i}.md';s=src(f)
 check(s.startswith('# '),'heading')
 check('**בסיום:**' in s,'objective')
 check('practice.md#a0'+str(i) in s,'practice link')
 check('## גשר' in s,'bridge')
 check(('חלופה בעברית' in s) or (uid.endswith('04') and i==3),'Hebrew equivalent or local core')
 check(('https://' in s) or (uid.endswith('04') and i==3),'source or independent core')
for p in learner.glob('*.md'):
 for target in re.findall(r'\]\(([^)]+)\)',src(p)):
  if target.startswith('https://'):continue
  file,_,anchor=target.partition('#'); dest=(p.parent/file).resolve()
  check(dest.exists(),str(p)+str(target))
  if anchor:check(('id="'+anchor+'"') in src(dest),'target anchor '+target)
p=src(learner/'practice.md')
check(p.count('<details>')==3,'three closed feedback blocks')
check(p.count('**לפני ניסיון')==3,'three checklists')
check(all(f'id="a0{i}"' in p for i in range(1,4)),'practice ids')
check('id="reflect"' in p,'reflection')
check('אין צורך להגיש' in p or 'אין חובה להגיש' in p,'nonmandatory')
if uid.endswith('03'):
 check(all(x in p for x in ['A —','B —','C —','רוחב שנבדק','Constraints','תצפית']),'3 states + constraint + evidence')
else:
 check(p.count('| | | | |')>=8,'blank tables')
 check('לפחות ארבעה' in p or 'ארבעה כללים לפחות' in p,'4-rule transfer')
 check('המחשת ההעברה' in src(learner/f'{uid}-L03.md') and 'illustrations.html#transfer' not in src(learner/f'{uid}-L03.md'),'transfer only after attempt')
 check('GOV.UK' in src(learner/f'{uid}-L01.md'),'source')
print(uid,checks,'checks PASS')
