import {useRef,useState} from 'react'
import {Button} from '@/components/ui/button'
import {Dialog,DialogTrigger,DialogContent,DialogTitle,DialogDescription,DialogClose} from '@/components/ui/dialog'
import {LearningNotice} from '@/components/LearningUI'
import type {SnapshotV2} from './storage-v2'
import {sameSnapshot} from './storage-v2'
export function ResetPanel({snapshot,reset}:{snapshot:SnapshotV2;reset:(previous:SnapshotV2)=>boolean}){
 const [open,setOpen]=useState(false)
 const [previous,setPrevious]=useState<SnapshotV2|null>(null)
 const [message,setMessage]=useState<'success'|'error'|null>(null)
 const cancel=useRef<HTMLButtonElement>(null)
 return <section aria-labelledby="reset-heading"><h2 id="reset-heading">איפוס התקדמות בדוגמה</h2><p>פעולה מקומית המוחקת דיווחי פעילות, משוב, כשירות והכרה בתוצר. יעד אישי ועותק קודם מגרסה 1 אינם נמחקים. מומלץ להוריד גיבוי.</p>
 <Dialog open={open} onOpenChange={v=>{setOpen(v);if(v){setPrevious(snapshot);setMessage(null)}}}>
 <DialogTrigger render={<Button variant="outline" disabled={snapshot.status!=='ready'}/>}>איפוס התקדמות</DialogTrigger>
 <DialogContent showCloseButton={false} initialFocus={cancel}>
 <DialogTitle>לאפס את ההתקדמות המקומית?</DialogTitle><DialogDescription>כל רשומות ההתקדמות בגרסה הנוכחית יוחלפו ברשומות ריקות. ביטול לא ישנה דבר.</DialogDescription>
 {previous&&!sameSnapshot(previous,snapshot)&&<p role="alert">הנתונים השתנו. סגרו את החלונית ופתחו מחדש.</p>}
 <div className="actions"><DialogClose render={<Button ref={cancel} variant="outline"/>}>ביטול איפוס</DialogClose><Button variant="destructive" disabled={!previous||!sameSnapshot(previous,snapshot)} onClick={()=>{if(previous){setMessage(reset(previous)?'success':'error');setOpen(false)}}}>אישור איפוס התקדמות</Button></div>
 </DialogContent></Dialog>
 {message==='success'&&<p role="status">ההתקדמות אופסה בהצלחה.</p>}{message==='error'&&<LearningNotice tone="error" title="האיפוס לא אומת" announce>בדקו את הנתונים ונסו שוב.</LearningNotice>}</section>
}
