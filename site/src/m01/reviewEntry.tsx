import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {ModuleApp} from './ModuleApp'
import type {ModuleProjection} from './ModuleApp'
import '@fontsource-variable/rubik'
import '@fontsource-variable/rubik/wght-italic.css'
import '../styles.css'
declare const __M01_PROJECTION__:ModuleProjection
createRoot(document.getElementById('root')!).render(<StrictMode><ModuleApp projection={__M01_PROJECTION__}/></StrictMode>)
