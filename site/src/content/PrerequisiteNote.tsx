import {LearningNotice} from '@/components/LearningUI'
import {href,learningIndex} from '../navigation'
import type {UnitGroup} from './learning-index'
import type {ProgressV2} from '../progress/model-v2'
import {getEntry} from './catalog'
export function PrerequisiteNote({entryId,group,data}:{entryId:string;group:UnitGroup;data?:ProgressV2}){
 const preceding=group.activities.slice(0,group.activities.findIndex(a=>a.entryId===entryId)).filter(a=>a.kind==='lesson')
 const missing=preceding.filter(a=>!data?.activities.some(r=>r.id===a.entryId&&r.contentVersion===getEntry(a.entryId)?.version&&r.state==='completed'))
 if(!missing.length)return null
 return <section aria-label="הכוונה לפני תרגול"><LearningNotice tone="info" title="הכנה מומלצת לתרגיל">{data?'טרם תועדה השלמה של חומר קודם בדוגמה.':'אין מידע זמין על השלמת חומר קודם.'} אפשר לעיין בו לפני התרגול. אין חסימה.
 <ul className="list-disc ps-6 mt-2">{missing.map(a=><li key={a.entryId}><a href={href(learningIndex.routeFor(a.entryId)!.path)}>{a.label}</a></li>)}</ul></LearningNotice></section>
}
