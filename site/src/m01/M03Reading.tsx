import {useEffect,useRef} from 'react'
import './m03-illustrations.css'
import './m03-reading.css'

// Pinned learner HTML; all inline event handlers rejected except the exact
// reviewed demo handler, which is removed and bound locally here.
export function M03Reading({unit,slot,body}:{unit:string;slot:string;body:string}){
 const ref=useRef<HTMLElement>(null)
 useEffect(()=>{
  if(unit!=='M03-U04'||slot!=='l02')return
  const root=ref.current!
  const button=root.querySelector<HTMLButtonElement>('#l02-demo-save')
  const status=button?.closest('.screen')?.querySelector('[role=status]')
  if(!button||!status)throw Error('Missing M03 keyboard demo')
  const activate=()=>{status.textContent='בוצעה לחיצה בדמו; לא נשלח דבר.'}
  button.addEventListener('click',activate)
  return ()=>button.removeEventListener('click',activate)
 },[unit,slot,body])
 return <article ref={ref} className="learning-prose pilot-prose m03-prose" data-unit={unit} data-pilot-page={slot} dangerouslySetInnerHTML={{__html:body}}/>
}
