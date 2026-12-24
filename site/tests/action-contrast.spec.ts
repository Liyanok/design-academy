import {test,expect} from '@playwright/test'
function luminance(rgb:string){
 const match=rgb.match(/^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/)
 if(!match)throw Error('Unexpected computed color: '+rgb)
 const [r,g,b]=match.slice(1).map(x=>{const n=Number(x)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4})
 return .2126*r+.7152*g+.0722*b
}
test('primary learning action text remains visible in normal, hover and keyboard focus in both themes',async({page})=>{
 await page.goto('/#/')
 const link=page.getByRole('link',{name:'בחירת פעילות',exact:true})
 const theme=page.getByRole('button',{name:'מצב כהה'})
 for(const dark of [false,true]){
  if(dark)await theme.click()
  await expect(theme).toHaveAttribute('aria-pressed',String(dark))
  await page.mouse.move(0,0)
  await link.blur()
  for(const state of ['normal','hover','focus']){
   if(state==='hover')await link.hover()
   if(state==='focus'){await page.mouse.move(0,0);await link.focus()}
   const colors=await link.evaluate(el=>{const s=getComputedStyle(el);return {text:s.color,background:s.backgroundColor}})
   const a=luminance(colors.text),b=luminance(colors.background)
   expect((Math.max(a,b)+.05)/(Math.min(a,b)+.05),JSON.stringify({dark,state,colors})).toBeGreaterThanOrEqual(4.5)
  }
 }
 await link.click()
 await expect(page.getByRole('heading',{level:1})).toHaveText('מסלול ההכשרה')
})
