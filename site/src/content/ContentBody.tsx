// Minimal safe text-only Markdown subset: headings, paragraphs, unordered lists.
// No HTML injection, links, embedded code or full Markdown support in this spike.
export function ContentBody({body}:{body:string}){
 const blocks=body.trim().split(/\r?\n\s*\r?\n/).filter(Boolean)
 return <>{blocks.map((block,i)=><div key={i} className="my-4">{block.split(/\r?\n/).reduce<{type:'heading'|'text'|'list';lines:string[]}[]>((out,line)=>{
 const type=line.startsWith('## ')?'heading':line.startsWith('- ')?'list':'text'
 const value=type==='heading'?line.slice(3):type==='list'?line.slice(2):line
 if(type==='list'&&out.at(-1)?.type==='list')out.at(-1)!.lines.push(value)
 else out.push({type,lines:[value]})
 return out
 },[]).map((part,j)=>part.type==='heading'?<h2 key={j}>{part.lines[0]}</h2>:part.type==='list'?<ul key={j} className="list-disc ps-6">{part.lines.map((line,k)=><li key={k}>{line}</li>)}</ul>:<p key={j}>{part.lines[0]}</p>)}</div>)}</>
}
