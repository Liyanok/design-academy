import {useMemo,useRef,useState} from 'react'
import {IconDownload,IconDeviceFloppy,IconMessageCircle} from '@tabler/icons-react'
import {Button} from '@/components/ui/button'
import {LearningNotice} from '@/components/LearningUI'
import type {Question,SurveyDefinition} from './definition'
import {countAnswers,createLocalDraftStore,downloadResponse,maxText,toggleOption} from './response'
import type {Answers,DraftResult,Session} from './response'
const empty=():Session=>({step:0,answers:{}})
function QuestionField({question:q,answer,onChange}:{question:Question;answer:string|string[]|undefined;onChange:(a?:string|string[])=>void}){
 const field=useRef<HTMLFieldSetElement>(null)
 const answered=answer!==undefined&&(typeof answer==='string'?answer.length>0:answer.length>0)
 return <fieldset className="feedback-question" ref={field}>
  <legend>{q.prompt}</legend>
  {q.type==='text'?<><label className="sr-only" htmlFor={q.id}>תשובה: {q.prompt}</label><textarea id={q.id} dir="auto" maxLength={maxText} rows={4} value={typeof answer==='string'?answer:''} onChange={e=>onChange(e.target.value||undefined)} placeholder="אפשר לכתוב כאן..." /></>:
   <div className="feedback-options">{q.type==='multiple'&&<p className="muted">אפשר לבחור יותר מתשובה אחת.</p>}{q.options?.map(o=><label key={o.id} className="feedback-option"><input name={q.id} type={q.type==='single'?'radio':'checkbox'} checked={q.type==='single'?answer===o.id:Array.isArray(answer)&&answer.includes(o.id)} onChange={e=>onChange(q.type==='single'?o.id:toggleOption(q,Array.isArray(answer)?answer:[],o.id,e.target.checked))}/><span>{o.label}</span></label>)}</div>}
  {answered&&<Button type="button" variant="ghost" onClick={()=>{onChange(undefined);requestAnimationFrame(()=>field.current?.querySelector<HTMLElement>('input,textarea')?.focus())}} aria-label={'ניקוי תשובה: '+q.prompt}>ניקוי תשובה</Button>}
 </fieldset>
}
export function Survey({definition:d,revision,returnUrl}:{definition:SurveyDefinition;revision:string;returnUrl:string}){
 const store=useMemo(()=>createLocalDraftStore(d,revision),[d,revision])
 const [session,setSession]=useState<Session>(empty)
 const [draft,setDraft]=useState<DraftResult>(()=>store.read())
 const [notice,setNotice]=useState<{type:'success'|'error';message:string}>()
 const [confirm,setConfirm]=useState<'clear'|'overwrite'|null>(null)
 const [pendingSaveExit,setPendingSaveExit]=useState(false)
 const stageHeading=useRef<HTMLHeadingElement>(null)
 const size=d.sections.length,review=session.step===size
 const total=d.sections.reduce((n,s)=>n+s.questions.length,0)
 const answered=countAnswers(d,session.answers)
 function move(step:number){setSession(s=>({...s,step}));setNotice(undefined);requestAnimationFrame(()=>{stageHeading.current?.focus();stageHeading.current?.scrollIntoView({block:'start'})})}
 function change(id:string,value?:string|string[]){
  setSession(s=>{const answers:Answers={...s.answers};if(value===undefined||Array.isArray(value)&&!value.length)delete answers[id];else answers[id]=value;return {...s,answers}})
  setNotice(undefined)
 }
 function save(exit=false,overwrite=false){
  const current=store.read()
  if(!overwrite&&(current.kind==='invalid'||current.kind==='valid'&&JSON.stringify(current.session)!==JSON.stringify(draft.kind==='valid'?draft.session:null))){setPendingSaveExit(exit);setConfirm('overwrite');return}
  // A pre-existing valid draft that has not been restored must not be silently overwritten.
  if(!overwrite&&draft.kind==='valid'&&!restored.current){setPendingSaveExit(exit);setConfirm('overwrite');return}
  try{store.save(session);setDraft({kind:'valid',session});restored.current=true;setNotice({type:'success',message:'הטיוטה נשמרה במכשיר הזה.'});if(exit)location.hash=returnUrl.slice(1)}
  catch{setNotice({type:'error',message:'לא ניתן לשמור במכשיר. אפשר להמשיך למלא ולהוריד קובץ תשובות.'})}
 }
 const restored=useRef(false)
 function restore(){
  if(session.answers&&answered&&!window.confirm('טעינת הטיוטה תחליף את התשובות שטרם נשמרו. להמשיך?'))return
  const current=store.read();setDraft(current)
  if(current.kind==='valid'){setSession(current.session);restored.current=true;setNotice({type:'success',message:'הטיוטה נטענה.'});requestAnimationFrame(()=>stageHeading.current?.focus())}
  else setNotice({type:'error',message:'לא ניתן לטעון את הטיוטה.'})
 }
 function clear(){
  try{store.clear();setDraft({kind:'empty'});restored.current=false;setNotice({type:'success',message:'הטיוטה המקומית נמחקה. התשובות הפתוחות כאן וקבצים שכבר הורדו אינם נמחקים.'})}
  catch{setNotice({type:'error',message:'לא ניתן למחוק את הטיוטה. נסה שוב.'})}
  setConfirm(null)
  requestAnimationFrame(()=>stageHeading.current?.focus())
 }
 function exportAnswers(){
  try{downloadResponse(d,revision,session.answers);setNotice({type:'success',message:'הורדת קובץ התשובות החלה. התשובות לא נשלחו. אפשר לבחור אם לשתף את הקובץ עם החונכת.'})}
  catch{setNotice({type:'error',message:'לא ניתן להתחיל את ההורדה. נסה שוב; התשובות עדיין פתוחות כאן.'})}
 }
 return <div className="feedback-survey" dir="rtl">
  <p className="feedback-intro">אין תשובות נכונות או לא נכונות. אפשר לדלג על כל שאלה. אין צורך לכתוב שם או פרטים מזהים. התשובות אינן נשלחות מהאתר; בסיום אפשר להוריד קובץ ולבחור אם לשתף אותו עם החונכת. אם מדובר בלומד יחיד, לא ניתן להבטיח אנונימיות מלאה. אין לכתוב מידע אישי או רגיש.</p>
  <div className="feedback-draft">
   <p className="muted">תשובות שלא נשמרו יימחקו ביציאה או ברענון. שמור טיוטה רק במכשיר אישי; היא אינה מוצפנת. אין שמירה אוטומטית.</p>
   {draft.kind==='valid'&&<div className="feedback-actions"><Button variant="outline" onClick={restore}>טעינת טיוטה</Button><Button variant="ghost" onClick={()=>setConfirm('clear')}>מחיקת טיוטה</Button></div>}
   {draft.kind==='invalid'&&<><LearningNotice tone="warning" title="נמצאה טיוטה שאינה תואמת לגרסה הזו">אפשר למלא מחדש או למחוק את הטיוטה הקודמת.</LearningNotice><Button variant="outline" onClick={()=>setConfirm('clear')}>מחיקת טיוטה</Button></>}
   {draft.kind==='unavailable'&&<LearningNotice tone="warning" title="השמירה המקומית אינה זמינה">אפשר למלא את השאלון ולהוריד קובץ ללא שמירה.</LearningNotice>}
  </div>
  {confirm&&<div className="feedback-confirm" role="alert"><p>{confirm==='clear'?'למחוק את הטיוטה השמורה במכשיר?':'שמירת הטיוטה תחליף את הטיוטה הקודמת במכשיר. להמשיך?'}</p><div className="feedback-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>ביטול</Button><Button variant="destructive" onClick={()=>{if(confirm==='clear')clear();else{setConfirm(null);save(pendingSaveExit,true)}}}>{confirm==='clear'?'מחיקת הטיוטה':'החלפת הטיוטה'}</Button></div></div>}
  <div className="feedback-stage"><p className="muted">{review?'סיום השאלון':`חלק ${session.step+1} מתוך ${size}`}</p><div className="feedback-stage-rail" aria-hidden="true">{d.sections.map((s,i)=><span key={s.title} data-current={i<=session.step}/>)}</div><h2 tabIndex={-1} ref={stageHeading}>{review?'בדיקת התשובות וייצוא':d.sections[session.step].title}</h2></div>
  {review?<div className="feedback-review"><p><strong>{answered} מתוך {total} שאלות נענו.</strong> אפשר להוריד תשובות חלקיות או לצאת ללא ייצוא.</p>
   {d.sections.map((s,i)=><div className="feedback-review-section" key={s.title}><div className="feedback-review-heading"><h3>{s.title}</h3><Button variant="ghost" onClick={()=>move(i)}>עריכה</Button></div><dl>{s.questions.map(q=>{const value=session.answers[q.id];return <div key={q.id}><dt>{q.prompt}</dt><dd dir={q.type==='text'?'auto':undefined}>{value===undefined||typeof value==='string'&&!value.trim()?'לא נענה':q.type==='text'?value:q.options?.filter(o=>Array.isArray(value)?value.includes(o.id):value===o.id).map(o=>o.label).join(' · ')}</dd></div>})}</dl></div>)}
   <div className="feedback-actions"><Button onClick={exportAnswers} disabled={!answered}><IconDownload aria-hidden="true"/>הורדת קובץ תשובות</Button></div>
   <p className="muted">הקובץ נשמר מחוץ לאתר במכשיר שלך. מחיקת הטיוטה באתר אינה מוחקת את הקובץ שהורדת.</p>
  </div>:<div>{d.sections[session.step].questions.map(q=><QuestionField key={q.id} question={q} answer={session.answers[q.id]} onChange={v=>change(q.id,v)}/>)}</div>}
  <div className="feedback-footer">
   {notice&&<p role={notice.type==='error'?'alert':'status'} className="feedback-notice" data-tone={notice.type}>{notice.message}</p>}
   <div className="feedback-actions feedback-navigation"><Button variant="outline" disabled={session.step===0} onClick={()=>move(session.step-1)}>הקודם</Button>{!review&&<Button onClick={()=>move(session.step+1)}>{session.step===size-1?'לסיום':'הבא'}</Button>}</div>
   <div className="feedback-actions"><Button variant="outline" onClick={()=>save()}><IconDeviceFloppy aria-hidden="true"/>שמירת טיוטה במכשיר</Button><Button variant="outline" onClick={()=>save(true)}>שמירה ויציאה</Button><a href={returnUrl}>חזרה לסיכום</a></div>
   <p className="muted"><IconMessageCircle size={16} aria-hidden="true"/> אפשר לדלג על כל שאלה ולחזור ליחידה בכל שלב.</p>
  </div>
 </div>
}
