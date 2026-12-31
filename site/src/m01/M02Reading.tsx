import {useEffect,useRef} from 'react'
import './m02-illustrations.css'
import './m02-reading.css'

// The HTML is generated exclusively from pinned, allowlisted learner sections.
// Adapt the two exact source interactions to the mounted page and clean up listeners.
export function M02Reading({unit,slot,body}:{unit:string;slot:string;body:string}){
 const ref=useRef<HTMLElement>(null)
 useEffect(()=>{
  const root=ref.current!
  const q=<T extends HTMLElement=HTMLElement>(id:string)=>{const el=root.querySelector<T>('#'+id);if(!el)throw Error('Missing M02 control '+id);return el}
  const input=(id:string)=>q<HTMLInputElement>(id)
  const select=(id:string)=>q<HTMLSelectElement>(id)
  const removers:(()=>void)[]=[]
  const on=(id:string,event:string,fn:()=>void)=>{const el=q(id);el.addEventListener(event,fn);removers.push(()=>el.removeEventListener(event,fn))}
  if(unit==='M02-U02'&&slot==='l02'){
   const lum=(s:string)=>{s=s.trim().replace(/^#/,'');if(!/^[0-9a-f]{6}$/i.test(s))return null;return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)}
   on('calc','click',()=>{const a=lum(input('fg').value),b=lum(input('bg').value);if(a===null||b===null){q('result').textContent='יש להזין שני ערכי HEX בני שש ספרות.';return}const r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);q('result').textContent='יחס: '+(Math.floor(r*1000)/1000).toFixed(3)+':1 · טקסט רגיל 4.5:1: '+(r>=4.5?'עומד בסף':'מתחת לסף')+' · טקסט גדול / רכיב נחוץ 3:1: '+(r>=3?'עומד בסף':'מתחת לסף')})
  }
  if(unit==='M02-U03'){
   if(slot==='l01'){
    const list=q('nested-list'),extra=q('nested-extra')
    const count=()=>{q('nest-status').textContent=list.children.length+' כרטיסים ברשימה';q<HTMLButtonElement>('remove-card').disabled=list.children.length<=2;q<HTMLButtonElement>('add-card').disabled=list.children.length>=5}
    on('add-info','change',()=>extra.hidden=!input('add-info').checked)
    on('add-card','click',()=>{if(list.children.length>=5)return;const card=list.children[1].cloneNode(true) as HTMLElement;card.querySelector('.title')!.textContent='פעילות נוספת '+(list.children.length-1);list.appendChild(card);count()})
    on('remove-card','click',()=>{if(list.children.length>2)list.lastElementChild!.remove();count()});count()
   }
   if(slot==='l02'){
    const width=(id:string,frame:string,out:string)=>{q(frame).style.width=input(id).value+'px';q(out).textContent=input(id).value+'px'}
    on('size-width','input',()=>width('size-width','size-frame','size-out'))
    on('badge-edit','input',()=>q('badge-preview').textContent=input('badge-edit').value)
    on('constraint-width','input',()=>width('constraint-width','constraint-frame','constraint-out'))
    on('constraint-side','change',()=>{const right=select('constraint-side').value==='right';q('constraint-dot').className='constraint-dot '+(right?'constraint-right':'constraint-left');q('constraint-label').textContent='16px מהקצה '+(right?'הימני':'השמאלי')+' ו-16px מלמעלה'})
   }
   if(slot==='l03'){
    const responsive=()=>{const state=select('resp-state').value,w=state==='A'?640:360,bad=input('resp-bad').checked;q('resp-frame').style.width=w+'px';q('resp-title').textContent=input('resp-edit').value;q('resp-title').className=bad?'badfixed':'';q('resp-note').textContent=state+' · רוחב מבוקש '+w+'px · '+(bad?'קיטום מכוון; השווה לכותרת הקלט':'גובה מותאם לתוכן')}
    on('resp-state','change',()=>{input('resp-edit').value=select('resp-state').value==='C'?'סדנת צילום דיגיטלית למתחילים ולמשפחות':'סדנת צילום';responsive()})
    on('resp-edit','input',responsive);on('resp-bad','change',responsive);responsive()
   }
  }
  return ()=>removers.forEach(fn=>fn())
 },[unit,slot,body])
 return <article ref={ref} className="learning-prose pilot-prose m02-prose" data-unit={unit} data-pilot-page={slot} dangerouslySetInnerHTML={{__html:body}}/>
}
