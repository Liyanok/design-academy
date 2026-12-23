"""Release-only bounded delta to QA-R14 pinned projection. No content re-authoring."""
import json,re,subprocess,pathlib
root=pathlib.Path(__file__).resolve().parent
data=json.loads(subprocess.check_output(['python',str(root/'project-m01.py')]))
links=json.loads((root/'m01-campus-links.json').read_text())
seen=set()
for p in data['pages']:
    body=p['body']
    page_id=p['unit']+'/'+p['slot']
    if page_id in links:
        new=links[page_id]
        matches=re.findall(r'https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]+',body)
        assert len(matches)==1 and page_id not in seen
        old=matches[0]
        seen.add(page_id)
        if p['unit']=='M01-U03':
            assert new in body
            body,n=re.subn(r' או את <a href="'+re.escape(old)+r'">אותו סרטון ב־YouTube</a>', '',body)
            assert n==1
        else:
            body=body.replace(old,new)
        # Place access note next to the selected source, preserving the existing alternative.
        start=body.index('href="'+new+'"')
        end=body.index('</a>',start)+4
        body=body[:end]+' (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון)'+body[end:]
    # Only review/pilot administrative wording; keep objectives, tasks and feedback.
    body=body.replace('מועמד 0.2 — לסקירת הצוות בלבד. ','')
    body=body.replace('<p>מועמד 0.1 · לסקירת הצוות בלבד.</p>','')
    body=body.replace('טיוטה לעיון צוות בלבד. ','')
    body=body.replace('במסגרת הפיילוט','במסגרת ההכשרה')
    body=body.replace('אין צורך להירשם או לצפות בקורס השלם.','אין צורך להשלים את הקורס כולו.')
    body=re.sub(r'אין צורך להירשם לקורס חיצוני\.', 'החלופה המקומית זמינה ללא הרשמה לקורס חיצוני.',body)
    p['body']=body
assert seen==set(links)
assert all('youtube.com' not in p['body'] and 'לסקירת הצוות בלבד' not in p['body'] and 'לעיון צוות בלבד' not in p['body'] for p in data['pages'])
print(json.dumps(data,ensure_ascii=False))

