import {emptyProgress,parseProgress} from './model'
import type {ProgressData} from './model'
export const KEY='design-academy:demo:progress:v1'
type StoragePort=Pick<Storage,'getItem'|'setItem'>
export type Snapshot={status:'missing'|'ready';raw:string|null;data:ProgressData}|{status:'corrupt';raw:string}|{status:'unavailable'}
export function loadProgress(storage:StoragePort):Snapshot{
 let raw:string|null
 try{raw=storage.getItem(KEY)}catch{return {status:'unavailable'}}
 if(raw===null)return {status:'missing',raw:null,data:emptyProgress()}
 try{return {status:'ready',raw,data:parseProgress(raw)}}catch{return {status:'corrupt',raw}}
}
export function browserProgress():Snapshot{
 try{return loadProgress(window.localStorage)}catch{return {status:'unavailable'}}
}
export function saveProgress(storage:StoragePort,previous:Snapshot,data:ProgressData):Snapshot{
 if(previous.status!=='ready'&&previous.status!=='missing')throw Error('Storage not safely writable')
 const validated=parseProgress(JSON.stringify(data))
 // Detect intervening writes; localStorage has no atomic compare-and-swap.
 if(storage.getItem(KEY)!==previous.raw)throw Error('Progress changed in another tab')
 const raw=JSON.stringify(validated)
 storage.setItem(KEY,raw)
 if(storage.getItem(KEY)!==raw)throw Error('Progress could not be confirmed')
 return {status:'ready',raw,data:validated}
}

export function restoreProgress(storage:StoragePort,previous:Snapshot,data:ProgressData):Snapshot{
 if(previous.status==='unavailable')throw Error('Storage unavailable')
 const validated=parseProgress(JSON.stringify(data))
 if(storage.getItem(KEY)!==previous.raw)throw Error('Progress changed since preview')
 const raw=JSON.stringify(validated)
 storage.setItem(KEY,raw)
 if(storage.getItem(KEY)!==raw)throw Error('Restore could not be confirmed')
 return {status:'ready',raw,data:validated}
}
