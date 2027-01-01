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

const m03Key='design-academy:m03-learner:v1',resume2='design-academy:learner:m01-m02:resume:v1',resume3='design-academy:learner:m01-m02-m03:resume:v1'
try{
 await page.goto(base);await page.locator('#main-heading').waitFor()
 const old1=[route('M01-U01','l01')],old2=[route('M02-U01','l01')]
 const seed={[m01Key]:JSON.stringify(old1),[m02Key]:JSON.stringify(old2),[prefs]:JSON.stringify({goal:'יעד בדיקה',started:old1[0]}),[resume2]:JSON.stringify(old2[0])}
 await page.evaluate(seed=>Object.entries(seed).forEach(([k,v])=>localStorage.setItem(k,v)),seed)
 await page.reload();await page.locator('#main-heading').waitFor()
 check(await page.getByText('יעד בדיקה',{exact:true}).count()===1,'old goal')
 check(await page.getByText('1/15',{exact:true}).count()===1,'M01 mark')
 check(await page.getByText('1/16',{exact:true}).count()===1,'M02 mark')
 await go('/path');check(await page.locator('.pex-active-module').count()===3,'three modules');check(await page.locator('.pex-path-unit').count()===12,'12 units');check(await page.locator('.pex-future-row').count()===6,'six future modules')
 const manifest=JSON.parse(await readFile(join(dir,'../manifest.json'),'utf8'));let figs=0,details=0,boxes=0
 for(const path of manifest.routes.filter(x=>x.includes('/m03-'))){
  await go(path);const article=page.locator('article.m03-prose')
  check((await article.innerText()).trim().length>0,'new page '+path)
  const links=await article.locator('a[href^="#/path/entry/"]').evaluateAll(es=>es.map(e=>e.getAttribute('href').slice(1).split('?')[0]))
  check(links.every(x=>manifest.routes.includes(x)),'internal destination '+path)
  figs+=await article.locator('figure').count();details+=await article.locator('details').count();boxes+=await article.locator('.pilot-checklist input').count()
  check(await article.locator('details[open]').count()===0,'feedback initially closed '+path)
 }
 check(figs===12,'12 figures');check(details===12,'12 practice disclosures');check(boxes>0,'practice checklists')
 await go(route('M03-U01','practice'));const box=page.locator('.pilot-checklist input').first();await box.check();check(await box.isChecked(),'local checklist')
 const summary=page.locator('article details summary').first();await summary.focus();await page.keyboard.press('Enter');check(await page.locator('article details[open]').count()===1,'keyboard disclosure')
 await go(route('M03-U04','l02'));const input=page.locator('#l02-demo-name');check(await page.getByLabel('שם פעילות (חובה)').count()===1,'label ID')
 await input.focus();await page.keyboard.type('צילום');await page.keyboard.press('Tab');check(await page.evaluate(()=>document.activeElement.type)==='checkbox','Tab checkbox');await page.keyboard.press('Space')
 await page.keyboard.press('Tab');check(await page.evaluate(()=>document.activeElement.id)==='l02-demo-save','Tab button');await page.keyboard.press('Enter')
 check((await page.locator('#l02-keyboard-demo [role=status]').innerText()).includes('לא נשלח דבר'),'local status')
 await page.keyboard.press('Tab');check(await page.evaluate(()=>document.activeElement.textContent.trim())==='מעבר לתרגול','Tab practice link');await page.keyboard.press('Enter');await page.locator('article[data-unit="M03-U04"][data-pilot-page="practice"]').waitFor();check(await page.evaluate(()=>document.activeElement.id)==='a02','practice anchor focus')
 await go(route('M03-U03','l03'));const xs=await page.locator('#example-3 .steps span').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().x));check(xs[0]>xs[1]&&xs[1]>xs[2],'RTL recovery geometry')
 check(await page.locator('#example-3 .sample').count()===5,'distinct states')
 for(const width of [1440,375,320]){
  await page.setViewportSize({width,height:850})
  for(const path of manifest.routes.filter(x=>x.includes('/m03-')&&/\/l0[123]$/.test(x))){
   await go(path);check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'reflow '+width+' '+path)
  }
  await go(route('M03-U04','l03'))
  const geometry=await page.locator('#example-3 .screen').evaluateAll(es=>es.map(e=>{const b=e.getBoundingClientRect(),bar=e.querySelector('.bar').getBoundingClientRect(),save=e.querySelector('.bar .act:last-child').getBoundingClientRect();return {w:b.width,visible:save.left>=bar.left-1&&save.right<=bar.right+1}}))
  check(geometry.length===3&&geometry.every(g=>Math.abs(g.w-220)<1)&&!geometry[0].visible&&geometry.slice(1).every(g=>g.visible),'three equal 220px frames and visible corrected Save '+width+JSON.stringify(geometry))
 }
 await page.setViewportSize({width:1440,height:900});await go(route('M02-U04','practice'));const next=page.locator('.lesson-next a').last();check((await next.getAttribute('href')).includes('/m03-u01'),'M02→M03');await next.click();await page.locator('article[data-unit="M03-U01"]').waitFor();check(await page.evaluate(()=>document.activeElement.id)==='main-heading','route focus')
 await go(route('M03-U01','l01'));const before=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),[m01Key,m02Key,prefs,resume2]);await page.locator('#pex-mark').click();await page.locator('dialog[open]').waitFor();check(await page.locator('dialog').getByText('1/16',{exact:true}).count()===1,'M03 completion');await page.keyboard.press('Escape');await page.reload();await page.locator('#pex-mark').waitFor();check(await page.locator('#pex-mark').getAttribute('aria-pressed')==='true','M03 reload')
 const after=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),[m01Key,m02Key,prefs,resume2]);check(JSON.stringify(before)===JSON.stringify(after),'old storage not changed by M03 marking')
 check(await page.evaluate(k=>JSON.parse(localStorage.getItem(k))[0],m03Key)===route('M03-U01','l01'),'M03 key')
 await page.locator('#pex-mark').click();check(await page.locator('#pex-mark').getAttribute('aria-pressed')==='false','M03 undo')
 await go(route('M03-U02','l02'));await go('/');check((await page.locator('.pex-next-card a').getAttribute('href')).includes('/m03-u02/l02'),'M03 resume')
 await go(route('M02-U02','l01'));await go('/');check((await page.locator('.pex-next-card a').getAttribute('href')).includes('/m02-u02/l01'),'old resume supersedes M03')
 await go(route('M03-U04','l03'));await page.getByRole('button',{name:'מעבר למצב כהה'}).click();check(await page.locator('#example-3').evaluate(e=>getComputedStyle(e).backgroundColor)==='rgb(255, 255, 255)','light fixture in dark shell')
 await page.evaluate(k=>localStorage.setItem(k,'bad-json'),m03Key);await page.reload();await page.locator('article.m03-prose').waitFor();check(await page.locator('#pex-mark').count()===0,'corrupt key protected');check(await page.evaluate(k=>localStorage.getItem(k),m03Key)==='bad-json','corrupt key not overwritten')
 check(errors.length===0,'no runtime errors '+errors.join('; '));console.log('M01_M02_M03_RUNTIME_PASS '+checks+' assertions')
}finally{await browser.close();await new Promise(r=>server.close(r))}
