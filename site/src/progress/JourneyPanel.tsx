import {IconArrowLeft} from '@tabler/icons-react'
import {href} from '../navigation'
import {ActivityStatus,ActivitySymbol,ActionLink,CompletionMeter,LearningCard} from '@/components/LearningUI'
import {activityView,journeySummary,recommend} from './journey'
import type {JourneyItem} from './journey'
import type {SnapshotV2} from './storage-v2'
export function JourneyPanel({items,snapshot,view,moduleTitle,unitTitle}:{items:JourneyItem[];snapshot:SnapshotV2;view:'home'|'path'|'progress'|'unit';moduleTitle:string;unitTitle:string}){
 const data=snapshot.status==='ready'?snapshot.data:undefined
 const counts=journeySummary(items,data)
 const next=recommend(items,snapshot)
 return <div className="journey-composition" data-view={view}>
 {view==='home'&&<section className="journey-orientation" aria-labelledby="orientation-title"><p className="learning-eyebrow" lang="en" dir="ltr">Design Academy</p><h2 id="orientation-title">לומדים עיצוב מוצר, צעד אחר צעד</h2><p>סביבת הדגמה להכשרה עצמאית בעברית, המשלבת קריאה, תרגול ומשוב. החומר המקצועי המלא עדיין אינו זמין.</p><p className="muted">מסלול ההכשרה המתוכנן: 2–3 חודשים. דרישות כלים וזמנים מפורטים יופיעו בתוכן המאושר.</p></section>}
 {(view==='home'||view==='progress')&&<section className="journey-next" aria-labelledby="next-title"><p className="learning-eyebrow">הצעד הבא המומלץ</p><h2 id="next-title">{next.title}</h2><p>{next.reason}</p><div className="actions"><ActionLink path={next.path}>{next.action}<IconArrowLeft size={16} aria-hidden="true"/></ActionLink>{next.path!=='/path'&&<a href={href('/path')}>בחירת פעילות אחרת</a>}</div><p className="muted">אפשר לבחור יעד אישי לפי הזמן הזמין, לשנות אותו או לדלג. אין קנס על שינוי תכנית.</p></section>}
 <section className="journey-map" aria-labelledby="journey-title"><h2 id="journey-title">{view==='progress'?'פירוט פעילויות':view==='unit'?'פעילויות ביחידה':moduleTitle}</h2>{view!=='unit'&&<p>{unitTitle} · <a href={href('/path/demo')}>סקירת יחידה לדוגמה</a></p>}
 <CompletionMeter completed={counts.completed} total={counts.total}/>
 <ul className="journey-activity-list">{items.map(item=>{const state=activityView(item,data);return <li key={item.id}><LearningCard><div className="flex gap-3 items-start"><ActivitySymbol state={state}/><div className="min-w-0">{item.available?<a className="font-semibold" href={href(item.path)}>{item.title}</a>:<span className="font-semibold">{item.title}</span>}<div className="learning-meta"><ActivityStatus state={state}/><span className="muted">{item.classification==='core'?'ליבה':item.classification==='support'?'תמיכה':'העשרה'}</span></div></div></div></LearningCard></li>})}</ul>
 <p className="muted">החישוב כולל רק פעילויות ליבה זמינות בגרסתן הנוכחית. אין ציון כשירות מתוך השלמה.</p></section>
 </div>
}
