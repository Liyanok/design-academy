import {test,expect} from '@playwright/test'
import {createHash} from 'node:crypto'
const unit='/path/entry/m01-u02'
const digest='639ba366a19cfc1b3ee56efd3e2e603d4f5e2f2c042ce8e37dc19242921cded3'
test.skip(!process.env.PILOT_STATIC_REVIEW,'static review artifact only')
test('exact static artifact works on a nested hosting path; no private route, remote request or persistence',async({page,baseURL,request})=>{
 const source=new URL('pilot-candidate.txt',baseURL)
 const response=await request.get(source.href)
 expect(response.ok()).toBe(true)
 expect(response.headers()['content-type']).toContain('text/plain')
 expect(createHash('sha256').update(await response.body()).digest('hex')).toBe(digest)
 const requests:string[]=[]
 const failures:string[]=[]
 page.on('request',r=>requests.push(r.url()))
 page.on('requestfailed',r=>failures.push(r.url()))
 page.on('response',r=>{if(r.status()>=400)failures.push(r.url())})
 const paths=[unit,unit+'-l01',unit+'-l02',unit+'-l03',unit+'/practice',unit+'-a03',unit+'-a04',unit+'-a05',unit+'/assessment',unit+'/summary',unit+'/glossary']
 for(const p of paths){
  await page.goto('./#'+p)
  await expect(page.locator('article')).toBeVisible()
  await expect(page.locator('nav#pilot-nav a[aria-current=page]')).toHaveAttribute('href','#'+p)
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex, nofollow')
  await expect(page.locator('.pilot-review-label')).toHaveText('גרסת פיילוט 0.4')
  await expect(page.locator('nav#pilot-nav a')).toHaveCount(11)
 }
 await page.goto('./#'+unit+'/practice')
 await page.getByRole('checkbox').first().check()
 expect(await page.evaluate(()=>[localStorage.length,sessionStorage.length,document.cookie])).toEqual([0,0,''])
 await page.reload()
 await expect(page.getByRole('checkbox').first()).not.toBeChecked()
 for(const id of ['a01','a06']){
  await page.goto('./#'+unit+'-'+id)
  await expect(page.getByRole('heading',{level:1})).toHaveText('עמוד לא נמצא')
  await expect(page.locator('article')).toHaveCount(0)
 }
 expect(requests.every(u=>u.startsWith(baseURL!)&&!u.includes('__pilot_local_candidate'))).toBe(true)
 expect(failures).toEqual([])
})
test('static review rejects missing or modified learner bytes rather than falling back',async({page,baseURL,request})=>{
 const source=new URL('pilot-candidate.txt',baseURL).href
 const original=await (await request.get(source)).text()
 // A valid unchanged DOM with different bytes must still fail the exact pin.
 await page.route(source,route=>route.fulfill({status:200,contentType:'text/plain',body:original+'\n'}))
 await page.goto('./#'+unit)
 await expect(page.getByRole('heading',{level:1})).toHaveText('התוכן לא זמין')
 await expect(page.locator('article')).toHaveCount(0)
 await page.unroute(source)
 await page.route(source,route=>route.fulfill({status:404,body:'missing'}))
 await page.reload()
 await expect(page.getByRole('heading',{level:1})).toHaveText('התוכן לא זמין')
 await expect(page.locator('article')).toHaveCount(0)
})
