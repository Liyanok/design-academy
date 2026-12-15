import {defineConfig} from '@playwright/test'
export default defineConfig({testDir:'./tests-cloud',use:{baseURL:'http://127.0.0.1:4174',browserName:'chromium'},webServer:{command:'npm run preview:cloud-lab',url:'http://127.0.0.1:4174/cloud-lab.html',reuseExistingServer:false}})
