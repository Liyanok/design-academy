import {test,expect} from '@playwright/test'
import {pilotSlots,pilotTotals} from '../src/content/pilot-plan'
import {assemblePilotLessons} from '../src/content/pilot-import'
test('pilot planning matches LEARN-01 twelve slots and 300-minute budget',()=>{
 expect(pilotSlots).toHaveLength(12)
 expect(new Set(pilotSlots.map(s=>s.id)).size).toBe(12)
 expect(pilotTotals(pilotSlots)).toEqual({instruction:120,practice:120,assessment:60,total:300})
 expect(pilotSlots.filter(s=>['M01-U02-A01','M01-U02-A06'].includes(s.id)).every(s=>s.delivery==='external')).toBe(true)
})
test('candidate lesson adapter rejects drafts, external assessment and mismatched paths',()=>{
 const synthetic=['L01','L02','L03'].map(s=>({id:'M01-U02-'+s,version:1,status:'published',title:'Synthetic test only',objectives:['Synthetic objective'],path:'content/published/M01-U02/learner/M01-U02-'+s+'.md',body:'Synthetic test body',approvalRef:'TEST-ONLY-NOT-APPROVAL'}))
 const result=assemblePilotLessons(synthetic)
 expect(result.entries).toHaveLength(3)
 expect(result.entries.every(e=>e.kind==='lesson'&&e.parent==='M01-U02')).toBe(true)
 for(const mutate of [(x:any)=>x[0].status='draft',(x:any)=>x[0].path='content/drafts/M01-U02/learner/M01-U02-L01.md',(x:any)=>x[0].id='M01-U02-A06',(x:any)=>x[1].id=x[0].id,(x:any)=>x[0].answerKey='private',(x:any)=>x[0].approvalRef='']){
  const copy=structuredClone(synthetic);mutate(copy);expect(()=>assemblePilotLessons(copy)).toThrow()
 }
 expect(()=>assemblePilotLessons([])).toThrow()
})
