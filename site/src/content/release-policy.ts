import {validateCatalog} from './contract'
import type {Catalog} from './contract'

export type Approval={id:string;version:number;decisionRef:string}
const isRecord=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x)
// Only explicitly reviewed, version-matched entries are accepted.
// Approval references are traceability metadata, not cryptographic proof.
export function validateRelease(raw:unknown,allowlist:unknown):Catalog{
 const catalog=validateCatalog(raw,'release')
 if(!catalog.entries.length)throw Error('Empty release catalog')
 if(!Array.isArray(allowlist))throw Error('Missing approval allowlist')
 const approved=new Map<string,Approval>()
 for(const a of allowlist){
  if(!isRecord(a)||Object.keys(a).length!==3||typeof a.id!=='string'||!a.id.trim()||typeof a.version!=='number'||!Number.isSafeInteger(a.version)||a.version<1||typeof a.decisionRef!=='string'||!a.decisionRef.trim()||approved.has(a.id))throw Error('Invalid approval entry')
  approved.set(a.id,{id:a.id,version:a.version,decisionRef:a.decisionRef})
 }
 if(approved.size!==catalog.entries.length)throw Error('Approval scope mismatch')
 for(const entry of catalog.entries){
  if(approved.get(entry.id)?.version!==entry.version)throw Error('Missing version-specific approval: '+entry.id)
 }
 return catalog
}
