export type GlossaryTerm={id:string;version:number;he:string;en:string;aliases:string[];topic:string;definition:string;lessonIds:string[]}
const fields=(x:unknown,keys:string[]):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
const str=(x:unknown):x is string=>typeof x==='string'&&x.trim().length>0&&x.length<=3000
const id=(x:unknown):x is string=>str(x)&&/^DEMO-TERM-[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(x)
export function validateGlossary(raw:unknown,lessonIds:readonly string[]):GlossaryTerm[]{
 if(!fields(raw,['schemaVersion','scope','terms'])||raw.schemaVersion!==1||raw.scope!=='demo'||!Array.isArray(raw.terms)||raw.terms.length>500)throw Error('Invalid glossary')
 const seen=new Set<string>()
 return raw.terms.map(t=>{
  if(!fields(t,['id','version','he','en','aliases','topic','definition','lessonIds'])||!id(t.id)||seen.has(t.id)||!Number.isSafeInteger(t.version)||Number(t.version)<1||!str(t.he)||!str(t.en)||!str(t.topic)||!str(t.definition)||!Array.isArray(t.aliases)||!t.aliases.every(str)||!Array.isArray(t.lessonIds)||!t.lessonIds.length||!t.lessonIds.every(x=>str(x)&&lessonIds.includes(x))||new Set(t.lessonIds).size!==t.lessonIds.length)throw Error('Invalid glossary term')
  seen.add(t.id)
  return t as GlossaryTerm
 })
}
export const normalize=(value:string)=>value.normalize('NFKC').replace(/[\u0591-\u05BD\u05BF-\u05C7]/g,'').toLocaleLowerCase('he').trim().replace(/\s+/g,' ')
export function filterGlossary(terms:readonly GlossaryTerm[],query:string,topic:string){
 const words=normalize(query).split(' ').filter(Boolean)
 return terms.filter(t=>(!topic||t.topic===topic)&&words.every(w=>[t.he,t.en,...t.aliases].some(s=>normalize(s).includes(w))))
}
export const termPath=(id:string)=>'/library/'+id.toLowerCase()
