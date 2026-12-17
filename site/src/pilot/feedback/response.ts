import type {Question,SurveyDefinition} from './definition'
export type Answers=Record<string,string|string[]>
export type Session={step:number;answers:Answers}
export type SurveyResponse={questionnaireId:string;schemaVersion:number;unit:string;deliveryVersion:string;deliveryRevision:string;answers:Answers}
export type DraftResult={kind:'empty'}|{kind:'valid';session:Session}|{kind:'invalid'}|{kind:'unavailable'}
export interface DraftStore {read():DraftResult;save(session:Session):void;clear():void}
export const maxText=1500
const items=(d:SurveyDefinition)=>d.sections.flatMap(s=>s.questions)
export const draftKey=(d:SurveyDefinition)=>'design-academy:survey:'+d.id+':v'+d.version+':'+d.deliveryVersion
export const countAnswers=(d:SurveyDefinition,a:Answers)=>items(d).filter(q=>q.id in a && (typeof a[q.id]==='string'?String(a[q.id]).trim().length>0:a[q.id].length>0)).length
export function toggleOption(q:Question,previous:string[],id:string,checked:boolean){
 const opt=q.options?.find(o=>o.id===id)
 if(!opt)return previous
 if(!checked)return previous.filter(v=>v!==id)
 if(opt.exclusive)return [id]
 return [...previous.filter(v=>v!==id&&!q.options?.find(o=>o.id===v)?.exclusive),id]
}
function validated(d:SurveyDefinition,raw:unknown):Answers{
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('invalid answers')
 const result:Answers={}
 for(const [id,value] of Object.entries(raw)){
  const q=items(d).find(q=>q.id===id)
  if(!q)throw Error('unknown item')
  if(q.type==='text'){
   if(typeof value!=='string'||value.length>maxText)throw Error('invalid text')
   if(value.trim())result[id]=value
  }else if(q.type==='single'){
   if(typeof value!=='string'||!q.options?.some(o=>o.id===value))throw Error('invalid choice')
   result[id]=value
  }else{
   if(!Array.isArray(value)||!value.every(v=>typeof v==='string'&&q.options?.some(o=>o.id===v))||new Set(value).size!==value.length)throw Error('invalid choices')
   if(value.length>1&&value.some(v=>q.options?.find(o=>o.id===v)?.exclusive))throw Error('exclusive choice')
   if(value.length)result[id]=[...value]
  }
 }
 return result
}
export function makeResponse(d:SurveyDefinition,revision:string,a:Answers):SurveyResponse{
 return {questionnaireId:d.id,schemaVersion:d.version,unit:d.unit,deliveryVersion:d.deliveryVersion,deliveryRevision:revision,answers:validated(d,a)}
}
export function makeExport(d:SurveyDefinition,revision:string,a:Answers){
 const response=makeResponse(d,revision,a)
 const answered=countAnswers(d,response.answers),total=items(d).length
 return {...response,responseStatus:answered===total?'complete':'partial',answered,total}
}
export function createLocalDraftStore(d:SurveyDefinition,revision:string,getStorage=()=>window.localStorage):DraftStore{
 const key=draftKey(d)
 return {
  read(){
   let stored:string|null
   try{stored=getStorage().getItem(key)}catch{return {kind:'unavailable'}}
   if(stored===null)return {kind:'empty'}
   try{
    const r=JSON.parse(stored)
    if(r.questionnaireId!==d.id||r.schemaVersion!==d.version||r.unit!==d.unit||r.deliveryVersion!==d.deliveryVersion||r.deliveryRevision!==revision||!Number.isInteger(r.step)||r.step<0||r.step>d.sections.length)throw Error('incompatible')
    return {kind:'valid',session:{step:r.step,answers:validated(d,r.answers)}}
   }catch{return {kind:'invalid'}}
  },
  save(session){getStorage().setItem(key,JSON.stringify({...makeResponse(d,revision,session.answers),step:session.step}))},
  clear(){getStorage().removeItem(key)}
 }
}
export function downloadResponse(d:SurveyDefinition,revision:string,answers:Answers){
 const blob=new Blob([JSON.stringify(makeExport(d,revision,answers),null,2)+'\n'],{type:'application/json;charset=utf-8'})
 const url=URL.createObjectURL(blob)
 const a=document.createElement('a');a.href=url;a.download=d.id+'-v'+d.version+'.json'
 try{document.body.appendChild(a);a.click()}
 finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
}
