import {createElement,useEffect,useMemo,useRef,useState} from 'react'
import type {ReactNode,CSSProperties} from 'react'
import {DirectionProvider} from '@base-ui/react/direction-provider'
import {IconMoon,IconChevronDown,IconCheck} from '@tabler/icons-react'
import {BrandLockup} from '@/components/BrandAssets'
import {Button,buttonVariants} from '@/components/ui/button'
import {Progress} from '@/components/ui/progress'
import {ReadingBoundary} from '@/components/ReadingBoundary'
import '../pilot/pilot.css'
import './module.css'

type Page={unit:string;version:string;unitTitle:string;slot:string;title:string;body:string;headingAnchor:string|null}
type Parsed=Page&{nodes:Element[];route:string}
export type ModuleProjection={pages:Page[];sources:Record<string,{commit:string;sha256:string}>}
const route=(unit:string,slot='start')=>'/path/entry/'+unit.toLowerCase()+(slot==='start'?'':'/'+slot)
const url=(p:Parsed,anchor?:string)=>'#'+p.route+(anchor?'?anchor='+encodeURIComponent(anchor):'')
const key='design-academy:m01-isolated-review:65a8449-a216c5f6'
const core=(p:Page)=>['l01','l02','l03','practice'].includes(p.slot)&&!(p.unit==='M01-U03'&&p.slot==='practice')
const tags=new Set('a aside bdi blockquote br caption code col colgroup details div em figcaption figure h1 h2 h3 h4 h5 h6 hr img li nav ol p pre section span strong summary table tbody td th thead tr ul'.split(' '))
const voidTags=new Set(['br','hr','img','col'])
const assets=new Set(['build.png','export.png','nesting.png','where.png','wrap.png'])
function link(h:string,page:Parsed,pages:Parsed[]){
 if(h.startsWith('https://'))return h
 if(h.startsWith('#')){
  const id=h.slice(1)
  const dest=pages.find(p=>p.unit===page.unit&&p.slot===id)??[page,...pages.filter(p=>p.unit===page.unit&&p!==page)].find(p=>p.headingAnchor===id||p.nodes.some(n=>n.id===id||[...n.querySelectorAll('[id]')].some(e=>e.id===id)))
  if(!dest)throw Error('Unresolved anchor '+h)
  return url(dest,dest.slot===id||dest.headingAnchor===id?undefined:id)
 }
 const name=h.split('/').at(-1)!
 const lesson=/^(M01-U0[1-4])-L(0[1-3])\.md$/.exec(name)
 const dest=lesson?pages.find(p=>p.unit===lesson[1]&&p.slot==='l'+lesson[2]):pages.find(p=>p.unit===page.unit&&p.slot===({ 'README.md':'start','practice.md':'practice','glossary.md':'glossary','comparison.html':'comparison'} as Record<string,string>)[name])
 if(!dest)throw Error('Unresolved learner link '+h)
 return url(dest)
}
function safeStyle(input:string):CSSProperties{
 const out:CSSProperties={}
 for(const item of input.split(';').filter(s=>s.trim())){
  const [k,v]=item.split(':').map(s=>s.trim())
  if(k==='width'&&/^\d+%$/.test(v))out.width=v
  else if(k==='position'&&['relative','absolute'].includes(v))out.position=v as 'relative'|'absolute'
  else if(k==='inset'&&v==='12px')out.inset=v
  else if(k==='text-align'&&['left','right','center'].includes(v))out.textAlign=v as 'left'|'right'|'center'
  else if(k==='color'&&v==='#124b91')out.color=v
  else if(k==='text-decoration'&&v==='underline')out.textDecoration=v
  else throw Error('Unrecognized source style '+item)
 }
 return out
}
function renderNode(n:Node,k:string,page:Parsed,pages:Parsed[]):ReactNode{
 if(n.nodeType===Node.TEXT_NODE)return n.textContent
 if(n.nodeType!==Node.ELEMENT_NODE)return null
 const el=n as Element,tag=el.localName
 if(!tags.has(tag))throw Error('Unsupported learner tag '+tag)
 const props:Record<string,unknown>={key:k}
 for(const a of el.attributes){
  if(a.name==='class')props.className=a.value.split(/\s+/).map(c=>'pilot-'+c).join(' ')
  else if(a.name==='href')props.href=link(a.value,page,pages)
  else if(a.name==='src'&&tag==='img'&&page.unit==='M01-U03'&&assets.has(a.value))props.src='./m01-assets/'+a.value
  else if(a.name==='style')props.style=safeStyle(a.value)
  else if(a.name==='tabindex')props.tabIndex=Number(a.value)
  else if(['id','role','scope','type','alt','dir','aria-label','aria-hidden'].includes(a.name))props[a.name]=a.value
  else throw Error('Unsupported learner attribute '+a.name)
 }
 if(el.id)props.tabIndex=-1
 if(tag==='img'&&!props.alt)throw Error('Missing learner image alt')
 // Closed disclosures are kept native; only explicit user navigation opens an anchored one.
 const heading=/^h([1-6])$/.exec(tag)
 const renderTag=heading?'h'+Math.max(2,Number(heading[1])-(page.unit==='M01-U03'?0:1)):tag
 const children=Array.from(el.childNodes).map((c,i)=>renderNode(c,k+'-'+i,page,pages))
 if(tag==='ul'&&(el.parentElement?.id==='self-check'||el.previousElementSibling?.textContent?.trim().match(/^(בדיקה עצמית|צ׳קליסט לבדיקה עצמית)$/))){
  return <ul {...props} className="pilot-checklist">{Array.from(el.children).map((item,i)=><li key={i}><label><input type="checkbox"/><span>{Array.from(item.childNodes).map((c,j)=>renderNode(c,k+'-'+i+'-'+j,page,pages))}</span></label></li>)}</ul>
 }
 if(tag==='table'&&!el.parentElement?.classList.contains('table-region')&&!el.parentElement?.classList.contains('table-wrap')&&!el.parentElement?.classList.contains('scroll'))return <div key={k} className="pilot-table-region" role="region" tabIndex={0} aria-label="טבלה לגלילה">{createElement(tag,props,children)}</div>
 return voidTags.has(tag)?createElement(tag,props):createElement(renderTag,props,children)
}
function readProgress(valid:Set<string>):string[]|null{
 try{const raw=localStorage.getItem(key);if(raw===null)return [];const data:unknown=JSON.parse(raw);if(!Array.isArray(data)||data.some(x=>typeof x!=='string'||!valid.has(x))||new Set(data).size!==data.length)return null;return data}catch{return null}
}
export function ModuleApp({projection}:{projection:ModuleProjection}){
 const pages=useMemo(()=>projection.pages.map(p=>({...p,route:route(p.unit,p.slot),nodes:Array.from(new DOMParser().parseFromString('<main>'+p.body+'</main>','text/html').querySelector('main')!.children)})),[projection])
 const units=pages.filter(p=>p.slot==='start')
 const valid=useMemo(()=>new Set(pages.filter(core).map(p=>p.route)),[pages])
 const [done,setDone]=useState<string[]|null>(()=>readProgress(valid))
 const [hash,setHash]=useState(location.hash)
 const [dark,setDark]=useState(false)
 const [menu,setMenu]=useState(false)
 const heading=useRef<HTMLHeadingElement>(null)
 const menuTrigger=useRef<HTMLButtonElement>(null)
 const first=useRef(true)
 const [path,query]=hash.slice(1).split('?')
 const overview=!path||path==='/path'
 const selected=pages.find(p=>p.route===path)
 const current=units.find(u=>u.unit===selected?.unit)
 const visible=pages.filter(p=>p.unit===selected?.unit&&p.slot!=='comparison')
 const order=pages.filter(p=>p.slot!=='comparison'&&p.slot!=='glossary')
 const index=selected?order.indexOf(selected):-1
 const next=index>=0?order[index+1]:undefined
 const previous=index>0?order[index-1]:undefined
 const anchor=new URLSearchParams(query).get('anchor')
 const nextRecommended=pages.find(p=>core(p)&&!done?.includes(p.route))
 useEffect(()=>{const change=()=>{setHash(location.hash);setMenu(false)};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);return()=>document.documentElement.classList.remove('dark')},[dark])
 useEffect(()=>{document.title=(selected?.title??'יסודות עיצוב מוצר')+' | Design Academy';const el=anchor&&document.getElementById(anchor);if(el){let parent=el.parentElement;while(parent){if(parent instanceof HTMLDetailsElement)parent.open=true;parent=parent.parentElement}el.focus();el.scrollIntoView({block:'start'})}else if(!first.current){heading.current?.focus();window.scrollTo({top:0,behavior:'instant'})}first.current=false},[hash,selected,anchor])
 function toggle(p:Parsed){if(!done)return;const latest=readProgress(valid);if(!latest){setDone(null);return}const updated=latest.includes(p.route)?latest.filter(x=>x!==p.route):[...latest,p.route];try{localStorage.setItem(key,JSON.stringify(updated));setDone(updated)}catch{setDone(null)}}
 return <DirectionProvider direction="rtl">
 <a className="skip-link" href="#main-heading" onClick={e=>{e.preventDefault();heading.current?.focus()}}>דילוג לתוכן</a>
 <header className="academy-header"><a className="brand-home-link" href="#/path" dir="ltr"><BrandLockup darkMode={dark}/></a><span className="muted">M01 · מועמד לסקירת צוות בלבד</span><Button variant="outline" aria-pressed={dark} onClick={()=>setDark(v=>!v)}><IconMoon aria-hidden size={16}/>מצב כהה</Button></header>
 <div className="academy-layout" data-context="true">
 <aside className="course-context" onKeyDown={e=>{if(e.key==='Escape'&&menu){setMenu(false);menuTrigger.current?.focus()}}}><Button className="mobile-menu" variant="outline" ref={menuTrigger} aria-expanded={menu} aria-controls="module-nav" onClick={()=>setMenu(v=>!v)}><IconChevronDown aria-hidden size={16}/>מסלול הלמידה</Button>
 <nav id="module-nav" aria-label="מסלול הלמידה" data-open={menu}><a href="#/path" aria-current={overview?'page':undefined}>כל יחידות המודול</a>{units.map(u=><div key={u.unit} className="m01-unit-nav"><a href={url(u)} aria-current={selected===u?'page':undefined}><span className="muted">{u.unit}</span><span>{u.unitTitle}</span></a>{u===current&&visible.filter(p=>p!==u).map(p=><a className="m01-activity-link" href={url(p)} key={p.route} aria-current={selected===p?'page':undefined}>{done?.includes(p.route)&&<IconCheck size={16} aria-label="סומן כהושלם"/>}{p.title}</a>)}</div>)}</nav></aside>
 <main className="academy-main pilot-main" data-reading="true"><nav className="academy-breadcrumb" aria-label="מיקום במסלול"><a href="#/path">מודול M01</a>{current&&<> / <a href={url(current)}>{current.unitTitle}</a></>}</nav>
 <h1 ref={heading} id="main-heading" tabIndex={-1}>{overview?'יסודות UX/UI ועיצוב מוצר':selected?.title??'עמוד לא נמצא'}</h1>
 {overview?<><p>ארבע יחידות הלימוד. אפשר ללמוד לפי הסדר, לדלג ולחזור בכל עת.</p>
 <section><h2>ההתקדמות שלי</h2>{done?<><Progress value={done.length/valid.size*100} aria-label="פעילויות שסומנו כהושלמו"/><p>{done.length} מתוך {valid.size} תחנות ליבה סומנו כהושלמו במכשיר זה. הסימון אינו הערכת כשירות או משוב מהחונכת.</p>{nextRecommended?<a className={buttonVariants({className:"pilot-next"})} href={url(nextRecommended)}>להמשך: {nextRecommended.title}</a>:<p>כל תחנות הליבה סומנו. אפשר לחזור לתרגול ולביקורת מקצועית.</p>}</>:<p role="status">לא ניתן לקרוא או לשמור התקדמות במכשיר. כל התוכן עדיין זמין.</p>}</section>
 {units.map(u=>{const items=pages.filter(p=>p.unit===u.unit&&core(p));return <section key={u.unit}><h2><a href={url(u)}>{u.unitTitle}</a></h2><p className="muted">{u.unit} · {done?items.filter(p=>done.includes(p.route)).length+' מתוך '+items.length+' תחנות סומנו':'התקדמות לא זמינה'}</p><ul>{pages.filter(p=>p.unit===u.unit&&p.slot!=='start'&&p.slot!=='comparison').map(p=><li key={p.route}><a href={url(p)}>{p.title}</a></li>)}</ul></section>})}</>:selected?<><p className="muted pilot-review-label">{selected.unit} · גרסת תוכן {selected.version}</p>
 <section className="pilot-reading" aria-label="תוכן הפעילות"><ReadingBoundary key={selected.route}><article className="learning-prose pilot-prose m01-prose" data-unit={selected.unit} data-pilot-page={selected.slot}>{selected.nodes.map((n,i)=>renderNode(n,String(i),selected,pages))}</article></ReadingBoundary></section>
 {core(selected)&&<section><h2>סימון אישי</h2><p className="muted">סימון השלמה אינו הגשה, ציון או אישור כשירות. סימוני הצ׳קליסט בגוף התרגול אינם נשמרים במעבר או ברענון.</p>{done?<Button variant="outline" aria-pressed={done.includes(selected.route)} onClick={()=>toggle(selected)}>{done.includes(selected.route)?'סומן כהושלם — בטל סימון':'סמן כהושלם'}</Button>:<p role="status">לא ניתן לשמור סימון במכשיר.</p>}</section>}
 <nav className="lesson-next" aria-label="המשך במסלול"><a href={url(current!)}>מפת היחידה</a>{selected.slot==='comparison'&&<a href={'#'+route(selected.unit,'l02')}>חזרה לשיעור השני</a>}{previous&&<a href={url(previous)}>הקודם: {previous.title}</a>}{next&&<a className={buttonVariants({variant:'default',className:'pilot-next'})} href={url(next)}>הבא: {next.title}</a>}{!next&&<a href="#/path">חזרה למסלול המודול</a>}</nav></>:<a href="#/path">חזרה למסלול המודול</a>}
 </main></div></DirectionProvider>
}
