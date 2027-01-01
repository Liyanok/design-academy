// Nonpublic combined learner RC; no deployment or release authorization.
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join,relative,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {build} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const projection=JSON.parse(execFileSync('python',['scripts/project-m01-learner.py'],{cwd:root,encoding:'utf8',maxBuffer:4*1024*1024}))
const m02=JSON.parse(execFileSync('python',['scripts/project-m02.py'],{cwd:root,encoding:'utf8',maxBuffer:4*1024*1024}))
const expectedCSS=execFileSync('python',['scripts/project-m02.py','--css'],{cwd:root,encoding:'utf8'});if(expectedCSS!==readFileSync(join(root,'src/m01/m02-illustrations.css'),'utf8'))throw Error('M02 illustration CSS drift')
projection.pages.push(...m02.pages);Object.assign(projection.sources,m02.sources)
const m03=JSON.parse(execFileSync('python',['scripts/project-m03.py'],{cwd:root,encoding:'utf8',maxBuffer:4*1024*1024}))
if(execFileSync('python',['scripts/project-m03.py','--css'],{cwd:root,encoding:'utf8'})!==readFileSync(join(root,'src/m01/m03-illustrations.css'),'utf8'))throw Error('M03 illustration CSS drift')
projection.pages.push(...m03.pages);Object.assign(projection.sources,m03.sources)
const output=mkdtempSync(join(tmpdir(),'da-m01-m02-m03-review-'))
const dist=join(output,'site')
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
await build({configFile:false,root,base:'./',publicDir:false,mode:'production',
 define:{__M01_PROJECTION__:JSON.stringify({pages:projection.pages,sources:{}})},resolve:{alias:{'@':join(root,'src')}},
 plugins:[react(),tailwindcss(),{name:'m01-learner-only',
 transformIndexHtml:{order:'pre',handler(html){if(!html.includes('/src/main.tsx'))throw Error('Unexpected entry');return html.replace('/src/main.tsx','/src/m01/reviewEntry.tsx').replace('Design Academy — סביבת פיתוח','Design Academy — מסלול הלמידה')}},
 generateBundle(){
  for(const name of ['build.png','export.png','nesting.png','where.png','wrap.png'])this.emitFile({type:'asset',fileName:'m01-assets/'+name,source:readFileSync(join(root,'../content/drafts/M01-U03/learner',name))})
  this.emitFile({type:'asset',fileName:'licenses/rubik.txt',source:readFileSync(join(root,'node_modules/@fontsource-variable/rubik/LICENSE'))})
 }}],build:{outDir:dist,emptyOutDir:false,sourcemap:false}})
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
const files=walk(dist).sort().map(f=>({path:relative(dist,f).replaceAll('\\','/'),sha256:digest(readFileSync(f)),bytes:readFileSync(f).length}))
if(files.some(f=>!/^(index\.html|licenses\/rubik\.txt|assets\/[\w.-]+\.(js|css|woff2?|png|webp)|m01-assets\/(build|export|nesting|where|wrap)\.png)$/.test(f.path)))throw Error('Unexpected file')
const index=readFileSync(join(dist,'index.html'),'utf8')
if(!index.includes('noindex, nofollow')||!index.includes('src="./assets/'))throw Error('Learner boundary')
const manifest={status:'NONPUBLIC_M01_M02_M03_RC',publicationAuthorized:false,sources:projection.sources,routes:['/','/progress','/path',...projection.pages.map(p=>'/path/entry/'+p.unit.toLowerCase()+(p.slot==='start'?'':'/'+p.slot))],implementation:['src/m01/ModuleApp.tsx','src/m01/module.css','src/m01/Experience.tsx','src/m01/experience-model.ts','src/m01/experience.css','src/m01/reviewEntry.tsx','scripts/project-m01-learner.py','scripts/m01-campus-links.json','scripts/build-m01-m02-m03-review.mjs','scripts/project-m03.py','src/m01/M03Reading.tsx','src/m01/m03-illustrations.css','src/m01/m03-reading.css','scripts/project-m02.py','src/m01/M02Reading.tsx','src/m01/m02-illustrations.css','src/m01/m02-reading.css','package-lock.json'].map(p=>({path:p,sha256:digest(readFileSync(join(root,p)))})),files}
writeFileSync(join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n')
console.log('M01_M02_M03_REVIEW_BUILT '+output)
