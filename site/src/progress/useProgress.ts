import {useEffect,useState} from 'react'
import {KEY as LEGACY_KEY} from './storage'
import {browserV2,KEY_V2,writeV2} from './storage-v2'
import type {SnapshotV2} from './storage-v2'
import {emptyProgress} from './model'
import {migrateV1,setVersionedActivity} from './model-v2'
import {applyDemoReport} from './demo-evidence'
import type {DemoReport} from './demo-evidence'
import type {ProgressV2} from './model-v2'
import type {ActivityRecord} from './model'
export function useProgress(){
 const [snapshot,setSnapshot]=useState(browserV2)
 const [error,setError]=useState(false)
 useEffect(()=>{
  const sync=(e:StorageEvent)=>{if(e.key===KEY_V2||e.key===LEGACY_KEY||e.key===null)setSnapshot(browserV2())}
  window.addEventListener('storage',sync)
  return()=>window.removeEventListener('storage',sync)
 },[])
 function write(previous:SnapshotV2,data:ProgressV2,operation:'save'|'migrate'|'restore'){
  try{setSnapshot(writeV2(window.localStorage,previous,data,operation));setError(false);return true}
  catch{setError(true);setSnapshot(browserV2());return false}
 }
 function mark(activity:ActivityRecord){
  if(snapshot.status!=='ready'&&snapshot.status!=='missing')return
  try{write(snapshot,setVersionedActivity(snapshot.data,activity),'save')}catch{setError(true)}
 }
 function migrate(){if(snapshot.status==='legacy')return write(snapshot,snapshot.data,'migrate');return false}
 function restore(previous:SnapshotV2,data:ProgressV2){return write(previous,data,'restore')}
 function report(r:DemoReport){
  if(snapshot.status!=='ready'&&snapshot.status!=='missing')return false
  try{return write(snapshot,applyDemoReport(snapshot.data,r),'save')}catch{setError(true);return false}
 }
 function reset(previous:SnapshotV2){if(previous.status!=='ready')return false;return write(previous,migrateV1(emptyProgress()),'restore')}
 return {snapshot,error,mark,restore,migrate,report,reset}
}
