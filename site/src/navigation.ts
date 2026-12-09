import {glossaryTerms} from './content/catalog'
import {termPath} from './content/glossary'
// Candidate static hash routing for GitHub Pages; no extra router dependency.
export const primary = [
 {path:'/',label:'ראשי'},
 {path:'/path',label:'מסלול ההכשרה'},
 {path:'/progress',label:'ההתקדמות שלי'},
 {path:'/library',label:'ספריית ידע'},
] as const
export const activities = [
 {path:'/path/demo',label:'סקירת יחידה'},
 {path:'/path/demo/lesson',label:'שיעור לדוגמה'},
 {path:'/path/demo/task',label:'תרגיל לדוגמה'},
] as const
export const pages = [...primary,...activities,...glossaryTerms.map(t=>({path:termPath(t.id),label:'ספריית ידע'})),{path:'/help',label:'עזרה'},{path:'/components',label:'קטלוג רכיבים'}] as const
export function getRoute(hash:string){const path=hash.replace(/^#/,'')||'/';return pages.find(p=>p.path===path)}
export function href(path:string){return '#'+path}
