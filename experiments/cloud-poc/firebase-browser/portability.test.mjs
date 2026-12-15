import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {fileURLToPath} from 'node:url';
import {exportProgress,parseExport,previewRestore,previewDemoMigration,confirmPreview} from './portability.mjs';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const vite=await createServer({root,configFile:false,server:{middlewareMode:true,hmr:false},appType:'custom'});
try{
 const {readVersionedProgress}=await vite.ssrLoadModule('/site/src/progress/model-v2.ts');
 const targetScope='synthetic-cloud-poc',actor='A',rows=[{activity:'L1',version:1,state:'completed',revision:5},{activity:'L2',version:1,state:'in_progress',revision:2}];
 const raw=exportProgress(actor,rows,targetScope);
 const base={raw,actor,targetScope,current:[],importId:'import-1'};
 const cases=[
 ['P01 export and parse exact allowed progress',()=>assert.deepEqual(parseExport(raw,actor,targetScope),rows)],
 ['P02 other owner and real scope rejected',()=>{assert.throws(()=>parseExport(raw,'B',targetScope));assert.throws(()=>parseExport(raw,actor,'real'))}],
 ['P03 malformed, oversized, future format rejected',()=>{assert.throws(()=>parseExport('{bad',actor,targetScope));assert.throws(()=>parseExport('x'.repeat(16001),actor,targetScope));assert.throws(()=>parseExport(raw.replace('"formatVersion":1','"formatVersion":9'),actor,targetScope))}],
 ['P04 duplicate, unknown field, version injection rejected',()=>{for(const invalid of [[rows[0],rows[0]],[{...rows[0],verifiedScore:100}],[{...rows[0],version:2}]])assert.throws(()=>exportProgress(actor,invalid,targetScope))}],
 ['P05 new restore is preview only, stable fresh operations',()=>{const p=previewRestore(base);assert.equal(p.commands.length,2);assert.equal(p.commands[0].baseRevision,0);assert.equal(p.commands[0].operationId,'import-1-L1');assert.equal(p.sourceRevisions[0].revision,5);assert.throws(()=>confirmPreview(p,actor,[],false));assert.deepEqual(confirmPreview(p,actor,[],true),p.commands)}],
 ['P06 repeated and partial import never duplicate',()=>{const p=previewRestore({...base,current:[{...rows[0],revision:1}]});assert.deepEqual(p.unchanged,['L1']);assert.equal(p.commands.length,1);assert.equal(p.commands[0].activity,'L2');assert.equal(previewRestore({...base,current:rows}).commands.length,0)}],
 ['P07 differing current state blocks all writes',()=>{const p=previewRestore({...base,current:[{...rows[0],state:'in_progress'}]});assert.deepEqual(p.conflicts,['L1']);assert.deepEqual(p.commands,[]);assert.throws(()=>confirmPreview(p,actor,p.baseline,true))}],
 ['P08 changed baseline or identity requires fresh review',()=>{const p=previewRestore(base);assert.throws(()=>confirmPreview(p,'B',[],true));assert.throws(()=>confirmPreview(p,actor,[rows[0]],true))}],
 ];
 const demo={formatVersion:2,scope:'demo',activities:[{id:'DEMO-L1',contentVersion:1,state:'completed'},{id:'DEMO-L1',contentVersion:2,state:'in_progress'},{id:'DEMO-OTHER',contentVersion:1,state:'completed'}],feedback:[{activityId:'DEMO-L1',contentVersion:1,state:'received',source:'learner_reported'}],competency:[],recognition:[]};
 const demoRaw=JSON.stringify(demo),migration={raw:demoRaw,actor,targetScope,confirmedOwner:actor,current:[],importId:'demo-1',readVersionedProgress,mapping:[{demoId:'DEMO-L1',demoVersion:1,activity:'L1'}]};
 cases.push(
 ['P09 actual site v2 parser, explicit mapping, historical and evidence excluded',()=>{const p=previewDemoMigration(migration);assert.equal(p.commands.length,1);assert.equal(p.commands[0].activity,'L1');assert.equal(p.excludedActivities.length,2);assert.equal(p.excludedEvidence.feedback,1);assert.equal(demoRaw,JSON.stringify(demo));assert.equal(p.originalUnchanged,true)}],
 ['P10 actual legacy v1 parser supported',()=>{const p=previewDemoMigration({...migration,raw:JSON.stringify({formatVersion:1,scope:'demo',activities:[demo.activities[0]]})});assert.equal(p.commands.length,1)}],
 ['P11 demo-to-real and unconfirmed owner denied',()=>{assert.throws(()=>previewDemoMigration({...migration,targetScope:'real'}));assert.throws(()=>previewDemoMigration({...migration,confirmedOwner:'B'}))}],
 ['P12 invalid v2 and future content mapping denied',()=>{assert.throws(()=>previewDemoMigration({...migration,raw:JSON.stringify({...demo,formatVersion:3})}));assert.throws(()=>previewDemoMigration({...migration,mapping:[{demoId:'DEMO-L1',demoVersion:2,activity:'L1'}]}));assert.throws(()=>previewDemoMigration({...migration,mapping:[...migration.mapping,{demoId:'DEMO-OTHER',demoVersion:1,activity:'L1'}]}))}]
 );
 for(const [label,fn] of cases){fn();console.log('PASS '+label)}
}finally{await vite.close()}
