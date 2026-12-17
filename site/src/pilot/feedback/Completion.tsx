import {IconFlag,IconMessageCircle,IconBook} from '@tabler/icons-react'
import {buttonVariants} from '@/components/ui/button'
import {LearningCard} from '@/components/LearningUI'
export function CompletionIntro(){
 return <div className="feedback-completion-intro">
  <span className="feedback-symbol"><IconFlag size={28} aria-hidden="true"/></span>
  <div><h2>הגעת לסוף היחידה</h2><p>זה הזמן לעצור לרגע ולחשוב על מה שלמדת. אפשר לחזור לתוכן ולתרגולים בכל שלב.</p></div>
 </div>
}
export function CompletionActions({url}:{url:(id:string)=>string}){
 return <div className="feedback-completion-actions">
  <LearningCard className="feedback-next-card"><IconBook size={24} aria-hidden="true"/><h2>הצעד הבא שלך</h2><p>בחר נקודה אחת שתרצה לחזק. אם משהו עדיין לא ברור, חזור לחומר או נסה שוב את אחד התרגולים. אם אתה מרגיש מוכן, אפשר להמשיך לפי הסילבוס בתיאום עם החונכת.</p>
   <div className="feedback-actions"><a className={buttonVariants({className:'feedback-primary'})} href={url('practice')}>חזרה לתרגולים</a><a className={buttonVariants({variant:'outline'})} href={url('start')}>חזרה לחומר הלימוד</a><a href={url('glossary')}>מילון מושגים</a></div>
  </LearningCard>
  <LearningCard className="feedback-invitation"><div className="feedback-invitation-head"><span className="feedback-symbol"><IconMessageCircle size={26} aria-hidden="true"/></span><div><h2>איך הייתה חוויית הלמידה שלך?</h2><p>נשמח לשמוע מה עבד עבורך ומה פחות, כדי לשפר את ההכשרה.</p><p className="muted">כ־5–8 דקות · מילוי לבחירתך</p></div></div><p>מילוי המשוב אינו משפיע על ההתקדמות שלך.</p><div className="feedback-actions"><a className={buttonVariants({className:'feedback-primary'})} href={url('feedback')}>מילוי משוב</a><a className={buttonVariants({variant:'ghost'})} href={url('start')}>לא עכשיו</a></div></LearningCard>
 </div>
}
