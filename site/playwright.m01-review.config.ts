import {defineConfig} from '@playwright/test'
const url=new URL(process.env.M01_REVIEW_URL??'http://127.0.0.1:8765/design-academy/m01/')
if(url.hostname!=='127.0.0.1'||url.protocol!=='http:')throw Error('Loopback review only')
export default defineConfig({testDir:'./m01-tests',workers:1,timeout:120000,use:{baseURL:url.href,browserName:'chromium',launchOptions:{executablePath:process.env.M01_CHROMIUM_EXECUTABLE??'/usr/bin/chromium'}}})
