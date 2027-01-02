import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {validatePilotBundle} from './pilot-supplements'
import {pilotSlots} from './pilot-plan'

// Offline candidate projection only. Not a runtime catalog or release authorization.
// The input and approvals must be supplied independently after human review.
type Figure={id:string;path:string;sha256:string;alt:string;caption:string;description:string;entryIds:string[]}
type Source={id:string;title:string;url:string;language:'he'|'en';purpose:string;entryIds:string[]}
type Term={id:string;he:string;en:string;definition:string;lessonIds:string[]}
const pathFor=(id:string)=>'/path/entry/'+id.toLowerCase()
function rejectRawHtml(){
 return (tree:unknown)=>{
  const visit=(node:unknown)=>{
   if(!node||typeof node!=='object')return
   const n=node as {type?:string;children?:unknown[]}
   if(n.type==='html')throw Error('Raw HTML is not supported in candidate Markdown')
   n.children?.forEach(visit)
  }
  visit(tree)
 }
}
export async function preparePilotRenderPlan(raw:unknown,approvals:unknown,supplementApproval:unknown,assetBytes:ReadonlyMap<string,Uint8Array>){
 const validated=await validatePilotBundle(raw,approvals,supplementApproval,assetBytes)
 const {candidate,supplements}=validated
 const figures=supplements.assets as Figure[]
 const sources=supplements.sources as Source[]
 const terms=supplements.glossary as Term[]
 const blocks=[candidate.unit,...candidate.activities.map(a=>a.block)]
 const routeSet=new Set(blocks.map(b=>'#'+pathFor(b.id)))
 const pages=blocks.map(b=>{
  const localFigures=figures.filter(a=>a.entryIds.includes(b.id))
  const localSources=sources.filter(r=>r.entryIds.includes(b.id))
  const localTerms=terms.filter(t=>t.lessonIds.includes(b.id))
  // Use the same Markdown parser as the app rather than a regex; reference-style
  // links/images are resolved, and literal code snippets do not become links.
  // SSR output is discarded; no HTML or external requests are published.
  renderToStaticMarkup(createElement(Markdown,{
   remarkPlugins:[remarkGfm,rejectRawHtml],
   skipHtml:true,
   components:{img:()=>null,a:({children})=>createElement('span',null,children)},
   urlTransform:(url,key,node)=>{
    if(key==='src'){
     const figure=localFigures.find(a=>url==='asset:'+a.id)
     if(!figure||node.properties.alt!==figure.alt)throw Error('Unregistered illustration or mismatched alt: '+b.id)
     return ''
    }
    if(key==='href'){
     if(!routeSet.has(url)&&!localSources.some(r=>r.url===url))throw Error('Unregistered content link: '+b.id)
     return ''
    }
    throw Error('Unexpected URL-bearing Markdown node')
   }
  },b.markdown))
  return {id:b.id,version:b.version,kind:b.kind,path:pathFor(b.id),title:b.title,objectives:[...b.objectives],markdown:b.markdown,
   figures:localFigures.map(({id,path,sha256,alt,caption,description})=>({id,path,sha256,alt,caption,description})),
   sources:localSources.map(({id,title,url,language,purpose})=>({id,title,url,language,purpose})),
   glossary:localTerms.map(({id,he,en,definition})=>({id,he,en,definition}))}
 })
 const slots=pilotSlots.map(slot=>{
  const page=pages.find(p=>p.id===slot.id)
  if(slot.delivery==='external'){
   if(page)throw Error('External slot leaked into candidate pages')
   return {...slot,path:null}
  }
  if(!page)throw Error('Missing learner page')
  return {...slot,path:page.path}
 })
 return {schemaVersion:1 as const,mode:'preflight-only' as const,unitId:candidate.unit.id,pages,slots,totals:candidate.totals}
}
