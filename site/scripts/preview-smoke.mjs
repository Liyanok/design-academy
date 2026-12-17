import {mkdtempSync,cpSync,mkdirSync,readdirSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,extname} from 'node:path'
import {createServer} from 'node:http'
import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const root=mkdtempSync(join(tmpdir(),'academy-preview-'))
const dest=join(root,'design-academy')
mkdirSync(dest)
cpSync('dist',dest,{recursive:true})
const walk=(dir,prefix='')=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name),prefix+e.name+'/'):[prefix+e.name])
const files=walk(dest)
assert(files.includes('index.html'))
assert(files.every(f=>f==='index.html'||f==='licenses/rubik.txt'||/^assets\/[\w.-]+\.(js|css|woff2?|svg|png|webp)$/.test(f)), 'Unexpected preview file: '+files.join(', '))
assert(readFileSync(join(dest,'index.html'),'utf8').includes('noindex, nofollow'))
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.txt':'text/plain; charset=utf-8'}
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!path.startsWith('/design-academy/')){res.writeHead(404);res.end();return}
 const file=path.slice('/design-academy/'.length)||'index.html'
 if(!files.includes(file)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream'});res.end(readFileSync(join(dest,file)))
})
let browser
try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const url='http://127.0.0.1:'+server.address().port+'/design-academy/'
 browser=await chromium.launch()
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
 await page.goto(url+'#/path/demo/lesson')
 await page.getByRole('heading',{level:1,name:'שיעור לדוגמה'}).waitFor()
 await page.getByText('סביבת פיתוח — תוכן דמיוני בלבד, לא שיעור מאושר.',{exact:true}).waitFor()
 await page.reload()
 await page.getByRole('heading',{level:1,name:'שיעור לדוגמה'}).waitFor()
 await page.getByRole('link',{name:'לתרגיל לדוגמה',exact:true}).click()
 await page.getByRole('heading',{level:1,name:'תרגיל לדוגמה'}).waitFor()
 await page.evaluate(()=>document.fonts.ready)
 await page.goto(url+'#/')
 await page.locator('.brand-art-hero img').evaluate(el=>el.decode())
 await page.locator('.brand-lockup-image').evaluate(el=>el.decode())
 assert.equal(await page.evaluate(async()=>{
  const results=await Promise.all(['למידה','Design Academy'].map(text=>document.fonts.load('400 16px "Rubik Variable"',text)))
  return results.every(faces=>faces.length>0&&faces.every(f=>f.status==='loaded'))
 }),true)
 assert.deepEqual(errors,[])
 assert((await page.request.get(url+'licenses/rubik.txt')).ok())
 console.log('PREVIEW_SMOKE_OK: subdirectory, deep link, reload, navigation, font and output allowlist')
}finally{await browser?.close();server.close();rmSync(root,{recursive:true,force:true})}
