// Candidate v1, synthetic activity records only. Not a competency assessment.
export type ActivityState='in_progress'|'completed'
export type ActivityRecord={id:string;contentVersion:number;state:ActivityState}
export type ProgressData={formatVersion:1;scope:'demo';activities:ActivityRecord[]}
export const emptyProgress=():ProgressData=>({formatVersion:1,scope:'demo',activities:[]})
const record=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x)
export function parseProgress(raw:string):ProgressData{
 if(raw.length>100000)throw Error('Progress too large')
 const v:unknown=JSON.parse(raw)
 if(!record(v)||Object.keys(v).length!==3||v.formatVersion!==1||v.scope!=='demo'||!Array.isArray(v.activities)||v.activities.length>500)throw Error('Invalid progress envelope')
 const seen=new Set<string>();const activities:ActivityRecord[]=[]
 for(const a of v.activities){
  if(!record(a)||Object.keys(a).length!==3||typeof a.id!=='string'||!/^DEMO-[A-Z0-9-]+$/.test(a.id)||!Number.isSafeInteger(a.contentVersion)||Number(a.contentVersion)<1||(a.state!=='in_progress'&&a.state!=='completed')||seen.has(a.id))throw Error('Invalid activity record')
  seen.add(a.id);activities.push({id:a.id,contentVersion:Number(a.contentVersion),state:a.state})
 }
 return {formatVersion:1,scope:'demo',activities}
}
export function setActivity(data:ProgressData,activity:ActivityRecord):ProgressData{
 const old=data.activities.find(a=>a.id===activity.id)
 if(old?.contentVersion===activity.contentVersion&&old.state===activity.state)return data
 return parseProgress(JSON.stringify({...data,activities:[...data.activities.filter(a=>a.id!==activity.id),activity]}))
}
export function summarize(data:ProgressData,available:readonly {id:string;version:number}[]){
 const unique=[...new Map(available.map(a=>[a.id,a])).values()]
 const completed=unique.filter(a=>data.activities.some(r=>r.id===a.id&&r.contentVersion===a.version&&r.state==='completed')).length
 const historical=data.activities.filter(r=>!unique.some(a=>a.id===r.id&&a.version===r.contentVersion)).length
 return {completed,total:unique.length,historical}
}
