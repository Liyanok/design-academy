// Synthetic progress portability only. No production migration or provider write.
const scope='synthetic-cloud-poc';
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const validOwner=u=>typeof u==='string'&&u.length>0&&u.length<=128;
const allowedId=a=>['L1','L2'].includes(a);
const allowedState=s=>['in_progress','completed'].includes(s);
const clone=x=>JSON.parse(JSON.stringify(x));
function checkRows(rows){if(!Array.isArray(rows)||rows.length>2||rows.some(r=>!exact(r,['activity','version','state','revision'])||!allowedId(r.activity)||r.version!==1||!allowedState(r.state)||!Number.isSafeInteger(r.revision)||r.revision<1||r.revision>=2147483647)||new Set(rows.map(r=>r.activity)).size!==rows.length)throw Error('INVALID_ROWS');return clone(rows).sort((a,b)=>a.activity.localeCompare(b.activity))}
function assertContext(actor,targetScope){if(!validOwner(actor)||targetScope!==scope)throw Error('SCOPE_OR_OWNER')}
export function exportProgress(actor,rows,targetScope){assertContext(actor,targetScope);return JSON.stringify({formatVersion:1,scope,owner:actor,activities:checkRows(rows)})}
export function parseExport(raw,actor,targetScope){assertContext(actor,targetScope);if(typeof raw!=='string'||new TextEncoder().encode(raw).length>16000)throw Error('INVALID_SIZE');let o;try{o=JSON.parse(raw)}catch{throw Error('INVALID_JSON')}if(!exact(o,['formatVersion','scope','owner','activities'])||o.formatVersion!==1||o.scope!==scope||o.owner!==actor)throw Error('INVALID_SCOPE_OR_OWNER');return checkRows(o.activities)}
function prepare(rows,current,actor,importId){if(typeof importId!=='string'||!/^[a-zA-Z0-9_-]{1,50}$/.test(importId))throw Error('INVALID_IMPORT_ID');const baseline=checkRows(current),incoming=checkRows(rows),conflicts=[],unchanged=[],commands=[];
 for(const row of incoming){const existing=baseline.find(r=>r.activity===row.activity);if(existing){if(existing.state===row.state&&existing.version===row.version)unchanged.push(row.activity);else conflicts.push(row.activity)}else commands.push({actor,activity:row.activity,state:row.state,baseRevision:0,operationId:importId+'-'+row.activity})}
 return {actor,baseline,conflicts,unchanged,commands:conflicts.length?[]:commands}
}
export function previewRestore({raw,actor,targetScope,current,importId}){const source=parseExport(raw,actor,targetScope);return {...prepare(source,current,actor,importId),kind:'portable-progress-only',sourceRevisions:source.map(r=>({activity:r.activity,revision:r.revision}))}}
export function previewDemoMigration({raw,actor,targetScope,confirmedOwner,current,importId,readVersionedProgress,mapping}){assertContext(actor,targetScope);if(confirmedOwner!==actor)throw Error('EXPLICIT_OWNER_CONFIRMATION_REQUIRED');if(typeof readVersionedProgress!=='function'||!Array.isArray(mapping)||mapping.length>2||mapping.some(m=>!exact(m,['demoId','demoVersion','activity'])||typeof m.demoId!=='string'||!m.demoId.startsWith('DEMO-')||m.demoVersion!==1||!allowedId(m.activity))||new Set(mapping.map(m=>m.demoId+':'+m.demoVersion)).size!==mapping.length||new Set(mapping.map(m=>m.activity)).size!==mapping.length)throw Error('INVALID_MAPPING');
 const parsed=readVersionedProgress(raw).data;if(parsed.scope!=='demo'||parsed.formatVersion!==2)throw Error('INVALID_DEMO');const source=[],excluded=[];
 for(const record of parsed.activities){const m=mapping.find(m=>m.demoId===record.id&&m.demoVersion===record.contentVersion);if(m)source.push({activity:m.activity,version:1,state:record.state,revision:1});else excluded.push({id:record.id,version:record.contentVersion})}
 return {...prepare(source,current,actor,importId),kind:'demo-preview-only',excludedActivities:excluded,excludedEvidence:{feedback:parsed.feedback.length,competency:parsed.competency.length,recognition:parsed.recognition.length},originalUnchanged:true}
}
export function confirmPreview(plan,actor,current,confirmed){if(confirmed!==true||plan.actor!==actor||plan.conflicts.length||JSON.stringify(checkRows(current))!==JSON.stringify(plan.baseline))throw Error('REVIEW_REQUIRED');return clone(plan.commands)}
