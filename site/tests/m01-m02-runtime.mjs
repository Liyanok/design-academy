// Focused integrated RC only. No external navigation, no existing QA replay.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {join,resolve,extname} from 'node:path'
const dir=resolve(process.argv[2])
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'}
const server=createServer(async(req,res)=>{try{const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/design-academy\//,'');const file=join(dir,path||'index.html');if(!file.startsWith(dir+'/')||!(await stat(file)).isFile())throw Error('not found');res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream'});res.end(await readFile(file))}catch{res.writeHead(404);res.end()}})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const base='http://127.0.0.1:'+server.address().port+'/design-academy/'
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})})
const context=await browser.newContext({viewport:{width:1440,height:900}})
const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
await context.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort())
const m01Key='design-academy:m01-learner:65a8449-a216c5f6', m02Key='design-academy:m02-learner:v1',prefs='design-academy:m01-learner:pex-v2:prefs'
const route=(u,slot='')=>'/path/entry/'+u.toLowerCase()+(slot?'/'+slot:'')
let checks=0;const check=(condition,label)=>{assert.ok(condition,label);checks++}
const go=async path=>{await page.goto(base+'#'+path);await page.locator('#main-heading').waitFor();if(path.includes('/path/entry/')){const [unit,slot='start']=path.split('/').slice(3);await page.locator('article[data-unit="'+unit.toUpperCase()+'"][data-pilot-page="'+slot+'"]').waitFor()}else if(path==='/path')await page.locator('.pex-active-module').first().waitFor();else if(path==='/progress')await page.locator('.pex-progress-overview').waitFor()}
try{
 await page.goto(base);await page.locator('#main-heading').waitFor()
 const old=[route('M01-U01','l01'),route('M01-U02','l01')]
 await page.evaluate(({m01Key,prefs,old})=>{localStorage.setItem(m01Key,JSON.stringify(old));localStorage.setItem(prefs,JSON.stringify({goal:'יעד בדיקה',started:old[0]}))},{m01Key,prefs,old})
 await page.reload();await page.locator('#main-heading').waitFor()
 check(await page.getByText('יעד בדיקה',{exact:true}).count()===1,'legacy goal')
 check(await page.getByText('2/15',{exact:true}).count()===1,'legacy M01 count')
 await go('/path');check(await page.locator('.pex-active-module').count()===2,'both modules');check(await page.locator('.pex-path-unit').count()===8,'all units');check(await page.locator('.pex-future-row').count()===7,'only future modules')
 const manifest=JSON.parse(await readFile(join(dir,'../manifest.json'),'utf8'))
 let figures=0,disclosures=0
 for(const path of manifest.routes.filter(x=>x.includes('/m02-'))){
  await go(path);const article=page.locator('article.m02-prose');await article.waitFor()
  check((await article.innerText()).trim().length>0,'route rendered '+path)
  const links=await article.locator('a[href^="#/path/entry/"]').evaluateAll(es=>es.map(e=>e.getAttribute('href').slice(1).split('?')[0]))
  check(links.every(x=>manifest.routes.includes(x)),'internal links '+path)
  figures+=await article.locator('figure').count();disclosures+=await article.locator('details').count()
  check(await article.locator('details[open]').count()===0,'feedback closed '+path)
 }
 check(figures===15,'15 figures');check(disclosures===22,'22 disclosures')
 await go(route('M02-U02','l02'));await page.locator('#fg').fill('#000000');await page.locator('#bg').fill('#FFFFFF');await page.locator('#calc').click();check((await page.locator('#result').innerText()).includes('21.000:1'),'contrast 21')
 await page.locator('#fg').fill('xyz');await page.locator('#calc').click();check((await page.locator('#result').innerText()).includes('HEX'),'contrast invalid')
 await go(route('M02-U03','l01'));await page.locator('#add-info').check();check(await page.locator('#nested-extra').isVisible(),'nested info');await page.locator('#add-card').click();check(await page.locator('#nested-list > *').count()===3,'add card');await page.locator('#remove-card').click();check(await page.locator('#nested-list > *').count()===2,'remove card')
 await go(route('M02-U03','l02'));await page.locator('#size-width').fill('480');check((await page.locator('#size-out').innerText()).includes('480'),'sizing');await page.locator('#badge-edit').fill('בדיקה');check(await page.locator('#badge-preview').innerText()==='בדיקה','badge');await page.locator('#constraint-side').selectOption('left');check(await page.locator('#constraint-dot').evaluate(e=>e.classList.contains('constraint-left')),'constraints')
 await go(route('M02-U03','l03'));await page.locator('#resp-state').selectOption('C');check((await page.locator('#resp-title').innerText()).includes('למשפחות'),'responsive C');await page.locator('#resp-bad').check();check(await page.locator('#resp-title').evaluate(e=>e.classList.contains('badfixed')),'bad state');await page.locator('#resp-bad').uncheck();check(!(await page.locator('#resp-title').evaluate(e=>e.classList.contains('badfixed'))),'repair')
 await go(route('M02-U01','practice'));const mark=page.locator('#pex-mark');await mark.click();await page.locator('dialog[open]').waitFor();check(await page.locator('dialog').getByText('1/16',{exact:true}).count()===1,'module mark count');await page.keyboard.press('Escape');await page.reload();await mark.waitFor();check(await mark.getAttribute('aria-pressed')==='true','M02 mark reload')
 const stored=await page.evaluate(({m01Key,m02Key})=>[JSON.parse(localStorage.getItem(m01Key)),JSON.parse(localStorage.getItem(m02Key))],{m01Key,m02Key})
 check(JSON.stringify(stored[0])===JSON.stringify(old),'M01 legacy key unchanged');check(stored[1].length===1&&stored[1][0]===route('M02-U01','practice'),'M02 separate key')
 await mark.click();check(await mark.getAttribute('aria-pressed')==='false','undo M02')
 await go(route('M01-U04','practice'));const next=page.locator('.lesson-next a').last();check((await next.getAttribute('href')).includes('/m02-u01'),'cross-module next from M01')
 await go('/progress');check(await page.getByText('2/15',{exact:true}).count()===1,'M01 count retained');check(await page.getByText('0/16',{exact:true}).count()===1,'M02 count separate')
 for(const width of [320,768,1440]){await page.setViewportSize({width,height:850});for(const path of ['/path',route('M02-U01','l03'),route('M02-U02','l02'),route('M02-U03','l03'),route('M02-U04','l01')]){await go(path);check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'reflow '+width+' '+path)}}
 await page.getByRole('button',{name:'מעבר למצב כהה'}).click();check(await page.locator('html').evaluate(e=>e.classList.contains('dark')),'dark')
 check(errors.length===0,'no runtime errors '+errors.join('; '))
 console.log('M01_M02_RUNTIME_PASS '+checks+' assertions')
}finally{await browser.close();await new Promise(r=>server.close(r))}
