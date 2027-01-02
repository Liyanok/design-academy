import {test,expect} from '@playwright/test'
import {emptyProgress,setActivity} from '../src/progress/model'
import {createBackup} from '../src/progress/backup'
import {migrateV1,parseV2,readVersionedProgress,setVersionedActivity,summarizeV2} from '../src/progress/model-v2'
import {createBackupV2,readVersionedBackup,previewReplacementV2} from '../src/progress/backup-v2'
const item={id:'DEMO-M01-U01-L01',contentVersion:1,state:'completed' as const}
const old=setActivity(emptyProgress(),item)
const v2=migrateV1(old)
const feedback={activityId:item.id,contentVersion:1,state:'revision_required' as const,source:'learner_reported' as const}
const competency={targetId:'DEMO-T01',targetVersion:1,state:'met_target' as const,source:'learner_reported_mentor_assessment' as const,assessmentId:'DEMO-AS01',assessmentVersion:1}
const recognition={ruleId:'DEMO-RULE01',ruleVersion:1,activityId:item.id,contentVersion:1,source:'learner_reported_artifact' as const}
const full={...v2,feedback:[feedback],competency:[competency],recognition:[recognition]}
test('migration preserves v1 activities and does not infer professional evidence',()=>{
 const raw=JSON.stringify(old)
 const migrated=readVersionedProgress(raw)
 expect(migrated).toEqual({data:v2,migrated:true})
 expect(migrated.data.activities).toEqual(old.activities)
 expect(migrated.data.feedback).toEqual([])
 expect(migrated.data.competency).toEqual([])
 expect(migrated.data.recognition).toEqual([])
 expect(JSON.stringify(old)).toBe(raw)
 expect(readVersionedProgress(JSON.stringify(v2))).toEqual({data:v2,migrated:false})
})
test('v2 preserves historical activity versions without double counting',()=>{
 const next=setVersionedActivity(v2,{...item,contentVersion:2,state:'in_progress'})
 expect(next.activities).toHaveLength(2)
 expect(summarizeV2(next,[{id:item.id,version:2}])).toEqual({completed:0,total:1,historical:1})
 const completed=setVersionedActivity(next,{...item,contentVersion:2})
 expect(completed.activities).toHaveLength(2)
 expect(summarizeV2(completed,[{id:item.id,version:2}])).toEqual({completed:1,total:1,historical:1})
})
test('strict v2 parser rejects duplicates, private fields, false provenance and future versions',()=>{
 expect(parseV2(JSON.stringify(full))).toEqual(full)
 for(const bad of [
 {...full,formatVersion:3},{...full,scope:'real'},{...full,notes:'private'},
 {...full,activities:[item,item]},{...full,feedback:[feedback,feedback]},
 {...full,competency:[competency,{...competency,assessmentId:'DEMO-AS02'}]},
 {...full,recognition:[recognition,{...recognition,ruleVersion:2}]},
 {...full,competency:[{...competency,source:'system_verified'}]},
 {...full,feedback:[{...feedback,comment:'private'}]},
 {...full,recognition:[{...recognition,source:'activity_completion'}]}
 ])expect(()=>parseV2(JSON.stringify(bad))).toThrow()
})
test('v1 backup converts in memory and v2 round trips all domains',()=>{
 const date=new Date('2026-12-09T00:00:00Z')
 const legacy=createBackup(old,date)
 expect(readVersionedBackup(JSON.stringify(legacy))).toEqual({backup:createBackupV2(v2,date),migrated:true})
 const backup=createBackupV2(full,date)
 expect(readVersionedBackup(JSON.stringify(backup))).toEqual({backup,migrated:false})
 expect(()=>readVersionedBackup(JSON.stringify({...backup,manifestVersion:'future'}))).toThrow()
})
test('restoring an older backup previews removal of every newer domain',()=>{
 const diff=previewReplacementV2(full,v2)
 expect(diff.find(d=>d.domain==='activities')?.removed).toBe(0)
 for(const domain of ['feedback','competency','recognition'])expect(diff.find(d=>d.domain===domain)?.removed).toBe(1)
 expect(previewReplacementV2(undefined,v2).every(d=>d.removed===null&&d.changed===null)).toBe(true)
})
