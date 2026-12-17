import {createElement,useEffect,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import {DirectionProvider} from '@base-ui/react/direction-provider'
import {IconMoon,IconChevronDown} from '@tabler/icons-react'
import {BrandLockup} from '@/components/BrandAssets'
import {Button,buttonVariants} from '@/components/ui/button'
import {LearningNotice} from '@/components/LearningUI'
import {ReadingBoundary} from '@/components/ReadingBoundary'
import {projectCandidate,targetPath,unitPath} from './projectCandidate'
import type {PilotPage} from './projectCandidate'
import './pilot.css'
import './feedback/feedback.css'
import {CompletionIntro,CompletionActions} from './feedback/Completion'
import {Survey} from './feedback/Survey'
import {pilotFeedback} from './feedback/definition'
type Projection=ReturnType<typeof projectCandidate>
const url=(id:string,anchor?:string)=>'#'+targetPath(id)+(anchor?'?anchor='+encodeURIComponent(anchor):'')
function Checklist({items}:{items:string[]}){
 return <ul className="pilot-checklist">{items.map((item,i)=><li key={i}><label><input type="checkbox"/><span>{item}</span></label></li>)}</ul>
}
function renderNode(node:Node,key:string,projection:Projection,shift:number):ReactNode{
 if(node.nodeType===Node.TEXT_NODE)return node.textContent
 if(node.nodeType!==Node.ELEMENT_NODE)return null
 const e=node as Element
 const tag=e.localName
 const props:Record<string,unknown>={}
 for(const a of e.attributes){
  if(a.name==='class')props.className=a.value.split(/\s+/).map(c=>'pilot-'+c).join(' ')
  else if(a.name==='href'){
   const target=a.value.startsWith('#')?projection.anchors.get(a.value.slice(1)):undefined
   props.href=target?url(target.page,target.anchor):a.value
  }else if(a.name==='tabindex')props.tabIndex=Number(a.value)
  else props[a.name]=a.value
 }
 if(e.id)props.tabIndex=-1
 if(e.id==='self-check'){
  const list=e.querySelector('ul')!
  return <section {...props} key={key}>{Array.from(e.childNodes).map((c,i)=>c===list?<Checklist key={i} items={Array.from(list.children).map(li=>li.textContent??'')}/>:renderNode(c,key+'-'+i,projection,shift))}</section>
 }
 const h=/^h([2-5])$/.exec(tag)
 const renderedTag=h?'h'+Math.max(2,Number(h[1])-shift):tag
 return tag==='hr'?createElement(tag,{...props,key}):createElement(renderedTag,{...props,key},Array.from(e.childNodes).map((n,i)=>renderNode(n,key+'-'+i,projection,shift)))
}
function PageContent({page,projection}:{page:PilotPage;projection:Projection}){
 const shift=/^a0[345]$/.test(page.id)?2:1
 return <article className="learning-prose pilot-prose" data-pilot-page={page.id} key={page.id}>
  {page.nodes.map((n,i)=>renderNode(n,String(i),projection,shift))}
  {/^a0[345]$/.test(page.id)&&<details className="pilot-example"><summary>צ׳קליסט לבדיקה עצמית</summary><Checklist items={Array.from(projection.pages.find(p=>p.id==='practice')!.nodes.find(n=>n.id==='self-check')!.querySelectorAll('li')).map(li=>li.textContent??'')}/></details>}
 </article>
}
export function PilotApp({sourceUrl='/__pilot_local_candidate',staticReview=false,expectedSHA,deliveryRevision='local-review'}:{sourceUrl?:string;staticReview?:boolean;expectedSHA?:string;deliveryRevision?:string}={}){
 const [projection,setProjection]=useState<Projection>()
 const [failed,setFailed]=useState(false)
 const [dark,setDark]=useState(false)
 const [hash,setHash]=useState(location.hash)
 const [menu,setMenu]=useState(false)
 const heading=useRef<HTMLHeadingElement>(null)
 const menuTrigger=useRef<HTMLButtonElement>(null)
 const lastLocation=useRef<string|undefined>(undefined)
 useEffect(()=>{let alive=true;fetch(sourceUrl,{cache:'no-store'}).then(r=>{if(!r.ok||!r.headers.get('content-type')?.startsWith('text/plain'))throw Error('candidate unavailable');return r.arrayBuffer()}).then(async bytes=>{
  if(expectedSHA){
   const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
   if(actual!==expectedSHA)throw Error('candidate digest mismatch')
  }
  if(alive)setProjection(projectCandidate(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
 }).catch(()=>{if(alive)setFailed(true)});return()=>{alive=false}},[sourceUrl,expectedSHA])
 useEffect(()=>{const update=()=>{setHash(location.hash);setMenu(false)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);return()=>document.documentElement.classList.remove('dark')},[dark])
 const [path,query]=hash.replace(/^#/,'').split('?')
 const selected=projection?.pages.find(p=>targetPath(p.id)===(path||unitPath))
 const feedback=Boolean(projection&&path===targetPath('feedback'))
 const anchor=new URLSearchParams(query).get('anchor')
 useEffect(()=>{
  document.title=(feedback?'משוב על יחידת הלימוד':selected?.title??'Design Academy')+(staticReview?' | Design Academy':' | פיילוט מקומי')
  if(!projection)return
  const initial=lastLocation.current===undefined
  const changed=lastLocation.current!==hash
  lastLocation.current=hash
  if(!changed)return
  const target=anchor?document.getElementById(anchor):null
  if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'});return}
  if(!initial){window.scrollTo({top:0,behavior:'instant'});heading.current?.focus({preventScroll:true})}
 },[projection,hash,selected,anchor,staticReview,feedback])
 const pageIndex=projection?.pages.indexOf(selected!)??-1
 const next=projection?.pages[pageIndex+1]
 const previous=pageIndex>0?projection?.pages[pageIndex-1]:undefined
 return <DirectionProvider direction="rtl">
 <a className="skip-link" href="#main-heading" onClick={e=>{e.preventDefault();heading.current?.focus()}}>דילוג לתוכן</a>
 <header className="academy-header"><a className="brand-home-link" href={url('start')} dir="ltr"><BrandLockup darkMode={dark}/></a><span className="muted">M01-U02 · {staticReview?'יחידת פיילוט':'סביבת פיתוח מקומית'}</span><Button variant="outline" aria-pressed={dark} onClick={()=>setDark(v=>!v)}><IconMoon aria-hidden size={16}/>מצב כהה</Button></header>
 <div className="academy-layout" data-context="true">
 <aside className="course-context" onKeyDown={e=>{if(e.key==='Escape'&&menu){setMenu(false);menuTrigger.current?.focus()}}}><Button className="mobile-menu" variant="outline" ref={menuTrigger} aria-expanded={menu} aria-controls="pilot-nav" onClick={()=>setMenu(v=>!v)}><IconChevronDown aria-hidden size={16}/>פעילויות ביחידה</Button>
 <nav id="pilot-nav" aria-label="פעילויות ביחידה" data-open={menu}>{projection?.pages.map(p=><a href={url(p.id)} key={p.id} aria-current={p===selected?'page':undefined}>{p.title}</a>)}</nav></aside>
 <main className="academy-main pilot-main" data-reading="true"><nav className="academy-breadcrumb" aria-label="מיקום במסלול"><a href={url('start')}>מגרפיקה לחשיבה מוצרית</a></nav>
 <h1 id="main-heading" ref={heading} tabIndex={-1}>{feedback?'משוב על יחידת הלימוד':selected?.title??(failed?'התוכן לא זמין':projection?'עמוד לא נמצא':'מגרפיקה לחשיבה מוצרית')}</h1>
 <p className="muted pilot-review-label">{staticReview?'גרסת פיילוט 0.4':'מועמד 0.4 — לסקירה בלבד, טרם אושר למסירה.'}</p>
 {failed?<LearningNotice tone="error" title={staticReview?'לא ניתן לטעון את התוכן':'לא ניתן לטעון את המועמד המקומי'} announce>{staticReview?'נסו לרענן את העמוד. אם הבעיה נמשכת, פנו לחונכת.':'בדוק את המקור ואת ההרצה. אין פרסום או טעינת תוכן חלופי.'}</LearningNotice>:!projection?<p role="status">התוכן נטען…</p>:feedback?<Survey definition={pilotFeedback} revision={deliveryRevision} returnUrl={url('summary')}/>:!selected?<a href={url('start')}>חזרה ליחידה</a>:<>
 {selected.id==='summary'&&<CompletionIntro/>}
 <section className="pilot-reading" aria-label="תוכן הפעילות"><ReadingBoundary key={selected.id}><PageContent page={selected} projection={projection}/></ReadingBoundary></section>
 {selected.id==='summary'?<CompletionActions url={url}/>:<nav className="lesson-next" aria-label="המשך ביחידה"><a href={url('start')}>חזרה ליחידה</a>{previous&&<a href={url(previous.id)}>הקודם: {previous.title}</a>}{next&&<a className={buttonVariants({variant:'default',className:'pilot-next'})} href={url(next.id)}>הבא: {next.title}</a>}</nav>}</>}
 </main></div></DirectionProvider>
}
