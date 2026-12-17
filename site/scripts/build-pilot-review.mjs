// Builds a nonpublic candidate into a fresh OS temporary directory, never dist.
// No publishing, approved-catalog mutation, artifact upload or learner record.
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,readdirSync,writeFileSync,realpathSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join,relative,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {build} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {candidateSHA} from '../pilot-local-plugin.mjs'

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const path=process.env.PILOT_CANDIDATE_FILE
if(!path)throw Error('Set PILOT_CANDIDATE_FILE to the frozen learner HTML outside the repository')
const source=realpathSync(path)
const rel=relative(dirname(root),source)
if(!rel.startsWith('..'+(process.platform==='win32'?'\\':'/')))throw Error('Candidate must be outside the repository')
const bytes=readFileSync(source)
if(digest(bytes)!==candidateSHA)throw Error('Candidate digest mismatch')
const license=readFileSync(join(root,'node_modules/@fontsource-variable/rubik/LICENSE'))
const font=JSON.parse(readFileSync(join(root,'node_modules/@fontsource-variable/rubik/package.json'),'utf8'))
if(font.version!=='5.3.1'||font.license!=='OFL-1.1'||!license.includes('SIL OPEN FONT LICENSE'))throw Error('Unexpected font license')
const output=mkdtempSync(join(tmpdir(),'da-pilot-review-'))
const dist=join(output,'site')
const head=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim()
await build({
 configFile:false,root,base:'./',publicDir:false,mode:'production',
 define:{__PILOT_REVIEW_SHA__:JSON.stringify(candidateSHA),__PILOT_REVIEW_REVISION__:JSON.stringify(head)},
 resolve:{alias:{'@':join(root,'src')}},
 plugins:[react(),tailwindcss(),{
  name:'nonpublic-pilot-review',
  transformIndexHtml:{order:'pre',handler(html){
   if(!html.includes('/src/main.tsx'))throw Error('Unexpected index entry')
   return html.replace('/src/main.tsx','/src/pilot/reviewEntry.tsx')
  }},
  generateBundle(){
   this.emitFile({type:'asset',fileName:'pilot-candidate.txt',source:bytes})
   this.emitFile({type:'asset',fileName:'licenses/rubik.txt',source:license})
  }
 }],
 build:{outDir:dist,emptyOutDir:false,sourcemap:false}
})
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
const files=walk(dist).sort().map(f=>({path:relative(dist,f).replaceAll('\\','/'),sha256:digest(readFileSync(f)),bytes:readFileSync(f).length}))
const expectedFiles=/^(index\.html|pilot-candidate\.txt|licenses\/rubik\.txt|assets\/[\w.-]+\.(js|css|woff2?|png|webp))$/
if(files.some(f=>!expectedFiles.test(f.path)))throw Error('Unexpected artifact path')
if(files.find(f=>f.path==='pilot-candidate.txt')?.sha256!==candidateSHA)throw Error('Export content differs from freeze')
const index=readFileSync(join(dist,'index.html'),'utf8')
if(!index.includes('noindex, nofollow')||!index.includes('src="./assets/'))throw Error('Review index/relative assets mismatch')
for(const f of files.filter(f=>/\.(?:js|css|html|txt)$/.test(f.path))){
 const text=readFileSync(join(dist,f.path),'utf8')
 if(/firebaseapp\.com|firestore\.googleapis\.com|BEGIN (?:RSA |EC )?PRIVATE KEY|content\/drafts\//.test(text))throw Error('Unexpected private/development marker: '+f.path)
}
const implementation=['src/pilot/PilotApp.tsx','src/pilot/projectCandidate.ts','src/pilot/pilot.css','src/pilot/reviewEntry.tsx','src/pilot/feedback/definition.ts','src/pilot/feedback/response.ts','src/pilot/feedback/Completion.tsx','src/pilot/feedback/Survey.tsx','src/pilot/feedback/feedback.css','scripts/build-pilot-review.mjs','package-lock.json'].map(p=>({path:p,sha256:digest(readFileSync(join(root,p)))}))
const manifest={status:'NONPUBLIC_REVIEW_ONLY',publicationAuthorized:false,unit:'M01-U02',version:'0.4',sourceBlob:'ff70c5216768897fc1a904cea27bd2d28976d530',sourceSHA256:candidateSHA,checkoutHead:head,implementation,files}
writeFileSync(join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n')
console.log('PILOT_REVIEW_BUILT '+output)
