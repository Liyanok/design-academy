import {test,expect} from '@playwright/test'
test('home does not fetch lesson reader; lesson does and survives direct reload',async({page})=>{
 const requests:string[]=[]
 page.on('request',r=>requests.push(r.url()))
 await page.goto('/#/')
 await expect(page.getByRole('heading',{level:1})).toHaveText('ראשי')
 await page.waitForLoadState('networkidle')
 expect(requests.some(u=>/LessonReading-.*\.js/.test(u))).toBe(false)
 await page.goto('/#/path/demo/lesson')
 await expect(page.locator('.learning-prose')).toBeVisible()
 expect(requests.some(u=>/LessonReading-.*\.js/.test(u))).toBe(true)
 await page.reload()
 await expect(page.locator('.learning-prose')).toBeVisible()
})
test('failed reader chunk has recovery with no progress mutation',async({page})=>{
 await page.route(/LessonReading-.*\.js/,r=>r.abort())
 await page.goto('/#/path/demo/lesson')
 await expect(page.getByText(/לא ניתן לטעון את תוכן הקריאה/)).toBeVisible()
 expect(await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))).toBeNull()
 await page.unroute(/LessonReading-.*\.js/)
 await page.getByRole('button',{name:'רענון העמוד'}).click()
 await expect(page.locator('.learning-prose')).toBeVisible()
})
