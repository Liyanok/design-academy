"""Pinned M03 learner-only projection. No review/assessment files in build."""
import hashlib,json,pathlib,subprocess,re,sys
from lxml import html,etree
ROOT=pathlib.Path(__file__).resolve().parents[2]
REFS=['115516a485ea6e76d89cdd07848d12078942fe3a','1b108c97f53da295ec0f8fab0c4f60dafb60e4e6','8f3b996cd920b1fc2de83efa771e28e6dad8e9cb','278ce7b69d81236cd9b9a80944f4d47df9be76ee']
SLOTS=['start','l01','l02','l03','practice','glossary']
TAGS=set('a b bdi bdo br button col colgroup details div figure figcaption h2 h3 h4 i input label li ol option output p pre select span strong summary table tbody td th thead tr ul'.split())
ATTRS=set('class id href style aria-hidden type aria-labelledby role for value autocomplete aria-label aria-live min max step maxlength hidden dir lang required placeholder'.split())
sources={}; pages=[]; styles=[]
def source(unit,ref,name):
    path=f'content/drafts/{unit}/{name}'
    value=(ROOT/path).read_bytes()
    assert value==subprocess.check_output(['git','show',f'{ref}:{path}'],cwd=ROOT),path
    sources[path]={'commit':ref,'sha256':hashlib.sha256(value).hexdigest()}
    return value
# Original illustration CSS, scoped to its exact learner article. Surrounding
# headings, links, tables and disclosures retain Academy theme/component styles.
def scoped(css,scope):
    result=[]; pos=0
    while pos<len(css):
        if not css[pos:].strip():break
        i=css.index('{',pos); sel=css[pos:i].strip(); depth=1;j=i+1
        while depth:
            if css[j]=='{':depth+=1
            if css[j]=='}':depth-=1
            j+=1
        body=css[i+1:j-1];pos=j
        if sel.startswith('@media'):
            # Reading column width, not full viewport, governs illustration reflow.
            result.append(sel.replace('@media','@container')+'{'+scoped(body,scope)+'}')
        else:
            selectors=[s.strip() for s in sel.split(',')]
            keep=[('figure '+s if s.startswith('.') else s) for s in selectors if s.startswith('.') or s.startswith('figure') or s.startswith('figcaption')]
            if keep:result.append(','.join(scope+' '+s for s in keep)+'{'+body+'}')
    return '\n'.join(result)
for i,ref in enumerate(REFS,1):
    unit=f'M03-U0{i}'
    manifest=json.loads(source(unit,ref,'manifest.json'))
    for name in ['README.md','glossary.md','practice.md',*[f'{unit}-L0{n}.md' for n in range(1,4)],'unit-review.html']:
        v=source(unit,ref,'learner/'+name)
        assert hashlib.sha256(v).hexdigest()==manifest['sha256']['learner/'+name],name
    v=source(unit,ref,'illustrations.html')
    assert hashlib.sha256(v).hexdigest()==manifest['sha256']['illustrations.html']
    doc=html.fromstring((ROOT/f'content/drafts/{unit}/learner/unit-review.html').read_bytes())
    sections=doc.xpath('//main/section')
    assert [s.get('id') for s in sections]==SLOTS
    title=' '.join(sections[0][0].text_content().split())
    css=doc.xpath('//style')[0].text
    assert not re.search(r'url\s*\(|@import|expression\s*\(',css,re.I)
    styles.append(scoped(css,f'.m03-prose[data-unit="{unit}"]'))
    ids={x.get('id'):s.get('id') for s in sections for x in s.iter() if x.get('id')}
    for section in sections:
        slot=section.get('id');heading=section[0]
        assert heading.tag=='h2'
        for node in list(section.iterdescendants()):
            assert node.tag in TAGS,(unit,node.tag)
            # Only the single reviewed local status-demo handler is adapted to React.
            if 'onclick' in node.attrib:
                assert unit=='M03-U04' and slot=='l02' and node.get('id')=='l02-demo-save'
                assert node.attrib.pop('onclick')=="this.closest('.screen').querySelector('[role=status]').textContent='בוצעה לחיצה בדמו; לא נשלח דבר.'"
            assert set(node.attrib)<=ATTRS,(unit,node.attrib)
            if node.get('style'):assert not re.search(r'url\s*\(|expression\s*\(|[<>]',node.get('style'),re.I)
            if node.tag=='a' and node.get('href'):
                href=node.get('href')
                if href.startswith('#'):
                    anchor=href[1:]; target=ids[anchor]
                    route='/path/entry/'+unit.lower()+('' if target=='start' else '/'+target)
                    from urllib.parse import quote
                    node.set('href','#'+route+('' if anchor==target or anchor==sections[SLOTS.index(target)][0].get('id') else '?anchor='+quote(anchor,safe='')))
                else:assert href.startswith('https://'),href
            if node is not heading and node.tag in ('h3','h4'):node.tag='h'+str(int(node.tag[1])-1)
            if node.get('id') and node is not heading:node.set('tabindex','-1') if node.tag not in ('input','button','select','output') else None
        # Wrap tables for local horizontal scrolling, as in M01.
        for table in section.xpath('.//table'):
            wrapper=etree.Element('div',{'class':'pilot-table-region','role':'region','tabindex':'0','aria-label':'טבלה לגלילה'})
            table.addprevious(wrapper);wrapper.append(table)
        # Existing practice checklist treatment; only labelled checklists, not task data.
        for ul in section.xpath('.//ul'):
            prev=ul.getprevious()
            if prev is None or not re.search(r'לפני (?:ה)?ניסיון — (?:צ׳קליסט|מה לבדוק)',prev.text_content()):continue
            ul.set('class','pilot-checklist')
            for li in ul:
                assert li.tag=='li'
                label=etree.Element('label');box=etree.SubElement(label,'input',type='checkbox');span=etree.SubElement(label,'span')
                span.text=li.text;li.text=None
                for child in list(li):li.remove(child);span.append(child)
                li.append(label)
        body=''.join(html.tostring(n,encoding='unicode',with_tail=True) for n in list(section)[1:])
        pages.append(dict(unit=unit,unitTitle=title,version=manifest['version'],slot=slot,title=' '.join(heading.text_content().split()),headingAnchor=heading.get('id'),body=body))
assert len(pages)==24
if '--css' in sys.argv:print('\n'.join(styles))
else:print(json.dumps({'sources':sources,'pages':pages},ensure_ascii=False))
