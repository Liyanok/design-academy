import {catalog,glossaryTerms} from './content/catalog'
import {termPath} from './content/glossary'
import {buildLearningIndex} from './content/learning-index'
import type {CourseRoute} from './content/learning-index'
export type Route={path:string;label:string;entryId?:string;unitId?:string;moduleId?:string;kind?:CourseRoute['kind']}
export const primary=[
 {path:'/',label:'ראשי'},
 {path:'/path',label:'מסלול ההכשרה'},
 {path:'/progress',label:'ההתקדמות שלי'},
 {path:'/library',label:'ספריית ידע'},
] as const
export const learningIndex=buildLearningIndex(catalog)
export const pages:readonly Route[]=[...primary,...learningIndex.routes,...glossaryTerms.map(t=>({path:termPath(t.id),label:'ספריית ידע'})),{path:'/help',label:'עזרה'},{path:'/components',label:'קטלוג רכיבים'}]
export function getRoute(hash:string){const path=hash.replace(/^#/,'')||'/';return pages.find(p=>p.path===path)}
export function href(path:string){return '#'+path}
