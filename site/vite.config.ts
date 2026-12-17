import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {pilotLocalPlugin} from './pilot-local-plugin.mjs'
export default defineConfig(({mode,command})=>{
 if(mode==='release')throw Error('RELEASE_BLOCKED: approved export and release entry not implemented')
 const pilot=mode.startsWith('pilot')
 if(pilot&&(mode!=='pilot-local'||command!=='serve'))throw Error('PILOT_LOCAL_BLOCKED: no pilot build or deployment')
 return {base:'./',plugins:[react(),tailwindcss(),...(pilot?[pilotLocalPlugin()]:[])],
  resolve:{alias:{'@':new URL('./src',import.meta.url).pathname}},
  ...(pilot?{server:{host:'127.0.0.1',fs:{strict:true,allow:[new URL('.',import.meta.url).pathname]}}}:{})}
})
