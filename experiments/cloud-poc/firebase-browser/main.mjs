import {initializeApp} from 'firebase/app';
import {getAuth,setPersistence,browserSessionPersistence,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut} from 'firebase/auth';
import {getFirestore,doc,getDocFromServer,setDoc} from 'firebase/firestore';
const $=id=>document.getElementById(id);
const status=(code,msg)=>{$('status').dataset.code=code;$('status').textContent=msg};
const env=import.meta.env, projectId='design-academy-poc-firebase';
if(location.origin!=='http://localhost:5173'||env.VITE_FIREBASE_PROJECT_ID!==projectId||env.VITE_FIREBASE_AUTH_DOMAIN!==projectId+'.firebaseapp.com'||!env.VITE_FIREBASE_API_KEY||!env.VITE_FIREBASE_APP_ID){
 status('no-config','אין חיבור: נדרשת תצורה של פרויקט הניסוי בלבד.');
}else{
 try{
 const app=initializeApp({projectId,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,apiKey:env.VITE_FIREBASE_API_KEY,appId:env.VITE_FIREBASE_APP_ID});
 const auth=getAuth(app),db=getFirestore(app);await setPersistence(auth,browserSessionPersistence);
 let busy=false,blocked=false;
 const buttons=[...$('controls').querySelectorAll('button')];
 function render(){const signed=!!auth.currentUser;$('identity').textContent=signed?'חשבון דמה מחובר':'לא מחובר';$('login').hidden=signed;for(const b of buttons)b.disabled=busy||blocked||(b.id==='signout'&&!signed);}
 await new Promise((resolve,reject)=>{let unsubscribe=()=>{};unsubscribe=onAuthStateChanged(auth,()=>{render();resolve();unsubscribe()},reject)});
 $('controls').hidden=false;render();status('ready','מוכן לבדיקה');
 async function act(fn){if(busy||blocked)return;busy=true;render();try{await fn()}catch(e){const code=e?.code==='auth/email-already-in-use'?'exists':'error';status(code,'הפעולה נכשלה; בדקו מקומית בלי לשתף פרטים רגישים.')}finally{busy=false;render()}}
 async function login(create){const email=$('email').value.trim().toLowerCase(),password=$('password').value;if(!/^[a-z0-9-]{8,32}-[ab]@example\.com$/.test(email)||password.length<16){status('invalid','יש להשתמש בזהות דמה תקינה בלבד.');return}try{if(create)await createUserWithEmailAndPassword(auth,email,password);else await signInWithEmailAndPassword(auth,email,password);status('signed-in','התחברות הצליחה')}finally{$('password').value=''}}
 async function probe(write){const path=doc(db,'poc-deny-probes',crypto.randomUUID());try{if(write)await setDoc(path,{synthetic:true});else await getDocFromServer(path);blocked=true;status('unexpected-allow','עצירה: התקבלה גישה לא צפויה למסד.');}catch(e){if(e.code==='permission-denied'){status(write?'write-denied':'read-denied','הגישה נחסמה כנדרש.')}else status('probe-error','הבדיקה לא הוכיחה חסימת הרשאה.');}}
 $('signup').onclick=()=>{if($('login').reportValidity())act(()=>login(true))};
 $('login').onsubmit=e=>{e.preventDefault();act(()=>login(false))};
 $('signout').onclick=()=>act(async()=>{await signOut(auth);status('signed-out','התנתקת')});
 $('read').onclick=()=>act(()=>probe(false));$('write').onclick=()=>act(()=>probe(true));
 }catch{status('error','אתחול נכשל. אין להמשיך לפני בדיקת תצורה.');}
}
