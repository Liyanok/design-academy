import {test,expect} from '@playwright/test'
test('only the lesson owns its formative and structured content; hash navigation removes it',async({page})=>{
 await page.goto('/#/')
 for(const [path,title] of [['/','ראשי'],['/path','מסלול ההכשרה'],['/path/outline/m01-u02','מגרפיקה לחשיבה מוצרית (פיילוט)'],['/library','ספריית ידע'],['/progress','ההתקדמות שלי'],['/path/demo/lesson','שיעור לדוגמה'],['/path/demo/task','תרגיל לדוגמה'],['/','ראשי']]){
  await page.goto('/#'+path)
  await expect(page.getByRole('heading',{level:1})).toHaveText(title)
  const check=page.getByRole('heading',{name:'בדיקת הבנה לדוגמה',exact:true})
  const recall=page.getByRole('heading',{name:'כרטיסיות חזרה לדוגמה',exact:true})
  await expect(check).toHaveCount(path==='/path/demo/lesson'?1:0)
  await expect(recall).toHaveCount(path==='/path/demo/lesson'?1:0)
  await expect(page.getByRole('heading',{name:'השוואת דוגמאות',exact:true})).toHaveCount(path==='/path/demo/lesson'?1:0)
  await expect(page.getByRole('heading',{name:'קריטריונים לתרגיל הדוגמה',exact:true})).toHaveCount(path==='/path/demo/task'?1:0)
 }
})
