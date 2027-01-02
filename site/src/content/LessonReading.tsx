import {ContentBody} from './ContentBody'
import {LearningBlocks} from './LearningBlocks'
import {blockPages} from './catalog'
import type {Entry} from './contract'
export default function LessonReading({entry}:{entry:Entry}){
 return <><ContentBody body={entry.body}/>{blockPages.filter(p=>p.entryId===entry.id&&p.entryVersion===entry.version).map(p=><LearningBlocks key={p.entryId+':'+p.entryVersion} blocks={p.blocks}/>)}</>
}
