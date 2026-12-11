import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import {UnitNavigation} from '@/components/UnitNavigation'
import {BrandLockup} from '@/components/BrandAssets'
import {LearningNotice} from '@/components/LearningUI'
import {Button} from '@/components/ui/button'
import {IconMoon,IconMenu2,IconChevronDown,IconChevronLeft} from '@tabler/icons-react'
import {learningIndex,getRoute,href,primary,curriculumOutline,outlineUnits} from './navigation'
import {getEntry,formative,glossaryTerms,openCheck,planFor} from './content/catalog'
import {termPath} from './content/glossary'
import {GlossaryPanel} from './content/GlossaryPanel'
import {PrerequisiteNote} from './content/PrerequisiteNote'
import {OpenCheck} from './content/OpenCheck'
import {ResetPanel} from './progress/ResetPanel'
import {GoalPanel} from './progress/GoalPanel'
import {FormativePanel} from './content/FormativePanel'
import {useProgress} from './progress/useProgress'
import {BackupPanel} from './progress/BackupPanel'
import {DemoEvidencePanel} from './progress/DemoEvidencePanel'
import {JourneyPanel} from './progress/JourneyPanel'
import type {JourneyItem} from './progress/journey'
import {summarizeV2} from './progress/model-v2'
import {DEMO_TASK} from './progress/demo-evidence'
import {CurriculumPanel} from './content/CurriculumPanel'
import {outlinePath} from './content/curriculum-outline'
import {ReadingBoundary} from '@/components/ReadingBoundary'
const LessonReading=lazy(()=>import('./content/LessonReading'))
const journeyItems:JourneyItem[]=learningIndex.routes.filter(r=>r.kind!=='unit').map(r=>{
 const e=getEntry(r.entryId)!
 const plan=planFor(e.id)!
 return {id:e.id,version:e.version,title:e.title,path:r.path,classification:plan.classification,available:plan.available,feedbackRequired:plan.feedbackRequired}
})
export function Shell({dark,onTheme,gallery}:{dark:boolean;onTheme:()=>void;gallery:ReactNode}){
 const [hash,setHash]=useState(location.hash)
 const [menu,setMenu]=useState(false)
 const [context,setContext]=useState(false)
 const heading=useRef<HTMLHeadingElement>(null)
 const menuTrigger=useRef<HTMLButtonElement>(null)
 const contextTrigger=useRef<HTMLButtonElement>(null)
 const referenceOrigin=useRef<{path:string;y:number;termId:string}|null>(null)
 const route=getRoute(hash)
 const path=route?.path
 const outlineUnit=outlineUnits.find(u=>outlinePath(u.id)===path)
 const library=path==='/library'||(path?.startsWith('/library/')??false)
 const selectedTerm=glossaryTerms.find(t=>termPath(t.id)===path)
 const {snapshot,error,mark,restore,migrate,report,reset}=useProgress()
 const writable=snapshot.status==='ready'||snapshot.status==='missing'
 const data='data' in snapshot?snapshot.data:undefined
 const summary=data?summarizeV2(data,journeyItems.filter(i=>i.available&&i.classification==='core')):undefined
 const course=!!route?.entryId
 const entry=getEntry(route?.entryId??'')
 const group=learningIndex.groupFor(route?.unitId??'')
 const unitTitle=group?.unitTitle??'מסלול ההכשרה'
 const moduleTitle=group?.moduleTitle??'מסלול ההכשרה'
 const nextRoute=entry?learningIndex.nextFor(entry.id):undefined
 const previousRoute=entry&&group?group.activities.slice(0,Math.max(0,group.activities.findIndex(a=>a.entryId===entry.id))).reverse().find(a=>planFor(a.entryId)?.available):undefined
 const unavailable=!!entry&&planFor(entry.id)?.available===false
 const relatedTerms=glossaryTerms.filter(t=>entry&&t.lessonIds.includes(entry.id))
 const lessonFormative=route?.kind==='lesson'&&entry?.kind==='lesson'&&!unavailable&&entry.id===formative.lessonId&&entry.version===formative.lessonVersion?formative:undefined
 const trackable=entry&&!unavailable&&(entry.kind==='lesson'||entry.kind==='practice')?entry:undefined
 const completed=trackable&&data?.activities.some(a=>a.id===trackable.id&&a.contentVersion===trackable.version&&a.state==='completed')
 const started=trackable&&data?.activities.some(a=>a.id===trackable.id&&a.contentVersion===trackable.version&&a.state==='in_progress')
 const journeyProps={items:journeyItems,snapshot,groups:learningIndex.groups}
 const unitItems=journeyItems.filter(i=>group?.activities.some(a=>a.entryId===i.id))
 const notice=snapshot.status==='legacy'?'נמצאה התקדמות מגרסה קודמת.':snapshot.status==='missing'?'לא נמצאה היסטוריית התקדמות בדפדפן זה.':snapshot.status==='corrupt'?'לא ניתן לקרוא את ההתקדמות. הנתונים לא שונו.':snapshot.status==='unavailable'?'האחסון המקומי אינו זמין.':snapshot.status==='unsupported'?'הנתונים נוצרו בגרסה חדשה יותר. לא ניתן לשנות אותם בגרסה זו.':null
 useEffect(()=>{const update=()=>{setHash(location.hash);setMenu(false);setContext(false)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
 useEffect(()=>{document.title=(route?.label??'עמוד לא נמצא')+' | Design Academy';if(referenceOrigin.current&&path===referenceOrigin.current.path){const {y,termId}=referenceOrigin.current;referenceOrigin.current=null;document.getElementById('reference-'+termId)?.focus({preventScroll:true});window.scrollTo({top:y,behavior:'instant'});return}if(!library)referenceOrigin.current=null;if(hash)heading.current?.focus()},[hash,route,path,library])
 const storagePanel=path==='/progress'?<section className="progress-storage" aria-labelledby="progress-storage-title"><h2 id="progress-storage-title">התקדמות מקומית בדוגמה</h2>{notice&&<p>{notice}</p>}{snapshot.status==='legacy'&&<><p>אפשר לשדרג {snapshot.data.activities.length} רשומות פעילות. העותק המקורי יישאר ללא שינוי. לא ייווצרו הערכות או הישגים חדשים.</p><Button onClick={migrate}>אישור שדרוג ההתקדמות</Button></>}{error&&<LearningNotice tone="error" title="השמירה לא אומתה." announce>בדקו את המידע ונסו שוב.</LearningNotice>}{snapshot.status==='ready'&&summary&&<><p>{summary.completed} מתוך {summary.total} פעילויות דוגמה</p>{summary.historical>0&&<p>{summary.historical} רשומות מגרסאות קודמות או מפעילויות לא זמינות.</p>}</>}<p>השלמה בדיווח עצמי בלבד, לא הערכת כשירות. אין סנכרון בין מכשירים. מחיקת נתוני הדפדפן עלולה למחוק את ההתקדמות.</p><a href={href('/path')}>חזרה למסלול</a></section>:null
 const current=(p:string)=>path===p?'page' as const:undefined
 return <><a className="skip-link" href="#main-heading" onClick={e=>{e.preventDefault();heading.current?.focus()}}>דילוג לתוכן</a>
 <header className="academy-header" onKeyDown={e=>{if(e.key==='Escape'&&menu&&menuTrigger.current?.getClientRects().length){e.preventDefault();setMenu(false);menuTrigger.current.focus()}}}><a className="brand-home-link" href={href('/')} dir="ltr"><BrandLockup darkMode={dark}/></a><Button ref={menuTrigger} className="mobile-menu" variant="outline" aria-expanded={menu} aria-controls="global-nav" onClick={()=>{setContext(false);setMenu(v=>!v)}}><IconMenu2 aria-hidden="true" size={16}/>תפריט ראשי</Button><nav id="global-nav" aria-label="ניווט ראשי" data-open={menu}>{primary.map(p=><a key={p.path} href={href(p.path)} aria-current={current(p.path)} data-active={p.path==='/path'&&(course||!!outlineUnit)||p.path==='/library'&&library||path===p.path}>{p.label}</a>)}</nav><Button variant="outline" aria-pressed={dark} onClick={onTheme}><IconMoon aria-hidden="true" size={16}/>מצב כהה</Button></header>
 <div className="academy-layout" data-context={course}>
 {course&&<aside className="course-context" onKeyDown={e=>{if(e.key==='Escape'&&context&&contextTrigger.current?.getClientRects().length){e.preventDefault();setContext(false);contextTrigger.current.focus()}}}><Button ref={contextTrigger} className="mobile-menu" variant="outline" aria-expanded={context} aria-controls="course-nav" onClick={()=>{setMenu(false);setContext(v=>!v)}}><IconChevronDown aria-hidden="true" size={16}/>פעילויות ביחידה</Button><nav id="course-nav" aria-label="פעילויות ביחידה" data-open={context}>{group&&path&&<UnitNavigation key={path} group={group} path={path} items={unitItems} data={snapshot.status==='ready'?data:undefined}/> }</nav></aside>}
 <main className="academy-main" data-reading={!!trackable}>{course&&<nav className="academy-breadcrumb" aria-label="מיקום במסלול"><ol><li><a href={href('/path')}>מסלול ההכשרה</a></li><li><IconChevronLeft size={14} aria-hidden="true"/><span>{moduleTitle}</span></li>{group&&entry?.kind!=='unit'&&<li><IconChevronLeft size={14} aria-hidden="true"/><a href={href(group.unitPath)}>{unitTitle}</a></li>}<li><IconChevronLeft size={14} aria-hidden="true"/><span aria-current="page">{route?.label}</span></li></ol></nav>}<h1 id="main-heading" ref={heading} tabIndex={-1}>{route?.label??'עמוד לא נמצא'}</h1><p className="muted">סביבת פיתוח — תוכן דמיוני בלבד, לא שיעור מאושר.</p>
 {!unavailable&&entry?.kind==='practice'&&<PrerequisiteNote entryId={entry.id} data={snapshot.status==='ready'?data:undefined}/>}
 {path==='/components'?gallery:!route?<section><p>הכתובת אינה זמינה. ייתכן שהקישור השתנה או שהתוכן עדיין לא פורסם. נתוני ההתקדמות לא שונו.</p><div className="actions"><a href={href('/')}>חזרה לראשי</a><a href={href('/path')}>למסלול ההכשרה</a><a href={href('/library')}>לספריית הידע</a></div></section>:path==='/'?<JourneyPanel {...journeyProps} view="home"/>:path==='/path'?<><CurriculumPanel outline={curriculumOutline}/><section aria-labelledby="demo-area"><h2 id="demo-area">התנסות בסביבת הדוגמה</h2><p>הפעילויות הבאות דמיוניות, ואינן חלק מ-300 שעות ההכשרה.</p></section><JourneyPanel {...journeyProps} view="path"/></>:outlineUnit?<CurriculumPanel outline={curriculumOutline} selected={outlineUnit}/>:library?<GlossaryPanel terms={glossaryTerms} selected={selectedTerm}/>:path==='/progress'?null:course&&unavailable?<section aria-label="תוכן לא זמין"><LearningNotice tone="info" title="התוכן עדיין אינו זמין">פעילות זו מתוכננת. היא אינה נספרת בהתקדמות הזמינה.</LearningNotice><a href={href('/path')}>חזרה למסלול</a></section>:course?<section className="lesson-content" data-kind={entry?.kind} aria-label="תוכן הפעילות">{entry?<><div className="lesson-objectives"><h2>מטרות הדוגמה</h2><ul className="list-disc ps-6">{entry.objectives.map(o=><li key={o}>{o}</li>)}</ul></div><article className="lesson-article" key={entry.id+':'+entry.version}><ReadingBoundary><Suspense fallback={<p role="status" className="muted">תוכן הקריאה נטען…</p>}><LessonReading entry={entry}/></Suspense></ReadingBoundary>{relatedTerms.length>0&&<div className="lesson-reference-list"><h2>מושגים מהשיעור</h2><ul>{relatedTerms.map(t=><li key={t.id}><a id={'reference-'+t.id} href={href(termPath(t.id))} onClick={()=>{if(path)referenceOrigin.current={path,y:window.scrollY,termId:t.id}}}>{t.he} — <bdi lang="en" dir="ltr">{t.en}</bdi> במילון</a></li>)}</ul></div>}</article></>:<p>תוכן היחידה יתווסף רק לאחר אישור.</p>}</section>:<section><p>התוכן טרם זמין. אין חשבון או נתוני לומד אמיתיים בסביבת הדוגמה.</p><a href={href('/')}>חזרה לראשי</a></section>}
 {entry?.kind==='unit'&&group&&<JourneyPanel {...journeyProps} items={unitItems} groups={[group]} view="unit"/>}
 {path==='/progress'&&snapshot.status!=='ready'&&storagePanel}
 {path==='/progress'&&<JourneyPanel {...journeyProps} view="progress"/>}
 {route?.kind==='lesson'&&entry?.kind==='lesson'&&!unavailable&&<div key={'lesson-interactions:'+path} className="lesson-interactions">{lessonFormative&&<FormativePanel content={lessonFormative}/>} {entry.id===openCheck.lessonId&&entry.version===openCheck.lessonVersion&&<OpenCheck content={openCheck}/>}</div>}
 
 {trackable&&<section className="activity-completion" aria-labelledby="completion-title"><h2 id="completion-title">התקדמות בדוגמה</h2>{notice&&<p>{notice}</p>}{snapshot.status==='legacy'&&<a href={href('/progress')}>לשדרוג ההתקדמות</a>}{error&&<LearningNotice tone="error" title="השמירה לא אומתה." announce>בדקו את המידע ונסו שוב.</LearningNotice>}{completed?<p>הפעילות הושלמה בדיווח עצמי.</p>:<div className="actions">{started?<p>הפעילות בתהליך.</p>:<Button variant="outline" disabled={!writable} onClick={()=>mark({id:trackable.id,contentVersion:trackable.version,state:'in_progress'})}>סימון התחלת פעילות</Button>}<Button disabled={!writable} onClick={()=>mark({id:trackable.id,contentVersion:trackable.version,state:'completed'})}>סימון השלמת פעילות</Button></div>}<p className="muted">הדיווח נשמר בדפדפן בלבד ואינו מעיד על כשירות מקצועית.</p></section>}
 {data&&(!unavailable&&entry?.id===DEMO_TASK.id||path==='/progress')&&<DemoEvidencePanel data={data} writable={writable} report={report} readOnly={path==='/progress'}/>}
 {course&&<nav className="lesson-next" aria-label="המשך ביחידה"><a href={href('/path')}>חזרה למסלול</a>{previousRoute&&<a href={href(previousRoute.path)}>פעילות קודמת: {previousRoute.label}</a>}{nextRoute&&planFor(nextRoute.entryId)?.available!==false?<a href={href(nextRoute.path)}>ל{nextRoute.label}</a>:group&&entry?.kind!=='unit'?<a href={href(group.unitPath)}>חזרה ליחידה</a>:null}</nav>}
 {path==='/progress'&&snapshot.status==='ready'&&storagePanel}
 {(path==='/'||path==='/progress')&&<GoalPanel/>}
 {path==='/progress'&&<BackupPanel snapshot={snapshot} restore={restore}/>}
 {path==='/progress'&&<ResetPanel snapshot={snapshot} reset={reset}/>}
 <footer><a href={href('/help')}>עזרה</a> · <a href={href('/components')}>קטלוג רכיבים — פיתוח</a></footer></main></div></>
}
