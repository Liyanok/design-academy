import {confirmStaleFailure} from './conflict-evidence.mjs';
import {initializeApp} from 'firebase/app';
import {getAuth,setPersistence,inMemoryPersistence,signInWithEmailAndPassword,signOut} from 'firebase/auth';
import {getFirestore,doc,collection,getDocFromServer,getDocsFromServer,setDoc,writeBatch,runTransaction,serverTimestamp} from 'firebase/firestore';
const env=import.meta.env, projectId='design-academy-poc-firebase';
if(location.origin!=='http://localhost:5173'||env.VITE_FIREBASE_PROJECT_ID!==projectId||env.VITE_FIREBASE_AUTH_DOMAIN!==projectId+'.firebaseapp.com'||!env.VITE_FIREBASE_API_KEY||!env.VITE_FIREBASE_APP_ID)throw Error('CONFIG');
const app=initializeApp({projectId,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,apiKey:env.VITE_FIREBASE_API_KEY,appId:env.VITE_FIREBASE_APP_ID});
const auth=getAuth(app),db=getFirestore(app);await setPersistence(auth,inMemoryPersistence);
const rec=(u,a)=>doc(db,'learners',u,'progress',a),op=(u,o)=>doc(db,'learners',u,'ops',o);
const uid=()=>{if(!auth.currentUser)throw Error('NO_IDENTITY');return auth.currentUser.uid};
const dataOp=c=>({activity:c.activity,version:1,state:c.state,baseRevision:c.baseRevision,updatedAt:serverTimestamp()});
const dataRec=c=>({version:1,state:c.state,revision:c.baseRevision+1,operationId:c.operationId,updatedAt:serverTimestamp()});
export async function login(email,password){if(!/^[a-z0-9-]{8,32}-[abm]@example\.com$/.test(email)||password.length<16)throw Error('IDENTITY');await signInWithEmailAndPassword(auth,email,password);return uid()}
export async function logout(){await signOut(auth)}
export async function read(owner){const s=await getDocsFromServer(collection(db,'learners',owner,'progress'));return s.docs.map(d=>({activity:d.id,version:d.data().version,state:d.data().state,revision:d.data().revision})).sort((a,b)=>a.activity.localeCompare(b.activity))}
export async function get(owner,activity){const r=await getDocFromServer(rec(owner,activity));return r.exists()}
export async function save(c){const owner=uid();if(c.actor!==undefined&&c.actor!==owner)throw Error('IDENTITY');try{return await runTransaction(db,async t=>{const o=await t.get(op(owner,c.operationId));if(o.exists()){const d=o.data();if(d.activity!==c.activity||d.version!==1||d.state!==c.state||d.baseRevision!==c.baseRevision)throw Error('OP_REUSE');return 'duplicate'}const r=await t.get(rec(owner,c.activity));if((r.exists()?r.data().revision:0)!==c.baseRevision)throw Error('CONFLICT');t.set(op(owner,c.operationId),dataOp(c));t.set(rec(owner,c.activity),dataRec(c));return 'saved'})}catch(error){if(!['permission-denied','aborted'].includes(error?.code)||auth.currentUser?.uid!==owner)throw error;let evidence=null;try{const operation=await getDocFromServer(op(owner,c.operationId));const record=await getDocFromServer(rec(owner,c.activity));evidence={sameIdentity:auth.currentUser?.uid===owner,operationExists:operation.exists(),revision:record.exists()?record.data().revision:0}}catch{/* retain original denial when evidence unavailable */}throw confirmStaleFailure(error,evidence,c.baseRevision)}}
export async function bypass(owner,c,mode){if(mode==='role')return setDoc(doc(db,'members',uid()),{active:true,role:'mentor',assigned:[owner]});if(mode==='record')return setDoc(rec(owner,c.activity),dataRec(c));const b=writeBatch(db);b.set(op(owner,c.operationId),dataOp(c));b.set(rec(owner,c.activity),mode==='score'?{...dataRec(c),verifiedScore:100}:dataRec(c));return b.commit()}

export async function readMember(owner){const r=await getDocFromServer(doc(db,'members',owner));return r.exists()}
export async function readOperation(owner,operationId){const r=await getDocFromServer(op(owner,operationId));return r.exists()}

// Sandbox-only verification: never return a token, UID, URL or response body.
export async function sessionCheck(){
 const user=auth.currentUser;if(!user)throw Error('NO_IDENTITY');const owner=user.uid;
 const token=await user.getIdToken(true);
 if(auth.currentUser?.uid!==owner)throw Error('IDENTITY');
 const parts=token.split('.');if(parts.length!==3||!parts[2])throw Error('AUTH');
 const altered=[parts[0],parts[1],(parts[2][0]==='A'?'B':'A')+parts[2].slice(1)].join('.');
 const endpoint='https://firestore.googleapis.com/v1/projects/'+projectId+'/databases/(default)/documents/learners/'+encodeURIComponent(owner)+'/progress/L1';
 async function status(bearer){const response=await fetch(endpoint,{headers:{Authorization:'Bearer '+bearer},cache:'no-store',credentials:'omit',redirect:'error'});return response.status}
 return {sameIdentity:auth.currentUser?.uid===owner,validStatus:await status(token),alteredStatus:await status(altered)};
}
