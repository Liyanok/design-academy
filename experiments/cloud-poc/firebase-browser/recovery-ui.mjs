import {createRecoveryController} from './recovery-controller.mjs';
const $=id=>document.getElementById(id),mode=new URL(location.href).searchParams.get('mode');
if(location.origin!=='http://localhost:5173'||!['mock','hosted'].includes(mode))throw Error('CONFIG');
let controller=null,adapter=null,releaseLock=null,busy=false,discardId=null;
const labels={CONFLICT:'התקבל עדכון חדש מהענן. הפעולה עדיין ממתינה.',DENIED:'אין הרשאת שמירה. הפעולה נשארה ממתינה.',PENDING:'יש לסנכרן את הפעולות לפני יציאה.',LOCAL_DATA_INVALID:'לא ניתן לקרוא את יומן השחזור.',LOCAL_STORAGE_FAILED:'השמירה המקומית נכשלה.',OFFLINE:'אין חיבור. הפעולות ממתינות.',DEVICE_BUSY:'חשבון זה פתוח בלשונית אחרת במכשיר.',TRUST_REQUIRED:'קיימת פעולה ממתינה. יש להתחבר במצב מכשיר מהימן כדי לשחזר אותה.',AUTH:'ההתחברות נכשלה.',NETWORK_OR_SERVICE:'החיבור נכשל. הפעולה נשארה ממתינה.'};
const show=s=>{$('status').textContent=s};
function render(){const s=controller?.snapshot();$('controls').hidden=!s?.actor;$('login').hidden=!!s?.actor;$('progress').replaceChildren();if(!s?.actor)return;
 for(const row of s.rows){const li=document.createElement('li');li.textContent=row.activity+' · '+(row.state==='completed'?'הושלם':'בתהליך')+' · גרסה '+row.revision;$('progress').append(li)}
 for(const c of s.queue){const li=document.createElement('li');li.textContent=c.activity+' · ממתין לסנכרון';const button=document.createElement('button');button.textContent='ביטול פעולה ממתינה';button.disabled=busy;button.addEventListener('click',()=>{discardId=c.operationId;$('discard-dialog').showModal()});li.append(button);$('progress').append(li)}
 for(const id of ['reload','l1','l2','retry','logout'])$(id).disabled=busy||(['l1','l2'].includes(id)&&!s.loaded)||(id==='l1'&&s.queue.some(c=>c.activity==='L1'))||(id==='l2'&&s.queue.some(c=>c.activity==='L2'))||(id==='retry'&&!s.queue.length);
}
async function lock(actor){if(!navigator.locks)throw Error('DEVICE_BUSY');let signal;const acquired=new Promise(r=>signal=r);let release;const hold=new Promise(r=>release=r);navigator.locks.request('academy-poc-recovery:'+actor,{ifAvailable:true},async l=>{signal(!!l);if(l)await hold}).catch(()=>signal(false));if(!await acquired)throw Error('DEVICE_BUSY');releaseLock=release}
async function mockRequest(action,body){const r=await fetch('/__recovery_mock__',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...body})});if(!r.ok)throw Error(r.status===403?'DENIED':r.status===409?'CONFLICT':'NETWORK');return r.json()}
async function makeAdapter(){if(mode==='hosted'){const m=await import('./authorized.mjs');return {login:m.login,logout:m.logout,read:m.read,save:m.save}}let actor=null;return {login:async(e,p)=>{const r=await mockRequest('login',{email:e,password:p});actor=r.actor;return actor},logout:async()=>{actor=null},read:async owner=>{if(owner!==actor)throw Error('DENIED');return mockRequest('read',{actor})},save:async c=>{if(c.actor!==actor)throw Error('DENIED');return mockRequest('save',{actor,command:c})}}}
async function act(fn){if(busy)return;busy=true;render();try{await fn()}catch(e){const s=controller?.snapshot();show(labels[e?.message]||labels[s?.problem]||'הפעולה לא הושלמה. בדקו את מצב החיבור.')}finally{busy=false;render()}}
async function signIn(email,password,trusted){adapter=await makeAdapter();const actor=await adapter.login(email,password);try{await lock(actor);if(!trusted&&localStorage.getItem('academy-poc-pending-v1:'+encodeURIComponent(actor))!==null)throw Error('TRUST_REQUIRED');controller=createRecoveryController({api:adapter,storage:localStorage,makeId:()=>crypto.randomUUID(),trusted});controller.switchIdentity(actor);controller.setOnline(navigator.onLine);show(controller.snapshot().queue.length?'נמצאו פעולות לשחזור. לחצו סנכרון.':'התחברת. לחצו רענון נתונים.')}catch(e){releaseLock?.();releaseLock=null;controller=null;await adapter.logout();throw e}}
$('login').onsubmit=e=>{e.preventDefault();const p=$('password').value;$('password').value='';void act(()=>signIn($('email').value,p,$('trusted').checked))};
$('reload').onclick=()=>act(async()=>{await controller.reload();show('הנתונים נטענו מהענן')});
async function change(activity,state){await controller.change(activity,state);show(controller.snapshot().queue.length?'הפעולה ממתינה לסנכרון':'השמירה אושרה בענן')}
$('l1').onclick=()=>act(()=>change('L1','completed'));$('l2').onclick=()=>act(()=>change('L2','in_progress'));
$('retry').onclick=()=>act(async()=>{await controller.flush();show('השמירה אושרה בענן')});
$('discard-cancel').onclick=()=>{discardId=null;$('discard-dialog').close()};
$('discard-dialog').addEventListener('cancel',()=>{discardId=null});
$('discard-confirm').onclick=()=>{const id=discardId;discardId=null;$('discard-dialog').close();void act(async()=>{controller.discardPending(id);show('הפעולה המקומית בוטלה. יש לרענן מהענן.')})};
$('logout').onclick=()=>act(async()=>{controller.switchIdentity(null);await adapter.logout();releaseLock?.();releaseLock=null;controller=null;show('התנתקת')});
function connectivity(){if(controller){controller.setOnline(navigator.onLine);show(navigator.onLine?'החיבור חזר. אפשר לסנכרן.':'אין חיבור. פעולות ימתינו לסנכרון.');render()}}
window.addEventListener('online',connectivity);window.addEventListener('offline',connectivity);
window.addEventListener('beforeunload',e=>{const s=controller?.snapshot();if(s&&!s.trusted&&s.queue.length){e.preventDefault();e.returnValue=''}});
// Synthetic local test hook exposes counts/status only, never identities, secrets or commands.
window.__recoveryState=()=>{const s=controller?.snapshot();return {ready:!!s?.actor,loaded:!!s?.loaded,pending:s?.queue.length||0,rows:s?.rows.map(({activity,version,state,revision})=>({activity,version,state,revision}))||[],online:s?.online??navigator.onLine,busy,problem:s?.problem??null}};
