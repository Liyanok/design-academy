from pathlib import Path
from lxml import html,etree
from collections import Counter
import subprocess, re
root=Path('content/drafts')
count=0
def ok(test,label):
 global count
 assert test,label
 count+=1
 print('PASS',label)
def base(p):return subprocess.check_output(['git','show','02282de5b9ac344a65c2d4e4f6222cb4d8a57fda:'+str(p)])
for u, name, figs, vids in [
('01','unit-review.html',4,['ZeWtn9G7KDk']),
('02','pilot-standalone.html',6,['47AGkFL0GmE','J606F_3HhLo']),
('04','unit-review.html',6,['S0UzCUi1VC0'])]:
 p=root/f'M01-U{u}'/'learner';d=html.parse(str(p/name));ids=d.xpath('//@id')
 ok(d.getroot().get('lang')=='he' and d.getroot().get('dir')=='rtl',u+' RTL/language')
 ok(len(ids)==len(set(ids)),u+' unique IDs')
 ok(all(h[1:] in ids for h in d.xpath('//a/@href') if h.startswith('#')),u+' anchors')
 ok(all(h.startswith(('#','https://')) for h in d.xpath('//a/@href')),u+' standalone links')
 ok(len(d.xpath('//figure'))==figs and all(e.xpath('./figcaption') for e in d.xpath('//figure')),u+' figure caption coverage')
 ok(len(d.xpath('//h1'))==1,u+' one H1')
 ok(all(e.xpath('./summary') for e in d.xpath('//details')),u+' details labels')
 ok(sorted([h.split('v=')[1] for h in d.xpath('//a/@href') if 'youtube.com/watch?v=' in h])==sorted(vids),u+' exact video URLs')
 ok(all((p/f'M01-U{u}-L0{i}.md').is_file() for i in range(1,4)),u+' 3 lessons')
 for f in p.glob('*.md'):
  s=f.read_text()
  for href in re.findall(r'\]\(([^)]+)\)',s):
   if not href.startswith(('https://','#')):
    ok((p/href.split('#')[0]).is_file(),f'{f.name}: {href} resolves')
 # practice preserved except version U02
 if u in ['01','02']:
  f=p/'practice.md';old=base(f).decode()
  ok(f.read_text().replace('גרסה מועמדת 0.6','גרסה מועמדת 0.5')==old,u+' exact practice except version header')
 if u=='02':
  old=html.fromstring(base(p/name))
  for ident in ['practice','assessment','summary']:
   a=old.xpath(f'//section[@id="{ident}"]')[0];b=d.xpath(f'//section[@id="{ident}"]')[0]
   ok(etree.tostring(a,method='html')==etree.tostring(b,method='html'),u+' unchanged HTML '+ident)
  for ident in ['v01','v02','v03','v04','v05']:
   a=old.xpath(f'//figure[@id="{ident}"]')[0];b=d.xpath(f'//figure[@id="{ident}"]')[0]
   ok(a.text_content()==b.text_content(),u+' previous figure text '+ident)
  ok(base(p/'practice-screens.html')==(p/'practice-screens.html').read_bytes(),u+' practice screens unchanged')
  ok('תנאי שימוש' not in (p/'M01-U02-L03.md').read_text(),'02 terminology L03')
 if u=='01':
  ok(base(p/'M01-U01-L02.md')==(p/'M01-U01-L02.md').read_bytes(),'01 diagnostic lesson retained')
  ok('Create your first design file' in (p/'M01-U01-L03.md').read_text(),'01 F-A')
check=subprocess.check_output(['git','diff','--name-only','02282de5b9ac344a65c2d4e4f6222cb4d8a57fda'],text=True)
ok('M01-U03' not in check,'U03 untouched')
print(f'{count}/{count} static assertions passed')
