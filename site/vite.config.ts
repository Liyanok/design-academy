import {fileURLToPath} from 'node:url'
import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig(({mode})=>{if(mode==='release')throw Error('RELEASE_BLOCKED: approved export and release entry not implemented');return {...(mode==='cloud-lab'?{build:{outDir:'dist-cloud-lab',rolldownOptions:{input:fileURLToPath(new URL('./cloud-lab.html',import.meta.url))}}}:{}),base:'./',plugins:[react(),tailwindcss()],resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}}}})
