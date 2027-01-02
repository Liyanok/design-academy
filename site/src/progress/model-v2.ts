// Candidate only: no production learner records or enabled recognition rules.
import {parseProgress} from './model'
import type {ActivityRecord,ProgressData} from './model'
import type {FeedbackRecord,CompetencyRecord,RecognitionRecord} from './learning-evidence'
export type ProgressV2={formatVersion:2;scope:'demo';activities:ActivityRecord[];feedback:FeedbackRecord[];competency:CompetencyRecord[];recognition:RecognitionRecord[]}
const obj=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x)
const fields=(x:unknown,keys:string[]):x is Record<string,unknown>=>obj(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
const id=(x:unknown):x is string=>typeof x==='string'&&x.length<=120&&/^DEMO-[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(x)
const ver=(x:unknown):x is number=>typeof x==='number'&&Number.isSafeInteger(x)&&x>0
export const MAX_PROGRESS_V2_BYTES=400000
function list<T>(raw:unknown,check:(x:unknown)=>x is T,key:(x:T)=>string):T[]{
 if(!Array.isArray(raw)||raw.length>500)throw Error('Invalid record list')
 const seen=new Set<string>()
 return raw.map(x=>{if(!check(x))throw Error('Invalid progress record');const k=key(x);if(seen.has(k))throw Error('Duplicate progress record');seen.add(k);return x})
}
const activity=(x:unknown):x is ActivityRecord=>fields(x,['id','contentVersion','state'])&&id(x.id)&&ver(x.contentVersion)&&(x.state==='in_progress'||x.state==='completed')
const feedback=(x:unknown):x is FeedbackRecord=>fields(x,['activityId','contentVersion','state','source'])&&id(x.activityId)&&ver(x.contentVersion)&&['waiting','received','revision_required'].includes(String(x.state))&&typeof x.state==='string'&&x.source==='learner_reported'
const competency=(x:unknown):x is CompetencyRecord=>fields(x,['targetId','targetVersion','state','source','assessmentId','assessmentVersion'])&&id(x.targetId)&&ver(x.targetVersion)&&id(x.assessmentId)&&ver(x.assessmentVersion)&&(x.state==='needs_practice'||x.state==='met_target')&&x.source==='learner_reported_mentor_assessment'
const recognition=(x:unknown):x is RecognitionRecord=>fields(x,['ruleId','ruleVersion','activityId','contentVersion','source'])&&id(x.ruleId)&&ver(x.ruleVersion)&&id(x.activityId)&&ver(x.contentVersion)&&x.source==='learner_reported_artifact'
export function parseV2(raw:string):ProgressV2{
 if(new TextEncoder().encode(raw).length>MAX_PROGRESS_V2_BYTES)throw Error('Progress too large')
 const v:unknown=JSON.parse(raw)
 if(!fields(v,['formatVersion','scope','activities','feedback','competency','recognition'])||v.formatVersion!==2||v.scope!=='demo')throw Error('Unsupported progress format')
 return {formatVersion:2,scope:'demo',activities:list(v.activities,activity,x=>x.id+':'+x.contentVersion),feedback:list(v.feedback,feedback,x=>x.activityId+':'+x.contentVersion),competency:list(v.competency,competency,x=>x.targetId+':'+x.targetVersion),recognition:list(v.recognition,recognition,x=>x.ruleId)}
}
export function migrateV1(data:ProgressData):ProgressV2{
 const valid=parseProgress(JSON.stringify(data))
 return parseV2(JSON.stringify({formatVersion:2,scope:'demo',activities:valid.activities,feedback:[],competency:[],recognition:[]}))
}
export function readVersionedProgress(raw:string):{data:ProgressV2;migrated:boolean}{
 if(new TextEncoder().encode(raw).length>MAX_PROGRESS_V2_BYTES)throw Error('Progress too large')
 const v:unknown=JSON.parse(raw)
 if(!obj(v))throw Error('Invalid progress')
 if(v.formatVersion===1)return {data:migrateV1(parseProgress(raw)),migrated:true}
 return {data:parseV2(raw),migrated:false}
}
export function setVersionedActivity(data:ProgressV2,next:ActivityRecord):ProgressV2{
 // Keep previous content versions as historical evidence.
 return parseV2(JSON.stringify({...data,activities:[...data.activities.filter(a=>a.id!==next.id||a.contentVersion!==next.contentVersion),next]}))
}
export function summarizeV2(data:ProgressV2,available:readonly {id:string;version:number}[]){
 const unique=[...new Map(available.map(a=>[a.id,a])).values()]
 return {completed:unique.filter(a=>data.activities.some(r=>r.id===a.id&&r.contentVersion===a.version&&r.state==='completed')).length,total:unique.length,historical:data.activities.filter(r=>!unique.some(a=>a.id===r.id&&a.version===r.contentVersion)).length}
}
