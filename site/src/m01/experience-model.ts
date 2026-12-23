// Review-only state: deliberately separate from all live/candidate storage keys.
export type Scenario='returning'|'guest'|'revision'|'pending'|'unknown'|'save-error'|'goal-missed'|'near-end'|'strengthen'
export const scenarios: {id:Scenario;label:string}[]=[{id:'returning',label:'לומד חוזר'},{id:'guest',label:'כניסה ראשונה'},{id:'revision',label:'נדרש תיקון'},{id:'pending',label:'משוב ממתין'},{id:'unknown',label:'מידע לא זמין'},{id:'save-error',label:'שמירה נכשלת'},{id:'goal-missed',label:'יעד שלא הושלם'},{id:'near-end',label:'לקראת סיום מודול'},{id:'strengthen',label:'כשירות דורשת חיזוק'}]
export const REVIEW_KEY='design-academy:pex-v2:review:20261223'
export type DemoState={scenario:Scenario;done:string[];goal:string;artifact:boolean;revised:boolean;started:string|null}
export function seed(scenario:Scenario,all:string[]):DemoState{
 const done=all.slice(0,scenario==='guest'||scenario==='unknown'?0:scenario==='near-end'?all.length-1:scenario==='revision'||scenario==='pending'?8:5)
 return {scenario,done,goal:scenario==='goal-missed'?'לסיים את ניתוח הממשק ולבדוק מה ניתן לשפר':scenario==='guest'||scenario==='unknown'?'':'לתרגל זיהוי בעיות בממשק',artifact:scenario==='revision'||scenario==='pending',revised:false,started:null}
}
export function loadReview(all:string[]):DemoState{
 try{const raw=localStorage.getItem(REVIEW_KEY);if(raw===null)return seed('returning',all);const x=JSON.parse(raw) as DemoState
  if(!scenarios.some(s=>s.id===x.scenario)||!Array.isArray(x.done)||new Set(x.done).size!==x.done.length||x.done.some(p=>!all.includes(p))||typeof x.goal!=='string'||x.goal.length>160||typeof x.artifact!=='boolean'||typeof x.revised!=='boolean'||!(x.started===null||all.includes(x.started)))return seed('unknown',all)
  return x
 }catch{return seed('unknown',all)}
}
export function saveReview(next:DemoState):boolean{
 try{const raw=JSON.stringify(next);localStorage.setItem(REVIEW_KEY,raw);return localStorage.getItem(REVIEW_KEY)===raw}catch{return false}
}
