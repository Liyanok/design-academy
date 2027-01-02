import {useRef,useState} from 'react'
import {LearningNotice} from '@/components/LearningUI'
import {Button} from '@/components/ui/button'
import {createBackupV2,readVersionedBackup,previewReplacementV2,MAX_BACKUP_V2_BYTES} from './backup-v2'
import {sameSnapshot} from './storage-v2'
import type {BackupV2} from './backup-v2'
import type {SnapshotV2} from './storage-v2'
import type {ProgressV2} from './model-v2'
function download(text:string,name:string){
 const url=URL.createObjectURL(new Blob([text],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export function BackupPanel({snapshot,restore}:{snapshot:SnapshotV2;restore:(previous:SnapshotV2,data:ProgressV2)=>boolean}){
 const [preview,setPreview]=useState<{backup:BackupV2;previous:SnapshotV2;migrated:boolean}|null>(null)
 const [message,setMessage]=useState('')
 const [error,setError]=useState('')
 const [fileName,setFileName]=useState('')
 const picker=useRef<HTMLInputElement>(null)
 const request=useRef(0)
 const input=useRef<HTMLInputElement>(null)
 const matches=!!preview&&sameSnapshot(snapshot,preview.previous)
 const counts=preview?previewReplacementV2('data' in preview.previous?preview.previous.data:undefined,preview.backup.progress):null
 async function select(file:File|undefined){
  const token=++request.current;setPreview(null);setError('');setMessage('');setFileName(file?.name??'')
  if(!file)return
  try{
   if(file.size>MAX_BACKUP_V2_BYTES)throw Error('too large')
   const {backup,migrated}=readVersionedBackup(await file.text())
   if(request.current===token)setPreview({backup,previous:snapshot,migrated})
  }catch{if(request.current===token)setError('הקובץ אינו תקין או אינו תואם לגרסה. הנתונים המקומיים לא שונו.')}
 }
 function cancel(){++request.current;setPreview(null);setError('');setMessage('');setFileName('');if(input.current)input.current.value='';picker.current?.focus()}
 function confirm(){
  if(!preview||!matches)return
  if(restore(preview.previous,preview.backup.progress)){cancel();setMessage('הגיבוי שוחזר בהצלחה.')}
  else {cancel();setError('השחזור לא אומת. בדקו את המידע המקומי ונסו שוב.')}
 }
 return <section className="backup-panel" aria-labelledby="backup-heading"><h2 id="backup-heading">גיבוי ושחזור בדוגמה</h2><p>הקובץ נשמר אצלכם בלבד. הוא אינו מוצפן, אינו מסונכרן ואינו אישור מקצועי.</p>
 <div className="actions">{snapshot.status==='ready'&&<Button variant="outline" onClick={()=>{try{download(JSON.stringify(createBackupV2(snapshot.data)),'design-academy-demo-backup.json')}catch{setError('לא ניתן להכין קובץ גיבוי.')}}}>הורדת גיבוי</Button>}
 {snapshot.status==='legacy'&&<Button variant="outline" onClick={()=>{try{download(snapshot.legacyRaw??'','design-academy-demo-original-v1.json')}catch{setError('לא ניתן לשמור את העותק המקורי.')}}}>שמירת עותק מקורי מגרסה 1</Button>}{(snapshot.status==='corrupt'||snapshot.status==='unsupported')&&<Button variant="outline" onClick={()=>{try{download(snapshot.raw??snapshot.legacyRaw??'','design-academy-demo-original.json')}catch{setError('לא ניתן להכין עותק של הנתונים הפגומים.')}}}>{snapshot.status==='unsupported'?'שמירת עותק מגרסה חדשה':'שמירת עותק של נתונים פגומים'}</Button>}</div>
 <div className="backup-upload"><p className="font-semibold mb-2">בחירת קובץ גיבוי</p><p className="muted" id="backup-file-description">קובץ JSON בלבד. בחירת קובץ לא משנה את ההתקדמות המקומית.</p><div className="actions"><label className="backup-picker" data-disabled={(snapshot.status==='unavailable'||snapshot.status==='unsupported')}><span aria-hidden="true">בחירת קובץ</span><input aria-label="בחירת קובץ גיבוי" aria-describedby="backup-file-description" id="backup-file" ref={el=>{input.current=el;picker.current=el}} type="file" accept=".json,application/json" disabled={(snapshot.status==='unavailable'||snapshot.status==='unsupported')} onChange={e=>{void select(e.target.files?.[0]);e.target.value=''}}/></label><span className="backup-filename muted">{fileName?<bdi dir="auto">{fileName}</bdi>:'לא נבחר קובץ'}</span></div></div>
 {error&&<LearningNotice tone="error" title={error} announce/>}{message&&<p role="status">{message}</p>}
 {preview&&counts&&<div className="backup-preview" aria-labelledby="backup-preview"><h3 id="backup-preview">תצוגה מקדימה לפני החלפה</h3>{preview.migrated&&<p>זהו גיבוי ישן הכולל פעילויות בלבד. החלפה עלולה להסיר משוב, כשירות והישגים קיימים.</p>}<div className="learning-table" role="region" tabIndex={0} aria-label="השוואת רשומות"><table><thead><tr><th>סוג</th><th>בקובץ</th><th>במכשיר</th><th>חדשות</th><th>ישתנו</th><th>יוסרו</th></tr></thead><tbody>{counts.map(c=><tr key={c.domain}><th scope="row">{{activities:'פעילויות',feedback:'משוב',competency:'כשירות',recognition:'הישגים'}[c.domain]}</th><td>{c.incoming}</td><td>{c.current??'לא ידוע'}</td><td>{c.current===null?'לא ידוע':c.added}</td><td>{c.changed??'לא ידוע'}</td><td>{c.removed??'לא ידוע'}</td></tr>)}</tbody></table></div><LearningNotice tone="warning" title="החלפת נתונים">הפעולה תחליף את ההתקדמות המקומית, ולא תמזג אותה. מומלץ לשמור עותק לפני החלפה.</LearningNotice>{preview.previous.status==='corrupt'&&<p>הנתונים הקיימים פגומים. מומלץ להוריד עותק שלהם לפני השחזור.</p>}{!matches&&<p role="alert">המידע המקומי השתנה. בחרו את הקובץ מחדש.</p>}<div className="actions"><Button variant="outline" onClick={cancel}>ביטול</Button><Button disabled={!matches} onClick={confirm}>אישור החלפת התקדמות</Button></div></div>}
 </section>
}
