import {useState,useId,useRef} from 'react'
import {LearningNotice,LearningCard} from '@/components/LearningUI'
import {Button} from '@/components/ui/button'
import {RadioGroup,RadioGroupItem} from '@/components/ui/radio-group'
import type {FormativeContent} from './formative'
import {checkAnswer} from './formative'
export function FormativePanel({content}:{content:FormativeContent}){
 const prefix=useId()
 const [selected,setSelected]=useState('')
 const [result,setResult]=useState<'correct'|'retry'|null>(null)
 const [index,setIndex]=useState(0)
 const [revealed,setRevealed]=useState(false)
 const nextRef=useRef<HTMLHeadingElement>(null)
 const card=content.recall[index]
 function move(offset:number){setIndex(i=>i+offset);setRevealed(false);nextRef.current?.focus()}
 return <>
 <section aria-labelledby={prefix+'check'}><h2 id={prefix+'check'}>בדיקת הבנה לדוגמה</h2><p className="muted">תרגול בלבד, ללא ציון או הערכת כשירות. התשובות אינן נשמרות.</p>
 <p id={prefix+'prompt'} className="my-4 font-semibold">{content.check.prompt}</p>
 <RadioGroup aria-labelledby={prefix+'prompt'} value={selected} onValueChange={v=>{setSelected(v);setResult(null)}}>{content.check.options.map(o=><div key={o.id} className="flex items-center gap-3 min-h-11"><RadioGroupItem id={prefix+o.id} value={o.id}/><label htmlFor={prefix+o.id}>{o.label}</label></div>)}</RadioGroup>
 <div className="actions"><Button disabled={!selected} onClick={()=>{const answer=checkAnswer(content.check,selected);if(answer!=='unanswered')setResult(answer)}}>בדיקת תשובה</Button><Button variant="outline" disabled={!selected} onClick={()=>{setSelected('');setResult(null)}}>ניסיון נוסף</Button></div>
 <div role="status" aria-live="polite">{result&&<LearningNotice tone={result==='correct'?'success':'info'} title={result==='correct'?'תשובה נכונה בדוגמה':'התשובה אינה מתאימה לדוגמה. אפשר לנסות שוב.'}>{content.check.explanation}</LearningNotice>}</div></section>
 <section aria-labelledby={prefix+'recall'}><h2 id={prefix+'recall'}>כרטיסיות חזרה לדוגמה</h2><p>נסו לענות במילים שלכם לפני חשיפת התשובה. אפשר לדלג או לחזור ללא השפעה על ההתקדמות.</p>
 <p className="muted">כרטיסייה {index+1} מתוך {content.recall.length}</p>
 <LearningCard className="recall-card"><h3 ref={nextRef} tabIndex={-1} className="font-semibold my-3">{card.prompt}</h3>
 <Button variant="outline" aria-expanded={revealed} aria-controls={prefix+'answer'} onClick={()=>setRevealed(v=>!v)}>{revealed?'הסתרת תשובה':'חשיפת תשובה'}</Button>
 <div id={prefix+'answer'} hidden={!revealed} className="my-3">{revealed&&<p>{card.answer}</p>}</div>
 </LearningCard><div className="actions"><Button variant="outline" disabled={index===0} onClick={()=>move(-1)}>הכרטיסייה הקודמת</Button><Button variant="outline" disabled={index===content.recall.length-1} onClick={()=>move(1)}>הכרטיסייה הבאה</Button></div>
 <p className="muted">אין ניקוד או הישג אוטומטי על פתיחת כרטיסייה או חשיפת תשובה.</p></section></>
}
