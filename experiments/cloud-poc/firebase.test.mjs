import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {doc,collection,getDoc,getDocs,setDoc,writeBatch,runTransaction,serverTimestamp} from 'firebase/firestore';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
if (!process.env.FIRESTORE_EMULATOR_HOST) throw Error('Emulator required; never run on cloud');
const env=await initializeTestEnvironment({projectId:'demo-design-academy-cloud',firestore:{rules:readFileSync('firestore.rules','utf8')}});
const db=u=>u?env.authenticatedContext(u).firestore():env.unauthenticatedContext().firestore();
const rec=(d,u,a)=>doc(d,'learners',u,'progress',a);
const op=(d,u,o)=>doc(d,'learners',u,'ops',o);
const cmd=(x={})=>({owner:'A',activity:'L1',version:1,state:'in_progress',baseRevision:0,operationId:'op1',...x});
const opData=c=>({activity:c.activity,version:c.version,state:c.state,baseRevision:c.baseRevision,updatedAt:serverTimestamp()});
const recData=c=>({version:c.version,state:c.state,revision:c.baseRevision+1,operationId:c.operationId,updatedAt:serverTimestamp()});
async function save(d,c){
 return runTransaction(d,async t=>{
  const o=await t.get(op(d,c.owner,c.operationId));
  if(o.exists()){const p=o.data();for(const k of ['activity','version','state','baseRevision'])if(p[k]!==c[k])throw Error('OP_REUSE');return 'duplicate'}
  const r=await t.get(rec(d,c.owner,c.activity));
  if((r.exists()?r.data().revision:0)!==c.baseRevision)throw Error('CONFLICT');
  t.set(op(d,c.owner,c.operationId),opData(c));t.set(rec(d,c.owner,c.activity),recData(c));return 'saved';
 });
}
async function direct(d,c,extra={}){const b=writeBatch(d);b.set(op(d,c.owner,c.operationId),opData(c));b.set(rec(d,c.owner,c.activity),{...recData(c),...extra});return b.commit()}
async function seed(){await env.clearFirestore();await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();for(const [u,m] of Object.entries({A:{active:true,role:'learner'},B:{active:true,role:'learner'},M:{active:true,role:'mentor',assigned:['A']},U:{active:true,role:'none'}}))await setDoc(doc(d,'members',u),m)})}
const tests=[
 ['F01 save and separate client read',async()=>{assert.equal(await save(db('A'),cmd()),'saved');assert.equal((await getDoc(rec(db('A'),'A','L1'))).data().revision,1)}],
 ['F02 independent and stale updates',async()=>{const a=db('A');await save(a,cmd());await save(a,cmd({activity:'L2',operationId:'op2'}));await assert.rejects(save(a,cmd({operationId:'op3',state:'completed'})),/CONFLICT/);await assertFails(direct(a,cmd({operationId:'op4'})));assert.equal((await getDocs(collection(a,'learners','A','progress'))).size,2)}],
 ['F03 retry and operation reuse',async()=>{const a=db('A');await save(a,cmd());assert.equal(await save(a,cmd()),'duplicate');await assert.rejects(save(a,cmd({state:'completed'})),/OP_REUSE/);await assertFails(direct(a,cmd({baseRevision:1})));assert.equal((await getDoc(rec(a,'A','L1'))).data().revision,1)}],
 ['F04 unauthorized reads/list/writes',async()=>{await save(db('A'),cmd());for(const u of [null,'B','U']){const d=db(u);await assertFails(getDoc(rec(d,'A','L1')));await assertFails(getDocs(collection(d,'learners','A','progress')));await assertFails(direct(d,cmd({operationId:'bad'})))}}],
 ['F05 mentor scope and revocation',async()=>{await save(db('A'),cmd());await save(db('B'),cmd({owner:'B'}));const m=db('M');await assertSucceeds(getDocs(collection(m,'learners','A','progress')));await assertFails(getDocs(collection(m,'learners','B','progress')));await assertFails(getDoc(rec(m,'B','L1')));await assertFails(direct(m,cmd({operationId:'bad'})));await env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),'members','M'),{role:'mentor',active:false,assigned:['A']}));await assertFails(getDoc(rec(m,'A','L1')))}],
 ['F06 direct bypass and schema',async()=>{const a=db('A');await assertFails(setDoc(doc(a,'members','A'),{role:'mentor',active:true}));await assertFails(setDoc(rec(a,'A','L1'),recData(cmd())));await assertFails(setDoc(op(a,'A','op1'),opData(cmd())));await assertFails(direct(a,cmd(),{verifiedScore:100}));await assertFails(direct(a,cmd({version:2})));await assertSucceeds(direct(a,cmd()))}]
];
let failed=0;
try{for(const [name,fn] of tests){await seed();try{await fn();console.log('PASS '+name)}catch(e){failed++;console.error('FAIL '+name,e.message)}}}finally{await env.cleanup()}
if(failed)process.exitCode=1;
