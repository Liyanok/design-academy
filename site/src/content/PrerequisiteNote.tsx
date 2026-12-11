import {LearningNotice} from '@/components/LearningUI'
import {href,learningIndex} from '../navigation'
import type {ProgressV2} from '../progress/model-v2'
import {getEntry,planFor} from './catalog'
export function PrerequisiteNote({entryId,data}:{entryId:string;data?:ProgressV2}){
 const preceding=(planFor(entryId)?.recommendedBefore??[]).flatMap(id=>{const r=learningIndex.routeFor(id);return r&&planFor(id)?.available?[r]:[]})
 const missing=preceding.filter(a=>!data?.activities.some(r=>r.id===a.entryId&&r.contentVersion===getEntry(a.entryId)?.version&&r.state==='completed'))
 if(!missing.length)return null
 return <section aria-label="הכוונה לפני תרגול"><LearningNotice tone="info" title="הכנה מומלצת לתרגיל">{data?'טרם תועדה השלמה של חומר קודם בדוגמה.':'אין מידע זמין על השלמת חומר קודם.'} אפשר לעיין בו לפני התרגול. אין חסימה.
 <ul className="list-disc ps-6 mt-2">{missing.map(a=><li key={a.entryId}><a href={href(learningIndex.routeFor(a.entryId)!.path)}>{a.label}</a></li>)}</ul></LearningNotice></section>
}
