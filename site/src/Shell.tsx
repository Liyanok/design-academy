import {useEffect,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import {Button} from '@/components/ui/button'
import {IconMoon} from '@tabler/icons-react'
import {activities,getRoute,href,primary} from './navigation'
import {getEntry} from './content/catalog'
import {ContentBody} from './content/ContentBody'
export function Shell({dark,onTheme,gallery}:{dark:boolean;onTheme:()=>void;gallery:ReactNode}){
 const [hash,setHash]=useState(location.hash)
 const [menu,setMenu]=useState(false)
 const [context,setContext]=useState(false)
 const heading=useRef<HTMLHeadingElement>(null)
 const route=getRoute(hash)
 const path=route?.path
 const course=path?.startsWith('/path/demo')??false
 const entry=getEntry(path==='/path/demo/lesson'?'DEMO-M01-U01-L01':path==='/path/demo/task'?'DEMO-M01-U01-A01':path==='/path/demo'?'DEMO-M01-U01':'')
 useEffect(()=>{const update=()=>{setHash(location.hash);setMenu(false);setContext(false)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
 useEffect(()=>{document.title=(route?.label??'עמוד לא נמצא')+' | Design Academy';if(hash)heading.current?.focus()},[hash,route])
 const current=(p:string)=>path===p?'page' as const:undefined
 return <><a className="skip-link" href="#main-heading" onClick={e=>{e.preventDefault();heading.current?.focus()}}>דילוג לתוכן</a>
 <header className="academy-header"><a href={href('/')} dir="ltr">Design Academy</a><Button className="mobile-menu" variant="outline" aria-expanded={menu} aria-controls="global-nav" onClick={()=>setMenu(v=>!v)}>תפריט ראשי</Button><nav id="global-nav" aria-label="ניווט ראשי" data-open={menu}>{primary.map(p=><a key={p.path} href={href(p.path)} aria-current={current(p.path)} data-active={p.path==='/path'&&course||path===p.path}>{p.label}</a>)}</nav><Button variant="outline" aria-pressed={dark} onClick={onTheme}><IconMoon aria-hidden="true" size={16}/>מצב כהה</Button></header>
 <div className="academy-layout" data-context={course}>
 {course&&<aside className="course-context"><Button className="mobile-menu" variant="outline" aria-expanded={context} aria-controls="course-nav" onClick={()=>setContext(v=>!v)}>פעילויות ביחידה</Button><nav id="course-nav" aria-label="פעילויות ביחידה" data-open={context}>{activities.map(p=><a key={p.path} href={href(p.path)} aria-current={current(p.path)}>{p.label}</a>)}</nav></aside>}
 <main className="academy-main"><h1 id="main-heading" ref={heading} tabIndex={-1}>{route?.label??'עמוד לא נמצא'}</h1><p className="muted">סביבת פיתוח — תוכן דמיוני בלבד, לא שיעור מאושר.</p>
 {path==='/components'?gallery:!route?<section><p>הכתובת אינה זמינה.</p><a href={href('/')}>חזרה לראשי</a></section>:path==='/'?<section><h2>מסלול לדוגמה</h2><p>אין עדיין מידע על התקדמות.</p><a href={href('/path')}>למסלול ההכשרה</a></section>:path==='/path'?<section><h2>יחידה דמיונית</h2><a href={href('/path/demo')}>סקירת יחידה לדוגמה</a></section>:course?<section><a href={href('/path')}>חזרה למסלול</a>{entry?<><h2>מטרות הדוגמה</h2><ul className="list-disc ps-6">{entry.objectives.map(o=><li key={o}>{o}</li>)}</ul><ContentBody body={entry.body}/></>:<p>תוכן היחידה יתווסף רק לאחר אישור.</p>}{path==='/path/demo'?<a href={href('/path/demo/lesson')}>לשיעור לדוגמה</a>:path==='/path/demo/lesson'?<a href={href('/path/demo/task')}>לתרגיל לדוגמה</a>:<a href={href('/path/demo')}>חזרה ליחידה</a>}</section>:<section><p>התוכן טרם זמין. לא נשמרים נתוני לומדים.</p><a href={href('/')}>חזרה לראשי</a></section>}
 <footer><a href={href('/help')}>עזרה</a> · <a href={href('/components')}>קטלוג רכיבים — פיתוח</a></footer></main></div></>
}
