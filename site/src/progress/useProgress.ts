import {useEffect,useState} from 'react'
import {browserProgress,KEY,saveProgress} from './storage'
import {setActivity} from './model'
import type {ActivityRecord} from './model'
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
 return {snapshot,error,mark}
}
