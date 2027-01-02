"""Build the approved learner delta from exact QA-R14 ZIP and pinned source checkout.
Usage: python prepare.py REVIEW_ZIP EXACT_PR6_CHECKOUT OUTPUT_DIRECTORY
Output only becomes live after the scoped Pages staging check.
"""
import hashlib,json,pathlib,subprocess,sys,zipfile,re
archive,checkout,out=map(pathlib.Path,sys.argv[1:])
assert hashlib.sha256(archive.read_bytes()).hexdigest()=='ef59338cdcb39a114919b1a74bc37ba54d2eb3148f674a74a58f358ea5ead659'
base=pathlib.Path(__file__).resolve().parent
def sha(b):return hashlib.sha256(b).hexdigest()
def project(script): return json.loads(subprocess.check_output(['python',str(script)],cwd=checkout))
old=project(checkout/'site/scripts/project-m01.py')
# Run release projection against original projector via temp sibling installed only in checkout.
new=project(checkout/'site/scripts/project-m01-learner.py')
assert len(old['pages'])==len(new['pages'])==27
assert old['sources']==new['sources']
def literal(s):return '`'+s.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')+'`'
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    m=json.loads(z.read('manifest.json'))
    blobs={f['path']:z.read('site/'+f['path']) for f in m['files']}
    assert len(blobs)==26
    for f in m['files']:
        assert sha(blobs[f['path']])==f['sha256'] and len(blobs[f['path']])==f['bytes']
oldjs=next(k for k in blobs if k.endswith('.js'))
s=blobs.pop(oldjs).decode('utf8')
changes=[]
for a,b in zip(old['pages'],new['pages']):
    assert {k:v for k,v in a.items() if k!='body'}=={k:v for k,v in b.items() if k!='body'}
    target='body:'+literal(a['body'])
    assert s.count(target)==1,a['slot']
    if a!=b:
        s=s.replace(target,'body:'+literal(b['body']),1)
        changes.append(a['unit']+'/'+a['slot'])
for a,b in [('M01 · מועמד לסקירת צוות בלבד','M01 · מסלול הלמידה'),('design-academy:m01-isolated-review:65a8449-a216c5f6','design-academy:m01-learner:65a8449-a216c5f6')]:
    assert s.count(a)==1
    s=s.replace(a,b,1)
assert not re.search(r'youtube\.com/watch\?v=|לסקירת הצוות בלבד|מועמד לסקירת צוות בלבד|לעיון צוות בלבד',s)
newjs='assets/index-m01-'+sha(s.encode())[:16]+'.js'
blobs[newjs]=s.encode()
assert blobs['index.html'].count(oldjs.encode())==1
blobs['index.html']=blobs['index.html'].replace(oldjs.encode(),newjs.encode())
assert len(blobs)==26
assert len(changes)==11,changes
assert sum(p['body'].count('<details') for p in new['pages'])==35
assert all(p['body'].count('<details')==q['body'].count('<details') for p,q in zip(old['pages'],new['pages']))
for path,b in blobs.items():
    target=out/'files'/path
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(b)
manifest={'status':'LIMITED_LEARNER_RELEASE','publicationAuthorized':True,'reviewCommit':'0e9c28f467806087a34f806c0092f27f36730eed','reviewZipSHA256':sha(archive.read_bytes()),'changes':changes,'routes':m['routes'],'files':[{'path':p,'bytes':len(b),'sha256':sha(b)} for p,b in sorted(blobs.items())]}
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('M01_RELEASE_DELTA',len(changes),'pages; 24 unchanged served files; 2 changed; 26 total')
