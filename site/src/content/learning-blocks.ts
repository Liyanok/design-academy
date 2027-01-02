// Synthetic development contract; not a release schema or approval mechanism.
export type LearningBlock=
 | {id:string;kind:'prose';markdown:string}
 | {id:string;kind:'figure';assetId:string;alt:string;caption:string;description:string}
 | {id:string;kind:'callout';tone:'info'|'warning';title:string;text:string}
 | {id:string;kind:'comparison';title:string;examples:{label:string;text:string}[]}
 | {id:string;kind:'criteria';title:string;items:string[]}
 | {id:string;kind:'resources';items:{title:string;url:string;language:'he'|'en';purpose:string}[]}
export type BlockPage={entryId:string;entryVersion:number;blocks:LearningBlock[]}
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v)
const exact=(v:unknown,keys:string[]):v is Record<string,unknown>=>object(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
const text=(v:unknown):v is string=>typeof v==='string'&&v.trim().length>0&&v.length<=20000
const texts=(v:unknown):v is string[]=>Array.isArray(v)&&v.length>0&&v.length<=20&&v.every(text)
const https=(v:unknown)=>{if(!text(v))return false;try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
export function validateBlockPages(raw:unknown,entries:readonly {id:string;version:number;kind:string}[],assetIds:readonly string[]):BlockPage[]{
 if(!exact(raw,['schemaVersion','scope','pages'])||raw.schemaVersion!==1||raw.scope!=='demo'||!Array.isArray(raw.pages)||raw.pages.length>100)throw Error('Invalid block envelope')
 const pageIds=new Set<string>()
 return raw.pages.map(p=>{
  if(!exact(p,['entryId','entryVersion','blocks'])||!text(p.entryId)||!p.entryId.startsWith('DEMO-')||pageIds.has(p.entryId)||!entries.some(e=>e.id===p.entryId&&e.version===p.entryVersion&&['lesson','practice'].includes(e.kind))||!Array.isArray(p.blocks)||!p.blocks.length||p.blocks.length>40)throw Error('Invalid block page')
  pageIds.add(p.entryId)
  const ids=new Set<string>()
  for(const b of p.blocks){
   if(!object(b)||!text(b.id)||!/^DEMO-B-[A-Z0-9-]+$/.test(b.id)||ids.has(b.id))throw Error('Invalid block ID')
   ids.add(b.id)
   const common=['id','kind'];let valid=false
   switch(b.kind){
    case 'prose': valid=exact(b,[...common,'markdown'])&&text(b.markdown);break
    case 'figure':valid=exact(b,[...common,'assetId','alt','caption','description'])&&text(b.assetId)&&assetIds.includes(b.assetId)&&text(b.alt)&&text(b.caption)&&text(b.description);break
    case 'callout':valid=exact(b,[...common,'tone','title','text'])&&['info','warning'].includes(String(b.tone))&&text(b.title)&&text(b.text);break
    case 'comparison':valid=exact(b,[...common,'title','examples'])&&text(b.title)&&Array.isArray(b.examples)&&b.examples.length===2&&b.examples.every(e=>exact(e,['label','text'])&&text(e.label)&&text(e.text));break
    case 'criteria':valid=exact(b,[...common,'title','items'])&&text(b.title)&&texts(b.items);break
    case 'resources':valid=exact(b,[...common,'items'])&&Array.isArray(b.items)&&b.items.length>0&&b.items.length<=20&&b.items.every(r=>exact(r,['title','url','language','purpose'])&&text(r.title)&&https(r.url)&&['he','en'].includes(String(r.language))&&text(r.purpose));break
   }
   if(!valid)throw Error('Invalid learning block: '+b.id)
  }
  return p as BlockPage
 })
}
