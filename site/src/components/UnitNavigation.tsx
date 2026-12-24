import {IconChevronDown} from '@tabler/icons-react'
import {ActivityStatus} from './LearningUI'
import {href} from '../navigation'
import type {CourseRoute,UnitGroup} from '../content/learning-index'
import type {JourneyItem} from '../progress/journey'
import {activityView} from '../progress/journey'
import type {ProgressV2} from '../progress/model-v2'
export function UnitNavigation({group,path,items,data}:{group:UnitGroup;path:string;items:readonly JourneyItem[];data:ProgressV2|undefined}){
 const categories=[{kind:'lesson',label:'למידה'},{kind:'practice',label:'תרגול'}] as const
 const isOverview=path===group.unitPath
 function item(route:CourseRoute){
  const entry=items.find(i=>i.id===route.entryId)
  if(!entry)return null
  return <li key={route.entryId}>{entry.available?<a href={href(route.path)} aria-current={route.path===path?'page':undefined}>{route.label}</a>:<span className="context-unavailable">{route.label}</span>}<div className="context-state"><ActivityStatus state={activityView(entry,data)}/></div></li>
 }
 return <><p className="context-unit">{group.unitTitle}</p><a href={href(group.unitPath)} aria-current={isOverview?'page':undefined}>סקירת יחידה</a>
 {categories.map(c=>{const entries=group.activities.filter(a=>a.kind===c.kind);return entries.length>0&&<details className="context-group" key={c.kind} open={isOverview||entries.some(a=>a.path===path)}><summary><span>{c.label}</span><IconChevronDown size={16} aria-hidden="true"/></summary><ul>{entries.map(item)}</ul></details>})}</>
}
