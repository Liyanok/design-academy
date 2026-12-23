// Learner release: use the exact existing M01 station-array contract.
// Extra preferences never replace or migrate the completion array.
export const PROGRESS_KEY='design-academy:m01-learner:65a8449-a216c5f6'
export const PREFS_KEY='design-academy:m01-learner:pex-v2:prefs'
export type LearnerState={scenario:'guest'|'returning'|'unknown';done:string[]|null;goal:string;started:string|null}
type Prefs={goal:string;started:string|null}
export function readProgress(all:string[]):string[]|null{
 try{const raw=localStorage.getItem(PROGRESS_KEY);if(raw===null)return [];const x:unknown=JSON.parse(raw)
  if(!Array.isArray(x)||x.some(p=>typeof p!=='string'||!all.includes(p))||new Set(x).size!==x.length)return null
  return x
 }catch{return null}
}
function readPrefs(all:string[]):Prefs|null{
 try{const raw=localStorage.getItem(PREFS_KEY);if(raw===null)return {goal:'',started:null};const x=JSON.parse(raw) as Prefs
  if(typeof x.goal!=='string'||x.goal.length>160||!(x.started===null||all.includes(x.started)))return null
  return x
 }catch{return null}
}
export function loadLearner(all:string[]):LearnerState{
 const done=readProgress(all),prefs=readPrefs(all)
 return {scenario:done===null?'unknown':done.length||prefs?.started||prefs?.goal?'returning':'guest',done,goal:prefs?.goal??'',started:prefs?.started??null}
}
function write(key:string,value:unknown):boolean{
 try{const raw=JSON.stringify(value);localStorage.setItem(key,raw);return localStorage.getItem(key)===raw}catch{return false}
}
export function setMark(all:string[],route:string,marked:boolean):boolean{
 const latest=readProgress(all);if(latest===null||!all.includes(route))return false
 const updated=marked?[...new Set([...latest,route])]:latest.filter(p=>p!==route)
 return write(PROGRESS_KEY,updated)
}
export function savePrefs(all:string[],patch:Partial<Prefs>):boolean{
 const latest=readPrefs(all);if(latest===null)return false
 return write(PREFS_KEY,{...latest,...patch})
}
