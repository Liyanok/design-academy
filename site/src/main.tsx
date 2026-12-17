import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {App} from './App'
import '@fontsource-variable/rubik'
import '@fontsource-variable/rubik/wght-italic.css'
import './styles.css'
const root=createRoot(document.getElementById('root')!)
if(import.meta.env.DEV&&import.meta.env.MODE==='pilot-local'){
 import('./pilot/PilotApp').then(({PilotApp})=>root.render(<StrictMode><PilotApp/></StrictMode>))
}else{
 root.render(<StrictMode><App/></StrictMode>)
}
