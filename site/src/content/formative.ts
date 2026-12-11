export type Option={id:string;label:string}
export type FormativeCheck={id:string;prompt:string;options:Option[];correctId:string;explanation:string}
export type RecallCard={id:string;prompt:string;answer:string}
export type FormativeContent={schemaVersion:1;scope:'demo';lessonId:string;lessonVersion:number;check:FormativeCheck;recall:RecallCard[]}
const fields=(x:unknown,keys:string[]):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
const str=(x:unknown):x is string=>typeof x==='string'&&x.trim().length>0&&x.length<=3000
const id=(x:unknown):x is string=>str(x)&&/^DEMO-[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(x)
export function validateFormative(raw:unknown,lesson:{id:string;version:number}):FormativeContent{
 if(!fields(raw,['schemaVersion','scope','lessonId','lessonVersion','check','recall'])||raw.schemaVersion!==1||raw.scope!=='demo'||!id(raw.lessonId)||raw.lessonId!==lesson.id||raw.lessonVersion!==lesson.version)throw Error('Invalid formative envelope or lesson version')
 const c=raw.check
 if(!fields(c,['id','prompt','options','correctId','explanation'])||!id(c.id)||!str(c.prompt)||!str(c.explanation)||!str(c.correctId)||!Array.isArray(c.options)||c.options.length<2||c.options.length>8)throw Error('Invalid check')
 const seen=new Set<string>()
 for(const o of c.options){
  if(!fields(o,['id','label'])||!str(o.id)||!str(o.label)||seen.has(o.id))throw Error('Invalid option')
  seen.add(o.id)
 }
 if(!seen.has(c.correctId))throw Error('Missing answer option')
 if(!Array.isArray(raw.recall)||raw.recall.length<1||raw.recall.length>20)throw Error('Invalid recall cards')
 const cardIds=new Set([c.id])
 for(const card of raw.recall){
  if(!fields(card,['id','prompt','answer'])||!id(card.id)||!str(card.prompt)||!str(card.answer)||cardIds.has(card.id))throw Error('Invalid recall card')
  cardIds.add(card.id)
 }
 return raw as FormativeContent
}
export function checkAnswer(check:FormativeCheck,selected:string){
 if(!check.options.some(o=>o.id===selected))return 'unanswered' as const
 return selected===check.correctId?'correct' as const:'retry' as const
}
