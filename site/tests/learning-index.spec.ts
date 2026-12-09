import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {validateCatalog} from '../src/content/contract'
import {buildLearningIndex} from '../src/content/learning-index'
const fixture=JSON.parse(readFileSync(new URL('../content-fixtures/demo.json',import.meta.url),'utf8'))
test('catalog-derived routes support multiple units/modules and nested practice without hardcoded pages',()=>{
 const entries=[...fixture.entries]
 for(const [id,kind,parent,title] of [['DEMO-M02','module',null,'מודול נוסף'],['DEMO-M02-U01','unit','DEMO-M02','יחידה נוספת'],['DEMO-M02-U01-L01','lesson','DEMO-M02-U01','שיעור נוסף'],['DEMO-M02-U01-A01','practice','DEMO-M02-U01-L01','תרגול נוסף']]){
  entries.push({id,kind,parent,title,version:1,status:'fixture',objectives:[],body:'Synthetic'})
 }
 const index=buildLearningIndex(validateCatalog({schemaVersion:1,entries},'fixture'))
 expect(index.groups).toHaveLength(2)
 expect(index.routeFor('DEMO-M01-U01-L01')?.path).toBe('/path/demo/lesson')
 expect(index.routeFor('DEMO-M02-U01-A01')).toMatchObject({path:'/path/entry/demo-m02-u01-a01',unitId:'DEMO-M02-U01',moduleId:'DEMO-M02'})
 expect(index.nextFor('DEMO-M02-U01')?.entryId).toBe('DEMO-M02-U01-L01')
 expect(index.nextFor('DEMO-M02-U01-L01')?.entryId).toBe('DEMO-M02-U01-A01')
 expect(index.nextFor('DEMO-M02-U01-A01')).toBeUndefined()
 expect(index.groupFor('DEMO-M02-U01')?.activities).toHaveLength(2)
 expect(new Set(index.routes.map(r=>r.path)).size).toBe(index.routes.length)
})
