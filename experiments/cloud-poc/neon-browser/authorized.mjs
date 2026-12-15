import {createClient} from '@neondatabase/neon-js';
const env=import.meta.env,authURL=env.VITE_NEON_AUTH_URL,dataURL=env.VITE_NEON_DATA_API_URL;
function validURL(v,path){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&u.hostname.endsWith('.neon.tech')&&u.pathname.replace(/\/$/,'')===path}catch{return false}}
if(location.origin!=='http://localhost:5173'||!validURL(authURL,'/neondb/auth')||!validURL(dataURL,'/neondb/rest/v1'))throw Error('CONFIG');
const client=createClient({auth:{url:authURL,allowAnonymous:false},dataApi:{url:dataURL,options:{db:{schema:'academy_api'}}}});
export async function login(email,password){if(!/^[a-z0-9-]{8,32}-[ab]@example\.com$/.test(email)||password.length<16)throw Error('IDENTITY');const r=await client.auth.signIn.email({email,password});if(r.error)throw Error('AUTH');const s=await client.auth.getSession();if(s.error||!s.data?.user?.id)throw Error('AUTH');return s.data.user.id}
export async function logout(){const r=await client.auth.signOut();if(r.error)throw Error('AUTH')}
async function rpc(name,args){const r=await client.rpc(name,args);if(r.error){if(r.error.code==='42501')throw Error('DENIED');if(['CONFLICT','OP_REUSE'].includes(r.error.message))throw Error(r.error.message);throw Error('OTHER')}return r.data}
export async function read(target){const r=await rpc('read_progress',{target});if(!Array.isArray(r))throw Error('RESPONSE');return r.map(x=>({activity:x.activity,state:x.state,version:x.version,revision:x.revision})).sort((a,b)=>a.activity.localeCompare(b.activity))}
export async function save(c){const r=await rpc('save_progress',{a:c.activity,v:1,s:c.state,rev:c.baseRevision,op:c.operationId});if(!['saved','duplicate'].includes(r?.status)||r.revision!==c.baseRevision+1)throw Error('RESPONSE');return r.status}
export async function guestProbe(name,args){const r=await fetch(dataURL.replace(/\/$/,'')+'/rpc/'+name,{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json','Content-Profile':'academy_api','Accept-Profile':'academy_api'},body:JSON.stringify(args)});if(![401,403].includes(r.status))throw Error('UNEXPECTED_HTTP');return 'DENIED'}
