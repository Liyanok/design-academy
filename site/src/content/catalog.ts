import raw from '../../content-fixtures/demo.json'
import {validateCatalog} from './contract'
export const catalog=validateCatalog(raw,'fixture')
export const getEntry=(id:string)=>catalog.entries.find(e=>e.id===id)
export const children=(id:string)=>catalog.entries.filter(e=>e.parent===id)
