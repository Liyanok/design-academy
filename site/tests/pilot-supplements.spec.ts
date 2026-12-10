import {test,expect} from '@playwright/test'
import {validatePilotBundle,bytesHash} from '../src/content/pilot-supplements'
import {contentHash,blockBytes} from '../src/content/pilot-package'
import {pilotSlots} from '../src/content/pilot-plan'
async function fixture(){
 const blocks=await Promise.all([{id:'M01-U02',kind:'unit'},...pilotSlots.filter(s=>s.delivery==='learner').map(s=>({id:s.id,kind:s.id.endsWith('-A02')?'orientation':s.id.endsWith('-A09')?'summary':s.id.includes('-L')?'lesson':'practice'}))].map(async s=>{
  const b={...s,version:1,status:'published' as const,title:'Synthetic',objectives:['Synthetic'],markdown:'Synthetic only'}
  return {...b,sha256:await contentHash(blockBytes(b as Parameters<typeof blockBytes>[0]))}
 }))
 const approvals=blocks.map(b=>({id:b.id,version:1,sha256:b.sha256,decisionRef:'TEST ONLY'}))
 const png=Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/nZsAAAAASUVORK5CYII=','base64'))
 const path='illustrations/example.png',lesson='M01-U02-L01'
 const raw={schemaVersion:2,package:{schemaVersion:1,blocks,externalSlots:pilotSlots.filter(s=>s.delivery==='external').map(s=>s.id)},supplements:{assets:[{id:'FIG-1',path,sha256:await bytesHash(png),alt:'Synthetic',caption:'Synthetic',description:'Synthetic equivalent',entryIds:[lesson]}],sources:[{id:'R001',title:'Synthetic',url:'https://example.invalid/',language:'en',purpose:'Test only',entryIds:[lesson]}],glossary:[{id:'TERM-1',he:'דוגמה',en:'Example',definition:'Synthetic only',lessonIds:[lesson]}]}}
 return {raw,approvals,bytes:new Map([[path,png]]),approval:{sha256:await contentHash(JSON.stringify(raw.supplements)),decisionRef:'TEST ONLY'}}
}
test('complete synthetic pilot bundle verifies exact supplement approval, actual asset bytes and public references',async()=>{
 const f=await fixture()
 const result=await validatePilotBundle(f.raw,f.approvals,f.approval,f.bytes)
 expect(result.assetCount).toBe(1);expect(result.candidate.activities).toHaveLength(8)
 const changed=structuredClone(f.raw);changed.supplements.glossary[0].definition='changed'
 await expect(validatePilotBundle(changed,f.approvals,f.approval,f.bytes)).rejects.toThrow('Supplement approval mismatch')
 await expect(validatePilotBundle(f.raw,f.approvals,f.approval,new Map())).rejects.toThrow()
 const bad=new Map(f.bytes);bad.set('illustrations/example.png',new Uint8Array([1,2]))
 await expect(validatePilotBundle(f.raw,f.approvals,f.approval,bad)).rejects.toThrow()
})
test('even with matching test hash reject private references, unsafe URLs, paths and extra fields',async()=>{
 const f=await fixture()
 for(const mutate of [(x:any)=>x.supplements.assets[0].entryIds=['M01-U02-A01'],(x:any)=>x.supplements.assets[0].path='../private.png',(x:any)=>x.supplements.sources[0].url='javascript:alert(1)',(x:any)=>x.supplements.glossary[0].lessonIds=['M01-U02-A03'],(x:any)=>x.supplements.sources[0].answerKey='private']){
  const copy=structuredClone(f.raw);mutate(copy)
  await expect(validatePilotBundle(copy,f.approvals,{...f.approval,sha256:await contentHash(JSON.stringify(copy.supplements))},f.bytes)).rejects.toThrow()
 }
})
