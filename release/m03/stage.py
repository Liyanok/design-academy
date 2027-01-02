"""Owner-approved exact RC promotion; no compilation or modification of learner payload."""
import hashlib,json,pathlib,shutil
directory=pathlib.Path(__file__).resolve().parent
dist=directory.parent.parent/'site'/'dist'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def indexed(items):
    out={v['path']:v for v in items}
    assert len(items)==len(out)
    return out
def verify(root,items,exclude=()):
    paths={p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file() and p.relative_to(root).parts[0] not in exclude}
    assert paths==set(items),(paths-set(items),set(items)-paths)
    for name,v in items.items():
        p=root/name
        assert p.stat().st_size==v['bytes'] and sha(p)==v['sha256'],name
auth=json.loads((directory/'authorization.json').read_text())
assert auth['status']=='LIMITED_LEARNER_M01_M02_M03_RELEASE' and auth['publicationAuthorized'] is True
assert auth['reviewCommit']=='681e2ec8579d49976a167602e27b08037f358232'
assert auth['reviewArchiveSHA256']=='b5c91d8f9156df3bf09f65e89f2ee4cc091bf31aabc99e448478a08373d9362f'
rc=directory/'rc-manifest.json'
assert sha(rc)==auth['reviewManifestSHA256']=='3f5172a8681149f416b567ccb18637a612b360559b3bade1cd0daab7099a67d0'
candidate=json.loads(rc.read_text())
assert candidate['status']=='NONPUBLIC_M01_M02_M03_RC' and candidate['publicationAuthorized'] is False
prior=directory.parent/'m02'/'rc-manifest.json'
assert sha(prior)==auth['priorRootManifestSHA256']=='835c09531c07a888eec446fed03e5c1a11f9f9124a4995c5a68c1bfea39d21c5'
old=json.loads(prior.read_text())
assert len(candidate['routes'])==78 and len(set(candidate['routes']))==78 and set(old['routes']).issubset(candidate['routes'])
original=indexed(old['files']); new=indexed(candidate['files'])
assert len(original)==len(new)==26
overlay={p for p,v in new.items() if original.get(p)!=v}
retired=set(original)-set(new)
assert overlay=={'index.html', 'assets/index-DTFN9lqr.js', 'assets/index-wT3Y1dZU.css'}
assert retired=={'assets/index-CkCfNJRX.css', 'assets/index-BfnZwExL.js'}
legacy=('m01','pilot-0.4')
verify(dist,original,legacy)
verify(directory/'files',{p:new[p] for p in overlay})
for p in retired:(dist/p).unlink()
for p in overlay:shutil.copy2(directory/'files'/p,dist/p)
verify(dist,new,legacy)
# Verify legacy trees still exact after root-only promotion.
for folder,path in [('m01','m01/manifest.json'),('pilot-0.4','pilot-v04/manifest.json')]:
    manifest=json.loads((directory.parent/path).read_text())
    verify(dist/folder,indexed(manifest['files']))
print('M01_M02_M03_MAIN_EXACT_26 (23 immutable assets + 3 approved overlays; legacy paths exact)')
