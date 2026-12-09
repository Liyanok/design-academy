import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import demoLibrary from './demo-library.svg'

const assets:Record<string,string>={'asset:demo-library':demoLibrary}
export function ContentBody({body}:{body:string}){
 return <div className="learning-prose"><Markdown skipHtml remarkPlugins={[remarkGfm]}
 urlTransform={(url,key)=>{
  if(key==='src')return Object.hasOwn(assets,url)?assets[url]:''
  if(/^#\/[a-z0-9/-]*$/i.test(url))return url
  try{const parsed=new URL(url);return parsed.protocol==='https:'&&!parsed.username&&!parsed.password?parsed.href:''}catch{return ''}
 }}
 components={{
  h1:({children})=><h2>{children}</h2>,
  h2:({children})=><h2>{children}</h2>,
  a:({href,children})=>href?<a href={href}>{children}</a>:<span>{children}</span>,
  img:({src,alt})=>src&&alt?.trim()?<img src={src} alt={alt} loading="lazy"/>:<span>המחשה לא זמינה{alt?' — '+alt:''}</span>,
  table:({children})=><div className="learning-table" role="region" aria-label="טבלה לימודית" tabIndex={0}><table>{children}</table></div>
 }}>{body}</Markdown></div>
}
