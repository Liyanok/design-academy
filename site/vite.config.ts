import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig(({mode})=>{if(mode==='release')throw Error('RELEASE_BLOCKED: approved export and release entry not implemented');return {base:'./',plugins:[react(),tailwindcss()],resolve:{alias:{'@':new URL('./src',import.meta.url).pathname}}}})
