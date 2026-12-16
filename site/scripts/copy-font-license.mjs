import {mkdirSync,copyFileSync,readFileSync,rmSync} from 'node:fs'
const packageDir=new URL('../node_modules/@fontsource-variable/rubik/',import.meta.url)
const meta=JSON.parse(readFileSync(new URL('package.json',packageDir),'utf8'))
if(meta.version!=='5.3.1'||meta.license!=='OFL-1.1')throw Error('Font license/version needs review')
const license=new URL('LICENSE',packageDir)
if(!readFileSync(license,'utf8').includes('SIL OPEN FONT LICENSE'))throw Error('Font license missing')
const dest=new URL('../public/licenses/',import.meta.url)
mkdirSync(dest,{recursive:true})
copyFileSync(license,new URL('rubik.txt',dest))
// Remove the obsolete generated license when rebuilding an existing local checkout.
rmSync(new URL('noto-sans-hebrew.txt',dest),{force:true})
