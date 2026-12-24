import light from '@/assets/brand/prototype-lockup-light.png'
import dark from '@/assets/brand/prototype-lockup-dark.png'
import hero from '@/assets/brand/hero-frame.webp'
import modulePaper from '@/assets/brand/module-paper.webp'
import lens from '@/assets/brand/recognition-lens.webp'
// DESIGN-03: original verified bytes, no alteration. Decorative art only.
export function BrandLockup({darkMode}:{darkMode:boolean}){
 return <img className="brand-lockup-image" src={darkMode?dark:light} alt="Design Academy" width={521} height={191}/>
}
const art={hero,module:modulePaper,recognition:lens}
export function BrandArt({kind}:{kind:keyof typeof art}){
 return <div className={'brand-art brand-art-'+kind} aria-hidden="true"><img src={art[kind]} alt="" decoding="async"/></div>
}
