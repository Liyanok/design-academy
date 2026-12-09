import {useRef,useState} from 'react'
import {Button} from '@/components/ui/button'
import {createBackup,parseBackup,compareBackup,MAX_BACKUP_BYTES} from './backup'
import type {Backup} from './backup'
import type {Snapshot} from './storage'
import type {ProgressData} from './model'
function download(text:string,name:string){
 const url=URL.createObjectURL(new Blob([text],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export function BackupPanel({snapshot,restore}:{snapshot:Snapshot;restore:(previous:Snapshot,data:ProgressData)=>boolean}){
 const [preview,setPreview]=useState<{backup:Backup;previous:Snapshot}|null>(null)
 const [message,setMessage]=useState('')
 const [error,setError]=useState('')
 const request=useRef(0)
 const input=useRef<HTMLInputElement>(null)
 const current=snapshot.status==='ready'||snapshot.status==='missing'?snapshot.data:undefined
 const matches=preview&&snapshot.status!=='unavailable'&&preview.previous.status!=='unavailable'&&snapshot.raw===preview.previous.raw
 const counts=preview?compareBackup(preview.previous.status==='ready'||preview.previous.status==='missing'?preview.previous.data:undefined,preview.backup.progress):null
 async function select(file:File|undefined){
  const token=++request.current;setPreview(null);setError('');setMessage('')
  if(!file)return
  try{
   if(file.size>MAX_BACKUP_BYTES)throw Error('too large')
   const backup=parseBackup(await file.text())
   if(request.current===token)setPreview({backup,previous:snapshot})
  }catch{if(request.current===token)setError('הקובץ אינו תקין או אינו תואם לגרסה. הנתונים המקומיים לא שונו.')}
 }
 function cancel(){++request.current;setPreview(null);setError('');setMessage('');if(input.current)input.current.value=''}
 function confirm(){
  if(!preview||!matches)return
  if(restore(preview.previous,preview.backup.progress)){cancel();setMessage('הגיבוי שוחזר בהצלחה.')}
  else {cancel();setError('השחזור לא אומת. בדקו את המידע המקומי ונסו שוב.')}
 }
 return <section aria-labelledby="backup-heading"><h2 id="backup-heading">גיבוי ושחזור בדוגמה</h2><p>הקובץ נשמר אצלכם בלבד. הוא אינו מוצפן, אינו מסונכרן ואינו אישור מקצועי.</p>
 <div className="actions">{snapshot.status==='ready'&&<Button variant="outline" onClick={()=>{try{download(JSON.stringify(createBackup(snapshot.data),null,2),'design-academy-demo-backup.json')}catch{setError('לא ניתן להכין קובץ גיבוי.')}}}>הורדת גיבוי</Button>}
 {snapshot.status==='corrupt'&&<Button variant="outline" onClick={()=>{try{download(snapshot.raw,'design-academy-demo-damaged.json')}catch{setError('לא ניתן להכין עותק של הנתונים הפגומים.')}}}>שמירת עותק של נתונים פגומים</Button>}</div>
 <label htmlFor="backup-file">בחירת קובץ גיבוי</label><input className="block w-full max-w-full" id="backup-file" ref={input} type="file" accept=".json,application/json" disabled={snapshot.status==='unavailable'} onChange={e=>{void select(e.target.files?.[0])}}/>
 {error&&<p role="alert">{error}</p>}{message&&<p role="status">{message}</p>}
 {preview&&counts&&<div className="my-4" aria-labelledby="backup-preview"><h3 id="backup-preview">תצוגה מקדימה לפני החלפה</h3><p>בקובץ: {counts.incoming} רשומות. במכשיר: {counts.current===null?'לא ניתן לקרוא':counts.current}.</p><p>חדשות: {counts.added} · ישתנו: {counts.changed} · יוסרו: {counts.removed}</p><p>הפעולה תחליף את ההתקדמות המקומית, ולא תמזג אותה. מומלץ לשמור עותק לפני החלפה.</p>{preview.previous.status==='corrupt'&&<p>הנתונים הקיימים פגומים. מומלץ להוריד עותק שלהם לפני השחזור.</p>}{!matches&&<p role="alert">המידע המקומי השתנה. בחרו את הקובץ מחדש.</p>}<div className="actions"><Button variant="outline" onClick={cancel}>ביטול</Button><Button disabled={!matches} onClick={confirm}>אישור החלפת התקדמות</Button></div></div>}
 </section>
}
