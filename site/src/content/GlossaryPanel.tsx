import {useState,useRef} from 'react'
import {LearningCard} from '@/components/LearningUI'
import {IconSearch} from '@tabler/icons-react'
import {Button} from '@/components/ui/button'
import {filterGlossary,termPath} from './glossary'
import type {GlossaryTerm} from './glossary'
import {planFor} from './catalog'
import {href,learningIndex} from '../navigation'
export function GlossaryPanel({terms,selected}:{terms:GlossaryTerm[];selected?:GlossaryTerm}){
 const [query,setQuery]=useState('')
 const [topic,setTopic]=useState('')
 const search=useRef<HTMLInputElement>(null)
 const topics=[...new Set(terms.map(t=>t.topic))]
 const matches=filterGlossary(terms,query,topic)
 return <section className="glossary-panel" aria-labelledby="glossary-heading"><h2 id="glossary-heading">מילון מושגים לדוגמה</h2><p className="muted">מונחים לתרחיש דמיוני בלבד. הספרייה פתוחה ללא תלות בהתקדמות.</p>
 {selected?<><article className="glossary-definition"><h3 className="font-semibold">{selected.he} — <bdi lang="en" dir="ltr">{selected.en}</bdi></h3><p>{selected.definition}</p><p className="muted">נושא: {selected.topic}</p><div className="actions"><a href={href('/library')}>לכל המושגים</a>{selected.lessonIds.flatMap(id=>{const route=learningIndex.routeFor(id);return route&&planFor(id)?.available!==false?[<a key={id} href={href(route.path)}>חזרה ל{route.label}</a>]:[]})}</div></article></>:<>
 <div className="glossary-filters"><div className="glossary-field"><label htmlFor="glossary-search">חיפוש מונח בעברית או באנגלית</label><input id="glossary-search" ref={search} type="search" dir="auto" className="w-full min-w-0 rounded-lg border border-input bg-background p-2" value={query} onChange={e=>setQuery(e.target.value)} placeholder="למשל זמינות או Availability"/></div>
 <div className="glossary-field"><label htmlFor="glossary-topic">נושא</label><select id="glossary-topic" className="w-full min-w-0 rounded-lg border border-input bg-background p-2" value={topic} onChange={e=>setTopic(e.target.value)}><option value="">כל הנושאים</option>{topics.map(t=><option key={t} value={t}>{t}</option>)}</select></div>
 <div><Button variant="outline" disabled={!query&&!topic} onClick={()=>{setQuery('');setTopic('');search.current?.focus()}}>ניקוי חיפוש</Button></div></div>
 <p className={matches.length===0?'glossary-empty':'muted'} role="status" aria-live="polite">{matches.length===0&&<IconSearch size={24} aria-hidden="true"/>}{matches.length===0?'לא נמצאו מושגים. נסו מונח אחר בעברית או באנגלית.':matches.length===1?'נמצא מושג אחד':matches.length+' מושגים נמצאו'}</p>
 <ul className="glossary-results">{matches.map(t=><li key={t.id}><LearningCard className="glossary-term"><a className="font-semibold" href={href(termPath(t.id))}>{t.he} — <bdi lang="en" dir="ltr">{t.en}</bdi></a><p>{t.definition}</p></LearningCard></li>)}</ul></>}
 </section>
}
