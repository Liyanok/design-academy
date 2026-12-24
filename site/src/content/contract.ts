export const kinds=['program','module','unit','lesson','practice','knowledge-check','assessment','retrieval','glossary','resource'] as const
export type Kind=typeof kinds[number]
export type Status='fixture'|'draft'|'in_review'|'revision_required'|'ready_for_approval'|'approved_by_user'|'published'
export type Entry={id:string;kind:Kind;title:string;version:number;status:Status;parent:string|null;objectives:string[];body:string}
export type Catalog={schemaVersion:1;entries:Entry[]}
const statuses=['fixture','draft','in_review','revision_required','ready_for_approval','approved_by_user','published']
const keys=['id','kind','title','version','status','parent','objectives','body']
const parentKinds:Record<Kind,Kind[]>={program:[],module:['program'],unit:['module'],lesson:['unit'],practice:['module','unit','lesson'],'knowledge-check':['unit','lesson'],assessment:['module','unit'],retrieval:['module','unit','lesson'],glossary:[],resource:[]}
const obj=(v:unknown):v is Record<string,unknown>=>typeof v==='object'&&v!==null&&!Array.isArray(v)
const nonempty=(v:unknown):v is string=>typeof v==='string'&&v.trim().length>0
export function validateCatalog(raw:unknown,mode:'fixture'|'release'):Catalog{
 if(!obj(raw)||raw.schemaVersion!==1||!Array.isArray(raw.entries)||Object.keys(raw).some(k=>!['schemaVersion','entries'].includes(k)))throw Error('Invalid catalog envelope')
 const entries:Entry[]=[]
 const seen=new Set<string>()
 for(const e of raw.entries){
  if(!obj(e)||Object.keys(e).some(k=>!keys.includes(k))||keys.some(k=>!(k in e)))throw Error('Invalid entry fields')
  if(!nonempty(e.id)||!/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(e.id)||seen.has(e.id))throw Error('Invalid or duplicate ID')
  if(!kinds.includes(e.kind as Kind)||!nonempty(e.title)||!Number.isSafeInteger(e.version)||Number(e.version)<1||!statuses.includes(String(e.status))||!(e.parent===null||nonempty(e.parent))||!Array.isArray(e.objectives)||!e.objectives.every(nonempty)||typeof e.body!=='string')throw Error('Invalid entry '+e.id)
  if(mode==='fixture'?(e.status!=='fixture'||!e.id.startsWith('DEMO-')):(e.status!=='published'||e.id.startsWith('DEMO-')))throw Error('Entry not permitted in '+mode+': '+e.id)
  seen.add(e.id);entries.push(e as Entry)
 }
 const byId=new Map(entries.map(e=>[e.id,e]))
 for(const e of entries){
  const allowed=parentKinds[e.kind]
  if(e.parent===null){if(allowed.length&&!(e.kind==='module'&&mode==='fixture'))throw Error('Missing parent '+e.id)}
  else {const p=byId.get(e.parent);if(!p||!allowed.includes(p.kind))throw Error('Invalid parent '+e.id)}
  const visited=new Set([e.id]);let parent=e.parent
  while(parent){if(visited.has(parent))throw Error('Cycle '+e.id);visited.add(parent);parent=byId.get(parent)?.parent??null}
 }
 return {schemaVersion:1,entries}
}
