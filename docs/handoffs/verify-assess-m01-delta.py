"""Focused author delta checks for ASSESS-M01 R1–R4.
Run from repository root; requires pandoc and lxml. No network or learner data.
This is source/DOM verification, not browser/AT or independent learner evidence.
"""
from pathlib import Path
from lxml import html,etree
import re,subprocess
root=Path('content/drafts')
base='b8c2ad4a066096c84e644ab23e514ddd4ba1b006'
count=0
def ok(v,label):
 global count
 assert v,label
 print('PASS',label);count+=1
def old(p):
 return subprocess.check_output(['git','show',f'{base}:{p}'])
def norm(s):return ' '.join(s.split())
def body(e):
 return norm(e.text_content())
def doc(p):return html.parse(str(p))
def original(p): return html.fromstring(old(p))
def find(d,i):return d.xpath(f'//*[@id="{i}"]')[0]
def same(a,b):return etree.tostring(a,method='html',with_tail=False)==etree.tostring(b,method='html',with_tail=False)
def frommd(p):
 return html.fragment_fromstring(subprocess.check_output(['pandoc','-f','markdown+raw_html','-t','html5',str(p)],text=True),create_parent='div')
def feedback(d):return [e for e in d.xpath('.//details') if 'דוגמ' in body(e.xpath('./summary')[0])]
for n,fn,num in [('01','unit-review.html',4),('02','pilot-standalone.html',6),('04','unit-review.html',6)]:
 p=root/f'M01-U{n}'/'learner'; f=p/fn; d=doc(f); o=original(f)
 ids=d.xpath('//@id')
 ok(len(ids)==len(set(ids)),n+' unique IDs')
 ok(all(h[1:] in ids for h in d.xpath('//a/@href') if h.startswith('#')),n+' local anchors')
 ok(d.getroot().get('lang')=='he' and d.getroot().get('dir')=='rtl',n+' RTL')
 ok(len(d.xpath('//figure'))==num,n+' figure count retained')
 ok(all(x.xpath('./summary') and 'open' not in x.attrib for x in d.xpath('//details')),n+' native labeled closed disclosures')
 for file in p.glob('*.md'):
  for href in re.findall(r'\]\(([^)]+)\)',file.read_text()):
   if href.startswith(('https:','http:','#')):continue
   target,_,anchor=href.partition('#')
   ok((p/target).is_file(),n+' local file: '+href)
   if anchor and target.endswith('.html'):
    ok(len(doc(p/target).xpath(f'//*[@id="{anchor}"]'))==1,n+' HTML target '+href)
 for id in ['l01','l02','l03','glossary']:
  if n=='01' and id=='l02':continue
  # unaffected lesson sections exactly same HTML
  ok(same(find(d,id),find(o,id)),n+' unchanged '+id)
 for fig in d.xpath('//figure'):
  ident=fig.get('id')
  if (n,ident) in [('01','v03'),('04','v06')]:continue
  ok(same(fig,find(o,ident)),n+' unchanged figure '+ident)
# R1
p=root/'M01-U01'/'learner';d=doc(p/'unit-review.html');o=original(p/'unit-review.html');practice=find(d,'practice');fig=find(d,'v03')
ok(fig in practice.xpath('.//figure') and not find(d,'l02').xpath('.//figure[@id="v03"]'),'R1 v03 only in practice, not lesson')
ok(find(d,'start').xpath('.//a[@href="#a02"]') and find(d,'l02').xpath('.//a[@href="#a02"]'),'R1 start and L02 entry to A02')
ok(fig.xpath('./preceding-sibling::p/a[@id="a02"]') and fig.xpath('./following-sibling::h4[contains(.,"חלק 1")]'),'R1 figure after A02 and before attempt')
ok(fig.xpath('./following-sibling::p/a[@href="#l02"]'),'R1 after-attempt direct return to lesson')
ok(same(fig.xpath('./div')[0],find(o,'v03').xpath('./div')[0]),'R1 exact two visual cards unchanged')
ok(norm(fig.xpath('./figcaption/details/p')[0].text_content())==body(find(o,'v03').xpath('./figcaption')[0]),'R1 neutral description exact, optional')
ok('אינך בטוח' in body(practice) and 'אל תתייחס לניסיון כאל אבחון לפני חשיפה' in body(practice),'R1 unknown or prior exposure not baseline')
ok([body(e) for e in feedback(practice)]==[body(e) for e in feedback(find(o,'practice'))],'R1 all three feedback examples unchanged')
# R2/R3
p=root/'M01-U02'/'learner';d=doc(p/'pilot-standalone.html');o=original(p/'pilot-standalone.html');pr=find(d,'practice');opr=find(o,'practice');m=frommd(p/'practice.md')
ok(same(find(d,'self-check'),find(o,'self-check')),'R2 checklist identical')
ok(len(find(d,'self-check').xpath('./ul/li'))==4,'R2 four existing criteria')
mf=feedback(m);hf=feedback(pr)
ok(len(mf)==len(hf)==3,'R2 three feedback examples only')
for idx,(a,b) in enumerate(zip(mf,hf),3):
 ok([body(x) for x in a.xpath("./summary|./p")]==[body(x) for x in b.xpath("./summary|./p")],f'R2 A0{idx} full source/HTML feedback parity')
 ok('open' not in b.attrib,f'R2 A0{idx} initially closed')
ok('שדה זמינות' in body(hf[0]) and 'הקושי מבוסס' in body(hf[0]),'R2 A03 criterion and grounded correction')
ok('הדיווח לא נשמר' in body(hf[1]) and 'מפרידה בין מה שנצפה' in body(hf[1]),'R2 A04 fact/inference correction')
ok('שני סעיפים שלי מתארים אותו קושי' in body(hf[2]) and 'אין צורך להשתמש בניסוח' in body(hf[2]),'R2 A05 duplicate model and self-revision retained')
ok('נסה באופן עצמאי, בעזרת חומר הלימוד והנחיות כלליות בלבד, בלי רמזי פתרון או תשובות AI' in pr.text_content(),'R2 independent attempt unchanged')
ok(same(find(d,'assessment'),find(o,'assessment')) and same(find(d,'summary'),find(o,'summary')),'R2 assessment and summary unchanged')
# Visuals inside optional disclosure, content and text routes exact
for key in ['a03','a04','a05']:
 a=find(d,key);orig=find(o,key)
 ok(a.tag=='details' and a.get('class')=='representation' and 'open' not in a.attrib, 'R3 '+key+' optional visual')
 child=a.xpath('./section')[0]; child.set('id',key)
 ok(same(child,orig),'R3 '+key+' entire visual and states identical')
 child.attrib.pop('id')
 ok(a.xpath('preceding-sibling::*[1][self::p and contains(.,"בחר ייצוג אחד")]'),'R3 '+key+' primary text before toggle')
ok([body(x) for x in pr.xpath('./div[@class="table-wrap"]/table|./aside[@class="note"]')]==[body(x) for x in opr.xpath('./div[@class="table-wrap"]/table|./aside[@class="note"]')],'R3 exact primary data tables/form')
ok(old(p/'practice-screens.html')==(p/'practice-screens.html').read_bytes(),'R3 separate screen files unchanged')
for q in ['לכל שורה פעולה ״פרטים״','מופיע מחדש אותו טופס ריק','ליד כל חדר כפתור ״הזמנה״']:
 a=[x for x in pr.xpath('./p') if q in body(x)];b=[x for x in opr.xpath('./p') if q in body(x)]
 ok(len(a)==len(b)==1 and body(a[0])==body(b[0]),'R3 preserved state text '+q)
# R4
p=root/'M01-U04'/'learner';d=doc(p/'unit-review.html');o=original(p/'unit-review.html');pr=find(d,'practice');m=frommd(p/'practice.md');fig=find(d,'v06')
ok(len(pr.xpath('./ul[1]/li'))==4 and len(pr.xpath('./ul[2]/li'))==3,'R4 four criteria, three semantic questions')
ok([body(x) for x in pr.xpath('./ul/li')]==[body(x) for x in m.xpath('./ul/li')],'R4 source/HTML list parity')
ok(len(pr.xpath('./p[a[@id="criteria"]]/following-sibling::ul[1]/li'))==4 and pr.xpath('.//details//a[@href="#criteria"]'),'R4 pre-attempt criterion access and direct return')
ok(len(feedback(pr))==1 and body(feedback(pr)[0])==body(feedback(m)[0]),'R4 partial post-attempt feedback exact parity')
ok('השווה גם את שתי התצפיות האחרות שכבר כתבת' in body(feedback(pr)[0]) and 'מצא שני קשיים נפרדים נוספים' not in body(feedback(pr)[0]),'R4 no extra task after attempt')
ok(same(fig.xpath('./div')[0],find(o,'v06').xpath('./div')[0]),'R4 original mock and geometry exact')
desc=re.search(r'\*\*תיאור שקול:\*\* (.*)\n',old(p/'practice.md').decode()).group(1)
ok(body(fig.xpath('./figcaption/details/p')[0])==desc and 'open' not in fig.xpath('./figcaption/details')[0].attrib,'R4 full original data in reachable text alternative')
ok(desc not in ''.join(body(x) for x in pr.xpath('./p')),'R4 no repeated equivalent by default')
ok('ביחידה M01-U02' in body(find(d,'start')),'R4 correct prior-unit reference')
# baseline scope
changes=subprocess.check_output(['git','diff','--name-only',base],text=True).splitlines()
ok(all(re.match(r'content/drafts/M01-U(01|02|04)/',f) or f in {'docs/handoffs/CONTENT-M01-integrated-candidates.md','docs/handoffs/verify-assess-m01-delta.py'} for f in changes),'only scoped units and their QA handoff changed')
print(f'{count}/{count} focused assertions passed')
