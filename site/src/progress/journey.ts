import type {ProgressV2} from './model-v2'
import type {SnapshotV2} from './storage-v2'
export type JourneyItem={id:string;version:number;title:string;path:string;classification:'core'|'support'|'enrichment';available:boolean;feedbackRequired:boolean}
export type JourneyState='unknown'|'unavailable'|'historical'|'not_recorded'|'in_progress'|'completed'
export function activityView(item:JourneyItem,data:ProgressV2|undefined):JourneyState{
 if(!item.available)return 'unavailable'
 if(!data)return 'unknown'
 const current=data.activities.find(r=>r.id===item.id&&r.contentVersion===item.version)
 return current?.state??(data.activities.some(r=>r.id===item.id)?'historical':'not_recorded')
}
export function journeySummary(items:readonly JourneyItem[],data:ProgressV2|undefined){
 const unique=[...new Map(items.map(i=>[i.id,i])).values()]
 const core=unique.filter(i=>i.available&&i.classification==='core')
 return {total:core.length,completed:data?core.filter(i=>activityView(i,data)==='completed').length:null,planned:unique.filter(i=>!i.available).length,optional:unique.filter(i=>i.available&&i.classification!=='core').length}
}
type Recommendation={kind:'manual'|'recovery'|'resume'|'revision'|'next'|'feedback'|'review';title:string;reason:string;path:string;action:string}
export function recommend(items:readonly JourneyItem[],snapshot:SnapshotV2):Recommendation{
 if(snapshot.status==='missing')return {kind:'manual',title:'בחירת פעילות להתחלה או להמשך',reason:'לא נמצאה היסטוריית התקדמות במכשיר. ייתכן שכבר למדתם במקום אחר.',path:'/path',action:'בחירת פעילות'}
 if(snapshot.status!=='ready')return {kind:'recovery',title:'בדיקת נתוני ההתקדמות',reason:snapshot.status==='legacy'?'נמצאו נתונים מגרסה קודמת. אפשר לשדרג אותם במפורש.':'לא ניתן להסתמך על נתוני ההתקדמות כעת. אפשר לעיין בחומר או לבדוק אפשרויות התאוששות.',path:'/progress',action:'בדיקת התקדמות וגיבוי'}
 const data=snapshot.data
 const core=items.filter(i=>i.available&&i.classification==='core')
 // setVersionedActivity appends the latest explicit report; ignore unavailable/historical records.
 const active=[...data.activities].reverse().flatMap(r=>{const item=core.find(i=>i.id===r.id&&i.version===r.contentVersion);return item&&r.state==='in_progress'?[item]:[]})[0]
 if(active)return {kind:'resume',title:active.title,reason:'זהו דיווח ההתחלה האחרון שנשמר לפעילות ליבה זמינה. לא נשמר מיקום הקריאה המדויק.',path:active.path,action:'המשך פעילות'}
 const revise=core.find(i=>i.feedbackRequired&&activityView(i,data)==='completed'&&data.feedback.some(f=>f.activityId===i.id&&f.contentVersion===i.version&&f.state==='revision_required'))
 if(revise)return {kind:'revision',title:revise.title,reason:'תועד צורך בתיקון בעקבות משוב. אפשר לחזור לתוצר ולבחון מה לשפר.',path:revise.path,action:'חזרה לתרגיל'}
 const next=core.find(i=>activityView(i,data)!=='completed')
 if(next)return {kind:'next',title:next.title,reason:activityView(next,data)==='historical'?'נמצאה רשומה מגרסה קודמת. כדאי לעיין בגרסה הנוכחית.':'טרם תועדה השלמת הפעילות הנוכחית.',path:next.path,action:'לפעילות המומלצת'}
 const pending=core.find(i=>i.feedbackRequired&&activityView(i,data)==='completed'&&(!data.feedback.some(f=>f.activityId===i.id&&f.contentVersion===i.version)||data.feedback.some(f=>f.activityId===i.id&&f.contentVersion===i.version&&f.state==='waiting')))
 if(pending)return {kind:'feedback',title:'בדיקת מצב המשוב',reason:'אין דיווח על משוב שהתקבל. אפשר לחזור לחומר או לתעד משוב חיצוני; אין חסימת לימוד.',path:pending.path,action:'לתרגיל ולמשוב'}
 return {kind:'review',title:'סקירת ההתקדמות',reason:core.length?'כל פעילויות הליבה הזמינות בדוגמה תועדו כהושלמו. אין בכך אישור כשירות.':'אין כרגע פעילויות ליבה זמינות בדוגמה.',path:'/progress',action:'לסיכום ההתקדמות'}
}
