import {useState,useRef} from 'react'
import {Button} from '@/components/ui/button'
import {filterGlossary,termPath} from './glossary'
import type {GlossaryTerm} from './glossary'
import {href} from '../navigation'
export function GlossaryPanel({terms,selected,returnToLesson}:{terms:GlossaryTerm[];selected?:GlossaryTerm;returnToLesson:()=>void}){
 const [query,setQuery]=useState('')
 const [topic,setTopic]=useState('')
 const search=useRef<HTMLInputElement>(null)
 const topics=[...new Set(terms.map(t=>t.topic))]
 const matches=filterGlossary(terms,query,topic)
 return <section aria-labelledby="glossary-heading"><h2 id="glossary-heading">מילון מושגים לדוגמה</h2><p className="muted">מונחים לתרחיש דמיוני בלבד. הספרייה פתוחה ללא תלות בהתקדמות.</p>
 {selected?<><article className="my-4"><h3 className="font-semibold">{selected.he} — <bdi lang="en" dir="ltr">{selected.en}</bdi></h3><p>{selected.definition}</p><p className="muted">נושא: {selected.topic}</p><div className="actions"><a href={href('/library')}>לכל המושגים</a><a href={href('/path/demo/lesson')} onClick={returnToLesson}>חזרה לשיעור לדוגמה</a></div></article></>:<>
 <div className="my-4 grid gap-2"><label htmlFor="glossary-search">חיפוש מונח בעברית או באנגלית</label><input id="glossary-search" ref={search} type="search" dir="auto" className="w-full min-w-0 rounded-lg border border-input bg-background p-2" value={query} onChange={e=>setQuery(e.target.value)} placeholder="למשל זמינות או Availability"/>
 <label htmlFor="glossary-topic">נושא</label><select id="glossary-topic" className="w-full min-w-0 rounded-lg border border-input bg-background p-2" value={topic} onChange={e=>setTopic(e.target.value)}><option value="">כל הנושאים</option>{topics.map(t=><option key={t} value={t}>{t}</option>)}</select>
 <div><Button variant="outline" disabled={!query&&!topic} onClick={()=>{setQuery('');setTopic('');search.current?.focus()}}>ניקוי חיפוש</Button></div></div>
 <p role="status" aria-live="polite">{matches.length===0?'לא נמצאו מושגים. נסו מונח אחר בעברית או באנגלית.':matches.length+' מושגים נמצאו'}</p>
 <ul className="grid gap-3 my-4">{matches.map(t=><li key={t.id} className="border border-border rounded-lg p-3"><a className="font-semibold" href={href(termPath(t.id))}>{t.he} — <bdi lang="en" dir="ltr">{t.en}</bdi></a><p>{t.definition}</p></li>)}</ul></>}
 </section>
}
