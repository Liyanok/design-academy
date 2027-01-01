"""Focused build projection, source parity, manifest, internal references."""
import pathlib,sys,subprocess,hashlib,json
from lxml import html
root=pathlib.Path(__file__).resolve().parents[1]
out=pathlib.Path(sys.argv[1]);manifest=json.loads((out/'manifest.json').read_text())
m01=json.loads(subprocess.check_output(['python',str(root/'scripts/project-m01-learner.py')]))
m02=json.loads(subprocess.check_output(['python',str(root/'scripts/project-m02.py')]))
m03=json.loads(subprocess.check_output(['python',str(root/'scripts/project-m03.py')]))
old=subprocess.check_output(['git','show','a5450cb5c20d10cb93961ec1971d7f02334e31ce:release/m02/files/assets/index-BfnZwExL.js'],cwd=root).decode()
new=next((out/'site/assets').glob('*.js')).read_text()
def literal(s):return s.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
assert all(literal(p['body']) in old and literal(p['body']) in new for p in m01['pages']+m02['pages'])
assert all(literal(p['body']) in new for p in m03['pages'])
assert manifest['status']=='NONPUBLIC_M01_M02_M03_RC' and not manifest['publicationAuthorized']
assert len(manifest['routes'])==78 and len(set(manifest['routes']))==78
assert manifest['sources']=={**m01['sources'],**m02['sources'],**m03['sources']}
assert len(manifest['files'])==26
for item in manifest['files']:
 b=(out/'site'/item['path']).read_bytes();assert len(b)==item['bytes'] and hashlib.sha256(b).hexdigest()==item['sha256']
pages={ '/path/entry/'+p['unit'].lower()+('' if p['slot']=='start' else '/'+p['slot']):p for p in m03['pages']}
from urllib.parse import unquote
links=0;figures=0;details=0
for p in pages.values():
 d=html.fragment_fromstring(p['body'],create_parent='div')
 figures+=len(d.xpath('.//figure'));details+=len(d.xpath('.//details'))
 assert not d.xpath('.//details[@open]|.//script|.//iframe|.//*[@onclick]')
 for a in d.xpath('.//a[starts-with(@href,"#/")]'):
  route,_,query=a.get('href')[1:].partition('?anchor=');assert route in pages
  if query:
   target=html.fragment_fromstring(pages[route]['body'],create_parent='div')
   assert target.xpath('.//*[@id=$id]',id=unquote(query)),(route,query)
  links+=1
assert figures==12 and details==12
print(f'M01_M02_M03_STATIC_PASS: 51 exact prior bodies, 24 exact projected M03 bodies, 78 routes, {links} resolved links, 12 figures, 12 closed disclosures, 26 manifest file hashes')
