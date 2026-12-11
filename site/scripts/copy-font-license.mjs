import {mkdirSync,copyFileSync,readFileSync} from 'node:fs'
const packageDir=new URL('../node_modules/@fontsource-variable/noto-sans-hebrew/',import.meta.url)
const meta=JSON.parse(readFileSync(new URL('package.json',packageDir),'utf8'))
if(meta.version!=='5.3.0'||meta.license!=='OFL-1.1')throw Error('Font license/version needs review')
const license=new URL('LICENSE',packageDir)
if(!readFileSync(license,'utf8').includes('SIL OPEN FONT LICENSE'))throw Error('Font license missing')
const dest=new URL('../public/licenses/',import.meta.url)
mkdirSync(dest,{recursive:true})
copyFileSync(license,new URL('noto-sans-hebrew.txt',dest))
