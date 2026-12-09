import {useEffect,useState} from 'react'
import {browserProgress,KEY,saveProgress,restoreProgress} from './storage'
import {setActivity} from './model'
import type {Snapshot} from './storage'
import type {ActivityRecord,ProgressData} from './model'
export function useProgress(){
 const [snapshot,setSnapshot]=useState(browserProgress)
 const [error,setError]=useState(false)
 useEffect(()=>{
  const sync=(e:StorageEvent)=>{if(e.key===KEY||e.key===null)setSnapshot(browserProgress())}
  window.addEventListener('storage',sync)
  return()=>window.removeEventListener('storage',sync)
 },[])
 function mark(activity:ActivityRecord){
  if(snapshot.status!=='ready'&&snapshot.status!=='missing')return
  try{setSnapshot(saveProgress(window.localStorage,snapshot,setActivity(snapshot.data,activity)));setError(false)}
  catch{setError(true);setSnapshot(browserProgress())}
 }
 function restore(previous:Snapshot,data:ProgressData){
  try{setSnapshot(restoreProgress(window.localStorage,previous,data));setError(false);return true}
  catch{setError(true);setSnapshot(browserProgress());return false}
 }
 return {snapshot,error,mark,restore}
}
