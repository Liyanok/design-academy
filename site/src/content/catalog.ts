import blockRaw from '../../content-fixtures/learning-blocks.json'
import {validateBlockPages} from './learning-blocks'
import {learningAssets} from './learning-assets'
import planRaw from '../../content-fixtures/learning-plan.json'
import {validateLearningPlan} from './learning-plan'
import openRaw from '../../content-fixtures/open-check.json'
import glossaryRaw from '../../content-fixtures/glossary.json'
import {validateGlossary} from './glossary'
import formativeRaw from '../../content-fixtures/formative.json'
import {validateFormative} from './formative'
import raw from '../../content-fixtures/demo.json'
import {validateCatalog} from './contract'
export const catalog=validateCatalog(raw,'fixture')
export const getEntry=(id:string)=>catalog.entries.find(e=>e.id===id)
export const children=(id:string)=>catalog.entries.filter(e=>e.parent===id)

const formativeLesson=getEntry(formativeRaw.lessonId)
if(!formativeLesson||formativeLesson.kind!=='lesson')throw Error('Missing formative lesson')
export const formative=validateFormative(formativeRaw,formativeLesson)

export const glossaryTerms=validateGlossary(glossaryRaw,catalog.entries.filter(e=>e.kind==='lesson').map(e=>e.id))

const openLesson=getEntry(openRaw.lessonId)
if(!openLesson||openLesson.kind!=='lesson'||openLesson.version!==openRaw.lessonVersion||!openRaw.prompt.trim()||!openRaw.example.trim()||!openRaw.criteria.length||!openRaw.criteria.every(x=>typeof x==='string'&&x.trim()))throw Error('Invalid open self-check')
export const openCheck=openRaw

export const learningPlan=validateLearningPlan(planRaw,catalog)
export const planFor=(id:string)=>learningPlan.find(i=>i.id===id)

export const blockPages=validateBlockPages(blockRaw,catalog.entries,Object.keys(learningAssets))
