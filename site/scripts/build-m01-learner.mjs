// Bounded owner-approved M01 learner build. Stage only via pinned release manifest.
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
const output=mkdtempSync(join(tmpdir(),'da-m01-learner-'))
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
const manifest={status:'LIMITED_LEARNER_DESIGN_V2',publicationAuthorized:true,sources:projection.sources,routes:['/','/progress','/path',...projection.pages.map(p=>'/path/entry/'+p.unit.toLowerCase()+(p.slot==='start'?'':'/'+p.slot))],implementation:['src/m01/ModuleApp.tsx','src/m01/module.css','src/m01/Experience.tsx','src/m01/experience-model.ts','src/m01/experience.css','src/m01/reviewEntry.tsx','scripts/project-m01-learner.py','scripts/m01-campus-links.json','scripts/build-m01-learner.mjs','package-lock.json'].map(p=>({path:p,sha256:digest(readFileSync(join(root,p)))})),files}
writeFileSync(join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n')
console.log('M01_LEARNER_BUILT '+output)
