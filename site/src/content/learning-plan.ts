import type {Catalog} from './contract'
export type LearningPlanItem={id:string;version:number;classification:'core'|'support'|'enrichment';available:boolean;feedbackRequired:boolean;recommendedBefore:string[]}
export function validateLearningPlan(raw:unknown,catalog:Catalog):LearningPlanItem[]{
 const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x)
 const keys=['id','version','classification','available','feedbackRequired','recommendedBefore']
 const eligible=catalog.entries.filter(e=>e.kind==='lesson'||e.kind==='practice')
 if(!obj(raw)||Object.keys(raw).length!==2||raw.schemaVersion!==1||!Array.isArray(raw.items)||raw.items.length!==eligible.length)throw Error('Invalid learning plan envelope')
 const seen=new Set<string>()
 const items=raw.items.map((item:unknown)=>{
  if(!obj(item)||Object.keys(item).length!==keys.length||!keys.every(k=>Object.hasOwn(item,k))||typeof item.id!=='string'||seen.has(item.id)||!Number.isSafeInteger(item.version)||!['core','support','enrichment'].includes(String(item.classification))||typeof item.available!=='boolean'||typeof item.feedbackRequired!=='boolean'||!Array.isArray(item.recommendedBefore)||!item.recommendedBefore.every(id=>typeof id==='string')||new Set(item.recommendedBefore).size!==item.recommendedBefore.length)throw Error('Invalid learning plan record')
  const entry=eligible.find(e=>e.id===item.id)
  if(!entry||entry.version!==item.version||(!item.available&&(entry.body.trim()||entry.objectives.length)))throw Error('Invalid plan entry or unavailable content')
  if(item.recommendedBefore.some(id=>id===item.id||!eligible.some(e=>e.id===id&&e.kind==='lesson')))throw Error('Invalid recommended preparation')
  seen.add(item.id)
  return item as LearningPlanItem
 })
 const visit=(id:string,stack:Set<string>)=>{
  if(stack.has(id))throw Error('Cyclic recommendation')
  const next=new Set(stack).add(id)
  for(const before of items.find(i=>i.id===id)!.recommendedBefore)visit(before,next)
 }
 for(const item of items)visit(item.id,new Set())
 return items
}
