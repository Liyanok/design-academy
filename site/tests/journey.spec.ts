import {test,expect} from '@playwright/test'
import {journeySummary,recommend,activityView} from '../src/progress/journey'
import type {JourneyItem} from '../src/progress/journey'
import {migrateV1} from '../src/progress/model-v2'
import {emptyProgress} from '../src/progress/model'
import {KEY_V2} from '../src/progress/storage-v2'
import AxeBuilder from '@axe-core/playwright'
const lesson:JourneyItem={id:'DEMO-M01-U01-L01',version:1,title:'lesson',path:'/path/demo/lesson',classification:'core',available:true,feedbackRequired:false}
const task:JourneyItem={id:'DEMO-M01-U01-A01',version:1,title:'task',path:'/path/demo/task',classification:'core',available:true,feedbackRequired:true}
const items=[lesson,task,{...lesson,id:'DEMO-OPTIONAL',classification:'enrichment' as const},{...task,id:'DEMO-FUTURE',available:false}]
const blank=migrateV1(emptyProgress())
const ready=(data=blank)=>({status:'ready' as const,data,raw:JSON.stringify(data),legacyRaw:null})
test('recommendations distinguish missing data, active work, revision and waiting',()=>{
 expect(recommend(items,{status:'missing',data:blank,raw:null,legacyRaw:null}).kind).toBe('manual')
 expect(recommend(items,{status:'unavailable'}).kind).toBe('recovery')
 expect(journeySummary(items,undefined)).toEqual({total:2,completed:null,planned:1,optional:1})
 const completed={id:task.id,contentVersion:1,state:'completed' as const}
 const waiting={activityId:task.id,contentVersion:1,state:'waiting' as const,source:'learner_reported' as const}
 expect(recommend(items,ready({...blank,activities:[completed],feedback:[waiting]})).path).toBe(lesson.path)
 expect(recommend(items,ready({...blank,activities:[completed],feedback:[{...waiting,state:'revision_required'}]})).kind).toBe('revision')
 expect(recommend(items,ready({...blank,activities:[{...completed,state:'in_progress'}]})).kind).toBe('resume')
 expect(activityView({...task,version:2},{...blank,activities:[completed]})).toBe('historical')
 expect(journeySummary(items,{...blank,activities:[completed,{id:'DEMO-OPTIONAL',contentVersion:1,state:'completed'}]}).completed).toBe(1)
})
test('home offers manual selection then resumes explicit saved activity and recommends next',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/')
 await expect(page.getByRole('link',{name:'בחירת פעילות',exact:true})).toBeVisible()
 await expect(page.getByRole('progressbar')).toHaveCount(0)
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
 await page.getByRole('link',{name:'בחירת פעילות',exact:true}).click()
 await page.getByRole('link',{name:'שיעור לדוגמה',exact:true}).click()
 await page.getByRole('button',{name:'סימון התחלת פעילות'}).click()
 await page.goto('/#/')
 await expect(page.getByRole('link',{name:'המשך פעילות'})).toBeVisible()
 await page.getByRole('link',{name:'המשך פעילות'}).click()
 await page.getByRole('button',{name:'סימון השלמת פעילות'}).click()
 await page.goto('/#/')
 await expect(page.getByRole('link',{name:'לפעילות המומלצת'})).toHaveAttribute('href','#/path/demo/task')
 await expect(page.getByRole('progressbar')).toHaveAttribute('value','1')
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
})
