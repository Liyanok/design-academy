import {createClient} from '@neondatabase/neon-js';
import {createProgressController} from './controller.mjs';
const $=id=>document.getElementById(id);
const env=import.meta.env;
const authURL=env.VITE_NEON_AUTH_URL,dataURL=env.VITE_NEON_DATA_API_URL;
function validURL(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&u.hostname.endsWith('.neon.tech')}catch{return false}}
const status=t=>{$('status').textContent=t};
if(location.origin!=='http://localhost:5173'||!validURL(authURL)||!validURL(dataURL)){
 status('נדרשת הגדרת כתובות בדיקה מקומית תקינה. אין חיבור.');
 $('auth').hidden=true;
}else{
 const client=createClient({auth:{url:authURL,allowAnonymous:false},dataApi:{url:dataURL,options:{db:{schema:'academy_api'}}}});
 let busy=false;
 const messages={DENIED:'אין הרשאה. החשבון צריך שיוך ידני לצורך הניסוי.',CONFLICT:'קיים עדכון חדש בענן. הפעולה נשמרה בתור; אין לדרוס אותה.',PENDING:'יש פעולה ממתינה. יש לטפל בה לפני מעבר חשבון.',OFFLINE:'אין חיבור. הפעולה ממתינה בזיכרון.',NETWORK:'החיבור נכשל. בדקו את הרשת.',UNAVAILABLE:'הפעולה אינה זמינה כרגע.',INVALID_RESPONSE:'התקבלה תשובה לא תקינה. לא אושרה שמירה.'};
 function failure(e){const code=e?.code==='42501'?'DENIED':String(e?.message||'').match(/^(DENIED|CONFLICT|PENDING|OFFLINE|NETWORK|UNAVAILABLE|INVALID_RESPONSE|OP_REUSE)$/)?.[0];status(messages[code]||'הפעולה נכשלה. לא אושרה שמירה נוספת.');}
 async function sessionUser(){const {data,error}=await client.auth.getSession();if(error)throw Error('NETWORK');return data?.user?.id||null}
 async function rpc(name,args,actor){if(await sessionUser()!==actor)throw Error('DENIED');const {data,error}=await client.rpc(name,args);if(error){if(error.code==='42501')throw Error('DENIED');throw Error(['CONFLICT','OP_REUSE','INVALID'].includes(error.message)?error.message:'NETWORK')}if(await sessionUser()!==actor)throw Error('DENIED');return data}
 const x=createProgressController({read:u=>rpc('read_progress',{target:u},u),save:c=>rpc('save_progress',{a:c.a,v:c.v,s:c.s,rev:c.rev,op:c.op},c.actor)},()=>crypto.randomUUID());
 function render(){const z=x.snapshot();$('auth').hidden=!!z.actor;$('learning').hidden=!z.actor;$('identity').textContent=z.actor?'חשבון בדיקה מחובר':'';$('summary').textContent=z.loaded?'שיעורים שהושלמו בענן: '+z.rows.filter(r=>r.state==='completed').length+' מתוך 2':'טרם אומתה טעינת התקדמות';$('lessons').replaceChildren();for(const [a,title] of [['L1','שיעור דמה 1'],['L2','שיעור דמה 2']]){const li=document.createElement('li');const r=z.rows.find(r=>r.activity===a);const pending=z.queue.some(c=>c.a===a);const text=document.createElement('span');text.textContent=title+' – '+(pending?'ממתין לסנכרון':!z.loaded?'לא נטען':r?.state==='completed'?'הושלם בענן':r?'בתהליך':'טרם התחיל');li.append(text);for(const [s,label] of [['in_progress','התחלת שיעור'],['completed','סיום שיעור']]){const b=document.createElement('button');b.textContent=label;b.disabled=busy||!z.loaded||pending;b.addEventListener('click',()=>act(async()=>{await x.change(a,s);status(x.snapshot().queue.length?'ממתין לסנכרון בזיכרון':x.snapshot().loaded?'השמירה אושרה בענן':'נדרש רענון מהענן לאחר ניסיון חוזר')}));li.append(b)}$('lessons').append(li)}$('reload').disabled=busy||!z.online||!!z.queue.length;$('retry').disabled=busy||!z.online||!z.queue.length;$('logout').disabled=busy||!!z.queue.length;$('toggle').disabled=busy;$('toggle').textContent=z.online?'דימוי ניתוק':'חזרה לחיבור';for(const b of $('login').querySelectorAll('button'))b.disabled=busy}
 async function act(fn){if(busy)return;busy=true;render();try{await fn()}catch(e){failure(e)}finally{busy=false;render()}}
 async function boot(){const u=await sessionUser();x.switchIdentity(u);if(u){await x.reload();status('הנתונים נטענו מהענן')}else status('התחברו עם חשבון דמה בלבד')}
 async function login(signup){const email=$('email').value.trim().toLowerCase(),password=$('password').value;if(!/^[a-z0-9._+-]+@example\.com$/.test(email)||password.length<12)throw Error('UNAVAILABLE');try{const response=signup?await client.auth.signUp.email({email,password,name:'POC learner'}):await client.auth.signIn.email({email,password});if(response.error)throw Error('DENIED')}finally{$('password').value=''}await boot()}
 $('login').addEventListener('submit',e=>{e.preventDefault();act(()=>login(false))});$('signup').addEventListener('click',()=>{if($('login').reportValidity())act(()=>login(true))});
 $('reload').onclick=()=>act(async()=>{await x.reload();status('הנתונים נטענו מהענן')});
 $('retry').onclick=()=>act(async()=>{await x.flush();status(x.snapshot().queue.length?'עדיין ממתין':'הפעולות אושרו; אם נדרש, טענו מחדש')});
 $('toggle').onclick=()=>{x.setOnline(!x.snapshot().online);status(x.snapshot().online?'חיבור מדומה חודש. לחצו סנכרון חוזר.':'דימוי ניתוק: שמירה בזיכרון בלבד');render()};
 $('logout').onclick=()=>act(async()=>{if(x.snapshot().queue.length)throw Error('PENDING');const r=await client.auth.signOut();if(r.error)throw Error('NETWORK');x.switchIdentity(null);status('התנתקת')});
 window.addEventListener('beforeunload',e=>{if(x.snapshot().queue.length){e.preventDefault();e.returnValue=''}});
 act(boot);
}
