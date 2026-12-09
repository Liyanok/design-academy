import {IconArrowLeft,IconCircleCheck,IconBook,IconClock} from '@tabler/icons-react'
import {href} from '../navigation'
import {activityView,journeySummary,recommend} from './journey'
import type {JourneyItem} from './journey'
import type {SnapshotV2} from './storage-v2'
const labels={unknown:'מצב לא ידוע',unavailable:'מתוכנן — לא זמין',historical:'נדרשת בדיקת גרסה',not_recorded:'טרם תועדה השלמה',in_progress:'בתהליך',completed:'הושלם בדיווח עצמי'}
export function JourneyPanel({items,snapshot,view,moduleTitle,unitTitle}:{items:JourneyItem[];snapshot:SnapshotV2;view:'home'|'path'|'progress'|'unit';moduleTitle:string;unitTitle:string}){
 const data=snapshot.status==='ready'?snapshot.data:undefined
 const counts=journeySummary(items,data)
 const next=recommend(items,snapshot)
 return <>
 {view==='home'&&<section aria-labelledby="orientation-title"><p className="muted">Design Academy</p><h2 id="orientation-title">לומדים עיצוב מוצר, צעד אחר צעד</h2><p>סביבת הדגמה להכשרה עצמאית בעברית, המשלבת קריאה, תרגול ומשוב. החומר המקצועי המלא עדיין אינו זמין.</p><p className="muted">מסלול ההכשרה המתוכנן: 2–3 חודשים. דרישות כלים וזמנים מפורטים יופיעו בתוכן המאושר.</p></section>}
 {(view==='home'||view==='progress')&&<section aria-labelledby="next-title"><p className="muted">הצעד הבא המומלץ</p><h2 id="next-title">{next.title}</h2><p>{next.reason}</p><div className="actions"><a className="control no-underline inline-flex items-center gap-2" href={href(next.path)}>{next.action}<IconArrowLeft size={16} aria-hidden="true"/></a>{next.path!=='/path'&&<a href={href('/path')}>בחירת פעילות אחרת</a>}</div><p className="muted">אפשר לבחור יעד אישי לפי הזמן הזמין, לשנות אותו או לדלג. אין קנס על שינוי תכנית.</p></section>}
 <section aria-labelledby="journey-title"><h2 id="journey-title">{view==='progress'?'פירוט פעילויות':view==='unit'?'פעילויות ביחידה':moduleTitle}</h2>{view!=='unit'&&<p>{unitTitle} · <a href={href('/path/demo')}>סקירת יחידה לדוגמה</a></p>}
 {counts.completed!==null&&counts.total>0?<><p className="muted">{counts.completed} מתוך {counts.total} פעילויות ליבה זמינות בדוגמה</p><progress className="w-full accent-[var(--primary)]" aria-label="השלמת פעילויות ליבה בדוגמה" value={counts.completed} max={counts.total}/></>:<p className="muted">{counts.total===0?'אין פעילויות ליבה זמינות.':'אין מידע מאומת על ההתקדמות המקומית.'}</p>}
 <ul className="grid gap-3 my-4">{items.map(item=>{const state=activityView(item,data);return <li key={item.id} className="border border-border rounded-lg p-3"><div className="flex gap-2 items-start">{state==='completed'?<IconCircleCheck aria-hidden="true" size={20}/>:state==='in_progress'?<IconClock aria-hidden="true" size={20}/>:<IconBook aria-hidden="true" size={20}/>}<div className="min-w-0">{item.available?<a className="font-semibold" href={href(item.path)}>{item.title}</a>:<span className="font-semibold">{item.title}</span>}<p className="muted">{labels[state]} · {item.classification==='core'?'ליבה':item.classification==='support'?'תמיכה':'העשרה'}</p></div></div></li>})}</ul>
 <p className="muted">החישוב כולל רק פעילויות ליבה זמינות בגרסתן הנוכחית. אין ציון כשירות מתוך השלמה.</p></section>
 </>
}
