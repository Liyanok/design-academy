import type {ReactNode} from 'react'
import {IconCircleCheck,IconAlertTriangle,IconInfoCircle,IconCircleX,IconClock,IconBook} from '@tabler/icons-react'
import {Alert,AlertTitle,AlertDescription} from '@/components/ui/alert'
import {buttonVariants} from '@/components/ui/button'
import {href} from '../navigation'
import type {JourneyState} from '../progress/journey'
export type Tone='success'|'warning'|'info'|'error'|'neutral'
const icons={success:IconCircleCheck,warning:IconAlertTriangle,info:IconInfoCircle,error:IconCircleX,neutral:IconBook}
const activityLabels:Record<JourneyState,{label:string;tone:Tone}>={unknown:{label:'מצב לא ידוע',tone:'neutral'},unavailable:{label:'מתוכנן — לא זמין',tone:'neutral'},historical:{label:'נדרשת בדיקת גרסה',tone:'warning'},not_recorded:{label:'טרם תועדה השלמה',tone:'neutral'},in_progress:{label:'בתהליך',tone:'info'},completed:{label:'הושלם בדיווח עצמי',tone:'success'}}
export function StatusLabel({tone='neutral',children}:{tone?:Tone;children:ReactNode}){
 const Icon=icons[tone]
 return <span className="learning-status" data-tone={tone}><Icon size={16} aria-hidden="true"/><span>{children}</span></span>
}
export function ActivityStatus({state}:{state:JourneyState}){
 const item=activityLabels[state]
 return <StatusLabel tone={item.tone}>{item.label}</StatusLabel>
}
export function LearningNotice({tone='info',title,children,announce=false}:{tone?:Exclude<Tone,'neutral'>;title:string;children?:ReactNode;announce?:boolean}){
 const Icon=icons[tone]
 return <Alert className="learning-notice" data-tone={tone} role={announce?'alert':undefined}><Icon aria-hidden="true"/><AlertTitle>{title}</AlertTitle>{children&&<AlertDescription className="learning-notice-description">{children}</AlertDescription>}</Alert>
}
export function LearningCard({children,className=''}:{children:ReactNode;className?:string}){
 return <div className={'learning-card '+className}>{children}</div>
}
export function ActionLink({path,children}:{path:string;children:ReactNode}){
 return <a className={buttonVariants({variant:'default',className:'learning-action-link'})} href={href(path)}>{children}</a>
}
export function CompletionMeter({completed,total}:{completed:number|null;total:number}){
 if(!Number.isSafeInteger(total)||total<=0)return <p className="muted">אין פעילויות ליבה זמינות.</p>
 if(completed===null||!Number.isSafeInteger(completed)||completed<0||completed>total)return <p className="muted">אין מידע זמין על ההתקדמות המקומית.</p>
 return <div className="completion-meter"><p className="muted">{completed} מתוך {total} פעילויות ליבה זמינות בדוגמה</p><progress aria-label="השלמת פעילויות ליבה בדוגמה" value={completed} max={total}/></div>
}
export function ActivitySymbol({state}:{state:JourneyState}){
 const Icon=state==='completed'?IconCircleCheck:state==='in_progress'?IconClock:IconBook
 return <Icon className="activity-symbol" aria-hidden="true" size={22}/>
}
