// Projection of exactly one frozen learner HTML. No raw HTML is mounted.
// Only source sections, static HTML tags, known attributes, and frozen links
// are accepted. Heading and URL changes are presentation-only.
export const unitPath='/path/entry/m01-u02'
export const targetPath=(id:string)=>id==='start'?unitPath:
 id.startsWith('l0')||/^a0[345]$/.test(id)?unitPath+'-'+id:unitPath+'/'+id
export type PilotPage={id:string;title:string;nodes:Element[]}
const expected=['start','l01','l02','l03','practice','assessment','summary','glossary']
const tags=new Set('section div p ul ol li strong bdi h2 h3 h4 h5 table thead tbody tr th td caption a figure figcaption span details summary aside hr'.split(' '))
const attrs=new Set(['id','class','href','scope','tabindex','role','aria-label','aria-hidden'])
const classes=new Set('field lesson-subheading mock kicker panel bar screen table-wrap mock-title btn action visual selected small fieldlabel chapter status practice-visual example big scroll form draft poster branch issue views note inactive'.split(' '))
const sourceLinks=new Set([
 'https://www.nngroup.com/articles/ten-usability-heuristics/','https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs',
 'https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works','https://www.designcouncil.org.uk/resources/framework-for-innovation/',
 'https://www.nngroup.com/articles/problem-statements/','https://www.nngroup.com/articles/definition-user-experience/',
 'https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs','https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing'
])
function assert(ok:unknown,msg:string):asserts ok{if(!ok)throw Error('PILOT_LOCAL: '+msg)}
export function projectCandidate(html:string){
 const doc=new DOMParser().parseFromString(html,'text/html')
 const main=doc.querySelector('main')
 assert(main&&doc.documentElement.lang==='he'&&doc.documentElement.dir==='rtl','unexpected learner envelope')
 const sections=Array.from(main.querySelectorAll(':scope > section'))
 assert(sections.map(e=>e.id).join(',')===expected.join(','),'unexpected sections')
 for(const section of sections)for(const el of [section,...section.querySelectorAll('*')]){
  assert(tags.has(el.localName),'unexpected element '+el.localName)
  for(const a of el.attributes)assert(attrs.has(a.name),'unexpected attribute '+a.name)
  for(const c of el.classList)assert(classes.has(c),'unexpected class '+c)
  if(el.hasAttribute('href')){
   const href=el.getAttribute('href')!
   assert(href.startsWith('#')?doc.getElementById(href.slice(1)):sourceLinks.has(href),'unexpected link')
  }
 }
 const pages:PilotPage[]=[]
 const add=(id:string,title:string,nodes:Element[])=>pages.push({id,title,nodes})
 for(const s of sections){
  const nodes=Array.from(s.children)
  const heading=nodes.shift()
  assert(heading?.localName==='h2'&&heading.textContent,'missing page heading')
  if(s.id!=='practice'){add(s.id,heading.textContent,nodes);continue}
  // Split only at the two existing horizontal separators and the first
  // practice heading; preserve all learner elements exactly once.
  const first=nodes.findIndex(n=>n.localName==='h3'&&n.nextElementSibling?.textContent?.startsWith('תרחיש:'))
  assert(first>0,'missing core practice boundary')
  add('practice',heading.textContent,nodes.slice(0,first))
  const groups:Element[][]=[[]]
  for(const n of nodes.slice(first)){if(n.localName==='hr')groups.push([]);else groups.at(-1)!.push(n)}
  assert(groups.length===3,'expected three core practices')
  groups.forEach((group,i)=>{
   const title=group.shift()
   assert(title?.localName==='h3'&&title.textContent,'missing practice heading')
   add('a0'+(i+3),title.textContent,group)
  })
 }
 const anchors=new Map<string,{page:string;anchor?:string}>()
 for(const page of pages){
  anchors.set(page.id,{page:page.id})
  for(const n of page.nodes)for(const e of [n,...n.querySelectorAll('[id]')]){
   if(!e.id)continue
   assert(!anchors.has(e.id)||e.id===page.id,'duplicate content anchor')
   anchors.set(e.id,{page:page.id,anchor:e.id})
  }
 }
 for(const page of pages)for(const n of page.nodes)for(const a of [...(n.matches('a')?[n]:[]),...n.querySelectorAll('a')]){
  const h=a.getAttribute('href')!
  assert(!h.startsWith('#')||anchors.has(h.slice(1)),'unmapped anchor')
 }
 return {pages,anchors}
}
