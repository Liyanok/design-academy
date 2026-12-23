"""Package the isolated, already-built review into one offline owner-review HTML.
No deployment. Use only an output directory created by build-m01-review.mjs.
"""
import base64, json, mimetypes, pathlib, re, sys
root=pathlib.Path(sys.argv[1]).resolve()
out=pathlib.Path(sys.argv[2]); index=(root/'index.html').read_text()
manifest=json.loads((root.parent/'manifest.json').read_text())
assert manifest['status']=='NONPUBLIC_REVIEW_ONLY' and not manifest['publicationAuthorized']
assert 'noindex, nofollow' in index
js_rel=re.search(r'<script type="module" crossorigin src="(./assets/[^\"]+\.js)"></script>',index).group(1)
css_rel=re.search(r'<link rel="stylesheet" crossorigin href="(./assets/[^\"]+\.css)">',index).group(1)
def uri(path):
    mime=mimetypes.guess_type(path)[0] or 'application/octet-stream'
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
js=(root/js_rel).read_text();css=(root/css_rel).read_text()
# Keep relative resource mapping in the normal build; rewrite Vite's static asset URLs only for offline review.
js=re.sub(r'new URL\(`([\w.-]+\.(?:png|webp))`,import\.meta\.url\)\.href',lambda m:json.dumps(uri(root/'assets'/m[1])),js)
assert 'import.meta.url' not in js
css=re.sub(r'url\(\./([\w.-]+\.woff2?)\)',lambda m:'url("'+uri(root/'assets'/m[1])+'")',css)
assert not re.search(r'url\(\./',css)
images={p.name:uri(p) for p in (root/'m01-assets').glob('*.png')}
assert len(images)==5 and '__PEX_REVIEW_IMAGES__' in js
index=index.replace(f'<script type="module" crossorigin src="{js_rel}"></script>','<script>globalThis.__PEX_REVIEW_IMAGES__='+json.dumps(images)+';</script><script type="module">'+js.replace('</script','<\\/script')+'</script>').replace(f'<link rel="stylesheet" crossorigin href="{css_rel}">','<style>'+css+'</style>')
index=index.replace('<title>Design Academy — סביבת פיתוח</title>','<title>Design Academy — Calm &amp; Playful | סקירת עיצוב</title>')
# Include font license text in artifact as an HTML comment, no public upload.
license=(root/'licenses/rubik.txt').read_text().replace('--','—')
index=index.replace('</html>','<!-- Bundled Rubik font license\n'+license+'\n--></html>')
out.parent.mkdir(parents=True,exist_ok=True);out.write_text(index,encoding='utf8');print(out, out.stat().st_size)
