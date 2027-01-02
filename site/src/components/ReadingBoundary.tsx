import {Component} from 'react'
import type {ReactNode} from 'react'
import {Button} from '@/components/ui/button'
export class ReadingBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<div role="alert" className="learning-figure-fallback"><p>לא ניתן לטעון את תוכן הקריאה. אפשר לרענן את העמוד ולנסות שוב; נתוני ההתקדמות לא נמחקים.</p><Button variant="outline" onClick={()=>window.location.reload()}>רענון העמוד</Button></div>:this.props.children}
}
