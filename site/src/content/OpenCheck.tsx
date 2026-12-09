import {useId,useState} from 'react'
import {Button} from '@/components/ui/button'
import {LearningCard} from '@/components/LearningUI'
export type OpenCheckContent={prompt:string;example:string;criteria:string[]}
export function OpenCheck({content}:{content:OpenCheckContent}){
 const id=useId()
 const [answer,setAnswer]=useState('')
 const [revealed,setRevealed]=useState(false)
 return <section aria-labelledby={id+'title'}><h2 id={id+'title'}>בדיקה עצמית פתוחה לדוגמה</h2><p>נסו לנסח תשובה בעצמכם. אין בדיקה אוטומטית או ציון; הטקסט זמני ואינו נשמר.</p>
 <LearningCard><p className="font-semibold">{content.prompt}</p><label className="block mt-3 mb-2" htmlFor={id+'answer'}>התשובה שלי (לא חובה)</label><textarea id={id+'answer'} className="w-full rounded-lg border border-input bg-background p-3" rows={4} maxLength={2000} value={answer} onChange={e=>setAnswer(e.target.value)}/>
 <div className="actions"><Button disabled={!answer.trim()||revealed} onClick={()=>setRevealed(true)}>השוואה לתשובה אפשרית</Button><Button variant="outline" disabled={revealed} onClick={()=>setRevealed(true)}>דילוג על הניסיון והצגת הסבר</Button><Button variant="outline" disabled={!answer&&!revealed} onClick={()=>{setAnswer('');setRevealed(false)}}>ניסיון פתוח נוסף</Button></div>
 {revealed&&<div className="mt-3" role="status"><h3 className="font-semibold">תשובה אפשרית</h3><p>{content.example}</p><h3 className="font-semibold mt-3">נקודות להשוואה עצמית</h3><ul className="list-disc ps-6">{content.criteria.map(c=><li key={c}>{c}</li>)}</ul></div>}</LearningCard>
 </section>
}
