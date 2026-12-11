import {test,expect} from '@playwright/test'
import {validateRelease} from '../src/content/release-policy'
// Artificial in-memory records only. These do not represent real approvals.
const catalog={schemaVersion:1,entries:[{id:'TEST-P01',kind:'program',title:'test',version:1,status:'published',parent:null,objectives:[],body:''}]}
const allowlist=[{id:'TEST-P01',version:1,decisionRef:'TEST-ONLY'}]
test('release preflight accepts exactly matched published entries',()=>{
 expect(validateRelease(catalog,allowlist)).toEqual(catalog)
})
test('release preflight rejects unsafe or unreviewed changes',()=>{
 expect(()=>validateRelease(catalog,[])).toThrow()
 expect(()=>validateRelease(catalog,[{...allowlist[0],version:2}])).toThrow()
 expect(()=>validateRelease(catalog,[...allowlist,{...allowlist[0]}])).toThrow()
 expect(()=>validateRelease(catalog,[{...allowlist[0],decisionRef:''}])).toThrow()
 expect(()=>validateRelease({...catalog,entries:[]},[])).toThrow()
 for(const status of ['draft','approved_by_user','fixture','in_review']){
  expect(()=>validateRelease({...catalog,entries:[{...catalog.entries[0],status}]},allowlist)).toThrow()
 }
 expect(()=>validateRelease({...catalog,entries:[{...catalog.entries[0],answerKey:'test'}]},allowlist)).toThrow()
})
