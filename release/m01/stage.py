# Scoped M01 learner release; promote exact approved learner module to root; preserve old links.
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

# Owner-approved Calm & Playful main entry. Immutable /m01 and pilot are retained.
v2=directory/'pex-v2'
manifest2=v2/'manifest.json'
assert sha(manifest2)=='04392af43b3475c16ee89cae110fa1044bb9424d533377b8f7025c5553a3d74a'
m2=json.loads(manifest2.read_text())
assert m2['status']=='LIMITED_LEARNER_DESIGN_V2' and m2['publicationAuthorized'] is True
assert m2['priorReleaseManifestSHA256']==sha(manifest)
assert m2['sourceCommit']=='9b9db58f84590ca49b7d0fb700c070d02ebb6c97'
assert len(m2['files'])==26 and len(m2['routes'])==30 and set(m['routes']).issubset(m2['routes'])
old_items={v['path']:v for v in m['files']}
new_items={v['path']:v for v in m2['files']}
assert len(new_items)==len(m2['files'])
overlay={p for p,v in new_items.items() if old_items.get(p)!=v}
assert overlay==set(m2['overlay']) and len(overlay)==3
verify(v2/'files',[new_items[p] for p in overlay])
# Stage exact manifest entries using immutable old assets and new review-approved overlay.
for path in dist.iterdir():
    if path.name in {'pilot-0.4','m01'}:
        continue
    if path.is_dir(): shutil.rmtree(path)
    else: path.unlink()
for p,v in new_items.items():
    src=(v2/'files' if p in overlay else target)/p
    dest=dist/p
    assert not dest.exists()
    dest.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy2(src,dest)
root_files={p.relative_to(dist).as_posix() for p in dist.rglob('*') if p.is_file() and p.relative_to(dist).parts[0] not in {'pilot-0.4','m01'}}
assert root_files==set(new_items)
for p,v in new_items.items():
    assert (dist/p).stat().st_size==v['bytes'] and sha(dist/p)==v['sha256'],p
verify(target,m['files'])
print('M01_MAIN_PEX_V2_EXACT_26 (23 immutable assets + 3 approved overlay files)')
