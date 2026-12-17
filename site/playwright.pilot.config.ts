import {defineConfig} from '@playwright/test'
export default defineConfig({
 testDir:'./pilot-tests',
 use:{baseURL:'http://127.0.0.1:4191',browserName:'chromium',
  launchOptions:process.env.PILOT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PILOT_CHROMIUM_EXECUTABLE}:{}},
 webServer:{command:'npm run pilot:dev -- --port 4191 --strictPort',url:'http://127.0.0.1:4191',reuseExistingServer:false},
 workers:1,timeout:60000
})
