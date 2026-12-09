import {useEffect,useState} from 'react'
import {DirectionProvider} from '@base-ui/react/direction-provider'
import {Button} from '@/components/ui/button'
import {IconMoon} from '@tabler/icons-react'
import {Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription} from '@/components/ui/dialog'
import {Checkbox} from '@/components/ui/checkbox'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import {Progress} from '@/components/ui/progress'
import {Alert} from '@/components/ui/alert'
export function App(){
 const [dark,setDark]=useState(false)
 const [count,setCount]=useState(0)
 const [done,setDone]=useState(false)
 const [answer,setAnswer]=useState('a')
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark)},[dark])
 return <DirectionProvider direction="rtl"><header><strong dir="ltr">Design Academy</strong><Button variant="outline" aria-pressed={dark} onClick={()=>setDark(v=>!v)}><IconMoon aria-hidden="true" size={16}/>מצב כהה</Button></header><main><h1>סביבת פיתוח — קטלוג רכיבים</h1><p className="muted">דוגמה טכנית בלבד. אין כאן תוכן לימודי מאושר או נתוני לומדים.</p><section aria-labelledby="buttons"><h2 id="buttons">כפתורים</h2><div className="actions"><Button onClick={()=>setCount(v=>v+1)}>פעולת דוגמה</Button><Button variant="outline" onClick={()=>setCount(0)}>איפוס</Button><Button disabled>לא זמין</Button></div><p role="status">פעולות בדוגמה: {count}</p></section><section aria-labelledby="practice"><h2 id="practice">תרגול דמיוני</h2><Progress value={done?100:40} aria-label="התקדמות בדוגמה"/><div className="my-4"><RadioGroup value={answer} onValueChange={setAnswer} aria-label="בחירת תשובה"><div className="flex items-center gap-2"><RadioGroupItem id="a" value="a"/><label htmlFor="a">אפשרות ראשונה</label></div><div className="flex items-center gap-2"><RadioGroupItem id="b" value="b"/><label htmlFor="b">אפשרות שנייה</label></div></RadioGroup></div><div className="flex items-center gap-2 my-4"><Checkbox id="done" checked={done} onCheckedChange={v=>setDone(v===true)}/><label htmlFor="done">סיימתי את הדוגמה</label></div><Alert>{done?"הושלם בדיווח עצמי בלבד":"טרם הושלם"}</Alert><div className="my-4"><Dialog><DialogTrigger render={<Button/>}>פתיחת הסבר</DialogTrigger><DialogContent><DialogTitle>הסבר לתרגיל</DialogTitle><DialogDescription>תוכן דמיוני בלבד.</DialogDescription></DialogContent></Dialog></div></section><section aria-labelledby="tokens"><h2 id="tokens">טוקנים</h2><p>צבע מותג, רקע, משטח, טקסט ומיקוד. הערכים להמחשה בלבד, עד לאישור עיצוב מפורט.</p><p><bdi>UX / UI</bdi> — דוגמת טקסט משולב.</p></section></main></DirectionProvider>
}
