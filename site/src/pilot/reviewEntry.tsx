// Static nonpublic review only. The normal entry and release guard stay intact.
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {PilotApp} from './PilotApp'
import '@fontsource-variable/rubik'
import '@fontsource-variable/rubik/wght-italic.css'
import '../styles.css'

declare const __PILOT_REVIEW_SHA__: string
declare const __PILOT_REVIEW_REVISION__: string

createRoot(document.getElementById('root')!).render(
 <StrictMode><PilotApp staticReview deliveryRevision={__PILOT_REVIEW_REVISION__} expectedSHA={__PILOT_REVIEW_SHA__} sourceUrl="./pilot-candidate.txt"/></StrictMode>
)
