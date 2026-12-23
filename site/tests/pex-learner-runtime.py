"""Production-only delta, using two same-origin pages and synthetic storage."""
from pathlib import Path
import json, os, sys, threading, functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve()
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
key='design-academy:m01-learner:65a8449-a216c5f6'
prefs='design-academy:m01-learner:pex-v2:prefs'
fixture=['/path/entry/m01-u01/l01','/path/entry/m01-u01/l02','/path/entry/m01-u02/l01']
checks=[];errors=[];axe_summary={}
def check(name,value):
    assert value,name
    checks.append(name)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ['PEX_CHROMIUM_EXECUTABLE'],args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
    c=b.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce')
    pg=c.new_page();pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.goto(url);pg.wait_for_selector('#main-heading')
    def nav(path): pg.evaluate('(r)=>location.hash=r',path);pg.wait_for_timeout(100)
    def count(v): pg.locator('.pex-count b').first.wait_for();return pg.locator('.pex-count b').first.inner_text()==v
    def raw():return pg.evaluate('(k)=>localStorage.getItem(k)',key)
    def scan(name):
        pg.add_script_tag(path=str(Path(__file__).resolve().parents[1]/'node_modules/axe-core/axe.min.js'))
        r=pg.evaluate("async()=>await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})")
        axe_summary[name]=[v['id'] for v in r['violations']]
        check('axe '+name,not r['violations'])
    check('new learner 0/15, no example marks',count('0/15') and raw() is None and pg.locator('#pex-scenario').count()==0)
    old=c.new_page();old.goto(url+'/m01/#/path');old.wait_for_selector('#main-heading')
    old.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[key,fixture])
    pg.wait_for_timeout(200);check('existing root and /m01 share the same progress key',count('3/15') and json.loads(raw())==fixture)
    pg.reload();pg.wait_for_selector('#main-heading');check('exact existing marks retained on reload',count('3/15') and json.loads(raw())==fixture)
    pg.evaluate("localStorage.setItem('design-academy:pex-v2:review:20261223','review-sentinel');localStorage.setItem('design-academy:demo:goal:v1','pilot-sentinel')")
    scan('home light')
    pg.get_by_role('link',name='המשך למידה').click();pg.wait_for_selector('#pex-mark')
    check('next mark recommended',pg.evaluate('location.hash')=='#/path/entry/m01-u01/l03')
    check('navigation does not modify legacy progress',json.loads(raw())==fixture)
    pg.locator('#pex-mark').click();pg.locator('dialog[open]').wait_for()
    check('real mark visible and legacy array preserved',json.loads(raw())==fixture+['/path/entry/m01-u01/l03'] and pg.locator('dialog .pex-count b').inner_text()=='4/15')
    scan('completion')
    pg.keyboard.press('Escape');pg.wait_for_timeout(100);check('completion close returns focus',pg.evaluate("document.activeElement.id==='pex-mark'"))
    old.reload();old.wait_for_selector('#main-heading');check('old URL reads new mark','4 מתוך 15' in old.locator('main').inner_text())
    pg.reload();pg.wait_for_selector('#pex-mark');check('mark reload',pg.locator('#pex-mark').get_attribute('aria-pressed')=='true')
    pg.locator('#pex-mark').click();check('undo retains old marks',json.loads(raw())==fixture)
    nav('/path/entry/m01-u03/l03');nav('/');check('resume real recently opened activity',pg.locator('.pex-next-card a').get_attribute('href')=='#/path/entry/m01-u03/l03')
    pg.get_by_role('button',name='בחירת יעד').click();pg.locator('#pex-goal').fill('לתרגל יישור');pg.get_by_role('button',name='שמירה',exact=True).click();pg.reload();pg.wait_for_selector('.pex-goal-text');check('goal persists without changing completion marks',pg.locator('.pex-goal-text').inner_text()=='לתרגל יישור' and json.loads(raw())==fixture)
    pg.get_by_role('button',name='דילוג',exact=True).click();check('goal skip retains prior marks',json.loads(raw())==fixture)
    nav('/progress');check('no simulated achievement or competency',pg.get_by_text('לא מנוהלת באתר',exact=True).count()==1 and pg.get_by_text('הדמיית תיעוד תוצר',exact=True).count()==0 and count('3/15'));scan('progress light')
    pg.get_by_role('button',name='מעבר למצב כהה').click();scan('progress dark')
    pg.get_by_role('button',name='מעבר למצב בהיר').click()
    nav('/path/entry/m01-u03/l02');pg.locator('.m01-prose details').evaluate_all('(ds)=>ds.forEach(d=>d.open=true)');pg.wait_for_timeout(200)
    check('existing PNGs available',pg.locator('.m01-prose img').count()>0 and pg.locator('.m01-prose img').evaluate_all('(imgs)=>imgs.every(i=>i.complete&&i.naturalWidth>0)'))
    for w in (320,390,768,1440):
        pg.set_viewport_size({'width':w,'height':900})
        for route in ('/','/path','/progress','/path/entry/m01-u03/l03'):
            nav(route);check(f'reflow {w} {route}',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
    pg.set_viewport_size({'width':390,'height':844});nav('/');pg.get_by_role('button',name='תפריט',exact=True).focus();pg.keyboard.press('Enter');check('keyboard mobile nav',pg.get_by_role('button',name='תפריט',exact=True).get_attribute('aria-expanded')=='true');pg.keyboard.press('Escape');check('keyboard mobile Escape',pg.get_by_role('button',name='תפריט',exact=True).evaluate('(el)=>el===document.activeElement'))
    old.evaluate('(k)=>localStorage.setItem(k,"corrupt")',key);pg.wait_for_timeout(150);check('corrupt legacy value preserved and unknown displayed',raw()=='corrupt' and pg.get_by_role('progressbar').count()==0)
    nav('/path/entry/m01-u01/l03');check('unknown cannot overwrite marks',pg.locator('#pex-mark').count()==0 and raw()=='corrupt')
    old.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[key,fixture]);pg.wait_for_timeout(100)
    pg.evaluate('''(k)=>{const orig=Storage.prototype.setItem;Storage.prototype.setItem=function(a,b){if(a===k)throw new Error("test denied");return orig.call(this,a,b)}}''',key)
    pg.locator('#pex-mark').click();check('denied mark no false completion',pg.locator('dialog[open]').count()==0 and json.loads(raw())==fixture and pg.locator('[role=alert]').count()==1)
    check('review and pilot keys untouched',pg.evaluate("localStorage.getItem('design-academy:pex-v2:review:20261223')==='review-sentinel' && localStorage.getItem('design-academy:demo:goal:v1')==='pilot-sentinel'"))
    check('no runtime page errors',not errors)
    print(json.dumps({'passed':len(checks),'checks':checks,'axe':axe_summary,'errors':errors},ensure_ascii=False,indent=2))
    b.close()
