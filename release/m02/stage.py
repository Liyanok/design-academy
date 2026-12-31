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
assert auth['status']=='LIMITED_LEARNER_M01_M02_RELEASE' and auth['publicationAuthorized'] is True
assert auth['reviewCommit']=='6c7d2d8539f7e4ef33c08f152c92bcf661385213'
assert auth['reviewArchiveSHA256']=='5b3ab097d7fcb897b8667b6c6d43889a9c7943b8f4b95c30c4bfc7dc34a5f4ee'
rc=directory/'rc-manifest.json'
assert sha(rc)==auth['reviewManifestSHA256']=='835c09531c07a888eec446fed03e5c1a11f9f9124a4995c5a68c1bfea39d21c5'
candidate=json.loads(rc.read_text())
assert candidate['status']=='NONPUBLIC_M01_M02_RC' and candidate['publicationAuthorized'] is False
prior=directory.parent/'m01'/'pex-v2'/'manifest.json'
assert sha(prior)==auth['priorRootManifestSHA256']=='04392af43b3475c16ee89cae110fa1044bb9424d533377b8f7025c5553a3d74a'
old=json.loads(prior.read_text())
assert len(candidate['routes'])==54 and len(set(candidate['routes']))==54 and set(old['routes']).issubset(candidate['routes'])
original=indexed(old['files']); new=indexed(candidate['files'])
assert len(original)==len(new)==26
overlay={p for p,v in new.items() if original.get(p)!=v}
retired=set(original)-set(new)
assert overlay=={'index.html','assets/index-BfnZwExL.js','assets/index-CkCfNJRX.css'}
assert retired=={'assets/index-1HsCwgPF.css','assets/index-CfeOccdv.js'}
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
print('M01_M02_MAIN_EXACT_26 (23 immutable assets + 3 approved overlays; legacy paths exact)')
