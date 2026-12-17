import {readdirSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {candidateSHA} from '../pilot-local-plugin.mjs'
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(join(dir,d.name)):[join(dir,d.name)])}
const dist=walk('dist')
const markers=[candidateSHA,'__pilot_local_candidate','תרגול מודרך: השאלת ציוד קהילתית','שיחה מקצועית ושיפור','דוגמה חלקית — לאחר ניסיון עצמאי']
for(const f of dist){
 const buf=readFileSync(f)
 for(const marker of markers)if(buf.includes(Buffer.from(marker)))throw Error('Unapproved pilot marker in ordinary dist: '+f)
}
function denied(args,marker,env=process.env){
 const r=spawnSync(process.execPath,['node_modules/vite/bin/vite.js',...args],{encoding:'utf8',env,timeout:20000})
 if(r.status===0||!(r.stdout+r.stderr).includes(marker))throw Error('Expected launch refusal: '+args.join(' '))
}
denied(['build','--mode','pilot-local'],'PILOT_LOCAL_BLOCKED')
denied(['build','--mode','release'],'RELEASE_BLOCKED')
denied(['--mode','pilot-local'],'set PILOT_CANDIDATE_FILE',{...process.env,PILOT_CANDIDATE_FILE:''})
denied(['--mode','pilot-local'],'candidate digest mismatch',{...process.env,PILOT_CANDIDATE_FILE:'package.json'})
console.log('PILOT_ISOLATION_OK: normal dist, blocked builds, missing and mismatched candidate')
