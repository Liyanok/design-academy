import {KEY_V2} from '../src/progress/storage-v2'
import {test,expect} from '@playwright/test'
import {emptyProgress,parseProgress,setActivity,summarize} from '../src/progress/model'
import {KEY,loadProgress,saveProgress} from '../src/progress/storage'
const item={id:'DEMO-M01-U01-L01',contentVersion:1,state:'completed' as const}
test('progress model deduplicates and separates historical content versions',()=>{
 const data=setActivity(emptyProgress(),item)
 expect(setActivity(data,item)).toBe(data)
 expect(summarize(data,[{id:item.id,version:1},{id:item.id,version:1}])).toEqual({completed:1,total:1,historical:0})
 expect(summarize(data,[{id:item.id,version:2}])).toEqual({completed:0,total:1,historical:1})
 expect(()=>parseProgress(JSON.stringify({...data,activities:[item,item]}))).toThrow()
 expect(()=>parseProgress(JSON.stringify({...data,activities:[{...item,competency:'passed'}]}))).toThrow()
})
test('storage preserves damaged data and detects stale writes',()=>{
 let raw:string|null=null
 const storage={getItem:()=>raw,setItem:(_key:string,value:string)=>{raw=value}}
 const before=loadProgress(storage)
 expect(before.status).toBe('missing')
 const saved=saveProgress(storage,before,setActivity(emptyProgress(),item))
 expect(saved.status).toBe('ready')
 expect(()=>saveProgress(storage,before,emptyProgress())).toThrow()
 raw='broken';const damaged=loadProgress(storage)
 expect(damaged.status).toBe('corrupt')
 expect(()=>saveProgress(storage,damaged,emptyProgress())).toThrow()
 expect(raw).toBe('broken')
 expect(loadProgress({getItem:()=>{throw Error('denied')},setItem:()=>{}}).status).toBe('unavailable')
 expect(()=>saveProgress({getItem:()=>null,setItem:()=>{throw Error('quota')}},before,emptyProgress())).toThrow()
})
test('explicit self-reported completion persists after reload',async({page})=>{
 await page.goto('/#/path/demo/lesson')
 await expect(page.getByText('לא נמצאה היסטוריית התקדמות בדפדפן זה.')).toBeVisible()
 await page.getByRole('button',{name:'סימון השלמת פעילות'}).click()
 await expect(page.getByText('הפעילות הושלמה בדיווח עצמי.')).toBeVisible()
 await page.reload()
 await expect(page.getByText('הפעילות הושלמה בדיווח עצמי.')).toBeVisible()
 await page.goto('/#/progress')
 await expect(page.getByText('1 מתוך 2 פעילויות דוגמה')).toBeVisible()
})
test('corrupt local record is not silently overwritten',async({page})=>{
 await page.goto('/#/path/demo/lesson')
 await page.evaluate(k=>localStorage.setItem(k,'broken'),KEY_V2)
 await page.reload()
 await expect(page.getByText('לא ניתן לקרוא את ההתקדמות. הנתונים לא שונו.')).toBeVisible()
 await expect(page.getByRole('button',{name:'סימון השלמת פעילות'})).toBeDisabled()
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBe('broken')
})
