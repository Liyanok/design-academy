# Scoped M01 learner release; never change root or pilot.
import hashlib,json,pathlib,shutil
directory=pathlib.Path(__file__).resolve().parent
dist=directory.parent.parent/'site'/'dist'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def verify(root,items):
    expected={v['path'] for v in items}
    actual={p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}
    assert expected==actual,(expected-actual,actual-expected)
    for v in items:
        p=root/v['path']
        assert p.is_file() and p.stat().st_size==v['bytes'] and sha(p)==v['sha256'], v['path']
manifest=directory/'manifest.json'
assert sha(manifest)=='1d29fe68f94eb897971caaa6e72df35df63fb41abf9da40a8b5cdb7d669368ae'
m=json.loads(manifest.read_text())
assert m['status']=='LIMITED_LEARNER_RELEASE' and m['publicationAuthorized'] is True and len(m['files'])==26 and len(m['routes'])==28
verify(directory/'files',m['files'])
target=dist/'m01'
assert not target.exists(), 'M01 path collision'
shutil.copytree(directory/'files',target)
verify(target,m['files'])
print('M01_LEARNER_EXACT_26')
