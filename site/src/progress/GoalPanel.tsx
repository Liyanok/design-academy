import {useState} from 'react'
import {Button} from '@/components/ui/button'
const KEY='design-academy:demo:goal:v1'
const choices=[{value:'read',label:'לקרוא שיעור'},{value:'practice',label:'לתרגל משימה'},{value:'review',label:'לחזור על חומר'}] as const
function load(){try{const value=localStorage.getItem(KEY);return choices.some(c=>c.value===value)?value! :''}catch{return ''}}
export function GoalPanel(){
 const [saved,setSaved]=useState(load)
 const [value,setValue]=useState(saved)
 const [notice,setNotice]=useState('')
 function save(next:string){
  try{if(next)localStorage.setItem(KEY,next);else localStorage.removeItem(KEY);if(localStorage.getItem(KEY)!==(next||null))throw Error('unverified')
   setSaved(next);setValue(next);setNotice(next?'היעד נשמר במכשיר.':'היעד הוסר.')
  }catch{setNotice('לא ניתן לאמת שמירת יעד במכשיר.')}
 }
 return <section aria-labelledby="goal-heading"><h2 id="goal-heading">יעד אישי גמיש</h2><p>יעד אופציונלי לבחירה ושינוי בכל עת. אין רצף יומי, ניקוד או קנס. הוא נשמר בנפרד מההתקדמות ואינו נכלל בגיבוי שלה.</p>
 <label htmlFor="personal-goal" className="block mb-2">מה ארצה לעשות?</label><select id="personal-goal" className="w-full rounded-lg border border-input bg-background p-2" value={value} onChange={e=>{setValue(e.target.value);setNotice('')}}><option value="">ללא יעד</option>{choices.map(c=><option key={c.value} value={c.value}>{c.label}</option>)}</select>
 <div className="actions"><Button disabled={!value||value===saved} onClick={()=>save(value)}>שמירת יעד</Button><Button variant="outline" disabled={!saved&&!value} onClick={()=>save('')}>הסרת יעד</Button></div>
 {notice&&<p role="status">{notice}</p>}</section>
}
