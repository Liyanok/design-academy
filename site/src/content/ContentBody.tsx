import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {useState} from 'react'
import {learningAssets} from './learning-assets'
import {pages} from '../navigation'
import {resolveContentLink} from './link-policy'

function InlineImage({src,alt}:{src:string;alt:string}){
 const [failed,setFailed]=useState(false)
 return failed?<span role="status">המחשה לא זמינה — {alt}</span>:<img src={src} alt={alt} loading="lazy" onError={()=>setFailed(true)}/>
}
export function ContentBody({body}:{body:string}){
 return <div className="learning-prose"><Markdown skipHtml remarkPlugins={[remarkGfm]}
 urlTransform={(url,key)=>{
  if(key==='src'){const id=url.startsWith('asset:')?url.slice(6):'';return Object.hasOwn(learningAssets,id)?learningAssets[id]:''}
  return resolveContentLink(url,pages.map(p=>p.path))??''
 }}
 components={{
  h1:({children})=><h2>{children}</h2>,
  h2:({children})=><h2>{children}</h2>,
  a:({href,children})=>href?<a href={href}>{children}</a>:<span>{children} <span className="muted">(הקישור אינו זמין)</span></span>,
  img:({src,alt})=>src&&alt?.trim()?<InlineImage key={src} src={src} alt={alt}/>:<span>המחשה לא זמינה{alt?' — '+alt:''}</span>,
  table:({children})=><div className="learning-table" role="region" aria-label="טבלה לימודית" tabIndex={0}><table>{children}</table></div>
 }}>{body}</Markdown></div>
}
