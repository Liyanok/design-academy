"""Generate the non-release review document from the maintained Markdown and HTML figures.
Local authoring only; requires installed pandoc and Python lxml. No network.
"""
from pathlib import Path
import subprocess
from lxml import html, etree
import copy
root = Path(__file__).resolve().parent
learner = root / "learner"
figdoc = html.parse(str(root / "illustrations.html"))
figures = {e.get("id"): e for e in figdoc.xpath("//figure")}
css = figdoc.xpath("//style")[0].text
sections = {
    "README.md":"start", "M01-U01-L01.md":"l01", "M01-U01-L02.md":"l02",
    "M01-U01-L03.md":"l03", "practice.md":"practice", "glossary.md":"glossary",
}
preserve = {"a01", "a02", "a03", "reflect"}
seen = set()
main = etree.Element("main")
heading = etree.SubElement(main, "h1")
heading.text = "M01-U01 · אבחון וכניסה להכשרה"
p = etree.SubElement(main, "p", attrib={"class":"note"})
p.text = "מועמד 0.2 — סקירת צוות בלבד. אין פרסום או מסירה מאושרת."
nav = etree.SubElement(main, "nav", attrib={"aria-label":"תוכן היחידה"})
ul = etree.SubElement(nav, "ul")
labels = ["פתיחה","תפקידים ותהליך מוצר","אבחון ידע גרפי","הקמת סביבת Figma","תרגולי הליבה","מילון"]
for i, (fn, sid) in enumerate(sections.items()):
    a = etree.SubElement(etree.SubElement(ul, "li"), "a", href="#"+sid)
    a.text = labels[i]
    part = subprocess.check_output(["pandoc","--from=markdown+raw_html","--to=html5","--shift-heading-level-by=1",str(learner/fn)], text=True)
    section = html.fragment_fromstring(part, create_parent="section")
    section.set("id",sid)
    for el in section.xpath(".//*[@id]"):
        ident = el.get("id")
        if ident not in preserve:
            el.set("id", sid+"-"+ident)
    for a in section.xpath(".//a[@href]"):
        href = a.get("href")
        if href.startswith("../illustrations.html#"):
            target = href.split("#",1)[1]
            assert target in figures
            a.set("href","#"+target)
            # Place v03 only in A02 before instruction; other figures follow first lesson reference.
            if target not in seen and ((target == "v03" and sid == "practice") or (target != "v03" and sid.startswith("l"))):
                parent = a.getparent()
                assert parent.tag == "p"
                f = copy.deepcopy(figures[target])
                # The figure's H2 follows a lesson H2; demote internal headings.
                for h in f.xpath(".//h2|.//h3|.//h4"):
                    h.tag = "h"+str(int(h.tag[1])+1)
                parent.addnext(f)
                seen.add(target)
        elif href.split("#")[0] in sections:
            file, _, anchor = href.partition("#")
            a.set("href","#"+(anchor if anchor else sections[file]))
    main.append(section)
assert seen == set(figures)
# A visual examples contain h4 inside h3 panels; all headings maintain hierarchy.
skin = """
main>section{margin-block:2rem;padding-block-start:1.25rem;border-block-start:1px solid #becbd9}
main>section>h2{margin-block-start:0}
h3{margin-block:1.5rem .6rem}p,ul,ol{margin-block:.75em}ul,ol{padding-inline-start:1.6rem}
nav ul{display:flex;flex-wrap:wrap;gap:8px 20px;list-style:none;padding:0}
table{border-collapse:collapse;width:100%;font-size:.96rem}th,td{padding:.65rem;text-align:start;vertical-align:top;border:1px solid #bdcad8;overflow-wrap:anywhere}th{background:#edf3fc}
.table-region{overflow:auto;max-width:100%;margin-block:1rem}details{border:1px solid #9eb1c7;border-radius:8px;background:white;padding:12px 16px;margin-block:1rem}summary{cursor:pointer;font-weight:650}summary:focus-visible,.table-region:focus-visible{outline:3px solid #174f92;outline-offset:3px}
.skip{position:absolute;inset-inline-start:1rem;top:-80px;background:white;padding:10px;z-index:3}.skip:focus{top:1rem}section:target,figure:target{scroll-margin-block-start:1rem}
"""
# Local table scrolling is available if needed; no page-wide horizontal scroll.
for idx, table in enumerate(main.xpath(".//table"),1):
    parent = table.getparent()
    where = parent.index(table)
    wrap = etree.Element("div",attrib={"class":"table-region","role":"region","aria-label":f"טבלת מידע {idx}","tabindex":"0"})
    parent.remove(table)
    wrap.append(table)
    parent.insert(where,wrap)
main.set("id","main")
out = '<!doctype html>\n<html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Design Academy · M01-U01 · מועמד 0.2</title><style>'+css+skin+'</style></head><body><a class="skip" href="#main">דילוג לתוכן</a>'+html.tostring(main,encoding="unicode")+'</body></html>\n'
(learner/"unit-review.html").write_text(out,encoding="utf-8")
