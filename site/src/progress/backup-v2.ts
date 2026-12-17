import {parseBackup} from './backup'
import {migrateV1,parseV2,MAX_PROGRESS_V2_BYTES} from './model-v2'
import type {ProgressV2} from './model-v2'
export const MAX_BACKUP_V2_BYTES=MAX_PROGRESS_V2_BYTES+4096
export type BackupV2={backupVersion:2;manifestVersion:'demo-v1';exportedAt:string;progress:ProgressV2}
export function createBackupV2(data:ProgressV2,now=new Date()):BackupV2{
 return {backupVersion:2,manifestVersion:'demo-v1',exportedAt:now.toISOString(),progress:parseV2(JSON.stringify(data))}
}
export function readVersionedBackup(raw:string):{backup:BackupV2;migrated:boolean}{
 if(new TextEncoder().encode(raw).length>MAX_BACKUP_V2_BYTES)throw Error('Backup too large')
 const v=JSON.parse(raw)
 if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Invalid backup')
 if(v.backupVersion===1){const old=parseBackup(raw);return {backup:{backupVersion:2,manifestVersion:'demo-v1',exportedAt:old.exportedAt,progress:migrateV1(old.progress)},migrated:true}}
 if(Object.keys(v).length!==4||v.backupVersion!==2||v.manifestVersion!=='demo-v1'||typeof v.exportedAt!=='string'||!Number.isFinite(Date.parse(v.exportedAt))||new Date(v.exportedAt).toISOString()!==v.exportedAt)throw Error('Unsupported backup')
 return {backup:{backupVersion:2,manifestVersion:'demo-v1',exportedAt:v.exportedAt,progress:parseV2(JSON.stringify(v.progress))},migrated:false}
}
type Domain='activities'|'feedback'|'competency'|'recognition'
const domains:Domain[]=['activities','feedback','competency','recognition']
const key=(domain:Domain,x:any):string=>domain==='activities'?x.id+':'+x.contentVersion:domain==='feedback'?x.activityId+':'+x.contentVersion:domain==='competency'?x.targetId+':'+x.targetVersion:x.ruleId
const stable=(x:object)=>JSON.stringify(Object.entries(x).sort(([a],[b])=>a.localeCompare(b)))
export function previewReplacementV2(current:ProgressV2|undefined,incoming:ProgressV2){
 return domains.map(domain=>{
  const old=new Map((current?.[domain]??[]).map(x=>[key(domain,x),stable(x)]))
  const next=new Map(incoming[domain].map(x=>[key(domain,x),stable(x)]))
  return {domain,current:current?old.size:null,incoming:next.size,added:[...next.keys()].filter(k=>!old.has(k)).length,removed:current?[...old.keys()].filter(k=>!next.has(k)).length:null,changed:current?[...next.keys()].filter(k=>old.has(k)&&old.get(k)!==next.get(k)).length:null}
 })
}
