import {createServer} from 'node:http'
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {join,extname,resolve} from 'node:path'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
const root=resolve(process.argv[2]||'dist')
const walk=(dir,prefix='')=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name),prefix+e.name+'/'):[prefix+e.name])
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'}
const assets=new Map(walk(root).map(file=>{
 const bytes=readFileSync(join(root,file))
 const compress=['.html','.js','.css','.svg','.txt'].includes(extname(file))
 return [file,{bytes,body:compress?gzipSync(bytes,{level:9}):bytes,compress}]
}))
const files=[...assets].map(([file,a])=>({file,raw:a.bytes.length,served:a.body.length}))
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!path.startsWith('/design-academy/')){res.writeHead(404);res.end();return}
 const file=path.slice('/design-academy/'.length)||'index.html'
 const asset=assets.get(file)
 if(!asset){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':asset.body.length,'Cache-Control':'no-store',...(asset.compress?{'Content-Encoding':'gzip'}:{})})
 res.end(asset.body)
})
const median=(values)=>[...values].sort((a,b)=>a-b)[Math.floor(values.length/2)]
let browser
try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const origin='http://127.0.0.1:'+server.address().port
 browser=await chromium.launch()
 const results={}
 for(const [name,hash,ready] of [['home','#/','h1'],['lesson','#/path/demo/lesson','.learning-prose']]){
  const runs=[]
  for(let run=0;run<3;run++){
   const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1})
   const page=await context.newPage()
   const cdp=await context.newCDPSession(page)
   await cdp.send('Network.enable')
   await cdp.send('Network.setCacheDisabled',{cacheDisabled:true})
   await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1600000/8,uploadThroughput:750000/8})
   await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   page.on('requestfailed',r=>errors.push(r.url()))
   page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
   await page.addInitScript(()=>{window.__academyLcp=0;try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__academyLcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}})
   await page.goto(origin+'/design-academy/'+hash,{waitUntil:'load'})
   await page.locator(ready).waitFor({state:'visible'})
   await page.evaluate(()=>document.fonts.ready)
   const usable=await page.evaluate(()=>Math.round(performance.now()))
   await page.waitForTimeout(1000)
   const metrics=await page.evaluate(()=>{
    const resources=performance.getEntriesByType('resource')
    const nav=performance.getEntriesByType('navigation')[0]
    return {fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),lcp:Math.round(window.__academyLcp||0),encodedBytes:Math.round((nav?.encodedBodySize||0)+resources.reduce((s,r)=>s+r.encodedBodySize,0)),jsBytes:resources.filter(r=>new URL(r.name).pathname.endsWith('.js')).reduce((s,r)=>s+r.encodedBodySize,0),requests:resources.map(r=>({path:new URL(r.name).pathname,origin:new URL(r.name).origin,bytes:r.encodedBodySize}))}
   })
   assert.deepEqual(errors,[])
   assert(metrics.requests.every(r=>r.origin===origin),'Unexpected third-party request')
   assert(metrics.fcp>0,'No FCP measurement')
   runs.push({...metrics,usable})
   await context.close()
  }
  const fields=['fcp','lcp','usable','encodedBytes','jsBytes']
  results[name]={median:Object.fromEntries(fields.map(k=>[k,median(runs.map(r=>r[k]))])),runs}
 }
 const report={profile:{viewport:'390x844',latencyMs:150,downloadMbps:1.6,uploadMbps:.75,cpuSlowdown:4,runsPerRoute:3,cache:'cold/no-store',encoding:'gzip-9 text',host:'local CI server',lcp:'observed within fixed sample window; not field CWV'},files,rawBytes:files.reduce((s,f)=>s+f.raw,0),routes:results}
 writeFileSync('performance-report.json',JSON.stringify(report,null,2)+'\n')
 console.log('PERFORMANCE_REPORT '+JSON.stringify({rawBytes:report.rawBytes,home:results.home.median,lesson:results.lesson.median,jsFiles:files.filter(f=>f.file.endsWith('.js'))}))
 // Size budget is deterministic; timing is diagnostic only.
 assert(results.home.median.jsBytes>0&&results.home.median.jsBytes<=170000,'Home compressed JS exceeds development budget')
 assert(!results.home.runs.some(r=>r.requests.some(x=>/LessonReading-.*\.js$/.test(x.path))),'Reader loaded on home')
 assert(results.lesson.runs.every(r=>r.requests.some(x=>/LessonReading-.*\.js$/.test(x.path))),'Reader not loaded on lesson')
}finally{await browser?.close();server.close()}
