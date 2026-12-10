import {validatePilotPackage,contentHash} from './pilot-package'
// Preflight only: a separately reviewed supplemental manifest and actual asset bytes.
// No production import, network requests, or approval inference.
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x)
const fields=(x:unknown,ks:string[]):x is Record<string,unknown>=>obj(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k))
const str=(x:unknown):x is string=>typeof x==='string'&&x.trim().length>0&&x.length<=20000
const hash=(x:unknown):x is string=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)
const safeURL=(x:unknown)=>{if(!str(x))return false;try{const u=new URL(x);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
export async function bytesHash(bytes:Uint8Array):Promise<string>{
 const copy=new Uint8Array(bytes)
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',copy)),b=>b.toString(16).padStart(2,'0')).join('')
}
export async function validatePilotBundle(raw:unknown,approvals:unknown,supplementApproval:unknown,assetBytes:ReadonlyMap<string,Uint8Array>){
 if(!fields(raw,['schemaVersion','package','supplements'])||raw.schemaVersion!==2)throw Error('Invalid bundle')
 const candidate=await validatePilotPackage(raw.package,approvals)
 const s=raw.supplements
 if(!fields(s,['assets','sources','glossary'])||!Array.isArray(s.assets)||!Array.isArray(s.sources)||s.assets.length>50||s.sources.length>100)throw Error('Invalid supplements')
 if(!fields(supplementApproval,['sha256','decisionRef'])||!hash(supplementApproval.sha256)||!str(supplementApproval.decisionRef)||await contentHash(JSON.stringify(s))!==supplementApproval.sha256)throw Error('Supplement approval mismatch')
 const publicIds=new Set([candidate.unit.id,...candidate.activities.map(a=>a.block.id)])
 const lessonIds=candidate.activities.filter(a=>a.block.kind==='lesson').map(a=>a.block.id)
 const ids=new Set<string>(),paths=new Set<string>()
 const links=(v:unknown)=>Array.isArray(v)&&v.length>0&&new Set(v).size===v.length&&v.every(id=>publicIds.has(id))
 let bytes=0
 for(const a of s.assets){
  if(!fields(a,['id','path','sha256','alt','caption','description','entryIds'])||!str(a.id)||!/^FIG-[A-Z0-9-]+$/.test(a.id)||ids.has(a.id)||!str(a.path)||!/^illustrations\/[a-z0-9-]+\.(png|webp)$/.test(a.path)||paths.has(a.path)||!hash(a.sha256)||!str(a.alt)||!str(a.caption)||!str(a.description)||!links(a.entryIds))throw Error('Invalid illustration record')
  const data=assetBytes.get(a.path)
  if(!data||!data.length||data.length>2000000||await bytesHash(data)!==a.sha256)throw Error('Illustration bytes mismatch')
  // Header check, not full image decode or rights review.
  const png=data.length>=8&&[137,80,78,71,13,10,26,10].every((b,i)=>data[i]===b)
  const webp=data.length>=12&&String.fromCharCode(...data.slice(0,4))==='RIFF'&&String.fromCharCode(...data.slice(8,12))==='WEBP'
  if(a.path.endsWith('.png')?!png:!webp)throw Error('Illustration format mismatch')
  bytes+=data.length;ids.add(a.id);paths.add(a.path)
 }
 if(bytes>10000000||assetBytes.size!==paths.size)throw Error('Unexpected asset bytes')
 for(const r of s.sources){
  if(!fields(r,['id','title','url','language','purpose','entryIds'])||!str(r.id)||!/^R[0-9]+$/.test(r.id)||ids.has(r.id)||!str(r.title)||!safeURL(r.url)||!['he','en'].includes(String(r.language))||!str(r.purpose)||!links(r.entryIds))throw Error('Invalid source record')
  ids.add(r.id)
 }
 // The glossary validator currently accepts DEMO identifiers only; keep real-ID
 // glossary separate, explicit and checked against public lesson IDs.
 if(!Array.isArray(s.glossary)||s.glossary.length>100)throw Error('Invalid glossary')
 for(const t of s.glossary){
  if(!fields(t,['id','he','en','definition','lessonIds'])||!str(t.id)||!/^TERM-[A-Z0-9-]+$/.test(t.id)||ids.has(t.id)||!str(t.he)||!str(t.en)||!str(t.definition)||!Array.isArray(t.lessonIds)||!t.lessonIds.length||new Set(t.lessonIds).size!==t.lessonIds.length||!t.lessonIds.every(id=>lessonIds.includes(id)))throw Error('Invalid term record')
  ids.add(t.id)
 }
 return {candidate,supplements:s,assetCount:paths.size,assetBytes:bytes}
}
