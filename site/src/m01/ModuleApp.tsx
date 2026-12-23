import {createElement,useEffect,useMemo,useRef,useState} from 'react'
import type {ReactNode,CSSProperties} from 'react'
import {DirectionProvider} from '@base-ui/react/direction-provider'
import {IconMoon,IconSun,IconChevronDown,IconCheck,IconHome2,IconRoute,IconChartBar,IconMenu2,IconArrowLeft} from '@tabler/icons-react'
import {BrandLockup} from '@/components/BrandAssets'
import {Button,buttonVariants} from '@/components/ui/button'
import {ReadingBoundary} from '@/components/ReadingBoundary'
import '../pilot/pilot.css'
import './module.css'
import './experience.css'
import {Home,Journey,ProgressView,Completion,Count,CanvasArt} from './Experience'
import {loadReview, saveReview, seed, scenarios} from './experience-model'
import type {DemoState, Scenario} from './experience-model'

type Page={unit:string;version:string;unitTitle:string;slot:string;title:string;body:string;headingAnchor:string|null}
type Parsed=Page&{nodes:Element[];route:string}
export type ModuleProjection={pages:Page[];sources:Record<string,{commit:string;sha256:string}>}
const route=(unit:string,slot='start')=>'/path/entry/'+unit.toLowerCase()+(slot==='start'?'':'/'+slot)
const url=(p:Parsed,anchor?:string)=>'#'+p.route+(anchor?'?anchor='+encodeURIComponent(anchor):'')
const core=(p:Page)=>['l01','l02','l03','practice'].includes(p.slot)&&!(p.unit==='M01-U03'&&p.slot==='practice')
const tags=new Set('a aside bdi blockquote br caption code col colgroup details div em figcaption figure h1 h2 h3 h4 h5 h6 hr img li nav ol p pre section span strong summary table tbody td th thead tr ul'.split(' '))
const voidTags=new Set(['br','hr','img','col'])
const assets=new Set(['build.png','export.png','nesting.png','where.png','wrap.png'])
const embeddedAssets=(globalThis as typeof globalThis & {__PEX_REVIEW_IMAGES__?:Record<string,string>}).__PEX_REVIEW_IMAGES__
const reviewImage=(name:string)=>embeddedAssets?.[name]??'./m01-assets/'+name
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
  else if(a.name==='src'&&tag==='img'&&page.unit==='M01-U03'&&assets.has(a.value))props.src=reviewImage(a.value)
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
export function ModuleApp({projection}:{projection:ModuleProjection}){
 const pages=useMemo(()=>projection.pages.map(p=>({...p,route:route(p.unit,p.slot),nodes:Array.from(new DOMParser().parseFromString('<main>'+p.body+'</main>','text/html').querySelector('main')!.children)})),[projection])
 const units=pages.filter(p=>p.slot==='start')
 const stations=useMemo(()=>pages.filter(core),[pages])
 const valid=useMemo(()=>stations.map(p=>p.route),[stations])
 const [state,setState]=useState<DemoState>(()=>loadReview(valid))
 const done=state.scenario==='unknown'?null:state.done
 const [hash,setHash]=useState(location.hash)
 const [dark,setDark]=useState(false)
 const [menu,setMenu]=useState(false)
 const [globalMenu,setGlobalMenu]=useState(false)
 const [notice,setNotice]=useState('')
 const [completion,setCompletion]=useState<Parsed|null>(null)
 const menuTrigger=useRef<HTMLButtonElement>(null)
 const globalTrigger=useRef<HTMLButtonElement>(null)
 const first=useRef(true)
 const [path,query]=hash.slice(1).split('?')
 const home=!path||path==='/'
 const overview=path==='/path'
 const progress=path==='/progress'
 const selected=pages.find(p=>p.route===path)
 const current=units.find(u=>u.unit===selected?.unit)
 const visible=pages.filter(p=>p.unit===selected?.unit&&p.slot!=='comparison')
 const order=pages.filter(p=>p.slot!=='comparison'&&p.slot!=='glossary')
 const index=selected?order.indexOf(selected):-1
 const next=index>=0?order[index+1]:undefined
 const previous=index>0?order[index-1]:undefined
 const anchor=new URLSearchParams(query).get('anchor')
 const revision=state.scenario==='revision'&&!state.revised?stations.find(p=>p.unit==='M01-U02'&&p.slot==='practice'):undefined
 const nextRecommended=stations.find(p=>p.route===state.started&&!done?.includes(p.route))??stations.find(p=>!done?.includes(p.route))
 function update(nextState:DemoState,scenarioChange=false){
  if(!scenarioChange&&(state.scenario==='unknown'||state.scenario==='save-error')){setNotice('לא ניתן לאמת שמירה במצב זה. לא שונתה ההתקדמות.');return false}
  if(!saveReview(nextState)){setNotice('לא ניתן לאמת שמירה בדפדפן. לא שונתה ההתקדמות.');return false}
  setState(nextState);setNotice('');return true
 }
 function scenarioChange(s:Scenario){setCompletion(null);if(update(seed(s,valid),true)){location.hash='#/';setMenu(false);setGlobalMenu(false)}}
 function toggle(p:Parsed){if(!done)return;const marked=done.includes(p.route);const updated=marked?done.filter(x=>x!==p.route):[...done,p.route];if(update({...state,done:updated,started:state.started===p.route?null:state.started})){setCompletion(marked?null:p);if(marked)setTimeout(()=>document.getElementById('pex-mark')?.focus(),0)}}
 function closeCompletion(){setCompletion(null);setTimeout(()=>document.getElementById('pex-mark')?.focus(),0)}
 useEffect(()=>{const change=()=>{setHash(location.hash);setMenu(false);setGlobalMenu(false);setCompletion(null);setNotice('')};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
 useEffect(()=>{document.documentElement.classList.add('pex-review');return()=>document.documentElement.classList.remove('pex-review')},[])
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);return()=>document.documentElement.classList.remove('dark')},[dark])
 useEffect(()=>{document.title=(selected?.title??(home?'דף הבית':progress?'ההתקדמות שלי':'מסלול הלמידה'))+' | Design Academy';const el=anchor&&document.getElementById(anchor);if(el){let parent=el.parentElement;while(parent){if(parent instanceof HTMLDetailsElement)parent.open=true;parent=parent.parentElement}el.focus();el.scrollIntoView({block:'start'})}else if(!first.current){document.getElementById('main-heading')?.focus();window.scrollTo({top:0,behavior:'instant'})}first.current=false},[hash,selected,anchor,home,progress])
 // Remember an opened core activity, not completion or an exact reading position.
 useEffect(()=>{if(selected&&core(selected)&&done&&!done.includes(selected.route)&&state.started!==selected.route&&state.scenario!=='save-error'){const n={...state,started:selected.route};if(saveReview(n))setState(n)}},[selected?.route,state.scenario])
 const nav=[{path:'/',label:'בית',icon:IconHome2},{path:'/path',label:'מסלול הלמידה',icon:IconRoute},{path:'/progress',label:'ההתקדמות שלי',icon:IconChartBar}]
 return <DirectionProvider direction="rtl"><div className="pex-app">
 <a className="skip-link" href="#main-heading" onClick={e=>{e.preventDefault();document.getElementById('main-heading')?.focus()}}>דילוג לתוכן</a>
 <div className="pex-review-bar"><div><span>אבטיפוס עיצובי · נתוני הדגמה בלבד</span><label htmlFor="pex-scenario">תרחיש ביקורת</label><select id="pex-scenario" value={state.scenario} onChange={e=>scenarioChange(e.target.value as Scenario)}>{scenarios.map(s=><option value={s.id} key={s.id}>{s.label}</option>)}</select></div></div>
 <div className="pex-header-wrap"><header className="academy-header pex-header" onKeyDown={e=>{if(e.key==='Escape'&&globalMenu){setGlobalMenu(false);globalTrigger.current?.focus()}}}><a className="brand-home-link" href="#/" dir="ltr"><BrandLockup darkMode={dark}/></a><Button variant="ghost" className="mobile-menu" ref={globalTrigger} aria-expanded={globalMenu} aria-controls="pex-global-nav" onClick={()=>setGlobalMenu(v=>!v)}><IconMenu2 size={22} aria-hidden/>תפריט</Button><nav id="pex-global-nav" aria-label="ניווט ראשי" data-open={globalMenu}>{nav.map(n=><a key={n.path} href={'#'+n.path} aria-current={(home&&n.path==='/')||(overview&&n.path==='/path')||(progress&&n.path==='/progress')?'page':undefined} data-active={(home&&n.path==='/')||((overview||!!selected)&&n.path==='/path')||(progress&&n.path==='/progress')}><n.icon size={19} aria-hidden/>{n.label}</a>)}</nav><Button variant="ghost" className="pex-theme" aria-label={dark?'מעבר למצב בהיר':'מעבר למצב כהה'} aria-pressed={dark} onClick={()=>setDark(v=>!v)}>{dark?<IconSun size={22} aria-hidden/>:<IconMoon size={22} aria-hidden/>}</Button></header></div>
 {notice&&<p className="pex-global-notice" role="alert">{notice}</p>}
 {home?<main className="pex-workspace"><Home state={state} done={done} stations={stations} units={units} next={nextRecommended} revision={revision} onGoal={goal=>update({...state,goal})}/></main>:overview?<main className="pex-workspace"><Journey units={units} stations={stations} all={pages} done={done} current={done===null?undefined:revision??nextRecommended}/></main>:progress?<main className="pex-workspace"><ProgressView state={state} done={done} units={units} stations={stations} onGoal={goal=>update({...state,goal})} onArtifact={()=>update({...state,artifact:true})} onRevision={()=>update({...state,revised:true})}/></main>:
 <div className="academy-layout pex-reading-layout" data-context="true">
 <aside className="course-context pex-reading-sidebar" onKeyDown={e=>{if(e.key==='Escape'&&menu){setMenu(false);menuTrigger.current?.focus()}}}><Button className="mobile-menu" variant="outline" ref={menuTrigger} aria-expanded={menu} aria-controls="module-nav" onClick={()=>setMenu(v=>!v)}><IconChevronDown aria-hidden size={16}/>מסלול היחידה</Button>
 <nav id="module-nav" aria-label="מסלול היחידה" data-open={menu}><a className="pex-back-path" href="#/path"><IconRoute size={18} aria-hidden/>כל יחידות המודול</a>{units.map(u=><div key={u.unit} className="m01-unit-nav"><a href={url(u)} aria-current={selected===u?'page':undefined}><span className="muted">{u.unit}</span><span>{u.unitTitle}</span></a>{u===current&&visible.filter(p=>p!==u).map(p=><a className="m01-activity-link" href={url(p)} key={p.route} aria-current={selected===p?'page':undefined}>{done?.includes(p.route)&&<IconCheck size={16} aria-label="סומן כהושלם"/>}{p.title}</a>)}</div>)}</nav></aside>
 <main className="academy-main pilot-main pex-reading" data-reading="true"><nav className="academy-breadcrumb" aria-label="מיקום במסלול"><a href="#/path">מודול M01</a>{current&&<> / <a href={url(current)}>{current.unitTitle}</a></>}</nav>
 <h1 id="main-heading" tabIndex={-1}>{selected?.title??'עמוד לא נמצא'}</h1>
 {selected?<><div className="pex-reading-meta"><span>{selected.unit} · גרסת תוכן {selected.version}</span>{core(selected)&&<Count done={done?.filter(p=>stations.some(s=>s.route===p&&s.unit===selected.unit)).length??null} total={stations.filter(p=>p.unit===selected.unit).length} label="התקדמות ביחידה"/>}</div>
 <section className="pilot-reading" aria-label="תוכן הפעילות"><ReadingBoundary key={selected.route}><article className="learning-prose pilot-prose m01-prose" data-unit={selected.unit} data-pilot-page={selected.slot}>{selected.nodes.map((n,i)=>renderNode(n,String(i),selected,pages))}</article></ReadingBoundary></section>
 {selected.unit==='M01-U03'&&selected.slot==='l03'&&<aside className="pex-lesson-play" aria-labelledby="pex-play-heading"><div><h2 id="pex-play-heading">הדגמה קצרה: יישור אלמנטים</h2><p>נסו לשנות את הקומפוזיציה ולהשוות בין המצבים. המחשה אינטראקטיבית לביקורת עיצובית בלבד, ללא סימון השלמה.</p></div><CanvasArt/></aside>}
 {core(selected)&&<section className="pex-mark-panel"><span className="pex-small-icon pex-goal-icon"><IconCheck size={24} aria-hidden/></span><div><h2>סימון אישי</h2><p className="muted">סימון השלמה אינו הגשה, ציון או אישור כשירות. סימוני הצ׳קליסט בגוף התרגול אינם נשמרים במעבר או ברענון.</p>{done?<Button id="pex-mark" variant={done.includes(selected.route)?'outline':'default'} aria-pressed={done.includes(selected.route)} onClick={()=>toggle(selected)}>{done.includes(selected.route)?'סומן כהושלם — בטל סימון':'סמן כהושלם'}</Button>:<p role="status">לא ניתן לשמור סימון במצב זה.</p>}{revision?.route===selected.route&&<Button variant="ghost" onClick={()=>update({...state,revised:true})}>דיווח על תיקון</Button>}</div></section>}
 <nav className="lesson-next" aria-label="המשך במסלול"><a href={url(current!)}>מפת היחידה</a>{selected.slot==='comparison'&&<a href={'#'+route(selected.unit,'l02')}>חזרה לשיעור השני</a>}{previous&&<a href={url(previous)}>הקודם: {previous.title}</a>}{next&&<a className={buttonVariants({variant:'default',className:'pilot-next'})} href={url(next)}>הבא: {next.title}<IconArrowLeft size={18} aria-hidden/></a>}{!next&&<a href="#/path">חזרה למסלול המודול</a>}</nav></>:<a href="#/path">חזרה למסלול המודול</a>}
 </main></div>}
 {completion&&done&&<Completion station={completion} done={done.length} total={stations.length} unitDone={stations.filter(p=>p.unit===completion.unit).every(p=>done.includes(p.route))} allDone={stations.every(p=>done.includes(p.route))} next={stations.find(p=>!done.includes(p.route))} onDismiss={closeCompletion} onNavigate={()=>setCompletion(null)} onUndo={()=>toggle(completion)}/>}
 </div></DirectionProvider>
}
