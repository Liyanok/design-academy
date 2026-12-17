// FEEDBACK-01 v1: public instrument; no scoring, identity or learning-state coupling.
export type Option = {id:string; label:string; exclusive?:boolean}
export type Question = {id:string; prompt:string; type:'single'|'multiple'|'text'; options?:Option[]}
export type Section = {title:string; questions:Question[]}
export type SurveyDefinition = {id:string; version:number; unit:string; deliveryVersion:string; sections:Section[]}
const options=(pairs:[string,string][]):Option[]=>pairs.map(([id,label])=>({id,label}))
const other=(id:string,label:string):Option=>({id,label,exclusive:true})
const extent=options([['1','כלל לא'],['2','במידה מועטה'],['3','במידה בינונית'],['4','במידה רבה'],['5','במידה רבה מאוד']])
const clarity=options([['1','כלל לא ברור'],['2','מעט ברור'],['3','ברור במידה בינונית'],['4','די ברור'],['5','ברור מאוד']])
const ease=options([['1','קשה מאוד'],['2','די קשה'],['3','לא קשה ולא קל'],['4','די קל'],['5','קל מאוד']])
const confidence=options([['1','כלל לא בטוח'],['2','מעט בטוח'],['3','בטוח במידה בינונית'],['4','די בטוח'],['5','בטוח מאוד']])
const single=(id:string,prompt:string,opts:Option[]):Question=>({id,prompt,type:'single',options:opts})
const multiple=(id:string,prompt:string,opts:Option[]):Question=>({id,prompt,type:'multiple',options:opts})
const text=(id:string,prompt:string):Question=>({id,prompt,type:'text'})
export const pilotFeedback:SurveyDefinition={
 id:'pilot-m01-u02-feedback',version:1,unit:'M01-U02',deliveryVersion:'0.4',
 sections:[
  {title:'תוכן הלימוד',questions:[
   single('Q01','כמה מחומר הלימוד קראת?',options([['almost-none','כמעט לא'],['little','חלק קטן'],['half','בערך חצי'],['most','רובו'],['all','כולו']])),
   single('Q02','עד כמה היה לך ברור מה הוסבר בחומר הלימוד?',[...clarity,other('na','לא התנסיתי')]),
   single('Q03','איך הייתה רמת הקושי של חומר הלימוד עבורך?',[...options([['1','קלה מדי'],['2','מעט קלה מדי'],['3','מתאימה'],['4','מעט קשה מדי'],['5','קשה מדי']]),other('na','לא התנסיתי')]),
   single('Q04','עד כמה היה לך קל להבין את המונחים המקצועיים באנגלית שהופיעו בחומר?',[...ease,other('na','לא נתקלתי במונחים')]),
   single('Q05','עד כמה ההמחשות החזותיות עזרו לך להבין את הרעיונות?',[...extent,other('na','לא השתמשתי בהמחשות')])
  ]},
  {title:'תרגול ולמידה עצמאית',questions:[
   single('Q06','בכמה מתרגולי הליבה ניסית לעבוד?',options([['0','באף אחד'],['1','באחד'],['2','בשניים'],['3','בשלושתם'],['unknown','לא זוכר']])),
   single('Q07','עד כמה היה ברור לך מה נדרש לעשות בתרגולים?',[...clarity,other('na','לא התנסיתי')]),
   single('Q08','עד כמה הדוגמאות שאפשר לפתוח לאחר ניסיון עזרו לך להבין כיצד לשפר את התרגול?',[...extent,other('na','לא פתחתי דוגמאות')]),
   single('Q09','עד כמה רשימת הבדיקה העצמית עזרה לך להעריך את העבודה שלך?',[...extent,other('na','לא השתמשתי ברשימת הבדיקה')]),
   multiple('Q10','באילו סוגי עזרה השתמשת בזמן הלמידה והתרגול?',[...options([['material','חזרה לחומר'],['examples','דוגמאות או רשימות בדיקה'],['ai','כלי AI'],['person','עזרה מהחונכת או מאדם אחר'],['external','מקור חיצוני אחר']]),other('none','לא נעזרתי באף אחד מאלה'),other('unknown','לא זוכר')]),
   single('Q11','עד כמה יכולת להתקדם בלמידה בלי להזדקק להכוונה של אדם אחר?',[...extent,other('na','לא התנסיתי')])
  ]},
  {title:'חוויית השימוש באתר',questions:[
   single('Q12','עד כמה היה לך קל למצוא את התוכן או הפעילות שחיפשת באתר?',[...ease,other('na','לא השתמשתי באתר')]),
   multiple('Q13','באילו קשיים נתקלת בשימוש באתר, אם בכלל?',[...options([['navigation','ניווט'],['reading','קריאת טקסט או צפייה בהמחשות'],['practice','שימוש בתרגולים או בפתיחת דוגמאות'],['technical','טעינה או תקלה טכנית'],['other','אחר']]),other('none','לא נתקלתי בקושי'),other('na','לא השתמשתי באתר')])
  ]},
  {title:'התחושה שלך בסיום',questions:[
   single('Q14','עד כמה יש לך רצון להמשיך ללמוד עיצוב מוצר לאחר ההתנסות ביחידה?',[...extent,other('unknown','לא בטוח')]),
   single('Q15','עד כמה אתה מרגיש בטוח ביכולת שלך לתאר בעיה בממשק מנקודת המבט של המשתמש?',[...confidence,other('unknown','לא יודע')]),
   single('Q16','עד כמה אתה מרגיש בטוח ביכולת שלך להסביר כיצד בעיה בממשק עשויה להשפיע על המשתמש?',[...confidence,other('unknown','לא יודע')]),
   text('Q17','מה, אם בכלל, עזר לך במיוחד בלמידה?'),
   text('Q18','מה, אם בכלל, הקשה עליך או נשאר לא ברור? אפשר לציין מקום או דוגמה בלי פרטים אישיים.'),
   text('Q19','אם היה אפשר לשנות דבר אחד ביחידה או באתר, מה היית משנה?')
  ]}
 ]
}
