import {BrandArt} from '@/components/BrandAssets'
import {StatusLabel,LearningCard} from '@/components/LearningUI'
import {Button} from '@/components/ui/button'
import type {ProgressV2} from './model-v2'
import {DEMO_TASK,DEMO_TARGET,DEMO_RULE} from './demo-evidence'
import type {DemoReport} from './demo-evidence'
import {feedbackView,competencyView,recognitionIsHistorical} from './learning-evidence'
const feedbackLabels={not_required:'לא נדרש',not_recorded:'טרם תועד',historical:'נדרשת בדיקת גרסה',waiting:'ממתין למשוב',received:'התקבל משוב',revision_required:'נדרש תיקון'}
const competencyLabels={not_assessed:'טרם הוערך',historical:'נדרשת הערכה מחדש',needs_practice:'נדרש חיזוק',met_target:'עמד ביעד בדיווח עצמי על הערכת חונך'}
export function DemoEvidencePanel({data,writable,report,readOnly=false}:{data:ProgressV2;writable:boolean;report:(r:DemoReport)=>boolean;readOnly?:boolean}){
 const done=data.activities.some(r=>r.id===DEMO_TASK.id&&r.contentVersion===DEMO_TASK.version&&r.state==='completed')
 const fb=data.feedback.find(r=>r.activityId===DEMO_TASK.id&&r.contentVersion===DEMO_TASK.version)??data.feedback.find(r=>r.activityId===DEMO_TASK.id)
 const cf=data.competency.find(r=>r.targetId===DEMO_TARGET.id&&r.targetVersion===DEMO_TARGET.version)??data.competency.find(r=>r.targetId===DEMO_TARGET.id)
 const feedback=feedbackView(true,DEMO_TASK,fb)
 const competency=competencyView(DEMO_TARGET,cf)
 const award=data.recognition.find(r=>r.ruleId===DEMO_RULE.id)
 return <section className="evidence-panel" aria-labelledby="demo-evidence-title"><h2 id="demo-evidence-title">משוב והישגים בדוגמה</h2><p className="muted">סימולציית פיתוח בלבד. דיווחים נשמרים מקומית, לא נשלחים לחונך ואינם מאומתים.</p>
 <LearningCard className="evidence-summary"><dl className="evidence-grid"><div><dt className="muted">מצב הפעילות</dt><dd><StatusLabel tone={done?'success':'neutral'}>{done?'הושלם בדיווח עצמי':'טרם תועדה השלמה'}</StatusLabel></dd></div><div><dt className="muted">משוב</dt><dd><StatusLabel tone={feedback==='revision_required'||feedback==='historical'?'warning':feedback==='received'?'success':feedback==='waiting'?'info':'neutral'}>{feedbackLabels[feedback]}</StatusLabel></dd></div><div><dt className="muted">כשירות</dt><dd><StatusLabel tone={competency==='needs_practice'||competency==='historical'?'warning':competency==='met_target'?'success':'neutral'}>{competencyLabels[competency]}</StatusLabel></dd></div><div className="recognition-summary">{award&&!recognitionIsHistorical(award,DEMO_RULE)&&<BrandArt kind="recognition"/>}<dt className="muted">הכרה בתוצר דמיוני</dt><dd>{award?(recognitionIsHistorical(award,DEMO_RULE)?'הכרה היסטורית — נדרשת בדיקת גרסה':'תוצר דמיוני תועד בדיווח עצמי; לא הוכחת כשירות'):'טרם תועדה הכרה בתוצר'}</dd></div></dl></LearningCard>
 {!readOnly&&<div className="evidence-report"><p>{done?'בחרו דיווח רק כדי להדגים את התהליך.':'השלימו את תרגיל הדוגמה לפני דיווח.'}</p><fieldset><legend>דיווח משוב חיצוני</legend><div className="actions">{([['waiting','דיווח: ממתין למשוב'],['received','דיווח: התקבל משוב'],['revision_required','דיווח: נדרש תיקון']] as const).map(([state,label])=><Button key={state} variant="outline" disabled={!done||!writable} onClick={()=>report({type:'feedback',state})}>{label}</Button>)}</div></fieldset>
 <fieldset><legend>דיווח הערכת חונך דמיונית</legend><div className="actions"><Button variant="outline" disabled={!done||!writable} onClick={()=>report({type:'competency',state:'needs_practice'})}>דיווח הערכה: נדרש חיזוק</Button><Button variant="outline" disabled={!done||!writable} onClick={()=>report({type:'competency',state:'met_target'})}>דיווח הערכה: עמד ביעד</Button></div></fieldset>
 <fieldset><legend>תוצר</legend><p>רק לאחר דיווח נפרד על תוצר הדוגמה תופיע הכרה. סימון השלמת שיעור לא מעניק הישג.</p><Button variant="outline" disabled={!done||!writable||!!award} onClick={()=>report({type:'artifact'})}>דיווח על תוצר דמיוני שהוכן</Button></fieldset></div>}
 </section>
}
