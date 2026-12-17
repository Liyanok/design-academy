import {defineConfig} from '@playwright/test'
if(!process.env.PILOT_STATIC_REVIEW)throw Error('Point PILOT_STATIC_REVIEW to the loopback static-review server')
const url=new URL(process.env.PILOT_STATIC_REVIEW)
if(url.protocol!=='http:'||url.hostname!=='127.0.0.1'||!url.pathname.endsWith('/'))throw Error('Review server must be loopback with a trailing slash')
export default defineConfig({
 testDir:'./pilot-tests',workers:1,timeout:60000,
 use:{baseURL:url.href,browserName:'chromium',launchOptions:process.env.PILOT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PILOT_CHROMIUM_EXECUTABLE}:{}}
})
