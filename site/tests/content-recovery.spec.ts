import {test,expect} from '@playwright/test'
import {resolveContentLink} from '../src/content/link-policy'
test('content link policy rejects missing routes, credentials and unsafe schemes',()=>{
 expect(resolveContentLink('#/path',['/path'])).toBe('#/path')
 expect(resolveContentLink('https://example.invalid/',['/path'])).toBe('https://example.invalid/')
 for(const url of ['#/missing','javascript:alert(1)','https://user:pass@example.invalid/','//example.invalid','data:text/html,test'])expect(resolveContentLink(url,['/path'])).toBeUndefined()
})
test('broken links are not actionable, image failure retains alt, unknown route recovery preserves local state',async({page})=>{
 await page.goto('/#/path/demo/lesson')
 const prose=page.locator('.learning-prose')
 await expect(prose.getByText('עמוד דוגמה חסר')).toBeVisible()
 await expect(prose.getByRole('link',{name:'עמוד דוגמה חסר'})).toHaveCount(0)
 await expect(prose.getByText('הקישור אינו זמין',{exact:false})).toHaveCount(2)
 await prose.getByRole('img',{name:'דוגמת כרטיס ספר'}).evaluate(el=>el.dispatchEvent(new Event('error')))
 await expect(prose.getByText('המחשה לא זמינה — דוגמת כרטיס ספר')).toBeVisible()
 await page.getByRole('button',{name:'סימון התחלת פעילות'}).click()
 const before=await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))
 await page.goto('/#/missing')
 await expect(page.getByRole('heading',{level:1})).toHaveText('עמוד לא נמצא')
 await page.getByRole('link',{name:'למסלול ההכשרה',exact:true}).click()
 await expect(page.getByRole('heading',{level:1})).toHaveText('מסלול ההכשרה')
 expect(await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))).toBe(before)
})
