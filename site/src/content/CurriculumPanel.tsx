import {BrandArt} from '@/components/BrandAssets'
import {LearningCard,LearningNotice} from '@/components/LearningUI'
import {href} from '../navigation'
import {outlinePath} from './curriculum-outline'
import type {CurriculumOutline,OutlineUnit} from './curriculum-outline'
export function CurriculumPanel({outline,selected}:{outline:CurriculumOutline;selected?:OutlineUnit}){
 const modules=outline.modules
 const allUnits=modules.flatMap(m=>m.units)
 if(selected){
  const module=modules.find(m=>m.units.some(u=>u.id===selected.id))!
  const index=allUnits.findIndex(u=>u.id===selected.id)
  const previous=allUnits[index-1],next=allUnits[index+1]
  return <section aria-labelledby="outline-unit-title"><div className="outline-unit-intro"><div><p className="muted">{module.title} · <bdi>{selected.id}</bdi></p><h2 id="outline-unit-title">{selected.title}</h2></div><BrandArt kind="module"/></div>
  <LearningNotice tone="info" title="היחידה עדיין בהכנה">זהו מבנה מתוכנן מתוך הסילבוס, ולא תוכן לימוד זמין. הפעילות אינה נספרת בהתקדמות.</LearningNotice>
  <p>{selected.hours} שעות משוערות · {selected.allocation.instruction} לימוד, {selected.allocation.practice} תרגול, {selected.allocation.assessment} משוב והערכה</p>
  <h3 className="font-semibold mt-4">נושאי הלימוד המתוכננים</h3><ul className="list-disc ps-6 my-3">{selected.topics.map(t=><li key={t.id}>{t.title}</li>)}</ul>
  {selected.prerequisites.length>0&&<><h3 className="font-semibold mt-4">יחידות מקדימות לפי הסילבוס</h3><ul className="list-disc ps-6">{selected.prerequisites.map(id=><li key={id}><a href={href(outlinePath(id))}>{allUnits.find(u=>u.id===id)?.title}</a></li>)}</ul><p className="muted">מפת תלויות מתוכננת, לא בדיקת כשירות או שער מעבר פעיל.</p></>}
  <nav className="lesson-next" aria-label="ניווט בין יחידות מתוכננות"><a href={href('/path')}>חזרה למסלול ההכשרה</a>{previous&&<a href={href(outlinePath(previous.id))}>יחידה קודמת: {previous.title}</a>}{next&&<a href={href(outlinePath(next.id))}>יחידה הבאה: {next.title}</a>}</nav></section>
 }
 return <section aria-labelledby="curriculum-title" className="curriculum-outline"><h2 id="curriculum-title">תוכנית ההכשרה</h2><p>9 מודולים · 36 יחידות · 108 נושאים · 300 שעות משוערות</p><p className="muted">מבנה סילבוס v1.0. חומרי הלימוד המקצועיים עדיין בהכנה; התנסות באתר זמינה בנפרד.</p>
 <div className="curriculum-modules">{modules.map((m,i)=><details key={m.id} open={i===0} className="curriculum-module"><summary><span className="curriculum-number">{String(i+1).padStart(2,'0')}</span><span className="curriculum-module-title"><bdi dir="auto">{m.title}</bdi><small>{m.hours} שעות משוערות · {m.units.length} יחידות</small></span><span className="muted curriculum-module-state">מתוכנן</span></summary><ul>{m.units.map(u=><li key={u.id}><LearningCard><a className="font-semibold" href={href(outlinePath(u.id))}>{u.title}</a><p className="muted">{u.hours} שעות משוערות · 3 נושאים · עדיין בהכנה</p></LearningCard></li>)}</ul></details>)}</div></section>
}
