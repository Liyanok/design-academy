import {Button as BaseButton} from '@base-ui/react/button'
import type {ComponentProps} from 'react'
// Temporary foundation adapter. Replace with reviewed shadcn source in the next component iteration.
type Props=ComponentProps<typeof BaseButton>&{variant?:'primary'|'outline'}
export function Button({variant='primary',className,...props}:Props){return <BaseButton {...props} data-variant={variant} className={`control ${typeof className==='string'?className:''}`}/>}
