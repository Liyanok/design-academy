// Only explicit registered internal routes, or HTTPS links without credentials.
export function resolveContentLink(raw:string,knownPaths:readonly string[]):string|undefined{
 if(raw.startsWith('#/'))return knownPaths.includes(raw.slice(1))?raw:undefined
 try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u.href:undefined}catch{return undefined}
}
