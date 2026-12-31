// Preserve the published M01 storage contract, including compatibility with
// /m01/ and rollback. New M02 marks and cross-module resume use separate keys.
export const PROGRESS_KEY='design-academy:m01-learner:65a8449-a216c5f6'
export const PREFS_KEY='design-academy:m01-learner:pex-v2:prefs'
export const M02_PROGRESS_KEY='design-academy:m02-learner:v1'
export const M02_PREFS_KEY='design-academy:learner:m01-m02:resume:v1'
export type LearnerState={scenario:'guest'|'returning'|'unknown';done:string[]|null;goal:string;started:string|null}
type Prefs={goal:string;started:string|null}
const m02=(route:string)=>route.startsWith('/path/entry/m02-')
const subset=(all:string[],isM02:boolean)=>all.filter(r=>m02(r)===isM02)
function readArray(key:string,all:string[]):string[]|null{
 try{const raw=localStorage.getItem(key);if(raw===null)return [];const x:unknown=JSON.parse(raw)
  if(!Array.isArray(x)||x.some(p=>typeof p!=='string'||!all.includes(p))||new Set(x).size!==x.length)return null
  return x
 }catch{return null}
}
export function readProgress(all:string[]):string[]|null{
 const a=readArray(PROGRESS_KEY,subset(all,false)),b=readArray(M02_PROGRESS_KEY,subset(all,true))
 return a===null||b===null?null:[...a,...b]
}
function readPrefs(all:string[]):Prefs|null{
 try{const raw=localStorage.getItem(PREFS_KEY);if(raw===null)return {goal:'',started:null};const x=JSON.parse(raw) as Prefs
  if(typeof x.goal!=='string'||x.goal.length>160||!(x.started===null||subset(all,false).includes(x.started)))return null
  return x
 }catch{return null}
}
function readResume(all:string[]):string|null{
 try{const raw=localStorage.getItem(M02_PREFS_KEY);if(raw===null)return null;const x:unknown=JSON.parse(raw);return typeof x==='string'&&all.includes(x)?x:null}catch{return null}
}
export function loadLearner(all:string[]):LearnerState{
 const done=readProgress(all),prefs=readPrefs(all),started=readResume(all)??prefs?.started??null
 return {scenario:done===null?'unknown':done.length||started||prefs?.goal?'returning':'guest',done,goal:prefs?.goal??'',started}
}
function write(key:string,value:unknown):boolean{
 try{const raw=JSON.stringify(value);localStorage.setItem(key,raw);return localStorage.getItem(key)===raw}catch{return false}
}
export function setMark(all:string[],route:string,marked:boolean):boolean{
 if(readProgress(all)===null||!all.includes(route))return false
 const key=m02(route)?M02_PROGRESS_KEY:PROGRESS_KEY
 const latest=readArray(key,subset(all,m02(route)));if(latest===null)return false
 const updated=marked?[...new Set([...latest,route])]:latest.filter(p=>p!==route)
 return write(key,updated)
}
export function savePrefs(all:string[],patch:Partial<Prefs>):boolean{
 const latest=readPrefs(all);if(latest===null)return false
 if(patch.started!==undefined){
  if(patch.started!==null&&!all.includes(patch.started))return false
  // Keep the prior app's resume preference valid. Never store M02 there.
  if(patch.started!==null&&!m02(patch.started)&&!write(PREFS_KEY,{...latest,started:patch.started}))return false
  if(!write(M02_PREFS_KEY,patch.started))return false
 }
 return patch.goal===undefined||write(PREFS_KEY,{...latest,goal:patch.goal})
}
