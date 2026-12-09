import {test,expect} from '@playwright/test'
import {createBackupV2} from '../src/progress/backup-v2'
import {migrateV1} from '../src/progress/model-v2'
import {emptyProgress} from '../src/progress/model'
import {KEY_V2} from '../src/progress/storage-v2'
test('localized backup picker supports keyboard and cancellation without mutation',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/progress')
 const picker=page.getByLabel('בחירת קובץ גיבוי',{exact:true})
 await expect(page.getByText('לא נבחר קובץ')).toBeVisible()
 await picker.focus()
 await expect(picker).toBeFocused()
 const chooserPromise=page.waitForEvent('filechooser',{timeout:5000})
 await page.keyboard.press('Enter')
 const chooser=await chooserPromise
 const name='גיבוי-'+('long-file-name-'.repeat(12))+'.json'
 await chooser.setFiles({name,mimeType:'application/json',buffer:Buffer.from(JSON.stringify(createBackupV2(migrateV1(emptyProgress()))))})
 await expect(page.getByText(name,{exact:true})).toBeVisible()
 await expect(page.getByRole('heading',{name:'תצוגה מקדימה לפני החלפה'})).toBeVisible()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 await page.getByRole('button',{name:'ביטול',exact:true}).click()
 await expect(picker).toBeFocused()
 await expect(page.getByText('לא נבחר קובץ')).toBeVisible()
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
})
