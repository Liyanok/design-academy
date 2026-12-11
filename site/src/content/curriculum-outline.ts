export type Topic={id:string;title:string}
export type OutlineUnit={id:string;title:string;prerequisites:string[];topics:Topic[];hours:number;allocation:{instruction:number;practice:number;assessment:number}}
export type OutlineModule={id:string;title:string;hours:number;units:OutlineUnit[]}
export type CurriculumOutline={schemaVersion:1;source:{path:string;blob:string;version:string};modules:OutlineModule[]}
const record=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x)
const shape=(x:unknown,keys:string[]):x is Record<string,unknown>=>record(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
const title=(v:unknown):v is string=>typeof v==='string'&&v.trim().length>0
const hours=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0
export function validateOutline(raw:unknown):CurriculumOutline{
 if(!shape(raw,['schemaVersion','source','modules'])||raw.schemaVersion!==1||!shape(raw.source,['path','blob','version'])||raw.source.path!=='docs/curriculum-detail.md'||typeof raw.source.blob!=='string'||!/^[a-f0-9]{40}$/.test(raw.source.blob)||raw.source.version!=='1.0'||!Array.isArray(raw.modules)||raw.modules.length!==9)throw Error('Invalid curriculum outline')
 const ids=new Set<string>(),units=new Map<string,OutlineUnit>();let total=0,topics=0
 for(const [mi,m] of raw.modules.entries()){
  const mid='M'+String(mi+1).padStart(2,'0')
  if(!shape(m,['id','title','hours','units'])||m.id!==mid||!title(m.title)||!hours(m.hours)||!Array.isArray(m.units)||m.units.length!==4)throw Error('Invalid module')
  let moduleHours=0
  for(const [ui,u] of m.units.entries()){
   const uid=mid+'-U'+String(ui+1).padStart(2,'0')
   if(!shape(u,['id','title','prerequisites','topics','hours','allocation'])||u.id!==uid||!title(u.title)||!hours(u.hours)||!Array.isArray(u.prerequisites)||!u.prerequisites.every(p=>typeof p==='string')||new Set(u.prerequisites).size!==u.prerequisites.length||!Array.isArray(u.topics)||u.topics.length!==3||!shape(u.allocation,['instruction','practice','assessment'])||!hours(u.allocation.instruction)||!hours(u.allocation.practice)||!hours(u.allocation.assessment)||u.allocation.instruction+u.allocation.practice+u.allocation.assessment!==u.hours)throw Error('Invalid unit '+uid)
   for(const [ti,t] of u.topics.entries()){
    if(!shape(t,['id','title'])||t.id!==uid+'-L'+String(ti+1).padStart(2,'0')||!title(t.title)||ids.has(t.id))throw Error('Invalid topic')
    ids.add(t.id);topics++
   }
   units.set(uid,u as OutlineUnit);moduleHours+=u.hours
  }
  if(moduleHours!==m.hours)throw Error('Module hours mismatch')
  total+=moduleHours
 }
 if(total!==300||units.size!==36||topics!==108)throw Error('Curriculum scope mismatch')
 const visit=(id:string,chain:Set<string>)=>{
  if(chain.has(id)||!units.has(id))throw Error('Invalid curriculum prerequisite: '+id)
  const next=new Set(chain).add(id)
  for(const p of units.get(id)!.prerequisites)visit(p,next)
 }
 for(const id of units.keys())visit(id,new Set())
 const totals=[...units.values()].reduce((a,u)=>[a[0]+u.allocation.instruction,a[1]+u.allocation.practice,a[2]+u.allocation.assessment],[0,0,0])
 if(totals.join(',')!=='75,164,61')throw Error('Allocation mismatch')
 return raw as unknown as CurriculumOutline
}
export const outlinePath=(id:string)=>'/path/outline/'+id.toLowerCase()
