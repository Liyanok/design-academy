# D28: exact static artifact only; no generic release-mode enablement.
import hashlib,json,pathlib,shutil,sys
directory=pathlib.Path(__file__).resolve().parent
dist=directory.parent.parent/'site'/'dist'
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def verify(root,items):
 expected={v['path'] for v in items}
 actual={p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}
 assert expected==actual, (expected-actual,actual-expected)
 for v in items:
  p=root/v['path']
  assert p.is_file() and p.stat().st_size==v['bytes'] and sha(p)==v['sha256'],v['path']
manifest=directory/'manifest.json'
assert sha(manifest)=='21983218b789750a28399de4b6a7c3aa20d4c59655cbca557be9ba5788e03017'
m=json.loads(manifest.read_text())
assert m['unit']=='M01-U02' and m['version']=='0.4' and len(m['files'])==22
assert m['sourceSHA256']=='639ba366a19cfc1b3ee56efd3e2e603d4f5e2f2c042ce8e37dc19242921cded3'
verify(directory/'files',m['files'])
if '--verify-preview' in sys.argv:
 verify(dist,json.loads((directory/'preview-manifest.json').read_text()))
 print('D28_PREVIEW_EXACT_22')
target=dist/'pilot-0.4'
assert not target.exists(), 'pilot path collision'
shutil.copytree(directory/'files',target)
verify(target,m['files'])
print('D28_PILOT_EXACT_22')
