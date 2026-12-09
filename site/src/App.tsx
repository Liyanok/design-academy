import {useEffect,useState} from 'react'
import {DirectionProvider} from '@base-ui/react/direction-provider'
import {Button} from './components/Button'
export function App(){
 const [dark,setDark]=useState(false)
 const [count,setCount]=useState(0)
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark)},[dark])
 return <DirectionProvider direction="rtl"><header><strong dir="ltr">Design Academy</strong><Button variant="outline" aria-pressed={dark} onClick={()=>setDark(v=>!v)}>מצב כהה</Button></header><main><h1>סביבת פיתוח — קטלוג רכיבים</h1><p className="muted">דוגמה טכנית בלבד. אין כאן תוכן לימודי מאושר או נתוני לומדים.</p><section aria-labelledby="buttons"><h2 id="buttons">כפתורים</h2><div className="actions"><Button onClick={()=>setCount(v=>v+1)}>פעולת דוגמה</Button><Button variant="outline" onClick={()=>setCount(0)}>איפוס</Button><Button disabled>לא זמין</Button></div><p role="status">פעולות בדוגמה: {count}</p></section><section aria-labelledby="tokens"><h2 id="tokens">טוקנים</h2><p>צבע מותג, רקע, משטח, טקסט ומיקוד. הערכים להמחשה בלבד, עד לאישור עיצוב מפורט.</p><p><bdi>UX / UI</bdi> — דוגמת טקסט משולב.</p></section></main></DirectionProvider>
}
