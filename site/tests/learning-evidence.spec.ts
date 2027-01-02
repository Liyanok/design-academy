import {test,expect} from '@playwright/test'
import {feedbackView,recordFeedback,competencyView,recordMentorOutcome,recognizeArtifact,recognitionIsHistorical} from '../src/progress/learning-evidence'
import type {ArtifactEvidence,RecognitionRule,CompetencyRecord} from '../src/progress/learning-evidence'
const activity={id:'DEMO-M01-U01-A01',version:1}
test('feedback requirement and absent report are separate; reports are version-aware',()=>{
 expect(feedbackView(false,activity)).toBe('not_required')
 expect(feedbackView(true,activity)).toBe('not_recorded')
 const report=recordFeedback(true,activity,'waiting')
 expect(report.source).toBe('learner_reported')
 expect(feedbackView(true,activity,report)).toBe('waiting')
 expect(feedbackView(true,{...activity,version:2},report)).toBe('historical')
 expect(()=>recordFeedback(false,activity,'waiting')).toThrow()
 expect(feedbackView(true,activity,recordFeedback(true,activity,'revision_required'))).toBe('revision_required')
})
test('competency requires a distinct reported mentor outcome, never completion',()=>{
 const target={id:'DEMO-T01',version:1}
 expect(competencyView(target)).toBe('not_assessed')
 const outcome:CompetencyRecord={targetId:target.id,targetVersion:1,state:'met_target',source:'learner_reported_mentor_assessment',assessmentId:'DEMO-AS01',assessmentVersion:1}
 expect(competencyView(target,recordMentorOutcome(outcome))).toBe('met_target')
 expect(competencyView({...target,version:2},outcome)).toBe('historical')
 expect(()=>recordMentorOutcome({...outcome,source:'activity_completion'} as unknown as CompetencyRecord)).toThrow()
 expect(()=>recordMentorOutcome({...outcome,assessmentId:''})).toThrow()
})
test('recognition requires explicit artifact evidence and is unique per stable rule',()=>{
 const rule:RecognitionRule={id:'DEMO-RULE01',version:1,activityId:activity.id,contentVersion:1,kind:'artifact',scope:'demo'}
 const evidence:ArtifactEvidence={activityId:activity.id,contentVersion:1,source:'learner_reported_artifact',artifactReported:true}
 const history=recognizeArtifact([],rule,evidence)
 expect(history).toHaveLength(1)
 expect(recognizeArtifact(history,rule,evidence)).toBe(history)
 expect(recognizeArtifact([],rule,{...evidence,contentVersion:2})).toHaveLength(0)
 expect(recognizeArtifact([],rule,{...evidence,artifactReported:false} as unknown as ArtifactEvidence)).toHaveLength(0)
 expect(recognizeArtifact([],rule,{...evidence,source:'activity_completion'} as unknown as ArtifactEvidence)).toHaveLength(0)
 expect(recognitionIsHistorical(history[0],rule)).toBe(false)
 expect(recognitionIsHistorical(history[0],{...rule,version:2})).toBe(true)
 expect(recognizeArtifact(history,{...rule,version:2},evidence)).toBe(history)
})
