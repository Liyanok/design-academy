// Planning metadata only, transcribed from LEARN-01 v0.2. Not a release catalog.
export const PILOT_PLAN=[
 ['A01','assessment',10,'external'],
 ['A02','instruction',10,'learner'],
 ['L01','instruction',30,'learner'],
 ['L02','instruction',35,'learner'],
 ['L03','instruction',35,'learner'],
 ['A03','practice',45,'learner'],
 ['A04','practice',45,'learner'],
 ['A05','practice',30,'learner'],
 ['A06','assessment',20,'external'],
 ['A07','assessment',20,'external'],
 ['A08','assessment',10,'external'],
 ['A09','instruction',10,'learner'],
] as const
export type PilotSlot={id:string;category:'instruction'|'practice'|'assessment';minutes:number;delivery:'external'|'learner'}
export const pilotSlots:readonly PilotSlot[]=PILOT_PLAN.map(([id,category,minutes,delivery])=>({id:'M01-U02-'+id,category,minutes,delivery}))
export function pilotTotals(slots:readonly PilotSlot[]){
 const totals={instruction:0,practice:0,assessment:0}
 for(const s of slots)totals[s.category]+=s.minutes
 return {...totals,total:totals.instruction+totals.practice+totals.assessment}
}
