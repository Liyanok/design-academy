import {initializeApp} from 'firebase/app'
import {getAuth,inMemoryPersistence,setPersistence,signInWithEmailAndPassword,signOut} from 'firebase/auth'
import {initializeFirestore,memoryLocalCache,doc,collection,getDocsFromServer,getDocFromServer,runTransaction,serverTimestamp,Timestamp} from 'firebase/firestore'
import {fixtures,fixtureFor,validateRows} from './contract'
import type {CloudPort,CloudRow,CloudCommand} from './contract'
export async function createFirebasePort():Promise<CloudPort>{
 const env=import.meta.env,projectId='design-academy-poc-firebase'
 // Hosted access only from the explicit local dev lab, never a built or deployed page.
 if(!env.DEV||env.MODE!=='cloud-lab'||location.origin!=='http://localhost:5173'||env.VITE_FIREBASE_PROJECT_ID!==projectId||env.VITE_FIREBASE_AUTH_DOMAIN!==projectId+'.firebaseapp.com'||!env.VITE_FIREBASE_API_KEY||!env.VITE_FIREBASE_APP_ID)throw Error('CONFIG')
 const app=initializeApp({projectId,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,apiKey:env.VITE_FIREBASE_API_KEY,appId:env.VITE_FIREBASE_APP_ID},'academy-cloud-lab')
 const auth=getAuth(app),db=initializeFirestore(app,{localCache:memoryLocalCache()})
 await setPersistence(auth,inMemoryPersistence)
 const check=(a:string)=>{if(auth.currentUser?.uid!==a)throw Error('IDENTITY')}
 const record=(actor:string,key:string)=>doc(db,'learners',actor,'progress',key)
 const operation=(actor:string,key:string)=>doc(db,'learners',actor,'ops',key)
 async function read(actor:string):Promise<CloudRow[]>{check(actor);const result=await getDocsFromServer(collection(db,'learners',actor,'progress'));check(actor);return validateRows(result.docs.map(d=>{const f=fixtures.find(x=>x.remoteKey===d.id),r=d.data();if(!f||r.version!==1||!(r.updatedAt instanceof Timestamp))throw Error('INVALID_RESPONSE');return {id:f.id,contentVersion:1,state:r.state,revision:r.revision,updatedAt:r.updatedAt.toMillis()}}))}
 async function save(c:CloudCommand):Promise<'saved'|'duplicate'>{
  check(c.actor);const f=fixtureFor(c.id);if(c.contentVersion!==1||!['completed','in_progress'].includes(c.state)||!Number.isSafeInteger(c.baseRevision)||c.baseRevision<0||!/^[A-Za-z0-9_-]{1,64}$/.test(c.operationId))throw Error('INVALID_RESPONSE')
  const rec=record(c.actor,f.remoteKey),op=operation(c.actor,c.operationId)
  try{return await runTransaction(db,async t=>{check(c.actor);const o=await t.get(op);if(o.exists()){const d=o.data();if(d.activity!==f.remoteKey||d.version!==1||d.state!==c.state||d.baseRevision!==c.baseRevision)throw Error('OP_REUSE');return 'duplicate' as const}const r=await t.get(rec);if((r.exists()?r.data().revision:0)!==c.baseRevision)throw Error('CONFLICT');check(c.actor);t.set(op,{activity:f.remoteKey,version:1,state:c.state,baseRevision:c.baseRevision,updatedAt:serverTimestamp()});t.set(rec,{version:1,state:c.state,revision:c.baseRevision+1,operationId:c.operationId,updatedAt:serverTimestamp()});return 'saved' as const},{maxAttempts:3})}
  catch(error){const e=error as {code?:string};if(!['permission-denied','aborted'].includes(e?.code??'')||auth.currentUser?.uid!==c.actor)throw error
   // Only classify a stale command after authoritative evidence; never turn generic denial into success.
   let stale=false;try{const o=await getDocFromServer(op),r=await getDocFromServer(rec);stale=auth.currentUser?.uid===c.actor&&!o.exists()&&r.exists()&&Number.isSafeInteger(r.data().revision)&&r.data().revision>c.baseRevision}catch{/* original error retained */}if(stale)throw Error('CONFLICT');throw error
  }
 }
 return {identity:()=>auth.currentUser?.uid??null,async signIn(email,password){if(!/^[a-z0-9-]{8,32}-[ab]@example\.com$/.test(email)||password.length<16)throw Error('AUTH');const r=await signInWithEmailAndPassword(auth,email,password);return r.user.uid},async signOut(){await signOut(auth)},read,save}
}
