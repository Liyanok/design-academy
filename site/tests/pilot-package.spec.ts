import {test,expect} from '@playwright/test'
import {validatePilotPackage,contentHash,blockBytes} from '../src/content/pilot-package'
import {pilotSlots} from '../src/content/pilot-plan'
async function fixture(){
 const inputs=[{id:'M01-U02',kind:'unit'},...pilotSlots.filter(s=>s.delivery==='learner').map(s=>({id:s.id,kind:s.id.endsWith('-A02')?'orientation':s.id.endsWith('-A09')?'summary':s.id.includes('-L')?'lesson':'practice'}))]
 const blocks=await Promise.all(inputs.map(async s=>{
  const block={...s,version:1,status:'published' as const,title:'Synthetic QA only',objectives:['Synthetic objective'],markdown:'Synthetic body'}
  return {...block,sha256:await contentHash(blockBytes(block as Parameters<typeof blockBytes>[0]))}
 }))
 const raw={schemaVersion:1,blocks,externalSlots:pilotSlots.filter(s=>s.delivery==='external').map(s=>s.id)}
 const approvals=blocks.map(b=>({id:b.id,version:b.version,sha256:b.sha256,decisionRef:'TEST-ONLY-NOT-APPROVAL'}))
 return {raw,approvals}
}
test('pilot package accepts exact reviewed synthetic bytes and preserves 12-slot plan',async()=>{
 const {raw,approvals}=await fixture()
 const p=await validatePilotPackage(raw,approvals)
 expect(p.activities).toHaveLength(8)
 expect(p.externalSlots).toHaveLength(4)
 expect(p.totals.total).toBe(300)
})
test('pilot package rejects unapproved edits, drafts, missing slots, duplicate ids and private payload fields',async()=>{
 const {raw,approvals}=await fixture()
 for(const mutate of [(x:any)=>x.blocks[0].markdown='changed',(x:any)=>x.blocks[0].status='draft',(x:any)=>x.blocks.pop(),(x:any)=>x.blocks[1].id=x.blocks[0].id,(x:any)=>x.blocks[0].answerKey='secret',(x:any)=>x.externalSlots[0]={id:'M01-U02-A01',body:'private'}]){
  const copy=structuredClone(raw);mutate(copy);await expect(validatePilotPackage(copy,approvals)).rejects.toThrow()
 }
 await expect(validatePilotPackage(raw,approvals.slice(1))).rejects.toThrow()
})
