import {useEffect,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import {LearningNotice} from '@/components/LearningUI'
import {Button} from '@/components/ui/button'
import {IconMoon,IconMenu2,IconChevronDown,IconChevronLeft} from '@tabler/icons-react'
import {activities,getRoute,href,primary} from './navigation'
import {getEntry,catalog,formative,glossaryTerms} from './content/catalog'
import {termPath} from './content/glossary'
import {GlossaryPanel} from './content/GlossaryPanel'
import {FormativePanel} from './content/FormativePanel'
import {useProgress} from './progress/useProgress'
import {BackupPanel} from './progress/BackupPanel'
import {DemoEvidencePanel} from './progress/DemoEvidencePanel'
import {JourneyPanel} from './progress/JourneyPanel'
import type {JourneyItem} from './progress/journey'
import {summarizeV2} from './progress/model-v2'
import {ContentBody} from './content/ContentBody'
const journeyItems:JourneyItem[]=catalog.entries.filter(e=>e.kind==='lesson'||e.kind==='practice').map(e=>({id:e.id,version:e.version,title:e.title,path:e.kind==='lesson'?'/path/demo/lesson':'/path/demo/task',classification:'core',available:true,feedbackRequired:e.kind==='practice'}))
const moduleTitle=getEntry('DEMO-M01')?.title??'מודול דמיוני'
const unitTitle=getEntry('DEMO-M01-U01')?.title??'יחידה דמיונית'
export function Shell({dark,onTheme,gallery}:{dark:boolean;onTheme:()=>void;gallery:ReactNode}){
 const [hash,setHash]=useState(location.hash)
 const [menu,setMenu]=useState(false)
 const [context,setContext]=useState(false)
 const heading=useRef<HTMLHeadingElement>(null)
 const menuTrigger=useRef<HTMLButtonElement>(null)
 const contextTrigger=useRef<HTMLButtonElement>(null)
 const referenceLink=useRef<HTMLAnchorElement>(null)
 const referenceOrigin=useRef<number|null>(null)
 const route=getRoute(hash)
 const path=route?.path
 const library=path==='/library'||(path?.startsWith('/library/')??false)
 const selectedTerm=glossaryTerms.find(t=>termPath(t.id)===path)
 const {snapshot,error,mark,restore,migrate,report}=useProgress()
 const writable=snapshot.status==='ready'||snapshot.status==='missing'
 const data='data' in snapshot?snapshot.data:undefined
 const summary=data?summarizeV2(data,catalog.entries.filter(e=>e.kind==='lesson'||e.kind==='practice')):undefined
 const course=path?.startsWith('/path/demo')??false
 const entry=getEntry(path==='/path/demo/lesson'?'DEMO-M01-U01-L01':path==='/path/demo/task'?'DEMO-M01-U01-A01':path==='/path/demo'?'DEMO-M01-U01':'')
 const trackable=entry&&(entry.kind==='lesson'||entry.kind==='practice')?entry:undefined
 const completed=trackable&&data?.activities.some(a=>a.id===trackable.id&&a.contentVersion===trackable.version&&a.state==='completed')
 const started=trackable&&data?.activities.some(a=>a.id===trackable.id&&a.contentVersion===trackable.version&&a.state==='in_progress')
 const journeyProps={items:journeyItems,snapshot,moduleTitle,unitTitle}
 const notice=snapshot.status==='legacy'?'נמצאה התקדמות מגרסה קודמת.':snapshot.status==='missing'?'לא נמצאה היסטוריית התקדמות בדפדפן זה.':snapshot.status==='corrupt'?'לא ניתן לקרוא את ההתקדמות. הנתונים לא שונו.':snapshot.status==='unavailable'?'האחסון המקומי אינו זמין.':null
 useEffect(()=>{const update=()=>{setHash(location.hash);setMenu(false);setContext(false)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
 useEffect(()=>{document.title=(route?.label??'עמוד לא נמצא')+' | Design Academy';if(path==='/path/demo/lesson'&&referenceOrigin.current!==null){const y=referenceOrigin.current;referenceOrigin.current=null;referenceLink.current?.focus({preventScroll:true});window.scrollTo({top:y,behavior:'instant'});return}if(!library)referenceOrigin.current=null;if(hash)heading.current?.focus()},[hash,route,path,library])
 const storagePanel=path==='/progress'?<section className="progress-storage" aria-labelledby="progress-storage-title"><h2 id="progress-storage-title">התקדמות מקומית בדוגמה</h2>{notice&&<p>{notice}</p>}{snapshot.status==='legacy'&&<><p>אפשר לשדרג {snapshot.data.activities.length} רשומות פעילות. העותק המקורי יישאר ללא שינוי. לא ייווצרו הערכות או הישגים חדשים.</p><Button onClick={migrate}>אישור שדרוג ההתקדמות</Button></>}{error&&<LearningNotice tone="error" title="השמירה לא אומתה." announce>בדקו את המידע ונסו שוב.</LearningNotice>}{snapshot.status==='ready'&&summary&&<><p>{summary.completed} מתוך {summary.total} פעילויות דוגמה</p>{summary.historical>0&&<p>{summary.historical} רשומות מגרסאות קודמות או מפעילויות לא זמינות.</p>}</>}<p>השלמה בדיווח עצמי בלבד, לא הערכת כשירות. אין סנכרון בין מכשירים. מחיקת נתוני הדפדפן עלולה למחוק את ההתקדמות.</p><a href={href('/path')}>חזרה למסלול</a></section>:null
 const current=(p:string)=>path===p?'page' as const:undefined
 return <><a className="skip-link" href="#main-heading" onClick={e=>{e.preventDefault();heading.current?.focus()}}>דילוג לתוכן</a>
 <header className="academy-header" onKeyDown={e=>{if(e.key==='Escape'&&menu&&menuTrigger.current?.getClientRects().length){e.preventDefault();setMenu(false);menuTrigger.current.focus()}}}><a href={href('/')} dir="ltr">Design Academy</a><Button ref={menuTrigger} className="mobile-menu" variant="outline" aria-expanded={menu} aria-controls="global-nav" onClick={()=>{setContext(false);setMenu(v=>!v)}}><IconMenu2 aria-hidden="true" size={16}/>תפריט ראשי</Button><nav id="global-nav" aria-label="ניווט ראשי" data-open={menu}>{primary.map(p=><a key={p.path} href={href(p.path)} aria-current={current(p.path)} data-active={p.path==='/path'&&course||p.path==='/library'&&library||path===p.path}>{p.label}</a>)}</nav><Button variant="outline" aria-pressed={dark} onClick={onTheme}><IconMoon aria-hidden="true" size={16}/>מצב כהה</Button></header>
 <div className="academy-layout" data-context={course}>
 {course&&<aside className="course-context" onKeyDown={e=>{if(e.key==='Escape'&&context&&contextTrigger.current?.getClientRects().length){e.preventDefault();setContext(false);contextTrigger.current.focus()}}}><Button ref={contextTrigger} className="mobile-menu" variant="outline" aria-expanded={context} aria-controls="course-nav" onClick={()=>{setMenu(false);setContext(v=>!v)}}><IconChevronDown aria-hidden="true" size={16}/>פעילויות ביחידה</Button><nav id="course-nav" aria-label="פעילויות ביחידה" data-open={context}><p className="context-unit">{unitTitle}</p>{activities.map(p=><a key={p.path} href={href(p.path)} aria-current={current(p.path)}>{p.label}</a>)}</nav></aside>}
 <main className="academy-main" data-reading={path==='/path/demo/lesson'||path==='/path/demo/task'}>{course&&<nav className="academy-breadcrumb" aria-label="מיקום במסלול"><ol><li><a href={href('/path')}>מסלול ההכשרה</a></li><li><IconChevronLeft size={14} aria-hidden="true"/><span>{moduleTitle}</span></li>{path!=='/path/demo'&&<li><IconChevronLeft size={14} aria-hidden="true"/><a href={href('/path/demo')}>{unitTitle}</a></li>}<li><IconChevronLeft size={14} aria-hidden="true"/><span aria-current="page">{route?.label}</span></li></ol></nav>}<h1 id="main-heading" ref={heading} tabIndex={-1}>{route?.label??'עמוד לא נמצא'}</h1><p className="muted">סביבת פיתוח — תוכן דמיוני בלבד, לא שיעור מאושר.</p>
 {path==='/components'?gallery:!route?<section><p>הכתובת אינה זמינה.</p><a href={href('/')}>חזרה לראשי</a></section>:path==='/'?<JourneyPanel {...journeyProps} view="home"/>:path==='/path'?<JourneyPanel {...journeyProps} view="path"/>:library?<GlossaryPanel terms={glossaryTerms} selected={selectedTerm}/>:path==='/progress'?null:course?<section className="lesson-content" data-kind={entry?.kind} aria-label="תוכן הפעילות">{entry?<><div className="lesson-objectives"><h2>מטרות הדוגמה</h2><ul className="list-disc ps-6">{entry.objectives.map(o=><li key={o}>{o}</li>)}</ul></div><article className="lesson-article"><ContentBody body={entry.body}/>{path==='/path/demo/lesson'&&<p className="my-4"><a ref={referenceLink} href={href(termPath('DEMO-TERM-AVAILABILITY'))} onClick={()=>{referenceOrigin.current=window.scrollY}}>זמינות — <bdi lang="en" dir="ltr">Availability</bdi> במילון</a></p>}</article></>:<p>תוכן היחידה יתווסף רק לאחר אישור.</p>}</section>:<section><p>התוכן טרם זמין. אין חשבון או נתוני לומד אמיתיים בסביבת הדוגמה.</p><a href={href('/')}>חזרה לראשי</a></section>}
 {path==='/path/demo'&&<JourneyPanel {...journeyProps} view="unit"/>}
 {path==='/progress'&&snapshot.status!=='ready'&&storagePanel}
 {path==='/progress'&&<JourneyPanel {...journeyProps} view="progress"/>}
 {path==='/path/demo/lesson'&&<FormativePanel content={formative}/>}
 {trackable&&<section className="activity-completion" aria-labelledby="completion-title"><h2 id="completion-title">התקדמות בדוגמה</h2>{notice&&<p>{notice}</p>}{snapshot.status==='legacy'&&<a href={href('/progress')}>לשדרוג ההתקדמות</a>}{error&&<LearningNotice tone="error" title="השמירה לא אומתה." announce>בדקו את המידע ונסו שוב.</LearningNotice>}{completed?<p>הפעילות הושלמה בדיווח עצמי.</p>:<div className="actions">{started?<p>הפעילות בתהליך.</p>:<Button variant="outline" disabled={!writable} onClick={()=>mark({id:trackable.id,contentVersion:trackable.version,state:'in_progress'})}>סימון התחלת פעילות</Button>}<Button disabled={!writable} onClick={()=>mark({id:trackable.id,contentVersion:trackable.version,state:'completed'})}>סימון השלמת פעילות</Button></div>}<p className="muted">הדיווח נשמר בדפדפן בלבד ואינו מעיד על כשירות מקצועית.</p></section>}
 {data&&(path==='/path/demo/task'||path==='/progress')&&<DemoEvidencePanel data={data} writable={writable} report={report} readOnly={path==='/progress'}/>}
 {course&&<nav className="lesson-next" aria-label="המשך ביחידה"><a href={href('/path')}>חזרה למסלול</a>{path==='/path/demo'?<a href={href('/path/demo/lesson')}>לשיעור לדוגמה</a>:path==='/path/demo/lesson'?<a href={href('/path/demo/task')}>לתרגיל לדוגמה</a>:<a href={href('/path/demo')}>חזרה ליחידה</a>}</nav>}
 {path==='/progress'&&snapshot.status==='ready'&&storagePanel}
 {path==='/progress'&&<BackupPanel snapshot={snapshot} restore={restore}/>}
 <footer><a href={href('/help')}>עזרה</a> · <a href={href('/components')}>קטלוג רכיבים — פיתוח</a></footer></main></div></>
}
