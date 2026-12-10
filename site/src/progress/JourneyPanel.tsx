import {BrandArt} from '@/components/BrandAssets'
import {IconArrowLeft} from '@tabler/icons-react'
import type {UnitGroup} from '../content/learning-index'
import {href} from '../navigation'
import {ActivityStatus,ActivitySymbol,ActionLink,CompletionMeter,LearningCard} from '@/components/LearningUI'
import {activityView,journeySummary,recommend} from './journey'
import type {JourneyItem} from './journey'
import type {SnapshotV2} from './storage-v2'
export function JourneyPanel({items,snapshot,view,groups}:{items:JourneyItem[];snapshot:SnapshotV2;view:'home'|'path'|'progress'|'unit';groups:readonly UnitGroup[]}){
 const data=snapshot.status==='ready'?snapshot.data:undefined
 const counts=journeySummary(items,data)
 const next=recommend(items,snapshot)
 return <div className="journey-composition" data-view={view}>
 {view==='home'&&<section className="journey-orientation" aria-labelledby="orientation-title"><div className="journey-orientation-copy"><p className="learning-eyebrow" lang="en" dir="ltr">Design Academy</p><h2 id="orientation-title">לומדים עיצוב מוצר, צעד אחר צעד</h2><p>סביבת הדגמה להכשרה עצמאית בעברית, המשלבת קריאה, תרגול ומשוב. החומר המקצועי המלא עדיין אינו זמין.</p><p className="muted">מסלול ההכשרה המתוכנן: 2–3 חודשים. דרישות כלים וזמנים מפורטים יופיעו בתוכן המאושר.</p></div><BrandArt kind="hero"/></section>}
 {(view==='home'||view==='progress')&&<section className="journey-next" aria-labelledby="next-title"><p className="learning-eyebrow">הצעד הבא המומלץ</p><h2 id="next-title">{next.title}</h2><p>{next.reason}</p><div className="actions"><ActionLink path={next.path}>{next.action}<IconArrowLeft size={16} aria-hidden="true"/></ActionLink>{next.path!=='/path'&&<a href={href('/path')}>בחירת פעילות אחרת</a>}</div><p className="muted">אפשר לבחור יעד אישי לפי הזמן הזמין, לשנות אותו או לדלג. אין קנס על שינוי תכנית.</p></section>}
 <section className="journey-map" aria-labelledby="journey-title"><h2 id="journey-title">{view==='progress'?'פירוט פעילויות':view==='unit'?'פעילויות ביחידה':groups.length===1?groups[0].moduleTitle:'מסלול ההכשרה'}</h2>
 <CompletionMeter completed={counts.completed} total={counts.total}/>
 {groups.map(group=><div key={group.unitId} className="journey-unit">{view!=='unit'&&<><h3 className="font-semibold">{groups.length>1?group.moduleTitle+' · ':''}{group.unitTitle}</h3><a href={href(group.unitPath)}>{groups.length===1?'סקירת יחידה לדוגמה':'סקירת יחידה'}</a></>}
 <ul className="journey-activity-list">{group.activities.flatMap(route=>{const item=items.find(i=>i.id===route.entryId);if(!item)return [];const state=activityView(item,data);return [<li key={item.id}><LearningCard><div className="flex gap-3 items-start"><ActivitySymbol state={state}/><div className="min-w-0">{item.available?<a className="font-semibold" href={href(item.path)}>{item.title}</a>:<span className="font-semibold">{item.title}</span>}<div className="learning-meta"><ActivityStatus state={state}/><span className="muted">{item.classification==='core'?'ליבה':item.classification==='support'?'תמיכה':'העשרה'}</span></div></div></div></LearningCard></li>]})}</ul>
 </div>)}
  <p className="muted">החישוב כולל רק פעילויות ליבה זמינות בגרסתן הנוכחית. אין ציון כשירות מתוך השלמה.</p></section>
 </div>
}
