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

# Main entry is now the learner module, not the synthetic development preview.
# Keep the separately staged pilot and original M01 URL byte-for-byte.
for path in dist.iterdir():
    if path.name in {'pilot-0.4', 'm01'}:
        continue
    if path.is_dir():
        shutil.rmtree(path)
    else:
        path.unlink()
for path in (directory/'files').iterdir():
    dest=dist/path.name
    assert not dest.exists(), f'Root path collision: {dest}'
    if path.is_dir():
        shutil.copytree(path,dest)
    else:
        shutil.copy2(path,dest)
# Change the browser title only; do not modify JS, progress namespace or content.
index=dist/'index.html'
old=index.read_bytes()
old_title='Design Academy — סביבת פיתוח'.encode()
new_title='Design Academy — מסלול הלמידה'.encode()
assert old.count(old_title)==1
index.write_bytes(old.replace(old_title,new_title))
root_files={p.relative_to(dist).as_posix() for p in dist.rglob('*') if p.is_file() and p.relative_to(dist).parts[0] not in {'pilot-0.4','m01'}}
assert root_files=={v['path'] for v in m['files']}
for v in m['files']:
    p=dist/v['path']
    if v['path']=='index.html':
        assert p.read_bytes()==old.replace(old_title,new_title)
        assert sha(target/'index.html')==v['sha256']
    else:
        assert p.stat().st_size==v['bytes'] and sha(p)==v['sha256'],v['path']
verify(target,m['files'])
print('M01_MAIN_EXACT_25_PLUS_TITLE')
