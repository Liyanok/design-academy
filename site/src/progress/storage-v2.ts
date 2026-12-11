import {KEY as LEGACY_KEY} from './storage'
import {emptyProgress} from './model'
import {MAX_PROGRESS_V2_BYTES,migrateV1,parseV2,readVersionedProgress} from './model-v2'
import type {ProgressV2} from './model-v2'
export const KEY_V2='design-academy:demo:progress:v2'
export type StoragePort=Pick<Storage,'getItem'|'setItem'>
type Raw={raw:string|null;legacyRaw:string|null}
export type SnapshotV2=({status:'missing'|'ready'|'legacy';data:ProgressV2}&Raw)|({status:'corrupt'|'unsupported'}&Raw)|{status:'unavailable'}
export function loadV2(storage:StoragePort):SnapshotV2{
 let raw:string|null,legacyRaw:string|null
 try{raw=storage.getItem(KEY_V2);legacyRaw=raw===null?storage.getItem(LEGACY_KEY):null}catch{return {status:'unavailable'}}
 try{
  const stored=raw??legacyRaw
  if(stored!==null&&new TextEncoder().encode(stored).length<=MAX_PROGRESS_V2_BYTES){try{const header=JSON.parse(stored);if(header&&typeof header==='object'&&Number.isSafeInteger(header.formatVersion)&&header.formatVersion>(raw!==null?2:1))return {status:'unsupported',raw,legacyRaw}}catch{/* malformed data remains recoverable */}}
  if(raw!==null)return {status:'ready',raw,legacyRaw,data:parseV2(raw)}
  if(legacyRaw!==null){const old=readVersionedProgress(legacyRaw);if(!old.migrated)throw Error('Unexpected legacy format');return {status:'legacy',raw,legacyRaw,data:old.data}}
  return {status:'missing',raw,legacyRaw,data:migrateV1(emptyProgress())}
 }catch{return {status:'corrupt',raw,legacyRaw}}
}
export function browserV2():SnapshotV2{
 try{return loadV2(window.localStorage)}catch{return {status:'unavailable'}}
}
export function sameSnapshot(a:SnapshotV2,b:SnapshotV2){
 return a.status!=='unavailable'&&b.status!=='unavailable'&&a.raw===b.raw&&a.legacyRaw===b.legacyRaw
}
export function writeV2(storage:StoragePort,previous:SnapshotV2,data:ProgressV2,operation:'save'|'migrate'|'restore'):SnapshotV2{
 if(previous.status==='unavailable'||previous.status==='unsupported')throw Error('Storage unavailable or unsupported format')
 if(operation==='save'&&previous.status!=='ready'&&previous.status!=='missing')throw Error('Explicit migration or recovery required')
 if(operation==='migrate'&&(previous.status!=='legacy'||JSON.stringify(data)!==JSON.stringify(previous.data)))throw Error('Invalid migration')
 const validated=parseV2(JSON.stringify(data))
 if(!sameSnapshot(previous,loadV2(storage)))throw Error('Progress changed since preview')
 const raw=JSON.stringify(validated)
 // Never modify legacy key; no atomic compare-and-swap across tabs.
 storage.setItem(KEY_V2,raw)
 if(storage.getItem(KEY_V2)!==raw)throw Error('Write not confirmed')
 return {status:'ready',raw,legacyRaw:null,data:validated}
}
