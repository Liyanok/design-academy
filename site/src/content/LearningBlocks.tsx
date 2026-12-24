import {useState} from 'react'
import {LearningNotice} from '@/components/LearningUI'
import {Button} from '@/components/ui/button'
import {ContentBody} from './ContentBody'
import {learningAssets} from './learning-assets'
import type {LearningBlock} from './learning-blocks'
export function LearningFigure({src,alt,caption,description}:{src:string;alt:string;caption?:string;description?:string}){
 const [failed,setFailed]=useState(false)
 const [attempt,setAttempt]=useState(0)
 return <figure className="learning-figure">
 {failed?<div className="learning-figure-fallback"><p role="status">לא ניתן לטעון את ההמחשה.</p><Button variant="outline" onClick={()=>{setFailed(false);setAttempt(a=>a+1)}}>ניסיון טעינה נוסף</Button></div>:<img key={attempt} src={src} alt={alt} loading="lazy" onError={()=>setFailed(true)}/>}
 {caption&&<figcaption>{caption}</figcaption>}
 {description&&<p className="learning-figure-description"><strong>תיאור ההמחשה: </strong>{description}</p>}
 {failed&&!description&&<p>{alt}</p>}
 </figure>
}
export function LearningBlocks({blocks}:{blocks:readonly LearningBlock[]}){
 return <div className="learning-blocks">{blocks.map(b=>{
  switch(b.kind){
   case 'prose':return <ContentBody key={b.id} body={b.markdown}/>
   case 'figure':return <LearningFigure key={b.id} src={learningAssets[b.assetId]} alt={b.alt} caption={b.caption} description={b.description}/>
   case 'callout':return <LearningNotice key={b.id} tone={b.tone} title={b.title}>{b.text}</LearningNotice>
   case 'comparison':return <div key={b.id} className="learning-comparison"><h2>{b.title}</h2><div className="learning-comparison-grid">{b.examples.map((e,i)=><div key={i}><h3>{e.label}</h3><p>{e.text}</p></div>)}</div></div>
   case 'criteria':return <div key={b.id} className="learning-criteria"><h2>{b.title}</h2><ul>{b.items.map((item,i)=><li key={i}>{item}</li>)}</ul><p className="muted">קריטריונים לבדיקה עצמית בלבד; אין ציון אוטומטי.</p></div>
   case 'resources':return <div key={b.id} className="learning-resources"><h2>מקורות והרחבה</h2><ul>{b.items.map((r,i)=><li key={i}><a href={r.url} lang={r.language} dir="auto">{r.title}</a><p>{r.purpose} · {r.language==='en'?'אנגלית':'עברית'}</p></li>)}</ul></div>
  }
 })}</div>
}
