import {parseProgress} from './model'
import type {ProgressData} from './model'
export const MAX_BACKUP_BYTES=150000
export const MANIFEST_VERSION='demo-v1'
export type Backup={backupVersion:1;manifestVersion:string;exportedAt:string;progress:ProgressData}
export function createBackup(data:ProgressData,now=new Date()):Backup{
 return {backupVersion:1,manifestVersion:MANIFEST_VERSION,exportedAt:now.toISOString(),progress:parseProgress(JSON.stringify(data))}
}
export function parseBackup(raw:string):Backup{
 if(new TextEncoder().encode(raw).length>MAX_BACKUP_BYTES)throw Error('Backup too large')
 const v=JSON.parse(raw)
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).length!==4||v.backupVersion!==1||v.manifestVersion!==MANIFEST_VERSION||typeof v.exportedAt!=='string'||!Number.isFinite(Date.parse(v.exportedAt))||new Date(v.exportedAt).toISOString()!==v.exportedAt)throw Error('Unsupported backup')
 return {backupVersion:1,manifestVersion:MANIFEST_VERSION,exportedAt:v.exportedAt,progress:parseProgress(JSON.stringify(v.progress))}
}
export function compareBackup(current:ProgressData|undefined,incoming:ProgressData){
 const previous=current?.activities??[]
 const next=incoming.activities
 return {incoming:next.length,current:current?previous.length:null,added:next.filter(a=>!previous.some(b=>b.id===a.id)).length,removed:previous.filter(a=>!next.some(b=>b.id===a.id)).length,changed:next.filter(a=>previous.some(b=>b.id===a.id&&(b.state!==a.state||b.contentVersion!==a.contentVersion))).length}
}
