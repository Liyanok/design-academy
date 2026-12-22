// Isolated candidate only. No changes to ordinary Vite modes or Pages workflows.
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
const projection=JSON.parse(execFileSync('python',['scripts/project-m01.py'],{cwd:root,encoding:'utf8',maxBuffer:4*1024*1024}))
const output=mkdtempSync(join(tmpdir(),'da-m01-review-'))
const dist=join(output,'site')
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
await build({configFile:false,root,base:'./',publicDir:false,mode:'production',
 define:{__M01_PROJECTION__:JSON.stringify({pages:projection.pages,sources:{}})},resolve:{alias:{'@':join(root,'src')}},
 plugins:[react(),tailwindcss(),{name:'m01-review-only',
 transformIndexHtml:{order:'pre',handler(html){if(!html.includes('/src/main.tsx'))throw Error('Unexpected entry');return html.replace('/src/main.tsx','/src/m01/reviewEntry.tsx')}},
 generateBundle(){
  for(const name of ['build.png','export.png','nesting.png','where.png','wrap.png'])this.emitFile({type:'asset',fileName:'m01-assets/'+name,source:readFileSync(join(root,'../content/drafts/M01-U03/learner',name))})
  this.emitFile({type:'asset',fileName:'licenses/rubik.txt',source:readFileSync(join(root,'node_modules/@fontsource-variable/rubik/LICENSE'))})
 }}],build:{outDir:dist,emptyOutDir:false,sourcemap:false}})
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
const files=walk(dist).sort().map(f=>({path:relative(dist,f).replaceAll('\\','/'),sha256:digest(readFileSync(f)),bytes:readFileSync(f).length}))
if(files.some(f=>!/^(index\.html|licenses\/rubik\.txt|assets\/[\w.-]+\.(js|css|woff2?|png|webp)|m01-assets\/(build|export|nesting|where|wrap)\.png)$/.test(f.path)))throw Error('Unexpected file')
const index=readFileSync(join(dist,'index.html'),'utf8')
if(!index.includes('noindex, nofollow')||!index.includes('src="./assets/'))throw Error('Review boundary')
const manifest={status:'NONPUBLIC_REVIEW_ONLY',publicationAuthorized:false,sources:projection.sources,routes:['/path',...projection.pages.map(p=>'/path/entry/'+p.unit.toLowerCase()+(p.slot==='start'?'':'/'+p.slot))],implementation:['src/m01/ModuleApp.tsx','src/m01/module.css','src/m01/reviewEntry.tsx','scripts/project-m01.py','scripts/build-m01-review.mjs','package-lock.json'].map(p=>({path:p,sha256:digest(readFileSync(join(root,p)))})),files}
writeFileSync(join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n')
console.log('M01_REVIEW_BUILT '+output)
