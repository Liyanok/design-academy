// Fictional test registry only; never use for real assessment or release.
import {recordFeedback,recordMentorOutcome,recognizeArtifact} from './learning-evidence'
import type {FeedbackState,CompetencyRecord,RecognitionRule} from './learning-evidence'
import {parseV2} from './model-v2'
import type {ProgressV2} from './model-v2'
export const DEMO_TASK={id:'DEMO-M01-U01-A01',version:1}
export const DEMO_TARGET={id:'DEMO-T01',version:1}
export const DEMO_RULE:RecognitionRule={id:'DEMO-RULE01',version:1,activityId:DEMO_TASK.id,contentVersion:DEMO_TASK.version,kind:'artifact',scope:'demo'}
export type DemoReport={type:'feedback';state:FeedbackState}|{type:'competency';state:CompetencyRecord['state']}|{type:'artifact'}
export function applyDemoReport(data:ProgressV2,report:DemoReport):ProgressV2{
 if(!data.activities.some(a=>a.id===DEMO_TASK.id&&a.contentVersion===DEMO_TASK.version&&a.state==='completed'))throw Error('Complete demo task first')
 let next:ProgressV2
 if(report.type==='feedback'){
  const item=recordFeedback(true,DEMO_TASK,report.state)
  next={...data,feedback:[...data.feedback.filter(r=>r.activityId!==item.activityId||r.contentVersion!==item.contentVersion),item]}
 }else if(report.type==='competency'){
  const item=recordMentorOutcome({targetId:DEMO_TARGET.id,targetVersion:DEMO_TARGET.version,state:report.state,source:'learner_reported_mentor_assessment',assessmentId:'DEMO-AS01',assessmentVersion:1})
  next={...data,competency:[...data.competency.filter(r=>r.targetId!==item.targetId||r.targetVersion!==item.targetVersion),item]}
 }else{
  next={...data,recognition:[...recognizeArtifact(data.recognition,DEMO_RULE,{activityId:DEMO_TASK.id,contentVersion:DEMO_TASK.version,source:'learner_reported_artifact',artifactReported:true})]}
 }
 return parseV2(JSON.stringify(next))
}
