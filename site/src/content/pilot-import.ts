// Narrow candidate for three approved Markdown lessons. Does not read draft folders.
import {pilotSlots} from './pilot-plan'
import type {Entry} from './contract'
export type ApprovedLessonInput={id:string;version:number;status:'published';title:string;objectives:string[];path:string;body:string;approvalRef:string}
const lessonIds=pilotSlots.filter(s=>s.id.includes('-L')).map(s=>s.id)
const expectedKeys=['id','version','status','title','objectives','path','body','approvalRef']
export function assemblePilotLessons(input:unknown):{entries:Entry[];approvals:{id:string;version:number;decisionRef:string}[]}{
 if(!Array.isArray(input)||input.length!==lessonIds.length)throw Error('Three approved lessons required')
 const seen=new Set<string>()
 const entries:Entry[]=[]
 const approvals:{id:string;version:number;decisionRef:string}[]=[]
 for(const r of input){
  if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).length!==expectedKeys.length||expectedKeys.some(k=>!Object.hasOwn(r,k)))throw Error('Unexpected lesson fields')
  if(typeof r.id!=='string'||!lessonIds.includes(r.id)||seen.has(r.id)||r.status!=='published'||!Number.isSafeInteger(r.version)||r.version<1||r.path!=='content/published/M01-U02/learner/'+r.id+'.md')throw Error('Lesson not permitted')
  if(typeof r.title!=='string'||!r.title.trim()||typeof r.body!=='string'||!r.body.trim()||!Array.isArray(r.objectives)||!r.objectives.length||r.objectives.some((o:unknown)=>typeof o!=='string'||!o.trim())||typeof r.approvalRef!=='string'||!r.approvalRef.trim())throw Error('Missing lesson data or approval')
  seen.add(r.id)
  entries.push({id:r.id,version:r.version,status:'published',kind:'lesson',parent:'M01-U02',title:r.title,objectives:r.objectives,body:r.body})
  approvals.push({id:r.id,version:r.version,decisionRef:r.approvalRef})
 }
 entries.sort((a,b)=>lessonIds.indexOf(a.id)-lessonIds.indexOf(b.id))
 return {entries,approvals}
}
// This adapter does not certify approval, prose privacy, or content completeness.
// An authorized exporter must supply exact reviewed versions, source hashes and
// approval records independently; final validateRelease and release block remain.
