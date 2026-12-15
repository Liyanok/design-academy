import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/noto-sans-hebrew'
import '../styles.css'
import {CloudLab} from './CloudLab'
import {createMockPort} from './mock'
const root=createRoot(document.getElementById('root')!)
const mode=new URL(location.href).searchParams.get('mode')
async function boot(){
 if(import.meta.env.MODE!=='cloud-lab'||!['localhost','127.0.0.1'].includes(location.hostname))throw Error('CONFIG')
 if(mode==='mock'){root.render(<StrictMode><CloudLab port={createMockPort()} mode="mock"/></StrictMode>);return}
 if(mode==='hosted'&&import.meta.env.DEV){const {createFirebasePort}=await import('./firebase');root.render(<StrictMode><CloudLab port={await createFirebasePort()} mode="hosted"/></StrictMode>);return}
 throw Error('CONFIG')
}
void boot().catch(()=>root.render(<main><h1>מעבדת ענן אינה מוגדרת</h1><p role="alert">אין חיבור לענן. המעבדה זמינה רק בסביבת ניסוי מקומית מוגדרת.</p></main>))
