// Domain candidate for D17/D24; no production rules or learner records.
// Kept outside v1 persisted activity data until migration and backup are reviewed.
export type FeedbackState='waiting'|'received'|'revision_required'
export type FeedbackRecord={activityId:string;contentVersion:number;state:FeedbackState;source:'learner_reported'}
export type FeedbackView='not_required'|'not_recorded'|'historical'|FeedbackState
export type CompetencyRecord={targetId:string;targetVersion:number;state:'needs_practice'|'met_target';source:'learner_reported_mentor_assessment';assessmentId:string;assessmentVersion:number}
export type CompetencyView='not_assessed'|'historical'|CompetencyRecord['state']
export type ArtifactEvidence={activityId:string;contentVersion:number;source:'learner_reported_artifact';artifactReported:true}
export type RecognitionRule={id:string;version:number;activityId:string;contentVersion:number;kind:'artifact';scope:'demo'}
export type RecognitionRecord={ruleId:string;ruleVersion:number;activityId:string;contentVersion:number;source:'learner_reported_artifact'}
const version=(n:number)=>Number.isSafeInteger(n)&&n>0
const demoId=(id:string)=>/^DEMO-[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(id)
export function feedbackView(required:boolean,activity:{id:string;version:number},record?:FeedbackRecord):FeedbackView{
 if(!required)return 'not_required'
 if(!record||record.activityId!==activity.id)return 'not_recorded'
 return record.contentVersion!==activity.version?'historical':record.state
}
export function recordFeedback(required:boolean,activity:{id:string;version:number},state:FeedbackState):FeedbackRecord{
 if(!required||!demoId(activity.id)||!version(activity.version)||!['waiting','received','revision_required'].includes(state))throw Error('Invalid feedback report')
 return {activityId:activity.id,contentVersion:activity.version,state,source:'learner_reported'}
}
export function competencyView(target:{id:string;version:number},record?:CompetencyRecord):CompetencyView{
 if(!record||record.targetId!==target.id)return 'not_assessed'
 return record.targetVersion!==target.version?'historical':record.state
}
export function recordMentorOutcome(input:CompetencyRecord):CompetencyRecord{
 if(!demoId(input.targetId)||!demoId(input.assessmentId)||!version(input.targetVersion)||!version(input.assessmentVersion)||input.source!=='learner_reported_mentor_assessment'||!['needs_practice','met_target'].includes(input.state))throw Error('Invalid reported mentor assessment')
 return {targetId:input.targetId,targetVersion:input.targetVersion,state:input.state,source:input.source,assessmentId:input.assessmentId,assessmentVersion:input.assessmentVersion}
}
// A report of completion alone is intentionally insufficient. No real rules registered.
export function recognizeArtifact(history:readonly RecognitionRecord[],rule:RecognitionRule,evidence:ArtifactEvidence):readonly RecognitionRecord[]{
 if(rule.scope!=='demo'||rule.kind!=='artifact'||!demoId(rule.id)||!demoId(rule.activityId)||!version(rule.version)||!version(rule.contentVersion))throw Error('Invalid demo recognition rule')
 if(evidence.source!=='learner_reported_artifact'||evidence.artifactReported!==true||evidence.activityId!==rule.activityId||evidence.contentVersion!==rule.contentVersion)return history
 if(history.some(r=>r.ruleId===rule.id))return history
 return [...history,{ruleId:rule.id,ruleVersion:rule.version,activityId:rule.activityId,contentVersion:rule.contentVersion,source:evidence.source}]
}
export function recognitionIsHistorical(record:RecognitionRecord,rule:RecognitionRule|undefined){
 return !rule||rule.id!==record.ruleId||rule.version!==record.ruleVersion||rule.activityId!==record.activityId||rule.contentVersion!==record.contentVersion
}
