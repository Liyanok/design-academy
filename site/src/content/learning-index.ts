import type {Catalog,Entry} from './contract'
export type CourseRoute={path:string;label:string;entryId:string;kind:'unit'|'lesson'|'practice';unitId:string;moduleId:string}
export type UnitGroup={moduleId:string;moduleTitle:string;unitId:string;unitTitle:string;unitPath:string;activities:CourseRoute[]}
const oldPaths:Record<string,string>={'DEMO-M01-U01':'/path/demo','DEMO-M01-U01-L01':'/path/demo/lesson','DEMO-M01-U01-A01':'/path/demo/task'}
export function buildLearningIndex(catalog:Catalog){
 const byId=new Map(catalog.entries.map(e=>[e.id,e]))
 const ancestor=(entry:Entry,kind:Entry['kind']):Entry|undefined=>{
  let current:Entry|undefined=entry
  const seen=new Set<string>()
  while(current&&!seen.has(current.id)){
   if(current.kind===kind)return current
   seen.add(current.id);current=current.parent?byId.get(current.parent):undefined
  }
 }
 const routes:CourseRoute[]=[]
 const groups:UnitGroup[]=[]
 for(const entry of catalog.entries){
  if(entry.kind!=='unit'&&entry.kind!=='lesson'&&entry.kind!=='practice')continue
  const unit=ancestor(entry,'unit'),module=ancestor(entry,'module')
  // Module-level practice needs its own explicitly reviewed delivery model.
  if(!unit||!module)throw Error('Unit/module route missing: '+entry.id)
  const route:CourseRoute={path:oldPaths[entry.id]??'/path/entry/'+entry.id.toLowerCase(),label:entry.kind==='unit'?'סקירת יחידה':entry.title,entryId:entry.id,kind:entry.kind,unitId:unit.id,moduleId:module.id}
  if(routes.some(r=>r.path===route.path))throw Error('Duplicate route')
  routes.push(route)
 }
 for(const unit of catalog.entries.filter(e=>e.kind==='unit')){
  const overview=routes.find(r=>r.entryId===unit.id)!
  const module=byId.get(overview.moduleId)!
  groups.push({moduleId:module.id,moduleTitle:module.title,unitId:unit.id,unitTitle:unit.title,unitPath:overview.path,activities:routes.filter(r=>r.unitId===unit.id&&r.kind!=='unit')})
 }
 return {routes,groups,routeFor:(id:string)=>routes.find(r=>r.entryId===id),groupFor:(id:string)=>groups.find(g=>g.unitId===id),nextFor:(id:string)=>{
  const route=routes.find(r=>r.entryId===id)
  if(!route)return undefined
  const group=groups.find(g=>g.unitId===route.unitId)!
  if(route.kind==='unit')return group.activities[0]
  const index=group.activities.findIndex(r=>r.entryId===id)
  return group.activities[index+1]
 }}
}
