import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
// Exact 05 CONTENT-02 candidate; no inferred approvals. Only the explicit
// learner HTML may enter this loopback-only dev server, never a directory.
export const candidateSHA = '639ba366a19cfc1b3ee56efd3e2e603d4f5e2f2c042ce8e37dc19242921cded3'
export const endpoint = '/__pilot_local_candidate'
export function pilotLocalPlugin(){
 const file=process.env.PILOT_CANDIDATE_FILE
 if(!file)throw Error('PILOT_LOCAL: set PILOT_CANDIDATE_FILE to the exact 05 learner HTML')
 const bytes=readFileSync(resolve(file))
 if(createHash('sha256').update(bytes).digest('hex')!==candidateSHA)throw Error('PILOT_LOCAL: candidate digest mismatch; coordinate new freeze with 05/06/10')
 return {
  name:'pilot-local-candidate',
  configureServer(server){
   server.middlewares.use((req,res,next)=>{
    if(req.url!==endpoint)return next()
    if(req.method!=='GET'||!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress??'')){
     res.statusCode=403;res.end();return
    }
    res.setHeader('Content-Type','text/plain; charset=utf-8')
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Content-Type-Options','nosniff')
    res.end(bytes)
   })
  }
 }
}
